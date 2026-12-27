"""No real credentials or production requests: use existing synthetic account backend."""
import os,re,json
from pathlib import Path
from playwright.sync_api import sync_playwright
from accounttest import MockBackend,route_app,ui_auth,wait_for,CANONICAL
ROOT=Path(__file__).resolve().parents[2];backend=MockBackend();backend.seed_child(5,'second-5','practice-second','Second 5','practice-synth-two')
# Settings test does not need media. Preserve exact executed source with compact payloads.
raw=(ROOT/'midterm/site/index.html').read_text();raw=re.sub(r'"audio":"[A-Za-z0-9+/=]{1000,}"','"audio":""',raw);raw=re.sub(r'data:image/[^;]+;base64,[A-Za-z0-9+/=]{1000,}','data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+qX2cAAAAASUVORK5CYII=',raw).encode();leaks=[]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or None,args=['--no-sandbox','--single-process','--no-zygote','--disable-dev-shm-usage']);c=b.new_context(viewport={'width':390,'height':664},has_touch=True);route_app(c,backend,raw,leaks);p=c.new_page();p.goto(CANONICAL+'/',wait_until='domcontentloaded');p.set_default_timeout(15000)
 p.evaluate("arabicPractice.change('read',false);arabicPractice.change('hints',true)");assert p.evaluate('arabicPractice.settings()')=={'read':False,'hints':True}
 ui_auth(p,'login',5,'synth-g5','pass-g5-test');wait_for(p,"NileAccount.isSignedIn()&&NileAccount.getProfile().id==='child-5'&&!NileAccount.getState().dirty");assert p.evaluate('arabicPractice.settings()')=={'read':True,'hints':True}
 p.evaluate("arabicPractice.change('read',true);arabicPractice.change('hints',false);NileAccount.syncNow()");wait_for(p,"!NileAccount.getState().dirty");p.reload(wait_until='domcontentloaded');wait_for(p,"NileAccount.isSignedIn()&&NileAccount.getProfile().id==='child-5'");assert p.evaluate('arabicPractice.settings()')=={'read':True,'hints':False}
 p.evaluate('NileAccount.signOut()');wait_for(p,'!NileAccount.isSignedIn()');assert p.evaluate('arabicPractice.settings()')=={'read':False,'hints':True}
 ui_auth(p,'login',5,'practice-second','practice-synth-two');wait_for(p,"NileAccount.isSignedIn()&&NileAccount.getProfile().id==='second-5'");assert p.evaluate('arabicPractice.settings()')=={'read':True,'hints':True};p.evaluate("arabicPractice.change('read',false);arabicPractice.change('hints',false);NileAccount.syncNow()");wait_for(p,'!NileAccount.getState().dirty');p.evaluate('NileAccount.signOut()');wait_for(p,'!NileAccount.isSignedIn()')
 if p.locator('#nileAcctDialog[open] .na-close').count():p.locator('#nileAcctDialog[open] .na-close').click()
 ui_auth(p,'login',5,'synth-g5','pass-g5-test');wait_for(p,"NileAccount.isSignedIn()&&NileAccount.getProfile().id==='child-5'");assert p.evaluate('arabicPractice.settings()')=={'read':True,'hints':False};assert not leaks,leaks
 for req in backend.requests:
  if req.get('sub')=='save':assert 'utterance' not in json.dumps(req.get('body')) and 'speechText' not in json.dumps(req.get('body'))
 print('PASS named-account/guest settings isolation, sync and reload (mock API; no production calls)',flush=True);b.close()
