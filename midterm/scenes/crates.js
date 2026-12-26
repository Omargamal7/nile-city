const CB=mathsKit,CS=scienceKit,CP='cr-';

const cEsc=v=>String(v??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');

// Inverse cubic-bezier timing so the engine's outer easing does not compress the middle of movements.
const cEase=u=>{
 let a=0,b=1;
 const B3=(t,p,q)=>3*(1-t)*(1-t)*t*p+3*(1-t)*t*t*q+t*t*t;
 for(let i=0;i<28;i++){const m=(a+b)/2;B3(m,.4,.3)<u?a=m:b=m}
 return B3(a,0,1);
};
const cTimed=frames=>frames.map(([u,f])=>({...f,offset:u<=0?0:u>=1?1:cEase(u),easing:'ease-in-out'}));

function crDefs(p){
 return '<defs>'+
  CS.grad(p+'ballA',[[0,'#fff3bd'],[40,'#f5b249'],[100,'#be6e1c']],'x2="0" y2="1"')+
  CS.grad(p+'ballB',[[0,'#d4f8ff'],[40,'#63c5de'],[100,'#2779a6']],'x2="0" y2="1"')+
  CS.grad(p+'crate',[[0,'#5d4a3a'],[55,'#3d3026'],[100,'#261d17']],'x2="0" y2="1"')+
  CS.grad(p+'bag',[[0,'#305e66'],[55,'#1d414a'],[100,'#122b33']],'x2="0" y2="1"')+
 '</defs>';
}

function crNorm(s){
 const loose=Math.max(0,Math.round(Number(s.loose)||0));
 const boxes=Math.max(0,Math.round(Number(s.boxes)||0));
 const each=Math.max(0,Math.round(Number(s.each)||0));
 const wrong=Math.max(0,Math.round(Number(s.wrong)||0));
 const prod=boxes*each;
 const total=loose+prod;
 const perBag=loose+boxes;
 const bagCount=each;
 const bagTotal=perBag*bagCount;
 return {loose,boxes,each,wrong,prod,total,perBag,bagCount,bagTotal};
}

function crBall(p,cx,cy,r,kind){
 const fill=kind==='a'?CS.url(p+'ballA'):CS.url(p+'ballB');
 const hi=kind==='a'?'#fff9db':'#e8fcff';
 return '<circle cx="'+cx.toFixed(1)+'" cy="'+(cy+1.2).toFixed(1)+'" r="'+r.toFixed(1)+'" fill="#06121d" opacity=".45"/>'+
  '<circle cx="'+cx.toFixed(1)+'" cy="'+cy.toFixed(1)+'" r="'+r.toFixed(1)+'" fill="'+fill+'" stroke="'+hi+'" stroke-width="1"/>'+
  '<circle cx="'+(cx-r*.32).toFixed(1)+'" cy="'+(cy-r*.32).toFixed(1)+'" r="'+(r*.26).toFixed(1)+'" fill="#fff" opacity=".65"/>';
}

function crGrid(count,bx,by,bw,bh){
 const pts=[];
 if(count<=0)return {pts,r:6};
 let best={c:1,r:count,cell:0};
 for(let c=1;c<=count;c++){
  const rows=Math.ceil(count/c);
  const cell=Math.min(bw/c,bh/rows);
  if(cell>best.cell)best={c,r:rows,cell};
 }
 const rad=Math.max(4,Math.min(12.5,best.cell*0.38));
 for(let i=0;i<count;i++){
  const col=i%best.c,row=Math.floor(i/best.c);
  pts.push({x:bx+(col+.5)*(bw/best.c),y:by+(row+.5)*(bh/best.r)});
 }
 return {pts,r:rad};
}

function crPill(cx,cy,text,opts={}){
 const raw=String(text??'');
 if(!raw)return '';
 const fs=opts.fs||15;
 const w=Math.max(opts.minW||48,Math.min(opts.maxW||240,raw.length*fs*0.58+20));
 const h=opts.h||28;
 const x=Math.max(12,Math.min(548-w,cx-w/2));
 const y=cy-h/2;
 const fill=opts.bad?'#3a1919':opts.lit?'#0f352f':'#0c2233';
 const stroke=opts.bad?'#ff8673':opts.lit?'#7ef4c8':opts.accent||'#8cc8dc';
 const ink=opts.bad?'#ffd4cc':opts.lit?'#dcfff2':'#eef9fa';
 const fitFs=raw.length*fs*0.58+14>w?Math.max(10.5,(w-14)/(raw.length*0.58)):fs;
 return '<rect x="'+x.toFixed(1)+'" y="'+y.toFixed(1)+'" width="'+w.toFixed(1)+'" height="'+h+'" rx="8" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+(opts.lit||opts.bad?2:1.3)+'"/>'+
  CB.type(x+w/2,y+h*.69,cEsc(raw),fitFs,ink);
}

// Draw a crate containing `each` balls inside rect (x,y,w,h)
function drawCrateBox(p,x,y,w,h,each,lit){
 const g=crGrid(each,x+6,y+6,w-12,h-12);
 const balls=g.pts.map(pt=>crBall(p,pt.x,pt.y,g.r,'b')).join('');
 const emptyMark=each===0?'<circle cx="'+(x+w/2).toFixed(1)+'" cy="'+(y+h/2).toFixed(1)+'" r="5" fill="none" stroke="#85c4d6" stroke-width="1.4" stroke-dasharray="3 2"/>':'';
 return '<rect x="'+x.toFixed(1)+'" y="'+y.toFixed(1)+'" width="'+w.toFixed(1)+'" height="'+h.toFixed(1)+'" rx="9" fill="'+CS.url(p+'crate')+'" stroke="'+(lit?'#7ef4c8':'#c89c6d')+'" stroke-width="'+(lit?2.2:1.5)+'"/>'+
  '<path d="M'+(x+4).toFixed(1)+' '+(y+10).toFixed(1)+'h'+(w-8).toFixed(1)+'M'+(x+4).toFixed(1)+' '+(y+h-10).toFixed(1)+'h'+(w-8).toFixed(1)+'" stroke="#967452" stroke-opacity=".35" stroke-width="1.2"/>'+
  balls+emptyMark;
}

// Draw a drawstring bag containing `perBag` balls (first `loose` gold, remaining `boxes` blue) inside rect (x,y,w,h)
function drawBagBox(p,x,y,w,h,loose,boxes){
 const total=loose+boxes;
 const g=crGrid(total,x+6,y+14,w-12,h-18);
 const balls=g.pts.map((pt,i)=>crBall(p,pt.x,pt.y,g.r,i<loose?'a':'b')).join('');
 const emptyMark=total===0?'<circle cx="'+(x+w/2).toFixed(1)+'" cy="'+(y+h/2+4).toFixed(1)+'" r="5" fill="none" stroke="#85c4d6" stroke-width="1.4" stroke-dasharray="3 2"/>':'';
 return '<path d="M'+(x+w*.28).toFixed(1)+' '+(y+10).toFixed(1)+'L'+(x+w*.20).toFixed(1)+' '+y.toFixed(1)+'H'+(x+w*.80).toFixed(1)+'L'+(x+w*.72).toFixed(1)+' '+(y+10).toFixed(1)+'Z" fill="#2b5a63" stroke="#9adbf0" stroke-width="1.2"/>'+
  '<rect x="'+x.toFixed(1)+'" y="'+(y+9).toFixed(1)+'" width="'+w.toFixed(1)+'" height="'+(h-9).toFixed(1)+'" rx="12" fill="'+CS.url(p+'bag')+'" stroke="#7ef4c8" stroke-width="1.6"/>'+
  '<path d="M'+(x+w*.26).toFixed(1)+' '+(y+11).toFixed(1)+'H'+(x+w*.74).toFixed(1)+'" stroke="#f3ae5b" stroke-width="2" stroke-linecap="round"/>'+
  balls+emptyMark;
}

function drawCrBack(p,s){
 const d=crNorm(s);
 const hasWrong=d.wrong>0;

 // ==================== LAYER 1: SINGLE-STORY VIEW (scene & counted) ====================
 const exprBase=d.loose+' + '+d.boxes+' × '+d.each;
 const exprFull=exprBase+' = '+d.total;

 const topExprScene=CS.group('exprScene',
  crPill(280,40,exprBase,{fs:18,h:32,minW:140,accent:'#8cc8dc'}),
  'style="opacity:1"');

 // Highlight pill on `boxes × each` during count
 const prodBadge=CS.group('prodBadge',
  crPill(hasWrong?244:346,246,d.boxes+' × '+d.each+' = '+d.prod,{fs:15,h:28,minW:106,lit:true}),
  'style="opacity:0;transform-box:fill-box;transform-origin:center"');

 const looseBadge=CS.group('looseBadge',
  crPill(hasWrong?88:116,246,'+ '+d.loose,{fs:15,h:28,minW:56,accent:'#f3ae5b'}),
  'style="opacity:0;transform-box:fill-box;transform-origin:center"');

 const totalExpr=CS.group('exprCounted',
  crPill(hasWrong?206:280,40,exprFull,{fs:18,h:32,minW:170,lit:true}),
  'style="opacity:0;transform-box:fill-box;transform-origin:center"');

 // Loose balls zone on the left
 const looseX=hasWrong?34:46,looseW=hasWrong?108:138,zoneY=88,zoneH=124;
 const looseG=crGrid(d.loose,looseX+10,zoneY+14,looseW-20,zoneH-28);
 const looseBallsSvg=d.loose>0
  ?looseG.pts.map(pt=>crBall(p,pt.x,pt.y,Math.min(14,looseG.r),'a')).join('')
  :'<circle cx="'+(looseX+looseW/2)+'" cy="'+(zoneY+zoneH/2)+'" r="6" fill="none" stroke="#85c4d6" stroke-width="1.5" stroke-dasharray="3 2"/>';
 const looseGroup=CS.group('looseZone',
  '<rect x="'+looseX+'" y="'+zoneY+'" width="'+looseW+'" height="'+zoneH+'" rx="12" fill="#0d2233" fill-opacity=".62" stroke="#f3ae5b" stroke-opacity=".55" stroke-width="1.6"/>'+
  looseBallsSvg,
  'style="opacity:1;transform-box:fill-box;transform-origin:center"');

 // Crates zone in the middle/right
 const crX=hasWrong?158:206,crW=hasWrong?224:316;
 const nB=Math.max(1,d.boxes);
 const cGap=nB>4?6:10;
 const bw=d.boxes>0?Math.min(96,(crW-cGap*(nB-1))/nB):0;
 const totalBW=d.boxes*bw+Math.max(0,d.boxes-1)*cGap;
 const startBX=crX+(crW-totalBW)/2;
 const bh=Math.min(104,zoneH-16);
 const by=zoneY+(zoneH-bh)/2;

 const crateGlow=CS.group('crateGlow',
  '<rect x="'+(crX-6)+'" y="'+(zoneY-6)+'" width="'+(crW+12)+'" height="'+(zoneH+12)+'" rx="15" fill="#5fd4a9" fill-opacity=".14" stroke="#7ef4c8" stroke-width="2.2"/>',
  'style="opacity:0"');

 const cratesInner=d.boxes>0
  ?Array.from({length:d.boxes},(_,i)=>
    CS.group('crate'+i,drawCrateBox(p,startBX+i*(bw+cGap),by,bw,bh,d.each,false),'style="transform-box:fill-box;transform-origin:center"')
   ).join('')
  :'<rect x="'+(crX+crW/2-34)+'" y="'+(zoneY+zoneH/2-26)+'" width="68" height="52" rx="10" fill="#0d2233" stroke="#85c4d6" stroke-dasharray="4 3"/><circle cx="'+(crX+crW/2)+'" cy="'+(zoneY+zoneH/2)+'" r="5" fill="none" stroke="#85c4d6" stroke-dasharray="3 2"/>';
 const cratesGroup=CS.group('cratesZone',crateGlow+cratesInner,'style="opacity:1"');

 // Wrong-answer comparison card (shown only when wrong > 0 in counted state!)
 let wrongCard='';
 if(hasWrong){
  // Mini mismatched picture showing (loose+boxes) grouped × each, crossed out!
  const wx=402,wy=82,ww=136,wh=164;
  const miniN=Math.min(4,Math.max(1,d.bagCount));
  const mCols=miniN<=2?miniN:2,mRows=Math.ceil(miniN/mCols);
  const mw=(ww-24-(mCols-1)*6)/mCols,mh=(84-(mRows-1)*6)/mRows;
  const miniBags=Array.from({length:miniN},(_,i)=>{
   const c=i%mCols,r=Math.floor(i/mCols);
   const mx=wx+12+c*(mw+6),my=wy+56+r*(mh+6);
   return drawBagBox(p,mx,my,mw,mh,d.loose,d.boxes);
  }).join('');
  wrongCard=CS.group('wrongCard',
   '<rect x="'+wx+'" y="'+wy+'" width="'+ww+'" height="'+wh+'" rx="12" fill="#2b1417" fill-opacity=".86" stroke="#ff8673" stroke-width="1.8" stroke-dasharray="5 3"/>'+
   crPill(wx+ww/2,wy+24,d.wrong+' ✕',{fs:16,h:28,minW:72,bad:true})+
   miniBags+
   '<path d="M'+(wx+14)+' '+(wy+52)+'L'+(wx+ww-14)+' '+(wy+wh-12)+'M'+(wx+ww-14)+' '+(wy+52)+'L'+(wx+14)+' '+(wy+wh-12)+'" stroke="#ff7a66" stroke-width="3.2" stroke-linecap="round" opacity=".82"/>',
   'style="opacity:0;transform-box:fill-box;transform-origin:center"');
 }

 const singleView=CS.group('singleView',topExprScene+totalExpr+looseGroup+cratesGroup+prodBadge+looseBadge+wrongCard,'style="opacity:1"');

 // ==================== LAYER 2: BAGGED COMPARISON VIEW (2+3×4=14 vs (2+3)×4=20) ====================
 // Left half (x: 20..268): Original 2 + 3 × 4 = 14
 const lPanelX=20,lPanelW=248;
 const lLooseG=crGrid(d.loose,lPanelX+12,110,60,104);
 const lLooseSvg=d.loose>0?lLooseG.pts.map(pt=>crBall(p,pt.x,pt.y,Math.min(11,lLooseG.r),'a')).join(''):'';
 const lCrateAreaX=lPanelX+80,lCrateAreaW=156;
 const lGap=5,lBw=d.boxes>0?Math.min(52,(lCrateAreaW-lGap*(Math.max(1,d.boxes)-1))/Math.max(1,d.boxes)):0;
 const lTotW=d.boxes*lBw+Math.max(0,d.boxes-1)*lGap;
 const lStartX=lCrateAreaX+(lCrateAreaW-lTotW)/2;
 const lCratesSvg=Array.from({length:d.boxes},(_,i)=>drawCrateBox(p,lStartX+i*(lBw+lGap),116,lBw,92,d.each,false)).join('');

 const leftCompare=CS.group('bagLeft',
  '<rect x="'+lPanelX+'" y="22" width="'+lPanelW+'" height="256" rx="14" fill="#0d2233" fill-opacity=".62" stroke="#85bcd0" stroke-opacity=".45" stroke-width="1.5"/>'+
  crPill(lPanelX+lPanelW/2,52,exprBase,{fs:15.5,h:28,minW:120,accent:'#8cc8dc'})+
  '<rect x="'+(lPanelX+10)+'" y="102" width="64" height="118" rx="9" fill="#0a1c2a" stroke="#f3ae5b" stroke-opacity=".5"/>'+
  lLooseSvg+lCratesSvg+
  crPill(lPanelX+lPanelW/2,248,'= '+d.total,{fs:16.5,h:30,minW:76,accent:'#8cc8dc'}),
  'style="opacity:0"');

 // Right half (x: 292..540): Fence parentheses (2 + 3) × 4 = 20 -> `each` bags of `loose + boxes`
 const rPanelX=292,rPanelW=248;
 const fenceExpr='('+d.loose+' + '+d.boxes+') × '+d.each;
 const nBags=d.bagCount;
 const bCols=nBags<=2?Math.max(1,nBags):nBags<=4?2:Math.ceil(nBags/2);
 const bRows=nBags<=2?1:2;
 const bagAreaX=rPanelX+14,bagAreaY=96,bagAreaW=rPanelW-28,bagAreaH=126;
 const bgGapX=8,bgGapY=8;
 const bgW=(bagAreaW-bgGapX*(bCols-1))/bCols;
 const bgH=(bagAreaH-bgGapY*(bRows-1))/bRows;
 const bagsSvg=nBags>0
  ?Array.from({length:nBags},(_,i)=>{
    const c=i%bCols,r=Math.floor(i/bCols);
    const bx=bagAreaX+c*(bgW+bgGapX),by2=bagAreaY+r*(bgH+bgGapY);
    return CS.group('bag'+i,drawBagBox(p,bx,by2,bgW,bgH,d.loose,d.boxes),'style="opacity:0;transform-box:fill-box;transform-origin:center"');
   }).join('')
  :'<circle cx="'+(rPanelX+rPanelW/2)+'" cy="158" r="7" fill="none" stroke="#85c4d6" stroke-dasharray="3 2"/>';

 const rightFence=CS.group('bagFence',
  crPill(rPanelX+rPanelW/2,52,fenceExpr,{fs:15.5,h:28,minW:132,lit:true}),
  'style="opacity:0;transform-box:fill-box;transform-origin:center"');

 const rightTotal=CS.group('bagTotal',
  crPill(rPanelX+rPanelW/2,248,'= '+d.bagTotal,{fs:16.5,h:30,minW:76,lit:true}),
  'style="opacity:0;transform-box:fill-box;transform-origin:center"');

 const rightCompare=CS.group('bagRight',
  '<rect x="'+rPanelX+'" y="22" width="'+rPanelW+'" height="256" rx="14" fill="#0d2233" fill-opacity=".62" stroke="#7ef4c8" stroke-opacity=".55" stroke-width="1.8"/>'+
  rightFence+bagsSvg+rightTotal,
  'style="opacity:0"');

 return CB.board(p)+crDefs(p)+singleView+leftCompare+rightCompare;
}

function applyCrState(L,s,stateName){
 const d=crNorm(s);
 const isCounted=stateName==='counted';
 const isBagged=stateName==='bagged';

 CS.opacity(L,'singleView',isBagged?0:1);
 CS.opacity(L,'exprScene',isCounted||isBagged?0:1);
 CS.opacity(L,'exprCounted',isCounted?1:0);CS.scale(L,'exprCounted','scale(1)');
 CS.opacity(L,'crateGlow',isCounted?1:0);
 CS.opacity(L,'prodBadge',isCounted?1:0);CS.scale(L,'prodBadge','scale(1)');
 CS.opacity(L,'looseBadge',isCounted?1:0);CS.scale(L,'looseBadge','scale(1)');
 CS.scale(L,'looseZone','scale(1)');
 for(let i=0;i<d.boxes;i++){if(CS.find(L,'crate'+i))CS.scale(L,'crate'+i,'scale(1)')}
 if(CS.find(L,'wrongCard')){CS.opacity(L,'wrongCard',isCounted?1:0);CS.scale(L,'wrongCard','scale(1)')}

 CS.opacity(L,'bagLeft',isBagged?1:0);
 CS.opacity(L,'bagRight',isBagged?1:0);
 CS.opacity(L,'bagFence',isBagged?1:0);CS.scale(L,'bagFence','scale(1)');
 CS.opacity(L,'bagTotal',isBagged?1:0);CS.scale(L,'bagTotal','scale(1)');
 for(let i=0;i<d.bagCount;i++){
  if(CS.find(L,'bag'+i)){CS.opacity(L,'bag'+i,isBagged?1:0);CS.scale(L,'bag'+i,'scale(1)')}
 }
}

const CR_COUNT_MS=5400,CR_BAGS_MS=5200;

function playCount(L,s){
 const d=crNorm(s),moves=[];
 // Phase 1 (0.06..0.44): crates light up and pulse one by one, prodBadge appears
 moves.push(CS.key(L,'crateGlow',cTimed([[0,{opacity:0}],[.06,{opacity:0}],[.14,{opacity:1}],[1,{opacity:1}]]),0,CR_COUNT_MS));
 for(let i=0;i<d.boxes;i++){
  const t0=0.12+(i/Math.max(1,d.boxes))*0.24;
  moves.push(CS.key(L,'crate'+i,cTimed([
   [0,{transform:'scale(1)'}],
   [t0,{transform:'scale(1)'}],
   [t0+0.05,{transform:'scale(1.09)'}],
   [t0+0.10,{transform:'scale(1)'}],
   [1,{transform:'scale(1)'}]
  ]),0,CR_COUNT_MS));
 }
 moves.push(CS.key(L,'prodBadge',cTimed([
  [0,{opacity:0,transform:'scale(0.85)'}],
  [.34,{opacity:0,transform:'scale(0.85)'}],
  [.44,{opacity:1,transform:'scale(1)'}],
  [1,{opacity:1,transform:'scale(1)'}]
 ]),0,CR_COUNT_MS));

 // Phase 2 (0.48..0.72): loose balls pulse and join, full expression + total locks in
 moves.push(CS.key(L,'looseZone',cTimed([
  [0,{transform:'scale(1)'}],
  [.48,{transform:'scale(1)'}],
  [.55,{transform:'scale(1.07)'}],
  [.62,{transform:'scale(1)'}],
  [1,{transform:'scale(1)'}]
 ]),0,CR_COUNT_MS));
 moves.push(CS.key(L,'looseBadge',cTimed([
  [0,{opacity:0,transform:'scale(0.85)'}],
  [.50,{opacity:0,transform:'scale(0.85)'}],
  [.60,{opacity:1,transform:'scale(1)'}],
  [1,{opacity:1,transform:'scale(1)'}]
 ]),0,CR_COUNT_MS));
 moves.push(CS.key(L,'exprScene',cTimed([[0,{opacity:1}],[.62,{opacity:1}],[.68,{opacity:0}],[1,{opacity:0}]]),0,CR_COUNT_MS));
 moves.push(CS.key(L,'exprCounted',cTimed([
  [0,{opacity:0,transform:'scale(0.92)'}],
  [.64,{opacity:0,transform:'scale(0.92)'}],
  [.72,{opacity:1,transform:'scale(1)'}],
  [1,{opacity:1,transform:'scale(1)'}]
 ]),0,CR_COUNT_MS));

 // Phase 3 (0.76..0.92): crossed-out wrong card appears if wrong > 0
 if(CS.find(L,'wrongCard')){
  moves.push(CS.key(L,'wrongCard',cTimed([
   [0,{opacity:0,transform:'scale(0.88)'}],
   [.76,{opacity:0,transform:'scale(0.88)'}],
   [.88,{opacity:1,transform:'scale(1)'}],
   [1,{opacity:1,transform:'scale(1)'}]
  ]),0,CR_COUNT_MS));
 }
 return moves;
}

function playBags(L,s){
 const d=crNorm(s),moves=[];
 // Transition from single scene to side-by-side comparison
 moves.push(CS.key(L,'singleView',cTimed([[0,{opacity:1}],[.08,{opacity:1}],[.20,{opacity:0}],[1,{opacity:0}]]),0,CR_BAGS_MS));
 moves.push(CS.key(L,'bagLeft',cTimed([[0,{opacity:0}],[.14,{opacity:0}],[.28,{opacity:1}],[1,{opacity:1}]]),0,CR_BAGS_MS));
 moves.push(CS.key(L,'bagRight',cTimed([[0,{opacity:0}],[.30,{opacity:0}],[.40,{opacity:1}],[1,{opacity:1}]]),0,CR_BAGS_MS));
 // Parentheses fence pops in on right
 moves.push(CS.key(L,'bagFence',cTimed([
  [0,{opacity:0,transform:'scale(0.82)'}],
  [.34,{opacity:0,transform:'scale(0.82)'}],
  [.44,{opacity:1,transform:'scale(1.08)'}],
  [.50,{opacity:1,transform:'scale(1)'}],
  [1,{opacity:1,transform:'scale(1)'}]
 ]),0,CR_BAGS_MS));
 // Bags pack themselves one by one
 for(let i=0;i<d.bagCount;i++){
  const t0=0.48+(i/Math.max(1,d.bagCount))*0.30;
  const t1=Math.min(0.86,t0+0.10);
  moves.push(CS.key(L,'bag'+i,cTimed([
   [0,{opacity:0,transform:'scale(0.75)'}],
   [t0,{opacity:0,transform:'scale(0.75)'}],
   [t1,{opacity:1,transform:'scale(1)'}],
   [1,{opacity:1,transform:'scale(1)'}]
  ]),0,CR_BAGS_MS));
 }
 // Total locks in on right
 moves.push(CS.key(L,'bagTotal',cTimed([
  [0,{opacity:0,transform:'scale(0.85)'}],
  [.82,{opacity:0,transform:'scale(0.85)'}],
  [.92,{opacity:1,transform:'scale(1)'}],
  [1,{opacity:1,transform:'scale(1)'}]
 ]),0,CR_BAGS_MS));
 return moves;
}

function drawCrCover(s){
 return CB.svg(drawCrBack(CP+'c',s));
}

scene('crates',{
 set:{loose:2,boxes:3,each:4,wrong:0},
 things:['boxes'],
 draw:(L,s)=>{
  const hasWrong=Number(s.wrong)>0;
  const box=hasWrong?[270,84,228,132]:[364,84,320,132];
  return L.full('<g stroke="none">'+drawCrBack(CP,s)+'</g>')+
   L.piece('boxes',CB.svg('<rect width="'+box[2]+'" height="'+box[3]+'" fill="none"/>','0 0 '+box[2]+' '+box[3]),box,{tap:'The boxes',also:'disabled'});
 },
 states:{
  scene:(L,s)=>applyCrState(L,s,'scene'),
  counted:(L,s)=>applyCrState(L,s,'counted'),
  bagged:(L,s)=>applyCrState(L,s,'bagged')
 },
 moves:{
  count:{from:'scene',to:'counted',ms:CR_COUNT_MS,play:(L,s)=>playCount(L,s)},
  bags:{from:'scene',to:'bagged',ms:CR_BAGS_MS,play:(L,s)=>playBags(L,s)}
 },
 cover:s=>drawCrCover(s)
});
