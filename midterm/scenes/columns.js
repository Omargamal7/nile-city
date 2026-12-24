// Place-value column addition for any two decimals up to 3 decimal places.
// Pure percentage / container-width (cqw) layout so it scales razor-sharp on phones, tablets, and laptops with ZERO clipping.
// Zero sentences, zero right answer baked in. The decimal point stands still on the golden rail while digits move!
// Source: Maths Grade 5 Term 1, Lesson 1.7-1.8, pages P30-37, A13-14 (Wafaa's sum: 113.39 + 38.1 = 151.49).
const clMk=mathsKit;
const pcX=(v,tot)=>(v/tot*100).toFixed(3)+'%';
const pcY=(v,tot)=>(v/tot*100).toFixed(3)+'%';
const cqw=v=>(v/5.6).toFixed(3)+'cqw';

function clLayout(set){
 const data=clMk.addDecimals(set.a,set.b);
 const hasDot=data.decCols>0;
 const railW=hasDot?20:0;
 const plusCol=32;
 const padX=14;
 const maxColsW=472-plusCol-padX*2-railW;
 const cw=Math.min(58,Math.floor(maxColsW/Math.max(1,data.totalCols)));
 const gridW=data.totalCols*cw+railW;
 const boardW=plusCol+gridW+padX*2;
 const boardX=(560-boardW)/2;
 const boardY=11;
 const boardH=272;
 const x0=plusCol+padX;
 const colX=c=>x0+c*cw+(hasDot&&c>=data.intCols?railW:0);
 const railX=x0+data.intCols*cw;
 const bInnerX=boardX+x0-6;
 const bInnerW=gridW+12;
 const wantRight=data.pb.dPart.length<data.pa.dPart.length?cw*(data.pa.dPart.length-data.pb.dPart.length):cw*0.85;
 const maxRight=Math.max(12,548-(bInnerX+bInnerW));
 const maxLeft=Math.max(12,bInnerX-12);
 const looseShift=wantRight<=maxRight?wantRight:-Math.min(cw*0.85,maxLeft);
 const looseShiftPct=(looseShift/bInnerW*100);
 const hdrH=36,carryY=41,rowAY=70,rowBH=84,rowBY=116,bTileTopInBtn=20,divY=204,sumY=212,tileH=44,tileGap=4;
 return {data,hasDot,railW,plusCol,padX,cw,gridW,boardW,boardX,boardY,boardH,x0,colX,railX,bInnerX,bInnerW,looseShift,looseShiftPct,hdrH,carryY,rowAY,rowBH,rowBY,bTileTopInBtn,divY,sumY,tileH,tileGap};
}

