;(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const layout = window.NileHomeHarnessLayout = {
    zones: [
      { id: 'living', xMin: -6, xMax: 0, zMin: -4, zMax: 3.5 },
      { id: 'bedroom', xMin: 0, xMax: 6, zMin: -4, zMax: 3.5 },
      { id: 'veranda', xMin: -6, xMax: 6, zMin: 3.5, zMax: 5.5 }
    ],
    obstacles: [{ x: 0, z: -2.375, w: .18, d: 3.25, r: 0 }, { x: 0, z: 2.175, w: .18, d: 2.65, r: 0 }],
    spawn: { x: -2, z: 1.75 },
    walls: [
      {a:{x:-6,z:-4},b:{x:6,z:-4},height:2.75,openings:[{offset:2,width:1.8,bottom:1.05,height:1.35},{offset:8.1,width:1.8,bottom:1.05,height:1.35}]},
      {a:{x:-6,z:-4},b:{x:-6,z:3.5},height:2.75,openings:[{offset:2.6,width:1.8,bottom:1.05,height:1.35}]},
      {a:{x:6,z:-4},b:{x:6,z:3.5},height:2.75,openings:[{offset:2.6,width:1.8,bottom:1.05,height:1.35}]},
      {a:{x:0,z:-4},b:{x:0,z:3.5},height:2.75,openings:[{offset:3.25,width:1.6,bottom:0,height:2.15}]}
    ],
    starterItems:[
      {typeId:'home-sofa',x:-4,z:-3,r:0},{typeId:'home-bed',x:3.9,z:-1.9,r:0},
      {typeId:'home-table',x:-4,z:-1.6,r:0},{typeId:'home-bench',x:2.9,z:4.6,r:2},
      {typeId:'home-plant',x:-5.35,z:4.6,r:0},{typeId:'home-rug',x:-4,z:-1.4,r:0}
    ]
  };
  const item = (id,label,w,d,solid,zones,actions=[]) => ({ id,label,category:'Fixture',price:0,rarity:'fixture',footprint:{w,d},solid,allowedZones:zones,actions });
  const all = ['living','bedroom','veranda'];
  const catalog = {
    'home-sofa': item('home-sofa','Velvet sofa',2,.9,true,['living'],['sit']),
    'home-bed': item('home-bed','Cozy bed',1.7,2.1,true,['bedroom'],['rest']),
    'home-table': item('home-table','Tea table',1.1,.65,true,['living','veranda'],['tea']),
    'home-chair': item('home-chair','Armchair',.85,.85,true,all,['sit']),
    'home-bench': item('home-bench','Garden bench',1.6,.65,true,['veranda'],['sit']),
    'home-plant': item('home-plant','Potted palm',.65,.65,true,all,[]),
    'home-lamp': item('home-lamp','Brass lamp',.45,.45,true,all,['toggle']),
    'home-shelf': item('home-shelf','Bookshelf',1.2,.45,true,['living','bedroom'],['read']),
    'home-rug': item('home-rug','Woven carpet',2.1,1.5,false,all,[])
  };
  const state = {
    v:1,
    items:[
      {instanceId:'h1',typeId:'home-sofa',x:-4,z:-3,r:0},
      {instanceId:'h2',typeId:'home-bed',x:3.9,z:-1.9,r:0},
      {instanceId:'h3',typeId:'home-table',x:-4,z:-1.6,r:0},
      {instanceId:'h4',typeId:'home-bench',x:2.9,z:4.6,r:2},
      {instanceId:'h5',typeId:'home-plant',x:-5.35,z:4.6,r:0},
      {instanceId:'h6',typeId:'home-rug',x:-4,z:-1.4,r:0}
    ],
    avatar:{x:-2,z:1.75,heading:0,look:{skin:0,hair:0,shirt:0}},
    serial:6
  };
  const host = window.NileHomeMockHost.makeMockHost(state, {'home-chair':1,'home-lamp':1,'home-shelf':1,'home-rug':1});
  const canvas = $('view');
  const events = [];
  const engine = window.NileHomeEngine.mount({THREE:window.FakeThree,canvas,layout,catalog,art:window.NileHomeStubArt,host,quality:{level:'balanced'},emit:event=>{events.push(event);if(event.type==='status')$('status').textContent=event.code+(event.reason?': '+event.reason:'');}});
  let selectedInstance = 'h1';
  let pointerId = null;

  function refreshInstances() {
    const select = $('instance');
    const items = engine.snapshot().items;
    select.replaceChildren();
    for (const value of items) {
      const option = document.createElement('option');
      option.value = value.instanceId;
      option.textContent = value.instanceId+' · '+(catalog[value.typeId]?.label || value.typeId);
      select.append(option);
    }
    if (items.some(value=>value.instanceId===selectedInstance)) select.value=selectedInstance;
    else selectedInstance = select.value || null;
  }
  function setMode(mode) {
    engine.setMode(mode);
    for(const id of ['explore','furnish','avatar'])$(id).setAttribute('aria-pressed',String(id===mode));
    $('joystick').hidden=mode!=='explore';
    if(mode!=='explore'){pointerId=null;$('knob').style.transform='';engine.stopSteer();}
    $('status').textContent='Mode: '+mode+' · accepted state owned by mock host';
  }
  $('explore').onclick=()=>setMode('explore');
  $('furnish').onclick=()=>setMode('furnish');
  $('avatar').onclick=()=>{setMode('avatar');engine.changeLook({shirt:1});};
  $('left').onclick=()=>engine.cameraRotate(-1);
  $('right').onclick=()=>engine.cameraRotate(1);
  $('zoomIn').onclick=()=>engine.cameraZoom(.35);
  $('zoomOut').onclick=()=>engine.cameraZoom(-.35);
  $('instance').onchange=()=>{selectedInstance=$('instance').value;};
  $('place').onclick=()=>{
    setMode('furnish');
    const typeId=$('itemType').value;
    const target={typeId,x:-1.25,z:1.1,r:0};
    const preview=engine.preview(target);
    if(!preview.ok){$('status').textContent='Preview rejected: '+preview.reason;return;}
    const result=engine.place(preview);
    $('status').textContent=result.ok?'Placed '+typeId+' · mock stock only':('Place rejected: '+result.reason);
    refreshInstances();
  };
  $('move').onclick=()=>{
    const selected=engine.snapshot().items.find(value=>value.instanceId===selectedInstance);if(!selected)return;
    setMode('furnish');
    const zone=layout.zones.find(value=>catalog[selected.typeId].allowedZones.includes(value.id));
    const target=zone.id==='bedroom'?{x:3.1,z:1.3}:zone.id==='veranda'?{x:0.5,z:4.7}:{x:-4.5,z:0.5};
    const preview=engine.preview({typeId:selected.typeId,instanceId:selected.instanceId,...target,r:selected.r});
    if(!preview.ok){$('status').textContent='Move preview rejected: '+preview.reason;return;}
    const result=engine.place(preview);$('status').textContent=result.ok?'Moved '+selectedInstance:'Move rejected: '+result.reason;
  };
  $('rotate').onclick=()=>{
    const selected=engine.snapshot().items.find(value=>value.instanceId===selectedInstance);if(!selected)return;
    setMode('furnish');const result=engine.place(engine.preview({typeId:selected.typeId,instanceId:selected.instanceId,x:selected.x,z:selected.z,r:(selected.r+1)%4}));
    $('status').textContent=result.ok?'Rotated '+selectedInstance:'Rotate rejected: '+result.reason;
  };
  $('use').onclick=()=>{setMode('explore');const result=engine.use(selectedInstance);$('status').textContent=result?'Approaching / using '+selectedInstance:'No available action or approach';};
  $('store').onclick=()=>{setMode('furnish');const result=engine.store(selectedInstance);$('status').textContent=result.ok?'Stored '+selectedInstance+(result.pending?' after action exit':''):'Store rejected: '+result.reason;refreshInstances();};
  $('cancel').onclick=()=>{engine.cancelAction('harness-cancel');$('status').textContent='Action cancellation requested';};

  const joy=$('joystick'),knob=$('knob');
  function joystickInput(event){
    const rect=joy.getBoundingClientRect();
    let dx=(event.clientX-(rect.left+rect.width/2))/(rect.width*.34);
    let dy=(event.clientY-(rect.top+rect.height/2))/(rect.height*.34);
    const length=Math.hypot(dx,dy);if(length>1){dx/=length;dy/=length;}
    knob.style.transform='translate('+(dx*30)+'px,'+(dy*30)+'px)';
    engine.steer(dx,dy);
  }
  joy.addEventListener('pointerdown',event=>{if(pointerId!==null)return;event.preventDefault();pointerId=event.pointerId;joy.setPointerCapture(pointerId);joystickInput(event);});
  joy.addEventListener('pointermove',event=>{if(event.pointerId===pointerId){event.preventDefault();joystickInput(event);}});
  function release(event){if(pointerId===event.pointerId){pointerId=null;knob.style.transform='';engine.stopSteer();}}
  joy.addEventListener('pointerup',release);joy.addEventListener('pointercancel',release);joy.addEventListener('lostpointercapture',release);
  canvas.addEventListener('click',event=>{
    if(pointerId!==null)return;
    // Deterministic diagnostic floor target; production UI uses engine.pick(clientX, clientY).
    const rect=canvas.getBoundingClientRect();
    const x=-5.5+(event.clientX-rect.left)/rect.width*11;
    const z=-3.5+(event.clientY-rect.top)/rect.height*8;
    if(engine.snapshot()&&$('explore').getAttribute('aria-pressed')==='true')engine.walkTo({x,z});
  });
  refreshInstances();
  window.addEventListener('beforeunload',()=>engine.dispose());
  window.homeEngineHarness={engine,host,events,refreshInstances};
})();