// Weather package, first scene: water-cycle.
// One coastal-to-mountain landscape (560x300): sea, sky, high mountains and land, and a winding river back to the sea.
// One glowing drop can be followed through liquid and vapor states without ever vanishing or inventing new water.
const K=scienceKit,P='water-cycle-';

// Turn a real linear clock fraction u in [0,1] into the offset along pair.js's cubic-bezier(.4,0,.3,1) movement clock.
const ease=u=>{
 let a=0,b=1;
 const B=(s,p,q)=>3*(1-s)*(1-s)*s*p+3*(1-s)*s*s*q+s*s*s;
 for(let i=0;i<28;i++){const m=(a+b)/2;B(m,.4,.3)<u?a=m:b=m}
 return B(a,0,1);
};
const timed=frames=>frames.map(([u,f])=>({...f,offset:u<=0?0:u>=1?1:ease(u),easing:'linear'}));

// Geometry coordinates in local 560x300 space (sea on left; mirrored cleanly when seaSide === 'right').
const POS={
 sunHigh:[68,50],
 sunCloud:[54,48],
 sunLow:[68,90],
 dropSea:[132,246],
 dropRiver:[334,225],
 dropRained:[246,247],
 dropRisen:[138,132],
 dropVapor:[186,66],
 cloudSea:[186,66],
 cloudMid:[302,56],
 cloudLand:[418,58],
 rainBox:[416,86]
};

const flipX=(s,x)=>s.seaSide==='right'?560-x:x;
const heatScale=s=>s.sunHeat==='high'?1.18:s.sunHeat==='low'?.76:1;

// Move an 88x88 HTML tap button from its initial [x0, y0] center/top box to a new center [cx, cy] in 560x300 space.
function pieceShift(s,[x0,y0],cx,cy){
 const startX=flipX(s,x0),targetX=flipX(s,cx),targetTop=cy-44;
 const dx=((targetX-startX)/88*100).toFixed(2),dy=((targetTop-y0)/88*100).toFixed(2);
 return 'translate('+dx+'%,'+dy+'%)';
}

function defs(p){
 return '<defs>'+
  K.grad(p+'sky',[[0,'#1e5280'],[30,'#468ec2'],[68,'#8ad0ee'],[100,'#f7e8ca']],'x1="0" y1="0" x2="0" y2="1"')+
  K.grad(p+'cold',[[0,'#c2ecff',.56],[58,'#8ccdf2',.22],[100,'#8ccdf2',0]],'x1="0" y1="0" x2="0" y2="1"')+
  K.grad(p+'lowTint',[[0,'#283a61',.34],[54,'#e39752',.23],[100,'#f7c16d',.18]],'x1="0" y1="0" x2="0" y2="1"')+
  K.grad(p+'dusk',[[0,'#132642',.48],[60,'#264366',.34],[100,'#182d47',.28]],'x1="0" y1="0" x2="0" y2="1"')+
  K.radial(p+'sunOrb',[[0,'#fffef4'],[45,'#ffe074'],[82,'#f7a32b'],[100,'#e67817']])+
  K.radial(p+'sunGlow',[[0,'#ffe999',.74],[50,'#ffd066',.26],[100,'#ffd066',0]])+
  K.grad(p+'shaft',[[0,'#fff5b8',.34],[55,'#ffe58f',.14],[100,'#ffe58f',0]],'x1=".25" y1="0" x2=".55" y2="1"')+
  K.grad(p+'farMtn',[[0,'#88a7c1'],[55,'#6b89a5'],[100,'#54708b']],'x1="0" y1="0" x2=".2" y2="1"')+
  K.grad(p+'mtnLit',[[0,'#deB484'],[48,'#bc8c5e'],[100,'#8e6646']],'x1="0" y1="0" x2=".3" y2="1"')+
  K.grad(p+'mtnShade',[[0,'#7c6558'],[55,'#5d4b44'],[100,'#453835']],'x1="0" y1="0" x2=".2" y2="1"')+
  K.grad(p+'land',[[0,'#e2c486'],[34,'#a7be72'],[72,'#62a45e'],[100,'#3c7947']],'x1=".1" y1="0" x2=".25" y2="1"')+
  K.grad(p+'beach',[[0,'#f7e1a8'],[58,'#e5c27c'],[100,'#c69d56']],'x1="0" y1="0" x2="1" y2="1"')+
  K.grad(p+'bed',[[0,'#b8996b'],[48,'#d9c095'],[100,'#a7885b']],'x1="0" y1="0" x2="0" y2="1"')+
  K.grad(p+'river',[[0,'#83e6f5'],[42,'#2ba4ce'],[100,'#166c99']],'x1=".8" y1="0" x2=".1" y2="1"')+
  K.grad(p+'sea',[[0,'#288bb3'],[30,'#1b749c'],[72,'#125478'],[100,'#0b3956']],'x1="0" y1="0" x2=".1" y2="1"')+
  K.grad(p+'cloudTop',[[0,'#ffffff'],[68,'#eef7fd'],[100,'#cde0ee']],'x1="0" y1="0" x2="0" y2="1"')+
  K.grad(p+'cloudBelly',[[0,'#d9eaf6'],[55,'#abc5da'],[100,'#87a6bf']],'x1="0" y1="0" x2="0" y2="1"')+
  K.radial(p+'dropBody',[[0,'#ebfeff'],[32,'#5ad7f5'],[74,'#128cc4'],[100,'#095685']],'cx=".36" cy=".34" r=".7"')+
  K.radial(p+'dropHalo',[[0,'#fff7b8',.94],[48,'#ffd95e',.44],[100,'#ffd95e',0]])+
  K.radial(p+'backGlow',[[0,'#fff3a6',.72],[55,'#7be8ff',.28],[100,'#7be8ff',0]])+
  K.grad(p+'backBeam',[[0,'#fff1a8',.46],[50,'#91ecff',.32],[100,'#ffe78f',.46]],'x1="0" y1="0" x2="0" y2="1"')+
 '</defs>';
}

function cloudArt(p,rainy=false){
 const belly=rainy?p+'cloudBelly':p+'cloudTop';
 return '<ellipse cx="2" cy="14" rx="52" ry="13" fill="#6f92ad" opacity="'+(rainy?.42:.22)+'"/>'+
  '<path d="M-46 13C-63 13-65-11-47-14C-44-31-24-36-11-27C-2-46 27-44 34-24C52-25 63-4 50 11C46 14 38 14-46 13Z" fill="'+K.url(p+'cloudTop')+'" stroke="#d7e9f5" stroke-width="1.3"/>'+
  '<path d="M-47 6C-58 12-49 16-36 16H41C54 16 58 9 49 3C36 8 18 6 4 8C-12 10-31 5-47 6Z" fill="'+K.url(belly)+'" opacity="'+(rainy?.92:.58)+'"/>'+
  '<circle cx="-18" cy="-14" r="13" fill="#ffffff" opacity=".65"/><circle cx="8" cy="-20" r="16" fill="#ffffff" opacity=".72"/><circle cx="29" cy="-8" r="11" fill="#ffffff" opacity=".55"/>';
}

function vaporDots(list){
 return list.map(([x,y,r],i)=>
  '<circle cx="'+x+'" cy="'+y+'" r="'+(r+2.4)+'" fill="#b8f3ff" opacity=".25"/>'+
  '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="#ebfdff" stroke="#7fd8f0" stroke-width=".9" opacity="'+(.74+(i%3)*.08)+'"/>'
 ).join('');
}

