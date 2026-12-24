// Sunlit 3D Egyptian limestone courtyard puddle: evaporation from the top surface, invisible vapor, sun & wind vs cool still air.
// Built on the Retina 3D courtyard plate in scienceKit.plates.courtyard + live interactive sun, sky lighting, wind streams, Fresnel puddle, and zoom camera.
// Zero sentences, zero right answer, reusable with any {sun, wind} boolean settings.
// Source: Science Grade 5 Term 1, pages M93, M97, A54-55.
const sk=scienceKit;

const pdWarmOverlay=`<svg viewBox="0 0 560 300" aria-hidden="true">
 <defs>
  <linearGradient id="pdWarmG" x1="0.86" y1="0" x2="0.1" y2="1">
   <stop offset="0%" stop-color="#fff09c" stop-opacity="0.72"/>
   <stop offset="52%" stop-color="#ffcb54" stop-opacity="0.34"/>
   <stop offset="100%" stop-color="#ff9933" stop-opacity="0.14"/>
  </linearGradient>
 </defs>
 <rect width="560" height="300" fill="url(#pdWarmG)"/>
</svg>`;

const pdCoolOverlay=`<svg viewBox="0 0 560 300" aria-hidden="true">
 <defs>
  <linearGradient id="pdCoolG" x1="0" y1="0" x2="0" y2="1">
   <stop offset="0%" stop-color="#4e6b87" stop-opacity="0.54"/>
   <stop offset="56%" stop-color="#6b859e" stop-opacity="0.34"/>
   <stop offset="100%" stop-color="#4e657c" stop-opacity="0.24"/>
  </linearGradient>
 </defs>
 <rect width="560" height="300" fill="url(#pdCoolG)"/>
</svg>`;

const pdShaftsSVG=`<svg viewBox="0 0 560 300" aria-hidden="true">
 <defs>
  <linearGradient id="pdBeam" x1="0.92" y1="0.06" x2="0.2" y2="1">
   <stop offset="0%" stop-color="#fff8bf" stop-opacity="0.52"/>
   <stop offset="55%" stop-color="#ffe885" stop-opacity="0.19"/>
   <stop offset="100%" stop-color="#ffe885" stop-opacity="0"/>
  </linearGradient>
 </defs>
 <polygon points="462,48 532,78 360,295 140,260" fill="url(#pdBeam)"/>
 <polygon points="452,32 490,54 218,266 78,226" fill="url(#pdBeam)" opacity="0.68"/>
</svg>`;

// Dark wet limestone absorption ring (mix-blend-mode: multiply so real 3D stone joints show right through!).
const pdDampSVG=`<svg viewBox="0 0 360 92" aria-hidden="true">
 <defs>
  <radialGradient id="pdDampG" cx="50%" cy="50%" r="50%">
   <stop offset="0%" stop-color="#6a543e" stop-opacity="0.68"/>
   <stop offset="70%" stop-color="#7c6349" stop-opacity="0.54"/>
   <stop offset="92%" stop-color="#9e8264" stop-opacity="0.3"/>
   <stop offset="100%" stop-color="#bfa180" stop-opacity="0"/>
  </radialGradient>
 </defs>
 <path d="M18 48 C14 25 74 10 176 9 C272 8 338 22 346 44 C354 67 288 83 182 84 C88 85 22 72 18 48 Z" fill="url(#pdDampG)"/>
</svg>`;

const pdDryRingSVG=`<svg viewBox="0 0 360 92" aria-hidden="true">
 <path d="M36 48 C34 30 88 16 178 16 C264 15 320 26 326 45 C332 63 272 76 180 77 C96 78 38 66 36 48 Z" fill="none" stroke="#85694b" stroke-width="2" stroke-dasharray="6 5" opacity="0.5"/>
</svg>`;

