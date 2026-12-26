// Fox ears scene: fennec fox in the hot desert cooling down through huge ears.
// Teaches S2-2 (M26 desert pages):
//   - A fennec fox has huge ears.
//   - Warm blood flows into the thin ears, and desert wind carries the heat away so the fox becomes cooler.
// All helpers stay local to this file; no sentences, no right answers, no network calls, no endless timers.
;(function(){
const K=scienceKit,P='fox-ears-';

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

function defs(p){
 return '<defs>'+
  '<clipPath id="'+p+'stage"><rect x="0" y="0" width="560" height="300"/></clipPath>'+
  '<linearGradient id="'+p+'skyHot" x1="0" y1="0" x2="0" y2="1">'+
   '<stop offset="0%" stop-color="#f59e0b"/><stop offset="48%" stop-color="#fcd34d"/><stop offset="100%" stop-color="#fef3c7"/>'+
  '</linearGradient>'+
  '<linearGradient id="'+p+'skyBreeze" x1="0" y1="0" x2="0" y2="1">'+
   '<stop offset="0%" stop-color="#60a5fa"/><stop offset="56%" stop-color="#bae6fd"/><stop offset="100%" stop-color="#fef3c7"/>'+
  '</linearGradient>'+
  '<linearGradient id="'+p+'sand" x1="0" y1="0" x2="0" y2="1">'+
   '<stop offset="0%" stop-color="#f3c982"/><stop offset="55%" stop-color="#dfa65a"/><stop offset="100%" stop-color="#b97f39"/>'+
  '</linearGradient>'+
  '<radialGradient id="'+p+'heatGlow" cx="50%" cy="50%" r="50%">'+
   '<stop offset="0%" stop-color="#ef4444" stop-opacity=".42"/><stop offset="65%" stop-color="#f97316" stop-opacity=".18"/><stop offset="100%" stop-color="#f97316" stop-opacity="0"/>'+
  '</radialGradient>'+
  '<radialGradient id="'+p+'coolGlow" cx="50%" cy="50%" r="50%">'+
   '<stop offset="0%" stop-color="#38bdf8" stop-opacity=".40"/><stop offset="65%" stop-color="#7dd3fc" stop-opacity=".18"/><stop offset="100%" stop-color="#7dd3fc" stop-opacity="0"/>'+
  '</radialGradient>'+
 '</defs>';
}

function fennecFoxArt(){
 return '<g stroke="none">'+
  // Ground shadow
  '<ellipse cx="272" cy="272" rx="76" ry="12" fill="#7c4a1d" opacity=".28"/>'+
  // Fluffy fennec tail curled to left
  '<path d="M234 244 Q186 246 176 218 Q174 198 196 206 Q216 214 234 228 Z" fill="#f3d8b1" stroke="#b0834c" stroke-width="1.6"/>'+
  '<path d="M176 218 Q174 198 194 205 Q186 214 182 224 Z" fill="#5c4033"/>'+
  // Compact sandy-cream body
  '<path d="M230 206 Q272 192 310 212 Q322 238 308 264 L236 264 Q220 242 230 206 Z" fill="#f6dfc0" stroke="#b0834c" stroke-width="1.6"/>'+
  // Soft cream chest
  '<ellipse cx="274" cy="236" rx="22" ry="24" fill="#fff7ea"/>'+
  // Front paws
  '<path d="M254 248 L250 270 Q256 274 263 270 L264 248 Z" fill="#f6dfc0" stroke="#b0834c" stroke-width="1.4"/>'+
  '<path d="M286 248 L286 270 Q293 274 299 270 L296 248 Z" fill="#f6dfc0" stroke="#b0834c" stroke-width="1.4"/>'+

  // HUGE Left Ear (outer + pale inner ear)
  '<path d="M244 156 Q192 108 188 46 Q226 68 260 132 Z" fill="#edd0a5" stroke="#9e723d" stroke-width="1.8" stroke-linejoin="round"/>'+
  '<path d="M242 148 Q204 108 198 62 Q226 82 252 132 Z" fill="#fde9d2"/>'+
  // HUGE Right Ear (outer + pale inner ear)
  '<path d="M304 156 Q356 108 360 46 Q322 68 288 132 Z" fill="#edd0a5" stroke="#9e723d" stroke-width="1.8" stroke-linejoin="round"/>'+
  '<path d="M306 148 Q344 108 350 62 Q322 82 296 132 Z" fill="#fde9d2"/>'+

  // Branching warm blood vessels inside BOTH huge ears (revealed during cool -> cooled)
  '<g data-art="earBlood" class="fe-anim" fill="none" stroke="#dc2626" stroke-linecap="round" opacity="0">'+
   // Left ear vessels
   '<path d="M240 144 Q224 114 206 74" stroke-width="3.2"/>'+
   '<path d="M230 124 Q216 116 208 104" stroke-width="2.2"/>'+
   '<path d="M222 106 Q230 96 226 84" stroke-width="2.0"/>'+
   '<path d="M236 134 Q244 118 242 104" stroke-width="2.0"/>'+
   '<path d="M216 94 Q208 88 202 82" stroke-width="1.8"/>'+
   // Right ear vessels
   '<path d="M308 144 Q324 114 342 74" stroke-width="3.2"/>'+
   '<path d="M318 124 Q332 116 340 104" stroke-width="2.2"/>'+
   '<path d="M326 106 Q318 96 322 84" stroke-width="2.0"/>'+
   '<path d="M312 134 Q304 118 306 104" stroke-width="2.0"/>'+
   '<path d="M332 94 Q340 88 346 82" stroke-width="1.8"/>'+
  '</g>'+

  // Head
  '<path d="M236 164 Q238 132 274 132 Q310 132 312 164 Q306 196 274 202 Q242 196 236 164 Z" fill="#f7e2c4" stroke="#9e723d" stroke-width="1.7"/>'+
  // Cheeks
  '<ellipse cx="252" cy="176" rx="11" ry="7" fill="#fff7ea"/>'+
  '<ellipse cx="296" cy="176" rx="11" ry="7" fill="#fff7ea"/>'+
  // Bright dark eyes
  '<circle cx="258" cy="162" r="5.5" fill="#1e1b18"/><circle cx="256.5" cy="160" r="1.8" fill="#ffffff"/>'+
  '<circle cx="290" cy="162" r="5.5" fill="#1e1b18"/><circle cx="288.5" cy="160" r="1.8" fill="#ffffff"/>'+
  // Pointed fennec nose
  '<path d="M268 179 L280 179 L274 186 Z" fill="#292524"/>'+
  // Warm panting tongue (visible in `warm`, disappears in `cooled`)
  '<g data-art="warmMouth" class="fe-anim">'+
   '<path d="M267 190 Q274 195 281 190" fill="none" stroke="#573d24" stroke-width="1.5" stroke-linecap="round"/>'+
   '<path d="M270 192 Q274 204 278 192 Z" fill="#f43f5e"/>'+
  '</g>'+
  // Calm happy smile (visible in `cooled`)
  '<g data-art="coolMouth" class="fe-anim" opacity="0">'+
   '<path d="M266 189 Q274 196 282 189" fill="none" stroke="#573d24" stroke-width="1.8" stroke-linecap="round"/>'+
  '</g>'+
 '</g>';
}

function buildScene(p){
 const body=defs(p)+
  '<g stroke="none"><g clip-path="url(#'+p+'stage)">'+
   // Desert sky (hot amber -> breezy cool-tinted desert sky)
   '<rect data-art="skyHot" class="fe-anim" x="0" y="0" width="560" height="300" fill="url(#'+p+'skyHot)"/>'+
   '<rect data-art="skyBreeze" class="fe-anim" x="0" y="0" width="560" height="300" fill="url(#'+p+'skyBreeze)" opacity="0"/>'+
   // Desert sun
   '<circle cx="496" cy="52" r="34" fill="#fef08a" opacity=".42"/>'+
   '<circle cx="496" cy="52" r="21" fill="#fde047" stroke="#f59e0b" stroke-width="2"/>'+
   // Desert dunes
   '<path d="M0 202 Q116 164 242 192 Q368 164 560 194 L560 300 L0 300 Z" fill="#e5b164"/>'+
   '<path d="M0 222 Q160 198 320 218 Q448 202 560 216 L560 300 L0 300 Z" fill="url(#'+p+'sand)"/>'+

   // Body heat vs cool aura behind fox
   '<ellipse data-art="heatGlow" class="fe-anim" cx="274" cy="212" rx="108" ry="66" fill="url(#'+p+'heatGlow)"/>'+
   '<ellipse data-art="coolGlow" class="fe-anim" cx="274" cy="212" rx="108" ry="66" fill="url(#'+p+'coolGlow)" opacity="0"/>'+

   // Fennec fox
   fennecFoxArt()+

   // Sweeping wind ribbons flowing across the huge ears
   '<g data-art="windStreams" class="fe-anim" fill="none" stroke="#0284c7" stroke-linecap="round" opacity="0">'+
    '<path d="M126 78 Q186 68 242 78 Q298 88 358 76" stroke-width="3.6" opacity=".88"/>'+
    '<path d="M118 104 Q180 94 246 106 Q304 116 366 102" stroke-width="3.2" opacity=".82"/>'+
    '<path d="M132 130 Q192 122 252 132 Q310 140 370 128" stroke-width="2.8" opacity=".76"/>'+
    // crisp arrowheads showing wind direction left -> right
    '<polygon points="184,74 172,68 172,80" fill="#0284c7" stroke="none"/>'+
    '<polygon points="178,100 166,94 166,106" fill="#0284c7" stroke="none"/>'+
   '</g>'+

   // Heat waves carried away downwind from the ears
   '<g data-art="heatEscape" class="fe-anim" fill="none" stroke="#ea580c" stroke-width="3.4" stroke-linecap="round" opacity="0">'+
    '<path d="M358 74 Q374 62 390 74 Q406 86 422 72"/>'+
    '<path d="M366 102 Q382 90 398 102 Q414 114 430 100"/>'+
    '<path d="M362 130 Q378 118 394 130 Q410 142 426 128"/>'+
    '<polygon points="432,70 418,65 422,78" fill="#ea580c" stroke="none"/>'+
    '<polygon points="440,98 426,93 430,106" fill="#ea580c" stroke="none"/>'+
   '</g>'+

   // Top-left Status Pill (>= 22 SVG units -> >= 13.2 CSS px at 360px)
   '<g data-art="statusPill">'+
    '<rect data-art="statusBg" x="14" y="12" width="136" height="36" rx="10" fill="#fff1f2" stroke="#dc2626" stroke-width="2"/>'+
    '<text data-art="statusTxt" class="fe-lbl" x="82" y="37" text-anchor="middle" font-size="22" fill="#991b1b">HOT</text>'+
   '</g>'+

   // Mechanism labels (hidden in `warm`, revealed in sequence during `cool`, shown cleanly in `cooled`; >= 20 SVG units -> >= 12.0 CSS px at 360px)
   '<g data-art="lblBlood" class="fe-anim" opacity="0">'+
    '<line x1="168" y1="74" x2="212" y2="86" stroke="#b91c1c" stroke-width="2.4" stroke-linecap="round"/>'+
    '<rect x="14" y="56" width="154" height="34" rx="9" fill="#fff1f2" fill-opacity=".96" stroke="#dc2626" stroke-width="2"/>'+
    '<text class="fe-lbl" x="91" y="80" text-anchor="middle" font-size="20" fill="#991b1b">WARM BLOOD</text>'+
   '</g>'+
   '<g data-art="lblWind" class="fe-anim" opacity="0">'+
    '<rect x="14" y="102" width="96" height="34" rx="9" fill="#f0f9ff" fill-opacity=".96" stroke="#0284c7" stroke-width="2"/>'+
    '<text class="fe-lbl" x="62" y="126" text-anchor="middle" font-size="20" fill="#075985">WIND</text>'+
   '</g>'+
   '<g data-art="lblHeat" class="fe-anim" opacity="0">'+
    '<rect x="412" y="116" width="134" height="34" rx="9" fill="#fff7ed" fill-opacity=".96" stroke="#ea580c" stroke-width="2"/>'+
    '<text class="fe-lbl" x="479" y="140" text-anchor="middle" font-size="20" fill="#9a3412">HEAT OUT</text>'+
   '</g>'+
  '</g></g>';
 return svgWrap('0 0 560 300',body);
}

function applyState(L,name){
 setTf(L,'windStreams','translate(0px,0px)');
 setTf(L,'heatEscape','translate(0px,0px)');
 if(name==='warm'){
  setOp(L,'skyHot',1);setOp(L,'skyBreeze',0);
  setOp(L,'heatGlow',1);setOp(L,'coolGlow',0);
  setOp(L,'earBlood',0);
  setOp(L,'windStreams',0);
  setOp(L,'heatEscape',0);
  setOp(L,'warmMouth',1);setOp(L,'coolMouth',0);
  setOp(L,'lblBlood',0);setOp(L,'lblWind',0);setOp(L,'lblHeat',0);
  setTxt(L,'statusTxt','HOT');
  setAttr(L,'statusBg','fill','#fff1f2');setAttr(L,'statusBg','stroke','#dc2626');setAttr(L,'statusTxt','fill','#991b1b');
 }else{
  setOp(L,'skyHot',0);setOp(L,'skyBreeze',1);
  setOp(L,'heatGlow',0);setOp(L,'coolGlow',1);
  setOp(L,'earBlood',1);
  setOp(L,'windStreams',1);
  setOp(L,'heatEscape',1);
  setOp(L,'warmMouth',0);setOp(L,'coolMouth',1);
  setOp(L,'lblBlood',1);setOp(L,'lblWind',1);setOp(L,'lblHeat',1);
  setTxt(L,'statusTxt','COOLER');
  setAttr(L,'statusBg','fill','#ecfeff');setAttr(L,'statusBg','stroke','#0891b2');setAttr(L,'statusTxt','fill','#155e75');
 }
}

function moveCool(L){
 const ms=3600;
 const play=[
  // 1. Warm blood flows into the huge ears
  key(L,'earBlood',timed([[0,{opacity:0}],[0.12,{opacity:0.4}],[0.34,{opacity:1}],[1,{opacity:1}]]),0,ms),
  key(L,'lblBlood',timed([[0,{opacity:0}],[0.16,{opacity:0}],[0.34,{opacity:1}],[1,{opacity:1}]]),0,ms),
  // 2. Wind sweeps across the ears
  key(L,'windStreams',timed([
   [0,{opacity:0,transform:'translate(-26px,0px)'}],
   [0.24,{opacity:0,transform:'translate(-26px,0px)'}],
   [0.42,{opacity:1,transform:'translate(-10px,0px)'}],
   [0.72,{opacity:1,transform:'translate(8px,0px)'}],
   [1,{opacity:1,transform:'translate(0px,0px)'}]
  ]),0,ms),
  key(L,'lblWind',timed([[0,{opacity:0}],[0.30,{opacity:0}],[0.46,{opacity:1}],[1,{opacity:1}]]),0,ms),
  // 3. Heat leaves the ears with the wind
  key(L,'heatEscape',timed([
   [0,{opacity:0,transform:'translate(-16px,4px)'}],
   [0.42,{opacity:0,transform:'translate(-16px,4px)'}],
   [0.64,{opacity:1,transform:'translate(6px,-2px)'}],
   [0.86,{opacity:1,transform:'translate(12px,-4px)'}],
   [1,{opacity:1,transform:'translate(0px,0px)'}]
  ]),0,ms),
  key(L,'lblHeat',timed([[0,{opacity:0}],[0.48,{opacity:0}],[0.66,{opacity:1}],[1,{opacity:1}]]),0,ms),
  // 4. Fox cools down
  key(L,'skyHot',timed([[0,{opacity:1}],[0.48,{opacity:1}],[0.86,{opacity:0}],[1,{opacity:0}]]),0,ms),
  key(L,'skyBreeze',timed([[0,{opacity:0}],[0.48,{opacity:0}],[0.86,{opacity:1}],[1,{opacity:1}]]),0,ms),
  key(L,'heatGlow',timed([[0,{opacity:1}],[0.52,{opacity:0.85}],[0.86,{opacity:0}],[1,{opacity:0}]]),0,ms),
  key(L,'coolGlow',timed([[0,{opacity:0}],[0.54,{opacity:0}],[0.88,{opacity:1}],[1,{opacity:1}]]),0,ms),
  key(L,'warmMouth',timed([[0,{opacity:1}],[0.68,{opacity:1}],[0.82,{opacity:0}],[1,{opacity:0}]]),0,ms),
  key(L,'coolMouth',timed([[0,{opacity:0}],[0.68,{opacity:0}],[0.82,{opacity:1}],[1,{opacity:1}]]),0,ms)
 ];
 const cues=[
  [0,()=>{
   setTxt(L,'statusTxt','HOT');
   setAttr(L,'statusBg','fill','#fff1f2');setAttr(L,'statusBg','stroke','#dc2626');setAttr(L,'statusTxt','fill','#991b1b');
  }],
  [Math.round(ms*0.76),()=>{
   setTxt(L,'statusTxt','COOLER');
   setAttr(L,'statusBg','fill','#ecfeff');setAttr(L,'statusBg','stroke','#0891b2');setAttr(L,'statusTxt','fill','#155e75');
  }]
 ];
 cues.sort((a,b)=>a[0]-b[0]);
 return {ms,play:filterKeys(play),cues};
}

scene('fox-ears',{
 set:{},
 things:[],
 draw:(L)=>L.full(buildScene(P)),
 states:{
  warm:(L)=>applyState(L,'warm'),
  cooled:(L)=>applyState(L,'cooled')
 },
 moves:{
  cool:{from:'warm',to:'cooled',ms:3600,play:(L)=>moveCool(L).play,cues:(L)=>moveCool(L).cues}
 },
 cover:()=>{
  const p=P+'c-';
  return svgWrap('0 0 560 300',defs(p)+'<g stroke="none"><g clip-path="url(#'+p+'stage)">'+
   '<rect x="0" y="0" width="560" height="300" fill="url(#'+p+'skyBreeze)"/>'+
   '<circle cx="496" cy="52" r="21" fill="#fde047" stroke="#f59e0b" stroke-width="2"/>'+
   '<path d="M0 202 Q116 164 242 192 Q368 164 560 194 L560 300 L0 300 Z" fill="#e5b164"/>'+
   '<path d="M0 222 Q160 198 320 218 Q448 202 560 216 L560 300 L0 300 Z" fill="url(#'+p+'sand)"/>'+
   fennecFoxArt().replace('opacity="0"','opacity="1"')+
   '<g fill="none" stroke="#0284c7" stroke-width="3.2" stroke-linecap="round">'+
    '<path d="M126 78 Q186 68 242 78 Q298 88 358 76"/>'+
    '<path d="M118 104 Q180 94 246 106 Q304 116 366 102"/>'+
   '</g>'+
   '<g fill="none" stroke="#ea580c" stroke-width="3.2" stroke-linecap="round">'+
    '<path d="M358 74 Q374 62 390 74 Q406 86 422 72"/>'+
    '<path d="M366 102 Q382 90 398 102 Q414 114 430 100"/>'+
   '</g>'+
  '</g></g>');
 }
});
})();