function sunArt(p){
 const rays=Array.from({length:12},(_,i)=>'<path d="M0-29V-38" transform="rotate('+(i*30)+')" stroke="#ffd96b" stroke-width="3.3" stroke-linecap="round"/>').join('');
 // Soft diagonal sunlight shafts anchored right inside the sun group so they move naturally when the sun lowers.
 const shafts=K.group('sunBeam',
  '<path d="M-14 14L-54 162H128L20 12Z" fill="'+K.url(p+'shaft')+'"/>'+
  '<path d="M-4 18L22 156L84 156L12 16Z" fill="'+K.url(p+'shaft')+'" opacity=".65"/>');
 return shafts+
  '<circle r="44" fill="'+K.url(p+'sunGlow')+'"/>'+
  K.group('sunRays',rays,'style="transform-box:view-box;transform-origin:0px 0px"')+
  '<circle r="21" fill="'+K.url(p+'sunOrb')+'" stroke="#fff7cc" stroke-width="1.8"/>'+
  '<ellipse cx="-6" cy="-7" rx="7" ry="4.5" transform="rotate(-24 -6 -7)" fill="#ffffff" opacity=".55"/>';
}

function heroArt(p,s){
 const face=s.dropLook==='glow'?'':
  '<g fill="#07344f"><circle cx="-3.6" cy="1.2" r="1.45"/><circle cx="3.6" cy="1.2" r="1.45"/></g>'+
  '<circle cx="-4.1" cy=".7" r=".5" fill="#ffffff"/><circle cx="3.1" cy=".7" r=".5" fill="#ffffff"/>'+
  '<path d="M-2.8 4.6Q0 7 2.8 4.6" fill="none" stroke="#07344f" stroke-width="1.25" stroke-linecap="round"/>';
 const liquid='<path d="M0-14.5C4.5-7.5 10.5-1.2 10.5 4.2A10.5 10.5 0 1 1-10.5 4.2C-10.5-1.2-4.5-7.5 0-14.5Z" fill="'+K.url(p+'dropBody')+'" stroke="#e8feff" stroke-width="1.4"/>'+
  '<path d="M-5.6 1.5C-6.2-2.2-3.8-6.2-1.4-9.2" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" opacity=".82"/>'+face;
 const orbit=[[-10,-5],[10,-4],[0,-12],[-8,8],[9,7]].map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="1.8" fill="#e9fdff" opacity=".88"/>').join('');
 const vapor='<circle r="11.5" fill="#bdf4ff" opacity=".32"/>'+
  '<circle r="9.6" fill="#e8fcff" fill-opacity=".52" stroke="#ffffff" stroke-width="1.5" stroke-dasharray="3.2 2.6"/>'+
  orbit+face;
 return '<circle r="21" fill="'+K.url(p+'dropHalo')+'"/>'+
  '<circle r="15.5" fill="none" stroke="#ffe885" stroke-width="1.8" opacity=".9"/>'+
  K.group('heroLiquid',liquid)+
  K.group('heroVapor',vapor,'style="opacity:0"');
}

