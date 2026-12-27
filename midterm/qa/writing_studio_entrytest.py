"""Exercise Writing Studio through actual built Nile City English Learn routes.
No real account data/network: uses accounttest's in-memory backend and synthetic identities.
Build both grades first (python3 build.py); CHROMIUM may select a local binary.
"""
import json, os, re, sys
from pathlib import Path
from playwright.sync_api import sync_playwright
from accounttest import MockBackend, route_app, ui_auth, wait_for, CANONICAL

ROOT=Path(__file__).resolve().parents[2]
BUILD=ROOT/'midterm'/'build'
def fixture(path):
    # Keep the exact built code/menu/studio intact. Only replace large media
    # payloads to reduce CDP transport; permit local mock account routes as the
    # normal web build's CSP does. This is not a modified application fixture.
    html=path.read_text(encoding='utf-8')
    pixel='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+qX2cAAAAASUVORK5CYII='
    html=re.sub(r'data:image/[^;]+;base64,[A-Za-z0-9+/=]{1000,}',pixel,html)
    html=re.sub(r'"audio":"[A-Za-z0-9+/=]{1000,}"','"audio":""',html)
    return html.replace("media-src data:;","connect-src 'self' https://g5a.pages.dev https://g6f.pages.dev; media-src 'self' data:;",1).encode('utf-8')
def open_studio(page, grade):
    expected=2 if grade==5 else 1
    button=page.locator('[data-writing-paper]')
    assert button.count()==1, 'Exactly one relevant writing entry'
    assert button.get_attribute('data-writing-paper')==str(expected)
    assert button.evaluate("(b)=>b.parentElement.previousElementSibling.textContent.trim()")=='Paper '+str(expected)
    button.click()
    page.frame_locator('#writing-host iframe').locator('#working').wait_for(state='visible')
    return page.locator('#writing-host iframe').content_frame
def close_studio(page, frame):
    frame.locator('#leave').click()
    page.locator('[data-writing-paper]').wait_for(state='visible')
    assert page.locator('#writing-host iframe').count()==0
    assert page.evaluate("rView==='learn'")
def close_account(page):
    b=page.locator('#nileAcctDialog .na-close')
    if b.is_visible(): b.click()
def logout(page):
    page.evaluate("NileAccount.openDialog()")
    page.get_by_role('button',name='Sign out',exact=True).click()
    # A clean account signs out directly; the extra confirmation is only for pending progress.
    confirm=page.get_by_role('button',name='Sign out to Guest',exact=True)
    if confirm.is_visible(): confirm.click()
    wait_for(page,"!NileAccount.isSignedIn()")
    close_account(page)

