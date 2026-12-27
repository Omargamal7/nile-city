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
  ES.grad(p+'banana',[[0,'#fff5a8'],[48,'#f7cb38'],[100,'#c48c10']],'x2="0" y2="1"')+
 '</defs>';
}

// Crisp mini-icon centered at (0,0) for each look & kind (0 = A, 1 = B). Base footprint ~18x16 SVG units.
function tokenGlyph(p,look,kind,sc){
 let body='';
 if(look==='money'){
  const fill=kind===0?ES.url(p+'gold'):ES.url(p+'mint');
  const ring=kind===0?'#fff3c7':'#d8fff0';
  body='<circle cx="0" cy="1.1" r="8.2" fill="#06121d" opacity=".42"/>'+
   '<circle cx="0" cy="0" r="8" fill="'+fill+'" stroke="'+ring+'" stroke-width="1.2"/>'+
   '<circle cx="0" cy="0" r="5" fill="none" stroke="#0d2233" stroke-opacity=".38" stroke-width="1"/>'+
   '<path d="M-2.2 2.4h4.4M-1.5-2.6h3M0-2.6v5" stroke="#0d2233" stroke-width="1.2" stroke-linecap="round" opacity=".7"/>';
 }else if(look==='teams'){
  const fill=kind===0?ES.url(p+'gold'):ES.url(p+'blue');
  const stroke=kind===0?'#fff0c2':'#d4f7ff';
  body='<circle cx="0" cy="-5.2" r="3.6" fill="#f5c694" stroke="#ffe7cc" stroke-width=".85"/>'+
   '<path d="M-6.4 7.6L-4.8-0.6Q0-2.5 4.8-0.6L6.4 7.6Z" fill="'+fill+'" stroke="'+stroke+'" stroke-width="1"/>';
 }else if(look==='fruit'){
  if(kind===0){
   body='<circle cx="0" cy="1.5" r="7.4" fill="'+ES.url(p+'apple')+'" stroke="#ffd1c9" stroke-width=".95"/>'+
    '<path d="M0-5.8Q1.2-8.8 3.6-8.8" fill="none" stroke="#855a36" stroke-width="1.45" stroke-linecap="round"/>'+
    '<path d="M1-6.6Q5.8-9.8 6.8-5.4Q3.5-3.8 1-6.6Z" fill="#5fd492"/>';
  }else{
   // Fuller, unmistakable golden banana silhouette
   body='<path d="M-7.5 3.8Q-2.2 9.2 6.8 0.4Q8.4-2.2 6.6-6.2Q4.5-6.6 3.8-4.5Q2.2 1.6-6.4 1.6Q-8.2 2-7.5 3.8Z" fill="'+ES.url(p+'banana')+'" stroke="#fff6c4" stroke-width=".95" stroke-linejoin="round"/>'+
    '<path d="M5.4-5.4L7.2-7.2" stroke="#704f1e" stroke-width="1.6" stroke-linecap="round"/>'+
    '<path d="M-4.6 3.6Q0.6 4.8 4.4-0.8" fill="none" stroke="#fff9d6" stroke-width=".9" stroke-linecap="round" opacity=".7"/>';
  }
 }else{
  // shirts (default): red vs white T-shirt
  const fill=kind===0?ES.url(p+'red'):ES.url(p+'cream');
  const stroke=kind===0?'#ffd6cc':'#9ec4d4';
  body='<path d="M-4.6-6.6L-9.4-2.2L-6.9 1.1L-4.9-0.8V7.4H4.9V-0.8L6.9 1.1L9.4-2.2L4.6-6.6Q0-4.2-4.6-6.6Z" fill="'+fill+'" stroke="'+stroke+'" stroke-width="1" stroke-linejoin="round"/>';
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

// Pick grid (cols, rows) inside a box (bw x bh) that maximizes the minimum cell dimension.
function bestGrid(count,bw,bh){
 if(count<=1)return {cols:1,rows:1,cell:Math.min(bw,bh)};
 let best={cols:1,rows:count,cell:0};
 for(let c=1;c<=count;c++){
  const r=Math.ceil(count/c);
  const cell=Math.min(bw/c,bh/r);
  if(cell>best.cell)best={cols:c,rows:r,cell};
 }
 return best;
}

// Compute exact item positions, tray boxes, leftover flags, and tightest cell size for a candidate size `sz`.
function formationFor(cfg,sz){
 const {a,b,mode}=cfg;
 const posA=[],posB=[],remA=[],remB=[],trays=[];
 let minCell=999;

 if(mode==='groups'){
  const gCount=Math.max(1,sz);
  const perA=Math.floor(a/gCount),perB=Math.floor(b/gCount);
  const leftA=a-perA*gCount,leftB=b-perB*gCount;
  const hasRem=leftA>0||leftB>0;
  const cols=gCount<=3?gCount:Math.ceil(gCount/2);
  const rows=gCount<=3?1:2;
  const areaW=hasRem?428:516,areaX=hasRem?20:22;
  const areaY=54,areaH=222;
  const gapX=10,gapY=10;
  const gw=(areaW-gapX*(cols-1))/cols;
  const gh=(areaH-gapY*(rows-1))/rows;

  const placeInBox=(count,bx,by,bw,bh)=>{
   const out=[];
   if(count<=0)return out;
   const g=bestGrid(count,bw,bh);
   minCell=Math.min(minCell,g.cell);
   for(let i=0;i<count;i++){
    const col=i%g.cols,row=Math.floor(i/g.cols);
    out.push({x:bx+(col+.5)*(bw/g.cols),y:by+(row+.5)*(bh/g.rows)});
   }
   return out;
  };

  for(let g=0;g<gCount;g++){
   const col=g%cols,row=Math.floor(g/cols);
   const gx=areaX+col*(gw+gapX),gy=areaY+row*(gh+gapY);
   trays.push({x:gx,y:gy,w:gw,h:gh,kind:'group'});
   posA.push(...placeInBox(perA,gx+5,gy+5,gw-10,gh/2-7));
   posB.push(...placeInBox(perB,gx+5,gy+gh/2+2,gw-10,gh/2-7));
  }
  // Leftovers in coral zone on the right (x: 458..540)
  const placeRem=(count,yTop,bandH,pos,rem)=>{
   if(count<=0)return;
   const g=bestGrid(count,74,bandH);
   minCell=Math.min(minCell,g.cell);
   for(let i=0;i<count;i++){
    const c=i%g.cols,r=Math.floor(i/g.cols);
    pos.push({x:462+(c+.5)*(74/g.cols),y:yTop+(r+.5)*(bandH/g.rows)});
    rem.push(pos.length-1);
   }
  };
  placeRem(leftA,62,96,posA,remA);
  placeRem(leftB,170,96,posB,remB);
  return {posA,posB,remA,remB,trays,fits:!hasRem,minCell};
 }

 // mode === 'piles': upper band for A, lower band for B (expanded bandH=104 for larger, readable icons)
 const layoutBand=(count,yTop,bandH,kind)=>{
  const pos=[],rem=[];
  const nPiles=Math.floor(count/sz),left=count-nPiles*sz;
  const hasLeft=left>0;
  const areaX=18,areaW=hasLeft?432:524;
  const gap=nPiles>10?3:nPiles>6?5:8;
  const pw=nPiles>0?Math.min(92,(areaW-gap*(nPiles-1))/nPiles):0;
  const totalW=nPiles*pw+Math.max(0,nPiles-1)*gap;
  const startX=areaX+(areaW-totalW)/2;
  const g=nPiles>0?bestGrid(sz,Math.max(10,pw-6),bandH-8):{cols:1,rows:1,cell:999};
  if(nPiles>0)minCell=Math.min(minCell,g.cell);
  for(let p=0;p<nPiles;p++){
   const px=startX+p*(pw+gap);
   trays.push({x:px,y:yTop,w:pw,h:bandH,kind});
   for(let j=0;j<sz;j++){
    const c=j%g.cols,r=Math.floor(j/g.cols);
    pos.push({x:px+3+(c+.5)*((pw-6)/g.cols),y:yTop+4+(r+.5)*((bandH-8)/g.rows)});
   }
  }
  if(left>0){
   const rg=bestGrid(left,74,bandH-8);
   minCell=Math.min(minCell,rg.cell);
   for(let j=0;j<left;j++){
    const c=j%rg.cols,r=Math.floor(j/rg.cols);
    pos.push({x:462+(c+.5)*(74/rg.cols),y:yTop+4+(r+.5)*((bandH-8)/rg.rows)});
    rem.push(pos.length-1);
   }
  }
  return {pos,rem};
 };

 const bandA=layoutBand(a,54,104,'a');
 const bandB=layoutBand(b,170,104,'b');
 return {
  posA:bandA.pos,posB:bandB.pos,
  remA:bandA.rem,remB:bandB.rem,
  trays,fits:bandA.rem.length===0&&bandB.rem.length===0,minCell
 };
}

function buildEpPlan(s){
 const cfg=normEp(s);
 const heapA=heapCoords(cfg.a,150,168,94,74);
 const heapB=heapCoords(cfg.b,410,168,94,74);
 const tries=cfg.sizes.map(sz=>({sz,form:formationFor(cfg,sz)}));
 const finalForm=formationFor(cfg,cfg.keep);

 // Build ordered stages: each tried size, plus final `keep` if last tried !== keep.
 const stages=tries.map(t=>({sz:t.sz,form:t.form,isFinal:false}));
 if(stages[stages.length-1].sz!==cfg.keep){
  stages.push({sz:cfg.keep,form:finalForm,isFinal:true});
 }else{
  stages[stages.length-1].isFinal=true;
 }

 // Size icons to fill their actual tray cells generously (~2x larger on phones where space allows) without overlap.
 const tightestCell=Math.min(...stages.map(st=>st.form.minCell),finalForm.minCell);
 const maxCount=Math.max(cfg.a,cfg.b,1);
 const heapSpacing=Math.sqrt((Math.PI*94*74)/maxCount);
 const usable=Math.min(tightestCell,heapSpacing*1.12);
 const iconScale=Math.max(0.85,Math.min(1.95,(usable*0.86)/17.5));
 return {cfg,heapA,heapB,tries,finalForm,stages,iconScale};
}

function drawEpBack(p,s){
 const plan=buildEpPlan(s),{cfg,stages,iconScale}=plan;
 // Heap containers (neutral soft mats + count badges, visible in heap only)
 const heapGuides=ES.group('heapMats',
  '<ellipse cx="150" cy="170" rx="112" ry="86" fill="#0d2233" fill-opacity=".55" stroke="#85bcd0" stroke-opacity=".22" stroke-dasharray="5 5"/>'+
  '<ellipse cx="410" cy="170" rx="112" ry="86" fill="#0d2233" fill-opacity=".55" stroke="#85bcd0" stroke-opacity=".22" stroke-dasharray="5 5"/>'+
  '<rect x="118" y="34" width="64" height="26" rx="8" fill="#0d2233" stroke="#ef8f6b" stroke-width="1.4"/>'+
  EB.type(150,51.5,eEsc(cfg.a),15.5,'#ffe6de')+
  '<rect x="378" y="34" width="64" height="26" rx="8" fill="#0d2233" stroke="#9adbf0" stroke-width="1.4"/>'+
  EB.type(410,51.5,eEsc(cfg.b),15.5,'#e7f9ff'),
  'style="opacity:1"');

 // Trays for every stage: light dashed trays during trials, crisp solid trays for final settled state.
 const stageTraysSvg=stages.map((st,si)=>{
  const isFin=st.isFinal;
  const rects=st.form.trays.map(t=>{
   const stCol=t.kind==='a'?'#ef8f6b':t.kind==='b'?'#8cd8f0':'#7ef4c8';
   return '<rect x="'+t.x.toFixed(1)+'" y="'+t.y.toFixed(1)+'" width="'+t.w.toFixed(1)+'" height="'+t.h.toFixed(1)+'" rx="10" fill="#0d2233" fill-opacity="'+(isFin?'.68':'.38')+'" stroke="'+stCol+'" stroke-opacity="'+(isFin?'.62':'.34')+'" stroke-width="'+(isFin?'1.6':'1.2')+'"'+(isFin?'':' stroke-dasharray="4 3"')+'/>';
  }).join('');
  return ES.group(isFin?'finalTrays':'tryTrays'+si,rects,'style="opacity:0"');
 }).join('');

 // Tried sizes strip at top (y: 12..40): neutral check/cross during trials; winner highlight revealed ONLY after all trials.
 const uniqueTried=[...cfg.sizes];
 if(!uniqueTried.includes(cfg.keep))uniqueTried.push(cfg.keep);
 const badgeW=72,badgeGap=12,totalBW=uniqueTried.length*badgeW+(uniqueTried.length-1)*badgeGap;
 const startBX=280-totalBW/2;
 let winBadgeSvg='';
 const badges=uniqueTried.map((sz,i)=>{
  const fits=(cfg.a%sz===0)&&(cfg.b%sz===0);
  const bx=startBX+i*(badgeW+badgeGap);
  const stroke=fits?'#68c9a7':'#ff8d73';
  const mark=fits?'✓':'✕';
  const ink=fits?'#c8ffe8':'#ffc4b5';
  if(sz===cfg.keep&&fits){
   winBadgeSvg=ES.group('winBadge',
    '<rect x="'+bx.toFixed(1)+'" y="12" width="'+badgeW+'" height="28" rx="8" fill="#0f352f" stroke="#7ef4c8" stroke-width="2.4"/>'+
    EB.type(bx+badgeW/2,31,eEsc(sz+' '+mark),14.5,'#e0fff3'),
    'style="opacity:0;transform-box:fill-box;transform-origin:center"');
  }
  return ES.group('tryBadge'+i,
   '<rect x="'+bx.toFixed(1)+'" y="12" width="'+badgeW+'" height="28" rx="8" fill="#0d2233" stroke="'+stroke+'" stroke-width="1.3"/>'+
   EB.type(bx+badgeW/2,31,eEsc(sz+' '+mark),14.5,ink),
   'style="opacity:0"');
 }).join('');

 // Leftover warning box (only shown during a failing try, or in piled if keep itself doesn't divide evenly)
 const remZone=ES.group('remZone',
  '<rect x="456" y="54" width="84" height="220" rx="10" fill="#e86552" fill-opacity=".16" stroke="#ff957d" stroke-width="1.8" stroke-dasharray="5 4"/>',
  'style="opacity:0"');

 // Individual movable items (each placed at origin (0,0) and positioned by transform)
 const itemsA=Array.from({length:cfg.a},(_,i)=>
  ES.group('a'+i,tokenGlyph(p,cfg.look,0,iconScale),'style="transform-origin:0px 0px"')).join('');
 const itemsB=Array.from({length:cfg.b},(_,i)=>
  ES.group('b'+i,tokenGlyph(p,cfg.look,1,iconScale),'style="transform-origin:0px 0px"')).join('');

 return EB.board(p)+epDefs(p)+heapGuides+stageTraysSvg+remZone+badges+winBadgeSvg+itemsA+itemsB;
}

// ==================== COMPLETE STATE SETTER ====================
function applyEpState(L,s,stateName){
 const plan=buildEpPlan(s),{cfg,heapA,heapB,finalForm,stages}=plan;
 const piled=stateName==='piled';
 ES.opacity(L,'heapMats',piled?0:1);
 ES.opacity(L,'finalTrays',piled?1:0);
 stages.forEach((st,si)=>{if(!st.isFinal&&ES.find(L,'tryTrays'+si))ES.opacity(L,'tryTrays'+si,0)});
 ES.opacity(L,'remZone',piled&&!finalForm.fits?1:0);
 if(ES.find(L,'winBadge')){ES.opacity(L,'winBadge',piled?1:0);ES.scale(L,'winBadge','scale(1)')}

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
 const plan=buildEpPlan(s),{cfg,heapA,heapB,stages,finalForm}=plan;
 const moves=[];

 const nStages=stages.length;
 const slot=0.88/nStages;
 const win=stages.map((st,idx)=>{
  const t0=0.04+idx*slot;
  const tArr=t0+slot*(st.isFinal?.42:.36);
  const tHold=t0+slot*(st.isFinal?.96:.84);
  return {t0,tArr,tHold,st,idx};
 });

 // Fade out heap mats as first stage begins
 moves.push(ES.key(L,'heapMats',eTimed([[0,{opacity:1}],[.04,{opacity:1}],[.14,{opacity:0}],[1,{opacity:0}]]),0,EP_MS));

 // Light trays appear during each trial stage; final crisp trays appear as final stage arrives and stay to 1.0
 win.forEach(w=>{
  if(w.st.isFinal){
   moves.push(ES.key(L,'finalTrays',eTimed([[0,{opacity:0}],[w.t0,{opacity:0}],[w.tArr,{opacity:1}],[1,{opacity:1}]]),0,EP_MS));
  }else if(ES.find(L,'tryTrays'+w.idx)){
   moves.push(ES.key(L,'tryTrays'+w.idx,eTimed([
    [0,{opacity:0}],[w.t0+0.01,{opacity:0}],[w.tArr,{opacity:1}],[w.tHold,{opacity:1}],[Math.min(.98,w.tHold+0.04),{opacity:0}],[1,{opacity:0}]
   ]),0,EP_MS));
  }
 });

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

 // Reveal neutral tried size badges sequentially as each size arrives
 const lastW=win[win.length-1];
 const uniqueTried=[...cfg.sizes];
 if(!uniqueTried.includes(cfg.keep))uniqueTried.push(cfg.keep);
 uniqueTried.forEach((sz,bi)=>{
  const match=win.find(w=>w.st.sz===sz)||lastW;
  moves.push(ES.key(L,'tryBadge'+bi,eTimed([[0,{opacity:0}],[match.tArr-.02,{opacity:0}],[match.tArr+.04,{opacity:1}],[1,{opacity:1}]]),0,EP_MS));
 });

 // Reveal bright winner highlight ONLY after all trials finish and final keep settles
 if(ES.find(L,'winBadge')){
  const tWin=Math.min(0.92,lastW.tArr);
  moves.push(ES.key(L,'winBadge',eTimed([
   [0,{opacity:0,transform:'scale(0.94)'}],
   [tWin,{opacity:0,transform:'scale(0.94)'}],
   [Math.min(0.96,tWin+0.04),{opacity:1,transform:'scale(1.07)'}],
   [Math.min(0.99,tWin+0.07),{opacity:1,transform:'scale(1)'}],
   [1,{opacity:1,transform:'scale(1)'}]
  ]),0,EP_MS));
 }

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
     frames.push([mid,{transform:tr+' scale(1.24)'}]);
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
 // G6's opt-in legend mirrors the actual visible badges. The existing
 // Grade5 art stays unchanged; no trial result is exposed in the heap state.
 labels:(L,s,state)=>{
  const stage=L.one('.pkStage');if(!stage)return [];
  const matrix=stage.querySelector('.pkBack svg')?.getScreenCTM(),scale=matrix?Math.hypot(matrix.c,matrix.d):Math.min(stage.clientWidth/560,stage.clientHeight/300),{cfg}=buildEpPlan(s);
  if(state!=='piled')return 15.5*scale<13.02?[[String(cfg.a),String(cfg.b)]]:[];
  const tried=[...new Set([...cfg.sizes,cfg.keep])];
  return 14.5*scale<13.02?[tried.map(n=>n+' '+(cfg.a%n===0&&cfg.b%n===0?'✓':'✕'))]:[];
 },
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
