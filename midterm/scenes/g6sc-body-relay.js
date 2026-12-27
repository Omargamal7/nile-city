// Grade 6 Science reusable scene: Body Relay (breathing bags, lungs/diaphragm/alveoli/gills, heart double loop, kidneys/excretion, organ teamwork).
// Pure inline SVG; zero external assets; zero lesson-specific sentences or right-answer knowledge.
;(()=>{
const P='g6br-';
const svgBox=body=>`<svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${body}</svg>`;

function defs(){
 return `<defs>
  <linearGradient id="${P}bg" x1="0" y1="0" x2="0" y2="1">
   <stop offset="0%" stop-color="#f0f9ff"/><stop offset="100%" stop-color="#e0f2fe"/>
  </linearGradient>
  <linearGradient id="${P}lung" x1="0" y1="0" x2="0" y2="1">
   <stop offset="0%" stop-color="#fda4af"/><stop offset="100%" stop-color="#fb7185"/>
  </linearGradient>
  <linearGradient id="${P}kidney" x1="0" y1="0" x2="0" y2="1">
   <stop offset="0%" stop-color="#b45309"/><stop offset="100%" stop-color="#78350f"/>
  </linearGradient>
  <linearGradient id="${P}clearLime" x1="0" y1="0" x2="0" y2="1">
   <stop offset="0%" stop-color="#bae6fd"/><stop offset="100%" stop-color="#38bdf8"/>
  </linearGradient>
  <linearGradient id="${P}milkyLime" x1="0" y1="0" x2="0" y2="1">
   <stop offset="0%" stop-color="#f8fafc"/><stop offset="100%" stop-color="#cbd5e1"/>
  </linearGradient>
 </defs>`;
}

function breathView(){
 return `<g id="${P}layer-breath">
  <rect x="26" y="30" width="242" height="232" rx="14" fill="#fff" stroke="#bae6fd" stroke-width="2"/>
  <text x="147" y="54" text-anchor="middle" font-size="13" font-weight="800" fill="#0f172a">Inhaled Air (Room)</text>
  <ellipse cx="95" cy="116" rx="44" ry="34" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
  <text x="95" y="120" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">O₂ ~21%</text>
  <text x="195" y="96" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">CO₂ very low</text>
  <rect x="155" y="106" width="80" height="10" rx="5" fill="#e2e8f0"/>
  <rect x="155" y="106" width="6" height="10" rx="5" fill="#f97316"/>
  <path d="M105 186 L105 236 L189 236 L189 186" fill="none" stroke="#475569" stroke-width="2"/>
  <rect x="108" y="206" width="78" height="27" fill="url(#${P}clearLime)"/>
  <text x="147" y="252" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">Limewater stays clear</text>

  <rect x="292" y="30" width="242" height="232" rx="14" fill="#fff" stroke="#bae6fd" stroke-width="2"/>
  <text x="413" y="54" text-anchor="middle" font-size="13" font-weight="800" fill="#0f172a">Exhaled Air (Breath)</text>
  <ellipse cx="360" cy="116" rx="44" ry="34" fill="#ffedd5" stroke="#ea580c" stroke-width="2"/>
  <text id="${P}ex-o2" x="360" y="120" text-anchor="middle" font-size="11" font-weight="700" fill="#9a3412">O₂ lower (still there)</text>
  <text x="462" y="96" text-anchor="middle" font-size="11" font-weight="700" fill="#9a3412">CO₂ higher</text>
  <rect x="422" y="106" width="80" height="10" rx="5" fill="#e2e8f0"/>
  <rect id="${P}ex-co2-bar" x="422" y="106" width="48" height="10" rx="5" fill="#ea580c"/>
  <path d="M371 186 L371 236 L455 236 L455 186" fill="none" stroke="#475569" stroke-width="2"/>
  <rect id="${P}ex-lime" x="374" y="206" width="78" height="27" fill="url(#${P}clearLime)"/>
  <text id="${P}ex-lime-tag" x="413" y="252" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">Compare limewater</text>
 </g>`;
}

function lungsView(){
 return `<g id="${P}layer-lungs">
  <rect x="26" y="24" width="290" height="252" rx="14" fill="#fff" stroke="#bae6fd" stroke-width="2"/>
  <text x="171" y="48" text-anchor="middle" font-size="13" font-weight="800" fill="#0f172a">Lungs &amp; Diaphragm</text>
  <rect x="160" y="60" width="22" height="50" rx="8" fill="#cbd5e1" stroke="#475569" stroke-width="2"/>
  <text x="112" y="84" text-anchor="end" font-size="11" font-weight="700" fill="#334155">Trachea</text>
  <g id="${P}lung-pair" transform="translate(0,0)">
   <path d="M160 108 C122 108 92 138 92 178 C92 204 114 216 146 212 C160 210 162 192 162 160 Z" fill="url(#${P}lung)" stroke="#be123c" stroke-width="2"/>
   <path d="M182 108 C220 108 250 138 250 178 C250 204 228 216 196 212 C182 210 180 192 180 160 Z" fill="url(#${P}lung)" stroke="#be123c" stroke-width="2"/>
  </g>
  <path id="${P}diaphragm" d="M88 228 Q171 210 254 228" fill="none" stroke="#7c3aed" stroke-width="8" stroke-linecap="round"/>
  <text id="${P}diaph-label" x="171" y="256" text-anchor="middle" font-size="12" font-weight="800" fill="#6d28d9">Diaphragm</text>
  <text id="${P}air-dir" x="171" y="76" text-anchor="middle" font-size="11" font-weight="800" fill="#0369a1"></text>

  <rect x="334" y="24" width="200" height="122" rx="14" fill="#fff" stroke="#fda4af" stroke-width="2"/>
  <text x="434" y="46" text-anchor="middle" font-size="12" font-weight="800" fill="#9f1239">Alveoli Gas Swap</text>
  <circle cx="394" cy="96" r="28" fill="#ffe4e6" stroke="#e11d48" stroke-width="2"/>
  <text x="394" y="100" text-anchor="middle" font-size="10" font-weight="700" fill="#9f1239">Air sac</text>
  <path d="M424 88 L478 88" stroke="#dc2626" stroke-width="4" marker-end="none"/>
  <text x="451" y="81" text-anchor="middle" font-size="10" font-weight="800" fill="#dc2626">O₂ →</text>
  <path d="M478 106 L424 106" stroke="#2563eb" stroke-width="4"/>
  <text x="451" y="121" text-anchor="middle" font-size="10" font-weight="800" fill="#2563eb">← CO₂</text>
  <rect x="478" y="64" width="32" height="64" rx="12" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
  <text x="494" y="100" text-anchor="middle" font-size="9" font-weight="800" fill="#991b1b">Blood</text>

  <rect x="334" y="158" width="200" height="118" rx="14" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
  <text x="434" y="180" text-anchor="middle" font-size="12" font-weight="800" fill="#0369a1">Fish Gills in Water</text>
  <ellipse cx="430" cy="224" rx="48" ry="22" fill="#38bdf8" stroke="#0369a1" stroke-width="2"/>
  <polygon points="476,224 504,206 504,242" fill="#0284c7"/>
  <path d="M402 212 Q396 224 402 236" fill="none" stroke="#be123c" stroke-width="3"/>
  <path d="M409 212 Q403 224 409 236" fill="none" stroke="#be123c" stroke-width="3"/>
  <text x="434" y="264" text-anchor="middle" font-size="10" font-weight="700" fill="#0369a1">Dissolved O₂ from water</text>
 </g>`;
}

function heartView(){
 return `<g id="${P}layer-heart">
  <rect x="24" y="22" width="512" height="256" rx="14" fill="#fff" stroke="#fecaca" stroke-width="2"/>
  <text x="280" y="46" text-anchor="middle" font-size="14" font-weight="800" fill="#0f172a">Two Linked Blood Circuits</text>

  <rect x="48" y="88" width="110" height="90" rx="22" fill="#ffe4e6" stroke="#e11d48" stroke-width="2"/>
  <text x="103" y="128" text-anchor="middle" font-size="13" font-weight="800" fill="#9f1239">Lungs</text>
  <text x="103" y="148" text-anchor="middle" font-size="10" font-weight="700" fill="#be123c">+O₂  −CO₂</text>

  <rect x="220" y="76" width="120" height="114" rx="24" fill="#fee2e2" stroke="#b91c1c" stroke-width="3"/>
  <line x1="280" y1="78" x2="280" y2="188" stroke="#991b1b" stroke-width="2"/>
  <line x1="222" y1="132" x2="338" y2="132" stroke="#991b1b" stroke-width="2"/>
  <text x="250" y="110" text-anchor="middle" font-size="10" font-weight="800" fill="#1e3a8a">RA</text>
  <text x="250" y="166" text-anchor="middle" font-size="10" font-weight="800" fill="#1e3a8a">RV</text>
  <text x="310" y="110" text-anchor="middle" font-size="10" font-weight="800" fill="#991b1b">LA</text>
  <text x="310" y="166" text-anchor="middle" font-size="10" font-weight="800" fill="#991b1b">LV</text>

  <rect x="402" y="88" width="110" height="90" rx="22" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
  <text x="457" y="128" text-anchor="middle" font-size="13" font-weight="800" fill="#92400e">Body Cells</text>
  <text x="457" y="148" text-anchor="middle" font-size="10" font-weight="700" fill="#b45309">−O₂  +CO₂</text>

  <path id="${P}loop-pulm" d="M220 164 Q170 164 158 148" fill="none" stroke="#2563eb" stroke-width="5"/>
  <path id="${P}loop-pulm-ret" d="M158 112 Q180 62 310 76" fill="none" stroke="#dc2626" stroke-width="5"/>
  <path id="${P}loop-sys" d="M340 164 Q385 164 402 148" fill="none" stroke="#dc2626" stroke-width="5"/>
  <path id="${P}loop-sys-ret" d="M402 112 Q370 62 250 76" fill="none" stroke="#2563eb" stroke-width="5"/>

  <rect x="48" y="206" width="464" height="52" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text id="${P}heart-note" x="280" y="228" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">Red = oxygen-rich · Blue = oxygen-poor (diagrams only)</text>
  <text id="${P}pulse-note" x="280" y="247" text-anchor="middle" font-size="11" font-weight="800" fill="#b91c1c">Rest pulse: steady</text>
 </g>`;
}

function kidneyView(){
 return `<g id="${P}layer-kidney">
  <rect x="24" y="24" width="336" height="252" rx="14" fill="#fff" stroke="#fde68a" stroke-width="2"/>
  <text x="192" y="48" text-anchor="middle" font-size="13" font-weight="800" fill="#0f172a">Excretory Pathway</text>
  <ellipse cx="140" cy="108" rx="34" ry="26" transform="rotate(-15 140 108)" fill="url(#${P}kidney)" stroke="#451a03" stroke-width="2"/>
  <ellipse cx="244" cy="108" rx="34" ry="26" transform="rotate(15 244 108)" fill="url(#${P}kidney)" stroke="#451a03" stroke-width="2"/>
  <text x="192" y="76" text-anchor="middle" font-size="11" font-weight="800" fill="#78350f">Kidneys filter blood</text>
  <path d="M148 132 L176 198" fill="none" stroke="#eab308" stroke-width="6" stroke-linecap="round"/>
  <path d="M236 132 L208 198" fill="none" stroke="#eab308" stroke-width="6" stroke-linecap="round"/>
  <text x="116" y="172" font-size="11" font-weight="700" fill="#854d0e">Ureters</text>
  <ellipse cx="192" cy="214" rx="38" ry="24" fill="#fef08a" stroke="#ca8a04" stroke-width="2.5"/>
  <text x="192" y="218" text-anchor="middle" font-size="11" font-weight="800" fill="#713f12">Bladder</text>
  <line x1="192" y1="238" x2="192" y2="264" stroke="#ca8a04" stroke-width="6" stroke-linecap="round"/>
  <text x="234" y="256" font-size="11" font-weight="700" fill="#854d0e">Urethra</text>
  <text id="${P}kidney-status" x="192" y="164" text-anchor="middle" font-size="10" font-weight="800" fill="#92400e">Urea + water → Urine</text>

  <rect x="378" y="24" width="158" height="252" rx="14" fill="#e0f2fe" stroke="#38bdf8" stroke-width="2"/>
  <text x="457" y="50" text-anchor="middle" font-size="12" font-weight="800" fill="#0369a1">CO₂ Exit</text>
  <path d="M446 92 C420 92 406 116 406 146 C406 168 424 176 446 172 Z" fill="url(#${P}lung)" stroke="#be123c" stroke-width="2"/>
  <path d="M468 92 C494 92 508 116 508 146 C508 168 490 176 468 172 Z" fill="url(#${P}lung)" stroke="#be123c" stroke-width="2"/>
  <text x="457" y="206" text-anchor="middle" font-size="11" font-weight="800" fill="#0369a1">Leaves via lungs</text>
  <text x="457" y="226" text-anchor="middle" font-size="10" font-weight="700" fill="#334155">(not urine)</text>
 </g>`;
}

function organsView(){
 return `<g id="${P}layer-organs">
  <rect x="24" y="22" width="512" height="256" rx="14" fill="#fff" stroke="#cbd5e1" stroke-width="2"/>
  <text x="280" y="46" text-anchor="middle" font-size="14" font-weight="800" fill="#0f172a">Cooperating Organs</text>
  <rect x="52" y="72" width="104" height="72" rx="14" fill="#ffe4e6" stroke="#e11d48" stroke-width="2"/>
  <text x="104" y="104" text-anchor="middle" font-size="12" font-weight="800" fill="#9f1239">Lungs</text>
  <text x="104" y="122" text-anchor="middle" font-size="10" fill="#be123c">Supply O₂</text>
  <rect x="228" y="72" width="104" height="72" rx="14" fill="#fee2e2" stroke="#b91c1c" stroke-width="2"/>
  <text x="280" y="104" text-anchor="middle" font-size="12" font-weight="800" fill="#991b1b">Heart</text>
  <text x="280" y="122" text-anchor="middle" font-size="10" fill="#b91c1c">Pumps blood</text>
  <rect x="404" y="72" width="104" height="72" rx="14" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
  <text x="456" y="104" text-anchor="middle" font-size="12" font-weight="800" fill="#92400e">Intestines</text>
  <text x="456" y="122" text-anchor="middle" font-size="10" fill="#b45309">Nutrients</text>
  <rect x="228" y="178" width="104" height="66" rx="14" fill="#fde68a" stroke="#ca8a04" stroke-width="2"/>
  <text x="280" y="208" text-anchor="middle" font-size="12" font-weight="800" fill="#713f12">Kidneys</text>
  <text x="280" y="226" text-anchor="middle" font-size="10" fill="#854d0e">Filter wastes</text>
  <path d="M156 108 L228 108 M332 108 L404 108 M280 144 L280 178" stroke="#dc2626" stroke-width="5"/>
  <g id="${P}rib-cage" opacity="0">
   <rect x="42" y="60" width="300" height="96" rx="20" fill="none" stroke="#475569" stroke-width="4" stroke-dasharray="10 6"/>
   <text x="192" y="172" text-anchor="middle" font-size="11" font-weight="800" fill="#334155">Ribs protect heart &amp; lungs</text>
  </g>
  <rect x="404" y="182" width="104" height="58" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
  <text x="456" y="208" text-anchor="middle" font-size="11" font-weight="800" fill="#166534">Molokhia</text>
  <text x="456" y="225" text-anchor="middle" font-size="10" fill="#166534">Good nutrition</text>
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
 breath_guess:()=>{showMode('breath');const l=document.getElementById(P+'ex-lime'),t=document.getElementById(P+'ex-lime-tag');if(l)l.setAttribute('fill',`url(#${P}clearLime)`);if(t)t.textContent='Compare limewater';},
 breath_milky:()=>{showMode('breath');const l=document.getElementById(P+'ex-lime'),t=document.getElementById(P+'ex-lime-tag');if(l)l.setAttribute('fill',`url(#${P}milkyLime)`);if(t)t.textContent='Turns cloudy sooner!';},
 lungs_guess:()=>{showMode('lungs');const d=document.getElementById(P+'diaphragm'),a=document.getElementById(P+'air-dir'),dl=document.getElementById(P+'diaph-label');if(d)d.setAttribute('d','M88 228 Q171 210 254 228');if(a)a.textContent='';if(dl)dl.textContent='Diaphragm';},
 lungs_inhale:()=>{showMode('lungs');const d=document.getElementById(P+'diaphragm'),a=document.getElementById(P+'air-dir'),dl=document.getElementById(P+'diaph-label'),lp=document.getElementById(P+'lung-pair');if(d)d.setAttribute('d','M88 232 Q171 250 254 232');if(a)a.textContent='↓ Air enters';if(dl)dl.textContent='Moves DOWN (more space)';if(lp)lp.setAttribute('transform','scale(1.03) translate(-4,-5)');},
 lungs_exhale:()=>{showMode('lungs');const d=document.getElementById(P+'diaphragm'),a=document.getElementById(P+'air-dir'),dl=document.getElementById(P+'diaph-label'),lp=document.getElementById(P+'lung-pair');if(d)d.setAttribute('d','M88 228 Q171 200 254 228');if(a)a.textContent='↑ Air leaves';if(dl)dl.textContent='Moves UP (less space)';if(lp)lp.setAttribute('transform','scale(0.95) translate(8,8)');},
 heart_both:()=>{showMode('heart');const p=document.getElementById(P+'pulse-note');if(p)p.textContent='Rest pulse: steady';},
 heart_pulmonary:()=>{showMode('heart');const p=document.getElementById(P+'pulse-note');if(p)p.textContent='Pulmonary: Heart ↔ Lungs';},
 heart_systemic:()=>{showMode('heart');const p=document.getElementById(P+'pulse-note');if(p)p.textContent='Systemic: Heart ↔ Body';},
 heart_exercise:()=>{showMode('heart');const p=document.getElementById(P+'pulse-note');if(p)p.textContent='Exercise: Heart beats FASTER';},
 kidney_guess:()=>{showMode('kidney');const s=document.getElementById(P+'kidney-status');if(s)s.textContent='Where is urine made?';},
 kidney_filter:()=>{showMode('kidney');const s=document.getElementById(P+'kidney-status');if(s)s.textContent='Kidneys make urine → Ureters → Bladder';},
 organs_guess:()=>{showMode('organs');const r=document.getElementById(P+'rib-cage');if(r)r.style.opacity='0';},
 organs_ribs:()=>{showMode('organs');const r=document.getElementById(P+'rib-cage');if(r)r.style.opacity='1';}
};

const mv=(from,to,ms=1300)=>({from,to,ms,play:()=>[],cues:()=>[[Math.round(ms*0.5),()=>states[to]?.()]]});

scene('g6sc-body-relay',{
 set:{mode:'breath'},
 things:['bag','diaphragm','heart','kidney','ribs'],
 draw:(L,set)=>L.full(build(set))+
  `<div class="pkPiece" id="bag" style="left:413px;top:150px;width:160px;height:140px;transform:translate(-50%,-50%)" role="button" tabindex="0" aria-label="Exhaled air bag" data-tap="bag"></div>`+
  `<div class="pkPiece" id="diaphragm" style="left:171px;top:220px;width:180px;height:70px;transform:translate(-50%,-50%)" role="button" tabindex="0" aria-label="Diaphragm" data-tap="diaphragm"></div>`+
  `<div class="pkPiece" id="heart" style="left:280px;top:132px;width:140px;height:120px;transform:translate(-50%,-50%)" role="button" tabindex="0" aria-label="Heart" data-tap="heart"></div>`+
  `<div class="pkPiece" id="kidney" style="left:192px;top:120px;width:170px;height:100px;transform:translate(-50%,-50%)" role="button" tabindex="0" aria-label="Kidneys" data-tap="kidney"></div>`+
  `<div class="pkPiece" id="ribs" style="left:192px;top:110px;width:220px;height:110px;transform:translate(-50%,-50%)" role="button" tabindex="0" aria-label="Rib cage" data-tap="ribs"></div>`,
 states,
 moves:{
  compare_breath:mv('breath_guess','breath_milky',1300),
  diaphragm_down:mv('lungs_guess','lungs_inhale',1300),
  diaphragm_up:mv('lungs_inhale','lungs_exhale',1300),
  pump_pulmonary:mv('heart_both','heart_pulmonary',1200),
  pump_systemic:mv('heart_pulmonary','heart_systemic',1200),
  pump_exercise:mv('heart_systemic','heart_exercise',1200),
  filter_blood:mv('kidney_guess','kidney_filter',1300),
  show_ribs:mv('organs_guess','organs_ribs',1200)
 },
 cover:set=>build(set)
});
})();
