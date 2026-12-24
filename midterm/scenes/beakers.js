// Borosilicate glass beakers on the Retina 3D honey-oak classroom desk (scienceKit.plates.lab).
// Pixel-exact window sky animates through 3 morning -> dusk -> starry night cycles during 'days'.
// Reusable for count: 1 or 2, lid: true or false. Zero sentences, zero right answers.
// Source: Science Grade 5 Term 1, pages M93, M97, A54-55.
const bkSk=scienceKit;

const bkWinNightSVG=`<svg viewBox="0 0 178 135" aria-hidden="true">
 <path d="M138 22 A14 14 0 1 0 154 40 A11 11 0 1 1 138 22 Z" fill="#fff4b8"/>
 <circle cx="30" cy="24" r="1.8" fill="#fff9db"/>
 <circle cx="68" cy="36" r="1.4" fill="#fff9db"/>
 <circle cx="96" cy="18" r="2.1" fill="#fff9db"/>
 <circle cx="118" cy="48" r="1.5" fill="#fff9db"/>
 <circle cx="48" cy="60" r="1.2" fill="#fff9db"/>
 <circle cx="152" cy="68" r="1.3" fill="#fff9db"/>
 <circle cx="24" cy="84" r="1.2" fill="#fff9db"/>
</svg>`;

const bkSunLightSVG=`<svg viewBox="0 0 560 300" aria-hidden="true">
 <defs>
  <linearGradient id="bkBeam" x1="0.82" y1="0.1" x2="0.15" y2="1">
   <stop offset="0%" stop-color="#fff4b8" stop-opacity="0.34"/>
   <stop offset="55%" stop-color="#ffe27a" stop-opacity="0.12"/>
   <stop offset="100%" stop-color="#ffd04f" stop-opacity="0"/>
  </linearGradient>
 </defs>
 <polygon points="292,42 468,42 380,282 108,266" fill="url(#bkBeam)"/>
</svg>`;

const bkRoomDuskSVG=`<svg viewBox="0 0 560 300" aria-hidden="true">
 <rect width="560" height="300" fill="#e67e3b" opacity="0.52"/>
</svg>`;

const bkRoomNightSVG=`<svg viewBox="0 0 560 300" aria-hidden="true">
 <rect width="560" height="300" fill="#0d1e3d" opacity="0.46"/>
</svg>`;

const bkCoolRoomSVG=`<svg viewBox="0 0 560 300" aria-hidden="true">
 <rect width="560" height="300" fill="#6f96b5" opacity="0.24"/>
</svg>`;

function bkLayout(set){
 const isSingle=Number(set.count)===1;
 if(isSingle){
  return {isSingle:true,a:{x:280,y:62,w:168,h:190},b:null,lidOpen:{x:88,y:172,w:132,h:96},lidOn:{x:280,y:58,w:158,h:66}};
 }
 return {isSingle:false,a:{x:228,y:84,w:136,h:164},b:{x:408,y:84,w:136,h:164},lidOpen:{x:84,y:174,w:132,h:96},lidOn:{x:228,y:80,w:128,h:62}};
}

const bkWaterShift=(waterLevel,h)=>(0.74-waterLevel)*(h-44);

