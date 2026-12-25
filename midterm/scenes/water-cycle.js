// Water cycle landscape: sea on the left, sky above, layered Nile-style mountains and green valley on the right, river winding back to the sea.
// All helpers stay local to this file; no sentences, no right answers, no network calls, no endless timers.
const K=scienceKit,P='water-cycle-';

// Coordinate constants in the 560 x 300 stage space.
const HOME_DROP={x:112,y:248,w:86,h:86};
const HOME_SUN={x:68,y:12,w:92,h:92};
const HOME_RAIN={x:432,y:86,w:136,h:98};
const SUN_C=[HOME_SUN.x,HOME_SUN.y+HOME_SUN.h/2]; // [68, 58]
const PT={
 sea:[112,248],
 risen:[116,138],
 vapor:[212,68],
 cloudSea:[212,68],
 cloudLand:[432,64],
 spring:[470,174],
 river:[358,224],
 rained:[292,243],
 mouth:[204,238]
};

// Inverse of pairRoll()'s cubic-bezier(.4,0,.3,1) so keyframes stay synced to real ms cues.
const bez=(s,p,q)=>3*(1-s)*(1-s)*s*p+3*(1-s)*s*s*q+s*s*s;
function ease(u){
 if(u<=0)return 0;if(u>=1)return 1;
 let a=0,b=1;
 for(let i=0;i<26;i++){const m=(a+b)/2;bez(m,.4,.3)<u?a=m:b=m}
 return bez((a+b)/2,0,1);
}
const timed=frames=>frames.map(([u,props,es])=>({...props,offset:ease(u),easing:es||'linear'}));

// Exact cubic Bezier chain shared by the drawn river, flow streaks, and hero drop trajectory.
const RIVER_SEGS=[
 [[470,174],[454,186],[442,193],[424,200]],
 [[424,200],[402,208],[382,213],[358,224]],
 [[358,224],[334,235],[322,244],[298,244]],
 [[298,244],[268,244],[238,238],[204,238]]
];
const SEA_GLIDE=[[204,238],[174,240],[142,245],[112,248]];
function bPt(seg,t){
 const [a,b,c,d]=seg,m=1-t;
 return [m*m*m*a[0]+3*m*m*t*b[0]+3*m*t*t*c[0]+t*t*t*d[0],
  m*m*m*a[1]+3*m*m*t*b[1]+3*m*t*t*c[1]+t*t*t*d[1]];
}
function sampleSegs(segs,perSeg){
 const pts=[];
 segs.forEach((s,si)=>{
  for(let i=si?1:0;i<=perSeg;i++)pts.push(bPt(s,i/perSeg));
 });
 return pts;
}
// Move button ONLY by translate(%) so its hit target stays full 86x86 (>=51px on 360px phone)!
// Visual shrinking (e.g. tucked inside the cloud) is applied to inner SVG layers instead.
function dropTf(x,y){
 const dx=((x-HOME_DROP.x)/HOME_DROP.w*100).toFixed(2);
 const dy=((y-HOME_DROP.y)/HOME_DROP.h*100).toFixed(2);
 return 'translate('+dx+'%,'+dy+'%)';
}
const svgWrap=(vb,body)=>'<svg viewBox="'+vb+'" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">'+body+'</svg>';
const setOp=(L,n,v)=>{const x=K.find(L,n);if(x)x.style.opacity=v};
const setTf=(L,n,v)=>{const x=K.find(L,n);if(x)x.style.transform=v};
const key=(L,n,frames,s,e)=>[K.find(L,n),frames,s,e];

// Gradients and clip paths prefixed with water-cycle- so stage and cover IDs never collide.
function defs(p){
 return '<defs>'+
  K.grad(p+'sky',[[0,'#398bd4'],[38,'#78c1ec'],[74,'#bce7f8'],[100,'#fdefca']],'x2="0" y2="1"')+
  K.grad(p+'skyWarm',[[0,'#7b98c6',.34],[55,'#e8bf84',.28],[100,'#f5b56d',.38]],'x2="0" y2="1"')+
  K.grad(p+'skyDry',[[0,'#f5d08c',.08],[65,'#e8bd7a',.16],[100,'#d49b57',.25]],'x2="0" y2="1"')+
  K.grad(p+'skyCold',[[0,'#1f68b5',.42],[58,'#6ec1f2',.24],[100,'#bfeaff',0]],'x2="0" y2="1"')+
  K.radial(p+'coldGlow',[[0,'#dff6ff',.85],[55,'#8ad0f8',.32],[100,'#8ad0f8',0]])+
  K.grad(p+'sea',[[0,'#3cb9db'],[22,'#198ec0'],[58,'#0e6196'],[100,'#08375c']],'x2="0" y2="1"')+
  K.grad(p+'seaLip',[[0,'#b5f5fa',.82],[100,'#2baad0',.18]],'x2="0" y2="1"')+
  K.grad(p+'beam',[[0,'#fff3ad',.56],[45,'#ffe184',.25],[100,'#ffe184',0]],'x2=".32" y2="1"')+
  K.grad(p+'farMtn',[[0,'#9bbad9'],[100,'#7194bb']],'x2="0" y2="1"')+
  K.grad(p+'mtnLit',[[0,'#e9c18f'],[44,'#d19a66'],[100,'#ab754b']],'x2=".3" y2="1"')+
  K.grad(p+'mtnDark',[[0,'#8c6e78'],[55,'#6b5768'],[100,'#4e4254']],'x2="0" y2="1"')+
  K.grad(p+'mtnMid',[[0,'#c6976c'],[100,'#8f6c5a']],'x2="0" y2="1"')+
  K.grad(p+'hillFar',[[0,'#b7c76e'],[100,'#6d9c54']],'x2="0" y2="1"')+
  K.grad(p+'valley',[[0,'#91c764'],[45,'#65a751'],[100,'#3b7842']],'x2="0" y2="1"')+
  K.grad(p+'sand',[[0,'#f4ddb0'],[55,'#e2be7d'],[100,'#c69755']],'x2="0" y2="1"')+
  K.grad(p+'bed',[[0,'#dfc390'],[55,'#bf9a65'],[100,'#9a7648']],'x2="0" y2="1"')+
  K.grad(p+'riverFull',[[0,'#82e7f7'],[38,'#33b0d9'],[100,'#177fb3']],'x2="0" y2="1"')+
  K.grad(p+'riverMid',[[0,'#6bd7ee'],[50,'#279ac7'],[100,'#156f9f']],'x2="0" y2="1"')+
  K.grad(p+'riverLow',[[0,'#54b9d4'],[100,'#1a78a3']],'x2="0" y2="1"')+
  K.grad(p+'cloudTop',[[0,'#ffffff'],[58,'#edf6fc'],[100,'#bfd7ea']],'x2="0" y2="1"')+
  K.grad(p+'cloudBelly',[[0,'#9ab8d3',.2],[45,'#6e90b0',.72],[100,'#4f6f90',.88]],'x2="0" y2="1"')+
  K.radial(p+'halo',[[0,'#fff9c4',.92],[48,'#ffd84d',.52],[100,'#ffd84d',0]])+
  K.grad(p+'dropBody',[[0,'#c7fbff'],[30,'#4bc9f5'],[72,'#1986cf'],[100,'#0e5c9e']],'x2=".25" y2="1"')+
  K.radial(p+'vaporOrb',[[0,'#ffffff',.9],[55,'#c8f3ff',.52],[100,'#7ed6f5',.12]])+
  K.grad(p+'palmTrunk',[[0,'#a9794c'],[100,'#6e4c2e']],'x2="1" y2="0"')+
  K.grad(p+'backGlow',[[0,'#7ef2ff',.92],[50,'#ffe47a',.82],[100,'#7ef2ff',.92]],'x2="0" y2="1"')+
  K.grad(p+'therm',[[0,'#41b6f0'],[100,'#1976d2']],'x2="0" y2="1"')+
  K.grad(p+'wet',[[0,'#aef4ff',.65],[100,'#3ec1e0',.12]],'x2=".4" y2="1"')+
  // Organic curved coastline clipping path (eliminates any straight vertical cut against the beach!).
  '<clipPath id="'+p+'seaClip"><path d="M0 215H198Q216 215 224 224Q232 238 220 256Q208 278 192 300H0Z"/></clipPath>'+
  // Smooth fade masks so river water and sandy bed blend organically into the sea with zero hard edge.
  '<linearGradient id="'+p+'mFade" x1="190" y1="0" x2="232" y2="0" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#000"/><stop offset="100%" stop-color="#fff"/></linearGradient>'+
  '<mask id="'+p+'mouthMask"><rect x="190" y="160" width="42" height="120" fill="'+K.url(p+'mFade')+'"/><rect x="231" y="160" width="329" height="120" fill="#fff"/></mask>'+
  '<linearGradient id="'+p+'bFade" x1="208" y1="0" x2="238" y2="0" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#000"/><stop offset="100%" stop-color="#fff"/></linearGradient>'+
  '<mask id="'+p+'bedMask"><rect x="208" y="160" width="30" height="120" fill="'+K.url(p+'bFade')+'"/><rect x="237" y="160" width="323" height="120" fill="#fff"/></mask>'+
  '</defs>';
}

// Palm tree helper anchored at trunk base (x, y).
function palm(p,x,y,s,flip){
 const f=flip?-s:s;
 return '<g transform="translate('+x+' '+y+') scale('+f+' '+s+')">'+
  '<ellipse cx="2" cy="1" rx="9" ry="2.6" fill="#234f2c" opacity=".35"/>'+
  '<path d="M0 0Q-4-17-1-32" fill="none" stroke="'+K.url(p+'palmTrunk')+'" stroke-width="4.2" stroke-linecap="round"/>'+
  '<path d="M-1-32Q-12-38-18-29Q-9-30-1-30ZM-1-32Q-9-44-2-49Q2-40 1-32ZM-1-32Q11-44 19-34Q9-33 1-30ZM-1-32Q13-33 17-21Q8-26 0-29ZM-1-32Q-15-31-16-20Q-7-26-1-29Z" fill="#4f9945"/>'+
  '<path d="M-1-32Q-9-44-2-49Q2-40 1-32ZM-1-32Q11-44 19-34Q9-33 1-30Z" fill="#77bf56" opacity=".82"/>'+
  '<circle cx="-2.5" cy="-29" r="2.2" fill="#8b5a2b"/><circle cx="1.8" cy="-29" r="2.2" fill="#6f4620"/>'+
  '</g>';
}

// Small rounded boulder with sunlit top-left highlight and contact shadow.
const stone=(x,y,rx,ry)=>'<ellipse cx="'+(x+1)+'" cy="'+(y+ry*.72)+'" rx="'+(rx*1.08)+'" ry="'+(ry*.42)+'" fill="#4d3d29" opacity=".34"/>'+
 '<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="#9d8d78"/>'+
 '<ellipse cx="'+(x-rx*.2)+'" cy="'+(y-ry*.24)+'" rx="'+(rx*.58)+'" ry="'+(ry*.44)+'" fill="#cec0a8" opacity=".82"/>';

