// Cloud watch scene: wide sky over an Egyptian pitch with fixed and moving reference marks.
// Teaches S8-2 (M83, M85 · A50-52):
//   - Compare a cloud with something that stands still (tower, palm, flagpole, pitch).
//   - A moving car cannot show cloud direction.
//   - Compass finds West (left) and East (right); 15-minute snapshots reveal movement.
//   - Rain clouds move from west over the pitch and bring rain.
//   - Neutral question states: `above` hides the 3rd cloud; `choose` leaves flagpole & bird unlit.
// All helpers stay local to this file; no sentences, no right answers, no network calls, no endless timers.
;(function(){
const K=scienceKit,P='cloud-watch-';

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

const MARKS=new Set(['tower','palm','flagpole','pitch','none','car']);
function normSet(raw){
 const s=raw||{};
 const mark=MARKS.has(s.mark)?s.mark:'tower';
 const cloud=s.cloud==='rain'?'rain':'white';
 const minsRaw=Number(s.minutes);
 const minutes=Number.isFinite(minsRaw)&&minsRaw>0?Math.min(120,Math.round(minsRaw)):15;
 return {mark,cloud,minutes};
}

function defs(p){
 return '<defs>'+
  '<clipPath id="'+p+'stage"><rect x="0" y="0" width="560" height="300"/></clipPath>'+
  '<linearGradient id="'+p+'skyDayFill" x1="0" y1="0" x2="0" y2="1">'+
   '<stop offset="0%" stop-color="#4fa3e3"/><stop offset="58%" stop-color="#9ad0f5"/><stop offset="100%" stop-color="#e3f2fd"/>'+
  '</linearGradient>'+
  '<linearGradient id="'+p+'skyRainFill" x1="0" y1="0" x2="0" y2="1">'+
   '<stop offset="0%" stop-color="#4e6278"/><stop offset="60%" stop-color="#7c92a8"/><stop offset="100%" stop-color="#b5c6d6"/>'+
  '</linearGradient>'+
  '<linearGradient id="'+p+'grassFill" x1="0" y1="0" x2="0" y2="1">'+
   '<stop offset="0%" stop-color="#5da844"/><stop offset="100%" stop-color="#3f7d2c"/>'+
  '</linearGradient>'+
  '<linearGradient id="'+p+'cloudWhiteFill" x1="0" y1="0" x2="0" y2="1">'+
   '<stop offset="0%" stop-color="#ffffff"/><stop offset="72%" stop-color="#f1f5f9"/><stop offset="100%" stop-color="#cbd5e1"/>'+
  '</linearGradient>'+
  '<linearGradient id="'+p+'cloudRainFill" x1="0" y1="0" x2="0" y2="1">'+
   '<stop offset="0%" stop-color="#7c8ea3"/><stop offset="55%" stop-color="#53667c"/><stop offset="100%" stop-color="#334155"/>'+
  '</linearGradient>'+
  '<linearGradient id="'+p+'brassFill" x1="0" y1="0" x2="1" y2="1">'+
   '<stop offset="0%" stop-color="#f6d379"/><stop offset="50%" stop-color="#c9932c"/><stop offset="100%" stop-color="#8c5f14"/>'+
  '</linearGradient>'+
  '<linearGradient id="'+p+'stripBgFill" x1="0" y1="0" x2="0" y2="1">'+
   '<stop offset="0%" stop-color="#f8fafc"/><stop offset="100%" stop-color="#e2e8f0"/>'+
  '</linearGradient>'+
  '<radialGradient id="'+p+'sunGlowFill" cx="50%" cy="50%" r="50%">'+
   '<stop offset="0%" stop-color="#fde047" stop-opacity=".85"/><stop offset="60%" stop-color="#fef08a" stop-opacity=".28"/><stop offset="100%" stop-color="#fef08a" stop-opacity="0"/>'+
  '</radialGradient>'+
  '<clipPath id="'+p+'f0Clip"><rect x="14" y="34" width="168" height="236" rx="12"/></clipPath>'+
  '<clipPath id="'+p+'f1Clip"><rect x="196" y="34" width="168" height="236" rx="12"/></clipPath>'+
  '<clipPath id="'+p+'f2Clip"><rect x="378" y="34" width="168" height="236" rx="12"/></clipPath>'+
 '</defs>';
}

// Reusable cloud shape centered at (0,0), approx 132 x 58.
function cloudArt(p,isRain,scale){
 const sc=scale||1;
 const fill=isRain?'url(#'+p+'cloudRainFill)':'url(#'+p+'cloudWhiteFill)';
 const edge=isRain?'#263447':'#94a3b8';
 const under=isRain?'#1e293b':'#cbd5e1';
 return '<g transform="scale('+sc+')">'+
  '<path d="M-48 16 C-62 16 -68 4 -60 -6 C-56 -12 -46 -13 -38 -11 C-34 -28 -14 -36 4 -29 C14 -36 34 -31 38 -15 C52 -16 64 -5 60 8 C58 14 50 16 42 16 Z" fill="'+fill+'" stroke="'+edge+'" stroke-width="1.8" stroke-linejoin="round"/>'+
  '<path d="M-46 14 C-18 17 20 17 44 14" fill="none" stroke="'+under+'" stroke-width="2.6" stroke-linecap="round" opacity=".65"/>'+
  (isRain?'<path d="M-34 2 C-16 -3 16 -3 36 2" fill="none" stroke="#94a3b8" stroke-width="1.6" stroke-linecap="round" opacity=".45"/>':
   '<path d="M-28 -14 C-18 -23 2 -25 14 -18" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round" opacity=".85"/>')+
 '</g>';
}

function cloudGhostArt(scale){
 const sc=scale||1;
 return '<g transform="scale('+sc+')">'+
  '<path d="M-48 16 C-62 16 -68 4 -60 -6 C-56 -12 -46 -13 -38 -11 C-34 -28 -14 -36 4 -29 C14 -36 34 -31 38 -15 C52 -16 64 -5 60 8 C58 14 50 16 42 16 Z" fill="#ffffff" fill-opacity=".22" stroke="#475569" stroke-width="2" stroke-dasharray="5 4" stroke-linejoin="round"/>'+
 '</g>';
}

function rainStreaksArt(x0,y0,w,h,count){
 let out='';
 for(let i=0;i<count;i++){
  const rx=x0+(i+0.5)*(w/count);
  const ry=y0+(i%3)*12;
  const len=18+(i%2)*8;
  out+='<line x1="'+rx.toFixed(1)+'" y1="'+ry.toFixed(1)+'" x2="'+(rx-5).toFixed(1)+'" y2="'+(ry+len).toFixed(1)+'" stroke="#38bdf8" stroke-width="2.2" stroke-linecap="round" opacity=".85"/>';
  if(ry+len+26<y0+h){
   const ry2=ry+len+16;
   out+='<line x1="'+(rx-4).toFixed(1)+'" y1="'+ry2.toFixed(1)+'" x2="'+(rx-9).toFixed(1)+'" y2="'+(ry2+len).toFixed(1)+'" stroke="#7dd3fc" stroke-width="1.9" stroke-linecap="round" opacity=".75"/>';
  }
 }
 return out;
}

// Landmark artwork centered at (x, baseY).
function towerArt(x,baseY,scale){
 const sc=scale||1;
 return '<g transform="translate('+x+','+baseY+') scale('+sc+')">'+
  '<rect x="-18" y="-8" width="36" height="9" rx="2" fill="#94a3b8" stroke="#475569" stroke-width="1.3"/>'+
  '<path d="M-13 -8 L-8 -92 L8 -92 L13 -8 Z" fill="#e2e8f0" stroke="#475569" stroke-width="1.6" stroke-linejoin="round"/>'+
  '<path d="M-11 -26 L11 -26 M-10 -46 L10 -46 M-9 -66 L9 -66 M-8 -84 L8 -84" stroke="#64748b" stroke-width="1.4"/>'+
  '<path d="M-11 -26 L10 -46 M11 -26 L-10 -46 M-10 -46 L9 -66 M10 -46 L-9 -66 M-9 -66 L8 -84 M9 -66 L-8 -84" stroke="#94a3b8" stroke-width="1.2"/>'+
  '<rect x="-15" y="-104" width="30" height="12" rx="4" fill="#dc2626" stroke="#7f1d1d" stroke-width="1.5"/>'+
  '<rect x="-11" y="-101" width="22" height="5" rx="2" fill="#fef3c7"/>'+
  '<path d="M-7 -104 L0 -122 L7 -104 Z" fill="#cbd5e1" stroke="#475569" stroke-width="1.4"/>'+
  '<line x1="0" y1="-122" x2="0" y2="-134" stroke="#334155" stroke-width="2" stroke-linecap="round"/>'+
  '<circle cx="0" cy="-135" r="2.6" fill="#ef4444"/>'+
 '</g>';
}

function palmArt(x,baseY,scale){
 const sc=scale||1;
 return '<g transform="translate('+x+','+baseY+') scale('+sc+')">'+
  '<ellipse cx="0" cy="0" rx="18" ry="4.5" fill="#2f6120" opacity=".45"/>'+
  '<path d="M-6 0 Q-3 -44 2 -86 L10 -86 Q5 -44 8 0 Z" fill="#9a6b3e" stroke="#5c3d1e" stroke-width="1.5"/>'+
  '<path d="M-4 -18 L6 -18 M-3 -34 L7 -34 M-1 -50 L8 -50 M0 -66 L9 -66" stroke="#6f4a26" stroke-width="1.6"/>'+
  '<g transform="translate(6,-88)">'+
   '<path d="M0 0 Q-26 -24 -46 -6 Q-24 -8 0 4 Z" fill="#2f8539" stroke="#1e5c25" stroke-width="1.3"/>'+
   '<path d="M0 0 Q-30 -6 -44 16 Q-22 6 0 5 Z" fill="#3a9d44" stroke="#1e5c25" stroke-width="1.3"/>'+
   '<path d="M0 0 Q-12 -32 -22 -42 Q-6 -26 2 -2 Z" fill="#46b14f" stroke="#1e5c25" stroke-width="1.3"/>'+
   '<path d="M0 0 Q14 -32 28 -38 Q12 -22 2 -2 Z" fill="#46b14f" stroke="#1e5c25" stroke-width="1.3"/>'+
   '<path d="M0 0 Q28 -22 46 -4 Q24 -6 2 4 Z" fill="#2f8539" stroke="#1e5c25" stroke-width="1.3"/>'+
   '<path d="M0 0 Q28 -4 42 18 Q20 6 2 5 Z" fill="#3a9d44" stroke="#1e5c25" stroke-width="1.3"/>'+
   '<circle cx="-4" cy="4" r="3.4" fill="#b45309"/><circle cx="4" cy="5" r="3.4" fill="#92400e"/>'+
  '</g>'+
 '</g>';
}

function flagpoleArt(x,baseY,scale){
 const sc=scale||1;
 return '<g transform="translate('+x+','+baseY+') scale('+sc+')">'+
  '<ellipse cx="0" cy="0" rx="15" ry="4" fill="#2f6120" opacity=".4"/>'+
  '<rect x="-10" y="-8" width="20" height="8" rx="2" fill="#cbd5e1" stroke="#475569" stroke-width="1.4"/>'+
  '<rect x="-2.4" y="-114" width="4.8" height="106" fill="#f8fafc" stroke="#475569" stroke-width="1.4"/>'+
  '<circle cx="0" cy="-116" r="4.2" fill="#f59e0b" stroke="#92400e" stroke-width="1.3"/>'+
  '<path d="M2.4 -110 C16 -114 26 -104 42 -109 L42 -84 C26 -80 16 -90 2.4 -86 Z" fill="#2563eb" stroke="#1e3a8a" stroke-width="1.4" stroke-linejoin="round"/>'+
  '<path d="M2.4 -98 C16 -102 26 -92 42 -97" fill="none" stroke="#fde047" stroke-width="3.2"/>'+
 '</g>';
}

function pitchGoalsArt(cx,baseY,scale){
 const sc=scale||1;
 return '<g transform="translate('+cx+','+baseY+') scale('+sc+')">'+
  '<rect x="-82" y="-16" width="164" height="22" rx="4" fill="#4b9636" stroke="#ffffff" stroke-width="1.8" opacity=".9"/>'+
  '<line x1="0" y1="-16" x2="0" y2="6" stroke="#ffffff" stroke-width="1.6"/>'+
  '<ellipse cx="0" cy="-5" rx="14" ry="7" fill="none" stroke="#ffffff" stroke-width="1.6"/>'+
  '<path d="M-82 -12 L-82 -34 L-66 -34 L-66 -12" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linejoin="round"/>'+
  '<path d="M82 -12 L82 -34 L66 -34 L66 -12" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linejoin="round"/>'+
 '</g>';
}

function carArt(x,baseY,scale,ghost){
 const sc=scale||1;
 if(ghost){
  return '<g transform="translate('+x+','+baseY+') scale('+sc+')">'+
   '<path d="M-28 0 L-28 -14 L-16 -24 L14 -24 L24 -14 L30 -12 L30 0 Z" fill="#ffffff" fill-opacity=".2" stroke="#475569" stroke-width="1.8" stroke-dasharray="4 3"/>'+
  '</g>';
 }
 return '<g transform="translate('+x+','+baseY+') scale('+sc+')">'+
  '<path d="M-28 -4 L-28 -16 L-15 -26 L13 -26 L23 -16 L30 -13 L30 -4 Z" fill="#e11d48" stroke="#881337" stroke-width="1.6" stroke-linejoin="round"/>'+
  '<path d="M-13 -23 L-2 -23 L-2 -15 L-20 -15 Z" fill="#bae6fd" stroke="#881337" stroke-width="1.1"/>'+
  '<path d="M2 -23 L12 -23 L19 -15 L2 -15 Z" fill="#bae6fd" stroke="#881337" stroke-width="1.1"/>'+
  '<circle cx="-16" cy="-3" r="6.5" fill="#1e293b" stroke="#f8fafc" stroke-width="1.8"/>'+
  '<circle cx="16" cy="-3" r="6.5" fill="#1e293b" stroke="#f8fafc" stroke-width="1.8"/>'+
  '<rect x="26" y="-11" width="4" height="3.5" rx="1" fill="#fef08a"/>'+
 '</g>';
}

function birdArt(x,y,flying){
 if(flying){
  return '<g transform="translate('+x+','+y+')">'+
   '<path d="M-20 -6 Q-6 -22 2 -4 Q12 -22 24 -8 Q10 -4 2 2 Q-8 -2 -20 -6 Z" fill="#f59e0b" stroke="#78350f" stroke-width="1.5" stroke-linejoin="round"/>'+
   '<ellipse cx="2" cy="1" rx="10" ry="5" fill="#fef3c7" stroke="#78350f" stroke-width="1.4"/>'+
   '<circle cx="11" cy="-1" r="4.5" fill="#f59e0b" stroke="#78350f" stroke-width="1.3"/>'+
   '<path d="M15 -1 L22 1 L15 3 Z" fill="#d97706" stroke="#78350f" stroke-width="1"/>'+
   '<circle cx="12.5" cy="-2" r="1.2" fill="#0f172a"/>'+
  '</g>';
 }
 return '<g transform="translate('+x+','+y+')">'+
  '<ellipse cx="0" cy="1" rx="13" ry="3.5" fill="#2f6120" opacity=".4"/>'+
  '<line x1="-4" y1="-8" x2="-5" y2="0" stroke="#78350f" stroke-width="1.8"/>'+
  '<line x1="3" y1="-8" x2="4" y2="0" stroke="#78350f" stroke-width="1.8"/>'+
  '<ellipse cx="-1" cy="-14" rx="13" ry="8.5" fill="#f59e0b" stroke="#78350f" stroke-width="1.5"/>'+
  '<path d="M-12 -14 L-23 -19 L-18 -10 Z" fill="#d97706" stroke="#78350f" stroke-width="1.3"/>'+
  '<ellipse cx="-3" cy="-13" rx="7" ry="4.5" fill="#fef3c7"/>'+
  '<circle cx="10" cy="-21" r="6" fill="#f59e0b" stroke="#78350f" stroke-width="1.5"/>'+
  '<path d="M15 -22 L23 -19 L15 -18 Z" fill="#ea580c" stroke="#78350f" stroke-width="1.1"/>'+
  '<circle cx="12" cy="-22" r="1.4" fill="#0f172a"/>'+
 '</g>';
}

function compassArt(p,cx,cy,r,lblSize){
 const ls=lblSize||18;
 const inset=Math.round(r*0.24)+4;
 const nLen=Math.max(10,r-ls-6);
 return '<g transform="translate('+cx+','+cy+')">'+
  '<circle cx="0" cy="0" r="'+(r+5)+'" fill="url(#'+p+'brassFill)" stroke="#713f12" stroke-width="2"/>'+
  '<circle cx="0" cy="0" r="'+r+'" fill="#fffbeb" stroke="#92400e" stroke-width="1.6"/>'+
  '<circle cx="0" cy="0" r="'+(r-5)+'" fill="none" stroke="#d97706" stroke-width="1" stroke-dasharray="2 3"/>'+
  '<text class="cw-lbl" x="0" y="'+(-(r-inset-3))+'" text-anchor="middle" font-size="'+ls+'" fill="#b91c1c">N</text>'+
  '<text class="cw-lbl" x="0" y="'+(r-5)+'" text-anchor="middle" font-size="'+(ls-1)+'" fill="#334155">S</text>'+
  '<text class="cw-lbl" x="'+(-(r-inset-1))+'" y="'+Math.round(ls*0.34)+'" text-anchor="middle" font-size="'+ls+'" fill="#1e293b">W</text>'+
  '<text class="cw-lbl" x="'+(r-inset-1)+'" y="'+Math.round(ls*0.34)+'" text-anchor="middle" font-size="'+ls+'" fill="#1e293b">E</text>'+
  '<g data-art="needle" class="cw-anim" style="transform-origin:0px 0px">'+
   '<polygon points="0,'+(-nLen)+' 5,0 -5,0" fill="#dc2626" stroke="#7f1d1d" stroke-width="1"/>'+
   '<polygon points="0,'+nLen+' 5,0 -5,0" fill="#cbd5e1" stroke="#475569" stroke-width="1"/>'+
   '<circle cx="0" cy="0" r="3.6" fill="#1e293b"/>'+
  '</g>'+
 '</g>';
}

function markArtFor(mark,x,baseY,scale){
 if(mark==='palm')return palmArt(x,baseY,scale);
 if(mark==='flagpole')return flagpoleArt(x,baseY,scale);
 if(mark==='pitch')return pitchGoalsArt(x,baseY,scale);
 if(mark==='car')return carArt(x,baseY,scale,false);
 if(mark==='none')return '';
 return towerArt(x,baseY,scale);
}

function buildStripFrame(p,idx,x0,label,mark,cloudX,isRain,isBlank){
 const cx=x0+84;
 const clipId=p+'f'+idx+'Clip';
 if(isBlank){
  return '<g data-art="frame'+idx+'Ask" class="cw-anim">'+
   '<rect x="'+x0+'" y="34" width="168" height="236" rx="12" fill="#f1f5f9" stroke="#64748b" stroke-width="2.2" stroke-dasharray="7 5"/>'+
   '<rect x="'+(cx-58)+'" y="40" width="116" height="30" rx="14" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.3"/>'+
   '<text class="cw-num" x="'+cx+'" y="62" text-anchor="middle" font-size="19" fill="#334155">'+label+'</text>'+
   '<circle cx="'+cx+'" cy="160" r="30" fill="#ffffff" stroke="#94a3b8" stroke-width="2" stroke-dasharray="5 4"/>'+
   '<text class="cw-num" x="'+cx+'" y="172" text-anchor="middle" font-size="34" fill="#475569">?</text>'+
  '</g>';
 }
 // Respect mark:none (no landmark) and mark:car (moving car tracks cloud); never substitute a tower!
 const isCar=mark==='car';
 const roadHtml=isCar?'<rect x="'+x0+'" y="216" width="168" height="20" fill="#475569"/><line x1="'+(x0+8)+'" y1="226" x2="'+(x0+160)+'" y2="226" stroke="#fef08a" stroke-width="1.6" stroke-dasharray="10 8"/>':'';
 const markHtml=mark==='none'?'':(isCar?(idx===2?'<g data-art="frame2Car" class="cw-anim" style="transform:translate('+cloudX+'px,234px)">'+carArt(0,0,0.48,false)+'</g>':carArt(cloudX,234,0.48,false)):markArtFor(mark,cx,250,0.60));
 const cloudGroup=idx===2
  ? '<g data-art="frame2Cloud" class="cw-anim" style="transform:translate('+cloudX+'px,112px)">'+cloudArt(p,isRain,0.58)+'</g>'
  : '<g transform="translate('+cloudX+',112)">'+cloudArt(p,isRain,0.58)+'</g>';
 return '<g data-art="frame'+idx+(idx===2?'Done':'')+'" class="cw-anim">'+
  '<g clip-path="url(#'+clipId+')">'+
   '<rect x="'+x0+'" y="34" width="168" height="236" fill="url(#'+p+(isRain?'skyRainFill':'skyDayFill')+')"/>'+
   '<path d="M'+x0+' 220 Q'+(x0+84)+' 210 '+(x0+168)+' 220 L'+(x0+168)+' 270 L'+x0+' 270 Z" fill="url(#'+p+'grassFill)"/>'+
   '<line x1="'+x0+'" y1="242" x2="'+(x0+168)+'" y2="242" stroke="#ffffff" stroke-width="1.4" opacity=".6"/>'+
   roadHtml+
   markHtml+
   cloudGroup+
   '<rect x="'+(x0+6)+'" y="242" width="28" height="24" rx="6" fill="#0f172a" fill-opacity=".72"/>'+
   '<text class="cw-lbl" x="'+(x0+20)+'" y="261" text-anchor="middle" font-size="19" fill="#ffffff">W</text>'+
   '<rect x="'+(x0+134)+'" y="242" width="28" height="24" rx="6" fill="#0f172a" fill-opacity=".72"/>'+
   '<text class="cw-lbl" x="'+(x0+148)+'" y="261" text-anchor="middle" font-size="19" fill="#ffffff">E</text>'+
  '</g>'+
  '<rect x="'+x0+'" y="34" width="168" height="236" rx="12" fill="none" stroke="#334155" stroke-width="2"/>'+
  '<rect x="'+(cx-58)+'" y="40" width="116" height="30" rx="14" fill="#ffffff" fill-opacity=".95" stroke="#475569" stroke-width="1.4"/>'+
  '<text class="cw-num" x="'+cx+'" y="62" text-anchor="middle" font-size="19" fill="#0f172a">'+label+'</text>'+
 '</g>';
}

function buildScene(p,raw){
 const {mark,cloud,minutes}=normSet(raw);
 const isRain=cloud==='rain';
 const isCar=mark==='car';
 const isPitch=mark==='pitch';
 const markX=isPitch?355:280;
 const t0='0 min',t1='+'+minutes+' min',t2='+'+(minutes*2)+' min';

 const mainView='<g data-art="mainView" class="cw-anim">'+
  '<rect x="0" y="0" width="560" height="300" fill="url(#'+p+'skyDayFill)"/>'+
  '<rect data-art="skyRain" class="cw-anim" x="0" y="0" width="560" height="300" fill="url(#'+p+'skyRainFill)" style="opacity:'+(isRain?0.45:0)+'"/>'+
  '<circle data-art="sunGlow" class="cw-anim" cx="484" cy="48" r="44" fill="url(#'+p+'sunGlowFill)" style="opacity:'+(isRain?0:1)+'"/>'+
  '<circle data-art="sunDisc" class="cw-anim" cx="484" cy="48" r="16" fill="#fde047" stroke="#f59e0b" stroke-width="1.6" style="opacity:'+(isRain?0:1)+'"/>'+
  '<path d="M0 226 Q140 212 280 224 Q420 214 560 225 L560 300 L0 300 Z" fill="#a7c989" opacity=".65"/>'+
  '<rect x="0" y="232" width="560" height="68" fill="url(#'+p+'grassFill)"/>'+
  '<line x1="0" y1="254" x2="560" y2="254" stroke="#ffffff" stroke-width="1.8" opacity=".45"/>'+
  (isCar?'<rect x="0" y="250" width="560" height="30" fill="#475569"/><line x1="12" y1="265" x2="548" y2="265" stroke="#fef08a" stroke-width="2.2" stroke-dasharray="18 14"/>':'')+
  // West & East edge badges
  '<g data-art="weBadges" class="cw-anim" style="opacity:0">'+
   '<rect x="8" y="10" width="44" height="34" rx="9" fill="#fffbeb" stroke="#b45309" stroke-width="1.8"/>'+
   '<text class="cw-lbl" x="30" y="35" text-anchor="middle" font-size="22" fill="#78350f">W</text>'+
   '<rect x="508" y="10" width="44" height="34" rx="9" fill="#fffbeb" stroke="#b45309" stroke-width="1.8"/>'+
   '<text class="cw-lbl" x="530" y="35" text-anchor="middle" font-size="22" fill="#78350f">E</text>'+
  '</g>'+
  // Clock widget (placed left of E badge so zero overlap)
  '<g data-art="clockBox" class="cw-anim" style="opacity:0">'+
   '<rect x="338" y="8" width="162" height="38" rx="19" fill="#ffffff" fill-opacity=".96" stroke="#334155" stroke-width="1.7"/>'+
   '<circle cx="358" cy="27" r="12" fill="#f8fafc" stroke="#334155" stroke-width="1.7"/>'+
   '<line x1="358" y1="27" x2="358" y2="19" stroke="#0f172a" stroke-width="1.9" stroke-linecap="round"/>'+
   '<g data-art="clockHand" class="cw-anim" style="transform-origin:358px 27px">'+
    '<line x1="358" y1="27" x2="358" y2="17" stroke="#dc2626" stroke-width="2" stroke-linecap="round"/>'+
   '</g>'+
   '<circle cx="358" cy="27" r="2" fill="#0f172a"/>'+
   '<text data-art="clockTxt" class="cw-num" x="434" y="34" text-anchor="middle" font-size="20" fill="#0f172a">+'+minutes+' min</text>'+
  '</g>'+
  // Cloud ghost (where cloud was)
  '<g data-art="cloudGhost" class="cw-anim" style="opacity:0;transform:translate(172px,86px)">'+cloudGhostArt(1)+'</g>'+
  // Eastward arrow
  '<g data-art="eastArrow" class="cw-anim" style="opacity:0">'+
   '<path data-art="eastLine" d="M138 86 L402 86" fill="none" stroke="#d97706" stroke-width="5" stroke-linecap="round" stroke-dasharray="268" stroke-dashoffset="0"/>'+
   '<polygon data-art="eastHead" class="cw-anim" points="416,86 396,75 396,97" fill="#d97706"/>'+
  '</g>'+
  // Fixed mark (tower, palm, flagpole, pitch)
  '<g data-art="markFixed" class="cw-anim" style="opacity:0">'+
   (isCar||mark==='none'?'':markArtFor(mark,markX,256,1))+
  '</g>'+
  // Car mark (moves with the cloud -> no fixed reference!)
  '<g data-art="carGhost" class="cw-anim" style="opacity:0">'+carArt(172,270,1,true)+'</g>'+
  '<g data-art="carMain" class="cw-anim" style="opacity:0;transform:translate(172px,270px)">'+carArt(0,0,1,false)+'</g>'+
  '<g data-art="carConfused" class="cw-anim" style="opacity:0">'+
   '<rect x="234" y="134" width="92" height="38" rx="19" fill="#fff1f2" stroke="#e11d48" stroke-width="2.2"/>'+
   '<text class="cw-num" x="280" y="161" text-anchor="middle" font-size="22" fill="#be123c">?  ?</text>'+
  '</g>'+
  // Choose / tested layer (flagpole + bird)
  '<g data-art="chooseGroup" class="cw-anim" style="opacity:0">'+
   '<g data-art="poleRefLine" class="cw-anim" style="opacity:0">'+
    '<line x1="175" y1="50" x2="175" y2="138" stroke="#0284c7" stroke-width="2.2" stroke-dasharray="5 4"/>'+
    '<ellipse cx="175" cy="254" rx="24" ry="7" fill="none" stroke="#0284c7" stroke-width="2.4"/>'+
   '</g>'+
   flagpoleArt(175,254,1)+
   '<path data-art="birdTrail" class="cw-anim" d="M365 240 Q426 196 472 128" fill="none" stroke="#b45309" stroke-width="2.2" stroke-dasharray="5 4" style="opacity:0"/>'+
   '<g data-art="birdPerch" class="cw-anim">'+birdArt(365,254,false)+'</g>'+
   '<g data-art="birdFly" class="cw-anim" style="opacity:0;transform:translate(365px,234px)">'+birdArt(0,0,true)+'</g>'+
  '</g>'+
  // Main moving cloud (+ two animated rain layers when cloud==='rain')
  '<g data-art="cloudMain" class="cw-anim" style="transform:translate(172px,86px)">'+
   (isRain?'<g transform="translate(-44,12)">'+cloudArt(p,true,0.88)+'</g><g transform="translate(40,6)">'+cloudArt(p,true,0.92)+'</g>':'')+
   cloudArt(p,isRain,1)+
   '<g data-art="rainCurtain" class="cw-anim" style="opacity:0">'+
    '<g data-art="rainA" class="cw-anim">'+rainStreaksArt(-74,18,148,136,8)+'</g>'+
    '<g data-art="rainB" class="cw-anim">'+rainStreaksArt(-64,34,132,120,7)+'</g>'+
   '</g>'+
  '</g>'+
  // Rain splashes on the pitch (animated ripples during arrive)
  '<g data-art="pitchSplashes" class="cw-anim" style="opacity:0">'+
   '<g transform="translate(298,252)"><ellipse data-art="splash0" class="cw-anim" cx="0" cy="0" rx="10" ry="3" fill="none" stroke="#bae6fd" stroke-width="1.8"/></g>'+
   '<g transform="translate(352,258)"><ellipse data-art="splash1" class="cw-anim" cx="0" cy="0" rx="12" ry="3.4" fill="none" stroke="#e0f2fe" stroke-width="1.8"/></g>'+
   '<g transform="translate(404,251)"><ellipse data-art="splash2" class="cw-anim" cx="0" cy="0" rx="9" ry="2.8" fill="none" stroke="#bae6fd" stroke-width="1.8"/></g>'+
  '</g>'+
  // Handheld compass overlay for `found` / `compass`
  '<g data-art="handCompass" class="cw-anim" style="opacity:0;transform:translate(0px,0px)">'+
   '<path d="M234 286 Q238 236 258 218 L302 218 Q322 236 326 286 Z" fill="#e5b88a" stroke="#8c5a32" stroke-width="1.8"/>'+
   compassArt(p,280,184,48,18)+
   '<g data-art="groundWE" class="cw-anim" style="opacity:0">'+
    '<line x1="68" y1="274" x2="224" y2="274" stroke="#fffbeb" stroke-width="2.6" stroke-dasharray="6 4"/>'+
    '<polygon points="56,274 72,267 72,281" fill="#fffbeb"/>'+
    '<line x1="336" y1="274" x2="492" y2="274" stroke="#fffbeb" stroke-width="2.6" stroke-dasharray="6 4"/>'+
    '<polygon points="504,274 488,267 488,281" fill="#fffbeb"/>'+
   '</g>'+
  '</g>'+
 '</g>';

 const stripView='<g data-art="stripView" class="cw-anim" style="opacity:0">'+
  '<rect x="0" y="0" width="560" height="300" fill="url(#'+p+'stripBgFill)"/>'+
  '<rect x="14" y="2" width="40" height="28" rx="7" fill="#fffbeb" stroke="#b45309" stroke-width="1.6"/>'+
  '<text class="cw-lbl" x="34" y="23" text-anchor="middle" font-size="20" fill="#78350f">W</text>'+
  '<rect x="506" y="2" width="40" height="28" rx="7" fill="#fffbeb" stroke="#b45309" stroke-width="1.6"/>'+
  '<text class="cw-lbl" x="526" y="23" text-anchor="middle" font-size="20" fill="#78350f">E</text>'+
  buildStripFrame(p,0,14,t0,mark,56,isRain,false)+
  buildStripFrame(p,1,196,t1,mark,280,isRain,false)+
  buildStripFrame(p,2,378,t2,mark,504,isRain,true)+
  buildStripFrame(p,2,378,t2,mark,504,isRain,false)+
  '<polygon data-art="conn01" class="cw-anim" points="193,152 184,144 184,160" fill="#475569"/>'+
  '<polygon data-art="conn12" class="cw-anim" points="375,152 366,144 366,160" fill="#475569"/>'+
 '</g>';

 return svgWrap('0 0 560 300',defs(p)+'<g stroke="none"><g clip-path="url(#'+p+'stage)">'+mainView+stripView+'</g></g>');
}

function applyState(L,st,raw){
 const {mark,cloud,minutes}=normSet(raw);
 const isCar=mark==='car',isRain=cloud==='rain';
 const deg=Math.min(360,minutes*6);
 const isStrip=st==='three'||st==='above'||st==='right';

 setOp(L,'mainView',isStrip?0:1);
 setOp(L,'stripView',isStrip?1:0);
 setOp(L,'weBadges',(st==='alone'||st==='choose')?0:1);
 setOp(L,'clockBox',(st==='passed'||st==='eastward'||st==='tested')?1:0);
 setTf(L,'clockHand','rotate('+deg+'deg)');
 setTxt(L,'clockTxt','+'+minutes+' min');

 // Sky & sun
 const dimRain=st==='here'?0.92:(st==='west'?0.45:(isRain?0.45:0));
 setOp(L,'skyRain',dimRain);
 setOp(L,'sunGlow',(isRain||st==='here'||st==='west')?0:1);
 setOp(L,'sunDisc',(isRain||st==='here'||st==='west')?0:1);

 // Cloud & ghost
 let cx=172,cy=86;
 if(st==='passed'||st==='eastward'||st==='tested')cx=376;
 else if(st==='west')cx=138;
 else if(st==='here')cx=355;
 else if(st==='alone')cx=178;
 setTf(L,'cloudMain','translate('+cx+'px,'+cy+'px)');
 setOp(L,'cloudMain',st==='found'?0.85:1);
 setOp(L,'cloudGhost',(st==='passed'||st==='eastward'||st==='tested')?1:0);

 // Rain curtain & splashes
 setOp(L,'rainCurtain',(st==='here'||(st==='west'&&isRain))?1:0);
 setOp(L,'pitchSplashes',st==='here'?1:0);

 // Eastward arrow
 setOp(L,'eastArrow',st==='eastward'?1:0);
 setAttr(L,'eastLine','stroke-dashoffset',st==='eastward'?'0':'268');
 setOp(L,'eastHead',st==='eastward'?1:0);

 // Fixed mark vs car
 const showMark=mark!=='none'&&!isCar&&(st==='passed'||st==='eastward'||st==='west'||st==='here');
 setOp(L,'markFixed',showMark?1:0);
 setOp(L,'carMain',isCar&&(st==='passed'||st==='eastward')?1:0);
 setTf(L,'carMain','translate('+(st==='passed'||st==='eastward'?376:172)+'px,270px)');
 setOp(L,'carGhost',isCar&&(st==='passed'||st==='eastward')?1:0);
 setOp(L,'carConfused',isCar&&st==='passed'?1:0);

 // Compass overlay
 setOp(L,'handCompass',st==='found'?1:0);
 setTf(L,'handCompass','translate(0px,0px)');
 setTf(L,'needle','rotate(0deg)');
 setOp(L,'groundWE',st==='found'?1:0);

 // Choose / tested (flagpole vs bird)
 const isChoose=st==='choose'||st==='tested';
 setOp(L,'chooseGroup',isChoose?1:0);
 setOp(L,'poleRefLine',st==='tested'?1:0);
 setOp(L,'birdTrail',st==='tested'?1:0);
 setOp(L,'birdPerch',st==='choose'?1:0);
 setOp(L,'birdFly',st==='tested'?1:0);
 setTf(L,'birdFly','translate('+(st==='tested'?472:365)+'px,'+(st==='tested'?128:234)+'px)');

 // Strip frames
 setOp(L,'frame0',isStrip?1:0);
 setOp(L,'frame1',isStrip?1:0);
 setOp(L,'conn01',isStrip?1:0);
 setOp(L,'frame2Ask',st==='above'?1:0);
 setOp(L,'frame2Done',(st==='three'||st==='right')?1:0);
 setOp(L,'conn12',(st==='three'||st==='right')?1:0);
 setTf(L,'frame2Cloud','translate(504px,112px)');
 setTf(L,'frame2Car','translate(504px,234px)');
}

function moveWait(L,raw){
 const {mark,minutes}=normSet(raw);
 const isCar=mark==='car',deg=Math.min(360,minutes*6),ms=4400;
 applyState(L,'alone',raw);
 const play=[
  key(L,'weBadges',timed([[0,{opacity:0}],[0.15,{opacity:1}],[1,{opacity:1}]]),0,ms),
  key(L,'clockBox',timed([[0,{opacity:0}],[0.14,{opacity:1}],[1,{opacity:1}]]),0,ms),
  key(L,'clockHand',timed([[0,{transform:'rotate(0deg)'}],[0.18,{transform:'rotate(0deg)'}],[0.9,{transform:'rotate('+deg+'deg)'}],[1,{transform:'rotate('+deg+'deg)'}]]),0,ms),
  key(L,'cloudGhost',timed([[0,{opacity:0}],[0.2,{opacity:0}],[0.32,{opacity:1}],[1,{opacity:1}]]),0,ms),
  key(L,'cloudMain',timed([[0,{transform:'translate(172px,86px)'}],[0.18,{transform:'translate(172px,86px)'}],[0.92,{transform:'translate(376px,86px)'}],[1,{transform:'translate(376px,86px)'}]]),0,ms)
 ];
 if(isCar){
  play.push(
   key(L,'carMain',timed([[0,{opacity:0,transform:'translate(172px,270px)'}],[0.14,{opacity:1,transform:'translate(172px,270px)'}],[0.18,{opacity:1,transform:'translate(172px,270px)'}],[0.92,{opacity:1,transform:'translate(376px,270px)'}],[1,{opacity:1,transform:'translate(376px,270px)'}]]),0,ms),
   key(L,'carGhost',timed([[0,{opacity:0}],[0.24,{opacity:0}],[0.36,{opacity:1}],[1,{opacity:1}]]),0,ms),
   key(L,'carConfused',timed([[0,{opacity:0}],[0.86,{opacity:0}],[0.98,{opacity:1}],[1,{opacity:1}]]),0,ms)
  );
 }else if(mark!=='none'){
  play.push(key(L,'markFixed',timed([[0,{opacity:0}],[0.15,{opacity:1}],[1,{opacity:1}]]),0,ms));
 }
 const cues=[
  [0,()=>setTxt(L,'clockTxt','0 min')],
  [Math.round(ms*0.42),()=>setTxt(L,'clockTxt','+'+Math.round(minutes/3)+' min')],
  [Math.round(ms*0.66),()=>setTxt(L,'clockTxt','+'+Math.round((minutes*2)/3)+' min')],
  [Math.round(ms*0.9),()=>setTxt(L,'clockTxt','+'+minutes+' min')]
 ];
 cues.sort((a,b)=>a[0]-b[0]);
 return {ms,play:filterKeys(play),cues};
}

function moveEast(L,raw){
 const ms=2600;
 applyState(L,'passed',raw);
 setOp(L,'eastArrow',1);
 setAttr(L,'eastLine','stroke-dashoffset','268');
 setOp(L,'eastHead',0);
 const play=[
  key(L,'eastLine',timed([[0,{strokeDashoffset:268}],[0.1,{strokeDashoffset:268}],[0.86,{strokeDashoffset:0}],[1,{strokeDashoffset:0}]]),0,ms),
  key(L,'eastHead',timed([[0,{opacity:0}],[0.78,{opacity:0}],[0.9,{opacity:1}],[1,{opacity:1}]]),0,ms)
 ];
 return {ms,play:filterKeys(play),cues:[]};
}

function moveCompass(L,raw){
 const ms=3000;
 applyState(L,'alone',raw);
 const play=[
  key(L,'handCompass',timed([[0,{opacity:0,transform:'translate(0px,36px)'}],[0.22,{opacity:1,transform:'translate(0px,0px)'}],[1,{opacity:1,transform:'translate(0px,0px)'}]]),0,ms),
  key(L,'needle',timed([[0,{transform:'rotate(-42deg)'}],[0.24,{transform:'rotate(-42deg)'}],[0.48,{transform:'rotate(20deg)'}],[0.66,{transform:'rotate(-8deg)'}],[0.8,{transform:'rotate(0deg)'}],[1,{transform:'rotate(0deg)'}]]),0,ms),
  key(L,'weBadges',timed([[0,{opacity:0}],[0.68,{opacity:0}],[0.88,{opacity:1}],[1,{opacity:1}]]),0,ms),
  key(L,'groundWE',timed([[0,{opacity:0}],[0.72,{opacity:0}],[0.92,{opacity:1}],[1,{opacity:1}]]),0,ms),
  key(L,'cloudMain',timed([[0,{opacity:1,transform:'translate(178px,86px)'}],[1,{opacity:0.85,transform:'translate(178px,86px)'}]]),0,ms)
 ];
 return {ms,play:filterKeys(play),cues:[]};
}

function moveThree(L,raw){
 const ms=5200;
 applyState(L,'alone',raw);
 const play=[
  key(L,'mainView',timed([[0,{opacity:1}],[0.14,{opacity:0}],[1,{opacity:0}]]),0,ms),
  key(L,'stripView',timed([[0,{opacity:0}],[0.16,{opacity:1}],[1,{opacity:1}]]),0,ms),
  key(L,'frame0',timed([[0,{opacity:0}],[0.16,{opacity:0}],[0.3,{opacity:1}],[1,{opacity:1}]]),0,ms),
  key(L,'conn01',timed([[0,{opacity:0}],[0.4,{opacity:0}],[0.48,{opacity:1}],[1,{opacity:1}]]),0,ms),
  key(L,'frame1',timed([[0,{opacity:0}],[0.42,{opacity:0}],[0.58,{opacity:1}],[1,{opacity:1}]]),0,ms),
  key(L,'conn12',timed([[0,{opacity:0}],[0.68,{opacity:0}],[0.76,{opacity:1}],[1,{opacity:1}]]),0,ms),
  key(L,'frame2Done',timed([[0,{opacity:0}],[0.7,{opacity:0}],[0.88,{opacity:1}],[1,{opacity:1}]]),0,ms)
 ];
 return {ms,play:filterKeys(play),cues:[]};
}

function moveArrive(L,raw){
 const ms=4200;
 applyState(L,'west',raw);
 // Visible falling rainfall cycles + rippling pitch splashes
 const fallFrames=(phase)=>{
  const pts=[];
  for(let i=0;i<=8;i++){
   const u=i/8;
   const cyc=(i+phase)%2;
   pts.push([u,{transform:cyc===0?'translate(0px,0px)':'translate(-7px,22px)',opacity:cyc===0?0.95:0.45}]);
  }
  return timed(pts);
 };
 const rippleFrames=(startU)=>timed([
  [0,{opacity:0,transform:'scale(0.5)'}],
  [startU,{opacity:0,transform:'scale(0.5)'}],
  [Math.min(0.95,startU+0.12),{opacity:1,transform:'scale(1.18)'}],
  [Math.min(0.97,startU+0.20),{opacity:0.45,transform:'scale(0.75)'}],
  [Math.min(0.99,startU+0.28),{opacity:1,transform:'scale(1.12)'}],
  [1,{opacity:1,transform:'scale(1)'}]
 ]);
 const play=[
  key(L,'cloudMain',timed([[0,{transform:'translate(138px,86px)'}],[0.1,{transform:'translate(138px,86px)'}],[0.88,{transform:'translate(355px,86px)'}],[1,{transform:'translate(355px,86px)'}]]),0,ms),
  key(L,'skyRain',timed([[0,{opacity:0.45}],[0.85,{opacity:0.92}],[1,{opacity:0.92}]]),0,ms),
  key(L,'rainCurtain',timed([[0,{opacity:0.7}],[0.55,{opacity:1}],[1,{opacity:1}]]),0,ms),
  key(L,'rainA',fallFrames(0),0,ms),
  key(L,'rainB',fallFrames(1),0,ms),
  key(L,'pitchSplashes',timed([[0,{opacity:0}],[0.62,{opacity:0}],[0.78,{opacity:1}],[1,{opacity:1}]]),0,ms),
  key(L,'splash0',rippleFrames(0.64),0,ms),
  key(L,'splash1',rippleFrames(0.68),0,ms),
  key(L,'splash2',rippleFrames(0.72),0,ms)
 ];
 return {ms,play:filterKeys(play),cues:[]};
}

function moveNext(L,raw){
 const ms=2800;
 applyState(L,'above',raw);
 const play=[
  key(L,'frame2Ask',timed([[0,{opacity:1}],[0.24,{opacity:0}],[1,{opacity:0}]]),0,ms),
  key(L,'conn12',timed([[0,{opacity:0}],[0.18,{opacity:1}],[1,{opacity:1}]]),0,ms),
  key(L,'frame2Done',timed([[0,{opacity:0}],[0.26,{opacity:1}],[1,{opacity:1}]]),0,ms),
  key(L,'frame2Cloud',timed([[0,{transform:'translate(462px,112px)'}],[0.26,{transform:'translate(462px,112px)'}],[0.88,{transform:'translate(504px,112px)'}],[1,{transform:'translate(504px,112px)'}]]),0,ms),
  key(L,'frame2Car',timed([[0,{transform:'translate(462px,234px)'}],[0.26,{transform:'translate(462px,234px)'}],[0.88,{transform:'translate(504px,234px)'}],[1,{transform:'translate(504px,234px)'}]]),0,ms)
 ];
 return {ms,play:filterKeys(play),cues:[]};
}

function moveTest(L,raw){
 const {minutes}=normSet(raw);
 const deg=Math.min(360,minutes*6),ms=3400;
 applyState(L,'choose',raw);
 const play=[
  key(L,'weBadges',timed([[0,{opacity:0}],[0.16,{opacity:1}],[1,{opacity:1}]]),0,ms),
  key(L,'clockBox',timed([[0,{opacity:0}],[0.14,{opacity:1}],[1,{opacity:1}]]),0,ms),
  key(L,'clockHand',timed([[0,{transform:'rotate(0deg)'}],[0.88,{transform:'rotate('+deg+'deg)'}],[1,{transform:'rotate('+deg+'deg)'}]]),0,ms),
  key(L,'cloudGhost',timed([[0,{opacity:0}],[0.18,{opacity:1}],[1,{opacity:1}]]),0,ms),
  key(L,'cloudMain',timed([[0,{transform:'translate(172px,86px)'}],[0.88,{transform:'translate(376px,86px)'}],[1,{transform:'translate(376px,86px)'}]]),0,ms),
  key(L,'poleRefLine',timed([[0,{opacity:0}],[0.55,{opacity:0}],[0.82,{opacity:1}],[1,{opacity:1}]]),0,ms),
  key(L,'birdPerch',timed([[0,{opacity:1}],[0.16,{opacity:0}],[1,{opacity:0}]]),0,ms),
  key(L,'birdFly',timed([[0,{opacity:0,transform:'translate(365px,234px)'}],[0.14,{opacity:1,transform:'translate(365px,234px)'}],[0.45,{opacity:1,transform:'translate(418px,196px)'}],[0.84,{opacity:1,transform:'translate(472px,128px)'}],[1,{opacity:1,transform:'translate(472px,128px)'}]]),0,ms),
  key(L,'birdTrail',timed([[0,{opacity:0}],[0.4,{opacity:0}],[0.78,{opacity:1}],[1,{opacity:1}]]),0,ms)
 ];
 const cues=[
  [0,()=>setTxt(L,'clockTxt','0 min')],
  [Math.round(ms*0.5),()=>setTxt(L,'clockTxt','+'+Math.round(minutes/2)+' min')],
  [Math.round(ms*0.86),()=>setTxt(L,'clockTxt','+'+minutes+' min')]
 ];
 cues.sort((a,b)=>a[0]-b[0]);
 return {ms,play:filterKeys(play),cues};
}

function towerBtnArt(p){
 return '<g stroke="none">'+
  '<rect x="4" y="4" width="84" height="122" rx="14" fill="#ffffff" fill-opacity=".86" stroke="#0284c7" stroke-width="2.6" stroke-dasharray="6 4"/>'+
  towerArt(46,118,0.78)+
 '</g>';
}
function compassBtnArt(p){
 return '<g stroke="none">'+
  '<defs><linearGradient id="'+p+'brassFill" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f6d379"/><stop offset="50%" stop-color="#c9932c"/><stop offset="100%" stop-color="#8c5f14"/></linearGradient></defs>'+
  '<circle cx="46" cy="46" r="42" fill="#ffffff" fill-opacity=".88" stroke="#0284c7" stroke-width="2.4" stroke-dasharray="6 4"/>'+
  compassArt(p,46,46,32,14)+
 '</g>';
}

scene('cloud-watch',{
 set:{mark:'tower',cloud:'white',minutes:15},
 things:['mark','compass'],
 draw:(L,set)=>L.full(buildScene(P,set))+
  L.piece('mark',svgWrap('0 0 92 130',towerBtnArt(P+'m-')),[280,118,92,130],{tap:'The tower',also:'disabled'})+
  L.piece('compass',svgWrap('0 0 92 92',compassBtnArt(P+'k-')),[64,196,92,92],{tap:'The compass',also:'disabled'}),
 states:{
  alone:(L,set)=>applyState(L,'alone',set),
  passed:(L,set)=>applyState(L,'passed',set),
  eastward:(L,set)=>applyState(L,'eastward',set),
  found:(L,set)=>applyState(L,'found',set),
  three:(L,set)=>applyState(L,'three',set),
  above:(L,set)=>applyState(L,'above',set),
  right:(L,set)=>applyState(L,'right',set),
  west:(L,set)=>applyState(L,'west',set),
  here:(L,set)=>applyState(L,'here',set),
  choose:(L,set)=>applyState(L,'choose',set),
  tested:(L,set)=>applyState(L,'tested',set)
 },
 moves:{
  wait:{from:'alone',to:'passed',ms:4400,play:(L,set)=>moveWait(L,set).play,cues:(L,set)=>moveWait(L,set).cues},
  east:{from:'passed',to:'eastward',ms:2600,play:(L,set)=>moveEast(L,set).play,cues:(L,set)=>moveEast(L,set).cues},
  compass:{from:'alone',to:'found',ms:3000,play:(L,set)=>moveCompass(L,set).play,cues:(L,set)=>moveCompass(L,set).cues},
  three:{from:'alone',to:'three',ms:5200,play:(L,set)=>moveThree(L,set).play,cues:(L,set)=>moveThree(L,set).cues},
  arrive:{from:'west',to:'here',ms:4200,play:(L,set)=>moveArrive(L,set).play,cues:(L,set)=>moveArrive(L,set).cues},
  next:{from:'above',to:'right',ms:2800,play:(L,set)=>moveNext(L,set).play,cues:(L,set)=>moveNext(L,set).cues},
  test:{from:'choose',to:'tested',ms:3400,play:(L,set)=>moveTest(L,set).play,cues:(L,set)=>moveTest(L,set).cues}
 },
 cover:set=>{
  const p=P+'c-';
  const {mark,cloud}=normSet(set);
  const isRain=cloud==='rain';
  const isCar=mark==='car';
  return svgWrap('0 0 560 300',defs(p)+'<g stroke="none"><g clip-path="url(#'+p+'stage)">'+
   '<rect x="0" y="0" width="560" height="300" fill="url(#'+p+(isRain?'skyRainFill':'skyDayFill')+')"/>'+
   '<rect x="0" y="232" width="560" height="68" fill="url(#'+p+'grassFill)"/>'+
   (isCar?'<rect x="0" y="250" width="560" height="30" fill="#475569"/><line x1="12" y1="265" x2="548" y2="265" stroke="#fef08a" stroke-width="2.2" stroke-dasharray="18 14"/>':'')+
   '<g transform="translate(172,86)">'+cloudGhostArt(1)+'</g>'+
   '<path d="M138 86 L402 86" fill="none" stroke="#d97706" stroke-width="5" stroke-linecap="round"/>'+
   '<polygon points="416,86 396,75 396,97" fill="#d97706"/>'+
   (mark==='none'?'':markArtFor(mark,isCar?376:280,isCar?270:256,1))+
   '<g transform="translate(376,86)">'+cloudArt(p,isRain,1)+'</g>'+
   '<rect x="8" y="10" width="44" height="34" rx="9" fill="#fffbeb" stroke="#b45309" stroke-width="1.8"/>'+
   '<text class="cw-lbl" x="30" y="35" text-anchor="middle" font-size="22" fill="#78350f">W</text>'+
   '<rect x="508" y="10" width="44" height="34" rx="9" fill="#fffbeb" stroke="#b45309" stroke-width="1.8"/>'+
   '<text class="cw-lbl" x="530" y="35" text-anchor="middle" font-size="22" fill="#78350f">E</text>'+
  '</g></g>');
 }
});
})();