function bkDraw(L,set){
 const lay=bkLayout(set);
 const hasLid=set.lid!==false;
 const aHTML=`<div class="bkBeaker" id="bkA" style="left:${(lay.a.x-lay.a.w/2)/5.6}%;top:${lay.a.y/3}%;width:${lay.a.w/5.6}%;height:${lay.a.h/3}%">${bkSk.beakerSVG({w:lay.a.w,h:lay.a.h,water:0.74,mark:0.74,label:lay.isSingle?'':'A'})}</div>`;
 const bHTML=lay.b?`<div class="bkBeaker" id="bkB" style="left:${(lay.b.x-lay.b.w/2)/5.6}%;top:${lay.b.y/3}%;width:${lay.b.w/5.6}%;height:${lay.b.h/3}%">${bkSk.beakerSVG({w:lay.b.w,h:lay.b.h,water:0.74,mark:0.74,label:'B'})}</div>`:'';
 const lidShadow=hasLid?`<div class="bkLidShadow"></div>`:'';
 const lidHTML=hasLid?L.piece('lid',`<span class="bkLidInner">${bkSk.wrapLid({w:lay.lidOpen.w,h:lay.lidOpen.h})}</span>`,[lay.lidOpen.x,lay.lidOpen.y,lay.lidOpen.w,lay.lidOpen.h],{tap:'Plastic wrap lid',also:'disabled'}):'';
 const axPct=lay.a.x/5.6,bxPct=(lay.b?lay.b.x:lay.a.x)/5.6;
 const aDots=Array.from({length:8},(_,i)=>{
  const off=((i%4)-1.5)*2.8;
  return `<span class="bkDot" id="bkAD${i}" style="left:${(axPct+off).toFixed(2)}%;top:${lay.isSingle?52:50}%">${bkSk.vaporDot({r:5.8})}</span>`;
 }).join('');
 const bDots=Array.from({length:12},(_,i)=>{
  const off=((i%4)-1.5)*3.0;
  return `<span class="bkDot" id="bkBD${i}" style="left:${(bxPct+off).toFixed(2)}%;top:${lay.isSingle?52:50}%">${bkSk.vaporDot({r:5.8})}</span>`;
 }).join('');
 const dayPips=[0,1,2].map(i=>`<span class="bkDayDot"><span class="bkDayDotFill" id="bkDay${i}"></span></span>`).join('');
 return `<div class="bkWorld">
  <img class="bkPlate" src="${bkSk.plates.lab}" alt="" aria-hidden="true"/>
  <div class="bkWinPane">
   <div class="bkWinDusk"></div>
   <div class="bkWinNight">${bkWinNightSVG}</div>
  </div>
  <div class="bkLayer bkCoolRoom">${bkCoolRoomSVG}</div>
  <div class="bkLayer bkSunLight">${bkSunLightSVG}</div>
  ${lidShadow}${aHTML}${bHTML}
  <div class="bkVaporLayer">${aDots}${bDots}</div>
  ${lidHTML}
  <div class="bkLayer bkRoomDusk">${bkRoomDuskSVG}</div>
  <div class="bkLayer bkRoomNight">${bkRoomNightSVG}</div>
 </div>
 <div class="bkDaysHud" aria-hidden="true">${dayPips}</div>`;
}

function bkLidTransform(lay,covered){
 if(!covered)return 'translate(0%, 0%) rotate(0deg)';
 const dx=(lay.lidOn.x-lay.lidOpen.x)/lay.lidOpen.w*100;
 const dy=(lay.lidOn.y-lay.lidOpen.y)/lay.lidOpen.h*100;
 return `translate(${dx.toFixed(2)}%, ${dy.toFixed(2)}%) rotate(0deg)`;
}

function bkSetState(L,set,mode){
 const q=s=>L.one(s);
 const lay=bkLayout(set);
 const world=q('.bkWorld'),hud=q('.bkDaysHud');
 const wDusk=q('.bkWinDusk'),wNight=q('.bkWinNight'),rDusk=q('.bkRoomDusk'),rNight=q('.bkRoomNight');
 const sunL=q('.bkSunLight'),cool=q('.bkCoolRoom'),lidSh=q('.bkLidShadow');
 const lid=q('#lid'),lidIn=q('.bkLidInner');
 const wa=q('#bkA .bkWaterGrp'),fa=q('#bkA .bkFog');
 const wb=q('#bkB .bkWaterGrp');
 if(!world)return;
 world.style.transform='scale(1) translate(0%, 0%)';
 wDusk.style.opacity='0';wNight.style.opacity='0';rDusk.style.opacity='0';rNight.style.opacity='0';
 hud.style.opacity='0';
 sunL.style.opacity=lay.isSingle?'0.14':'0.76';
 cool.style.opacity=lay.isSingle?'1':'0';
 [0,1,2].forEach(i=>{const f=q('#bkDay'+i);if(f){f.style.transform='scale(0)';f.style.opacity='0';}});
 const isCovered=mode==='covered'||mode==='lower';
 if(lidSh)lidSh.style.opacity=isCovered?'0':'1';
 if(lid){
  lid.classList.add('bkLidBtn');
  lid.style.transform=bkLidTransform(lay,isCovered);
  if(lidIn)lidIn.style.transform=isCovered?'translateY(-5%) scale(0.95, 0.72)':'translateY(14%) scale(0.96,0.9)';
 }
 if(mode==='open'){
  wa.style.transform=`translateY(${bkWaterShift(0.74,lay.a.h).toFixed(1)}px)`;
  fa.style.opacity='0';
  if(wb)wb.style.transform=`translateY(${bkWaterShift(0.74,lay.b.h).toFixed(1)}px)`;
 }else if(mode==='covered'){
  wa.style.transform=`translateY(${bkWaterShift(0.74,lay.a.h).toFixed(1)}px)`;
  fa.style.opacity='0.28';
  if(wb)wb.style.transform=`translateY(${bkWaterShift(0.74,lay.b.h).toFixed(1)}px)`;
 }else{
  if(lay.isSingle){
   wa.style.transform=`translateY(${bkWaterShift(0.38,lay.a.h).toFixed(1)}px)`;
   fa.style.opacity='0';
  }else{
   wa.style.transform=`translateY(${bkWaterShift(0.71,lay.a.h).toFixed(1)}px)`;
   fa.style.opacity='0.96';
   if(wb)wb.style.transform=`translateY(${bkWaterShift(0.35,lay.b.h).toFixed(1)}px)`;
  }
 }
 for(let i=0;i<8;i++){const d=q('#bkAD'+i);if(d){d.style.opacity='0';d.style.transform='translate(0,0)';}}
 for(let i=0;i<12;i++){const d=q('#bkBD'+i);if(d){d.style.opacity='0';d.style.transform='translate(0,0)';}}
}

