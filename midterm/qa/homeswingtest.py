"""Real My Home playable swing, bought with earned club coins, no mock economy."""
import os,math,time
from pathlib import Path
from playwright.sync_api import sync_playwright
URL=os.getenv('NILE_HOME_TEST_URL',(Path(__file__).resolve().parents[2]/'midterm/build/g6t1/index.html').as_uri())
SIZES=[(360,640,'reduce'),(412,915,'no-preference'),(601,962,'reduce'),(962,601,'no-preference'),(1366,700,'no-preference')]
PROBE="""()=>{
 const mount=NileHomeEngine.mount;
 window.NileHomeEngine={...NileHomeEngine,mount(opts){
  let avatar=null,swings=new Map(),T=opts.THREE;
  const art={...opts.art,createAvatar(...args){avatar=opts.art.createAvatar(...args);return avatar;},
   createItem(...args){const m=opts.art.createItem(...args);if(args[1]==='home-swing'){swings.set(m.root,m);const dispose=m.dispose;m.dispose=()=>{swings.delete(m.root);dispose()}}return m;}};
  window.swingPose=()=>{const row=[...swings.values()].find(m=>m.root.userData.homeInstanceId);if(!row)return null;
   let pivot;row.root.traverse(o=>{if(o.userData.homeSwingPivot)pivot=o});
   pivot.updateWorldMatrix(true,false);const p=new T.Vector3(0,-1.46,0).applyMatrix4(pivot.matrixWorld);
   return {angle:pivot.rotation.x,seat:{x:p.x,y:p.y,z:p.z},avatar:{x:avatar.root.position.x,y:avatar.root.position.y,z:avatar.root.position.z}};
  };
  const R=class extends T.WebGLRenderer{constructor(...a){super(...a);const draw=this.render.bind(this);this.render=(scene,camera)=>{draw(scene,camera);window.homeScreenAt=(x,z,y=0)=>{const p=new T.Vector3(x,y,z).project(camera),r=opts.canvas.getBoundingClientRect();return {x:r.left+(p.x+1)*r.width/2,y:r.top+(1-p.y)*r.height/2}}}}};
  window.homeEvents=[];window.testHome=mount({...opts,art,THREE:{...T,WebGLRenderer:R},emit(e){homeEvents.push(e);opts.emit?.(e)}});return testHome;
 }};
}"""
def wait(page,expr,timeout=30):
    end=time.monotonic()+timeout
    while time.monotonic()<end:
        if page.evaluate(expr):return
        page.wait_for_timeout(100)
    raise AssertionError(expr)
def state(page):return page.evaluate('clubBank.homeHost().snapshot()')
def tap(page,kind,instance=None,dest=None):
    hit=page.evaluate("""({kind,id,dest})=>{
      const cv=document.querySelector('.nh-canvas'),c=cv.getBoundingClientRect(),eng=testHome;let best=null,score=Infinity;
      const check=(x,y)=>{if(document.elementFromPoint(x,y)!==cv)return;
        const p=eng.pick(x,y);if(p.kind!==kind||(id&&p.instanceId!==id))return;
        const d=dest?Math.hypot(p.x-dest[0],p.z-dest[1]):0;
        if(d<score){score=d;best={x,y,p}}};
      // Project the intended world point through the real renderer camera, then
      // verify against actual hit-testing before dispatching a trusted touch.
      // This avoids millions of needless ray/triangle tests in software WebGL.
      if(window.homeScreenAt){
        const item=id?eng.snapshot().items.find(i=>i.instanceId===id):null;
        const point=dest?{x:dest[0],z:dest[1]}:item;
        if(point)for(const yy of item?[.35,.60,1.0,1.5,0]:[0]){
          const q=homeScreenAt(point.x,point.z,yy);for(const dy of [0,-5,5,-12,12,-22,22])for(const dx of [0,-5,5,-12,12,-22,22])check(q.x+dx,q.y+dy);
          if(best&&(!dest||score<.12))return best;
        }
        if(best&&score<.75)return best;
      }
      for(let y=c.top+6;y<c.bottom-6;y+=6)for(let x=c.left+6;x<c.right-6;x+=6){check(x,y);if(best&&(!dest||score<.10))return best}
      return best}""",{'kind':kind,'id':instance,'dest':dest})
    assert hit,(kind,instance,dest)
    page.touchscreen.tap(hit['x'],hit['y']);return hit
