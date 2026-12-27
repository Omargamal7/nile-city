"""Built-game avatar look, standing, walking and seated-pose regression.
Real rendering and UI state; guest only. No geometry/collision or bank edits.
"""
import os,math,time
from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[2]
URL=os.getenv('NILE_HOME_TEST_URL',(ROOT/'midterm/build/g6t1/index.html').as_uri())
OUT=os.getenv('HOME_SHOTS')
PROBE="""()=>{
 const mount=NileHomeEngine.mount;window.events=[];window.walkFrames=[];
 window.NileHomeEngine={...NileHomeEngine,mount(opts){const T=opts.THREE;let avatar,pose='idle';
  const art={...opts.art,createAvatar(...a){avatar=opts.art.createAvatar(...a);window.avatarModel=avatar.root;return avatar}};
  const R=class extends T.WebGLRenderer{constructor(...a){super(...a);const draw=this.render.bind(this);this.render=(scene,camera)=>{draw(scene,camera);const root=avatar.root;
   if(pose==='walk')walkFrames.push({x:root.position.x,z:root.position.z,l:root.getObjectByName('HomeAvatarLeftThigh').rotation.x,r:root.getObjectByName('HomeAvatarRightThigh').rotation.x});
  }}};
  window.avatarMetrics=()=>{const root=avatar.root;root.updateMatrixWorld(true);const get=n=>root.getObjectByName('HomeAvatar'+n),v=n=>get(n).getWorldPosition(new T.Vector3()),distanceToThigh=(s)=>{const a=v(s+'Thigh'),b=v(s+'Shin'),h=v(s+'Hand'),d=b.clone().sub(a),t=T.MathUtils.clamp(h.clone().sub(a).dot(d)/d.lengthSq(),0,1);return {distance:h.distanceTo(a.clone().addScaledVector(d,t)),position:t,soleY:new T.Box3().setFromObject(get(s+'Sole')).min.y,thigh:get(s+'Thigh').rotation.x,knee:get(s+'Shin').rotation.x}};
   const face=get('Face'),map=face.material.map.image,c=map.getContext('2d'),d=c.getImageData(0,0,map.width,map.height).data;let hash=2166136261;
   for(let i=0;i<d.length;i+=4)hash=Math.imul(hash^d[i]^d[i+1]<<8^d[i+2]<<16,16777619);const base=[d[0],d[1],d[2]].map(x=>x.toString(16).padStart(2,'0')).join('');
   const shirt=get('Torso').children.find(m=>m.geometry?.type==='LatheGeometry').material;
   return {hash:hash>>>0,base,skin:get('LeftHand').material.color.getHexString(),shirt:shirt.color.getHexString(),quiff:get('Quiff').visible,curls:get('Curls').visible,cap:get('HairCap').material.map.image.width,face:[map.width,map.height],left:distanceToThigh('Left'),right:distanceToThigh('Right'),pose}};
  window.testHome=mount({...opts,THREE:{...T,WebGLRenderer:R},art,emit(e){events.push(e);if(e.type==='pose')pose=e.pose;opts.emit?.(e)}});return testHome;
 }};
}"""
def until(p,fn,timeout=90):
 end=time.monotonic()+timeout
 while time.monotonic()<end:
  if p.evaluate(fn):return
  p.wait_for_timeout(100)
 raise AssertionError(fn)
def shot(p,name):
 if OUT:
  d=Path(OUT);d.mkdir(parents=True,exist_ok=True);p.screenshot(path=str(d/(name+'.png')),timeout=90000)