// Reed tuft anchored at (x, y) with 3 blades for natural silhouette.
const reeds=(x,y)=>'<g stroke="#2c6330" stroke-width="1.9" stroke-linecap="round" fill="none">'+
 '<path d="M'+x+' '+y+'Q'+(x-3)+' '+(y-10)+' '+(x-1)+' '+(y-17)+'"/>'+
 '<path d="M'+(x+4)+' '+(y+1)+'Q'+(x+5)+' '+(y-9)+' '+(x+8)+' '+(y-15)+'"/>'+
 '<path d="M'+(x-3)+' '+(y+1)+'Q'+(x-7)+' '+(y-7)+' '+(x-9)+' '+(y-12)+'"/></g>';

// Symbolic invisible-vapor wisp: soft dashed/translucent bubble + faint rising wave.
function vaporWisp(p,x,y,r,wy){
 return '<g transform="translate('+x+' '+y+')">'+
  '<path d="M0 '+wy+'Q-5 '+(wy-9)+' 0 '+(wy-18)+'T0 '+(wy-34)+'" fill="none" stroke="#e9fbff" stroke-width="1.8" stroke-linecap="round" stroke-dasharray="3 4" opacity=".7"/>'+
  '<circle cx="0" cy="'+(wy-36)+'" r="'+r+'" fill="'+K.url(p+'vaporOrb')+'" stroke="#e8fbff" stroke-width="1.4" stroke-dasharray="3 2.5"/>'+
  '<circle cx="'+(r*.65)+'" cy="'+(wy-22)+'" r="'+(r*.55)+'" fill="'+K.url(p+'vaporOrb')+'" opacity=".8"/>'+
  '</g>';
}

// Cloud body centered at (0,0), wide ~128px, tall ~58px.
function cloudArt(p){
 const shape='M-50 18C-66 18-71-4-54-9C-53-27-32-36-16-26C-6-43 24-44 34-24C52-27 65-11 60 5C68 14 60 22 47 22H-44Z';
 return '<g data-art="cloudLight">'+
  '<path d="'+shape+'" fill="'+K.url(p+'cloudTop')+'" stroke="#628aa8" stroke-width="1.7" stroke-linejoin="round"/>'+
  '<ellipse cx="-18" cy="-16" rx="18" ry="8" fill="#fff" opacity=".88"/>'+
  '<ellipse cx="14" cy="-21" rx="20" ry="9" fill="#fff" opacity=".85"/>'+
  '<ellipse cx="38" cy="-8" rx="14" ry="7" fill="#fff" opacity=".7"/>'+
  '</g>'+
  '<g data-art="cloudBelly" style="opacity:0">'+
  '<path d="M-54 11Q-44 21 0 21Q45 21 56 9C60 17 54 22 46 22H-44C-56 22-58 16-54 11Z" fill="'+K.url(p+'cloudBelly')+'"/>'+
  '<path d="M-40 16Q-10 24 28 21" fill="none" stroke="#456585" stroke-width="1.8" stroke-linecap="round" opacity=".55"/>'+
  '</g>';
}

// Tiny water drops positioned inside the cloud footprint for condensation (vapor -> drops -> cloud).
const CLOUD_DROPS=[[-36,4],[-20,-8],[-4,6],[12,-10],[28,4],[40,-2],[-12,12],[18,12],[0,-2]];
function cloudColdDrops(p){
 return K.group('cloudColdDrops',CLOUD_DROPS.map(([dx,dy])=>
  '<path d="M'+(PT.cloudSea[0]+dx)+' '+(PT.cloudSea[1]+dy-5)+'q-4.6 6.2 0 9q4.6-2.8 0-9Z" fill="'+K.url(p+'dropBody')+'" stroke="#104e82" stroke-width="1.1"/>'
 ).join(''),'style="opacity:0;transform-box:fill-box;transform-origin:center"');
}

// Dispersed vapor symbols high in the cold sky (vapor state -> converge in cool move).
const VAP_CLUST=[[-58,14],[-38,-22],[-14,24],[12,-28],[38,16],[58,-12],[-44,28]];
function vaporColdGroup(p){
 return K.group('vaporCold',VAP_CLUST.map(([dx,dy],i)=>{
  const r=i%2?6.4:7.8;
  return K.group('vc'+i,'<circle cx="'+(PT.cloudSea[0]+dx)+'" cy="'+(PT.cloudSea[1]+dy)+'" r="'+r+'" fill="'+K.url(p+'vaporOrb')+'" stroke="#f0fcff" stroke-width="1.5" stroke-dasharray="3 2.5"/>'+
   '<circle cx="'+(PT.cloudSea[0]+dx+r*.32)+'" cy="'+(PT.cloudSea[1]+dy-r*.32)+'" r="'+(r*.25)+'" fill="#fff" opacity=".8"/>',
   'style="transform-box:fill-box;transform-origin:center"');
 }).join(''),'style="opacity:0"');
}

// Layered river polygons all sharing the exact same winding curve from mountain gorge to sea estuary.
const RIVER_BED='M465 170C445 182 432 189 412 196C386 204 366 207 344 217C324 226 314 231 294 230C266 229 240 220 202 217L196 259C236 259 266 265 299 264C327 263 347 251 372 238C398 225 416 218 434 210C452 202 465 191 478 178Z';
const RIVER_BANKS='M465 170C445 182 432 189 412 196C386 204 366 207 344 217C324 226 314 231 294 230C268 229 246 222 216 218M212 259C244 260 270 265 299 264C327 263 347 251 372 238C398 225 416 218 434 210C452 202 465 191 478 178';
const RIVER_FULL='M467 172C449 184 435 191 416 198C392 206 372 209 350 220C329 230 317 234 296 233C268 232 242 224 192 222L188 254C237 254 267 260 299 258C325 256 344 246 368 234C394 221 412 215 430 207C449 199 462 189 475 176Z';
const RIVER_MID='M469 173C451 185 437 192 419 199C396 207 377 211 354 222C333 232 320 237 297 236C270 235 244 229 195 228L192 249C238 249 267 254 298 252C323 250 341 241 364 230C390 218 408 212 427 204C447 196 461 187 473 175Z';
const RIVER_LOW='M470 174C453 186 439 193 422 200C400 208 380 213 358 224C337 235 322 241 298 240C272 239 245 234 196 234L194 244C238 244 267 248 298 247C321 246 338 237 360 227C385 215 404 209 424 202C445 194 460 185 472 175Z';
const RIVER_FLOW='M468 175C449 187 434 195 415 203C391 212 373 217 352 227C329 238 317 245 294 244C266 243 238 238 206 238';