function landscape(p){
 // Distant mountain range & sculpted 3D highland massif with a central valley cleft at (448, 148).
 const far='<path d="M208 198L264 136L302 154L356 98L404 134L464 88L518 112L560 82V204H208Z" fill="'+K.url(p+'farMtn')+'" opacity=".78"/>';
 const mtnLeft='<path d="M258 202L338 130L370 144L410 76L454 150L444 184H258Z" fill="'+K.url(p+'mtnLit')+'"/>'+
  '<path d="M410 76L426 124L406 164L438 176L454 150Z M338 130L356 164L330 192L370 144Z" fill="'+K.url(p+'mtnShade')+'" opacity=".85"/>';
 const mtnRight='<path d="M438 176L494 64L560 124V204H438Z" fill="'+K.url(p+'mtnLit')+'"/>'+
  '<path d="M494 64L514 126L482 178L560 196V124Z" fill="'+K.url(p+'mtnShade')+'" opacity=".88"/>';
 const ridges='<path d="M410 76L395 118L404 150M494 64L475 114L456 154" fill="none" stroke="#f5d9ad" stroke-width="1.5" opacity=".62"/>';

 // Damp mountain sheen & organic braided canyon rills feeding smoothly into the (448, 150) headwater cleft.
 const wet=K.group('wetLand',
  '<path d="M366 152L410 80L450 148L494 68L544 132L512 180L382 178Z" fill="#286994" opacity=".22"/>'+
  '<g fill="none" stroke="#b6f0ff" stroke-width="1.4" stroke-linecap="round" opacity=".68">'+
   '<path d="M411 106C417 122 431 136 446 150"/><path d="M482 102C472 120 460 135 449 151"/><path d="M396 134C412 142 429 147 445 152"/>'+
  '</g>',
  'style="opacity:0"');

 // Rolling coastal plain, distant sea-horizon mist, foothill terrace, lush riparian green bank, and sandy shoreline.
 const ground='<rect x="0" y="188" width="560" height="12" fill="#f7ead0" opacity=".36"/>'+
  '<path d="M196 196Q276 184 368 173Q462 165 560 171V300H196Z" fill="'+K.url(p+'land')+'"/>'+
  '<path d="M214 198Q298 191 384 180Q468 172 560 180V214Q458 198 358 209Q272 218 210 212Z" fill="#d3b474" opacity=".46"/>'+
  '<path d="M444 147C418 168 388 184 358 200C324 218 292 229 250 232C228 234 210 231 196 228L194 271C226 270 262 269 300 259C340 249 370 229 400 209C424 193 442 175 456 154Z" fill="#4d9a54" opacity=".42"/>'+
  '<path d="M188 196Q214 196 226 218Q238 246 228 274Q222 290 214 300H182Z" fill="'+K.url(p+'beach')+'"/>';

 // Tapered 3D perspective riverbed & water polygons: narrow mountain stream at (448,150) widening naturally to delta mouth at (198,248).
 const bedPoly='M446 149C424 168 398 182 372 195C342 210 318 224 282 232C250 239 224 236 198 232L196 265C226 264 256 263 290 256C330 247 358 229 386 212C412 196 434 178 452 153Z';
 const bedRim='M446 149C424 168 398 182 372 195C342 210 318 224 282 232C250 239 224 236 198 232';
 const riverBed='<path d="'+bedPoly+'" fill="'+K.url(p+'bed')+'" stroke="#96794f" stroke-width="1.4"/>'+
  '<path d="'+bedRim+'" fill="none" stroke="#7d623d" stroke-width="2.2" opacity=".68"/>'+
  '<g fill="#9d8157" opacity=".82">'+
   '<ellipse cx="372" cy="201" rx="3.2" ry="1.8"/><ellipse cx="344" cy="229" rx="3.8" ry="2"/>'+
   '<ellipse cx="304" cy="235" rx="3.5" ry="1.9"/><ellipse cx="268" cy="253" rx="4.2" ry="2.1"/><ellipse cx="236" cy="241" rx="3.6" ry="1.8"/>'+
  '</g>';

 // Narrow shallow stream deep inside the carved riverbed (visible in `low` when no rain refills it).
 const lowPoly='M448 150C427 169 402 184 377 198C348 214 323 229 285 239C254 246 226 245 198 244L197 253C226 253 256 253 288 246C327 236 352 220 381 203C406 188 429 172 450 152Z';
 const riverLow=K.group('riverLow',
  '<path d="'+lowPoly+'" fill="#1f7ca8"/>'+
  '<path d="M432 165Q398 189 362 210M326 228Q284 245 232 248" fill="none" stroke="#9beaf7" stroke-width="1.3" stroke-linecap="round" opacity=".7"/>');

 // Medium intermediate water level (recedes on Day 2 -> Day 3 in `norain`).
 const midPoly='M447 150C425 169 400 183 374 197C345 212 320 227 284 236C252 243 225 241 198 239L197 258C226 258 256 258 289 251C328 242 355 224 383 207C409 191 431 175 451 152Z';
 const riverMid=K.group('riverMid','<path d="'+midPoly+'" fill="'+K.url(p+'river')+'"/>');

 // Full bank-to-bank perspective river with natural flowing water ribbons.
 const fullPoly='M446 150C424 169 398 183 372 196C342 211 318 225 282 233C250 240 224 237 198 234L196 263C226 262 256 261 290 254C330 245 358 228 386 211C412 195 434 177 451 153Z';
 const sheen='<g fill="none" stroke="#cbf8ff" stroke-linecap="round">'+
  '<path d="M438 159C416 177 394 190 368 204" stroke-width="1.4" opacity=".68"/>'+
  '<path d="M382 202C354 218 330 231 296 240" stroke-width="1.9" opacity=".62"/>'+
  '<path d="M324 238C288 248 252 249 212 246" stroke-width="2.2" opacity=".66"/>'+
  '<path d="M276 251C250 255 226 255 204 254" stroke-width="1.5" opacity=".52"/>'+
 '</g>';
 const riverFull=K.group('riverFull','<path d="'+fullPoly+'" fill="'+K.url(p+'river')+'" stroke="#5fd5ea" stroke-width=".8" stroke-opacity=".55"/>'+sheen);

 const riverSwell=K.group('riverSwell',
  '<g fill="none" stroke="#d8fcff" stroke-linecap="round" opacity=".88">'+
   '<path d="M434 162C404 185 372 203 336 221" stroke-width="2.5"/>'+
   '<path d="M346 222C306 241 262 249 206 248" stroke-width="3.2"/>'+
  '</g>',
  'style="opacity:0"');

 // Solid sculpted rocky canyon outcrop on the right bank of the headwater cleft so the stream emerges naturally from behind rock.
 const shoulder='<path d="M449 155L468 140L496 169L458 171Z" fill="'+K.url(p+'mtnLit')+'"/>'+
  '<path d="M468 140L496 169L474 170Z" fill="'+K.url(p+'mtnShade')+'" opacity=".85"/>';

 // Left-side sea with layered underwater foreground depth, curved surf foam along the beach, and natural wave highlights.
 const sea='<path d="M0 196H202Q215 218 220 248Q222 276 208 300H0Z" fill="'+K.url(p+'sea')+'"/>'+
  '<path d="M0 272Q62 267 122 273Q168 277 213 272L208 300H0Z" fill="#082d46" opacity=".38"/>'+
  '<path d="M199 197Q213 220 218 248Q220 276 206 300" fill="none" stroke="#e4faff" stroke-width="3" opacity=".78"/>'+
  '<path d="M194 202Q207 223 212 248Q214 274 201 298" fill="none" stroke="#9be5f7" stroke-width="1.3" opacity=".46"/>'+
  '<g fill="none" stroke="#7fd8f2" stroke-linecap="round" opacity=".44">'+
   '<path d="M18 212Q42 208 66 212M96 210Q124 206 152 210M16 234Q52 228 88 234M122 230Q154 225 184 231" stroke-width="1.6"/>'+
   '<path d="M24 260Q68 253 112 260M132 268Q166 262 196 268M14 285Q64 278 114 285" stroke-width="2.1"/>'+
  '</g>';

 const seaGlint=K.group('seaGlint',
  '<ellipse cx="86" cy="213" rx="52" ry="6.5" fill="#ffe999" opacity=".34"/>'+
  '<ellipse cx="98" cy="231" rx="40" ry="4.8" fill="#fff3be" opacity=".28"/>'+
  '<ellipse cx="110" cy="251" rx="26" ry="3.8" fill="#fff7d1" opacity=".22"/>');

 const seaRipple=K.group('seaRipple',
  '<ellipse cx="152" cy="246" rx="24" ry="6.5" fill="none" stroke="#d8fbff" stroke-width="1.8" opacity=".88"/>'+
  '<ellipse cx="152" cy="246" rx="36" ry="10" fill="none" stroke="#9be8fa" stroke-width="1.2" opacity=".56"/>',
  'style="opacity:0;transform-box:view-box;transform-origin:152px 246px"');

 // Grounded valley trees, coastal palm & river boulders with rightward sun-cast shadows.
 const props='<g>'+
  '<ellipse cx="256" cy="215" rx="12" ry="3.2" fill="#244a2c" opacity=".34"/>'+
  '<path d="M251 215Q249 201 253 191" fill="none" stroke="#755036" stroke-width="2.6" stroke-linecap="round"/>'+
  '<path d="M253 191Q243 187 239 193M253 191Q247 182 241 184M253 191Q261 182 267 186M253 191Q263 188 266 195" fill="none" stroke="#3c8a4b" stroke-width="2.3" stroke-linecap="round"/>'+
  '<ellipse cx="316" cy="202" rx="10" ry="3" fill="#244a2c" opacity=".34"/>'+
  '<path d="M313 202V192" stroke="#6e4b33" stroke-width="2.4" stroke-linecap="round"/>'+
  '<circle cx="313" cy="187" r="6.8" fill="#3e884b"/><circle cx="310.8" cy="185.2" r="4.5" fill="#6cb96a"/>'+
  '<ellipse cx="480" cy="226" rx="13" ry="3.6" fill="#244a2c" opacity=".36"/>'+
  '<path d="M476 226V213" stroke="#6e4b33" stroke-width="3" stroke-linecap="round"/>'+
  '<circle cx="476" cy="207" r="9" fill="#357a44"/><circle cx="473" cy="204.5" r="6" fill="#62b262"/>'+
  '<ellipse cx="389" cy="252" rx="12" ry="3.4" fill="#244a2c" opacity=".34"/>'+
  '<ellipse cx="386" cy="250" rx="8" ry="5" fill="#8b7965"/><ellipse cx="384" cy="248.8" rx="5.5" ry="3" fill="#b5a189"/>'+
 '</g>';

 return far+mtnLeft+mtnRight+ridges+wet+ground+riverBed+riverLow+riverMid+riverFull+riverSwell+shoulder+sea+seaGlint+seaRipple+props;
}

