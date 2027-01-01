"""Actual built game: garden navigation, close follow camera, planted flowers and optional watering."""
import os,math,time
from pathlib import Path
from playwright.sync_api import sync_playwright
URL=os.getenv('NILE_HOME_TEST_URL',(Path(__file__).resolve().parents[2]/'midterm/build/g6t1/index.html').as_uri())
PROBE="""()=>{
 const mount=NileHomeEngine.mount;window.NileHomeEngine={...NileHomeEngine,mount(opts){
    let flowers=null,T=opts.THREE,avatar;
    const art={...opts.art,createAvatar(...a){avatar=opts.art.createAvatar(...a);return avatar},
      createItem(...a){const m=opts.art.createItem(...a);if(a[1]==='home-flowers'){flowers=m;const set=m.setState;m.setState=(s,dt)=>{set(s,dt);window.waterState=s;let d;for(const ch of m.root.children)if(ch.isGroup&&ch.children.length===4&&ch.children.every(v=>v.material?.transparent))d=ch;window.waterDrops=d?{visible:d.visible,positions:d.children.map(v=>[v.position.x,v.position.y,v.position.z])}:null;if(window.waterDrops?.visible)(window.waterFrames||(window.waterFrames=[])).push(window.waterDrops.positions)}}return m}};
    const R=class extends T.WebGLRenderer{constructor(...a){super(...a);const draw=this.render.bind(this);this.render=(scene,camera)=>{draw(scene,camera);const v=new T.Vector3(0,.8,0).applyMatrix4(avatar.root.matrixWorld).project(camera);window.avatarScreen=[v.x,v.y];window.avatarWorld={x:avatar.root.position.x,z:avatar.root.position.z};window.homeFrame=this.info.render.frame;window.calls=this.info.render.calls;window.homeScreenAt=(x,z,y=0)=>{const p=new T.Vector3(x,y,z).project(camera),r=opts.canvas.getBoundingClientRect();return {x:r.left+(p.x+1)*r.width/2,y:r.top+(1-p.y)*r.height/2}}}}};
    window.homeEvents=[];
    window.testHome=mount({...opts,art,THREE:{...T,WebGLRenderer:R},emit(e){homeEvents.push(e);opts.emit?.(e)}});return testHome;
 }};
}"""
def wait(page,expr,timeout=40):
    end=time.monotonic()+timeout;last=time.monotonic()
    while time.monotonic()<end:
        if page.evaluate(expr):return
        if time.monotonic()-last>15:
            print('WAIT',expr,page.evaluate('({world:window.avatarWorld,frame:window.homeFrame,events:window.homeEvents?.slice(-2)})'),flush=True);last=time.monotonic()
        page.wait_for_timeout(180)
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
    for w,h,motion in [(360,640,'reduce'),(962,601,'no-preference'),(1366,700,'no-preference')]:
        if os.getenv('HOME_SIZE') and str(w)!=os.getenv('HOME_SIZE'):continue
        b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or None,args=['--no-sandbox','--single-process','--no-zygote','--enable-unsafe-swiftshader','--use-angle=swiftshader','--disable-dev-shm-usage','--disable-background-timer-throttling','--disable-renderer-backgrounding','--disable-backgrounding-occluded-windows'])
        c=b.new_context(viewport={'width':w,'height':h},has_touch=True,reduced_motion=motion)
        page=c.new_page();errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
        page.goto(URL,wait_until='domcontentloaded',timeout=60000)
        page.evaluate("for(let i=0;i<15;i++)clubBank.answer({game:'kit',id:'garden-test-'+i,right:true,ms:2200})")
        page.evaluate('shelf().house.coins+=2500;saveClub()');earned=page.evaluate('clubBank.coins');page.evaluate(PROBE);page.locator('.pHouse').click();page.get_by_role('button',name='My Home',exact=False).click();page.locator('.nh-root').wait_for(timeout=20000);wait(page,'!!window.testHome')
        assert len(state(page)['state']['items'])==6
        # Real click path from living room through veranda to connected garden.
        btn(page,'Garden view').click();hit=tap(page,'floor',dest=(.2,7.35));print('Garden tap',w,h,hit,flush=True)
        wait(page,"clubBank.homeHost().snapshot().state.avatar.z>6.5",180)
        print('Arrived',state(page)['state']['avatar'],flush=True);btn(page,'Follow view').click();wait(page,"window.avatarScreen && Math.abs(avatarScreen[0])<.15 && Math.abs(avatarScreen[1])<.25")
        if w==360:shot(page,'garden-follow-phone.png')
        # Choosing Garden does not teleport the avatar; plantable zone is actual data.
        old=state(page)['state']['avatar'];btn(page,'Garden view').click();assert state(page)['state']['avatar']==old
        btn(page,'Furnish').click();btn(page,'Garden flowers 2500 coins').click()
        tap(page,'floor',dest=(3.3,7.6));assert not btn(page,'Place').is_enabled() and 'soil bed' in page.locator('.nh-note').inner_text()
        for dest in [(-4.3,7.3),(-4.7,7.7),(-3.9,8.0)]:
            tap(page,'floor',dest=dest)
            if btn(page,'Place').is_enabled():break
        btn(page,'Place').click();s=state(page);item=next(i for i in s['state']['items'] if i['typeId']=='home-flowers')
        assert s['coins']==earned-2500 and s['available']['home-flowers']==0
        assert -5.60+.37<=item['x']<=-3.05-.37 and 5.95+.37<=item['z']<=9.15-.37,item
        btn(page,'Explore').click();tap(page,'item',item['instanceId']);btn(page,'Follow view').click();btn(page,'Water flowers').click()
        wait(page,"homeEvents.some(e=>e.type==='pose'&&e.pose==='water'&&e.phase==='loop')",100)
        wait(page,'(window.waterFrames||[]).length>=2')
        if w==962 and page.evaluate('!!waterDrops?.visible'):shot(page,'garden-watering-tablet.png')
        # Inspect captured actual rendered action states; screenshot latency cannot
        # cause a comparison after the short, intentionally finite activity ended.
        wait(page,"homeEvents.some(e=>e.type==='pose'&&e.pose==='water'&&e.phase==='exit')",35)
        wait(page,'!waterDrops?.visible')
        count=page.evaluate("new Set(waterFrames.map(x=>JSON.stringify(x))).size")
        assert (count==1 if motion=='reduce' else count>1),(motion,count)
        assert state(page)['coins']==earned-2500
        btn(page,'Garden view').click();btn(page,'Furnish').click();btn(page,'Hide catalog').click();tap(page,'item',item['instanceId']);btn(page,'Store').click()
        assert state(page)['available']['home-flowers']==1 and state(page)['coins']==earned-2500
        btn(page,'Furnish').click()
        btn(page,'Garden flowers 1 ready to place').click()
        for dest in [(-4.6,6.8),(-4.0,7.5),(-4.5,8.2)]:
            tap(page,'floor',dest=dest)
            if btn(page,'Place').is_enabled():break
        btn(page,'Place').click();s=state(page)
        assert s['coins']==earned-2500
        btn(page,'Clubhouse').click();page.reload(wait_until='domcontentloaded',timeout=60000);page.locator('.pHouse').click();page.get_by_role('button',name='My Home',exact=False).click();page.locator('.nh-root').wait_for()
        assert state(page)==s
        assert not errors,errors
        print(f'PASS {w}x{h} {motion} real-time: real garden walk, follow camera, plant only in soil, water/exit, store/re-place/reload, no lost coins',flush=True)
        b.close()