function landscape(p){
 const sky='<rect width="560" height="300" fill="'+K.url(p+'sky')+'"/>';
 const skyCold=K.group('skyCold','<rect width="560" height="106" fill="'+K.url(p+'skyCold')+'"/>'+
  '<ellipse cx="212" cy="66" rx="112" ry="44" fill="'+K.url(p+'coldGlow')+'" opacity=".48"/>','style="opacity:0"');
 // Frost glints positioned strictly in open cool sky around cloud & thermometer (no sun/cloud overlap!).
 const frost=K.group('frost',[[140,26,4.5],[288,26,4.2],[288,82,3.8],[358,30,3.8],[356,74,3.4]].map(([x,y,r])=>
  '<g transform="translate('+x+' '+y+')" stroke="#eaf9ff" stroke-width="1.3" stroke-linecap="round" opacity=".9">'+
  '<path d="M0 '+(-r)+'V'+r+'M'+(-r)+' 0H'+r+'M'+(-r*.65)+' '+(-r*.65)+'L'+(r*.65)+' '+(r*.65)+'M'+(r*.65)+' '+(-r*.65)+'L'+(-r*.65)+' '+(r*.65)+'"/></g>'
 ).join(''),'style="opacity:0"');
 const skyWarm=K.group('skyWarm','<rect width="560" height="225" fill="'+K.url(p+'skyWarm')+'"/>','style="opacity:0"');
 const skyDry=K.group('skyDry','<rect width="560" height="230" fill="'+K.url(p+'skyDry')+'"/>','style="opacity:0"');

 // Soft distant misty mountain ridges for depth.
 const farHills='<path d="M236 218Q284 166 334 180Q382 126 436 142Q486 92 560 116V226H236Z" fill="'+K.url(p+'farMtn')+'" opacity=".76"/>';

 // Natural craggy asymmetric highland mountain range (avoids pyramid silhouettes!).
 const mountains=
  // Broad western highland ridge
  '<path d="M292 206L324 168L348 158L364 136L382 142L404 128L428 158L448 202Z" fill="'+K.url(p+'mtnLit')+'"/>'+
  '<path d="M364 136L376 156L368 176L384 198H352L348 158Z" fill="'+K.url(p+'mtnMid')+'" opacity=".55"/>'+
  '<path d="M404 128L416 154L410 176L448 202H422L402 162Z" fill="'+K.url(p+'mtnDark')+'"/>'+
  // Main tall highland massif with rounded saddle & rocky shoulder
  '<path d="M388 198L420 144L442 128L460 100L478 108L496 122L520 108L546 128L560 144V212H388Z" fill="'+K.url(p+'mtnLit')+'"/>'+
  // Cool eastern shadow faces (consistent upper-left sun light direction!)
  '<path d="M460 100L472 132L464 156L486 184L508 198H482L458 164L452 134Z" fill="'+K.url(p+'mtnDark')+'"/>'+
  '<path d="M520 108L532 136L524 162L552 198H560V144L546 128Z" fill="'+K.url(p+'mtnDark')+'"/>'+
  // Sunlit pale limestone highland crest highlights
  '<path d="M460 100L446 122L456 128L464 118L478 108Z" fill="#f3dfc2" opacity=".78"/>'+
  '<path d="M520 108L506 126L516 130L526 122Z" fill="#f0d9b8" opacity=".68"/>'+
  // Wet sheen streaks on mountain slopes when rain falls
  K.group('wetSlope',
   '<path d="M430 138L444 162M448 122L462 158M470 132L478 168M494 146L486 172M404 156L418 184" fill="none" stroke="'+K.url(p+'wet')+'" stroke-width="2.6" stroke-linecap="round"/>'+
   '<ellipse cx="468" cy="174" rx="14" ry="4.5" fill="#90ecf9" opacity=".68"/>',
   'style="opacity:0"')+
  K.group('mountainSplash',
   '<ellipse cx="468" cy="174" rx="12" ry="3.8" fill="none" stroke="#e9fdff" stroke-width="2"/>'+
   '<ellipse cx="468" cy="174" rx="22" ry="6.2" fill="none" stroke="#b9f5ff" stroke-width="1.4" opacity=".65"/>',
   'style="opacity:0;transform-box:fill-box;transform-origin:center"');

 // Rolling coastal plain & lush valley wrapping seamlessly around the sea shoreline.
 const land=
  '<path d="M242 218Q296 184 364 196Q422 182 480 186Q522 182 560 174V300H174V224Z" fill="'+K.url(p+'hillFar')+'"/>'+
  '<path d="M188 218Q240 206 310 210Q392 204 468 194Q516 188 560 182V300H168Z" fill="'+K.url(p+'valley')+'"/>'+
  // Soft curved sandy coastal beach matching the curved sea shoreline.
  '<path d="M168 214Q216 208 242 218Q264 234 248 260Q234 282 214 300H162Z" fill="'+K.url(p+'sand')+'"/>'+
  // Foreground valley shadow slope for depth
  '<path d="M254 270Q336 254 422 266Q498 272 560 248V300H202Z" fill="#32663a" opacity=".42"/>'+
  '<path d="M262 214Q322 204 378 210" fill="none" stroke="#b4dd78" stroke-width="3" stroke-linecap="round" opacity=".38"/>';

 // Riverbed (always present underneath water layers: pebbles & sandy banks appear clearly when water recedes!).
 const pebbles=[[236,227,4.2,2.6],[252,251,4.8,2.8],[274,234,3.8,2.4],[292,256,5.2,3],[318,233,4,2.4],[338,246,4.6,2.8],[356,216,3.4,2.2],[376,232,4.2,2.5],[406,204,3.2,2],[430,208,3.6,2.1],[262,238,3.2,1.9],[308,249,3.5,2.1]].map(([x,y,rx,ry])=>
  '<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="#826c53"/>'+
  '<ellipse cx="'+(x-rx*.25)+'" cy="'+(y-ry*.28)+'" rx="'+(rx*.5)+'" ry="'+(ry*.42)+'" fill="#cbb898" opacity=".82"/>'
 ).join('');
 // Natural gorge rocks around headwater spring so river emerges from the mountain slope cleanly.
 const springMouth=stone(474,173,8.5,5.2)+stone(458,178,6,3.6);
 const river=
  '<g mask="'+K.url(p+'bedMask')+'">'+
  '<path d="'+RIVER_BED+'" fill="'+K.url(p+'bed')+'"/>'+
  '<path d="'+RIVER_BANKS+'" fill="none" stroke="#7a623f" stroke-width="1.4" stroke-linecap="round"/>'+
  '<g opacity=".92">'+pebbles+'</g></g>'+
  '<g mask="'+K.url(p+'mouthMask')+'">'+
  // Always-present shallowest water channel (low state)
  K.group('riverWaterLow','<path d="'+RIVER_LOW+'" fill="'+K.url(p+'riverLow')+'"/>')+
  // Intermediate channel (fades during norain day 2-3)
  K.group('riverWaterMid','<path d="'+RIVER_MID+'" fill="'+K.url(p+'riverMid')+'"/>')+
  // Full river channel (fades first during norain day 1-2)
  K.group('riverWaterFull','<path d="'+RIVER_FULL+'" fill="'+K.url(p+'riverFull')+'"/>')+
  // Gentle flowing water gleam streaks (stay inside low channel too!)
  K.group('riverFlow','<path d="'+RIVER_FLOW+'" fill="none" stroke="#e4fbff" stroke-width="2.1" stroke-linecap="round" stroke-dasharray="10 18" opacity=".72"/>')+
  // Surge sheen along river during rain/trip/home
  K.group('riverSurge','<path d="'+RIVER_FLOW+'" fill="none" stroke="#fff7c2" stroke-width="5" stroke-linecap="round" opacity=".52"/>','style="opacity:0"')+
  '</g>'+springMouth;

 // Deep Mediterranean sea on the left with curved organic coastline & seamless estuary blend!
 const sea=
  '<g clip-path="'+K.url(p+'seaClip')+'">'+
  '<rect x="0" y="215" width="240" height="85" fill="'+K.url(p+'sea')+'"/>'+
  // Subtle sandy underwater slope near the curved beach
  '<path d="M168 258Q206 232 232 216V300H142Q156 276 168 258Z" fill="#2d95a6" opacity=".46"/>'+
  // Soft caustic depth ribbons
  '<path d="M-8 242Q54 234 114 242T226 238M-4 268Q68 258 134 269T218 264" fill="none" stroke="#62d7eb" stroke-width="3" opacity=".24"/>'+
  '<path d="M16 286Q72 280 124 287" fill="none" stroke="#4cb8d4" stroke-width="2" opacity=".18"/>'+
  // Sunlit glossy surface lip across water edge
  '<path d="M0 215Q36 211 72 215T144 215T220 218V224Q144 222 72 223T0 222Z" fill="'+K.url(p+'seaLip')+'"/>'+
  // Wave glint highlights
  '<g fill="none" stroke="#ddfaff" stroke-width="1.8" stroke-linecap="round" opacity=".55">'+
  '<path d="M18 231H52M68 235H98M124 231H154M40 256H76M136 264H164"/></g>'+
  '</g>'+
  // Soft curved foam crests along shore (broken gently around the river mouth at y=224..250!)
  '<path d="M204 217Q218 221 223 226M221 255Q212 272 192 299" fill="none" stroke="#e8fcff" stroke-width="2.6" stroke-linecap="round" opacity=".72"/>'+
  // Shimmering sun-path reflection beneath the sun cone
  K.group('sunRipple',
   '<ellipse cx="106" cy="222" rx="34" ry="5" fill="#fff7b8" opacity=".72"/>'+
   '<path d="M78 230H134M88 237H124M96 244H118" stroke="#fff3a8" stroke-width="2.4" stroke-linecap="round" opacity=".68"/>',
   'style="opacity:0;transform-box:fill-box;transform-origin:center"')+
  K.group('seaSplash',
   '<ellipse cx="192" cy="240" rx="10" ry="3.8" fill="none" stroke="#e9fdff" stroke-width="2.2"/>'+
   '<ellipse cx="192" cy="240" rx="20" ry="6.8" fill="none" stroke="#bdf6ff" stroke-width="1.5" opacity=".65"/>',
   'style="opacity:0;transform-box:fill-box;transform-origin:center"');

 // Trees, reeds & rocks anchored with grounded contact shadows (keeping river drop view clear!).
 const flora=
  palm(p,258,214,.92,false)+
  palm(p,284,218,.72,true)+
  palm(p,348,200,.68,true)+
  palm(p,398,198,.8,false)+
  palm(p,494,228,.98,true)+
  palm(p,278,286,.88,false)+
  reeds(238,255)+
  reeds(326,262)+
  reeds(442,216)+
  stone(220,278,12,6.5)+stone(236,283,7,4)+stone(456,248,14,7.5)+stone(475,253,8,4.2)+stone(524,228,11,6)+
  stone(308,216,7,3.8);

 // Soft golden sunlight cone fanning from the sun (68,58) warmly onto the sea surface above the drop (112,248).
 const sunBeam=K.group('sunBeam',
  '<path d="M52 72L92 52L160 220L66 220Z" fill="'+K.url(p+'beam')+'"/>'+
  '<path d="M68 64L80 60L128 220L98 220Z" fill="#fff6c4" opacity=".2"/>',
  'style="opacity:0;transform-box:view-box;transform-origin:'+SUN_C[0]+'px '+SUN_C[1]+'px"');

 // Symbolic rising vapor layers (thin = base remains visible, extra fades low!).
 const vaporBase=K.group('vaporBase',
  vaporWisp(p,102,210,5.2,-12)+vaporWisp(p,138,204,4.6,-26),
  'style="opacity:0;transform-box:fill-box;transform-origin:center"');
 const vaporExtra=K.group('vaporExtra',
  vaporWisp(p,74,208,4.8,-22)+vaporWisp(p,122,190,6,-18)+vaporWisp(p,162,198,5,-28)+
  '<g transform="translate(154 118)" opacity=".82">'+
  '<circle cx="0" cy="0" r="6" fill="'+K.url(p+'vaporOrb')+'" stroke="#effcff" stroke-width="1.2" stroke-dasharray="3 2.5"/>'+
  '<circle cx="18" cy="-16" r="4.8" fill="'+K.url(p+'vaporOrb')+'" stroke="#effcff" stroke-width="1.2" stroke-dasharray="3 2.5"/>'+
  '</g>',
  'style="opacity:0;transform-box:fill-box;transform-origin:center"');

 // Secondary small drifting puff between sea and land in round/thin states.
 const cloudTrail=K.group('cloudTrail',
  '<g transform="translate(274 60) scale(.5)">'+
  '<path d="M-46 14C-58 14-60-4-44-8C-42-22-24-28-10-20C0-34 22-34 30-18C45-20 54-6 50 8C55 15 48 18 38 18H-40Z" fill="'+K.url(p+'cloudTop')+'" opacity=".86"/>'+
  '</g>',
  'style="opacity:0;transform-box:fill-box;transform-origin:center"');

 // Primary cloud (positioned via transform between cloudSea [212,68] and cloudLand [432,64]).
 const cloudGroup=K.group('cloudGroup',cloudArt(p),'style="opacity:0;transform-box:fill-box;transform-origin:center"');

 // Single clean dotted cycle guide arc — ONLY shown in round/thin, NEVER in question states (river/cloud).
 const cycleArc=K.group('cycleArc',
  '<g fill="none" stroke="#fff7d2" stroke-width="2.4" stroke-dasharray="5 7" stroke-linecap="round">'+
  '<path d="M116 206Q122 108 198 72"/>'+
  '<path d="M214 67Q290 54 360 62"/>'+
  '<path d="M448 106Q464 136 468 162"/>'+
  '<path d="M398 208Q324 236 226 238"/>'+
  '</g>'+
  '<g fill="#fff7d2">'+
  '<path d="M140 120L128 128L139 135Z"/>'+
  '<path d="M342 60L330 53V66Z"/>'+
  '<path d="M462 146L456 134H468Z"/>'+
  '<path d="M306 231L318 224V237Z"/>'+
  '</g>',
  'style="opacity:0"');

 // Backtrack reverse guide (cloudSea [212,68] -> vapor -> sea [112,248]) for backtrack state only.
 const backGlow=[0,1,2].map(i=>{
  const pts=[[196,112],[166,154],[136,196]][i];
  const ang=[34,34,34][i];
  return K.group('backGlow'+i,
   '<g transform="translate('+pts[0]+' '+pts[1]+') rotate('+ang+')">'+
   '<circle r="9" fill="'+K.url(p+'vaporOrb')+'" stroke="#ffe97f" stroke-width="2" stroke-dasharray="3 2.5"/>'+
   '<path d="M-5 11L0 18L5 11" fill="none" stroke="#ffe475" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>'+
   '</g>','style="opacity:0;transform-box:fill-box;transform-origin:center"');
 }).join('');
 const backTrail=
  K.group('cloudRing','<ellipse cx="212" cy="70" rx="68" ry="30" fill="none" stroke="#ffe475" stroke-width="3.2" stroke-dasharray="7 5"/>','style="opacity:0;transform-box:fill-box;transform-origin:center"')+
  K.group('backLine','<path d="M208 98C184 138 152 174 118 222" fill="none" stroke="'+K.url(p+'backGlow')+'" stroke-width="4.6" stroke-dasharray="6 7" stroke-linecap="round"/>','style="opacity:0"')+
  backGlow+
  K.group('backSeaRing','<ellipse cx="112" cy="248" rx="34" ry="12" fill="none" stroke="#ffe475" stroke-width="3"/><ellipse cx="112" cy="248" rx="48" ry="18" fill="none" stroke="#94f3ff" stroke-width="2" opacity=".75"/>','style="opacity:0;transform-box:fill-box;transform-origin:center"');

 // Risen trail (river -> sea -> vapor above sea) for risen state only.
 const risenLine=K.group('risenLine',
  '<path d="M356 226C312 246 254 242 204 239C168 238 134 245 116 248C116 220 116 178 116 156" fill="none" stroke="#fff6b8" stroke-width="2.8" stroke-dasharray="5 6" stroke-linecap="round"/>'+
  '<path d="M236 241L247 235V247Z" fill="#fff6b8"/>'+
  '<path d="M116 184L110 195H122Z" fill="#fff6b8"/>',
  'style="opacity:0"');

 // Pure-icon cold thermometer high in the sky (no words, no sentence).
 const therm=K.group('therm',
  '<rect x="314" y="14" width="18" height="46" rx="9" fill="#f3f9fd" fill-opacity=".92" stroke="#3c668a" stroke-width="1.8"/>'+
  '<circle cx="323" cy="60" r="10.5" fill="#f3f9fd" stroke="#3c668a" stroke-width="1.8"/>'+
  '<path d="M326 24h3M326 31h2M326 38h3M326 45h2" stroke="#5e7f99" stroke-width="1.2" stroke-linecap="round"/>'+
  '<circle cx="323" cy="60" r="7" fill="'+K.url(p+'therm')+'"/>'+
  K.group('thermFill','<rect x="319.5" y="24" width="7" height="34" rx="3.5" fill="'+K.url(p+'therm')+'"/>','style="transform-box:fill-box;transform-origin:50% 100%"'),
  'style="opacity:0;transform-box:fill-box;transform-origin:center"');

 // Pure-digit tear-off day calendar (top-right) for norain/low state, echoing beakers.js.
 const calendar=K.group('calendar',
  '<rect x="492" y="15" width="52" height="50" rx="7" fill="#162d3d" opacity=".32" transform="translate(2 3)"/>'+
  '<rect x="492" y="15" width="52" height="50" rx="7" fill="#fff6df" stroke="#9e9278" stroke-width="1.5"/>'+
  '<rect x="492" y="15" width="52" height="12" rx="5" fill="#bf563c"/>'+
  '<path d="M503 13V21M533 13V21" stroke="#4f3930" stroke-width="2.8" stroke-linecap="round"/>'+
  '<text data-art="dayNumber" x="518" y="55" text-anchor="middle" font-size="27" font-family="system-ui,sans-serif" font-weight="800" fill="#243646">1</text>',
  'style="opacity:0;transform-box:fill-box;transform-origin:center"');

 // Brief subtle burst ring where rain was tapped out in norain.
 const rainPop=K.group('rainPop',
  '<ellipse cx="432" cy="112" rx="34" ry="12" fill="none" stroke="#fff6b8" stroke-width="3"/>',
  'style="opacity:0;transform-box:fill-box;transform-origin:center"');

 // Layer order: sea BEFORE riverWater so river estuary glides seamlessly into sea water!
 return defs(p)+sky+skyCold+frost+skyWarm+skyDry+sunBeam+farHills+mountains+land+sea+river+flora+
  cycleArc+vaporBase+vaporExtra+vaporColdGroup(p)+cloudColdDrops(p)+cloudTrail+cloudGroup+
  backTrail+risenLine+rainPop+therm+calendar;
}

