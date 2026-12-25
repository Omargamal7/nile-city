const EB=mathsKit,ES=scienceKit,EP='ep-';

const eEsc=v=>String(v??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');

// Inverse cubic-bezier timing so the engine's outer easing does not compress the middle of movements.
const eEase=u=>{
 let a=0,b=1;
 const B3=(t,p,q)=>3*(1-t)*(1-t)*t*p+3*(1-t)*t*t*q+t*t*t;
 for(let i=0;i<28;i++){const m=(a+b)/2;B3(m,.4,.3)<u?a=m:b=m}
 return B3(a,0,1);
};
const eTimed=frames=>frames.map(([u,f])=>({...f,offset:u<=0?0:u>=1?1:eEase(u),easing:'ease-in-out'}));

function epDefs(p){
 return '<defs>'+
  ES.grad(p+'red',[[0,'#ffb6a3'],[45,'#e86552'],[100,'#b5392a']],'x2="0" y2="1"')+
  ES.grad(p+'cream',[[0,'#ffffff'],[55,'#e9eff2'],[100,'#c2d1d9']],'x2="0" y2="1"')+
  ES.grad(p+'gold',[[0,'#ffe8a6'],[45,'#f0ac48'],[100,'#bf741f']],'x2="0" y2="1"')+
  ES.grad(p+'mint',[[0,'#c5fae0'],[45,'#5ad1a5'],[100,'#1f8f74']],'x2="0" y2="1"')+
  ES.grad(p+'blue',[[0,'#c7f3fa'],[45,'#5ec1da'],[100,'#2c7ca8']],'x2="0" y2="1"')+
  ES.grad(p+'apple',[[0,'#ff9e8e'],[45,'#e0483e'],[100,'#9e231c']],'x2="0" y2="1"')+
  ES.grad(p+'banana',[[0,'#fff3a8'],[50,'#f5ca3d'],[100,'#c99416']],'x2="0" y2="1"')+
 '</defs>';
}

// Crisp mini-icon centered at (0,0) for each look & kind (0 = A, 1 = B).
function tokenGlyph(p,look,kind,sc){
 let body='';
 if(look==='money'){
  const fill=kind===0?ES.url(p+'gold'):ES.url(p+'mint');
  const ring=kind===0?'#fff3c7':'#d8fff0';
  body='<circle cx="0" cy="1.2" r="8.2" fill="#06121d" opacity=".42"/>'+
   '<circle cx="0" cy="0" r="8" fill="'+fill+'" stroke="'+ring+'" stroke-width="1.2"/>'+
   '<circle cx="0" cy="0" r="5" fill="none" stroke="#0d2233" stroke-opacity=".35" stroke-width="1"/>'+
   '<path d="M-2.2 2.4h4.4M-1.5-2.6h3M0-2.6v5" stroke="#0d2233" stroke-width="1.2" stroke-linecap="round" opacity=".65"/>';
 }else if(look==='teams'){
  const fill=kind===0?ES.url(p+'gold'):ES.url(p+'blue');
  const stroke=kind===0?'#fff0c2':'#d4f7ff';
  body='<circle cx="0" cy="-5.2" r="3.4" fill="#f5c694" stroke="#ffe7cc" stroke-width=".8"/>'+
   '<path d="M-6 7.5L-4.5-0.8Q0-2.6 4.5-0.8L6 7.5Z" fill="'+fill+'" stroke="'+stroke+'" stroke-width="1"/>';
 }else if(look==='fruit'){
  if(kind===0){
   // Red apple with green leaf
   body='<circle cx="0" cy="1.5" r="7.2" fill="'+ES.url(p+'apple')+'" stroke="#ffd1c9" stroke-width=".9"/>'+
    '<path d="M0-5.5Q1-8.5 3.5-8.5" fill="none" stroke="#855a36" stroke-width="1.4" stroke-linecap="round"/>'+
    '<path d="M1-6.5Q5.5-9.5 6.5-5.5Q3.5-4 1-6.5Z" fill="#5fd492"/>';
  }else{
   // Curved golden banana
   body='<path d="M-6.5 4.5Q-1 7.5 6.5-3.5Q4.2-6.5 2-5Q-2 1.5-6.5 1.8Z" fill="'+ES.url(p+'banana')+'" stroke="#fff4bf" stroke-width=".9" stroke-linejoin="round"/>'+
    '<path d="M5.2-4.2L6.8-5.4" stroke="#704f1e" stroke-width="1.5" stroke-linecap="round"/>';
  }
 }else{
  // shirts (default): red vs white T-shirt
  const fill=kind===0?ES.url(p+'red'):ES.url(p+'cream');
  const stroke=kind===0?'#ffd6cc':'#9ec4d4';
  body='<path d="M-4.5-6.5L-9.2-2.2L-6.8 1L-4.8-0.8V7.2H4.8V-0.8L6.8 1L9.2-2.2L4.5-6.5Q0-4.2-4.5-6.5Z" fill="'+fill+'" stroke="'+stroke+'" stroke-width="1" stroke-linejoin="round"/>';
 }
 return '<g transform="scale('+sc.toFixed(3)+')">'+body+'</g>';
}

// Normalize settings safely (handles a=0, b=0, empty sizes, keep<=0).
function normEp(s){
 const a=Math.max(0,Math.round(Number(s.a)||0));
 const b=Math.max(0,Math.round(Number(s.b)||0));
 const rawSizes=Array.isArray(s.sizes)?s.sizes.map(v=>Math.max(1,Math.round(Number(v)||0))).filter(Boolean):[];
 const keep=Math.max(1,Math.round(Number(s.keep)||rawSizes[rawSizes.length-1]||1));
 const sizes=rawSizes.length?rawSizes:[keep];
 const mode=s.mode==='groups'?'groups':'piles';
 const look=s.look||'shirts';
 return {a,b,sizes,keep,mode,look};
}

// Deterministic organic heap coordinates (golden-angle spiral, NEVER hints at any pile/group size).
function heapCoords(n,cx,cy,rx,ry){
 const pts=[];
 if(n<=0)return pts;
 const ga=2.399963229728653;
 for(let i=0;i<n;i++){
  const f=n===1?0:Math.sqrt((i+0.5)/n);
  const th=i*ga+0.42;
  pts.push({x:cx+Math.cos(th)*rx*f,y:cy+Math.sin(th)*ry*f});
 }
 return pts;
}

// Compute exact item positions, tray boxes, and leftover flags for a candidate size `sz`.
function formationFor(cfg,sz){
 const {a,b,mode}=cfg;
 const posA=[],posB=[],remA=[],remB=[],trays=[];

 if(mode==='groups'){
  const gCount=Math.max(1,sz);
  const perA=Math.floor(a/gCount),perB=Math.floor(b/gCount);
  const leftA=a-perA*gCount,leftB=b-perB*gCount;
  const hasRem=leftA>0||leftB>0;
  const cols=gCount<=4?gCount:Math.ceil(gCount/2);
  const rows=gCount<=4?1:2;
  const areaW=hasRem?420:500,areaX=hasRem?24:30;
  const areaY=62,areaH=208;
  const gapX=10,gapY=10;
  const gw=(areaW-gapX*(cols-1))/cols;
  const gh=(areaH-gapY*(rows-1))/rows;

  const placeInBox=(count,bx,by,bw,bh)=>{
   const out=[];
   if(count<=0)return out;
   const c=count<=2?count:count<=6?Math.ceil(count/2):Math.ceil(Math.sqrt(count));
   const r=Math.ceil(count/c);
   for(let i=0;i<count;i++){
    const col=i%c,row=Math.floor(i/c);
    out.push({x:bx+(col+.5)*(bw/c),y:by+(row+.5)*(bh/r)});
   }
   return out;
  };

  for(let g=0;g<gCount;g++){
   const col=g%cols,row=Math.floor(g/cols);
   const gx=areaX+col*(gw+gapX),gy=areaY+row*(gh+gapY);
   trays.push({x:gx,y:gy,w:gw,h:gh,kind:'group'});
   posA.push(...placeInBox(perA,gx+6,gy+6,gw-12,gh/2-8));
   posB.push(...placeInBox(perB,gx+6,gy+gh/2+2,gw-12,gh/2-8));
  }
  // Leftovers in coral zone on the right (x: 458..536)
  for(let i=0;i<leftA;i++){
   const p={x:476+(i%2)*32,y:96+Math.floor(i/2)*26};
   posA.push(p);remA.push(posA.length-1);
  }
  for(let i=0;i<leftB;i++){
   const p={x:476+(i%2)*32,y:186+Math.floor(i/2)*26};
   posB.push(p);remB.push(posB.length-1);
  }
  return {posA,posB,remA,remB,trays,fits:!hasRem};
 }

 // mode === 'piles': upper band for A, lower band for B
 const layoutBand=(count,yTop,bandH,kind)=>{
  const pos=[],rem=[];
  const nPiles=Math.floor(count/sz),left=count-nPiles*sz;
  const hasLeft=left>0;
  const areaX=24,areaW=hasLeft?424:512;
  const gap=nPiles>8?4:8;
  const pw=nPiles>0?Math.min(78,(areaW-gap*(nPiles-1))/nPiles):0;
  const totalW=nPiles*pw+Math.max(0,nPiles-1)*gap;
  const startX=areaX+(areaW-totalW)/2;
  const cols=sz<=2?sz:sz<=6?Math.ceil(sz/2):Math.ceil(Math.sqrt(sz));
  const rows=Math.ceil(sz/cols);
  for(let p=0;p<nPiles;p++){
   const px=startX+p*(pw+gap);
   trays.push({x:px,y:yTop,w:pw,h:bandH,kind});
   for(let j=0;j<sz;j++){
    const c=j%cols,r=Math.floor(j/cols);
    pos.push({x:px+5+(c+.5)*((pw-10)/cols),y:yTop+6+(r+.5)*((bandH-12)/rows)});
   }
  }
  for(let j=0;j<left;j++){
   const c=j%2,r=Math.floor(j/2);
   pos.push({x:476+c*28,y:yTop+22+r*24});
   rem.push(pos.length-1);
  }
  return {pos,rem};
 };

 const bandA=layoutBand(a,64,92,'a');
 const bandB=layoutBand(b,174,92,'b');
 return {
  posA:bandA.pos,posB:bandB.pos,
  remA:bandA.rem,remB:bandB.rem,
  trays,fits:bandA.rem.length===0&&bandB.rem.length===0
 };
}

function buildEpPlan(s){
 const cfg=normEp(s);
 const heapA=heapCoords(cfg.a,152,166,86,68);
 const heapB=heapCoords(cfg.b,408,166,86,68);
 const tries=cfg.sizes.map(sz=>({sz,form:formationFor(cfg,sz)}));
 const finalForm=formationFor(cfg,cfg.keep);
 // Icon scale adapts cleanly for large counts so items never overlap inside piles
 const maxCount=Math.max(cfg.a,cfg.b,1);
 const iconScale=maxCount>24?.72:maxCount>16?.82:.95;
 return {cfg,heapA,heapB,tries,finalForm,iconScale};
}

function drawEpBack(p,s){
 const plan=buildEpPlan(s),{cfg,finalForm,iconScale}=plan;
 // Heap containers (neutral soft mats + count badges, visible in heap only)
 const heapGuides=ES.group('heapMats',
  '<ellipse cx="152" cy="170" rx="108" ry="84" fill="#0d2233" fill-opacity=".55" stroke="#85bcd0" stroke-opacity=".22" stroke-dasharray="5 5"/>'+
  '<ellipse cx="408" cy="170" rx="108" ry="84" fill="#0d2233" fill-opacity=".55" stroke="#85bcd0" stroke-opacity=".22" stroke-dasharray="5 5"/>'+
  '<rect x="120" y="34" width="64" height="26" rx="8" fill="#0d2233" stroke="#ef8f6b" stroke-width="1.4"/>'+
  EB.type(152,51.5,eEsc(cfg.a),15.5,'#ffe6de')+
  '<rect x="376" y="34" width="64" height="26" rx="8" fill="#0d2233" stroke="#9adbf0" stroke-width="1.4"/>'+
  EB.type(408,51.5,eEsc(cfg.b),15.5,'#e7f9ff'),
  'style="opacity:1"');

 // Final pile/group trays (visible when settled in piled state)
 const traySvg=ES.group('finalTrays',
  finalForm.trays.map(t=>{
   const st=t.kind==='a'?'#ef8f6b':t.kind==='b'?'#8cd8f0':'#7ef4c8';
   return '<rect x="'+t.x.toFixed(1)+'" y="'+t.y.toFixed(1)+'" width="'+t.w.toFixed(1)+'" height="'+t.h.toFixed(1)+'" rx="10" fill="#0d2233" fill-opacity=".68" stroke="'+st+'" stroke-opacity=".58" stroke-width="1.5"/>';
  }).join(''),
  'style="opacity:0"');

 // Tried sizes strip at top (y: 14..42): hidden in heap, revealed one-by-one during pile, all shown in piled.
 const uniqueTried=[...cfg.sizes];
 if(!uniqueTried.includes(cfg.keep))uniqueTried.push(cfg.keep);
 const badgeW=72,badgeGap=12,totalBW=uniqueTried.length*badgeW+(uniqueTried.length-1)*badgeGap;
 const startBX=280-totalBW/2;
 const badges=uniqueTried.map((sz,i)=>{
  const fits=(cfg.a%sz===0)&&(cfg.b%sz===0);
  const isKeep=sz===cfg.keep;
  const bx=startBX+i*(badgeW+badgeGap);
  const fill=isKeep&&fits?'#0f352f':'#0d2233';
  const stroke=fits?(isKeep?'#7ef4c8':'#68c9a7'):'#ff8d73';
  const mark=fits?'✓':'✕';
  const ink=fits?'#c8ffe8':'#ffc4b5';
  return ES.group('tryBadge'+i,
   '<rect x="'+bx.toFixed(1)+'" y="14" width="'+badgeW+'" height="28" rx="8" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+(isKeep?2:1.3)+'"/>'+
   EB.type(bx+badgeW/2,33,eEsc(sz+' '+mark),14.5,ink),
   'style="opacity:0"');
 }).join('');

 // Leftover warning box (only shown during a failing try, or in piled if keep itself doesn't divide evenly)
 const remZone=ES.group('remZone',
  '<rect x="454" y="64" width="84" height="202" rx="10" fill="#e86552" fill-opacity=".16" stroke="#ff957d" stroke-width="1.8" stroke-dasharray="5 4"/>',
  'style="opacity:0"');

 // Individual movable items (each placed at origin (0,0) and positioned by transform)
 const itemsA=Array.from({length:cfg.a},(_,i)=>
  ES.group('a'+i,tokenGlyph(p,cfg.look,0,iconScale),'style="transform-origin:0px 0px"')).join('');
 const itemsB=Array.from({length:cfg.b},(_,i)=>
  ES.group('b'+i,tokenGlyph(p,cfg.look,1,iconScale),'style="transform-origin:0px 0px"')).join('');

 return EB.board(p)+epDefs(p)+heapGuides+traySvg+remZone+badges+itemsA+itemsB;
}

// ==================== COMPLETE STATE SETTER ====================
function applyEpState(L,s,stateName){
 const plan=buildEpPlan(s),{cfg,heapA,heapB,finalForm}=plan;
 const piled=stateName==='piled';
 ES.opacity(L,'heapMats',piled?0:1);
 ES.opacity(L,'finalTrays',piled?1:0);
 ES.opacity(L,'remZone',piled&&!finalForm.fits?1:0);

 const uniqueTried=[...cfg.sizes];
 if(!uniqueTried.includes(cfg.keep))uniqueTried.push(cfg.keep);
 uniqueTried.forEach((_,i)=>ES.opacity(L,'tryBadge'+i,piled?1:0));

 for(let i=0;i<cfg.a;i++){
  const pt=piled?finalForm.posA[i]:heapA[i];
  ES.scale(L,'a'+i,'translate('+pt.x.toFixed(1)+'px,'+pt.y.toFixed(1)+'px)');
 }
 for(let i=0;i<cfg.b;i++){
  const pt=piled?finalForm.posB[i]:heapB[i];
  ES.scale(L,'b'+i,'translate('+pt.x.toFixed(1)+'px,'+pt.y.toFixed(1)+'px)');
 }
}

// ==================== MOVEMENT: PILE (one frame list per item, held to 1.0) ====================
const EP_MS=6400;

function playPile(L,s){
 const plan=buildEpPlan(s),{cfg,heapA,heapB,tries,finalForm}=plan;
 const moves=[];

 // Build ordered sequence of stages: each tried size, plus final `keep` if last tried !== keep.
 const stages=tries.map(t=>({sz:t.sz,form:t.form,isFinal:false}));
 if(stages[stages.length-1].sz!==cfg.keep){
  stages.push({sz:cfg.keep,form:finalForm,isFinal:true});
 }else{
  stages[stages.length-1].isFinal=true;
 }

 const nStages=stages.length;
 const slot=0.88/nStages;
 // Compute time windows [moveStart, arrive, holdEnd] for each stage
 const win=stages.map((st,idx)=>{
  const t0=0.04+idx*slot;
  const tArr=t0+slot*(st.isFinal?.42:.36);
  const tHold=t0+slot*(st.isFinal?.96:.84);
  return {t0,tArr,tHold,st};
 });

 // Fade out heap mats as first stage begins
 moves.push(ES.key(L,'heapMats',eTimed([[0,{opacity:1}],[.04,{opacity:1}],[.14,{opacity:0}],[1,{opacity:0}]]),0,EP_MS));

 // Fade in final trays right as final stage arrives
 const lastW=win[win.length-1];
 moves.push(ES.key(L,'finalTrays',eTimed([[0,{opacity:0}],[lastW.t0,{opacity:0}],[lastW.tArr,{opacity:1}],[1,{opacity:1}]]),0,EP_MS));

 // Leftover highlight box: lights up only during stages that have leftovers
 const remFrames=[[0,{opacity:0}]];
 win.forEach(w=>{
  if(!w.st.form.fits){
   remFrames.push([w.t0+0.02,{opacity:0}]);
   remFrames.push([w.tArr,{opacity:1}]);
   remFrames.push([w.tHold,{opacity:1}]);
   if(!w.st.isFinal)remFrames.push([Math.min(.98,w.tHold+0.04),{opacity:0}]);
  }
 });
 remFrames.push([1,{opacity:finalForm.fits?0:1}]);
 moves.push(ES.key(L,'remZone',eTimed(remFrames),0,EP_MS));

 // Reveal tried size badges sequentially as each size arrives
 const uniqueTried=[...cfg.sizes];
 if(!uniqueTried.includes(cfg.keep))uniqueTried.push(cfg.keep);
 uniqueTried.forEach((sz,bi)=>{
  const match=win.find(w=>w.st.sz===sz)||lastW;
  moves.push(ES.key(L,'tryBadge'+bi,eTimed([[0,{opacity:0}],[match.tArr-.02,{opacity:0}],[match.tArr+.04,{opacity:1}],[1,{opacity:1}]]),0,EP_MS));
 });

 // ONE keyframe list per item A and B, holding final position all the way to 1.0!
 const makeItemMoves=(prefix,count,heapPts,getFormPts,getRemIdx)=>{
  for(let i=0;i<count;i++){
   const h=heapPts[i];
   const frames=[[0,{transform:'translate('+h.x.toFixed(1)+'px,'+h.y.toFixed(1)+'px)'}],[.04,{transform:'translate('+h.x.toFixed(1)+'px,'+h.y.toFixed(1)+'px)'}]];
   win.forEach(w=>{
    const pt=getFormPts(w.st.form)[i];
    const isRem=getRemIdx(w.st.form).includes(i);
    const tr='translate('+pt.x.toFixed(1)+'px,'+pt.y.toFixed(1)+'px)';
    frames.push([w.tArr,{transform:tr}]);
    if(isRem&&!w.st.isFinal){
     const mid=(w.tArr+w.tHold)/2;
     frames.push([mid,{transform:tr+' scale(1.28)'}]);
    }
    frames.push([w.tHold,{transform:tr}]);
   });
   const endPt=getFormPts(finalForm)[i];
   frames.push([1,{transform:'translate('+endPt.x.toFixed(1)+'px,'+endPt.y.toFixed(1)+'px)'}]);
   moves.push(ES.key(L,prefix+i,eTimed(frames),0,EP_MS));
  }
 };

 makeItemMoves('a',cfg.a,heapA,f=>f.posA,f=>f.remA);
 makeItemMoves('b',cfg.b,heapB,f=>f.posB,f=>f.remB);

 return moves;
}

// ==================== COVER ====================
function drawEpCover(s){
 const p=EP+'c';
 const plan=buildEpPlan(s),{cfg,heapA,heapB,iconScale}=plan;
 const itemsA=heapA.map(pt=>'<g transform="translate('+pt.x.toFixed(1)+' '+pt.y.toFixed(1)+')">'+tokenGlyph(p,cfg.look,0,iconScale)+'</g>').join('');
 const itemsB=heapB.map(pt=>'<g transform="translate('+pt.x.toFixed(1)+' '+pt.y.toFixed(1)+')">'+tokenGlyph(p,cfg.look,1,iconScale)+'</g>').join('');
 return EB.svg(EB.board(p)+epDefs(p)+itemsA+itemsB);
}

// ==================== REGISTER SCENE ====================
scene('equal-piles',{
 set:{a:20,b:28,sizes:[2,4,5],keep:4,mode:'piles',look:'shirts'},
 things:['piles'],
 draw:(L,s)=>L.full('<g stroke="none">'+drawEpBack(EP,s)+'</g>')+
  L.piece('piles',EB.svg('<rect width="490" height="210" fill="none"/>','0 0 490 210'),[280,54,490,210],{tap:'The things',also:'disabled'}),
 states:{
  heap:(L,s)=>applyEpState(L,s,'heap'),
  piled:(L,s)=>applyEpState(L,s,'piled')
 },
 moves:{
  pile:{from:'heap',to:'piled',ms:EP_MS,play:(L,s)=>playPile(L,s)}
 },
 cover:s=>drawEpCover(s)
});