// Organic realistic sky-and-arch-reflecting puddle with soft wet bevel (NO cartoon white sticker stroke!).
const pdWaterSVG=`<svg viewBox="0 0 360 92" aria-hidden="true">
 <defs>
  <clipPath id="pdWatClip">
   <path d="M24 49 C19 32 54 20 112 15 C166 10 232 10 278 19 C322 28 340 38 332 51 C324 65 278 75 218 79 C152 83 84 78 46 66 C28 60 27 56 24 49 Z"/>
  </clipPath>
  <linearGradient id="pdWatG" x1="0.25" y1="0" x2="0.75" y2="1">
   <stop offset="0%" stop-color="#87d2f2" stop-opacity="0.76"/>
   <stop offset="38%" stop-color="#3594c9" stop-opacity="0.68"/>
   <stop offset="82%" stop-color="#196196" stop-opacity="0.74"/>
   <stop offset="100%" stop-color="#10446e" stop-opacity="0.8"/>
  </linearGradient>
  <linearGradient id="pdRefl" x1="0" y1="0" x2="0" y2="1">
   <stop offset="0%" stop-color="#ffffff" stop-opacity="0.64"/>
   <stop offset="52%" stop-color="#c4eeff" stop-opacity="0.26"/>
   <stop offset="100%" stop-color="#14588c" stop-opacity="0"/>
  </linearGradient>
  <linearGradient id="pdArchRefl" x1="0" y1="0" x2="0" y2="1">
   <stop offset="0%" stop-color="#f5d5a2" stop-opacity="0.34"/>
   <stop offset="100%" stop-color="#2879ad" stop-opacity="0"/>
  </linearGradient>
 </defs>
 <path d="M22 50 C17 31 54 19 112 14 C166 9 234 9 280 18 C326 27 344 38 335 53 C326 67 278 78 218 82 C152 86 82 81 44 68 C26 62 25 57 22 50 Z" fill="#4f3b26" opacity="0.36"/>
 <path d="M24 49 C19 32 54 20 112 15 C166 10 232 10 278 19 C322 28 340 38 332 51 C324 65 278 75 218 79 C152 83 84 78 46 66 C28 60 27 56 24 49 Z" fill="url(#pdWatG)"/>
 <g clip-path="url(#pdWatClip)">
  <path d="M56 12 H214 V38 H186 A16 14 0 0 0 154 38 V32 H138 A16 14 0 0 0 106 32 V38 H56 Z" fill="url(#pdArchRefl)"/>
  <path d="M62 38 C98 18 178 13 256 19 C286 21 304 29 284 39 C236 30 128 29 62 38 Z" fill="url(#pdRefl)"/>
  <ellipse cx="144" cy="28" rx="34" ry="6" fill="#ffffff" opacity="0.28"/>
  <ellipse cx="236" cy="31" rx="28" ry="4.5" fill="#ffffff" opacity="0.22"/>
  <ellipse cx="186" cy="54" rx="108" ry="20" fill="#0d436e" opacity="0.22"/>
  <ellipse cx="272" cy="39" rx="22" ry="3.2" fill="#fff9d6" opacity="0.62"/>
  <ellipse cx="250" cy="48" rx="13" ry="2.2" fill="#ffffff" opacity="0.48"/>
  <ellipse cx="114" cy="56" rx="18" ry="2.2" fill="#dcf6ff" opacity="0.3"/>
 </g>
 <path d="M62 30 C98 18 148 15 196 16" fill="none" stroke="#eefaff" stroke-width="1.8" stroke-linecap="round" opacity="0.68"/>
 <path d="M234 73 C276 69 310 59 322 49" fill="none" stroke="#d8f4ff" stroke-width="1.4" stroke-linecap="round" opacity="0.48"/>
</svg>`;

const pdRippleSVG=`<svg viewBox="0 0 360 92" aria-hidden="true">
 <ellipse cx="180" cy="46" rx="108" ry="19" fill="none" stroke="#ffffff" stroke-width="1.3" opacity="0.55"/>
 <ellipse cx="180" cy="46" rx="64" ry="11" fill="none" stroke="#e4f9ff" stroke-width="1.1" opacity="0.48"/>
</svg>`;

const pdDialSVG=`<svg viewBox="0 0 48 48" aria-hidden="true">
 <circle cx="24" cy="24" r="20" fill="#182f4e" fill-opacity="0.78" stroke="#fffdf4" stroke-width="2.2"/>
 <path d="M24 8 A16 16 0 0 1 40 24" fill="none" stroke="#ffe378" stroke-width="2.6" stroke-linecap="round" opacity="0.8"/>
 <path d="M24 40 A16 16 0 0 1 8 24" fill="none" stroke="#9ac9f0" stroke-width="2.2" stroke-linecap="round" opacity="0.55"/>
 <g class="pdHand"><line x1="24" y1="24" x2="24" y2="11" stroke="#ffe378" stroke-width="3" stroke-linecap="round"/></g>
 <circle cx="24" cy="24" r="3" fill="#fffdf4"/>
</svg>`;

// 20 vapor beads launched strictly from across the courtyard puddle surface.
const pdDots=[
 [31,77],[38,74],[45,79],[52,75],[59,80],[66,76],[35,81],[42,76],[49,82],[56,74],
 [63,79],[40,78],[47,73],[54,78],[61,75],[33,76],[51,77],[44,81],[68,78],[48,75]
];

