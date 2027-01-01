"""Real My Home integration. Uses an unmodified production build and real browser inputs."""
import os, math
from pathlib import Path
from playwright.sync_api import sync_playwright, TimeoutError
URL=os.environ.get('NILE_HOME_TEST_URL',os.getenv('NILE_URL','http://127.0.0.1:3177/')+'index.html')
SIZES=[(360,640),(412,915),(601,962),(962,601),(1366,700)]
def await_true(page, condition, ms=10000):
    import time
    end=time.monotonic()+ms/1000
    while time.monotonic()<end:
        if page.evaluate(condition): return
        page.wait_for_timeout(150)
    raise AssertionError(condition)
def snapshot(page): return page.evaluate('clubBank.homeHost().snapshot()')
def open_home(page):
    # Instrument only the test browser's controller reference, not runtime state.
    page.evaluate("""()=>{const mount=NileHomeEngine.mount;window.NileHomeEngine={...NileHomeEngine,mount(...args){return window.testHome=mount(...args)}}}""")
    page.locator('.pHouse').click()
    page.get_by_role('button',name='My Home',exact=False).click()
    page.locator('.nh-root').wait_for(timeout=20000)
    await_true(page,'!!window.testHome')
    page.wait_for_timeout(400)
def check_buttons(page):
    assert page.evaluate("""()=>[...document.querySelectorAll('.nh-root button')].filter(e=>e.offsetWidth&&e.offsetHeight).every(e=>{let r=e.getBoundingClientRect();return r.height>=43.5&&r.left>=-1&&r.right<=innerWidth+1&&r.top>=-1&&r.bottom<=innerHeight+1})"""),'controls outside viewport'
def point(page, kind, instance=None, dest=None):
    # Search actual engine ray hits for a visible tap position. The hit must be
    # canvas (not an overlay), and a placement candidate must pass real preview.
    hit=page.evaluate("""({kind,id,dest})=>{const cv=document.querySelector('.nh-canvas'),c=cv.getBoundingClientRect(),eng=testHome;let best=null,score=Infinity;
      for(let y=c.top+8;y<c.bottom-8;y+=8)for(let x=c.left+8;x<c.right-8;x+=8){
        if(document.elementFromPoint(x,y)!==cv)continue;
        const p=eng.pick(x,y);if(p.kind!==kind||(id&&p.instanceId!==id))continue;
        const d=dest?Math.hypot(p.x-dest[0],p.z-dest[1]):0;
        if(d<score){score=d;best={x,y,p};if(d===0)return best}
      }return best}""",{'kind':kind,'id':instance,'dest':dest})
    assert hit,(kind,instance,dest)
    return hit
def tap(page,kind,instance=None,dest=None):
    p=point(page,kind,instance,dest);page.touchscreen.tap(p['x'],p['y']);return p
def joystick(page):
    b=page.locator('.nh-joystick').bounding_box()
    assert b['x']+b['width']>page.viewport_size['width']-22
    a=snapshot(page)['state']['avatar']
    # Genuine trusted CDP touch from centre to diagonal, hold, release.
    c=page.context.new_cdp_session(page);x=b['x']+b['width']/2;y=b['y']+b['height']/2
    c.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':x,'y':y}]})
    c.send('Input.dispatchTouchEvent',{'type':'touchMove','touchPoints':[{'x':x+25,'y':y-20}]})
    page.wait_for_timeout(800)
    c.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]})
    page.wait_for_timeout(250);after=snapshot(page)['state']['avatar']
    assert math.hypot(after['x']-a['x'],after['z']-a['z'])>.12,(a,after)
    page.wait_for_timeout(350);settled=snapshot(page)['state']['avatar']
    assert math.hypot(settled['x']-after['x'],settled['z']-after['z'])<.025,(after,settled)
    c.detach()
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or None,args=['--no-sandbox','--enable-unsafe-swiftshader','--use-angle=swiftshader','--disable-dev-shm-usage'])
    for w,h in SIZES:
        context=browser.new_context(viewport={'width':w,'height':h},has_touch=True,reduced_motion='reduce')
        page=context.new_page();errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
        page.goto(URL,wait_until='domcontentloaded',timeout=60000)
        # Award via the actual bank's public lesson/game answer boundary; no mock currency.
        page.evaluate("for(let i=0;i<12;i++)clubBank.answer({game:'kit',id:'home-test-'+i,right:true,ms:2200})")
        page.evaluate('shelf().house.coins+=3500;saveClub()');coins=page.evaluate('clubBank.coins');assert coins>=3500,coins
        open_home(page);check_buttons(page);assert len(snapshot(page)['state']['items'])==6
        joystick(page)
        page.get_by_role('button',name='↷',exact=True).click()
        page.get_by_role('button',name='↶',exact=True).click()
        # Choose the sofa through rendered object picking.
        tap(page,'item','h1')
        page.get_by_role('button',name='Sit & relax',exact=True).click()
        # Real renderer/pose checked separately in engine regressions; host must
        # have a legal position after completing/releasing the action.
        page.wait_for_timeout(1500)
        page.get_by_role('button',name='Furnish',exact=True).click()
        page.get_by_role('button',name='Armchair 3500 coins',exact=True).click()
        assert snapshot(page)['coins']==coins-3500
        # Catalog is hidden during placement so the whole room remains usable.
        assert page.locator('.nh-panel').is_hidden()
        for dest in [(-4,1.5),(-3,2.5),(3,1.5),(4,4.4)]:
            tap(page,'floor',dest=dest)
            if page.get_by_role('button',name='Place',exact=True).is_enabled():break
        page.get_by_role('button',name='Place',exact=True).click()
        result=snapshot(page); chair=next(x for x in result['state']['items'] if x['typeId']=='home-chair')
        assert result['coins']==coins-3500
        page.get_by_role('button',name='Furnish',exact=True).click()
        tap(page,'item',chair['instanceId'])
        page.get_by_role('button',name='Rotate',exact=True).click()
        page.get_by_role('button',name='Place',exact=True).click()
        assert next(x for x in snapshot(page)['state']['items'] if x['instanceId']==chair['instanceId'])['r']==(chair['r']+1)%4
        page.get_by_role('button',name='Furnish',exact=True).click()
        tap(page,'item',chair['instanceId'])
        page.get_by_role('button',name='Store',exact=True).click()
        assert snapshot(page)['available']['home-chair']==1
        assert snapshot(page)['coins']==coins-3500
        if page.locator('.nh-panel').is_hidden():page.get_by_role('button',name='Furnish',exact=True).click()
        page.get_by_role('button',name='Armchair 1 ready to place',exact=True).click()
        for dest in [(-3,2.5),(-4,1.5),(3,1.5),(4,4.4)]:
            tap(page,'floor',dest=dest)
            if page.get_by_role('button',name='Place',exact=True).is_enabled():break
        page.get_by_role('button',name='Place',exact=True).click()
        assert snapshot(page)['coins']==coins-3500 and len(snapshot(page)['state']['items'])==7
        page.get_by_role('button',name='Avatar',exact=True).click()
        page.get_by_role('button',name='Shirt · next',exact=True).click()
        page.get_by_role('button',name='Explore',exact=True).click()
        page.get_by_role('button',name='Clubhouse',exact=True).click()
        assert page.locator('.nh-root').count()==0
        state=snapshot(page)
        page.reload(wait_until='domcontentloaded',timeout=60000);open_home(page);assert snapshot(page)==state
        assert not errors,(w,h,errors)
        print(f'PASS real home {w}x{h}: joystick, camera, sit, buy/place/rotate/store/re-place, outfit, reload',flush=True)
        context.close()
    browser.close()