function clDraw(L,set){
 const lay=clLayout(set),{data,cw,colX,railX,hasDot,railW,tileH,tileGap,boardW,boardH,rowBH}=lay;
 const fontSize=cw>=50?26:cw>=42?22:19;
 const capSize=cw>=50?10.4:cw>=40?9:8;

 const thCols=data.cols.filter(x=>x.group==='thousands');
 const onCols=data.cols.filter(x=>x.group==='ones');
 const deCols=data.cols.filter(x=>x.group==='decimals');
 const band=(cols,title,bg)=>cols.length?`<div class="clHeaderBand" style="left:${pcX(colX(cols[0].c)+1,boardW)};width:${pcX(cols.length*cw-2,boardW)};background:${bg}">${title}</div>`:'';
 const headers=band(thCols,'Th','linear-gradient(180deg,#f0b843,#c98916)')
  +band(onCols,'Ones','linear-gradient(180deg,#4e96eb,#286ec2)')
  +band(deCols,deCols.length>=2?'Decimals':'Dec','linear-gradient(180deg,#dc65ad,#b63a84)');

 const caps=data.cols.map(col=>{
  const p=clMk.colors[col.group];
  const txt=data.decCols>=3&&col.isDec?['1/10','1/100','1/1000'][col.decIdx]:(cw>=48?col.label:col.shortLabel);
  return `<div class="clHeaderCap" style="left:${pcX(colX(col.c),boardW)};width:${pcX(cw,boardW)};background:${p.soft};color:${p.ink};font-size:${cqw(data.decCols>=3&&col.isDec?9.2:capSize)}">${txt}</div>`;
 }).join('')+(hasDot?`<div class="clHeaderCap" style="left:${pcX(railX,boardW)};width:${pcX(railW,boardW)};background:#fff8de;color:#8a5a00;font-size:${cqw(18)};font-weight:700">.</div>`:'');

 const spots=data.cols.map(col=>`<div class="clColSpot" id="clSpot${col.c}" style="left:${pcX(colX(col.c)+1,boardW)};width:${pcX(cw-2,boardW)}"></div>`).join('');
 const carrySlots=data.cols.map(col=>`<div class="clCarrySlot" style="left:${pcX(colX(col.c)+cw/2,boardW)};top:${pcY(lay.carryY,boardH)}"><span class="clCarryOrb" id="clCarry${col.c}">1</span></div>`).join('');

 const rowA=data.cols.map(col=>{
  const tx=colX(col.c)+tileGap/2,tw=cw-tileGap;
  const st=`left:${pcX(tx,boardW)};top:${pcY(lay.rowAY,boardH)};width:${pcX(tw,boardW)};height:${pcY(tileH,boardH)};font-size:${cqw(fontSize)}`;
  if(col.aChar!=='')return `<div class="clTile clTileA" style="${st}">${col.aChar}</div>`;
  if(col.aFill)return `<div class="clTile clTileFill" id="clAFill${col.c}" style="${st}">0</div>`;
  return '';
 }).join('')+(hasDot?`<div class="clDotTile" style="left:${pcX(railX,boardW)};top:${pcY(lay.rowAY,boardH)};width:${pcX(railW,boardW)};height:${pcY(tileH,boardH)}"><span class="clDotPip"></span></div>`:'');

 const bInnerXLocal=lay.x0-6;
 const rowBInner=data.cols.map(col=>{
  const tx=colX(col.c)-bInnerXLocal+tileGap/2,tw=cw-tileGap;
  const st=`left:${pcX(tx,lay.bInnerW)};top:${pcY(lay.bTileTopInBtn,rowBH)};width:${pcX(tw,lay.bInnerW)};height:${pcY(tileH,rowBH)};font-size:${cqw(fontSize)}`;
  if(col.bChar!=='')return `<div class="clTile clTileB" style="${st}">${col.bChar}</div>`;
  if(col.bFill)return `<div class="clTile clTileFill" id="clBFill${col.c}" style="${st}">0</div>`;
  return '';
 }).join('')+(hasDot?`<div class="clDotTile" style="left:${pcX(railX-bInnerXLocal,lay.bInnerW)};top:${pcY(lay.bTileTopInBtn,rowBH)};width:${pcX(railW,lay.bInnerW)};height:${pcY(tileH,rowBH)}"><span class="clDotPip"></span></div>`:'');

 const rowBBtn=L.piece('b',`<span class="clRowBInner">${rowBInner}</span>`,[lay.bInnerX+lay.bInnerW/2,lay.boardY+lay.rowBY,lay.bInnerW,rowBH],{tap:'Second number '+data.bDisplay,also:'disabled'});

 const sumRow=data.cols.map(col=>{
  const tx=colX(col.c)+tileGap/2,tw=cw-tileGap;
  return `<div class="clTile clTileSum ${col.isDec?'clTileSumDec':''}" id="clSum${col.c}" style="left:${pcX(tx,boardW)};top:${pcY(lay.sumY,boardH)};width:${pcX(tw,boardW)};height:${pcY(tileH,boardH)};font-size:${cqw(fontSize)}">${col.sumChar}</div>`;
 }).join('')+(hasDot?`<div class="clDotTile" id="clSumDot" style="left:${pcX(railX,boardW)};top:${pcY(lay.sumY,boardH)};width:${pcX(railW,boardW)};height:${pcY(tileH,boardH)};opacity:0"><span class="clDotPip"></span></div>`:'');

 const fx=data.cols.filter(c=>c.carryOut&&c.c>0).map(col=>{
  const cx=colX(col.c)+cw/2;
  return `<div class="clBundle" id="clBun${col.c}" style="left:${pcX(cx,boardW)};top:${pcY(lay.rowBY+20,boardH)}">${clMk.tenBundleSVG()}</div>`
   +`<div class="clFlyOrb" id="clFly${col.c}" style="left:${pcX(cx,boardW)};top:${pcY(lay.rowBY+20,boardH)}">1</div>`;
 }).join('');

 return `<img class="clPlate" src="${clMk.plates.math}" alt="" aria-hidden="true"/>
 <div class="clBoard" style="width:${pcX(boardW,560)};height:${pcY(boardH,300)}">
  ${hasDot?`<div class="clRail" style="left:${pcX(railX,boardW)};width:${pcX(railW,boardW)}"><div class="clRailGlow"></div></div>`:''}
  ${spots}
  ${headers}${caps}
  ${carrySlots}
  <div class="clPlus" style="left:${pcX(8,boardW)};top:${pcY(lay.rowBY+19,boardH)};width:${pcX(lay.plusCol-4,boardW)};height:${pcY(tileH,boardH)}">+</div>
  ${rowA}
  <div class="clDivider" style="left:${pcX(lay.padX-2,boardW)};width:${pcX(boardW-lay.padX*2+4,boardW)};top:${pcY(lay.divY,boardH)}"></div>
  ${sumRow}
  ${fx}
 </div>
 ${rowBBtn}`;
}

