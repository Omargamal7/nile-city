// Cold glass, cold morning window, or cold vs cupboard cans: condensation from air vapor.
// Pure SVG + Web Animations; zero external assets.
;(()=>{
const P='cg-';
const svgWrap=(vb,body)=>`<svg viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${body}</svg>`;

function normSet(set){
 const s=set||{};
 const thing=(s.thing==='window'||s.thing==='can')?s.thing:'glass';
 const count=Number(s.count)===1?1:2;
 return {thing,count};
}

function defs(p){
 return '<defs>'+
  '<clipPath id="'+p+'stage"><rect x="0" y="0" width="560" height="300"/></clipPath>'+
  '<linearGradient id="'+p+'wallBg" x1="0" y1="0" x2="0" y2="1">'+
   '<stop offset="0%" stop-color="#f8fafc"/><stop offset="100%" stop-color="#e2e8f0"/>'+
  '</linearGradient>'+
  '<linearGradient id="'+p+'tableTop" x1="0" y1="0" x2="0" y2="1">'+
   '<stop offset="0%" stop-color="#d6b48c"/><stop offset="100%" stop-color="#b0895c"/>'+
  '</linearGradient>'+
  '<linearGradient id="'+p+'coldWater" x1="0" y1="0" x2="0" y2="1">'+
   '<stop offset="0%" stop-color="#bae6fd"/><stop offset="100%" stop-color="#38bdf8"/>'+
  '</linearGradient>'+
  '<linearGradient id="'+p+'roomWater" x1="0" y1="0" x2="0" y2="1">'+
   '<stop offset="0%" stop-color="#e0f2fe"/><stop offset="100%" stop-color="#93c5fd"/>'+
  '</linearGradient>'+
  '<linearGradient id="'+p+'iceCube" x1="0" y1="0" x2="1" y2="1">'+
   '<stop offset="0%" stop-color="#ffffff"/><stop offset="100%" stop-color="#bae6fd"/>'+
  '</linearGradient>'+
  '<linearGradient id="'+p+'coldCan" x1="0" y1="0" x2="1" y2="0">'+
   '<stop offset="0%" stop-color="#0284c7"/><stop offset="35%" stop-color="#38bdf8"/><stop offset="70%" stop-color="#0369a1"/><stop offset="100%" stop-color="#075985"/>'+
  '</linearGradient>'+
  '<linearGradient id="'+p+'warmCan" x1="0" y1="0" x2="1" y2="0">'+
   '<stop offset="0%" stop-color="#d97706"/><stop offset="35%" stop-color="#fbbf24"/><stop offset="70%" stop-color="#b45309"/><stop offset="100%" stop-color="#92400e"/>'+
  '</linearGradient>'+
  '<linearGradient id="'+p+'coldSky" x1="0" y1="0" x2="0" y2="1">'+
   '<stop offset="0%" stop-color="#93c5fd"/><stop offset="100%" stop-color="#e0f2fe"/>'+
  '</linearGradient>'+
  '<linearGradient id="'+p+'closeGlass" x1="0" y1="0" x2="1" y2="0">'+
   '<stop offset="0%" stop-color="#0ea5e9" stop-opacity=".55"/><stop offset="75%" stop-color="#bae6fd" stop-opacity=".85"/><stop offset="100%" stop-color="#e0f2fe"/>'+
  '</linearGradient>'+
  '<radialGradient id="'+p+'dropGrad" cx="35%" cy="30%" r="70%">'+
   '<stop offset="0%" stop-color="#ffffff"/><stop offset="45%" stop-color="#7dd3fc"/><stop offset="100%" stop-color="#0284c7"/>'+
  '</radialGradient>'+
 '</defs>';
}

function dropShape(p,x,y,s=1){
 return `<g transform="translate(${x},${y}) scale(${s})">`+
  `<path d="M0 -7.5 C3.8 -2 5.5 1.8 5.5 4.6 A5.5 5.5 0 1 1 -5.5 4.6 C-5.5 1.8 -3.8 -2 0 -7.5 Z" fill="url(#${p}dropGrad)" stroke="#0369a1" stroke-width="1"/>`+
  `<circle cx="-1.5" cy="2.8" r="1.4" fill="#ffffff" opacity=".88"/>`+
 '</g>';
}

function closedGlassArt(p,cx,isCold,dropAttr){
 const x0=cx-52,w=104;
 const ice=isCold?(
  `<rect x="${cx-34}" y="140" width="24" height="22" rx="4" transform="rotate(-10 ${cx-22} 151)" fill="url(#${p}iceCube)" stroke="#38bdf8" stroke-width="1.3"/>`+
  `<rect x="${cx-4}" y="138" width="25" height="22" rx="4" transform="rotate(8 ${cx+8} 149)" fill="url(#${p}iceCube)" stroke="#38bdf8" stroke-width="1.3"/>`+
  `<rect x="${cx+16}" y="144" width="22" height="20" rx="4" transform="rotate(-6 ${cx+27} 154)" fill="url(#${p}iceCube)" stroke="#38bdf8" stroke-width="1.3"/>`
 ):'';
 const drops=isCold?(
  `<g data-art="${dropAttr}" class="cg-anim" style="transform-box:view-box;transform-origin:${cx}px 186px;transform:scale(0.25)" opacity="0">`+
   dropShape(p,cx-48,142,0.82)+dropShape(p,cx-52,174,0.95)+dropShape(p,cx-47,208,0.88)+
   dropShape(p,cx-22,166,0.78)+dropShape(p,cx-14,202,0.90)+dropShape(p,cx+12,178,0.85)+
   dropShape(p,cx+26,214,0.82)+dropShape(p,cx+48,148,0.84)+dropShape(p,cx+52,184,0.96)+
   dropShape(p,cx+46,216,0.86)+
  '</g>'
 ):'';
 return '<g stroke="none">'+
  // Table shadow
  `<ellipse cx="${cx}" cy="242" rx="56" ry="8" fill="#475569" opacity=".22"/>`+
  // Water fill inside glass (level strictly at y=148)
  `<path d="M${x0+5} 148 L${x0+w-5} 148 L${x0+w-10} 234 Q${cx} 240 ${x0+10} 234 Z" fill="url(#${p}${isCold?'coldWater':'roomWater'})" opacity=".88"/>`+
  ice+
  // Meniscus top surface at y=148
  `<ellipse cx="${cx}" cy="148" rx="46.5" ry="5.5" fill="${isCold?'#e0f2fe':'#f0f9ff'}" stroke="#0284c7" stroke-width="1.4" opacity=".92"/>`+
  // Outer glass walls
  `<path d="M${x0} 98 L${x0+w} 98 L${x0+w-8} 236 Q${cx} 244 ${x0+8} 236 Z" fill="#ffffff" fill-opacity=".18" stroke="#475569" stroke-width="2.4" stroke-linejoin="round"/>`+
  // Glass specular highlight
  `<path d="M${x0+10} 106 L${x0+14} 226" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round" opacity=".55"/>`+
  // Tight sealed lid (shows glass is closed — cannot spill or leak from top)
  `<rect x="${x0-5}" y="86" width="${w+10}" height="14" rx="6" fill="#334155" stroke="#0f172a" stroke-width="1.8"/>`+
  `<rect x="${cx-18}" y="79" width="36" height="8" rx="4" fill="#64748b" stroke="#0f172a" stroke-width="1.5"/>`+
  drops+
 '</g>';
}

function canArt(p,cx,isCold,dropAttr){
 const x0=cx-44,w=88;
 const drops=isCold?(
  `<g data-art="${dropAttr}" class="cg-anim" style="transform-box:view-box;transform-origin:${cx}px 176px;transform:scale(0.25)" opacity="0">`+
   dropShape(p,cx-42,138,0.82)+dropShape(p,cx-44,174,0.95)+dropShape(p,cx-40,210,0.85)+
   dropShape(p,cx-16,158,0.84)+dropShape(p,cx+12,188,0.90)+dropShape(p,cx+42,146,0.82)+
   dropShape(p,cx+44,182,0.94)+dropShape(p,cx+40,214,0.85)+
  '</g>'
 ):'';
 return '<g stroke="none">'+
  `<ellipse cx="${cx}" cy="242" rx="48" ry="8" fill="#475569" opacity=".24"/>`+
  // Cylindrical closed beverage can
  `<rect x="${x0}" y="102" width="${w}" height="136" rx="10" fill="url(#${p}${isCold?'coldCan':'warmCan'})" stroke="#1e293b" stroke-width="2.2"/>`+
  `<ellipse cx="${cx}" cy="102" rx="44" ry="8" fill="#cbd5e1" stroke="#334155" stroke-width="2"/>`+
  `<ellipse cx="${cx}" cy="102" rx="34" ry="4.5" fill="#94a3b8" stroke="#475569" stroke-width="1.2"/>`+
  // Pull-tab closed
  `<rect x="${cx-9}" y="99" width="18" height="6" rx="3" fill="#e2e8f0" stroke="#334155" stroke-width="1.2"/>`+
  // Clean stripe band on can
  `<rect x="${x0+2}" y="156" width="${w-4}" height="28" fill="#ffffff" opacity=".22"/>`+
  drops+
 '</g>';
}

function windowArt(p,dropAttr){
 // Cold morning outside visible behind glass; indoor curtains & sill in front; fog + drops INSIDE on the cold glass
 return '<g stroke="none">'+
  // Room wall surrounding window
  `<rect x="0" y="0" width="560" height="300" fill="#fef3c7"/>`+
  // Window opening: cold outdoor morning scene behind pane
  `<rect x="130" y="42" width="300" height="196" fill="url(#${p}coldSky)"/>`+
  // Distant cold morning hills & bare tree outside
  `<path d="M130 202 Q205 178 280 196 Q355 176 430 198 L430 238 L130 238 Z" fill="#cbd5e1"/>`+
  `<path d="M188 214 L188 158 M188 176 L170 162 M188 182 L208 168" fill="none" stroke="#475569" stroke-width="3" stroke-linecap="round"/>`+
  `<circle cx="378" cy="84" r="18" fill="#fef9c3" opacity=".88"/>`+
  // Condensation fog + drops ON THE INSIDE (room face) of the cold glass
  `<g data-art="${dropAttr}" class="cg-anim" opacity="0">`+
   `<rect x="134" y="46" width="292" height="188" fill="#e0f2fe" opacity=".52"/>`+
   `<ellipse cx="212" cy="138" rx="68" ry="52" fill="#ffffff" opacity=".36"/>`+
   `<ellipse cx="348" cy="144" rx="66" ry="50" fill="#ffffff" opacity=".36"/>`+
   dropShape(p,172,118,0.85)+dropShape(p,228,154,0.92)+dropShape(p,252,102,0.80)+
   dropShape(p,312,126,0.88)+dropShape(p,356,166,0.95)+dropShape(p,396,114,0.82)+
   dropShape(p,192,192,0.86)+dropShape(p,334,202,0.88)+
  '</g>'+
  // Window muntins & wooden frame (indoor side)
  `<line x1="280" y1="42" x2="280" y2="238" stroke="#78350f" stroke-width="6"/>`+
  `<line x1="130" y1="140" x2="430" y2="140" stroke="#78350f" stroke-width="6"/>`+
  `<rect x="126" y="38" width="308" height="204" rx="4" fill="none" stroke="#78350f" stroke-width="9"/>`+
  // Indoor wooden window sill
  `<rect x="108" y="238" width="344" height="18" rx="5" fill="#92400e" stroke="#451a03" stroke-width="2"/>`+
  // Indoor curtains framing left & right edges (establishes we are INSIDE the room)
  `<path d="M0 0 L122 0 Q114 140 94 252 L0 252 Z" fill="#b45309" opacity=".88"/>`+
  `<path d="M560 0 L438 0 Q446 140 466 252 L560 252 Z" fill="#b45309" opacity=".88"/>`+
  `<rect x="14" y="256" width="126" height="32" rx="9" fill="#ffffff" fill-opacity=".92" stroke="#92400e" stroke-width="1.8"/>`+
  `<text class="cg-lbl" x="77" y="279" text-anchor="middle" font-size="20" fill="#78350f">ROOM</text>`+
  `<rect x="410" y="256" width="136" height="32" rx="9" fill="#f0f9ff" fill-opacity=".94" stroke="#0284c7" stroke-width="1.8"/>`+
  `<text class="cg-lbl" x="478" y="279" text-anchor="middle" font-size="20" fill="#075985">COLD GLASS</text>`+
 '</g>';
}

function clockArt(){
 return '<g stroke="none">'+
  '<circle cx="496" cy="54" r="30" fill="#ffffff" stroke="#475569" stroke-width="2.6"/>'+
  '<circle cx="496" cy="54" r="2.6" fill="#0f172a"/>'+
  '<line x1="496" y1="30" x2="496" y2="35" stroke="#64748b" stroke-width="2"/>'+
  '<line x1="520" y1="54" x2="515" y2="54" stroke="#64748b" stroke-width="2"/>'+
  '<line x1="496" y1="78" x2="496" y2="73" stroke="#64748b" stroke-width="2"/>'+
  '<line x1="472" y1="54" x2="477" y2="54" stroke="#64748b" stroke-width="2"/>'+
  '<line data-art="clockHr" class="cg-anim" x1="496" y1="54" x2="496" y2="39" stroke="#0f172a" stroke-width="3" stroke-linecap="round" style="transform-box:view-box;transform-origin:496px 54px"/>'+
  '<line data-art="clockMin" class="cg-anim" x1="496" y1="54" x2="496" y2="32" stroke="#0284c7" stroke-width="2.2" stroke-linecap="round" style="transform-box:view-box;transform-origin:496px 54px"/>'+
 '</g>';
}

function closeupJoinedArt(p,thing){
 const wallLabel=thing==='can'?'COLD CAN':'COLD GLASS';
 return '<g stroke="none">'+
  // Soft room-air backdrop
  '<rect x="0" y="0" width="560" height="300" fill="#f8fafc"/>'+
  // Left cold object interior + solid wall (nothing passes through!)
  '<rect x="0" y="0" width="166" height="300" fill="#bae6fd"/>'+
  (thing==='can'
   ?'<rect x="166" y="0" width="26" height="300" fill="#0284c7" stroke="#0f172a" stroke-width="2"/>'
   :'<rect x="166" y="0" width="26" height="300" fill="url(#'+p+'closeGlass)" stroke="#0284c7" stroke-width="2"/>')+
  // Ice cubes inside cold side (for glass) or chill sheen
  (thing==='glass'
   ?'<rect x="28" y="88" width="52" height="46" rx="8" transform="rotate(-12 54 111)" fill="url(#'+p+'iceCube)" stroke="#38bdf8" stroke-width="1.8"/>'+
    '<rect x="86" y="156" width="54" height="48" rx="8" transform="rotate(9 113 180)" fill="url(#'+p+'iceCube)" stroke="#38bdf8" stroke-width="1.8"/>'
   :'<path d="M36 92 L128 92 M36 150 L128 150 M36 208 L128 208" stroke="#38bdf8" stroke-width="3" stroke-dasharray="10 8" opacity=".55"/>')+
  // Cold side pill (>= 20 SVG units)
  '<rect x="14" y="14" width="144" height="34" rx="9" fill="#ffffff" fill-opacity=".92" stroke="#0284c7" stroke-width="2"/>'+
  `<text class="cg-lbl" x="86" y="38" text-anchor="middle" font-size="20" fill="#075985">${wallLabel}</text>`+
  // Right air pill
  '<rect x="372" y="14" width="174" height="34" rx="9" fill="#ffffff" fill-opacity=".92" stroke="#64748b" stroke-width="2"/>'+
  '<text class="cg-lbl" x="459" y="38" text-anchor="middle" font-size="20" fill="#334155">ROOM AIR</text>'+
  // Floating vapor dots (translucent picture of invisible vapor; fade gently in/out)
  '<g data-art="vDot1" class="cg-anim" style="transform:translate(420px,96px)" opacity="0"><circle cx="0" cy="0" r="8" fill="#7dd3fc" fill-opacity=".58" stroke="#0284c7" stroke-width="1.6"/></g>'+
  '<g data-art="vDot2" class="cg-anim" style="transform:translate(454px,148px)" opacity="0"><circle cx="0" cy="0" r="8" fill="#7dd3fc" fill-opacity=".58" stroke="#0284c7" stroke-width="1.6"/></g>'+
  '<g data-art="vDot3" class="cg-anim" style="transform:translate(410px,202px)" opacity="0"><circle cx="0" cy="0" r="8" fill="#7dd3fc" fill-opacity=".58" stroke="#0284c7" stroke-width="1.6"/></g>'+
  '<g data-art="vDot4" class="cg-anim" style="transform:translate(362px,124px)" opacity="0"><circle cx="0" cy="0" r="7.5" fill="#7dd3fc" fill-opacity=".52" stroke="#0284c7" stroke-width="1.5"/></g>'+
  '<g data-art="vDot5" class="cg-anim" style="transform:translate(370px,178px)" opacity="0"><circle cx="0" cy="0" r="7.5" fill="#7dd3fc" fill-opacity=".52" stroke="#0284c7" stroke-width="1.5"/></g>'+
  // Ambient air vapor dots remaining in settled joined state
  '<g data-art="vAirRest" class="cg-anim" opacity="0">'+
   '<circle cx="386" cy="96" r="7" fill="#7dd3fc" fill-opacity=".50" stroke="#0284c7" stroke-width="1.4"/>'+
   '<circle cx="446" cy="140" r="7" fill="#7dd3fc" fill-opacity=".46" stroke="#0284c7" stroke-width="1.4"/>'+
   '<circle cx="412" cy="198" r="7" fill="#7dd3fc" fill-opacity=".50" stroke="#0284c7" stroke-width="1.4"/>'+
   '<circle cx="484" cy="184" r="6.5" fill="#7dd3fc" fill-opacity=".42" stroke="#0284c7" stroke-width="1.4"/>'+
   '<rect x="358" y="236" width="186" height="34" rx="9" fill="#f0f9ff" stroke="#38bdf8" stroke-width="1.8"/>'+
   '<text class="cg-lbl" x="451" y="260" text-anchor="middle" font-size="20" fill="#0369a1">WATER VAPOR</text>'+
  '</g>'+
  // Growing joined drop clinging to outside of cold wall at x=192
  '<g data-art="joinedDrop" class="cg-anim" style="transform-box:view-box;transform-origin:194px 154px;transform:scale(0.25)" opacity="0">'+
   '<path d="M192 108 C222 114 246 134 246 156 C246 178 222 196 192 200 Z" fill="url(#'+p+'dropGrad)" stroke="#0369a1" stroke-width="2.4"/>'+
   '<ellipse cx="214" cy="142" rx="9" ry="5" transform="rotate(-22 214 142)" fill="#ffffff" opacity=".75"/>'+
   '<rect x="206" y="236" width="102" height="34" rx="9" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.8"/>'+
   '<text class="cg-lbl" x="257" y="260" text-anchor="middle" font-size="20" fill="#075985">DROP</text>'+
  '</g>'+
 '</g>';
}

function arrowsDiagramArt(p){
 return '<g stroke="none">'+
  '<rect x="0" y="0" width="560" height="300" fill="#f8fafc"/>'+
  // Left card: WATER
  '<rect x="26" y="88" width="154" height="126" rx="18" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.6"/>'+
  dropShape(p,103,134,2.2)+
  '<text class="cg-lbl" x="103" y="198" text-anchor="middle" font-size="22" fill="#075985">WATER</text>'+
  // Right card: VAPOR
  '<rect x="380" y="88" width="154" height="126" rx="18" fill="#f1f5f9" stroke="#64748b" stroke-width="2.6"/>'+
  '<circle cx="430" cy="128" r="7.5" fill="#7dd3fc" fill-opacity=".55" stroke="#0284c7" stroke-width="1.5"/>'+
  '<circle cx="464" cy="118" r="8" fill="#7dd3fc" fill-opacity=".55" stroke="#0284c7" stroke-width="1.5"/>'+
  '<circle cx="490" cy="138" r="7" fill="#7dd3fc" fill-opacity=".50" stroke="#0284c7" stroke-width="1.5"/>'+
  '<circle cx="446" cy="152" r="7" fill="#7dd3fc" fill-opacity=".50" stroke="#0284c7" stroke-width="1.5"/>'+
  '<circle cx="478" cy="158" r="7.5" fill="#7dd3fc" fill-opacity=".52" stroke="#0284c7" stroke-width="1.5"/>'+
  '<text class="cg-lbl" x="457" y="198" text-anchor="middle" font-size="22" fill="#334155">VAPOR</text>'+
  // Top arrow: WARM (Water -> Vapor)
  '<g data-art="warmArrow" class="cg-anim" opacity="0.25">'+
   '<path d="M192 104 Q280 56 364 102" fill="none" stroke="#ea580c" stroke-width="6" stroke-linecap="round"/>'+
   '<path d="M352 90 L370 104 L350 112" fill="none" stroke="#ea580c" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>'+
   '<rect x="220" y="20" width="120" height="36" rx="10" fill="#fff7ed" stroke="#ea580c" stroke-width="2.2"/>'+
   '<text class="cg-lbl" x="280" y="45" text-anchor="middle" font-size="22" fill="#9a3412">WARM</text>'+
  '</g>'+
  // Bottom arrow: COOL (Vapor -> Water)
  '<g data-art="coolArrow" class="cg-anim" opacity="0.25">'+
   '<path d="M368 198 Q280 246 196 200" fill="none" stroke="#0284c7" stroke-width="6" stroke-linecap="round"/>'+
   '<path d="M208 212 L190 198 L210 190" fill="none" stroke="#0284c7" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>'+
   '<rect x="220" y="246" width="120" height="36" rx="10" fill="#f0f9ff" stroke="#0284c7" stroke-width="2.2"/>'+
   '<text class="cg-lbl" x="280" y="271" text-anchor="middle" font-size="22" fill="#075985">COOL</text>'+
  '</g>'+
 '</g>';
}

function levelBtnArt(){
 return '<g stroke="none">'+
  '<rect x="4" y="4" width="144" height="72" rx="18" fill="#fef9c3" fill-opacity=".34" stroke="#dc2626" stroke-width="3.2" stroke-dasharray="8 5"/>'+
  '<line x1="16" y1="40" x2="136" y2="40" stroke="#dc2626" stroke-width="2.6" stroke-dasharray="6 4" opacity=".85"/>'+
 '</g>';
}

function buildScene(p,set){
 const {thing,count}=normSet(set);
 const cx1=count===1?280:186;
 const cx2=374;
 let mainView='';
 if(thing==='window'){
  mainView=windowArt(p,'dropsCold');
 }else if(thing==='can'){
  mainView=
   '<rect x="0" y="0" width="560" height="224" fill="url(#'+p+'wallBg)"/>'+
   '<rect x="0" y="220" width="560" height="80" fill="url(#'+p+'tableTop)"/>'+
   '<line x1="0" y1="220" x2="560" y2="220" stroke="#92400e" stroke-width="2" opacity=".4"/>'+
   canArt(p,cx1,true,'dropsCold')+
   (count===2?canArt(p,cx2,false,'dropsWarm'):'')+
   `<rect x="${cx1-60}" y="254" width="120" height="32" rx="9" fill="#f0f9ff" stroke="#0284c7" stroke-width="1.8"/>`+
   `<text class="cg-lbl" x="${cx1}" y="277" text-anchor="middle" font-size="20" fill="#075985">FRIDGE</text>`+
   (count===2?(
    `<rect x="${cx2-74}" y="254" width="148" height="32" rx="9" fill="#fffbeb" stroke="#d97706" stroke-width="1.8"/>`+
    `<text class="cg-lbl" x="${cx2}" y="277" text-anchor="middle" font-size="20" fill="#92400e">CUPBOARD</text>`
   ):'');
 }else{
  mainView=
   '<rect x="0" y="0" width="560" height="224" fill="url(#'+p+'wallBg)"/>'+
   '<rect x="0" y="220" width="560" height="80" fill="url(#'+p+'tableTop)"/>'+
   '<line x1="0" y1="220" x2="560" y2="220" stroke="#92400e" stroke-width="2" opacity=".4"/>'+
   closedGlassArt(p,cx1,true,'dropsCold')+
   (count===2?closedGlassArt(p,cx2,false,'dropsWarm'):'')+
   // Water level mark line on cold glass at exact meniscus y=148
   `<g data-art="markLine" class="cg-anim" opacity="0">`+
    `<line x1="${cx1-66}" y1="148" x2="${cx1+66}" y2="148" stroke="#dc2626" stroke-width="3.6" stroke-dasharray="8 4" stroke-linecap="round"/>`+
    `<polygon points="${cx1-76},148 ${cx1-64},141 ${cx1-64},155" fill="#dc2626"/>`+
    `<polygon points="${cx1+76},148 ${cx1+64},141 ${cx1+64},155" fill="#dc2626"/>`+
    `<rect x="${cx1-154}" y="131" width="76" height="34" rx="9" fill="#fff1f2" stroke="#dc2626" stroke-width="1.8"/>`+
    `<text class="cg-lbl" x="${cx1-116}" y="155" text-anchor="middle" font-size="21" fill="#991b1b">MARK</text>`+
   '</g>'+
   // Subtle faint air vapor dots near outside of cold glass (ONLY visible mid-motion during time, 0 in wet!)
   `<g data-art="airHints" class="cg-anim" opacity="0">`+
    `<circle cx="${cx1-76}" cy="134" r="5" fill="#7dd3fc" fill-opacity=".55" stroke="#0284c7" stroke-width="1.2"/>`+
    `<circle cx="${cx1-82}" cy="182" r="5" fill="#7dd3fc" fill-opacity=".55" stroke="#0284c7" stroke-width="1.2"/>`+
    `<circle cx="${cx1+76}" cy="142" r="5" fill="#7dd3fc" fill-opacity=".55" stroke="#0284c7" stroke-width="1.2"/>`+
    `<circle cx="${cx1+80}" cy="192" r="5" fill="#7dd3fc" fill-opacity=".55" stroke="#0284c7" stroke-width="1.2"/>`+
   '</g>'+
   // Neutral container labels when 2 glasses are shown
   (count===2?(
    `<rect x="${cx1-52}" y="254" width="104" height="32" rx="9" fill="#f0f9ff" stroke="#0284c7" stroke-width="1.8"/>`+
    `<text class="cg-lbl" x="${cx1}" y="277" text-anchor="middle" font-size="20" fill="#075985">COLD</text>`+
    `<rect x="${cx2-52}" y="254" width="104" height="32" rx="9" fill="#f8fafc" stroke="#64748b" stroke-width="1.8"/>`+
    `<text class="cg-lbl" x="${cx2}" y="277" text-anchor="middle" font-size="20" fill="#334155">ROOM</text>`
   ):'')+
   // Wall clock (shown during time movement)
   '<g data-art="clock" class="cg-anim" opacity="0">'+clockArt()+'</g>';
 }

 return svgWrap('0 0 560 300',defs(p)+
  '<g stroke="none"><g clip-path="url(#'+p+'stage)">'+
   '<g data-art="mainLayer" class="cg-anim">'+mainView+'</g>'+
   '<g data-art="joinedLayer" class="cg-anim" opacity="0">'+closeupJoinedArt(p,thing)+'</g>'+
   '<g data-art="arrowsLayer" class="cg-anim" opacity="0">'+arrowsDiagramArt(p)+'</g>'+
  '</g></g>');
}

function getEl(L,name){return L&&L.one?L.one('[data-art="'+name+'"]'):(L&&L.stage?L.stage.querySelector('[data-art="'+name+'"]'):null);}
function setOp(L,name,v){const e=getEl(L,name);if(e)e.style.opacity=String(v);}
function setTr(L,name,v){const e=getEl(L,name);if(e)e.style.transform=v;}

function applyState(L,state){
 const showMain=state==='dry'||state==='marked'||state==='wet';
 const showJoined=state==='joined';
 const showArrows=state==='arrows';
 setOp(L,'mainLayer',showMain?1:0);
 setOp(L,'joinedLayer',showJoined?1:0);
 setOp(L,'arrowsLayer',showArrows?1:0);

 setOp(L,'markLine',state==='marked'?1:0);
 setOp(L,'airHints',0);
 setOp(L,'clock',0);
 setTr(L,'clockHr','rotate(0deg)');
 setTr(L,'clockMin','rotate(0deg)');
 const keepWet=state==='wet'||state==='joined'||state==='arrows';
 setOp(L,'dropsCold',keepWet?1:0);
 setTr(L,'dropsCold',keepWet?'scale(1)':'scale(0.25)');

 // Joined close-up elements
 setOp(L,'vDot1',0);setTr(L,'vDot1','translate(206px,152px)');
 setOp(L,'vDot2',0);setTr(L,'vDot2','translate(206px,156px)');
 setOp(L,'vDot3',0);setTr(L,'vDot3','translate(206px,160px)');
 setOp(L,'vDot4',0);setTr(L,'vDot4','translate(206px,148px)');
 setOp(L,'vDot5',0);setTr(L,'vDot5','translate(206px,164px)');
 setOp(L,'vAirRest',showJoined?1:0);
 setOp(L,'joinedDrop',showJoined?1:0);
 setTr(L,'joinedDrop',showJoined?'scale(1)':'scale(0.25)');

 // Arrows diagram elements
 setOp(L,'warmArrow',showArrows?1:0.25);
 setOp(L,'coolArrow',showArrows?1:0.25);
}

function key(L,name,frames,start,end){
 const el=getEl(L,name);
 return el?[el,frames,start,end]:null;
}

function moveMark(L){
 const ms=2000;
 const play=[
  key(L,'markLine',[{offset:0,opacity:0},{offset:0.25,opacity:1},{offset:1,opacity:1}],0,ms)
 ].filter(Boolean);
 return {ms,play,cues:[]};
}

function moveTime(L){
 const ms=4600;
 const play=[
  // Show clock running and fade out cleanly at settled wet state
  key(L,'clock',[{offset:0,opacity:0},{offset:0.10,opacity:1},{offset:0.84,opacity:1},{offset:0.96,opacity:0},{offset:1,opacity:0}],0,ms),
  key(L,'clockMin',[{offset:0,transform:'rotate(0deg)'},{offset:0.86,transform:'rotate(360deg)'},{offset:1,transform:'rotate(0deg)'}],0,ms),
  key(L,'clockHr',[{offset:0,transform:'rotate(0deg)'},{offset:0.86,transform:'rotate(30deg)'},{offset:1,transform:'rotate(0deg)'}],0,ms),
  // Keep water level mark visible during the timed run to prove nothing leaked, then settle cleanly
  key(L,'markLine',[{offset:0,opacity:0},{offset:0.10,opacity:1},{offset:0.88,opacity:1},{offset:0.98,opacity:0},{offset:1,opacity:0}],0,ms),
  // Subtle translucent air vapor dots fade gently in and out (never steam, absent in final wet)
  key(L,'airHints',[{offset:0,opacity:0},{offset:0.22,opacity:0.55},{offset:0.65,opacity:0.45},{offset:0.86,opacity:0},{offset:1,opacity:0}],0,ms),
  // Drops grow smoothly on the outside of the cold glass/can/window
  key(L,'dropsCold',[{offset:0,opacity:0,transform:'scale(0.25)'},{offset:0.18,opacity:0,transform:'scale(0.25)'},{offset:0.55,opacity:0.75,transform:'scale(0.75)'},{offset:0.86,opacity:1,transform:'scale(1)'},{offset:1,opacity:1,transform:'scale(1)'}],0,ms)
 ].filter(Boolean);
 return {ms,play,cues:[]};
}

function moveJoin(L){
 const ms=4200;
 const play=[
  key(L,'mainLayer',[{offset:0,opacity:1},{offset:0.18,opacity:0},{offset:1,opacity:0}],0,ms),
  key(L,'joinedLayer',[{offset:0,opacity:0},{offset:0.18,opacity:1},{offset:1,opacity:1}],0,ms),
  // Translucent vapor dots float in from room air, slow down near the cold wall, and join into the drop
  key(L,'vDot1',[{offset:0,opacity:0,transform:'translate(420px,96px)'},{offset:0.22,opacity:0.65,transform:'translate(380px,106px)'},{offset:0.54,opacity:0.62,transform:'translate(248px,138px)'},{offset:0.68,opacity:0.50,transform:'translate(206px,152px)'},{offset:0.76,opacity:0,transform:'translate(206px,152px)'},{offset:1,opacity:0,transform:'translate(206px,152px)'}],0,ms),
  key(L,'vDot2',[{offset:0,opacity:0,transform:'translate(454px,148px)'},{offset:0.24,opacity:0.65,transform:'translate(402px,150px)'},{offset:0.58,opacity:0.62,transform:'translate(254px,154px)'},{offset:0.72,opacity:0.50,transform:'translate(206px,156px)'},{offset:0.80,opacity:0,transform:'translate(206px,156px)'},{offset:1,opacity:0,transform:'translate(206px,156px)'}],0,ms),
  key(L,'vDot3',[{offset:0,opacity:0,transform:'translate(410px,202px)'},{offset:0.26,opacity:0.65,transform:'translate(364px,192px)'},{offset:0.60,opacity:0.62,transform:'translate(246px,168px)'},{offset:0.74,opacity:0.50,transform:'translate(206px,160px)'},{offset:0.82,opacity:0,transform:'translate(206px,160px)'},{offset:1,opacity:0,transform:'translate(206px,160px)'}],0,ms),
  key(L,'vDot4',[{offset:0,opacity:0,transform:'translate(362px,124px)'},{offset:0.20,opacity:0.60,transform:'translate(324px,130px)'},{offset:0.52,opacity:0.58,transform:'translate(234px,144px)'},{offset:0.66,opacity:0,transform:'translate(206px,148px)'},{offset:1,opacity:0,transform:'translate(206px,148px)'}],0,ms),
  key(L,'vDot5',[{offset:0,opacity:0,transform:'translate(370px,178px)'},{offset:0.22,opacity:0.60,transform:'translate(332px,174px)'},{offset:0.56,opacity:0.58,transform:'translate(236px,166px)'},{offset:0.70,opacity:0,transform:'translate(206px,164px)'},{offset:1,opacity:0,transform:'translate(206px,164px)'}],0,ms),
  // Drop grows on the cold wall as dots join
  key(L,'joinedDrop',[{offset:0,opacity:0,transform:'scale(0.25)'},{offset:0.42,opacity:0.25,transform:'scale(0.40)'},{offset:0.72,opacity:0.85,transform:'scale(0.86)'},{offset:0.88,opacity:1,transform:'scale(1)'},{offset:1,opacity:1,transform:'scale(1)'}],0,ms),
  key(L,'vAirRest',[{offset:0,opacity:0},{offset:0.64,opacity:0},{offset:0.86,opacity:1},{offset:1,opacity:1}],0,ms)
 ].filter(Boolean);
 return {ms,play,cues:[]};
}

function moveArrows(L){
 const ms=4000;
 const play=[
  key(L,'mainLayer',[{offset:0,opacity:1},{offset:0.16,opacity:0},{offset:1,opacity:0}],0,ms),
  key(L,'arrowsLayer',[{offset:0,opacity:0},{offset:0.16,opacity:1},{offset:1,opacity:1}],0,ms),
  // Top WARM arrow lights up first, then bottom COOL arrow lights up, both stay lit at end
  key(L,'warmArrow',[{offset:0,opacity:0.25},{offset:0.18,opacity:0.25},{offset:0.32,opacity:1},{offset:0.54,opacity:1},{offset:0.66,opacity:0.45},{offset:0.86,opacity:1},{offset:1,opacity:1}],0,ms),
  key(L,'coolArrow',[{offset:0,opacity:0.25},{offset:0.52,opacity:0.25},{offset:0.66,opacity:1},{offset:1,opacity:1}],0,ms)
 ].filter(Boolean);
 return {ms,play,cues:[]};
}

scene('cold-glass',{
 set:{thing:'glass',count:2},
 things:['level'],
 draw:(L,set)=>{
  const {count}=normSet(set);
  const lx=count===1?280:186;
  return L.full(buildScene(P,set))+
   L.piece('level',svgWrap('0 0 152 80',levelBtnArt()),[lx,108,152,80],{tap:'The water level',also:'disabled'});
 },
 states:{
  dry:(L)=>applyState(L,'dry'),
  marked:(L)=>applyState(L,'marked'),
  wet:(L)=>applyState(L,'wet'),
  joined:(L)=>applyState(L,'joined'),
  arrows:(L)=>applyState(L,'arrows')
 },
 moves:{
  mark:{from:'dry',to:'marked',ms:2000,play:(L)=>moveMark(L).play,cues:(L)=>moveMark(L).cues},
  time:{from:'dry',to:'wet',ms:4600,play:(L)=>moveTime(L).play,cues:(L)=>moveTime(L).cues},
  join:{from:'wet',to:'joined',ms:4200,play:(L)=>moveJoin(L).play,cues:(L)=>moveJoin(L).cues},
  arrows:{from:'wet',to:'arrows',ms:4000,play:(L)=>moveArrows(L).play,cues:(L)=>moveArrows(L).cues}
 },
 cover:set=>{
  const p=P+'c-';
  const {thing,count}=normSet(set);
  if(thing==='window'){
   return svgWrap('0 0 560 300',defs(p)+'<g stroke="none"><g clip-path="url(#'+p+'stage)">'+
    windowArt(p,'cDrops').replace('opacity="0"','opacity="1"')+
   '</g></g>');
  }
  const cx1=count===1?280:186,cx2=374;
  return svgWrap('0 0 560 300',defs(p)+'<g stroke="none"><g clip-path="url(#'+p+'stage)">'+
   '<rect x="0" y="0" width="560" height="224" fill="url(#'+p+'wallBg)"/>'+
   '<rect x="0" y="220" width="560" height="80" fill="url(#'+p+'tableTop)"/>'+
   (thing==='can'
    ?(canArt(p,cx1,true,'cDrops')+(count===2?canArt(p,cx2,false,'cDrops2'):''))
    :(closedGlassArt(p,cx1,true,'cDrops')+(count===2?closedGlassArt(p,cx2,false,'cDrops2'):''))
   ).replace('transform:scale(0.25)" opacity="0"','transform:scale(1)" opacity="1"')+
  '</g></g>');
 }
});
})();