// Interactive sun artwork (92x92).
function sunArt(p){
 return '<defs>'+K.radial(p+'orb',[[0,'#fffbe0'],[52,'#ffd45e'],[100,'#f2972e']])+
  K.radial(p+'sGlow',[[0,'#ffe78f',.62],[60,'#ffd263',.22],[100,'#ffd263',0]])+'</defs>'+
  '<circle cx="46" cy="46" r="43" fill="'+K.url(p+'sGlow')+'" data-art="sunGlow"/>'+
  '<g data-art="sunRays" stroke="#ffd86e" stroke-width="3.8" stroke-linecap="round" style="transform-box:fill-box;transform-origin:center">'+
  Array.from({length:12},(_,i)=>'<path d="M46 8v8.5" transform="rotate('+i*30+' 46 46)"/>').join('')+'</g>'+
  '<g data-art="sunCore" style="transform-box:fill-box;transform-origin:center">'+
  '<circle cx="46" cy="46" r="21" fill="'+K.url(p+'orb')+'" stroke="#fff7c9" stroke-width="2"/>'+
  '<circle cx="39" cy="39" r="7" fill="#fffbe2" opacity=".56"/></g>';
}

// Interactive rain curtain artwork (136x98). Two layers so thin shows genuinely fewer drops!
function rainArt(){
 const streak=(x,y,len,w)=>'<path d="M'+x+' '+y+'L'+(x-4)+' '+(y+len)+'" stroke="#c8f2ff" stroke-width="'+w+'" stroke-linecap="round"/>';
 const baseDrops=[[24,8,13,2.2],[54,18,14,2.2],[84,10,13,2.2],[108,22,13,2.2],[38,48,14,2.2],[72,54,14,2.2],[98,60,13,2.2]].map(d=>streak(...d)).join('');
 const extraDrops=[[14,28,12,1.9],[42,22,13,2.3],[68,30,14,2.3],[94,32,12,2],[120,10,12,1.9],[26,64,13,2],[56,70,13,2.2],[84,72,14,2.1],[112,48,12,1.9],[114,74,12,1.8],[60,6,11,1.9]].map(d=>streak(...d)).join('');
 return '<g data-art="rainBase">'+baseDrops+'</g>'+
  '<g data-art="rainHeavy">'+extraDrops+'</g>';
}

// Hero drop artwork (86x86 centered at 0,0 via viewBox -43 -43 86 86).
// Liquid and symbolic vapor layers cross-fade smoothly inside the SAME golden tracking halo!
// Scaling is applied to inner dropHalo/dropLiquid/dropVapor groups so the button hit target never shrinks.
function dropArt(p){
 return '<defs>'+K.radial(p+'dHalo',[[0,'#fffbd4',.95],[50,'#ffe05c',.62],[100,'#ffe05c',0]])+
  K.grad(p+'dFill',[[0,'#c9fbff'],[30,'#4ccaf5'],[75,'#1986cf'],[100,'#0e5c9e']],'x2=".25" y2="1"')+
  K.radial(p+'dVap',[[0,'#ffffff',.94],[56,'#c5f3ff',.56],[100,'#7ed6f5',.12]])+'</defs>'+
  '<g data-art="dropHalo" style="transform-box:fill-box;transform-origin:center">'+
  '<circle r="27" fill="'+K.url(p+'dHalo')+'"/>'+
  '<circle r="20" fill="none" stroke="#fff7bc" stroke-width="2" opacity=".88"/></g>'+
  // Liquid water drop form with expressive friendly eyes & smile.
  '<g data-art="dropLiquid" style="transform-box:fill-box;transform-origin:center">'+
  '<path d="M0 -18C4 -10 13 0 13 8.2C13 15.6 7.2 21 0 21C-7.2 21 -13 15.6 -13 8.2C-13 0 -4 -10 0 -18Z" fill="'+K.url(p+'dFill')+'" stroke="#0d3b66" stroke-width="2.1" stroke-linejoin="round"/>'+
  '<path d="M-6 2C-8 5-8 9-6.5 11.5" fill="none" stroke="#e4fbff" stroke-width="2.6" stroke-linecap="round" opacity=".88"/>'+
  '<circle cx="-4.3" cy="8.5" r="2.1" fill="#0c2c4a"/><circle cx="-4.9" cy="7.8" r=".75" fill="#fff"/>'+
  '<circle cx="4.3" cy="8.5" r="2.1" fill="#0c2c4a"/><circle cx="3.7" cy="7.8" r=".75" fill="#fff"/>'+
  '<path d="M-3.8 13.4Q0 16.5 3.8 13.4" fill="none" stroke="#0c2c4a" stroke-width="1.8" stroke-linecap="round"/>'+
  '</g>'+
  // Symbolic translucent vapor orb form (same hero, changed state!).
  '<g data-art="dropVapor" style="opacity:0;transform-box:fill-box;transform-origin:center">'+
  '<circle r="15.5" fill="'+K.url(p+'dVap')+'" stroke="#eefcff" stroke-width="2.2" stroke-dasharray="4.2 3.2"/>'+
  '<circle cx="-11" cy="11" r="4.2" fill="'+K.url(p+'dVap')+'" opacity=".8"/>'+
  '<circle cx="12" cy="-9" r="3.4" fill="'+K.url(p+'dVap')+'" opacity=".75"/>'+
  '<circle cx="-4" cy="-2" r="1.8" fill="#174c6e" opacity=".78"/>'+
  '<circle cx="4" cy="-2" r="1.8" fill="#174c6e" opacity=".78"/>'+
  '<path d="M-3.5 3Q0 5.8 3.5 3" fill="none" stroke="#174c6e" stroke-width="1.6" stroke-linecap="round" opacity=".78"/>'+
  '</g>';
}

