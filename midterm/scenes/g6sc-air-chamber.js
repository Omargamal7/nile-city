// Grade 6 Science reusable scene: Air Chamber (combustion, gas mix, water displacement, limewater, bellows, Benban solar).
// Pure inline SVG; zero external assets; zero lesson-specific sentences or right-answer knowledge.
;(()=>{
const P='g6ac-';
const svgBox=(body)=>`<svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg" stroke="none" aria-hidden="true">${body}</svg>`;

function defs(){
 return `<defs>
  <linearGradient id="${P}bg" x1="0" y1="0" x2="0" y2="1">
   <stop offset="0%" stop-color="#f1f5f9"/><stop offset="100%" stop-color="#e2e8f0"/>
  </linearGradient>
  <linearGradient id="${P}bench" x1="0" y1="0" x2="0" y2="1">
   <stop offset="0%" stop-color="#c9a87c"/><stop offset="100%" stop-color="#9c7a4c"/>
  </linearGradient>
  <linearGradient id="${P}glass" x1="0" y1="0" x2="1" y2="0">
   <stop offset="0%" stop-color="#ffffff" stop-opacity=".55"/>
   <stop offset="45%" stop-color="#bae6fd" stop-opacity=".14"/>
   <stop offset="100%" stop-color="#ffffff" stop-opacity=".42"/>
  </linearGradient>
  <radialGradient id="${P}shadow"><stop offset="0%" stop-color="#334155" stop-opacity=".34"/><stop offset="100%" stop-color="#334155" stop-opacity="0"/></radialGradient>
  <linearGradient id="${P}wax"><stop offset="0%" stop-color="#dc9b34"/><stop offset="28%" stop-color="#fff1bd"/><stop offset="72%" stop-color="#fce4a2"/><stop offset="100%" stop-color="#cf8c35"/></linearGradient>
  <radialGradient id="${P}flame" cx="50%" cy="70%" r="55%">
   <stop offset="0%" stop-color="#fffef0"/>
   <stop offset="45%" stop-color="#fde047"/>
   <stop offset="100%" stop-color="#f97316"/>
  </radialGradient>
  <linearGradient id="${P}water" x1="0" y1="0" x2="0" y2="1">
   <stop offset="0%" stop-color="#bae6fd"/><stop offset="100%" stop-color="#38bdf8"/>
  </linearGradient>
  <linearGradient id="${P}milky" x1="0" y1="0" x2="0" y2="1">
   <stop offset="0%" stop-color="#f8fafc"/><stop offset="100%" stop-color="#cbd5e1"/>
  </linearGradient>
 </defs>`;
}

function flameSvg(cx,topY,scale=1,opacity=1){
 return `<g class="${P}flame" data-flame opacity="${opacity}" transform="translate(${cx},${topY}) scale(${scale})">
  <path d="M0 -30 C11 -14 12 2 0 10 C-12 2 -11 -14 0 -30 Z" fill="url(#${P}flame)"/>
  <path d="M0 -18 C5 -9 5 0 0 6 C-5 0 -5 -9 0 -18 Z" fill="#fef9c3"/>
 </g>`;
}

function candleJar(id,cx,label,kind){
 // kind: 'open' | 'gap' | 'sealed'
 const jar = kind==='open'
  ? `<path d="M${cx-48} 214 L${cx-48} 102 M${cx+48} 214 L${cx+48} 102" fill="none" stroke="#475569" stroke-width="2.5"/>`
  : kind==='gap'
   ? `<path d="M${cx-48} 206 L${cx-48} 96 Q${cx} 74 ${cx+48} 96 L${cx+48} 206" fill="url(#${P}glass)" stroke="#475569" stroke-width="2.5"/>
      <rect x="${cx-44}" y="206" width="14" height="8" rx="2" fill="#64748b"/>
      <rect x="${cx+30}" y="206" width="14" height="8" rx="2" fill="#64748b"/>`
   : `<path d="M${cx-48} 214 L${cx-48} 96 Q${cx} 74 ${cx+48} 96 L${cx+48} 214 Z" fill="url(#${P}glass)" stroke="#334155" stroke-width="2.8"/>
      <rect x="${cx-52}" y="210" width="104" height="6" rx="2" fill="#1e293b"/>`;
 return `<g id="${P}${id}">
  <ellipse cx="${cx}" cy="218" rx="67" ry="13" fill="url(#${P}shadow)"/>
  ${jar}
  <path d="M${cx-39} 106V197" stroke="#fff" stroke-opacity=".78" stroke-width="5" stroke-linecap="round" fill="none"/>
  <path d="M${cx+40} 110V197" stroke="#8fafc2" stroke-opacity=".48" stroke-width="3" stroke-linecap="round" fill="none"/>
  <rect x="${cx-12}" y="160" width="24" height="52" rx="4" fill="url(#${P}wax)" stroke="#d97706" stroke-width="1.5"/>
  <ellipse cx="${cx}" cy="160" rx="12" ry="3.5" fill="#fde68a"/>
  <line x1="${cx}" y1="160" x2="${cx}" y2="152" stroke="#1e293b" stroke-width="2"/>
  <g id="${P}${id}-flame" style="transform-box:fill-box;transform-origin:center bottom">${flameSvg(cx,148,1,1)}</g>
  ${kind==='sealed'?'':`<g id="${P}${id}-flow" style="opacity:0">
   <path d="M${cx-62} 182 Q${cx-41} 190 ${cx-25} 163" fill="none" stroke="#0284c7" stroke-width="3.5" stroke-linecap="round"/>
   <path d="M${cx-34} 166 L${cx-25} 163 L${cx-27} 173" fill="none" stroke="#0284c7" stroke-width="3"/>
   <path d="M${cx+22} 135 Q${cx+42} 110 ${cx+47} 83" fill="none" stroke="#ea580c" stroke-width="3" stroke-linecap="round"/>
   <path d="M${cx+38} 91 L${cx+47} 83 L${cx+50} 96" fill="none" stroke="#ea580c" stroke-width="3"/>
  </g>`}
  <rect x="${cx-64}" y="231" width="128" height="35" rx="8" fill="#0f172a" opacity=".85"/>
  <text x="${cx}" y="255" text-anchor="middle" font-size="22" font-weight="700" fill="#f8fafc">${label}</text>
  <g id="${P}${id}-o2" transform="translate(${cx-36},56)">
   <rect width="72" height="10" rx="5" fill="#cbd5e1"/>
   <rect id="${P}${id}-bar" width="64" height="10" rx="5" fill="#0ea5e9"/>
   <text x="36" y="-5" text-anchor="middle" font-size="22" font-weight="700" fill="#0f172a">O₂</text>
  </g>
 </g>`;
}

function gasMixView(){
 return `<g id="${P}view-mix">
  <rect x="28" y="34" width="265" height="205" rx="14" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
  <text x="160" y="58" text-anchor="middle" font-size="16" font-weight="800" fill="#0f172a">Air mix (100 parts)</text>
  <text x="48" y="96" font-size="16" font-weight="700" fill="#334155" id="${P}label-n2">N₂  78</text>
  <rect x="108" y="83" width="164" height="18" rx="6" fill="#e2e8f0"/>
  <rect id="${P}bar-n2" x="108" y="83" width="128" height="18" rx="6" fill="#64748b"/>
  <text x="48" y="142" font-size="16" font-weight="700" fill="#0369a1" id="${P}label-o2">O₂  21</text>
  <rect x="108" y="129" width="164" height="18" rx="6" fill="#e2e8f0"/>
  <rect id="${P}bar-o2" x="108" y="129" width="35" height="18" rx="6" fill="#0ea5e9"/>
  <text x="48" y="188" font-size="16" font-weight="700" fill="#475569" id="${P}label-other">Other 1</text>
  <rect x="108" y="175" width="164" height="18" rx="6" fill="#e2e8f0"/>
  <rect id="${P}bar-ot" x="108" y="175" width="1.64" height="18" rx=".8" fill="#f59e0b"/>
  <text x="160" y="220" text-anchor="middle" font-size="14" fill="#475569">CO₂ &amp; water vapour vary</text>

  <g transform="translate(320,34)">
   <rect width="212" height="205" rx="14" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
   <text x="106" y="24" text-anchor="middle" font-size="16" font-weight="800" fill="#0f172a">Test Jar</text>
   <path d="M56 168 L56 64 Q106 46 156 64 L156 168 Z" fill="url(#${P}glass)" stroke="#334155" stroke-width="2.5"/>
   <rect id="${P}test-fill" x="58" y="62" width="96" height="104" rx="8" fill="#bae6fd" opacity=".3"/>
   <rect x="96" y="122" width="20" height="44" rx="3" fill="#fef3c7" stroke="#d97706" stroke-width="1.3"/>
   <g id="${P}test-flame" style="transform-box:fill-box;transform-origin:center bottom">${flameSvg(106,112,1.15,1)}</g>
   <rect x="38" y="174" width="136" height="22" rx="6" fill="#0f172a"/>
   <text id="${P}test-label" x="106" y="189" text-anchor="middle" font-size="14" font-weight="700" fill="#f8fafc">O₂ Gas</text>
  </g>
 </g>`;
}

function waterView(){
 return `<g id="${P}view-water">
  <rect x="55" y="140" width="450" height="90" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
  <rect x="58" y="160" width="444" height="67" rx="8" fill="url(#${P}water)" opacity=".75"/>
  <path d="M210 198 L210 56 L350 56 L350 198" fill="url(#${P}glass)" stroke="#334155" stroke-width="3"/>
  <rect id="${P}inv-water" x="213" y="68" width="134" height="128" fill="url(#${P}water)" opacity=".88"/>
  <g id="${P}inv-bubbles" style="opacity:0;transform-box:fill-box;transform-origin:center">
   <circle cx="255" cy="175" r="5" fill="#fff" opacity=".85"/>
   <circle cx="282" cy="150" r="6" fill="#fff" opacity=".85"/>
   <circle cx="268" cy="122" r="5" fill="#fff" opacity=".85"/>
   <circle cx="298" cy="100" r="7" fill="#fff" opacity=".85"/>
  </g>
  <rect x="196" y="20" width="168" height="24" rx="6" fill="#0f172a"/>
  <text id="${P}water-label" x="280" y="36" text-anchor="middle" font-size="14" font-weight="700" fill="#f8fafc">Inverted Water Jar</text>
  <path d="M130 220 Q165 220 190 212 L240 205 L268 188" fill="none" stroke="#475569" stroke-width="6" stroke-linecap="round"/>
  <text x="115" y="275" font-size="18" font-weight="700" fill="#0f172a">Gas tube</text>
 </g>`;
}

function afterView(){
 return `<g id="${P}view-after">
  <g transform="translate(36,36)">
   <rect width="190" height="196" rx="14" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
   <text x="95" y="24" text-anchor="middle" font-size="16" font-weight="800" fill="#0f172a">Jar A: After Burning</text>
   <path d="M52 152 L52 72 L138 72 L138 152 Z" fill="url(#${P}glass)" stroke="#334155" stroke-width="2.4"/>
   <rect id="${P}lime-a" x="55" y="102" width="80" height="48" fill="#e7f3f4"/>
   <text id="${P}lime-a-tag" x="95" y="176" text-anchor="middle" font-size="16" font-weight="700" fill="#0369a1">Clear limewater</text>
  </g>
  <g transform="translate(246,36)">
   <rect width="150" height="196" rx="14" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
   <text x="75" y="24" text-anchor="middle" font-size="16" font-weight="800" fill="#0f172a">Control (No Candle)</text>
   <path d="M36 152 L36 72 L114 72 L114 152 Z" fill="url(#${P}glass)" stroke="#334155" stroke-width="2.4"/>
   <rect x="39" y="102" width="72" height="48" fill="#e7f3f4"/>
   <text x="75" y="176" text-anchor="middle" font-size="16" font-weight="700" fill="#0369a1">Stays clear</text>
  </g>
  <g transform="translate(414,36)">
   <rect width="118" height="196" rx="14" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
   <text x="59" y="24" text-anchor="middle" font-size="16" font-weight="800" fill="#0f172a">Gas changes</text>
   <rect x="15" y="42" width="30" height="118" rx="8" fill="#f1f5f9" stroke="#475569" stroke-width="2"/>
   <rect x="73" y="42" width="30" height="118" rx="8" fill="#f1f5f9" stroke="#475569" stroke-width="2"/>
   <rect id="${P}tube-o2" x="19" y="60" width="22" height="96" rx="4" fill="#0284c7"/>
   <rect id="${P}tube-co2" x="77" y="128" width="22" height="28" rx="4" fill="#f97316"/>
   <text x="30" y="180" text-anchor="middle" font-size="16" font-weight="800" fill="#0369a1">O₂</text>
   <text x="88" y="180" text-anchor="middle" font-size="16" font-weight="800" fill="#9a3412">CO₂</text>
  </g>
 </g>`;
}

function solarView(){
 return `<g id="${P}view-solar">
  <g transform="translate(30,36)">
   <rect width="236" height="196" rx="14" fill="#fff7ed" stroke="#fdba74" stroke-width="2"/>
   <text x="118" y="24" text-anchor="middle" font-size="16" font-weight="800" fill="#9a3412">Bellows + furnace</text>
   <polygon points="40,148 110,126 110,168" fill="#7c2d12"/>
   <path d="M110 147 L154 147" stroke="#38bdf8" stroke-width="5" stroke-dasharray="6 4"/>
   <rect x="150" y="96" width="60" height="72" rx="8" fill="#78716c"/>
   ${flameSvg(180,92,1.2,1)}
   <text x="118" y="185" text-anchor="middle" font-size="14" font-weight="700" fill="#9a3412">More O₂ · hotter flame</text>
  </g>
  <g transform="translate(294,36)">
   <rect width="236" height="196" rx="14" fill="#f0fdf4" stroke="#86efac" stroke-width="2"/>
   <text x="118" y="24" text-anchor="middle" font-size="16" font-weight="800" fill="#166534">Benban Solar Plant</text>
   <circle cx="192" cy="60" r="18" fill="#facc15"/>
   <line x1="172" y1="74" x2="128" y2="104" stroke="#eab308" stroke-width="3" stroke-dasharray="5 4"/>
   <polygon points="44,148 100,104 188,104 142,148" fill="#1d4ed8" stroke="#1e3a8a" stroke-width="2"/>
   <line x1="92" y1="104" x2="72" y2="148" stroke="#93c5fd" stroke-width="1.5"/>
   <line x1="140" y1="104" x2="112" y2="148" stroke="#93c5fd" stroke-width="1.5"/>
   <text x="118" y="185" text-anchor="middle" font-size="14" font-weight="700" fill="#166534">Sunlight → electricity</text>
  </g>
 </g>`;
}

function build(set){
 const mode=set?.mode||'candles';
 return svgBox(defs()+
  `<rect width="560" height="300" fill="url(#${P}bg)"/>`+
  `<rect y="212" width="560" height="88" fill="url(#${P}bench)"/>`+
  `<g id="${P}layer-candles" style="display:${mode==='candles'?'inline':'none'}">`+
   candleJar('open',110,'Open Jar','open')+
   candleJar('gap',280,'Small Gap','gap')+
   candleJar('sealed',450,'Sealed Jar','sealed')+
  `</g>`+
  `<g id="${P}layer-mix" style="display:${mode==='gases'?'inline':'none'}">${gasMixView()}</g>`+
  `<g id="${P}layer-water" style="display:${mode==='water'?'inline':'none'}">${waterView()}</g>`+
  `<g id="${P}layer-after" style="display:${mode==='after'?'inline':'none'}">${afterView()}</g>`+
  `<g id="${P}layer-solar" style="display:${mode==='solar'?'inline':'none'}">${solarView()}</g>`
 );
}

function showLayer(name){
 for(const k of ['candles','mix','water','after','solar']){
  const el=document.getElementById(P+'layer-'+k);
  if(el)el.style.display=(k===name)?'inline':'none';
 }
 if(name==='candles')for(const k of ['open','gap','sealed']){const e=document.getElementById(P+k+'-o2');if(e)e.style.visibility='visible'}
}
function hideOxygen(){for(const k of ['open','gap','sealed']){const e=document.getElementById(P+k+'-o2');if(e)e.style.visibility='hidden'}}
function setCandle(id,flameOp,scale,barW,barColor){
 const f=document.getElementById(P+id+'-flame');
 if(f){f.style.opacity=String(flameOp);f.style.transform=`scale(${scale})`;f.style.transformOrigin='center bottom';}
 const b=document.getElementById(P+id+'-bar');
 if(b){b.setAttribute('width',String(barW));if(barColor)b.setAttribute('fill',barColor);} const flow=document.getElementById(P+id+'-flow');if(flow)flow.style.opacity=barW<64?'.45':'1';
}
function setGas(o2,label,fill,flameOp,scale){
 const t=document.getElementById(P+'test-label');if(t)t.textContent=label;
 const fl=document.getElementById(P+'test-fill');if(fl)fl.setAttribute('fill',fill);
 const fm=document.getElementById(P+'test-flame');if(fm){fm.style.opacity=String(flameOp);fm.style.transform=`scale(${scale})`;}
 // The left bars describe ordinary air, not the test jar; never change them during isolated gas tests.
}

const states={
 open_guess:()=>{showLayer('candles');setCandle('open',1,1,64,'#0ea5e9');setCandle('gap',1,1,64,'#0ea5e9');setCandle('sealed',1,1,64,'#0ea5e9');},
 open_burn:()=>{showLayer('candles');setCandle('open',1,1.08,66,'#0ea5e9');setCandle('gap',0.72,0.75,38,'#f59e0b');setCandle('sealed',0.08,0.2,10,'#ef4444');},
 gap_dim:()=>{showLayer('candles');setCandle('open',1,1.08,66,'#0ea5e9');setCandle('gap',0.65,0.68,36,'#f59e0b');setCandle('sealed',0.05,0.15,8,'#ef4444');},
 sealed_out:()=>{showLayer('candles');setCandle('open',1,1.08,66,'#0ea5e9');setCandle('gap',0.65,0.68,36,'#f59e0b');setCandle('sealed',0,0.1,6,'#ef4444');},
 sealed_question:()=>{states.sealed_out();hideOxygen()},
 open_question:()=>{states.open_burn();hideOxygen()},
 air_mix_guess:()=>{showLayer('mix');const n=document.getElementById(P+'bar-n2'),o=document.getElementById(P+'bar-o2');if(n)n.setAttribute('width','1');if(o)o.setAttribute('width','1');labels(false);setGas(true,'Air?','#bae6fd',0.85,0.9);},
 air_mix_bars:()=>{showLayer('mix');const n=document.getElementById(P+'bar-n2'),o=document.getElementById(P+'bar-o2');if(n)n.setAttribute('width','128');if(o)o.setAttribute('width','35');labels(true);setGas(true,'Room air','#bae6fd',1,1);},
 jar_oxygen:()=>{showLayer('mix');const n=document.getElementById(P+'bar-n2'),o=document.getElementById(P+'bar-o2');if(n)n.setAttribute('width','128');if(o)o.setAttribute('width','35');labels(true);setGas(true,'Oxygen (O₂)','#7dd3fc',1,1.22);},
 jar_nitrogen:()=>{states.air_mix_bars();setGas(false,'Nitrogen (N₂)','#cbd5e1',0,0.2);},
 jar_co2:()=>{states.air_mix_bars();setGas(false,'Carbon dioxide','#94a3b8',0,0.2);},
 water_start:()=>{showLayer('water');const w=document.getElementById(P+'inv-water'),b=document.getElementById(P+'inv-bubbles'),l=document.getElementById(P+'water-label');if(w){w.setAttribute('y','68');w.setAttribute('height','128');}if(b)b.style.opacity='0';if(l)l.textContent='Water fills jar';},
 water_displaced:()=>{showLayer('water');const w=document.getElementById(P+'inv-water'),b=document.getElementById(P+'inv-bubbles'),l=document.getElementById(P+'water-label');if(w){w.setAttribute('y','136');w.setAttribute('height','60');}if(b)b.style.opacity='1';if(l)l.textContent='Gas displaces water';},
 lime_clear:()=>{showLayer('after');const la=document.getElementById(P+'lime-a'),lt=document.getElementById(P+'lime-a-tag'),tc=document.getElementById(P+'tube-co2');if(la)la.setAttribute('fill','#e7f3f4');if(lt)lt.textContent='Clear limewater';if(tc){tc.setAttribute('y','128');tc.setAttribute('height','28');tc.setAttribute('fill','#f97316');}setAfterO2(false);},
 lime_milky:()=>{showLayer('after');const la=document.getElementById(P+'lime-a'),lt=document.getElementById(P+'lime-a-tag'),tc=document.getElementById(P+'tube-co2');if(la)la.setAttribute('fill','#e1e5e8');if(lt)lt.textContent='Milky! CO₂ present';if(tc){tc.setAttribute('y','68');tc.setAttribute('height','88');tc.setAttribute('fill','#f97316');}setAfterO2(true);},
 bellows_solar:()=>{showLayer('solar');}
};

const el=id=>document.querySelector('.S-g6sc-air-chamber #'+P+id);
function setAfterO2(used){const b=el('tube-o2');if(b){b.setAttribute('y',used?'106':'60');b.setAttribute('height',used?'50':'96');}}
function labels(known){
 for(const [id,a,b] of [['label-n2','N₂  ?', 'N₂  78'],['label-o2','O₂  ?', 'O₂  21'],['label-other','Other ?', 'Other 1']]){
  const n=document.getElementById(P+id);if(n)n.textContent=known?b:a;
 }
 const b=document.getElementById(P+'bar-ot');if(b)b.setAttribute('width',known?'1.64':'1');
}
const tween=(id,frames,start,end)=>[el(id),frames,start,end];
const sc=(scale,opacity=1)=>({transform:'scale('+scale+')',opacity,transformBox:'fill-box',transformOrigin:'center bottom'});
const bar=(x)=>({transform:'scaleX('+x+')',transformBox:'fill-box',transformOrigin:'left center'});
function motion(from,to,ms){
 let a=[];
 if(to==='sealed_out'||to==='open_burn'){
  const startClosed=from==='sealed_out';
  if(!startClosed){
   a.push(tween('sealed-flame',[sc(1),{...sc(.56,.8),offset:.35},{...sc(.2,.2),offset:.72},sc(.1,0)],120,ms*.85));
   a.push(tween('sealed-bar',[bar(1),bar(6/64)],100,ms*.8));
   a.push(tween('gap-flame',[sc(1),sc(.68,.65)],200,ms*.83));
   a.push(tween('gap-bar',[bar(1),bar(36/64)],180,ms*.8));
  }
  // The open jar remains supplied: animate only the visible flow and steady flame.
  a.push(tween('open-flow',[{opacity:0},{opacity:1,offset:.3},{opacity:.7,offset:.6},{opacity:1}],0,ms*.85));
  a.push(tween('open-flame',[sc(1),sc(1.09),sc(.98),sc(1.08)],0,ms*.85));
  a.push(tween('gap-flow',[{opacity:0},{opacity:.6},{opacity:.45}],0,ms*.85));
 }else if(to==='air_mix_bars'){
  for(const [id,w] of [['bar-n2',128],['bar-o2',35],['bar-ot',1.64]])a.push(tween(id,[bar(1),bar(w)],100,ms*.84));
 }else if(to==='jar_oxygen'){
  a.push(tween('test-flame',[sc(1),sc(1.22)],230,ms*.88));
 }else if(to==='jar_co2'||to==='jar_nitrogen'){
  a.push(tween('test-flame',[sc(1.22),{...sc(.4,.4),offset:.4},sc(.12,0)],0,ms*.85));
 }else if(to==='water_displaced'){
  const water=k=>({transform:'scaleY('+k+')',transformBox:'fill-box',transformOrigin:'center bottom'});
  a.push(tween('inv-water',[water(1),water(.47)],100,ms*.88));
  a.push(tween('inv-bubbles',[{opacity:0,transform:'translateY(28px)'},{opacity:.95,offset:.15,transform:'translateY(18px)'},{opacity:1,offset:.72,transform:'translateY(-22px)'},{opacity:1,transform:'translateY(0px)'}],0,ms*.94));
 }else if(to==='lime_milky'){
  a.push(tween('lime-a',[{fill:'#e7f3f4'},{fill:'#f0f2f3',offset:.25},{fill:'#e1e5e8'}],120,ms*.86));
  a.push(tween('tube-o2',[{transform:'scaleY(1)',transformBox:'fill-box',transformOrigin:'center bottom'},{transform:'scaleY('+50/96+')',transformBox:'fill-box',transformOrigin:'center bottom'}],100,ms*.84));
  a.push(tween('tube-co2',[{transform:'scaleY(1)',transformBox:'fill-box',transformOrigin:'center bottom'},{transform:'scaleY('+88/28+')',transformBox:'fill-box',transformOrigin:'center bottom'}],100,ms*.84));
 }else if(to==='bellows_solar'){
  a.push(tween('layer-after',[{opacity:1},{opacity:0}],0,ms*.22));
  a.push(tween('layer-solar',[{opacity:0},{opacity:1}],ms*.24,ms*.9));
 }
 return holdTracks(a.filter(x=>x[0]),ms);
}
function holdTracks(tracks,ms){
 return tracks.map(([node,frames,start,end])=>{
  if(end>=ms)return [node,frames,start,end];
  // Engine uses backwards fill only. Hold the physical end pose until the
  // engine commits the scene's final state, rather than snapping to the start.
  const f=frames.map(x=>({...x}));f[0].offset??=0;f[f.length-1].offset??=1;
  for(let i=0;i<f.length-1;){let j=i+1;while(f[j].offset==null)j++;const a=f[i].offset,b=f[j].offset;for(let k=i+1;k<j;k++)f[k].offset=a+(b-a)*(k-i)/(j-i);i=j;}
  const ratio=(end-start)/(ms-start),last={...f[f.length-1],offset:1};
  return [node,[...f.map(x=>({...x,offset:x.offset*ratio})),last],start,ms];
 });
}
const mv=(from,to,ms=1800)=>({from,to,ms,play:()=>motion(from,to,ms),cues:()=>to==='bellows_solar'?[[Math.round(ms*.24),()=>showLayer('solar')]]:[]});

function diagramLabels(L,set,k){
 if(L.one('.pkStage')?.clientWidth>=530)return [];
 if(['open_guess','open_burn','gap_dim','sealed_out','sealed_question','open_question'].includes(k))return [];
 if(k==='air_mix_guess')return [['Air mix (100 parts)','N₂  ?','O₂  ?','Other ?','CO₂ & water vapour vary'],['Test Jar','Air?']];
 if(['air_mix_bars','jar_oxygen','jar_nitrogen','jar_co2'].includes(k))return [['Air mix (100 parts)','N₂  78','O₂  21','Other 1','CO₂ & water vapour vary'],['Test Jar',({air_mix_bars:'Room air',jar_oxygen:'Oxygen (O₂)',jar_nitrogen:'Nitrogen (N₂)',jar_co2:'Carbon dioxide'})[k]]];
 if(k==='water_start'||k==='water_displaced')return [k==='water_start'?'Water fills jar':'Gas displaces water','Gas tube'];
 if(k==='lime_clear'||k==='lime_milky')return [['Jar A: After Burning',k==='lime_clear'?'Clear limewater':'Milky! CO₂ present'],['Control (No Candle)','Stays clear'],['Gas changes','O₂','CO₂']];
 if(k==='bellows_solar')return [['Bellows + furnace','More O₂ · hotter flame'],['Benban Solar Plant','Sunlight → electricity']];
 return [];
}
scene('g6sc-air-chamber',{
 set:{mode:'candles'},
 labels:diagramLabels,
 things:['jar','gasBtn','tube','bellows'],
 draw:(L,set)=>L.full(build(set))+
  L.piece('jar',"<svg viewBox=\"0 0 100 100\" aria-hidden=\"true\" stroke=\"none\"><rect width=\"100\" height=\"100\" fill=\"transparent\"/></svg>",[450,83,114,137],{tap:"Sealed jar",also:'disabled'})+
  L.piece('gasBtn',"<svg viewBox=\"0 0 100 100\" aria-hidden=\"true\" stroke=\"none\"><rect width=\"100\" height=\"100\" fill=\"transparent\"/></svg>",[426,88,138,132],{tap:"Test jar",also:'disabled'})+
  L.piece('tube',"<svg viewBox=\"0 0 100 100\" aria-hidden=\"true\" stroke=\"none\"><rect width=\"100\" height=\"100\" fill=\"transparent\"/></svg>",[208,154,168,96],{tap:"Gas tube",also:'disabled'})+
  L.piece('bellows',"<svg viewBox=\"0 0 100 100\" aria-hidden=\"true\" stroke=\"none\"><rect width=\"100\" height=\"100\" fill=\"transparent\"/></svg>",[140,98,150,120],{tap:"Bellows",also:'disabled'}),
 states,
 moves:{
  burn_compare:mv('open_guess','sealed_out',3000),
  reopen_air:mv('sealed_out','open_burn',1200),
  reveal_mix:mv('air_mix_guess','air_mix_bars',2200),
  test_oxygen:mv('air_mix_bars','jar_oxygen',1100),
  test_co2:mv('jar_oxygen','jar_co2',1100),
  test_nitrogen:mv('jar_oxygen','jar_nitrogen',1100),
  displace_water:mv('water_start','water_displaced',2700),
  lime_test:mv('lime_clear','lime_milky',2800),
  show_solar:mv('lime_milky','bellows_solar',1100)
 },
 cover:set=>build(set)
});
})();
