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

function trPill(cx,cy,text,opts={}){
 const raw=String(text??'');
 if(!raw)return '';
 const fs=opts.fs||14.5;
 const w=Math.max(opts.minW||44,Math.min(opts.maxW||140,raw.length*fs*0.6+18));
 const h=opts.h||26;
 const x=Math.max(10,Math.min(550-w,cx-w/2));
 const y=cy-h/2;
 const fill=opts.rem?'#361918':opts.lit?'#0f352f':'#0c2233';
 const stroke=opts.rem?'#ff927a':opts.lit?'#7ef4c8':opts.accent||'#8cc8dc';
 const ink=opts.rem?'#ffd7ce':opts.lit?'#dcfff2':'#eef9fa';
 const fitFs=raw.length*fs*0.6+12>w?Math.max(10,(w-12)/(raw.length*0.6)):fs;
 return '<rect x="'+x.toFixed(1)+'" y="'+y.toFixed(1)+'" width="'+w.toFixed(1)+'" height="'+h+'" rx="8" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+(opts.lit||opts.rem?1.8:1.3)+'"/>'+
  TB.type(x+w/2,y+h*.69,tEsc(raw),fitFs,ink);
}

// Crisp individual item icons centered at (cx, cy)
function baklavaIcon(p,cx,cy,s=1){
 const rx=7.5*s,ry=5.5*s;
 return '<polygon points="'+cx.toFixed(1)+','+(cy-ry).toFixed(1)+' '+(cx+rx).toFixed(1)+','+cy.toFixed(1)+' '+cx.toFixed(1)+','+(cy+ry).toFixed(1)+' '+(cx-rx).toFixed(1)+','+cy.toFixed(1)+'" fill="'+TS.url(p+'bak')+'" stroke="#fff2c4" stroke-width=".8"/>'+
  '<circle cx="'+cx.toFixed(1)+'" cy="'+cy.toFixed(1)+'" r="'+(1.8*s).toFixed(1)+'" fill="#48b86b"/>';
}

function sweetIcon(p,cx,cy,s=1,alt=0){
 const fill=alt?TS.url(p+'sweetB'):TS.url(p+'sweetA');
 return '<g transform="translate('+cx.toFixed(1)+' '+cy.toFixed(1)+') scale('+s.toFixed(3)+')">'+
  '<path d="M-11 -4.5L-6.5 0L-11 4.5Z M11 -4.5L6.5 0L11 4.5Z" fill="'+fill+'" opacity=".85"/>'+
  '<ellipse cx="0" cy="0" rx="7.2" ry="5" fill="'+fill+'" stroke="#fff5eb" stroke-width=".9"/>'+
  '<path d="M-2.5 -3.6Q0 -1.2 2.5 3.6" stroke="#fff" stroke-opacity=".55" stroke-width="1.2" fill="none"/>'+
 '</g>';
}

function ballIcon(p,cx,cy,r=8){
 return '<circle cx="'+cx.toFixed(1)+'" cy="'+(cy+1).toFixed(1)+'" r="'+r.toFixed(1)+'" fill="#06121d" opacity=".4"/>'+
  '<circle cx="'+cx.toFixed(1)+'" cy="'+cy.toFixed(1)+'" r="'+r.toFixed(1)+'" fill="'+TS.url(p+'ball')+'" stroke="#e4fbff" stroke-width=".9"/>'+
  '<circle cx="'+(cx-r*.3).toFixed(1)+'" cy="'+(cy-r*.3).toFixed(1)+'" r="'+(r*.25).toFixed(1)+'" fill="#fff" opacity=".65"/>';
}

function childIcon(cx,cy,s=1){
 return '<g transform="translate('+cx.toFixed(1)+' '+cy.toFixed(1)+') scale('+s.toFixed(3)+')">'+
  '<circle cx="0" cy="-7" r="5" fill="#f4c493" stroke="#ffe7cc" stroke-width=".9"/>'+
  '<path d="M-8 8L-6 -1Q0 -3 6 -1L8 8Z" fill="#5ec1da" stroke="#d4f7ff" stroke-width="1"/>'+
 '</g>';
}