function bkCoverMove(L,set){
 const q=s=>L.one(s),lay=bkLayout(set);
 const lid=q('#lid'),lidIn=q('.bkLidInner'),lidSh=q('.bkLidShadow'),fa=q('#bkA .bkFog');
 if(!lid)return [];
 const tOpen=bkLidTransform(lay,false);
 const tOn=bkLidTransform(lay,true);
 const dx=(lay.lidOn.x-lay.lidOpen.x)/lay.lidOpen.w*100;
 const dy=(lay.lidOn.y-lay.lidOpen.y)/lay.lidOpen.h*100;
 const tLift=`translate(${(dx*0.56).toFixed(2)}%, ${(dy-64).toFixed(2)}%) rotate(-10deg)`;
 const tHover=`translate(${dx.toFixed(2)}%, ${(dy-28).toFixed(2)}%) rotate(2deg)`;
 const tSquash=`translate(${dx.toFixed(2)}%, ${(dy+3).toFixed(2)}%) rotate(0deg)`;
 const tRebound=`translate(${dx.toFixed(2)}%, ${(dy-3).toFixed(2)}%) rotate(0deg)`;
 const frames=[
  [lid,[
   {transform:tOpen,offset:0,easing:'cubic-bezier(.25,.8,.35,1)'},
   {transform:tLift,offset:0.36,easing:'cubic-bezier(.45,0,.65,1)'},
   {transform:tHover,offset:0.58,easing:'cubic-bezier(.65,0,.9,.3)'},
   {transform:tOn,offset:0.74,easing:'cubic-bezier(.2,0,.35,1)'},
   {transform:tSquash,offset:0.81,easing:'cubic-bezier(.2,0.8,.3,1)'},
   {transform:tRebound,offset:0.9,easing:'cubic-bezier(.3,0,.4,1)'},
   {transform:tOn,offset:1}
  ],0,1450],
  [lidIn,[
   {transform:'translateY(14%) scale(0.96,0.9)',offset:0},
   {transform:'translateY(-4%) scale(1.04, 0.94)',offset:0.42},
   {transform:'translateY(-5%) scale(0.95, 0.72)',offset:0.74},
   {transform:'translateY(-3%) scale(1.03, 0.63)',offset:0.82},
   {transform:'translateY(-6%) scale(0.93, 0.78)',offset:0.91},
   {transform:'translateY(-5%) scale(0.95, 0.72)',offset:1}
  ],0,1450],
  [fa,[{opacity:0},{opacity:0.28}],1150,1700]
 ];
 if(lidSh)frames.push([lidSh,[{opacity:1},{opacity:0}],0,350]);
 return frames;
}

