"""Actual built G5/G6 entry: placed companion wanders safely without save or reward writes."""
import os,time
from pathlib import Path
from playwright.sync_api import sync_playwright
PROBE="""()=>{const mount=NileHomeEngine.mount,C=NileHomeEngine._core;window.NileHomeEngine={...NileHomeEngine,mount(opts){
 let cat;const T=opts.THREE,art={...opts.art,createItem(...args){const m=opts.art.createItem(...args);if(args[1]==='home-sphynx')cat=m.root;return m}};
 window.catFrames=[];window.catEvents=[];window.catUnsafe=[];window.catValid=()=>true;
 const R=class extends T.WebGLRenderer{constructor(...args){super(...args);const draw=this.render.bind(this);this.render=(s,c)=>{draw(s,c);if(!cat)return;const f=cat.userData.homePetState;if(!f)return;window.catNow={...f};window.catFrames.push({...f});if(catFrames.length>4000)catFrames.shift();
 const state=opts.host.snapshot().state;if(!C.canOccupy(f.x,f.z,{layout:opts.layout,catalog:opts.catalog,state},{radius:.42,ignoreInstanceId:'probe-cat'}))catUnsafe.push(f)}}};
 window.testHome=mount({...opts,art,THREE:{...T,WebGLRenderer:R},emit(e){catEvents.push(e);opts.emit?.(e)}});return testHome;
}}}"""
def wait(p,s,t=160):
 end=time.monotonic()+t
 while time.monotonic()<end:
  if p.evaluate(s):return
  p.wait_for_timeout(140)
 raise AssertionError(s)
def b(p,name):return p.get_by_role('button',name=name,exact=True)
def open_home(p):
 p.locator('.pHouse').click();p.get_by_role('button',name='My Home',exact=False).click();p.locator('.nh-root').wait_for(timeout=20000);wait(p,'!!window.testHome')
with sync_playwright() as pw:
 for g,(w,h,motion) in [(5,(360,640,'no-preference')),(6,(962,601,'no-preference')),(6,(962,601,'reduce'))]:
  if os.getenv('HOME_GRADE') and str(g)!=os.getenv('HOME_GRADE'):continue
  browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or None,args=['--no-sandbox','--single-process','--no-zygote','--enable-unsafe-swiftshader','--use-angle=swiftshader','--disable-dev-shm-usage'])
  ctx=browser.new_context(viewport={'width':w,'height':h},has_touch=True,reduced_motion=motion)
  p=ctx.new_page();errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
  url=os.getenv('NILE_HOME_TEST_G'+str(g),(Path(__file__).resolve().parents[1]/'site'/('index.html' if g==5 else 'g6t1/index.html')).as_uri())
  p.goto(url,wait_until='domcontentloaded')
  # Guest-only synthetic coins, real purchase/placement validation.
  p.evaluate("""()=>{const h=clubBank.homeHost();h.snapshot();shelf().house.coins=168000;saveClub();
  for(const i of [{instanceId:'probe-cat',typeId:'home-sphynx',x:-3.7,z:1.3,r:0},{instanceId:'probe-reef',typeId:'home-reef',x:-1.1,z:-3,r:0}]){
   if(!clubBank.buy(i.typeId))throw Error(i.typeId);const next=h.snapshot().state;next.serial++;next.items.push(i);let r=h.commit('place',next);if(!r.ok)throw Error(r.reason)}
  const old=h.snapshot().state;old.avatar.x=2;old.avatar.z=2.6;const r=h.commit('avatar',old);if(!r.ok)throw Error(r.reason)}""")
  p.evaluate(PROBE);open_home(p);before=p.evaluate('clubBank.homeHost().snapshot()')
  if motion=='reduce':
   p.wait_for_timeout(6500);assert p.evaluate("!catEvents.some(x=>x.type==='pet-roam')&&catFrames.length===0")
  else:
   wait(p,"catEvents.some(x=>x.type==='pet-roam'&&x.activity==='wander')")
   assert p.evaluate("catFrames.some(f=>Math.hypot(f.x+3.7,f.z-1.3)>1)")
   wait(p,"catEvents.some(x=>x.type==='pet-roam'&&x.activity==='observe')")
   wait(p,"catEvents.some(x=>x.type==='pet-roam'&&x.activity==='potty')")
   wait(p,"catEvents.some(x=>x.type==='pet-roam'&&x.activity==='food')")
   wait(p,"catEvents.some(x=>x.type==='pet-roam'&&x.activity==='nap')")
   assert p.evaluate('catUnsafe.length===0'),p.evaluate('catUnsafe.slice(0,5)')
   assert p.evaluate('clubBank.homeHost().snapshot()')==before
   print('PASS autonomous routine',g,p.evaluate("catEvents.filter(x=>x.type==='pet-roam').map(x=>x.activity)"),flush=True)
   # Recall an actual roaming cat on demand, then existing petting action.
   wait(p,"catEvents.filter(x=>x.type==='pet-roam'&&x.activity==='wander').length>=2")
  assert p.evaluate("testHome.use('probe-cat','pet')")
  wait(p,"catEvents.some(x=>x.type==='pose'&&x.pose==='pet'&&x.phase==='loop')")
  assert p.evaluate('testHome.cancelAction()');wait(p,"catEvents.some(x=>x.type==='pose'&&x.pose==='idle')")
  b(p,'Furnish').tap();last=p.evaluate('catEvents.filter(x=>x.type==="pet-roam").length');p.wait_for_timeout(6000)
  assert p.evaluate('catEvents.filter(x=>x.type==="pet-roam").length')==last
  b(p,'Clubhouse').tap();ss=p.evaluate('clubBank.homeHost().snapshot()');p.wait_for_timeout(5000);assert p.evaluate('clubBank.homeHost().snapshot()')==ss
  p.reload(wait_until='domcontentloaded');p.evaluate(PROBE);open_home(p)
  assert p.evaluate('clubBank.homeHost().snapshot()')==ss and p.evaluate('clubBank.coins')==0 and not errors,errors
  print(f'PASS {g} {motion}: safe placed cat, interaction, stopped when furnishing/closed, unchanged ownership/balance and reload',flush=True);browser.close()
