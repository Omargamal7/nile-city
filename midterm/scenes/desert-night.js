// Desert night: sunset dry plant -> cold night -> early morning dew drops & small animal drinking.
// Pure SVG + Web Animations; zero external assets.
;(()=>{
const P='dn-';
const svgWrap=(vb,body)=>`<svg viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${body}</svg>`;

// Each dew drop is anchored at its exact leaf contact point (ax, ay) with full scale s.
// Drop 5 (lower right leaf tip) is the single drinking target that shrinks on animal sip.
const DROPS=[
 {id:'drop0',ax:200,ay:118.6,s:0.92,t0:0.42,t1:0.65},
 {id:'drop1',ax:256,ay:123.0,s:0.88,t0:0.44,t1:0.67},
 {id:'drop2',ax:158,ay:177.2,s:0.85,t0:0.43,t1:0.66},
 {id:'drop3',ax:295,ay:173.1,s:0.86,t0:0.45,t1:0.68},
 {id:'drop4',ax:146,ay:217.6,s:0.92,t0:0.44,t1:0.67},
 {id:'drop5',ax:312,ay:216.8,s:1.02,t0:0.42,t1:0.66,sipS:0.46},
 {id:'drop6',ax:246,ay:160.2,s:0.72,t0:0.46,t1:0.68},
 {id:'drop7',ax:208,ay:164.2,s:0.72,t0:0.45,t1:0.68}
];

function defs(p){
 return '<defs>'+
  '<clipPath id="'+p+'stage"><rect x="0" y="0" width="560" height="300"/></clipPath>'+
  '<linearGradient id="'+p+'skyEve" x1="0" y1="0" x2="0" y2="1">'+
   '<stop offset="0%" stop-color="#f97316"/><stop offset="48%" stop-color="#fb923c"/><stop offset="100%" stop-color="#fde68a"/>'+
  '</linearGradient>'+
  '<linearGradient id="'+p+'skyNight" x1="0" y1="0" x2="0" y2="1">'+
   '<stop offset="0%" stop-color="#0f172a"/><stop offset="55%" stop-color="#1e293b"/><stop offset="100%" stop-color="#334155"/>'+
  '</linearGradient>'+
  '<linearGradient id="'+p+'skyDawn" x1="0" y1="0" x2="0" y2="1">'+
   '<stop offset="0%" stop-color="#60a5fa"/><stop offset="52%" stop-color="#bae6fd"/><stop offset="100%" stop-color="#fef3c7"/>'+
  '</linearGradient>'+
  '<linearGradient id="'+p+'duneEve" x1="0" y1="0" x2="0" y2="1">'+
   '<stop offset="0%" stop-color="#e59b4c"/><stop offset="100%" stop-color="#b46927"/>'+
  '</linearGradient>'+
  '<linearGradient id="'+p+'duneNight" x1="0" y1="0" x2="0" y2="1">'+
   '<stop offset="0%" stop-color="#475569"/><stop offset="100%" stop-color="#1e293b"/>'+
  '</linearGradient>'+
  '<linearGradient id="'+p+'duneDawn" x1="0" y1="0" x2="0" y2="1">'+
   '<stop offset="0%" stop-color="#e2c08d"/><stop offset="100%" stop-color="#c2945a"/>'+
  '</linearGradient>'+
  '<linearGradient id="'+p+'leafGrad" x1="0" y1="0" x2="0" y2="1">'+
   '<stop offset="0%" stop-color="#4d7c0f"/><stop offset="100%" stop-color="#365314"/>'+
  '</linearGradient>'+
  '<radialGradient id="'+p+'dropGrad" cx="35%" cy="30%" r="70%">'+
   '<stop offset="0%" stop-color="#ffffff"/><stop offset="45%" stop-color="#bae6fd"/><stop offset="100%" stop-color="#0284c7"/>'+
  '</radialGradient>'+
 '</defs>';
}

function desertPlantArt(p){
 return '<g stroke="none">'+
  // Ground shadow
  '<ellipse cx="225" cy="252" rx="74" ry="12" fill="#3f2b14" opacity=".24"/>'+
  // Woody stem base
  '<path d="M220 250 Q222 222 226 196" fill="none" stroke="#5c4028" stroke-width="7" stroke-linecap="round"/>'+
  // Back leaves
  '<path d="M224 224 Q188 188 158 176 Q178 206 218 232 Z" fill="#3f6212" stroke="#1a2e05" stroke-width="1.5"/>'+
  '<path d="M226 220 Q264 180 296 172 Q272 204 230 228 Z" fill="#3f6212" stroke="#1a2e05" stroke-width="1.5"/>'+
  // Mid tall leaves
  '<path d="M224 214 Q202 154 200 118 Q224 148 230 212 Z" fill="url(#'+p+'leafGrad)" stroke="#1a2e05" stroke-width="1.6"/>'+
  '<path d="M226 214 Q248 154 256 122 Q248 164 230 216 Z" fill="url(#'+p+'leafGrad)" stroke="#1a2e05" stroke-width="1.6"/>'+
  // Front arching leaves (right lower leaf is where the small animal drinks)
  '<path d="M222 232 Q178 214 142 218 Q174 236 220 242 Z" fill="#65a30d" stroke="#1a2e05" stroke-width="1.5"/>'+
  '<path d="M226 232 Q272 212 314 218 Q276 238 228 242 Z" fill="#65a30d" stroke="#1a2e05" stroke-width="1.5"/>'+
  // Subtle midrib veins
  '<path d="M222 210 Q209 162 204 128 M227 210 Q242 164 252 132 M224 235 Q268 222 306 219 M221 235 Q182 224 149 219" fill="none" stroke="#bef264" stroke-width="1.3" opacity=".55" stroke-linecap="round"/>'+
 '</g>';
}

// Local droplet shape has its leaf-attachment tip strictly at (0, 0) so local scale()
// expands/shrinks directly at the fixed leaf contact point without any drift.
function dropShape(p){
 return `<path d="M0 0 C4 6 6 10 6 13 A6 6 0 1 1 -6 13 C-6 10 -4 6 0 0 Z" fill="url(#${p}dropGrad)" stroke="#0369a1" stroke-width="1.1"/>`+
  `<circle cx="-1.8" cy="11.2" r="1.6" fill="#ffffff" opacity=".85"/>`;
}

function dewDropsArt(p,forCover=false){
 return '<g data-art="dewDrops" stroke="none">'+
  DROPS.map(d=>{
   if(forCover){
    const cs=d.sipS||d.s;
    return `<g transform="translate(${d.ax},${d.ay}) scale(${cs})">${dropShape(p)}</g>`;
   }
   return `<g data-anchor="${d.id}" transform="translate(${d.ax},${d.ay})">`+
    `<g data-art="${d.id}" class="dn-anim" style="transform-box:view-box;transform-origin:0px 0px;transform:scale(0.18)" opacity="0">`+
     dropShape(p)+
    '</g></g>';
  }).join('')+
  (forCover?'':
   '<g transform="translate(312,229)">'+
    '<circle data-art="sipRing" class="dn-anim" cx="0" cy="0" r="8" fill="none" stroke="#e0f2fe" stroke-width="2" style="transform-box:view-box;transform-origin:0px 0px;transform:scale(0.4)" opacity="0"/>'+
   '</g>')+
 '</g>';
}

function vaporDotsArt(){
 const pts=[[166,144],[186,112],[226,102],[268,112],[298,144],[322,190],[140,192],[238,148]];
 return '<g stroke="none">'+
  pts.map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${3.2+(i%2)*0.9}" fill="#e0f2fe" stroke="#7dd3fc" stroke-width="1" opacity=".78"/>`).join('')+
 '</g>';
}

// Small desert jerboa (biologically authentic Egyptian desert small mammal drinking morning dew)
function jerboaArt(){
 return '<g stroke="none">'+
  // Shadow
  '<ellipse cx="6" cy="26" rx="28" ry="6" fill="#3f2b14" opacity=".24"/>'+
  // Long tufted tail curving behind
  '<path d="M26 14 Q52 10 66 22 Q74 28 84 22" fill="none" stroke="#c2955d" stroke-width="3.2" stroke-linecap="round"/>'+
  '<ellipse cx="86" cy="21" rx="7" ry="4" fill="#fef3c7" stroke="#78350f" stroke-width="1.2"/>'+
  '<circle cx="89" cy="21" r="2.6" fill="#1e293b"/>'+
  // Back hind leg
  '<path d="M12 16 Q20 22 10 25 L-2 25" fill="none" stroke="#b4834b" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>'+
  // Rounded sandy body
  '<ellipse cx="8" cy="10" rx="22" ry="14" fill="#e5ba82" stroke="#78350f" stroke-width="1.6"/>'+
  // Cream belly
  '<ellipse cx="2" cy="14" rx="14" ry="7" fill="#fef3c7" opacity=".82"/>'+
  // Front hind leg
  '<path d="M16 14 Q24 21 14 25 L2 25" fill="none" stroke="#d4a36a" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/>'+
  // Head leaning left toward the dew drop
  '<ellipse cx="-14" cy="2" rx="13" ry="10.5" fill="#e5ba82" stroke="#78350f" stroke-width="1.6"/>'+
  // Large desert ears
  '<ellipse cx="-6" cy="-12" rx="5.5" ry="12" transform="rotate(14 -6 -12)" fill="#e5ba82" stroke="#78350f" stroke-width="1.5"/>'+
  '<ellipse cx="-6" cy="-12" rx="3" ry="8.5" transform="rotate(14 -6 -12)" fill="#fca5a5" opacity=".75"/>'+
  '<ellipse cx="-15" cy="-11" rx="5" ry="11" transform="rotate(-8 -15 -11)" fill="#d4a36a" stroke="#78350f" stroke-width="1.4"/>'+
  '<ellipse cx="-15" cy="-11" rx="2.6" ry="7.5" transform="rotate(-8 -15 -11)" fill="#fca5a5" opacity=".72"/>'+
  // Eye & pink nose
  '<circle cx="-18" cy="0" r="2.7" fill="#0f172a"/>'+
  '<circle cx="-18.8" cy="-0.8" r="0.9" fill="#ffffff"/>'+
  '<circle cx="-26.5" cy="3.5" r="2" fill="#f472b6"/>'+
  // Tiny front paws reaching up toward the leaf drop
  '<path d="M-10 10 L-20 7 M-8 13 L-18 11" fill="none" stroke="#92400e" stroke-width="2.2" stroke-linecap="round"/>'+
  // Whiskers
  '<path d="M-24 2 L-32 -1 M-24 5 L-32 6" fill="none" stroke="#78350f" stroke-width="1" opacity=".7"/>'+
 '</g>';
}

function buildScene(p){
 const stars=[[64,46,2.1],[118,34,1.7],[176,58,2.2],[242,32,1.8],[318,48,2.3],[384,36,1.9],[432,62,2.0],[504,44,1.8],[146,84,1.6],[352,78,1.7]];
 return svgWrap('0 0 560 300',defs(p)+
  '<g stroke="none"><g clip-path="url(#'+p+'stage)">'+
   // Sky layers
   '<rect data-art="skyEve" class="dn-anim" x="0" y="0" width="560" height="300" fill="url(#'+p+'skyEve)"/>'+
   '<rect data-art="skyNight" class="dn-anim" x="0" y="0" width="560" height="300" fill="url(#'+p+'skyNight)" opacity="0"/>'+
   '<rect data-art="skyDawn" class="dn-anim" x="0" y="0" width="560" height="300" fill="url(#'+p+'skyDawn)" opacity="0"/>'+
   // Setting sun (evening)
   '<g data-art="sunEve" class="dn-anim" style="transform:translate(0px,0px)">'+
    '<circle cx="430" cy="148" r="36" fill="#fef08a" opacity=".32"/>'+
    '<circle cx="430" cy="148" r="23" fill="#fde047" stroke="#f59e0b" stroke-width="2"/>'+
   '</g>'+
   // Night stars & crescent moon
   '<g data-art="nightSky" class="dn-anim" opacity="0">'+
    stars.map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#fef9c3"/>`).join('')+
    '<path d="M466 44 A18 18 0 1 0 486 68 A14 14 0 1 1 466 44 Z" fill="#fef08a"/>'+
   '</g>'+
   // Soft dawn horizon glow
   '<ellipse data-art="dawnGlow" class="dn-anim" cx="110" cy="164" rx="140" ry="44" fill="#fde68a" opacity="0"/>'+
   // Distant desert dunes (3 tone layers for smooth time-of-day shift)
   '<g data-art="dunesEve" class="dn-anim">'+
    '<path d="M0 166 Q120 134 250 158 Q390 130 560 154 L560 300 L0 300 Z" fill="#d97706" opacity=".55"/>'+
    '<path d="M0 186 Q150 162 320 184 Q450 172 560 186 L560 300 L0 300 Z" fill="url(#'+p+'duneEve)"/>'+
   '</g>'+
   '<g data-art="dunesNight" class="dn-anim" opacity="0">'+
    '<path d="M0 166 Q120 134 250 158 Q390 130 560 154 L560 300 L0 300 Z" fill="#334155"/>'+
    '<path d="M0 186 Q150 162 320 184 Q450 172 560 186 L560 300 L0 300 Z" fill="url(#'+p+'duneNight)"/>'+
   '</g>'+
   '<g data-art="dunesDawn" class="dn-anim" opacity="0">'+
    '<path d="M0 166 Q120 134 250 158 Q390 130 560 154 L560 300 L0 300 Z" fill="#d4a36a" opacity=".7"/>'+
    '<path d="M0 186 Q150 162 320 184 Q450 172 560 186 L560 300 L0 300 Z" fill="url(#'+p+'duneDawn)"/>'+
   '</g>'+
   // Foreground sand ripples
   '<path d="M40 272 Q160 264 290 274 Q420 268 530 276" fill="none" stroke="#92400e" stroke-width="2" opacity=".22"/>'+
   // Desert plant
   desertPlantArt(p)+
   // Faint translucent vapor dots (only briefly visible as night cools)
   '<g data-art="vaporDots" class="dn-anim" opacity="0">'+vaporDotsArt()+'</g>'+
   // Morning dew drops anchored individually at each leaf contact point
   dewDropsArt(p,false)+
   // Small desert animal approaching to drink dew from lower right leaf
   '<g data-art="animal" class="dn-anim" style="transform:translate(520px,228px)" opacity="0">'+
    jerboaArt()+
   '</g>'+
   // Top-left Time Pill (>= 22 SVG units -> >= 13.2 CSS px at 360px)
   '<g data-art="timePill">'+
    '<rect data-art="timeBg" x="14" y="12" width="164" height="36" rx="10" fill="#fffbeb" stroke="#d97706" stroke-width="2"/>'+
    '<text data-art="timeTxt" class="dn-lbl" x="96" y="37" text-anchor="middle" font-size="22" fill="#92400e">EVENING</text>'+
   '</g>'+
   // Top-right Temperature Pill (qualitative, no invented degree numbers)
   '<g data-art="tempPill">'+
    '<rect data-art="tempBg" x="434" y="12" width="112" height="36" rx="10" fill="#fff1f2" stroke="#ea580c" stroke-width="2"/>'+
    '<text data-art="tempTxt" class="dn-lbl" x="490" y="37" text-anchor="middle" font-size="22" fill="#9a3412">WARM</text>'+
   '</g>'+
  '</g></g>');
}

function getEl(L,name){return L&&L.one?L.one('[data-art="'+name+'"]'):(L&&L.stage?L.stage.querySelector('[data-art="'+name+'"]'):null);}
function setOp(L,name,v){const e=getEl(L,name);if(e)e.style.opacity=String(v);}
function setTr(L,name,v){const e=getEl(L,name);if(e)e.style.transform=v;}
function setPill(L,bg,txt,text,fill,stroke,color){
 const b=getEl(L,bg),t=getEl(L,txt);
 if(b){b.setAttribute('fill',fill);b.setAttribute('stroke',stroke);}
 if(t){t.textContent=text;t.setAttribute('fill',color);}
}

function applyState(L,state){
 const isDew=state==='dew';
 setOp(L,'skyEve',isDew?0:1);
 setOp(L,'skyNight',0);
 setOp(L,'skyDawn',isDew?1:0);
 setOp(L,'sunEve',isDew?0:1);
 setTr(L,'sunEve',isDew?'translate(0px,56px)':'translate(0px,0px)');
 setOp(L,'nightSky',0);
 setOp(L,'dawnGlow',isDew?0.65:0);
 setOp(L,'dunesEve',isDew?0:1);
 setOp(L,'dunesNight',0);
 setOp(L,'dunesDawn',isDew?1:0);
 setOp(L,'vaporDots',0);
 for(const d of DROPS){
  const endS=d.sipS||d.s;
  setOp(L,d.id,isDew?(d.sipS?0.92:1):0);
  setTr(L,d.id,isDew?`scale(${endS})`:'scale(0.18)');
 }
 setOp(L,'sipRing',0);
 setTr(L,'sipRing','scale(0.4)');
 setOp(L,'animal',isDew?1:0);
 setTr(L,'animal',isDew?'translate(342px,228px)':'translate(520px,228px)');
 if(isDew){
  setPill(L,'timeBg','timeTxt','MORNING','#f0f9ff','#0284c7','#075985');
  setPill(L,'tempBg','tempTxt','COOL','#f0f9ff','#0284c7','#075985');
 }else{
  setPill(L,'timeBg','timeTxt','EVENING','#fffbeb','#d97706','#92400e');
  setPill(L,'tempBg','tempTxt','WARM','#fff1f2','#ea580c','#9a3412');
 }
}

function key(L,name,frames,start,end){
 const el=getEl(L,name);
 return el?[el,frames,start,end]:null;
}

function moveNight(L){
 const ms=4800;
 const dropTracks=DROPS.map(d=>{
  if(d.sipS){
   // Target drop condenses in place at its leaf tip, then shrinks on nose contact and stays reduced
   return key(L,d.id,[
    {offset:0,opacity:0,transform:'scale(0.18)'},
    {offset:d.t0,opacity:0,transform:'scale(0.18)'},
    {offset:d.t1,opacity:1,transform:`scale(${d.s})`},
    {offset:0.88,opacity:1,transform:`scale(${d.s})`},
    {offset:0.95,opacity:0.92,transform:`scale(${d.sipS})`},
    {offset:1,opacity:0.92,transform:`scale(${d.sipS})`}
   ],0,ms);
  }
  return key(L,d.id,[
   {offset:0,opacity:0,transform:'scale(0.18)'},
   {offset:d.t0,opacity:0,transform:'scale(0.18)'},
   {offset:d.t1,opacity:1,transform:`scale(${d.s})`},
   {offset:1,opacity:1,transform:`scale(${d.s})`}
  ],0,ms);
 });
 const play=[
  key(L,'skyEve',[{offset:0,opacity:1},{offset:0.28,opacity:0},{offset:1,opacity:0}],0,ms),
  key(L,'skyNight',[{offset:0,opacity:0},{offset:0.28,opacity:1},{offset:0.68,opacity:1},{offset:0.88,opacity:0},{offset:1,opacity:0}],0,ms),
  key(L,'skyDawn',[{offset:0,opacity:0},{offset:0.66,opacity:0},{offset:0.88,opacity:1},{offset:1,opacity:1}],0,ms),
  key(L,'sunEve',[{offset:0,opacity:1,transform:'translate(0px,0px)'},{offset:0.26,opacity:0,transform:'translate(0px,56px)'},{offset:1,opacity:0,transform:'translate(0px,56px)'}],0,ms),
  key(L,'nightSky',[{offset:0,opacity:0},{offset:0.22,opacity:0},{offset:0.34,opacity:1},{offset:0.66,opacity:1},{offset:0.84,opacity:0},{offset:1,opacity:0}],0,ms),
  key(L,'dawnGlow',[{offset:0,opacity:0},{offset:0.68,opacity:0},{offset:0.88,opacity:0.65},{offset:1,opacity:0.65}],0,ms),
  key(L,'dunesEve',[{offset:0,opacity:1},{offset:0.28,opacity:0},{offset:1,opacity:0}],0,ms),
  key(L,'dunesNight',[{offset:0,opacity:0},{offset:0.28,opacity:1},{offset:0.68,opacity:1},{offset:0.88,opacity:0},{offset:1,opacity:0}],0,ms),
  key(L,'dunesDawn',[{offset:0,opacity:0},{offset:0.66,opacity:0},{offset:0.88,opacity:1},{offset:1,opacity:1}],0,ms),
  // Subtle invisible-vapor picture fading gently in and out during cold night condensation
  key(L,'vaporDots',[{offset:0,opacity:0},{offset:0.38,opacity:0},{offset:0.50,opacity:0.62},{offset:0.64,opacity:0.55},{offset:0.76,opacity:0},{offset:1,opacity:0}],0,ms),
  // Each dew drop condenses locally at its fixed leaf anchor point
  ...dropTracks,
  // Subtle water ripple ring on sip contact at drop5
  key(L,'sipRing',[
   {offset:0,opacity:0,transform:'scale(0.4)'},
   {offset:0.88,opacity:0,transform:'scale(0.4)'},
   {offset:0.91,opacity:0.75,transform:'scale(0.95)'},
   {offset:0.96,opacity:0,transform:'scale(1.5)'},
   {offset:1,opacity:0,transform:'scale(0.4)'}
  ],0,ms),
  // Small desert animal hops in at early morning, leans in to sip drop5, then settles
  key(L,'animal',[
   {offset:0,opacity:0,transform:'translate(520px,228px)'},
   {offset:0.68,opacity:0,transform:'translate(520px,228px)'},
   {offset:0.73,opacity:1,transform:'translate(476px,220px)'},
   {offset:0.79,opacity:1,transform:'translate(422px,228px)'},
   {offset:0.83,opacity:1,transform:'translate(380px,221px)'},
   {offset:0.87,opacity:1,transform:'translate(345px,228px)'},
   {offset:0.90,opacity:1,transform:'translate(339px,226.5px)'},
   {offset:0.94,opacity:1,transform:'translate(339.5px,227px)'},
   {offset:0.97,opacity:1,transform:'translate(342px,228px)'},
   {offset:1,opacity:1,transform:'translate(342px,228px)'}
  ],0,ms)
 ].filter(Boolean);
 const cues=[
  [0,()=>{
   setPill(L,'timeBg','timeTxt','EVENING','#fffbeb','#d97706','#92400e');
   setPill(L,'tempBg','tempTxt','WARM','#fff1f2','#ea580c','#9a3412');
  }],
  [Math.round(ms*0.28),()=>{
   setPill(L,'timeBg','timeTxt','COLD NIGHT','#1e293b','#60a5fa','#e0f2fe');
   setPill(L,'tempBg','tempTxt','COLD','#1e293b','#38bdf8','#bae6fd');
  }],
  [Math.round(ms*0.74),()=>{
   setPill(L,'timeBg','timeTxt','MORNING','#f0f9ff','#0284c7','#075985');
   setPill(L,'tempBg','tempTxt','COOL','#f0f9ff','#0284c7','#075985');
  }]
 ];
 return {ms,play,cues};
}

scene('desert-night',{
 set:{},
 things:[],
 draw:(L)=>L.full(buildScene(P)),
 states:{
  evening:(L)=>applyState(L,'evening'),
  dew:(L)=>applyState(L,'dew')
 },
 moves:{
  night:{from:'evening',to:'dew',ms:4800,play:(L)=>moveNight(L).play,cues:(L)=>moveNight(L).cues}
 },
 cover:()=>{
  const p=P+'c-';
  return svgWrap('0 0 560 300',defs(p)+'<g stroke="none"><g clip-path="url(#'+p+'stage)">'+
   '<rect x="0" y="0" width="560" height="300" fill="url(#'+p+'skyDawn)"/>'+
   '<ellipse cx="110" cy="164" rx="140" ry="44" fill="#fde68a" opacity=".6"/>'+
   '<path d="M0 166 Q120 134 250 158 Q390 130 560 154 L560 300 L0 300 Z" fill="#d4a36a" opacity=".7"/>'+
   '<path d="M0 186 Q150 162 320 184 Q450 172 560 186 L560 300 L0 300 Z" fill="url(#'+p+'duneDawn)"/>'+
   desertPlantArt(p)+
   dewDropsArt(p,true)+
   '<g transform="translate(342,228)">'+jerboaArt()+'</g>'+
  '</g></g>');
 }
});
})();
