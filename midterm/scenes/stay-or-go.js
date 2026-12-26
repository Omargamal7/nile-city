// Stay or go scene: side-by-side comparison of hibernation (staying still in a burrow)
// and migration (flying to a warm place) when winter arrives.
// Teaches S2-2 (M23, M25 · A13–16):
//   - `before`: Autumn. Left animal at its hole; right birds on the water. Always NO names.
//   - `go` (4600ms): Weather gets cold; left animal goes into its hole and lies still;
//     right birds fly away and arrive in a warm sunny place.
//   - `both`: Winter. Names shown ONLY when `set.words` is true (using `set.names`).
// All helpers stay local to this file; no sentences, no right answers, no network calls, no endless timers.
;(function(){
const K=scienceKit,P='stay-or-go-';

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

function normSet(raw){
 const s=raw||{};
 const words=s.words!==false;
 const arr=Array.isArray(s.names)?s.names:[];
 const leftName=typeof arr[0]==='string'&&arr[0].trim()?arr[0].trim():'hibernation';
 const rightName=typeof arr[1]==='string'&&arr[1].trim()?arr[1].trim():'migration';
 return {words,names:[leftName,rightName]};
}

function defs(p){
 return '<defs>'+
  '<clipPath id="'+p+'stage"><rect x="0" y="0" width="560" height="300"/></clipPath>'+
  '<clipPath id="'+p+'leftClip"><rect x="0" y="0" width="278" height="300"/></clipPath>'+
  '<clipPath id="'+p+'rightClip"><rect x="282" y="0" width="278" height="300"/></clipPath>'+
  '<linearGradient id="'+p+'skyAut" x1="0" y1="0" x2="0" y2="1">'+
   '<stop offset="0%" stop-color="#60a5fa"/><stop offset="58%" stop-color="#bae6fd"/><stop offset="100%" stop-color="#fde68a"/>'+
  '</linearGradient>'+
  '<linearGradient id="'+p+'skyWin" x1="0" y1="0" x2="0" y2="1">'+
   '<stop offset="0%" stop-color="#58708a"/><stop offset="60%" stop-color="#94aec4"/><stop offset="100%" stop-color="#dbe7f0"/>'+
  '</linearGradient>'+
  '<linearGradient id="'+p+'skyWarm" x1="0" y1="0" x2="0" y2="1">'+
   '<stop offset="0%" stop-color="#2e96e8"/><stop offset="56%" stop-color="#87d2fa"/><stop offset="100%" stop-color="#fef3c7"/>'+
  '</linearGradient>'+
  '<linearGradient id="'+p+'soilLeft" x1="0" y1="0" x2="0" y2="1">'+
   '<stop offset="0%" stop-color="#8a5e3c"/><stop offset="50%" stop-color="#623f25"/><stop offset="100%" stop-color="#432917"/>'+
  '</linearGradient>'+
  '<linearGradient id="'+p+'waterAut" x1="0" y1="0" x2="0" y2="1">'+
   '<stop offset="0%" stop-color="#3b82a6"/><stop offset="100%" stop-color="#1e4d6b"/>'+
  '</linearGradient>'+
  '<linearGradient id="'+p+'waterWarm" x1="0" y1="0" x2="0" y2="1">'+
   '<stop offset="0%" stop-color="#22b8cf"/><stop offset="100%" stop-color="#0b7285"/>'+
  '</linearGradient>'+
 '</defs>';
}

function animalActiveArt(){
 return '<g stroke="none">'+
  '<ellipse cx="0" cy="11" rx="22" ry="4.5" fill="#3a2410" opacity=".28"/>'+
  '<path d="M-16 4 Q-30 7 -38 1 Q-29 1 -20 1 Z" fill="#5e9a3d"/>'+
  '<path d="M-10 4 L-14 11 L-9 11 M8 4 L12 11 L17 11" fill="none" stroke="#477a2b" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>'+
  '<ellipse cx="-2" cy="1" rx="18" ry="7" fill="#6ab042" stroke="#3c6a22" stroke-width="1.2"/>'+
  '<ellipse cx="-6" cy="-2" rx="3.4" ry="1.6" fill="#d9f07a"/>'+
  '<ellipse cx="3" cy="-2" rx="3.4" ry="1.6" fill="#d9f07a"/>'+
  '<path d="M12 -4 Q22 -6 28 -1 Q27 4 19 5 L11 4 Z" fill="#74bc4a" stroke="#3c6a22" stroke-width="1.2"/>'+
  '<circle cx="20" cy="-1.5" r="2.5" fill="#fef08a" stroke="#1e293b" stroke-width=".8"/>'+
  '<circle cx="20.7" cy="-1.5" r="1.2" fill="#0f172a"/>'+
 '</g>';
}

function animalRestingArt(){
 return '<g stroke="none">'+
  '<path d="M-19 3 Q-24 -7 -10 -10 Q6 -13 16 -5 Q24 3 14 10 Q2 14 -12 11 Q-20 9 -19 3 Z" fill="#6ab042" stroke="#3c6a22" stroke-width="1.4"/>'+
  '<ellipse cx="-5" cy="-3" rx="3.5" ry="1.7" fill="#d9f07a"/>'+
  '<ellipse cx="5" cy="-4" rx="3.5" ry="1.7" fill="#d9f07a"/>'+
  '<path d="M-15 6 Q-28 8 -23 -3" fill="none" stroke="#5e9a3d" stroke-width="4" stroke-linecap="round"/>'+
  '<ellipse cx="17" cy="1" rx="9" ry="6.5" fill="#74bc4a" stroke="#3c6a22" stroke-width="1.3"/>'+
  '<path d="M14 -1 Q17.5 -3.5 21 -1" fill="none" stroke="#1e293b" stroke-width="1.6" stroke-linecap="round"/>'+
 '</g>';
}

function waterBirdArt(scale){
 const s=scale||1;
 return '<g transform="scale('+s+')" stroke="none">'+
  // duck/waterbird on water
  '<ellipse cx="0" cy="4" rx="14" ry="7" fill="#f8fafc" stroke="#475569" stroke-width="1.2"/>'+
  '<path d="M-8 1 Q2 -2 10 3 Q2 7 -8 5 Z" fill="#cbd5e1"/>'+
  '<circle cx="11" cy="-5" r="5.5" fill="#15803d" stroke="#14532d" stroke-width="1.1"/>'+
  '<circle cx="13" cy="-6" r="1.4" fill="#0f172a"/>'+
  '<path d="M16 -5 L23 -3.5 L16 -2 Z" fill="#f59e0b"/>'+
  '<path d="M-14 4 L-19 0 L-13 1 Z" fill="#64748b"/>'+
 '</g>';
}

function flyingBirdArt(scale){
 const s=scale||1;
 return '<g transform="scale('+s+')" stroke="none">'+
  '<path d="M-16 0 Q-4 -14 4 -2 Q12 -14 20 -2 Q10 -4 4 2 Q-4 -4 -16 0 Z" fill="#ffffff" stroke="#334155" stroke-width="1.2"/>'+
  '<ellipse cx="3" cy="1" rx="8" ry="3.4" fill="#e2e8f0" stroke="#334155" stroke-width="1"/>'+
  '<circle cx="11" cy="0" r="3" fill="#15803d"/>'+
  '<path d="M14 0 L19 1 L14 2 Z" fill="#f59e0b"/>'+
 '</g>';
}

function palmTreeArt(x,y,sc){
 const s=sc||1;
 return '<g transform="translate('+x+','+y+') scale('+s+')" stroke="none">'+
  '<path d="M-3 0 Q2 -26 7 -54 L12 -54 Q7 -26 4 0 Z" fill="#92400e"/>'+
  '<path d="M9 -52 Q-12 -64 -26 -50 Q-8 -54 9 -49 Z" fill="#16a34a"/>'+
  '<path d="M9 -52 Q-4 -74 -18 -72 Q0 -64 9 -50 Z" fill="#22c55e"/>'+
  '<path d="M10 -52 Q28 -68 42 -54 Q24 -56 10 -49 Z" fill="#16a34a"/>'+
  '<path d="M10 -52 Q22 -76 34 -72 Q18 -64 10 -50 Z" fill="#22c55e"/>'+
 '</g>';
}

function buildScene(p,set){
 const {names}=normSet(set);
 const body=defs(p)+
  '<g stroke="none"><g clip-path="url(#'+p+'stage)">'+
   // ================= LEFT PANEL (STAY / HIBERNATION) =================
   '<g clip-path="url(#'+p+'leftClip)">'+
    '<rect data-art="skyLeftAut" class="sg-anim" x="0" y="0" width="278" height="300" fill="url(#'+p+'skyAut)"/>'+
    '<rect data-art="skyLeftWin" class="sg-anim" x="0" y="0" width="278" height="300" fill="url(#'+p+'skyWin)"/>'+
    // Autumn foliage vs winter bare branches
    '<g data-art="autLeftArt" class="sg-anim">'+
     '<path d="M36 164 L36 118 M36 134 L22 122 M36 138 L52 126" stroke="#78350f" stroke-width="4" stroke-linecap="round"/>'+
     '<circle cx="24" cy="116" r="14" fill="#ea580c" opacity=".88"/>'+
     '<circle cx="40" cy="108" r="16" fill="#f59e0b" opacity=".9"/>'+
     '<circle cx="52" cy="120" r="12" fill="#d97706" opacity=".88"/>'+
    '</g>'+
    '<g data-art="winLeftArt" class="sg-anim">'+
     '<path d="M36 164 L36 118 M36 134 L22 122 M36 138 L52 126" stroke="#64748b" stroke-width="3.6" stroke-linecap="round"/>'+
     '<g fill="#ffffff" opacity=".88">'+
      '<circle cx="54" cy="76" r="3"/><circle cx="112" cy="64" r="3.2"/><circle cx="176" cy="84" r="2.8"/>'+
      '<circle cx="228" cy="70" r="3.4"/><circle cx="88" cy="104" r="2.6"/><circle cx="204" cy="112" r="3"/>'+
     '</g>'+
    '</g>'+
    // Surface ground strip & underground cross-section
    '<rect data-art="topGroundAut" class="sg-anim" x="0" y="156" width="278" height="18" fill="#c9934c"/>'+
    '<rect data-art="topGroundWin" class="sg-anim" x="0" y="156" width="278" height="18" fill="#cbd5e1"/>'+
    '<rect x="0" y="172" width="278" height="128" fill="url(#'+p+'soilLeft)"/>'+
    // Burrow entrance & underground chamber
    '<path d="M148 164 Q166 184 156 206" fill="none" stroke="#2c190e" stroke-width="22" stroke-linecap="round"/>'+
    '<ellipse cx="144" cy="216" rx="52" ry="26" fill="#2c190e" stroke="#7c5434" stroke-width="2.2"/>'+
    // Small rock near entrance
    '<path d="M174 166 Q186 146 214 148 Q232 152 238 166 Z" fill="#94a3b8"/>'+
    // Animal active at hole (before) -> walks into hole
    '<g data-art="leftActive" class="sg-anim" style="transform:translate(106px,152px)">'+animalActiveArt()+'</g>'+
    // Animal lying still in hole (both)
    '<g data-art="leftRest" class="sg-anim" style="transform:translate(144px,216px)">'+animalRestingArt()+'</g>'+
    // Left name pill (ONLY shown in `both` when `words` is true!)
    '<g data-art="nameLeft" class="sg-anim" opacity="0">'+
     '<rect x="18" y="254" width="242" height="36" rx="10" fill="#ffffff" fill-opacity=".96" stroke="#1e3a8a" stroke-width="2.2"/>'+
     '<text data-art="nameLeftTxt" class="sg-lbl" x="139" y="279" text-anchor="middle" font-size="22" fill="#1e3a8a">'+names[0]+'</text>'+
    '</g>'+
   '</g>'+

   // ================= RIGHT PANEL (GO / MIGRATION) =================
   '<g clip-path="url(#'+p+'rightClip)">'+
    // Autumn lake scene (before)
    '<g data-art="rightAutScene" class="sg-anim">'+
     '<rect x="282" y="0" width="278" height="300" fill="url(#'+p+'skyAut)"/>'+
     '<path d="M282 170 Q350 144 430 162 Q498 146 560 164 L560 182 L282 182 Z" fill="#d9a86c"/>'+
     '<rect x="282" y="176" width="278" height="124" fill="url(#'+p+'waterAut)"/>'+
     '<path d="M306 206 Q336 202 366 206 M414 226 Q448 222 482 226 M332 248 Q364 244 396 248" fill="none" stroke="#bae6fd" stroke-width="2" stroke-linecap="round" opacity=".55"/>'+
     // Reeds on bank
     '<path d="M298 182 L294 146 M306 182 L308 142 M314 182 L320 150" stroke="#713f12" stroke-width="2.4" stroke-linecap="round"/>'+
    '</g>'+
    // Warm sunny destination scene (both)
    '<g data-art="rightWarmScene" class="sg-anim" opacity="0">'+
     '<rect x="282" y="0" width="278" height="300" fill="url(#'+p+'skyWarm)"/>'+
     '<circle cx="510" cy="54" r="24" fill="#fde047" stroke="#f59e0b" stroke-width="2"/>'+
     '<path d="M282 174 Q366 156 444 168 Q502 158 560 168 L560 186 L282 186 Z" fill="#f3cf8a"/>'+
     palmTreeArt(516,172,0.92)+
     palmTreeArt(480,174,0.68)+
     '<rect x="282" y="180" width="278" height="120" fill="url(#'+p+'waterWarm)"/>'+
     '<path d="M304 208 Q336 204 368 208 M418 228 Q452 224 486 228" fill="none" stroke="#e0f2fe" stroke-width="2.2" stroke-linecap="round" opacity=".65"/>'+
    '</g>'+
    // Cold wind gust overlay during departure
    '<g data-art="rightColdWind" class="sg-anim" opacity="0">'+
     '<path d="M296 92 Q356 80 416 94 M316 122 Q382 110 448 124" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round" opacity=".82"/>'+
    '</g>'+
    // Birds resting on autumn water (before)
    '<g data-art="birdsBefore" class="sg-anim">'+
     '<g transform="translate(362,190)">'+waterBirdArt(1.05)+'</g>'+
     '<g transform="translate(422,204)">'+waterBirdArt(0.95)+'</g>'+
     '<g transform="translate(476,188)">'+waterBirdArt(1.0)+'</g>'+
    '</g>'+
    // Flying flock in V-formation (during `go`)
    '<g data-art="birdsFly" class="sg-anim" opacity="0" style="transform:translate(380px,156px)">'+
     '<g transform="translate(26,-16)">'+flyingBirdArt(1.05)+'</g>'+
     '<g transform="translate(-8,-2)">'+flyingBirdArt(0.96)+'</g>'+
     '<g transform="translate(12,18)">'+flyingBirdArt(0.96)+'</g>'+
    '</g>'+
    // Birds arrived in warm sunny place (both)
    '<g data-art="birdsAfter" class="sg-anim" opacity="0">'+
     '<g transform="translate(352,196)">'+waterBirdArt(1.05)+'</g>'+
     '<g transform="translate(412,212)">'+waterBirdArt(0.95)+'</g>'+
     '<g transform="translate(466,194)">'+waterBirdArt(1.0)+'</g>'+
    '</g>'+
    // Right name pill (ONLY shown in `both` when `words` is true!)
    '<g data-art="nameRight" class="sg-anim" opacity="0">'+
     '<rect x="300" y="254" width="242" height="36" rx="10" fill="#ffffff" fill-opacity=".96" stroke="#0f766e" stroke-width="2.2"/>'+
     '<text data-art="nameRightTxt" class="sg-lbl" x="421" y="279" text-anchor="middle" font-size="22" fill="#0f766e">'+names[1]+'</text>'+
    '</g>'+
   '</g>'+

   // Center crisp divider
   '<rect x="278" y="0" width="4" height="300" fill="#ffffff"/>'+
   '<line x1="280" y1="0" x2="280" y2="300" stroke="#94a3b8" stroke-width="1"/>'+

   // Top center season pill (>= 22 SVG units -> >= 13.2 CSS px at 360px)
   '<g data-art="seasonPill">'+
    '<rect data-art="seasonBg" x="210" y="10" width="140" height="36" rx="10" fill="#fffbeb" stroke="#d97706" stroke-width="2"/>'+
    '<text data-art="seasonTxt" class="sg-lbl" x="280" y="35" text-anchor="middle" font-size="22" fill="#92400e">AUTUMN</text>'+
   '</g>'+
  '</g></g>';
 return svgWrap('0 0 560 300',body);
}

function applyState(L,name,set){
 const {words,names}=normSet(set);
 setTxt(L,'nameLeftTxt',names[0]);
 setTxt(L,'nameRightTxt',names[1]);
 setOp(L,'rightColdWind',0);
 setOp(L,'birdsFly',0);
 setTf(L,'birdsFly','translate(380px,156px)');

 if(name==='before'){
  // Autumn: left animal at hole, right birds on water, ALWAYS no names
  setOp(L,'skyLeftAut',1);setOp(L,'skyLeftWin',0);
  setOp(L,'autLeftArt',1);setOp(L,'winLeftArt',0);
  setOp(L,'topGroundAut',1);setOp(L,'topGroundWin',0);
  setOp(L,'leftActive',1);setOp(L,'leftRest',0);
  setTf(L,'leftActive','translate(106px,152px)');
  setOp(L,'rightAutScene',1);setOp(L,'rightWarmScene',0);
  setOp(L,'birdsBefore',1);setOp(L,'birdsAfter',0);
  setOp(L,'nameLeft',0);setOp(L,'nameRight',0);
  setTxt(L,'seasonTxt','AUTUMN');
  setAttr(L,'seasonBg','fill','#fffbeb');setAttr(L,'seasonBg','stroke','#d97706');setAttr(L,'seasonTxt','fill','#92400e');
 }else{
  // Winter (`both`): left animal still in hole, right birds arrived in warm place, names ONLY if words===true
  setOp(L,'skyLeftAut',0);setOp(L,'skyLeftWin',1);
  setOp(L,'autLeftArt',0);setOp(L,'winLeftArt',1);
  setOp(L,'topGroundAut',0);setOp(L,'topGroundWin',1);
  setOp(L,'leftActive',0);setOp(L,'leftRest',1);
  setTf(L,'leftActive','translate(152px,182px)');
  setOp(L,'rightAutScene',0);setOp(L,'rightWarmScene',1);
  setOp(L,'birdsBefore',0);setOp(L,'birdsAfter',1);
  setOp(L,'nameLeft',words?1:0);
  setOp(L,'nameRight',words?1:0);
  setTxt(L,'seasonTxt','WINTER');
  setAttr(L,'seasonBg','fill','#f1f5f9');setAttr(L,'seasonBg','stroke','#475569');setAttr(L,'seasonTxt','fill','#1e293b');
 }
}

function moveGo(L,set){
 const {words}=normSet(set);
 const ms=4600;
 const play=[
  // Left turns cold -> winter
  key(L,'skyLeftAut',timed([[0,{opacity:1}],[0.42,{opacity:0}],[1,{opacity:0}]]),0,ms),
  key(L,'skyLeftWin',timed([[0,{opacity:0}],[0.42,{opacity:1}],[1,{opacity:1}]]),0,ms),
  key(L,'autLeftArt',timed([[0,{opacity:1}],[0.38,{opacity:0}],[1,{opacity:0}]]),0,ms),
  key(L,'winLeftArt',timed([[0,{opacity:0}],[0.24,{opacity:0}],[0.52,{opacity:1}],[1,{opacity:1}]]),0,ms),
  key(L,'topGroundAut',timed([[0,{opacity:1}],[0.45,{opacity:0}],[1,{opacity:0}]]),0,ms),
  key(L,'topGroundWin',timed([[0,{opacity:0}],[0.45,{opacity:1}],[1,{opacity:1}]]),0,ms),
  // Left animal enters hole and lies still
  key(L,'leftActive',timed([
   [0,{opacity:1,transform:'translate(106px,152px)'}],
   [0.24,{opacity:1,transform:'translate(132px,154px)'}],
   [0.48,{opacity:1,transform:'translate(150px,168px)'}],
   [0.64,{opacity:0,transform:'translate(152px,182px)'}],
   [1,{opacity:0,transform:'translate(152px,182px)'}]
  ]),0,ms),
  key(L,'leftRest',timed([[0,{opacity:0}],[0.56,{opacity:0}],[0.76,{opacity:1}],[1,{opacity:1}]]),0,ms),
  // Right: cold wind blows, birds lift off and fly to warm sunny place
  key(L,'rightColdWind',timed([[0,{opacity:0}],[0.14,{opacity:0.9}],[0.38,{opacity:0.7}],[0.52,{opacity:0}],[1,{opacity:0}]]),0,ms),
  key(L,'birdsBefore',timed([[0,{opacity:1}],[0.18,{opacity:1}],[0.30,{opacity:0}],[1,{opacity:0}]]),0,ms),
  key(L,'birdsFly',timed([
   [0,{opacity:0,transform:'translate(380px,156px)'}],
   [0.20,{opacity:0,transform:'translate(380px,156px)'}],
   [0.28,{opacity:1,transform:'translate(396px,124px)'}],
   [0.54,{opacity:1,transform:'translate(442px,86px)'}],
   [0.74,{opacity:1,transform:'translate(422px,136px)'}],
   [0.84,{opacity:0,transform:'translate(410px,178px)'}],
   [1,{opacity:0,transform:'translate(410px,178px)'}]
  ]),0,ms),
  // Right backdrop shifts to warm sunny place as birds arrive
  key(L,'rightAutScene',timed([[0,{opacity:1}],[0.46,{opacity:1}],[0.74,{opacity:0}],[1,{opacity:0}]]),0,ms),
  key(L,'rightWarmScene',timed([[0,{opacity:0}],[0.46,{opacity:0}],[0.74,{opacity:1}],[1,{opacity:1}]]),0,ms),
  key(L,'birdsAfter',timed([[0,{opacity:0}],[0.76,{opacity:0}],[0.88,{opacity:1}],[1,{opacity:1}]]),0,ms),
  // Names appear ONLY if `words` is true
  key(L,'nameLeft',timed(words?[[0,{opacity:0}],[0.76,{opacity:0}],[0.90,{opacity:1}],[1,{opacity:1}]]:[[0,{opacity:0}],[1,{opacity:0}]]),0,ms),
  key(L,'nameRight',timed(words?[[0,{opacity:0}],[0.76,{opacity:0}],[0.90,{opacity:1}],[1,{opacity:1}]]:[[0,{opacity:0}],[1,{opacity:0}]]),0,ms)
 ];
 const cues=[
  [0,()=>{
   setTxt(L,'seasonTxt','AUTUMN');
   setAttr(L,'seasonBg','fill','#fffbeb');setAttr(L,'seasonBg','stroke','#d97706');setAttr(L,'seasonTxt','fill','#92400e');
  }],
  [Math.round(ms*0.36),()=>{
   setTxt(L,'seasonTxt','WINTER');
   setAttr(L,'seasonBg','fill','#f1f5f9');setAttr(L,'seasonBg','stroke','#475569');setAttr(L,'seasonTxt','fill','#1e293b');
  }]
 ];
 cues.sort((a,b)=>a[0]-b[0]);
 return {ms,play:filterKeys(play),cues};
}

scene('stay-or-go',{
 set:{words:true,names:['hibernation','migration']},
 things:[],
 draw:(L,set)=>L.full(buildScene(P,set)),
 states:{
  before:(L,set)=>applyState(L,'before',set),
  both:(L,set)=>applyState(L,'both',set)
 },
 moves:{
  go:{from:'before',to:'both',ms:4600,play:(L,set)=>moveGo(L,set).play,cues:(L,set)=>moveGo(L,set).cues}
 },
 cover:set=>{
  const p=P+'c-';
  const {words,names}=normSet(set);
  return svgWrap('0 0 560 300',defs(p)+'<g stroke="none"><g clip-path="url(#'+p+'stage)">'+
   '<g clip-path="url(#'+p+'leftClip)">'+
    '<rect x="0" y="0" width="278" height="300" fill="url(#'+p+'skyWin)"/>'+
    '<rect x="0" y="156" width="278" height="18" fill="#cbd5e1"/>'+
    '<rect x="0" y="172" width="278" height="128" fill="url(#'+p+'soilLeft)"/>'+
    '<ellipse cx="144" cy="216" rx="52" ry="26" fill="#2c190e" stroke="#7c5434" stroke-width="2.2"/>'+
    '<g transform="translate(144,216)">'+animalRestingArt()+'</g>'+
    (words?'<rect x="18" y="254" width="242" height="36" rx="10" fill="#ffffff" stroke="#1e3a8a" stroke-width="2.2"/><text class="sg-lbl" x="139" y="279" text-anchor="middle" font-size="22" fill="#1e3a8a">'+names[0]+'</text>':'')+
   '</g>'+
   '<g clip-path="url(#'+p+'rightClip)">'+
    '<rect x="282" y="0" width="278" height="300" fill="url(#'+p+'skyWarm)"/>'+
    '<circle cx="510" cy="54" r="24" fill="#fde047" stroke="#f59e0b" stroke-width="2"/>'+
    '<path d="M282 174 Q366 156 444 168 Q502 158 560 168 L560 186 L282 186 Z" fill="#f3cf8a"/>'+
    palmTreeArt(516,172,0.92)+
    '<rect x="282" y="180" width="278" height="120" fill="url(#'+p+'waterWarm)"/>'+
    '<g transform="translate(362,196)">'+waterBirdArt(1.05)+'</g>'+
    '<g transform="translate(432,208)">'+waterBirdArt(0.95)+'</g>'+
    (words?'<rect x="300" y="254" width="242" height="36" rx="10" fill="#ffffff" stroke="#0f766e" stroke-width="2.2"/><text class="sg-lbl" x="421" y="279" text-anchor="middle" font-size="22" fill="#0f766e">'+names[1]+'</text>':'')+
   '</g>'+
   '<rect x="278" y="0" width="4" height="300" fill="#ffffff"/>'+
  '</g></g>');
 }
});
})();