function clSetState(L,set,mode){
 const q=s=>L.one(s);
 const lay=clLayout(set),{data}=lay;
 const bEl=q('#b'),railGlow=q('.clRailGlow'),sumDot=q('#clSumDot');
 if(!bEl)return;
 bEl.classList.add('clRowBBtn');
 if(mode==='loose'){
  bEl.style.transform=`translate(${lay.looseShiftPct.toFixed(2)}%, -13%) rotate(-2.2deg)`;
 }else{
  bEl.style.transform='translate(0%, 0%) rotate(0deg)';
 }
 if(railGlow)railGlow.style.opacity=mode==='lined'?'0.55':'0';
 data.cols.forEach(col=>{
  const af=q('#clAFill'+col.c),bf=q('#clBFill'+col.c),st=q('#clSum'+col.c),cr=q('#clCarry'+col.c),sp=q('#clSpot'+col.c),bn=q('#clBun'+col.c),fl=q('#clFly'+col.c);
  if(af){af.style.opacity=(mode==='filled'||mode==='added')?'1':'0';af.style.transform='scale(1)';}
  if(bf){bf.style.opacity=(mode==='filled'||mode==='added')?'1':'0';bf.style.transform='scale(1)';}
  if(st){st.style.opacity=mode==='added'?'1':'0';st.style.transform='translateY(0%) scale(1)';}
  if(cr){cr.style.opacity=(mode==='added'&&col.carryIn)?'1':'0';cr.style.transform='scale(1)';}
  if(sp)sp.style.opacity='0';
  if(bn){bn.style.opacity='0';bn.style.transform='scale(0.6)';}
  if(fl){fl.style.opacity='0';fl.style.transform='translate(0cqw,0cqw) scale(0.7)';}
 });
 if(sumDot)sumDot.style.opacity=mode==='added'?'1':'0';
}

function clLineMove(L,set){
 const q=s=>L.one(s),lay=clLayout(set);
 const bEl=q('#b'),railGlow=q('.clRailGlow');
 if(!bEl)return [];
 const tStart=`translate(${lay.looseShiftPct.toFixed(2)}%, -13%) rotate(-2.2deg)`;
 const tOver='translate(-1.5%, -6%) rotate(0.4deg)';
 const tLand='translate(0%, 0%) rotate(0deg)';
 const tBounce='translate(0%, 3.5%) rotate(0deg)';
 const frames=[
  [bEl,[
   {transform:tStart,offset:0,easing:'cubic-bezier(.2,.8,.3,1)'},
   {transform:tOver,offset:0.54,easing:'cubic-bezier(.4,0,.2,1)'},
   {transform:tBounce,offset:0.76,easing:'cubic-bezier(.2,0.8,.3,1)'},
   {transform:'translate(0%, -2%) rotate(0deg)',offset:0.89},
   {transform:tLand,offset:1}
  ],0,1300]
 ];
 if(railGlow){
  frames.push([railGlow,[{opacity:0},{opacity:0.9,offset:0.74},{opacity:0.55,offset:1}],700,1500]);
 }
 return frames;
}

function clFillMove(L,set){
 const q=s=>L.one(s),lay=clLayout(set),{data}=lay;
 const frames=[];
 let idx=0;
 data.cols.forEach(col=>{
  ['#clAFill'+col.c,'#clBFill'+col.c].forEach(sel=>{
   const el=q(sel);
   if(!el)return;
   const t0=160+idx*320;
   frames.push([el,[
    {transform:'translateY(-35%) scale(0.65)',opacity:0,offset:0},
    {transform:'translateY(7%) scale(1.1)',opacity:1,offset:0.56},
    {transform:'translateY(-4%) scale(0.97)',opacity:1,offset:0.78},
    {transform:'translateY(0%) scale(1)',opacity:1,offset:1}
   ],t0,t0+560]);
   frames.push([el,[{transform:'translateY(0%) scale(1)',opacity:1},{transform:'translateY(0%) scale(1)',opacity:1}],t0+560,1400]);
   idx++;
  });
 });
 if(!frames.length&&q('.clRailGlow')){
  frames.push([q('.clRailGlow'),[{opacity:0.2},{opacity:0.8,offset:0.5},{opacity:0,offset:1}],100,1200]);
 }
 return frames;
}

