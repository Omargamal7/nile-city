"""Expanded My Home renderer gate: legal 15-item mixes, all finishes, all four overview quadrants."""
import os
from playwright.sync_api import sync_playwright
from pathlib import Path
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.getenv('CHROMIUM') or None,args=['--no-sandbox','--single-process','--no-zygote','--enable-unsafe-swiftshader','--use-angle=swiftshader','--disable-dev-shm-usage'])
 page=b.new_page();page.goto(os.getenv('NILE_HOME_TEST_URL',(Path(__file__).resolve().parents[2]/'midterm/build/g6t1/index.html').as_uri()),wait_until='domcontentloaded')
 data=page.evaluate("""()=>{
 const T=NileHomeThree,A=NileHomeArt,C=NileHomeEngine._core,Q={dpr:1,level:'balanced',shadows:false,reducedMotion:true},c=document.createElement('canvas'),r=new T.WebGLRenderer({canvas:c,antialias:true}),s=new T.Scene(),camera=new T.OrthographicCamera(-15,15,15,-15,.1,100);
 r.setSize(960,640);s.add(new T.HemisphereLight(0xfff2de,0x5a6e84,1),new T.DirectionalLight(0xffe9cc,2.35));
 const layout=NileHomeLayout.forEntitlements(true,true,true),catalog=NileHomeCatalog,world=A.createWorld(T,layout,Q,{walls:true,floor:true,windows:true,curtains:true}),avatar=A.createAvatar(T,{skin:1,hair:1,shirt:2},Q);s.add(world.root,avatar.root);
 const starter=[...Object.keys(catalog)].slice(0,15);
 const mixes={
  standard:starter,
  highestDistinct:starter.map(id=>id==='home-lamp'?'home-cascade':id==='home-rug'?'home-bear-cozy':id),
  premium:['home-pool','home-jacuzzi','home-swing','home-sphynx','home-reef','home-orbit','home-keys','home-hearth','home-cascade','home-chaise-vintage','home-camp','home-sofa','home-chair','home-table','home-desk-modern'],
  repeated:['home-sofa','home-sofa','home-bed','home-bed','home-chair','home-chair','home-table','home-table','home-bench','home-plant','home-plant','home-shelf','home-rug','home-chaise-vintage','home-cabinet-cozy']
 };
 const fixture=(ids)=>{
  const state={items:[],avatar:{x:-2,z:1.75}},available=Object.fromEntries(Object.keys(catalog).map(id=>[id,99]));
  const tryOrder=['rear','left','bedroom','garden','planting','veranda','living'];
  for(let n=0;n<ids.length;n++){
   const id=ids[n],spec=catalog[id];let accepted;
   for(const zoneId of tryOrder){
    const z=layout.zones.find(v=>v.id===zoneId);if(!spec.allowedZones.includes(zoneId))continue;
    // Leave a usable doorway corridor; validate every footprint/rotation
    // through the actual navigation/placement code rather than a render-only grid.
    for(const rot of [0,1]){
     const w=rot?spec.footprint.d:spec.footprint.w,d=rot?spec.footprint.w:spec.footprint.d;
     outer:for(let zz=z.zMin+d/2+.16;zz<=z.zMax-d/2-.16;zz+=.27)for(let xx=z.xMin+w/2+.16;xx<=z.xMax-w/2-.16;xx+=.27){
       if(z.id==='rear'&&Math.abs(xx+1.3)<w/2+.5&&zz>-4-d/2-1)continue;
       if(z.id==='left'&&Math.abs(zz+.5)<d/2+.6&&xx>-6-w/2-.8)continue;
       const value={typeId:id,x:xx,z:zz,r:rot};if(C.canPlace(value,{layout,catalog,state,available,skipAvatarClearance:true}).ok){
        accepted={...value,instanceId:'probe'+n};break outer}
     }
     if(accepted)break;
    }
    if(accepted)break;
   }
   if(!accepted)throw Error('No legal placement for '+id+' in '+JSON.stringify(ids));state.items.push(accepted);
  }
  if(!C.canOccupy(state.avatar.x,state.avatar.z,{layout,catalog,state,available}))throw Error('Probe blocks avatar spawn');return state.items;
 };
 const result={};avatar.root.position.set(-2,0,1.75);
 for(const [name,ids] of Object.entries(mixes)){
  const placement=fixture(ids),items=placement.map(i=>{const m=A.createItem(T,i.typeId,catalog[i.typeId],Q);m.root.position.set(i.x,0,i.z);m.root.rotation.y=i.r*Math.PI/2;s.add(m.root);return m});
  s.traverse(x=>{if(x.isMesh)x.frustumCulled=false});const quadrants=[];
  for(let q=0;q<4;q++){const a=Math.PI/4+q*Math.PI/2;camera.position.set(Math.sin(a)*16,10.9,Math.cos(a)*16);camera.lookAt(0,.7,0);world.setView({cameraPosition:camera.position,target:{x:0,y:.7,z:0},area:'home'});r.render(s,camera);quadrants.push({...r.info.render});}
  result[name]=quadrants;
  if(name==='highestDistinct'||name==='repeated'){
   // Real close-follow frustum, not forced-visible overview. The far paid
   // original portal may be raised behind the child; near portals stay cutaway.
   s.traverse(x=>{if(x.isMesh)x.frustumCulled=true});const close=[];
   camera.left=-4.5;camera.right=4.5;camera.top=3;camera.bottom=-3;camera.updateProjectionMatrix();
   for(let q=0;q<4;q++){const a=Math.PI/4+q*Math.PI/2;camera.position.set(-2+Math.sin(a)*15.5,10.9,Math.cos(a)*15.5);camera.lookAt(-2,.72,0);world.setView({cameraPosition:camera.position,target:{x:-2,y:.72,z:0},area:'follow'});r.render(s,camera);close.push({...r.info.render});}
   result[name+'-follow']=close;camera.left=-15;camera.right=15;camera.top=15;camera.bottom=-15;camera.updateProjectionMatrix();
  }
  for(const m of items){s.remove(m.root);m.dispose();}
 }
 // World geometry proof: a downward ray outside left room must not hit
 // the raised foundation, but the two actual wings must. Read real geometry.
 world.root.updateMatrixWorld(true);
 function foundationHits(x,z){
  const ray=new T.Raycaster(new T.Vector3(x,5,z),new T.Vector3(0,-1,0)),hits=[];
  world.root.traverse(m=>{if(m.isMesh&&!Array.isArray(m.material)&&[0x705344,0xd8c4a2].includes(m.material.color?.getHex()))T.Mesh.prototype.raycast.call(m,ray,hits)});
  return hits.length;
 }
 if(foundationHits(-7.5,8)||foundationHits(-7.5,-6)||!foundationHits(-7.5,1.5)||!foundationHits(-3,-7)||!foundationHits(3,11))throw Error('Foundation does not match actual wing union');
 const portals=[];world.root.traverse(o=>{if(o.userData.homeLivingPortal)portals.push(o)});
 if(portals.length!==2)throw Error('Original living finish portals missing');
 let accents=0;world.root.traverse(o=>{if(o.userData.homeOriginalFinish?.part==='skirting'&&o.userData.homeOriginalFinish.walls&&o.userData.homeOriginalFinish.windows&&o.userData.homeOriginalFinish.curtains)accents++});
 if(accents!==2)throw Error('Paid original cutaway accents missing');
 for(const [x,z] of [[12,10],[-12,10],[-12,-10],[12,-10]]){
  world.setView({area:'home',cameraPosition:{x,y:10,z},target:{x:-2,y:.72,z:0}});
  if(portals.some(o=>o.visible))throw Error('Overview portal occludes room');
 }
 world.setView({area:'follow',cameraPosition:{x:10,y:10,z:12},target:{x:-2,y:.72,z:0}});
 if(portals.some(o=>!o.visible))throw Error('Living room paid interiors not selectively restored');
 world.setView({area:'follow',cameraPosition:{x:-12,y:10,z:-12},target:{x:-2,y:.72,z:0}});
 if(portals.some(o=>o.visible))throw Error('Interior portal occludes near-side avatar');
 avatar.dispose();world.dispose();r.dispose();return result
 }""")
 print(data,flush=True)
 assert all(x['triangles']<=15000 and x['calls']<=250 for group in data.values() for x in group),data
 b.close()