// Draw a tray (or bus) at (x,y,w,h) with `count` filled items out of `cap`.
function drawContainer(p,look,x,y,w,h,count,cap,opts={}){
 if(look==='bus'){
  const wheels='<circle cx="'+(x+w*.24).toFixed(1)+'" cy="'+(y+h-2).toFixed(1)+'" r="6.5" fill="#182b38" stroke="#9ec4d4" stroke-width="1.5"/>'+
   '<circle cx="'+(x+w*.76).toFixed(1)+'" cy="'+(y+h-2).toFixed(1)+'" r="6.5" fill="#182b38" stroke="#9ec4d4" stroke-width="1.5"/>';
  const body='<rect x="'+x.toFixed(1)+'" y="'+y.toFixed(1)+'" width="'+w.toFixed(1)+'" height="'+(h-6).toFixed(1)+'" rx="10" fill="'+TS.url(p+'bus')+'" stroke="'+(opts.lit?'#7ef4c8':'#fff1c2')+'" stroke-width="'+(opts.lit?2:1.4)+'"/>';
  // Draw seat windows (cap seats up to 20)
  const seats=Math.min(20,Math.max(1,cap));
  const cols=seats<=5?seats:seats<=10?5:10;
  const rows=Math.ceil(seats/cols);
  const wx=x+8,wy=y+8,ww=w-16,wh=h-24;
  let winSvg='';
  for(let i=0;i<seats;i++){
   const c=i%cols,r=Math.floor(i/cols);
   const sx=wx+c*(ww/cols)+1.5,sy=wy+r*(wh/rows)+1.5;
   const sw=Math.max(4,ww/cols-3),sh=Math.max(5,wh/rows-3);
   const filled=i<Math.round(count*(seats/Math.max(1,cap)));
   winSvg+='<rect x="'+sx.toFixed(1)+'" y="'+sy.toFixed(1)+'" width="'+sw.toFixed(1)+'" height="'+sh.toFixed(1)+'" rx="2" fill="'+(filled?'#14374a':'#2d424e')+'" stroke="#ffeab5" stroke-opacity=".5" stroke-width=".6"/>';
   if(filled){
    winSvg+='<circle cx="'+(sx+sw/2).toFixed(1)+'" cy="'+(sy+sh*.52).toFixed(1)+'" r="'+Math.min(sw,sh)*.34+'" fill="#f4c493"/>';
   }
  }
  return body+winSvg+wheels;
 }
 // Default: baklava tray
 const bg=opts.empty
  ?'<rect x="'+x.toFixed(1)+'" y="'+y.toFixed(1)+'" width="'+w.toFixed(1)+'" height="'+h.toFixed(1)+'" rx="8" fill="#0d2233" fill-opacity=".65" stroke="#7ef4c8" stroke-width="1.8" stroke-dasharray="5 3"/>'
  :'<rect x="'+x.toFixed(1)+'" y="'+y.toFixed(1)+'" width="'+w.toFixed(1)+'" height="'+h.toFixed(1)+'" rx="8" fill="'+TS.url(p+'tray')+'" stroke="'+(opts.lit?'#7ef4c8':'#9bc8d9')+'" stroke-width="'+(opts.lit?1.9:1.3)+'"/>';
 if(opts.empty||count<=0)return bg;
 const show=Math.min(16,count);
 const cols=show<=4?show:show<=6?3:4;
 const rows=Math.ceil(show/cols);
 const ix=x+6,iy=y+5,iw=w-12,ih=h-10;
 const sc=Math.min(1.05,Math.min(iw/cols/15,ih/rows/11));
 let items='';
 for(let i=0;i<show;i++){
  const c=i%cols,r=Math.floor(i/cols);
  items+=baklavaIcon(p,ix+(c+.5)*(iw/cols),iy+(r+.5)*(ih/rows),sc);
 }
 return bg+items;
}

