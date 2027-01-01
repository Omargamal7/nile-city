// Host UI. No Three-specific scene objects, no direct bank mutations except the explicit host API.
;(() => {
 const el=(tag,cls='',txt='')=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt)n.textContent=txt;return n};
 const button=(txt,fn,cls='')=>{const b=el('button',cls,txt);b.type='button';b.onclick=fn;return b};
 const iconByType={
  'home-sofa':'<path fill="#315f67" d="M5 13h30v16H5z"/><rect x="2" y="22" width="36" height="14" rx="4" fill="#537e7d"/><path stroke="#c8ad78" stroke-width="3" d="M6 36v4m28-4v4"/><rect x="7" y="18" width="11" height="10" rx="3" fill="#d69269"/><rect x="21" y="17" width="12" height="11" rx="3" fill="#adc6af"/>',
  'home-bed':'<rect x="3" y="9" width="34" height="23" rx="3" fill="#9b7049"/><rect x="5" y="18" width="30" height="18" rx="3" fill="#ece0cb"/><rect x="6" y="24" width="28" height="11" rx="2" fill="#a65f47"/><path stroke="#427c83" stroke-width="4" d="M6 31h28"/><rect x="9" y="16" width="10" height="7" rx="2" fill="#fdf1d7"/><rect x="22" y="16" width="10" height="7" rx="2" fill="#fdf1d7"/>',
  'home-table':'<path stroke="#8e6847" stroke-width="3" d="M8 23v15m24-15v15"/><rect x="2" y="17" width="36" height="8" rx="3" fill="#d7c09b"/><ellipse cx="20" cy="15" rx="9" ry="5" fill="#ae8846"/><path fill="#7e493b" d="M14 12h4l-1 4h-2zM22 12h4l-1 4h-2z"/>',
  'home-chair':'<path stroke="#8e6847" stroke-width="3" d="M11 30v9m18-9v9"/><rect x="10" y="7" width="20" height="25" rx="6" fill="#d2a65d"/><rect x="5" y="23" width="30" height="10" rx="4" fill="#8e6847"/><rect x="9" y="23" width="22" height="8" rx="3" fill="#dfbd80"/>',
  'home-bench':'<path stroke="#a57e4d" stroke-width="3" d="M7 28v10m26-10v10m-26-27v17m26-17v17"/><path stroke="#d8ab68" stroke-width="4" d="M7 13h26M7 20h26"/><rect x="4" y="26" width="32" height="7" rx="2" fill="#467b80"/>',
  'home-swing':'<path stroke="#c39b63" stroke-width="3" fill="none" d="M4 35L9 5h22l5 30M9 5h22M14 6v22m12-22v22"/><rect x="12" y="24" width="16" height="8" rx="2" fill="#467b80"/><path stroke="#96704a" stroke-width="3" d="M11 31h18"/>',
  'home-flowers':'<rect x="4" y="31" width="32" height="7" rx="3" fill="#8c6645"/><path stroke="#4a8552" stroke-width="3" d="M10 31V15m10 16V10m10 21V18"/><circle cx="10" cy="14" r="6" fill="#dea956"/><circle cx="20" cy="9" r="7" fill="#d0806a"/><circle cx="30" cy="17" r="6" fill="#e3bd63"/><circle cx="10" cy="14" r="2" fill="#8d5a38"/><circle cx="20" cy="9" r="2" fill="#8d5a38"/><circle cx="30" cy="17" r="2" fill="#8d5a38"/>',
  'home-pool':'<rect x="2" y="8" width="36" height="27" rx="4" fill="#c9b395"/><rect x="5" y="11" width="30" height="21" rx="3" fill="#5298a8"/><path stroke="#cee8dd" stroke-width="2" fill="none" d="M8 17q5-3 10 0t10 0M10 23q5-3 10 0t10 0"/><path stroke="#eee5d0" stroke-width="2" d="M15 6v12m7-12v12m-7-9h7m-7 4h7"/>',
  'home-jacuzzi':'<circle cx="20" cy="22" r="17" fill="#c8ad87"/><circle cx="20" cy="22" r="13" fill="#579baa"/><path stroke="#e3efdc" stroke-width="2" d="M12 22q3-4 7 0t8 0" fill="none"/><g fill="#ebf8ea"><circle cx="16" cy="17" r="2"/><circle cx="25" cy="18" r="2.3"/><circle cx="24" cy="27" r="2"/><circle cx="14" cy="26" r="1.6"/></g>',
  'home-sphynx':'<ellipse cx="20" cy="34" rx="17" ry="6" fill="#a77b58"/><ellipse cx="20" cy="32" rx="13" ry="5" fill="#8db1a8"/><path fill="#c9a194" d="M11 17L8 2l10 8 4-1L32 2l-3 16q3 10-9 10T11 17z"/><path fill="#925f5a" d="M11 5l5 8-4 2zm18 0l-5 8 4 2z"/><ellipse cx="15" cy="18" rx="3" ry="2" fill="#aff1be"/><ellipse cx="25" cy="18" rx="3" ry="2" fill="#aff1be"/><path fill="#745048" d="M18 22h4l-2 2z"/><path stroke="#c9a194" stroke-width="4" stroke-linecap="round" fill="none" d="M28 31q10 0 8-9"/>',
  'home-kitchen':'<rect x="3" y="16" width="34" height="22" rx="3" fill="#547c74"/><path stroke="#c7aa76" stroke-width="2" d="M20 20v16M9 28h5m12 0h5"/><rect x="1" y="13" width="38" height="5" rx="2" fill="#eadcc5"/><ellipse cx="13" cy="10" rx="8" ry="4" fill="#4b5658"/><path stroke="#4b5658" stroke-width="3" d="M19 10l10-4"/><ellipse cx="13" cy="10" rx="4" ry="2" fill="#e2a552"/><path stroke="#9baba9" stroke-width="2" fill="none" d="M32 13V5q0-4-4-3"/>',
  'home-plant':'<path fill="#b96b4d" d="M11 27h18l-3 13H14z"/><path fill="#437b58" d="M20 27Q5 23 4 10q16 0 16 13Q17 4 25 1q7 13-2 23Q31 10 37 15q-2 14-15 13z"/>',
  'home-lamp':'<path stroke="#cdad6a" stroke-width="3" d="M20 16v22"/><ellipse cx="20" cy="38" rx="10" ry="3" fill="#b9a47e"/><path fill="#efdab0" d="M13 4h14l7 15H6z"/><path stroke="#c4a86e" d="M8 17h24"/>',
  'home-shelf':'<rect x="5" y="4" width="30" height="36" rx="2" fill="#8e6847"/><path fill="#e0ceb1" d="M8 7h24v9H8zM8 19h24v8H8zM8 30h24v7H8z"/><path stroke="#4f8586" stroke-width="4" d="M11 7v9m8 3v8m8 3v7"/><path stroke="#b86a47" stroke-width="4" d="M17 7v9m9 3v8m-14 3v7"/>',
  'home-rug':'<rect x="3" y="7" width="34" height="29" rx="2" fill="#9b5040"/><rect x="6" y="10" width="28" height="23" fill="none" stroke="#efcf97" stroke-width="2"/><path fill="#eac478" d="M20 13l9 9-9 9-9-9z"/><path stroke="#d8c49d" stroke-width="2" d="M5 4v3m6-3v3m6-3v3m6-3v3m6-3v3m6-3v3M5 36v3m6-3v3m6-3v3m6-3v3m6-3v3m6-3v3"/>',
  "home-desk-modern":"<path fill=\"#ede2c7\" d=\"M4 21h32v6H4z\"/><path stroke=\"#263e44\" stroke-width=\"3\" d=\"M7 27v12m26-12v12\"/><rect fill=\"#263e44\" x=\"8\" y=\"4\" width=\"21\" height=\"15\" rx=\"2\"/><rect fill=\"#8fcac4\" x=\"10\" y=\"6\" width=\"17\" height=\"11\"/><rect fill=\"#aa8350\" x=\"25\" y=\"27\" width=\"10\" height=\"10\"/>",
  "home-arc-modern":"<path stroke=\"#273f45\" stroke-width=\"3\" fill=\"none\" d=\"M10 38V13q0-8 15-8h4\"/><ellipse fill=\"#273f45\" cx=\"10\" cy=\"38\" rx=\"9\" ry=\"3\"/><path fill=\"#b8d6ce\" d=\"M24 9h8l6 13H18z\"/><circle fill=\"#ffe3a0\" cx=\"28\" cy=\"23\" r=\"4\"/>",
  "home-console-vintage":"<path stroke=\"#9e7847\" stroke-width=\"3\" d=\"M8 31v9m24-9v9\"/><rect fill=\"#58422d\" x=\"3\" y=\"9\" width=\"34\" height=\"23\" rx=\"2\"/><rect fill=\"#be9b65\" x=\"6\" y=\"12\" width=\"28\" height=\"17\"/><path stroke=\"#273f45\" stroke-width=\"2\" d=\"M8 15h13m-13 4h13m-13 4h13m-13 4h13\"/><rect fill=\"#e8debd\" x=\"24\" y=\"14\" width=\"8\" height=\"5\"/><circle fill=\"#b78f41\" cx=\"27\" cy=\"25\" r=\"3\"/>",
  "home-chaise-vintage":"<path stroke=\"#63452f\" stroke-width=\"3\" d=\"M6 34v6m28-6v6\"/><rect fill=\"#984b61\" x=\"7\" y=\"9\" width=\"29\" height=\"23\" rx=\"6\"/><rect fill=\"#bd7783\" x=\"3\" y=\"24\" width=\"35\" height=\"11\" rx=\"5\"/><ellipse fill=\"#984b61\" cx=\"7\" cy=\"23\" rx=\"5\" ry=\"12\"/><path stroke=\"#d9a9a9\" d=\"M15 17h1m8 0h1m8 0h1\"/>",
  "home-lantern-egypt":"<path fill=\"#b78c3f\" d=\"M12 8l8-7 8 7 5 9H7zM8 35h24l4 5H4z\"/><path fill=\"#f7bc58\" d=\"M8 17h24v18H8z\"/><path stroke=\"#9b7031\" stroke-width=\"3\" d=\"M8 17v18m12-18v18m12-18v18\"/><ellipse fill=\"#fff1ad\" cx=\"20\" cy=\"25\" rx=\"5\" ry=\"7\"/>",
  "home-inlay-egypt":"<path fill=\"#6a4930\" d=\"M12 23h16l3 15H9z\"/><path fill=\"#e5d9ad\" stroke=\"#805338\" stroke-width=\"3\" d=\"M10 8h20l8 9-8 10H10L2 17z\"/><path fill=\"#237e74\" d=\"M20 10l3 5 7 2-7 2-3 6-3-6-7-2 7-2z\"/>",
  "home-vase-egypt":"<path fill=\"#286bad\" d=\"M15 3h10v8q12 13 6 24-3 5-11 5S12 40 9 35Q3 24 15 11z\"/><path stroke=\"#e7d9b4\" stroke-width=\"3\" fill=\"none\" d=\"M9 18h22M9 32h22\"/><path fill=\"#e7d9b4\" d=\"M20 19l5 6-5 6-5-6z\"/>",
  "home-beanbag-cozy":"<ellipse fill=\"#d88872\" cx=\"20\" cy=\"29\" rx=\"18\" ry=\"11\"/><ellipse fill=\"#e99b83\" cx=\"18\" cy=\"19\" rx=\"14\" ry=\"16\"/><ellipse fill=\"#efdabe\" cx=\"28\" cy=\"20\" rx=\"7\" ry=\"7\"/>",
  "home-bear-cozy":"<ellipse fill=\"#b98b54\" cx=\"20\" cy=\"29\" rx=\"12\" ry=\"11\"/><circle fill=\"#c99859\" cx=\"11\" cy=\"8\" r=\"6\"/><circle fill=\"#c99859\" cx=\"29\" cy=\"8\" r=\"6\"/><circle fill=\"#c99859\" cx=\"20\" cy=\"15\" r=\"11\"/><ellipse fill=\"#f4dfb9\" cx=\"20\" cy=\"20\" rx=\"6\" ry=\"5\"/><g fill=\"#273f45\"><circle cx=\"15\" cy=\"14\" r=\"2\"/><circle cx=\"25\" cy=\"14\" r=\"2\"/><circle cx=\"20\" cy=\"19\" r=\"2\"/></g><rect fill=\"#267e74\" x=\"11\" y=\"26\" width=\"18\" height=\"8\" rx=\"2\"/>",
  "home-cabinet-cozy":"<rect fill=\"#b08450\" x=\"3\" y=\"17\" width=\"34\" height=\"22\" rx=\"2\"/><rect fill=\"#267e74\" x=\"6\" y=\"20\" width=\"13\" height=\"16\"/><rect fill=\"#a2533d\" x=\"21\" y=\"20\" width=\"13\" height=\"16\"/><g fill=\"#e2b85d\"><circle cx=\"16\" cy=\"27\" r=\"2\"/><circle cx=\"24\" cy=\"27\" r=\"2\"/></g><rect fill=\"#267e74\" x=\"7\" y=\"8\" width=\"9\" height=\"9\"/><circle fill=\"#e2b85d\" cx=\"28\" cy=\"12\" r=\"5\"/>",
  "home-herbs-outdoor":"<path stroke=\"#6a4930\" stroke-width=\"3\" d=\"M8 31v9m24-9v9\"/><rect fill=\"#a2533d\" x=\"2\" y=\"23\" width=\"36\" height=\"12\" rx=\"2\"/><path fill=\"#58863e\" d=\"M8 23Q1 10 9 7q7 4 3 16m6 0Q12 4 21 3q8 6 2 20m5 0q-4-13 6-15 7 10-2 15z\"/>",
  'home-reef':'<path fill="#254976" d="M2 7H38V28H2Z M5 29H35V41H5Z"/><path fill="#ffca65" d="M6 12L12 16Q21 7 27 16Q21 25 12 18L6 21Z"/>',
  'home-orbit':'<path fill="#254976" d="M7 1H33V24H36V29H32V41H8V29H4V24H7Z"/><path fill="#ffca65" d="M10 7H30V20H10Z M8 24H31V27H8Z"/>',
  'home-keys':'<path fill="#693337" d="M1 6H39V30H36V41H32V30H8V41H4V30H1Z"/><path fill="#ffca65" d="M4 22H36V28H4ZM14 11H26V19H14Z"/>',
  'home-pendulum':'<path fill="#693337" d="M7 10L20 1L33 10V22H30V37H34V41H6V37H10V22H7Z"/><path fill="#ffca65" d="M20 8a6 6 0 1 0 .01 0M19 23h2v7a3 3 0 1 1-2 0Z"/>',
  'home-felucca':'<path fill="#177778" d="M1 28H39L31 36H9ZM5 38H35V41H5Z M6 1L35 25H10Z"/><path fill="#ffca65" d="M10 9L30 25H14Z"/>',
  'home-hearth':'<path fill="#ae4245" d="M1 7H39V12H36V36H39V41H1V36H4V12H1Z"/><path fill="#ffca65" d="M8 14H32V17H8ZM14 35Q10 30 22 19Q20 23 27 29L26 35Z"/>',
  'home-camp':'<path fill="#ae4245" d="M3 39L22 1H26L23 9L39 39Z"/><path fill="#ffca65" d="M10 37L21 15L31 37Z"/>',
  'home-cascade':'<path fill="#13847f" d="M1 30H39L33 40H7ZM7 15H33L23 23V30H17V23Z"/><path fill="#ffca65" d="M20 14L9 4L18 8L20 1L23 8L31 4Z M5 32H35V35H5Z"/>',
  "home-bistro-outdoor":"<path stroke=\"#273f45\" stroke-width=\"3\" d=\"M7 18l4 22m22-22-4 22\"/><ellipse fill=\"#b08450\" cx=\"20\" cy=\"17\" rx=\"17\" ry=\"8\"/><path stroke=\"#267e74\" stroke-width=\"3\" d=\"M9 14h22M6 18h28M12 22h16\"/>"
 };
 const itemIcon=id=>{const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 40 42');svg.setAttribute('aria-hidden','true');svg.setAttribute('class','nh-thumbnail');svg.innerHTML=iconByType[id]||'';return svg};
 const pretty={sit:'Sit & relax',rest:'Rest',tea:'Enjoy tea',read:'Read',toggle:'Switch light',swing:'Swing',water:'Water flowers',swim:'Swim',soak:'Relax in Jacuzzi',pet:'Pet cat',cook:'Cook a meal'};
 function mount(container,{THREE,layout,catalog,art,engine,host,onBack,onExpand,quality={dpr:1,post:false,shadows:false}}){
  layout=host.layout?.()||layout;
  let disposed=false,mode='explore',controller=null,pending=null,selected=null,preview=null,styleFilter='all';
  const root=el('section','nh-root'),header=el('header','nh-top'),title=el('span','nh-title','My Home'),coins=el('span','nh-coins'),back=button('Clubhouse',()=>{dispose();onBack?.()},'nh-back');header.append(back,title,coins);root.append(header);
  const stage=el('div','nh-stage'),canvas=el('canvas','nh-canvas');canvas.tabIndex=0;canvas.setAttribute('aria-label','Your home. Tap the floor to walk.');stage.append(canvas);
  const camera=el('div','nh-camera');const overview=button('⌂',()=>controller.cameraOverview?.(),'nh-overview');overview.setAttribute('aria-label','Reset camera');overview.title='Reset camera';
  camera.append(button('↶',()=>controller.cameraRotate(-1)),button('↷',()=>controller.cameraRotate(1)),button('+',()=>controller.cameraZoom(1)),button('−',()=>controller.cameraZoom(-1)),overview);
  camera.setAttribute('aria-label','Camera controls');stage.append(camera);
  const views=el('div','nh-views'),viewButtons=new Map();
  if(layout.zones.some(z=>z.id==='garden')){
   for(const [area,label] of [['home','House'],['garden','Garden'],['follow','Follow']]){
    const v=button(label,()=>controller.cameraArea?.(area));v.setAttribute('aria-label',label+' view');v.setAttribute('aria-pressed',String(area==='home'));viewButtons.set(area,v);views.append(v);
   }
   views.setAttribute('aria-label','Home and garden camera views');stage.append(views);
  }
  const offer=host.gardenOffer?.();
  const expansion=offer&&!offer.unlocked&&offer.price>0&&onExpand?button('Expand garden · '+offer.price+' coins',async()=>{
   if(mode!=='explore'||disposed)return;const fresh=host.gardenOffer();if(fresh.unlocked){onExpand();return}
   if(stock().coins<fresh.price){setNote('Earn '+(fresh.price-stock().coins)+' more coins to unlock this extra land.');return}
   if(!window.confirm('Unlock the larger garden permanently for '+fresh.price+' coins?'))return;
   if(typeof NileAccount==='object'&&NileAccount.isSignedIn()){
    if(typeof NileAccount.expandGarden!=='function'){setNote('Connect and sync your account before expanding.');return}
    stopJoy();controller.cancelAction?.();controller.stopSteer();root.inert=true;setNote('Confirming garden purchase with your cloud account…');
    try{const result=await NileAccount.expandGarden();if(disposed)return;if(result?.ok){onExpand();return}setNote(result?.message||'Sync first, then try again. No local coins were taken.');}
    finally{if(!disposed)root.inert=false}
   }else if(host.expandGarden())onExpand();else setNote('Garden expansion not purchased.');
  },'nh-garden-expand'):null;
  if(expansion){expansion.hidden=true;stage.append(expansion)}
  const houseOffers=el('div','nh-house-expansions');
  for(const [area,label] of [['rear','Expand rear room'],['left','Expand left room']]){
   const offer=host.expansionOffer?.(area);if(!offer||offer.unlocked||!offer.price||!onExpand)continue;
   houseOffers.append(button(label+' · '+offer.price.toLocaleString('en-US')+' coins',async()=>{
    if(mode!=='explore'||disposed)return;
    const fresh=host.expansionOffer(area);if(fresh.unlocked){onExpand('home');return}
    if(stock().coins<fresh.price){setNote('Earn '+(fresh.price-stock().coins)+' more coins to unlock this room.');return}
    if(!window.confirm('Unlock this room permanently for '+fresh.price+' coins?'))return;
    if(typeof NileAccount==='object'&&NileAccount.isSignedIn()){
      if(typeof NileAccount.expandHouse!=='function'){setNote('Connect and sync your account before expanding.');return}
      stopJoy();controller.cancelAction?.();controller.stopSteer();root.inert=true;setNote('Confirming room purchase with your cloud account…');
      try{const result=await NileAccount.expandHouse(area);if(disposed)return;if(result?.ok){onExpand('home');return}setNote(result?.message||'Sync first, then try again. No local coins were taken.');}
      finally{if(!disposed)root.inert=false}
    }else if(host.expandHouse(area))onExpand('home');else setNote('Room expansion not purchased.');
   },'nh-house-expand'));
  }
  if(houseOffers.children.length)stage.append(houseOffers);
  let areaView='home';
  const note=el('div','nh-note','Move with the joystick, or tap the floor.');note.setAttribute('role','status');stage.append(note);
  const panel=el('aside','nh-panel');panel.hidden=true;stage.append(panel);
  const acts=el('div','nh-actions');acts.hidden=true;stage.append(acts);
  const placementPanel=el('section','nh-placement');placementPanel.hidden=true;placementPanel.setAttribute('aria-label','Furniture placement');
  note.id='nh-placement-feedback';note.setAttribute('aria-live','polite');note.setAttribute('aria-atomic','true');
  const placementControls=el('div','nh-placement-buttons');placementPanel.append(placementControls);stage.append(placementPanel);
  const joy=el('div','nh-joystick'),knob=el('div','nh-knob');joy.append(knob);joy.setAttribute('aria-label','Movement joystick, right thumb');joy.title='Drag to move';stage.append(joy);
  const nav=el('nav','nh-nav'),explore=button('Explore',()=>switchMode('explore')),furnish=button('Furnish',()=>{if(trying){endDecor();panel.hidden=false;return}if(mode==='furnish'&&!pending){panel.hidden=!panel.hidden;setNote(panel.hidden?'Tap furniture to move it, or Furnish to open the catalog.':'Choose something for your home.')}else switchMode('furnish')}),avatar=button('Avatar',()=>switchMode('avatar'));nav.append(explore,furnish,avatar);root.append(stage,nav);
  container.replaceChildren(root);
  const setNote=s=>{if(s)note.textContent=String(s)};
  const stock=()=>host.snapshot();
  const findItem=id=>controller.snapshot().items.find(i=>i.instanceId===id);
  function refreshCoins(){coins.textContent='◉ '+stock().coins+' coins'}
  function stopPending(){pending=null;preview=null;if(controller?.cancelPreview)controller.cancelPreview();else if(mode==='furnish'&&controller){controller.setMode('explore');controller.setMode('furnish')}acts.hidden=true;acts.replaceChildren();if(note.parentNode===placementPanel){note.classList.remove('nh-placement-feedback');stage.insertBefore(note,panel);}placementPanel.hidden=true;placementControls.replaceChildren();}
  let trying=null;
  const tray=el('section','nh-finish-preview');tray.hidden=true;tray.setAttribute('aria-label','Room décor preview');stage.append(tray);
  function endDecor(keep=false){
   if(!trying)return;
   trying=null;tray.hidden=true;note.hidden=false;controller.showDecor(null,keep);
  }
  function tryDecor(row){
   trying=row;selected=null;acts.hidden=true;panel.hidden=true;note.hidden=true;
   controller.showDecor(row);
   const message=el('strong','',row.active?'Original living room · '+row.slot:row.name);
   message.setAttribute('role','status');
   const confirm=button(row.active?'Restore original':row.owned?'Apply free':'Buy · '+row.price+' coins',()=>{
    if(trying!==row)return;
    if(!host.setDecor(row.id,!row.active)){
     message.textContent='You need '+row.price+' coins. Keep playing to earn more.';return;
    }
    endDecor(true);refreshCoins();renderCatalog();panel.hidden=false;
    setNote(row.active?'Original restored. You still own '+row.name+'.':row.name+' applied.');
   },'nh-primary');
   const cancel=button('Cancel',()=>{endDecor();panel.hidden=false});
   const controls=el('div','nh-placement-buttons');controls.append(confirm,cancel);
   tray.replaceChildren(message,controls);tray.hidden=false;
  }
  function renderDecor(){
   const back=button('‹ Furniture',()=>{styleFilter='all';renderCatalog()},'nh-decor-link');
   const list=el('div','nh-decor-list');
   panel.append(back,el('h3','','Living room'),el('p','nh-hint','Preview first. Switch back for free.'),list);
   for(const row of host.roomDecor()){
    const card=button('',()=>tryDecor(row),'nh-item');
    const swatch=el('span','nh-swatch nh-'+row.slot);
    const caption=el('div','nh-item-caption');
    caption.append(el('strong','',row.name),el('span','',row.active?'Applied · Restore':row.owned?'Owned · Apply':row.price+' coins'));
    card.append(swatch,caption);list.append(card);
   }
  }
  function renderCatalog(){
   const catalogHead=el('div','nh-catalog-head'),hide=button('×',()=>{panel.hidden=true;setNote('Tap furniture to move it, or tap Furnish to open the catalog.')},'nh-hide-catalog');hide.setAttribute('aria-label','Hide catalog');hide.title='Hide catalog';catalogHead.append(el('h3','','Make it yours'),hide);
   panel.replaceChildren(catalogHead);panel.scrollTop=0;
   if(styleFilter==='decor'){renderDecor();return}
   if(host.roomDecor?.().length)panel.append(button('Room décor ›',()=>{styleFilter='decor';renderCatalog()},'nh-decor-link'));
   panel.append(el('p','nh-hint','Buy once. Move, store and place again freely.'));
   const filter=el('div','nh-style-filters');filter.setAttribute('aria-label','Furniture styles');
   for(const [id,label] of [['all','All'],['classic','Original'],['modern','Modern'],['vintage','Vintage'],['nile','Nile'],['cozy','Cozy'],['garden','Outdoor']]){
    const pick=button(label,()=>{styleFilter=id;renderCatalog()},'nh-style');pick.setAttribute('aria-pressed',String(styleFilter===id));filter.append(pick);
   }
   const currentStyle=filter.querySelector('[aria-pressed=true]');
   const styleLabel=el('div','nh-style-label','Style: '+(currentStyle?.textContent||'All'));panel.append(styleLabel,filter);
   // A selected style remains in sight inside the narrow phone carousel.
   if(currentStyle)filter.scrollLeft=Math.max(0,currentStyle.offsetLeft-filter.offsetLeft-filter.clientWidth/2+currentStyle.offsetWidth/2);
   const data=stock(),list=el('div','nh-items');
   for(const spec of Object.values(catalog)){
    if(styleFilter!=='all'&&styleFilter!==(spec.style||'classic'))continue;
    const n=data.available[spec.id]||0, card=button('',()=>{
     if(!n&&!host.buy(spec.id)){setNote('Keep playing your games to earn more coins.');return}
     pending={typeId:spec.id,r:spec.access?2:0};preview=null;selected=null;setNote('Tap an open place for your '+spec.label.toLowerCase()+'.');
     placementActions();refreshCoins();renderCatalog();panel.hidden=true;
    },'nh-item');
    const caption=el('div','nh-item-caption');caption.append(el('strong','',spec.label),el('span','',n?n+' ready to place':spec.price+' coins'));card.append(itemIcon(spec.id),caption);list.append(card);
   }
   panel.append(list);
  }
  function renderLook(){
   panel.replaceChildren(el('h3','','Your character'));
   const current=controller.snapshot().avatar.look;
   for(const [k,label,choices] of [['skin','Skin tone',4],['hair','Hair',4],['shirt','Shirt',4]]){
    panel.append(button(label+' · next',()=>{const look={...controller.snapshot().avatar.look};look[k]=(look[k]+1)%choices;controller.changeLook(look);renderLook()},'nh-item'));
   }
   panel.append(el('h3','','Outfits'));
   const choices=['Everyday','Sports kit','Explorer','Superhero','Swimsuit','Pajamas'];
   const list=el('div','nh-outfits');choices.forEach((label,i)=>{const b=button(label,()=>{controller.changeLook({outfit:i});renderLook()},'nh-outfit');b.setAttribute('aria-pressed',String((current.outfit||0)===i));list.append(b)});panel.append(list);
  }
  function switchMode(m){
   endDecor();
   stopJoy();controller.stopSteer();controller.setMode(m);mode=m;if(expansion)expansion.hidden=m!=='explore'||areaView!=='garden';houseOffers.hidden=m!=='explore'||areaView!=='home';panel.dataset.mode=m;views.hidden=m==='avatar';stopPending();selected=null;panel.hidden=m==='explore';joy.hidden=m!=='explore';
   for(const [b,name] of [[explore,'explore'],[furnish,'furnish'],[avatar,'avatar']]){b.classList.toggle('nh-active',m===name);b.setAttribute('aria-pressed',String(m===name))}
   if(m==='furnish'){renderCatalog();setNote('Choose an item, or tap an existing item to move it.')}
   else if(m==='avatar'){renderLook();setNote('Make your character your own.')}else setNote('Move with the joystick, or tap the floor.');
  }
  const zoneNames={living:'living room',bedroom:'bedroom',veranda:'veranda',garden:'garden',planting:'soil bed',rear:'rear room',left:'left room'};
  function placementMessage(reason,commitFailed=false){
   if(reason==='outside-allowed-zone'){
    const zones=(catalog[pending?.typeId]?.allowedZones||[]).filter(z=>layout.zones.some(zone=>zone.id===z)).map(z=>zoneNames[z]).filter(Boolean);
    if(zones.length===1)return 'Choose an open spot in the '+zones[0]+'.';
    if(zones.length)return 'Try an open spot in: '+zones.join(', ')+'.';
   }
   if(reason==='seat-access')return pending?.typeId==='home-swing'?'Leave a clear space in front of the swing.':'Leave a clear way to use the furniture.';
   const saveFailure='Could not save placement. Tap the spot again or Cancel.';
   return ({
    'furniture-overlap':'That spot is occupied. Try beside the furniture.',
    'wall-clearance':'Too close to a wall. Move it a little away.',
    'avatar-clearance':'Your character is there. Try another spot.',
    'not-owned':'This item is no longer ready to place. Choose it again.',
    'action-active':'Your character is using this item. Try again after leaving it.',
    'host-unavailable':saveFailure,
    'host-error':saveFailure,
    'async-host-not-supported':saveFailure,
    'rejected':saveFailure,
    'host-commit-threw':saveFailure,
    'host-must-be-synchronous':saveFailure,
    'commit-rejected':saveFailure,
    'host-accepted-invalid-state':saveFailure,
    'host-accepted-spatial-state-invalid':saveFailure,
    'host-snapshot-failed':saveFailure,
    'missing-instance':'This item has moved. Choose it again.',
    'wrong-mode':'Open Furnish to place this item.',
    'serial-collision':'Could not place this item. Try another spot.',
    'invalid-host-state':saveFailure,
    'invalid-placement':'Choose an item and tap an open spot.',
    'invalid-position':'Tap an open floor or garden spot.',
    'unknown-item':'Choose an item from Furnish again.',
    'type-mismatch':'Choose this item from Furnish again.',
    'invalid-rotation':'Rotate the item or choose it again.',
    'invalid-footprint':'Choose this item from Furnish again.'
   })[reason]||(commitFailed?saveFailure:'Choose a different open spot.');
  }
  function placementActions(){
   // The live status is a separate row, never underneath the action buttons.
   // Keep controls and live region mounted while the child tries new positions.
   if(!placementControls.childElementCount){
    const place=button('Place',()=>{
     if(!preview?.ok)return;
     const res=controller.place(preview);
     if(res!==false&&res?.ok!==false&&!res?.pending){stopPending();refreshCoins();renderCatalog();panel.hidden=false;setNote('Placed! It stays yours.');}
     else if(res===false||res?.ok===false){preview={ok:false,reason:res?.reason,placement:preview?.placement};setNote(placementMessage(res?.reason,true));placementActions();}
    },'nh-primary');
    place.setAttribute('aria-describedby','nh-placement-feedback');place.dataset.place='true';
    placementControls.append(place,button('Rotate',()=>{if(!pending)return;pending.r=(pending.r+1)%4;if(preview?.placement){pending.x=preview.placement.x;pending.z=preview.placement.z;doPreview(pending.x,pending.z)}else placementActions()}),button('Cancel',()=>{stopPending();panel.hidden=false;renderCatalog();setNote('Choose where to put your next item.');}));
   }
   placementControls.querySelector('[data-place]').disabled=!preview?.ok;
   placementPanel.dataset.state=preview?.ok?'valid':preview?'blocked':'choose';
   acts.hidden=true;if(note.parentNode!==placementPanel){note.classList.add('nh-placement-feedback');placementPanel.prepend(note);}placementPanel.hidden=false;
  }
  function doPreview(x,z){
   if(!pending||!Number.isFinite(x)||!Number.isFinite(z))return;
   preview=controller.preview({...pending,x,z});
   setNote(preview?.ok?'Ready to place! Tap Place.':placementMessage(preview?.reason));placementActions();
  }
  function itemActions(id){
   selected=id;const i=findItem(id);if(!i)return;const d=catalog[i.typeId];if(!d)return;acts.replaceChildren(el('strong','',d.label));
   if(mode==='explore')for(const a of d.actions)acts.append(button(pretty[a]||a,()=>{controller.use(id,a);acts.hidden=true;setNote(pretty[a]||a)}));
   else if(mode==='furnish'){
    acts.append(button('Move',()=>{panel.hidden=true;pending={typeId:i.typeId,instanceId:id,x:i.x,z:i.z,r:i.r};doPreview(i.x,i.z)}),button('Rotate',()=>{panel.hidden=true;pending={typeId:i.typeId,instanceId:id,x:i.x,z:i.z,r:(i.r+1)%4};doPreview(i.x,i.z)}),button('Store',()=>{const result=controller.store(id);if(result!==false&&result?.ok!==false&&!result?.pending){stopPending();renderCatalog();setNote('Stored safely.')} }));
   }
   acts.append(button('Close',()=>{acts.hidden=true;selected=null}));acts.hidden=false;
  }
  const emit=e=>{if(disposed||!e)return;if(e.type==='status')setNote(pending?placementMessage(e.reason||e.code,true):e.message||e.text||e.reason);if(e.type==='camera-area'){areaView=e.area;if(expansion)expansion.hidden=mode!=='explore'||areaView!=='garden';houseOffers.hidden=mode!=='explore'||areaView!=='home';for(const [area,b] of viewButtons)b.setAttribute('aria-pressed',String(area===e.area));}if(e.type==='change'){refreshCoins();if(mode==='furnish'&&!pending)renderCatalog()}};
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
   if(trying)return;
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