def btn(p,name):return p.get_by_role('button',name=name,exact=True)
with sync_playwright() as pw:
 for w,h,motion in [(360,640,'reduce'),(962,601,'no-preference')]:
  b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or None,args=['--no-sandbox','--single-process','--no-zygote','--enable-unsafe-swiftshader','--use-angle=swiftshader','--disable-dev-shm-usage'])
  c=b.new_context(viewport={'width':w,'height':h},has_touch=True,reduced_motion=motion,offline=True);p=c.new_page();errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
  p.goto(URL,wait_until='domcontentloaded',timeout=90000);p.evaluate(PROBE);p.locator('.pHouse').click();p.get_by_role('button',name='My Home',exact=False).click();p.locator('.nh-root').wait_for(timeout=30000)
  original=p.evaluate('testHome.snapshot()');btn(p,'Avatar').tap();until(p,'()=>!!window.avatarModel');m=p.evaluate('avatarMetrics()');assert m['face']==[512,256] and m['cap']==128 and m['base']==m['skin'],m
  before=m;hashes=set();shirts=set();hairLooks=set();print('initial',w,original['avatar']['look'],before['hash'],before['base'],flush=True)
  for _ in range(4):
   old=p.evaluate('testHome.snapshot().avatar.look.skin');btn(p,'Skin tone · next').tap();until(p,f'()=>testHome.snapshot().avatar.look.skin==={(old+1)%4}',20);m=p.evaluate('avatarMetrics()');assert m['base']==m['skin'];hashes.add(m['hash']);print('skin',w,old,'->',p.evaluate('testHome.snapshot().avatar.look.skin'),m['base'],m['hash'],flush=True)
  assert len(hashes)==4 and p.evaluate('avatarMetrics().hash')==before['hash'],(hashes,before,p.evaluate('avatarMetrics()'))
  for _ in range(4):
   old=p.evaluate('testHome.snapshot().avatar.look.hair');btn(p,'Hair · next').tap();until(p,f'()=>testHome.snapshot().avatar.look.hair==={(old+1)%4}',20);look=p.evaluate('testHome.snapshot().avatar.look.hair');m=p.evaluate('avatarMetrics()');assert m['quiff']==(look in (0,2)) and m['curls']==(look==1);hairLooks.add((look,m['hash']))
  assert len(hairLooks)==4 and p.evaluate('avatarMetrics().hash')==before['hash']
  for _ in range(4):
   old=p.evaluate('testHome.snapshot().avatar.look.shirt');btn(p,'Shirt · next').tap();until(p,f'()=>testHome.snapshot().avatar.look.shirt==={(old+1)%4}',20);shirts.add(p.evaluate('avatarMetrics().shirt'))
  assert len(shirts)==4 and p.evaluate('avatarMetrics().shirt')==before['shirt'];shot(p,f'look-{w}')
  btn(p,'Explore').tap();btn(p,'Follow view').tap()
  # User's requested right-thumb joystick: actual pointer movement, animation and stop.
  j=p.locator('.nh-joystick').bounding_box();assert j['x']>w/2
  x=j['x']+j['width']/2;y=j['y']+j['height']/2;session=c.new_cdp_session(p)
  session.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':x,'y':y}]});session.send('Input.dispatchTouchEvent',{'type':'touchMove','touchPoints':[{'x':x-17,'y':y-15}]})
  until(p,'()=>walkFrames.length>=8',40);shot(p,f'walk-{w}');session.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]});session.detach();until(p,"()=>avatarMetrics().pose==='idle'",40)
  frames=p.evaluate('walkFrames');assert max(math.hypot(f['x']-frames[0]['x'],f['z']-frames[0]['z']) for f in frames)>.1 and len({round(f['l'],3) for f in frames})>3,frames[:8]
  assert all(abs(f['l']+f['r'])<.005 for f in frames),frames[:8]
  # Use the real sofa action through the production controller, then inspect actual rig.
  p.evaluate("()=>{const item=testHome.snapshot().items.find(i=>i.typeId==='home-sofa');testHome.use(item.instanceId,'sit')}");until(p,"()=>events.some(e=>e.type==='pose'&&e.pose==='sit'&&e.phase==='loop')")
  until(p,"()=>avatarMetrics().left.thigh < -1.45 && avatarMetrics().right.thigh < -1.49")
  m=p.evaluate('avatarMetrics()');print('SEATED',w,m['left'],m['right'],flush=True)
  for side in ['left','right']:
   leg=m[side];assert .04<leg['distance']<.17 and .20<leg['position']<.90 and -.020<leg['soleY']<.045,(w,side,leg)
   assert -1.59<leg['thigh']<-1.52 and 1.54<leg['knee']<1.63,leg
  shot(p,f'sit-{w}');btn(p,'Clubhouse').tap();assert p.evaluate('clubBank.homeHost().snapshot().coins')==0
  assert p.evaluate('clubBank.homeHost().snapshot().state.items')==original['items'];assert not errors,errors
  print(f'PASS {w}x{h} {motion}: four skin/hair/shirt choices, face palette, actual joystick walk/stop, relaxed hands/feet, seated and unchanged items/coins',flush=True);b.close()
