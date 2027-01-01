"""Actual optional cooking station reward, visual feedback and reduced-motion coverage."""
import os,math,time
from pathlib import Path
from playwright.sync_api import sync_playwright
URL=os.getenv('NILE_HOME_TEST_URL',(Path(__file__).resolve().parents[2]/'midterm/build/g6t1/index.html').as_uri())
PROBE="""()=>{
 const mount=NileHomeEngine.mount;window.NileHomeEngine={...NileHomeEngine,mount(opts){
    let T=opts.THREE,avatar,action=null;
    const art={...opts.art,createAvatar(...a){avatar=opts.art.createAvatar(...a);return avatar},
      createItem(...a){const m=opts.art.createItem(...a);if(a[1]==='home-kitchen'){const set=m.setState;m.setState=(s,dt)=>{set(s,dt);if(s&&s.id==='cook')window.petActionState={...s,head:m.root.getObjectByName("CookingPan").rotation.x,tail:m.root.getObjectByName("CookingPan").rotation.z,steam:m.root.getObjectByName("CookingSteam").visible}}}return m}};
    const R=class extends T.WebGLRenderer{constructor(...a){super(...a);const draw=this.render.bind(this);this.render=(scene,camera)=>{draw(scene,camera);
      window.homeScreenAt=(x,z,y=0)=>{const p=new T.Vector3(x,y,z).project(camera),r=opts.canvas.getBoundingClientRect();return{x:r.left+(p.x+1)*r.width/2,y:r.top+(1-p.y)*r.height/2}};
      const p=avatar.root.position;window.avatarWorld={x:p.x,y:p.y,z:p.z};
      if(action&&action.type==='pose'&&action.phase==='loop'&&action.pose==='cook'){window.petFrames.push({pose:action.pose,x:p.x,y:p.y,z:p.z,head:avatar.root.rotation.y,visual:window.petActionState||null});}
    }}};
    window.homeEvents=[];window.petFrames=[];window.testHome=mount({...opts,art,THREE:{...T,WebGLRenderer:R},emit(e){if(e.type==='pose')action=e;homeEvents.push(e);opts.emit?.(e)}});return testHome;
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
    wait(page,"avatarWorld.y<.04 && homeEvents.some(e=>e.type==='pose'&&e.phase==='exit'&&e.pose==='cook')",30)
with sync_playwright() as pw:
    for w,h,motion in [(360,640,'reduce'),(962,601,'no-preference')]:
        if os.getenv('HOME_SIZE') and str(w)!=os.getenv('HOME_SIZE'):continue
        b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or None,args=['--no-sandbox','--single-process','--no-zygote','--enable-unsafe-swiftshader','--use-angle=swiftshader','--disable-dev-shm-usage','--disable-background-timer-throttling','--disable-renderer-backgrounding','--disable-backgrounding-occluded-windows'])
        c=b.new_context(viewport={'width':w,'height':h},has_touch=True,reduced_motion=motion)
        page=c.new_page();errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
        page.add_init_script("""{const D=Date;window.__rewardDay=0;class TestDate extends D{constructor(...a){super(...(a.length?a:[D.now()+window.__rewardDay*86400000]))}static now(){return D.now()+window.__rewardDay*86400000}}window.Date=TestDate}""")
        page.goto(URL,wait_until='domcontentloaded',timeout=60000)
        assert page.evaluate("clubBank.coins===0&&!clubBank.buy('home-kitchen')")
        for day in range(2):page.evaluate("(day)=>{window.__rewardDay=day;for(let i=0;i<30;i++)clubBank.answer({game:'kit',id:'cook-'+day+'-'+i,right:true,ms:2200})}",day)
        assert page.evaluate('clubBank.coins')==6000;page.evaluate('shelf().house.coins+=16200;saveClub()')
        page.evaluate(PROBE);page.locator('.pHouse').click();page.get_by_role('button',name='My Home',exact=False).click();page.locator('.nh-root').wait_for(timeout=20000);wait(page,'!!window.testHome')
        btn(page,'Furnish').click();btn(page,'Cooking station 18000 coins').click()
        assert state(page)['coins']==4200
        for dest in [(-3.7,1.3),(-4.5,.9),(-3.75,2.2)]:
            tap(page,'floor',dest=dest)
            if btn(page,'Place').is_enabled():break
        btn(page,'Place').click();cat=next(i for i in state(page)['state']['items'] if i['typeId']=='home-kitchen')
        print('Kitchen placed',w,cat,flush=True)
        btn(page,'Explore').click();tap(page,'item',cat['instanceId']);btn(page,'Follow view').click();btn(page,'Cook a meal').click()
        wait(page,"petFrames.filter(f=>f.pose==='cook').length>=6",100)
        frames=page.evaluate("petFrames.filter(f=>f.pose==='cook')")
        assert all(f['visual']['id']=='cook' and f['visual']['steam'] and abs(f['y'])<.03 and math.hypot(f['x']-cat['x'],f['z']-cat['z'])>.6 for f in frames),frames[-3:]
        positions={(round(f['visual']['head'],4),round(f['visual']['tail'],4)) for f in frames};assert (len(positions)==1 if motion=='reduce' else len(positions)>1),(motion,positions)
        if w==962:shot(page,'cooking-tablet.png')
        joystick_exit(page)
        btn(page,'Furnish').click();btn(page,'Hide catalog').click();tap(page,'item',cat['instanceId']);btn(page,'Store').click()
        assert not any(i['instanceId']==cat['instanceId'] for i in state(page)['state']['items']) and state(page)['coins']==4200
        btn(page,'Furnish').click();btn(page,'Cooking station 1 ready to place').click();tap(page,'floor',dest=(-3.7,1.3));btn(page,'Place').click()
        restored=next(i for i in state(page)['state']['items'] if i['typeId']=='home-kitchen')
        assert restored['instanceId']!=cat['instanceId'] and state(page)['coins']==4200
        btn(page,'Clubhouse').click();page.reload(wait_until='domcontentloaded');page.locator('.pHouse').click();page.get_by_role('button',name='My Home',exact=False).click();page.locator('.nh-root').wait_for(timeout=20000);assert state(page)['coins']==4200 and any(i==restored for i in state(page)['state']['items'])
        assert not errors,errors
        print(f'PASS {w}x{h} {motion}: Cooking station earned, bought, placed, cook, joystick exit, store/re-place/reload',flush=True);b.close()