// ---------- Complete state setup (every single piece placed cleanly from scratch)
const STATE_CONF={
 sea:      {sunY:0,  sunOp:1,   rays:1,   beam:.95, rip:.95, cold:0,   frost:0,   warm:0,   dry:0,   vapB:0,   vapE:0,   vapC:0,   cDrops:0, cloud:0,   cX:212, cY:68, cSx:1,   cSy:1,   belly:0,   trail:0,   rain:0,   rB:1,   rH:1,   wet:0,   spl:0,   sSpl:0, rFull:1, rMid:1, cyc:0,   back:0,   risen:0, therm:0,   thY:1,   cal:0,   day:'1', dPt:PT.sea,      dSc:1,   dVap:0, dHalo:1},
 round:    {sunY:0,  sunOp:1,   rays:1,   beam:.9,  rip:.9,  cold:0,   frost:0,   warm:0,   dry:0,   vapB:.92, vapE:.88, vapC:0,   cDrops:0, cloud:1,   cX:432, cY:64, cSx:1,   cSy:1,   belly:.65, trail:.88, rain:.95, rB:.95, rH:.95, wet:.85, spl:.55, sSpl:0, rFull:1, rMid:1, cyc:.54, back:0,   risen:0, therm:0,   thY:1,   cal:0,   day:'1', dPt:PT.sea,      dSc:1,   dVap:0, dHalo:1},
 thin:     {sunY:50, sunOp:.78, rays:.72, beam:.38, rip:.36, cold:0,   frost:0,   warm:.88, dry:0,   vapB:.56, vapE:.14, vapC:0,   cDrops:0, cloud:.58, cX:432, cY:66, cSx:.88, cSy:.62, belly:.2,  trail:.38, rain:.44, rB:.72, rH:.1,  wet:.28, spl:0,   sSpl:0, rFull:1, rMid:1, cyc:.2,  back:0,   risen:0, therm:0,   thY:1,   cal:0,   day:'1', dPt:PT.sea,      dSc:.96, dVap:0, dHalo:.8},
 vapor:    {sunY:0,  sunOp:.92, rays:.9,  beam:.25, rip:.22, cold:.95, frost:.95, warm:0,   dry:0,   vapB:0,   vapE:0,   vapC:.95, cDrops:0, cloud:0,   cX:212, cY:68, cSx:.6,  cSy:.6,  belly:0,   trail:0,   rain:0,   rB:1,   rH:1,   wet:0,   spl:0,   sSpl:0, rFull:1, rMid:1, cyc:0,   back:0,   risen:0, therm:.92, thY:.74, cal:0,   day:'1', dPt:PT.vapor,    dSc:.92, dVap:1, dHalo:.95},
 cloud:    {sunY:0,  sunOp:.9,  rays:.85, beam:0,   rip:0,   cold:.48, frost:.32, warm:0,   dry:0,   vapB:0,   vapE:0,   vapC:0,   cDrops:0, cloud:1,   cX:212, cY:68, cSx:1,   cSy:1,   belly:.35, trail:0,   rain:0,   rB:1,   rH:1,   wet:0,   spl:0,   sSpl:0, rFull:1, rMid:1, cyc:0,   back:0,   risen:0, therm:.85, thY:.32, cal:0,   day:'1', dPt:PT.cloudSea, dSc:.74, dVap:0, dHalo:.88},
 rained:   {sunY:0,  sunOp:.95, rays:.9,  beam:0,   rip:0,   cold:0,   frost:0,   warm:0,   dry:0,   vapB:0,   vapE:0,   vapC:0,   cDrops:0, cloud:.96, cX:432, cY:64, cSx:.9,  cSy:.85, belly:.52, trail:0,   rain:.85, rB:.9,  rH:.55, wet:.95, spl:.6,  sSpl:0, rFull:1, rMid:1, cyc:0,   back:0,   risen:0, therm:0,   thY:1,   cal:0,   day:'1', dPt:PT.rained,   dSc:1,   dVap:0, dHalo:1},
 low:      {sunY:0,  sunOp:1,   rays:1,   beam:.65, rip:.55, cold:0,   frost:0,   warm:0,   dry:.88, vapB:.52, vapE:.22, vapC:0,   cDrops:0, cloud:.7,  cX:238, cY:64, cSx:.78, cSy:.74, belly:.2,  trail:0,   rain:0,   rB:1,   rH:1,   wet:0,   spl:0,   sSpl:0, rFull:0, rMid:0, cyc:0,   back:0,   risen:0, therm:0,   thY:1,   cal:1,   day:'4', dPt:PT.sea,      dSc:1,   dVap:0, dHalo:.95},
 river:    {sunY:0,  sunOp:.96, rays:.92, beam:0,   rip:0,   cold:0,   frost:0,   warm:0,   dry:0,   vapB:0,   vapE:0,   vapC:0,   cDrops:0, cloud:0,   cX:212, cY:68, cSx:1,   cSy:1,   belly:0,   trail:0,   rain:0,   rB:1,   rH:1,   wet:0,   spl:0,   sSpl:0, rFull:1, rMid:1, cyc:0,   back:0,   risen:0, therm:0,   thY:1,   cal:0,   day:'1', dPt:PT.river,    dSc:1,   dVap:0, dHalo:1},
 backtrack:{sunY:0,  sunOp:1,   rays:1,   beam:.85, rip:.95, cold:.45, frost:.25, warm:0,   dry:0,   vapB:.72, vapE:0,   vapC:0,   cDrops:0, cloud:1,   cX:212, cY:68, cSx:1,   cSy:1,   belly:.35, trail:0,   rain:0,   rB:1,   rH:1,   wet:0,   spl:0,   sSpl:0, rFull:1, rMid:1, cyc:0,   back:1,   risen:0, therm:.85, thY:.32, cal:0,   day:'1', dPt:PT.cloudSea, dSc:.78, dVap:0, dHalo:1},
 risen:    {sunY:0,  sunOp:1,   rays:1,   beam:.95, rip:.9,  cold:.28, frost:0,   warm:0,   dry:0,   vapB:.72, vapE:.22, vapC:0,   cDrops:0, cloud:0,   cX:212, cY:68, cSx:1,   cSy:1,   belly:0,   trail:0,   rain:0,   rB:1,   rH:1,   wet:0,   spl:0,   sSpl:0, rFull:1, rMid:1, cyc:0,   back:0,   risen:1, therm:0,   thY:1,   cal:0,   day:'1', dPt:PT.risen,    dSc:.96, dVap:1, dHalo:1}
};

const cloudTf=(x,y,sx=1,sy=1)=>'translate('+x+'px,'+y+'px) scale('+sx+','+sy+')';
const sunTf=dy=>'translateY('+dy+'%)';

function applyState(L,name){
 const c=STATE_CONF[name];
 const sceneEl=L.one('.scScene');if(sceneEl)sceneEl.style.transform='none';
 // Sun (sunY is % of 92px box: 50% = 46px down -> center y 104, beam scaleY (220-104)/(220-58)=0.716)
 const sunEl=L.one('#sun');
 if(sunEl){sunEl.style.transform=sunTf(c.sunY);sunEl.style.opacity=c.sunOp;sunEl.style.visibility='visible'}
 setOp(L,'sunRays',c.rays);setTf(L,'sunRays','scale('+(.85+c.rays*.15)+')');
 setOp(L,'sunGlow',c.sunOp);setTf(L,'sunCore','scale(1)');
 setOp(L,'sunBeam',c.beam);setTf(L,'sunBeam','translateY('+(c.sunY?46:0)+'px) scaleY('+(c.sunY?0.716:1)+')');
 setOp(L,'sunRipple',c.rip);setTf(L,'sunRipple','scale(1)');
 // Sky mood
 setOp(L,'skyCold',c.cold);setOp(L,'frost',c.frost);setOp(L,'skyWarm',c.warm);setOp(L,'skyDry',c.dry);
 // Vapor
 setOp(L,'vaporBase',c.vapB);setTf(L,'vaporBase','translateY(0px)');
 setOp(L,'vaporExtra',c.vapE);setTf(L,'vaporExtra','translateY(0px)');
 setOp(L,'vaporCold',c.vapC);
 VAP_CLUST.forEach((_,i)=>{setTf(L,'vc'+i,'translate(0px,0px) scale(1)');setOp(L,'vc'+i,1)});
 setOp(L,'cloudColdDrops',c.cDrops);setTf(L,'cloudColdDrops','scale(1)');
 // Cloud
 setOp(L,'cloudGroup',c.cloud);setTf(L,'cloudGroup',cloudTf(c.cX,c.cY,c.cSx,c.cSy));
 setOp(L,'cloudBelly',c.belly);setOp(L,'cloudTrail',c.trail);setTf(L,'cloudTrail','translateX(0px)');
 // Rain
 const rainEl=L.one('#rain');
 if(rainEl){rainEl.style.opacity=c.rain;rainEl.style.transform='none';rainEl.style.visibility=c.rain>0?'visible':'hidden'}
 setOp(L,'rainBase',c.rB);setTf(L,'rainBase','translate(0px,0px)');
 setOp(L,'rainHeavy',c.rH);setTf(L,'rainHeavy','translate(0px,0px)');
 setOp(L,'wetSlope',c.wet);setOp(L,'mountainSplash',c.spl);setTf(L,'mountainSplash','scale(1)');
 setOp(L,'seaSplash',c.sSpl);setTf(L,'seaSplash','scale(1)');
 setOp(L,'rainPop',0);setTf(L,'rainPop','scale(.8)');
 // River levels & flow
 setOp(L,'riverWaterFull',c.rFull);setOp(L,'riverWaterMid',c.rMid);setOp(L,'riverWaterLow',1);
 setOp(L,'riverFlow',c.rFull?0.72:0.42);setTf(L,'riverFlow','translateX(0px)');
 setOp(L,'riverSurge',0);
 // Guides (strictly hidden during question states!)
 setOp(L,'cycleArc',c.cyc);
 setOp(L,'cloudRing',c.back);setOp(L,'backLine',c.back);setOp(L,'backSeaRing',c.back);
 [0,1,2].forEach(i=>{setOp(L,'backGlow'+i,c.back);setTf(L,'backGlow'+i,'scale(1)')});
 setOp(L,'risenLine',c.risen);
 // Props
 setOp(L,'therm',c.therm);setTf(L,'thermFill','scaleY('+c.thY+')');
 setOp(L,'calendar',c.cal);setTf(L,'calendar','scale(1)');
 const dayEl=K.find(L,'dayNumber');if(dayEl)dayEl.textContent=c.day;
 // Hero drop button stays ALWAYS unscaled (full 86x86 touch target!); visual scale lives on inner groups!
 const dropEl=L.one('#drop');
 if(dropEl){dropEl.style.transform=dropTf(c.dPt[0],c.dPt[1]);dropEl.style.visibility='visible';dropEl.style.opacity=1}
 setOp(L,'dropLiquid',c.dVap?0:1);setTf(L,'dropLiquid','scale('+c.dSc+')');
 setOp(L,'dropVapor',c.dVap?1:0);setTf(L,'dropVapor','scale('+c.dSc+')');
 setOp(L,'dropHalo',c.dHalo);setTf(L,'dropHalo','scale('+c.dSc+')');
}

