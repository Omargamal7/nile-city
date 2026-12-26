// Lizard year scene: summer-to-winter behavior, hibernation burrow cutaway, hunting, and slow energy use.
// Teaches S2-2 (M23, M25 · A13–16):
//   - Warm-blooded vs cold-blooded seasonal activity: lizards, snakes, frogs warm up in summer to hunt,
//     then slow down and hide underground in winter to save energy (hibernation).
//   - Never implies the animal is dead or flew away: resting underground posture is calm, intact, and alive.
//   - Neutral `empty` state shows winter rocks and closed soil with NO hint of where the animal is.
// All helpers stay local to this file; no sentences, no right answers, no network calls, no endless timers.
;(function(){
const K=scienceKit,P='lizard-year-';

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

const ANIMALS=new Set(['lizard','snake','frog']);
function normSet(raw){
 const s=raw||{};
 const animal=ANIMALS.has(s.animal)?s.animal:'lizard';
 return {animal};
}

function defs(p){
 return '<defs>'+
  '<clipPath id="'+p+'stage"><rect x="0" y="0" width="560" height="300"/></clipPath>'+
  '<linearGradient id="'+p+'skySum" x1="0" y1="0" x2="0" y2="1">'+
   '<stop offset="0%" stop-color="#3898e2"/><stop offset="56%" stop-color="#9ad4f7"/><stop offset="100%" stop-color="#fff0c2"/>'+
  '</linearGradient>'+
  '<linearGradient id="'+p+'skyWin" x1="0" y1="0" x2="0" y2="1">'+
   '<stop offset="0%" stop-color="#5d7691"/><stop offset="58%" stop-color="#96afc4"/><stop offset="100%" stop-color="#d8e4ee"/>'+
  '</linearGradient>'+
  '<radialGradient id="'+p+'sunHalo" cx="50%" cy="50%" r="50%">'+
   '<stop offset="0%" stop-color="#fff7b8" stop-opacity=".95"/><stop offset="55%" stop-color="#fde047" stop-opacity=".42"/><stop offset="100%" stop-color="#fde047" stop-opacity="0"/>'+
  '</radialGradient>'+
  '<radialGradient id="'+p+'warmAura" cx="50%" cy="50%" r="50%">'+
   '<stop offset="0%" stop-color="#fb923c" stop-opacity=".42"/><stop offset="65%" stop-color="#fbbf24" stop-opacity=".18"/><stop offset="100%" stop-color="#fbbf24" stop-opacity="0"/>'+
  '</radialGradient>'+
  '<linearGradient id="'+p+'groundSum" x1="0" y1="0" x2="0" y2="1">'+
   '<stop offset="0%" stop-color="#e3b66f"/><stop offset="45%" stop-color="#c9934c"/><stop offset="100%" stop-color="#9a6830"/>'+
  '</linearGradient>'+
  '<linearGradient id="'+p+'groundWin" x1="0" y1="0" x2="0" y2="1">'+
   '<stop offset="0%" stop-color="#b8aa98"/><stop offset="48%" stop-color="#8f8172"/><stop offset="100%" stop-color="#695c50"/>'+
  '</linearGradient>'+
  '<linearGradient id="'+p+'soilCut" x1="0" y1="0" x2="0" y2="1">'+
   '<stop offset="0%" stop-color="#7c5434"/><stop offset="45%" stop-color="#5d3c23"/><stop offset="100%" stop-color="#422916"/>'+
  '</linearGradient>'+
  '<radialGradient id="'+p+'burrowCav" cx="50%" cy="46%" r="54%">'+
   '<stop offset="0%" stop-color="#3e2719"/><stop offset="72%" stop-color="#2a190f"/><stop offset="100%" stop-color="#1f120b"/>'+
  '</radialGradient>'+
  '<linearGradient id="'+p+'rockSum" x1="0" y1="0" x2="0" y2="1">'+
   '<stop offset="0%" stop-color="#e5c89e"/><stop offset="55%" stop-color="#b99364"/><stop offset="100%" stop-color="#8a6842"/>'+
  '</linearGradient>'+
  '<linearGradient id="'+p+'rockWin" x1="0" y1="0" x2="0" y2="1">'+
   '<stop offset="0%" stop-color="#b8c0c8"/><stop offset="55%" stop-color="#8d969f"/><stop offset="100%" stop-color="#636c75"/>'+
  '</linearGradient>'+
  '<linearGradient id="'+p+'tubeGlass" x1="0" y1="0" x2="1" y2="0">'+
   '<stop offset="0%" stop-color="#f8fafc"/><stop offset="50%" stop-color="#e2e8f0"/><stop offset="100%" stop-color="#cbd5e1"/>'+
  '</linearGradient>'+
  '<linearGradient id="'+p+'mercHot" x1="0" y1="0" x2="0" y2="1">'+
   '<stop offset="0%" stop-color="#ef4444"/><stop offset="100%" stop-color="#b91c1c"/>'+
  '</linearGradient>'+
  '<linearGradient id="'+p+'mercCold" x1="0" y1="0" x2="0" y2="1">'+
   '<stop offset="0%" stop-color="#38bdf8"/><stop offset="100%" stop-color="#0284c7"/>'+
  '</linearGradient>'+
 '</defs>';
}

// Active surface animal drawings (centered near 0,0; facing right)
function lizardSurface(){
 return '<g stroke="none">'+
  // shadow
  '<ellipse cx="2" cy="14" rx="34" ry="6" fill="#3a2410" opacity=".28"/>'+
  // tapered curved tail to left
  '<path d="M-24 6 Q-44 10 -58 2 Q-46 2 -32 1 Z" fill="#5e9a3d"/>'+
  '<path d="M-24 6 Q-42 8 -54 3" fill="none" stroke="#3f6e24" stroke-width="2" stroke-linecap="round"/>'+
  // hind leg
  '<path d="M-16 6 L-22 14 L-14 15 M-16 14 L-26 15" fill="none" stroke="#477a2b" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>'+
  // front leg
  '<path d="M12 6 L18 14 L25 14 M17 13 L13 16" fill="none" stroke="#477a2b" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>'+
  // body
  '<ellipse cx="-2" cy="2" rx="26" ry="9.5" fill="#6ab042" stroke="#3c6a22" stroke-width="1.4"/>'+
  // warm dorsal ridge spots
  '<ellipse cx="-12" cy="-2" rx="4.5" ry="2.2" fill="#d9f07a" opacity=".88"/>'+
  '<ellipse cx="-2" cy="-3" rx="5" ry="2.4" fill="#d9f07a" opacity=".88"/>'+
  '<ellipse cx="8" cy="-2" rx="4.2" ry="2.1" fill="#d9f07a" opacity=".88"/>'+
  // head
  '<path d="M18 -5 Q32 -8 40 -1 Q39 6 28 7 L17 6 Z" fill="#74bc4a" stroke="#3c6a22" stroke-width="1.4"/>'+
  // bright alert eye
  '<circle cx="29" cy="-2" r="3.4" fill="#fef08a" stroke="#1e293b" stroke-width="1"/>'+
  '<circle cx="30" cy="-2" r="1.7" fill="#0f172a"/>'+
  '<circle cx="30.7" cy="-2.8" r=".6" fill="#ffffff"/>'+
  // gentle smile
  '<path d="M31 3 Q35 4 38 2" fill="none" stroke="#2d5018" stroke-width="1.2" stroke-linecap="round"/>'+
 '</g>';
}

function snakeSurface(){
 return '<g stroke="none">'+
  '<ellipse cx="0" cy="14" rx="38" ry="6" fill="#3a2410" opacity=".28"/>'+
  // S-curved desert snake body
  '<path d="M-46 8 Q-34 -6 -20 6 Q-6 18 10 4 Q20 -5 30 -2" fill="none" stroke="#b9833a" stroke-width="12" stroke-linecap="round"/>'+
  '<path d="M-46 8 Q-34 -6 -20 6 Q-6 18 10 4 Q20 -5 30 -2" fill="none" stroke="#e4b668" stroke-width="7.5" stroke-linecap="round"/>'+
  // pattern bands
  '<circle cx="-33" cy="1" r="2.6" fill="#7c4a1d"/><circle cx="-18" cy="7" r="2.8" fill="#7c4a1d"/>'+
  '<circle cx="-4" cy="11" r="2.8" fill="#7c4a1d"/><circle cx="11" cy="3" r="2.6" fill="#7c4a1d"/>'+
  // head
  '<ellipse cx="34" cy="-3" rx="10" ry="6.5" fill="#d49e4c" stroke="#7c4a1d" stroke-width="1.4"/>'+
  '<circle cx="36" cy="-5" r="2.8" fill="#fef08a" stroke="#1e293b" stroke-width=".9"/>'+
  '<circle cx="36.8" cy="-5" r="1.4" fill="#0f172a"/>'+
  '<path d="M44 -2 L51 -2 M51 -2 L54 -5 M51 -2 L54 1" fill="none" stroke="#dc2626" stroke-width="1.4" stroke-linecap="round"/>'+
 '</g>';
}

function frogSurface(){
 return '<g stroke="none">'+
  '<ellipse cx="0" cy="14" rx="28" ry="6" fill="#3a2410" opacity=".28"/>'+
  // folded hind leg
  '<path d="M-18 6 Q-28 -2 -24 12 L-10 14" fill="#4f9436" stroke="#2d5b1c" stroke-width="1.5" stroke-linejoin="round"/>'+
  // plump frog body
  '<ellipse cx="-2" cy="2" rx="22" ry="13" fill="#63b145" stroke="#2d5b1c" stroke-width="1.5"/>'+
  // cream belly
  '<ellipse cx="4" cy="7" rx="14" ry="7" fill="#e6f5c9"/>'+
  // front leg
  '<path d="M12 6 L18 14 L24 14" fill="none" stroke="#3f7c28" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>'+
  // eyes on top of head
  '<circle cx="12" cy="-9" r="5.2" fill="#63b145" stroke="#2d5b1c" stroke-width="1.3"/>'+
  '<circle cx="13" cy="-9" r="3.4" fill="#fef08a"/><circle cx="14" cy="-9" r="1.8" fill="#0f172a"/>'+
  '<circle cx="14.6" cy="-9.8" r=".6" fill="#ffffff"/>'+
  // smile
  '<path d="M14 1 Q20 3 24 0" fill="none" stroke="#2d5b1c" stroke-width="1.4" stroke-linecap="round"/>'+
 '</g>';
}

// Peaceful hibernating burrow poses (intact warm living colors, calm closed sleeping eyelid, NEVER dead look)
function lizardBurrow(){
 return '<g stroke="none">'+
  // gentle curled body
  '<path d="M-24 4 Q-32 -8 -14 -12 Q6 -16 20 -6 Q30 4 18 12 Q4 18 -14 14 Q-26 12 -24 4 Z" fill="#6ab042" stroke="#3c6a22" stroke-width="1.6"/>'+
  '<ellipse cx="-8" cy="-4" rx="4.5" ry="2.2" fill="#d9f07a" opacity=".85"/>'+
  '<ellipse cx="4" cy="-6" rx="4.5" ry="2.2" fill="#d9f07a" opacity=".85"/>'+
  // curled tail tucked neatly
  '<path d="M-20 8 Q-36 10 -30 -4" fill="none" stroke="#5e9a3d" stroke-width="5" stroke-linecap="round"/>'+
  // tucked paws
  '<circle cx="16" cy="11" r="3.2" fill="#4f882f"/><circle cx="-12" cy="13" r="3.2" fill="#4f882f"/>'+
  // head resting calmly
  '<ellipse cx="22" cy="2" rx="11" ry="8" fill="#74bc4a" stroke="#3c6a22" stroke-width="1.5"/>'+
  // calm curved sleeping eye (living rest)
  '<path d="M19 0 Q23 -3 27 0" fill="none" stroke="#1e293b" stroke-width="1.8" stroke-linecap="round"/>'+
  '<path d="M22 5 Q26 6 29 4" fill="none" stroke="#2d5018" stroke-width="1.2" stroke-linecap="round"/>'+
 '</g>';
}

function snakeBurrow(){
 return '<g stroke="none">'+
  // neat warm coil
  '<ellipse cx="0" cy="4" rx="30" ry="15" fill="#b9833a" stroke="#6f4318" stroke-width="1.6"/>'+
  '<ellipse cx="0" cy="2" rx="23" ry="11" fill="#e4b668" stroke="#7c4a1d" stroke-width="1.4"/>'+
  '<ellipse cx="0" cy="1" rx="14" ry="6.5" fill="#c99244" stroke="#7c4a1d" stroke-width="1.3"/>'+
  '<circle cx="-16" cy="3" r="2.4" fill="#7c4a1d"/><circle cx="16" cy="4" r="2.4" fill="#7c4a1d"/>'+
  '<circle cx="0" cy="-7" r="2.4" fill="#7c4a1d"/>'+
  // head resting on coil with calm closed eye
  '<ellipse cx="14" cy="-1" rx="10" ry="6.5" fill="#e4b668" stroke="#6f4318" stroke-width="1.4"/>'+
  '<path d="M12 -2 Q16 -5 20 -2" fill="none" stroke="#1e293b" stroke-width="1.7" stroke-linecap="round"/>'+
 '</g>';
}

function frogBurrow(){
 return '<g stroke="none">'+
  // tucked round frog resting peacefully
  '<ellipse cx="0" cy="4" rx="25" ry="14" fill="#63b145" stroke="#2d5b1c" stroke-width="1.6"/>'+
  '<ellipse cx="2" cy="9" rx="15" ry="7" fill="#e6f5c9"/>'+
  '<path d="M-22 8 Q-16 14 -8 13" fill="none" stroke="#3f7c28" stroke-width="4" stroke-linecap="round"/>'+
  '<path d="M10 13 Q18 14 22 9" fill="none" stroke="#3f7c28" stroke-width="4" stroke-linecap="round"/>'+
  // calm closed eyes
  '<circle cx="10" cy="-5" r="4.8" fill="#63b145" stroke="#2d5b1c" stroke-width="1.3"/>'+
  '<path d="M7 -5 Q10 -8 13 -5" fill="none" stroke="#1e293b" stroke-width="1.8" stroke-linecap="round"/>'+
  '<path d="M12 3 Q16 5 20 3" fill="none" stroke="#2d5b1c" stroke-width="1.3" stroke-linecap="round"/>'+
 '</g>';
}

function animalSurfaceArt(animal){
 if(animal==='snake')return snakeSurface();
 if(animal==='frog')return frogSurface();
 return lizardSurface();
}
function animalBurrowArt(animal){
 if(animal==='snake')return snakeBurrow();
 if(animal==='frog')return frogBurrow();
 return lizardBurrow();
}

function beetleArt(){
 return '<g stroke="none">'+
  '<ellipse cx="0" cy="7" rx="10" ry="3" fill="#3a2410" opacity=".28"/>'+
  '<path d="M-5 3 L-9 7 M0 3 L0 8 M5 3 L9 7" fill="none" stroke="#1e293b" stroke-width="1.5" stroke-linecap="round"/>'+
  '<ellipse cx="0" cy="0" rx="9" ry="5.5" fill="#92400e" stroke="#451a03" stroke-width="1.3"/>'+
  '<circle cx="-8" cy="0" r="3.6" fill="#451a03"/>'+
  '<path d="M-11 -2 Q-16 -6 -18 -4 M-11 1 Q-16 4 -18 2" fill="none" stroke="#451a03" stroke-width="1.2" stroke-linecap="round"/>'+
  '<ellipse cx="2" cy="-2" rx="4.5" ry="1.6" fill="#fbbf24" opacity=".6"/>'+
 '</g>';
}

function thermometerArt(p){
 return '<g stroke="none">'+
  // backing plate for clean contrast
  '<rect x="478" y="64" width="48" height="162" rx="22" fill="#ffffff" fill-opacity=".90" stroke="#475569" stroke-width="2"/>'+
  // glass tube
  '<rect x="494" y="76" width="16" height="114" rx="8" fill="url(#'+p+'tubeGlass)" stroke="#64748b" stroke-width="1.5"/>'+
  // tick marks
  '<line x1="513" y1="88" x2="520" y2="88" stroke="#475569" stroke-width="1.8" stroke-linecap="round"/>'+
  '<line x1="513" y1="108" x2="518" y2="108" stroke="#64748b" stroke-width="1.4" stroke-linecap="round"/>'+
  '<line x1="513" y1="128" x2="520" y2="128" stroke="#475569" stroke-width="1.8" stroke-linecap="round"/>'+
  '<line x1="513" y1="148" x2="518" y2="148" stroke="#64748b" stroke-width="1.4" stroke-linecap="round"/>'+
  '<line x1="513" y1="168" x2="520" y2="168" stroke="#475569" stroke-width="1.8" stroke-linecap="round"/>'+
  // mercury hot column (anchored at bottom y=190)
  '<g data-art="mercHot" class="ly-anim" style="transform-box:view-box;transform-origin:502px 190px">'+
   '<rect x="497.5" y="84" width="9" height="108" rx="4.5" fill="url(#'+p+'mercHot)"/>'+
  '</g>'+
  // mercury cold column (anchored at bottom y=190)
  '<g data-art="mercCold" class="ly-anim" style="transform-box:view-box;transform-origin:502px 190px">'+
   '<rect x="497.5" y="84" width="9" height="108" rx="4.5" fill="url(#'+p+'mercCold)"/>'+
  '</g>'+
  // bulb
  '<circle data-art="bulbHot" class="ly-anim" cx="502" cy="200" r="15" fill="url(#'+p+'mercHot)" stroke="#7f1d1d" stroke-width="1.5"/>'+
  '<circle data-art="bulbCold" class="ly-anim" cx="502" cy="200" r="15" fill="url(#'+p+'mercCold)" stroke="#0369a1" stroke-width="1.5"/>'+
  '<circle cx="497" cy="195" r="4" fill="#ffffff" opacity=".45"/>'+
 '</g>';
}

function dialBtnArt(){
 return '<g stroke="none">'+
  '<rect x="4" y="4" width="84" height="160" rx="24" fill="#fef9c3" fill-opacity=".30" stroke="#0284c7" stroke-width="3.2" stroke-dasharray="7 5"/>'+
 '</g>';
}

function buildScene(p,set){
 const {animal}=normSet(set);
 const body=defs(p)+
  '<g stroke="none"><g clip-path="url(#'+p+'stage)">'+
   // Sky layers
   '<rect data-art="skySum" class="ly-anim" x="0" y="0" width="560" height="300" fill="url(#'+p+'skySum)"/>'+
   '<rect data-art="skyWin" class="ly-anim" x="0" y="0" width="560" height="300" fill="url(#'+p+'skyWin)"/>'+
   // Summer sun & rays
   '<g data-art="sunSum" class="ly-anim">'+
    '<circle cx="372" cy="54" r="48" fill="url(#'+p+'sunHalo)"/>'+
    '<circle cx="372" cy="54" r="22" fill="#fde047" stroke="#f59e0b" stroke-width="1.8"/>'+
   '</g>'+
   // Winter pale sun & cool clouds
   '<g data-art="winSkyArt" class="ly-anim">'+
    '<circle cx="368" cy="78" r="18" fill="#f1f5f9" opacity=".82"/>'+
    '<g data-art="winClouds" class="ly-anim" fill="#e2e8f0" opacity=".88">'+
     '<ellipse cx="192" cy="54" rx="34" ry="13"/><ellipse cx="216" cy="48" rx="24" ry="12"/><ellipse cx="170" cy="58" rx="22" ry="10"/>'+
     '<ellipse cx="348" cy="64" rx="36" ry="13"/><ellipse cx="374" cy="58" rx="24" ry="11"/>'+
    '</g>'+
    // crisp cool wind wisps
    '<path d="M40 106 Q92 98 144 108 M268 118 Q322 110 378 120" fill="none" stroke="#f8fafc" stroke-width="2.2" stroke-linecap="round" opacity=".55"/>'+
   '</g>'+
   // Distant desert hills
   '<path data-art="hillsSum" class="ly-anim" d="M0 174 Q95 134 195 164 Q295 138 410 162 Q488 144 560 166 L560 185 L0 185 Z" fill="#d9a86c"/>'+
   '<path data-art="hillsWin" class="ly-anim" d="M0 174 Q95 134 195 164 Q295 138 410 162 Q488 144 560 166 L560 185 L0 185 Z" fill="#99a4b0"/>'+
   // Surface ground base (summer / winter)
   '<rect data-art="groundSum" class="ly-anim" x="0" y="170" width="560" height="130" fill="url(#'+p+'groundSum)"/>'+
   '<rect data-art="groundWin" class="ly-anim" x="0" y="170" width="560" height="130" fill="url(#'+p+'groundWin)"/>'+
   // Basking rock (summer / winter)
   '<g data-art="rocksSum" class="ly-anim">'+
    '<path d="M98 178 Q106 154 146 152 L222 152 Q256 154 264 178 Z" fill="url(#'+p+'rockSum)" stroke="#7a5a36" stroke-width="1.5"/>'+
    '<path d="M122 158 L236 158" stroke="#f6e3be" stroke-width="2.4" stroke-linecap="round" opacity=".65"/>'+
    '<path d="M26 184 Q42 164 68 168 Q86 172 92 184 Z" fill="#b99364"/>'+
    '<path d="M366 182 Q386 160 418 166 Q436 172 444 182 Z" fill="#b99364"/>'+
   '</g>'+
   '<g data-art="rocksWin" class="ly-anim">'+
    '<path d="M98 178 Q106 154 146 152 L222 152 Q256 154 264 178 Z" fill="url(#'+p+'rockWin)" stroke="#525b63" stroke-width="1.5"/>'+
    '<path d="M122 158 L236 158" stroke="#e2e8f0" stroke-width="2.4" stroke-linecap="round" opacity=".55"/>'+
    '<path d="M26 184 Q42 164 68 168 Q86 172 92 184 Z" fill="#8d969f"/>'+
    '<path d="M366 182 Q386 160 418 166 Q436 172 444 182 Z" fill="#8d969f"/>'+
   '</g>'+
   // Underground cutaway (hidden in empty, hot, fed; visible in cold, saved)
   '<g data-art="burrowCut" class="ly-anim">'+
    '<path d="M74 184 L436 184 L436 292 L74 292 Z" rx="14" fill="url(#'+p+'soilCut)" stroke="#3c2414" stroke-width="2.4"/>'+
    // soil strata lines
    '<path d="M80 214 Q170 208 260 215 Q348 220 430 212" fill="none" stroke="#4c301c" stroke-width="2" opacity=".55"/>'+
    '<path d="M80 258 Q180 264 285 256 Q360 252 430 260" fill="none" stroke="#341f11" stroke-width="2" opacity=".55"/>'+
    // burrow tunnel & cozy chamber
    '<path d="M266 182 Q278 202 272 224" fill="none" stroke="#2a190f" stroke-width="24" stroke-linecap="round"/>'+
    '<ellipse cx="248" cy="244" rx="64" ry="34" fill="url(#'+p+'burrowCav)" stroke="#6e472b" stroke-width="2.4"/>'+
    // tiny pebbles & roots for rich detail
    '<circle cx="144" cy="236" r="5" fill="#8c6244" opacity=".6"/><circle cx="352" cy="242" r="6" fill="#8c6244" opacity=".6"/>'+
    '<circle cx="176" cy="272" r="4" fill="#8c6244" opacity=".55"/><circle cx="332" cy="274" r="4.5" fill="#8c6244" opacity=".55"/>'+
    '<path d="M110 184 Q108 198 98 206 M398 184 Q404 200 414 208" fill="none" stroke="#9a724a" stroke-width="1.8" stroke-linecap="round" opacity=".65"/>'+
   '</g>'+
   // Closed winter/summer soil cover (completely hides burrow in empty/hot/fed)
   '<g data-art="soilCover" class="ly-anim">'+
    '<path d="M40 206 Q140 202 250 208 Q350 212 450 204" fill="none" stroke="#5c4e40" stroke-width="2" opacity=".32"/>'+
    '<path d="M70 244 Q180 240 290 246 Q380 248 440 242" fill="none" stroke="#5c4e40" stroke-width="2" opacity=".28"/>'+
    '<ellipse cx="140" cy="226" rx="12" ry="4" fill="#6b5d4f" opacity=".28"/>'+
    '<ellipse cx="330" cy="234" rx="15" ry="4.5" fill="#6b5d4f" opacity=".28"/>'+
   '</g>'+
   // Cut highlight line (brief visual cue during dig)
   '<line data-art="digLine" class="ly-anim" x1="74" y1="184" x2="436" y2="184" stroke="#fef08a" stroke-width="4" stroke-dasharray="12 8" opacity="0"/>'+
   // Warm basking halo around animal during hunt/fed
   '<ellipse data-art="warmAura" class="ly-anim" cx="186" cy="142" rx="52" ry="26" fill="url(#'+p+'warmAura)" opacity="0"/>'+
   // Prey insect (for hunt)
   '<g data-art="prey" class="ly-anim" style="transform:translate(356px,162px)">'+beetleArt()+'</g>'+
   // Surface animal (active on rock / hunting / running into burrow)
   '<g data-art="animSurface" class="ly-anim" style="transform:translate(184px,142px)">'+
    animalSurfaceArt(animal)+
    '<g data-art="caughtPrey" class="ly-anim" style="transform:translate(42px,1px) scale(.72)" opacity="0">'+beetleArt()+'</g>'+
   '</g>'+
   // Burrow animal (peaceful sleeping/hibernating inside chamber)
   '<g data-art="animBurrow" class="ly-anim" style="transform-box:view-box;transform-origin:248px 244px;transform:translate(248px,244px)">'+
    animalBurrowArt(animal)+
   '</g>'+
   // Thermometer (always visible on right)
   thermometerArt(p)+
   // Top-left Season Pill (>= 22 SVG units -> >= 13.2 CSS px at 360px)
   '<g data-art="seasonPill">'+
    '<rect data-art="seasonBg" x="14" y="12" width="136" height="36" rx="10" fill="#fffbeb" stroke="#d97706" stroke-width="2"/>'+
    '<text data-art="seasonTxt" class="ly-lbl" x="82" y="37" text-anchor="middle" font-size="22" fill="#92400e">SUMMER</text>'+
   '</g>'+
   // Top-right Temperature Readout Pill (>= 22 SVG units -> >= 13.2 CSS px at 360px)
   '<g data-art="tempPill">'+
    '<rect data-art="tempBg" x="454" y="12" width="94" height="36" rx="10" fill="#fff1f2" stroke="#dc2626" stroke-width="2"/>'+
    '<text data-art="tempTxt" class="ly-num" x="501" y="37" text-anchor="middle" font-size="22" fill="#991b1b">38°C</text>'+
   '</g>'+
   // Energy bar + Week badge (visible ONLY in save / saved)
   '<g data-art="energyGroup" class="ly-anim" opacity="0">'+
    '<rect x="14" y="56" width="212" height="44" rx="10" fill="#ffffff" fill-opacity=".94" stroke="#15803d" stroke-width="2"/>'+
    '<text class="ly-lbl" x="24" y="85" font-size="20" fill="#14532d">ENERGY</text>'+
    '<rect x="116" y="67" width="98" height="22" rx="6" fill="#e2e8f0" stroke="#475569" stroke-width="1.6"/>'+
    '<rect data-art="energyFill" class="ly-anim" x="119" y="70" width="92" height="16" rx="4" fill="#22c55e" style="transform-box:view-box;transform-origin:119px 78px;transform:scaleX(0.94)"/>'+
   '</g>'+
   '<g data-art="weekGroup" class="ly-anim" opacity="0">'+
    '<rect x="236" y="56" width="136" height="44" rx="10" fill="#f0f9ff" fill-opacity=".95" stroke="#0369a1" stroke-width="2"/>'+
    '<text data-art="weekTxt" class="ly-lbl" x="304" y="85" text-anchor="middle" font-size="20" fill="#0c4a6e">WEEK 12</text>'+
   '</g>'+
  '</g></g>';
 return svgWrap('0 0 560 300',body);
}

function setSeasonVisual(L,isWinter){
 setOp(L,'skySum',isWinter?0:1);
 setOp(L,'skyWin',isWinter?1:0);
 setOp(L,'sunSum',isWinter?0:1);
 setOp(L,'winSkyArt',isWinter?1:0);
 setOp(L,'hillsSum',isWinter?0:1);
 setOp(L,'hillsWin',isWinter?1:0);
 setOp(L,'groundSum',isWinter?0:1);
 setOp(L,'groundWin',isWinter?1:0);
 setOp(L,'rocksSum',isWinter?0:1);
 setOp(L,'rocksWin',isWinter?1:0);
 setOp(L,'mercHot',isWinter?0:1);
 setOp(L,'mercCold',isWinter?1:0);
 setOp(L,'bulbHot',isWinter?0:1);
 setOp(L,'bulbCold',isWinter?1:0);
 setTf(L,'mercHot','scaleY('+(isWinter?0.24:0.95)+')');
 setTf(L,'mercCold','scaleY('+(isWinter?0.24:0.95)+')');
 setTxt(L,'seasonTxt',isWinter?'WINTER':'SUMMER');
 setAttr(L,'seasonBg','fill',isWinter?'#f1f5f9':'#fffbeb');
 setAttr(L,'seasonBg','stroke',isWinter?'#475569':'#d97706');
 setAttr(L,'seasonTxt','fill',isWinter?'#1e293b':'#92400e');
 setTxt(L,'tempTxt',isWinter?'10°C':'38°C');
 setAttr(L,'tempBg','fill',isWinter?'#f0f9ff':'#fff1f2');
 setAttr(L,'tempBg','stroke',isWinter?'#0284c7':'#dc2626');
 setAttr(L,'tempTxt','fill',isWinter?'#075985':'#991b1b');
}

function applyState(L,name){
 setOp(L,'digLine',0);
 setOp(L,'warmAura',0);
 setOp(L,'prey',0);
 setTf(L,'prey','translate(356px,162px)');
 setOp(L,'caughtPrey',0);
 setOp(L,'energyGroup',0);
 setOp(L,'weekGroup',0);
 setTf(L,'energyFill','scaleX(0.94)');
 setTf(L,'winClouds','translate(0px,0px)');

 if(name==='empty'){
  setSeasonVisual(L,true);
  setOp(L,'burrowCut',0);
  setOp(L,'soilCover',1);
  setOp(L,'animSurface',0);
  setOp(L,'animBurrow',0);
  setTf(L,'animSurface','translate(184px,142px)');
  setTf(L,'animBurrow','translate(248px,244px)');
 }else if(name==='hot'){
  setSeasonVisual(L,false);
  setOp(L,'burrowCut',0);
  setOp(L,'soilCover',1);
  setOp(L,'animSurface',1);
  setOp(L,'animBurrow',0);
  setTf(L,'animSurface','translate(184px,142px)');
  setTf(L,'animBurrow','translate(248px,244px)');
 }else if(name==='cold'){
  setSeasonVisual(L,true);
  setOp(L,'burrowCut',1);
  setOp(L,'soilCover',0);
  setOp(L,'animSurface',0);
  setOp(L,'animBurrow',1);
  setTf(L,'animSurface','translate(268px,196px)');
  setTf(L,'animBurrow','translate(248px,244px)');
 }else if(name==='fed'){
  setSeasonVisual(L,false);
  setOp(L,'burrowCut',0);
  setOp(L,'soilCover',1);
  setOp(L,'animSurface',1);
  setOp(L,'animBurrow',0);
  setOp(L,'caughtPrey',1);
  setOp(L,'warmAura',0.65);
  setTf(L,'warmAura','translate(136px,18px)');
  setTf(L,'animSurface','translate(320px,160px)');
  setTf(L,'animBurrow','translate(248px,244px)');
 }else if(name==='saved'){
  setSeasonVisual(L,true);
  setOp(L,'burrowCut',1);
  setOp(L,'soilCover',0);
  setOp(L,'animSurface',0);
  setOp(L,'animBurrow',1);
  setTf(L,'animSurface','translate(268px,196px)');
  setTf(L,'animBurrow','translate(248px,244px)');
  setOp(L,'energyGroup',1);
  setOp(L,'weekGroup',1);
  setTf(L,'energyFill','scaleX(0.86)');
  setTxt(L,'weekTxt','WEEK 12');
 }
}

function moveCool(L){
 const ms=6000;
 const play=[
  key(L,'skySum',timed([[0,{opacity:1}],[0.12,{opacity:1}],[0.48,{opacity:0}],[1,{opacity:0}]]),0,ms),
  key(L,'skyWin',timed([[0,{opacity:0}],[0.12,{opacity:0}],[0.48,{opacity:1}],[1,{opacity:1}]]),0,ms),
  key(L,'sunSum',timed([[0,{opacity:1}],[0.38,{opacity:0}],[1,{opacity:0}]]),0,ms),
  key(L,'winSkyArt',timed([[0,{opacity:0}],[0.20,{opacity:0}],[0.52,{opacity:1}],[1,{opacity:1}]]),0,ms),
  key(L,'hillsSum',timed([[0,{opacity:1}],[0.45,{opacity:0}],[1,{opacity:0}]]),0,ms),
  key(L,'hillsWin',timed([[0,{opacity:0}],[0.45,{opacity:1}],[1,{opacity:1}]]),0,ms),
  key(L,'groundSum',timed([[0,{opacity:1}],[0.48,{opacity:0}],[1,{opacity:0}]]),0,ms),
  key(L,'groundWin',timed([[0,{opacity:0}],[0.48,{opacity:1}],[1,{opacity:1}]]),0,ms),
  key(L,'rocksSum',timed([[0,{opacity:1}],[0.48,{opacity:0}],[1,{opacity:0}]]),0,ms),
  key(L,'rocksWin',timed([[0,{opacity:0}],[0.48,{opacity:1}],[1,{opacity:1}]]),0,ms),
  // Thermometer mercury falls from 38°C to 10°C
  key(L,'mercHot',timed([[0,{opacity:1,transform:'scaleY(0.95)'}],[0.30,{opacity:1,transform:'scaleY(0.55)'}],[0.52,{opacity:0,transform:'scaleY(0.24)'}],[1,{opacity:0,transform:'scaleY(0.24)'}]]),0,ms),
  key(L,'mercCold',timed([[0,{opacity:0,transform:'scaleY(0.95)'}],[0.26,{opacity:0.4,transform:'scaleY(0.60)'}],[0.52,{opacity:1,transform:'scaleY(0.24)'}],[1,{opacity:1,transform:'scaleY(0.24)'}]]),0,ms),
  key(L,'bulbHot',timed([[0,{opacity:1}],[0.35,{opacity:1}],[0.55,{opacity:0}],[1,{opacity:0}]]),0,ms),
  key(L,'bulbCold',timed([[0,{opacity:0}],[0.35,{opacity:0}],[0.55,{opacity:1}],[1,{opacity:1}]]),0,ms),
  // Animal runs off rock, slows down as it cools, enters underground burrow
  key(L,'animSurface',timed([
   [0,{opacity:1,transform:'translate(184px,142px)'}],
   [0.14,{opacity:1,transform:'translate(216px,148px)'}],
   [0.28,{opacity:1,transform:'translate(248px,162px)'}],
   [0.44,{opacity:1,transform:'translate(262px,172px)'}],
   [0.60,{opacity:1,transform:'translate(268px,182px)'}],
   [0.74,{opacity:0,transform:'translate(268px,196px)'}],
   [1,{opacity:0,transform:'translate(268px,196px)'}]
  ]),0,ms),
  // Ground cutaway opens and reveals resting animal
  key(L,'soilCover',timed([[0,{opacity:1}],[0.52,{opacity:1}],[0.76,{opacity:0}],[1,{opacity:0}]]),0,ms),
  key(L,'burrowCut',timed([[0,{opacity:0}],[0.52,{opacity:0}],[0.76,{opacity:1}],[1,{opacity:1}]]),0,ms),
  key(L,'animBurrow',timed([[0,{opacity:0,transform:'translate(248px,244px)'}],[0.66,{opacity:0,transform:'translate(248px,244px)'}],[0.84,{opacity:1,transform:'translate(248px,244px)'}],[1,{opacity:1,transform:'translate(248px,244px)'}]]),0,ms)
 ];
 const cues=[
  [0,()=>{setTxt(L,'seasonTxt','SUMMER');setTxt(L,'tempTxt','38°C')}],
  [Math.round(ms*0.18),()=>setTxt(L,'tempTxt','28°C')],
  [Math.round(ms*0.34),()=>{
   setTxt(L,'tempTxt','18°C');
   setTxt(L,'seasonTxt','WINTER');
   setAttr(L,'seasonBg','fill','#f1f5f9');setAttr(L,'seasonBg','stroke','#475569');setAttr(L,'seasonTxt','fill','#1e293b');
  }],
  [Math.round(ms*0.50),()=>{
   setTxt(L,'tempTxt','10°C');
   setAttr(L,'tempBg','fill','#f0f9ff');setAttr(L,'tempBg','stroke','#0284c7');setAttr(L,'tempTxt','fill','#075985');
  }]
 ];
 cues.sort((a,b)=>a[0]-b[0]);
 return {ms,play:filterKeys(play),cues};
}

function moveHunt(L){
 const ms=3800;
 const play=[
  // Warm up on rock
  key(L,'warmAura',timed([
   [0,{opacity:0,transform:'translate(0px,0px)'}],
   [0.24,{opacity:0.9,transform:'translate(0px,0px)'}],
   [0.40,{opacity:0.45,transform:'translate(40px,6px)'}],
   [0.80,{opacity:0.65,transform:'translate(136px,18px)'}],
   [1,{opacity:0.65,transform:'translate(136px,18px)'}]
  ]),0,ms),
  // Prey insect appears and hops
  key(L,'prey',timed([
   [0,{opacity:0,transform:'translate(356px,162px)'}],
   [0.12,{opacity:1,transform:'translate(356px,162px)'}],
   [0.28,{opacity:1,transform:'translate(348px,152px)'}],
   [0.42,{opacity:1,transform:'translate(342px,162px)'}],
   [0.64,{opacity:1,transform:'translate(350px,155px)'}],
   [0.74,{opacity:1,transform:'translate(356px,162px)'}],
   [0.80,{opacity:0,transform:'translate(356px,162px)'}],
   [1,{opacity:0,transform:'translate(356px,162px)'}]
  ]),0,ms),
  // Animal runs quickly off rock to catch food
  key(L,'animSurface',timed([
   [0,{opacity:1,transform:'translate(184px,142px)'}],
   [0.28,{opacity:1,transform:'translate(188px,140px)'}],
   [0.48,{opacity:1,transform:'translate(238px,152px)'}],
   [0.76,{opacity:1,transform:'translate(320px,160px)'}],
   [1,{opacity:1,transform:'translate(320px,160px)'}]
  ]),0,ms),
  key(L,'caughtPrey',timed([[0,{opacity:0}],[0.76,{opacity:0}],[0.82,{opacity:1}],[1,{opacity:1}]]),0,ms)
 ];
 return {ms,play:filterKeys(play),cues:[]};
}

function moveSave(L){
 const ms=4200;
 const play=[
  key(L,'energyGroup',timed([[0,{opacity:0}],[0.14,{opacity:1}],[1,{opacity:1}]]),0,ms),
  key(L,'weekGroup',timed([[0,{opacity:0}],[0.14,{opacity:1}],[1,{opacity:1}]]),0,ms),
  // Energy bar drops VERY slowly (stays almost full!)
  key(L,'energyFill',timed([
   [0,{transform:'scaleX(0.94)'}],
   [0.20,{transform:'scaleX(0.93)'}],
   [0.55,{transform:'scaleX(0.90)'}],
   [0.92,{transform:'scaleX(0.86)'}],
   [1,{transform:'scaleX(0.86)'}]
  ]),0,ms),
  // Subtle calm cloud drift showing weeks passing
  key(L,'winClouds',timed([
   [0,{transform:'translate(0px,0px)'}],
   [0.50,{transform:'translate(22px,0px)'}],
   [1,{transform:'translate(0px,0px)'}]
  ]),0,ms),
  // Gentle subtle breathing pulse showing the animal is alive and resting
  key(L,'animBurrow',timed([
   [0,{opacity:1,transform:'translate(248px,244px) scale(1)'}],
   [0.25,{opacity:1,transform:'translate(248px,244px) scale(1.02)'}],
   [0.50,{opacity:1,transform:'translate(248px,244px) scale(1)'}],
   [0.75,{opacity:1,transform:'translate(248px,244px) scale(1.02)'}],
   [1,{opacity:1,transform:'translate(248px,244px) scale(1)'}]
  ]),0,ms)
 ];
 const cues=[
  [0,()=>setTxt(L,'weekTxt','WEEK 1')],
  [Math.round(ms*0.30),()=>setTxt(L,'weekTxt','WEEK 4')],
  [Math.round(ms*0.60),()=>setTxt(L,'weekTxt','WEEK 8')],
  [Math.round(ms*0.86),()=>setTxt(L,'weekTxt','WEEK 12')]
 ];
 cues.sort((a,b)=>a[0]-b[0]);
 return {ms,play:filterKeys(play),cues};
}

function moveDig(L){
 const ms=3000;
 const play=[
  key(L,'digLine',timed([[0,{opacity:0}],[0.14,{opacity:1}],[0.40,{opacity:0.9}],[0.62,{opacity:0}],[1,{opacity:0}]]),0,ms),
  key(L,'soilCover',timed([[0,{opacity:1}],[0.20,{opacity:1}],[0.70,{opacity:0}],[1,{opacity:0}]]),0,ms),
  key(L,'burrowCut',timed([[0,{opacity:0}],[0.20,{opacity:0}],[0.70,{opacity:1}],[1,{opacity:1}]]),0,ms),
  key(L,'animBurrow',timed([[0,{opacity:0,transform:'translate(248px,244px)'}],[0.45,{opacity:0,transform:'translate(248px,244px)'}],[0.80,{opacity:1,transform:'translate(248px,244px)'}],[1,{opacity:1,transform:'translate(248px,244px)'}]]),0,ms)
 ];
 return {ms,play:filterKeys(play),cues:[]};
}

scene('lizard-year',{
 set:{animal:'lizard'},
 things:['dial'],
 draw:(L,set)=>L.full(buildScene(P,set))+
  L.piece('dial',svgWrap('0 0 92 168',dialBtnArt()),[502,145,92,168],{tap:'The thermometer',also:'disabled'}),
 states:{
  empty:(L)=>applyState(L,'empty'),
  hot:(L)=>applyState(L,'hot'),
  cold:(L)=>applyState(L,'cold'),
  fed:(L)=>applyState(L,'fed'),
  saved:(L)=>applyState(L,'saved')
 },
 moves:{
  cool:{from:'hot',to:'cold',ms:6000,play:(L)=>moveCool(L).play,cues:(L)=>moveCool(L).cues},
  hunt:{from:'hot',to:'fed',ms:3800,play:(L)=>moveHunt(L).play,cues:(L)=>moveHunt(L).cues},
  save:{from:'cold',to:'saved',ms:4200,play:(L)=>moveSave(L).play,cues:(L)=>moveSave(L).cues},
  dig:{from:'empty',to:'cold',ms:3000,play:(L)=>moveDig(L).play,cues:(L)=>moveDig(L).cues}
 },
 cover:set=>{
  const p=P+'c-';
  const {animal}=normSet(set);
  return svgWrap('0 0 560 300',defs(p)+'<g stroke="none"><g clip-path="url(#'+p+'stage)">'+
   '<rect x="0" y="0" width="280" height="300" fill="url(#'+p+'skySum)"/>'+
   '<rect x="280" y="0" width="280" height="300" fill="url(#'+p+'skyWin)"/>'+
   '<circle cx="72" cy="54" r="22" fill="#fde047" stroke="#f59e0b" stroke-width="1.8"/>'+
   '<rect x="0" y="170" width="280" height="130" fill="url(#'+p+'groundSum)"/>'+
   '<rect x="280" y="170" width="280" height="130" fill="url(#'+p+'groundWin)"/>'+
   '<path d="M58 178 Q66 154 106 152 L192 152 Q226 154 234 178 Z" fill="url(#'+p+'rockSum)"/>'+
   '<g transform="translate(148,142)">'+animalSurfaceArt(animal)+'</g>'+
   '<path d="M306 184 L530 184 L530 290 L306 290 Z" fill="url(#'+p+'soilCut)"/>'+
   '<ellipse cx="418" cy="242" rx="60" ry="32" fill="url(#'+p+'burrowCav)" stroke="#6e472b" stroke-width="2"/>'+
   '<g transform="translate(418,242)">'+animalBurrowArt(animal)+'</g>'+
   '<line x1="280" y1="0" x2="280" y2="300" stroke="#ffffff" stroke-width="3"/>'+
  '</g></g>');
 }
});
})();