def btn(page,label):return page.get_by_role('button',name=label,exact=True)
def shot(page,name):
    d=os.getenv('HOME_SHOTS')
    if d:
        p=Path(d);p.mkdir(parents=True,exist_ok=True);page.screenshot(path=str(p/name))
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or None,args=['--no-sandbox','--enable-unsafe-swiftshader','--use-angle=swiftshader','--disable-dev-shm-usage','--disable-background-timer-throttling','--disable-renderer-backgrounding','--disable-backgrounding-occluded-windows'])
    for w,h,motion in SIZES:
        if os.getenv('HOME_SIZE') and str(w)!=os.getenv('HOME_SIZE'):continue
        context=browser.new_context(viewport={'width':w,'height':h},has_touch=True,reduced_motion=motion)
        page=context.new_page();errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
        page.goto(URL,wait_until='domcontentloaded',timeout=60000)
        page.evaluate("for(let i=0;i<30;i++)clubBank.answer({game:'kit',id:'swing-test-'+i,right:true,ms:2200})")
        page.evaluate('shelf().house.coins+=12000;saveClub()');before=page.evaluate('clubBank.coins');assert before>=12000
        page.evaluate(PROBE);page.locator('.pHouse').click();page.get_by_role('button',name='My Home',exact=False).click()
        page.locator('.nh-root').wait_for(timeout=20000);wait(page,'!!window.testHome')
        btn(page,'Garden view').click();btn(page,'Furnish').click();btn(page,'Garden swing 12000 coins').click()
        assert state(page)['coins']==before-12000
        # Default faces inward. Deliberately turn it outwards; placement must refuse
        # a pitch whose seat-access point lies beyond the garden.
        btn(page,'Rotate').click();btn(page,'Rotate').click()
        tap(page,'floor',dest=(1.0,8.55))
        assert not btn(page,'Place').is_enabled(),page.locator('.nh-note').inner_text()
        assert 'clear space' in page.locator('.nh-note').inner_text(),page.locator('.nh-note').inner_text()
        btn(page,'Rotate').click();btn(page,'Rotate').click()
        if not btn(page,'Place').is_enabled():
            for dest in [(1.0,8.55),(2.6,8.4),(-.5,8.5)]:
                tap(page,'floor',dest=dest)
                if btn(page,'Place').is_enabled():break
        btn(page,'Place').click()
        s=state(page);item=next(i for i in s['state']['items'] if i['typeId']=='home-swing')
        assert s['coins']==before-12000 and s['available']['home-swing']==0 and item['r']==2,s
        btn(page,'Explore').click();tap(page,'item',item['instanceId']);btn(page,'Swing').click()
        wait(page,"homeEvents.some(e=>e.type==='pose'&&e.pose==='swing'&&e.phase==='loop')",100)
        page.wait_for_timeout(500)
        if motion=='no-preference':
            wait(page,'Math.abs(swingPose()?.angle||0)>.05',20)
        p=page.evaluate('swingPose()');a=p['avatar'];b=p['seat']
        assert math.dist([a[k] for k in 'xyz'],[b[k] for k in 'xyz'])<.005,(w,h,p)
        if motion=='reduce':assert abs(p['angle'])<.001,p
        else:assert abs(p['angle'])>.05,p
        # Host saves the legal approach, never the oscillating render position.
        saved=state(page)['state']['avatar']
        assert math.hypot(saved['x']-item['x'],saved['z']-item['z'])>.825,(saved,item)
        if w==962:
            shot(page,'swing-tablet.png')
            btn(page,'+').click();btn(page,'+').click();page.wait_for_timeout(300);shot(page,'swing-tablet-zoom.png')
            btn(page,'Reset camera').click()
        # A real right-thumb touch cancels cleanly, gets the player off the seat,
        # and cannot continue moving when released.
        j=page.locator('.nh-joystick').bounding_box();cx=j['x']+j['width']/2;cy=j['y']+j['height']/2
        c=page.context.new_cdp_session(page)
        c.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':cx,'y':cy}]})
        c.send('Input.dispatchTouchEvent',{'type':'touchMove','touchPoints':[{'x':cx+22,'y':cy-20}]})
        page.wait_for_timeout(1250)
        c.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]});c.detach()
        wait(page,'Math.abs(swingPose().angle)<.001 && swingPose().avatar.y<.04',15)
        assert state(page)['coins']==before-12000
        btn(page,'Furnish').click();btn(page,'Hide catalog').click();tap(page,'item',item['instanceId']);btn(page,'Store').click()
        assert state(page)['available']['home-swing']==1 and state(page)['coins']==before-12000
        if page.locator('.nh-panel').is_hidden():btn(page,'Furnish').click()
        btn(page,'Garden swing 1 ready to place').click()
        for dest in [(2.8,7.6),(1.0,8.55),(-.5,8.5)]:
            tap(page,'floor',dest=dest)
            if btn(page,'Place').is_enabled():break
        btn(page,'Place').click();s=state(page)
        assert s['coins']==before-12000 and s['available']['home-swing']==0
        btn(page,'Clubhouse').click();page.reload(wait_until='domcontentloaded',timeout=60000)
        page.locator('.pHouse').click();page.get_by_role('button',name='My Home',exact=False).click();page.locator('.nh-root').wait_for(timeout=20000)
        assert state(page)==s,(w,h)
        assert not errors,(w,h,errors)
        print(f'PASS {w}x{h} {motion}: earn/buy, refuse blocked approach, seat/avatar synchronized, joystick exits, store/re-place and reload',flush=True)
        context.close()
    browser.close()
