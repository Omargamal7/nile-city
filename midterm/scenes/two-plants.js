// two-plants: one or two young bean plants in pots on a sunny window or in a dark hall, with a ruler behind each.
// Contract: handoff/scene-contracts/scenes.md. The scene knows no lesson and no right answer: it works out from the
// settings what each plant gets, which rows of the comparison panel differ, and how each plant grows.
// Taller is not always healthier: a plant without sun grows long, thin, and yellowish. A pale plant moved to the light
// stays pale (we do not invent how fast it greens again). Growth timing follows Ministry p45 ("about a week", day 1->7).
// Every state sets all elements completely from one pose.
const P='two-plants-',ROWS=['sun','water','air','warmth','fertilizer'];
const f2=v=>Math.round(v*100)/100;
const ease=u=>{if(u<=0)return 0;if(u>=1)return 1;let a=0,b=1,t=.5;for(let i=0;i<28;i++){t=(a+b)/2;const x=3*(1-t)*(1-t)*t*.4+3*(1-t)*t*t*.3+t*t*t;if(x<u)a=t;else b=t}return 3*(1-t)*t*t+t*t*t};
const T=({x=0,y=0,r=0,sx=1,sy=1,ox=0,oy=0}={})=>'translate('+f2(x+ox)+'px,'+f2(y+oy)+'px) rotate('+f2(r)+'deg) scale('+f2(sx)+','+f2(sy)+') translate('+f2(-ox)+'px,'+f2(-oy)+'px)';
const PT=(b,{x,y,r=0})=>'translate('+f2((x-b.x)/b.w*100)+'%,'+f2((y-b.y)/b.h*100)+'%) rotate('+f2(r)+'deg)';

// ---------- Geometry constants (560 x 300 stage)
const TABLE_Y=236;
const CAN_BASE={x:52,y:152,w:84,h:80};
const BOX_W=102,BOX_H=138;
const SPOON_BASE={x:512,y:154,w:84,h:84};
const SUN_BASE={x:66,y:18,w:84,h:84};

// ---------- Settings -> world model
function plantSpec(c){
 const sun=!!c.sun,water=!!c.water,fert=!!c.fertilizer;
 // Height in cm over a 1-week comparison (days 1, 3, 5, 7; ruler goes 0..16 cm, 7.2 px/cm)
 // Truthful physiology:
 // - Dry (no water): barely grows (4.2 cm), droopy dry leaves
 // - No sun + water (etiolated): LONG (13.8 cm) but thin & yellowish (even if fertilized!)
 // - Sun + water (healthy): 9.8 cm, thick sturdy dark green stem, rich leaves
 // - Sun + water + fertilizer: 15.0 cm, thickest sturdy stem, extra lush dark green leaves
 if(!water)return {kind:'dry',cm:4.2,stemW:2.8,stemCol:'#8e9c5a',leafCol:'#b8b06a',leafStroke:'#6f6b3a',leafScale:.65,droop:16,soilCol:'#9e734e',curve:[2.6,3.1,3.7,4.2]};
 if(!sun)return {kind:'pale',cm:13.8,stemW:2.4,stemCol:'#d4ce6e',leafCol:'#e6df7a',leafStroke:'#a89c3b',leafScale:.74,droop:12,soilCol:'#432b1c',curve:[2.6,6.4,10.2,13.8]};
 if(fert)return {kind:'lush',cm:15.0,stemW:6.2,stemCol:'#2f7f31',leafCol:'#3b9c3d',leafStroke:'#1e5d20',leafScale:1.12,droop:0,soilCol:'#3b2517',curve:[2.6,6.8,11.0,15.0]};
 return {kind:'healthy',cm:9.8,stemW:4.8,stemCol:'#3c8e3c',leafCol:'#56b04b',leafStroke:'#2b6b29',leafScale:.98,droop:0,soilCol:'#4a2f1e',curve:[2.6,5.0,7.4,9.8]};
}
function world(s){
 const count=s.count===1?1:2;
 const keys=count===1?['a']:['a','b'];
 const homes=count===1?[260]:[148,412];
 const norm=k=>({sun:true,water:true,fertilizer:false,...(s[k]||{})});
 const plants=keys.map((k,i)=>{
  const c=norm(k),spec=plantSpec(c);
  return {k,i,c,spec,x:homes[i],y:TABLE_Y,potRim:TABLE_Y-54,soilY:TABLE_Y-48};
 });
 const rowVal=(p,r)=>r==='sun'?p.c.sun:r==='water'?p.c.water:r==='fertilizer'?p.c.fertilizer:true;
 const diff=count<2?[]:ROWS.map(r=>rowVal(plants[0],r)!==rowVal(plants[1],r));
 const darkPlants=plants.filter(p=>!p.c.sun);
 const fertPlants=plants.filter(p=>p.c.fertilizer);
 const hasDark=darkPlants.length>0;
 const bothDark=darkPlants.length===count;
 const hasFert=fertPlants.length>0;
 const hasWater=plants.some(p=>p.c.water);
 const boxHome=count===1?{x:402,y:TABLE_Y-BOX_H}:{x:280,y:TABLE_Y-BOX_H};
 const spoonHome=count===1?{x:486,y:154}:{x:512,y:154};
 const canHome={x:52,y:152};
 return {count,keys,plants,diff,darkPlants,fertPlants,hasDark,bothDark,hasFert,hasWater,boxHome,spoonHome,canHome};
}

// ---------- SVG defs & reusable icons
const lg=(p,id,stops,a='x1="0" y1="0" x2="0" y2="1"')=>'<linearGradient id="'+p+id+'" '+a+'>'+stops.map(([o,c,op=1])=>'<stop offset="'+o+'%" stop-color="'+c+'" stop-opacity="'+op+'"/>').join('')+'</linearGradient>';
const rg=(p,id,stops)=>'<radialGradient id="'+p+id+'">'+stops.map(([o,c,op=1])=>'<stop offset="'+o+'%" stop-color="'+c+'" stop-opacity="'+op+'"/>').join('')+'</radialGradient>';
const U=(p,id)=>'url(#'+p+id+')';
const defs=p=>'<defs>'+
 lg(p,'wall',[[0,'#f8eedb'],[100,'#e8d3b3']])+
 lg(p,'hallbg',[[0,'#464c5a'],[100,'#2b303a']])+
 lg(p,'hallflr',[[0,'#5d5248'],[100,'#3b332c']])+
 lg(p,'wood',[[0,'#d49b63'],[100,'#a66c3e']])+
 lg(p,'apron',[[0,'#8c5530'],[100,'#693c21']])+
 lg(p,'floor',[[0,'#c6b8a6'],[100,'#8d8174']])+
 lg(p,'day',[[0,'#72c2f2'],[100,'#dcf3ff']])+
 lg(p,'nsky',[[0,'#0e1736'],[100,'#2a3c6e']])+
 lg(p,'pot',[[0,'#c86339'],[45,'#e28c59'],[100,'#9e4624']],'x1="0" y1="0" x2="1" y2="0"')+
 lg(p,'soilDry',[[0,'#a97c54'],[100,'#7b5536']])+
 lg(p,'soilWet',[[0,'#5a3b26'],[100,'#311e13']])+
 lg(p,'card',[[0,'#daa970'],[100,'#b58046']])+
 lg(p,'ray',[[0,'#fff6c8',.52],[100,'#fff6c8',0]],'x1="0" y1="0" x2="1" y2="1"')+
 lg(p,'rayHall',[[0,'#fff5bd',.58],[100,'#fff5bd',0]],'x1="1" y1="0" x2="0" y2="1"')+
 rg(p,'glow',[[0,'#fff3a8',.95],[100,'#fff3a8',0]])+
 rg(p,'shadow',[[0,'#2c1b0e',.32],[100,'#2c1b0e',0]])+
 '</defs>';