function weatherLayers(p,s){
 // High cold-air shimmer band for condensation.
 const flakes=[[126,34],[158,22],[216,28],[248,44],[144,54],[226,58]].map(([x,y])=>
  '<path d="M'+(x-3.5)+' '+y+'H'+(x+3.5)+'M'+x+' '+(y-3.5)+'V'+(y+3.5)+'" stroke="#e4f7ff" stroke-width="1.2" stroke-linecap="round" opacity=".8"/>'
 ).join('');
 const coldBand=K.group('coldBand',
  '<rect x="0" y="0" width="560" height="98" fill="'+K.url(p+'cold')+'"/>'+
  '<path d="M84 30Q142 22 204 30T312 28M104 56Q166 48 228 56" fill="none" stroke="#d9f4ff" stroke-width="1.4" stroke-dasharray="6 6" opacity=".65"/>'+flakes,
  'style="opacity:0"');

 const sunNode=K.group('sunNode',sunArt(p),'style="transform-box:view-box;transform-origin:0px 0px"');

 // Vapor over the sea: main rich dots + smaller persistent dots (which keep rising slowly when sun is low).
 const mainPts=[[72,194,2.8],[96,184,3.1],[122,196,2.6],[148,186,3.2],[174,192,2.7],[82,162,2.9],[110,152,3.3],[138,164,2.8],[166,154,3],[92,130,2.7],[124,122,3.1],[154,128,2.8],[108,102,2.6],[144,98,2.9]];
 const littlePts=[[88,198,2.4],[118,188,2.6],[152,194,2.4],[104,166,2.3],[138,160,2.5],[120,138,2.2]];
 const wisps='<path d="M88 202Q82 164 94 126M126 204Q134 162 124 118M162 200Q156 164 166 126" fill="none" stroke="#d6f8ff" stroke-width="1.3" stroke-dasharray="4 6" stroke-linecap="round" opacity=".36"/>';
 const vaporMain=K.group('vaporMain',wisps+vaporDots(mainPts),'style="opacity:0;transform-box:view-box;transform-origin:128px 156px"');
 const vaporLittle=K.group('vaporLittle',vaporDots(littlePts),'style="opacity:0;transform-box:view-box;transform-origin:122px 172px"');

 // High-altitude vapor clusters around (186, 66) that converge into tiny droplets and form the cloud in `cool`.
 const highClusters=[
  ['vaporHigh0',[[-42,-12,3.1],[-28,-22,2.7],[-50,4,2.8],[-32,2,3]]],
  ['vaporHigh1',[[-14,-24,2.9],[-4,-10,3.2],[-18,12,2.8],[-6,20,2.6]]],
  ['vaporHigh2',[[14,-20,3],[24,-8,2.8],[10,14,3.1],[22,20,2.7]]],
  ['vaporHigh3',[[42,-12,2.9],[52,2,2.7],[34,10,3.1],[46,16,2.6]]]
 ].map(([name,pts])=>K.group(name,vaporDots(pts),'style="opacity:0;transform-box:view-box;transform-origin:0px 0px"')).join('');
 const tinyDrops=K.group('tinyDrops',
  [[-24,-6],[-12,-14],[2,-16],[16,-10],[26,-2],[-18,6],[-4,4],[10,6],[22,8],[-8,-3],[8,-4]].map(([x,y])=>
   '<circle cx="'+x+'" cy="'+y+'" r="2.3" fill="#ffffff" stroke="#8fd4f2" stroke-width="1"/>'
  ).join(''),'style="opacity:0;transform-box:view-box;transform-origin:0px 0px"');
 const highPack='<g transform="translate(186 66)">'+highClusters+tinyDrops+'</g>';

 // Clouds: seaCloud & midPuff for the full cycle, plus movable skyCloud (which forms at 186,66 and travels to 418,58).
 const seaCloud=K.group('seaCloud',cloudArt(p,false),'style="opacity:0;transform-box:view-box;transform-origin:0px 0px"');
 const midPuff=K.group('midPuff','<g transform="scale(.56)">'+cloudArt(p,false)+'</g>','style="opacity:0;transform-box:view-box;transform-origin:0px 0px"');
 const skyCloud=K.group('skyCloud',cloudArt(p,true),'style="opacity:0;transform-box:view-box;transform-origin:0px 0px"');

 // Rain waves & mountain splashes around x=418, y=76..162.
 const streak=(x,y,len)=>'<path d="M'+x+' '+y+'l-5 '+len+'" stroke="#9be7ff" stroke-width="2.2" stroke-linecap="round"/>';
 const wave0=[[390,80,13],[406,76,15],[422,82,14],[438,78,15],[452,82,13]].map(a=>streak(...a)).join('');
 const wave1=[[386,106,14],[402,102,15],[418,108,14],[434,104,15],[448,108,13]].map(a=>streak(...a)).join('');
 const wave2=[[382,132,13],[398,130,14],[414,134,14],[430,130,14],[444,134,13]].map(a=>streak(...a)).join('');
 const splashes='<g fill="none" stroke="#c8f5ff" stroke-width="1.5" stroke-linecap="round">'+
  '<path d="M394 152q-4-5-8-2m8 2q4-5 8-2"/><path d="M422 154q-4-6-9-2m9 2q4-6 9-2"/><path d="M446 150q-4-5-8-2m8 2q4-5 8-2"/>'+
 '</g>';
 const rainGroup=K.group('rainGroup',
  K.group('rainW0',wave0,'style="transform-box:view-box;transform-origin:418px 88px"')+
  K.group('rainW1',wave1,'style="transform-box:view-box;transform-origin:418px 114px"')+
  K.group('rainW2',wave2+splashes,'style="transform-box:view-box;transform-origin:418px 144px"'),
  'style="opacity:0"');

 // Backtrack illumination (cloud -> vapor -> sea) for `back` / `backtrack`.
 const backCloud=K.group('backCloud',
  '<ellipse cx="186" cy="64" rx="64" ry="34" fill="'+K.url(p+'backGlow')+'"/>'+
  '<ellipse cx="186" cy="64" rx="56" ry="26" fill="none" stroke="#ffe57f" stroke-width="2.4" stroke-dasharray="6 5"/>',
  'style="opacity:0"');
 const backVapor=K.group('backVapor',
  '<path d="M164 88L128 232H184L206 88Z" fill="'+K.url(p+'backBeam')+'"/>'+
  vaporDots([[180,106,3.2],[192,118,2.9],[170,136,3.3],[186,150,3],[162,174,3.2],[178,188,2.9],[154,206,3.1]])+
  '<circle cx="184" cy="112" r="14" fill="none" stroke="#ffe88a" stroke-width="1.8" opacity=".85"/>'+
  '<circle cx="174" cy="154" r="14" fill="none" stroke="#ffe88a" stroke-width="1.8" opacity=".85"/>'+
  '<circle cx="164" cy="196" r="14" fill="none" stroke="#ffe88a" stroke-width="1.8" opacity=".85"/>',
  'style="opacity:0"');
 const backSea=K.group('backSea',
  '<ellipse cx="152" cy="238" rx="44" ry="13" fill="'+K.url(p+'backGlow')+'"/>'+
  '<ellipse cx="152" cy="238" rx="34" ry="9" fill="none" stroke="#ffe57f" stroke-width="2.4"/>',
  'style="opacity:0"');

 // Wake trail for `risen` (drop ran from river into sea, then up as vapor) and directional reduced-motion `round` cycle guide.
 const risenTrail=K.group('risenTrail',
  '<path d="M224 247Q180 250 152 244Q136 202 138 154" fill="none" stroke="#d9fbff" stroke-width="2.2" stroke-dasharray="4 6" stroke-linecap="round" opacity=".84"/>',
  'style="opacity:0"');
 const stillCycle=K.group('stillCycle',
  '<g fill="none" stroke="#fff3b0" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" opacity=".84">'+
   '<path d="M132 214Q132 146 162 94" stroke-dasharray="5 6"/><path d="M155 100L162 93L165 103"/>'+
   '<path d="M244 58Q302 44 358 54" stroke-dasharray="5 6"/><path d="M350 48L359 54L349 59"/>'+
   '<path d="M426 94Q436 122 444 144" stroke-dasharray="5 6"/><path d="M437 139L444 145L447 136"/>'+
   '<path d="M308 236Q244 250 174 247" stroke-dasharray="5 6"/><path d="M182 242L173 247L182 252"/>'+
  '</g>',
  'style="opacity:0"');

 const hero=K.group('hero',heroArt(p,s),'style="transform-box:view-box;transform-origin:0px 0px"');
 const lowTint=K.group('lowTint','<rect width="560" height="300" fill="'+K.url(p+'lowTint')+'"/>','style="opacity:0"');
 const dayPulse=K.group('dayPulse','<rect width="560" height="300" fill="'+K.url(p+'dusk')+'"/>','style="opacity:0"');

 return coldBand+sunNode+vaporMain+vaporLittle+highPack+midPuff+seaCloud+skyCloud+rainGroup+backSea+backVapor+backCloud+risenTrail+stillCycle+hero+lowTint+dayPulse;
}

function dayBadge(){
 // Wordless calendar page counter (1 -> 2 -> 3) for `norain` / `low`, kept outside mirrored world so digits stay upright.
 return K.group('dayBadge',
  '<g transform="translate(486 12)">'+
   '<rect x="2" y="3" width="56" height="52" rx="8" fill="#0d2235" opacity=".35"/>'+
   '<rect width="56" height="52" rx="8" fill="#fff7e2" stroke="#b9ad8e" stroke-width="1.5"/>'+
   '<rect width="56" height="12" rx="5" fill="#c45c3e"/>'+
   '<path d="M14-2V8M42-2V8" stroke="#573c32" stroke-width="3" stroke-linecap="round"/>'+
   '<text data-art="dayNum" x="28" y="42" text-anchor="middle" font-size="25" font-family="system-ui,sans-serif" font-weight="800" fill="#213547">1</text>'+
  '</g>',
  'style="opacity:0;transform-box:fill-box;transform-origin:center"');
}

