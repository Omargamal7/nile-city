"""Real native touch Home placement feedback, ownership, and invalid recovery.

Run after build.py + web_build.py. By default use the built offline Grade 5 and
Grade 6 entry pages. Optional NILE_HOME_TEST_G5_URL/G6_URL point at compact
source-derived local fixtures; guest profile only, no network.
"""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT=Path(__file__).resolve().parents[2]
CASES=[
    (360,640,'reduce',os.getenv('NILE_HOME_TEST_G5_URL',(ROOT/'midterm/build/index.html').as_uri())),
    (962,601,'no-preference',os.getenv('NILE_HOME_TEST_G6_URL',(ROOT/'midterm/build/g6t1/index.html').as_uri())),
]
PROBE="""()=>{const mount=NileHomeEngine.mount;window.NileHomeEngine={...NileHomeEngine,mount(opts){
    const host={...opts.host,commit(kind,next,details){if(kind==='place'&&window.rejectPlacementOnce){
        const mode=window.rejectPlacementOnce;window.rejectPlacementOnce=null;
        if(mode==='throw')throw Error('synthetic host fault');
        return {ok:false,reason:'raw-adapter-save-failure'};
    }return opts.host.commit(kind,next,details)}};
    return window.testHome=mount({...opts,host});
}}}"""
def btn(page,name):return page.get_by_role('button',name=name,exact=True)
def state(page):return page.evaluate('clubBank.homeHost().snapshot()')
def tap(page,kind,id=None,dest=None):
    # Search production hit-testing only; every state change is an actual touch.
    point=page.evaluate("""({kind,id,dest})=>{
      const c=document.querySelector('.nh-canvas'),r=c.getBoundingClientRect();let best=null,score=Infinity;
      for(let y=r.top+5;y<r.bottom-5;y+=4)for(let x=r.left+5;x<r.right-5;x+=4){
       if(document.elementFromPoint(x,y)!==c)continue;
       const h=testHome.pick(x,y);if(h?.kind!==kind||(id&&h.instanceId!==id))continue;
       if(!dest)return {x,y};
       const d=Math.hypot(h.x-dest[0],h.z-dest[1]);if(d<score){best={x,y};score=d;}
      }return best;
    }""",{'kind':kind,'id':id,'dest':dest})
    assert point,(kind,id,dest);page.touchscreen.tap(point['x'],point['y'])
def feedback(page,status,word):
    p=page.locator('.nh-placement');assert p.is_visible();assert p.get_attribute('data-state')==status
    n=p.locator('.nh-note');assert n.is_visible() and n.get_attribute('role')=='status' and n.get_attribute('aria-live')=='polite'
    assert word.lower() in n.inner_text().lower(),n.inner_text()
    assert page.locator('.nh-note').count()==1
    assert (not btn(page,'Place').is_disabled())==(status=='valid')
    metrics=p.evaluate("""e=>{
      const n=e.querySelector('.nh-note'),a=n.getBoundingClientRect(),f=e.getBoundingClientRect(),
      boxes=[...e.querySelectorAll('button')].map(b=>b.getBoundingClientRect()),
      color=s=>s.match(/[\\d.]+/g).slice(0,3).map(Number).map(v=>{v/=255;return v<=.04045?v/12.92:Math.pow((v+.055)/1.055,2.4)}),
      lum=c=>c[0]*.2126+c[1]*.7152+c[2]*.0722,t=getComputedStyle(n),g=lum(color(t.color)),bg=lum(color(t.backgroundColor));
      return {visible:document.elementFromPoint(a.x+a.width/2,a.y+a.height/2)===n&&a.width>0&&a.height>0,
       fit:f.left>=0&&f.top>=0&&f.right<=innerWidth&&f.bottom<=innerHeight,
       buttons:boxes.every(b=>b.width>=44&&b.height>=44&&b.top>=a.bottom&&b.right<=f.right),
       font:parseFloat(t.fontSize),contrast:(Math.max(g,bg)+.05)/(Math.min(g,bg)+.05),fitsText:n.scrollHeight<=n.clientHeight+1};
    }""")
    assert metrics['visible'] and metrics['fit'] and metrics['buttons'] and metrics['font']>=16 and metrics['contrast']>=4.5 and metrics['fitsText'],metrics
    return metrics
def shot(p,name):
    if os.getenv('HOME_SHOTS'):
        out=Path(os.environ['HOME_SHOTS']);out.mkdir(parents=True,exist_ok=True);p.screenshot(path=str(out/name))
