// Egypt map scene: three layers on real lat/lon projections.
// - birds: Egypt view with flamingos and ducks flying south from the Mediterranean.
// - reserves: Egypt view highlighting Ras Mohammed (south tip of Sinai) and White Desert (Western Desert).
// - nile: Wide Northeast Africa view reaching the Ethiopian Highlands (Lake Tana) with rain flowing north to the Delta.
// All helpers stay local to this file; no sentences, no right answers, no network calls, no endless timers.
;(function(){
const K=scienceKit,P='egypt-map-';

// Inverse of pairRoll()'s cubic-bezier(.4,0,.3,1) so keyframes stay synced to real ms cues.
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
const setAttr=(L,n,k,v)=>{const x=K.find(L,n);if(x)x.setAttribute(k,v)};
const key=(L,n,frames,s,e)=>{const el=K.find(L,n);return el?[el,frames,s,e]:null};
const filterKeys=arr=>arr.filter(Boolean);

// Real-map cosine-corrected projections (560 x 300 stage).
// Egypt view (birds & reserves): centered on Egypt with Sinai, Mediterranean & Red Sea.
const projE=(lon,lat)=>[(lon-18.2)*21.8,(33.4-lat)*24.6];
// Nile view (nile): reaches Ethiopian Highlands (Lake Tana ~12.0N, 37.3E) to Mediterranean (31.5N).
const projN=(lon,lat)=>[(lon-8.4)*11.14,(33.2-lat)*11.90];

const ptsToD=(pts,proj,close)=>{
 return pts.map((pt,i)=>{
  const [x,y]=proj(pt[0],pt[1]);
  return (i?'L':'M')+x.toFixed(1)+' '+y.toFixed(1);
 }).join(' ')+(close?' Z':'');
};

const polylineLen=(pts,proj)=>{
 let len=0;
 for(let i=1;i<pts.length;i++){
  const a=proj(pts[i-1][0],pts[i-1][1]);
  const b=proj(pts[i][0],pts[i][1]);
  len+=Math.hypot(b[0]-a[0],b[1]-a[1]);
 }
 return len;
};

// Egypt mainland + Sinai kept cleanly joined via Gulf of Suez & narrow Gulf of Aqaba.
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
const LIBYA_E=[
 [18.00,33.50],[19.45,30.80],[20.10,32.10],[22.00,32.85],[24.70,31.62],[25.00,31.62],
 [24.72,29.20],[25.00,25.20],[25.00,22.00],[18.00,22.00]
];
const SUDAN_N=[
 [18.00,22.00],[36.88,22.00],[37.35,21.00],[18.00,21.00]
];
// Levant coast runs north-northeast (Rafah -> Tel Aviv -> Haifa -> Beirut), narrow Gulf of Aqaba.
const ARABIA_E=[
 [34.98,29.52],[34.72,28.55],[34.60,28.00],[35.12,27.10],[35.68,26.05],[36.35,25.00],
 [37.18,24.00],[38.05,22.90],[39.18,21.50],[45.00,21.50],[45.00,33.89],[35.50,33.89],
 [34.99,32.80],[34.77,32.08],[34.55,31.65],[34.22,31.22]
];
const NILE_EGYPT=[
 [31.50,22.00],[32.02,22.45],[32.62,23.22],[32.90,24.09],[32.55,25.25],[32.65,25.70],
 [32.10,26.15],[31.70,26.62],[31.20,27.18],[30.82,28.10],[31.05,29.10],[31.24,30.04]
];
const DELTA_E=[
 [31.24,30.04],[30.80,30.65],[30.28,31.18],[31.10,31.58],[31.82,31.50],[31.42,30.72]
];

// Wide Northeast Africa geometry for the Nile layer (Ethiopia -> Sudan -> Egypt -> Mediterranean).
const AFRICA_WIDE=[
 [8.00,33.00],[11.50,33.00],[13.20,32.80],[15.20,32.30],[19.50,30.30],[20.00,32.10],
 [22.00,32.90],[24.70,31.62],[27.25,31.36],[29.55,31.02],[31.10,31.60],[32.55,31.05],
 [32.36,30.00],[33.30,28.50],[33.82,27.22],[35.48,23.82],[36.88,22.00],[37.25,20.80],
 [38.90,17.20],[40.50,14.80],[42.40,12.80],[43.35,11.60],[44.80,10.50],[49.00,11.30],
 [51.20,11.90],[51.20,7.50],[8.00,7.50]
];
const SINAI_WIDE=[
 [32.56,31.09],[34.22,31.22],[34.92,29.50],[34.25,27.73],[32.75,29.75]
];
// Levant runs north; south Arabia curves naturally; Gulf of Aqaba stays narrow.
const LEVANT_ARABIA_WIDE=[
 [34.22,31.22],[34.77,32.08],[35.50,33.89],[56.00,33.89],[56.00,15.20],[52.20,15.00],
 [49.00,14.20],[45.00,12.80],[43.40,12.70],[42.40,15.20],[40.50,18.20],[39.10,21.50],
 [37.20,25.00],[35.40,28.50],[34.98,29.52]
];
const EGYPT_BORDER_WIDE=[
 [24.70,31.62],[25.00,25.20],[25.00,22.00],[36.88,22.00]
];
const SUDAN_SOUTH_BORDER=[
 [24.00,10.00],[28.50,9.50],[33.00,9.50],[34.20,11.20],[36.20,14.20],[37.80,16.80]
];
const ETHIOPIA_OUTLINE=[
 [34.20,11.20],[35.00,12.50],[36.40,14.40],[38.20,14.60],[40.50,13.60],[42.00,12.20],
 [43.00,10.50],[42.40,8.20],[34.20,8.20]
];
const ETHIOPIA_HIGHLANDS=[
 [35.40,10.20],[36.20,12.20],[37.50,13.40],[39.20,13.50],[40.40,12.00],[40.00,9.80],[38.20,8.90],[36.40,9.30]
];
// Blue Nile & main Nile from Lake Tana (37.30E, 12.00N) -> Khartoum -> Aswan -> Cairo -> Delta.
const NILE_FLOW_COORDS=[
 [37.30,12.00],[37.45,11.25],[36.40,10.55],[35.10,11.20],[34.10,12.40],
 [33.50,13.80],[32.95,14.80],[32.55,15.60],[33.25,16.80],[33.95,18.20],
 [33.15,19.45],[31.85,19.20],[30.65,20.00],[31.20,21.50],[32.02,22.45],
 [32.72,23.50],[32.90,24.09],[32.60,25.65],[31.80,26.55],[31.20,27.18],
 [30.88,28.18],[31.08,29.10],[31.24,30.04],[31.24,31.10]
];
const WHITE_NILE_COORDS=[
 [31.50,8.20],[31.40,9.50],[32.10,10.80],[32.25,12.40],[32.42,14.00],[32.55,15.60]
];
const NILE_FLOW_PATH=ptsToD(NILE_FLOW_COORDS,projN,false);
const NILE_FLOW_LEN=Math.ceil(polylineLen(NILE_FLOW_COORDS,projN)); // exact length = 329

const RAS_MOHAMMED=projE(34.25,27.73); // south tip of Sinai
const WHITE_DESERT=projE(27.97,27.28); // Western Desert near Farafra
const LAKE_TANA=projN(37.30,12.00);
const KHARTOUM=projN(32.55,15.60);
const ASWAN=projN(32.90,24.09);
const CAIRO_N=projN(31.24,30.04);
const CAIRO_E=projE(31.24,30.04);

function defs(p){
 return '<defs>'+
  K.grad(p+'sea',[[0,'#1f6fb2'],[52,'#2c8cc9'],[100,'#52aad8']],'x2="0" y2="1"')+
  K.grad(p+'sand',[[0,'#f5deb3'],[45,'#edd099'],[100,'#e0b876']],'x2=".2" y2="1"')+
  K.grad(p+'sandSoft',[[0,'#e6d5b2'],[100,'#d8c298']],'x2="0" y2="1"')+
  K.grad(p+'delta',[[0,'#7ec468'],[100,'#4f9642']],'x2="0" y2="1"')+
  K.grad(p+'highland',[[0,'#9c7a52'],[55,'#7f9458'],[100,'#5c7040']],'x2="0" y2="1"')+
  K.grad(p+'glowAmber',[[0,'#ffdf6b',.9],[55,'#f59e0b',.38],[100,'#f59e0b',0]])+
  K.grad(p+'glowTeal',[[0,'#99f6e4',.9],[55,'#14b8a6',.38],[100,'#14b8a6',0]])+
  K.grad(p+'cloudDark',[[0,'#64748b'],[58,'#475569'],[100,'#334155']],'x2="0" y2="1"')+
  '<clipPath id="'+p+'stage"><rect x="0" y="0" width="560" height="300"/></clipPath>'+
  '</defs>';
}

function compassRose(x,y){
 return '<g transform="translate('+x+' '+y+')" opacity=".85">'+
  '<circle r="17" fill="#ffffff" fill-opacity=".8" stroke="#1e4d6b" stroke-width="1.2"/>'+
  '<path d="M0 -13.5 L3.8 -3 L0 -5 L-3.8 -3 Z" fill="#c0392b"/>'+
  '<path d="M0 13.5 L3.8 3 L0 5 L-3.8 3 Z" fill="#1e4d6b"/>'+
  '<path d="M-11.5 0 L-3 -2.6 L-3 2.6 Z M11.5 0 L3 -2.6 L3 2.6 Z" fill="#1e4d6b" opacity=".55"/>'+
  '<text x="0" y="-20" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1e3a5f">N</text>'+
  '</g>';
}

// Graceful pink flamingo: long S-curved neck, hooked black-tipped bill, broad rose wings, long trailing pink legs.
function flamingoSvg(scale){
 const s=scale||1;
 return '<g transform="scale('+s+')">'+
  // Long straight trailing legs
  '<path d="M-4 1.2 L-19 2.4 M-4 -0.4 L-20 0.2" fill="none" stroke="#db2777" stroke-width="1.4" stroke-linecap="round"/>'+
  // Swept rose wings with dark pink tips
  '<path d="M-3 -1 C-1 -10 3 -16 6 -18 C7 -13 5 -7 2 -1 Z" fill="#f43f5e"/>'+
  '<path d="M4 -15 C5 -16.5 6 -17.5 6 -18 C6.6 -15.5 6.2 -13 5.2 -11 Z" fill="#9d174d"/>'+
  '<path d="M-1 1 C1 8 0 14 -2 17 C-4 13 -3 7 -1 1 Z" fill="#fb7185" opacity=".92"/>'+
  // Slender pink body
  '<ellipse cx="0" cy="0" rx="6.2" ry="3.1" fill="#f472b6"/>'+
  // Long graceful S-curved neck
  '<path d="M5 -0.2 C9 -2.5 11 2.2 15.5 0.5 C17.2 -0.2 18 -1.4 18.6 -1.6" fill="none" stroke="#ec4899" stroke-width="2.1" stroke-linecap="round"/>'+
  // Head & hooked black-tipped bill
  '<circle cx="18.8" cy="-1.8" r="2.2" fill="#f472b6"/>'+
  '<path d="M20.6 -2.2 L23.5 -1.1 L22.8 1.2 L20.6 -0.8 Z" fill="#fda4af"/>'+
  '<path d="M22.2 -1.3 L23.6 -0.9 L22.9 1.2 L22.0 0.5 Z" fill="#0f172a"/>'+
  '</g>';
}

// Compact mallard duck: emerald green head, white collar, flat yellow bill, warm brown body, blue wing speculum, no trailing legs.
function duckSvg(scale){
 const s=scale||1;
 return '<g transform="scale('+s+')">'+
  // Short stubby tail
  '<path d="M-6 0 L-10.5 -2.2 L-9.2 2.2 Z" fill="#5c4028"/>'+
  // Short pointed wings with bright blue speculum patch
  '<path d="M-2 -1.5 C0 -7.5 2 -11 4 -11.5 C4.5 -7.5 3.5 -3.5 1.5 -1 Z" fill="#926b4a"/>'+
  '<path d="M-0.5 -3.5 L2.2 -3.2 L1.8 -5.8 L-0.4 -5.5 Z" fill="#2563eb"/>'+
  '<path d="M-1 1.5 C0.5 6 1.8 9 3.6 9.5 C3.6 5.5 2.4 2.5 0.8 1 Z" fill="#6b4b32" opacity=".9"/>'+
  // Stocky brown body
  '<ellipse cx="0" cy="0" rx="6.2" ry="3.4" fill="#7c5a3c"/>'+
  // Crisp white neck ring
  '<rect x="5.4" y="-2.5" width="2.0" height="5.0" rx="1" fill="#ffffff"/>'+
  // Compact green neck + head
  '<circle cx="10.2" cy="-0.2" r="3.1" fill="#15803d"/>'+
  // Flat bright yellow duck bill
  '<path d="M12.6 -1.1 L16.8 -0.4 L16.8 0.9 L12.6 1.3 Z" fill="#facc15"/>'+
  '</g>';
}

function pinBadge(id,x,y,label,color,ringGrad,lx,ly,anchor){
 const bw=Math.max(92,label.length*7.8+24);
 const bx=anchor==='end'?lx-bw:anchor==='middle'?lx-bw/2:lx;
 return '<g data-art="'+id+'" style="opacity:0">'+
  '<circle class="em-ring" data-art="'+id+'Ring" cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="24" fill="url(#'+ringGrad+')" opacity="0"/>'+
  '<circle class="em-ring" data-art="'+id+'Pulse" cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="12" fill="none" stroke="'+color+'" stroke-width="2.6" opacity="0"/>'+
  '<line x1="'+x.toFixed(1)+'" y1="'+y.toFixed(1)+'" x2="'+(anchor==='end'?bx+bw:anchor==='middle'?lx:bx).toFixed(1)+'" y2="'+(ly+13).toFixed(1)+'" stroke="'+color+'" stroke-width="2.2" stroke-dasharray="3 3" opacity=".88"/>'+
  '<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="7" fill="'+color+'" stroke="#ffffff" stroke-width="2.4"/>'+
  '<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="2.4" fill="#ffffff"/>'+
  '<g transform="translate('+bx.toFixed(1)+' '+ly.toFixed(1)+')">'+
  '<rect width="'+bw.toFixed(1)+'" height="26" rx="13" fill="#0f2b40" fill-opacity=".94" stroke="'+color+'" stroke-width="2"/>'+
  '<text class="em-lbl" x="'+(bw/2).toFixed(1)+'" y="17.8" text-anchor="middle" font-size="13.5" fill="#ffffff">'+label+'</text>'+
  '</g></g>';
}

function drawEgyptBase(p){
 const graticule=[24,26,28,30,32].map(lat=>{
  const y=projE(25,lat)[1].toFixed(1);
  return '<line x1="0" y1="'+y+'" x2="560" y2="'+y+'" stroke="#ffffff" stroke-opacity=".18" stroke-dasharray="4 6"/>';
 }).join('')+[25,28,31,34,37].map(lon=>{
  const x=projE(lon,30)[0].toFixed(1);
  return '<line x1="'+x+'" y1="0" x2="'+x+'" y2="300" stroke="#ffffff" stroke-opacity=".14" stroke-dasharray="4 6"/>';
 }).join('');
 const nileD=ptsToD(NILE_EGYPT,projE,false);
 const deltaD=ptsToD(DELTA_E,projE,true);
 return '<rect x="0" y="0" width="560" height="300" fill="url(#'+p+'sea)"/>'+
  '<g>'+graticule+'</g>'+
  // Neighboring landmasses (muted warm sand)
  '<path d="'+ptsToD(LIBYA_E,projE,true)+'" fill="url(#'+p+'sandSoft)" stroke="#c7ae82" stroke-width="1"/>'+
  '<path d="'+ptsToD(SUDAN_N,projE,true)+'" fill="url(#'+p+'sandSoft)" stroke="#c7ae82" stroke-width="1"/>'+
  '<path d="'+ptsToD(ARABIA_E,projE,true)+'" fill="url(#'+p+'sandSoft)" stroke="#c7ae82" stroke-width="1"/>'+
  // Egypt mainland + Sinai
  '<path d="'+ptsToD(EGYPT_LAND,projE,true)+'" fill="url(#'+p+'sand)" stroke="#b3884d" stroke-width="1.6"/>'+
  '<path d="'+ptsToD(SINAI_LAND,projE,true)+'" fill="url(#'+p+'sand)" stroke="#b3884d" stroke-width="1.6"/>'+
  // Subtle coastal shimmer on Red Sea
  '<path d="'+ptsToD([[32.5,29.8],[33.3,28.5],[33.9,27.2],[34.7,25.1],[36.1,22.8]],projE,false)+'" fill="none" stroke="#8be0f7" stroke-width="4" stroke-opacity=".35" stroke-linecap="round"/>'+
  // Nile Delta & River
  '<path d="'+deltaD+'" fill="url(#'+p+'delta)" opacity=".92"/>'+
  '<path d="'+nileD+'" fill="none" stroke="#62a84e" stroke-width="7.5" stroke-linecap="round" stroke-linejoin="round" opacity=".5"/>'+
  '<path d="'+nileD+'" fill="none" stroke="#1d85c2" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>'+
  // Clear, readable labels at 360px
  '<text class="em-sub" x="195" y="24" text-anchor="middle" font-size="13" fill="#e0f2fe" opacity=".92">MEDITERRANEAN SEA</text>'+
  '<text class="em-sub" x="392" y="218" text-anchor="middle" font-size="12.5" fill="#e0f2fe" opacity=".9" transform="rotate(54 392 218)">RED SEA</text>'+
  '<text class="em-sub" x="230" y="232" text-anchor="middle" font-size="16" fill="#7c562c" opacity=".78" letter-spacing="4">EGYPT</text>'+
  '<circle cx="'+CAIRO_E[0].toFixed(1)+'" cy="'+CAIRO_E[1].toFixed(1)+'" r="3.4" fill="#334155"/>'+
  '<text class="em-lbl" x="'+(CAIRO_E[0]-8).toFixed(1)+'" y="'+(CAIRO_E[1]+4.5).toFixed(1)+'" text-anchor="end" font-size="12.5" fill="#1e293b" stroke="#f5deb3" stroke-width="2.6">Cairo</text>'+
  compassRose(524,44);
}

// Start visible over the open Mediterranean sea; fly a long route; land clear of Cairo & the Delta.
const BIRD_START={
 f1:'translate(120px,26px) rotate(48deg)',
 f2:'translate(92px,46px) rotate(44deg)',
 f3:'translate(148px,42px) rotate(52deg)',
 d1:'translate(302px,24px) rotate(62deg)',
 d2:'translate(328px,40px) rotate(58deg)',
 d3:'translate(274px,38px) rotate(66deg)'
};
const BIRD_END={
 f1:'translate(206px,120px) rotate(48deg)',
 f2:'translate(178px,138px) rotate(44deg)',
 f3:'translate(230px,106px) rotate(52deg)',
 d1:'translate(392px,136px) rotate(62deg)',
 d2:'translate(416px,154px) rotate(58deg)',
 d3:'translate(366px,122px) rotate(66deg)'
};

function drawBirdsOverlay(){
 const routes=
  '<g data-art="birdRoutes" style="opacity:0">'+
  '<path d="M122 36 Q162 80 202 122" fill="none" stroke="#db2777" stroke-width="2.4" stroke-dasharray="6 5" stroke-linecap="round" opacity=".72"/>'+
  '<path d="M302 32 Q348 82 390 138" fill="none" stroke="#15803d" stroke-width="2.4" stroke-dasharray="6 5" stroke-linecap="round" opacity=".72"/>'+
  '</g>';
 const flamingos=
  '<g class="em-bird" data-art="f1" style="opacity:1;transform:'+BIRD_START.f1+'">'+flamingoSvg(1.12)+'</g>'+
  '<g class="em-bird" data-art="f2" style="opacity:1;transform:'+BIRD_START.f2+'">'+flamingoSvg(1.0)+'</g>'+
  '<g class="em-bird" data-art="f3" style="opacity:1;transform:'+BIRD_START.f3+'">'+flamingoSvg(0.95)+'</g>';
 const ducks=
  '<g class="em-bird" data-art="d1" style="opacity:1;transform:'+BIRD_START.d1+'">'+duckSvg(1.12)+'</g>'+
  '<g class="em-bird" data-art="d2" style="opacity:1;transform:'+BIRD_START.d2+'">'+duckSvg(1.0)+'</g>'+
  '<g class="em-bird" data-art="d3" style="opacity:1;transform:'+BIRD_START.d3+'">'+duckSvg(0.95)+'</g>';
 return routes+flamingos+ducks;
}

function drawReservesOverlay(p,places){
 const p1=String((places&&places[0])||'Ras Mohammed');
 const p2=String((places&&places[1])||'White Desert');
 // Ras Mohammed: south tip of Sinai (34.25E, 27.73N).
 const pin1=pinBadge('res1',RAS_MOHAMMED[0],RAS_MOHAMMED[1],p1,'#14b8a6',p+'glowTeal',RAS_MOHAMMED[0]+28,RAS_MOHAMMED[1]-14,'start');
 // White Desert: Western Desert near Farafra (27.97E, 27.28N).
 const pin2=pinBadge('res2',WHITE_DESERT[0],WHITE_DESERT[1],p2,'#f59e0b',p+'glowAmber',WHITE_DESERT[0]-26,WHITE_DESERT[1]-14,'end');
 return pin1+pin2;
}

function drawNileBase(p){
 const highlandsD=ptsToD(ETHIOPIA_HIGHLANDS,projN,true);
 const whiteD=ptsToD(WHITE_NILE_COORDS,projN,false);
 const deltaWideD=ptsToD([[31.24,30.04],[30.40,31.25],[31.85,31.50]],projN,true);
 // Peak triangles inside Ethiopian Highlands
 const peaks=[[36.8,12.8],[38.2,12.9],[39.1,11.6],[37.9,10.8]].map(c=>{
  const [x,y]=projN(c[0],c[1]);
  return '<path d="M'+(x-10).toFixed(1)+' '+(y+8).toFixed(1)+' L'+x.toFixed(1)+' '+(y-8).toFixed(1)+' L'+(x+10).toFixed(1)+' '+(y+8).toFixed(1)+' Z" fill="#6b5239" opacity=".82"/>'+
   '<path d="M'+(x-3.5).toFixed(1)+' '+(y-2.5).toFixed(1)+' L'+x.toFixed(1)+' '+(y-8).toFixed(1)+' L'+(x+3.5).toFixed(1)+' '+(y-2.5).toFixed(1)+' Z" fill="#e2e8f0" opacity=".78"/>';
 }).join('');
 // Staggered falling rain streaks over Ethiopian Highlands
 const rainA=[[-22,0],[-8,3],[8,1],[22,4]].map(([dx,dy])=>{
  const x=(LAKE_TANA[0]+dx).toFixed(1);
  const y=(LAKE_TANA[1]-34+dy).toFixed(1);
  return '<line x1="'+x+'" y1="'+y+'" x2="'+(+x-5).toFixed(1)+'" y2="'+(+y+16).toFixed(1)+'" stroke="#38bdf8" stroke-width="2.4" stroke-linecap="round"/>';
 }).join('');
 const rainB=[[-15,8],[-1,10],[15,7],[28,9]].map(([dx,dy])=>{
  const x=(LAKE_TANA[0]+dx).toFixed(1);
  const y=(LAKE_TANA[1]-36+dy).toFixed(1);
  return '<line x1="'+x+'" y1="'+y+'" x2="'+(+x-5).toFixed(1)+'" y2="'+(+y+16).toFixed(1)+'" stroke="#0ea5e9" stroke-width="2.4" stroke-linecap="round"/>';
 }).join('');
 return '<rect x="0" y="0" width="560" height="300" fill="url(#'+p+'sea)"/>'+
  '<path d="'+ptsToD(AFRICA_WIDE,projN,true)+'" fill="url(#'+p+'sand)" stroke="#b3884d" stroke-width="1.3"/>'+
  '<path d="'+ptsToD(SINAI_WIDE,projN,true)+'" fill="url(#'+p+'sand)" stroke="#b3884d" stroke-width="1.2"/>'+
  '<path d="'+ptsToD(LEVANT_ARABIA_WIDE,projN,true)+'" fill="url(#'+p+'sandSoft)" stroke="#c7ae82" stroke-width="1"/>'+
  // Subtle country borders
  '<path d="'+ptsToD(EGYPT_BORDER_WIDE,projN,false)+'" fill="none" stroke="#9a7242" stroke-width="1.1" stroke-dasharray="4 4" opacity=".65"/>'+
  '<path d="'+ptsToD(ETHIOPIA_OUTLINE,projN,true)+'" fill="none" stroke="#7c5d36" stroke-width="1" stroke-dasharray="3 4" opacity=".5"/>'+
  '<path d="'+ptsToD(SUDAN_SOUTH_BORDER,projN,false)+'" fill="none" stroke="#9a7242" stroke-width=".9" stroke-dasharray="3 4" opacity=".45"/>'+
  // Ethiopian Highlands relief
  '<path d="'+highlandsD+'" fill="url(#'+p+'highland)" opacity=".78"/>'+
  peaks+
  // Subtle dry riverbed guide
  '<path d="'+whiteD+'" fill="none" stroke="#7aaec9" stroke-width="1.6" stroke-dasharray="3 4" opacity=".48"/>'+
  '<path d="'+NILE_FLOW_PATH+'" fill="none" stroke="#a68a64" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" opacity=".42"/>'+
  // Animated Blue Nile -> Nile flow path (exact dash length NILE_FLOW_LEN)
  '<path data-art="nileRiver" d="'+NILE_FLOW_PATH+'" fill="none" stroke="#0284c7" stroke-width="5.2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="'+NILE_FLOW_LEN+'" stroke-dashoffset="'+NILE_FLOW_LEN+'" style="opacity:0"/>'+
  '<path data-art="nileSheen" d="'+NILE_FLOW_PATH+'" fill="none" stroke="#7dd3fc" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="'+NILE_FLOW_LEN+'" stroke-dashoffset="'+NILE_FLOW_LEN+'" style="opacity:0"/>'+
  // Lake Tana source + Delta fan fill
  '<circle data-art="lakeTana" cx="'+LAKE_TANA[0].toFixed(1)+'" cy="'+LAKE_TANA[1].toFixed(1)+'" r="6.5" fill="#0ea5e9" stroke="#e0f2fe" stroke-width="1.8" style="opacity:0"/>'+
  '<path data-art="deltaFill" d="'+deltaWideD+'" fill="url(#'+p+'delta)" style="opacity:0"/>'+
  // Rain cloud + animated falling streaks over Ethiopia
  '<g data-art="ethCloud" style="opacity:0;transform:translate(0,-14px)">'+
  '<g transform="translate('+LAKE_TANA[0].toFixed(1)+' '+(LAKE_TANA[1]-40).toFixed(1)+')">'+
  '<ellipse cx="0" cy="4" rx="28" ry="12" fill="url(#'+p+'cloudDark)"/>'+
  '<circle cx="-13" cy="-2" r="10" fill="#64748b"/>'+
  '<circle cx="2" cy="-7" r="13" fill="#475569"/>'+
  '<circle cx="16" cy="-1" r="9.5" fill="#64748b"/>'+
  '</g></g>'+
  '<g data-art="ethRain" style="opacity:0">'+
  '<g class="em-drop" data-art="ethRainA" style="opacity:0">'+rainA+'</g>'+
  '<g class="em-drop" data-art="ethRainB" style="opacity:0">'+rainB+'</g>'+
  '</g>'+
  // Clean, readable labels placed squarely over matching water/land
  '<text class="em-sub" x="210" y="18" text-anchor="middle" font-size="12" fill="#e0f2fe" opacity=".92">MEDITERRANEAN SEA</text>'+
  '<text class="em-sub" x="322.5" y="139.2" text-anchor="middle" font-size="11.5" fill="#e0f2fe" opacity=".92" transform="rotate(61.9 322.5 139.2)">RED SEA</text>'+
  '<text class="em-sub" x="220" y="92" text-anchor="middle" font-size="14" fill="#7c562c" opacity=".82" letter-spacing="2.5">EGYPT</text>'+
  '<text class="em-sub" x="224" y="196" text-anchor="middle" font-size="12" fill="#7c562c" opacity=".76" letter-spacing="1.5">SUDAN</text>'+
  '<text class="em-lbl" x="'+(LAKE_TANA[0]+18).toFixed(1)+'" y="'+(LAKE_TANA[1]+35).toFixed(1)+'" text-anchor="middle" font-size="13" fill="#ffffff" stroke="#1e293b" stroke-width="2.8">ETHIOPIA</text>'+
  '<text class="em-lbl" x="'+(CAIRO_N[0]-10).toFixed(1)+'" y="'+(CAIRO_N[1]+3).toFixed(1)+'" text-anchor="end" font-size="11.5" fill="#1e293b" stroke="#f5deb3" stroke-width="2.4">Cairo</text>'+
  '<circle cx="'+CAIRO_N[0].toFixed(1)+'" cy="'+CAIRO_N[1].toFixed(1)+'" r="2.8" fill="#1e293b"/>'+
  '<circle cx="'+ASWAN[0].toFixed(1)+'" cy="'+ASWAN[1].toFixed(1)+'" r="2.3" fill="#334155" opacity=".7"/>'+
  '<circle cx="'+KHARTOUM[0].toFixed(1)+'" cy="'+KHARTOUM[1].toFixed(1)+'" r="2.3" fill="#334155" opacity=".7"/>'+
  compassRose(524,44);
}

function applyState(L,state,set){
 const layer=set.layer||'birds';
 const isShown=state==='shown';
 setOp(L,'birdsGroup',layer==='birds'?1:0);
 setOp(L,'reservesGroup',layer==='reserves'?1:0);
 setOp(L,'nileGroup',layer==='nile'?1:0);

 if(layer==='birds'){
  setOp(L,'birdRoutes',isShown?.85:0);
  Object.keys(BIRD_END).forEach(id=>{
   setOp(L,id,1);
   setTf(L,id,isShown?BIRD_END[id]:BIRD_START[id]);
  });
 }else if(layer==='reserves'){
  ['res1','res2'].forEach(id=>{
   setOp(L,id,isShown?1:0);
   setOp(L,id+'Ring',isShown?.9:0);
   setOp(L,id+'Pulse',isShown?.75:0);
  });
 }else if(layer==='nile'){
  setOp(L,'ethCloud',isShown?1:0);
  setTf(L,'ethCloud',isShown?'translate(0,0)':'translate(0,-14px)');
  setOp(L,'ethRain',isShown?.9:0);
  setOp(L,'ethRainA',isShown?.9:0);
  setOp(L,'ethRainB',isShown?.9:0);
  setTf(L,'ethRainA','translate(0,0)');
  setTf(L,'ethRainB','translate(0,0)');
  setOp(L,'lakeTana',isShown?1:0);
  setOp(L,'nileRiver',isShown?1:0);
  setOp(L,'nileSheen',isShown?.85:0);
  setAttr(L,'nileRiver','stroke-dashoffset',isShown?'0':String(NILE_FLOW_LEN));
  setAttr(L,'nileSheen','stroke-dashoffset',isShown?'0':String(NILE_FLOW_LEN));
  setOp(L,'deltaFill',isShown?.92:0);
 }
}

function moveFly(L){
 const ms=4800;
 const ids=['f1','f2','f3','d1','d2','d3'];
 const play=ids.map((id,idx)=>{
  const start=idx*.04;
  const end=Math.min(.94,.72+idx*.04);
  return key(L,id,timed([
   [0,{opacity:1,transform:BIRD_START[id]}],
   [start,{opacity:1,transform:BIRD_START[id]}],
   [end,{opacity:1,transform:BIRD_END[id]}],
   [1,{opacity:1,transform:BIRD_END[id]}]
  ]),0,ms);
 });
 play.push(key(L,'birdRoutes',timed([
  [0,{opacity:0}],[.12,{opacity:.3}],[.78,{opacity:.85}],[1,{opacity:.85}]
 ]),0,ms));
 return {ms,play:filterKeys(play)};
}

function moveLight(L){
 const ms=3200;
 const play=[
  key(L,'res1',timed([[0,{opacity:0}],[.05,{opacity:1}],[1,{opacity:1}]]),0,ms),
  key(L,'res1Ring',timed([[0,{opacity:0,transform:'scale(.4)'}],[.25,{opacity:.95,transform:'scale(1.25)'}],[.48,{opacity:.9,transform:'scale(1)'}],[1,{opacity:.9,transform:'scale(1)'}]]),0,ms),
  key(L,'res1Pulse',timed([[0,{opacity:0,transform:'scale(.5)'}],[.30,{opacity:.95,transform:'scale(1.4)'}],[.52,{opacity:.75,transform:'scale(1)'}],[1,{opacity:.75,transform:'scale(1)'}]]),0,ms),
  key(L,'res2',timed([[0,{opacity:0}],[.48,{opacity:0}],[.55,{opacity:1}],[1,{opacity:1}]]),0,ms),
  key(L,'res2Ring',timed([[0,{opacity:0,transform:'scale(.4)'}],[.48,{opacity:0,transform:'scale(.4)'}],[.72,{opacity:.95,transform:'scale(1.25)'}],[.95,{opacity:.9,transform:'scale(1)'}],[1,{opacity:.9,transform:'scale(1)'}]]),0,ms),
  key(L,'res2Pulse',timed([[0,{opacity:0,transform:'scale(.5)'}],[.48,{opacity:0,transform:'scale(.5)'}],[.76,{opacity:.95,transform:'scale(1.4)'}],[.96,{opacity:.75,transform:'scale(1)'}],[1,{opacity:.75,transform:'scale(1)'}]]),0,ms)
 ];
 return {ms,play:filterKeys(play)};
}

// Helper for repeated downward rain fall cycles inside [s, e] fraction of ms.
function rainCycleFrames(s,e,cycles,dx,dy,offset){
 const f=[[0,{opacity:0,transform:'translate(0px,0px)'}]];
 const step=(e-s)/cycles;
 for(let i=0;i<cycles;i++){
  const a=s+i*step+(offset?step*.5:0);
  const b=a+step*.82;
  if(a>=e)break;
  const end=Math.min(e,b);
  f.push([a,{opacity:0,transform:'translate(0px,0px)'}]);
  f.push([Math.min(end,a+(end-a)*.2),{opacity:.95,transform:'translate('+(dx*.2).toFixed(1)+'px,'+(dy*.2).toFixed(1)+'px)'}]);
  f.push([end,{opacity:0,transform:'translate('+dx+'px,'+dy+'px)'}]);
 }
 f.push([1,{opacity:.9,transform:'translate(0px,0px)'}]);
 return timed(f);
}

function moveFlow(L){
 const ms=5200;
 const play=[
  key(L,'ethCloud',timed([[0,{opacity:0,transform:'translate(0,-14px)'}],[.16,{opacity:1,transform:'translate(0,0)'}],[1,{opacity:1,transform:'translate(0,0)'}]]),0,ms),
  key(L,'ethRain',timed([[0,{opacity:0}],[.14,{opacity:0}],[.20,{opacity:1}],[1,{opacity:1}]]),0,ms),
  key(L,'ethRainA',rainCycleFrames(.16,.96,4,-6,26,false),0,ms),
  key(L,'ethRainB',rainCycleFrames(.16,.96,4,-6,26,true),0,ms),
  key(L,'lakeTana',timed([[0,{opacity:0}],[.22,{opacity:0}],[.32,{opacity:1}],[1,{opacity:1}]]),0,ms),
  key(L,'nileRiver',timed([[0,{opacity:0,strokeDashoffset:NILE_FLOW_LEN}],[.24,{opacity:1,strokeDashoffset:NILE_FLOW_LEN}],[.88,{opacity:1,strokeDashoffset:0}],[1,{opacity:1,strokeDashoffset:0}]]),0,ms),
  key(L,'nileSheen',timed([[0,{opacity:0,strokeDashoffset:NILE_FLOW_LEN}],[.28,{opacity:.85,strokeDashoffset:NILE_FLOW_LEN}],[.92,{opacity:.85,strokeDashoffset:0}],[1,{opacity:.85,strokeDashoffset:0}]]),0,ms),
  key(L,'deltaFill',timed([[0,{opacity:0}],[.82,{opacity:0}],[.96,{opacity:.92}],[1,{opacity:.92}]]),0,ms)
 ];
 return {ms,play:filterKeys(play)};
}

function buildMap(p,set,shown){
 const layer=set.layer||'birds';
 const base=layer==='nile'?drawNileBase(p):drawEgyptBase(p);
 const overlay=layer==='birds'?drawBirdsOverlay():layer==='reserves'?drawReservesOverlay(p,set.places):'';
 // Wrap entire SVG contents in <g stroke="none"> so the game engine's 3.5px outline does not bleed onto text or shapes.
 let body='<g stroke="none"><g clip-path="url(#'+p+'stage)">'+base+
  '<g data-art="birdsGroup" style="opacity:'+(layer==='birds'?1:0)+'">'+(layer==='birds'?overlay:'')+'</g>'+
  '<g data-art="reservesGroup" style="opacity:'+(layer==='reserves'?1:0)+'">'+(layer==='reserves'?overlay:'')+'</g>'+
  '<g data-art="nileGroup" style="opacity:'+(layer==='nile'?1:0)+'"></g>'+
  '</g></g>';
 if(shown){
  if(layer==='birds'){
   body=body.replace('data-art="birdRoutes" style="opacity:0"','data-art="birdRoutes" style="opacity:.85"');
   Object.keys(BIRD_END).forEach(id=>{
    body=body.replace('data-art="'+id+'" style="opacity:1;transform:'+BIRD_START[id]+'"','data-art="'+id+'" style="opacity:1;transform:'+BIRD_END[id]+'"');
   });
  }else if(layer==='reserves'){
   ['res1','res2'].forEach(id=>{
    body=body
     .replace('data-art="'+id+'" style="opacity:0"','data-art="'+id+'" style="opacity:1"')
     .replace('data-art="'+id+'Ring" cx=','data-art="'+id+'Ring" style="opacity:.9" cx=')
     .replace('data-art="'+id+'Pulse" cx=','data-art="'+id+'Pulse" style="opacity:.75" cx=');
   });
  }else if(layer==='nile'){
   body=body
    .replace('data-art="ethCloud" style="opacity:0;transform:translate(0,-14px)"','data-art="ethCloud" style="opacity:1;transform:translate(0,0)"')
    .replace('data-art="ethRain" style="opacity:0"','data-art="ethRain" style="opacity:.9"')
    .replace('data-art="ethRainA" style="opacity:0"','data-art="ethRainA" style="opacity:.9"')
    .replace('data-art="ethRainB" style="opacity:0"','data-art="ethRainB" style="opacity:.9"')
    .replace('data-art="lakeTana" cx=','data-art="lakeTana" style="opacity:1" cx=')
    .replace('stroke-dashoffset="'+NILE_FLOW_LEN+'" style="opacity:0"','stroke-dashoffset="0" style="opacity:1"')
    .replace('stroke-dashoffset="'+NILE_FLOW_LEN+'" style="opacity:0"','stroke-dashoffset="0" style="opacity:.85"')
    .replace('data-art="deltaFill" d=','data-art="deltaFill" style="opacity:.92" d=');
  }
 }
 return defs(p)+body;
}

scene('egypt-map',{
 set:{layer:'birds',places:['Ras Mohammed','White Desert']},
 things:[],
 draw:(L,set)=>L.full(buildMap(P,set,false)),
 states:{
  plain:(L,set)=>applyState(L,'plain',set),
  shown:(L,set)=>applyState(L,'shown',set)
 },
 moves:{
  fly:{from:'plain',to:'shown',ms:4800,play:L=>moveFly(L).play},
  light:{from:'plain',to:'shown',ms:3200,play:L=>moveLight(L).play},
  flow:{from:'plain',to:'shown',ms:5200,play:L=>moveFlow(L).play}
 },
 cover:set=>svgWrap('0 0 560 300',buildMap(P+'c-',set||{layer:'birds',places:['Ras Mohammed','White Desert']},true))
});
})();