// ==================== MODE A: FILL (baklava / bus) ====================
function fillLayout(d){
 // Reserve grid for all `totalTrays` (at least 1) on left x: 20..418, y: 46..268
 const slots=Math.max(1,d.totalTrays);
 const cols=slots<=2?slots:slots<=4?2:slots<=6?3:4;
 const rows=Math.ceil(slots/cols);
 const areaX=20,areaY=46,areaW=398,areaH=222;
 const gapX=slots>8?8:12,gapY=slots>8?8:12;
 const tw=Math.min(d.look==='bus'?160:110,(areaW-gapX*(cols-1))/cols);
 const th=Math.min(d.look==='bus'?94:66,(areaH-gapY*(rows-1))/rows);
 const totW=cols*tw+(cols-1)*gapX,totH=rows*th+(rows-1)*gapY;
 const sx=areaX+(areaW-totW)/2,sy=areaY+(areaH-totH)/2;
 const trayRects=[];
 for(let i=0;i<slots;i++){
  const c=i%cols,r=Math.floor(i/cols);
  trayRects.push({x:sx+c*(tw+gapX),y:sy+r*(th+gapY),w:tw,h:th});
 }
 return {trayRects,tw,th};
}

function drawFillBack(p,d){
 const fl=fillLayout(d);
 // 1. TABLE STATE LAYER (no hint of tray count!): pile on left + ONE empty tray/bus on right
 const pileCount=Math.min(32,d.n);
 const ga=2.399963229728653;
 let pileArts='';
 for(let i=0;i<pileCount;i++){
  const f=pileCount===1?0:Math.sqrt((i+0.5)/pileCount);
  const th=i*ga+0.35;
  const px=176+Math.cos(th)*112*f,py=162+Math.sin(th)*72*f;
  pileArts+=d.look==='bus'?childIcon(px,py,0.85):baklavaIcon(p,px,py,1.15);
 }
 if(d.n===0){
  pileArts='<circle cx="176" cy="162" r="7" fill="none" stroke="#85c4d6" stroke-width="1.6" stroke-dasharray="3 2"/>';
 }
 const oneEmpty=drawContainer(p,d.look,386,112,132,82,0,d.per,{empty:d.look!=='bus'});
 const tableLayer=TS.group('tableLayer',
  '<ellipse cx="176" cy="164" rx="134" ry="88" fill="#0d2233" fill-opacity=".55" stroke="#85bcd0" stroke-opacity=".28" stroke-dasharray="5 5"/>'+
  pileArts+
  trPill(176,46,d.n,{fs:17,h:30,minW:64,accent:'#f3ae5b'})+
  oneEmpty+
  trPill(452,216,d.per,{fs:15,h:26,minW:54,accent:'#7ef4c8'}),
  'style="opacity:1"');

 // 2. FILLED & DONE LAYER: full trays + leftover pile + extra tray that appears in `done`
 const fullTraysSvg=Array.from({length:d.full},(_,i)=>{
  const r=fl.trayRects[i];
  return TS.group('fullTray'+i,
   drawContainer(p,d.look,r.x,r.y,r.w,r.h,d.per,d.per,{}),
   'style="opacity:0;transform-box:fill-box;transform-origin:center"');
 }).join('');

 // Leftover items in right zone (x: 432..540, y: 60..240)
 const remZoneX=434,remZoneY=64,remZoneW=106,remZoneH=134;
 const remShow=Math.min(16,d.rem);
 const rCols=remShow<=2?Math.max(1,remShow):remShow<=6?2:3;
 const rRows=Math.max(1,Math.ceil(remShow/rCols));
 let remItemsSvg='';
 for(let i=0;i<remShow;i++){
  const c=i%rCols,r=Math.floor(i/rCols);
  const rx=remZoneX+12+(c+.5)*((remZoneW-24)/rCols);
  const ry=remZoneY+14+(r+.5)*((remZoneH-46)/rRows);
  remItemsSvg+=d.look==='bus'?childIcon(rx,ry,0.92):baklavaIcon(p,rx,ry,1.15);
 }
 const remPile=d.rem>0
  ?TS.group('remPile',
    '<rect x="'+remZoneX+'" y="'+remZoneY+'" width="'+remZoneW+'" height="'+remZoneH+'" rx="12" fill="#361918" fill-opacity=".58" stroke="#ff927a" stroke-width="1.6" stroke-dasharray="5 4"/>'+
    remItemsSvg+
    trPill(remZoneX+remZoneW/2,remZoneY+remZoneH-18,d.rem,{fs:15,h:26,minW:48,rem:true}),
    'style="opacity:0;transform-box:fill-box;transform-origin:center"')
  :'';

 // Empty extra tray outline in `filled` (shows where to tap for `more`!)
 const emptyExtra=d.rem>0
  ?TS.group('emptyExtra',
    drawContainer(p,d.look,remZoneX+6,210,remZoneW-12,56,0,d.per,{empty:d.look!=='bus',lit:true}),
    'style="opacity:0"')
  :'';

 // Filled extra tray in `done` (sits in the final tray slot with the `rem` pieces inside!)
 const extraSlot=d.rem>0?fl.trayRects[d.full]:null;
 const extraTray=extraSlot
  ?TS.group('extraTray',
    drawContainer(p,d.look,extraSlot.x,extraSlot.y,extraSlot.w,extraSlot.h,d.rem,d.per,{lit:true}),
    'style="opacity:0;transform-box:fill-box;transform-origin:center"')
  :'';

 const countBadgeFilled=TS.group('filledCount',
  trPill(220,24,d.full+' · '+d.rem,{fs:15,h:26,minW:86,accent:'#8cc8dc'}),
  'style="opacity:0"');
 const countBadgeDone=TS.group('doneCount',
  trPill(220,24,d.totalTrays,{fs:17,h:28,minW:62,lit:true}),
  'style="opacity:0;transform-box:fill-box;transform-origin:center"');

 const filledLayer=TS.group('filledLayer',fullTraysSvg+remPile+emptyExtra+extraTray+countBadgeFilled+countBadgeDone,'style="opacity:0"');

 // 3. THREE-CARDS LAYER (`three` state: all trays / full trays only / rest only)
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
    '<rect x="'+(cx+2).toFixed(1)+'" y="'+(cy+2).toFixed(1)+'" width="'+((mw-4)*0.65).toFixed(1)+'" height="'+(mh-4).toFixed(1)+'" rx="2" fill="'+TS.url(p+'bak')+'"/>';
  }
  return out;
 };

 const c1=TS.group('threeCard0',
  '<rect x="20" y="38" width="164" height="224" rx="14" fill="#0d2233" fill-opacity=".82" stroke="#7ef4c8" stroke-width="2"/>'+
  miniGrid(d.full,d.rem>0,34,64,136,112)+
  trPill(102,226,d.totalTrays,{fs:20,h:34,minW:72,lit:true}),
  'style="opacity:0;transform-box:fill-box;transform-origin:center"');

 const c2=TS.group('threeCard1',
  '<rect x="198" y="38" width="164" height="224" rx="14" fill="#0d2233" fill-opacity=".82" stroke="#85c8e0" stroke-width="1.8"/>'+
  miniGrid(d.full,false,212,64,136,112)+
  trPill(280,226,d.full,{fs:20,h:34,minW:72,accent:'#85c8e0'}),
  'style="opacity:0;transform-box:fill-box;transform-origin:center"');

 let remCardArts='';
 const rShow3=Math.min(12,d.rem);
 const rc3=Math.min(4,Math.max(1,rShow3)),rr3=Math.ceil(rShow3/rc3);
 for(let i=0;i<rShow3;i++){
  const cx=212+178+(i%rc3+.5)*(136/rc3),cy=86+(Math.floor(i/rc3)+.5)*(84/Math.max(1,rr3));
  remCardArts+=baklavaIcon(p,cx,cy,1.25);
 }
 if(d.rem===0)remCardArts='<circle cx="458" cy="126" r="8" fill="none" stroke="#85c4d6" stroke-dasharray="3 2"/>';
 const c3=TS.group('threeCard2',
  '<rect x="376" y="38" width="164" height="224" rx="14" fill="#0d2233" fill-opacity=".82" stroke="#ff927a" stroke-width="1.8"/>'+
  remCardArts+
  trPill(458,226,d.rem,{fs:20,h:34,minW:72,rem:true}),
  'style="opacity:0;transform-box:fill-box;transform-origin:center"');

 const threeLayer=TS.group('threeLayer',c1+c2+c3,'style="opacity:0"');
 return TB.board(p)+trDefs(p)+tableLayer+filledLayer+threeLayer;
}