def main():
    full=fixture(BUILD/'index.html')
    sixth=fixture(BUILD/'g6t1'/'index.html')
    print('Actual compact fixtures:',len(full),len(sixth),flush=True)
    backend=MockBackend(); leaks=[]; errors=[]
    with sync_playwright() as pw:
        browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or None,args=['--no-sandbox','--disable-dev-shm-usage','--disable-features=IsolateSandboxedIframes','--single-process','--no-zygote','--disable-gpu'])
        context=browser.new_context(viewport={'width':360,'height':640},has_touch=True,reduced_motion='reduce')
        route_app(context,backend,full,leaks,grade6_bytes=sixth)
        page=context.new_page();page.set_default_timeout(60000);page.on('pageerror',lambda e:errors.append(str(e)))
        page.goto(CANONICAL+'/',wait_until='domcontentloaded',timeout=120000)
        assert page.evaluate("Object.values(pilotAll()).filter(x=>x.subject==='en').length") == 31
        # Default guest player 1; guest player 2 separately.
        f=open_studio(page,5);assert f.locator('#promptSelect option').count()==7
        f.locator('#plan-hook').fill('SYNTH-GUEST-ONE')
        close_studio(page,f)
        page.locator('.user').click();page.locator('dialog .choice').nth(1).click()
        assert page.evaluate('player===1')
        f=open_studio(page,5);assert f.locator('#plan-hook').input_value()==''
        f.locator('#plan-hook').fill('SYNTH-GUEST-TWO');close_studio(page,f)
        page.locator('.user').click();page.locator('dialog .choice').nth(0).click()
        f=open_studio(page,5);assert f.locator('#plan-hook').input_value()=='SYNTH-GUEST-ONE';close_studio(page,f)
        # Signed Grade 5 family profile.
        ui_auth(page,'login',5,'synth-g5','pass-g5-test')
        wait_for(page,"NileAccount.isSignedIn() && NileAccount.getProfile()?.grade===5")
        close_account(page)
        f=open_studio(page,5);assert f.locator('#plan-hook').input_value()==''
        coins=page.evaluate('clubBank.coins');events=len(backend.events)
        f.locator('#plan-hook').fill('SYNTH-PRIVATE-FIVE')
        f.locator('#toDraft').click();f.locator('#draftTitle').fill('Original title')
        f.locator('#draft-0').fill('A synthetic draft kept on this browser.')
        f.locator('#toReview').click();f.locator('#checks input').first.check()
        close_studio(page,f)
        assert page.evaluate('clubBank.coins')==coins
        assert len(backend.events)==events
        print('PASS Grade5 route, guest slots, first named profile, no scoring',flush=True)
        # Same grade, different synthetic named profile.
        logout(page)
        ui_auth(page,'register',5,'writer-studio-friend','writer-test-99')
        wait_for(page,"NileAccount.isSignedIn() && NileAccount.getProfile()?.role==='friend' && NileAccount.getProfile()?.grade===5")
        close_account(page)
        f=open_studio(page,5);assert f.locator('#plan-hook').input_value()==''
        f.locator('#plan-hook').fill('SYNTH-PRIVATE-FRIEND');close_studio(page,f);logout(page)
        ui_auth(page,'login',5,'synth-g5','pass-g5-test')
        wait_for(page,"NileAccount.isSignedIn() && NileAccount.getProfile()?.id==='child-5'")
        close_account(page)
        f=open_studio(page,5);assert f.locator('#plan-hook').input_value()=='SYNTH-PRIVATE-FIVE'
        f.locator('#toDraft').click();assert f.locator('#draft-0').input_value()=='A synthetic draft kept on this browser.'
        f.locator('#toReview').click();assert f.locator('#checks input').first.is_checked()
        # Network refused: draft continues local, no cloud write/event.
        backend.offline=True
        page.evaluate("Object.defineProperty(navigator,'onLine',{get:()=>false,configurable:true});window.dispatchEvent(new Event('offline'))")
        f.locator('#backDraft').click();f.locator('#draft-1').fill('SYNTH-OFFLINE-DRAFT');close_studio(page,f)
        f=open_studio(page,5);f.locator('#toDraft').click();assert f.locator('#draft-1').input_value()=='SYNTH-OFFLINE-DRAFT';close_studio(page,f)
        backend.offline=False
        page.evaluate("Object.defineProperty(navigator,'onLine',{get:()=>true,configurable:true});window.dispatchEvent(new Event('online'))")
        logout(page)
        print('PASS same-grade named isolation, restored draft, offline local save',flush=True)
        # Actual Grade 6 page; distinct Paper 1 route and profile.
        page.goto(CANONICAL+'/g6t1/',wait_until='domcontentloaded',timeout=120000)
        assert page.evaluate("Object.values(pilotAll()).filter(x=>x.subject==='en').length")==23
        f=open_studio(page,6);assert f.locator('#promptSelect option').count()==3
        assert f.locator('#plan-general').input_value()==''
        close_studio(page,f)
        # Use the seeded synthetic Grade 6 account; no live data.
        ui_auth(page,'register',6,'writer-studio-six','writer-test-66')
        wait_for(page,"NileAccount.isSignedIn() && NileAccount.getProfile()?.grade===6")
        close_account(page)
        f=open_studio(page,6);f.locator('#promptSelect').select_option('sports')
        f.locator('#plan-proReason').fill('SYNTH-SIX-PROS');f.locator('#plan-conReason').fill('SYNTH-SIX-CONS')
        f.locator('#toDraft').click();assert f.locator('#titleField').is_hidden()
        f.locator('#draft-0').fill('An original balanced introduction.');close_studio(page,f)
        f=open_studio(page,6);assert f.locator('#plan-proReason').input_value()=='SYNTH-SIX-PROS';assert f.locator('#plan-conReason').input_value()=='SYNTH-SIX-CONS';close_studio(page,f)
        # Draft content never traverses backend requests, save envelope or event store.
        trace=json.dumps({'requests':backend.requests,'saves':list(backend.saves.values()),'events':backend.events},default=str)
        assert 'SYNTH-PRIVATE' not in trace and 'SYNTH-OFFLINE' not in trace and 'SYNTH-SIX' not in trace
        assert 'A synthetic draft kept on this browser.' not in trace
        keys=page.evaluate("Object.keys(localStorage).filter(k=>k.startsWith('nilecity:writing-studio:'))")
        assert any(k.endswith('g5:guest:player0') for k in keys) and any(k.endswith('g5:guest:player1') for k in keys),keys
        assert any(k.endswith('g5:profile:child-5') for k in keys) and any(':g6:profile:' in k for k in keys),keys
        print('PASS Grade6 actual route, named draft, both grades, no scoring or cloud text',flush=True)
        assert not leaks,leaks
        assert not errors,errors
        print('PASS actual G5/G6 English CTA, return, guest player slots, named profile separation, offline draft, no scoring or cloud text, no page errors.')
        browser.close()
if __name__=='__main__':main()