// ---------- Movements (STRICTLY one keyframe list per animated element!)
function moveTrip(L){
 const ms=9000;
 const riverPts=sampleSegs(RIVER_SEGS,4);
 const seaPts=sampleSegs([SEA_GLIDE],3);
 const dFrames=[
  [0,{transform:dropTf(PT.sea[0],PT.sea[1])}],
  [.08,{transform:dropTf(PT.sea[0],PT.sea[1]-2)}],
  [.15,{transform:dropTf(118,184)}],
  [.22,{transform:dropTf(154,122)}],
  [.29,{transform:dropTf(PT.cloudSea[0],PT.cloudSea[1])}],
  [.35,{transform:dropTf(PT.cloudSea[0],PT.cloudSea[1])}],
  [.50,{transform:dropTf(PT.cloudLand[0],PT.cloudLand[1])}],
  [.53,{transform:dropTf(442,86)}],
  [.65,{transform:dropTf(PT.spring[0],PT.spring[1])}]
 ];
 riverPts.forEach((pt,i)=>{
  if(i===0)return;
  dFrames.push([.65+.25*(i/(riverPts.length-1)),{transform:dropTf(pt[0],pt[1])}]);
 });
 seaPts.forEach((pt,i)=>{
  if(i===0)return;
  dFrames.push([.90+.08*(i/(seaPts.length-1)),{transform:dropTf(pt[0],pt[1])}]);
 });
 dFrames.push([1,{transform:dropTf(PT.sea[0],PT.sea[1])}]);

 const rainEl=L.one('#rain');
 return {
  before:()=>{if(rainEl)rainEl.style.visibility='visible'},
  play:[
   [L.one('#drop'),timed(dFrames),0,ms],
   key(L,'dropLiquid',timed([[0,{opacity:1,transform:'scale(1)'}],[.08,{opacity:1,transform:'scale(1.06)'}],[.14,{opacity:0,transform:'scale(.9)'}],[.31,{opacity:0,transform:'scale(.74)'}],[.36,{opacity:1,transform:'scale(.74)'}],[.50,{opacity:1,transform:'scale(.74)'}],[.56,{opacity:1,transform:'scale(.92)'}],[.65,{opacity:1,transform:'scale(1)'}],[1,{opacity:1,transform:'scale(1)'}]]),0,ms),
   key(L,'dropVapor',timed([[0,{opacity:0,transform:'scale(1)'}],[.08,{opacity:0,transform:'scale(1)'}],[.14,{opacity:1,transform:'scale(.98)'}],[.31,{opacity:1,transform:'scale(.9)'}],[.36,{opacity:0,transform:'scale(.74)'}],[1,{opacity:0,transform:'scale(1)'}]]),0,ms),
   key(L,'dropHalo',timed([[0,{transform:'scale(1)',opacity:1}],[.07,{transform:'scale(1.22)',opacity:1}],[.25,{transform:'scale(1.08)',opacity:1}],[.36,{transform:'scale(.84)',opacity:.92}],[.50,{transform:'scale(.84)',opacity:.92}],[.66,{transform:'scale(1.18)',opacity:1}],[.91,{transform:'scale(1.22)',opacity:1}],[1,{transform:'scale(1)',opacity:1}]]),0,ms),
   key(L,'sunBeam',timed([[0,{opacity:.95}],[.08,{opacity:1}],[.28,{opacity:.95}],[1,{opacity:.9}]]),0,ms),
   key(L,'sunRipple',timed([[0,{opacity:.95,transform:'scale(1)'}],[.10,{opacity:1,transform:'scale(1.16)'}],[.28,{opacity:.9,transform:'scale(1)'}],[1,{opacity:.9,transform:'scale(1)'}]]),0,ms),
   key(L,'skyCold',timed([[0,{opacity:0}],[.26,{opacity:0}],[.36,{opacity:.55}],[.47,{opacity:.25}],[.60,{opacity:0}],[1,{opacity:0}]]),0,ms),
   key(L,'vaporBase',timed([[0,{opacity:0,transform:'translateY(14px)'}],[.12,{opacity:.85,transform:'translateY(0px)'}],[.38,{opacity:.95,transform:'translateY(-14px)'}],[.78,{opacity:.92,transform:'translateY(0px)'}],[1,{opacity:.92,transform:'translateY(0px)'}]]),0,ms),
   key(L,'vaporExtra',timed([[0,{opacity:0,transform:'translateY(16px)'}],[.16,{opacity:.75,transform:'translateY(0px)'}],[.40,{opacity:.92,transform:'translateY(-12px)'}],[.78,{opacity:.88,transform:'translateY(0px)'}],[1,{opacity:.88,transform:'translateY(0px)'}]]),0,ms),
   key(L,'cloudGroup',timed([[0,{opacity:0,transform:cloudTf(PT.cloudSea[0],PT.cloudSea[1],.45,.45)}],[.28,{opacity:0,transform:cloudTf(PT.cloudSea[0],PT.cloudSea[1],.45,.45)}],[.37,{opacity:1,transform:cloudTf(PT.cloudSea[0],PT.cloudSea[1],1,1)}],[.51,{opacity:1,transform:cloudTf(PT.cloudLand[0],PT.cloudLand[1],1.04,1.02)}],[.66,{opacity:1,transform:cloudTf(PT.cloudLand[0],PT.cloudLand[1],.94,.92)}],[1,{opacity:1,transform:cloudTf(PT.cloudLand[0],PT.cloudLand[1],1,1)}]]),0,ms),
   key(L,'cloudBelly',timed([[0,{opacity:0}],[.36,{opacity:.2}],[.50,{opacity:.82}],[.72,{opacity:.65}],[1,{opacity:.65}]]),0,ms),
   key(L,'cloudTrail',timed([[0,{opacity:0,transform:'translateX(-48px)'}],[.44,{opacity:0,transform:'translateX(-48px)'}],[.62,{opacity:.85,transform:'translateX(0px)'}],[1,{opacity:.88,transform:'translateX(0px)'}]]),0,ms),
   [rainEl,timed([[0,{opacity:0}],[.51,{opacity:0}],[.55,{opacity:.98}],[1,{opacity:.95}]]),0,ms],
   key(L,'rainBase',timed([[0,{opacity:.95,transform:'translate(0px,0px)'}],[.51,{opacity:0,transform:'translate(2px,-6px)'}],[.55,{opacity:.95,transform:'translate(1px,-2px)'}],[.74,{opacity:.95,transform:'translate(-3px,10px)'}],[.77,{opacity:.1,transform:'translate(-4px,12px)'}],[.79,{opacity:.1,transform:'translate(2px,-6px)'}],[.83,{opacity:.95,transform:'translate(1px,-4px)'}],[1,{opacity:.95,transform:'translate(0px,0px)'}]]),0,ms),
   key(L,'rainHeavy',timed([[0,{opacity:.95,transform:'translate(0px,0px)'}],[.51,{opacity:0,transform:'translate(2px,-7px)'}],[.56,{opacity:.95,transform:'translate(1px,-3px)'}],[.66,{opacity:.95,transform:'translate(-2px,6px)'}],[.69,{opacity:.1,transform:'translate(-4px,11px)'}],[.71,{opacity:.1,transform:'translate(2px,-7px)'}],[.76,{opacity:.95,transform:'translate(1px,-4px)'}],[1,{opacity:.95,transform:'translate(0px,0px)'}]]),0,ms),
   key(L,'wetSlope',timed([[0,{opacity:0}],[.54,{opacity:0}],[.66,{opacity:.95}],[1,{opacity:.85}]]),0,ms),
   key(L,'mountainSplash',timed([[0,{opacity:0,transform:'scale(.5)'}],[.63,{opacity:0,transform:'scale(.5)'}],[.66,{opacity:1,transform:'scale(1.18)'}],[.74,{opacity:.5,transform:'scale(1.4)'}],[1,{opacity:.55,transform:'scale(1)'}]]),0,ms),
   key(L,'riverSurge',timed([[0,{opacity:0}],[.65,{opacity:.68}],[.88,{opacity:.62}],[.95,{opacity:0}],[1,{opacity:0}]]),0,ms),
   key(L,'seaSplash',timed([[0,{opacity:0,transform:'scale(.4)'}],[.89,{opacity:0,transform:'scale(.4)'}],[.92,{opacity:1,transform:'scale(1.22)'}],[1,{opacity:0,transform:'scale(1.45)'}]]),0,ms),
   key(L,'cycleArc',timed([[0,{opacity:0}],[.86,{opacity:0}],[1,{opacity:.54}]]),0,ms)
  ]
 };
}

function moveLowsun(L){
 const ms=5000;
 return {
  play:[
   [L.one('#sun'),timed([[0,{transform:sunTf(0),opacity:1}],[.48,{transform:sunTf(48),opacity:.8}],[1,{transform:sunTf(50),opacity:.78}]]),0,ms],
   key(L,'sunRays',timed([[0,{opacity:1,transform:'scale(1)'}],[.5,{opacity:.74,transform:'scale(.84)'}],[1,{opacity:.72,transform:'scale(.84)'}]]),0,ms),
   key(L,'sunBeam',timed([[0,{opacity:.9,transform:'translateY(0px) scaleY(1)'}],[.48,{opacity:.4,transform:'translateY(44px) scaleY(.72)'}],[1,{opacity:.38,transform:'translateY(46px) scaleY(.716)'}]]),0,ms),
   key(L,'sunRipple',timed([[0,{opacity:.9,transform:'scale(1)'}],[.55,{opacity:.4,transform:'scale(.86)'}],[1,{opacity:.36,transform:'scale(.84)'}]]),0,ms),
   key(L,'skyWarm',timed([[0,{opacity:0}],[.55,{opacity:.84}],[1,{opacity:.88}]]),0,ms),
   // Fast cycle early (.00-.24), slow cycle later (.29-1.0), never stops, settles cleanly at 0px!
   key(L,'vaporBase',timed([[0,{opacity:.92,transform:'translateY(0px)'}],[.20,{opacity:.85,transform:'translateY(-22px)'}],[.27,{opacity:.04,transform:'translateY(-26px)'}],[.29,{opacity:.04,transform:'translateY(14px)'}],[.42,{opacity:.68,transform:'translateY(10px)'}],[1,{opacity:.56,transform:'translateY(0px)'}]]),0,ms),
   key(L,'vaporExtra',timed([[0,{opacity:.88,transform:'translateY(0px)'}],[.26,{opacity:.55,transform:'translateY(-18px)'}],[.50,{opacity:.05,transform:'translateY(-24px)'}],[.52,{opacity:.05,transform:'translateY(10px)'}],[.68,{opacity:.24,transform:'translateY(6px)'}],[1,{opacity:.14,transform:'translateY(0px)'}]]),0,ms),
   key(L,'cloudGroup',timed([[0,{opacity:1,transform:cloudTf(PT.cloudLand[0],PT.cloudLand[1],1,1)}],[.45,{opacity:.88,transform:cloudTf(PT.cloudLand[0],PT.cloudLand[1]+1,.96,.84)}],[1,{opacity:.58,transform:cloudTf(PT.cloudLand[0],PT.cloudLand[1]+2,.88,.62)}]]),0,ms),
   key(L,'cloudBelly',timed([[0,{opacity:.65}],[1,{opacity:.2}]]),0,ms),
   key(L,'cloudTrail',timed([[0,{opacity:.88,transform:'translateX(0px)'}],[1,{opacity:.38,transform:'translateX(12px)'}]]),0,ms),
   key(L,'rainBase',timed([[0,{opacity:.95,transform:'translate(0px,0px)'}],[.22,{opacity:.9,transform:'translate(-3px,10px)'}],[.25,{opacity:.12,transform:'translate(-4px,12px)'}],[.27,{opacity:.12,transform:'translate(2px,-6px)'}],[.32,{opacity:.86,transform:'translate(1px,-4px)'}],[1,{opacity:.72,transform:'translate(0px,0px)'}]]),0,ms),
   key(L,'rainHeavy',timed([[0,{opacity:.95,transform:'translate(0px,0px)'}],[.34,{opacity:.48,transform:'translate(-3px,10px)'}],[.38,{opacity:.08,transform:'translate(-4px,12px)'}],[.40,{opacity:.08,transform:'translate(2px,-6px)'}],[.48,{opacity:.28,transform:'translate(1px,-4px)'}],[1,{opacity:.1,transform:'translate(0px,0px)'}]]),0,ms),
   key(L,'wetSlope',timed([[0,{opacity:.85}],[1,{opacity:.28}]]),0,ms),
   key(L,'mountainSplash',timed([[0,{opacity:.55}],[1,{opacity:0}]]),0,ms),
   key(L,'cycleArc',timed([[0,{opacity:.54}],[1,{opacity:.2}]]),0,ms),
   key(L,'dropLiquid',timed([[0,{transform:'scale(1)'}],[1,{transform:'scale(.96)'}]]),0,ms),
   key(L,'dropHalo',timed([[0,{opacity:1,transform:'scale(1)'}],[1,{opacity:.8,transform:'scale(.96)'}]]),0,ms)
  ]
 };
}

