// Satellite scene: satellite view of Egypt (west on left) with a pitch and live weather window.
// Teaches S8-3 (M87, M89 · A53):
//   - White parts on a satellite image are clouds; clouds in the west usually move east toward Egypt.
//   - A weather satellite views a very wide area from space.
//   - Two pictures + arrow + wind -> probable forecast (dashed outline, never a solid promise).
//   - Weather radar shows where rain falls right now and how hard (light/medium/heavy, 1-3 hours).
//   - Neutral question states: `closer` has an empty window; `now` with `clouds:"here"` shows no hint.
// All helpers stay local to this file; no sentences, no right answers, no network calls, no endless timers.
;(function(){
const K=scienceKit,P='satellite-';

const bez=(s,p,q)=>3*(1-s)*(1-s)*s*p+3*(1-s)*s*s*q+s*s*s;
function ease(u){
 if(u<=0)return 0;if(u>=1)return 1;
 let a=0,b=1;
 for(let i=0;i<26;i++){const m=(a+b)/2;bez(m,.4,.3)<u?a=m:b=m}
 return bez((a+b)/2,0,1);
}
const timed=frames=>frames.map(([u,props,es])=>({...props,offset:ease(u),easing:es||'linear'}));
const svgWrap=(vb,body)=>'<svg viewBox="'+vb+'" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">'+body+'</svg>';
const setOp=(L,n,v)=>{const x=K.find(L,n);if(x)x.style.opacity=v};
const setTf=(L,n,v)=>{const x=K.find(L,n);if(x)x.style.transform=v};
const setTxt=(L,n,v)=>{const x=K.find(L,n);if(x)x.textContent=v};
const setAttr=(L,n,k,v)=>{const x=K.find(L,n);if(x)x.setAttribute(k,v)};
const key=(L,n,frames,s,e)=>{const el=K.find(L,n);return el?[el,frames,s,e]:null};
const filterKeys=arr=>arr.filter(Boolean);

const setRoute=(L,v)=>{const r=K.find(L,'mapView')?.closest('.S-satellite');if(r)r.dataset.satRoute=v||''};
const getRoute=L=>K.find(L,'mapView')?.closest('.S-satellite')?.dataset.satRoute||'';

const CLOUD_POS=new Set(['west','here','east','none']);
function normSet(raw){
 const s=raw||{};
 const clouds=CLOUD_POS.has(s.clouds)?s.clouds:'west';
 return {clouds};
}

// Approved Egypt/Sinai/Libya/Arabia/Nile geography (consistent with egypt-map.js).
const EGYPT_LAND=[
 [25.00,31.62],[26.15,31.54],[27.25,31.36],[28.50,31.07],[29.52,31.00],[29.95,31.24],
 [30.52,31.50],[31.10,31.60],[31.82,31.51],[32.32,31.26],[32.58,31.12],[32.36,30.00],
 [32.76,29.35],[33.20,28.60],[33.65,27.85],[33.82,27.22],[34.22,26.25],[34.80,25.05],
 [35.48,23.82],[36.12,22.82],[36.88,22.00],[25.00,22.00],[25.00,25.20],[24.72,29.20]
];
const SINAI_LAND=[
 [32.56,31.09],[33.15,31.14],[33.80,31.12],[34.22,31.22],[34.92,29.50],[34.62,28.48],
 [34.25,27.73],[33.86,28.32],[33.36,29.02],[32.75,29.75],[32.55,30.00],[32.52,30.60]
];
const LIBYA_LAND=[
 [16.00,33.50],[19.45,30.80],[20.10,32.10],[22.00,32.85],[24.70,31.62],[25.00,31.62],
 [24.72,29.20],[25.00,25.20],[25.00,22.00],[16.00,22.00]
];
const SUDAN_LAND=[
 [16.00,22.00],[36.88,22.00],[37.60,20.20],[16.00,20.20]
];
const ARABIA_LAND=[
 [34.98,29.52],[34.72,28.55],[34.60,28.00],[35.12,27.10],[35.68,26.05],[36.35,25.00],
 [37.18,24.00],[38.05,22.90],[39.18,21.00],[45.00,21.00],[45.00,35.60],[35.50,35.60],
 [34.99,32.80],[34.77,32.08],[34.55,31.65],[34.22,31.22]
];
const NILE_LINE=[
 [31.50,22.00],[32.02,22.45],[32.62,23.22],[32.90,24.09],[32.55,25.25],[32.65,25.70],
 [32.10,26.15],[31.70,26.62],[31.20,27.18],[30.82,28.10],[31.05,29.10],[31.24,30.04]
];
const DELTA_POLY=[
 [31.24,30.04],[30.80,30.65],[30.28,31.18],[31.10,31.58],[31.82,31.50],[31.42,30.72]
];

function makeProj(x0,y0,w,h,lonMin,lonMax,latMin,latMax){
 return (lon,lat)=>[
  x0+(lon-lonMin)/(lonMax-lonMin)*w,
  y0+(latMax-lat)/(latMax-latMin)*h
 ];
}
function ptsToD(pts,proj,close){
 return pts.map((pt,i)=>{
  const [x,y]=proj(pt[0],pt[1]);
  return (i?'L':'M')+x.toFixed(1)+' '+y.toFixed(1);
 }).join(' ')+(close?' Z':'');
}

// Render satellite map inside rect (x0,y0,w,h) using given projection.
function satMapArt(p,x0,y0,w,h,proj,darkRadar){
 const sea=darkRadar?'#0b1b2b':'url(#'+p+'seaFill)';
 const land=darkRadar?'#152a3d':'#d8bd8a';
 const landAdj=darkRadar?'#112334':'#c7aa76';
 const border=darkRadar?'#2d5270':'#8b6d43';
 const nileCol=darkRadar?'#1e4b6e':'#3b7a42';
 const [px,py]=proj(31.24,30.04);
 return '<rect x="'+x0+'" y="'+y0+'" width="'+w+'" height="'+h+'" fill="'+sea+'"/>'+
  '<path d="'+ptsToD(LIBYA_LAND,proj,true)+'" fill="'+landAdj+'" stroke="'+border+'" stroke-width="0.9"/>'+
  '<path d="'+ptsToD(SUDAN_LAND,proj,true)+'" fill="'+landAdj+'" stroke="'+border+'" stroke-width="0.9"/>'+
  '<path d="'+ptsToD(ARABIA_LAND,proj,true)+'" fill="'+landAdj+'" stroke="'+border+'" stroke-width="0.9"/>'+
  '<path d="'+ptsToD(EGYPT_LAND,proj,true)+'" fill="'+land+'" stroke="'+border+'" stroke-width="1.2"/>'+
  '<path d="'+ptsToD(SINAI_LAND,proj,true)+'" fill="'+land+'" stroke="'+border+'" stroke-width="1.1"/>'+
  '<path d="'+ptsToD(DELTA_POLY,proj,true)+'" fill="'+nileCol+'" opacity=".85"/>'+
  '<path d="'+ptsToD(NILE_LINE,proj,false)+'" fill="none" stroke="'+nileCol+'" stroke-width="'+(w>240?3.4:2.2)+'" stroke-linecap="round"/>'+
  '<path d="'+ptsToD(NILE_LINE,proj,false)+'" fill="none" stroke="'+(darkRadar?'#38bdf8':'#2d7bb6')+'" stroke-width="'+(w>240?1.6:1.1)+'" stroke-linecap="round"/>'+
  // Small football pitch icon on Egypt
  '<g transform="translate('+px.toFixed(1)+','+py.toFixed(1)+')">'+
   '<rect x="-11" y="-7" width="22" height="14" rx="2.5" fill="#2f8f3c" stroke="#ffffff" stroke-width="1.4"/>'+
   '<line x1="0" y1="-7" x2="0" y2="7" stroke="#ffffff" stroke-width="1"/>'+
   '<circle cx="0" cy="0" r="3" fill="none" stroke="#ffffff" stroke-width="1"/>'+
  '</g>';
}

// Swirling white satellite cloud deck centered at (0,0).
function satCloudArt(scale,outlineOnly){
 const sc=scale||1;
 if(outlineOnly){
  return '<g transform="scale('+sc+')">'+
   '<path d="M-36 16 C-50 12 -52 -6 -36 -14 C-28 -28 -6 -32 10 -22 C24 -28 42 -16 38 0 C48 12 34 26 16 22 C4 28 -22 26 -36 16 Z" fill="#ffffff" fill-opacity=".18" stroke="#f8fafc" stroke-width="2.4" stroke-dasharray="6 4" stroke-linejoin="round"/>'+
  '</g>';
 }
 return '<g transform="scale('+sc+')">'+
  '<ellipse cx="-4" cy="4" rx="44" ry="26" fill="#ffffff" opacity=".26"/>'+
  '<path d="M-36 15 C-50 11 -52 -7 -36 -15 C-28 -29 -6 -33 10 -23 C24 -29 42 -17 38 -1 C48 11 34 25 16 21 C4 27 -22 25 -36 15 Z" fill="#f8fafc" fill-opacity=".92" stroke="#cbd5e1" stroke-width="1.4"/>'+
  '<path d="M-24 6 C-30 -6 -14 -20 4 -14 C16 -18 28 -8 24 4 C28 12 16 17 4 14 C-8 17 -20 13 -24 6 Z" fill="#ffffff" opacity=".95"/>'+
  '<path d="M-40 16 Q-22 28 2 22" fill="none" stroke="#ffffff" stroke-width="3.2" stroke-linecap="round" opacity=".7"/>'+
  '<path d="M18 -18 Q36 -22 46 -8" fill="none" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round" opacity=".65"/>'+
 '</g>';
}

function defs(p){
 return '<defs>'+
  '<clipPath id="'+p+'stage"><rect x="0" y="0" width="560" height="300"/></clipPath>'+
  '<clipPath id="'+p+'mapClip"><rect x="12" y="12" width="380" height="276" rx="12"/></clipPath>'+
  '<clipPath id="'+p+'winClip"><rect x="414" y="48" width="124" height="176" rx="10"/></clipPath>'+
  '<clipPath id="'+p+'pLClip"><rect x="12" y="12" width="262" height="276" rx="12"/></clipPath>'+
  '<clipPath id="'+p+'pRClip"><rect x="286" y="12" width="262" height="276" rx="12"/></clipPath>'+
  '<clipPath id="'+p+'cLClip"><rect x="12" y="12" width="184" height="276" rx="12"/></clipPath>'+
  '<clipPath id="'+p+'cRClip"><rect x="204" y="12" width="188" height="276" rx="12"/></clipPath>'+
  '<clipPath id="'+p+'radClip"><rect x="12" y="12" width="380" height="276" rx="12"/></clipPath>'+
  '<linearGradient id="'+p+'seaFill" x1="0" y1="0" x2="0" y2="1">'+
   '<stop offset="0%" stop-color="#194a75"/><stop offset="100%" stop-color="#103252"/>'+
  '</linearGradient>'+
  '<linearGradient id="'+p+'spaceFill" x1="0" y1="0" x2="0" y2="1">'+
   '<stop offset="0%" stop-color="#050b18"/><stop offset="65%" stop-color="#0d1e38"/><stop offset="100%" stop-color="#16355c"/>'+
  '</linearGradient>'+
  '<linearGradient id="'+p+'coneFill" x1="0" y1="0" x2="0" y2="1">'+
   '<stop offset="0%" stop-color="#38bdf8" stop-opacity=".42"/><stop offset="100%" stop-color="#38bdf8" stop-opacity=".06"/>'+
  '</linearGradient>'+
  '<linearGradient id="'+p+'winSunFill" x1="0" y1="0" x2="0" y2="1">'+
   '<stop offset="0%" stop-color="#38bdf8"/><stop offset="68%" stop-color="#bae6fd"/><stop offset="100%" stop-color="#e0f2fe"/>'+
  '</linearGradient>'+
  '<linearGradient id="'+p+'winDarkFill" x1="0" y1="0" x2="0" y2="1">'+
   '<stop offset="0%" stop-color="#475569"/><stop offset="65%" stop-color="#64748b"/><stop offset="100%" stop-color="#94a3b8"/>'+
  '</linearGradient>'+
  '<linearGradient id="'+p+'radSweepFill" x1="0" y1="0" x2="1" y2="0">'+
   '<stop offset="0%" stop-color="#22c55e" stop-opacity=".48"/><stop offset="100%" stop-color="#22c55e" stop-opacity="0"/>'+
  '</linearGradient>'+
 '</defs>';
}

function buildWeatherWindow(p){
 const pitchMini='<rect x="414" y="176" width="124" height="48" fill="#4b9636"/>'+
  '<line x1="414" y1="196" x2="538" y2="196" stroke="#ffffff" stroke-width="1.4" opacity=".6"/>'+
  '<path d="M436 184 L436 168 L452 168 L452 184" fill="none" stroke="#ffffff" stroke-width="1.8"/>'+
  '<path d="M500 184 L500 168 L516 168 L516 184" fill="none" stroke="#ffffff" stroke-width="1.8"/>';
 const sunRays='<g stroke="#f59e0b" stroke-width="2.2" stroke-linecap="round">'+
  '<line x1="476" y1="70" x2="476" y2="62"/><line x1="476" y1="114" x2="476" y2="122"/>'+
  '<line x1="454" y1="92" x2="446" y2="92"/><line x1="498" y1="92" x2="506" y2="92"/>'+
  '<line x1="460" y1="76" x2="454" y2="70"/><line x1="492" y1="108" x2="498" y2="114"/>'+
  '<line x1="492" y1="76" x2="498" y2="70"/><line x1="460" y1="108" x2="454" y2="114"/>'+
 '</g>';
 return '<g data-art="winCard" class="sat-anim">'+
  '<rect x="404" y="12" width="144" height="276" rx="12" fill="#ffffff" stroke="#334155" stroke-width="2"/>'+
  '<rect x="418" y="16" width="116" height="26" rx="11" fill="#e2e8f0"/>'+
  '<text class="sat-lbl" x="476" y="36" text-anchor="middle" font-size="18" fill="#0f172a">PITCH</text>'+
  '<g clip-path="url(#'+p+'winClip)">'+
   // Sunny pitch
   '<g data-art="winSunny" class="sat-anim">'+
    '<rect x="414" y="48" width="124" height="176" fill="url(#'+p+'winSunFill)"/>'+
    sunRays+
    '<circle cx="476" cy="92" r="16" fill="#fde047" stroke="#f59e0b" stroke-width="1.8"/>'+
    pitchMini+
   '</g>'+
   // Cloudy pitch (neutral for clouds:"here" now)
   '<g data-art="winCloudy" class="sat-anim" style="opacity:0">'+
    '<rect x="414" y="48" width="124" height="176" fill="url(#'+p+'winDarkFill)"/>'+
    '<path d="M438 118 C426 118 424 104 434 98 C438 84 458 80 472 88 C482 82 500 88 504 100 C516 102 518 116 506 118 Z" fill="#cbd5e1" stroke="#475569" stroke-width="1.6"/>'+
    pitchMini+
   '</g>'+
   // Rainy pitch (when west clouds arrive over pitch)
   '<g data-art="winRain" class="sat-anim" style="opacity:0">'+
    '<rect x="414" y="48" width="124" height="176" fill="url(#'+p+'winDarkFill)"/>'+
    '<path d="M436 112 C424 112 422 98 432 92 C436 78 456 74 470 82 C480 76 498 82 502 94 C514 96 516 110 504 112 Z" fill="#475569" stroke="#1e293b" stroke-width="1.6"/>'+
    '<g stroke="#38bdf8" stroke-width="2" stroke-linecap="round">'+
     '<line x1="444" y1="120" x2="439" y2="140"/><line x1="462" y1="122" x2="457" y2="142"/>'+
     '<line x1="480" y1="120" x2="475" y2="140"/><line x1="498" y1="122" x2="493" y2="142"/>'+
     '<line x1="452" y1="148" x2="447" y2="168"/><line x1="472" y1="148" x2="467" y2="168"/>'+
     '<line x1="490" y1="148" x2="485" y2="168"/>'+
    '</g>'+
    pitchMini+
   '</g>'+
   // Empty window (closer question state — zero hint)
   '<g data-art="winEmpty" class="sat-anim" style="opacity:0">'+
    '<rect x="414" y="48" width="124" height="176" fill="#f1f5f9"/>'+
    '<rect x="424" y="58" width="104" height="156" rx="8" fill="#ffffff" stroke="#94a3b8" stroke-width="2" stroke-dasharray="6 4"/>'+
    '<text class="sat-num" x="476" y="148" text-anchor="middle" font-size="36" fill="#64748b">?</text>'+
   '</g>'+
  '</g>'+
  '<rect x="414" y="48" width="124" height="176" rx="10" fill="none" stroke="#64748b" stroke-width="1.6"/>'+
  '<rect data-art="winBadgeRect" x="414" y="236" width="124" height="38" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>'+
  '<text data-art="winBadgeTxt" class="sat-lbl" x="476" y="262" text-anchor="middle" font-size="20" fill="#0f172a">NOW</text>'+
 '</g>';
}

function buildSpaceView(p,clouds){
 const projOrb=makeProj(40,178,480,140,14,44,20,36);
 const orbCloudX=clouds==='here'?265:(clouds==='east'?325:185);
 return '<g data-art="spaceView" class="sat-anim" style="opacity:0;transform-origin:280px 180px">'+
  '<rect x="0" y="0" width="560" height="300" fill="url(#'+p+'spaceFill)"/>'+
  // Stars
  '<g fill="#ffffff" opacity=".8">'+
   '<circle cx="44" cy="36" r="1.4"/><circle cx="112" cy="24" r="1.8"/><circle cx="176" cy="56" r="1.2"/>'+
   '<circle cx="388" cy="32" r="1.6"/><circle cx="448" cy="48" r="1.3"/><circle cx="516" cy="28" r="1.7"/>'+
   '<circle cx="76" cy="96" r="1.2"/><circle cx="482" cy="94" r="1.5"/>'+
  '</g>'+
  // Curved Earth horizon
  '<ellipse cx="280" cy="348" rx="340" ry="178" fill="#154772" stroke="#60a5fa" stroke-width="3.5"/>'+
  '<g opacity=".95">'+
   '<path d="'+ptsToD(LIBYA_LAND,projOrb,true)+'" fill="#c7aa76"/>'+
   '<path d="'+ptsToD(EGYPT_LAND,projOrb,true)+'" fill="#d8bd8a"/>'+
   '<path d="'+ptsToD(SINAI_LAND,projOrb,true)+'" fill="#d8bd8a"/>'+
   '<path d="'+ptsToD(ARABIA_LAND,projOrb,true)+'" fill="#c7aa76"/>'+
   '<path d="'+ptsToD(NILE_LINE,projOrb,false)+'" fill="none" stroke="#3b7a42" stroke-width="3"/>'+
   (clouds==='none'?'':'<g transform="translate('+orbCloudX+',222)">'+satCloudArt(0.85,false)+'</g>')+
  '</g>'+
  // Wide viewing cone from satellite
  '<polygon data-art="satCone" class="sat-anim" points="280,96 42,272 518,272" fill="url(#'+p+'coneFill)"/>'+
  '<line x1="280" y1="96" x2="42" y2="272" stroke="#7dd3fc" stroke-width="1.4" stroke-dasharray="6 5" opacity=".7"/>'+
  '<line x1="280" y1="96" x2="518" y2="272" stroke="#7dd3fc" stroke-width="1.4" stroke-dasharray="6 5" opacity=".7"/>'+
  // Weather satellite spacecraft
  '<g data-art="satCraft" class="sat-anim" transform="translate(280,68)">'+
   '<rect x="-78" y="-12" width="54" height="24" rx="3" fill="#1d4ed8" stroke="#93c5fd" stroke-width="1.5"/>'+
   '<line x1="-60" y1="-12" x2="-60" y2="12" stroke="#60a5fa" stroke-width="1"/><line x1="-42" y1="-12" x2="-42" y2="12" stroke="#60a5fa" stroke-width="1"/>'+
   '<line x1="-78" y1="0" x2="-24" y2="0" stroke="#60a5fa" stroke-width="1"/>'+
   '<rect x="24" y="-12" width="54" height="24" rx="3" fill="#1d4ed8" stroke="#93c5fd" stroke-width="1.5"/>'+
   '<line x1="42" y1="-12" x2="42" y2="12" stroke="#60a5fa" stroke-width="1"/><line x1="60" y1="-12" x2="60" y2="12" stroke="#60a5fa" stroke-width="1"/>'+
   '<line x1="24" y1="0" x2="78" y2="0" stroke="#60a5fa" stroke-width="1"/>'+
   '<line x1="-24" y1="0" x2="24" y2="0" stroke="#cbd5e1" stroke-width="3"/>'+
   '<rect x="-18" y="-16" width="36" height="32" rx="5" fill="#f59e0b" stroke="#fef3c7" stroke-width="1.6"/>'+
   '<rect x="-8" y="16" width="16" height="10" rx="2" fill="#334155" stroke="#94a3b8" stroke-width="1.2"/>'+
   '<circle cx="0" cy="24" r="4" fill="#38bdf8"/>'+
  '</g>'+
  '<g data-art="satBadge" class="sat-anim">'+
   '<rect x="14" y="12" width="136" height="32" rx="9" fill="#0f172a" fill-opacity=".86" stroke="#38bdf8" stroke-width="1.5"/>'+
   '<text class="sat-lbl" x="82" y="35" text-anchor="middle" font-size="18" fill="#e0f2fe">SATELLITE</text>'+
  '</g>'+
 '</g>';
}

function buildPairView(p,clouds){
 const projL=makeProj(12,12,262,276,18,40,21.5,35.5);
 const projR=makeProj(286,12,262,276,18,40,21.5,35.5);
 const isNone=clouds==='none';
 const toPairX=(xM,x0)=>Math.round(x0+((xM-12)/380)*262);
 const [mX]=cloudXY(clouds);
 const [lX]=laterXY(clouds);
 const lPos=toPairX(mX,12);
 const gPos=toPairX(mX,286);
 const pos=clouds==='here'
  ? {l:lPos,g:gPos,c:498,a1:gPos,a2:484,ah:498,o:538}
  : (clouds==='east'
   ? {l:lPos,g:gPos,c:toPairX(lX,286),a1:gPos,a2:toPairX(lX,286)-12,ah:toPairX(lX,286),o:556}
   : {l:lPos,g:gPos,c:416,a1:gPos,a2:402,ah:416,o:474});
 return '<g data-art="pairView" class="sat-anim" style="opacity:0">'+
  '<rect x="0" y="0" width="560" height="300" fill="#0f172a"/>'+
  // Left frame: EARLIER
  '<g clip-path="url(#'+p+'pLClip)">'+
   satMapArt(p,12,12,262,276,projL,false)+
   (isNone?'':'<g transform="translate('+pos.l+',122)">'+satCloudArt(0.68,false)+'</g>')+
  '</g>'+
  '<rect x="12" y="12" width="262" height="276" rx="12" fill="none" stroke="#94a3b8" stroke-width="2"/>'+
  '<rect x="20" y="18" width="116" height="30" rx="9" fill="#0f172a" fill-opacity=".86" stroke="#e2e8f0" stroke-width="1.3"/>'+
  '<text class="sat-lbl" x="78" y="40" text-anchor="middle" font-size="18" fill="#ffffff">EARLIER</text>'+
  '<rect x="20" y="254" width="32" height="26" rx="6" fill="#0f172a" fill-opacity=".82"/>'+
  '<text class="sat-lbl" x="36" y="274" text-anchor="middle" font-size="20" fill="#fef3c7">W</text>'+
  '<rect x="234" y="254" width="32" height="26" rx="6" fill="#0f172a" fill-opacity=".82"/>'+
  '<text class="sat-lbl" x="250" y="274" text-anchor="middle" font-size="20" fill="#fef3c7">E</text>'+
  // Right frame: NOW + arrow + wind + tomorrow outline
  '<g data-art="pairRight" class="sat-anim">'+
   '<g clip-path="url(#'+p+'pRClip)">'+
    satMapArt(p,286,12,262,276,projR,false)+
    (isNone?'':(
     '<g transform="translate('+pos.g+',122)" opacity=".72">'+satCloudArt(0.64,true)+'</g>'+
     '<g transform="translate('+pos.c+',122)">'+satCloudArt(0.68,false)+'</g>'
    ))+
    // Movement arrow (or clear-sky badge when clouds:none — never invent clouds!)
    '<g data-art="pairArrow" class="sat-anim" style="opacity:0">'+
     (isNone
      ? '<rect x="386" y="106" width="136" height="30" rx="9" fill="#0f172a" fill-opacity=".86" stroke="#7dd3fc" stroke-width="1.5"/>'+
        '<text class="sat-lbl" x="454" y="128" text-anchor="middle" font-size="18" fill="#e0f2fe">CLEAR SKY</text>'
      : '<line data-art="pairArrowLine" x1="'+pos.a1+'" y1="122" x2="'+pos.a2+'" y2="122" stroke="#f59e0b" stroke-width="4.5" stroke-linecap="round" stroke-dasharray="60" stroke-dashoffset="0"/>'+
        '<polygon data-art="pairArrowHead" class="sat-anim" points="'+pos.ah+',122 '+(pos.ah-14)+',114 '+(pos.ah-14)+',130" fill="#f59e0b"/>')+
    '</g>'+
    // Wind streamlines beside the arrow
    '<g data-art="pairWind" class="sat-anim" style="opacity:0">'+
     '<path d="M312 174 Q352 164 396 174 T468 172" fill="none" stroke="#38bdf8" stroke-width="3.2" stroke-linecap="round"/>'+
     '<polygon points="478,172 464,165 464,179" fill="#38bdf8"/>'+
     '<path d="M322 192 Q364 184 408 192 T454 190" fill="none" stroke="#7dd3fc" stroke-width="2.6" stroke-linecap="round"/>'+
     '<polygon points="464,190 452,184 452,196" fill="#7dd3fc"/>'+
     '<rect x="304" y="204" width="88" height="28" rx="8" fill="#0369a1" fill-opacity=".95"/>'+
     '<text class="sat-lbl" x="348" y="225" text-anchor="middle" font-size="18" fill="#e0f2fe">WIND</text>'+
    '</g>'+
    // Probable tomorrow outline (dashed outline, NOT solid picture; no invented cloud when clouds:none)
    '<g data-art="pairOutline" class="sat-anim" style="opacity:0">'+
     (isNone
      ? '<circle cx="454" cy="121" r="24" fill="none" stroke="#fde047" stroke-width="2.4" stroke-dasharray="6 4"/>'
      : '<g transform="translate('+pos.o+',122)">'+satCloudArt(0.68,true)+'</g>')+
     '<rect x="388" y="54" width="154" height="30" rx="9" fill="#0f172a" fill-opacity=".88" stroke="#fde047" stroke-width="1.6" stroke-dasharray="5 3"/>'+
     '<text class="sat-lbl" x="465" y="76" text-anchor="middle" font-size="18" fill="#fef08a">TOMORROW?</text>'+
    '</g>'+
   '</g>'+
   '<rect x="286" y="12" width="262" height="276" rx="12" fill="none" stroke="#94a3b8" stroke-width="2"/>'+
   '<rect x="294" y="18" width="86" height="30" rx="9" fill="#0f172a" fill-opacity=".86" stroke="#e2e8f0" stroke-width="1.3"/>'+
   '<text class="sat-lbl" x="337" y="40" text-anchor="middle" font-size="18" fill="#ffffff">NOW</text>'+
   '<rect x="294" y="254" width="32" height="26" rx="6" fill="#0f172a" fill-opacity=".82"/>'+
   '<text class="sat-lbl" x="310" y="274" text-anchor="middle" font-size="20" fill="#fef3c7">W</text>'+
   '<rect x="508" y="254" width="32" height="26" rx="6" fill="#0f172a" fill-opacity=".82"/>'+
   '<text class="sat-lbl" x="524" y="274" text-anchor="middle" font-size="20" fill="#fef3c7">E</text>'+
  '</g>'+
 '</g>';
}

function buildCloserView(p){
 const projCL=makeProj(12,12,184,276,18,40,21.5,35.5);
 const projCR=makeProj(204,12,188,276,18,40,21.5,35.5);
 return '<g data-art="closerView" class="sat-anim" style="opacity:0">'+
  // Left mini-map: MORNING (clouds far west)
  '<g clip-path="url(#'+p+'cLClip)">'+
   satMapArt(p,12,12,184,276,projCL,false)+
   '<g transform="translate(52,122)">'+satCloudArt(0.56,false)+'</g>'+
  '</g>'+
  '<rect x="12" y="12" width="184" height="276" rx="12" fill="none" stroke="#94a3b8" stroke-width="2"/>'+
  '<rect x="18" y="18" width="128" height="30" rx="9" fill="#0f172a" fill-opacity=".88" stroke="#e2e8f0" stroke-width="1.3"/>'+
  '<text class="sat-lbl" x="82" y="40" text-anchor="middle" font-size="18" fill="#ffffff">MORNING</text>'+
  '<rect x="18" y="254" width="30" height="26" rx="6" fill="#0f172a" fill-opacity=".82"/>'+
  '<text class="sat-lbl" x="33" y="274" text-anchor="middle" font-size="19" fill="#fef3c7">W</text>'+
  '<rect x="160" y="254" width="30" height="26" rx="6" fill="#0f172a" fill-opacity=".82"/>'+
  '<text class="sat-lbl" x="175" y="274" text-anchor="middle" font-size="19" fill="#fef3c7">E</text>'+
  // Right mini-map: EVENING (clouds much closer to pitch, still west of it)
  '<g clip-path="url(#'+p+'cRClip)">'+
   satMapArt(p,204,12,188,276,projCR,false)+
   '<g transform="translate(284,122)">'+satCloudArt(0.56,false)+'</g>'+
  '</g>'+
  '<rect x="204" y="12" width="188" height="276" rx="12" fill="none" stroke="#94a3b8" stroke-width="2"/>'+
  '<rect x="210" y="18" width="124" height="30" rx="9" fill="#0f172a" fill-opacity=".88" stroke="#e2e8f0" stroke-width="1.3"/>'+
  '<text class="sat-lbl" x="272" y="40" text-anchor="middle" font-size="18" fill="#ffffff">EVENING</text>'+
  '<rect x="210" y="254" width="30" height="26" rx="6" fill="#0f172a" fill-opacity=".82"/>'+
  '<text class="sat-lbl" x="225" y="274" text-anchor="middle" font-size="19" fill="#fef3c7">W</text>'+
  '<rect x="356" y="254" width="30" height="26" rx="6" fill="#0f172a" fill-opacity=".82"/>'+
  '<text class="sat-lbl" x="371" y="274" text-anchor="middle" font-size="19" fill="#fef3c7">E</text>'+
 '</g>';
}

function buildRadarView(p){
 const projRad=makeProj(12,12,380,276,25,37,26.5,33.5);
 return '<g data-art="radarView" class="sat-anim" style="opacity:0">'+
  '<rect x="0" y="0" width="560" height="300" fill="#091522"/>'+
  '<g clip-path="url(#'+p+'radClip)">'+
   satMapArt(p,12,12,380,276,projRad,true)+
   // Concentric range rings centered on (202,150)
   '<g stroke="#22c55e" stroke-opacity=".4" fill="none" stroke-width="1.2">'+
    '<circle cx="202" cy="150" r="38"/><circle cx="202" cy="150" r="76"/><circle cx="202" cy="150" r="114"/>'+
    '<line x1="202" y1="24" x2="202" y2="276"/><line x1="40" y1="150" x2="364" y2="150"/>'+
   '</g>'+
   // Precipitation echoes (light green -> moderate yellow -> heavy orange-red)
   '<g data-art="radarEchoes" class="sat-anim" style="opacity:0">'+
    '<path d="M116 146 C106 118 144 96 184 106 C214 102 246 122 238 152 C232 178 192 192 152 184 C126 178 120 162 116 146 Z" fill="#22c55e" fill-opacity=".68"/>'+
    '<path d="M138 144 C134 124 160 112 188 120 C210 124 222 142 212 160 C200 174 166 174 148 164 Z" fill="#facc15" fill-opacity=".82"/>'+
    '<ellipse cx="176" cy="144" rx="22" ry="14" fill="#ef4444" fill-opacity=".88"/>'+
    '<ellipse cx="268" cy="116" rx="24" ry="15" fill="#22c55e" fill-opacity=".62"/>'+
    '<ellipse cx="266" cy="116" rx="11" ry="7" fill="#facc15" fill-opacity=".78"/>'+
   '</g>'+
   // Rotating radar sweep beam
   '<g data-art="radarBeam" class="sat-anim" style="transform-origin:202px 150px">'+
    '<path d="M202 150 L202 22 A128 128 0 0 1 286 54 Z" fill="url(#'+p+'radSweepFill)"/>'+
    '<line x1="202" y1="150" x2="202" y2="22" stroke="#4ade80" stroke-width="2.4"/>'+
   '</g>'+
   '<circle cx="202" cy="150" r="4" fill="#4ade80"/>'+
   '<rect x="186" y="18" width="32" height="26" rx="6" fill="#091522" fill-opacity=".85"/>'+
   '<text class="sat-lbl" x="202" y="38" text-anchor="middle" font-size="18" fill="#86efac">N</text>'+
   '<rect x="18" y="137" width="32" height="26" rx="6" fill="#091522" fill-opacity=".85"/>'+
   '<text class="sat-lbl" x="34" y="157" text-anchor="middle" font-size="18" fill="#86efac">W</text>'+
   '<rect x="354" y="137" width="32" height="26" rx="6" fill="#091522" fill-opacity=".85"/>'+
   '<text class="sat-lbl" x="370" y="157" text-anchor="middle" font-size="18" fill="#86efac">E</text>'+
  '</g>'+
  '<rect x="12" y="12" width="380" height="276" rx="12" fill="none" stroke="#22c55e" stroke-width="2"/>'+
  // Right legend panel
  '<rect x="404" y="12" width="144" height="276" rx="12" fill="#0f2336" stroke="#22c55e" stroke-width="2"/>'+
  '<rect x="416" y="20" width="120" height="30" rx="8" fill="#14532d"/>'+
  '<text class="sat-lbl" x="476" y="42" text-anchor="middle" font-size="19" fill="#bbf7d0">RADAR</text>'+
  '<rect x="412" y="70" width="18" height="22" rx="4" fill="#22c55e"/>'+
  '<text class="sat-lbl" x="436" y="88" text-anchor="start" font-size="18" fill="#e2e8f0">LIGHT</text>'+
  '<rect x="412" y="114" width="18" height="22" rx="4" fill="#facc15"/>'+
  '<text class="sat-lbl" x="436" y="132" text-anchor="start" font-size="18" fill="#e2e8f0">MEDIUM</text>'+
  '<rect x="412" y="158" width="18" height="22" rx="4" fill="#ef4444"/>'+
  '<text class="sat-lbl" x="436" y="176" text-anchor="start" font-size="18" fill="#e2e8f0">HEAVY</text>'+
  '<rect x="416" y="226" width="120" height="38" rx="10" fill="#1e3a5f" stroke="#38bdf8" stroke-width="1.5"/>'+
  '<text class="sat-num" x="476" y="252" text-anchor="middle" font-size="19" fill="#e0f2fe">1-3 HRS</text>'+
 '</g>';
}

function cloudXY(pos){
 if(pos==='here')return [241,120];
 if(pos==='east')return [332,120];
 return [116,120]; // west (default)
}
function laterXY(pos){
 if(pos==='here')return [334,120];
 if(pos==='east')return [372,120];
 return [241,120]; // west -> over the pitch
}

function buildScene(p,raw){
 const {clouds}=normSet(raw);
 const projM=makeProj(12,12,380,276,18,40,21.5,35.5);
 const mapView='<g data-art="mapView" class="sat-anim">'+
  '<g clip-path="url(#'+p+'mapClip)">'+
   satMapArt(p,12,12,380,276,projM,false)+
   // Clouds mass
   '<g data-art="satClouds" class="sat-anim" style="transform:translate(116px,120px)">'+
    satCloudArt(1.05,false)+
    '<g data-art="spotGlow" class="sat-anim" style="opacity:0">'+
     '<ellipse cx="0" cy="0" rx="58" ry="36" fill="none" stroke="#fde047" stroke-width="3.4" stroke-dasharray="7 5"/>'+
     '<rect x="-53" y="-66" width="106" height="28" rx="9" fill="#0f172a" fill-opacity=".92" stroke="#fde047" stroke-width="1.6"/>'+
     '<text class="sat-lbl" x="0" y="-46" text-anchor="middle" font-size="18" fill="#fef08a">CLOUDS</text>'+
    '</g>'+
   '</g>'+
  '</g>'+
  '<rect x="12" y="12" width="380" height="276" rx="12" fill="none" stroke="#334155" stroke-width="2"/>'+
  '<rect x="20" y="20" width="42" height="32" rx="8" fill="#0f172a" fill-opacity=".84" stroke="#fde047" stroke-width="1.5"/>'+
  '<text class="sat-lbl" x="41" y="43" text-anchor="middle" font-size="22" fill="#fef3c7">W</text>'+
  '<rect x="342" y="20" width="42" height="32" rx="8" fill="#0f172a" fill-opacity=".84" stroke="#fde047" stroke-width="1.5"/>'+
  '<text class="sat-lbl" x="363" y="43" text-anchor="middle" font-size="22" fill="#fef3c7">E</text>'+
 '</g>';

 return svgWrap('0 0 560 300',defs(p)+'<g stroke="none"><g clip-path="url(#'+p+'stage)">'+
  '<rect x="0" y="0" width="560" height="300" fill="#e2e8f0"/>'+
  mapView+
  buildCloserView(p)+
  buildWeatherWindow(p)+
  buildSpaceView(p,clouds)+
  buildPairView(p,clouds)+
  buildRadarView(p)+
 '</g></g>');
}

function setWinMode(L,mode,badge){
 setOp(L,'winSunny',mode==='sunny'?1:0);
 setOp(L,'winCloudy',mode==='cloudy'?1:0);
 setOp(L,'winRain',mode==='rain'?1:0);
 setOp(L,'winEmpty',mode==='empty'?1:0);
 setTxt(L,'winBadgeTxt',badge||'NOW');
}

function applyState(L,st,raw){
 const {clouds}=normSet(raw);
 const isMap=st==='blank'||st==='now'||st==='spotted'||st==='later';
 const isCloser=st==='closer';
 const isSpace=st==='space';
 const isPair=st==='arrow'||st==='forecast';
 const isRadar=st==='radar';

 // Track route into `later`: `closer` -> `arrive` -> `later` always ends with clouds over pitch + rain.
 if(isCloser)setRoute(L,'closer');
 else if(st!=='later')setRoute(L,'');
 const fromCloser=st==='later'&&getRoute(L)==='closer';

 setOp(L,'mapView',isMap?1:0);
 setOp(L,'closerView',isCloser?1:0);
 setOp(L,'winCard',(isMap||isCloser)?1:0);
 setOp(L,'spaceView',isSpace?1:0);
 setOp(L,'satBadge',isSpace?1:0);
 setTf(L,'spaceView','scale(1)');
 setOp(L,'pairView',isPair?1:0);
 setOp(L,'radarView',isRadar?1:0);

 // Clouds on mapView
 const [nx,ny]=cloudXY(clouds);
 const [lx,ly]=laterXY(clouds);
 if(fromCloser){
  setOp(L,'satClouds',1);
  setTf(L,'satClouds','translate(241px,120px)');
 }else if(st==='blank'||clouds==='none'){
  setOp(L,'satClouds',0);
 }else if(st==='later'){
  setOp(L,'satClouds',clouds==='east'?0.55:1);
  setTf(L,'satClouds','translate('+lx+'px,'+ly+'px)');
 }else{
  setOp(L,'satClouds',1);
  setTf(L,'satClouds','translate('+nx+'px,'+ny+'px)');
 }
 setOp(L,'spotGlow',st==='spotted'?1:0);

 // Weather window mode
 if(st==='blank'){
  setWinMode(L,'sunny','SUNNY');
 }else if(st==='closer'){
  setWinMode(L,'empty','?');
 }else if(st==='now'||st==='spotted'){
  if(clouds==='here')setWinMode(L,'cloudy','NOW');
  else setWinMode(L,'sunny','NOW');
 }else if(st==='later'){
  if(fromCloser||clouds==='west')setWinMode(L,'rain','LATER');
  else setWinMode(L,'sunny','LATER');
 }

 // Pair view elements
 setOp(L,'pairRight',isPair?1:0);
 setOp(L,'pairArrow',isPair?1:0);
 setAttr(L,'pairArrowLine','stroke-dashoffset',isPair?'0':'60');
 setOp(L,'pairArrowHead',isPair?1:0);
 setOp(L,'pairWind',st==='forecast'?1:0);
 setOp(L,'pairOutline',st==='forecast'?1:0);

 // Radar elements
 setOp(L,'radarEchoes',isRadar?1:0);
 setTf(L,'radarBeam','rotate(42deg)');
}

function moveSpot(L,raw){
 const ms=2400;
 applyState(L,'now',raw);
 const play=[
  key(L,'spotGlow',timed([[0,{opacity:0}],[0.25,{opacity:1}],[0.55,{opacity:0.55}],[0.85,{opacity:1}],[1,{opacity:1}]]),0,ms)
 ];
 return {ms,play:filterKeys(play),cues:[]};
}

function moveTime(L,raw){
 const {clouds}=normSet(raw);
 const ms=4600;
 applyState(L,'now',raw);
 const [nx,ny]=cloudXY(clouds);
 const [lx,ly]=laterXY(clouds);
 const play=[];
 if(clouds!=='none'){
  play.push(key(L,'satClouds',timed([
   [0,{opacity:1,transform:'translate('+nx+'px,'+ny+'px)'}],
   [0.14,{opacity:1,transform:'translate('+nx+'px,'+ny+'px)'}],
   [0.88,{opacity:clouds==='east'?0.55:1,transform:'translate('+lx+'px,'+ly+'px)'}],
   [1,{opacity:clouds==='east'?0.55:1,transform:'translate('+lx+'px,'+ly+'px)'}]
  ]),0,ms));
 }
 if(clouds==='west'){
  play.push(
   key(L,'winSunny',timed([[0,{opacity:1}],[0.45,{opacity:1}],[0.82,{opacity:0}],[1,{opacity:0}]]),0,ms),
   key(L,'winRain',timed([[0,{opacity:0}],[0.45,{opacity:0}],[0.82,{opacity:1}],[1,{opacity:1}]]),0,ms)
  );
 }else if(clouds==='here'){
  play.push(
   key(L,'winCloudy',timed([[0,{opacity:1}],[0.45,{opacity:1}],[0.82,{opacity:0}],[1,{opacity:0}]]),0,ms),
   key(L,'winSunny',timed([[0,{opacity:0}],[0.45,{opacity:0}],[0.82,{opacity:1}],[1,{opacity:1}]]),0,ms)
  );
 }
 const cues=[
  [0,()=>setTxt(L,'winBadgeTxt','NOW')],
  [Math.round(ms*0.62),()=>setTxt(L,'winBadgeTxt','LATER')]
 ];
 cues.sort((a,b)=>a[0]-b[0]);
 return {ms,play:filterKeys(play),cues};
}

function moveOrbit(L,raw){
 const ms=4200;
 applyState(L,'now',raw);
 setOp(L,'spaceView',1);
 setOp(L,'satBadge',1);
 setOp(L,'mapView',0);
 setOp(L,'winCard',0);
 const play=[
  key(L,'satBadge',timed([[0,{opacity:1}],[0.18,{opacity:0}],[1,{opacity:0}]]),0,ms),
  key(L,'spaceView',timed([[0,{opacity:1,transform:'scale(1)'}],[0.25,{opacity:1,transform:'scale(1.06)'}],[0.68,{opacity:1,transform:'scale(1.55)'}],[0.82,{opacity:0,transform:'scale(1.7)'}],[1,{opacity:0,transform:'scale(1.7)'}]]),0,ms),
  key(L,'mapView',timed([[0,{opacity:0}],[0.62,{opacity:0}],[0.84,{opacity:1}],[1,{opacity:1}]]),0,ms),
  key(L,'winCard',timed([[0,{opacity:0}],[0.7,{opacity:0}],[0.9,{opacity:1}],[1,{opacity:1}]]),0,ms)
 ];
 return {ms,play:filterKeys(play),cues:[]};
}

function moveArrow(L,raw){
 const {clouds}=normSet(raw);
 const ms=3400;
 applyState(L,'now',raw);
 setOp(L,'pairArrow',clouds==='none'?0:1);
 setAttr(L,'pairArrowLine','stroke-dashoffset','60');
 setOp(L,'pairArrowHead',0);
 const play=[
  key(L,'mapView',timed([[0,{opacity:1}],[0.18,{opacity:0}],[1,{opacity:0}]]),0,ms),
  key(L,'winCard',timed([[0,{opacity:1}],[0.18,{opacity:0}],[1,{opacity:0}]]),0,ms),
  key(L,'pairView',timed([[0,{opacity:0}],[0.2,{opacity:1}],[1,{opacity:1}]]),0,ms),
  key(L,'pairRight',timed([[0,{opacity:0}],[0.24,{opacity:0}],[0.42,{opacity:1}],[1,{opacity:1}]]),0,ms)
 ];
 if(clouds==='none'){
  play.push(key(L,'pairArrow',timed([[0,{opacity:0}],[0.48,{opacity:0}],[0.76,{opacity:1}],[1,{opacity:1}]]),0,ms));
 }else{
  play.push(
   key(L,'pairArrowLine',timed([[0,{strokeDashoffset:60}],[0.48,{strokeDashoffset:60}],[0.86,{strokeDashoffset:0}],[1,{strokeDashoffset:0}]]),0,ms),
   key(L,'pairArrowHead',timed([[0,{opacity:0}],[0.8,{opacity:0}],[0.92,{opacity:1}],[1,{opacity:1}]]),0,ms)
  );
 }
 return {ms,play:filterKeys(play),cues:[]};
}

function moveWind(L,raw){
 const ms=3200;
 applyState(L,'arrow',raw);
 const play=[
  key(L,'pairWind',timed([[0,{opacity:0}],[0.15,{opacity:0}],[0.46,{opacity:1}],[1,{opacity:1}]]),0,ms),
  key(L,'pairOutline',timed([[0,{opacity:0}],[0.52,{opacity:0}],[0.86,{opacity:1}],[1,{opacity:1}]]),0,ms)
 ];
 return {ms,play:filterKeys(play),cues:[]};
}

function moveArrive(L,raw){
 const ms=3200;
 applyState(L,'closer',raw);
 // Contract: `later` after `closer` always has the clouds over the pitch!
 setOp(L,'satClouds',1);
 setTf(L,'satClouds','translate(168px,120px)');
 const play=[
  key(L,'closerView',timed([[0,{opacity:1}],[0.22,{opacity:0}],[1,{opacity:0}]]),0,ms),
  key(L,'mapView',timed([[0,{opacity:0}],[0.22,{opacity:1}],[1,{opacity:1}]]),0,ms),
  key(L,'satClouds',timed([[0,{opacity:1,transform:'translate(168px,120px)'}],[0.22,{opacity:1,transform:'translate(168px,120px)'}],[0.86,{opacity:1,transform:'translate(241px,120px)'}],[1,{opacity:1,transform:'translate(241px,120px)'}]]),0,ms),
  key(L,'winEmpty',timed([[0,{opacity:1}],[0.45,{opacity:1}],[0.78,{opacity:0}],[1,{opacity:0}]]),0,ms),
  key(L,'winRain',timed([[0,{opacity:0}],[0.45,{opacity:0}],[0.82,{opacity:1}],[1,{opacity:1}]]),0,ms)
 ];
 const cues=[
  [0,()=>setTxt(L,'winBadgeTxt','?')],
  [Math.round(ms*0.66),()=>setTxt(L,'winBadgeTxt','LATER')]
 ];
 cues.sort((a,b)=>a[0]-b[0]);
 return {ms,play:filterKeys(play),cues};
}

function moveRadar(L,raw){
 const ms=3400;
 applyState(L,'now',raw);
 const play=[
  key(L,'mapView',timed([[0,{opacity:1}],[0.18,{opacity:0}],[1,{opacity:0}]]),0,ms),
  key(L,'winCard',timed([[0,{opacity:1}],[0.18,{opacity:0}],[1,{opacity:0}]]),0,ms),
  key(L,'radarView',timed([[0,{opacity:0}],[0.2,{opacity:1}],[1,{opacity:1}]]),0,ms),
  key(L,'radarBeam',timed([[0,{transform:'rotate(0deg)'}],[0.2,{transform:'rotate(0deg)'}],[0.95,{transform:'rotate(402deg)'}],[1,{transform:'rotate(402deg)'}]]),0,ms),
  key(L,'radarEchoes',timed([[0,{opacity:0}],[0.42,{opacity:0}],[0.76,{opacity:1}],[1,{opacity:1}]]),0,ms)
 ];
 return {ms,play:filterKeys(play),cues:[]};
}

function cloudTapArt(){
 return '<g stroke="none">'+
  '<rect x="4" y="4" width="100" height="84" rx="18" fill="#ffffff" fill-opacity=".22" stroke="#fde047" stroke-width="3" stroke-dasharray="7 5"/>'+
  '<g transform="translate(54,46)">'+satCloudArt(0.86,false)+'</g>'+
 '</g>';
}

scene('satellite',{
 set:{clouds:'west'},
 things:['clouds'],
 draw:(L,set)=>{
  const {clouds}=normSet(set);
  const [cx,cy]=cloudXY(clouds);
  return L.full(buildScene(P,set))+
   L.piece('clouds',svgWrap('0 0 108 92',cloudTapArt()),[Math.round(cx),Math.round(cy-46),108,92],{tap:'The clouds',also:'disabled'});
 },
 states:{
  blank:(L,set)=>applyState(L,'blank',set),
  now:(L,set)=>applyState(L,'now',set),
  spotted:(L,set)=>applyState(L,'spotted',set),
  later:(L,set)=>applyState(L,'later',set),
  space:(L,set)=>applyState(L,'space',set),
  arrow:(L,set)=>applyState(L,'arrow',set),
  forecast:(L,set)=>applyState(L,'forecast',set),
  closer:(L,set)=>applyState(L,'closer',set),
  radar:(L,set)=>applyState(L,'radar',set)
 },
 moves:{
  spot:{from:'now',to:'spotted',ms:2400,play:(L,set)=>moveSpot(L,set).play,cues:(L,set)=>moveSpot(L,set).cues},
  time:{from:'now',to:'later',ms:4600,before:(L)=>setRoute(L,''),play:(L,set)=>moveTime(L,set).play,cues:(L,set)=>moveTime(L,set).cues},
  orbit:{from:'space',to:'now',ms:4200,play:(L,set)=>moveOrbit(L,set).play,cues:(L,set)=>moveOrbit(L,set).cues},
  arrow:{from:'now',to:'arrow',ms:3400,play:(L,set)=>moveArrow(L,set).play,cues:(L,set)=>moveArrow(L,set).cues},
  wind:{from:'arrow',to:'forecast',ms:3200,play:(L,set)=>moveWind(L,set).play,cues:(L,set)=>moveWind(L,set).cues},
  arrive:{from:'closer',to:'later',ms:3200,before:(L)=>setRoute(L,'closer'),play:(L,set)=>moveArrive(L,set).play,cues:(L,set)=>moveArrive(L,set).cues},
  radar:{from:'now',to:'radar',ms:3400,play:(L,set)=>moveRadar(L,set).play,cues:(L,set)=>moveRadar(L,set).cues}
 },
 cover:set=>{
  const p=P+'c-';
  const {clouds}=normSet(set);
  const [cx,cy]=cloudXY(clouds);
  const projM=makeProj(12,12,380,276,18,40,21.5,35.5);
  return svgWrap('0 0 560 300',defs(p)+'<g stroke="none"><g clip-path="url(#'+p+'stage)">'+
   '<rect x="0" y="0" width="560" height="300" fill="#e2e8f0"/>'+
   '<g clip-path="url(#'+p+'mapClip)">'+
    satMapArt(p,12,12,380,276,projM,false)+
    (clouds==='none'?'':'<g transform="translate('+cx+','+cy+')">'+satCloudArt(1.05,false)+'</g>')+
   '</g>'+
   '<rect x="12" y="12" width="380" height="276" rx="12" fill="none" stroke="#334155" stroke-width="2"/>'+
   '<rect x="20" y="20" width="42" height="32" rx="8" fill="#0f172a" fill-opacity=".84" stroke="#fde047" stroke-width="1.5"/>'+
   '<text class="sat-lbl" x="41" y="43" text-anchor="middle" font-size="22" fill="#fef3c7">W</text>'+
   '<rect x="342" y="20" width="42" height="32" rx="8" fill="#0f172a" fill-opacity=".84" stroke="#fde047" stroke-width="1.5"/>'+
   '<text class="sat-lbl" x="363" y="43" text-anchor="middle" font-size="22" fill="#fef3c7">E</text>'+
   buildWeatherWindow(p)+
  '</g></g>');
 }
});
})();