function pdDraw(L){
 const sunHTML=L.piece('sun',`<span class="pdSunInner"><svg viewBox="0 0 96 96" aria-hidden="true">${sk.sun({cx:48,cy:48,r:20,rayLen:16})}</svg></span>`,[474,4,112,104],{tap:'The sun',also:'disabled'});
 const dotsHTML=pdDots.map(([x,y],i)=>`<span class="pdDot" id="pdDot${i}" style="left:${x}%;top:${y}%">${sk.vaporDot({r:6.4-(i%3)*0.7})}</span>`).join('');
 const winds=[
  [16,44,158,'pdW0'],[156,57,168,'pdW1'],[36,69,162,'pdW2'],[214,77,154,'pdW3']
 ].map(([x,y,w,id])=>`<span class="pdWind" id="${id}" style="left:${x/5.6}%;top:${y}%;width:${w/5.6}%;height:10%"><svg viewBox="0 0 ${w} 30" aria-hidden="true">${sk.windRibbon({x:0,y:4,w})}</svg></span>`).join('');
 return `<div class="pdWorld">
  <img class="pdPlate" src="${sk.plates.courtyard}" alt="" aria-hidden="true"/>
  <div class="pdLayer pdWarm">${pdWarmOverlay}</div>
  <div class="pdLayer pdCool">${pdCoolOverlay}</div>
  <div class="pdLayer pdCloudsCool"><svg viewBox="0 0 560 300" aria-hidden="true">${sk.cloud({cx:224,cy:26,scale:1.12,tone:'cool'})}${sk.cloud({cx:376,cy:24,scale:1.3,tone:'dark'})}${sk.cloud({cx:468,cy:34,scale:0.94,tone:'cool'})}</svg></div>
  <div class="pdLayer pdShafts">${pdShaftsSVG}</div>
  <div class="pdPuddleWrap">
   <div class="pdDryRing">${pdDryRingSVG}</div>
   <div class="pdDamp">${pdDampSVG}</div>
   <div class="pdWater">${pdWaterSVG}</div>
   <div class="pdRipple">${pdRippleSVG}</div>
  </div>
  <div class="pdVaporLayer">${dotsHTML}</div>
  <div class="pdWindLayer">${winds}</div>
  ${sunHTML}
 </div>
 <div class="pdDial">${pdDialSVG}</div>`;
}

function pdSetState(L,set,mode){
 const q=s=>L.one(s);
 const world=q('.pdWorld'),warm=q('.pdWarm'),cool=q('.pdCool'),clouds=q('.pdCloudsCool'),shafts=q('.pdShafts');
 const damp=q('.pdDamp'),dryRing=q('.pdDryRing'),water=q('.pdWater'),ripple=q('.pdRipple'),windL=q('.pdWindLayer'),dial=q('.pdDial'),hand=q('.pdHand');
 const sunInner=q('.pdSunInner');
 if(!world)return;
 const isWarm=!!set.sun,hasWind=!!set.wind;
 world.style.transform=mode==='smaller'?'scale(1.38) translate(0%, 0%)':'scale(1)';
 warm.style.opacity=isWarm?(mode==='dry'?'0.88':'0.62'):'0';
 cool.style.opacity=isWarm?'0':'0.34';
 clouds.style.opacity=isWarm?'0':'0.76';
 clouds.style.transform='translateX(0)';
 shafts.style.opacity=isWarm?'0.94':'0';
 shafts.style.transform='scale(1)';
 sunInner.style.opacity=isWarm?'1':'0.3';
 sunInner.style.transform=isWarm?'scale(1)':'scale(0.84)';
 windL.style.opacity=hasWind?'0.92':'0';
 for(let i=0;i<4;i++){
  const w=q('#pdW'+i);
  if(w){w.style.opacity=hasWind?'0.86':'0';w.style.transform='translateX(0)';}
 }
 if(mode==='wet'){
  water.style.opacity='1';water.style.transform='scale(1)';
  damp.style.opacity='0.88';damp.style.transform='scale(1.06)';
  if(dryRing)dryRing.style.opacity='0';
  ripple.style.opacity=hasWind?'0.58':'0';ripple.style.transform='scale(1)';
  dial.style.opacity='0';hand.style.transform='rotate(0deg)';
 }else if(mode==='smaller'){
  water.style.opacity='0.96';water.style.transform='scale(0.6)';
  damp.style.opacity='0.92';damp.style.transform='scale(1.06)';
  if(dryRing)dryRing.style.opacity='0';
  ripple.style.opacity='0.3';ripple.style.transform='scale(0.62)';
  dial.style.opacity='0';hand.style.transform='rotate(0deg)';
 }else{
  water.style.opacity='0';water.style.transform='scale(0.08)';
  damp.style.opacity='0.18';damp.style.transform='scale(0.84)';
  if(dryRing)dryRing.style.opacity='0.28';
  ripple.style.opacity='0';ripple.style.transform='scale(0.2)';
  dial.style.opacity='0';hand.style.transform='rotate(360deg)';
 }
 pdDots.forEach((_,i)=>{
  const d=q('#pdDot'+i);
  if(d){d.style.opacity='0';d.style.transform='translate(0,0) scale(0.7)';}
 });
}