const G=(ps,id,inner,extra='')=>{const v=ps.m[id]||{};return '<g id="'+id+'" style="transform-origin:0 0;transform:'+(v.t||'none')+';opacity:'+(v.o??1)+'"'+extra+'>'+inner+'</g>'};
const cmPx=cm=>cm*7.2;
const letterBadge=(x,y,k)=>'<circle cx="'+x+'" cy="'+y+'" r="10.5" fill="'+(k==='a'?'#df6236':'#2f78db')+'" stroke="#fff" stroke-width="1.8"/><text x="'+x+'" y="'+(y+4.5)+'" text-anchor="middle" font-size="13" font-weight="800" font-family="system-ui,sans-serif" fill="#fff">'+k.toUpperCase()+'</text>';

// High-readability ruler beside each pot (0 to 16 cm; large bold numbers readable on 360px phone!)
function rulerSvg(x,baseY,side){
 const ticks=[];
 for(let cm=0;cm<=16;cm++){
  const y=baseY-cmPx(cm),maj=cm%5===0;
  if(side<0){
   ticks.push('<path d="M18 '+f2(y)+'H'+(maj?6:11)+'" stroke="#4a3922" stroke-width="'+(maj?1.8:1)+'"/>');
   if(cm===0||cm===5||cm===10||cm===15)ticks.push('<text x="4" y="'+(f2(y)+4.5)+'" text-anchor="end" font-size="12.5" font-weight="800" font-family="system-ui,sans-serif" fill="#2e2212">'+cm+'</text>');
  }else{
   ticks.push('<path d="M-18 '+f2(y)+'H'+(maj?-6:-11)+'" stroke="#4a3922" stroke-width="'+(maj?1.8:1)+'"/>');
   if(cm===0||cm===5||cm===10||cm===15)ticks.push('<text x="-4" y="'+(f2(y)+4.5)+'" text-anchor="start" font-size="12.5" font-weight="800" font-family="system-ui,sans-serif" fill="#2e2212">'+cm+'</text>');
  }
 }
 const rx=side<0?-16:-18;
 return '<g transform="translate('+x+' 0)"><rect x="'+rx+'" y="'+f2(baseY-cmPx(16)-16)+'" width="34" height="'+f2(cmPx(16)+24)+'" rx="3.5" fill="#fbf1db" stroke="#8f6f3f" stroke-width="1.4"/>'+
  ticks.join('')+
  '<text x="'+(rx+17)+'" y="'+f2(baseY-cmPx(16)-3.5)+'" text-anchor="middle" font-size="11.5" font-weight="800" font-family="system-ui,sans-serif" fill="#5e441f">cm</text></g>';
}

// One leaf path anchored at (0,0), pointing right by default
const leafShape=(len,w,col,stroke)=>'<path d="M0 0C'+f2(len*.3)+' '+f2(-w)+' '+f2(len*.82)+' '+f2(-w*.85)+' '+f2(len)+' 0C'+f2(len*.82)+' '+f2(w*.85)+' '+f2(len*.3)+' '+f2(w)+' 0 0Z" fill="'+col+'" stroke="'+stroke+'" stroke-width="1.1"/><path d="M1 0Q'+f2(len*.5)+' '+f2(-w*.08)+' '+f2(len*.88)+' 0" stroke="'+stroke+'" stroke-width=".7" fill="none" opacity=".6"/>';

// Complete young/grown plant drawing centered at pot base (x=0, y=0 is table surface; soil top is y=-48)
function drawPlantCrown(spec,isYoung){
 const cm=isYoung?2.6:spec.cm;
 const h=cmPx(cm);
 const sw=isYoung?2.6:spec.stemW;
 const sc=isYoung?'#52a644':spec.stemCol;
 const lc=isYoung?'#73c852':spec.leafCol;
 const ls=isYoung?'#347028':spec.leafStroke;
 const lsc=isYoung?.72:spec.leafScale;
 const bend=isYoung?0:(spec.kind==='pale'?14:spec.kind==='dry'?10:0);
 const stemPath='M0 0C'+f2(bend*.3)+' '+f2(-h*.35)+' '+f2(-bend*.5)+' '+f2(-h*.72)+' '+f2(bend*.4)+' '+f2(-h);
 const leaves=[];
 const addLeaf=(atFrac,side,ang,sz)=>{
  const lx=f2((bend*.4)*atFrac+Math.sin(atFrac*Math.PI)*bend*.1);
  const ly=f2(-h*atFrac);
  const droop=isYoung?0:spec.droop;
  const rot=side>0?(ang+droop):(180-ang-droop);
  leaves.push('<g transform="translate('+lx+' '+ly+') rotate('+f2(rot)+') scale('+f2(sz*lsc)+')">'+leafShape(22,8.5,lc,ls)+'</g>');
 };
 if(isYoung){
  addLeaf(.92,-1,-22,.9);
  addLeaf(.92,1,-22,.9);
 }else if(spec.kind==='dry'){
  addLeaf(.58,-1,16,.78);
  addLeaf(.88,1,24,.72);
 }else if(spec.kind==='pale'){
  addLeaf(.46,-1,8,.76);
  addLeaf(.70,1,12,.72);
  addLeaf(.95,-1,18,.68);
  addLeaf(.96,1,22,.64);
 }else if(spec.kind==='lush'){
  addLeaf(.28,-1,-14,.96);
  addLeaf(.32,1,-10,.98);
  addLeaf(.50,-1,-20,1.08);
  addLeaf(.54,1,-18,1.08);
  addLeaf(.72,-1,-28,1.04);
  addLeaf(.76,1,-26,1.04);
  addLeaf(.94,-1,-40,.9);
  addLeaf(.95,1,-38,.9);
  addLeaf(1.0,0,-88,.78);
 }else{
  addLeaf(.40,-1,-16,.92);
  addLeaf(.44,1,-14,.92);
  addLeaf(.68,-1,-24,.96);
  addLeaf(.72,1,-22,.96);
  addLeaf(.95,-1,-36,.84);
  addLeaf(.96,1,-34,.84);
 }
 return '<path d="'+stemPath+'" stroke="'+sc+'" stroke-width="'+sw+'" fill="none" stroke-linecap="round"/>'+leaves.join('');
}