function moveCool(L){
 const ms=3800;
 const moves=[
  key(L,'skyCold',timed([[0,{opacity:.95}],[.3,{opacity:1}],[1,{opacity:.48}]]),0,ms),
  key(L,'frost',timed([[0,{opacity:.95}],[.45,{opacity:1}],[1,{opacity:.32}]]),0,ms),
  key(L,'thermFill',timed([[0,{transform:'scaleY(.74)'}],[.28,{transform:'scaleY(.32)'}],[1,{transform:'scaleY(.32)'}]]),0,ms),
  key(L,'vaporCold',timed([[0,{opacity:.95}],[.56,{opacity:.88}],[.74,{opacity:0}],[1,{opacity:0}]]),0,ms),
  key(L,'cloudColdDrops',timed([[0,{opacity:0,transform:'scale(1.18)'}],[.34,{opacity:0,transform:'scale(1.18)'}],[.56,{opacity:1,transform:'scale(1)'}],[.78,{opacity:1,transform:'scale(.88)'}],[.95,{opacity:0,transform:'scale(.75)'}],[1,{opacity:0,transform:'scale(.75)'}]]),0,ms),
  key(L,'cloudGroup',timed([[0,{opacity:0,transform:cloudTf(PT.cloudSea[0],PT.cloudSea[1],.55,.55)}],[.52,{opacity:0,transform:cloudTf(PT.cloudSea[0],PT.cloudSea[1],.62,.6)}],[.76,{opacity:.96,transform:cloudTf(PT.cloudSea[0],PT.cloudSea[1],1.06,1.06)}],[1,{opacity:1,transform:cloudTf(PT.cloudSea[0],PT.cloudSea[1],1,1)}]]),0,ms),
  key(L,'cloudBelly',timed([[0,{opacity:0}],[.68,{opacity:0}],[1,{opacity:.35}]]),0,ms),
  [L.one('#drop'),timed([[0,{transform:dropTf(PT.vapor[0],PT.vapor[1])}],[1,{transform:dropTf(PT.cloudSea[0],PT.cloudSea[1])}]]),0,ms],
  key(L,'dropVapor',timed([[0,{opacity:1,transform:'scale(.92)'}],[.44,{opacity:1,transform:'scale(.88)'}],[.58,{opacity:0,transform:'scale(.74)'}],[1,{opacity:0,transform:'scale(.74)'}]]),0,ms),
  key(L,'dropLiquid',timed([[0,{opacity:0,transform:'scale(.84)'}],[.44,{opacity:0,transform:'scale(.84)'}],[.58,{opacity:1,transform:'scale(.78)'}],[1,{opacity:1,transform:'scale(.74)'}]]),0,ms),
  key(L,'dropHalo',timed([[0,{transform:'scale(.95)'}],[.58,{transform:'scale(1.06)'}],[1,{transform:'scale(.88)'}]]),0,ms),
  key(L,'sunBeam',timed([[0,{opacity:.25}],[.4,{opacity:0}],[1,{opacity:0}]]),0,ms),
  key(L,'sunRipple',timed([[0,{opacity:.22}],[.4,{opacity:0}],[1,{opacity:0}]]),0,ms)
 ];
 VAP_CLUST.forEach(([dx,dy],i)=>{
  const tx=-dx*.62,ty=-dy*.62;
  moves.push(key(L,'vc'+i,timed([[0,{transform:'translate(0px,0px) scale(1)'}],[.24,{transform:'translate(0px,-3px) scale(1)'}],[.62,{transform:'translate('+tx.toFixed(1)+'px,'+ty.toFixed(1)+'px) scale(.78)'}],[1,{transform:'translate('+tx.toFixed(1)+'px,'+ty.toFixed(1)+'px) scale(.6)'}]]),0,ms));
 });
 return {play:moves};
}

function moveRain(L){
 const ms=4400;
 const riverToRained=sampleSegs(RIVER_SEGS.slice(0,3),4);
 const dFrames=[
  [0,{transform:dropTf(PT.cloudSea[0],PT.cloudSea[1])}],
  [.34,{transform:dropTf(PT.cloudLand[0],PT.cloudLand[1])}],
  [.40,{transform:dropTf(444,92)}],
  [.64,{transform:dropTf(PT.spring[0],PT.spring[1])}]
 ];
 riverToRained.forEach((pt,i)=>{
  if(i===0)return;
  dFrames.push([.64+.36*(i/(riverToRained.length-1)),{transform:dropTf(pt[0],pt[1])}]);
 });
 dFrames.push([1,{transform:dropTf(PT.rained[0],PT.rained[1])}]);
 const rainEl=L.one('#rain');
 return {
  before:()=>{if(rainEl)rainEl.style.visibility='visible'},
  play:[
   key(L,'cloudGroup',timed([[0,{opacity:1,transform:cloudTf(PT.cloudSea[0],PT.cloudSea[1],1,1)}],[.34,{opacity:1,transform:cloudTf(PT.cloudLand[0],PT.cloudLand[1],1.06,1.04)}],[.72,{opacity:.96,transform:cloudTf(PT.cloudLand[0],PT.cloudLand[1],.9,.85)}],[1,{opacity:.96,transform:cloudTf(PT.cloudLand[0],PT.cloudLand[1],.9,.85)}]]),0,ms),
   key(L,'cloudBelly',timed([[0,{opacity:.35}],[.32,{opacity:.88}],[.78,{opacity:.52}],[1,{opacity:.52}]]),0,ms),
   key(L,'skyCold',timed([[0,{opacity:.48}],[.34,{opacity:.2}],[1,{opacity:0}]]),0,ms),
   key(L,'frost',timed([[0,{opacity:.32}],[.25,{opacity:0}],[1,{opacity:0}]]),0,ms),
   key(L,'therm',timed([[0,{opacity:.85}],[.32,{opacity:0}],[1,{opacity:0}]]),0,ms),
   [rainEl,timed([[0,{opacity:0}],[.33,{opacity:0}],[.40,{opacity:.96}],[1,{opacity:.85}]]),0,ms],
   key(L,'rainBase',timed([[0,{opacity:.95,transform:'translate(2px,-8px)'}],[.62,{opacity:.95,transform:'translate(-4px,10px)'}],[.66,{opacity:.15,transform:'translate(-5px,12px)'}],[.69,{opacity:.15,transform:'translate(2px,-6px)'}],[.75,{opacity:.9,transform:'translate(1px,-4px)'}],[1,{opacity:.9,transform:'translate(0px,0px)'}]]),0,ms),
   key(L,'rainHeavy',timed([[0,{opacity:.9,transform:'translate(2px,-10px)'}],[.68,{opacity:.72,transform:'translate(-5px,12px)'}],[.72,{opacity:.1,transform:'translate(2px,-6px)'}],[.80,{opacity:.55,transform:'translate(1px,-3px)'}],[1,{opacity:.55,transform:'translate(0px,0px)'}]]),0,ms),
   key(L,'wetSlope',timed([[0,{opacity:0}],[.42,{opacity:0}],[.66,{opacity:1}],[1,{opacity:.95}]]),0,ms),
   key(L,'mountainSplash',timed([[0,{opacity:0,transform:'scale(.4)'}],[.61,{opacity:0,transform:'scale(.4)'}],[.65,{opacity:1,transform:'scale(1.25)'}],[.8,{opacity:.55,transform:'scale(1.3)'}],[1,{opacity:.6,transform:'scale(1)'}]]),0,ms),
   key(L,'riverSurge',timed([[0,{opacity:0}],[.64,{opacity:.7}],[.95,{opacity:.45}],[1,{opacity:0}]]),0,ms),
   [L.one('#drop'),timed(dFrames),0,ms],
   key(L,'dropLiquid',timed([[0,{transform:'scale(.74)'}],[.34,{transform:'scale(.74)'}],[.44,{transform:'scale(.92)'}],[.64,{transform:'scale(1)'}],[1,{transform:'scale(1)'}]]),0,ms),
   key(L,'dropHalo',timed([[0,{transform:'scale(.88)'}],[.64,{transform:'scale(1.2)'}],[1,{transform:'scale(1)'}]]),0,ms)
  ]
 };
}

function moveNorain(L){
 const ms=4600;
 const rainEl=L.one('#rain');
 return {
  before:()=>{if(rainEl)rainEl.style.visibility='visible';const d=K.find(L,'dayNumber');if(d)d.textContent='1'},
  play:[
   [rainEl,timed([[0,{opacity:.95,transform:'translateY(0%)'}],[.14,{opacity:0,transform:'translateY(-10%)'}],[1,{opacity:0,transform:'translateY(-10%)'}]]),0,ms],
   key(L,'rainPop',timed([[0,{opacity:0,transform:'scale(.6)'}],[.04,{opacity:.95,transform:'scale(1.06)'}],[.15,{opacity:0,transform:'scale(1.35)'}],[1,{opacity:0,transform:'scale(1.35)'}]]),0,ms),
   key(L,'cloudGroup',timed([[0,{opacity:1,transform:cloudTf(PT.cloudLand[0],PT.cloudLand[1],1,1)}],[.45,{opacity:.84,transform:cloudTf(334,64,.86,.84)}],[1,{opacity:.7,transform:cloudTf(238,64,.78,.74)}]]),0,ms),
   key(L,'cloudBelly',timed([[0,{opacity:.65}],[.5,{opacity:.2}],[1,{opacity:.2}]]),0,ms),
   key(L,'cloudTrail',timed([[0,{opacity:.88}],[.28,{opacity:0}],[1,{opacity:0}]]),0,ms),
   key(L,'vaporExtra',timed([[0,{opacity:.88}],[.4,{opacity:.28}],[1,{opacity:.22}]]),0,ms),
   key(L,'vaporBase',timed([[0,{opacity:.92}],[1,{opacity:.52}]]),0,ms),
   key(L,'cycleArc',timed([[0,{opacity:.54}],[.22,{opacity:0}],[1,{opacity:0}]]),0,ms),
   key(L,'wetSlope',timed([[0,{opacity:.85}],[.4,{opacity:0}],[1,{opacity:0}]]),0,ms),
   key(L,'mountainSplash',timed([[0,{opacity:.55}],[.18,{opacity:0}],[1,{opacity:0}]]),0,ms),
   key(L,'riverWaterFull',timed([[0,{opacity:1}],[.22,{opacity:1}],[.50,{opacity:0}],[1,{opacity:0}]]),0,ms),
   key(L,'riverWaterMid',timed([[0,{opacity:1}],[.48,{opacity:1}],[.84,{opacity:0}],[1,{opacity:0}]]),0,ms),
   key(L,'riverFlow',timed([[0,{opacity:.72}],[1,{opacity:.42}]]),0,ms),
   key(L,'skyDry',timed([[0,{opacity:0}],[.25,{opacity:.2}],[1,{opacity:.88}]]),0,ms),
   key(L,'sunBeam',timed([[0,{opacity:.9}],[1,{opacity:.65}]]),0,ms),
   key(L,'sunRipple',timed([[0,{opacity:.9}],[1,{opacity:.55}]]),0,ms),
   key(L,'calendar',timed([[0,{opacity:0,transform:'scale(.7)'}],[.12,{opacity:1,transform:'scale(1.06)'}],[.18,{opacity:1,transform:'scale(1)'}],[.38,{opacity:1,transform:'scale(.92)'}],[.42,{opacity:1,transform:'scale(1.12)'}],[.46,{opacity:1,transform:'scale(1)'}],[.61,{opacity:1,transform:'scale(.92)'}],[.65,{opacity:1,transform:'scale(1.12)'}],[.69,{opacity:1,transform:'scale(1)'}],[.84,{opacity:1,transform:'scale(.92)'}],[.88,{opacity:1,transform:'scale(1.12)'}],[.92,{opacity:1,transform:'scale(1)'}],[1,{opacity:1,transform:'scale(1)'}]]),0,ms)
  ],
  cues:[
   [1820,()=>{const d=K.find(L,'dayNumber');if(d)d.textContent='2'}],
   [2880,()=>{const d=K.find(L,'dayNumber');if(d)d.textContent='3'}],
   [3940,()=>{const d=K.find(L,'dayNumber');if(d)d.textContent='4'}]
  ]
 };
}