// ==================== MODE B: SHARE (sweets / balls, plus optional `twins`) ====================
function shareLayout(d){
 const kidsShow=Math.min(8,d.per);
 const areaX=34,areaW=492,slotW=areaW/kidsShow;
 const kidsX=Array.from({length:kidsShow},(_,i)=>areaX+slotW*(i+.5));
 const itemsShow=Math.min(24,d.n);
 // Table positions for items (organic horizontal strip on top table mat y=56..106)
 const tblPts=[];
 const cols=Math.min(10,Math.max(1,itemsShow)),rows=Math.ceil(itemsShow/cols);
 for(let i=0;i<itemsShow;i++){
  const c=i%cols,r=Math.floor(i/cols);
  tblPts.push({x:130+(c+.5)*(300/cols),y:52+(r+.5)*(56/rows)});
 }
 // Destination positions when shared out (each child gets `full` whole items; remainder stays on table!)
 const endPts=[];
 const remIdx=[];
 for(let i=0;i<itemsShow;i++){
  const round=Math.floor(i/d.per);
  const kid=i%d.per;
  if(round<d.full&&kid<kidsShow){
   const perRow=Math.min(3,Math.max(1,d.full));
   const c=round%perRow,r=Math.floor(round/perRow);
   const spread=Math.min(24,(slotW-20)/perRow);
   endPts.push({x:kidsX[kid]+(c-(perRow-1)/2)*spread,y:178+r*18});
  }else{
   const ri=remIdx.length;
   remIdx.push(i);
   endPts.push({x:280+(ri-(Math.max(1,d.rem)-1)/2)*30,y:82});
  }
 }
 return {kidsShow,kidsX,slotW,itemsShow,tblPts,endPts,remIdx};
}