function clAddMove(L,set){
 const q=s=>L.one(s),lay=clLayout(set),{data,colX,cw}=lay;
 const total=4200;
 const n=data.totalCols;
 const stepDur=Math.floor((total-450)/n);
 const frames=[];
 const sumDot=q('#clSumDot');
 if(sumDot){
  const dotColTime=(n-data.intCols)*stepDur;
  frames.push([sumDot,[{opacity:0},{opacity:1}],Math.max(120,dotColTime),Math.max(220,dotColTime+160)]);
  frames.push([sumDot,[{opacity:1},{opacity:1}],Math.max(220,dotColTime+160),total]);
 }
 for(let step=0;step<n;step++){
  const c=n-1-step;
  const col=data.cols[c];
  const t0=160+step*stepDur;
  const sp=q('#clSpot'+c);
  const st=q('#clSum'+c);
  if(sp){
   frames.push([sp,[
    {opacity:0,offset:0},{opacity:0.95,offset:0.12},
    {opacity:0.95,offset:0.84},{opacity:0,offset:1}
   ],t0,t0+stepDur]);
  }
  if(col.carryOut&&c>0){
   const bun=q('#clBun'+c),fly=q('#clFly'+c),dest=q('#clCarry'+(c-1));
   const dxCqw=((colX(c-1)-colX(c))/5.6);
   const dyCqw=(((lay.carryY+12)-(lay.rowBY+20))/5.6);
   if(bun){
    frames.push([bun,[
     {transform:'scale(0.35)',opacity:0,offset:0},
     {transform:'scale(1.12)',opacity:1,offset:0.32},
     {transform:'scale(1)',opacity:1,offset:0.68},
     {transform:'scale(0.32)',opacity:0,offset:1}
    ],t0+Math.floor(stepDur*0.14),t0+Math.floor(stepDur*0.58)]);
   }
   if(fly){
    const arcLift=(c===data.intCols)?-7:-4.5;
    frames.push([fly,[
     {transform:'translate(0cqw, 0cqw) scale(0.55)',opacity:0,offset:0},
     {transform:'translate(0cqw, -2cqw) scale(1.15)',opacity:1,offset:0.2},
     {transform:`translate(${(dxCqw*0.5).toFixed(2)}cqw, ${(dyCqw*0.5+arcLift).toFixed(2)}cqw) scale(1.18)`,opacity:1,offset:0.55},
     {transform:`translate(${dxCqw.toFixed(2)}cqw, ${dyCqw.toFixed(2)}cqw) scale(1.06)`,opacity:1,offset:0.88},
     {transform:`translate(${dxCqw.toFixed(2)}cqw, ${dyCqw.toFixed(2)}cqw) scale(0.95)`,opacity:0,offset:1}
    ],t0+Math.floor(stepDur*0.36),t0+Math.floor(stepDur*0.86)]);
   }
   if(dest){
    const land=t0+Math.floor(stepDur*0.78);
    frames.push([dest,[
     {transform:'scale(0.3)',opacity:0,offset:0},
     {transform:'scale(1.28)',opacity:1,offset:0.45},
     {transform:'scale(0.94)',opacity:1,offset:0.75},
     {transform:'scale(1)',opacity:1,offset:1}
    ],land,land+260]);
    frames.push([dest,[{transform:'scale(1)',opacity:1},{transform:'scale(1)',opacity:1}],land+260,total]);
   }
  }
  if(st){
   const stAt=t0+Math.floor(stepDur*(col.carryOut?0.42:0.32));
   frames.push([st,[
    {transform:'translateY(-35%) scale(0.75)',opacity:0,offset:0},
    {transform:'translateY(7%) scale(1.08)',opacity:1,offset:0.55},
    {transform:'translateY(-3%) scale(0.98)',opacity:1,offset:0.8},
    {transform:'translateY(0%) scale(1)',opacity:1,offset:1}
   ],stAt,stAt+340]);
   frames.push([st,[{transform:'translateY(0%) scale(1)',opacity:1},{transform:'translateY(0%) scale(1)',opacity:1}],stAt+340,total]);
  }
 }
 return frames;
}