function worldSvg(p,s){
 const mirror=s.seaSide==='right'?' transform="translate(560 0) scale(-1 1)"':'';
 return defs(p)+'<rect width="560" height="300" fill="'+K.url(p+'sky')+'"/>'+
  '<g'+mirror+'>'+landscape(p)+weatherLayers(p,s)+'</g>'+dayBadge();
}

const hitSvg='<svg viewBox="0 0 88 88" aria-hidden="true"><circle cx="44" cy="44" r="42" fill="#ffffff" fill-opacity="0"/></svg>';

function put(L,name,x,y,extra=''){K.scale(L,name,'translate('+x+'px,'+y+'px)'+(extra?' '+extra:''))}

function applyState(L,s,k){
 const hs=heatScale(s),lowBase=s.sunHeat==='low';
 const sunPos=k==='thin'?POS.sunLow:(k==='cloud'||k==='backtrack')?POS.sunCloud:POS.sunHigh;
 const sunScale=k==='thin'?.92:s.sunHeat==='high'?1.1:lowBase?.94:1;
 put(L,'sunNode',sunPos[0],sunPos[1],'scale('+sunScale+')');
 K.opacity(L,'sunNode',1);
 K.opacity(L,'sunRays',k==='thin'?.42:s.sunHeat==='high'?1:.82);
 K.opacity(L,'sunBeam',k==='thin'?.28:(k==='vapor'||k==='cloud'||k==='backtrack')?.48:Math.min(1,.84*hs));
 K.opacity(L,'lowTint',k==='thin'?1:lowBase?.38:0);
 K.opacity(L,'dayPulse',0);
 K.opacity(L,'coldBand',k==='vapor'?1:0);

 // Vapor over the sea (never shown in `river` or `cloud`, so `guess`, `use`, and `fresh` never leak answers).
 const fullVap=k==='round';
 const softVap=k==='round'||k==='thin'||k==='low'||k==='risen';
 K.opacity(L,'vaporMain',fullVap?Math.min(1,.92*hs):0);
 K.scale(L,'vaporMain','translate(0px,0px) scale(1)');
 K.opacity(L,'vaporLittle',softVap?(k==='thin'?.85:k==='risen'?.72:.9):0);
 K.scale(L,'vaporLittle',k==='thin'?'translate(0px,-10px) scale(1)':'translate(0px,0px) scale(1)');

 // High-altitude vapor clusters (only before condensation in `vapor`).
 for(let i=0;i<4;i++){
  K.opacity(L,'vaporHigh'+i,k==='vapor'?.95:0);
  K.scale(L,'vaporHigh'+i,'translate(0px,0px) scale(1)');
 }
 K.opacity(L,'tinyDrops',0);
 K.scale(L,'tinyDrops','scale(1)');

 // Clouds
 const cScale=s.sunHeat==='high'?1.08:lowBase?.9:1;
 put(L,'seaCloud',POS.cloudSea[0],POS.cloudSea[1],k==='thin'?'scale('+(0.76*cScale).toFixed(2)+',0.48)':'scale('+cScale+')');
 K.opacity(L,'seaCloud',k==='round'?.96:k==='thin'?.62:0);

 put(L,'midPuff',POS.cloudMid[0],POS.cloudMid[1],k==='thin'?'scale(0.72,0.46)':'scale(1)');
 K.opacity(L,'midPuff',k==='round'?.82:k==='thin'?.46:0);

 const skyAtSea=k==='cloud'||k==='backtrack';
 const skyPos=skyAtSea?POS.cloudSea:POS.cloudLand;
 const skyForm=k==='thin'?'scale('+(0.76*cScale).toFixed(2)+',0.48)':k==='rained'?'scale(0.88,0.84)':'scale('+cScale+')';
 put(L,'skyCloud',skyPos[0],skyPos[1],skyForm);
 K.opacity(L,'skyCloud',(k==='round'||skyAtSea)?1:k==='rained'?.92:k==='thin'?.64:0);

 // Rain & wet mountain sheen.
 K.opacity(L,'rainGroup',k==='round'?1:k==='thin'?.24:0);
 for(let i=0;i<3;i++)K.scale(L,'rainW'+i,'translate(0px,0px)');
 K.opacity(L,'wetLand',(k==='round'||k==='rained')?1:k==='thin'?.35:0);

 // River levels.
 K.opacity(L,'riverLow',1);
 K.opacity(L,'riverMid',k==='low'?0:1);
 K.opacity(L,'riverFull',k==='low'?0:1);
 K.opacity(L,'riverSwell',k==='rained'?.9:0);
 K.scale(L,'riverSwell','translate(0px,0px)');

 // Sea surface glint & entry ripples.
 K.opacity(L,'seaGlint',k==='thin'?.34:.88);
 K.opacity(L,'seaRipple',(k==='risen'||k==='rained')?1:0);
 K.scale(L,'seaRipple','scale(1)');

 // Backtrack lighting & reduced-motion cues.
 const bt=k==='backtrack'?1:0;
 K.opacity(L,'backCloud',bt);
 K.opacity(L,'backVapor',bt);
 K.opacity(L,'backSea',bt);
 K.opacity(L,'risenTrail',k==='risen'?1:0);
 K.opacity(L,'stillCycle',k==='round'&&L.still()?1:0);

 // Day counter badge.
 K.opacity(L,'dayBadge',k==='low'?1:0);
 K.scale(L,'dayBadge','scale(1)');
 K.find(L,'dayNum').textContent=k==='low'?'3':'1';

 // Hero drop placement and state (liquid teardrop vs airy vapor particle).
 const inCloud=k==='cloud'||k==='backtrack';
 const isVap=k==='vapor'||k==='risen';
 const dPos=k==='river'?POS.dropRiver:k==='rained'?POS.dropRained:k==='risen'?POS.dropRisen:k==='vapor'?POS.dropVapor:POS.dropSea;
 put(L,'hero',dPos[0],dPos[1],'scale(1)');
 K.opacity(L,'hero',inCloud?0:1);
 K.opacity(L,'heroLiquid',isVap?0:1);
 K.opacity(L,'heroVapor',isVap?1:0);

 // Sync HTML tap buttons (#drop, #sun, #rain) to their exact visual positions in every state.
 const dropBtn=L.one('#drop'),sunBtn=L.one('#sun'),rainBtn=L.one('#rain');
 dropBtn.style.transform=pieceShift(s,[POS.dropSea[0],POS.dropSea[1]-44],dPos[0],dPos[1]);
 sunBtn.style.transform=pieceShift(s,[POS.sunHigh[0],POS.sunHigh[1]-44],sunPos[0],sunPos[1]);
 rainBtn.style.transform=pieceShift(s,[POS.rainBox[0],POS.rainBox[1]],POS.rainBox[0],POS.rainBox[1]+44);
 dropBtn.style.visibility='visible';
 sunBtn.style.visibility='visible';
 rainBtn.style.visibility='visible';
}

