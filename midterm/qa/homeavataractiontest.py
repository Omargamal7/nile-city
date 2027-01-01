"""Actual built G5/G6 entry: wardrobe and temporary action outfits."""
import os,time
from pathlib import Path
from playwright.sync_api import sync_playwright
PROBE="""()=>{const mount=NileHomeEngine.mount;window.NileHomeEngine={...NileHomeEngine,mount(opts){
 let a;const T=opts.THREE,art={...opts.art,createAvatar(...args){a=opts.art.createAvatar(...args);return a}};
 window.avatarFrames=[];window.homeEvents=[];
 const R=class extends T.WebGLRenderer{constructor(...args){super(...args);const draw=this.render.bind(this);this.render=(scene,camera)=>{draw(scene,camera);const p=a.root.position;const frame={x:p.x,y:p.y,z:p.z,outfit:a.root.userData.homeOutfit};window.avatarNow=frame;window.avatarFrames.push(frame);if(avatarFrames.length>2000)avatarFrames.shift();}}};
 window.testHome=mount({...opts,art,THREE:{...T,WebGLRenderer:R},emit(e){homeEvents.push(e);opts.emit?.(e)}});return testHome;
}}}"""
def wait(p,s,t=120):
 end=time.monotonic()+t
 while time.monotonic()<end:
  if p.evaluate(s):return
  p.wait_for_timeout(140)
 raise AssertionError(s)
def b(p,name):return p.get_by_role('button',name=name,exact=True)
def open_home(p):
 p.locator('.pHouse').click();p.get_by_role('button',name='My Home',exact=False).click();p.locator('.nh-root').wait_for(timeout=20000);wait(p,'!!window.testHome')
def shot(p,name):
 if os.getenv('HOME_SHOTS'):
  d=Path(os.environ['HOME_SHOTS']);d.mkdir(parents=True,exist_ok=True);p.screenshot(path=str(d/name),timeout=90000)
with sync_playwright() as pw:
 for grade,(w,h,motion) in [(5,(360,640,'reduce')),(6,(962,601,'no-preference'))]:
  if os.getenv('HOME_GRADE') and str(grade)!=os.getenv('HOME_GRADE'):continue
  browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or None,args=['--no-sandbox','--single-process','--no-zygote','--enable-unsafe-swiftshader','--use-angle=swiftshader','--disable-dev-shm-usage'])
  ctx=browser.new_context(viewport={'width':w,'height':h},has_touch=True,reduced_motion=motion)
  p=ctx.new_page();errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
  url=os.getenv('NILE_HOME_TEST_G'+str(grade),(Path(__file__).resolve().parents[1]/'site'/('index.html' if grade==5 else 'g6t1/index.html')).as_uri())
  p.goto(url,wait_until='domcontentloaded')
  # Synthetic guest fixture, all transactions use actual host purchase/placement semantics.
  p.evaluate("""()=>{const h=clubBank.homeHost();const s=h.snapshot();shelf().house.coins=65000;saveClub();if(!clubBank.buy('home-pool'))throw Error('pool');const next=h.snapshot().state;next.serial++;next.items.push({instanceId:'probe-pool',typeId:'home-pool',x:3.5,z:7.55,r:0});const r=h.commit('place',next);if(!r.ok)throw Error(r.reason)}""")
  p.evaluate(PROBE);open_home(p);print('opened',grade,flush=True)
  # Existing save has no outfit; UI defaults to everyday and retains other choices.
  assert p.evaluate("!Object.hasOwn(testHome.snapshot().avatar.look,'outfit')")
  b(p,'Avatar').tap();assert b(p,'Everyday').get_attribute('aria-pressed')=='true';shot(p,f'avatar-g{grade}-after-everyday.png')
  b(p,'Skin tone · next').tap();b(p,'Hair · next').tap();b(p,'Shirt · next').tap()
  for i,label in enumerate(['Everyday','Sports kit','Explorer','Superhero','Swimsuit','Pajamas']):
   b(p,label).tap();wait(p,f'avatarNow.outfit==={i}');assert p.evaluate('testHome.snapshot().avatar.look.outfit')==i
  print('wardrobe selected all',grade,flush=True)
  b(p,'Superhero').tap();shot(p,f'avatar-g{grade}-superhero.png');look=p.evaluate('testHome.snapshot().avatar.look')
  assert look=={'skin':1,'hair':1,'shirt':1,'outfit':3},look
  b(p,'Explore').tap()
  # Swim and rest are transient visual-only layers, not a save mutation.
  assert p.evaluate("testHome.use('probe-pool','swim')")
  wait(p,"avatarNow.outfit===4&&homeEvents.some(e=>e.pose==='swim'&&e.phase==='loop')");print('swim',grade,flush=True)
  assert p.evaluate('testHome.snapshot().avatar.look')==look;shot(p,f'avatar-g{grade}-swim.png')
  p.evaluate('testHome.cancelAction()');wait(p,'avatarNow.outfit===3 && avatarNow.y===0')
  bed=p.evaluate("testHome.snapshot().items.find(x=>x.typeId==='home-bed').instanceId")
  assert p.evaluate("(id)=>testHome.use(id,'rest')",bed)
  wait(p,"avatarNow.outfit===5&&homeEvents.some(e=>e.pose==='rest'&&e.phase==='loop')");print('rest',grade,flush=True)
  assert p.evaluate('testHome.snapshot().avatar.look')==look;shot(p,f'avatar-g{grade}-rest.png')
  # Leaving a sleeping avatar must save the safe approach and the chosen costume.
  b(p,'Clubhouse').tap();p.reload(wait_until='domcontentloaded');p.evaluate(PROBE);open_home(p)
  wait(p,'avatarNow.outfit===3&&avatarNow.y===0');assert p.evaluate('testHome.snapshot().avatar.look')==look
  assert p.evaluate('clubBank.coins')==0 and not errors,errors
  print(f'PASS grade {grade}: old save, all six outfits, swim/rest overrides, cancellation/reload, no extra debit',flush=True)
  browser.close()