// One potted plant with both young and grown layers (plus optional pale/weak overlay)
function plantAssembly(W,ps,p,pl){
 const k=pl.k,sp=pl.spec,side=k==='a'?-1:1;
 const potBack='<ellipse cy="2" rx="34" ry="4.8" fill="'+U(p,'shadow')+'"/><path d="M-28 -48L-21 0H21L28 -48Z" fill="'+U(p,'pot')+'" stroke="#7a3418" stroke-width="1.2"/>'+
  '<ellipse cy="-48" rx="28" ry="4.2" fill="'+U(p,pl.c.water?'soilWet':'soilDry')+'" stroke="#4e2e1a" stroke-width="1"/>'+
  '<rect x="-32" y="-54" width="64" height="9" rx="2.5" fill="'+U(p,'pot')+'" stroke="#7a3418" stroke-width="1.2"/>'+
  '<path d="M-22 -44L-17 -3" stroke="#f0b088" stroke-width="2" opacity=".35" stroke-linecap="round"/>';
 const wetLayer=G(ps,P+'wetsoil-'+k,'<ellipse cy="-48" rx="26.5" ry="3.6" fill="#2b190f" opacity=".82"/>');
 const fertDots=G(ps,P+'fertdots-'+k,[[-14,-49],[-6,-47],[4,-49],[12,-47.5],[0,-46.5],[17,-48.5],[-18,-47.5]].map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="1.8" fill="#d9eef5" stroke="#4d8da8" stroke-width=".6"/>').join(''));
 const grown=G(ps,P+'grown-'+k,'<g transform="translate(0 -48)">'+drawPlantCrown(sp,false)+'</g>');
 const young=G(ps,P+'young-'+k,'<g transform="translate(0 -48)">'+drawPlantCrown(sp,true)+'</g>');
 // Weak/drooping overlay for sc42 go3 (nosun)
 const weakSpec={kind:'pale',cm:11.6,stemW:3.2,stemCol:'#b8be56',leafCol:'#d8d36b',leafStroke:'#968e32',leafScale:.88,droop:38,soilCol:'#3b2517'};
 const weak=G(ps,P+'weak-'+k,'<g transform="translate(0 -48)">'+drawPlantCrown(weakSpec,false)+'</g>');
 // Measure pointer triangle on the ruler side
 const meas=G(ps,P+'meas-'+k,side<0?'<path d="M-30 0L-39 -5V5Z" fill="#e04f32" stroke="#852613" stroke-width="1"/>':'<path d="M30 0L39 -5V5Z" fill="#e04f32" stroke="#852613" stroke-width="1"/>');
 // Large crisp height pill shown in measured state (readable on 360px; uses ≈ when rounded!)
 const cmLabel=Number.isInteger(sp.cm)?sp.cm+' cm':'≈'+Math.round(sp.cm)+' cm';
 const cmRead=G(ps,P+'cmread-'+k,'<rect x="-29" y="-22" width="58" height="22" rx="6" fill="#fffaf0" stroke="'+(k==='a'?'#df6236':'#2f78db')+'" stroke-width="2"/><text x="0" y="-6.5" text-anchor="middle" font-size="13" font-weight="800" font-family="system-ui,sans-serif" fill="#2b2114">'+cmLabel+'</text>');
 const badge=letterBadge(0,-20,k);
 // Water stream & fertilizer droplets for pouring into this pot
 const stream=G(ps,P+'stream-'+k,'<path d="M-4 -108Q-2 -78 -1 -50" stroke="#5cc4ec" stroke-width="3.6" fill="none" stroke-linecap="round"/>');
 const fertStream=G(ps,P+'fdrop-'+k,[[-6,-84],[2,-76],[-3,-68],[5,-60],[0,-53]].map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="2.2" fill="#e6f7fc" stroke="#3c83a0" stroke-width=".8"/>').join(''));
 const ruler=rulerSvg(side<0?-52:52,-48,side);
 return '<g transform="translate('+pl.x+' '+pl.y+')">'+G(ps,P+'plant-'+k,ruler+potBack+wetLayer+fertDots+young+grown+weak+badge+meas+cmRead+stream+fertStream)+'</g>';
}

// ---------- Comparison panel (center vertical card between A and B — keeps BOTH plants unobstructed!)
function iconFactor(row,val){
 if(row==='sun')return val
  ?'<circle r="5.4" fill="#ffd54a" stroke="#c8860f" stroke-width="1"/><path d="M0 -10V-7.5M0 7.5V10M-10 0H-7.5M7.5 0H10M-7 -7L-5.2 -5.2M5.2 5.2L7 7M-7 7L-5.2 5.2M5.2 -5.2L7 -7" stroke="#e0a018" stroke-width="1.6" stroke-linecap="round"/>'
  :'<rect x="-8" y="-8" width="16" height="16" rx="3" fill="#202a3d" stroke="#0c111b"/><path d="M-2 -4.5a4.6 4.6 0 1 0 4.2 7.2a3.7 3.7 0 1 1 -4.2 -7.2Z" fill="#9ca8bf"/>';
 if(row==='water')return val
  ?'<path d="M0 -8C4 -2 6 1.5 6 4.2A6 6 0 0 1 -6 4.2C-6 1.5 -4 -2 0 -8Z" fill="#46a9df" stroke="#226e9b" stroke-width="1"/><path d="M-2.2 3.4A3.5 3.5 0 0 0 0 6" stroke="#dff6ff" stroke-width="1.2" fill="none" stroke-linecap="round"/>'
  :'<path d="M0 -8C4 -2 6 1.5 6 4.2A6 6 0 0 1 -6 4.2C-6 1.5 -4 -2 0 -8Z" fill="none" stroke="#8a96a3" stroke-width="1.4" stroke-dasharray="2 2"/><path d="M-7 -6L7 7" stroke="#c9473a" stroke-width="1.8" stroke-linecap="round"/>';
 if(row==='air')return '<circle cx="-4" cy="2" r="2.6" fill="#fff" stroke="#5b9cc2" stroke-width="1.1"/><circle cx="1.5" cy="-4" r="3" fill="#fff" stroke="#5b9cc2" stroke-width="1.1"/><circle cx="5" cy="4" r="2.2" fill="#fff" stroke="#5b9cc2" stroke-width="1.1"/>';
 if(row==='warmth')return '<rect x="-2.8" y="-9" width="5.6" height="13" rx="2.8" fill="#fff" stroke="#6c808f" stroke-width="1"/><rect x="-1.2" y="-6.5" width="2.4" height="10.5" fill="#e34430"/><circle cy="5.5" r="3.8" fill="#e34430"/>';
 return val
  ?'<rect x="-7" y="-7" width="14" height="14" rx="2.5" fill="#2d7a9e" stroke="#184a61" stroke-width="1"/><circle cx="-2.8" cy="-2" r="1.5" fill="#dff6ff"/><circle cx="2.5" cy="-1.5" r="1.5" fill="#dff6ff"/><circle cx="-1" cy="2.5" r="1.5" fill="#dff6ff"/><circle cx="3.2" cy="3" r="1.3" fill="#dff6ff"/>'
  :'<rect x="-7" y="-7" width="14" height="14" rx="2.5" fill="#f2f1ed" stroke="#9ea4ab" stroke-width="1.2" stroke-dasharray="2.5 2"/><path d="M-6 -5L6 5" stroke="#9ea4ab" stroke-width="1.5" stroke-linecap="round"/>';
}
function panelSvg(W,ps){
 if(W.count<2)return G(ps,P+'panel','');
 const x=214,y=12,w=132,h=186,rowH=31,topY=y+28;
 const head=letterBadge(x+38,y+14,'a')+letterBadge(x+94,y+14,'b');
 const rows=ROWS.map((r,n)=>{
  const ry=topY+n*rowH;
  const va=r==='sun'?W.plants[0].c.sun:r==='water'?W.plants[0].c.water:r==='fertilizer'?W.plants[0].c.fertilizer:true;
  const vb=r==='sun'?W.plants[1].c.sun:r==='water'?W.plants[1].c.water:r==='fertilizer'?W.plants[1].c.fertilizer:true;
  return G(ps,P+'rowh'+n,'<rect x="'+(x+6)+'" y="'+(ry+1)+'" width="'+(w-12)+'" height="'+(rowH-3)+'" rx="6" fill="#ffe266" stroke="#d9a516" stroke-width="1.5"/>')+
   G(ps,P+'rowc'+n,'<g transform="translate('+(x+38)+' '+(ry+15)+') scale(1.06)">'+iconFactor(r,va)+'</g><g transform="translate('+(x+94)+' '+(ry+15)+') scale(1.06)">'+iconFactor(r,vb)+'</g>'+
    '<line x1="'+(x+10)+'" y1="'+(ry+rowH-1)+'" x2="'+(x+w-10)+'" y2="'+(ry+rowH-1)+'" stroke="#ebe2d2" stroke-width="1"/>');
 }).join('');
 const frameG=G(ps,P+'frameG','<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="10" fill="none" stroke="#2d9e58" stroke-width="4.5"/>');
 const frameR=G(ps,P+'frameR','<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="10" fill="none" stroke="#d64036" stroke-width="4.5"/>');
 const frameN=G(ps,P+'frameN','<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="10" fill="none" stroke="#7d8f9e" stroke-width="3.5"/>');
 return G(ps,P+'panel','<rect x="'+(x+3)+'" y="'+(y+4)+'" width="'+w+'" height="'+h+'" rx="10" fill="#3a2a1c" opacity=".18"/><rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="10" fill="#fffaf0" stroke="#9ea4ac" stroke-width="2.5"/>'+
  '<line x1="'+(x+w/2)+'" y1="'+(y+8)+'" x2="'+(x+w/2)+'" y2="'+(y+h-8)+'" stroke="#e4d9c6" stroke-width="1.4"/>'+head+rows+frameG+frameR+frameN);
}

// ---------- High-readability bar charts for "measured" state (days 1, 3, 5, 7 — matches 1-week calendar!)
function chartsSvg(W,ps){
 const days=[1,3,5,7],maxCm=16,chartW=96,chartH=74,barW=16;
 const oneChart=(pl,cx,cy)=>{
  const sp=pl.spec,barCol=sp.kind==='pale'?'#d8cf5e':sp.kind==='dry'?'#a89e64':sp.kind==='lush'?'#2f8e34':'#4ca84a';
  const bars=days.map((d,i)=>{
   const cm=sp.curve[i],bh=f2((cm/maxCm)*chartH),bx=cx+7+i*21;
   return G(ps,P+'bar-'+pl.k+i,'<rect x="'+bx+'" y="'+(cy+chartH-bh)+'" width="'+barW+'" height="'+bh+'" rx="2" fill="'+barCol+'" stroke="#3a3322" stroke-width=".7"/>');
  }).join('');
  const lbls=days.map((d,i)=>'<text x="'+(cx+15+i*21)+'" y="'+(cy+chartH+14)+'" text-anchor="middle" font-size="12.5" font-weight="800" font-family="system-ui,sans-serif" fill="#2e2214">'+d+'</text>').join('');
  return '<rect x="'+(cx-4)+'" y="'+(cy-22)+'" width="'+(chartW+8)+'" height="'+(chartH+42)+'" rx="9" fill="#fffaf0" stroke="#999286" stroke-width="1.8"/>'+
   '<g transform="translate('+(cx+10)+' '+(cy-9)+') scale(.82) translate('+(-(cx+10))+' '+(-(cy-9))+')">'+letterBadge(cx+10,cy-9,pl.k)+'</g>'+
   '<text x="'+(cx+chartW-2)+'" y="'+(cy-5)+'" text-anchor="end" font-size="12" font-weight="800" font-family="system-ui,sans-serif" fill="#4f4232">cm</text>'+
   '<line x1="'+(cx+3)+'" y1="'+(cy+chartH)+'" x2="'+(cx+chartW-2)+'" y2="'+(cy+chartH)+'" stroke="#5e5244" stroke-width="1.4"/>'+
   bars+lbls;
 };
 if(W.count===1)return G(ps,P+'charts',oneChart(W.plants[0],378,34));
 return G(ps,P+'charts',oneChart(W.plants[0],178,34)+oneChart(W.plants[1],288,34));
}

// ---------- Side-by-side magnifier callouts for "looked" state (leaves first, then stems)
function lookSvg(W,ps){
 const pA=W.plants[0],pB=W.plants[1]||W.plants[0];
 const leafOne=(pl,cx,cy)=>
  '<circle cx="'+cx+'" cy="'+cy+'" r="28" fill="#fffdf6" stroke="'+(pl.k==='a'?'#df6236':'#2f78db')+'" stroke-width="3"/>'+
  '<g transform="translate('+(cx-18)+' '+cy+') scale(1.62)">'+leafShape(22,8.5,pl.spec.leafCol,pl.spec.leafStroke)+'</g>'+
  letterBadge(cx,cy+28,pl.k);
 const stemOne=(pl,cx,cy)=>
  '<circle cx="'+cx+'" cy="'+cy+'" r="28" fill="#fffdf6" stroke="'+(pl.k==='a'?'#df6236':'#2f78db')+'" stroke-width="3"/>'+
  '<rect x="'+(cx-pl.spec.stemW*1.6)+'" y="'+(cy-20)+'" width="'+(pl.spec.stemW*3.2)+'" height="40" rx="3" fill="'+pl.spec.stemCol+'" stroke="#3a3322" stroke-width=".9"/>'+
  letterBadge(cx,cy+28,pl.k);
 const leaves=W.count===1
  ?G(ps,P+'magLeaf',leafOne(pA,280,58))
  :G(ps,P+'magLeaf',leafOne(pA,242,54)+leafOne(pB,318,54));
 const stems=W.count===1
  ?G(ps,P+'magStem',stemOne(pA,280,144))
  :G(ps,P+'magStem',stemOne(pA,242,138)+stemOne(pB,318,138));
 return leaves+stems;
}

// ---------- Sprout-in-dark-box comparison for "later" state (sc41 go3: day 1 -> day 8, +7 d)
function laterSvg(ps){
 const seed='<path d="M-8 0C-8 -5 -3 -7 1 -5C4 -7 8 -6 8 0C8 5 3 7 0 6C-4 7 -8 4 -8 0Z" fill="#c98b55" stroke="#784622" stroke-width="1.2"/>';
 const smallSprout=G(ps,P+'latS1','<g transform="translate(152 198)">'+
  '<path d="M0 0Q2 12 0 24" stroke="#f5edd4" stroke-width="2.4" fill="none"/>'+
  '<path d="M0 -1C2 -10 -2 -18 1 -28" stroke="#d8d474" stroke-width="2.6" fill="none" stroke-linecap="round"/>'+
  '<g transform="translate(1 -28) rotate(-25) scale(.62)">'+leafShape(18,7,'#e8e182','#a89d3c')+'</g>'+
  '<g transform="translate(1 -28) rotate(205) scale(.62)">'+leafShape(18,7,'#e8e182','#a89d3c')+'</g>'+
  seed+'</g>');
 const tallSprout=G(ps,P+'latS2','<g transform="translate(384 198)">'+
  '<path d="M0 0Q-2 16 1 30M0 14L6 22" stroke="#f5edd4" stroke-width="2.4" fill="none"/>'+
  '<path d="M0 -1C10 -34 -8 -74 6 -112" stroke="#d2cc64" stroke-width="2.5" fill="none" stroke-linecap="round"/>'+
  '<g transform="translate(-1 -62) rotate(165) scale(.7)">'+leafShape(20,7.5,'#e8e182','#a89d3c')+'</g>'+
  '<g transform="translate(4 -88) rotate(12) scale(.66)">'+leafShape(20,7.5,'#e8e182','#a89d3c')+'</g>'+
  '<g transform="translate(6 -112) rotate(16) scale(.62)">'+leafShape(18,7,'#e8e182','#a89d3c')+'</g>'+
  '<g transform="translate(6 -112) rotate(196) scale(.62)">'+leafShape(18,7,'#e8e182','#a89d3c')+'</g>'+
  seed+'</g>');
 const arrow=G(ps,P+'latArr','<path d="M222 152H312M302 142L314 152L302 162" stroke="#4a3820" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><rect x="234" y="110" width="64" height="32" rx="7" fill="#fffaf0" stroke="#8a724d" stroke-width="1.8"/><text x="266" y="132" text-anchor="middle" font-size="16" font-weight="800" font-family="system-ui,sans-serif" fill="#3a2a16">+7 d</text>');
 const darkLeft='<rect x="74" y="64" width="156" height="172" rx="8" fill="#1b1612" fill-opacity=".58" stroke="#6c5234" stroke-width="3"/>';
 const darkRight='<rect x="306" y="64" width="156" height="172" rx="8" fill="#1b1612" fill-opacity=".58" stroke="#6c5234" stroke-width="3"/>';
 return G(ps,P+'laterGrp','<rect x="0" y="0" width="560" height="300" fill="#2c241c" fill-opacity=".34"/>'+darkLeft+darkRight+
  '<rect x="74" y="210" width="156" height="26" fill="#5e3d24"/><rect x="306" y="210" width="156" height="26" fill="#5e3d24"/>'+
  smallSprout+tallSprout+arrow+
  '<rect x="124" y="242" width="56" height="26" rx="6" fill="#fffaf0" stroke="#8a7554" stroke-width="1.5"/><text x="152" y="261" text-anchor="middle" font-size="15" font-weight="800" font-family="system-ui,sans-serif" fill="#2b1f12">d 1</text>'+
  '<rect x="356" y="242" width="56" height="26" rx="6" fill="#fffaf0" stroke="#8a7554" stroke-width="1.5"/><text x="384" y="261" text-anchor="middle" font-size="15" font-weight="800" font-family="system-ui,sans-serif" fill="#2b1f12">d 8</text>');
}

// ---------- Three helper badges for "nosun" (sc42 go3: water, sun, fertilizer)
function helpersSvg(ps){
 const badge=(id,x,y,col,icon)=>G(ps,P+id,'<circle cx="'+x+'" cy="'+y+'" r="21" fill="#fffaf0" stroke="'+col+'" stroke-width="3"/><g transform="translate('+x+' '+y+') scale(1.18)">'+icon+'</g>');
 return G(ps,P+'helpers',
  badge('hWater',152,96,'#2d87ba',iconFactor('water',true))+
  badge('hFert',152,148,'#2d7a9e',iconFactor('fertilizer',true))+
  badge('hSun',152,44,'#d99b18',iconFactor('sun',true)));
}

// ---------- Movable pieces: watering can, cardboard box(es), fertilizer spoon/pouch, sun
const canInner='<path d="M12 28Q10 8 30 8H38Q58 8 56 28" fill="none" stroke="#2f7a55" stroke-width="5"/>'+
 '<path d="M12 26H56L54 70Q34 76 14 70Z" fill="#46a876" stroke="#24603f" stroke-width="1.6"/>'+
 '<path d="M18 32V64" stroke="#90d8b0" stroke-width="2.8" stroke-linecap="round"/>'+
 '<path d="M54 58L80 22" stroke="#2f7a55" stroke-width="5.5" stroke-linecap="round"/>'+
 '<path d="M76 16L84 24L80 28L72 20Z" fill="#c9d6cf" stroke="#24603f" stroke-width="1.2"/>';

const boxInner=p=>'<path d="M0 10L10 0H92L102 10V138H94V16H8V138H0Z" fill="'+U(p,'card')+'" stroke="#7a5125" stroke-width="1.6" stroke-linejoin="round"/>'+
 '<path d="M8 16H94V138H8Z" fill="#18100a" fill-opacity=".56"/>'+
 '<path d="M8 16H94V138M8 138V16" fill="none" stroke="#f2d5a4" stroke-width="1.2" stroke-dasharray="4 3"/>'+
 '<path d="M38 0V10H64V0" fill="#e9c48c" stroke="#7a5125" stroke-width="1"/>';

const spoonInner='<g transform="translate(8 6)">'+
 '<rect x="10" y="26" width="44" height="44" rx="6" fill="#2d7a9e" stroke="#184a61" stroke-width="2"/>'+
 '<path d="M14 26L20 18H44L50 26Z" fill="#3a92ba" stroke="#184a61" stroke-width="1.4"/>'+
 '<circle cx="24" cy="44" r="3" fill="#dff6ff"/><circle cx="34" cy="40" r="2.8" fill="#dff6ff"/><circle cx="39" cy="50" r="3" fill="#dff6ff"/><circle cx="26" cy="56" r="2.5" fill="#dff6ff"/>'+
 '<path d="M50 38L68 18" stroke="#c9ccd0" stroke-width="5" stroke-linecap="round"/><ellipse cx="69" cy="17" rx="7" ry="4.5" transform="rotate(-45 69 17)" fill="#e8ebed" stroke="#7e8891" stroke-width="1.2"/>'+
 '</g>';

const sunPieceInner='<circle cx="42" cy="42" r="36" fill="#fff3a8" opacity=".42"/><circle cx="42" cy="42" r="17" fill="#ffd54a" stroke="#d49312" stroke-width="2"/>'+
 '<path d="M42 10V19M42 65V74M10 42H19M65 42H74M19 19L26 26M58 58L65 65M19 65L26 58M58 26L65 19" stroke="#e8a81c" stroke-width="3.4" stroke-linecap="round"/>';

// ---------- Complete room / hall background
function roomSvg(W,ps,p){
 const win='<rect x="18" y="14" width="96" height="106" rx="4" fill="#fbf7ef" stroke="#b69e7f" stroke-width="2"/>'+
  '<rect x="24" y="20" width="84" height="94" fill="'+U(p,'day')+'"/>'+
  G(ps,P+'nightsky','<rect x="24" y="20" width="84" height="94" fill="'+U(p,'nsky')+'"/>')+
  G(ps,P+'moon','<path d="M56 38a11 11 0 1 0 5 21a9 9 0 1 1 -5 -21Z" fill="#f4f2db"/>')+
  '<path d="M66 20V114M24 67H108" stroke="#fbf7ef" stroke-width="4"/><rect x="12" y="118" width="108" height="8" rx="2" fill="#d8c3a2"/>';
 const rays=G(ps,P+'rays','<path d="M108 24L108 114L330 236L520 236Z" fill="'+U(p,'ray')+'"/>');
 const cal=G(ps,P+'cal','<g transform="translate(118 10)"><rect x="2" y="3" width="46" height="54" rx="4" fill="#4a3824" opacity=".24"/><rect width="46" height="54" rx="4" fill="#fff" stroke="#b5a388" stroke-width="1.5"/><rect width="46" height="12" rx="4" fill="#cc4a35"/><path d="M11 -3V6M35 -3V6" stroke="#5b3b2d" stroke-width="2.6" stroke-linecap="round"/>'+
  G(ps,P+'calnum','<text id="'+P+'caln" x="23" y="44" text-anchor="middle" font-size="27" font-weight="800" font-family="system-ui,sans-serif" fill="#2b3a4a">1</text>')+
  G(ps,P+'calpage','<rect y="12" width="46" height="42" rx="3" fill="#fbfaf5" stroke="#cfc4b2"/>')+'</g>');
 const table='<path d="M0 '+TABLE_Y+'H560V'+(TABLE_Y+12)+'H0Z" fill="'+U(p,'wood')+'"/><path d="M0 '+(TABLE_Y+12)+'H560V'+(TABLE_Y+28)+'H0Z" fill="'+U(p,'apron')+'"/><rect x="26" y="'+(TABLE_Y+28)+' " width="16" height="42" fill="#7a4a2a"/><rect x="518" y="'+(TABLE_Y+28)+'" width="16" height="42" fill="#7a4a2a"/><path d="M0 '+(TABLE_Y+.5)+'H560" stroke="#f0c494" stroke-width="1.2"/>';
 // Second box SVG used when BOTH plants have sun:false (drawn in main SVG behind/over plant B)
 const box2=G(ps,P+'box2','<g transform="translate('+(W.plants[1]?W.plants[1].x-BOX_W/2:412)+' '+(TABLE_Y-BOX_H-4)+')">'+boxInner(p)+'</g>');
 // Dark hall background overlay for pale / watered states (neutral, NO hint arrow!)
 const hall=G(ps,P+'hall','<rect width="560" height="240" fill="'+U(p,'hallbg')+'"/><rect y="236" width="560" height="64" fill="'+U(p,'hallflr')+'"/>'+
  '<rect x="26" y="42" width="76" height="194" rx="2" fill="#232730" stroke="#4f5666" stroke-width="3"/><circle cx="88" cy="144" r="4" fill="#8b92a0"/>'+
  '<rect x="180" y="232" width="200" height="10" rx="2" fill="#4f4338"/>');
 const litHallRay=G(ps,P+'litRay','<rect width="560" height="240" fill="'+U(p,'day')+'" opacity=".35"/><path d="M560 0L410 0L180 236H420Z" fill="'+U(p,'rayHall')+'"/>');
 return '<rect width="560" height="248" fill="'+U(p,'wall')+'"/><rect y="246" width="560" height="54" fill="'+U(p,'floor')+'"/><path d="M0 246H560" stroke="#a79886" stroke-width="2"/>'+
  win+rays+cal+table+hall+litHallRay+box2;
}

// ---------- Pose builder (every state is complete!)
const STATES=['young','grown','looked','listed','measured','pale','later','lit','watered','weak'];
function pose(W,name){
 const m={},pc={};
 const put=(id,t,o=1)=>{m[id]={t,o}};
 const isYoung=name==='young';
 const isGrown=['grown','looked','listed','measured'].includes(name);
 const isPale=['pale','lit','watered'].includes(name);
 const isLater=name==='later';
 const isWeak=name==='weak';
 const isListed=name==='listed';
 const isLooked=name==='looked';
 const isMeasured=name==='measured';
 // Truthful 1-week timing (Ministry M45 & SC41: "in a week"). Weak hides calendar (no source timing).
 const calVal=isGrown||isMeasured?7:isLater?8:1;

 // Backgrounds
 put(P+'nightsky','none',0);
 put(P+'moon','none',0);
 put(P+'rays','none',isPale||isLater||isWeak||W.bothDark?0:1);
 put(P+'cal','none',isWeak||isPale?0:1);
 put(P+'calnum','none',1);
 put(P+'calpage',T(),0);
 put(P+'hall','none',name==='pale'||name==='watered'?1:0);
 put(P+'litRay','none',name==='lit'?1:0);
 put(P+'laterGrp','none',isLater?1:0);
 put(P+'latS1',T(),isLater?1:0);
 put(P+'latS2',T(),isLater?1:0);
 put(P+'latArr',T(),isLater?1:0);
 put(P+'helpers','none',isWeak?1:0);
 put(P+'hWater',T(),isWeak?1:0);
 put(P+'hFert',T(),isWeak?1:0);
 put(P+'hSun',T({x:-40,y:-55}),0);
 put(P+'box2',T(),0);

 // Plants
 W.plants.forEach(pl=>{
  const k=pl.k;
  const shiftX=(isPale||isWeak)?(name==='lit'?48:name==='pale'||name==='watered'?-24:20):0;
  const hidePlant=isLater;
  put(P+'plant-'+k,T({x:shiftX,y:0}),hidePlant?0:1);
  put(P+'young-'+k,T(),isYoung?1:0);
  put(P+'grown-'+k,T(),(isGrown||isPale)?1:0);
  put(P+'weak-'+k,T(),isWeak?1:0);
  put(P+'wetsoil-'+k,'none',(!isYoung&&pl.c.water)||isPale||isWeak?1:0);
  put(P+'fertdots-'+k,'none',((!isYoung&&pl.c.fertilizer)||isWeak)?1:0);
  put(P+'meas-'+k,T({y:-48-cmPx(isYoung?2.6:pl.spec.cm)}),isMeasured?1:0);
  put(P+'cmread-'+k,T({y:-48-cmPx(isYoung?2.6:pl.spec.cm)-12}),isMeasured?1:0);
  put(P+'stream-'+k,T({sy:.01}),0);
  put(P+'fdrop-'+k,T({y:-10}),0);
 });

 // Comparison panel
 put(P+'panel',T({y:isListed?0:-200}),isListed?1:0);
 const nd=W.diff.filter(Boolean).length;
 ROWS.forEach((r,n)=>{
  put(P+'rowh'+n,'none',isListed&&W.diff[n]?1:0);
  put(P+'rowc'+n,'none',isListed?1:0);
 });
 put(P+'frameG','none',isListed&&nd===1?1:0);
 put(P+'frameR','none',isListed&&nd>1?1:0);
 put(P+'frameN','none',isListed&&nd===0?1:0);

 // Charts & magnifiers
 put(P+'charts',T({y:isMeasured?0:-40}),isMeasured?1:0);
 W.plants.forEach(pl=>{
  for(let i=0;i<4;i++)put(P+'bar-'+pl.k+i,T({sy:isMeasured?1:.01,oy:108}),isMeasured?1:0);
 });
 put(P+'magLeaf',T({sx:isLooked?1:.3,sy:isLooked?1:.3,ox:280,oy:54}),isLooked?1:0);
 put(P+'magStem',T({sx:isLooked?1:.3,sy:isLooked?1:.3,ox:280,oy:138}),isLooked?1:0);

 // Interactive / prop pieces (box & spoon are hidden during listed/looked/measured so panel is 100% clear!)
 const boxO=(isYoung&&W.hasDark)||(name==='grown'&&W.hasDark)?1:0;
 pc.box={x:W.boxHome.x,y:W.boxHome.y,o:boxO};
 put('box',PT({x:W.boxHome.x,y:W.boxHome.y,w:BOX_W,h:BOX_H},pc.box),boxO);

 const spoonO=(isYoung&&W.hasFert)||(name==='grown'&&W.hasFert)?1:0;
 pc.spoon={x:W.spoonHome.x,y:W.spoonHome.y,r:0,o:spoonO};
 put('spoon',PT({x:W.spoonHome.x,y:W.spoonHome.y,w:SPOON_BASE.w,h:SPOON_BASE.h},pc.spoon),spoonO);

 const canO=(name==='pale'||name==='watered'||(isYoung&&W.hasWater))?1:0;
 pc.can={x:W.canHome.x,y:W.canHome.y,r:0,o:canO};
 put('can',PT({x:W.canHome.x,y:W.canHome.y,w:CAN_BASE.w,h:CAN_BASE.h},pc.can),canO);

 const sunO=(isPale||isLater||isWeak||W.bothDark)?0:1;
 pc.sun={x:SUN_BASE.x,y:SUN_BASE.y,o:sunO};
 put('sun',PT(SUN_BASE,pc.sun),sunO);

 put(P+'night','none',0);
 return {m,pc,cal:calVal};
}
function apply(L,W,ps){
 for(const [id,v] of Object.entries(ps.m)){const e=L.one('#'+id);if(e){e.style.transform=v.t;e.style.opacity=v.o}}
 const n=L.one('#'+P+'caln');if(n)n.textContent=ps.cal;
}

// ---------- Keyframe track builder
function track(L,ms,from){
 const k={},cur=id=>{const a=k[id];return a&&a.length?a[a.length-1][1]:from.m[id]};
 return {
  go(id,t0,t1,v){if(!from.m[id])return;const c=cur(id),a=k[id]??=[];a.push([Math.max(0,t0),c],[Math.min(ms,Math.max(t0,t1)),{...c,...v}])},
  out(){return Object.entries(k).map(([id,a])=>{
   const el=L.one('#'+id);if(!el)return null;
   const keys=[[0,from.m[id]],...a.sort((x,y)=>x[0]-y[0]),[ms,a[a.length-1][1]]];
   return [el,keys.map(([t,v])=>({offset:ease(t/ms),transform:v.t,opacity:v.o})),0,ms];
  }).filter(Boolean)}
 };
}
function dayCycles(tr,d0,d1,n){
 const c=(d1-d0)/n;
 for(let i=0;i<n;i++){
  const a=d0+i*c;
  tr.go(P+'night',a,a+.3*c,{o:.45});tr.go(P+'night',a+.5*c,a+.82*c,{o:0});
  tr.go(P+'nightsky',a,a+.28*c,{o:1});tr.go(P+'nightsky',a+.52*c,a+.82*c,{o:0});
  tr.go(P+'moon',a+.08*c,a+.3*c,{o:1});tr.go(P+'moon',a+.5*c,a+.72*c,{o:0});
  tr.go(P+'rays',a,a+.25*c,{o:0});tr.go(P+'rays',a+.55*c,a+.84*c,{o:1});
  const f=a+.65*c;
  tr.go(P+'calpage',f,f+1,{o:1,t:T()});
  tr.go(P+'calpage',f+1,f+320,{o:0,t:T({y:26,r:20,ox:22})});
  tr.go(P+'calpage',f+320,f+321,{t:T()});
 }
}
const calCues=(L,d0,d1,vals)=>vals.map((v,i)=>[d0+(i+.65)*(d1-d0)/vals.length,()=>{const n=L.one('#'+P+'caln');if(n)n.textContent=v}]);
function move(from,to,ms,build,cues){
 return {from,to,ms,play:(L,s)=>{const W=world(s),tr=track(L,ms,pose(W,from));build(W,tr,pose(W,to));return tr.out()},cues:cues&&((L,s)=>cues(L,world(s)))};
}

// ---------- Scene definition
const states={};
STATES.forEach(n=>{states[n]=(L,s)=>{const W=world(s);apply(L,W,pose(W,n))}});

scene('two-plants',{
 set:{count:2,a:{sun:true,water:true,fertilizer:false},b:{sun:true,water:true,fertilizer:false}},
 things:['box','spoon','sun'],
 draw:(L,s)=>{
  const W=world(s),ps=pose(W,'young'),svg=v=>'<svg viewBox="'+v+'" stroke="none" aria-hidden="true">';
  const full=defs(P)+roomSvg(W,ps,P)+
   W.plants.map(pl=>plantAssembly(W,ps,P,pl)).join('')+
   panelSvg(W,ps)+chartsSvg(W,ps)+lookSvg(W,ps)+helpersSvg(ps)+laterSvg(ps);
  return L.full('<g stroke="none">'+full+'</g>')+
   L.piece('box',svg('0 0 '+BOX_W+' '+BOX_H)+boxInner(P)+'</svg>',[W.boxHome.x,W.boxHome.y,BOX_W,BOX_H],{tap:'The box',also:'disabled'})+
   L.piece('spoon',svg('0 0 '+SPOON_BASE.w+' '+SPOON_BASE.h)+spoonInner+'</svg>',[W.spoonHome.x,W.spoonHome.y,SPOON_BASE.w,SPOON_BASE.h],{tap:'The fertilizer',also:'disabled'})+
   L.piece('can',svg('0 0 '+CAN_BASE.w+' '+CAN_BASE.h)+canInner+'</svg>',[W.canHome.x,W.canHome.y,CAN_BASE.w,CAN_BASE.h])+
   L.piece('sun',svg('0 0 '+SUN_BASE.w+' '+SUN_BASE.h)+sunPieceInner+'</svg>',[SUN_BASE.x,SUN_BASE.y,SUN_BASE.w,SUN_BASE.h],{tap:'The sun',also:'disabled'})+
   L.piece(P+'night',svg('0 0 560 300')+'<rect width="560" height="300" fill="#0a1333"/></svg>',[280,0,560,300]);
 },
 states,
 moves:{
  // 1. Apply treatments for EVERY plant (both boxes if bothDark, spoon visits every fertPlant, can waters every watered plant),
  //    then run ~1 week (days 1 -> 3 -> 5 -> 7), then lift boxes off to reveal result.
  weeks:move('young','grown',6400,(W,tr)=>{
   const fertN=W.fertPlants.length;
   const watered=W.plants.filter(p=>p.c.water);
   const spoonDone=fertN?150+fertN*1020+360:0;
   const wtStart=spoonDone?spoonDone+60:300;
   const canEnd=watered.length?wtStart+watered.length*860+660:0;
   const gStart=Math.max(2500,spoonDone,canEnd);
   const gEnd=Math.max(5500,Math.min(6150,gStart+1080));
   const lift0=Math.max(5300,gEnd-220);
   const firstDark=W.darkPlants[0];
   if(firstDark){
    const bBase={x:W.boxHome.x,y:W.boxHome.y,w:BOX_W,h:BOX_H};
    const over={x:firstDark.x,y:TABLE_Y-BOX_H-4};
    tr.go('box',100,450,{t:PT(bBase,{x:W.boxHome.x,y:W.boxHome.y-42})});
    tr.go('box',450,900,{t:PT(bBase,{x:over.x,y:over.y-28})});
    tr.go('box',900,1200,{t:PT(bBase,over)});
    tr.go('box',lift0,lift0+240,{t:PT(bBase,{x:over.x,y:over.y-46})});
    tr.go('box',lift0+240,Math.min(6320,lift0+540),{t:PT(bBase,W.boxHome)});
   }
   if(W.bothDark&&W.count===2){
    tr.go(P+'box2',700,1200,{t:T(),o:1});
    tr.go(P+'box2',lift0,Math.min(6320,lift0+450),{t:T({y:-40}),o:0});
   }
   // 1. Sequential fertilizer spoon visits (every drop falls ONLY while spoon is tilted directly above that pot!)
   const sBase={x:W.spoonHome.x,y:W.spoonHome.y,w:SPOON_BASE.w,h:SPOON_BASE.h};
   let ft=150;
   W.fertPlants.forEach(fertPl=>{
    const over={x:fertPl.x+24,y:TABLE_Y-140};
    tr.go('spoon',ft,ft+300,{t:PT(sBase,{...over,r:0})});
    tr.go('spoon',ft+300,ft+460,{t:PT(sBase,{...over,r:-28})});
    tr.go(P+'fdrop-'+fertPl.k,ft+420,ft+780,{t:T({y:28}),o:1});
    tr.go(P+'fertdots-'+fertPl.k,ft+640,ft+880,{o:1});
    tr.go(P+'fdrop-'+fertPl.k,ft+780,ft+900,{o:0});
    tr.go('spoon',ft+840,ft+980,{t:PT(sBase,{...over,r:0})});
    ft+=1020;
   });
   if(fertN){
    tr.go('spoon',ft,ft+360,{t:PT(sBase,{...W.spoonHome,r:0})});
   }
   // 2. Sequential watering-can pours strictly AFTER spoon finishes returning (NO clamping, NO overlap!).
   let wt=wtStart;
   if(watered.length){
    const cBase={x:W.canHome.x,y:W.canHome.y,w:CAN_BASE.w,h:CAN_BASE.h};
    watered.forEach(pl=>{
     const pAt={x:pl.x-38,y:TABLE_Y-158};
     tr.go('can',wt,wt+260,{t:PT(cBase,{...pAt,r:0}),o:1});
     tr.go('can',wt+260,wt+380,{t:PT(cBase,{...pAt,r:34}),o:1});
     tr.go(P+'stream-'+pl.k,wt+340,wt+460,{t:T(),o:1});
     tr.go(P+'wetsoil-'+pl.k,wt+420,wt+680,{o:1});
     tr.go(P+'stream-'+pl.k,wt+640,wt+740,{o:0});
     tr.go('can',wt+700,wt+820,{t:PT(cBase,{...pAt,r:0}),o:1});
     wt+=860;
    });
    // Can returns upright to home BEFORE fading out cleanly (well before growth starts!).
    tr.go('can',wt,wt+360,{t:PT(cBase,{...W.canHome,r:0}),o:1});
    tr.go('can',wt+360,wt+660,{t:PT(cBase,{...W.canHome,r:0}),o:0});
   }
   // 3. Growth over ~1 week: hold day 1 and young plants until ALL pours & return/fade finish, then days 1 -> 3 -> 5 -> 7
   if(!W.bothDark)dayCycles(tr,gStart,gEnd,3);
   W.plants.forEach(pl=>{
    tr.go(P+'young-'+pl.k,gStart,Math.min(gEnd,gStart+360),{o:0});
    tr.go(P+'grown-'+pl.k,gStart,Math.min(gEnd,gStart+220),{t:T({sx:.75,sy:.45,oy:-48}),o:1});
    tr.go(P+'grown-'+pl.k,Math.min(gEnd,gStart+220),gEnd,{t:T(),o:1});
   });
  },(L,W)=>{
   const fertN=W.fertPlants.length;
   const watered=W.plants.filter(p=>p.c.water);
   const spoonDone=fertN?150+fertN*1020+360:0;
   const wtStart=spoonDone?spoonDone+60:300;
   const canEnd=watered.length?wtStart+watered.length*860+660:0;
   const gStart=Math.max(2500,spoonDone,canEnd);
   const gEnd=Math.max(5500,Math.min(6150,gStart+1080));
   return calCues(L,gStart,gEnd,[3,5,7]);
  }),

  // 2. Compare leaves side-by-side first, then stems side-by-side (clear box & spoon first).
  look:move('grown','looked',3600,(W,tr)=>{
   tr.go('box',0,280,{o:0});
   tr.go('spoon',0,280,{o:0});
   tr.go(P+'magLeaf',450,1050,{t:T(),o:1});
   tr.go(P+'magStem',1900,2550,{t:T(),o:1});
  }),

  // 3. Clear box & spoon COMPLETELY BEFORE comparison panel enters so ALL 5 rows stay unobstructed at every frame!
  compare:move('grown','listed',4000,(W,tr,to)=>{
   tr.go('box',0,260,{o:0});
   tr.go('spoon',0,260,{o:0});
   tr.go('can',0,260,{o:0});
   tr.go(P+'panel',340,860,{t:T(),o:1});
   ROWS.forEach((_,n)=>{
    const a=980+n*470;
    tr.go(P+'rowc'+n,a,a+240,{o:1});
    if(to.m[P+'rowh'+n].o)tr.go(P+'rowh'+n,a+130,a+340,{o:1});
   });
   ['frameG','frameR','frameN'].forEach(n=>{
    if(to.m[P+n].o)tr.go(P+n,3420,3820,{o:1});
   });
  }),

  // 4. Measure again and again over days 1, 3, 5, 7 (NO 20->21 calendar jump!).
  measure:move('young','measured',5600,(W,tr)=>{
   tr.go('box',0,280,{o:0});
   tr.go('spoon',0,280,{o:0});
   tr.go('can',0,280,{o:0});
   tr.go(P+'charts',140,650,{t:T(),o:1});
   W.plants.forEach(pl=>{
    tr.go(P+'young-'+pl.k,650,1200,{o:0});
    tr.go(P+'grown-'+pl.k,650,900,{t:T({sx:.75,sy:.45,oy:-48}),o:1});
    tr.go(P+'grown-'+pl.k,900,4900,{t:T(),o:1});
    tr.go(P+'meas-'+pl.k,650,900,{o:1});
    tr.go(P+'cmread-'+pl.k,3900,4600,{o:1});
    for(let i=0;i<4;i++){
     const a=700+i*1020;
     const y=-48-cmPx(pl.spec.curve[i]);
     tr.go(P+'meas-'+pl.k,a,a+480,{t:T({y}),o:1});
     tr.go(P+'bar-'+pl.k+i,a+240,a+760,{t:T({oy:108}),o:1});
    }
   });
   if(!W.bothDark)dayCycles(tr,900,4900,3);
  },(L)=>calCues(L,900,4900,[3,5,7])),

  // 5. Bean sprouts in dark box, then a week later: same bean pale & thin (d 1 -> d 8, +7 d).
  later:move('young','later',4600,(W,tr)=>{
   W.plants.forEach(pl=>tr.go(P+'plant-'+pl.k,0,350,{o:0}));
   tr.go('box',0,350,{o:0});tr.go('can',0,350,{o:0});tr.go('spoon',0,350,{o:0});tr.go('sun',0,350,{o:0});
   tr.go(P+'rays',0,350,{o:0});
   tr.go(P+'laterGrp',200,650,{o:1});
   tr.go(P+'latS1',450,950,{t:T({sy:.3,oy:198}),o:0});
   tr.go(P+'latS1',950,1750,{t:T(),o:1});
   tr.go(P+'latArr',1850,2350,{o:1});
   tr.go(P+'latS2',2300,2600,{t:T({sy:.25,oy:198}),o:0});
   tr.go(P+'latS2',2600,4150,{t:T(),o:1});
   dayCycles(tr,1900,4200,3);
  },(L)=>calCues(L,1900,4200,[3,5,8])),

  // 6. Pale plant is moved from dark hall into sunlight (still stays pale!).
  tolight:move('pale','lit',2800,(W,tr)=>{
   tr.go('can',250,950,{o:0});
   tr.go(P+'hall',450,1450,{o:0});
   tr.go(P+'litRay',700,1900,{o:1});
   W.plants.forEach(pl=>{
    tr.go(P+'plant-'+pl.k,250,1750,{t:T({x:48,y:0}),o:1});
   });
  }),

  // 7. More water poured into pale plant in dark hall (still pale, no change!).
  morewater:move('pale','watered',3000,(W,tr)=>{
   const pl=W.plants[0],cBase={x:W.canHome.x,y:W.canHome.y,w:CAN_BASE.w,h:CAN_BASE.h};
   const pAt={x:pl.x-62,y:TABLE_Y-158};
   tr.go('can',200,700,{t:PT(cBase,{...pAt,r:0}),o:1});
   tr.go('can',700,980,{t:PT(cBase,{...pAt,r:34}),o:1});
   tr.go(P+'stream-'+pl.k,880,1080,{t:T(),o:1});
   tr.go(P+'stream-'+pl.k,1800,2050,{o:0});
   tr.go('can',1950,2450,{t:PT(cBase,{...W.canHome,r:0}),o:1});
  }),

  // 8. Three helpers stand beside the plant; sun leaves, plant weakens and droops (no invented calendar number).
  nosun:move('young','weak',4400,(W,tr)=>{
   const pl=W.plants[0];
   tr.go('sun',0,300,{o:0});tr.go('box',0,300,{o:0});tr.go('spoon',0,300,{o:0});tr.go('can',0,300,{o:0});
   tr.go(P+'cal',0,300,{o:0});
   tr.go(P+'helpers',100,450,{o:1});
   tr.go(P+'hWater',100,450,{o:1});
   tr.go(P+'hFert',100,450,{o:1});
   tr.go(P+'hSun',100,450,{t:T(),o:1});
   tr.go(P+'plant-'+pl.k,100,600,{t:T({x:20,y:0}),o:1});
   tr.go(P+'wetsoil-'+pl.k,300,650,{o:1});
   tr.go(P+'fertdots-'+pl.k,300,650,{o:1});
   tr.go(P+'young-'+pl.k,300,700,{o:0});
   tr.go(P+'grown-'+pl.k,300,1150,{t:T(),o:1});
   tr.go(P+'hSun',1550,2400,{t:T({x:-40,y:-55}),o:0});
   tr.go(P+'rays',1550,2300,{o:0});
   tr.go(P+'grown-'+pl.k,2250,3650,{o:0});
   tr.go(P+'weak-'+pl.k,2250,3850,{t:T(),o:1});
  })
 },
 cover:s=>{
  const W=world(s),ps=pose(W,'grown'),p=P+'c-';
  const full=defs(p)+roomSvg(W,ps,p)+W.plants.map(pl=>plantAssembly(W,ps,p,pl)).join('');
  return '<svg viewBox="0 0 560 300" stroke="none" aria-hidden="true">'+full.replace(/id="two-plants-(?!c-)/g,'data-was="')+'</svg>';
 }
});