function drawShareBack(p,d){
 const sl=shareLayout(d);
 // Top table mat
 const tblMat='<rect x="114" y="34" width="332" height="84" rx="14" fill="#0d2233" fill-opacity=".62" stroke="#85bcd0" stroke-opacity=".35" stroke-width="1.5"/>';
 const tblCount=TS.group('tblCount',trPill(80,76,d.n,{fs:16,h:28,minW:50,accent:'#f3ae5b'}),'style="opacity:1"');
 const remBadge=d.rem>0
  ?TS.group('remBadge',trPill(480,76,d.rem,{fs:15.5,h:28,minW:50,rem:true}),'style="opacity:0"')
  :'';
 const zeroMark=d.n===0
  ?'<circle cx="280" cy="76" r="8" fill="none" stroke="#85c4d6" stroke-width="1.6" stroke-dasharray="3 2"/>'
  :'';

 // Children + plates along bottom
 const kidsSvg=sl.kidsX.map((kx,i)=>{
  const plateW=Math.min(96,sl.slotW-14);
  return '<rect x="'+(kx-plateW/2).toFixed(1)+'" y="158" width="'+plateW.toFixed(1)+'" height="56" rx="12" fill="#0d2233" fill-opacity=".72" stroke="#8cc8dc" stroke-opacity=".55" stroke-width="1.5"/>'+
   childIcon(kx,236,1.15)+
   TS.group('kidCount'+i,trPill(kx,268,d.full,{fs:14.5,h:24,minW:40,lit:true}),'style="opacity:0"');
 }).join('');

 // Movable individual sweets/balls
 const itemsSvg=Array.from({length:sl.itemsShow},(_,i)=>{
  const art=d.look==='balls'?ballIcon(p,0,0,9.5):sweetIcon(p,0,0,1.25,i%2);
  return TS.group('shItem'+i,art,'style="transform-origin:0px 0px"');
 }).join('');

 const singleShare=TS.group('shareSingle',tblMat+tblCount+remBadge+zeroMark+kidsSvg+itemsSvg,'style="opacity:1"');

 // TWINS LAYER (`twice` movement & `twins` state: e.g. 6 ÷ 2 = 3 beside 60 ÷ 20 = 3)
 // Left panel (x: 18..252): first story
 const lKids=Math.min(4,d.per);
 let lArt='';
 for(let k=0;k<lKids;k++){
  const kx=64+k*(142/Math.max(1,lKids-1||1));
  const cx=lKids===1?135:kx;
  lArt+='<rect x="'+(cx-38).toFixed(1)+'" y="92" width="76" height="62" rx="10" fill="#0a1c2a" stroke="#85c8e0" stroke-opacity=".55"/>';
  const showE=Math.min(6,d.full);
  for(let j=0;j<showE;j++){
   const bx=cx+(j%3-Math.min(2,showE-1)/2)*20,by=114+Math.floor(j/3)*20;
   lArt+=d.look==='balls'?ballIcon(p,bx,by,7.5):sweetIcon(p,bx,by,0.9,j%2);
  }
  lArt+=childIcon(cx,182,1.05);
 }
 const twinLeft=TS.group('twinLeft',
  '<rect x="18" y="24" width="234" height="252" rx="14" fill="#0d2233" fill-opacity=".72" stroke="#85c8e0" stroke-width="1.6"/>'+
  trPill(135,52,d.n+' ÷ '+d.per,{fs:15.5,h:28,minW:96,accent:'#85c8e0'})+
  lArt+
  trPill(135,244,'= '+d.full,{fs:17,h:30,minW:72,lit:true}),
  'style="opacity:0"');

 // Center × 10 connector
 const twinMid=TS.group('twinMid',
  '<path d="M256 146h48M298 140l6 6-6 6" fill="none" stroke="#7ef4c8" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>'+
  trPill(280,116,'× '+d.factor,{fs:14,h:24,minW:52,lit:true}),
  'style="opacity:0;transform-box:fill-box;transform-origin:center"');

 // Right panel (x: 308..542): second story (10x more things & 10x more children -> exact same per child!)
 let rGrid='';
 const rBalls=Math.min(60,d.secN);
 const rCols=10,rRows=Math.max(1,Math.ceil(rBalls/rCols));
 for(let i=0;i<rBalls;i++){
  const bx=326+(i%rCols+.5)*(198/rCols),by=76+(Math.floor(i/rCols)+.5)*(68/rRows);
  rGrid+='<circle cx="'+bx.toFixed(1)+'" cy="'+by.toFixed(1)+'" r="4.2" fill="'+TS.url(p+'ball')+'" stroke="#e4fbff" stroke-width=".5"/>';
 }
 // 20 mini children in 2 rows of 10 + zoomed 1-child plate showing exact same `secEach` balls!
 let rKidsSvg='';
 const rKidsN=Math.min(20,d.secPer);
 for(let i=0;i<rKidsN;i++){
  const kx=326+(i%10+.5)*(198/10),ky=162+Math.floor(i/10)*22;
  rKidsSvg+='<circle cx="'+kx.toFixed(1)+'" cy="'+(ky-3).toFixed(1)+'" r="3" fill="#f4c493"/><path d="M'+(kx-4).toFixed(1)+' '+(ky+5)+'L'+(kx-3).toFixed(1)+' '+ky+'H'+(kx+3).toFixed(1)+'L'+(kx+4).toFixed(1)+' '+(ky+5)+'Z" fill="#5ec1da"/>';
 }
 const twinRight=TS.group('twinRight',
  '<rect x="308" y="24" width="234" height="252" rx="14" fill="#0d2233" fill-opacity=".72" stroke="#7ef4c8" stroke-width="1.8"/>'+
  trPill(425,52,d.secN+' ÷ '+d.secPer,{fs:15.5,h:28,minW:104,lit:true})+
  rGrid+rKidsSvg+
  trPill(425,244,'= '+d.secEach,{fs:17,h:30,minW:72,lit:true}),
  'style="opacity:0"');

 return TB.board(p)+trDefs(p)+singleShare+twinLeft+twinMid+twinRight;
}

