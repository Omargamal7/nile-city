// Grade 6 Science reusable scene: Gut Journey (food path vs trachea, saliva starch iodine test, villi absorption + liver/bile).
// Pure inline SVG; zero external assets; zero lesson-specific sentences or right-answer knowledge.
;(()=>{
const P='g6gj-';
const svgBox=body=>`<svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${body}</svg>`;

function defs(){
 return `<defs>
  <linearGradient id="${P}bg" x1="0" y1="0" x2="0" y2="1">
   <stop offset="0%" stop-color="#fffbeb"/><stop offset="100%" stop-color="#fef3c7"/>
  </linearGradient>
  <linearGradient id="${P}liver" x1="0" y1="0" x2="1" y2="1">
   <stop offset="0%" stop-color="#b45309"/><stop offset="100%" stop-color="#7c2d12"/>
  </linearGradient>
 </defs>`;
}

function pathView(){
 return `<g id="${P}layer-path">
  <rect x="24" y="22" width="512" height="256" rx="14" fill="#fff" stroke="#fcd34d" stroke-width="2"/>
  <text x="280" y="46" text-anchor="middle" font-size="14" font-weight="800" fill="#78350f">Food Path vs Air Path</text>

  <rect x="52" y="72" width="90" height="44" rx="12" fill="#fed7aa" stroke="#ea580c" stroke-width="2"/>
  <text x="97" y="99" text-anchor="middle" font-size="12" font-weight="800" fill="#9a3412">Mouth</text>

  <line x1="142" y1="94" x2="206" y2="94" stroke="#ea580c" stroke-width="6"/>
  <rect x="206" y="72" width="110" height="44" rx="12" fill="#ffedd5" stroke="#c2410c" stroke-width="2"/>
  <text x="261" y="99" text-anchor="middle" font-size="12" font-weight="800" fill="#9a3412">Oesophagus</text>

  <line x1="115" y1="116" x2="115" y2="164" stroke="#0284c7" stroke-width="4" stroke-dasharray="5 4"/>
  <rect x="52" y="164" width="122" height="40" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
  <text x="113" y="188" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">Trachea (Air only)</text>

  <line x1="316" y1="94" x2="366" y2="94" stroke="#ea580c" stroke-width="6"/>
  <rect x="366" y="68" width="136" height="54" rx="22" fill="#fdba74" stroke="#9a3412" stroke-width="2.5"/>
  <text x="434" y="92" text-anchor="middle" font-size="12" font-weight="800" fill="#7c2d12">Stomach</text>
  <text x="434" y="109" text-anchor="middle" font-size="10" font-weight="700" fill="#7c2d12">(person's upper-left)</text>

  <path d="M434 122 L434 162 L352 162" fill="none" stroke="#ea580c" stroke-width="6"/>
  <rect x="210" y="142" width="142" height="44" rx="12" fill="#fef08a" stroke="#ca8a04" stroke-width="2"/>
  <text x="281" y="168" text-anchor="middle" font-size="12" font-weight="800" fill="#713f12">Small Intestine</text>

  <line x1="281" y1="186" x2="281" y2="210" stroke="#16a34a" stroke-width="6"/>
  <rect x="210" y="210" width="142" height="44" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
  <text x="281" y="236" text-anchor="middle" font-size="12" font-weight="800" fill="#166534">Large Intestine</text>

  <line x1="352" y1="232" x2="394" y2="232" stroke="#64748b" stroke-width="6"/>
  <rect x="394" y="210" width="108" height="44" rx="12" fill="#e2e8f0" stroke="#475569" stroke-width="2"/>
  <text x="448" y="236" text-anchor="middle" font-size="12" font-weight="800" fill="#1e293b">Rectum → Anus</text>

  <circle id="${P}bolus" cx="97" cy="94" r="10" fill="#f97316" stroke="#7c2d12" stroke-width="2"/>
  <text id="${P}path-note" x="113" y="238" text-anchor="middle" font-size="11" font-weight="800" fill="#9a3412">Start: Mouth</text>
 </g>`;
}

function salivaView(){
 return `<g id="${P}layer-saliva">
  <rect x="24" y="22" width="512" height="256" rx="14" fill="#fff" stroke="#fcd34d" stroke-width="2"/>
  <text x="280" y="46" text-anchor="middle" font-size="14" font-weight="800" fill="#78350f">Virtual Iodine Test: Starch vs Saliva</text>

  <g transform="translate(88,68)">
   <rect x="0" y="0" width="148" height="176" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>
   <text x="74" y="24" text-anchor="middle" font-size="12" font-weight="800" fill="#0f172a">Tube A: Water + Starch</text>
   <rect x="52" y="38" width="44" height="102" rx="16" fill="#fff" stroke="#475569" stroke-width="2.5"/>
   <rect id="${P}tube-water" x="55" y="76" width="38" height="60" rx="12" fill="#fde68a"/>
   <text id="${P}tag-water" x="74" y="160" text-anchor="middle" font-size="11" font-weight="800" fill="#475569">Before iodine</text>
  </g>

  <g transform="translate(324,68)">
   <rect x="0" y="0" width="148" height="176" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>
   <text x="74" y="24" text-anchor="middle" font-size="12" font-weight="800" fill="#0f172a">Tube B: Saliva + Starch</text>
   <rect x="52" y="38" width="44" height="102" rx="16" fill="#fff" stroke="#475569" stroke-width="2.5"/>
   <rect id="${P}tube-saliva" x="55" y="76" width="38" height="60" rx="12" fill="#fde68a"/>
   <text id="${P}tag-saliva" x="74" y="160" text-anchor="middle" font-size="11" font-weight="800" fill="#475569">Before iodine</text>
  </g>

  <text id="${P}saliva-msg" x="280" y="264" text-anchor="middle" font-size="11" font-weight="800" fill="#92400e">Iodine turns blue-black if starch remains</text>
 </g>`;
}

function villiView(){
 return `<g id="${P}layer-villi">
  <rect x="24" y="22" width="512" height="256" rx="14" fill="#fff" stroke="#fcd34d" stroke-width="2"/>
  <text x="280" y="46" text-anchor="middle" font-size="14" font-weight="800" fill="#78350f">Small Intestine Villi &amp; Liver</text>

  <g transform="translate(46,68)">
   <rect width="214" height="168" rx="12" fill="#fefce8" stroke="#eab308" stroke-width="2"/>
   <text x="107" y="22" text-anchor="middle" font-size="12" font-weight="800" fill="#713f12">Folded Villi Surface</text>
   <path d="M18 128 Q32 62 46 128 Q60 62 74 128 Q88 62 102 128 Q116 62 130 128 Q144 62 158 128 Q172 62 186 128" fill="#fde047" stroke="#ca8a04" stroke-width="3"/>
   <circle cx="46" cy="112" r="4" fill="#dc2626"/>
   <circle cx="102" cy="112" r="4" fill="#dc2626"/>
   <circle cx="158" cy="112" r="4" fill="#dc2626"/>
   <text x="107" y="152" text-anchor="middle" font-size="11" font-weight="700" fill="#854d0e">Huge surface area + blood</text>
  </g>

  <g transform="translate(292,68)">
   <rect width="222" height="168" rx="12" fill="#fff7ed" stroke="#f97316" stroke-width="2"/>
   <text x="111" y="22" text-anchor="middle" font-size="12" font-weight="800" fill="#9a3412">Liver &amp; Bile</text>
   <path d="M36 96 C36 60 112 52 178 72 C194 92 174 122 110 120 C68 120 36 114 36 96 Z" fill="url(#${P}liver)"/>
   <text x="110" y="96" text-anchor="middle" font-size="13" font-weight="800" fill="#fff">Liver</text>
   <circle cx="62" cy="138" r="7" fill="#84cc16"/>
   <circle cx="80" cy="142" r="5" fill="#84cc16"/>
   <circle cx="96" cy="136" r="6" fill="#84cc16"/>
   <text x="150" y="142" text-anchor="middle" font-size="10" font-weight="800" fill="#4d7c0f">Bile splits fat drops</text>
  </g>

  <text id="${P}villi-note" x="280" y="260" text-anchor="middle" font-size="11" font-weight="800" fill="#7c2d12">Small nutrients cross villi into blood</text>
 </g>`;
}

function build(set){
 const mode=set?.mode||'path';
 return svgBox(defs()+`<rect width="560" height="300" fill="url(#${P}bg)"/>`+
  `<g id="${P}w-path" style="display:${mode==='path'?'inline':'none'}">${pathView()}</g>`+
  `<g id="${P}w-saliva" style="display:${mode==='saliva'?'inline':'none'}">${salivaView()}</g>`+
  `<g id="${P}w-villi" style="display:${mode==='villi'?'inline':'none'}">${villiView()}</g>`
 );
}

function showMode(name){
 for(const k of ['path','saliva','villi']){
  const el=document.getElementById(P+'w-'+k);
  if(el)el.style.display=(k===name)?'inline':'none';
 }
}
function moveBolus(cx,cy,note){
 const b=document.getElementById(P+'bolus'),n=document.getElementById(P+'path-note');
 if(b){b.setAttribute('cx',String(cx));b.setAttribute('cy',String(cy));}
 if(n)n.textContent=note;
}

const states={
 path_guess:()=>{showMode('path');moveBolus(97,94,'Start: Mouth');},
 path_oesophagus:()=>{showMode('path');moveBolus(261,94,'Oesophagus → Stomach');},
 path_stomach:()=>{showMode('path');moveBolus(434,94,'Stomach (upper-left)');},
 path_small:()=>{showMode('path');moveBolus(281,164,'Small intestine: absorb');},
 path_large:()=>{showMode('path');moveBolus(281,232,'Large intestine: water');},
 saliva_ready:()=>{showMode('saliva');const w=document.getElementById(P+'tube-water'),s=document.getElementById(P+'tube-saliva'),tw=document.getElementById(P+'tag-water'),ts=document.getElementById(P+'tag-saliva');if(w)w.setAttribute('fill','#fde68a');if(s)s.setAttribute('fill','#fde68a');if(tw)tw.textContent='Before iodine';if(ts)ts.textContent='Before iodine';},
 saliva_iodine:()=>{showMode('saliva');const w=document.getElementById(P+'tube-water'),s=document.getElementById(P+'tube-saliva'),tw=document.getElementById(P+'tag-water'),ts=document.getElementById(P+'tag-saliva');if(w)w.setAttribute('fill','#1e1b4b');if(s)s.setAttribute('fill','#d97706');if(tw)tw.textContent='Blue-black (starch)';if(ts)ts.textContent='Yellow-brown (broken down)';},
 villi_show:()=>{showMode('villi');}
};

const mv=(from,to,ms=1300)=>({from,to,ms,play:()=>[],cues:()=>[[Math.round(ms*0.5),()=>states[to]?.()]]});

scene('g6sc-gut-journey',{
 set:{mode:'path'},
 things:['bolus','dropper','villus'],
 draw:(L,set)=>L.full(build(set))+
  `<div class="pkPiece" id="bolus" style="left:110px;top:94px;width:90px;height:60px;transform:translate(-50%,-50%)" role="button" tabindex="0" aria-label="Food bolus" data-tap="bolus"></div>`+
  `<div class="pkPiece" id="dropper" style="left:280px;top:140px;width:140px;height:120px;transform:translate(-50%,-50%)" role="button" tabindex="0" aria-label="Iodine dropper" data-tap="dropper"></div>`+
  `<div class="pkPiece" id="villus" style="left:155px;top:150px;width:180px;height:120px;transform:translate(-50%,-50%)" role="button" tabindex="0" aria-label="Villi surface" data-tap="villus"></div>`,
 states,
 moves:{
  swallow_food:mv('path_guess','path_oesophagus',1200),
  to_stomach:mv('path_oesophagus','path_stomach',1200),
  to_small_int:mv('path_stomach','path_small',1200),
  to_large_int:mv('path_small','path_large',1200),
  add_iodine_both:mv('saliva_ready','saliva_iodine',1400),
  compare_villi:mv('villi_show','villi_show',1000)
 },
 cover:set=>build(set)
});
})();