function bkDaysMove(L,set){
 const q=s=>L.one(s),lay=bkLayout(set);
 const wDusk=q('.bkWinDusk'),wNight=q('.bkWinNight'),rDusk=q('.bkRoomDusk'),rNight=q('.bkRoomNight');
 const sunL=q('.bkSunLight'),hud=q('.bkDaysHud');
 const wa=q('#bkA .bkWaterGrp'),fa=q('#bkA .bkFog'),wb=q('#bkB .bkWaterGrp');
 const duskFrames=[
  {opacity:0,offset:0},{opacity:0.85,offset:0.14},{opacity:0.18,offset:0.28},
  {opacity:0.06,offset:0.36},{opacity:0.88,offset:0.5},{opacity:0.18,offset:0.63},
  {opacity:0.06,offset:0.72},{opacity:0.88,offset:0.85},{opacity:0,offset:1}
 ];
 const nightFrames=[
  {opacity:0,offset:0},{opacity:0,offset:0.16},{opacity:0.98,offset:0.26},{opacity:0,offset:0.36},
  {opacity:0,offset:0.52},{opacity:0.98,offset:0.61},{opacity:0,offset:0.71},
  {opacity:0,offset:0.84},{opacity:0.92,offset:0.92},{opacity:0,offset:1}
 ];
 const frames=[
  [hud,[{opacity:0},{opacity:1,offset:0.06},{opacity:1,offset:0.94},{opacity:0,offset:1}],0,4200],
  [wDusk,duskFrames,0,4200],
  [wNight,nightFrames,0,4200],
  [rDusk,duskFrames.map(f=>({opacity:f.opacity*0.65,offset:f.offset})),0,4200],
  [rNight,nightFrames.map(f=>({opacity:f.opacity*0.9,offset:f.offset})),0,4200],
  [sunL,[
   {opacity:0.78,offset:0},{opacity:0.1,offset:0.26},{opacity:0.78,offset:0.38},
   {opacity:0.1,offset:0.61},{opacity:0.78,offset:0.73},{opacity:0.12,offset:0.91},{opacity:0.76,offset:1}
  ],0,4200]
 ];
 if(lay.isSingle){
  frames.push([wa,[{transform:`translateY(${bkWaterShift(0.74,lay.a.h).toFixed(1)}px)`},{transform:`translateY(${bkWaterShift(0.38,lay.a.h).toFixed(1)}px)`}],180,4100]);
 }else{
  frames.push([wa,[{transform:`translateY(${bkWaterShift(0.74,lay.a.h).toFixed(1)}px)`},{transform:`translateY(${bkWaterShift(0.71,lay.a.h).toFixed(1)}px)`}],220,4100]);
  frames.push([fa,[{opacity:0.28},{opacity:0.96}],300,4000]);
  frames.push([wb,[{transform:`translateY(${bkWaterShift(0.74,lay.b.h).toFixed(1)}px)`},{transform:`translateY(${bkWaterShift(0.35,lay.b.h).toFixed(1)}px)`}],180,4100]);
 }
 [0,1,2].forEach(i=>{
  const f=q('#bkDay'+i);
  const s=i*1300+180;
  frames.push([f,[{transform:'scale(0)',opacity:0},{transform:'scale(1.2)',opacity:1,offset:0.45},{transform:'scale(1)',opacity:1,offset:1}],s,s+420]);
  frames.push([f,[{transform:'scale(1)',opacity:1},{transform:'scale(1)',opacity:1}],s+420,4200]);
 });
 for(let i=0;i<12;i++){
  const d=q('#bkBD'+i);
  const t0=160+i*290;
  const dx=((i%3)-1)*14;
  frames.push([d,[
   {transform:'translate(0px, 14px) scale(0.55)',opacity:0,offset:0},
   {transform:`translate(${(dx*0.4).toFixed(0)}px, -22px) scale(1)`,opacity:0.95,offset:0.28},
   {transform:`translate(${dx}px, -84px) scale(0.55)`,opacity:0,offset:1}
  ],t0,Math.min(4200,t0+1100)]);
 }
 if(!lay.isSingle){
  for(let i=0;i<5;i++){
   const d=q('#bkAD'+i);
   const t0=420+i*660;
   const dx=((i%2)?1:-1)*11;
   frames.push([d,[
    {transform:'translate(0px, 0px) scale(0.5)',opacity:0,offset:0},
    {transform:`translate(${(dx*0.3).toFixed(0)}px, -30px) scale(0.95)`,opacity:0.92,offset:0.4},
    {transform:`translate(${dx}px, -38px) scale(1.12, 0.72)`,opacity:0.95,offset:0.55},
    {transform:`translate(${(dx*1.4).toFixed(0)}px, -16px) scale(0.75)`,opacity:0,offset:1}
   ],t0,Math.min(4200,t0+1050)]);
  }
 }
 return frames;
}

