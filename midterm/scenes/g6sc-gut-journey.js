// Grade 6 Science reusable scene: Gut Journey (food path vs trachea, saliva starch iodine test, villi absorption + liver/bile).
// Pure inline SVG; zero external assets; zero lesson-specific sentences or right-answer knowledge.
;(()=>{
const P='g6gj-';
const svgBox=body=>`<svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg" stroke="none" aria-hidden="true">${body}</svg>`;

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
  <text x="280" y="46" text-anchor="middle" font-size="22" font-weight="800" fill="#78350f">Food Path vs Air Path</text>

  <rect x="52" y="72" width="90" height="44" rx="12" fill="#fed7aa" stroke="#ea580c" stroke-width="2"/>
  <text x="97" y="86" text-anchor="middle" font-size="20" font-weight="800" fill="#9a3412">Mouth</text>

  <line x1="142" y1="94" x2="206" y2="94" stroke="#ea580c" stroke-width="6"/>
  <rect x="206" y="72" width="110" height="44" rx="12" fill="#ffedd5" stroke="#c2410c" stroke-width="2"/>
  <text x="261" y="86" text-anchor="middle" font-size="16" font-weight="800" fill="#9a3412">Oesophagus</text>

  <line x1="115" y1="116" x2="115" y2="164" stroke="#0284c7" stroke-width="4" stroke-dasharray="5 4"/>
  <rect x="52" y="164" width="122" height="40" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
  <text x="113" y="188" text-anchor="middle" font-size="14" font-weight="700" fill="#0369a1">Trachea · air</text>

  <line x1="316" y1="94" x2="366" y2="94" stroke="#ea580c" stroke-width="6"/>
  <rect x="366" y="68" width="136" height="54" rx="22" fill="#fdba74" stroke="#9a3412" stroke-width="2.5"/>
  <text x="434" y="87" text-anchor="middle" font-size="20" font-weight="800" fill="#7c2d12">Stomach</text>
  <text x="434" y="116" text-anchor="middle" font-size="14" font-weight="700" fill="#7c2d12">(upper-left)</text>

  <path d="M434 122 L434 162 L352 162" fill="none" stroke="#ea580c" stroke-width="6"/>
  <rect x="210" y="142" width="142" height="44" rx="12" fill="#fef08a" stroke="#ca8a04" stroke-width="2"/>
  <text x="281" y="156" text-anchor="middle" font-size="16" font-weight="800" fill="#713f12">Small Intestine</text>

  <line x1="281" y1="186" x2="281" y2="210" stroke="#16a34a" stroke-width="6"/>
  <rect x="210" y="210" width="142" height="44" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
  <text x="281" y="224" text-anchor="middle" font-size="16" font-weight="800" fill="#166534">Large Intestine</text>

  <line x1="352" y1="232" x2="394" y2="232" stroke="#64748b" stroke-width="6"/>
  <rect x="394" y="210" width="108" height="44" rx="12" fill="#e2e8f0" stroke="#475569" stroke-width="2"/>
  <text x="448" y="236" text-anchor="middle" font-size="16" font-weight="800" fill="#1e293b">Rectum → Anus</text>

  <g id="${P}bolus" transform="translate(97 94)">
   <circle r="6.5" fill="#f97316" stroke="#7c2d12" stroke-width="2"/>
   <circle cx="-1.5" cy="-2" r="2" fill="#ffedd5"/>
  </g>
  <path id="${P}food-track" d="M97 94 H434 V162 H281 V232 H448" fill="none" stroke="#f97316" stroke-width="3" stroke-dasharray="8 6" opacity=".45"/>
  <text id="${P}path-note" x="113" y="238" text-anchor="middle" font-size="14" font-weight="800" fill="#9a3412">Start: Mouth</text>
 </g>`;
}

function salivaView(){
 return `<g id="${P}layer-saliva">
  <rect x="24" y="22" width="512" height="256" rx="14" fill="#fff" stroke="#fcd34d" stroke-width="2"/>
  <text x="280" y="46" text-anchor="middle" font-size="22" font-weight="800" fill="#78350f">Virtual Iodine Test: Starch vs Saliva</text>

  <g transform="translate(88,68)">
   <rect x="0" y="0" width="148" height="176" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>
   <text x="74" y="24" text-anchor="middle" font-size="16" font-weight="800" fill="#0f172a"><tspan x="74" y="18">Tube A: </tspan><tspan x="74" y="35">Water + Starch</tspan></text>
   <rect x="52" y="46" width="44" height="94" rx="16" fill="#fff" stroke="#475569" stroke-width="2.5"/>
   <rect id="${P}tube-water" x="55" y="76" width="38" height="60" rx="12" fill="#fde68a"/>
   <text id="${P}tag-water" x="74" y="160" text-anchor="middle" font-size="14" font-weight="800" fill="#475569">Before iodine</text>
  </g>

  <g transform="translate(324,68)">
   <rect x="0" y="0" width="148" height="176" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>
   <text x="74" y="24" text-anchor="middle" font-size="16" font-weight="800" fill="#0f172a"><tspan x="74" y="18">Tube B: </tspan><tspan x="74" y="35">Saliva + Starch</tspan></text>
   <rect x="52" y="46" width="44" height="94" rx="16" fill="#fff" stroke="#475569" stroke-width="2.5"/>
   <rect id="${P}tube-saliva" x="55" y="76" width="38" height="60" rx="12" fill="#fde68a"/>
   <text id="${P}tag-saliva" x="74" y="160" text-anchor="middle" font-size="14" font-weight="800" fill="#475569">Before iodine</text>
  </g>

  <g id="${P}dropper-a" opacity="0"><path d="M149 85 L149 126" stroke="#475569" stroke-width="7" stroke-linecap="round"/><ellipse cx="149" cy="81" rx="9" ry="12" fill="#b45309"/><path d="M386 85 L386 126" stroke="#475569" stroke-width="7" stroke-linecap="round"/><ellipse cx="386" cy="81" rx="9" ry="12" fill="#b45309"/></g><g id="${P}iodine-drops" style="opacity:0"><path d="M162 115 q-6 8 0 11 q6 -3 0 -11" fill="#b45309"/><path d="M398 115 q-6 8 0 11 q6 -3 0 -11" fill="#b45309"/></g><text id="${P}saliva-msg" x="280" y="264" text-anchor="middle" font-size="14" font-weight="800" fill="#92400e">Virtual iodine test</text>
 </g>`;
}

function villiView(){
 return `<g id="${P}layer-villi">
  <rect x="24" y="22" width="512" height="256" rx="14" fill="#fff" stroke="#fcd34d" stroke-width="2"/>
  <text id="${P}villi-title" x="280" y="46" text-anchor="middle" font-size="22" font-weight="800" fill="#78350f">Small Intestine Villi &amp; Liver</text>

  <g transform="translate(46,68)">
   <rect width="214" height="168" rx="12" fill="#fefce8" stroke="#eab308" stroke-width="2"/>
   <text id="${P}villi-fold" x="107" y="22" text-anchor="middle" font-size="16" font-weight="800" fill="#713f12">Folded Villi Surface</text>
   <path d="M15 131Q100 113 189 131V142H15Z" fill="#9a3412" opacity=".18"/><path d="M15 127 Q32 51 49 127 Q66 51 83 127 Q100 51 117 127 Q134 51 151 127 Q168 51 185 127 L185 132 H15 Z" fill="#fde68a" stroke="#ca8a04" stroke-width="3"/>
   <path d="M16 131 H189" stroke="#b91c1c" stroke-width="7" stroke-linecap="round"/>
   <path d="M30 130 Q20 88 32 85 Q44 88 35 130 M65 130 Q55 88 66 85 Q78 88 70 130 M99 130 Q89 88 100 85 Q111 88 104 130 M134 130 Q124 88 134 85 Q147 88 139 130 M168 130 Q158 88 169 85 Q180 88 173 130" fill="none" stroke="#ef4444" stroke-width="2.5"/>
   ${[32,66,100,134,169].map((x,i)=>`<circle id="${P}nutrient-${i}" cx="${x}" cy="61" r="5" fill="#16a34a" stroke="#14532d" stroke-width="1.3" style="transform-box:fill-box;transform-origin:center"/>`).join('')}
   <text x="107" y="43" text-anchor="middle" font-size="19" fill="#166534" font-weight="800">Nutrients</text>
   <text x="107" y="151" text-anchor="middle" font-size="19" fill="#991b1b" font-weight="800">Blood vessel</text>
   <circle cx="46" cy="112" r="4" fill="#dc2626"/>
   <circle cx="102" cy="112" r="4" fill="#dc2626"/>
   <circle cx="158" cy="112" r="4" fill="#dc2626"/>
   
  </g>

  <g transform="translate(292,68)">
   <rect width="222" height="168" rx="12" fill="#fff7ed" stroke="#f97316" stroke-width="2"/>
   <text id="${P}villi-liver-title" x="111" y="22" text-anchor="middle" font-size="16" font-weight="800" fill="#9a3412">Liver &amp; Bile</text>
   <path d="M36 96 C36 60 112 52 178 72 C194 92 174 122 110 120 C68 120 36 114 36 96 Z" fill="url(#${P}liver)"/>
   <text x="110" y="96" text-anchor="middle" font-size="24" font-weight="800" fill="#fff">Liver</text>
   <circle id="${P}fat-large" cx="47" cy="141" r="13" fill="#fbbf24" stroke="#b45309" stroke-width="2"/>
   <g id="${P}fat-small" opacity="0">${[[47,133],[37,142],[56,145],[48,153]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4.5" fill="#fbbf24" stroke="#b45309" stroke-width="1"/>`).join('')}</g>
   <g id="${P}bile-drop" opacity="0"><circle cx="70" cy="124" r="5" fill="#84cc16" stroke="#4d7c0f" stroke-width="1.3"/></g>
   <text id="${P}villi-fat-label" x="145" y="141" text-anchor="middle" font-size="20" font-weight="800" fill="#4d7c0f">Bile + fat</text>
  </g>

  <text id="${P}villi-note" x="280" y="260" text-anchor="middle" font-size="14" font-weight="800" fill="#7c2d12">Nutrients and bile</text>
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
 if(b){b.setAttribute('transform',`translate(${cx} ${cy})`);}
 if(n)n.textContent=note;
}

const states={
 path_guess:()=>{showMode('path');moveBolus(97,94,'Start: Mouth');},
 path_oesophagus:()=>{showMode('path');moveBolus(261,94,'Food pipe → stomach');},
 path_stomach:()=>{showMode('path');moveBolus(434,94,'Stomach (upper-left)');},
 path_small:()=>{showMode('path');moveBolus(281,164,'Small intestine: absorb');},
 path_large:()=>{showMode('path');moveBolus(281,232,'Large intestine: water');},
 saliva_ready:()=>{showMode('saliva');const w=document.getElementById(P+'tube-water'),s=document.getElementById(P+'tube-saliva'),tw=document.getElementById(P+'tag-water'),ts=document.getElementById(P+'tag-saliva');if(w)w.setAttribute('fill','#fde68a');if(s)s.setAttribute('fill','#fde68a');if(tw)tw.textContent='Before iodine';if(ts)ts.textContent='Before iodine';const m=document.getElementById(P+'saliva-msg');if(m)m.textContent='Virtual iodine test';setDrops(false);},
 saliva_iodine:()=>{showMode('saliva');const w=document.getElementById(P+'tube-water'),s=document.getElementById(P+'tube-saliva'),tw=document.getElementById(P+'tag-water'),ts=document.getElementById(P+'tag-saliva');if(w)w.setAttribute('fill','#1e1b4b');if(s)s.setAttribute('fill','#d97706');if(tw)tw.textContent='Blue-black (starch)';if(ts)ts.textContent='Yellow-brown';const m=document.getElementById(P+'saliva-msg');if(m)m.textContent='Blue-black: starch remains';setDrops(false);},
 villi_ready:()=>{showMode('villi');villiLabels(true);setVilli(false);},
 villi_question:()=>{states.villi_ready();villiLabels(false)},
 villi_show:()=>{showMode('villi');villiLabels(true);setVilli(true);}
};

const el=id=>document.querySelector('.S-g6sc-gut-journey #'+P+id);
function setDrops(on){for(const id of ['dropper-a','iodine-drops']){const e=el(id);if(e)e.style.opacity=on?'1':'0';}}
function villiLabels(on){for(const [id,a,b] of [['villi-title','Small Intestine Villi & Liver','Small Intestine & Liver'],['villi-fold','Folded Villi Surface','Folded Surface'],['villi-liver-title','Liver & Bile','Liver']]){const e=el(id);if(e)e.textContent=on?a:b}for(const id of ['villi-fat-label','villi-note']){const e=el(id);if(e)e.style.visibility=on?'visible':'hidden'}}
function setVilli(on){
 for(let i=0;i<5;i++){const n=el('nutrient-'+i);if(n){n.style.transform=on?'translateY(69px)':'translateY(0px)';}}
 const l=el('fat-large'),s=el('fat-small'),b=el('bile-drop');if(l)l.style.opacity=on?'0':'1';if(s)s.style.opacity=on?'1':'0';if(b)b.style.opacity=on?'1':'0';
}
const tween=(id,frames,start,end)=>[el(id),frames,start,end];
const shift=(x=0,y=0)=>({transform:'translate('+x+'px,'+y+'px)'});
const bolusPos={path_guess:[97,94],path_oesophagus:[261,94],path_stomach:[434,94],path_small:[281,164],path_large:[281,232]};
function motion(from,to,ms){
 let a=[];
 if(bolusPos[from]&&bolusPos[to]){
  const [x,y]=bolusPos[from],[u,v]=bolusPos[to];
  // WAAPI CSS transform supersedes the SVG transform attribute. Use absolute coordinates.
  let frames=[shift(x,y),shift(u,v)];
  if(to==='path_small')frames=[shift(x,y),{...shift(434,94),offset:.32},{...shift(434,162),offset:.58},shift(u,v)];
  a.push(tween('bolus',frames,0,ms*.9));
 }else if(to==='saliva_iodine'){
  a.push(tween('dropper-a',[{opacity:0},{opacity:1,offset:.16},{opacity:1,offset:.5},{opacity:0}],0,ms*.74));
  a.push(tween('iodine-drops',[{opacity:0,transform:'translateY(0px)'},{opacity:1,offset:.12,transform:'translateY(0px)'},{opacity:1,offset:.75,transform:'translateY(60px)'},{opacity:0,transform:'translateY(60px)'}],ms*.2,ms*.63));
  a.push(tween('tube-water',[{fill:'#fde68a'},{fill:'#1e1b4b'}],ms*.55,ms*.88));
  a.push(tween('tube-saliva',[{fill:'#fde68a'},{fill:'#d97706'}],ms*.55,ms*.88));
 }else if(to==='villi_show'){
  for(let i=0;i<5;i++)a.push(tween('nutrient-'+i,[shift(),{...shift(0,30),offset:.4},shift(0,69)],i*130,ms*.53+i*130));
  a.push(tween('bile-drop',[{opacity:0,transform:'translateY(-35px)'},{opacity:1,transform:'translateY(0px)'}],ms*.46,ms*.69));
  a.push(tween('fat-large',[{opacity:1},{opacity:0}],ms*.65,ms*.84));
  a.push(tween('fat-small',[{opacity:0},{opacity:1}],ms*.68,ms*.91));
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
 if(k.startsWith('path_'))return [['Food Path vs Air Path','Mouth','Oesophagus','Trachea · air','Stomach','(upper-left)'],['Small Intestine','Large Intestine','Rectum → Anus',({path_guess:'Start: Mouth',path_oesophagus:'Food pipe → stomach',path_stomach:'Stomach (upper-left)',path_small:'Small intestine: absorb',path_large:'Large intestine: water'})[k]]];
 if(k.startsWith('saliva_'))return [['Virtual Iodine Test: Starch vs Saliva'],['Tube A: Water + Starch',k==='saliva_iodine'?'Blue-black (starch)':'Before iodine'],['Tube B: Saliva + Starch',k==='saliva_iodine'?'Yellow-brown':'Before iodine',k==='saliva_iodine'?'Blue-black: starch remains':'Virtual iodine test']];
 if(k.startsWith('villi_'))return k==='villi_question'?[['Small Intestine & Liver','Folded Surface','Nutrients','Blood vessel'],['Liver']]:[['Small Intestine Villi & Liver','Folded Villi Surface','Nutrients','Blood vessel'],['Liver & Bile','Liver','Bile + fat','Nutrients and bile']];
 return [];
}
scene('g6sc-gut-journey',{
 set:{mode:'path'},
 labels:diagramLabels,
 things:['bolus','dropper','villus'],
 draw:(L,set)=>L.full(build(set))+
  L.piece('bolus',"<svg viewBox=\"0 0 100 100\" aria-hidden=\"true\" stroke=\"none\"><rect width=\"100\" height=\"100\" fill=\"transparent\"/></svg>",[97,54,106,86],{tap:"Food bolus",also:'disabled'})+
  L.piece('dropper',"<svg viewBox=\"0 0 140 135\" stroke=\"none\"><g transform=\"translate(70 23)\"><ellipse cy=\"13\" rx=\"12\" ry=\"17\" fill=\"#92400e\" stroke=\"#451a03\" stroke-width=\"2\"/><rect x=\"-5\" y=\"27\" width=\"10\" height=\"49\" rx=\"4\" fill=\"#e2e8f0\" stroke=\"#64748b\" stroke-width=\"2\"/><path d=\"M-5 51H5V72L0 81L-5 72Z\" fill=\"#b45309\"/><path d=\"M0 86Q-7 96 0 99Q7 96 0 86\" fill=\"#b45309\"/></g></svg>",[280,75,104,120],{tap:"Iodine dropper",also:'disabled'})+
  L.piece('villus',"<svg viewBox=\"0 0 100 100\" aria-hidden=\"true\" stroke=\"none\"><rect width=\"100\" height=\"100\" fill=\"transparent\"/></svg>",[155,116,190,115],{tap:"Villi surface",also:'disabled'}),
 states,
 moves:{
  swallow_food:mv('path_guess','path_oesophagus',2100),
  to_stomach:mv('path_oesophagus','path_stomach',1200),
  to_small_int:mv('path_oesophagus','path_small',2600),
  to_large_int:mv('path_small','path_large',1900),
  add_iodine_both:mv('saliva_ready','saliva_iodine',3000),
  compare_villi:mv('villi_ready','villi_show',3800)
 },
 cover:set=>build(set)
});
})();
