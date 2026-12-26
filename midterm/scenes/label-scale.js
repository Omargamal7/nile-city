const LB=mathsKit,LS=scienceKit,LP='ls-';

// Exact text is always preserved for display; parsing is strictly for physical scale & limit comparison.
const lEsc=v=>String(v??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');

// Convert common metric labels to a consistent base unit (g, mL, or cm) so physical sizes never contradict quantities.
function parseQty(text){
 const s=String(text??'').trim();
 const m=s.match(/-?[\d,]+(?:\.\d+)?/);
 const raw=m?parseFloat(m[0].replace(/,/g,'')):0;
 const n=Number.isFinite(raw)&&raw>0?raw:0;
 const u=s.replace(m?m[0]:'','').trim().toLowerCase();
 let mult=1,family='num';
 if(u==='kg'||u==='kilogram'||u==='kilograms'){mult=1000;family='mass'}
 else if(u==='g'||u==='gram'||u==='grams'){mult=1;family='mass'}
 else if(u==='mg'){mult=0.001;family='mass'}
 else if(u==='l'||u==='liter'||u==='liters'||u==='litre'||u==='litres'){mult=1000;family='vol'}
 else if(u==='ml'){mult=1;family='vol'}
 else if(u==='km'){mult=100000;family='len'}
 else if(u==='m'||u==='meter'||u==='meters'||u==='metre'||u==='metres'){mult=100;family='len'}
 else if(u==='cm'){mult=1;family='len'}
 else if(u==='mm'){mult=0.1;family='len'}
 return {raw:n,base:n*mult,unit:u,family};
}

// Inverse cubic-bezier timing so the engine's outer easing does not compress the middle of movements.
const lEase=u=>{
 let a=0,b=1;
 const B3=(t,p,q)=>3*(1-t)*(1-t)*t*p+3*(1-t)*t*t*q+t*t*t;
 for(let i=0;i<28;i++){const m=(a+b)/2;B3(m,.4,.3)<u?a=m:b=m}
 return B3(a,0,1);
};
const lTimed=frames=>frames.map(([u,f])=>({...f,offset:u<=0?0:u>=1?1:lEase(u),easing:'ease-in-out'}));

function lsDefs(p){
 return '<defs>'+
  LS.grad(p+'dial',[[0,'#17384f'],[100,'#0c2130']],'x2="0" y2="1"')+
  LS.grad(p+'metal',[[0,'#d4e8f0'],[45,'#89b0c2'],[100,'#4f7386']],'x2="0" y2="1"')+
  LS.grad(p+'gold',[[0,'#ffe7a8'],[40,'#f3ae5b'],[100,'#c4772e']],'x2="0" y2="1"')+
  LS.grad(p+'blue',[[0,'#c6f5f9'],[38,'#65c7dd'],[100,'#2f83b0']],'x2="0" y2="1"')+
  LS.grad(p+'coral',[[0,'#ffd2bc'],[40,'#ef8f6b'],[100,'#c4573d']],'x2="0" y2="1"')+
  LS.grad(p+'mint',[[0,'#c8fbe3'],[38,'#5fd4a9'],[100,'#1d9176']],'x2="0" y2="1"')+
  LS.grad(p+'juice',[[0,'#ffcf6b'],[48,'#f39a32'],[100,'#c96718']],'x2="0" y2="1"')+
  LS.grad(p+'rice',[[0,'#fff8e7'],[52,'#e8dbc0'],[100,'#c9b592']],'x2="0" y2="1"')+
  LS.grad(p+'cloth',[[0,'#fff7ea'],[55,'#e7dcc8'],[100,'#c8bba2']],'x2="0" y2="1"')+
  LS.grad(p+'glass',[[0,'#d6f4ff'],[100,'#76b9d1']],'x2="0" y2="1"')+
 '</defs>';
}

function pillWidth(text,opts={}){
 const raw=String(text??'');
 const fs=opts.fs||14.5;
 return Math.max(opts.minW||58,Math.min(opts.maxW||186,raw.length*fs*0.58+22));
}

// Pill label that sizes cleanly to any verbatim string (including long numbers) without clipping.
function labelPill(cx,cy,text,opts={}){
 const raw=String(text??'');
 if(!raw)return '';
 const fs=opts.fs||14.5;
 const w=pillWidth(raw,opts);
 const h=opts.h||26;
 const x=Math.max(12,Math.min(548-w,cx-w/2));
 const y=cy-h/2;
 const fill=opts.lit?'#0f352f':'#0c2233';
 const stroke=opts.lit?'#7ef4c8':opts.accent||'#8cc8dc';
 const ink=opts.lit?'#d8fff0':'#eef9fa';
 const fitFs=raw.length*fs*0.58+16>w?Math.max(10.5,(w-16)/(raw.length*0.58)):fs;
 return '<rect x="'+x.toFixed(1)+'" y="'+y.toFixed(1)+'" width="'+w.toFixed(1)+'" height="'+h+'" rx="8" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+(opts.lit?1.8:1.3)+'"/>'+
  LB.type(x+w/2,y+h*.68,lEsc(raw),fitFs,ink);
}

// Determine which of the three layouts fits this setting: 'remove', 'scale', or 'table'.
function lsMode(s){
 if(s.whole)return 'remove';
 if(s.limit||(s.items.length<=1&&!s.total))return 'scale';
 return 'table';
}

// Proportional physical item glyph (never changes size when relabelled!).
function itemGlyph(p,cx,baseY,w,h,color,look,idx){
 if(w<=0||h<=0){
  // Zero quantity: crisp dashed empty marker at baseY
  return '<circle cx="'+cx.toFixed(1)+'" cy="'+(baseY-10)+'" r="5" fill="none" stroke="#85c4d6" stroke-width="1.6" stroke-dasharray="3 2"/>';
 }
 if(look==='heron'){
  const sc=Math.max(.65,Math.min(1.15,h/56));
  return '<g transform="translate('+cx.toFixed(1)+' '+(baseY-4)+') scale('+sc.toFixed(3)+')">'+
   '<path d="M-10 0L-6-18M6 0L4-18" stroke="#f0b76a" stroke-width="2.2" stroke-linecap="round"/>'+
   '<ellipse cx="-2" cy="-28" rx="20" ry="11" fill="#d9edf4" stroke="#7aa8ba" stroke-width="1.4"/>'+
   '<path d="M-18-30Q-26-26-22-22Q-12-22-4-26Z" fill="#9bc2d1"/>'+
   '<path d="M12-34Q18-48 12-56Q8-60 15-61" fill="none" stroke="#e4f3f8" stroke-width="5.5" stroke-linecap="round"/>'+
   '<circle cx="15" cy="-60" r="5" fill="#e4f3f8"/><circle cx="16.5" cy="-61" r="1.3" fill="#0d2233"/>'+
   '<path d="M19-60L33-57L19-56Z" fill="#f3ae5b"/>'+
  '</g>';
 }
 if(look==='bandage'){
  // Strictly proportional length: zero additive floor so eye comparison is truthful.
  const bw=w,bh=26,x=cx-bw/2,y=baseY-bh;
  const rx=Math.min(6,bw*0.24),cxRoll=x+Math.min(8,bw*0.32);
  const stitch=bw>22?'<path d="M'+(x+Math.min(18,bw*0.42)).toFixed(1)+' '+(y+bh/2)+'H'+(x+bw-Math.min(8,bw*0.18)).toFixed(1)+'" stroke="#e48772" stroke-width="1.6" stroke-dasharray="5 5" opacity=".75"/>':'';
  return '<rect x="'+x.toFixed(1)+'" y="'+(y+3)+'" width="'+bw.toFixed(1)+'" height="'+bh+'" rx="'+Math.min(6,bw/2).toFixed(1)+'" fill="#06121d" opacity=".45"/>'+
   '<rect x="'+x.toFixed(1)+'" y="'+y+'" width="'+bw.toFixed(1)+'" height="'+bh+'" rx="'+Math.min(6,bw/2).toFixed(1)+'" fill="'+LS.url(p+'cloth')+'" stroke="#fff7eb" stroke-width="1.3"/>'+
   (bw>=12?'<ellipse cx="'+cxRoll.toFixed(1)+'" cy="'+(y+bh/2)+'" rx="'+rx.toFixed(1)+'" ry="'+(bh/2-1)+'" fill="#d5c6ac" stroke="#9e8c6e" stroke-width="1.1"/>'+
    '<ellipse cx="'+cxRoll.toFixed(1)+'" cy="'+(y+bh/2)+'" rx="'+(rx*0.4).toFixed(1)+'" ry="5" fill="#5e4f3c" opacity=".55"/>':'')+
   stitch;
 }
 // Default physical block / computer part / weight block
 const bw=Math.max(18,w),bh=Math.max(16,h),x=cx-bw/2,y=baseY-bh;
 const fill=LS.url(p+color);
 const detail=bw>=34&&bh>=28
  ?'<rect x="'+(x+7).toFixed(1)+'" y="'+(y+7).toFixed(1)+'" width="'+(bw-14).toFixed(1)+'" height="'+(bh*.38).toFixed(1)+'" rx="3" fill="#0d2233" fill-opacity=".28"/>'+
   '<circle cx="'+(x+bw-10).toFixed(1)+'" cy="'+(y+bh-8).toFixed(1)+'" r="2.4" fill="#e9fff7" opacity=".75"/>'
  :'';
 return '<rect x="'+x.toFixed(1)+'" y="'+(y+4)+'" width="'+bw.toFixed(1)+'" height="'+bh.toFixed(1)+'" rx="7" fill="#06121d" opacity=".48"/>'+
  '<rect x="'+x.toFixed(1)+'" y="'+y.toFixed(1)+'" width="'+bw.toFixed(1)+'" height="'+bh.toFixed(1)+'" rx="7" fill="'+fill+'" stroke="#e7f7f9" stroke-opacity=".58" stroke-width="1.3"/>'+
  (bw>16?'<path d="M'+(x+5).toFixed(1)+' '+(y+4).toFixed(1)+'h'+(bw-10).toFixed(1)+'" stroke="#fff" stroke-width="1.3" stroke-opacity=".55" stroke-linecap="round"/>':'')+
  detail;
}

// ==================== MODE A: SCALE (single item or limit comparison) ====================
function scaleLayout(s){
 const items=s.items.length?s.items:['0.875 kg'];
 const to=s.to||[];
 const qtys=items.map(parseQty);
 const lim=s.limit?parseQty(s.limit):null;
 const maxQ=Math.max(...qtys.map(q=>q.base),lim?lim.base:0,1);
 const scaleMax=lim?Math.max(lim.base*1.5,maxQ*1.12):maxQ*1.28;
 const multi=items.length>1;
 const cx=multi?166:280,dialY=176,r=66,panY=94;
 // Dial angles: -125 deg (0) to +125 deg (scaleMax)
 const angOf=b=>-125+Math.min(1,Math.max(0,b/scaleMax))*250;
 const limAng=lim?angOf(lim.base):null;
 const above=qtys.map(q=>lim?q.base>lim.base:false);
 // Winner index: heaviest item exceeding limit (or -1 if none exceed limit -> pan empty & needle at zero)
 let winIdx=-1,winBase=-1;
 above.forEach((isAb,i)=>{if(isAb&&qtys[i].base>winBase){winBase=qtys[i].base;winIdx=i}});
 const slots=items.map((_,i)=>{
  const n=items.length;
  const sy=n<=3?58+i*76:42+i*56;
  return {x:428,y:sy};
 });
 return {items,to,qtys,lim,maxQ,scaleMax,multi,cx,dialY,r,panY,angOf,limAng,above,winIdx,slots};
}

function panOffset(d,i){
 const sl=d.slots[i];
 return {dx:(d.cx-(sl.x-54)).toFixed(1)+'px',dy:(d.panY+2-(sl.y+18)).toFixed(1)+'px'};
}

function drawScaleBack(p,s){
 const d=scaleLayout(s);
 const {cx,dialY,r,panY}=d;
 const ticks=Array.from({length:11},(_,i)=>{
  const deg=-125+i*25,rad=(deg-90)*Math.PI/180;
  const r1=r-10,r2=r-(i%5===0?20:15);
  return '<path d="M'+(cx+Math.cos(rad)*r1).toFixed(1)+' '+(dialY+Math.sin(rad)*r1).toFixed(1)+
   'L'+(cx+Math.cos(rad)*r2).toFixed(1)+' '+(dialY+Math.sin(rad)*r2).toFixed(1)+'" stroke="#cde8f2" stroke-width="'+(i%5===0?2:1.2)+'" opacity=".7"/>';
 }).join('');

 let limSvg='';
 if(d.lim){
  const rad=(d.limAng-90)*Math.PI/180;
  const x1=cx+Math.cos(rad)*(r-22),y1=dialY+Math.sin(rad)*(r-22);
  const x2=cx+Math.cos(rad)*(r+6),y2=dialY+Math.sin(rad)*(r+6);
  const lx=cx+Math.cos(rad)*(r+28),ly=dialY+Math.sin(rad)*(r+20);
  limSvg=LS.group('limMark',
   '<path d="M'+x1.toFixed(1)+' '+y1.toFixed(1)+'L'+x2.toFixed(1)+' '+y2.toFixed(1)+'" stroke="#ff9f6e" stroke-width="3" stroke-linecap="round"/>'+
   labelPill(lx,ly,s.limit,{fs:13,h:22,minW:46,accent:'#ff9f6e'}),
   'style="opacity:0"');
 }

 const scaleBody=
  '<rect x="'+(cx-72)+'" y="'+(dialY+r-8)+'" width="144" height="22" rx="9" fill="'+LS.url(p+'metal')+'" stroke="#d9eef5" stroke-opacity=".5"/>'+
  '<rect x="'+(cx-8)+'" y="'+panY+'" width="16" height="'+(dialY-r-panY+8)+'" fill="'+LS.url(p+'metal')+'"/>'+
  '<path d="M'+(cx-64)+' '+panY+'Q'+cx+' '+(panY+12)+' '+(cx+64)+' '+panY+'L'+(cx+56)+' '+(panY+9)+'Q'+cx+' '+(panY+18)+' '+(cx-56)+' '+(panY+9)+'Z" fill="'+LS.url(p+'metal')+'" stroke="#eaf8fc" stroke-opacity=".6"/>'+
  '<circle cx="'+cx+'" cy="'+dialY+'" r="'+r+'" fill="'+LS.url(p+'dial')+'" stroke="#96cce0" stroke-width="3"/>'+
  '<circle cx="'+cx+'" cy="'+dialY+'" r="'+(r-5)+'" fill="none" stroke="#85bcd0" stroke-opacity=".25" stroke-width="1"/>'+
  ticks+limSvg+
  LS.group('needle',
   '<path d="M'+cx+' '+(dialY+10)+'L'+cx+' '+(dialY-r+16)+'" stroke="#ff8f6b" stroke-width="3.2" stroke-linecap="round"/>'+
   '<circle cx="'+cx+'" cy="'+dialY+'" r="7" fill="#eef9fa" stroke="#2c5368" stroke-width="2"/>',
   'style="transform-origin:'+cx+'px '+dialY+'px"');

 const colors=['blue','gold','coral','mint'];
 if(!d.multi){
  const q=d.qtys[0],hasVal=q.base>0;
  const look=s.look==='heron'||s.items[0]==='0.875 kg'?'heron':s.look;
  const glyph=itemGlyph(p,cx,panY+2,hasVal?68:0,hasVal?54:0,'gold',look,0);
  const oldLbl=LS.group('lblOld0',labelPill(cx,266,d.items[0],{fs:15.5,h:28,minW:84}),'style="transform-box:fill-box;transform-origin:center"');
  const newLbl=LS.group('lblNew0',labelPill(cx,266,d.to[0]||d.items[0],{fs:15.5,h:28,minW:84,lit:true}),'style="opacity:0;transform-box:fill-box;transform-origin:center"');
  return LB.board(p)+lsDefs(p)+scaleBody+LS.group('item0',glyph)+oldLbl+newLbl;
 }

 const cards=d.items.map((txt,i)=>{
  const sl=d.slots[i],q=d.qtys[i];
  const frac=d.maxQ>0?q.base/d.maxQ:0;
  const bw=q.base>0?24+frac*46:0,bh=q.base>0?20+frac*20:0;
  const glow=LS.group('lit'+i,
   '<rect x="'+(sl.x-108)+'" y="'+(sl.y-30)+'" width="216" height="60" rx="12" fill="#5fd4a9" fill-opacity=".18" stroke="#7ef4c8" stroke-width="2.2"/>',
   'style="opacity:0"');
  const cardBg='<rect x="'+(sl.x-104)+'" y="'+(sl.y-26)+'" width="208" height="52" rx="10" fill="#0d2233" fill-opacity=".75" stroke="#85bcd0" stroke-opacity=".28"/>';
  const obj=LS.group('item'+i,itemGlyph(p,sl.x-54,sl.y+18,bw,bh,colors[i%4],s.look,i),'style="transform-box:fill-box;transform-origin:center"');
  const lblOld=LS.group('lblOld'+i,labelPill(sl.x+38,sl.y,txt,{fs:14,h:26,minW:78}),'style="transform-box:fill-box;transform-origin:center"');
  const lblNew=LS.group('lblNew'+i,labelPill(sl.x+38,sl.y,d.to[i]||txt,{fs:14,h:26,minW:78,lit:true}),'style="opacity:0;transform-box:fill-box;transform-origin:center"');
  return glow+cardBg+obj+lblOld+lblNew;
 }).join('');
 return LB.board(p)+lsDefs(p)+scaleBody+cards;
}

// ==================== MODE B: REMOVE (whole container - items = rest, 1:1 area conservation) ====================
function removeLayout(s){
 const wholeQ=parseQty(s.whole);
 const items=s.items.length?s.items:['320 mL','0.25 L'];
 const to=s.to||[];
 const qtys=items.map(parseQty);
 const wBase=wholeQ.base||qtys.reduce((a,q)=>a+q.base,0)||1;
 const fracs=qtys.map(q=>Math.min(1,q.base/wBase));
 const takenSum=Math.min(1,fracs.reduce((a,b)=>a+b,0));
 const remFrac=Math.max(0,1-takenSum);
 // Exact same inner width (104px) & vertical scale (inH=148px per whole) for big vessel and every poured-out cup.
 const inX=56,inY=74,inW=104,inH=148;
 const n=items.length;
 const gap=n<=2?18:10;
 const fillHs=fracs.map(f=>f*inH);
 const cupHs=fillHs.map(fh=>fh>0?Math.max(14,fh+8):22);
 const totalCupsH=cupHs.reduce((a,h)=>a+h,0)+gap*Math.max(0,n-1);
 // Scale down slightly only if sum of items + gaps would exceed vertical bounds (keeps 1:1 scale between jar and cups).
 const scaleFit=totalCupsH>188?188/totalCupsH:1;
 const effInH=inH*scaleFit;
 const effFillHs=fracs.map(f=>f*effInH);
 const effCupHs=effFillHs.map(fh=>fh>0?Math.max(12,fh+8):22);
 const effTotalH=effCupHs.reduce((a,h)=>a+h,0)+gap*Math.max(0,n-1);
 let curY=Math.max(58,150-effTotalH/2);
 const cups=items.map((_,i)=>{
  const ch=effCupHs[i],fh=effFillHs[i],y=curY;
  curY+=ch+gap;
  return {x:232,y,w:inW+8,h:ch,inW,fillH:fh,ry:y+ch/2};
 });
 return {wholeQ,items,to,qtys,wBase,fracs,takenSum,remFrac,inX,inY:74+(inH-effInH),inW,inH:effInH,cups};
}

function drawRemoveBack(p,s){
 const d=removeLayout(s);
 const isRice=s.look==='rice';
 const fillGrad=isRice?LS.url(p+'rice'):LS.url(p+'juice');
 const {inX,inY,inW,inH}=d;
 const cx=inX+inW/2;
 const ticks=Array.from({length:5},(_,i)=>'<path d="M'+(inX+inW-16)+' '+(inY+i*(inH/4)).toFixed(1)+'h12" stroke="#d8f0f7" stroke-width="1.3" opacity=".5"/>').join('');
 const wholeLabel=labelPill(cx,44,s.whole,{fs:15,h:26,minW:74,accent:'#f3ae5b'});
 const vessel=
  '<rect x="'+(inX-6)+'" y="'+(inY-8).toFixed(1)+'" width="'+(inW+12)+'" height="'+(inH+16).toFixed(1)+'" rx="14" fill="#0d2233" fill-opacity=".8" stroke="#9ad5e6" stroke-width="2"/>'+
  LS.group('wholeFill',
   '<rect x="'+inX+'" y="'+inY.toFixed(1)+'" width="'+inW+'" height="'+inH.toFixed(1)+'" rx="6" fill="'+fillGrad+'"/>',
   'style="transform-origin:'+inX+'px '+(inY+inH).toFixed(1)+'px"')+
  ticks+
  '<path d="M'+(inX+8)+' '+(inY+6).toFixed(1)+'v'+(inH-12).toFixed(1)+'" stroke="#fff" stroke-width="2.2" stroke-opacity=".22" stroke-linecap="round"/>';

 const restY=d.remFrac<0.2?inY+inH+28:Math.min(inY+inH-18,Math.max(inY+18,inY+inH-d.remFrac*inH/2));
 const restLabel=LS.group('totalPill',
  labelPill(cx,restY,s.total,{fs:15,h:26,minW:78,lit:true}),
  'style="opacity:0"');

 const cupsSvg=d.items.map((txt,i)=>{
  const c=d.cups[i];
  const arrow=LS.group('takeArrow'+i,
   '<path d="M174 '+c.ry.toFixed(1)+'h46M214 '+(c.ry-5).toFixed(1)+'l6 5-6 5" fill="none" stroke="#85e7f5" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
   'style="opacity:0"');
  const fillY=c.y+c.h-4-c.fillH;
  const cupFill=c.fillH>0
   ?LS.group('cupFill'+i,
     '<rect x="'+(c.x+4)+'" y="'+fillY.toFixed(1)+'" width="'+c.inW+'" height="'+c.fillH.toFixed(1)+'" rx="4" fill="'+fillGrad+'"/>',
     'style="opacity:0;transform-origin:'+(c.x+c.w/2)+'px '+(c.y+c.h-4).toFixed(1)+'px"')
   :LS.group('cupFill'+i,
     '<circle cx="'+(c.x+c.w/2)+'" cy="'+c.ry.toFixed(1)+'" r="4.5" fill="none" stroke="#85c4d6" stroke-width="1.4" stroke-dasharray="3 2"/>',
     'style="opacity:0;transform-origin:'+(c.x+c.w/2)+'px '+c.ry.toFixed(1)+'px"');
  const cupBody=LS.group('cup'+i,
   '<rect x="'+c.x+'" y="'+c.y.toFixed(1)+'" width="'+c.w+'" height="'+c.h.toFixed(1)+'" rx="8" fill="#0d2233" fill-opacity=".72" stroke="#9ad5e6" stroke-width="1.6"/>'+cupFill,
   'style="transform-box:fill-box;transform-origin:center"');
  const lblOld=LS.group('lblOld'+i,labelPill(452,c.ry,txt,{fs:14,h:26,minW:82}),'style="transform-box:fill-box;transform-origin:center"');
  const lblNew=LS.group('lblNew'+i,labelPill(452,c.ry,d.to[i]||txt,{fs:14,h:26,minW:82,lit:true}),'style="opacity:0;transform-box:fill-box;transform-origin:center"');
  return arrow+cupBody+lblOld+lblNew;
 }).join('');

 return LB.board(p)+lsDefs(p)+wholeLabel+vessel+restLabel+cupsSvg;
}

// ==================== MODE C: TABLE / STACK (multi-item relabel & stack) ====================
function tableLayout(s){
 const items=s.items.length?s.items:['2 kg','600 g'];
 const to=s.to||[];
 const qtys=items.map(parseQty);
 const n=items.length;
 const maxQ=Math.max(...qtys.map(q=>q.base),1);
 const sumQ=qtys.reduce((a,q)=>a+q.base,0)||1;
 const isBandage=s.look==='bandage';
 const spanW=460,slotW=spanW/n;
 const spreadX=items.map((_,i)=>50+slotW*(i+.5));
 const gap=6;
 // For lengths (bandage), width is strictly proportional to base value (0 additive constant).
 const maxLenW=Math.max(24,Math.min(slotW-18,(460-gap*(n-1))*(maxQ/Math.max(sumQ,maxQ))));
 const dims=qtys.map(q=>{
  if(q.base<=0)return {w:0,h:0};
  const r=q.base/maxQ;
  if(isBandage)return {w:+(r*maxLenW).toFixed(1),h:26};
  const maxW=Math.min(84,slotW-20);
  return {w:Math.round(22+Math.pow(r,.55)*(maxW-22)),h:Math.round(20+Math.pow(r,.55)*58)};
 });
 // Stacked target X positions (docked neatly side-by-side centered at 280)
 const totalDockW=dims.reduce((a,d)=>a+(isBandage?Math.max(6,d.w):Math.max(18,d.w)),0)+gap*(n-1);
 let curX=280-totalDockW/2;
 const stackX=dims.map(d=>{
  const bw=isBandage?Math.max(6,d.w):Math.max(18,d.w);
  const cx=curX+bw/2;
  curX+=bw+gap;
  return cx;
 });
 // Label positions travel WITH each object; stagger Y slightly only if adjacent pills would overlap when stacked.
 const pillOpts={fs:n>=4?13:14.5,h:26,minW:n>=4?64:78,maxW:n>=4?106:160};
 const pillWs=items.map((txt,i)=>Math.max(pillWidth(txt,pillOpts),pillWidth(to[i]||txt,pillOpts)));
 const spreadY=232;
 let needStagger=false;
 for(let i=1;i<n;i++){
  if(stackX[i]-stackX[i-1]<(pillWs[i-1]+pillWs[i])/2+6){needStagger=true;break}
 }
 const stackLblX=stackX.map((sx,i)=>Math.max(12+pillWs[i]/2,Math.min(548-pillWs[i]/2,sx)));
 const stackLblY=items.map((_,i)=>needStagger?(i%2===0?224:258):spreadY);
 const lblDx=stackLblX.map((lx,i)=>lx-spreadX[i]);
 const lblDy=stackLblY.map(ly=>ly-spreadY);
 return {items,to,qtys,n,dims,spreadX,stackX,spreadY,lblDx,lblDy,pillOpts,dockLeft:280-totalDockW/2,dockRight:280+totalDockW/2};
}

function drawTableBack(p,s){
 const d=tableLayout(s);
 const colors=['gold','blue','coral','mint'];
 const tableY=186;
 const table=
  '<rect x="30" y="'+tableY+'" width="500" height="12" rx="6" fill="#234860" stroke="#8ec8db" stroke-opacity=".35"/>'+
  '<rect x="52" y="'+(tableY+12)+'" width="12" height="16" rx="3" fill="#183547"/>'+
  '<rect x="496" y="'+(tableY+12)+'" width="12" height="16" rx="3" fill="#183547"/>';

 const objs=d.items.map((txt,i)=>{
  const cx=d.spreadX[i],dim=d.dims[i];
  const glyph=itemGlyph(p,cx,tableY,dim.w,dim.h,colors[i%4],s.look,i);
  const lblOld=LS.group('lblOld'+i,labelPill(cx,d.spreadY,txt,d.pillOpts),'style="transform-box:fill-box;transform-origin:center"');
  const lblNew=LS.group('lblNew'+i,labelPill(cx,d.spreadY,d.to[i]||txt,{...d.pillOpts,lit:true}),'style="opacity:0;transform-box:fill-box;transform-origin:center"');
  return LS.group('item'+i,glyph,'style="transform-box:fill-box;transform-origin:center"')+
   LS.group('lblWrap'+i,lblOld+lblNew,'style="transform-box:fill-box;transform-origin:center"');
 }).join('');

 const brX1=Math.max(46,d.dockLeft-6),brX2=Math.min(514,d.dockRight+6),mid=(brX1+brX2)/2;
 const totalGrp=LS.group('totalPill',
  '<path d="M'+brX1.toFixed(1)+' 88Q'+brX1.toFixed(1)+' 76 '+(brX1+12).toFixed(1)+' 76H'+(mid-8).toFixed(1)+'L'+mid.toFixed(1)+' 70L'+(mid+8).toFixed(1)+' 76H'+(brX2-12).toFixed(1)+'Q'+brX2.toFixed(1)+' 76 '+brX2.toFixed(1)+' 88" fill="none" stroke="#85f7ce" stroke-width="2" stroke-linecap="round"/>'+
  labelPill(280,46,s.total,{fs:16,h:30,minW:96,lit:true}),
  'style="opacity:0"');

 return LB.board(p)+lsDefs(p)+table+objs+totalGrp;
}

// ==================== COMPLETE STATE SETTER ====================
function applyLsState(L,s,stateName){
 const mode=lsMode(s);
 const isRel=stateName==='relabelled'||stateName==='stacked'||stateName==='rest';
 const isStacked=stateName==='stacked';
 const isComp=stateName==='compared';
 const isRest=stateName==='rest';

 if(mode==='scale'){
  const d=scaleLayout(s);
  if(LS.find(L,'limMark'))LS.opacity(L,'limMark',isComp?1:0);
  if(!d.multi){
   const ang=d.angOf(d.qtys[0].base);
   LS.scale(L,'needle','rotate('+ang.toFixed(1)+'deg)');
   LS.opacity(L,'lblOld0',isRel?0:1);LS.scale(L,'lblOld0','scaleY(1)');
   LS.opacity(L,'lblNew0',isRel?1:0);LS.scale(L,'lblNew0','scaleY(1)');
   return;
  }
  // Multi-item comparison: needle shows a weight ONLY when that exact item lies on the pan.
  const onPanIdx=isComp?d.winIdx:-1;
  const endAng=onPanIdx>=0?d.angOf(d.qtys[onPanIdx].base):-125;
  LS.scale(L,'needle','rotate('+endAng.toFixed(1)+'deg)');
  d.items.forEach((_,i)=>{
   if(i===onPanIdx){
    const off=panOffset(d,i);
    LS.scale(L,'item'+i,'translate('+off.dx+','+off.dy+')');
   }else{
    LS.scale(L,'item'+i,'translate(0px,0px)');
   }
   LS.opacity(L,'lit'+i,isComp&&d.above[i]?1:0);
   LS.opacity(L,'lblOld'+i,isRel?0:1);LS.scale(L,'lblOld'+i,'scaleY(1)');
   LS.opacity(L,'lblNew'+i,isRel?1:0);LS.scale(L,'lblNew'+i,'scaleY(1)');
  });
  return;
 }

 if(mode==='remove'){
  const d=removeLayout(s);
  LS.scale(L,'wholeFill','scaleY('+(isRest?d.remFrac.toFixed(4):'1')+')');
  LS.opacity(L,'totalPill',isRest&&s.total?1:0);
  d.items.forEach((_,i)=>{
   LS.opacity(L,'lblOld'+i,isRel?0:1);LS.scale(L,'lblOld'+i,'scaleY(1)');
   LS.opacity(L,'lblNew'+i,isRel?1:0);LS.scale(L,'lblNew'+i,'scaleY(1)');
   LS.opacity(L,'takeArrow'+i,isRest?1:0);
   LS.opacity(L,'cupFill'+i,isRest?1:0);
   LS.scale(L,'cupFill'+i,'scaleY(1)');
   LS.scale(L,'cup'+i,isRest?'translate(10px,0px)':'translate(0px,0px)');
  });
  return;
 }

 // table / stack: labels travel with their objects
 const d=tableLayout(s);
 LS.opacity(L,'totalPill',isStacked&&s.total?1:0);
 d.items.forEach((_,i)=>{
  const dx=isStacked?(d.stackX[i]-d.spreadX[i]):0;
  const ldx=isStacked?d.lblDx[i]:0,ldy=isStacked?d.lblDy[i]:0;
  LS.scale(L,'item'+i,'translate('+dx.toFixed(1)+'px,0px)');
  LS.scale(L,'lblWrap'+i,'translate('+ldx.toFixed(1)+'px,'+ldy.toFixed(1)+'px)');
  LS.opacity(L,'lblOld'+i,isRel?0:1);LS.scale(L,'lblOld'+i,'scaleY(1)');
  LS.opacity(L,'lblNew'+i,isRel?1:0);LS.scale(L,'lblNew'+i,'scaleY(1)');
 });
}

// ==================== MOVEMENTS (one frame list per element, held to 1.0) ====================
function playWeigh(L,s,ms){
 const mode=lsMode(s),moves=[];
 if(mode!=='scale')return moves;
 const d=scaleLayout(s);
 if(LS.find(L,'limMark'))moves.push(LS.key(L,'limMark',lTimed([[0,{opacity:0}],[.03,{opacity:0}],[.08,{opacity:1}],[1,{opacity:1}]]),0,ms));
 if(!d.multi){
  const ang=d.angOf(d.qtys[0].base).toFixed(1)+'deg';
  moves.push(LS.key(L,'needle',lTimed([[0,{transform:'rotate(-125deg)'}],[.1,{transform:'rotate(-125deg)'}],[.45,{transform:'rotate('+ang+')'}],[1,{transform:'rotate('+ang+')'}]]),0,ms));
  return moves;
 }
 const n=d.items.length;
 const needReturn=d.winIdx>=0&&d.winIdx!==n-1;
 const span=needReturn?0.72:0.86;
 const slot=span/n;
 const needleF=[[0,{transform:'rotate(-125deg)'}],[.06,{transform:'rotate(-125deg)'}]];

 d.items.forEach((_,i)=>{
  const t0=0.06+i*slot;
  const tLand=t0+slot*.20;
  const tNeedleUp=t0+slot*.30;
  const stayAtEnd=i===n-1&&d.winIdx===n-1;
  const tHoldEnd=stayAtEnd?0.98:t0+slot*.78;
  const tNeedleZero=t0+slot*.82;
  const tBack=t0+slot*.95;
  const off=panOffset(d,i);
  const onPan='translate('+off.dx+','+off.dy+')';
  const atHome='translate(0px,0px)';

  const itemF=[[0,{transform:atHome}],[t0,{transform:atHome}],[tLand,{transform:onPan}],[tHoldEnd,{transform:onPan}]];
  if(stayAtEnd){
   itemF.push([1,{transform:onPan}]);
  }else{
   itemF.push([tBack,{transform:atHome}]);
   if(needReturn&&i===d.winIdx){
    itemF.push([0.81,{transform:atHome}]);
    itemF.push([0.88,{transform:onPan}]);
    itemF.push([1,{transform:onPan}]);
   }else{
    itemF.push([1,{transform:atHome}]);
   }
  }
  moves.push(LS.key(L,'item'+i,lTimed(itemF),0,ms));

  const ang=d.angOf(d.qtys[i].base).toFixed(1)+'deg';
  needleF.push([tLand,{transform:'rotate(-125deg)'}]);
  needleF.push([tNeedleUp,{transform:'rotate('+ang+')'}]);
  needleF.push([tHoldEnd,{transform:'rotate('+ang+')'}]);
  if(!stayAtEnd){
   needleF.push([tNeedleZero,{transform:'rotate(-125deg)'}]);
  }
  if(d.above[i]){
   moves.push(LS.key(L,'lit'+i,lTimed([[0,{opacity:0}],[tNeedleUp,{opacity:0}],[tNeedleUp+.04,{opacity:1}],[1,{opacity:1}]]),0,ms));
  }
 });

 if(needReturn){
  const winAng=d.angOf(d.qtys[d.winIdx].base).toFixed(1)+'deg';
  needleF.push([0.88,{transform:'rotate(-125deg)'}]);
  needleF.push([0.93,{transform:'rotate('+winAng+')'}]);
  needleF.push([1,{transform:'rotate('+winAng+')'}]);
 }else if(d.winIdx>=0){
  const winAng=d.angOf(d.qtys[d.winIdx].base).toFixed(1)+'deg';
  needleF.push([1,{transform:'rotate('+winAng+')'}]);
 }else{
  needleF.push([1,{transform:'rotate(-125deg)'}]);
 }
 moves.push(LS.key(L,'needle',lTimed(needleF),0,ms));
 return moves;
}

function flipLabelsMoves(L,count,tStart,tEnd,ms){
 const moves=[],span=tEnd-tStart,step=span/Math.max(1,count);
 for(let i=0;i<count;i++){
  const a=tStart+i*step,m=a+step*.48,b=a+step*.92;
  moves.push(LS.key(L,'lblOld'+i,lTimed([
   [0,{opacity:1,transform:'scaleY(1)'}],
   [a,{opacity:1,transform:'scaleY(1)'}],
   [m,{opacity:0,transform:'scaleY(0)'}],
   [1,{opacity:0,transform:'scaleY(0)'}]
  ]),0,ms));
  moves.push(LS.key(L,'lblNew'+i,lTimed([
   [0,{opacity:0,transform:'scaleY(0)'}],
   [m,{opacity:0,transform:'scaleY(0)'}],
   [b,{opacity:1,transform:'scaleY(1)'}],
   [1,{opacity:1,transform:'scaleY(1)'}]
  ]),0,ms));
 }
 return moves;
}

function playRelabel(L,s,ms){
 const n=Math.max(1,s.items.length);
 return flipLabelsMoves(L,n,0.08,0.88,ms);
}

function playStack(L,s,ms){
 const mode=lsMode(s),moves=[];
 if(mode!=='table')return moves;
 const d=tableLayout(s);
 d.items.forEach((_,i)=>{
  const dx=(d.stackX[i]-d.spreadX[i]).toFixed(1)+'px';
  const ldx=d.lblDx[i].toFixed(1)+'px',ldy=d.lblDy[i].toFixed(1)+'px';
  moves.push(LS.key(L,'item'+i,lTimed([
   [0,{transform:'translate(0px,0px)'}],
   [.12,{transform:'translate(0px,0px)'}],
   [.68,{transform:'translate('+dx+',0px)'}],
   [1,{transform:'translate('+dx+',0px)'}]
  ]),0,ms));
  moves.push(LS.key(L,'lblWrap'+i,lTimed([
   [0,{transform:'translate(0px,0px)'}],
   [.12,{transform:'translate(0px,0px)'}],
   [.68,{transform:'translate('+ldx+','+ldy+')'}],
   [1,{transform:'translate('+ldx+','+ldy+')'}]
  ]),0,ms));
 });
 if(s.total){
  moves.push(LS.key(L,'totalPill',lTimed([[0,{opacity:0}],[.68,{opacity:0}],[.88,{opacity:1}],[1,{opacity:1}]]),0,ms));
 }
 return moves;
}

function playRun(L,s,ms){
 const mode=lsMode(s),moves=[];
 const n=Math.max(1,s.items.length);
 moves.push(...flipLabelsMoves(L,n,0.06,0.46,ms));
 if(mode==='table'){
  const d=tableLayout(s);
  d.items.forEach((_,i)=>{
   const dx=(d.stackX[i]-d.spreadX[i]).toFixed(1)+'px';
   const ldx=d.lblDx[i].toFixed(1)+'px',ldy=d.lblDy[i].toFixed(1)+'px';
   moves.push(LS.key(L,'item'+i,lTimed([
    [0,{transform:'translate(0px,0px)'}],
    [.50,{transform:'translate(0px,0px)'}],
    [.78,{transform:'translate('+dx+',0px)'}],
    [1,{transform:'translate('+dx+',0px)'}]
   ]),0,ms));
   moves.push(LS.key(L,'lblWrap'+i,lTimed([
    [0,{transform:'translate(0px,0px)'}],
    [.50,{transform:'translate(0px,0px)'}],
    [.78,{transform:'translate('+ldx+','+ldy+')'}],
    [1,{transform:'translate('+ldx+','+ldy+')'}]
   ]),0,ms));
  });
  if(s.total){
   moves.push(LS.key(L,'totalPill',lTimed([[0,{opacity:0}],[.78,{opacity:0}],[.92,{opacity:1}],[1,{opacity:1}]]),0,ms));
  }
 }
 return moves;
}

function playRemove(L,s,ms){
 const mode=lsMode(s),moves=[];
 if(mode!=='remove')return playRun(L,s,ms);
 const d=removeLayout(s),n=d.items.length;
 moves.push(...flipLabelsMoves(L,n,0.05,0.34,ms));
 const fillFrames=[[0,{transform:'scaleY(1)'}],[.36,{transform:'scaleY(1)'}]];
 let cur=1;
 const slot=0.44/Math.max(1,n);
 d.items.forEach((_,i)=>{
  const a=0.38+i*slot,b=a+slot*.78;
  cur=Math.max(0,cur-d.fracs[i]);
  fillFrames.push([a,{transform:'scaleY('+(cur+d.fracs[i]).toFixed(4)+')'}]);
  fillFrames.push([b,{transform:'scaleY('+cur.toFixed(4)+')'}]);
  moves.push(LS.key(L,'takeArrow'+i,lTimed([[0,{opacity:0}],[a,{opacity:0}],[a+slot*.2,{opacity:1}],[1,{opacity:1}]]),0,ms));
  moves.push(LS.key(L,'cupFill'+i,lTimed([
   [0,{opacity:0,transform:'scaleY(0)'}],
   [a,{opacity:0,transform:'scaleY(0)'}],
   [a+.02,{opacity:1,transform:'scaleY(.05)'}],
   [b,{opacity:1,transform:'scaleY(1)'}],
   [1,{opacity:1,transform:'scaleY(1)'}]
  ]),0,ms));
  moves.push(LS.key(L,'cup'+i,lTimed([
   [0,{transform:'translate(0px,0px)'}],
   [a,{transform:'translate(0px,0px)'}],
   [b,{transform:'translate(10px,0px)'}],
   [1,{transform:'translate(10px,0px)'}]
  ]),0,ms));
 });
 fillFrames.push([1,{transform:'scaleY('+d.remFrac.toFixed(4)+')'}]);
 moves.push(LS.key(L,'wholeFill',lTimed(fillFrames),0,ms));
 if(s.total){
  moves.push(LS.key(L,'totalPill',lTimed([[0,{opacity:0}],[.84,{opacity:0}],[.95,{opacity:1}],[1,{opacity:1}]]),0,ms));
 }
 return moves;
}

// ==================== COVER ====================
function drawLsCover(s){
 const p=LP+'c',mode=lsMode(s);
 const inner=mode==='remove'?drawRemoveBack(p,s):mode==='scale'?drawScaleBack(p,s):drawTableBack(p,s);
 return LB.svg(inner);
}

// ==================== REGISTER SCENE ====================
scene('label-scale',{
 set:{items:['2 kg','600 g'],to:[],total:'',whole:'',limit:'',look:'parts'},
 things:['labels'],
 draw:(L,s)=>{
  const mode=lsMode(s);
  const back=mode==='remove'?drawRemoveBack(LP,s):mode==='scale'?drawScaleBack(LP,s):drawTableBack(LP,s);
  const box=mode==='remove'?[452,64,156,190]:mode==='scale'&&s.items.length>1?[466,26,132,204]:[280,206,480,86];
  return L.full('<g stroke="none">'+back+'</g>')+
   L.piece('labels',LB.svg('<rect width="'+box[2]+'" height="'+box[3]+'" fill="none"/>','0 0 '+box[2]+' '+box[3]),box,{tap:'The labels',also:'disabled'});
 },
 states:Object.fromEntries(['weighed','compared','relabelled','stacked','rest'].map(k=>[k,(L,s)=>applyLsState(L,s,k)])),
 moves:{
  weigh:{from:'weighed',to:'compared',ms:6400,play:(L,s)=>playWeigh(L,s,6400)},
  relabel:{from:'weighed',to:'relabelled',ms:3800,play:(L,s)=>playRelabel(L,s,3800)},
  stack:{from:'relabelled',to:'stacked',ms:3000,play:(L,s)=>playStack(L,s,3000)},
  run:{from:'weighed',to:'stacked',ms:5600,play:(L,s)=>playRun(L,s,5600)},
  remove:{from:'weighed',to:'rest',ms:5600,play:(L,s)=>playRemove(L,s,5600)}
 },
 cover:s=>drawLsCover(s)
});