function moveBack(L){
 const ms=3600;
 return {
  play:[
   key(L,'dropHalo',timed([[0,{transform:'scale(.88)'}],[.22,{transform:'scale(1.2)'}],[.5,{transform:'scale(1.05)'}],[1,{transform:'scale(1)'}]]),0,ms),
   key(L,'cloudRing',timed([[0,{opacity:0,transform:'scale(.94)'}],[.18,{opacity:1,transform:'scale(1.04)'}],[.36,{opacity:1,transform:'scale(1)'}],[1,{opacity:1,transform:'scale(1)'}]]),0,ms),
   key(L,'backLine',timed([[0,{opacity:0}],[.26,{opacity:0}],[.62,{opacity:1}],[1,{opacity:1}]]),0,ms),
   key(L,'backGlow0',timed([[0,{opacity:0,transform:'scale(.6)'}],[.26,{opacity:0,transform:'scale(.6)'}],[.38,{opacity:1,transform:'scale(1.14)'}],[1,{opacity:1,transform:'scale(1)'}]]),0,ms),
   key(L,'backGlow1',timed([[0,{opacity:0,transform:'scale(.6)'}],[.44,{opacity:0,transform:'scale(.6)'}],[.56,{opacity:1,transform:'scale(1.14)'}],[1,{opacity:1,transform:'scale(1)'}]]),0,ms),
   key(L,'backGlow2',timed([[0,{opacity:0,transform:'scale(.6)'}],[.60,{opacity:0,transform:'scale(.6)'}],[.72,{opacity:1,transform:'scale(1.14)'}],[1,{opacity:1,transform:'scale(1)'}]]),0,ms),
   key(L,'vaporBase',timed([[0,{opacity:0,transform:'translateY(-8px)'}],[.46,{opacity:0,transform:'translateY(-8px)'}],[.78,{opacity:.72,transform:'translateY(0px)'}],[1,{opacity:.72,transform:'translateY(0px)'}]]),0,ms),
   key(L,'backSeaRing',timed([[0,{opacity:0,transform:'scale(.65)'}],[.70,{opacity:0,transform:'scale(.65)'}],[.84,{opacity:1,transform:'scale(1.12)'}],[1,{opacity:1,transform:'scale(1)'}]]),0,ms),
   key(L,'sunBeam',timed([[0,{opacity:0}],[.68,{opacity:0}],[.92,{opacity:.85}],[1,{opacity:.85}]]),0,ms),
   key(L,'sunRipple',timed([[0,{opacity:0}],[.68,{opacity:0}],[.92,{opacity:.95}],[1,{opacity:.95}]]),0,ms)
  ]
 };
}

function moveHome(L){
 const ms=4200;
 const toSea=sampleSegs([RIVER_SEGS[2],RIVER_SEGS[3],SEA_GLIDE],4);
 const dFrames=[[0,{transform:dropTf(PT.river[0],PT.river[1])}]];
 toSea.forEach((pt,i)=>{
  if(i===0)return;
  dFrames.push([.48*(i/(toSea.length-1)),{transform:dropTf(pt[0],pt[1])}]);
 });
 dFrames.push([.58,{transform:dropTf(PT.sea[0]+4,PT.sea[1])}]);
 dFrames.push([.76,{transform:dropTf(PT.risen[0],184)}]);
 dFrames.push([.96,{transform:dropTf(PT.risen[0],PT.risen[1])}]);
 dFrames.push([1,{transform:dropTf(PT.risen[0],PT.risen[1])}]);
 return {
  play:[
   [L.one('#drop'),timed(dFrames),0,ms],
   key(L,'dropLiquid',timed([[0,{opacity:1,transform:'scale(1)'}],[.56,{opacity:1,transform:'scale(1)'}],[.68,{opacity:0,transform:'scale(.96)'}],[1,{opacity:0,transform:'scale(.96)'}]]),0,ms),
   key(L,'dropVapor',timed([[0,{opacity:0,transform:'scale(.96)'}],[.56,{opacity:0,transform:'scale(.96)'}],[.68,{opacity:1,transform:'scale(.96)'}],[1,{opacity:1,transform:'scale(.96)'}]]),0,ms),
   key(L,'dropHalo',timed([[0,{transform:'scale(1)'}],[.48,{transform:'scale(1.22)'}],[.68,{transform:'scale(1.12)'}],[1,{transform:'scale(1)'}]]),0,ms),
   key(L,'riverSurge',timed([[0,{opacity:.55}],[.36,{opacity:.55}],[.52,{opacity:0}],[1,{opacity:0}]]),0,ms),
   key(L,'seaSplash',timed([[0,{opacity:0,transform:'scale(.4)'}],[.32,{opacity:0,transform:'scale(.4)'}],[.38,{opacity:1,transform:'scale(1.2)'}],[.52,{opacity:0,transform:'scale(1.45)'}],[1,{opacity:0,transform:'scale(1.45)'}]]),0,ms),
   key(L,'sunBeam',timed([[0,{opacity:0}],[.44,{opacity:0}],[.60,{opacity:.95}],[1,{opacity:.95}]]),0,ms),
   key(L,'sunRipple',timed([[0,{opacity:0}],[.44,{opacity:0}],[.60,{opacity:.9}],[1,{opacity:.9}]]),0,ms),
   key(L,'vaporBase',timed([[0,{opacity:0,transform:'translateY(14px)'}],[.58,{opacity:0,transform:'translateY(14px)'}],[.84,{opacity:.72,transform:'translateY(0px)'}],[1,{opacity:.72,transform:'translateY(0px)'}]]),0,ms),
   key(L,'vaporExtra',timed([[0,{opacity:0}],[.66,{opacity:0}],[.95,{opacity:.22}],[1,{opacity:.22}]]),0,ms),
   key(L,'skyCold',timed([[0,{opacity:0}],[.65,{opacity:0}],[1,{opacity:.28}]]),0,ms),
   key(L,'risenLine',timed([[0,{opacity:0}],[.46,{opacity:0}],[.94,{opacity:1}],[1,{opacity:1}]]),0,ms)
  ]
 };
}

function mkMove(from,to,ms,builder){
 return {
  from,to,ms,
  play:L=>builder(L).play,
  before:L=>builder(L).before?.(),
  cues:L=>builder(L).cues||[]
 };
}

scene('water-cycle',{
 set:{},
 things:['drop','sun','rain'],
 draw:L=>L.full('<g stroke="none">'+landscape(P)+'</g>')+
  L.piece('sun',svgWrap('0 0 92 92',sunArt(P+'s-')),[HOME_SUN.x,HOME_SUN.y,HOME_SUN.w,HOME_SUN.h],{tap:'The sun',also:'disabled'})+
  L.piece('rain',svgWrap('0 0 136 98',rainArt()),[HOME_RAIN.x,HOME_RAIN.y,HOME_RAIN.w,HOME_RAIN.h],{tap:'The rain',also:'disabled'})+
  L.piece('drop',svgWrap('-43 -43 86 86',dropArt(P+'d-')),[HOME_DROP.x,HOME_DROP.y-HOME_DROP.h/2,HOME_DROP.w,HOME_DROP.h],{tap:'The drop',also:'disabled'}),
 states:Object.fromEntries(Object.keys(STATE_CONF).map(k=>[k,L=>applyState(L,k)])),
 moves:{
  trip:  mkMove('sea','round',9000,moveTrip),
  lowsun:mkMove('round','thin',5000,moveLowsun),
  cool:  mkMove('vapor','cloud',3800,moveCool),
  rain:  mkMove('cloud','rained',4400,moveRain),
  norain:mkMove('round','low',4600,moveNorain),
  back:  mkMove('cloud','backtrack',3600,moveBack),
  home:  mkMove('river','risen',4200,moveHome)
 },
 // Home screen card: complete calm water-cycle picture matching round state.
 cover:()=>{
  const p=P+'c-';
  return svgWrap('0 0 560 300',
   landscape(p)
    .replace('data-art="sunBeam" style="opacity:0;','data-art="sunBeam" style="opacity:.9;')
    .replace('data-art="sunRipple" style="opacity:0;','data-art="sunRipple" style="opacity:.9;')
    .replace('data-art="vaporBase" style="opacity:0;','data-art="vaporBase" style="opacity:.92;')
    .replace('data-art="vaporExtra" style="opacity:0;','data-art="vaporExtra" style="opacity:.86;')
    .replace('data-art="cloudTrail" style="opacity:0;','data-art="cloudTrail" style="opacity:.86;')
    .replace('data-art="cloudGroup" style="opacity:0;transform-box:fill-box;transform-origin:center"','data-art="cloudGroup" transform="translate(432 64)" style="opacity:1"')
    .replace('data-art="cloudBelly" style="opacity:0"','data-art="cloudBelly" style="opacity:.6"')
    .replace('data-art="wetSlope" style="opacity:0"','data-art="wetSlope" style="opacity:.85"')
    .replace('data-art="cycleArc" style="opacity:0"','data-art="cycleArc" style="opacity:.54"')+
   '<g transform="translate('+(HOME_SUN.x-HOME_SUN.w/2)+' '+HOME_SUN.y+')">'+sunArt(p+'s-')+'</g>'+
   '<g transform="translate('+(HOME_RAIN.x-HOME_RAIN.w/2)+' '+HOME_RAIN.y+')">'+rainArt()+'</g>'+
   '<g transform="translate('+HOME_DROP.x+' '+HOME_DROP.y+')">'+dropArt(p+'d-')+'</g>');
 }
});
