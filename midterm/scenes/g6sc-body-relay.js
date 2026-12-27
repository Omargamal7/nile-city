// Grade 6 Science reusable scene: Body Relay (breathing bags, lungs/diaphragm/alveoli/gills, heart double loop, kidneys/excretion, organ teamwork).
// Pure inline SVG; zero external assets; zero lesson-specific sentences or right-answer knowledge.
;(()=>{
const P='g6br-';
const svgBox=body=>`<svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg" stroke="none" aria-hidden="true">${body}</svg>`;

function defs(){
 return `<defs>
  <linearGradient id="${P}bg" x1="0" y1="0" x2="0" y2="1">
   <stop offset="0%" stop-color="#f0f9ff"/><stop offset="100%" stop-color="#e0f2fe"/>
  </linearGradient>
  <linearGradient id="${P}lung" x1="0" y1="0" x2="0" y2="1">
   <stop offset="0%" stop-color="#fda4af"/><stop offset="100%" stop-color="#fb7185"/>
  </linearGradient>
  <radialGradient id="${P}kidney" cx=".37" cy=".28" r=".75">
   <stop offset="0%" stop-color="#e8a36f"/><stop offset="45%" stop-color="#b45336"/><stop offset="100%" stop-color="#742b22"/>
  </radialGradient>
  <radialGradient id="${P}organShadow"><stop offset="0%" stop-color="#5b211d" stop-opacity=".3"/><stop offset="100%" stop-color="#5b211d" stop-opacity="0"/></radialGradient>
  <linearGradient id="${P}clearLime" x1="0" y1="0" x2="0" y2="1">
   <stop offset="0%" stop-color="#bae6fd"/><stop offset="100%" stop-color="#38bdf8"/>
  </linearGradient>
  <linearGradient id="${P}milkyLime" x1="0" y1="0" x2="0" y2="1">
   <stop offset="0%" stop-color="#f8fafc"/><stop offset="100%" stop-color="#cbd5e1"/>
  </linearGradient>
  <marker id="${P}arrow-red" viewBox="0 0 6 6" markerWidth="11" markerHeight="11" markerUnits="userSpaceOnUse" refX="5.5" refY="3" orient="auto"><path d="M0 0L6 3L0 6Z" fill="#b91c1c"/></marker>
  <marker id="${P}arrow-blue" viewBox="0 0 6 6" markerWidth="11" markerHeight="11" markerUnits="userSpaceOnUse" refX="5.5" refY="3" orient="auto"><path d="M0 0L6 3L0 6Z" fill="#2563eb"/></marker>
 </defs>`;
}

function breathView(){
 return `<g id="${P}layer-breath">
  <rect x="26" y="30" width="242" height="232" rx="14" fill="#fff" stroke="#bae6fd" stroke-width="2"/>
  <text x="147" y="54" text-anchor="middle" font-size="16" font-weight="800" fill="#0f172a">Inhaled Air (Room)</text>
  <ellipse cx="95" cy="116" rx="44" ry="34" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
  <text x="95" y="120" text-anchor="middle" font-size="14" font-weight="700" fill="#0369a1">O₂ ~21%</text>
  <text x="195" y="96" text-anchor="middle" font-size="14" font-weight="700" fill="#334155">CO₂ very low</text>
  <rect x="155" y="106" width="80" height="10" rx="5" fill="#e2e8f0"/>
  <rect x="155" y="106" width="6" height="10" rx="5" fill="#f97316"/>
  <path d="M105 186 L105 236 L189 236 L189 186" fill="none" stroke="#475569" stroke-width="2"/>
  <rect x="108" y="206" width="78" height="27" fill="#e7f3f4"/>
  <text x="147" y="252" text-anchor="middle" font-size="14" font-weight="700" fill="#0369a1">Limewater stays clear</text>

  <rect x="292" y="30" width="242" height="232" rx="14" fill="#fff" stroke="#bae6fd" stroke-width="2"/>
  <text x="413" y="54" text-anchor="middle" font-size="16" font-weight="800" fill="#0f172a">Exhaled Air (Breath)</text>
  <ellipse cx="360" cy="116" rx="44" ry="34" fill="#ffedd5" stroke="#ea580c" stroke-width="2"/>
  <text id="${P}ex-o2" x="360" y="120" text-anchor="middle" font-size="14" font-weight="700" fill="#9a3412">O₂ still there</text>
  <text x="462" y="96" text-anchor="middle" font-size="14" font-weight="700" fill="#9a3412" id="${P}ex-co2-label">CO₂ higher</text>
  <rect x="422" y="106" width="80" height="10" rx="5" fill="#e2e8f0"/>
  <rect id="${P}ex-co2-bar" x="422" y="106" width="48" height="10" rx="5" fill="#ea580c"/>
  <path d="M371 186 L371 236 L455 236 L455 186" fill="none" stroke="#475569" stroke-width="2"/>
  <rect id="${P}ex-lime" x="374" y="206" width="78" height="27" fill="#e7f3f4"/><g id="${P}breath-bubbles" opacity="0"><circle cx="398" cy="226" r="4" fill="#fff"/><circle cx="414" cy="214" r="5" fill="#fff"/><circle cx="427" cy="222" r="3" fill="#fff"/></g><path d="M360 150 Q360 174 413 180 L413 224" fill="none" stroke="#94a3b8" stroke-width="3"/>
  <text id="${P}ex-lime-tag" x="413" y="252" text-anchor="middle" font-size="14" font-weight="700" fill="#334155">Compare limewater</text>
 </g>`;
}

function lungsView(){
 return `<g id="${P}layer-lungs">
  <rect x="26" y="24" width="290" height="252" rx="14" fill="#fff" stroke="#bae6fd" stroke-width="2"/>
  <text x="171" y="48" text-anchor="middle" font-size="21" font-weight="800" fill="#0f172a">Lungs &amp; Diaphragm</text>
  <rect x="160" y="60" width="22" height="50" rx="8" fill="#cbd5e1" stroke="#475569" stroke-width="2"/>
  <text x="136" y="84" text-anchor="end" font-size="22" font-weight="700" fill="#334155">Trachea</text>
  <g id="${P}lung-pair" style="transform-box:fill-box;transform-origin:center top" transform="translate(0,0)">
   <path d="M160 108 C122 108 92 138 92 178 C92 204 114 216 146 212 C160 210 162 192 162 160 Z" fill="url(#${P}lung)" stroke="#be123c" stroke-width="2"/>
   <path d="M182 108 C220 108 250 138 250 178 C250 204 228 216 196 212 C182 210 180 192 180 160 Z" fill="url(#${P}lung)" stroke="#be123c" stroke-width="2"/>
   <path d="M171 106Q155 123 133 146M171 106Q188 123 209 146M133 146L117 171M133 146L144 173M209 146L195 172M209 146L229 173" fill="none" stroke="#b91c1c" stroke-width="4" stroke-linecap="round" opacity=".73"/>
   <path d="M111 165Q105 183 113 193M230 165Q238 183 230 193" fill="none" stroke="#ffe4e6" stroke-width="4" stroke-linecap="round" opacity=".85"/>
  </g>
  <path id="${P}diaphragm" style="transform-box:fill-box;transform-origin:center bottom" d="M88 228 Q171 210 254 228" fill="none" stroke="#7c3aed" stroke-width="8" stroke-linecap="round"/>
  <text id="${P}diaph-label" x="171" y="260" text-anchor="middle" font-size="21" font-weight="800" fill="#6d28d9">Diaphragm</text>
  <text id="${P}air-dir" x="205" y="76" text-anchor="start" font-size="14" font-weight="800" fill="#0369a1"></text><g id="${P}trachea-flow" opacity="0"><path d="M171 68 V99" stroke="#0369a1" stroke-width="4" marker-end="url(#${P}arrow-blue)"/><circle cx="171" cy="79" r="4" fill="#7dd3fc"/></g>

  <rect x="334" y="24" width="200" height="122" rx="14" fill="#fff" stroke="#fda4af" stroke-width="2"/>
  <text x="434" y="46" text-anchor="middle" font-size="16" font-weight="800" fill="#9f1239">Alveoli Gas Swap</text>
  <circle cx="394" cy="96" r="28" fill="#ffe4e6" stroke="#e11d48" stroke-width="2"/>
  <text x="394" y="100" text-anchor="middle" font-size="14" font-weight="700" fill="#9f1239">Air sac</text>
  <g id="${P}alveoli-arrows"><path d="M424 88 L478 88" stroke="#dc2626" stroke-width="3" marker-end="url(#${P}arrow-red)"/>
  <text x="451" y="81" text-anchor="middle" font-size="14" font-weight="800" fill="#dc2626">O₂ →</text>
  <path d="M478 106 L424 106" stroke="#2563eb" stroke-width="3" marker-end="url(#${P}arrow-blue)"/>
  <text x="451" y="121" text-anchor="middle" font-size="14" font-weight="800" fill="#2563eb">← CO₂</text></g>
  <rect x="478" y="64" width="32" height="64" rx="12" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/><circle id="${P}alveoli-o2" cx="426" cy="88" r="4.5" fill="#dc2626"/><circle id="${P}alveoli-co2" cx="476" cy="106" r="4.5" fill="#2563eb"/>
  <text x="493" y="142" text-anchor="middle" font-size="16" font-weight="800" fill="#991b1b">Blood</text>

  <rect x="334" y="158" width="200" height="118" rx="14" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
  <text x="434" y="180" text-anchor="middle" font-size="16" font-weight="800" fill="#0369a1">Fish Gills in Water</text>
  <ellipse cx="430" cy="224" rx="48" ry="22" fill="#38bdf8" stroke="#0369a1" stroke-width="2"/>
  <polygon points="476,224 504,206 504,242" fill="#0284c7"/>
  <path d="M402 212 Q396 224 402 236" fill="none" stroke="#be123c" stroke-width="3"/>
  <path d="M409 212 Q403 224 409 236" fill="none" stroke="#be123c" stroke-width="3"/>
  <text x="434" y="264" text-anchor="middle" font-size="14" font-weight="700" fill="#0369a1">Dissolved O₂ from water</text>
 </g>`;
}

function heartView(){
 return `<g id="${P}layer-heart">
  <rect x="24" y="22" width="512" height="256" rx="14" fill="#fff" stroke="#fecaca" stroke-width="2"/>
  <text x="280" y="46" text-anchor="middle" font-size="22" font-weight="800" fill="#0f172a">Two Linked Blood Circuits</text>

  <rect x="48" y="88" width="110" height="90" rx="22" fill="#ffe4e6" stroke="#e11d48" stroke-width="2"/>
  <text x="103" y="124" text-anchor="middle" font-size="22" font-weight="800" fill="#9f1239">Lungs</text>
  <text x="103" y="150" text-anchor="middle" font-size="20" font-weight="700" fill="#be123c">+O₂  −CO₂</text>

  <rect id="${P}heart-pump" x="220" y="76" width="120" height="114" rx="24" fill="#fee2e2" stroke="#b91c1c" stroke-width="3" style="transform-box:fill-box;transform-origin:center"/>
  <line x1="280" y1="78" x2="280" y2="188" stroke="#991b1b" stroke-width="2"/>
  <line x1="222" y1="132" x2="338" y2="132" stroke="#991b1b" stroke-width="2"/>
  <text x="250" y="110" text-anchor="middle" font-size="22" font-weight="800" fill="#1e3a8a">RA</text>
  <text x="250" y="166" text-anchor="middle" font-size="22" font-weight="800" fill="#1e3a8a">RV</text>
  <text x="310" y="110" text-anchor="middle" font-size="22" font-weight="800" fill="#991b1b">LA</text>
  <text x="310" y="166" text-anchor="middle" font-size="22" font-weight="800" fill="#991b1b">LV</text>

  <rect x="402" y="88" width="110" height="90" rx="22" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
  <text x="457" y="122" text-anchor="middle" font-size="18" font-weight="800" fill="#92400e">Body Cells</text>
  <text x="457" y="151" text-anchor="middle" font-size="20" font-weight="700" fill="#b45309">−O₂  +CO₂</text>

  <path id="${P}loop-pulm" d="M220 164 Q170 164 158 148" fill="none" stroke="#2563eb" stroke-width="5" marker-end="url(#${P}arrow-blue)"/>
  <path id="${P}loop-pulm-ret" d="M158 112 Q180 62 310 76" fill="none" stroke="#dc2626" stroke-width="5" marker-end="url(#${P}arrow-red)"/>
  <path id="${P}loop-sys" d="M340 164 Q385 164 402 148" fill="none" stroke="#dc2626" stroke-width="5" marker-end="url(#${P}arrow-red)"/>
  <path id="${P}loop-sys-ret" d="M402 112 Q370 62 250 76" fill="none" stroke="#2563eb" stroke-width="5" marker-end="url(#${P}arrow-blue)"/>

  <g id="${P}blood-packet" opacity="0"><circle id="${P}blood-color" r="8" fill="#2563eb" stroke="#fff" stroke-width="2"/><circle id="${P}oxygen-packet" r="4" fill="#f8fafc"/></g><rect x="48" y="206" width="464" height="52" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text id="${P}heart-note" x="280" y="227" text-anchor="middle" font-size="19" font-weight="700" fill="#0f172a">Red: O₂-rich · Blue: O₂-poor (diagram)</text>
  <text id="${P}pulse-note" x="280" y="250" text-anchor="middle" font-size="20" font-weight="800" fill="#b91c1c">Rest pulse: steady</text>
 </g>`;
}

function kidneyView(){
 return `<g id="${P}layer-kidney">
  <rect x="24" y="24" width="336" height="252" rx="14" fill="#fff" stroke="#fde68a" stroke-width="2"/>
  <text x="192" y="48" text-anchor="middle" font-size="22" font-weight="800" fill="#0f172a">Excretory Pathway</text>
  <ellipse cx="140" cy="140" rx="39" ry="10" fill="url(#${P}organShadow)"/><ellipse cx="244" cy="140" rx="39" ry="10" fill="url(#${P}organShadow)"/>
  <g id="${P}kidney-left"><path d="M143 81 C112 77 102 93 105 113 C108 137 130 145 150 137 C166 131 171 117 158 112 C146 109 147 104 159 98 C171 90 158 82 143 81Z" fill="url(#${P}kidney)" stroke="#6f2e24" stroke-width="2.8"/><path d="M125 88Q108 96 114 118" fill="none" stroke="#f7be92" stroke-width="4" stroke-linecap="round" opacity=".75"/><path d="M156 104Q141 116 151 123" fill="none" stroke="#ffd9aa" stroke-width="3" stroke-linecap="round" opacity=".7"/></g>
  <g transform="translate(384 0) scale(-1 1)"><path d="M143 81 C112 77 102 93 105 113 C108 137 130 145 150 137 C166 131 171 117 158 112 C146 109 147 104 159 98 C171 90 158 82 143 81Z" fill="url(#${P}kidney)" stroke="#6f2e24" stroke-width="2.8"/><path d="M125 88Q108 96 114 118" fill="none" stroke="#f7be92" stroke-width="4" stroke-linecap="round" opacity=".75"/><path d="M156 104Q141 116 151 123" fill="none" stroke="#ffd9aa" stroke-width="3" stroke-linecap="round" opacity=".7"/></g>
  <text x="192" y="71" text-anchor="middle" font-size="22" font-weight="800" fill="#78350f">Kidneys</text><path id="${P}kidney-blood-in" d="M65 93 Q88 105 106 108" stroke="#b91c1c" stroke-width="5" fill="none" marker-end="url(#${P}arrow-red)"/><path d="M106 121 Q86 126 65 138" stroke="#dc2626" stroke-width="4" fill="none" marker-end="url(#${P}arrow-red)"/><circle id="${P}waste-dot" cx="67" cy="93" r="6" fill="#eab308" opacity="0"/><circle id="${P}good-dot" cx="67" cy="93" r="5" fill="#dc2626" opacity="0"/>
  <path d="M148 132 L176 198" fill="none" stroke="#eab308" stroke-width="6" stroke-linecap="round"/>
  <path d="M236 132 L208 198" fill="none" stroke="#eab308" stroke-width="6" stroke-linecap="round"/>
  <text x="48" y="178" font-size="21" font-weight="700" fill="#854d0e">Ureters</text>
  <ellipse id="${P}bladder-fill" cx="192" cy="214" rx="49" ry="24" fill="#fef08a" stroke="#ca8a04" stroke-width="2.5"/>
  <text x="192" y="221" text-anchor="middle" font-size="21" font-weight="800" fill="#713f12">Bladder</text>
  <line x1="192" y1="238" x2="192" y2="264" stroke="#ca8a04" stroke-width="6" stroke-linecap="round"/>
  <g id="${P}filter-evidence" opacity="0"><circle cx="77" cy="133" r="5" fill="#dc2626" stroke="#fff" stroke-width="1.7"/><path d="M163 157q-7 9 0 12q7-3 0-12M221 157q-7 9 0 12q7-3 0-12" fill="#eab308" stroke="#a16207" stroke-width="1.1"/></g>
  <text x="234" y="256" font-size="21" font-weight="700" fill="#854d0e">Urethra</text>
  <text id="${P}kidney-status" x="236" y="176" text-anchor="middle" font-size="18" font-weight="800" fill="#92400e">Urea + water → Urine</text>

  <rect x="378" y="24" width="158" height="252" rx="14" fill="#e0f2fe" stroke="#38bdf8" stroke-width="2"/>
  <text x="457" y="50" text-anchor="middle" font-size="22" font-weight="800" fill="#0369a1">CO₂ Exit</text>
  <path d="M446 92 C420 92 406 116 406 146 C406 168 424 176 446 172 Z" fill="url(#${P}lung)" stroke="#be123c" stroke-width="2"/>
  <path d="M468 92 C494 92 508 116 508 146 C508 168 490 176 468 172 Z" fill="url(#${P}lung)" stroke="#be123c" stroke-width="2"/>
  <text x="457" y="207" text-anchor="middle" font-size="22" font-weight="800" fill="#0369a1">Via lungs</text>
  <text x="457" y="232" text-anchor="middle" font-size="20" font-weight="700" fill="#334155">(not urine)</text>
 </g>`;
}

function organsView(){
 return `<g id="${P}layer-organs">
  <rect x="24" y="22" width="512" height="256" rx="14" fill="#fff" stroke="#cbd5e1" stroke-width="2"/>
  <text x="280" y="46" text-anchor="middle" font-size="16" font-weight="800" fill="#0f172a">Cooperating Organs</text>
  <rect x="52" y="72" width="104" height="72" rx="14" fill="#ffe4e6" stroke="#e11d48" stroke-width="2"/>
  <text x="104" y="104" text-anchor="middle" font-size="16" font-weight="800" fill="#9f1239">Lungs</text>
  <text id="${P}organ-o2" x="104" y="122" text-anchor="middle" font-size="14" fill="#be123c">Supply O₂</text>
  <rect x="228" y="72" width="104" height="72" rx="14" fill="#fee2e2" stroke="#b91c1c" stroke-width="2"/>
  <text x="280" y="104" text-anchor="middle" font-size="16" font-weight="800" fill="#991b1b">Heart</text>
  <text id="${P}organ-pump" x="280" y="122" text-anchor="middle" font-size="14" fill="#b91c1c">Pumps blood</text>
  <rect x="404" y="72" width="104" height="72" rx="14" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
  <text x="456" y="104" text-anchor="middle" font-size="16" font-weight="800" fill="#92400e">Intestines</text>
  <text id="${P}organ-food" x="456" y="122" text-anchor="middle" font-size="14" fill="#b45309">Nutrients</text>
  <rect x="228" y="178" width="104" height="66" rx="14" fill="#fde68a" stroke="#ca8a04" stroke-width="2"/>
  <text x="280" y="208" text-anchor="middle" font-size="16" font-weight="800" fill="#713f12">Kidneys</text>
  <text id="${P}organ-waste" x="280" y="226" text-anchor="middle" font-size="14" fill="#854d0e">Filter wastes</text>
  <path d="M156 108 L228 108 M332 108 L404 108 M280 144 L280 178" stroke="#dc2626" stroke-width="5"/>
  <g id="${P}rib-cage" style="opacity:0">
   <rect x="42" y="60" width="300" height="96" rx="20" fill="none" stroke="#475569" stroke-width="4" stroke-dasharray="10 6"/><path d="M48 80 Q192 47 336 80 M48 101 Q192 68 336 101 M48 122 Q192 89 336 122 M48 143 Q192 110 336 143" fill="none" stroke="#94a3b8" stroke-opacity=".5" stroke-width="3"/>
   <text x="192" y="172" text-anchor="middle" font-size="14" font-weight="800" fill="#334155">Ribs protect heart &amp; lungs</text>
  </g>
  <rect x="404" y="182" width="104" height="58" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
  <text x="456" y="208" text-anchor="middle" font-size="14" font-weight="800" fill="#166534">Molokhia</text>
  <text id="${P}organ-nutrition" x="456" y="225" text-anchor="middle" font-size="14" fill="#166534">Good nutrition</text>
 </g>`;
}

function build(set){
 const mode=set?.mode||'breath';
 return svgBox(defs()+`<rect width="560" height="300" fill="url(#${P}bg)"/>`+
  `<g id="${P}w-breath" style="display:${mode==='breath'?'inline':'none'}">${breathView()}</g>`+
  `<g id="${P}w-lungs" style="display:${mode==='lungs'?'inline':'none'}">${lungsView()}</g>`+
  `<g id="${P}w-heart" style="display:${mode==='heart'?'inline':'none'}">${heartView()}</g>`+
  `<g id="${P}w-kidney" style="display:${mode==='kidney'?'inline':'none'}">${kidneyView()}</g>`+
  `<g id="${P}w-organs" style="display:${mode==='organs'?'inline':'none'}">${organsView()}</g>`
 );
}

function showMode(name){
 for(const k of ['breath','lungs','heart','kidney','organs']){
  const el=document.getElementById(P+'w-'+k);
  if(el)el.style.display=(k===name)?'inline':'none';
 }
}

const states={
 breath_guess:()=>{showMode('breath');const l=document.getElementById(P+'ex-lime'),t=document.getElementById(P+'ex-lime-tag');if(l)l.setAttribute('fill','#e7f3f4');if(t)t.textContent='Compare limewater';breathLabels(false);},
 breath_milky:()=>{showMode('breath');const l=document.getElementById(P+'ex-lime'),t=document.getElementById(P+'ex-lime-tag');if(l)l.setAttribute('fill','#e1e5e8');if(t)t.textContent='Turns cloudy sooner!';breathLabels(true);},
 lungs_guess:()=>{showMode('lungs');const ar=el('alveoli-arrows');if(ar)ar.style.visibility='visible';const d=document.getElementById(P+'diaphragm'),a=document.getElementById(P+'air-dir'),dl=document.getElementById(P+'diaph-label');if(d)d.setAttribute('d','M88 228 Q171 210 254 228');if(a)a.textContent='';if(dl)dl.textContent='Diaphragm';const lp=el('lung-pair');if(lp){lp.setAttribute('transform','translate(0,0)');lp.style.transform='scale(1)';}flow(0);gasSwap(false);},
 lungs_question:()=>{states.lungs_guess();const ar=el('alveoli-arrows');if(ar)ar.style.visibility='hidden'},
 lungs_inhale:()=>{showMode('lungs');const ar=el('alveoli-arrows');if(ar)ar.style.visibility='visible';const d=document.getElementById(P+'diaphragm'),a=document.getElementById(P+'air-dir'),dl=document.getElementById(P+'diaph-label'),lp=document.getElementById(P+'lung-pair');if(d)d.setAttribute('d','M88 232 Q171 250 254 232');if(a)a.textContent='↓ Air enters';if(dl)dl.textContent='Down · more space';if(lp)lp.setAttribute('transform','translate(0,0)');if(lp)lp.style.transform='scale(1.1,1.10)';flow(1);gasSwap(true);},
 lungs_exhale:()=>{showMode('lungs');const ar=el('alveoli-arrows');if(ar)ar.style.visibility='visible';const d=document.getElementById(P+'diaphragm'),a=document.getElementById(P+'air-dir'),dl=document.getElementById(P+'diaph-label'),lp=document.getElementById(P+'lung-pair');if(d)d.setAttribute('d','M88 228 Q171 200 254 228');if(a)a.textContent='↑ Air leaves';if(dl)dl.textContent='Up · less space';if(lp)lp.setAttribute('transform','translate(0,0)');if(lp)lp.style.transform='scale(.93,.92)';flow(-1);gasSwap(true);},
 heart_both:()=>{showMode('heart');const p=document.getElementById(P+'pulse-note');if(p)p.textContent='Rest pulse: steady';heartState('both');},
 heart_pulmonary:()=>{showMode('heart');const p=document.getElementById(P+'pulse-note');if(p)p.textContent='Pulmonary: Heart ↔ Lungs';heartState('pulm');},
 heart_systemic:()=>{showMode('heart');const p=document.getElementById(P+'pulse-note');if(p)p.textContent='Systemic: Heart ↔ Body';heartState('sys');},
 heart_exercise:()=>{showMode('heart');const p=document.getElementById(P+'pulse-note');if(p)p.textContent='Exercise: faster pulse';heartState('both');},
 kidney_guess:()=>{showMode('kidney');const s=document.getElementById(P+'kidney-status');if(s)s.textContent='Blood arrives';kidneyState(false);},
 kidney_filter:()=>{showMode('kidney');const s=document.getElementById(P+'kidney-status');if(s)s.textContent='Waste + water';kidneyState(true);},
 organs_guess:()=>{showMode('organs');organsLabels(true);const r=document.getElementById(P+'rib-cage');if(r)r.style.opacity='0';},
 organs_question:()=>{states.organs_guess();organsLabels(false)},
 organs_ribs:()=>{showMode('organs');organsLabels(true);const r=document.getElementById(P+'rib-cage');if(r)r.style.opacity='1';}
};

const el=id=>document.querySelector('.S-g6sc-body-relay #'+P+id);
function organsLabels(on){for(const id of ['organ-o2','organ-pump','organ-food','organ-waste','organ-nutrition']){const e=el(id);if(e)e.style.visibility=on?'visible':'hidden'}}
function breathLabels(on){
 const a=el('ex-o2'),b=el('ex-co2-label'),bar=el('ex-co2-bar');
 if(a)a.textContent=on?'O₂ still there':'O₂ ?';if(b)b.textContent=on?'CO₂ higher':'CO₂ ?';if(bar)bar.setAttribute('width',on?'48':'6');
}
function flow(dir){const e=el('trachea-flow');if(e){e.style.opacity=dir?'1':'0';e.style.transform=dir===-1?'rotate(180deg)':'none';e.style.transformBox='fill-box';e.style.transformOrigin='center';}}
function gasSwap(on){for(const id of ['alveoli-o2','alveoli-co2']){const e=el(id);if(e)e.style.opacity=on?'1':'0';}}
function heartState(which){
 for(const id of ['loop-pulm','loop-pulm-ret','loop-sys','loop-sys-ret']){const e=el(id);if(e)e.style.opacity=which==='both'||id.includes(which)?'1':'.27';}
 const b=el('blood-packet');if(b)b.style.opacity='0';
}
function kidneyState(on){
 for(const id of ['waste-dot','good-dot']){const e=el(id);if(e)e.style.opacity='0';}
 const b=el('bladder-fill');if(b)b.setAttribute('fill',on?'#facc15':'#fefce8');const ev=el('filter-evidence');if(ev)ev.style.opacity=on?'1':'0';
}
const tween=(id,frames,start,end)=>[el(id),frames,start,end];
const tr=(x,y,o=1)=>({transform:'translate('+x+'px,'+y+'px)',opacity:o});
const scale=(x,y)=>({transform:'scale('+x+','+y+')',transformBox:'fill-box',transformOrigin:'center top'});
function motion(from,to,ms){
 let a=[];
 if(to==='breath_milky'){
  a.push(tween('breath-bubbles',[{opacity:0,transform:'translateY(0)'},{opacity:.9,transform:'translateY(-12px)'},{opacity:.9,transform:'translateY(-24px)'},{opacity:0,transform:'translateY(-30px)'}],100,ms*.75));
  a.push(tween('ex-lime',[{fill:'#e7f3f4'},{fill:'#f2f3f4'},{fill:'#e1e5e8'}],ms*.25,ms*.86));
  a.push(tween('ex-co2-bar',[{transform:'scaleX(1)',transformBox:'fill-box',transformOrigin:'left center'},{transform:'scaleX(8)',transformBox:'fill-box',transformOrigin:'left center'}],120,ms*.9));
 }else if(to==='lungs_inhale'||to==='lungs_exhale'){
  const inb=to==='lungs_inhale';
  a.push(tween('lung-pair',inb?[scale(1,1),scale(1.10,1.10)]:[scale(1.10,1.10),scale(.93,.92)],100,ms*.85));
  const d0=inb?'path("M88 228 Q171 210 254 228")':'path("M88 232 Q171 250 254 232")',d1=inb?'path("M88 232 Q171 250 254 232")':'path("M88 228 Q171 200 254 228")';
  a.push(tween('diaphragm',[{d:d0},{d:d1}],0,ms*.85));
  a.push(tween('trachea-flow',inb?[{opacity:0,transform:'translateY(-8px)'},{opacity:1,transform:'translateY(0px)'}]:[{opacity:1,transform:'rotate(180deg) translateY(0px)'},{opacity:.85,transform:'rotate(180deg) translateY(9px)'}],ms*.15,ms*.86));
  if(inb){a.push(tween('alveoli-o2',[tr(0,0,0),tr(0,0),tr(48,0)],ms*.48,ms*.92));a.push(tween('alveoli-co2',[tr(0,0,0),tr(0,0),tr(-48,0)],ms*.48,ms*.92));}
 }else if(to==='heart_pulmonary'||to==='heart_systemic'||to==='heart_exercise'){
  const points=to==='heart_pulmonary'?[[250,166],[221,164],[176,157],[103,132],[158,112],[232,77],[310,106]]:to==='heart_systemic'?[[310,166],[340,164],[399,148],[457,132],[402,112],[343,76],[250,106]]:[[250,166],[221,164],[103,132],[310,106],[310,166],[457,132],[250,106]];
  a.push(tween('blood-packet',points.map(([x,y],i)=>({...tr(x,y),offset:i/(points.length-1)})),100,ms*.88));
  const colors=to==='heart_pulmonary'?[{fill:'#2563eb'},{fill:'#2563eb',offset:.49},{fill:'#b91c1c',offset:.51},{fill:'#b91c1c'}]:to==='heart_systemic'?[{fill:'#b91c1c'},{fill:'#b91c1c',offset:.49},{fill:'#2563eb',offset:.51},{fill:'#2563eb'}]:[{fill:'#2563eb'},{fill:'#b91c1c',offset:.34},{fill:'#b91c1c',offset:.67},{fill:'#2563eb'}];a.push(tween('blood-color',colors,100,ms*.88));
  const sc=x=>({transform:'scale('+x+')',transformBox:'fill-box',transformOrigin:'center'});
  a.push(tween('heart-pump',(to==='heart_exercise'?[1,1.07,1,1.07,1,1.07,1]:[1,1.08,1,1.06,1]).map(sc),0,ms*.93));
 }else if(to==='kidney_filter'){
  a.push(tween('waste-dot',[tr(0,0,0),tr(35,15),tr(73,31),tr(81,46),tr(109,105),tr(125,120)],0,ms*.88));
  a.push(tween('good-dot',[tr(0,0,0),tr(30,15),tr(73,26),tr(34,35),tr(0,45)],0,ms*.7));
  a.push(tween('bladder-fill',[{fill:'#fefce8'},{fill:'#facc15'}],ms*.67,ms*.9));
 }else if(to==='organs_ribs'){
  a.push(tween('rib-cage',[{opacity:0,transform:'scale(1.04)',transformBox:'fill-box',transformOrigin:'center'},{opacity:1,transform:'scale(1)',transformBox:'fill-box',transformOrigin:'center'}],0,ms*.85));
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
const mv=(from,to,ms=1800)=>({from,to,ms,play:()=>motion(from,to,ms)});

function diagramLabels(L,set,k){
 if(L.one('.pkStage')?.clientWidth>=530)return [];
 if(k.startsWith('breath_'))return [['Inhaled Air (Room)','O₂ ~21%','CO₂ very low','Limewater stays clear'],['Exhaled Air (Breath)',k==='breath_milky'?'O₂ still there':'O₂ ?',k==='breath_milky'?'CO₂ higher':'CO₂ ?',k==='breath_milky'?'Turns cloudy sooner!':'Compare limewater']];
 if(k.startsWith('lungs_'))return [['Lungs & Diaphragm','Trachea',k==='lungs_inhale'?'Down · more space':k==='lungs_exhale'?'Up · less space':'Diaphragm',...(k==='lungs_inhale'?['↓ Air enters']:k==='lungs_exhale'?['↑ Air leaves']:[])],['Alveoli Gas Swap','Air sac',...(k==='lungs_question'?[]:['O₂ →','← CO₂']),'Blood'],['Fish Gills in Water','Dissolved O₂ from water']];
 if(k.startsWith('heart_'))return [['Two Linked Blood Circuits','RA','RV','LA','LV'],['Lungs','+O₂  −CO₂','Body Cells','−O₂  +CO₂'],['Red: O₂-rich · Blue: O₂-poor (diagram)',({heart_both:'Rest pulse: steady',heart_pulmonary:'Pulmonary: Heart ↔ Lungs',heart_systemic:'Systemic: Heart ↔ Body',heart_exercise:'Exercise: faster pulse'})[k]]];
 if(k.startsWith('kidney_'))return [['Excretory Pathway','Kidneys','Ureters','Bladder','Urethra',k==='kidney_filter'?'Waste + water':'Blood arrives'],['CO₂ Exit','Via lungs','(not urine)']];
 if(k.startsWith('organs_'))return [['Cooperating Organs'],['Lungs',...(k==='organs_question'?[]:['Supply O₂']),'Heart',...(k==='organs_question'?[]:['Pumps blood']),'Intestines',...(k==='organs_question'?[]:['Nutrients']),'Kidneys',...(k==='organs_question'?[]:['Filter wastes'])],['Molokhia',...(k==='organs_question'?[]:['Good nutrition']),...(k==='organs_ribs'?['Ribs protect heart & lungs']:[])]];
 return [];
}
scene('g6sc-body-relay',{
 set:{mode:'breath'},
 labels:diagramLabels,
 things:['bag','diaphragm','heart','kidney','ribs'],
 draw:(L,set)=>L.full(build(set))+
  L.piece('bag',"<svg viewBox=\"0 0 100 100\" aria-hidden=\"true\" stroke=\"none\"><rect width=\"100\" height=\"100\" fill=\"transparent\"/></svg>",[360,75,130,95],{tap:"Exhaled air bag",also:'disabled'})+
  L.piece('diaphragm',"<svg viewBox=\"0 0 100 100\" aria-hidden=\"true\" stroke=\"none\"><rect width=\"100\" height=\"100\" fill=\"transparent\"/></svg>",[171,196,184,80],{tap:"Diaphragm",also:'disabled'})+
  L.piece('heart',"<svg viewBox=\"0 0 100 100\" aria-hidden=\"true\" stroke=\"none\"><rect width=\"100\" height=\"100\" fill=\"transparent\"/></svg>",[280,74,138,122],{tap:"Heart",also:'disabled'})+
  L.piece('kidney',"<svg viewBox=\"0 0 100 100\" aria-hidden=\"true\" stroke=\"none\"><rect width=\"100\" height=\"100\" fill=\"transparent\"/></svg>",[192,80,196,73],{tap:"Kidneys",also:'disabled'})+
  L.piece('ribs',"<svg viewBox=\"0 0 100 100\" aria-hidden=\"true\" stroke=\"none\"><rect width=\"100\" height=\"100\" fill=\"transparent\"/></svg>",[192,57,300,105],{tap:"Rib cage",also:'disabled'}),
 states,
 moves:{
  compare_breath:mv('breath_guess','breath_milky',2700),
  diaphragm_down:mv('lungs_guess','lungs_inhale',3000),
  diaphragm_up:mv('lungs_inhale','lungs_exhale',2500),
  pump_pulmonary:mv('heart_both','heart_pulmonary',2800),
  pump_systemic:mv('heart_pulmonary','heart_systemic',2800),
  pump_exercise:mv('heart_systemic','heart_exercise',3500),
  filter_blood:mv('kidney_guess','kidney_filter',3100),
  show_ribs:mv('organs_guess','organs_ribs',2100)
 },
 cover:set=>build(set)
});
})();
