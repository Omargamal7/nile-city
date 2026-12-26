const TB=mathsKit,TS=scienceKit,TP='tr-';

const tEsc=v=>String(v??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');

// Inverse cubic-bezier timing so the engine's outer easing does not compress the middle of movements.
const tEase=u=>{
 let a=0,b=1;
 const B3=(t,p,q)=>3*(1-t)*(1-t)*t*p+3*(1-t)*t*t*q+t*t*t;
 for(let i=0;i<28;i++){const m=(a+b)/2;B3(m,.4,.3)<u?a=m:b=m}
 return B3(a,0,1);
};
const tTimed=frames=>frames.map(([u,f])=>({...f,offset:u<=0?0:u>=1?1:tEase(u),easing:'ease-in-out'}));

function trDefs(p){
 return '<defs>'+
  TS.grad(p+'bak',[[0,'#ffe79e'],[50,'#eab04d'],[100,'#b8731e']],'x2="0" y2="1"')+
  TS.grad(p+'tray',[[0,'#4f6e80'],[50,'#2c4859'],[100,'#1a303d']],'x2="0" y2="1"')+
  TS.grad(p+'bus',[[0,'#ffdf8a'],[55,'#f0ad3e'],[100,'#c2781a']],'x2="0" y2="1"')+
  TS.grad(p+'sweetA',[[0,'#ffb6a3'],[50,'#ec6f5b'],[100,'#b53b2b']],'x2="0" y2="1"')+
  TS.grad(p+'sweetB',[[0,'#c6fae2'],[50,'#54cfa3'],[100,'#1d8a6f']],'x2="0" y2="1"')+
  TS.grad(p+'ball',[[0,'#d4f8ff'],[45,'#5cc3de'],[100,'#2277a6']],'x2="0" y2="1"')+
 '</defs>';
}

function trNorm(s){
 const n=Math.max(0,Math.round(Number(s.n)||0));
 const per=Math.max(1,Math.round(Number(s.per)||1));
 const mode=s.mode==='share'?'share':'fill';
 const look=s.look||'baklava';
 const full=Math.floor(n/per);
 const rem=n%per;
 const totalTrays=full+(rem>0?1:0);
 const secRaw=s.second&&typeof s.second==='object'?s.second:{};
 const hasSec=Number(secRaw.n)>0||Number(secRaw.per)>0;
 const secN=hasSec?Math.max(0,Math.round(Number(secRaw.n)||0)):n*10;
 const secPer=hasSec?Math.max(1,Math.round(Number(secRaw.per)||1)):per*10;
 const secEach=Math.floor(secN/secPer);
 const factor=per>0&&secPer%per===0?Math.round(secPer/per):10;
 return {n,per,mode,look,full,rem,totalTrays,hasSec,secN,secPer,secEach,factor};
}

// Large, crisp pills (>= 20-24 SVG px -> >= 12.0-14.4 CSS px on 360px phone!)
function trPill(cx,cy,text,opts={}){
 const raw=String(text??'');
 if(!raw)return '';
 const fs=opts.fs||22;
 const maxW=opts.maxW||190;
 const minW=opts.minW||58;
 const w=Math.max(minW,Math.min(maxW,raw.length*fs*0.56+22));
 const h=opts.h||34;
 const x=Math.max(8,Math.min(552-w,cx-w/2));
 const y=Math.max(4,Math.min(296-h,cy-h/2));
 const fill=opts.rem?'#361918':opts.lit?'#0f352f':'#0c2233';
 const stroke=opts.rem?'#ff927a':opts.lit?'#7ef4c8':opts.accent||'#8cc8dc';
 const ink=opts.rem?'#ffd7ce':opts.lit?'#dcfff2':'#eef9fa';
 const fitFs=raw.length*fs*0.56+16>w?Math.max(20,(w-16)/(raw.length*0.56)):fs;
 return '<rect x="'+x.toFixed(1)+'" y="'+y.toFixed(1)+'" width="'+w.toFixed(1)+'" height="'+h+'" rx="9" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+(opts.lit||opts.rem?2:1.5)+'"/>'+
  TB.type(x+w/2,y+h*.70,tEsc(raw),fitFs,ink);
}

// Icon + number pill so trays/buses and loose pieces NEVER mix units!
function trIconPill(p,cx,cy,kind,text,opts={}){
 const raw=String(text??'');
 if(!raw)return '';
 const fs=opts.fs||22;
 const minW=opts.minW||84;
 const maxW=opts.maxW||170;
 const w=Math.max(minW,Math.min(maxW,raw.length*fs*0.56+48));
 const h=opts.h||34;
 const x=Math.max(8,Math.min(552-w,cx-w/2));
 const y=Math.max(4,Math.min(296-h,cy-h/2));
 const fill=opts.rem?'#361918':opts.lit?'#0f352f':'#0c2233';
 const stroke=opts.rem?'#ff927a':opts.lit?'#7ef4c8':opts.accent||'#8cc8dc';
 const ink=opts.rem?'#ffd7ce':opts.lit?'#dcfff2':'#eef9fa';
 const ix=x+17,iy=y+h/2;
 let icon='';
 if(kind==='tray'){
  icon='<rect x="'+(ix-10).toFixed(1)+'" y="'+(iy-7).toFixed(1)+'" width="20" height="14" rx="3" fill="'+TS.url(p+'tray')+'" stroke="'+stroke+'" stroke-width="1.2"/>'+
   '<rect x="'+(ix-7).toFixed(1)+'" y="'+(iy-4).toFixed(1)+'" width="14" height="8" rx="1.5" fill="'+TS.url(p+'bak')+'" opacity=".85"/>';
 }else if(kind==='bus'){
  icon='<rect x="'+(ix-10).toFixed(1)+'" y="'+(iy-7).toFixed(1)+'" width="20" height="12" rx="3" fill="'+TS.url(p+'bus')+'" stroke="#fff1c2" stroke-width="1"/>'+
   '<circle cx="'+(ix-5).toFixed(1)+'" cy="'+(iy+6).toFixed(1)+'" r="2.2" fill="#9ec4d4"/>'+
   '<circle cx="'+(ix+5).toFixed(1)+'" cy="'+(iy+6).toFixed(1)+'" r="2.2" fill="#9ec4d4"/>';
 }else if(kind==='person'){
  icon='<circle cx="'+ix.toFixed(1)+'" cy="'+(iy-4.5).toFixed(1)+'" r="3.6" fill="#f4c493"/>'+
   '<path d="M'+(ix-5.5).toFixed(1)+' '+(iy+6.5)+'L'+(ix-4).toFixed(1)+' '+(iy-.5)+'H'+(ix+4).toFixed(1)+'L'+(ix+5.5).toFixed(1)+' '+(iy+6.5)+'Z" fill="#5ec1da"/>';
 }else{
  icon=baklavaIcon(p,ix,iy,1.1);
 }
 return '<rect x="'+x.toFixed(1)+'" y="'+y.toFixed(1)+'" width="'+w.toFixed(1)+'" height="'+h+'" rx="9" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+(opts.lit||opts.rem?2:1.5)+'"/>'+
  icon+
  TB.type(x+28+(w-28)/2,y+h*.70,tEsc(raw),fs,ink);
}

function baklavaIcon(p,cx,cy,s=1){
 const rx=7*s,ry=5*s;
 return '<polygon points="'+cx.toFixed(1)+','+(cy-ry).toFixed(1)+' '+(cx+rx).toFixed(1)+','+cy.toFixed(1)+' '+cx.toFixed(1)+','+(cy+ry).toFixed(1)+' '+(cx-rx).toFixed(1)+','+cy.toFixed(1)+'" fill="'+TS.url(p+'bak')+'" stroke="#fff2c4" stroke-width=".75"/>'+
  '<circle cx="'+cx.toFixed(1)+'" cy="'+cy.toFixed(1)+'" r="'+(1.6*s).toFixed(1)+'" fill="#48b86b"/>';
}

function sweetIcon(p,cx,cy,s=1,alt=0){
 const fill=alt?TS.url(p+'sweetB'):TS.url(p+'sweetA');
 return '<g transform="translate('+cx.toFixed(1)+' '+cy.toFixed(1)+') scale('+s.toFixed(3)+')">'+
  '<path d="M-10 -4.2L-6 0L-10 4.2Z M10 -4.2L6 0L10 4.2Z" fill="'+fill+'" opacity=".85"/>'+
  '<ellipse cx="0" cy="0" rx="6.8" ry="4.8" fill="'+fill+'" stroke="#fff5eb" stroke-width=".9"/>'+
  '<path d="M-2.2 -3.4Q0 -1 2.2 3.4" stroke="#fff" stroke-opacity=".55" stroke-width="1.1" fill="none"/>'+
 '</g>';
}

function ballIcon(p,cx,cy,r=8){
 return '<circle cx="'+cx.toFixed(1)+'" cy="'+(cy+1).toFixed(1)+'" r="'+r.toFixed(1)+'" fill="#06121d" opacity=".4"/>'+
  '<circle cx="'+cx.toFixed(1)+'" cy="'+cy.toFixed(1)+'" r="'+r.toFixed(1)+'" fill="'+TS.url(p+'ball')+'" stroke="#e4fbff" stroke-width=".85"/>'+
  '<circle cx="'+(cx-r*.3).toFixed(1)+'" cy="'+(cy-r*.3).toFixed(1)+'" r="'+(r*.25).toFixed(1)+'" fill="#fff" opacity=".65"/>';
}

function childIcon(cx,cy,s=1){
 return '<g transform="translate('+cx.toFixed(1)+' '+cy.toFixed(1)+') scale('+s.toFixed(3)+')">'+
  '<circle cx="0" cy="-6.5" r="4.6" fill="#f4c493" stroke="#ffe7cc" stroke-width=".85"/>'+
  '<path d="M-7.5 7.5L-5.5 -1Q0 -3 5.5 -1L7.5 7.5Z" fill="#5ec1da" stroke="#d4f7ff" stroke-width=".95"/>'+
 '</g>';
}

function drawContainerShell(p,look,x,y,w,h,cap,opts={}){
 if(look==='bus'){
  const wheels='<circle cx="'+(x+w*.24).toFixed(1)+'" cy="'+(y+h-2).toFixed(1)+'" r="6" fill="#182b38" stroke="#9ec4d4" stroke-width="1.4"/>'+
   '<circle cx="'+(x+w*.76).toFixed(1)+'" cy="'+(y+h-2).toFixed(1)+'" r="6" fill="#182b38" stroke="#9ec4d4" stroke-width="1.4"/>';
  const body='<rect x="'+x.toFixed(1)+'" y="'+y.toFixed(1)+'" width="'+w.toFixed(1)+'" height="'+(h-6).toFixed(1)+'" rx="10" fill="'+(opts.empty?'#1a3140':TS.url(p+'bus'))+'" stroke="'+(opts.lit?'#7ef4c8':'#fff1c2')+'" stroke-width="'+(opts.lit?2.1:1.4)+'"'+(opts.empty?' stroke-dasharray="5 3"':'')+'/>';
  const seats=Math.min(20,Math.max(1,cap));
  const cols=seats<=5?seats:seats<=10?5:10;
  const rows=Math.ceil(seats/cols);
  const wx=x+8,wy=y+8,ww=w-16,wh=h-24;
  let winSvg='';
  for(let i=0;i<seats;i++){
   const c=i%cols,r=Math.floor(i/cols);
   const sx=wx+c*(ww/cols)+1.2,sy=wy+r*(wh/rows)+1.2;
   const sw=Math.max(4,ww/cols-2.4),sh=Math.max(5,wh/rows-2.4);
   winSvg+='<rect x="'+sx.toFixed(1)+'" y="'+sy.toFixed(1)+'" width="'+sw.toFixed(1)+'" height="'+sh.toFixed(1)+'" rx="2" fill="#223a47" stroke="#ffeab5" stroke-opacity=".45" stroke-width=".6"/>';
  }
  return body+winSvg+wheels;
 }
 return opts.empty
  ?'<rect x="'+x.toFixed(1)+'" y="'+y.toFixed(1)+'" width="'+w.toFixed(1)+'" height="'+h.toFixed(1)+'" rx="8" fill="#0d2233" fill-opacity=".65" stroke="#7ef4c8" stroke-width="1.9" stroke-dasharray="5 3"/>'
  :'<rect x="'+x.toFixed(1)+'" y="'+y.toFixed(1)+'" width="'+w.toFixed(1)+'" height="'+h.toFixed(1)+'" rx="8" fill="'+TS.url(p+'tray')+'" stroke="'+(opts.lit?'#7ef4c8':'#9bc8d9')+'" stroke-width="'+(opts.lit?2:1.3)+'"/>';
}

function drawContainerItems(p,look,x,y,w,h,count,cap){
 if(count<=0)return '';
 if(look==='bus'){
  const seats=Math.min(20,Math.max(1,cap));
  const cols=seats<=5?seats:seats<=10?5:10;
  const rows=Math.ceil(seats/cols);
  const wx=x+8,wy=y+8,ww=w-16,wh=h-24;
  const filledCount=Math.min(seats,Math.round(count*(seats/Math.max(1,cap))));
  let out='';
  for(let i=0;i<filledCount;i++){
   const c=i%cols,r=Math.floor(i/cols);
   const sx=wx+c*(ww/cols)+1.2,sy=wy+r*(wh/rows)+1.2;
   const sw=Math.max(4,ww/cols-2.4),sh=Math.max(5,wh/rows-2.4);
   out+='<rect x="'+sx.toFixed(1)+'" y="'+sy.toFixed(1)+'" width="'+sw.toFixed(1)+'" height="'+sh.toFixed(1)+'" rx="2" fill="#14374a" stroke="#ffeab5" stroke-opacity=".75" stroke-width=".7"/>'+
    '<circle cx="'+(sx+sw/2).toFixed(1)+'" cy="'+(sy+sh*.52).toFixed(1)+'" r="'+Math.min(sw,sh)*.34+'" fill="#f4c493"/>';
  }
  return out;
 }
 const show=Math.min(16,count);
 const cols=show<=4?show:show<=6?3:4;
 const rows=Math.ceil(show/cols);
 const ix=x+5,iy=y+4,iw=w-10,ih=h-8;
 const sc=Math.min(1.0,Math.min(iw/cols/14,ih/rows/10));
 let items='';
 for(let i=0;i<show;i++){
  const c=i%cols,r=Math.floor(i/cols);
  items+=baklavaIcon(p,ix+(c+.5)*(iw/cols),iy+(r+.5)*(ih/rows),sc);
 }
 return items;
}

// ==================== MODE A: FILL (baklava / bus) ====================
// Unified persistent layout:
// Left source pile zone: x=14..158, y=54..280 (stays visible and visibly depletes batch by batch, with live countdown!)
// Right trays/buses grid: x=174..544, y=54..280
function fillLayout(d){
 const slots=Math.max(1,d.totalTrays);
 const cols=slots<=2?slots:slots<=4?2:slots<=6?3:4;
 const rows=Math.ceil(slots/cols);
 const areaX=174,areaY=54,areaW=370,areaH=226;
 const gapX=slots>8?7:10,gapY=slots>8?7:10;
 const tw=Math.min(d.look==='bus'?170:94,(areaW-gapX*(cols-1))/cols);
 const th=Math.min(d.look==='bus'?94:64,(areaH-gapY*(rows-1))/rows);
 const totW=cols*tw+(cols-1)*gapX,totH=rows*th+(rows-1)*gapY;
 const sx=areaX+(areaW-totW)/2,sy=areaY+(areaH-totH)/2;
 const trayRects=[];
 for(let i=0;i<slots;i++){
  const c=i%cols,r=Math.floor(i/cols);
  trayRects.push({x:sx+c*(tw+gapX),y:sy+r*(th+gapY),w:tw,h:th});
 }
 // Source pile origin centers inside left zone (x=22..150, y=72..238)
 const srcCx=86,srcCy=158;
 const srcPts=[];
 const totalGroups=d.full+(d.rem>0?1:0);
 const ga=2.399963229728653;
 for(let i=0;i<totalGroups;i++){
  const f=totalGroups<=1?0:Math.sqrt((i+0.4)/totalGroups);
  const thA=i*ga+0.4;
  const jx=d.look==='bus'?8:22;
  srcPts.push({x:srcCx+Math.cos(thA)*jx*f,y:srcCy+Math.sin(thA)*46*f});
 }
 const liveSteps=d.full<=16;
 return {trayRects,tw,th,srcCx,srcCy,srcPts,liveSteps};
}

function drawFillBack(p,d){
 const fl=fillLayout(d);
 const itemKind=d.look==='bus'?'person':'baklava';
 const contKind=d.look==='bus'?'bus':'tray';

 // Persistent Left Source Zone (depletes batch by batch while its count pill ticks down accurately!)
 const srcZone='<rect x="14" y="54" width="144" height="226" rx="14" fill="#0d2233" fill-opacity=".62" stroke="#85bcd0" stroke-opacity=".35" stroke-width="1.5" stroke-dasharray="5 4"/>';
 const srcZero=d.n===0?'<circle cx="86" cy="158" r="8" fill="none" stroke="#85c4d6" stroke-width="1.6" stroke-dasharray="3 2"/>':'';

 // Live remaining-in-pile badges so the shrinking pile is NEVER mislabeled as the initial total (e.g. 140 -> 128 -> ... -> 8)!
 let srcStepPills='';
 if(fl.liveSteps&&d.full>0){
  for(let k=0;k<=d.full;k++){
   const leftVal=d.n-k*d.per;
   const isEndRem=k===d.full&&d.rem>0;
   srcStepPills+=TS.group('srcStep'+k,
    trIconPill(p,86,26,itemKind,leftVal,{fs:22,h:34,minW:86,rem:isEndRem,accent:k===0?'#f3ae5b':'#85c8e0'}),
    'style="opacity:'+(k===0?1:0)+'"');
  }
 }else{
  srcStepPills+=TS.group('srcStep0',
   trIconPill(p,86,26,itemKind,d.n,{fs:22,h:34,minW:86,accent:'#f3ae5b'}),
   'style="opacity:1"');
  srcStepPills+=TS.group('srcStepEnd',
   trIconPill(p,86,26,itemKind,d.rem,{fs:22,h:34,minW:86,rem:d.rem>0,accent:'#85c8e0'}),
   'style="opacity:0"');
 }
 const srcDonePill=TS.group('srcDonePill',
  trIconPill(p,86,26,itemKind,'0',{fs:22,h:34,minW:80,lit:true}),
  'style="opacity:0"');

 const singleEmpty=TS.group('singleEmpty',
  drawContainerShell(p,d.look,290,104,152,92,d.per,{empty:d.look!=='bus'})+
  trIconPill(p,366,226,itemKind,d.per,{fs:22,h:34,minW:86,accent:'#7ef4c8'}),
  'style="opacity:1"');

 // Full trays/buses: shells appear cleanly, and each batch physically transfers from left pile into tray[i]!
 const fullShells=Array.from({length:d.full},(_,i)=>{
  const r=fl.trayRects[i];
  return TS.group('fullShell'+i,drawContainerShell(p,d.look,r.x,r.y,r.w,r.h,d.per,{}),'style="opacity:0;transform-box:fill-box;transform-origin:center"');
 }).join('');

 const fullBatches=Array.from({length:d.full},(_,i)=>{
  const r=fl.trayRects[i];
  return TS.group('fullBatch'+i,drawContainerItems(p,d.look,r.x,r.y,r.w,r.h,d.per,d.per),'style="opacity:1;transform-box:fill-box;transform-origin:center"');
 }).join('');

 // Remainder batch: sits in left source zone during `table` & `filled`, then visibly slides into waiting extra tray in `more`/`run`!
 const extraSlot=d.rem>0?fl.trayRects[d.full]:null;
 const remEmptyShell=extraSlot
  ?TS.group('extraEmptyShell',drawContainerShell(p,d.look,extraSlot.x,extraSlot.y,extraSlot.w,extraSlot.h,d.per,{empty:true,lit:true}),'style="opacity:0"')
  :'';
 const remFullShell=extraSlot
  ?TS.group('extraFullShell',drawContainerShell(p,d.look,extraSlot.x,extraSlot.y,extraSlot.w,extraSlot.h,d.per,{lit:true}),'style="opacity:0"')
  :'';
 const remBatch=extraSlot
  ?TS.group('remBatch',drawContainerItems(p,d.look,extraSlot.x,extraSlot.y,extraSlot.w,extraSlot.h,d.rem,d.per),'style="opacity:1;transform-box:fill-box;transform-origin:center"')
  :'';

 // Top right count pills: SEPARATE icon-labeled badges (NO false "11 + 8" arithmetic across unlike units!)
 const filledCountPill=TS.group('filledCount',
  d.rem>0
   ?(trIconPill(p,298,26,contKind,d.full,{fs:22,h:34,minW:92,accent:'#8cc8dc'})+
     trIconPill(p,432,26,itemKind,d.rem,{fs:22,h:34,minW:88,rem:true}))
   :trIconPill(p,360,26,contKind,d.full,{fs:22,h:34,minW:96,accent:'#8cc8dc'}),
  'style="opacity:0"');

 const doneCountPill=TS.group('doneCount',
  trIconPill(p,360,26,contKind,d.totalTrays,{fs:23,h:36,minW:100,lit:true}),
  'style="opacity:0;transform-box:fill-box;transform-origin:center"');

 const mainFillLayer=TS.group('mainFillLayer',
  srcZone+srcZero+srcStepPills+srcDonePill+singleEmpty+fullShells+remEmptyShell+remFullShell+fullBatches+remBatch+filledCountPill+doneCountPill,
  'style="opacity:1"');

 // THREE-CARDS LAYER (`three` state: all trays / full trays only / rest only) — TRUE remainder fill fraction!
 const remFrac=d.per>0?Math.max(0.08,Math.min(1,d.rem/d.per)):0;
 const miniGrid=(count,partial,ox,oy,ow,oh)=>{
  const tot=Math.max(1,count+(partial?1:0));
  const c=tot<=3?tot:4,r=Math.ceil(tot/c);
  const g=4,mw=(ow-g*(c-1))/c,mh=Math.min(26,(oh-g*(r-1))/r);
  let out='';
  for(let i=0;i<count;i++){
   const cx=ox+(i%c)*(mw+g),cy=oy+Math.floor(i/c)*(mh+g);
   out+='<rect x="'+cx.toFixed(1)+'" y="'+cy.toFixed(1)+'" width="'+mw.toFixed(1)+'" height="'+mh.toFixed(1)+'" rx="4" fill="'+TS.url(p+'bak')+'" stroke="#fff2c4" stroke-width=".7"/>';
  }
  if(partial){
   const i=count,cx=ox+(i%c)*(mw+g),cy=oy+Math.floor(i/c)*(mh+g);
   out+='<rect x="'+cx.toFixed(1)+'" y="'+cy.toFixed(1)+'" width="'+mw.toFixed(1)+'" height="'+mh.toFixed(1)+'" rx="4" fill="#183f3a" stroke="#7ef4c8" stroke-width="1.2"/>'+
    '<rect x="'+(cx+2).toFixed(1)+'" y="'+(cy+2).toFixed(1)+'" width="'+((mw-4)*remFrac).toFixed(1)+'" height="'+(mh-4).toFixed(1)+'" rx="2" fill="'+TS.url(p+'bak')+'"/>';
  }
  return out;
 };

 const c1=TS.group('threeCard0',
  '<rect x="16" y="34" width="168" height="232" rx="14" fill="#0d2233" fill-opacity=".82" stroke="#7ef4c8" stroke-width="2"/>'+
  miniGrid(d.full,d.rem>0,30,58,140,116)+
  trIconPill(p,100,224,contKind,d.totalTrays,{fs:23,h:38,minW:96,lit:true}),
  'style="opacity:0;transform-box:fill-box;transform-origin:center"');

 const c2=TS.group('threeCard1',
  '<rect x="196" y="34" width="168" height="232" rx="14" fill="#0d2233" fill-opacity=".82" stroke="#85c8e0" stroke-width="1.8"/>'+
  miniGrid(d.full,false,210,58,140,116)+
  trIconPill(p,280,224,contKind,d.full,{fs:23,h:38,minW:96,accent:'#85c8e0'}),
  'style="opacity:0;transform-box:fill-box;transform-origin:center"');

 let remCardArts='';
 const rShow3=Math.min(12,d.rem);
 const rc3=Math.min(4,Math.max(1,rShow3)),rr3=Math.ceil(rShow3/rc3);
 for(let i=0;i<rShow3;i++){
  const cx=390+(i%rc3+.5)*(140/rc3),cy=78+(Math.floor(i/rc3)+.5)*(88/Math.max(1,rr3));
  remCardArts+=baklavaIcon(p,cx,cy,1.25);
 }
 if(d.rem===0)remCardArts='<circle cx="460" cy="122" r="8" fill="none" stroke="#85c4d6" stroke-dasharray="3 2"/>';
 const c3=TS.group('threeCard2',
  '<rect x="376" y="34" width="168" height="232" rx="14" fill="#0d2233" fill-opacity=".82" stroke="#ff927a" stroke-width="1.8"/>'+
  remCardArts+
  trIconPill(p,460,224,itemKind,d.rem,{fs:23,h:38,minW:96,rem:true}),
  'style="opacity:0;transform-box:fill-box;transform-origin:center"');

 const threeLayer=TS.group('threeLayer',c1+c2+c3,'style="opacity:0"');
 return TB.board(p)+trDefs(p)+mainFillLayer+threeLayer;
}

// ==================== MODE B: SHARE (sweets / balls, exact & grouped + truthful `twins`) ====================
function shareLayout(d){
 // Exact individual mode when per <= 6 and n <= 24; truthful representative grouped mode otherwise (NEVER faking remainder!)
 const grouped=d.per>6||d.n>24;
 const kidsShow=grouped?Math.min(4,d.per):d.per;
 const areaX=20,areaW=grouped?416:520;
 const slotW=areaW/Math.max(1,kidsShow);
 const kidsX=Array.from({length:kidsShow},(_,i)=>areaX+slotW*(i+.5));

 const perPlateDraw=grouped?Math.min(6,d.full):d.full;
 const dealtCount=kidsShow*perPlateDraw;
 const remDraw=grouped?Math.min(8,d.rem):d.rem;
 const itemsShow=dealtCount+remDraw;

 const tblPts=[];
 const cols=Math.min(10,Math.max(1,itemsShow)),rows=Math.ceil(itemsShow/cols);
 for(let i=0;i<itemsShow;i++){
  const c=i%cols,r=Math.floor(i/cols);
  tblPts.push({x:144+(c+.5)*(272/cols),y:34+(r+.5)*(56/rows)});
 }

 const endPts=[];
 for(let i=0;i<itemsShow;i++){
  if(i<dealtCount){
   const round=Math.floor(i/kidsShow);
   const kid=i%kidsShow;
   const perRow=Math.min(3,Math.max(1,perPlateDraw));
   const c=round%perRow,r=Math.floor(round/perRow);
   const spread=Math.min(22,(slotW-18)/perRow);
   endPts.push({x:kidsX[kid]+(c-(perRow-1)/2)*spread,y:168+r*19});
  }else{
   const ri=i-dealtCount;
   const sp=Math.min(26,240/Math.max(1,remDraw));
   endPts.push({x:280+(ri-(remDraw-1)/2)*sp,y:62});
  }
 }

 // Twins layout metadata (shared between drawShareBack, applyTrState, and playTrTwice)
 const lKids=Math.min(4,d.per);
 const lWaves=Math.min(6,d.full);
 const lSupplyY=73;
 const lEndY=136; // center of left plates (y=108..164)

 const rKidsShow=Math.min(20,d.secPer);
 const rCols=rKidsShow<=4?rKidsShow:rKidsShow<=12?4:5;
 const rRows=Math.ceil(rKidsShow/rCols);
 const rWaves=Math.min(6,d.secEach);
 const rSupplyY=73;
 const gx=322,gy=92,gw=218,gh=136;
 const cw=gw/rCols,ch=gh/rRows;

 return {grouped,kidsShow,kidsX,slotW,perPlateDraw,dealtCount,remDraw,itemsShow,tblPts,endPts,
  lKids,lWaves,lSupplyY,lEndY,rKidsShow,rCols,rRows,rWaves,rSupplyY,gx,gy,gw,gh,cw,ch};
}

function drawShareBack(p,d){
 const sl=shareLayout(d);
 const tblMat='<rect x="128" y="18" width="304" height="86" rx="14" fill="#0d2233" fill-opacity=".62" stroke="#85bcd0" stroke-opacity=".35" stroke-width="1.5"/>';
 const tblCount=TS.group('tblCount',trPill(66,60,d.n,{fs:23,h:36,minW:68,accent:'#f3ae5b'}),'style="opacity:1"');
 const remBadge=d.rem>0
  ?TS.group('remBadge',trPill(494,60,d.rem,{fs:23,h:36,minW:68,rem:true}),'style="opacity:0"')
  :'';
 const zeroMark=d.n===0
  ?'<circle cx="280" cy="60" r="8" fill="none" stroke="#85c4d6" stroke-width="1.6" stroke-dasharray="3 2"/>'
  :'';

 // Children + plates along bottom (with large 22 SVG px count badges -> 13.2 CSS px at 360)
 const kidsSvg=sl.kidsX.map((kx,i)=>{
  const plateW=Math.min(96,sl.slotW-12);
  return '<rect x="'+(kx-plateW/2).toFixed(1)+'" y="146" width="'+plateW.toFixed(1)+'" height="58" rx="12" fill="#0d2233" fill-opacity=".72" stroke="#8cc8dc" stroke-opacity=".55" stroke-width="1.5"/>'+
   childIcon(kx,224,1.15)+
   TS.group('kidCount'+i,trPill(kx,268,d.full,{fs:22,h:34,minW:54,lit:true}),'style="opacity:0"');
 }).join('');

 const groupBadge=sl.grouped
  ?'<rect x="444" y="146" width="102" height="106" rx="12" fill="#0d2233" fill-opacity=".75" stroke="#7ef4c8" stroke-opacity=".55" stroke-dasharray="4 3"/>'+
   TB.type(495,180,'…',24,'#8cc8dc')+
   trPill(495,220,'× '+d.per,{fs:21,h:34,minW:78,accent:'#8cc8dc'})
  :'';

 const itemsSvg=Array.from({length:sl.itemsShow},(_,i)=>{
  const art=d.look==='balls'?ballIcon(p,0,0,8.5):sweetIcon(p,0,0,1.2,i%2);
  return TS.group('shItem'+i,art,'style="transform-origin:0px 0px"');
 }).join('');

 const singleShare=TS.group('shareSingle',tblMat+tblCount+remBadge+zeroMark+kidsSvg+groupBadge+itemsSvg,'style="opacity:1"');

 // ==================== TWINS LAYER (`twice` & `twins`: e.g. 6 ÷ 2 = 3 beside 60 ÷ 20 = 3) ====================
 // BOTH sides show empty recipient plates + top supply tray, visibly distribute balls wave by wave from supply to plates,
 // and ONLY reveal `= 3` AFTER all waves have landed!
 const lCenters=[];
 for(let k=0;k<sl.lKids;k++){
  lCenters.push(sl.lKids===1?129:68+k*(122/Math.max(1,sl.lKids-1)));
 }
 const lEmptyPlates=lCenters.map(cx=>
  '<rect x="'+(cx-38).toFixed(1)+'" y="106" width="76" height="60" rx="10" fill="#0a1c2a" stroke="#85c8e0" stroke-opacity=".6"/>'+
  childIcon(cx,194,1.1)
 ).join('');
 const lSupplyBox='<rect x="24" y="61" width="210" height="24" rx="8" fill="#0a1c2a" fill-opacity=".7" stroke="#85c8e0" stroke-opacity=".4" stroke-dasharray="4 3"/>';
 // Left wave groups: wave `r` holds the r-th ball for every left child, drawn at its final plate coordinates;
 // during `twice`, each wave starts translated up in the top supply box and slides straight onto the plates!
 const lWaveGroups=[];
 for(let r=0;r<sl.lWaves;r++){
  let wSvg='';
  for(let k=0;k<sl.lKids;k++){
   const cx=lCenters[k];
   const bx=cx+(r%3-Math.min(2,sl.lWaves-1)/2)*20;
   const by=126+Math.floor(r/3)*20;
   wSvg+=d.look==='balls'?ballIcon(p,bx,by,7.2):sweetIcon(p,bx,by,0.9,r%2);
  }
  lWaveGroups.push(TS.group('twinLWave'+r,wSvg,'style="opacity:1;transform-box:fill-box;transform-origin:center"'));
 }
 const twinLeftEq=TS.group('twinLeftEq',trPill(129,258,'= '+d.full,{fs:23,h:36,minW:86,lit:true}),'style="opacity:0;transform-box:fill-box;transform-origin:center"');
 const twinLeft=TS.group('twinLeft',
  '<rect x="12" y="14" width="234" height="272" rx="14" fill="#0d2233" fill-opacity=".72" stroke="#85c8e0" stroke-width="1.6"/>'+
  trPill(129,39,d.n+' ÷ '+d.per,{fs:21,h:32,minW:110,maxW:216,accent:'#85c8e0'})+
  lSupplyBox+lEmptyPlates+lWaveGroups.join('')+twinLeftEq,
  'style="opacity:0"');

 // Center × factor connector (large 20 SVG px pill -> 12 CSS px at 360)
 const twinMid=TS.group('twinMid',
  '<path d="M250 154h60M304 148l6 6-6 6" fill="none" stroke="#7ef4c8" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>'+
  trPill(280,118,'× '+d.factor,{fs:20,h:32,minW:64,lit:true}),
  'style="opacity:0;transform-box:fill-box;transform-origin:center"');

 // Right panel (x=314..548): ALL 20 empty child plates visible first + top supply tray;
 // waves of 20 balls visibly travel down from top supply into each child's plate one ball per wave,
 // and `= 3` (`twinRightEq`) appears ONLY AFTER the final wave lands!
 const rSupplyBox='<rect x="326" y="61" width="210" height="24" rx="8" fill="#0a1c2a" fill-opacity=".7" stroke="#7ef4c8" stroke-opacity=".45" stroke-dasharray="4 3"/>';
 let rEmptySvg='';
 for(let idx=0;idx<sl.rKidsShow;idx++){
  const col=idx%sl.rCols,row=Math.floor(idx/sl.rCols);
  const x0=sl.gx+col*sl.cw+2,y0=sl.gy+row*sl.ch+2,w0=sl.cw-4,h0=sl.ch-4;
  rEmptySvg+='<rect x="'+x0.toFixed(1)+'" y="'+y0.toFixed(1)+'" width="'+w0.toFixed(1)+'" height="'+(h0*.52).toFixed(1)+'" rx="5" fill="#0a1c2a" stroke="#7ef4c8" stroke-opacity=".55" stroke-width=".85"/>';
  const cx=x0+w0/2,cy=y0+h0*.77;
  rEmptySvg+='<circle cx="'+cx.toFixed(1)+'" cy="'+(cy-2.8).toFixed(1)+'" r="2.6" fill="#f4c493"/>'+
   '<path d="M'+(cx-4).toFixed(1)+' '+(cy+4)+'L'+(cx-2.8).toFixed(1)+' '+(cy-.5)+'H'+(cx+2.8).toFixed(1)+'L'+(cx+4).toFixed(1)+' '+(cy+4)+'Z" fill="#5ec1da"/>';
 }

 // Supply balls waiting in top tray (one sub-row per wave; depletes as each wave is dealt!)
 const rSupplyWaves=[];
 const rDealWaves=[];
 for(let wv=0;wv<sl.rWaves;wv++){
  let supSvg='';
  for(let idx=0;idx<sl.rKidsShow;idx++){
   const sx=333+(idx+.5)*(196/Math.max(1,sl.rKidsShow));
   const sy=66+wv*(14/Math.max(1,sl.rWaves));
   supSvg+='<circle cx="'+sx.toFixed(1)+'" cy="'+sy.toFixed(1)+'" r="2.6" fill="'+TS.url(p+'ball')+'" stroke="#e4fbff" stroke-width=".35"/>';
  }
  rSupplyWaves.push(TS.group('twinRSup'+wv,supSvg,'style="opacity:0"'));

  // Dealt wave `wv`, split per row so every row starts strictly inside the top supply box (never overlapping header!)
  for(let row=0;row<sl.rRows;row++){
   let dealSvg='';
   for(let col=0;col<sl.rCols;col++){
    const idx=row*sl.rCols+col;
    if(idx>=sl.rKidsShow)break;
    const x0=sl.gx+col*sl.cw+2,y0=sl.gy+row*sl.ch+2,w0=sl.cw-4,h0=sl.ch-4;
    const bx=x0+(wv+.5)*(w0/Math.max(1,sl.rWaves));
    const by=y0+h0*.26;
    dealSvg+='<circle cx="'+bx.toFixed(1)+'" cy="'+by.toFixed(1)+'" r="3.0" fill="'+TS.url(p+'ball')+'" stroke="#e4fbff" stroke-width=".45"/>';
   }
   rDealWaves.push(TS.group('twinRWave'+wv+'r'+row,dealSvg,'style="opacity:0;transform-box:fill-box;transform-origin:center"'));
  }
 }

 const twinRightEq=TS.group('twinRightEq',trPill(431,258,'= '+d.secEach,{fs:23,h:36,minW:86,lit:true}),'style="opacity:0;transform-box:fill-box;transform-origin:center"');
 const twinRight=TS.group('twinRight',
  '<rect x="314" y="14" width="234" height="272" rx="14" fill="#0d2233" fill-opacity=".72" stroke="#7ef4c8" stroke-width="1.8"/>'+
  trPill(431,39,d.secN+' ÷ '+d.secPer,{fs:21,h:32,minW:124,maxW:218,lit:true})+
  rSupplyBox+rEmptySvg+rSupplyWaves.join('')+rDealWaves.join('')+twinRightEq,
  'style="opacity:0"');

 return TB.board(p)+trDefs(p)+singleShare+twinLeft+twinMid+twinRight;
}

// ==================== COMPLETE STATE SETTER ====================
function applyTrState(L,s,stateName){
 const d=trNorm(s);
 if(d.mode==='fill'){
  const fl=fillLayout(d);
  const isTbl=stateName==='table';
  const isFilled=stateName==='filled';
  const isDone=stateName==='done';
  const isThree=stateName==='three';
  TS.opacity(L,'mainFillLayer',isThree?0:1);
  TS.opacity(L,'threeLayer',isThree?1:0);
  if(fl.liveSteps&&d.full>0){
   for(let k=0;k<=d.full;k++){
    const show=(isTbl&&k===0)||(isFilled&&k===d.full);
    if(TS.find(L,'srcStep'+k))TS.opacity(L,'srcStep'+k,show?1:0);
   }
  }else{
   if(TS.find(L,'srcStep0'))TS.opacity(L,'srcStep0',isTbl?1:0);
   if(TS.find(L,'srcStepEnd'))TS.opacity(L,'srcStepEnd',isFilled?1:0);
  }
  TS.opacity(L,'srcDonePill',isDone?1:0);
  TS.opacity(L,'singleEmpty',isTbl?1:0);
  TS.opacity(L,'filledCount',isFilled?1:0);
  TS.opacity(L,'doneCount',isDone?1:0);TS.scale(L,'doneCount','scale(1)');

  for(let i=0;i<d.full;i++){
   const r=fl.trayRects[i],sp=fl.srcPts[i]||{x:fl.srcCx,y:fl.srcCy};
   const dx=(sp.x-(r.x+r.w/2)).toFixed(1),dy=(sp.y-(r.y+r.h/2)).toFixed(1);
   TS.opacity(L,'fullShell'+i,isFilled||isDone?1:0);
   TS.scale(L,'fullShell'+i,'scale(1)');
   TS.opacity(L,'fullBatch'+i,isThree?0:1);
   const sc0=d.look==='bus'?' scale(0.72)':'';
   TS.scale(L,'fullBatch'+i,isTbl?'translate('+dx+'px,'+dy+'px)'+sc0:'translate(0px,0px)');
  }
  if(d.rem>0&&fl.trayRects[d.full]){
   const r=fl.trayRects[d.full],sp=fl.srcPts[d.full]||{x:fl.srcCx,y:fl.srcCy};
   const dx=(sp.x-(r.x+r.w/2)).toFixed(1),dy=(sp.y-(r.y+r.h/2)).toFixed(1);
   if(TS.find(L,'extraEmptyShell'))TS.opacity(L,'extraEmptyShell',isFilled?1:0);
   if(TS.find(L,'extraFullShell'))TS.opacity(L,'extraFullShell',isDone?1:0);
   if(TS.find(L,'remBatch')){
    TS.opacity(L,'remBatch',isThree?0:1);
    const sc0=d.look==='bus'?' scale(0.72)':'';
    TS.scale(L,'remBatch',isDone?'translate(0px,0px)':'translate('+dx+'px,'+dy+'px)'+sc0);
   }
  }
  for(let i=0;i<3;i++){TS.opacity(L,'threeCard'+i,isThree?1:0);TS.scale(L,'threeCard'+i,'scale(1)')}
  return;
 }

 // share mode
 const sl=shareLayout(d);
 const isTbl=stateName==='table';
 const isTwins=stateName==='twins';
 const isShared=stateName==='filled'||stateName==='done';
 TS.opacity(L,'shareSingle',isTwins?0:1);
 TS.opacity(L,'tblCount',isTbl?1:0);
 if(TS.find(L,'remBadge'))TS.opacity(L,'remBadge',isShared?1:0);
 for(let i=0;i<sl.kidsShow;i++)TS.opacity(L,'kidCount'+i,isShared?1:0);
 for(let i=0;i<sl.itemsShow;i++){
  const pt=isShared?sl.endPts[i]:sl.tblPts[i];
  TS.scale(L,'shItem'+i,'translate('+pt.x.toFixed(1)+'px,'+pt.y.toFixed(1)+'px)');
 }
 TS.opacity(L,'twinLeft',isTwins?1:0);
 TS.opacity(L,'twinLeftEq',isTwins?1:0);TS.scale(L,'twinLeftEq','scale(1)');
 for(let r=0;r<sl.lWaves;r++){
  if(TS.find(L,'twinLWave'+r)){TS.opacity(L,'twinLWave'+r,isTwins?1:0);TS.scale(L,'twinLWave'+r,'translate(0px,0px)')}
 }
 TS.opacity(L,'twinMid',isTwins?1:0);TS.scale(L,'twinMid','scale(1)');
 TS.opacity(L,'twinRight',isTwins?1:0);
 TS.opacity(L,'twinRightEq',isTwins?1:0);TS.scale(L,'twinRightEq','scale(1)');
 for(let wv=0;wv<sl.rWaves;wv++){
  if(TS.find(L,'twinRSup'+wv))TS.opacity(L,'twinRSup'+wv,0);
  for(let row=0;row<sl.rRows;row++){
   const id='twinRWave'+wv+'r'+row;
   if(TS.find(L,id)){TS.opacity(L,id,isTwins?1:0);TS.scale(L,id,'translate(0px,0px)')}
  }
 }
}

// ==================== MOVEMENTS (continuous visible transfer, held to 1.0) ====================
function addLiveStepMoves(L,d,fl,moves,startT,spanT,ms,fadeFinalAt){
 if(fl.liveSteps&&d.full>0){
  for(let k=0;k<=d.full;k++){
   const el='srcStep'+k;
   if(!TS.find(L,el))continue;
   const tIn=k===0?0:(startT+((k-1)/Math.max(1,d.full))*spanT);
   const tOut=k<d.full?(startT+(k/Math.max(1,d.full))*spanT):fadeFinalAt;
   const frames=[];
   if(k===0){
    frames.push([0,{opacity:1}],[Math.max(0.01,tOut-0.01),{opacity:1}],[Math.min(0.99,tOut+0.015),{opacity:0}],[1,{opacity:0}]);
   }else if(tOut===null){
    frames.push([0,{opacity:0}],[Math.max(0.01,tIn-0.01),{opacity:0}],[Math.min(0.99,tIn+0.015),{opacity:1}],[1,{opacity:1}]);
   }else{
    frames.push([0,{opacity:0}],[Math.max(0.01,tIn-0.01),{opacity:0}],[Math.min(0.98,tIn+0.015),{opacity:1}],[Math.max(tIn+0.02,tOut-0.01),{opacity:1}],[Math.min(0.99,tOut+0.02),{opacity:0}],[1,{opacity:0}]);
   }
   moves.push(TS.key(L,el,tTimed(frames),0,ms));
  }
 }else{
  const tSwitch=startT+spanT;
  if(TS.find(L,'srcStep0')){
   moves.push(TS.key(L,'srcStep0',tTimed([[0,{opacity:1}],[Math.max(0.05,tSwitch-0.04),{opacity:1}],[Math.min(0.95,tSwitch+0.04),{opacity:0}],[1,{opacity:0}]]),0,ms));
  }
  if(TS.find(L,'srcStepEnd')){
   const endFrames=fadeFinalAt===null
    ?[[0,{opacity:0}],[Math.max(0.05,tSwitch-0.02),{opacity:0}],[Math.min(0.95,tSwitch+0.06),{opacity:1}],[1,{opacity:1}]]
    :[[0,{opacity:0}],[Math.max(0.05,tSwitch-0.02),{opacity:0}],[Math.min(0.90,tSwitch+0.04),{opacity:1}],[Math.max(tSwitch+0.05,fadeFinalAt-0.02),{opacity:1}],[Math.min(0.98,fadeFinalAt+0.04),{opacity:0}],[1,{opacity:0}]];
   moves.push(TS.key(L,'srcStepEnd',tTimed(endFrames),0,ms));
  }
 }
}

function playTrFill(L,s,ms){
 const d=trNorm(s),moves=[];
 if(d.mode==='fill'){
  const fl=fillLayout(d);
  moves.push(TS.key(L,'singleEmpty',tTimed([[0,{opacity:1}],[.05,{opacity:1}],[.12,{opacity:0}],[1,{opacity:0}]]),0,ms));
  // Source pile stays visible; each batch physically transfers from left pile into tray[i] as source count ticks down!
  for(let i=0;i<d.full;i++){
   const r=fl.trayRects[i],sp=fl.srcPts[i]||{x:fl.srcCx,y:fl.srcCy};
   const dx=(sp.x-(r.x+r.w/2)).toFixed(1),dy=(sp.y-(r.y+r.h/2)).toFixed(1);
   const t0=0.08+(i/Math.max(1,d.full))*0.62;
   const t1=Math.min(0.82,t0+0.12);
   moves.push(TS.key(L,'fullShell'+i,tTimed([
    [0,{opacity:0,transform:'scale(0.88)'}],
    [Math.max(0.06,t0-0.04),{opacity:0,transform:'scale(0.88)'}],
    [t0+0.02,{opacity:1,transform:'scale(1)'}],
    [1,{opacity:1,transform:'scale(1)'}]
   ]),0,ms));
   moves.push(TS.key(L,'fullBatch'+i,tTimed([
    [0,{transform:'translate('+dx+'px,'+dy+'px)'+(d.look==='bus'?' scale(0.72)':'')}],
    [t0,{transform:'translate('+dx+'px,'+dy+'px)'+(d.look==='bus'?' scale(0.72)':'')}],
    [t1,{transform:'translate(0px,0px)'}],
    [1,{transform:'translate(0px,0px)'}]
   ]),0,ms));
  }
  addLiveStepMoves(L,d,fl,moves,0.08,0.62,ms,null);
  if(TS.find(L,'extraEmptyShell')){
   moves.push(TS.key(L,'extraEmptyShell',tTimed([[0,{opacity:0}],[.80,{opacity:0}],[.90,{opacity:1}],[1,{opacity:1}]]),0,ms));
  }
  moves.push(TS.key(L,'filledCount',tTimed([[0,{opacity:0}],[.80,{opacity:0}],[.90,{opacity:1}],[1,{opacity:1}]]),0,ms));
  return moves;
 }

 // share mode
 const sl=shareLayout(d);
 moves.push(TS.key(L,'tblCount',tTimed([[0,{opacity:1}],[.08,{opacity:1}],[.20,{opacity:0}],[1,{opacity:0}]]),0,ms));
 for(let i=0;i<sl.itemsShow;i++){
  const a=sl.tblPts[i],b=sl.endPts[i];
  const t0=0.08+(i/Math.max(1,sl.itemsShow))*0.58;
  const t1=Math.min(0.82,t0+0.16);
  const tr0='translate('+a.x.toFixed(1)+'px,'+a.y.toFixed(1)+'px)';
  const tr1='translate('+b.x.toFixed(1)+'px,'+b.y.toFixed(1)+'px)';
  moves.push(TS.key(L,'shItem'+i,tTimed([
   [0,{transform:tr0}],[t0,{transform:tr0}],[t1,{transform:tr1}],[1,{transform:tr1}]
  ]),0,ms));
 }
 for(let i=0;i<sl.kidsShow;i++){
  moves.push(TS.key(L,'kidCount'+i,tTimed([[0,{opacity:0}],[.74,{opacity:0}],[.86,{opacity:1}],[1,{opacity:1}]]),0,ms));
 }
 if(TS.find(L,'remBadge')){
  moves.push(TS.key(L,'remBadge',tTimed([[0,{opacity:0}],[.78,{opacity:0}],[.90,{opacity:1}],[1,{opacity:1}]]),0,ms));
 }
 return moves;
}

function playTrMore(L,s,ms){
 const d=trNorm(s),moves=[];
 if(d.mode!=='fill')return moves;
 const fl=fillLayout(d);
 // Physically transfer the actual `remBatch` from the left source zone straight into the waiting extra tray!
 if(d.rem>0&&fl.trayRects[d.full]){
  const r=fl.trayRects[d.full],sp=fl.srcPts[d.full]||{x:fl.srcCx,y:fl.srcCy};
  const dx=(sp.x-(r.x+r.w/2)).toFixed(1),dy=(sp.y-(r.y+r.h/2)).toFixed(1);
  if(TS.find(L,'remBatch')){
   moves.push(TS.key(L,'remBatch',tTimed([
    [0,{transform:'translate('+dx+'px,'+dy+'px)'+(d.look==='bus'?' scale(0.72)':'')}],
    [.12,{transform:'translate('+dx+'px,'+dy+'px)'+(d.look==='bus'?' scale(0.72)':'')}],
    [.64,{transform:'translate(0px,0px)'}],
    [1,{transform:'translate(0px,0px)'}]
   ]),0,ms));
  }
  if(TS.find(L,'extraEmptyShell')){
   moves.push(TS.key(L,'extraEmptyShell',tTimed([[0,{opacity:1}],[.50,{opacity:1}],[.68,{opacity:0}],[1,{opacity:0}]]),0,ms));
  }
  if(TS.find(L,'extraFullShell')){
   moves.push(TS.key(L,'extraFullShell',tTimed([[0,{opacity:0}],[.50,{opacity:0}],[.68,{opacity:1}],[1,{opacity:1}]]),0,ms));
  }
 }
 const remKey=fl.liveSteps&&d.full>0?'srcStep'+d.full:'srcStepEnd';
 if(TS.find(L,remKey)){
  moves.push(TS.key(L,remKey,tTimed([[0,{opacity:1}],[.56,{opacity:1}],[.68,{opacity:0}],[1,{opacity:0}]]),0,ms));
 }
 moves.push(TS.key(L,'srcDonePill',tTimed([[0,{opacity:0}],[.62,{opacity:0}],[.74,{opacity:1}],[1,{opacity:1}]]),0,ms));
 moves.push(TS.key(L,'filledCount',tTimed([[0,{opacity:1}],[.64,{opacity:1}],[.74,{opacity:0}],[1,{opacity:0}]]),0,ms));
 moves.push(TS.key(L,'doneCount',tTimed([
  [0,{opacity:0,transform:'scale(0.85)'}],
  [.70,{opacity:0,transform:'scale(0.85)'}],
  [.86,{opacity:1,transform:'scale(1)'}],
  [1,{opacity:1,transform:'scale(1)'}]
 ]),0,ms));
 return moves;
}

function playTrRun(L,s,ms){
 const d=trNorm(s),moves=[];
 if(d.mode!=='fill')return playTrFill(L,s,ms);
 const fl=fillLayout(d);
 moves.push(TS.key(L,'singleEmpty',tTimed([[0,{opacity:1}],[.05,{opacity:1}],[.10,{opacity:0}],[1,{opacity:0}]]),0,ms));
 for(let i=0;i<d.full;i++){
  const r=fl.trayRects[i],sp=fl.srcPts[i]||{x:fl.srcCx,y:fl.srcCy};
  const dx=(sp.x-(r.x+r.w/2)).toFixed(1),dy=(sp.y-(r.y+r.h/2)).toFixed(1);
  const t0=0.08+(i/Math.max(1,d.full))*0.38;
  const t1=Math.min(0.56,t0+0.12);
  moves.push(TS.key(L,'fullShell'+i,tTimed([
   [0,{opacity:0,transform:'scale(0.88)'}],
   [Math.max(0.05,t0-0.04),{opacity:0,transform:'scale(0.88)'}],
   [t0+0.02,{opacity:1,transform:'scale(1)'}],
   [1,{opacity:1,transform:'scale(1)'}]
  ]),0,ms));
  moves.push(TS.key(L,'fullBatch'+i,tTimed([
   [0,{transform:'translate('+dx+'px,'+dy+'px)'+(d.look==='bus'?' scale(0.72)':'')}],
   [t0,{transform:'translate('+dx+'px,'+dy+'px)'+(d.look==='bus'?' scale(0.72)':'')}],
   [t1,{transform:'translate(0px,0px)'}],
   [1,{transform:'translate(0px,0px)'}]
  ]),0,ms));
 }
 addLiveStepMoves(L,d,fl,moves,0.08,0.38,ms,0.78);
 if(d.rem>0&&fl.trayRects[d.full]){
  const r=fl.trayRects[d.full],sp=fl.srcPts[d.full]||{x:fl.srcCx,y:fl.srcCy};
  const dx=(sp.x-(r.x+r.w/2)).toFixed(1),dy=(sp.y-(r.y+r.h/2)).toFixed(1);
  if(TS.find(L,'extraEmptyShell')){
   moves.push(TS.key(L,'extraEmptyShell',tTimed([[0,{opacity:0}],[.58,{opacity:0}],[.64,{opacity:1}],[.78,{opacity:1}],[.86,{opacity:0}],[1,{opacity:0}]]),0,ms));
  }
  if(TS.find(L,'extraFullShell')){
   moves.push(TS.key(L,'extraFullShell',tTimed([[0,{opacity:0}],[.76,{opacity:0}],[.86,{opacity:1}],[1,{opacity:1}]]),0,ms));
  }
  if(TS.find(L,'remBatch')){
   moves.push(TS.key(L,'remBatch',tTimed([
    [0,{transform:'translate('+dx+'px,'+dy+'px)'+(d.look==='bus'?' scale(0.72)':'')}],
    [.66,{transform:'translate('+dx+'px,'+dy+'px)'+(d.look==='bus'?' scale(0.72)':'')}],
    [.84,{transform:'translate(0px,0px)'}],
    [1,{transform:'translate(0px,0px)'}]
   ]),0,ms));
  }
 }
 moves.push(TS.key(L,'srcDonePill',tTimed([[0,{opacity:0}],[.78,{opacity:0}],[.86,{opacity:1}],[1,{opacity:1}]]),0,ms));
 moves.push(TS.key(L,'doneCount',tTimed([
  [0,{opacity:0,transform:'scale(0.85)'}],
  [.82,{opacity:0,transform:'scale(0.85)'}],
  [.92,{opacity:1,transform:'scale(1)'}],
  [1,{opacity:1,transform:'scale(1)'}]
 ]),0,ms));
 return moves;
}

function playTrThree(L,s,ms){
 const d=trNorm(s),moves=[];
 if(d.mode!=='fill')return moves;
 moves.push(TS.key(L,'mainFillLayer',tTimed([[0,{opacity:1}],[.08,{opacity:1}],[.20,{opacity:0}],[1,{opacity:0}]]),0,ms));
 moves.push(TS.key(L,'threeLayer',tTimed([[0,{opacity:0}],[.16,{opacity:0}],[.22,{opacity:1}],[1,{opacity:1}]]),0,ms));
 for(let i=0;i<3;i++){
  const t0=0.20+i*0.22,t1=t0+0.18;
  moves.push(TS.key(L,'threeCard'+i,tTimed([
   [0,{opacity:0,transform:'scale(0.86)'}],
   [t0,{opacity:0,transform:'scale(0.86)'}],
   [t1,{opacity:1,transform:'scale(1)'}],
   [1,{opacity:1,transform:'scale(1)'}]
  ]),0,ms));
 }
 return moves;
}

function playTrTwice(L,s,ms){
 const d=trNorm(s),moves=[];
 if(d.mode!=='share')return moves;
 const sl=shareLayout(d);
 moves.push(TS.key(L,'shareSingle',tTimed([[0,{opacity:1}],[.05,{opacity:1}],[.12,{opacity:0}],[1,{opacity:0}]]),0,ms));

 // 1) Left panel appears with empty plates, then deals balls wave by wave from top supply -> plates, THEN shows `= 3`!
 moves.push(TS.key(L,'twinLeft',tTimed([[0,{opacity:0}],[.10,{opacity:0}],[.16,{opacity:1}],[1,{opacity:1}]]),0,ms));
 const lDy=(sl.lSupplyY-sl.lEndY).toFixed(1);
 for(let r=0;r<sl.lWaves;r++){
  const t0=0.17+(r/Math.max(1,sl.lWaves))*0.18;
  const t1=Math.min(0.38,t0+0.09);
  moves.push(TS.key(L,'twinLWave'+r,tTimed([
   [0,{opacity:1,transform:'translate(0px,'+lDy+'px)'}],
   [t0,{opacity:1,transform:'translate(0px,'+lDy+'px)'}],
   [t1,{opacity:1,transform:'translate(0px,0px)'}],
   [1,{opacity:1,transform:'translate(0px,0px)'}]
  ]),0,ms));
 }
 moves.push(TS.key(L,'twinLeftEq',tTimed([
  [0,{opacity:0,transform:'scale(0.85)'}],
  [.38,{opacity:0,transform:'scale(0.85)'}],
  [.44,{opacity:1,transform:'scale(1)'}],
  [1,{opacity:1,transform:'scale(1)'}]
 ]),0,ms));

 // 2) Center × factor connector
 moves.push(TS.key(L,'twinMid',tTimed([
  [0,{opacity:0,transform:'scale(0.82)'}],
  [.44,{opacity:0,transform:'scale(0.82)'}],
  [.50,{opacity:1,transform:'scale(1.08)'}],
  [.54,{opacity:1,transform:'scale(1)'}],
  [1,{opacity:1,transform:'scale(1)'}]
 ]),0,ms));

 // 3) Right panel appears with ALL 20 empty plates + full top supply; NO `= 3` yet!
 moves.push(TS.key(L,'twinRight',tTimed([[0,{opacity:0}],[.50,{opacity:0}],[.56,{opacity:1}],[1,{opacity:1}]]),0,ms));
 for(let wv=0;wv<sl.rWaves;wv++){
  const t0=0.58+(wv/Math.max(1,sl.rWaves))*0.26;
  const t1=Math.min(0.88,t0+0.11);
  // Supply wave sits in top tray until t0, then depletes as each row travels from the supply box onto its plates!
  if(TS.find(L,'twinRSup'+wv)){
   moves.push(TS.key(L,'twinRSup'+wv,tTimed([
    [0,{opacity:1}],
    [t0,{opacity:1}],
    [Math.min(0.90,t0+0.04),{opacity:0}],
    [1,{opacity:0}]
   ]),0,ms));
  }
  for(let row=0;row<sl.rRows;row++){
   const id='twinRWave'+wv+'r'+row;
   if(!TS.find(L,id))continue;
   const rowBallY=sl.gy+row*sl.ch+2+(sl.ch-4)*0.26;
   const rowDy=(sl.rSupplyY-rowBallY).toFixed(1);
   const rt0=Math.min(0.84,t0+row*0.008);
   const rt1=Math.min(0.88,t1+row*0.006);
   moves.push(TS.key(L,id,tTimed([
    [0,{opacity:0,transform:'translate(0px,'+rowDy+'px)'}],
    [Math.max(0.54,rt0-0.008),{opacity:0,transform:'translate(0px,'+rowDy+'px)'}],
    [rt0+0.006,{opacity:1,transform:'translate(0px,'+rowDy+'px)'}],
    [rt1,{opacity:1,transform:'translate(0px,0px)'}],
    [1,{opacity:1,transform:'translate(0px,0px)'}]
   ]),0,ms));
  }
 }
 // 4) ONLY AFTER all waves have visibly landed on the 20 plates does `= 3` appear!
 moves.push(TS.key(L,'twinRightEq',tTimed([
  [0,{opacity:0,transform:'scale(0.85)'}],
  [.89,{opacity:0,transform:'scale(0.85)'}],
  [.95,{opacity:1,transform:'scale(1)'}],
  [1,{opacity:1,transform:'scale(1)'}]
 ]),0,ms));
 return moves;
}

function drawTrCover(s){
 const d=trNorm(s),p=TP+'c';
 return TB.svg(d.mode==='share'?drawShareBack(p,d):drawFillBack(p,d));
}

scene('trays',{
 set:{n:140,per:12,mode:'fill',look:'baklava',second:{}},
 things:['tray'],
 draw:(L,s)=>{
  const d=trNorm(s);
  const back=d.mode==='share'?drawShareBack(TP,d):drawFillBack(TP,d);
  // Generous tap target covering the empty container / extra tray area (>= 75x75 CSS px on 360x640)
  const box=d.mode==='share'?[280,22,260,88]:[366,100,180,148];
  return L.full('<g stroke="none">'+back+'</g>')+
   L.piece('tray',TB.svg('<rect width="'+box[2]+'" height="'+box[3]+'" fill="none"/>','0 0 '+box[2]+' '+box[3]),box,{tap:'The empty tray',also:'disabled'});
 },
 states:Object.fromEntries(['table','filled','done','three','twins'].map(k=>[k,(L,s)=>applyTrState(L,s,k)])),
 moves:{
  fill:{from:'table',to:'filled',ms:5000,play:(L,s)=>playTrFill(L,s,5000)},
  more:{from:'filled',to:'done',ms:3000,play:(L,s)=>playTrMore(L,s,3000)},
  run:{from:'table',to:'done',ms:6000,play:(L,s)=>playTrRun(L,s,6000)},
  three:{from:'filled',to:'three',ms:4200,play:(L,s)=>playTrThree(L,s,4200)},
  twice:{from:'table',to:'twins',ms:6600,play:(L,s)=>playTrTwice(L,s,6600)}
 },
 cover:s=>drawTrCover(s)
});