scene('columns',{
 set:{a:'113.39',b:'38.1'},
 things:['b'],
 draw:(L,set)=>clDraw(L,set),
 states:{
  loose:(L,set)=>clSetState(L,set,'loose'),
  lined:(L,set)=>clSetState(L,set,'lined'),
  filled:(L,set)=>clSetState(L,set,'filled'),
  added:(L,set)=>clSetState(L,set,'added')
 },
 moves:{
  line:{from:'loose',to:'lined',ms:1500,play:(L,set)=>clLineMove(L,set)},
  fill:{from:'lined',to:'filled',ms:1400,play:(L,set)=>clFillMove(L,set)},
  add:{from:'filled',to:'added',ms:4200,play:(L,set)=>clAddMove(L,set)}
 },
 cover:set=>{
  const d=clMk.addDecimals(set.a,set.b);
  const cols=d.cols;
  const hasDot=d.decCols>0;
  const cw=Math.min(54,Math.floor(380/Math.max(1,d.totalCols)));
  const railW=hasDot?18:0;
  const gw=d.totalCols*cw+railW;
  const x0=(560-gw)/2;
  const cx=c=>x0+c*cw+(hasDot&&c>=d.intCols?railW:0);
  const tile=(x,y,ch,fill,stroke,txt)=>`<g transform="translate(${x} ${y})"><rect y="3" width="${cw-6}" height="40" rx="8" fill="${stroke}"/><rect width="${cw-6}" height="40" rx="8" fill="${fill}" stroke="${stroke}" stroke-width="2"/><text x="${(cw-6)/2}" y="29" text-anchor="middle" font-family="Fredoka,system-ui,sans-serif" font-weight="700" font-size="23" fill="${txt}">${ch}</text></g>`;
  return `<svg viewBox="0 0 560 300" aria-hidden="true">
   <image href="${clMk.plates.math}" width="560" height="300" preserveAspectRatio="xMidYMid slice"/>
   <rect x="${x0-28}" y="22" width="${gw+56}" height="252" rx="16" fill="#1e3554" opacity="0.28" transform="translate(0 9)"/>
   <rect x="${x0-28}" y="22" width="${gw+56}" height="252" rx="16" fill="#fffdf8" stroke="#1e3554" stroke-width="3"/>
   ${hasDot?`<rect x="${x0+d.intCols*cw}" y="24" width="${railW}" height="248" fill="#fff3cc" stroke="#d4a635" stroke-width="2"/>`:''}
   ${cols.map(c=>`<rect x="${cx(c.c)+1}" y="24" width="${cw-2}" height="32" rx="4" fill="${clMk.colors[c.group].mid}" opacity="0.9"/><text x="${cx(c.c)+cw/2}" y="45" text-anchor="middle" font-family="Fredoka,system-ui,sans-serif" font-weight="700" font-size="13" fill="#fff">${c.shortLabel}</text>`).join('')}
   ${cols.map(c=>(c.aChar||c.aFill)?tile(cx(c.c)+3,84,c.aChar||c.aFill,'#fffdf8',c.aFill?'#158472':'#2b4c76',c.aFill?'#0a5448':'#152c4b'):'').join('')}
   ${cols.map(c=>(c.bChar||c.bFill)?tile(cx(c.c)+3,134,c.bChar||c.bFill,'#ffefd1',c.bFill?'#158472':'#9c6812',c.bFill?'#0a5448':'#4a2d00'):'').join('')}
   <rect x="${x0-16}" y="188" width="${gw+32}" height="4" rx="2" fill="#1e3554"/>
   ${cols.map(c=>tile(cx(c.c)+3,202,c.sumChar,c.isDec?'#c74895':'#2f6ec0',c.isDec?'#6b1a4b':'#12325f','#fff')).join('')}
   ${hasDot?`<circle cx="${x0+d.intCols*cw+railW/2}" cy="104" r="5" fill="#f5b82e" stroke="#5e3900" stroke-width="1.6"/><circle cx="${x0+d.intCols*cw+railW/2}" cy="154" r="5" fill="#f5b82e" stroke="#5e3900" stroke-width="1.6"/><circle cx="${x0+d.intCols*cw+railW/2}" cy="222" r="5" fill="#f5b82e" stroke="#5e3900" stroke-width="1.6"/>`:''}
  </svg>`;
 }
});