with sync_playwright() as pw:
    for w,h,motion,url in CASES:
        browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or None,args=['--no-sandbox','--single-process','--no-zygote','--enable-unsafe-swiftshader','--use-angle=swiftshader','--disable-dev-shm-usage'])
        c=browser.new_context(viewport={'width':w,'height':h},has_touch=True,reduced_motion=motion,offline=True)
        page=c.new_page();errors=[];page.on('pageerror',lambda e:errors.append(str(e)));page.goto(url,wait_until='domcontentloaded',timeout=90000)
        page.evaluate("()=>{for(let i=0;i<20;i++)clubBank.answer({game:'kit',id:'placement-fixture-'+i,right:true,ms:2200})}")
        page.evaluate('shelf().house.coins+=3500;saveClub()');earned=page.evaluate('clubBank.coins');assert earned>=3500
        page.evaluate(PROBE);page.locator('.pHouse').tap();page.get_by_role('button',name='My Home',exact=False).tap();page.locator('.nh-root').wait_for(timeout=30000)
        page.wait_for_function('()=>testHome.snapshot().items.length>0')
        orig=state(page)
        sofa=next(i for i in orig['state']['items'] if i['typeId']=='home-sofa')
        table=next(i for i in orig['state']['items'] if i['typeId']=='home-table')
        # Make a known free, legal spot, retaining the starter sofa in inventory.
        btn(page,'Furnish').tap();btn(page,'Hide catalog').tap();tap(page,'item',sofa['instanceId']);btn(page,'Store').tap()
        assert state(page)['available']['home-sofa']==1
        btn(page,'Furnish').tap();btn(page,'Armchair 3500 coins').tap()
        assert state(page)['coins']==earned-3500 and state(page)['available']['home-chair']==1
        feedback(page,'choose','Tap an open place');shot(page,f'{w}-choose.png')
        tap(page,'item',table['instanceId'],dest=(table['x'],table['z']));feedback(page,'blocked','occupied');shot(page,f'{w}-blocked.png')
        assert state(page)['coins']==earned-3500 and state(page)['available']['home-chair']==1
        # Cancel retains purchase and returns to the inventory; no second charge.
        btn(page,'Cancel').tap();assert page.locator('.nh-placement').is_hidden()
        btn(page,'Armchair 1 ready to place').tap();assert state(page)['coins']==earned-3500
        tap(page,'floor',dest=(sofa['x'],sofa['z']));feedback(page,'valid','Ready to place');shot(page,f'{w}-valid.png')
        # Inject a rejected commit at the real engine adapter boundary, *after*
        # a valid preview. The native button must not confuse this with overlap.
        page.evaluate("mode=>window.rejectPlacementOnce=mode",'throw' if w==360 else 'reject')
        btn(page,'Place').tap();feedback(page,'blocked','Could not save placement');shot(page,f'{w}-save-rejected.png')
        refused=state(page);assert refused['coins']==earned-3500 and refused['available']['home-chair']==1
        assert not any(i['typeId']=='home-chair' for i in refused['state']['items'])
        tap(page,'floor',dest=(sofa['x'],sofa['z']));feedback(page,'valid','Ready to place')
        btn(page,'Place').tap();assert page.locator('.nh-placement').is_hidden()
        placed=state(page);chair=next(i for i in placed['state']['items'] if i['typeId']=='home-chair');assert placed['available']['home-chair']==0 and placed['coins']==earned-3500
        btn(page,'Hide catalog').tap();tap(page,'item',chair['instanceId']);btn(page,'Store').tap()
        assert state(page)['available']['home-chair']==1 and state(page)['coins']==earned-3500
        btn(page,'Furnish').tap();btn(page,'Armchair 1 ready to place').tap();tap(page,'floor',dest=(chair['x'],chair['z']));feedback(page,'valid','Ready to place')
        btn(page,'Place').tap();finished=state(page);assert finished['available']['home-chair']==0 and finished['coins']==earned-3500
        assert sum(i['typeId']=='home-chair' for i in finished['state']['items'])==1 and finished['available']['home-sofa']==1
        btn(page,'Clubhouse').tap();page.reload(wait_until='domcontentloaded',timeout=90000)
        restored=state(page);assert restored['coins']==finished['coins'] and restored['state']['items']==finished['state']['items']
        assert not errors,errors
        print(f'PASS {w}x{h} {motion}: visible live status, contrast/44px, native invalid + rejected-save recovery, buy/cancel/re-place/store/reload, one charge',flush=True)
        browser.close()
