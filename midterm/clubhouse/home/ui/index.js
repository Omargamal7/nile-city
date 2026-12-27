// Host UI. No Three-specific scene objects, no direct bank mutations except the explicit host API.
;(() => {
 const el=(tag,cls='',txt='')=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt)n.textContent=txt;return n};
 const button=(txt,fn,cls='')=>{const b=el('button',cls,txt);b.type='button';b.onclick=fn;return b};
 const pretty={sit:'Sit & relax',rest:'Rest',tea:'Enjoy tea',read:'Read',toggle:'Switch light',swing:'Swing',swim:'Swim',soak:'Relax in Jacuzzi',pet:'Pet'};
 function mount(container,{THREE,layout,catalog,art,engine,host,onBack,quality={dpr:1,post:false,shadows:false}}){
  let disposed=false,mode='explore',controller=null,pending=null,selected=null,preview=null;
  const root=el('section','nh-root'),header=el('header','nh-top'),title=el('span','nh-title','My Home'),coins=el('span','nh-coins'),back=button('Clubhouse',()=>{dispose();onBack?.()},'nh-back');header.append(back,title,coins);root.append(header);
  const stage=el('div','nh-stage'),canvas=el('canvas','nh-canvas');canvas.tabIndex=0;canvas.setAttribute('aria-label','Your home. Tap the floor to walk.');stage.append(canvas);
  const camera=el('div','nh-camera');camera.append(button('↶',()=>controller.cameraRotate(-1)),button('↷',()=>controller.cameraRotate(1)),button('+',()=>controller.cameraZoom(1)),button('−',()=>controller.cameraZoom(-1)));
  camera.setAttribute('aria-label','Camera controls');stage.append(camera);
  const note=el('div','nh-note','Move with the joystick, or tap the floor.');note.setAttribute('role','status');stage.append(note);
  const panel=el('aside','nh-panel');panel.hidden=true;stage.append(panel);
  const acts=el('div','nh-actions');acts.hidden=true;stage.append(acts);
  const joy=el('div','nh-joystick'),knob=el('div','nh-knob');joy.append(knob);joy.setAttribute('aria-label','Movement joystick, right thumb');joy.title='Drag to move';stage.append(joy);
  const nav=el('nav','nh-nav'),explore=button('Explore',()=>switchMode('explore')),furnish=button('Furnish',()=>{if(mode==='furnish'&&!pending){panel.hidden=!panel.hidden;setNote(panel.hidden?'Tap furniture to move it, or Furnish to open the catalog.':'Choose something for your home.')}else switchMode('furnish')}),avatar=button('Avatar',()=>switchMode('avatar'));nav.append(explore,furnish,avatar);root.append(stage,nav);
  container.replaceChildren(root);
  const setNote=s=>{if(s)note.textContent=String(s)};
  const stock=()=>host.snapshot();
  const findItem=id=>controller.snapshot().items.find(i=>i.instanceId===id);
  function refreshCoins(){coins.textContent='◉ '+stock().coins+' coins'}
  function stopPending(){pending=null;preview=null;if(controller?.cancelPreview)controller.cancelPreview();else if(mode==='furnish'&&controller){controller.setMode('explore');controller.setMode('furnish')}acts.hidden=true;acts.replaceChildren()}
  function renderCatalog(){
   panel.replaceChildren(el('h3','','Make it yours'),el('p','nh-hint','Buy once. Move, store and place again freely.'));
   const data=stock(),list=el('div','nh-items');
   for(const spec of Object.values(catalog)){
    const n=data.available[spec.id]||0, card=button('',()=>{
     if(!n&&!host.buy(spec.id)){setNote('Keep playing your games to earn more coins.');return}
     pending={typeId:spec.id,r:0};preview=null;selected=null;setNote('Tap an open place for your '+spec.label.toLowerCase()+'.');
     placementActions();refreshCoins();renderCatalog();panel.hidden=true;
    },'nh-item');
    card.append(el('strong','',spec.label),el('span','',n?n+' ready to place':spec.price+' coins'));list.append(card);
   }
   panel.append(list);
  }
  function renderLook(){
   panel.replaceChildren(el('h3','','Your character'));
   const current=controller.snapshot().avatar.look;
   for(const [k,label,choices] of [['skin','Skin tone',4],['hair','Hair',3],['shirt','Shirt',4]]){
    panel.append(button(label+' · next',()=>{const look={...controller.snapshot().avatar.look};look[k]=(look[k]+1)%choices;controller.changeLook(look);renderLook()},'nh-item'));
   }
  }
  function switchMode(m){
   stopJoy();controller.stopSteer();controller.setMode(m);mode=m;stopPending();selected=null;panel.hidden=m==='explore';joy.hidden=m!=='explore';
   for(const [b,name] of [[explore,'explore'],[furnish,'furnish'],[avatar,'avatar']]){b.classList.toggle('nh-active',m===name);b.setAttribute('aria-pressed',String(m===name))}
   if(m==='furnish'){renderCatalog();setNote('Choose an item, or tap an existing item to move it.')}
   else if(m==='avatar')renderLook();else setNote('Move with the joystick, or tap the floor.');
  }
  function placementActions(){
   acts.replaceChildren();
   const place=button('Place',()=>{if(!preview?.ok)return;const res=controller.place(preview);if(res!==false&&res?.ok!==false&&!res?.pending){stopPending();refreshCoins();renderCatalog();panel.hidden=false;setNote('Placed! It stays yours.')}},'nh-primary');place.disabled=!preview?.ok;
   acts.append(place,button('Rotate',()=>{if(!pending)return;pending.r=(pending.r+1)%4;if(preview?.placement){pending.x=preview.placement.x;pending.z=preview.placement.z;doPreview(pending.x,pending.z)}else placementActions()}),button('Cancel',()=>{stopPending();panel.hidden=false;renderCatalog();setNote('Choose where to put your next item.')}));acts.hidden=false;
  }
  function doPreview(x,z){
   if(!pending||!Number.isFinite(x)||!Number.isFinite(z))return;
   preview=controller.preview({...pending,x,z});setNote(preview?.ok?'Looking good! Tap Place.':(preview?.reason||'Choose an open place.'));placementActions();
  }
  function itemActions(id){
   selected=id;const i=findItem(id);if(!i)return;const d=catalog[i.typeId];if(!d)return;acts.replaceChildren(el('strong','',d.label));
   if(mode==='explore')for(const a of d.actions)acts.append(button(pretty[a]||a,()=>{controller.use(id,a);acts.hidden=true;setNote(pretty[a]||a)}));
   else if(mode==='furnish'){
    acts.append(button('Move',()=>{panel.hidden=true;pending={typeId:i.typeId,instanceId:id,x:i.x,z:i.z,r:i.r};doPreview(i.x,i.z)}),button('Rotate',()=>{panel.hidden=true;pending={typeId:i.typeId,instanceId:id,x:i.x,z:i.z,r:(i.r+1)%4};doPreview(i.x,i.z)}),button('Store',()=>{const result=controller.store(id);if(result!==false&&result?.ok!==false&&!result?.pending){stopPending();renderCatalog();setNote('Stored safely.')} }));
   }
   acts.append(button('Close',()=>{acts.hidden=true;selected=null}));acts.hidden=false;
  }
  const emit=e=>{if(disposed||!e)return;if(e.type==='status')setNote(e.message||e.text||e.reason);if(e.type==='change'){refreshCoins();if(mode==='furnish'&&!pending)renderCatalog()}};
  controller=engine.mount({THREE,canvas,layout,catalog,art,host,quality,emit});
  if(!controller)throw Error('Home engine did not mount');
  let jp=null,keys=new Set(),points=new Map(),moved=false;
  function joystickAt(e){const b=joy.getBoundingClientRect(),r=b.width*.33;let x=(e.clientX-b.left-b.width/2)/r,y=(e.clientY-b.top-b.height/2)/r;const mag=Math.hypot(x,y);if(mag>1){x/=mag;y/=mag}if(mag<.09){x=0;y=0}knob.style.transform='translate('+x*r+'px,'+y*r+'px)';controller.steer(x,y)}
  function stopJoy(){jp=null;keys.clear();knob.style.transform='';controller?.stopSteer()}
  const onJDown=e=>{if(mode!=='explore')return;e.preventDefault();e.stopPropagation();jp=e.pointerId;joy.setPointerCapture(e.pointerId);joystickAt(e)};
  const onJMove=e=>{if(jp===e.pointerId){e.preventDefault();e.stopPropagation();joystickAt(e)}};
  const onJUp=e=>{if(jp===e.pointerId){e.preventDefault();e.stopPropagation();stopJoy()}};
  joy.addEventListener('pointerdown',onJDown);joy.addEventListener('pointermove',onJMove);for(const ev of ['pointerup','pointercancel','lostpointercapture'])joy.addEventListener(ev,onJUp);
  function down(e){if(mode==='avatar')return;e.preventDefault();canvas.setPointerCapture(e.pointerId);points.set(e.pointerId,{x:e.clientX,y:e.clientY,startX:e.clientX,startY:e.clientY});if(points.size===1){moved=false}else{moved=true}}
  function move(e){const p=points.get(e.pointerId);if(!p)return;e.preventDefault();const old={...p};p.x=e.clientX;p.y=e.clientY;
   if(points.size>=2){return}
   if(Math.hypot(p.x-p.startX,p.y-p.startY)>9){moved=true;const scale=14/Math.max(250,canvas.getBoundingClientRect().width);controller.cameraPan((old.x-p.x)*scale,(old.y-p.y)*scale)}
  }
  function up(e){if(!points.has(e.pointerId))return;e.preventDefault();points.delete(e.pointerId);
   if(moved||points.size){if(!points.size){moved=false}return}
   const hit=controller.pick(e.clientX,e.clientY);if(!hit)return;
   if(mode==='furnish'&&pending&&Number.isFinite(hit.x)&&Number.isFinite(hit.z)){doPreview(hit.x,hit.z);return}
   if(hit.kind==='item')itemActions(hit.instanceId);
   else if(mode==='explore'&&hit.kind==='floor'){acts.hidden=true;controller.walkTo({x:hit.x,z:hit.z})}
  }
  function cancel(e){points.delete(e.pointerId);moved=false}
  canvas.addEventListener('pointerdown',down);canvas.addEventListener('pointermove',move);canvas.addEventListener('pointerup',up);canvas.addEventListener('pointercancel',cancel);
  function keyMove(){const x=+(keys.has('arrowright')||keys.has('d'))-+(keys.has('arrowleft')||keys.has('a')),y=+(keys.has('arrowdown')||keys.has('s'))-+(keys.has('arrowup')||keys.has('w'));if(x||y)controller.steer(x,y);else controller.stopSteer()}
  const supported=['arrowleft','arrowright','arrowup','arrowdown','w','a','s','d'];
  const kd=e=>{if(disposed||mode!=='explore'||/^(INPUT|TEXTAREA|SELECT|BUTTON)$/.test(e.target?.tagName||'')||!supported.includes(e.key.toLowerCase()))return;e.preventDefault();keys.add(e.key.toLowerCase());keyMove()};
  const ku=e=>{if(!supported.includes(e.key.toLowerCase()))return;keys.delete(e.key.toLowerCase());keyMove()};
  const hidden=()=>{if(document.hidden)stopJoy()};window.addEventListener('keydown',kd);window.addEventListener('keyup',ku);window.addEventListener('blur',stopJoy);document.addEventListener('visibilitychange',hidden);
  const ro=new ResizeObserver(()=>controller.resize());ro.observe(stage);
  const mo=new MutationObserver(()=>{if(!root.isConnected)dispose()});mo.observe(document.body,{childList:true,subtree:true});
  function dispose(){if(disposed)return;disposed=true;stopJoy();ro.disconnect();mo.disconnect();window.removeEventListener('keydown',kd);window.removeEventListener('keyup',ku);window.removeEventListener('blur',stopJoy);document.removeEventListener('visibilitychange',hidden);controller.dispose();root.remove()}
  refreshCoins();switchMode('explore');
  return {dispose,controller};
 }
 window.NileHomeUI=Object.freeze({mount});
})();
