const BLB=mathsKit,BLS=scienceKit,BLP='bl-';


const _q=(L,sel)=>L&&L.one?L.one(sel):null;
const _put=(L,sel,props)=>{const e=_q(L,sel);if(!e)return;if('opacity' in props)e.style.opacity=props.opacity;if('transform' in props)e.style.transform=props.transform;};
const blEsc=v=>String(v??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');

// Inverse cubic-bezier so the engine's outer easing does not compress mid-motion timing.
const blEase=u=>{
 let a=0,b=1;
 const B3=(t,p,q)=>3*(1-t)*(1-t)*t*p+3*(1-t)*t*t*q+t*t*t;
 for(let i=0;i<28;i++){const m=(a+b)/2;B3(m,.4,.3)<u?a=m:b=m}
 return B3(a,0,1);
};
const blTimed=frames=>frames.map(([u,f])=>({...f,offset:u<=0?0:u>=1?1:blEase(u),easing:'ease-in-out'}));

function blIsNum(tok){
 const s=String(tok??'').trim().replace(/,/g,'');
 return s!==''&&/^[+-]?\d+(?:\.\d+)?$/.test(s);
}
function blNum(tok){
 const s=String(tok??'').trim().replace(/,/g,'');
 const v=parseFloat(s);
 return Number.isFinite(v)?v:0;
}

const BL_EPS=1e-6;
function blPositiveTrial(maxN){
 const base=Math.max(1,maxN);
 const v=base>=500?100:(base>=50?20:(base>=10?5:1));
 return v>=1000?v.toLocaleString('en-US'):String(v);
}
function blTotalsWithBox(leftKnown,rightKnown,boxSide,val){
 return {
  L:leftKnown+(boxSide==='left'?val:0),
  R:rightKnown+(boxSide==='right'?val:0)
 };
}
function blTorque(leftTot,rightTot,mag){
 const diff=rightTot-leftTot;
 if(Math.abs(diff)<=BL_EPS)return 0;
 return diff>0?mag:-mag;
}
function blNiceTrial(target,factor){
 if(target<=BL_EPS)return factor>1?'5':'';
 const raw=target*factor;
 if(target>=20){
  const step=target>=100?10:5;
  let v=Math.round(raw/step)*step;
  if(factor<1&&v>=target-BL_EPS)v=Math.max(0,target-step);
  if(factor>1&&v<=target+BL_EPS)v=target+step;
  return v>=1000?v.toLocaleString('en-US'):String(v);
 }
 const dec=target<1?2:1;
 const p=Math.pow(10,dec);
 let v=Math.round(raw*p)/p;
 if(factor<1&&v>=target-BL_EPS)v=Math.max(0,Math.round((target-1/p)*p)/p);
 if(factor>1&&v<=target+BL_EPS)v=Math.round((target+1/p)*p)/p;
 return String(v);
}

function blPanShift(deg,R){
 const rad=deg*Math.PI/180;
 const dxL=R*(1-Math.cos(rad));
 const dyL=-R*Math.sin(rad);
 const dxR=-R*(1-Math.cos(rad));
 const dyR=R*Math.sin(rad);
 return {
  L:'translate('+dxL.toFixed(2)+'px,'+dyL.toFixed(2)+'px)',
  R:'translate('+dxR.toFixed(2)+'px,'+dyR.toFixed(2)+'px)',
  dxL,dyL,dxR,dyR
 };
}

function blDefs(p){
 return '<defs>'+
  BLS.grad(p+'bg',[[0,'#112433'],[100,'#0a1721']],'x2="0" y2="1"')+
  BLS.grad(p+'beam',[[0,'#ffe39e'],[50,'#d79a44'],[100,'#8f5d1e']],'x2="0" y2="1"')+
  BLS.grad(p+'post',[[0,'#8bb1c5'],[50,'#4e7489'],[100,'#274152']],'x2="1" y2="0"')+
  BLS.grad(p+'pan',[[0,'#c6e2ee'],[50,'#7ba3b8'],[100,'#416375']],'x2="0" y2="1"')+
  BLS.grad(p+'wt',[[0,'#c6f5f9'],[45,'#5ec1d9'],[100,'#27789e']],'x2="0" y2="1"')+
  BLS.grad(p+'wtR',[[0,'#ffd9be'],[45,'#ee9164'],[100,'#bf5736']],'x2="0" y2="1"')+
  BLS.grad(p+'box',[[0,'#ffe7a8'],[45,'#f1b052'],[100,'#b86e22']],'x2="0" y2="1"')+
  BLS.grad(p+'cloth',[[0,'#3b647d'],[50,'#26475c'],[100,'#183040']],'x2="0" y2="1"')+
 '</defs>';
}

function blLayout(set){
 const left=Array.isArray(set.left)&&set.left.length?set.left.map(String):['180','x'];
 const right=Array.isArray(set.right)?set.right.map(String):[];
 const hasRight=right.length>0;
 const xVal=String(set.x??'').trim();
 const names=Array.isArray(set.names)&&set.names.length>=2?set.names.map(String):[];

 // Locate unknown box token (non-numeric token on left or right)
 let boxSide=null,boxIdx=-1,boxName1=names[0]||'x';
 left.forEach((t,i)=>{if(!blIsNum(t)&&boxSide===null){boxSide='left';boxIdx=i;if(!names.length)boxName1=t;}});
 right.forEach((t,i)=>{if(!blIsNum(t)&&boxSide===null){boxSide='right';boxIdx=i;if(!names.length)boxName1=t;}});
 const boxName2=names[1]||boxName1;

 // Proportional weight sizing across all numeric values present
 const allNums=[...left,...right].filter(blIsNum).map(blNum);
 if(xVal&&blIsNum(xVal))allNums.push(blNum(xVal));
 const maxN=Math.max(1,...allNums);

 // Compute known sums and signed torque directly from actual visible left/right totals
 const sumKnown=arr=>arr.reduce((acc,t)=>acc+(blIsNum(t)?blNum(t):0),0);
 const leftKnown=sumKnown(left);
 const rightKnown=sumKnown(right);
 const xNum=xVal&&blIsNum(xVal)?blNum(xVal):Math.abs(rightKnown-leftKnown);

 // Positive angle = right side heavier (right pan down); Negative angle = left side heavier (left pan down)
 const tInit=blTotalsWithBox(leftKnown,rightKnown,boxSide,0);
 const tiltDeg=blTorque(tInit.L,tInit.R,10);
 const tFinal=blTotalsWithBox(leftKnown,rightKnown,boxSide,xNum);
 const finalDeg=blTorque(tFinal.L,tFinal.R,10);

 // Fill animation trials: skip impossible smaller/negative trial when x === 0
 const hasSmallTrial=xNum>BL_EPS;
 const smallStr=hasSmallTrial&&xVal?blNiceTrial(xNum,0.52):'';
 const bigStr=hasSmallTrial?(xVal?blNiceTrial(xNum,1.48):''):blPositiveTrial(maxN);
 const tSmall=blTotalsWithBox(leftKnown,rightKnown,boxSide,smallStr?blNum(smallStr):0);
 const tBig=blTotalsWithBox(leftKnown,rightKnown,boxSide,bigStr?blNum(bigStr):0);
 const smallDeg=hasSmallTrial?blTorque(tSmall.L,tSmall.R,4.5):tiltDeg;
 const bigDeg=blTorque(tBig.L,tBig.R,hasSmallTrial?5.5:6.5);

 const R=140,pivotX=280,pivotY=132,panY=196;
 return {
  left,right,hasRight,xVal,names,boxSide,boxIdx,boxName1,boxName2,
  xNum,tiltDeg,finalDeg,hasSmallTrial,smallStr,bigStr,smallDeg,bigDeg,maxN,
  R,pivotX,pivotY,panY,leftX:pivotX-R,rightX:pivotX+R
 };
}

function blBlockMetrics(tokens,maxN,panW){
 const n=tokens.length;
 const gap=8;
 const maxEach=Math.floor((panW-gap*(n-1))/Math.max(1,n));
 return tokens.map(tok=>{
  const isBox=!blIsNum(tok);
  const v=isBox?maxN*0.65:blNum(tok);
  const ratio=maxN>0?Math.max(0.25,Math.min(1,Math.sqrt(Math.max(0,v)/maxN))):0.6;
  const fs=tok.length>=5?21:22;
  const minTextW=Math.max(48,tok.length*fs*0.58+16);
  const w=Math.min(maxEach,Math.max(minTextW,54+ratio*34));
  const h=isBox?52:Math.round(36+ratio*20);
  return {tok,isBox,w,h,fs};
 });
}

function blDrawPanWeights(cx,panY,tokens,side,d,p,opts={}){
 const panW=168;
 const items=blBlockMetrics(tokens,d.maxN,panW);
 const gap=8;
 const totalW=items.reduce((s,it)=>s+it.w,0)+gap*Math.max(0,items.length-1);
 let curX=cx-totalW/2;
 const wtGrad=side==='left'?p+'wt':p+'wtR';
 let svg='';
 let boxCenter=null;

 items.forEach((it,idx)=>{
  const bx=curX;
  const by=panY-it.h-4;
  curX+=it.w+gap;
  if(it.isBox){
   boxCenter={x:bx+it.w/2,y:by+it.h/2,w:it.w,h:it.h};
   const showVal=opts.boxMode==='val'&&d.xVal;
   const lbl=opts.boxMode==='name2'?d.boxName2:(showVal?d.xVal:d.boxName1);
   const fs=lbl.length>=5?21:23;
   if(opts.interactive){
    svg+='<g id="balBoxWrap">'+
     '<rect x="'+bx.toFixed(1)+'" y="'+by.toFixed(1)+'" width="'+it.w.toFixed(1)+'" height="'+it.h+'" rx="9" fill="url(#'+p+'box)" stroke="#10222f" stroke-width="2.4"/>'+
     '<rect x="'+(bx+3).toFixed(1)+'" y="'+(by+3).toFixed(1)+'" width="'+(it.w-6).toFixed(1)+'" height="9" rx="3" fill="#fff6d8" opacity="0.35"/>'+
     '<g id="balBoxLblName1"><text x="'+(bx+it.w/2).toFixed(1)+'" y="'+(by+it.h/2+8).toFixed(1)+'" text-anchor="middle" font-size="24" font-weight="900" fill="#132533">'+blEsc(d.boxName1)+'</text></g>'+
     '<g id="balBoxLblName2"><text x="'+(bx+it.w/2).toFixed(1)+'" y="'+(by+it.h/2+8).toFixed(1)+'" text-anchor="middle" font-size="24" font-weight="900" fill="#132533">'+blEsc(d.boxName2)+'</text></g>'+
     '<g id="balBoxLblVal"><text x="'+(bx+it.w/2).toFixed(1)+'" y="'+(by+it.h/2+8).toFixed(1)+'" text-anchor="middle" font-size="'+fs+'" font-weight="900" fill="#132533">'+blEsc(d.xVal||d.boxName1)+'</text></g>'+
     '<g id="balBoxLblSmall"><text x="'+(bx+it.w/2).toFixed(1)+'" y="'+(by+it.h/2+8).toFixed(1)+'" text-anchor="middle" font-size="21" font-weight="900" fill="#9c2c1c">'+blEsc(d.smallStr)+'</text></g>'+
     '<g id="balBoxLblBig"><text x="'+(bx+it.w/2).toFixed(1)+'" y="'+(by+it.h/2+8).toFixed(1)+'" text-anchor="middle" font-size="21" font-weight="900" fill="#9c2c1c">'+blEsc(d.bigStr)+'</text></g>'+
    '</g>';
   }else{
    svg+='<g>'+
     '<rect x="'+bx.toFixed(1)+'" y="'+by.toFixed(1)+'" width="'+it.w.toFixed(1)+'" height="'+it.h+'" rx="9" fill="url(#'+p+'box)" stroke="#10222f" stroke-width="2.4"/>'+
     '<text x="'+(bx+it.w/2).toFixed(1)+'" y="'+(by+it.h/2+8).toFixed(1)+'" text-anchor="middle" font-size="'+fs+'" font-weight="900" fill="#132533">'+blEsc(lbl)+'</text>'+
    '</g>';
   }
  }else{
   svg+='<g>'+
    '<rect x="'+bx.toFixed(1)+'" y="'+by.toFixed(1)+'" width="'+it.w.toFixed(1)+'" height="'+it.h+'" rx="8" fill="url(#'+wtGrad+')" stroke="#10222f" stroke-width="2.2"/>'+
    '<rect x="'+(bx+3).toFixed(1)+'" y="'+(by+3).toFixed(1)+'" width="'+(it.w-6).toFixed(1)+'" height="6" rx="2" fill="#ffffff" opacity="0.28"/>'+
    '<text x="'+(bx+it.w/2).toFixed(1)+'" y="'+(by+it.h/2+it.fs*0.36).toFixed(1)+'" text-anchor="middle" font-size="'+it.fs+'" font-weight="800" fill="#0d202d">'+blEsc(it.tok)+'</text>'+
   '</g>';
  }
 });
 return {svg,boxCenter};
}

function blDrawPan(cx,pivotY,panY,p){
 // Hanging chains + curved balance dish
 return '<g>'+
  '<line x1="'+cx+'" y1="'+pivotY+'" x2="'+(cx-72)+'" y2="'+panY+'" stroke="#8cb2c6" stroke-width="2.2"/>'+
  '<line x1="'+cx+'" y1="'+pivotY+'" x2="'+(cx+72)+'" y2="'+panY+'" stroke="#8cb2c6" stroke-width="2.2"/>'+
  '<path d="M'+(cx-84)+' '+panY+' L'+(cx+84)+' '+panY+' Q'+(cx+72)+' '+(panY+15)+' '+cx+' '+(panY+15)+' Q'+(cx-72)+' '+(panY+15)+' '+(cx-84)+' '+panY+' Z" fill="url(#'+p+'pan)" stroke="#10222f" stroke-width="2"/>'+
 '</g>';
}

function blDrawEqPill(text,cx,cy,opts={}){
 const fs=opts.fs||(text.length>22?21:22);
 const w=Math.max(120,Math.min(532,text.length*fs*0.56+30));
 const h=38;
 const x=Math.max(14,Math.min(546-w,cx-w/2));
 const y=cy-h/2;
 const stroke=opts.stroke||'#5c8399';
 const fill=opts.fill||'#0d202d';
 const col=opts.color||'#eef8ff';
 return '<g>'+
  '<rect x="'+x.toFixed(1)+'" y="'+y.toFixed(1)+'" width="'+w.toFixed(1)+'" height="'+h+'" rx="11" fill="'+fill+'" stroke="'+stroke+'" stroke-width="2.2"/>'+
  '<text x="'+(x+w/2).toFixed(1)+'" y="'+(y+h/2+fs*0.35).toFixed(1)+'" text-anchor="middle" font-size="'+fs+'" font-weight="800" fill="'+col+'">'+blEsc(text)+'</text>'+
 '</g>';
}

function blExprText(arr,boxSub){
 return arr.map(t=>(!blIsNum(t)&&boxSub)?boxSub:t).join(' + ');
}

function blDrawCloth(p){
 // Draped cloth completely concealing the balance beam, fulcrum, and pans
 return '<g>'+
  '<path d="M46 66 Q160 54 280 50 Q400 54 514 66 L526 226 Q468 238 410 225 Q345 239 280 226 Q215 239 150 225 Q92 238 34 226 Z" fill="url(#'+p+'cloth)" stroke="#8ab2c9" stroke-width="2.4"/>'+
  '<path d="M126 62 Q132 145 120 224" fill="none" stroke="#537f99" stroke-width="2" opacity="0.55"/>'+
  '<path d="M210 55 Q204 140 212 225" fill="none" stroke="#537f99" stroke-width="2" opacity="0.55"/>'+
  '<path d="M350 55 Q356 140 348 225" fill="none" stroke="#537f99" stroke-width="2" opacity="0.55"/>'+
  '<path d="M434 62 Q428 145 440 224" fill="none" stroke="#537f99" stroke-width="2" opacity="0.55"/>'+
  '<path d="M52 216 Q165 228 280 216 Q395 228 508 216" fill="none" stroke="#a6cde2" stroke-width="1.8" stroke-dasharray="6 5" opacity="0.65"/>'+
 '</g>';
}

function blStatic(set,mode,p){
 const d=blLayout(set);
 const bg='<rect width="560" height="300" fill="url(#'+p+'bg)"/>';
 if(mode==='alone'){
  const wts=blDrawPanWeights(280,196,d.left,'left',d,p,{boxMode:'name1'});
  const line='<line x1="120" y1="196" x2="440" y2="196" stroke="#4f758b" stroke-width="4" stroke-linecap="round"/>';
  const eq=blDrawEqPill(blExprText(d.left),280,268,{stroke:'#63c4db',color:'#e7fbff'});
  return blDefs(p)+bg+line+wts.svg+eq;
 }
 const deg=(mode==='tilted')?d.tiltDeg:(mode==='level'?d.finalDeg:0);
 const sh=blPanShift(deg,d.R);
 const bm=mode==='renamed'?'name2':(mode==='tilted'?'name1':'val');
 const leftW=blDrawPanWeights(d.leftX,d.panY,d.left,'left',d,p,{boxMode:bm});
 const rightW=d.hasRight?blDrawPanWeights(d.rightX,d.panY,d.right,'right',d,p,{boxMode:bm}):{svg:''};
 const ped=
  '<rect x="218" y="220" width="124" height="14" rx="6" fill="url(#'+p+'post)" stroke="#10222f" stroke-width="2"/>'+
  '<rect x="272" y="132" width="16" height="90" rx="5" fill="url(#'+p+'post)" stroke="#10222f" stroke-width="2"/>'+
  '<circle cx="280" cy="84" r="6" fill="'+(deg===0&&mode!=='covered'&&mode!=='tilted'?'#7ef4c8':'#456478')+'" stroke="#0d202d" stroke-width="2"/>';
 const beam=
  '<g transform="translate('+d.pivotX+','+d.pivotY+') rotate('+deg+')">'+
   '<rect x="'+(-d.R-6)+'" y="-6" width="'+(2*d.R+12)+'" height="12" rx="6" fill="url(#'+p+'beam)" stroke="#10222f" stroke-width="2"/>'+
   '<polygon points="-5,-6 5,-6 0,-42" fill="#ffe7a8" stroke="#10222f" stroke-width="1.5"/>'+
   '<circle cx="0" cy="0" r="9" fill="#ffe7a8" stroke="#10222f" stroke-width="2"/>'+
   '<circle cx="'+(-d.R)+'" cy="0" r="5" fill="#fff6d8" stroke="#10222f" stroke-width="1.6"/>'+
   '<circle cx="'+d.R+'" cy="0" r="5" fill="#fff6d8" stroke="#10222f" stroke-width="1.6"/>'+
  '</g>';
 const panL='<g transform="translate('+sh.dxL.toFixed(2)+','+sh.dyL.toFixed(2)+')">'+blDrawPan(d.leftX,d.pivotY,d.panY,p)+leftW.svg+'</g>';
 const panR=d.hasRight?'<g transform="translate('+sh.dxR.toFixed(2)+','+sh.dyR.toFixed(2)+')">'+blDrawPan(d.rightX,d.pivotY,d.panY,p)+rightW.svg+'</g>':'';
 const cloth=mode==='covered'?blDrawCloth(p):'';
 const boxSub=mode==='renamed'?d.boxName2:(mode==='level'&&d.xVal?d.xVal:null);
 const eqTxt=blExprText(d.left,boxSub)+(d.hasRight?' = '+blExprText(d.right,boxSub):'');
 const eqCol=(mode==='level'||mode==='renamed')?'#7ef4c8':'#8ab2c9';
 return blDefs(p)+bg+ped+panL+panR+beam+cloth+blDrawEqPill(eqTxt,280,268,{stroke:eqCol});
}

scene('balance',{
 set:{left:['180','x'],right:['275'],x:'',names:[]},
 things:['box'],
 draw:(L,set)=>{
  const d=blLayout(set);
  const p=BLP;
  const leftW=blDrawPanWeights(d.leftX,d.panY,d.left,'left',d,p,{interactive:d.boxSide==='left'});
  const rightW=d.hasRight?blDrawPanWeights(d.rightX,d.panY,d.right,'right',d,p,{interactive:d.boxSide==='right'}):{svg:'',boxCenter:null};
  const aloneW=blDrawPanWeights(280,196,d.left,'left',d,p,{boxMode:'name1'});
  const bc=leftW.boxCenter||rightW.boxCenter||{x:d.leftX,y:d.panY-30,w:68,h:52};
  const tiltedShift=blPanShift(d.tiltDeg,d.R);
  const bdx=d.boxSide==='right'?tiltedShift.dxR:tiltedShift.dxL;
  const bdy=d.boxSide==='right'?tiltedShift.dyR:tiltedShift.dyL;
  const tapW=Math.max(88,bc.w+24),tapH=Math.max(88,bc.h+24);
  const tapX=Math.max(tapW/2+4,Math.min(556-tapW/2,bc.x+bdx));
  const tapY=Math.max(4,Math.min(296-tapH,bc.y+bdy-tapH/2));

  // Falling trial tokens above the box (for fill animation)
  const dropCx=bc.x,dropCy=bc.y-88;
  const makeDrop=(id,txt,col)=>
   '<g id="'+id+'">'+
    '<rect x="'+(dropCx-36).toFixed(1)+'" y="'+(dropCy-18).toFixed(1)+'" width="72" height="36" rx="9" fill="#0d202d" stroke="'+col+'" stroke-width="2.4"/>'+
    '<text x="'+dropCx.toFixed(1)+'" y="'+(dropCy+7).toFixed(1)+'" text-anchor="middle" font-size="21" font-weight="800" fill="'+col+'">'+blEsc(txt)+'</text>'+
   '</g>';

  const eqTilted=blExprText(d.left)+(d.hasRight?' = '+blExprText(d.right):'');
  const eqLevel=blExprText(d.left,d.xVal||null)+(d.hasRight?' = '+blExprText(d.right,d.xVal||null):'');
  const eqRenamed=blExprText(d.left,d.boxName2)+(d.hasRight?' = '+blExprText(d.right,d.boxName2):'');
  const eqAlone=blExprText(d.left);

  const tapSvg=BLB.svg(
   '<rect x="6" y="6" width="'+(tapW-12).toFixed(1)+'" height="'+(tapH-12).toFixed(1)+'" rx="12" fill="none" stroke="#7ef4c8" stroke-width="3" stroke-dasharray="7 5"/>',
   '0 0 '+tapW.toFixed(1)+' '+tapH.toFixed(1)
  );

  return L.full(
    blDefs(p)+
    '<rect width="560" height="300" fill="url(#'+p+'bg)"/>'+
    // Alone expression view (centered left weights on tabletop, no beam)
    '<g id="balAloneStage">'+
     '<line x1="120" y1="196" x2="440" y2="196" stroke="#4f758b" stroke-width="4" stroke-linecap="round"/>'+
     aloneW.svg+
    '</g>'+
    // Balance apparatus
    '<g id="balPedestal">'+
     '<rect x="218" y="220" width="124" height="14" rx="6" fill="url(#'+p+'post)" stroke="#10222f" stroke-width="2"/>'+
     '<rect x="272" y="132" width="16" height="90" rx="5" fill="url(#'+p+'post)" stroke="#10222f" stroke-width="2"/>'+
     '<circle cx="280" cy="84" r="6" fill="#456478" stroke="#0d202d" stroke-width="2"/>'+
     '<circle id="balLevelDot" cx="280" cy="84" r="7" fill="#7ef4c8" stroke="#0d202d" stroke-width="2"/>'+
    '</g>'+
    '<g id="balPanL">'+blDrawPan(d.leftX,d.pivotY,d.panY,p)+leftW.svg+'</g>'+
    '<g id="balPanR">'+(d.hasRight?blDrawPan(d.rightX,d.pivotY,d.panY,p)+rightW.svg:'')+'</g>'+
    '<g id="balBeamWrap" transform="translate('+d.pivotX+','+d.pivotY+')">'+
     '<g id="balBeam">'+
      '<rect x="'+(-d.R-6)+'" y="-6" width="'+(2*d.R+12)+'" height="12" rx="6" fill="url(#'+p+'beam)" stroke="#10222f" stroke-width="2"/>'+
      '<polygon points="-5,-6 5,-6 0,-42" fill="#ffe7a8" stroke="#10222f" stroke-width="1.5"/>'+
      '<circle cx="0" cy="0" r="9" fill="#ffe7a8" stroke="#10222f" stroke-width="2"/>'+
      '<circle cx="'+(-d.R)+'" cy="0" r="5" fill="#fff6d8" stroke="#10222f" stroke-width="1.6"/>'+
      '<circle cx="'+d.R+'" cy="0" r="5" fill="#fff6d8" stroke="#10222f" stroke-width="1.6"/>'+
     '</g>'+
    '</g>'+
    // Dropping trial badges for fill
    makeDrop('balDropSmall',d.smallStr,'#ff8c6b')+
    makeDrop('balDropBig',d.bigStr,'#ff8c6b')+
    makeDrop('balDropRight',d.xVal||d.boxName1,'#7ef4c8')+
    // Cloth cover for covered/weigh
    '<g id="balCloth">'+blDrawCloth(p)+'</g>'+
    // Bottom equation / expression pills
    '<g id="balEqAlone">'+blDrawEqPill(eqAlone,280,268,{stroke:'#63c4db',color:'#e7fbff'})+'</g>'+
    '<g id="balEqTilted">'+blDrawEqPill(eqTilted,280,268,{stroke:'#7b9eb3',color:'#dceef7'})+'</g>'+
    '<g id="balEqLevel">'+blDrawEqPill(eqLevel,280,268,{stroke:'#7ef4c8',color:'#ffffff'})+'</g>'+
    '<g id="balEqRenamed">'+blDrawEqPill(eqRenamed,280,268,{stroke:'#7ef4c8',color:'#ffffff'})+'</g>'
   )+
   L.piece('box',tapSvg,[tapX,tapY,tapW,tapH],{tap:'The box',also:'disabled'});
 },
 states:{
  alone:(L)=>{
   _put(L,'#balAloneStage',{opacity:1,transform:'none'});
   _put(L,'#balPedestal',{opacity:0,transform:'none'});
   _put(L,'#balPanL',{opacity:0,transform:'none'});
   _put(L,'#balPanR',{opacity:0,transform:'none'});
   _put(L,'#balBeamWrap',{opacity:0});
   _put(L,'#balBeam',{transform:'rotate(0deg)'});
   _put(L,'#balLevelDot',{opacity:0});
   _put(L,'#balCloth',{opacity:0,transform:'none'});
   _put(L,'#balDropSmall',{opacity:0,transform:'none'});
   _put(L,'#balDropBig',{opacity:0,transform:'none'});
   _put(L,'#balDropRight',{opacity:0,transform:'none'});
   _put(L,'#balEqAlone',{opacity:1,transform:'none'});
   _put(L,'#balEqTilted',{opacity:0,transform:'none'});
   _put(L,'#balEqLevel',{opacity:0,transform:'none'});
   _put(L,'#balEqRenamed',{opacity:0,transform:'none'});
  },
  tilted:(L,set)=>{
   const d=blLayout(set);
   const sh=blPanShift(d.tiltDeg,d.R);
   _put(L,'#balAloneStage',{opacity:0,transform:'none'});
   _put(L,'#balPedestal',{opacity:1,transform:'none'});
   _put(L,'#balPanL',{opacity:1,transform:sh.L});
   _put(L,'#balPanR',{opacity:d.hasRight?1:0,transform:sh.R});
   _put(L,'#balBeamWrap',{opacity:1});
   _put(L,'#balBeam',{transform:'rotate('+d.tiltDeg+'deg)'});
   _put(L,'#balLevelDot',{opacity:0});
   _put(L,'#balCloth',{opacity:0,transform:'none'});
   _put(L,'#balDropSmall',{opacity:0,transform:'none'});
   _put(L,'#balDropBig',{opacity:0,transform:'none'});
   _put(L,'#balDropRight',{opacity:0,transform:'none'});
   if(_q(L,'#balBoxLblName1')){
    _put(L,'#balBoxLblName1',{opacity:1,transform:'none'});
    _put(L,'#balBoxLblName2',{opacity:0,transform:'none'});
    _put(L,'#balBoxLblVal',{opacity:0,transform:'none'});
    _put(L,'#balBoxLblSmall',{opacity:0,transform:'none'});
    _put(L,'#balBoxLblBig',{opacity:0,transform:'none'});
   }
   _put(L,'#balEqAlone',{opacity:0,transform:'none'});
   _put(L,'#balEqTilted',{opacity:1,transform:'none'});
   _put(L,'#balEqLevel',{opacity:0,transform:'none'});
   _put(L,'#balEqRenamed',{opacity:0,transform:'none'});
  },
  level:(L,set)=>{
   const d=blLayout(set);
   _put(L,'#balAloneStage',{opacity:0,transform:'none'});
   _put(L,'#balPedestal',{opacity:1,transform:'none'});
   _put(L,'#balPanL',{opacity:1,transform:'translate(0px,0px)'});
   _put(L,'#balPanR',{opacity:d.hasRight?1:0,transform:'translate(0px,0px)'});
   _put(L,'#balBeamWrap',{opacity:1});
   _put(L,'#balBeam',{transform:'rotate(0deg)'});
   _put(L,'#balLevelDot',{opacity:1});
   _put(L,'#balCloth',{opacity:0,transform:'none'});
   _put(L,'#balDropSmall',{opacity:0,transform:'none'});
   _put(L,'#balDropBig',{opacity:0,transform:'none'});
   _put(L,'#balDropRight',{opacity:0,transform:'none'});
   if(_q(L,'#balBoxLblName1')){
    const showV=!!d.xVal;
    _put(L,'#balBoxLblName1',{opacity:showV?0:1,transform:'none'});
    _put(L,'#balBoxLblName2',{opacity:0,transform:'none'});
    _put(L,'#balBoxLblVal',{opacity:showV?1:0,transform:'none'});
    _put(L,'#balBoxLblSmall',{opacity:0,transform:'none'});
    _put(L,'#balBoxLblBig',{opacity:0,transform:'none'});
   }
   _put(L,'#balEqAlone',{opacity:0,transform:'none'});
   _put(L,'#balEqTilted',{opacity:0,transform:'none'});
   _put(L,'#balEqLevel',{opacity:1,transform:'none'});
   _put(L,'#balEqRenamed',{opacity:0,transform:'none'});
  },
  covered:(L,set)=>{
   const d=blLayout(set);
   _put(L,'#balAloneStage',{opacity:0,transform:'none'});
   _put(L,'#balPedestal',{opacity:1,transform:'none'});
   _put(L,'#balPanL',{opacity:1,transform:'translate(0px,0px)'});
   _put(L,'#balPanR',{opacity:d.hasRight?1:0,transform:'translate(0px,0px)'});
   _put(L,'#balBeamWrap',{opacity:1});
   _put(L,'#balBeam',{transform:'rotate(0deg)'});
   _put(L,'#balLevelDot',{opacity:0});
   _put(L,'#balCloth',{opacity:1,transform:'none'});
   _put(L,'#balDropSmall',{opacity:0,transform:'none'});
   _put(L,'#balDropBig',{opacity:0,transform:'none'});
   _put(L,'#balDropRight',{opacity:0,transform:'none'});
   if(_q(L,'#balBoxLblName1')){
    const showV=!!d.xVal;
    _put(L,'#balBoxLblName1',{opacity:showV?0:1,transform:'none'});
    _put(L,'#balBoxLblName2',{opacity:0,transform:'none'});
    _put(L,'#balBoxLblVal',{opacity:showV?1:0,transform:'none'});
    _put(L,'#balBoxLblSmall',{opacity:0,transform:'none'});
    _put(L,'#balBoxLblBig',{opacity:0,transform:'none'});
   }
   _put(L,'#balEqAlone',{opacity:0,transform:'none'});
   _put(L,'#balEqTilted',{opacity:1,transform:'none'});
   _put(L,'#balEqLevel',{opacity:0,transform:'none'});
   _put(L,'#balEqRenamed',{opacity:0,transform:'none'});
  },
  renamed:(L,set)=>{
   const d=blLayout(set);
   _put(L,'#balAloneStage',{opacity:0,transform:'none'});
   _put(L,'#balPedestal',{opacity:1,transform:'none'});
   _put(L,'#balPanL',{opacity:1,transform:'translate(0px,0px)'});
   _put(L,'#balPanR',{opacity:d.hasRight?1:0,transform:'translate(0px,0px)'});
   _put(L,'#balBeamWrap',{opacity:1});
   _put(L,'#balBeam',{transform:'rotate(0deg)'});
   _put(L,'#balLevelDot',{opacity:1});
   _put(L,'#balCloth',{opacity:0,transform:'none'});
   _put(L,'#balDropSmall',{opacity:0,transform:'none'});
   _put(L,'#balDropBig',{opacity:0,transform:'none'});
   _put(L,'#balDropRight',{opacity:0,transform:'none'});
   if(_q(L,'#balBoxLblName1')){
    _put(L,'#balBoxLblName1',{opacity:0,transform:'none'});
    _put(L,'#balBoxLblName2',{opacity:1,transform:'none'});
    _put(L,'#balBoxLblVal',{opacity:0,transform:'none'});
    _put(L,'#balBoxLblSmall',{opacity:0,transform:'none'});
    _put(L,'#balBoxLblBig',{opacity:0,transform:'none'});
   }
   _put(L,'#balEqAlone',{opacity:0,transform:'none'});
   _put(L,'#balEqTilted',{opacity:0,transform:'none'});
   _put(L,'#balEqLevel',{opacity:0,transform:'none'});
   _put(L,'#balEqRenamed',{opacity:1,transform:'none'});
  }
 },
 moves:{
  fill:{
   from:'tilted',to:'level',ms:4800,
   play:(L,set)=>{
    const d=blLayout(set);
    const s0=blPanShift(d.tiltDeg,d.R);
    const s1=blPanShift(d.smallDeg,d.R);
    const s2=blPanShift(d.bigDeg,d.R);
    const s3=blPanShift(d.finalDeg,d.R);
    if(!d.hasSmallTrial){
     // Zero solution: already level at outset; show one above-zero wrong trial tipping the box pan, then restore 0 to exact level.
     const anims=[
      [_q(L,'#balBeam'),blTimed([
       [0,{transform:'rotate('+d.tiltDeg+'deg)'}],
       [0.20,{transform:'rotate('+d.tiltDeg+'deg)'}],
       [0.34,{transform:'rotate('+d.bigDeg+'deg)'}],
       [0.50,{transform:'rotate('+d.bigDeg+'deg)'}],
       [0.62,{transform:'rotate('+d.tiltDeg+'deg)'}],
       [0.80,{transform:'rotate('+d.finalDeg+'deg)'}],
       [1,{transform:'rotate('+d.finalDeg+'deg)'}]
      ]),0,4800],
      [_q(L,'#balPanL'),blTimed([
       [0,{transform:s0.L}],
       [0.20,{transform:s0.L}],
       [0.34,{transform:s2.L}],
       [0.50,{transform:s2.L}],
       [0.62,{transform:s0.L}],
       [0.80,{transform:s3.L}],
       [1,{transform:s3.L}]
      ]),0,4800],
      [_q(L,'#balPanR'),blTimed([
       [0,{transform:s0.R}],
       [0.20,{transform:s0.R}],
       [0.34,{transform:s2.R}],
       [0.50,{transform:s2.R}],
       [0.62,{transform:s0.R}],
       [0.80,{transform:s3.R}],
       [1,{transform:s3.R}]
      ]),0,4800],
      [_q(L,'#balDropSmall'),blTimed([
       [0,{opacity:0,transform:'translate(0px,-16px)'}],
       [1,{opacity:0,transform:'translate(0px,-16px)'}]
      ]),0,4800],
      [_q(L,'#balDropBig'),blTimed([
       [0,{opacity:0,transform:'translate(0px,-16px)'}],
       [0.08,{opacity:0,transform:'translate(0px,-16px)'}],
       [0.12,{opacity:1,transform:'translate(0px,-10px)'}],
       [0.22,{opacity:1,transform:'translate(0px,56px)'}],
       [0.26,{opacity:0,transform:'translate(0px,74px)'}],
       [1,{opacity:0,transform:'translate(0px,74px)'}]
      ]),0,4800],
      [_q(L,'#balDropRight'),blTimed([
       [0,{opacity:0,transform:'translate(0px,-16px)'}],
       [0.62,{opacity:0,transform:'translate(0px,-16px)'}],
       [0.66,{opacity:1,transform:'translate(0px,-10px)'}],
       [0.76,{opacity:1,transform:'translate(0px,56px)'}],
       [0.80,{opacity:0,transform:'translate(0px,74px)'}],
       [1,{opacity:0,transform:'translate(0px,74px)'}]
      ]),0,4800],
      [_q(L,'#balLevelDot'),blTimed([
       [0,{opacity:0}],
       [0.80,{opacity:0}],
       [0.90,{opacity:1}],
       [1,{opacity:1}]
      ]),0,4800],
      [_q(L,'#balEqTilted'),blTimed([
       [0,{opacity:1}],
       [0.78,{opacity:1}],
       [0.86,{opacity:0}],
       [1,{opacity:0}]
      ]),0,4800],
      [_q(L,'#balEqLevel'),blTimed([
       [0,{opacity:0}],
       [0.78,{opacity:0}],
       [0.86,{opacity:1}],
       [1,{opacity:1}]
      ]),0,4800]
     ];
     if(_q(L,'#balBoxLblName1')){
      anims.push(
       [_q(L,'#balBoxLblName1'),blTimed([
        [0,{opacity:1}],
        [0.20,{opacity:1}],
        [0.24,{opacity:0}],
        [0.50,{opacity:0}],
        [0.54,{opacity:1}],
        [0.74,{opacity:1}],
        [0.80,{opacity:d.xVal?0:1}],
        [1,{opacity:d.xVal?0:1}]
       ]),0,4800],
       [_q(L,'#balBoxLblSmall'),blTimed([
        [0,{opacity:0}],
        [1,{opacity:0}]
       ]),0,4800],
       [_q(L,'#balBoxLblBig'),blTimed([
        [0,{opacity:0}],
        [0.20,{opacity:0}],
        [0.24,{opacity:1}],
        [0.50,{opacity:1}],
        [0.54,{opacity:0}],
        [1,{opacity:0}]
       ]),0,4800],
       [_q(L,'#balBoxLblVal'),blTimed([
        [0,{opacity:0}],
        [0.74,{opacity:0}],
        [0.80,{opacity:d.xVal?1:0}],
        [1,{opacity:d.xVal?1:0}]
       ]),0,4800]
      );
     }
     return anims;
    }
    const anims=[
     // Beam swings: tilted -> small trial (not enough) -> big trial (too much) -> level
     [_q(L,'#balBeam'),blTimed([
      [0,{transform:'rotate('+d.tiltDeg+'deg)'}],
      [0.12,{transform:'rotate('+d.tiltDeg+'deg)'}],
      [0.24,{transform:'rotate('+d.smallDeg+'deg)'}],
      [0.34,{transform:'rotate('+d.smallDeg+'deg)'}],
      [0.44,{transform:'rotate('+d.tiltDeg+'deg)'}],
      [0.56,{transform:'rotate('+d.bigDeg+'deg)'}],
      [0.66,{transform:'rotate('+d.bigDeg+'deg)'}],
      [0.74,{transform:'rotate('+d.tiltDeg+'deg)'}],
      [0.86,{transform:'rotate('+d.finalDeg+'deg)'}],
      [1,{transform:'rotate('+d.finalDeg+'deg)'}]
     ]),0,4800],
     [_q(L,'#balPanL'),blTimed([
      [0,{transform:s0.L}],
      [0.12,{transform:s0.L}],
      [0.24,{transform:s1.L}],
      [0.34,{transform:s1.L}],
      [0.44,{transform:s0.L}],
      [0.56,{transform:s2.L}],
      [0.66,{transform:s2.L}],
      [0.74,{transform:s0.L}],
      [0.86,{transform:s3.L}],
      [1,{transform:s3.L}]
     ]),0,4800],
     [_q(L,'#balPanR'),blTimed([
      [0,{transform:s0.R}],
      [0.12,{transform:s0.R}],
      [0.24,{transform:s1.R}],
      [0.34,{transform:s1.R}],
      [0.44,{transform:s0.R}],
      [0.56,{transform:s2.R}],
      [0.66,{transform:s2.R}],
      [0.74,{transform:s0.R}],
      [0.86,{transform:s3.R}],
      [1,{transform:s3.R}]
     ]),0,4800],
     // Dropping trial 1 (too small)
     [_q(L,'#balDropSmall'),blTimed([
      [0,{opacity:0,transform:'translate(0px,-16px)'}],
      [0.04,{opacity:1,transform:'translate(0px,-10px)'}],
      [0.14,{opacity:1,transform:'translate(0px,56px)'}],
      [0.18,{opacity:0,transform:'translate(0px,74px)'}],
      [1,{opacity:0,transform:'translate(0px,74px)'}]
     ]),0,4800],
     // Dropping trial 2 (too big)
     [_q(L,'#balDropBig'),blTimed([
      [0,{opacity:0,transform:'translate(0px,-16px)'}],
      [0.38,{opacity:0,transform:'translate(0px,-16px)'}],
      [0.42,{opacity:1,transform:'translate(0px,-10px)'}],
      [0.50,{opacity:1,transform:'translate(0px,56px)'}],
      [0.54,{opacity:0,transform:'translate(0px,74px)'}],
      [1,{opacity:0,transform:'translate(0px,74px)'}]
     ]),0,4800],
     // Dropping trial 3 (right value)
     [_q(L,'#balDropRight'),blTimed([
      [0,{opacity:0,transform:'translate(0px,-16px)'}],
      [0.70,{opacity:0,transform:'translate(0px,-16px)'}],
      [0.74,{opacity:1,transform:'translate(0px,-10px)'}],
      [0.82,{opacity:1,transform:'translate(0px,56px)'}],
      [0.86,{opacity:0,transform:'translate(0px,74px)'}],
      [1,{opacity:0,transform:'translate(0px,74px)'}]
     ]),0,4800],
     // Fulcrum level glow
     [_q(L,'#balLevelDot'),blTimed([
      [0,{opacity:0}],
      [0.84,{opacity:0}],
      [0.92,{opacity:1}],
      [1,{opacity:1}]
     ]),0,4800],
     // Bottom equation switches to level equation once balanced
     [_q(L,'#balEqTilted'),blTimed([
      [0,{opacity:1}],
      [0.82,{opacity:1}],
      [0.88,{opacity:0}],
      [1,{opacity:0}]
     ]),0,4800],
     [_q(L,'#balEqLevel'),blTimed([
      [0,{opacity:0}],
      [0.82,{opacity:0}],
      [0.88,{opacity:1}],
      [1,{opacity:1}]
     ]),0,4800]
    ];
    if(_q(L,'#balBoxLblName1')){
     anims.push(
      [_q(L,'#balBoxLblName1'),blTimed([
       [0,{opacity:1}],
       [0.14,{opacity:1}],
       [0.18,{opacity:0}],
       [0.36,{opacity:0}],
       [0.40,{opacity:1}],
       [0.50,{opacity:1}],
       [0.54,{opacity:0}],
       [0.68,{opacity:0}],
       [0.72,{opacity:1}],
       [0.82,{opacity:1}],
       [0.86,{opacity:d.xVal?0:1}],
       [1,{opacity:d.xVal?0:1}]
      ]),0,4800],
      [_q(L,'#balBoxLblSmall'),blTimed([
       [0,{opacity:0}],
       [0.14,{opacity:0}],
       [0.18,{opacity:1}],
       [0.34,{opacity:1}],
       [0.38,{opacity:0}],
       [1,{opacity:0}]
      ]),0,4800],
      [_q(L,'#balBoxLblBig'),blTimed([
       [0,{opacity:0}],
       [0.50,{opacity:0}],
       [0.54,{opacity:1}],
       [0.66,{opacity:1}],
       [0.70,{opacity:0}],
       [1,{opacity:0}]
      ]),0,4800],
      [_q(L,'#balBoxLblVal'),blTimed([
       [0,{opacity:0}],
       [0.82,{opacity:0}],
       [0.86,{opacity:d.xVal?1:0}],
       [1,{opacity:d.xVal?1:0}]
      ]),0,4800]
     );
    }
    return anims;
   }
  },
  remove:{
   from:'level',to:'alone',ms:3200,
   play:(L,set)=>{
    const d=blLayout(set);
    return [
     [_q(L,'#balPanR'),blTimed([
      [0,{opacity:d.hasRight?1:0,transform:'translate(0px,0px)'}],
      [0.42,{opacity:0,transform:'translate(150px,0px)'}],
      [1,{opacity:0,transform:'translate(150px,0px)'}]
     ]),0,3200],
     [_q(L,'#balBeamWrap'),blTimed([
      [0,{opacity:1}],
      [0.28,{opacity:1}],
      [0.58,{opacity:0}],
      [1,{opacity:0}]
     ]),0,3200],
     [_q(L,'#balPedestal'),blTimed([
      [0,{opacity:1}],
      [0.28,{opacity:1}],
      [0.58,{opacity:0}],
      [1,{opacity:0}]
     ]),0,3200],
     [_q(L,'#balPanL'),blTimed([
      [0,{opacity:1,transform:'translate(0px,0px)'}],
      [0.45,{opacity:1,transform:'translate(140px,0px)'}],
      [0.65,{opacity:0,transform:'translate(140px,0px)'}],
      [1,{opacity:0,transform:'translate(140px,0px)'}]
     ]),0,3200],
     [_q(L,'#balAloneStage'),blTimed([
      [0,{opacity:0,transform:'translate(-20px,0px)'}],
      [0.45,{opacity:0,transform:'translate(-20px,0px)'}],
      [0.72,{opacity:1,transform:'translate(0px,0px)'}],
      [1,{opacity:1,transform:'translate(0px,0px)'}]
     ]),0,3200],
     [_q(L,'#balEqLevel'),blTimed([
      [0,{opacity:1}],
      [0.42,{opacity:0}],
      [1,{opacity:0}]
     ]),0,3200],
     [_q(L,'#balEqAlone'),blTimed([
      [0,{opacity:0}],
      [0.42,{opacity:0}],
      [0.70,{opacity:1}],
      [1,{opacity:1}]
     ]),0,3200]
    ];
   }
  },
  weigh:{
   from:'covered',to:'level',ms:3200,
   play:(L)=>{
    return [
     [_q(L,'#balCloth'),blTimed([
      [0,{opacity:1,transform:'translate(0px,0px)'}],
      [0.58,{opacity:0,transform:'translate(0px,-150px)'}],
      [1,{opacity:0,transform:'translate(0px,-150px)'}]
     ]),0,3200],
     [_q(L,'#balLevelDot'),blTimed([
      [0,{opacity:0}],
      [0.54,{opacity:0}],
      [0.78,{opacity:1}],
      [1,{opacity:1}]
     ]),0,3200],
     [_q(L,'#balEqTilted'),blTimed([
      [0,{opacity:1}],
      [0.56,{opacity:1}],
      [0.76,{opacity:0}],
      [1,{opacity:0}]
     ]),0,3200],
     [_q(L,'#balEqLevel'),blTimed([
      [0,{opacity:0}],
      [0.56,{opacity:0}],
      [0.76,{opacity:1}],
      [1,{opacity:1}]
     ]),0,3200]
    ];
   }
  },
  rename:{
   from:'level',to:'renamed',ms:2600,
   play:(L,set)=>{
    const anims=[
     [_q(L,'#balEqLevel'),blTimed([
      [0,{opacity:1}],
      [0.34,{opacity:1}],
      [0.56,{opacity:0}],
      [1,{opacity:0}]
     ]),0,2600],
     [_q(L,'#balEqRenamed'),blTimed([
      [0,{opacity:0}],
      [0.46,{opacity:0}],
      [0.74,{opacity:1}],
      [1,{opacity:1}]
     ]),0,2600]
    ];
    if(_q(L,'#balBoxLblName1')){
     anims.push(
      [_q(L,'#balBoxLblName1'),blTimed([
       [0,{opacity:1,transform:'translate(0px,0px)'}],
       [0.24,{opacity:1,transform:'translate(0px,0px)'}],
       [0.48,{opacity:0,transform:'translate(0px,-12px)'}],
       [1,{opacity:0,transform:'translate(0px,-12px)'}]
      ]),0,2600],
      [_q(L,'#balBoxLblVal'),blTimed([
       [0,{opacity:0}],
       [1,{opacity:0}]
      ]),0,2600],
      [_q(L,'#balBoxLblName2'),blTimed([
       [0,{opacity:0,transform:'translate(0px,12px)'}],
       [0.44,{opacity:0,transform:'translate(0px,12px)'}],
       [0.72,{opacity:1,transform:'translate(0px,0px)'}],
       [1,{opacity:1,transform:'translate(0px,0px)'}]
      ]),0,2600]
     );
    }
    return anims;
   }
  }
 },
 cover:set=>BLB.svg(blStatic(set,'level','blc-'))
});
