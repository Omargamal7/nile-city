"""Actual built game: both independently purchased indoor wings with touch, navigation and save."""
import os,math,time
from pathlib import Path
from playwright.sync_api import sync_playwright
URL=os.getenv('NILE_HOME_TEST_URL',(Path(__file__).resolve().parents[2]/'midterm/build/g6t1/index.html').as_uri())
PROBE="""()=>{
 const mount=NileHomeEngine.mount;window.NileHomeEngine={...NileHomeEngine,mount(opts){
    let flowers=null,T=opts.THREE,avatar;
    const art={...opts.art,createWorld(...args){const w=opts.art.createWorld(...args);window.homeWorld=w;return w},createAvatar(...a){avatar=opts.art.createAvatar(...a);return avatar},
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
    for grade in ['g5','g6']:
      w,h=(360,640) if grade=='g5' else (962,601)
      b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or None,args=['--no-sandbox','--single-process','--no-zygote','--enable-unsafe-swiftshader','--use-angle=swiftshader','--disable-dev-shm-usage','--disable-background-timer-throttling','--disable-renderer-backgrounding','--disable-backgrounding-occluded-windows'])
      c=b.new_context(viewport={'width':w,'height':h},has_touch=True,reduced_motion='reduce')
      page=c.new_page();errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
      dialogs=[];page.on('dialog',lambda d:(dialogs.append(d.message),d.accept()))
      page.goto(os.getenv('NILE_HOME_TEST_'+grade.upper(),(Path(__file__).resolve().parents[3]/('entry-'+grade+'.html')).as_uri()),wait_until='domcontentloaded',timeout=60000)
      page.evaluate(PROBE);page.locator('.pHouse').click();page.get_by_role('button',name='My Home',exact=False).click();page.locator('.nh-root').wait_for(timeout=20000);wait(page,'!!window.testHome')
      before=state(page);prices=page.evaluate('[NileHomeLayout.rearExpansionPrice,NileHomeLayout.leftExpansionPrice]');assert prices==[50000,20000]
      rear=page.get_by_role('button',name='Expand rear room',exact=False);left=page.get_by_role('button',name='Expand left room',exact=False)
      assert rear.is_visible() and left.is_visible()
      rear.tap();assert not dialogs and state(page)['coins']==before['coins']
      # Synthetic isolated guest fixture: never touch actual account state.
      page.evaluate('shelf().house.coins=NileHomeLayout.rearExpansionPrice+NileHomeLayout.leftExpansionPrice;saveClub()')
      rear.tap();wait(page,'clubBank.homeHost().expansionOffer("rear").unlocked');assert state(page)['coins']==prices[1]
      assert state(page)['state']['items']==before['state']['items'];assert not rear.count()
      left.tap();wait(page,'clubBank.homeHost().expansionOffer("left").unlocked');assert state(page)['coins']==0 and not left.count()
      assert state(page)['state']['items']==before['state']['items'];assert len(dialogs)==2
      page.get_by_role('button',name='House view',exact=True).tap();page.wait_for_timeout(500)
      shot(page,grade+'-both-rooms.png')
      hit=tap(page,'floor',dest=(-2,-7));print(grade,'rear tap',hit,flush=True)
      wait(page,'clubBank.homeHost().snapshot().state.avatar.z<-6.5',120)
      print(grade,'rear reached',state(page)['state']['avatar'],flush=True)
      shot(page,grade+'-rear-reached.png')
      hit=tap(page,'floor',dest=(-7.5,1.5));print(grade,'left tap',hit,flush=True)
      wait(page,'clubBank.homeHost().snapshot().state.avatar.x<-7',120)
      print(grade,'left reached',state(page)['state']['avatar'],flush=True)
      shot(page,grade+'-left-reached.png')
      # Actual guest state persistence on full document reload.
      saved=state(page);page.reload(wait_until='domcontentloaded',timeout=60000);page.evaluate(PROBE)
      page.locator('.pHouse').click();page.get_by_role('button',name='My Home',exact=False).click();page.locator('.nh-root').wait_for(timeout=20000)
      assert state(page)==saved and not page.get_by_role('button',name='Expand rear room',exact=False).count() and not page.get_by_role('button',name='Expand left room',exact=False).count()
      # Purchase the four existing finishes in fixture and remount with paid
      # trim/mural/curtains: the original living portal stays decorated.
      page.evaluate("shelf().house.coins=NileHomeFinishes.reduce((a,b)=>a+b.price,0);const h=clubBank.homeHost();for(const f of NileHomeFinishes)if(!h.setDecor(f.id,true))throw Error(f.id);saveClub();houseOpen('myhome')")
      wait(page,"!!window.homeWorld&&clubBank.homeHost().roomDecor().every(x=>x.active)")
      assert page.evaluate("clubBank.coins") == 0
      page.get_by_role('button',name='House view',exact=True).tap()
      shot(page,grade+'-paid-finish-overview.png')
      def portal_info():
          return page.evaluate("()=>{const a=[],s=[];homeWorld.root.traverse(m=>{if(m.userData.homeLivingPortal)a.push(m.visible);if(m.userData.homeOriginalFinish?.part==='skirting')s.push(m.userData.homeOriginalFinish)});return {a,s}}")
      info=portal_info();assert info['a']==[False,False] and len(info['s'])==2 and all(x['walls'] and x['windows'] and x['curtains'] for x in info['s']),info
      tap(page,'floor',dest=(-2,1.75));wait(page,"Math.abs(clubBank.homeHost().snapshot().state.avatar.x+2)<.45",120)
      page.get_by_role('button',name='Follow view',exact=True).tap()
      wait(page,"(()=>{const a=[];homeWorld.root.traverse(m=>{if(m.userData.homeLivingPortal)a.push(m.visible)});return a.length===2&&a.every(Boolean)})()")
      shot(page,grade+'-paid-original-living.png')
      # A close turn toward the other side removes near original partitions.
      page.get_by_role('button',name='↷',exact=True).tap();page.get_by_role('button',name='↷',exact=True).tap()
      wait(page,"(()=>{const a=[];homeWorld.root.traverse(m=>{if(m.userData.homeLivingPortal)a.push(m.visible)});return a.length===2&&a.every(v=>!v)})()")
      assert not errors,errors
      print('PASS',grade,'native touch purchases, both walks and reload, paid original living finishes and safe follow cutaway without page errors',flush=True)
      b.close()