function pdRiseMove(L){
 const q=s=>L.one(s);
 const world=q('.pdWorld'),water=q('.pdWater'),damp=q('.pdDamp'),ripple=q('.pdRipple');
 const frames=[
  [world,[{transform:'scale(1) translate(0%, 0%)'},{transform:'scale(1.38) translate(0%, 0%)',offset:0.32},{transform:'scale(1.38) translate(0%, 0%)',offset:1}],0,3800],
  [water,[{transform:'scale(1)',opacity:1},{transform:'scale(0.6)',opacity:0.97}],350,3800],
  [damp,[{transform:'scale(1.06)',opacity:0.88},{transform:'scale(1.06)',opacity:0.92}],350,3800],
  [ripple,[{transform:'scale(0.45)',opacity:0},{transform:'scale(0.9)',opacity:0.55,offset:0.45},{transform:'scale(0.62)',opacity:0.3,offset:1}],300,3800]
 ];
 pdDots.forEach((_,i)=>{
  const d=q('#pdDot'+i);
  const t0=260+i*125;
  const dur=1250;
  const dx=((i%5)-2)*15;
  const dy=-84-(i%4)*14;
  frames.push([d,[
   {transform:'translate(0,0) scale(0.45)',opacity:0,offset:0},
   {transform:`translate(${(dx*0.25).toFixed(0)}px,-14px) scale(1.12)`,opacity:0.98,offset:0.2},
   {transform:`translate(${(dx*0.65).toFixed(0)}px,${(dy*0.58).toFixed(0)}px) scale(0.92)`,opacity:0.52,offset:0.65},
   {transform:`translate(${dx}px,${dy}px) scale(0.45)`,opacity:0,offset:1}
  ],t0,t0+dur]);
 });
 return frames;
}

