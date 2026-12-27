"""Real My Home compatibility and retry regression; run on a built Grade 6 page.
Uses isolated guest context, no account or network. No-WebGL is an explicit test
condition, not a claim that this is the cause of any physical-device failure.
"""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT=Path(__file__).resolve().parents[2]
URL=os.getenv('NILE_HOME_TEST_URL',(ROOT/'midterm/build/g6t1/index.html').as_uri())
OUT=os.getenv('HOME_SHOTS')
ARGS=['--no-sandbox','--single-process','--no-zygote','--enable-unsafe-swiftshader','--use-angle=swiftshader','--disable-dev-shm-usage']
COUNT_CONTEXTS="""()=>{const original=HTMLCanvasElement.prototype.getContext;window.homeContexts=new Set();
 HTMLCanvasElement.prototype.getContext=function(kind,...args){if(String(kind).startsWith('webgl'))homeContexts.add(this);return original.call(this,kind,...args)};}"""

def state(p):return p.evaluate('JSON.stringify(clubBank.homeHost().snapshot())')
def enter(p):
    p.locator('.pHouse').click();p.get_by_role('button',name='My Home',exact=False).click()
def shot(p,name):
    if OUT:
        target=Path(OUT);target.mkdir(parents=True,exist_ok=True);p.screenshot(path=str(target/(name+'.png')))
def fallback(p,reason):
    card=p.locator('.hHomeFallback');card.wait_for(timeout=20000)
    assert card.get_attribute('data-reason')==reason
    assert p.locator('#hHomeFallbackTitle').evaluate('(n)=>document.activeElement===n')
    for label in ['Try My Home again','Return to clubhouse','Open original garden']:
        b=p.get_by_role('button',name=label,exact=True);box=b.bounding_box();assert b.is_visible() and box['height']>=44 and box['y']+box['height']<=p.viewport_size['height'],(label,box,p.viewport_size)
    assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
    assert p.get_by_text('Your coins, furniture and progress are safe.',exact=False).is_visible()
    assert p.get_by_text('WebGL 2',exact=False).count()==int(reason=='webgl')

with sync_playwright() as pw:
    for w,h in [(360,640),(962,601)]:
        for disabled in (True,False):
            args=ARGS+(['--disable-webgl'] if disabled else [])
            b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or None,args=args)
            c=b.new_context(viewport={'width':w,'height':h},has_touch=True,reduced_motion='reduce',offline=True)
            p=c.new_page();errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
            p.goto(URL,wait_until='domcontentloaded',timeout=60000);p.evaluate(COUNT_CONTEXTS)
            # A real successful answer creates saved progress before any attempt to open.
            p.evaluate("clubBank.answer({game:'kit',id:'home-compat-test',right:true,ms:2200})")
            saved=state(p)
            if disabled:
                enter(p);fallback(p,'webgl');shot(p,f'no-webgl-{w}');assert state(p)==saved
                assert p.evaluate('homeContexts.size')==1,'unused probe canvas allocated'
                p.get_by_role('button',name='Try My Home again',exact=True).tap();fallback(p,'webgl');assert state(p)==saved
                assert p.evaluate('homeContexts.size')==2
                p.get_by_role('button',name='Open original garden',exact=True).tap();p.get_by_role('heading',name='Garden',exact=True).wait_for();assert state(p)==saved
                p.evaluate("houseOpen('home')");p.get_by_role('button',name='My Home',exact=False).tap();fallback(p,'webgl')
                p.get_by_role('button',name='Return to clubhouse',exact=True).tap();p.get_by_role('button',name='My Home',exact=False).wait_for();assert state(p)==saved
            else:
                # Fail art after a real renderer starts. The failure must be generic,
                # release the renderer exactly once and let Retry succeed without loss.
                p.evaluate("""()=>{const original=NileHomeEngine.mount;window.failedDisposals=0;window.failedContextLosses=0;let once=true;
                 window.NileHomeEngine={...NileHomeEngine,mount(opts){if(!once)return original(opts);once=false;
                  const T=opts.THREE, R=class extends T.WebGLRenderer{constructor(...a){super(...a);const dispose=this.dispose.bind(this),lose=this.forceContextLoss.bind(this);this.dispose=()=>{window.failedDisposals++;dispose()};this.forceContextLoss=()=>{window.failedContextLosses++;lose()}}};
                  return original({...opts,THREE:{...T,WebGLRenderer:R},art:{...opts.art,createWorld(){throw Error('intentional QA art failure')}}});}};}""")
                enter(p);fallback(p,'load');shot(p,f'art-failure-{w}');assert state(p)==saved
                assert p.evaluate('homeContexts.size===1 && failedDisposals===1 && failedContextLosses===1'),p.evaluate('({contexts:homeContexts.size,disposals:failedDisposals,losses:failedContextLosses})')
                p.get_by_role('button',name='Try My Home again',exact=True).tap();p.locator('.nh-root').wait_for(timeout=20000)
                assert p.evaluate('homeContexts.size')==2,'healthy retry created extra probe context'
                assert p.locator('.nh-joystick').is_visible() and state(p)==saved
                p.get_by_role('button',name='Follow view',exact=True).tap();p.wait_for_timeout(350);shot(p,f'success-{w}')
                p.get_by_role('button',name='Clubhouse',exact=True).tap();assert state(p)==saved
            assert not errors,errors
            print(f'PASS {w}x{h} {"no-WebGL" if disabled else "art failure/retry"}: one context/attempt, clear 44px actions, unchanged guest reward/snapshot',flush=True)
            b.close()
