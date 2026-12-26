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

// Large, crisp pills (>= 21-24 SVG px -> >= 12.6-14.4 CSS px on 360px phone!)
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
 const fitFs=raw.length*fs*0.56+16>w?Math.max(15,(w-16)/(raw.length*0.56)):fs;
 return '<rect x="'+x.toFixed(1)+'" y="'+y.toFixed(1)+'" width="'+w.toFixed(1)+'" height="'+h+'" rx="9" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+(opts.lit||opts.rem?2:1.5)+'"/>'+
  TB.type(x+w/2,y+h*.70,tEsc(raw),fitFs,ink);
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
// Left source pile zone: x=14..158, y=56..254 (stays visible and visibly depletes batch by batch!)
// Right trays/buses grid: x=174..546, y=50..286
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
  const jx=d.look==='bus'?8:22;srcPts.push({x:srcCx+Math.cos(thA)*jx*f,y:srcCy+Math.sin(thA)*46*f});
 }
 return {trayRects,tw,th,srcCx,srcCy,srcPts};
}

function drawFillBack(p,d){
 const fl=fillLayout(d);

 // Persistent Left Source Zone (never vanishes — depletes batch by batch down to the actual remainder!)
 const srcZone='<rect x="14" y="54" width="144" height="226" rx="14" fill="#0d2233" fill-opacity=".62" stroke="#85bcd0" stroke-opacity=".35" stroke-width="1.5" stroke-dasharray="5 4"/>';
 const srcZero=d.n===0?'<circle cx="86" cy="158" r="8" fill="none" stroke="#85c4d6" stroke-width="1.6" stroke-dasharray="3 2"/>':'';

 // Neutral `table` state shows ONLY source total `n` (top left) + ONE empty container on the right with `per`!
 const srcTotalPill=TS.group('srcTotalPill',trPill(86,26,d.n,{fs:23,h:34,minW:72,accent:'#f3ae5b'}),'style="opacity:1"');
 const srcRemPill=d.rem>0
  ?TS.group('srcRemPill',trPill(86,26,d.rem,{fs:23,h:34,minW:64,rem:true}),'style="opacity:0"')
  :TS.group('srcRemPill',trPill(86,26,'0',{fs:22,h:34,minW:56,accent:'#85c8e0'}),'style="opacity:0"');
 const srcDonePill=TS.group('srcDonePill',trPill(86,26,'0',{fs:22,h:34,minW:56,lit:true}),'style="opacity:0"');

 const singleEmpty=TS.group('singleEmpty',
  drawContainerShell(p,d.look,290,104,152,92,d.per,{empty:d.look!=='bus'})+
  trPill(366,226,d.per,{fs:22,h:34,minW:64,accent:'#7ef4c8'}),
  'style="opacity:1"');

 // Full trays/buses: shells appear cleanly, and each batch of items physically transfers from its pile position into tray[i]!
 const fullShells=Array.from({length:d.full},(_,i)=>{
  const r=fl.trayRects[i];
  return TS.group('fullShell'+i,drawContainerShell(p,d.look,r.x,r.y,r.w,r.h,d.per,{}),'style="opacity:0;transform-box:fill-box;transform-origin:center"');
 }).join('');

 const fullBatches=Array.from({length:d.full},(_,i)=>{
  const r=fl.trayRects[i];
  // Items drawn in tray[i]'s coordinate space; in `table` state translated back to left pile (srcPts[i])!
  return TS.group('fullBatch'+i,drawContainerItems(p,d.look,r.x,r.y,r.w,r.h,d.per,d.per),'style="opacity:1;transform-box:fill-box;transform-origin:center"');
 }).join('');

 // Remainder batch: drawn in the final extra tray slot (extraSlot) so in `table` & `filled` it sits in the left source zone,
 // and in `more` / `run` it visibly slides from the left source zone straight into the waiting extra tray!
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

 // Top right count pills (large 23 SVG px -> 13.8 CSS px at 360)
 const filledCountPill=TS.group('filledCount',
  trPill(360,26,d.full+(d.rem>0?'  +  '+d.rem:''),{fs:23,h:34,minW:108,accent:'#8cc8dc'}),
  'style="opacity:0"');
 const doneCountPill=TS.group('doneCount',
  trPill(360,26,d.totalTrays,{fs:24,h:36,minW:76,lit:true}),
  'style="opacity:0;transform-box:fill-box;transform-origin:center"');

 const mainFillLayer=TS.group('mainFillLayer',
  srcZone+srcZero+srcTotalPill+srcRemPill+srcDonePill+singleEmpty+fullShells+remEmptyShell+remFullShell+fullBatches+remBatch+filledCountPill+doneCountPill,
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
  trPill(100,224,d.totalTrays,{fs:24,h:40,minW:80,lit:true}),
  'style="opacity:0;transform-box:fill-box;transform-origin:center"');

 const c2=TS.group('threeCard1',
  '<rect x="196" y="34" width="168" height="232" rx="14" fill="#0d2233" fill-opacity=".82" stroke="#85c8e0" stroke-width="1.8"/>'+
  miniGrid(d.full,false,210,58,140,116)+
  trPill(280,224,d.full,{fs:24,h:40,minW:80,accent:'#85c8e0'}),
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
  trPill(460,224,d.rem,{fs:24,h:40,minW:80,rem:true}),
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

 // Items drawn:
 // - Exact mode: all `n` items (`full * per` dealt + `rem` uncut on table)
 // - Grouped mode: `kidsShow * Math.min(6, full)` dealt onto representative plates + `Math.min(8, rem)` uncut on table (0 when rem===0!)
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
 return {grouped,kidsShow,kidsX,slotW,perPlateDraw,dealtCount,remDraw,itemsShow,tblPts,endPts};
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

 // When grouped (per > 6), show honest explicit child count card `… × per` on the right!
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
 // Left panel (x: 12..246): first story (exact plates)
 const lKids=Math.min(4,d.per);
 let lArt='';
 for(let k=0;k<lKids;k++){
  const kx=64+k*(130/Math.max(1,lKids-1||1));
  const cx=lKids===1?129:kx;
  lArt+='<rect x="'+(cx-38).toFixed(1)+'" y="84" width="76" height="64" rx="10" fill="#0a1c2a" stroke="#85c8e0" stroke-opacity=".55"/>';
  const showE=Math.min(6,d.full);
  for(let j=0;j<showE;j++){
   const bx=cx+(j%3-Math.min(2,showE-1)/2)*20,by=106+Math.floor(j/3)*20;
   lArt+=d.look==='balls'?ballIcon(p,bx,by,7.5):sweetIcon(p,bx,by,0.9,j%2);
  }
  lArt+=childIcon(cx,176,1.1);
 }
 const twinLeft=TS.group('twinLeft',
  '<rect x="12" y="14" width="234" height="272" rx="14" fill="#0d2233" fill-opacity=".72" stroke="#85c8e0" stroke-width="1.6"/>'+
  trPill(129,44,d.n+' ÷ '+d.per,{fs:21,h:34,minW:110,maxW:216,accent:'#85c8e0'})+
  lArt+
  trPill(129,254,'= '+d.full,{fs:23,h:36,minW:86,lit:true}),
  'style="opacity:0"');

 // Center × factor connector (large 20 SVG px pill -> 12 CSS px at 360)
 const twinMid=TS.group('twinMid',
  '<path d="M250 154h60M304 148l6 6-6 6" fill="none" stroke="#7ef4c8" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>'+
  trPill(280,118,'× '+d.factor,{fs:20,h:32,minW:64,lit:true}),
  'style="opacity:0;transform-box:fill-box;transform-origin:center"');

 // Right panel (x: 314..548): ACTUALLY DISTRIBUTE `secN` balls into `secPer` children (e.g. 20 children × 3 balls each = 60!)
 // Arrange up to 20 mini child-plates in a clean 5×4 grid where EVERY child visibly holds `secEach` balls on their plate!
 const rKidsShow=Math.min(20,d.secPer);
 const rCols=rKidsShow<=4?rKidsShow:rKidsShow<=12?4:5;
 const rRows=Math.ceil(rKidsShow/rCols);
 const gx=322,gy=76,gw=218,gh=148;
 const cw=gw/rCols,ch=gh/rRows;
 const perMiniDraw=Math.min(6,d.secEach);
 const rRowGroups=[];
 for(let row=0;row<rRows;row++){
  let rowSvg='';
  for(let col=0;col<rCols;col++){
   const idx=row*rCols+col;
   if(idx>=rKidsShow)break;
   const x0=gx+col*cw+2,y0=gy+row*ch+2,w0=cw-4,h0=ch-4;
   // Mini plate + exact `secEach` balls distributed right onto this child's plate + mini child below!
   rowSvg+='<rect x="'+x0.toFixed(1)+'" y="'+y0.toFixed(1)+'" width="'+w0.toFixed(1)+'" height="'+(h0*.52).toFixed(1)+'" rx="5" fill="#0a1c2a" stroke="#7ef4c8" stroke-opacity=".5" stroke-width=".8"/>';
   for(let b=0;b<perMiniDraw;b++){
    const bx=x0+(b+.5)*(w0/Math.max(1,perMiniDraw));
    const by=y0+h0*.26;
    rowSvg+='<circle cx="'+bx.toFixed(1)+'" cy="'+by.toFixed(1)+'" r="3.1" fill="'+TS.url(p+'ball')+'" stroke="#e4fbff" stroke-width=".45"/>';
   }
   const cx=x0+w0/2,cy=y0+h0*.76;
   rowSvg+='<circle cx="'+cx.toFixed(1)+'" cy="'+(cy-3).toFixed(1)+'" r="2.8" fill="#f4c493"/>'+
    '<path d="M'+(cx-4.2).toFixed(1)+' '+(cy+4.2)+'L'+(cx-3).toFixed(1)+' '+(cy-.5)+'H'+(cx+3).toFixed(1)+'L'+(cx+4.2).toFixed(1)+' '+(cy+4.2)+'Z" fill="#5ec1da"/>';
  }
  rRowGroups.push(TS.group('twinRow'+row,rowSvg,'style="opacity:0;transform-box:fill-box;transform-origin:center"'));
 }

 const twinRight=TS.group('twinRight',
  '<rect x="314" y="14" width="234" height="272" rx="14" fill="#0d2233" fill-opacity=".72" stroke="#7ef4c8" stroke-width="1.8"/>'+
  trPill(431,44,d.secN+' ÷ '+d.secPer,{fs:21,h:34,minW:124,maxW:218,lit:true})+
  rRowGroups.join('')+
  trPill(431,254,'= '+d.secEach,{fs:23,h:36,minW:86,lit:true}),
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
  TS.opacity(L,'srcTotalPill',isTbl?1:0);
  TS.opacity(L,'srcRemPill',isFilled?1:0);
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
   const sc0=d.look==='bus'?' scale(0.72)':'';TS.scale(L,'fullBatch'+i,isTbl?'translate('+dx+'px,'+dy+'px)'+sc0:'translate(0px,0px)');
  }
  if(d.rem>0&&fl.trayRects[d.full]){
   const r=fl.trayRects[d.full],sp=fl.srcPts[d.full]||{x:fl.srcCx,y:fl.srcCy};
   const dx=(sp.x-(r.x+r.w/2)).toFixed(1),dy=(sp.y-(r.y+r.h/2)).toFixed(1);
   if(TS.find(L,'extraEmptyShell'))TS.opacity(L,'extraEmptyShell',isFilled?1:0);
   if(TS.find(L,'extraFullShell'))TS.opacity(L,'extraFullShell',isDone?1:0);
   if(TS.find(L,'remBatch')){
    TS.opacity(L,'remBatch',isThree?0:1);
    const sc0=d.look==='bus'?' scale(0.72)':'';TS.scale(L,'remBatch',isDone?'translate(0px,0px)':'translate('+dx+'px,'+dy+'px)'+sc0);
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
 TS.opacity(L,'twinMid',isTwins?1:0);TS.scale(L,'twinMid','scale(1)');
 TS.opacity(L,'twinRight',isTwins?1:0);
 for(let row=0;row<4;row++){
  if(TS.find(L,'twinRow'+row)){TS.opacity(L,'twinRow'+row,isTwins?1:0);TS.scale(L,'twinRow'+row,'translate(0px,0px)')}
 }
}

// ==================== MOVEMENTS (continuous visible transfer, held to 1.0) ====================
function playTrFill(L,s,ms){
 const d=trNorm(s),moves=[];
 if(d.mode==='fill'){
  const fl=fillLayout(d);
  moves.push(TS.key(L,'singleEmpty',tTimed([[0,{opacity:1}],[.05,{opacity:1}],[.12,{opacity:0}],[1,{opacity:0}]]),0,ms));
  // Source pile stays visible; each batch physically transfers from left pile into tray[i]!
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
  // Remainder stays visible in the left pile the whole time; counter switches from `n` -> `rem` once full trays finish!
  moves.push(TS.key(L,'srcTotalPill',tTimed([[0,{opacity:1}],[.74,{opacity:1}],[.82,{opacity:0}],[1,{opacity:0}]]),0,ms));
  moves.push(TS.key(L,'srcRemPill',tTimed([[0,{opacity:0}],[.76,{opacity:0}],[.84,{opacity:1}],[1,{opacity:1}]]),0,ms));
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
 moves.push(TS.key(L,'srcRemPill',tTimed([[0,{opacity:1}],[.56,{opacity:1}],[.68,{opacity:0}],[1,{opacity:0}]]),0,ms));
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
 moves.push(TS.key(L,'srcTotalPill',tTimed([[0,{opacity:1}],[.52,{opacity:1}],[.58,{opacity:0}],[1,{opacity:0}]]),0,ms));
 if(d.rem>0&&fl.trayRects[d.full]){
  const r=fl.trayRects[d.full],sp=fl.srcPts[d.full]||{x:fl.srcCx,y:fl.srcCy};
  const dx=(sp.x-(r.x+r.w/2)).toFixed(1),dy=(sp.y-(r.y+r.h/2)).toFixed(1);
  moves.push(TS.key(L,'srcRemPill',tTimed([[0,{opacity:0}],[.54,{opacity:0}],[.60,{opacity:1}],[.74,{opacity:1}],[.80,{opacity:0}],[1,{opacity:0}]]),0,ms));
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
 moves.push(TS.key(L,'shareSingle',tTimed([[0,{opacity:1}],[.08,{opacity:1}],[.18,{opacity:0}],[1,{opacity:0}]]),0,ms));
 moves.push(TS.key(L,'twinLeft',tTimed([[0,{opacity:0}],[.14,{opacity:0}],[.30,{opacity:1}],[1,{opacity:1}]]),0,ms));
 moves.push(TS.key(L,'twinMid',tTimed([
  [0,{opacity:0,transform:'scale(0.82)'}],
  [.34,{opacity:0,transform:'scale(0.82)'}],
  [.44,{opacity:1,transform:'scale(1.08)'}],
  [.50,{opacity:1,transform:'scale(1)'}],
  [1,{opacity:1,transform:'scale(1)'}]
 ]),0,ms));
 moves.push(TS.key(L,'twinRight',tTimed([[0,{opacity:0}],[.46,{opacity:0}],[.56,{opacity:1}],[1,{opacity:1}]]),0,ms));
 // Visibly distribute the 20 mini child-plates (3 balls on each plate) row by row!
 for(let row=0;row<4;row++){
  if(TS.find(L,'twinRow'+row)){
   const t0=0.54+row*0.09,t1=Math.min(0.92,t0+0.12);
   moves.push(TS.key(L,'twinRow'+row,tTimed([
    [0,{opacity:0,transform:'translate(0px,-14px)'}],
    [t0,{opacity:0,transform:'translate(0px,-14px)'}],
    [t1,{opacity:1,transform:'translate(0px,0px)'}],
    [1,{opacity:1,transform:'translate(0px,0px)'}]
   ]),0,ms));
  }
 }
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
  twice:{from:'table',to:'twins',ms:5400,play:(L,s)=>playTrTwice(L,s,5400)}
 },
 cover:s=>drawTrCover(s)
});