function pdDryMove(L,set,slow){
 const q=s=>L.one(s);
 const warm=q('.pdWarm'),cool=q('.pdCool'),clouds=q('.pdCloudsCool'),shafts=q('.pdShafts'),sunInner=q('.pdSunInner');
 const water=q('.pdWater'),damp=q('.pdDamp'),ripple=q('.pdRipple'),windL=q('.pdWindLayer'),dial=q('.pdDial'),hand=q('.pdHand');
 const isSun=!slow&&!!set.sun,isWind=!slow&&!!set.wind;
 const total=slow?5600:isSun&&isWind?3200:isSun||isWind?4200:5200;
 const dryEnd=slow?5150:isSun&&isWind?1850:isSun||isWind?2950:4650;
 const frames=[
  [water,[{transform:'scale(1)',opacity:1,offset:0},{transform:'scale(0.54)',opacity:0.9,offset:0.52},{transform:'scale(0.1)',opacity:0,offset:1}],150,dryEnd],
  [water,[{transform:'scale(0.1)',opacity:0},{transform:'scale(0.08)',opacity:0}],dryEnd,total],
  [damp,[{transform:'scale(1.06)',opacity:0.88},{transform:'scale(0.86)',opacity:0.22}],dryEnd*0.45,total],
  [dial,[{opacity:0},{opacity:0.95,offset:0.08},{opacity:0.95,offset:0.92},{opacity:0,offset:1}],0,total],
  [hand,[{transform:'rotate(0deg)'},{transform:`rotate(${slow?720:260}deg)`}],0,total]
 ];
 if(isSun){
  frames.push([sunInner,[{transform:'scale(1)',opacity:1},{transform:'scale(1.18) rotate(24deg)',offset:0.22},{transform:'scale(1.08) rotate(68deg)',offset:1}],0,total]);
  frames.push([shafts,[{opacity:0.72,transform:'scale(0.95)'},{opacity:1,transform:'scale(1.06)',offset:0.3},{opacity:0.96,transform:'scale(1)',offset:1}],0,total]);
  frames.push([warm,[{opacity:0.55},{opacity:0.95,offset:0.3},{opacity:0.88,offset:1}],0,total]);
 }else{
  frames.push([cool,[{opacity:0.38},{opacity:0.48,offset:0.5},{opacity:0.38,offset:1}],0,total]);
  frames.push([clouds,[{transform:'translateX(-12px)',opacity:0.86},{transform:'translateX(22px)',opacity:0.92}],0,total]);
  frames.push([sunInner,[{transform:'scale(0.82)',opacity:0.3},{transform:'scale(0.82)',opacity:0.3}],0,total]);
 }
 if(isWind){
  frames.push([windL,[{opacity:0.88},{opacity:1}],0,total]);
  frames.push([ripple,[{transform:'scale(1)',opacity:0.72},{transform:'scale(0.32)',opacity:0}],120,dryEnd]);
  for(let i=0;i<4;i++){
   const w=q('#pdW'+i);
   const start=i*180;
   frames.push([w,[
    {transform:'translateX(-28%)',opacity:0,offset:0},
    {transform:'translateX(4%)',opacity:0.96,offset:0.22},
    {transform:'translateX(36%)',opacity:0.88,offset:0.7},
    {transform:'translateX(64%)',opacity:0,offset:1}
   ],start,start+1150]);
   frames.push([w,[
    {transform:'translateX(-30%)',opacity:0,offset:0},
    {transform:'translateX(6%)',opacity:0.92,offset:0.25},
    {transform:'translateX(42%)',opacity:0.8,offset:0.75},
    {transform:'translateX(72%)',opacity:0,offset:1}
   ],start+1150,Math.min(total,start+2450)]);
  }
 }
 const count=slow?12:pdDots.length;
 for(let i=0;i<count;i++){
  const idx=slow?(i*2)%pdDots.length:i;
  const d=q('#pdDot'+idx);
  const t0=slow?200+i*360:120+i*Math.floor((dryEnd-260)/count);
  const dur=slow?1550:isWind?820:1150;
  const dx=isWind?78+(i%3)*26:((i%5)-2)*12;
  const dy=isWind?-54-(i%3)*12:-68-(i%4)*10;
  frames.push([d,[
   {transform:'translate(0,0) scale(0.45)',opacity:0,offset:0},
   {transform:`translate(${(dx*0.2).toFixed(0)}px,-10px) scale(${isSun?1.12:0.9})`,opacity:slow?0.74:0.96,offset:0.22},
   {transform:`translate(${dx}px,${dy}px) scale(0.42)`,opacity:0,offset:1}
  ],t0,Math.min(total,t0+dur)]);
 }
 return frames;
}

scene('puddle',{
 set:{sun:false,wind:false},
 things:['sun'],
 draw:(L,set)=>pdDraw(L,set),
 states:{
  wet:(L,set)=>pdSetState(L,set,'wet'),
  smaller:(L,set)=>pdSetState(L,set,'smaller'),
  dry:(L,set)=>pdSetState(L,set,'dry')
 },
 moves:{
  rise:{from:'wet',to:'smaller',ms:3800,play:(L,set)=>pdRiseMove(L,set)},
  dry:{from:'wet',to:'dry',ms:3200,play:(L,set)=>pdDryMove(L,set,false)},
  slow:{from:'wet',to:'dry',ms:5600,play:(L,set)=>pdDryMove(L,{sun:false,wind:false},true)}
 },
 cover:()=>`<svg viewBox="0 0 560 300" aria-hidden="true">
  <image href="${sk.plates.courtyard}" width="560" height="300" preserveAspectRatio="xMidYMid slice"/>
  ${pdShaftsSVG.replace(/^<svg[^>]*>|<\/svg>$/g,'')}
  <g transform="translate(100 192)">${pdDampSVG.replace(/^<svg[^>]*>|<\/svg>$/g,'')}${pdWaterSVG.replace(/^<svg[^>]*>|<\/svg>$/g,'')}</g>
  ${sk.sun({cx:474,cy:56,r:24,rayLen:15})}
  <g opacity="0.92">${sk.windRibbon({x:26,y:178,w:136})}${sk.windRibbon({x:372,y:212,w:146})}</g>
  <g opacity="0.9"><g transform="translate(242 184)">${sk.vaporDot({r:5.8}).replace(/^<svg[^>]*>|<\/svg>$/g,'')}</g><g transform="translate(282 156)" opacity="0.68">${sk.vaporDot({r:5.2}).replace(/^<svg[^>]*>|<\/svg>$/g,'')}</g><g transform="translate(316 130)" opacity="0.4">${sk.vaporDot({r:4.5}).replace(/^<svg[^>]*>|<\/svg>$/g,'')}</g></g>
 </svg>`
});
