"""Actual pool + Jacuzzi reward gameplay, with test calendar advanced to earn luxury coins."""
import os,math,time
from pathlib import Path
from playwright.sync_api import sync_playwright
URL=os.getenv('NILE_HOME_TEST_URL',(Path(__file__).resolve().parents[2]/'midterm/build/g6t1/index.html').as_uri())
PROBE="""()=>{
 const mount=NileHomeEngine.mount;window.NileHomeEngine={...NileHomeEngine,mount(opts){
    let T=opts.THREE,avatar,action=null;
    const art={...opts.art,createAvatar(...a){avatar=opts.art.createAvatar(...a);return avatar},
      createItem(...a){const m=opts.art.createItem(...a);if(['home-pool','home-jacuzzi'].includes(a[1])){const set=m.setState;m.setState=(s,dt)=>{set(s,dt);if(s&&['swim','soak'].includes(s.id))window.waterActionState={...s}}}return m}};
    const R=class extends T.WebGLRenderer{constructor(...a){super(...a);const draw=this.render.bind(this);this.render=(scene,camera)=>{draw(scene,camera);
      window.homeScreenAt=(x,z,y=0)=>{const p=new T.Vector3(x,y,z).project(camera),r=opts.canvas.getBoundingClientRect();return{x:r.left+(p.x+1)*r.width/2,y:r.top+(1-p.y)*r.height/2}};
      const p=avatar.root.position;window.avatarWorld={x:p.x,y:p.y,z:p.z};
      if(action&&action.type==='pose'&&action.phase==='loop'&&['swim','soak'].includes(action.pose)){window.waterFrames.push({pose:action.pose,x:p.x,y:p.y,z:p.z,head:avatar.root.rotation.y,visual:window.waterActionState||null});}
    }}};
    window.homeEvents=[];window.waterFrames=[];window.testHome=mount({...opts,art,THREE:{...T,WebGLRenderer:R},emit(e){if(e.type==='pose')action=e;homeEvents.push(e);opts.emit?.(e)}});return testHome;
 }};
}"""
def wait(page,expr,timeout=100):
    end=time.monotonic()+timeout;last=time.monotonic()
    while time.monotonic()<end:
        if page.evaluate(expr):return
        if time.monotonic()-last>20:
            print('WAIT',expr,page.evaluate('({world:avatarWorld,events:homeEvents.slice(-2)})'),flush=True);last=time.monotonic()
        page.wait_for_timeout(150)
    raise AssertionError(expr)
def state(page):return page.evaluate('clubBank.homeHost().snapshot()')
def btn(page,label):return page.get_by_role('button',name=label,exact=True)
def tap(page,kind,instance=None,dest=None):
    p=page.evaluate("""({kind,id,dest})=>{
      const cv=document.querySelector('.nh-canvas'),c=cv.getBoundingClientRect(),eng=testHome;let best=null,score=Infinity;
      const check=(x,y)=>{if(document.elementFromPoint(x,y)!==cv)return;
       const p=eng.pick(x,y);if(p.kind!==kind||(id&&p.instanceId!==id))return;
       const d=dest?Math.hypot(p.x-dest[0],p.z-dest[1]):0;if(d<score){score=d;best={x,y,p}}};
      const item=id?eng.snapshot().items.find(i=>i.instanceId===id):null,point=dest?{x:dest[0],z:dest[1]}:item;
      if(point&&window.homeScreenAt){
       for(const yy of item?[.35,.60,1.0,.1,0]:[0]){
        const q=homeScreenAt(point.x,point.z,yy);
        for(const dy of [0,-5,5,-12,12,-22,22])for(const dx of [0,-5,5,-12,12,-22,22])check(q.x+dx,q.y+dy);
        if(best&&(!dest||score<.12))return best;
       }
       if(best&&score<.75)return best;
      }
      for(let y=c.top+6;y<c.bottom-6;y+=6)for(let x=c.left+6;x<c.right-6;x+=6){check(x,y);if(best&&(!dest||score<.1))return best}
      return best}""",{'kind':kind,'id':instance,'dest':dest})
    assert p,(kind,instance,dest)
    page.touchscreen.tap(p['x'],p['y']);return p
def shot(page,name):
    if os.getenv('HOME_SHOTS'):
        d=Path(os.environ['HOME_SHOTS']);d.mkdir(parents=True,exist_ok=True);page.screenshot(path=str(d/name))
def joystick_exit(page):
    j=page.locator('.nh-joystick').bounding_box();x=j['x']+j['width']/2;y=j['y']+j['height']/2
    c=page.context.new_cdp_session(page)
    c.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':x,'y':y}]})
    c.send('Input.dispatchTouchEvent',{'type':'touchMove','touchPoints':[{'x':x-19,'y':y-22}]})
    page.wait_for_timeout(1300)
    c.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]});c.detach()
    wait(page,"avatarWorld.y<.04 && homeEvents.some(e=>e.type==='pose'&&e.phase==='exit'&&['swim','soak'].includes(e.pose))",30)
