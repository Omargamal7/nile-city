// Expandable 10–16 tile isometric block garden, up to 4 blocks high (z = 0..3). Draws only when dirty so it stays smooth on slow tablets.
const houseGarden=(()=>{
 const MAXZ=4,TW=56,TH=28,BH=22,PAD_T=132,PAD_B=44,prices=Object.freeze([0,5000,8000,12000]);
 let N=10,CW=N*TW+56,CH=N*TH+MAXZ*BH+PAD_T+PAD_B,zoom=false,viewPos=null,mountEl=null;
 const boardSize=()=>10+2*clubBank.blockGardenLevel;
 const pond=new Set(['7,7','8,7','7,8','8,8'])
 const steps=new Set(['4,0','5,0'])
 const still=()=>matchMedia('(prefers-reduced-motion: reduce)').matches
 const act={
  chicken:['Cluck!',0],duck:['Splash!',1],pigeon:['Coo!',2],rabbit:['Hop!',3],
  cat:['Purr~',4],goat:['Baa!',5],donkey:['Hee-haw!',6],turtle:['Peek!',7],
  camel:['Nod!',8],ibis:['Dip!',9],buffalo:['Stomp!',10],horse:['Neigh!',11],'fennec-fox':['Yip!',12]
 }
 const animalEmoji={
  chicken:'🐔',duck:'🦆',pigeon:'🐦',rabbit:'🐇',cat:'🐱',goat:'🐐',
  donkey:'🐴',turtle:'🐢',camel:'🐪',ibis:'🦩',buffalo:'🐃',horse:'🐎','fennec-fox':'🦊'
 }
 const plantGlyph={
  papyrus:{stem:'#2f8f53',top:'#58c25c',kind:'papyrus'},
  lotus:{stem:'#2a8c4e',top:'#ff9cc2',kind:'lotus'},
  sunflower:{stem:'#2f8f53',top:'#ffdb58',kind:'sunflower'},
  'tomato-plant':{stem:'#2f8f53',top:'#f04a38',kind:'tomato'},
  clover:{stem:'#2f8f53',top:'#58c963',kind:'clover'},
  'palm-tree':{stem:'#c78247',top:'#3eb56d',kind:'palm'},
  'mango-tree':{stem:'#9c6238',top:'#4ec263',kind:'mango'},
  'cotton-plant':{stem:'#5f7a3e',top:'#fffdf7',kind:'cotton'},
  wheat:{stem:'#c99326',top:'#ffdb58',kind:'wheat'}
 }
 const byId=id=>(typeof clubThings!=='undefined'?clubThings:[]).find(t=>t.id===id)
 let sfx=()=>{},cv=null,cx=null,baseCv=null,onNote=()=>{},tool=null,raf=0,dirty=true,walkTimer=0
 const fx=[],wanders=new Map(),reacts=new Map() // key -> {start, kind}

 const iso=(x,y,z=0)=>({sx:CW/2+(x-y)*(TW/2),sy:PAD_T+(x+y)*(TH/2)-z*BH})
 const read=()=>{
  const cols=Array.from({length:N},()=>Array.from({length:N},()=>[]))
  const put=clubBank.put
  for(const [k,id] of Object.entries(put)){
   const m=/^garden:(\d+),(\d+),(\d+)$/.exec(k);if(!m)continue
   const x=+m[1],y=+m[2],z=+m[3];if(x>=0&&x<N&&y>=0&&y<N&&z>=0&&z<MAXZ)cols[x][y][z]=id
  }
  return cols
 }
 const topInfo=(cols,x,y)=>{
  const col=cols[x][y];let zTop=-1
  for(let z=0;z<MAXZ;z++)if(col[z])zTop=z
  return {zTop,id:zTop>=0?col[zTop]:null,thing:zTop>=0?byId(col[zTop]):null}
 }
 const surfaceAt=(cols,x,y)=>{
  let topZ=0,base=pond.has(x+','+y)?'water':steps.has(x+','+y)?'stone':'grass'
  for(let z=0;z<MAXZ;z++){
   const id=cols[x][y][z];if(!id)continue
   const t=byId(id);if(t?.kind==='block'){topZ=z+1;base=id}
  }
  return {topZ,base}
 }
 const poly=(g,pts,fill,stroke='#172e4d',lw=2.2)=>{
  g.beginPath();g.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length;i++)g.lineTo(pts[i][0],pts[i][1]);g.closePath()
  if(fill){g.fillStyle=fill;g.fill()}
  if(stroke){g.strokeStyle=stroke;g.lineWidth=lw;g.lineJoin='round';g.stroke()}
 }
 const drawCube=(g,x,y,z,id,dy=0,alpha=1)=>{
  const c=houseBlockColors[id]||houseBlockColors.grass,{sx,sy}=iso(x,y,z+1),ty=sy+dy
  const hw=TW/2,hh=TH/2
  g.save();g.globalAlpha=alpha*(c.alpha||1)
  const top=[[sx,ty-hh],[sx+hw,ty],[sx,ty+hh],[sx-hw,ty]]
  const left=[[sx-hw,ty],[sx,ty+hh],[sx,ty+hh+BH],[sx-hw,ty+BH]]
  const right=[[sx+hw,ty],[sx,ty+hh],[sx,ty+hh+BH],[sx+hw,ty+BH]]
  if(id==='lamp'){
   poly(g,top,'#7c8ea6');poly(g,left,'#5c6c82');poly(g,right,'#445266')
   g.fillStyle='#ffe678';g.strokeStyle='#172e4d';g.lineWidth=2.2
   g.beginPath();g.roundRect(sx-9,ty-22,18,16,5);g.fill();g.stroke()
   g.fillStyle='#fffdf0';g.beginPath();g.arc(sx,ty-14,4,0,Math.PI*2);g.fill()
  }else if(id==='fence'){
   g.strokeStyle='#172e4d';g.lineWidth=2
   for(const ox of [-13,0,13]){g.fillStyle='#d49a5d';g.beginPath();g.roundRect(sx+ox-3,ty-14,6,20,2);g.fill();g.stroke()}
   g.fillStyle='#b37940';g.fillRect(sx-16,ty-8,32,5);g.strokeRect(sx-16,ty-8,32,5)
  }else{
   poly(g,top,c.top,'#172e4d',2);poly(g,left,c.left,'#172e4d',2);poly(g,right,c.right,'#172e4d',2)
   if(id==='grass'){g.strokeStyle='#58ba4a';g.lineWidth=3;g.beginPath();g.moveTo(sx-hw+2,ty+2);g.lineTo(sx,ty+hh+2);g.lineTo(sx+hw-2,ty+2);g.stroke()}
   else if(id==='water'){g.strokeStyle='#e6f9ff';g.lineWidth=2;g.beginPath();g.moveTo(sx-12,ty);g.quadraticCurveTo(sx,ty-4,sx+12,ty);g.stroke()}
   else if(id==='mud-brick'){g.strokeStyle='#6c4322';g.lineWidth=1.5;g.beginPath();g.moveTo(sx-hw,ty+BH/2);g.lineTo(sx,ty+hh+BH/2);g.lineTo(sx+hw,ty+BH/2);g.stroke()}
   else if(id==='gold-block'){g.strokeStyle='#fff7b2';g.lineWidth=2.5;g.beginPath();g.moveTo(sx-10,ty-2);g.lineTo(sx,ty-7);g.lineTo(sx+6,ty-4);g.stroke()}
   else if(id==='glass'){g.strokeStyle='#ffffff';g.lineWidth=2.5;g.beginPath();g.moveTo(sx-10,ty-2);g.lineTo(sx+2,ty-8);g.stroke()}
  }
  g.restore()
 }
 const drawPlant=(g,x,y,z,id,dy=0)=>{
  const p=plantGlyph[id]||plantGlyph.clover,{sx,sy}=iso(x,y,z),by=sy+dy+2
  g.save();g.strokeStyle='#172e4d';g.lineWidth=2.2;g.lineCap='round'
  if(p.kind==='lotus'){
   g.fillStyle='#46bd6e';g.beginPath();g.ellipse(sx,by-2,17,8,0,0,Math.PI*2);g.fill();g.stroke()
   g.fillStyle='#ff9cc2';g.beginPath();g.ellipse(sx-6,by-8,6,9,-.4,0,Math.PI*2);g.fill();g.stroke()
   g.beginPath();g.ellipse(sx+6,by-8,6,9,.4,0,Math.PI*2);g.fill();g.stroke()
   g.fillStyle='#ffdb58';g.beginPath();g.arc(sx,by-8,3.5,0,Math.PI*2);g.fill()
  }else if(p.kind==='palm'){
   g.strokeStyle='#c78247';g.lineWidth=7;g.beginPath();g.moveTo(sx,by);g.quadraticCurveTo(sx-4,by-20,sx+4,by-38);g.stroke()
   g.strokeStyle='#172e4d';g.lineWidth=2;g.fillStyle='#3eb56d'
   for(const a of [-2.4,-1.7,-.7,-.1,.6]){g.beginPath();g.ellipse(sx+4+Math.cos(a)*12,by-38+Math.sin(a)*7,12,4.5,a,0,Math.PI*2);g.fill();g.stroke()}
  }else if(p.kind==='mango'){
   g.fillStyle='#9c6238';g.fillRect(sx-4,by-24,8,24);g.strokeRect(sx-4,by-24,8,24)
   g.fillStyle='#4ec263';g.beginPath();g.arc(sx,by-30,15,0,Math.PI*2);g.fill();g.stroke()
   g.fillStyle='#ffaa2e';g.beginPath();g.arc(sx-6,by-29,3.5,0,Math.PI*2);g.arc(sx+6,by-33,3.5,0,Math.PI*2);g.fill()
  }else if(p.kind==='papyrus'){
   for(const ox of [-7,0,7]){g.strokeStyle='#2f8f53';g.lineWidth=3;g.beginPath();g.moveTo(sx+ox,by);g.lineTo(sx+ox*1.3,by-24);g.stroke();g.fillStyle='#58c25c';g.beginPath();g.arc(sx+ox*1.3,by-26,5.5,0,Math.PI*2);g.fill()}
  }else if(p.kind==='sunflower'){
   g.strokeStyle='#2f8f53';g.lineWidth=4;g.beginPath();g.moveTo(sx,by);g.lineTo(sx,by-24);g.stroke()
   g.fillStyle='#ffdb58';g.beginPath();g.arc(sx,by-26,10,0,Math.PI*2);g.fill();g.stroke()
   g.fillStyle='#7a4420';g.beginPath();g.arc(sx,by-26,5,0,Math.PI*2);g.fill()
  }else if(p.kind==='tomato'){
   g.strokeStyle='#2f8f53';g.lineWidth=3.5;g.beginPath();g.moveTo(sx,by);g.lineTo(sx,by-18);g.stroke()
   g.fillStyle='#4fbf5a';g.beginPath();g.arc(sx,by-16,9,0,Math.PI*2);g.fill();g.stroke()
   g.fillStyle='#f04a38';g.beginPath();g.arc(sx-5,by-13,4.2,0,Math.PI*2);g.arc(sx+5,by-17,4.2,0,Math.PI*2);g.fill()
  }else if(p.kind==='cotton'){
   g.strokeStyle='#5f7a3e';g.lineWidth=3;g.beginPath();g.moveTo(sx,by);g.lineTo(sx,by-18);g.stroke()
   g.fillStyle='#fffdf7';g.beginPath();g.arc(sx-6,by-15,6,0,Math.PI*2);g.arc(sx+6,by-15,6,0,Math.PI*2);g.arc(sx,by-22,6,0,Math.PI*2);g.fill();g.stroke()
  }else if(p.kind==='wheat'){
   for(const ox of [-8,0,8]){g.strokeStyle='#c99326';g.lineWidth=2.8;g.beginPath();g.moveTo(sx+ox,by);g.lineTo(sx+ox*1.2,by-22);g.stroke();g.fillStyle='#ffdb58';g.beginPath();g.ellipse(sx+ox*1.2,by-22,3.5,8,ox*.03,0,Math.PI*2);g.fill();g.stroke()}
  }else{
   g.fillStyle='#58c963';g.beginPath();g.arc(sx-6,by-9,6.5,0,Math.PI*2);g.arc(sx+6,by-9,6.5,0,Math.PI*2);g.arc(sx,by-15,6.5,0,Math.PI*2);g.fill();g.stroke()
  }
  g.restore()
 }
 const animalImgs=new Map()
 const getAnimalImg=id=>{
  if(animalImgs.has(id))return animalImgs.get(id)
  const raw=typeof houseArt!=='undefined'?houseArt[id]:null
  if(!raw)return null
  const img=new Image()
  img.onload=()=>schedule()
  img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(raw)
  animalImgs.set(id,img);return img
 }
 const drawAnimal=(g,x,y,z,id,key,now)=>{
  const w=wanders.get(key),rx=w?w.ox:0,ry=w?w.oy:0
  const r=reacts.get(key),rt=r&&!still()?(now-r.t)/650:2
  let jump=0,tilt=0,bubble=''
  if(rt<1){
   const e=Math.sin(rt*Math.PI);bubble=act[id]?.[0]||'Hi!'
   jump=-e*(id==='rabbit'||id==='goat'||id==='horse'?16:id==='duck'?6:10)
   tilt=Math.sin(rt*Math.PI*3)*(id==='pigeon'||id==='chicken'||id==='ibis'?.18:.09)
  }
  const {sx,sy}=iso(x+rx,y+ry,z)
  g.save();g.translate(sx,sy+jump)
  g.fillStyle='rgba(23,46,77,.18)';g.beginPath();g.ellipse(0,2-jump*.25,13,6,0,0,Math.PI*2);g.fill()
  g.rotate(tilt)
  const img=getAnimalImg(id)
  if(img&&img.complete&&img.naturalWidth){
   g.drawImage(img,-22,-42,44,44)
  }else{
   g.fillStyle='#fffdf7';g.strokeStyle='#172e4d';g.lineWidth=2.5
   g.beginPath();g.arc(0,-14,14,0,Math.PI*2);g.fill();g.stroke()
  }
  g.restore()
  if(bubble&&rt<1){
   g.save();g.fillStyle='#ffdb58';g.strokeStyle='#172e4d';g.lineWidth=2
   g.beginPath();g.roundRect(sx-28,sy-64+jump*.4,56,22,9);g.fill();g.stroke()
   g.fillStyle='#172e4d';g.font='700 11px Nunito,system-ui,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(bubble,sx,sy-53+jump*.4)
   g.restore()
  }
 }
 const buildBase=()=>{
  baseCv=document.createElement('canvas');baseCv.width=CW;baseCv.height=CH
  const g=baseCv.getContext('2d')
  // Soft shadow pedestal
  for(let s=0;s<=2*(N-1);s++){
   for(let x=0;x<N;x++){
    const y=s-x;if(y<0||y>=N)continue
    const isPond=pond.has(x+','+y),isStep=steps.has(x+','+y)
    const {sx,sy}=iso(x,y,0),hw=TW/2,hh=TH/2
    const topCol=isPond?'#56ccf5':isStep?'#c9d2db':(x+y)%2?'#7ad962':'#6ecf57'
    poly(g,[[sx,sy-hh],[sx+hw,sy],[sx,sy+hh],[sx-hw,sy]],topCol,'#172e4d',1.6)
    if(isPond){g.strokeStyle='#e0f8ff';g.lineWidth=1.8;g.beginPath();g.moveTo(sx-11,sy);g.quadraticCurveTo(sx,sy-3.5,sx+11,sy);g.stroke()}
    if(x===N-1)poly(g,[[sx+hw,sy],[sx,sy+hh],[sx,sy+hh+18],[sx+hw,sy+18]],isPond?'#2691c4':'#8a562f','#172e4d',1.8)
    if(y===N-1)poly(g,[[sx-hw,sy],[sx,sy+hh],[sx,sy+hh+18],[sx-hw,sy+18]],isPond?'#38aee0':'#a66c3e','#172e4d',1.8)
   }
  }
 }
 const render=(now=performance.now())=>{
  raf=0;if(!cv||!cx)return
  if(!baseCv)buildBase()
  cx.clearRect(0,0,CW,CH);cx.drawImage(baseCv,0,0)
  const cols=read();let keepGoing=false
  // Update and drop finished fx
  for(let i=fx.length-1;i>=0;i--){if(now-fx[i].t>fx[i].dur)fx.splice(i,1)}
  for(const [k,r] of reacts){if(now-r.t>650)reacts.delete(k);else keepGoing=true}
  for(let s=0;s<=2*(N-1);s++){
   for(let x=0;x<N;x++){
    const y=s-x;if(y<0||y>=N)continue
    for(let z=0;z<MAXZ;z++){
     const id=cols[x][y][z];if(!id)continue
     const t=byId(id),key=`garden:${x},${y},${z}`
     let dy=0
     const drop=fx.find(f=>f.kind==='drop'&&f.x===x&&f.y===y&&f.z===z)
     if(drop&&!still()){
      const p=Math.min(1,(now-drop.t)/drop.dur),b=p<.7?-((1-p/.7)**2)*36:Math.sin((p-.7)/.3*Math.PI)*-5
      dy=b;keepGoing=true
     }
     if(t?.kind==='block')drawCube(cx,x,y,z,id,dy)
     else if(t?.kind==='plant')drawPlant(cx,x,y,z,id,dy)
     else if(t?.kind==='animal')drawAnimal(cx,x,y,z,id,key,now)
    }
   }
  }
  // Dust puffs
  for(const f of fx){
   if(f.kind!=='dust'||still())continue
   const p=(now-f.t)/f.dur,a=1-p,{sx,sy}=iso(f.x,f.y,f.z);keepGoing=true
   cx.save();cx.fillStyle=`rgba(255,248,219,${a*.85})`
   for(let i=0;i<6;i++){const ang=i/6*Math.PI*2,r=10+p*24;cx.beginPath();cx.arc(sx+Math.cos(ang)*r,sy+Math.sin(ang)*r*.45,5*(1-p*.6),0,Math.PI*2);cx.fill()}
   cx.restore()
  }
  dirty=false
  if(keepGoing)raf=requestAnimationFrame(render)
 }
 const schedule=()=>{dirty=true;if(!raf&&cv)raf=requestAnimationFrame(render)}
 const pickCell=ev=>{
  if(!cv)return null
  const r=cv.getBoundingClientRect(),px=(ev.clientX-r.left)*(CW/r.width),py=(ev.clientY-r.top)*(CH/r.height)
  // From the front to the back: the first thing under the finger is the one he sees. An animal or a plant counts with its whole body, a stack with its top and its sides.
  const cols=read()
  for(let s=2*(N-1);s>=0;s--)for(let x=0;x<N;x++){
   const y=s-x;if(y<0||y>=N)continue
   const top=topInfo(cols,x,y),surf=surfaceAt(cols,x,y),{sx,sy}=iso(x,y,surf.topZ),side=Math.abs(px-sx)
   if(top.thing&&top.thing.kind!=='block'&&side<=15&&py<=sy+4&&py>=sy-36)return {x,y}
   const slope=(1-side/(TW/2))*TH/2
   if(side<=TW/2&&py>=sy-slope&&py<=sy+slope+surf.topZ*BH)return {x,y}
  }
  // Fallback planar math at z=0
  const ax=px-CW/2,ay=py-PAD_T
  const gx=Math.round((ax/(TW/2)+ay/(TH/2))/2),gy=Math.round((ay/(TH/2)-ax/(TW/2))/2)
  return gx>=0&&gx<N&&gy>=0&&gy<N?{x:gx,y:gy}:null
 }
 const spawnDrop=(x,y,z)=>{if(!still()){fx.push({kind:'drop',x,y,z,t:performance.now(),dur:320},{kind:'dust',x,y,z,t:performance.now(),dur:380})}}
 const tapCell=(x,y)=>{
  if(x<0||x>=N||y<0||y>=N)return {ok:false}
  const cols=read(),top=topInfo(cols,x,y),surf=surfaceAt(cols,x,y)
  // Pick-up tool always removes the topmost item in that column
  if(tool==='pickup'){
   if(top.zTop<0){onNote('Nothing to pick up there.');return {ok:false}}
   const was=top.id,z=top.zTop;clubBank.set(`garden:${x},${y},${z}`,null);wanders.delete(`garden:${x},${y},${z}`)
   if(!still())fx.push({kind:'dust',x,y,z,t:performance.now(),dur:280})
   onNote(`Picked up ${byId(was)?.name||was}.`);schedule();return {ok:true,action:'pickup',id:was,z}
  }
  // No tool selected: tap an animal to play with it
  if(!tool){
   if(top.thing?.kind==='animal'){
    const k=`garden:${x},${y},${top.zTop}`;reacts.set(k,{t:performance.now()});sfx('tap');onNote(`${top.thing.name}: ${act[top.id]?.[0]||'Hi!'}`);schedule();return {ok:true,action:'pet',id:top.id}
   }
   onNote('Pick a block, plant, animal, or Pick up from the tray.');return {ok:false}
  }
  const t=byId(tool);if(!t)return {ok:false}
  // Tap an already-placed copy of the same item to pick it up
  if(top.id===tool&&t.kind!=='block'){
   clubBank.set(`garden:${x},${y},${top.zTop}`,null);wanders.delete(`garden:${x},${y},${top.zTop}`)
   onNote(`Picked up ${t.name}.`);schedule();return {ok:true,action:'pickup',id:tool,z:top.zTop}
  }
  if(clubBank.left(tool)<1){onNote(`No ${t.name} left in your bag. Visit the Shop for more!`);return {ok:false}}
  // Check stacking / placement height
  if(top.thing&&top.thing.kind!=='block'){onNote('Pick up what is on top first.');return {ok:false}}
  const z=surf.topZ
  if(z>=MAXZ){onNote('That stack is already 4 blocks high!');return {ok:false}}
  if(t.kind==='plant'){
   if(tool==='lotus'){
    if(surf.base!=='water'){onNote('Lotus floats on water! Try the blue pond or a water block.');return {ok:false}}
   }else if(surf.base!=='grass'&&surf.base!=='earth'){
    onNote(`${t.name} likes grass or earth.`);return {ok:false}
   }
  }else if(t.kind==='animal'){
   if(tool==='duck'){
    if(surf.base!=='water'){onNote('Duck swims on water! Try the blue pond or a water block.');return {ok:false}}
   }else if(surf.base==='water'){
    onNote(`${t.name} stands on land, not water.`);return {ok:false}
   }
  }
  const ok=clubBank.set(`garden:${x},${y},${z}`,tool)
  if(ok){sfx('dig');spawnDrop(x,y,z);onNote(`Placed ${t.name}!`);schedule()}
  return {ok,action:'place',id:tool,z}
 }
 const stepWanders=()=>{
  if(!cv||still()||document.hidden)return
  const cols=read();let changed=false
  for(let x=0;x<N;x++)for(let y=0;y<N;y++)for(let z=0;z<MAXZ;z++){
   const id=cols[x][y][z];if(!id||byId(id)?.kind!=='animal')continue
   const k=`garden:${x},${y},${z}`
   if(Math.random()>.45)continue
   const ox=(Math.random()-.5)*.34,oy=(Math.random()-.5)*.34
   wanders.set(k,{ox,oy});changed=true
  }
  if(changed)schedule()
 }
 const stop=()=>{if(walkTimer){clearInterval(walkTimer);walkTimer=0}if(raf){cancelAnimationFrame(raf);raf=0}cv=null;cx=null;mountEl=null}
 const setZoom=on=>{
  zoom=!!on;if(!cv||!mountEl)return;
  const old={x:mountEl.scrollLeft,y:mountEl.scrollTop};
  mountEl.classList.toggle('hGardenZoom',zoom);cv.style.width=zoom?Math.round(CW*1.6)+'px':'';
  if(zoom&&!viewPos){mountEl.scrollLeft=Math.max(0,(cv.offsetWidth-mountEl.clientWidth)/2);mountEl.scrollTop=0}
  else if(zoom){mountEl.scrollLeft=viewPos.x;mountEl.scrollTop=viewPos.y}
  else{viewPos=old;mountEl.scrollLeft=0;mountEl.scrollTop=0}
  const btn=document.getElementById('hGardenZoom');if(btn){btn.textContent=zoom?'Fit garden':'Zoom to build';btn.setAttribute('aria-pressed',String(zoom))}
 };
 const me={
  prices, get size(){return boardSize()}, get zoomed(){return zoom}, toggleZoom(){setZoom(!zoom)},
  captureView(){if(mountEl?.isConnected&&zoom)viewPos={x:mountEl.scrollLeft,y:mountEl.scrollTop}},
  mount(el,noteCb,play){
   me.captureView();stop();const oldCW=CW;N=boardSize();CW=N*TW+56;if(zoom&&viewPos)viewPos.x+=Math.round((CW-oldCW)*.8);CH=N*TH+MAXZ*BH+PAD_T+PAD_B;mountEl=el;onNote=noteCb||(()=>{});sfx=play||(()=>{})
   cv=document.createElement('canvas');cv.width=CW;cv.height=CH;cv.className='hGardenCv';cv.setAttribute('aria-label',N+' by '+N+' block garden')
   let start=null;cv.addEventListener('pointerdown',e=>{if(e.isPrimary&&e.button===0)start={x:e.clientX,y:e.clientY,id:e.pointerId}});cv.addEventListener('pointercancel',()=>start=null);cv.addEventListener('pointerup',e=>{const from=start;start=null;if(!from||from.id!==e.pointerId||Math.hypot(e.clientX-from.x,e.clientY-from.y)>10)return;const c=pickCell(e);if(c)tapCell(c.x,c.y)})
   el.innerHTML='';el.append(cv);cx=cv.getContext('2d');baseCv=null;if(zoom)setZoom(true);schedule()
   walkTimer=setInterval(stepWanders,3500)
  },
  destroy(){stop();zoom=false;viewPos=null;fx.length=0;wanders.clear();reacts.clear()},
  select(t){tool=t;schedule()},
  get tool(){return tool},
  redraw(){schedule()},
  tapCell,
  cellClientPoint(x,y){
   if(!cv||x<0||y<0||x>=N||y>=N)return null
   const r=cv.getBoundingClientRect(),cols=read(),surf=surfaceAt(cols,x,y),{sx,sy}=iso(x,y,Math.min(surf.topZ,MAXZ-1))
   return {x:r.left+sx*(r.width/CW),y:r.top+sy*(r.height/CH)}
  }
 }
 return me
})();