// ==================== COMPLETE STATE SETTER ====================
function applyTrState(L,s,stateName){
 const d=trNorm(s);
 if(d.mode==='fill'){
  const isTbl=stateName==='table';
  const isFilled=stateName==='filled';
  const isDone=stateName==='done';
  const isThree=stateName==='three';
  TS.opacity(L,'tableLayer',isTbl?1:0);
  TS.opacity(L,'filledLayer',isFilled||isDone?1:0);
  TS.opacity(L,'threeLayer',isThree?1:0);
  for(let i=0;i<d.full;i++){
   TS.opacity(L,'fullTray'+i,isFilled||isDone?1:0);
   TS.scale(L,'fullTray'+i,'scale(1)');
  }
  if(TS.find(L,'remPile')){TS.opacity(L,'remPile',isFilled?1:0);TS.scale(L,'remPile','scale(1)')}
  if(TS.find(L,'emptyExtra'))TS.opacity(L,'emptyExtra',isFilled?1:0);
  if(TS.find(L,'extraTray')){TS.opacity(L,'extraTray',isDone?1:0);TS.scale(L,'extraTray','scale(1)')}
  TS.opacity(L,'filledCount',isFilled?1:0);
  TS.opacity(L,'doneCount',isDone?1:0);TS.scale(L,'doneCount','scale(1)');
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
}

// ==================== MOVEMENTS (one frame list per element, held to 1.0) ====================
function playTrFill(L,s,ms){
 const d=trNorm(s),moves=[];
 if(d.mode==='fill'){
  moves.push(TS.key(L,'tableLayer',tTimed([[0,{opacity:1}],[.06,{opacity:1}],[.14,{opacity:0}],[1,{opacity:0}]]),0,ms));
  moves.push(TS.key(L,'filledLayer',tTimed([[0,{opacity:0}],[.10,{opacity:0}],[.16,{opacity:1}],[1,{opacity:1}]]),0,ms));
  for(let i=0;i<d.full;i++){
   const t0=0.14+(i/Math.max(1,d.full))*0.54;
   const t1=Math.min(0.76,t0+0.10);
   moves.push(TS.key(L,'fullTray'+i,tTimed([
    [0,{opacity:0,transform:'scale(0.8)'}],
    [t0,{opacity:0,transform:'scale(0.8)'}],
    [t1,{opacity:1,transform:'scale(1)'}],
    [1,{opacity:1,transform:'scale(1)'}]
   ]),0,ms));
  }
  if(TS.find(L,'remPile')){
   moves.push(TS.key(L,'remPile',tTimed([
    [0,{opacity:0,transform:'scale(0.85)'}],
    [.72,{opacity:0,transform:'scale(0.85)'}],
    [.84,{opacity:1,transform:'scale(1)'}],
    [1,{opacity:1,transform:'scale(1)'}]
   ]),0,ms));
  }
  if(TS.find(L,'emptyExtra')){
   moves.push(TS.key(L,'emptyExtra',tTimed([[0,{opacity:0}],[.80,{opacity:0}],[.90,{opacity:1}],[1,{opacity:1}]]),0,ms));
  }
  moves.push(TS.key(L,'filledCount',tTimed([[0,{opacity:0}],[.78,{opacity:0}],[.88,{opacity:1}],[1,{opacity:1}]]),0,ms));
  return moves;
 }

 // share mode
 const sl=shareLayout(d);
 moves.push(TS.key(L,'tblCount',tTimed([[0,{opacity:1}],[.08,{opacity:1}],[.20,{opacity:0}],[1,{opacity:0}]]),0,ms));
 for(let i=0;i<sl.itemsShow;i++){
  const a=sl.tblPts[i],b=sl.endPts[i];
  const t0=0.10+(i/Math.max(1,sl.itemsShow))*0.56;
  const t1=Math.min(0.80,t0+0.16);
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
 if(TS.find(L,'emptyExtra'))moves.push(TS.key(L,'emptyExtra',tTimed([[0,{opacity:1}],[.14,{opacity:1}],[.28,{opacity:0}],[1,{opacity:0}]]),0,ms));
 if(TS.find(L,'remPile'))moves.push(TS.key(L,'remPile',tTimed([[0,{opacity:1,transform:'scale(1)'}],[.20,{opacity:1,transform:'scale(1)'}],[.48,{opacity:0,transform:'scale(0.85)'}],[1,{opacity:0,transform:'scale(0.85)'}]]),0,ms));
 if(TS.find(L,'extraTray')){
  moves.push(TS.key(L,'extraTray',tTimed([
   [0,{opacity:0,transform:'scale(0.72)'}],
   [.30,{opacity:0,transform:'scale(0.72)'}],
   [.66,{opacity:1,transform:'scale(1.06)'}],
   [.80,{opacity:1,transform:'scale(1)'}],
   [1,{opacity:1,transform:'scale(1)'}]
  ]),0,ms));
 }
 moves.push(TS.key(L,'filledCount',tTimed([[0,{opacity:1}],[.56,{opacity:1}],[.68,{opacity:0}],[1,{opacity:0}]]),0,ms));
 moves.push(TS.key(L,'doneCount',tTimed([
  [0,{opacity:0,transform:'scale(0.85)'}],
  [.66,{opacity:0,transform:'scale(0.85)'}],
  [.82,{opacity:1,transform:'scale(1)'}],
  [1,{opacity:1,transform:'scale(1)'}]
 ]),0,ms));
 return moves;
}

function playTrRun(L,s,ms){
 const d=trNorm(s),moves=[];
 if(d.mode!=='fill')return playTrFill(L,s,ms);
 moves.push(TS.key(L,'tableLayer',tTimed([[0,{opacity:1}],[.05,{opacity:1}],[.12,{opacity:0}],[1,{opacity:0}]]),0,ms));
 moves.push(TS.key(L,'filledLayer',tTimed([[0,{opacity:0}],[.08,{opacity:0}],[.14,{opacity:1}],[1,{opacity:1}]]),0,ms));
 for(let i=0;i<d.full;i++){
  const t0=0.12+(i/Math.max(1,d.full))*0.34;
  const t1=Math.min(0.54,t0+0.10);
  moves.push(TS.key(L,'fullTray'+i,tTimed([
   [0,{opacity:0,transform:'scale(0.8)'}],[t0,{opacity:0,transform:'scale(0.8)'}],[t1,{opacity:1,transform:'scale(1)'}],[1,{opacity:1,transform:'scale(1)'}]
  ]),0,ms));
 }
 if(TS.find(L,'remPile')){
  moves.push(TS.key(L,'remPile',tTimed([
   [0,{opacity:0,transform:'scale(0.85)'}],
   [.50,{opacity:0,transform:'scale(0.85)'}],
   [.60,{opacity:1,transform:'scale(1)'}],
   [.68,{opacity:1,transform:'scale(1)'}],
   [.78,{opacity:0,transform:'scale(0.85)'}],
   [1,{opacity:0,transform:'scale(0.85)'}]
  ]),0,ms));
 }
 if(TS.find(L,'extraTray')){
  moves.push(TS.key(L,'extraTray',tTimed([
   [0,{opacity:0,transform:'scale(0.75)'}],
   [.70,{opacity:0,transform:'scale(0.75)'}],
   [.86,{opacity:1,transform:'scale(1)'}],
   [1,{opacity:1,transform:'scale(1)'}]
  ]),0,ms));
 }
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
 moves.push(TS.key(L,'filledLayer',tTimed([[0,{opacity:1}],[.08,{opacity:1}],[.20,{opacity:0}],[1,{opacity:0}]]),0,ms));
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
 moves.push(TS.key(L,'twinLeft',tTimed([[0,{opacity:0}],[.14,{opacity:0}],[.32,{opacity:1}],[1,{opacity:1}]]),0,ms));
 moves.push(TS.key(L,'twinMid',tTimed([
  [0,{opacity:0,transform:'scale(0.8)'}],
  [.38,{opacity:0,transform:'scale(0.8)'}],
  [.50,{opacity:1,transform:'scale(1.08)'}],
  [.58,{opacity:1,transform:'scale(1)'}],
  [1,{opacity:1,transform:'scale(1)'}]
 ]),0,ms));
 moves.push(TS.key(L,'twinRight',tTimed([[0,{opacity:0}],[.56,{opacity:0}],[.78,{opacity:1}],[1,{opacity:1}]]),0,ms));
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
  // Generous tap target covering the empty tray / extra tray slot (>= 58x58 CSS px on 360x640)
  const box=d.mode==='share'?[280,46,240,92]:[462,102,148,166];
  return L.full('<g stroke="none">'+back+'</g>')+
   L.piece('tray',TB.svg('<rect width="'+box[2]+'" height="'+box[3]+'" fill="none"/>','0 0 '+box[2]+' '+box[3]),box,{tap:'The empty tray',also:'disabled'});
 },
 states:Object.fromEntries(['table','filled','done','three','twins'].map(k=>[k,(L,s)=>applyTrState(L,s,k)])),
 moves:{
  fill:{from:'table',to:'filled',ms:4800,play:(L,s)=>playTrFill(L,s,4800)},
  more:{from:'filled',to:'done',ms:2800,play:(L,s)=>playTrMore(L,s,2800)},
  run:{from:'table',to:'done',ms:5800,play:(L,s)=>playTrRun(L,s,5800)},
  three:{from:'filled',to:'three',ms:4200,play:(L,s)=>playTrThree(L,s,4200)},
  twice:{from:'table',to:'twins',ms:5200,play:(L,s)=>playTrTwice(L,s,5200)}
 },
 cover:s=>drawTrCover(s)
});