with sync_playwright() as pw:
    for w,h,motion in [(360,640,'reduce'),(962,601,'no-preference'),(1366,700,'no-preference')]:
        if os.getenv('HOME_SIZE') and str(w)!=os.getenv('HOME_SIZE'):continue
        b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or None,args=['--no-sandbox','--single-process','--no-zygote','--enable-unsafe-swiftshader','--use-angle=swiftshader','--disable-dev-shm-usage','--disable-background-timer-throttling','--disable-renderer-backgrounding','--disable-backgrounding-occluded-windows'])
        c=b.new_context(viewport={'width':w,'height':h},has_touch=True,reduced_motion=motion)
        page=c.new_page();errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
        page.add_init_script("""{const D=Date;window.__rewardDay=0;class TestDate extends D{constructor(...a){super(...(a.length?a:[D.now()+window.__rewardDay*86400000]))}static now(){return D.now()+window.__rewardDay*86400000}}window.Date=TestDate}""")
        page.goto(URL,wait_until='domcontentloaded',timeout=60000)
        assert page.evaluate("clubBank.coins===0&&!clubBank.buy('home-pool')&&!clubBank.buy('home-jacuzzi')")
        for day in range(11):
            page.evaluate("(day)=>{window.__rewardDay=day;for(let i=0;i<30;i++)clubBank.answer({game:'kit',id:'water-'+day+'-'+i,right:true,ms:2200})}",day)
        earned=page.evaluate('clubBank.coins');assert earned==33000,earned;page.evaluate('shelf().house.coins+=139500;saveClub()');earned=page.evaluate('clubBank.coins')
        page.evaluate(PROBE);page.locator('.pHouse').click();page.get_by_role('button',name='My Home',exact=False).click();page.locator('.nh-root').wait_for(timeout=20000);wait(page,'!!window.testHome')
        btn(page,'Garden view').click();btn(page,'Furnish').click();btn(page,'Swimming pool 65000 coins').click()
        assert state(page)['coins']==earned-65000
        tap(page,'floor',dest=(.6,4.5));assert not btn(page,'Place').is_enabled()
        for dest in [(3.65,7.50),(3.4,7.55),(3.5,7.3)]:
            tap(page,'floor',dest=dest)
            if btn(page,'Place').is_enabled():break
        btn(page,'Place').click();pool=next(i for i in state(page)['state']['items'] if i['typeId']=='home-pool')
        print('Pool placed',w,pool,flush=True)
        btn(page,'Jacuzzi 90000 coins').click()
        assert state(page)['coins']==earned-155000
        for dest in [(-1.5,7.6),(-1.6,7.3),(-2.0,7.5)]:
            tap(page,'floor',dest=dest)
            if btn(page,'Place').is_enabled():break
        btn(page,'Place').click();jac=next(i for i in state(page)['state']['items'] if i['typeId']=='home-jacuzzi')
        btn(page,'Explore').click();tap(page,'item',pool['instanceId']);btn(page,'Follow view').click();btn(page,'Swim').click()
        wait(page,"waterFrames.filter(f=>f.pose==='swim').length>=6",180)
        frames=page.evaluate("waterFrames.filter(f=>f.pose==='swim')")
        assert all(abs(f['y']-.33)<.015 and abs(f['x']-pool['x'])<=.49 and abs(f['z']-pool['z'])<=.19 for f in frames),(pool,frames[-4:])
        coords={(round(f['x'],3),round(f['z'],3)) for f in frames}
        assert (len(coords)==1 if motion=='reduce' else len(coords)>1),(motion,coords)
        saved=state(page)['state']['avatar'];assert math.hypot(saved['x']-pool['x'],saved['z']-pool['z'])>1.27
        if w==962:shot(page,'pool-swimming-tablet.png')
        joystick_exit(page)
        btn(page,'Garden view').click();tap(page,'item',jac['instanceId']);btn(page,'Follow view').click();btn(page,'Relax in Jacuzzi').click()
        wait(page,"waterFrames.filter(f=>f.pose==='soak').length>=5",180)
        soak=page.evaluate("waterFrames.filter(f=>f.pose==='soak')")
        assert all(abs(f['y']-.43)<.02 and abs(f['x']-jac['x'])<.02 and abs(f['z']-jac['z']-.22)<.02 for f in soak),(jac,soak[-4:])
        if w==962:shot(page,'jacuzzi-relax-tablet.png')
        # Switch mode while soaking; cleanup must put the avatar back on the legal approach.
        btn(page,'Garden view').click();btn(page,'Furnish').click();btn(page,'Hide catalog').click();tap(page,'item',jac['instanceId']);btn(page,'Store').click()
        assert state(page)['coins']==earned-155000 and state(page)['available']['home-jacuzzi']==1
        btn(page,'Furnish').click();btn(page,'Jacuzzi 1 ready to place').click()
        for dest in [(-1.7,7.8),(-1.5,7.4),(-2.0,7.5)]:
            tap(page,'floor',dest=dest)
            if btn(page,'Place').is_enabled():break
        btn(page,'Place').click();ss=state(page)
        assert ss['coins']==earned-155000 and ss['available']['home-jacuzzi']==0
        btn(page,'Clubhouse').click();page.reload(wait_until='domcontentloaded',timeout=60000)
        page.locator('.pHouse').click();page.get_by_role('button',name='My Home',exact=False).click();page.locator('.nh-root').wait_for(timeout=20000)
        assert state(page)==ss
        assert not errors,(w,errors)
        print(f'PASS {w}x{h} {motion}: luxury rewards earned over calendar-day fixture, buy/place, swim motion & legal save, joystick exit, soak, store/re-place/reload',flush=True)
        b.close()