function bkTrappedMove(L,set){
 const q=s=>L.one(s),lay=bkLayout(set);
 const world=q('.bkWorld');
 const frames=[
  [world,[
   {transform:'scale(1) translate(0%, 0%)',offset:0},
   {transform:'scale(1.4) translate(4%, 9%)',offset:0.26},
   {transform:'scale(1.4) translate(4%, 9%)',offset:0.86},
   {transform:'scale(1) translate(0%, 0%)',offset:1}
  ],0,3600]
 ];
 for(let i=0;i<8;i++){
  const d=q('#bkAD'+i);
  const t0=260+i*300;
  const dir=i%2?1:-1;
  const hitX=dir*(8+(i%3)*5);
  frames.push([d,[
   {transform:'translate(0px, 2px) scale(0.5)',opacity:0,offset:0},
   {transform:`translate(${(hitX*0.3).toFixed(0)}px, -24px) scale(1.0)`,opacity:0.96,offset:0.32},
   {transform:`translate(${hitX}px, -39px) scale(1.25, 0.62)`,opacity:1,offset:0.48},
   {transform:`translate(${(hitX*1.5).toFixed(0)}px, -22px) scale(0.92)`,opacity:0.86,offset:0.74},
   {transform:`translate(${(hitX*1.2).toFixed(0)}px, -6px) scale(0.72)`,opacity:0,offset:1}
  ],t0,Math.min(3550,t0+1250)]);
 }
 if(!lay.isSingle){
  for(let i=0;i<6;i++){
   const d=q('#bkBD'+i);
   const t0=420+i*420;
   const dx=((i%3)-1)*12;
   frames.push([d,[
    {transform:'translate(0px, 34px) scale(0.5)',opacity:0,offset:0},
    {transform:`translate(${(dx*0.3).toFixed(0)}px, -12px) scale(0.98)`,opacity:0.88,offset:0.34},
    {transform:`translate(${dx}px, -78px) scale(0.5)`,opacity:0,offset:1}
   ],t0,Math.min(3550,t0+1150)]);
  }
 }
 return frames;
}

scene('beakers',{
 set:{count:2,lid:true},
 things:['lid'],
 draw:(L,set)=>bkDraw(L,set),
 states:{
  open:(L,set)=>bkSetState(L,set,'open'),
  covered:(L,set)=>bkSetState(L,set,'covered'),
  lower:(L,set)=>bkSetState(L,set,'lower')
 },
 moves:{
  cover:{from:'open',to:'covered',ms:1700,play:(L,set)=>bkCoverMove(L,set)},
  days:{from:'covered',to:'lower',ms:4200,play:(L,set)=>bkDaysMove(L,set)},
  trapped:{from:'lower',to:'lower',ms:3600,play:(L,set)=>bkTrappedMove(L,set)}
 },
 cover:()=>`<svg viewBox="0 0 560 300" aria-hidden="true">
  <image href="${bkSk.plates.lab}" width="560" height="300" preserveAspectRatio="xMidYMid slice"/>
  ${bkSunLightSVG.replace(/^<svg[^>]*>|<\/svg>$/g,'')}
  <g transform="translate(160 84)">${bkSk.beakerSVG({w:136,h:164,water:0.71,mark:0.74,label:'A',condense:true}).replace(/^<svg[^>]*>|<\/svg>$/g,'')}</g>
  <g transform="translate(164 80)">${bkSk.wrapLid({w:128,h:62}).replace(/^<svg[^>]*>|<\/svg>$/g,'')}</g>
  <g transform="translate(340 84)">${bkSk.beakerSVG({w:136,h:164,water:0.35,mark:0.74,label:'B',condense:false}).replace(/^<svg[^>]*>|<\/svg>$/g,'')}</g>
  <g opacity="0.86" transform="translate(402 98)">${bkSk.vaporDot({r:5.2}).replace(/^<svg[^>]*>|<\/svg>$/g,'')}</g>
  <g opacity="0.58" transform="translate(422 70)">${bkSk.vaporDot({r:4.6}).replace(/^<svg[^>]*>|<\/svg>$/g,'')}</g>
  <g opacity="0.32" transform="translate(406 46)">${bkSk.vaporDot({r:4.1}).replace(/^<svg[^>]*>|<\/svg>$/g,'')}</g>
 </svg>`
});