scene('water-cycle',{
 set:{seaSide:'left',sunHeat:'normal',dropLook:'face'},
 things:['drop','sun','rain'],
 draw:(L,s)=>
  L.full('<g stroke="none">'+worldSvg(P,s)+'</g>')+
  L.piece('drop',hitSvg,[flipX(s,POS.dropSea[0]),POS.dropSea[1]-44,88,88],{tap:'The drop',also:'disabled'})+
  L.piece('sun',hitSvg,[flipX(s,POS.sunHigh[0]),POS.sunHigh[1]-44,88,88],{tap:'The sun',also:'disabled'})+
  L.piece('rain',hitSvg,[flipX(s,POS.rainBox[0]),POS.rainBox[1],88,88],{tap:'The rain',also:'disabled'}),
 states:Object.fromEntries(['river','round','thin','vapor','cloud','rained','low','sea','backtrack','risen'].map(k=>[k,(L,s)=>applyState(L,s,k)])),
 moves:{
  // 1. sea -> round (9.0 s): The drop goes once round: up as vapor, into a cloud, down as rain, along the river, into the sea.
  trip:{from:'sea',to:'round',ms:9000,play:(L,s)=>{
   const hs=heatScale(s),cScale=s.sunHeat==='high'?1.08:s.sunHeat==='low'?.9:1;
   return [
    K.key(L,'hero',timed([
     [0,{transform:'translate(132px,246px) scale(1)'}],
     [.07,{transform:'translate(134px,204px) scale(1.04)'}],
     [.24,{transform:'translate(168px,72px) scale(1)'}],
     [.33,{transform:'translate(186px,66px) scale(.94)'}],
     [.48,{transform:'translate(418px,60px) scale(.96)'}],
     [.54,{transform:'translate(428px,88px) scale(1)'}],
     [.65,{transform:'translate(447px,151px) scale(.96)'}],
     [.73,{transform:'translate(380px,203px) scale(1)'}],
     [.81,{transform:'translate(334px,225px) scale(1)'}],
     [.89,{transform:'translate(254px,247px) scale(1)'}],
     [.95,{transform:'translate(186px,247px) scale(1.03)'}],
     [1,{transform:'translate(132px,246px) scale(1)'}]
    ]),0,9000),
    K.key(L,'heroLiquid',timed([
     [0,{opacity:1}],[.06,{opacity:1}],[.11,{opacity:0}],[.30,{opacity:0}],[.36,{opacity:1}],[1,{opacity:1}]
    ]),0,9000),
    K.key(L,'heroVapor',timed([
     [0,{opacity:0}],[.06,{opacity:0}],[.11,{opacity:1}],[.30,{opacity:1}],[.36,{opacity:0}],[1,{opacity:0}]
    ]),0,9000),
    K.key(L,'sunBeam',timed([
     [0,{opacity:Math.min(1,.84*hs)}],[.08,{opacity:1}],[.35,{opacity:Math.min(1,.92*hs)}],[1,{opacity:Math.min(1,.84*hs)}]
    ]),0,9000),
    K.key(L,'vaporMain',timed([
     [0,{opacity:0,transform:'translate(0px,18px) scale(.92)'}],
     [.16,{opacity:Math.min(1,.92*hs),transform:'translate(0px,0px) scale(1)'}],
     [1,{opacity:Math.min(1,.92*hs),transform:'translate(0px,0px) scale(1)'}]
    ]),0,9000),
    K.key(L,'vaporLittle',timed([
     [0,{opacity:0,transform:'translate(0px,14px)'}],
     [.14,{opacity:.9,transform:'translate(0px,0px)'}],
     [1,{opacity:.9,transform:'translate(0px,0px)'}]
    ]),0,9000),
    K.key(L,'seaCloud',timed([
     [0,{opacity:0,transform:'translate(186px,74px) scale(.55)'}],
     [.23,{opacity:0,transform:'translate(186px,72px) scale(.6)'}],
     [.34,{opacity:.96,transform:'translate(186px,66px) scale('+cScale+')'}],
     [1,{opacity:.96,transform:'translate(186px,66px) scale('+cScale+')'}]
    ]),0,9000),
    K.key(L,'midPuff',timed([
     [0,{opacity:0,transform:'translate(252px,62px) scale(.5)'}],
     [.34,{opacity:0,transform:'translate(262px,60px) scale(.6)'}],
     [.44,{opacity:.82,transform:'translate(302px,56px) scale(1)'}],
     [1,{opacity:.82,transform:'translate(302px,56px) scale(1)'}]
    ]),0,9000),
    K.key(L,'skyCloud',timed([
     [0,{opacity:0,transform:'translate(334px,62px) scale(.6)'}],
     [.38,{opacity:0,transform:'translate(354px,60px) scale(.68)'}],
     [.49,{opacity:1,transform:'translate(418px,58px) scale('+cScale+')'}],
     [1,{opacity:1,transform:'translate(418px,58px) scale('+cScale+')'}]
    ]),0,9000),
    K.key(L,'rainGroup',timed([
     [0,{opacity:0}],[.50,{opacity:0}],[.57,{opacity:1}],[1,{opacity:1}]
    ]),0,9000),
    K.key(L,'rainW0',timed([
     [0,{transform:'translate(4px,-14px)'}],[.50,{transform:'translate(4px,-14px)'}],[.84,{transform:'translate(0px,0px)'}],[1,{transform:'translate(0px,0px)'}]
    ]),0,9000),
    K.key(L,'wetLand',timed([
     [0,{opacity:0}],[.56,{opacity:0}],[.68,{opacity:1}],[1,{opacity:1}]
    ]),0,9000),
    K.key(L,'riverSwell',timed([
     [0,{opacity:0}],[.65,{opacity:0}],[.74,{opacity:.9}],[.92,{opacity:.45}],[1,{opacity:0}]
    ]),0,9000),
    K.key(L,'seaRipple',timed([
     [0,{opacity:0,transform:'scale(.7)'}],[.06,{opacity:.85,transform:'scale(1.05)'}],[.16,{opacity:0,transform:'scale(1.3)'}],
     [.91,{opacity:0,transform:'scale(.65)'}],[.95,{opacity:.95,transform:'scale(1)'}],[1,{opacity:0,transform:'scale(1.25)'}]
    ]),0,9000)
   ];
  }},

  // 2. round -> thin (5.0 s): The sun goes down a little. Less vapor rises, but some still does. The clouds slowly get thinner.
  lowsun:{from:'round',to:'thin',ms:5000,play:(L,s)=>{
   const hs=heatScale(s),cScale=s.sunHeat==='high'?1.08:s.sunHeat==='low'?.9:1;
   const sunStart=s.sunHeat==='high'?1.1:s.sunHeat==='low'?.94:1;
   return [
    K.key(L,'sunNode',timed([
     [0,{transform:'translate(68px,50px) scale('+sunStart+')'}],
     [.78,{transform:'translate(68px,90px) scale(.92)'}],
     [1,{transform:'translate(68px,90px) scale(.92)'}]
    ]),0,5000),
    [L.one('#sun'),timed([
     [0,{transform:'translate(0%,0%)'}],
     [.78,{transform:pieceShift(s,[POS.sunHigh[0],POS.sunHigh[1]-44],POS.sunLow[0],POS.sunLow[1])}],
     [1,{transform:pieceShift(s,[POS.sunHigh[0],POS.sunHigh[1]-44],POS.sunLow[0],POS.sunLow[1])}]
    ]),0,5000],
    K.key(L,'sunRays',timed([[0,{opacity:s.sunHeat==='high'?1:.82}],[.8,{opacity:.42}],[1,{opacity:.42}]]),0,5000),
    K.key(L,'sunBeam',timed([[0,{opacity:Math.min(1,.84*hs)}],[.8,{opacity:.28}],[1,{opacity:.28}]]),0,5000),
    K.key(L,'lowTint',timed([[0,{opacity:s.sunHeat==='low'?.38:0}],[.82,{opacity:1}],[1,{opacity:1}]]),0,5000),
    K.key(L,'seaGlint',timed([[0,{opacity:.88}],[.8,{opacity:.34}],[1,{opacity:.34}]]),0,5000),
    K.key(L,'vaporMain',timed([
     [0,{opacity:Math.min(1,.92*hs),transform:'translate(0px,0px)'}],
     [.55,{opacity:.36,transform:'translate(0px,-11px)'}],
     [.88,{opacity:0,transform:'translate(0px,-18px)'}],
     [1,{opacity:0,transform:'translate(0px,-18px)'}]
    ]),0,5000),
    K.key(L,'vaporLittle',timed([
     [0,{opacity:.9,transform:'translate(0px,0px) scale(1)'}],
     [.88,{opacity:.85,transform:'translate(0px,-10px) scale(1)'}],
     [1,{opacity:.85,transform:'translate(0px,-10px) scale(1)'}]
    ]),0,5000),
    K.key(L,'seaCloud',timed([
     [0,{opacity:.96,transform:'translate(186px,66px) scale('+cScale+')'}],
     [.88,{opacity:.62,transform:'translate(186px,66px) scale('+(0.76*cScale).toFixed(2)+',0.48)'}],
     [1,{opacity:.62,transform:'translate(186px,66px) scale('+(0.76*cScale).toFixed(2)+',0.48)'}]
    ]),0,5000),
    K.key(L,'midPuff',timed([
     [0,{opacity:.82,transform:'translate(302px,56px) scale(1)'}],
     [.88,{opacity:.46,transform:'translate(302px,56px) scale(0.72,0.46)'}],
     [1,{opacity:.46,transform:'translate(302px,56px) scale(0.72,0.46)'}]
    ]),0,5000),
    K.key(L,'skyCloud',timed([
     [0,{opacity:1,transform:'translate(418px,58px) scale('+cScale+')'}],
     [.88,{opacity:.64,transform:'translate(418px,58px) scale('+(0.76*cScale).toFixed(2)+',0.48)'}],
     [1,{opacity:.64,transform:'translate(418px,58px) scale('+(0.76*cScale).toFixed(2)+',0.48)'}]
    ]),0,5000),
    K.key(L,'rainGroup',timed([[0,{opacity:1}],[.84,{opacity:.24}],[1,{opacity:.24}]]),0,5000),
    K.key(L,'wetLand',timed([[0,{opacity:1}],[.86,{opacity:.35}],[1,{opacity:.35}]]),0,5000)
   ];
  }},

  // 3. vapor -> cloud (3.8 s): High up it is cold. The vapor turns into tiny drops, and they make a cloud.
  cool:{from:'vapor',to:'cloud',ms:3800,play:(L,s)=>{
   const cScale=s.sunHeat==='high'?1.08:s.sunHeat==='low'?.9:1;
   const sunScale=s.sunHeat==='high'?1.1:s.sunHeat==='low'?.94:1;
   const pulls=[[22,6],[8,2],[-10,3],[-24,4]];
   const moves=[
    K.key(L,'sunNode',timed([
     [0,{transform:'translate(68px,50px) scale('+sunScale+')'}],
     [.85,{transform:'translate(54px,48px) scale('+sunScale+')'}],
     [1,{transform:'translate(54px,48px) scale('+sunScale+')'}]
    ]),0,3800),
    K.key(L,'coldBand',timed([[0,{opacity:1}],[.58,{opacity:1}],[.92,{opacity:0}],[1,{opacity:0}]]),0,3800),
    K.key(L,'tinyDrops',timed([
     [0,{opacity:0,transform:'scale(1.35)'}],
     [.28,{opacity:0,transform:'scale(1.25)'}],
     [.52,{opacity:1,transform:'scale(1)'}],
     [.78,{opacity:.85,transform:'scale(.88)'}],
     [.92,{opacity:0,transform:'scale(.82)'}],
     [1,{opacity:0,transform:'scale(.82)'}]
    ]),0,3800),
    K.key(L,'hero',timed([
     [0,{opacity:1,transform:'translate(186px,66px) scale(1)'}],
     [.56,{opacity:1,transform:'translate(186px,66px) scale(.9)'}],
     [.82,{opacity:0,transform:'translate(186px,66px) scale(.75)'}],
     [1,{opacity:0,transform:'translate(186px,66px) scale(.75)'}]
    ]),0,3800),
    K.key(L,'heroVapor',timed([[0,{opacity:1}],[.38,{opacity:1}],[.58,{opacity:0}],[1,{opacity:0}]]),0,3800),
    K.key(L,'heroLiquid',timed([[0,{opacity:0}],[.38,{opacity:0}],[.58,{opacity:1}],[1,{opacity:1}]]),0,3800),
    K.key(L,'skyCloud',timed([
     [0,{opacity:0,transform:'translate(186px,66px) scale(.42)'}],
     [.45,{opacity:0,transform:'translate(186px,66px) scale(.52)'}],
     [.84,{opacity:1,transform:'translate(186px,66px) scale('+cScale+')'}],
     [1,{opacity:1,transform:'translate(186px,66px) scale('+cScale+')'}]
    ]),0,3800)
   ];
   pulls.forEach(([dx,dy],i)=>moves.push(K.key(L,'vaporHigh'+i,timed([
    [0,{opacity:.95,transform:'translate(0px,0px) scale(1)'}],
    [.46,{opacity:.95,transform:'translate('+dx+'px,'+dy+'px) scale(.72)'}],
    [.68,{opacity:0,transform:'translate('+(dx*1.35).toFixed(1)+'px,'+(dy*1.35).toFixed(1)+'px) scale(.45)'}],
    [1,{opacity:0,transform:'translate('+(dx*1.35).toFixed(1)+'px,'+(dy*1.35).toFixed(1)+'px) scale(.45)'}]
   ]),0,3800)));
   return moves;
  }},

  // 4. cloud -> rained (4.4 s): The cloud goes over the land, rain falls, and the river takes it home.
  rain:{from:'cloud',to:'rained',ms:4400,play:(L,s)=>{
   const cScale=s.sunHeat==='high'?1.08:s.sunHeat==='low'?.9:1;
   const sunScale=s.sunHeat==='high'?1.1:s.sunHeat==='low'?.94:1;
   return [
    K.key(L,'sunNode',timed([
     [0,{transform:'translate(54px,48px) scale('+sunScale+')'}],
     [.45,{transform:'translate(68px,50px) scale('+sunScale+')'}],
     [1,{transform:'translate(68px,50px) scale('+sunScale+')'}]
    ]),0,4400),
    K.key(L,'skyCloud',timed([
     [0,{opacity:1,transform:'translate(186px,66px) scale('+cScale+')'}],
     [.38,{opacity:1,transform:'translate(418px,58px) scale('+cScale+')'}],
     [.86,{opacity:.92,transform:'translate(418px,58px) scale(0.88,0.84)'}],
     [1,{opacity:.92,transform:'translate(418px,58px) scale(0.88,0.84)'}]
    ]),0,4400),
    K.key(L,'rainGroup',timed([
     [0,{opacity:0}],[.34,{opacity:0}],[.44,{opacity:1}],[.74,{opacity:1}],[.88,{opacity:0}],[1,{opacity:0}]
    ]),0,4400),
    K.key(L,'rainW0',timed([
     [0,{transform:'translate(4px,-14px)'}],[.36,{transform:'translate(4px,-14px)'}],[.88,{transform:'translate(-5px,18px)'}],[1,{transform:'translate(-5px,18px)'}]
    ]),0,4400),
    K.key(L,'rainW1',timed([
     [0,{transform:'translate(4px,-16px)'}],[.38,{transform:'translate(4px,-16px)'}],[.88,{transform:'translate(-5px,18px)'}],[1,{transform:'translate(-5px,18px)'}]
    ]),0,4400),
    K.key(L,'wetLand',timed([
     [0,{opacity:0}],[.42,{opacity:0}],[.64,{opacity:1}],[1,{opacity:1}]
    ]),0,4400),
    K.key(L,'hero',timed([
     [0,{opacity:0,transform:'translate(186px,66px) scale(.85)'}],
     [.38,{opacity:0,transform:'translate(420px,76px) scale(.88)'}],
     [.44,{opacity:1,transform:'translate(426px,92px) scale(1)'}],
     [.58,{opacity:1,transform:'translate(447px,151px) scale(.96)'}],
     [.70,{transform:'translate(380px,203px) scale(1)',opacity:1}],
     [.82,{transform:'translate(334px,225px) scale(1)',opacity:1}],
     [.94,{transform:'translate(246px,247px) scale(1)',opacity:1}],
     [1,{transform:'translate(246px,247px) scale(1)',opacity:1}]
    ]),0,4400),
    K.key(L,'riverSwell',timed([
     [0,{opacity:0}],[.54,{opacity:0}],[.68,{opacity:1}],[1,{opacity:.9}]
    ]),0,4400),
    K.key(L,'seaRipple',timed([
     [0,{opacity:0,transform:'scale(.7)'}],[.78,{opacity:0,transform:'scale(.7)'}],[.92,{opacity:1,transform:'scale(1)'}],[1,{opacity:1,transform:'scale(1)'}]
    ]),0,4400)
   ];
  }},

  // 5. round -> low (4.6 s): The rain is taken out. Day by day the river gets lower.
  norain:{from:'round',to:'low',ms:4600,play:(L,s)=>{
   const hs=heatScale(s),cScale=s.sunHeat==='high'?1.08:s.sunHeat==='low'?.9:1;
   return [
    K.key(L,'rainGroup',timed([[0,{opacity:1}],[.16,{opacity:0}],[1,{opacity:0}]]),0,4600),
    K.key(L,'skyCloud',timed([
     [0,{opacity:1,transform:'translate(418px,58px) scale('+cScale+')'}],
     [.24,{opacity:0,transform:'translate(434px,54px) scale(.65)'}],
     [1,{opacity:0,transform:'translate(418px,58px) scale('+cScale+')'}]
    ]),0,4600),
    K.key(L,'midPuff',timed([[0,{opacity:.82}],[.26,{opacity:0}],[1,{opacity:0}]]),0,4600),
    K.key(L,'seaCloud',timed([[0,{opacity:.96}],[.35,{opacity:0}],[1,{opacity:0}]]),0,4600),
    K.key(L,'vaporMain',timed([[0,{opacity:Math.min(1,.92*hs)}],[.45,{opacity:0}],[1,{opacity:0}]]),0,4600),
    K.key(L,'wetLand',timed([[0,{opacity:1}],[.38,{opacity:0}],[1,{opacity:0}]]),0,4600),
    K.key(L,'dayBadge',timed([
     [0,{opacity:0,transform:'scale(.85)'}],
     [.10,{opacity:1,transform:'scale(1)'}],
     [.37,{opacity:1,transform:'scale(.9)'}],[.41,{opacity:1,transform:'scale(1.12)'}],[.45,{opacity:1,transform:'scale(1)'}],
     [.70,{opacity:1,transform:'scale(.9)'}],[.74,{opacity:1,transform:'scale(1.12)'}],[.78,{opacity:1,transform:'scale(1)'}],
     [1,{opacity:1,transform:'scale(1)'}]
    ]),0,4600),
    K.key(L,'dayPulse',timed([
     [0,{opacity:0}],[.24,{opacity:0}],[.36,{opacity:.75}],[.47,{opacity:0}],
     [.58,{opacity:0}],[.70,{opacity:.75}],[.82,{opacity:0}],[1,{opacity:0}]
    ]),0,4600),
    K.key(L,'riverFull',timed([
     [0,{opacity:1}],[.22,{opacity:1}],[.52,{opacity:0}],[1,{opacity:0}]
    ]),0,4600),
    K.key(L,'riverMid',timed([
     [0,{opacity:1}],[.54,{opacity:1}],[.86,{opacity:0}],[1,{opacity:0}]
    ]),0,4600)
   ];
  },cues:(L,s)=>[[1800,()=>K.find(L,'dayNum').textContent='2'],[3300,()=>K.find(L,'dayNum').textContent='3']]},

  // 6. cloud -> backtrack (3.6 s): The way lights up backwards from the cloud to the sea.
  back:{from:'cloud',to:'backtrack',ms:3600,play:(L,s)=>[
   K.key(L,'backCloud',timed([
    [0,{opacity:0}],[.20,{opacity:1}],[1,{opacity:1}]
   ]),0,3600),
   K.key(L,'backVapor',timed([
    [0,{opacity:0,transform:'translate(0px,-14px)'}],
    [.24,{opacity:0,transform:'translate(0px,-14px)'}],
    [.58,{opacity:1,transform:'translate(0px,0px)'}],
    [1,{opacity:1,transform:'translate(0px,0px)'}]
   ]),0,3600),
   K.key(L,'backSea',timed([
    [0,{opacity:0}],[.56,{opacity:0}],[.84,{opacity:1}],[1,{opacity:1}]
   ]),0,3600)
  ]},

  // 7. river -> risen (4.2 s): The drop runs into the sea, then goes up as vapor.
  home:{from:'river',to:'risen',ms:4200,play:(L,s)=>[
   K.key(L,'hero',timed([
    [0,{transform:'translate(334px,225px) scale(1)'}],
    [.22,{transform:'translate(270px,246px) scale(1)'}],
    [.44,{transform:'translate(194px,248px) scale(1.04)'}],
    [.54,{transform:'translate(152px,244px) scale(1)'}],
    [.88,{transform:'translate(138px,132px) scale(1)'}],
    [1,{transform:'translate(138px,132px) scale(1)'}]
   ]),0,4200),
   K.key(L,'heroLiquid',timed([[0,{opacity:1}],[.50,{opacity:1}],[.62,{opacity:0}],[1,{opacity:0}]]),0,4200),
   K.key(L,'heroVapor',timed([[0,{opacity:0}],[.50,{opacity:0}],[.62,{opacity:1}],[1,{opacity:1}]]),0,4200),
   K.key(L,'seaRipple',timed([
    [0,{opacity:0,transform:'scale(.6)'}],
    [.44,{opacity:0,transform:'scale(.6)'}],
    [.56,{opacity:1,transform:'scale(1)'}],
    [1,{opacity:1,transform:'scale(1)'}]
   ]),0,4200),
   K.key(L,'vaporLittle',timed([
    [0,{opacity:0,transform:'translate(0px,14px)'}],
    [.54,{opacity:0,transform:'translate(0px,14px)'}],
    [.88,{opacity:.72,transform:'translate(0px,0px)'}],
    [1,{opacity:.72,transform:'translate(0px,0px)'}]
   ]),0,4200),
   K.key(L,'risenTrail',timed([
    [0,{opacity:0}],[.52,{opacity:0}],[.88,{opacity:1}],[1,{opacity:1}]
   ]),0,4200)
  ]}
 },
 cover:s=>{
  const merged={seaSide:'left',sunHeat:'normal',dropLook:'face',...s};
  const p=P+'c-';
  return K.svg(
   defs(p)+'<rect width="560" height="300" fill="'+K.url(p+'sky')+'"/>'+
   '<g'+(merged.seaSide==='right'?' transform="translate(560 0) scale(-1 1)"':'')+'>'+
    landscape(p)+
    '<g transform="translate(68 50)">'+sunArt(p)+'</g>'+
    '<g transform="translate(186 66)">'+cloudArt(p,false)+'</g>'+
    '<g transform="translate(418 58) scale(.92)">'+cloudArt(p,true)+'</g>'+
    '<g transform="translate(132 246)">'+heroArt(p,merged)+'</g>'+
   '</g>'
  );
 }
});
