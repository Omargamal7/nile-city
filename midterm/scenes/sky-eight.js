// Sky eight scene: one or two skies over a school pitch, each divided into an 8-part (4x2) grid.
// Strictly follows school rule (page M81):
//   - 0 to 6 covered -> sunny
//   - 7 or 8 covered -> cloudy
//   - rain or snow comes before any count and hides the number
//   - sky state shows clouds ONLY (no grid, no number, no sign)
// All helpers stay local to this file; no sentences, no right answers, no network calls, no endless timers.
;(function(){
const K=scienceKit,P='sky-eight-';

// Inverse of pairRoll()'s cubic-bezier(.4,0,.3,1) so keyframes stay synced to real ms cues.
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

const clamp=(v,lo,hi)=>Math.max(lo,Math.min(hi,v));

function normSet(raw){
 const s=raw||{};
 const skiesRaw=Array.isArray(s.skies)&&s.skies.length?s.skies:[{covered:3}];
 const skies=skiesRaw.slice(0,2).map(sk=>({
  covered:clamp(Math.round(Number(sk.covered??0)),0,8),
  fall:sk.fall==='rain'||sk.fall==='snow'?sk.fall:'none',
  tone:sk.tone==='dark'?'dark':'white'
 }));
 const signs=Array.isArray(s.signs)&&s.signs.length>=4?s.signs:['sunny','cloudy','rain','snow'];
 return {skies,signs};
}

// Rule M81 label & color helpers.
function ruleWord(covered,fall,signs){
 if(fall==='rain')return signs[2]||'rain';
 if(fall==='snow')return signs[3]||'snow';
 return covered>=7?(signs[1]||'cloudy'):(signs[0]||'sunny');
}
function ruleColor(covered,fall){
 if(fall==='rain')return '#0284c7';
 if(fall==='snow')return '#0369a1';
 return covered>=7?'#475569':'#d97706';
}
function setSignColor(L,i,covered,fall){
 const col=ruleColor(covered,fall);
 setAttr(L,'s'+i+'signRect','stroke',col);
 setAttr(L,'s'+i+'numCircle','fill',col);
 setAttr(L,'s'+i+'word','fill',col);
}

function defs(p){
 return '<defs>'+
  K.grad(p+'bgSky',[[0,'#3b82d6'],[58,'#7ec5f2'],[100,'#c6ebff']],'x2="0" y2="1"')+
  K.grad(p+'panelSky',[[0,'#4f9ae6'],[52,'#8ccdf8'],[100,'#d4f0ff']],'x2="0" y2="1"')+
  K.grad(p+'panelDark',[[0,'#334155'],[55,'#475569'],[100,'#64748b']],'x2="0" y2="1"')+
  K.grad(p+'cloudLight',[[0,'#ffffff'],[68,'#edf5fc'],[100,'#cbd5e1']],'x2="0" y2="1"')+
  K.grad(p+'cloudDark',[[0,'#64748b'],[58,'#475569'],[100,'#334155']],'x2="0" y2="1"')+
  K.grad(p+'sunGlow',[[0,'#fff3a1',.95],[45,'#fde047',.4],[100,'#fde047',0]])+
  '<clipPath id="'+p+'stage"><rect x="0" y="0" width="560" height="300"/></clipPath>'+
  '</defs>';
}

// Cheerful pitch horizon behind the sky frames.
function pitchBg(p){
 const stripes=[];
 for(let i=0;i<7;i++){
  stripes.push('<rect x="'+(i*80)+'" y="218" width="80" height="82" fill="'+(i%2?'#4f9a40':'#59a949')+'"/>');
 }
 return '<rect x="0" y="0" width="560" height="222" fill="url(#'+p+'bgSky)"/>'+
  '<g>'+stripes.join('')+'</g>'+
  '<rect x="0" y="216" width="560" height="6" fill="#3a7530" opacity=".45"/>'+
  '<line x1="20" y1="258" x2="540" y2="258" stroke="#ffffff" stroke-opacity=".42" stroke-width="2"/>'+
  '<ellipse cx="280" cy="258" rx="52" ry="13" fill="none" stroke="#ffffff" stroke-opacity=".42" stroke-width="2"/>'+
  '<line x1="280" y1="224" x2="280" y2="296" stroke="#ffffff" stroke-opacity=".35" stroke-width="1.8"/>'+
  '<g fill="#3f8736" opacity=".82">'+
  '<circle cx="18" cy="218" r="14"/><circle cx="38" cy="220" r="11"/><circle cx="524" cy="220" r="12"/><circle cx="546" cy="217" r="15"/>'+
  '</g>';
}

// Reusable puffy cloud centered at (0,0) with uniform scale so clouds never squeeze narrow in 2-sky mode.
function puffCloud(p,tone,w,h){
 const fill=tone==='dark'?'url(#'+p+'cloudDark)':'url(#'+p+'cloudLight)';
 const stroke=tone==='dark'?'#1e293b':'#94a3b8';
 const s=Math.min(w/84,h/44);
 return '<g transform="scale('+s.toFixed(2)+')">'+
  '<path d="M-28 14 H28 C37 14 42 8 42 1 C42 -6 36 -11 29 -11 C27 -20 19 -25 10 -24 C4 -29 -6 -29 -12 -22 C-20 -23 -27 -18 -29 -10 C-36 -10 -41 -4 -41 2 C-41 9 -35 14 -28 14 Z" fill="'+fill+'" stroke="'+stroke+'" stroke-width="1.6" stroke-linejoin="round"/>'+
  (tone==='dark'?'<path d="M-22 6 Q0 12 22 6" fill="none" stroke="#1e293b" stroke-opacity=".28" stroke-width="2.2" stroke-linecap="round"/>'
   :'<path d="M-22 -8 Q-12 -18 4 -15" fill="none" stroke="#ffffff" stroke-opacity=".9" stroke-width="2.4" stroke-linecap="round"/>')+
  '</g>';
}

// Split rain streaks into two staggered falling groups.
function rainDrops(box,idx){
 const a=[],b=[];
 for(let i=0;i<16;i++){
  const rx=box.x+16+((i*37)%(box.w-32));
  const ry=box.y+12+((i*29)%(box.h-44));
  const line='<line x1="'+rx.toFixed(1)+'" y1="'+ry.toFixed(1)+'" x2="'+(rx-6).toFixed(1)+'" y2="'+(ry+16).toFixed(1)+'" stroke="#0ea5e9" stroke-width="2.6" stroke-linecap="round"/>';
  (i%2?b:a).push(line);
 }
 return '<g class="s8-anim" data-art="s'+idx+'rainA">'+a.join('')+'</g>'+
  '<g class="s8-anim" data-art="s'+idx+'rainB">'+b.join('')+'</g>';
}

// High-contrast ice-blue snowflakes with crisp slate-blue outlines so they stand out on BOTH white clouds and blue sky.
function snowFlakes(box,idx){
 const a=[],b=[];
 for(let i=0;i<18;i++){
  const sx=box.x+16+((i*41)%(box.w-32));
  const sy=box.y+12+((i*33)%(box.h-38));
  const r=i%3?3.8:4.8;
  const g='<g transform="translate('+sx.toFixed(1)+' '+sy.toFixed(1)+')">'+
   '<circle r="'+r+'" fill="#e0f2fe" stroke="#0369a1" stroke-width="1.3"/>'+
   '<path d="M0 '+(-r-1.6)+' V'+(r+1.6)+' M'+(-r-1.6)+' 0 H'+(r+1.6)+'" stroke="#0284c7" stroke-width="1.2" stroke-linecap="round"/>'+
   '</g>';
  (i%2?b:a).push(g);
 }
 return '<g class="s8-anim" data-art="s'+idx+'snowA">'+a.join('')+'</g>'+
  '<g class="s8-anim" data-art="s'+idx+'snowB">'+b.join('')+'</g>';
}

// Helper for repeated downward falling cycles inside [s, e] fraction of ms.
function fallCycle(s,e,cycles,dx,dy,offset){
 const f=[[0,{opacity:0,transform:'translate(0px,0px)'}]];
 const step=(e-s)/cycles;
 for(let i=0;i<cycles;i++){
  const a=s+i*step+(offset?step*.5:0);
  const b=a+step*.86;
  if(a>=e)break;
  const end=Math.min(e,b);
  f.push([a,{opacity:0,transform:'translate(0px,0px)'}]);
  f.push([Math.min(end,a+(end-a)*.18),{opacity:1,transform:'translate('+(dx*.18).toFixed(1)+'px,'+(dy*.18).toFixed(1)+'px)'}]);
  f.push([end,{opacity:0,transform:'translate('+dx+'px,'+dy+'px)'}]);
 }
 f.push([1,{opacity:1,transform:'translate(0px,0px)'}]);
 return timed(f);
}

// Compute box layout for 1 or 2 skies.
function boxesFor(count){
 if(count===1)return [{x:52,y:20,w:392,h:172,signX:144,signY:206,signW:208,signH:48}];
 return [
  {x:22,y:22,w:248,h:166,signX:42,signY:202,signW:208,signH:48},
  {x:290,y:22,w:248,h:166,signX:310,signY:202,signW:208,signH:48}
 ];
}

// 4x2 equal-parts grid (8 parts total).
function buildSkyPanel(p,idx,sk,box,signs){
 const cw=box.w/4,ch=box.h/2;
 const clipId=p+'clip'+idx;
 const cells=[];
 const clouds=[];
 const hiCells=[];
 for(let c=0;c<8;c++){
  const col=c%4,row=Math.floor(c/4);
  const cx=box.x+col*cw,cy=box.y+row*ch;
  cells.push('<rect x="'+cx.toFixed(1)+'" y="'+cy.toFixed(1)+'" width="'+cw.toFixed(1)+'" height="'+ch.toFixed(1)+'" fill="none" stroke="#1e3a5f" stroke-opacity=".58" stroke-width="1.6" stroke-dasharray="5 3"/>');
  hiCells.push('<rect data-art="s'+idx+'hi'+c+'" x="'+(cx+2).toFixed(1)+'" y="'+(cy+2).toFixed(1)+'" width="'+(cw-4).toFixed(1)+'" height="'+(ch-4).toFixed(1)+'" rx="6" fill="#fef08a" fill-opacity=".32" stroke="#f59e0b" stroke-width="2.2" style="opacity:0"/>');
  clouds.push('<g class="s8-anim" data-art="s'+idx+'cl'+c+'" transform="translate('+(cx+cw/2).toFixed(1)+' '+(cy+ch/2+3).toFixed(1)+')" style="opacity:'+(c<sk.covered?1:0)+'">'+
   puffCloud(p,sk.tone,cw*0.86,ch*0.76)+'</g>');
 }
 const word=ruleWord(sk.covered,sk.fall,signs);
 const col=ruleColor(sk.covered,sk.fall);
 const showNum=sk.fall==='none';
 const signCx=box.signX+box.signW/2;
 const signCy=box.signY+box.signH/2;
 const sunBg=sk.tone==='dark'?'url(#'+p+'panelDark)':'url(#'+p+'panelSky)';

 return '<g data-art="panel'+idx+'">'+
  '<defs><clipPath id="'+clipId+'"><rect x="'+box.x+'" y="'+box.y+'" width="'+box.w+'" height="'+box.h+'" rx="16"/></clipPath></defs>'+
  '<rect x="'+box.x+'" y="'+box.y+'" width="'+box.w+'" height="'+box.h+'" rx="16" fill="'+sunBg+'" stroke="#ffffff" stroke-width="3"/>'+
  '<g clip-path="url(#'+clipId+')">'+
  '<circle data-art="s'+idx+'sun" cx="'+(box.x+box.w-40)+'" cy="'+(box.y+36)+'" r="54" fill="url(#'+p+'sunGlow)" style="opacity:'+(sk.tone==='dark'?0:.45)+'"/>'+
  hiCells.join('')+
  clouds.join('')+
  '<g data-art="s'+idx+'rain" style="opacity:'+(sk.fall==='rain'?1:0)+'">'+rainDrops(box,idx)+'</g>'+
  '<g data-art="s'+idx+'snow" style="opacity:'+(sk.fall==='snow'?1:0)+'">'+snowFlakes(box,idx)+'</g>'+
  '<g data-art="s'+idx+'grid" style="opacity:0">'+cells.join('')+'</g>'+
  '</g>'+
  '<rect x="'+box.x+'" y="'+box.y+'" width="'+box.w+'" height="'+box.h+'" rx="16" fill="none" stroke="#1e3a5f" stroke-opacity=".38" stroke-width="1.5"/>'+
  // Sign board (ALWAYS hidden in `sky` state!)
  '<g data-art="s'+idx+'sign" style="opacity:0">'+
  '<rect data-art="s'+idx+'signRect" x="'+box.signX+'" y="'+box.signY+'" width="'+box.signW+'" height="'+box.signH+'" rx="14" fill="#ffffff" stroke="'+col+'" stroke-width="3"/>'+
  '<g data-art="s'+idx+'numBadge" style="opacity:'+(showNum?1:0)+'">'+
  '<circle data-art="s'+idx+'numCircle" cx="'+(box.signX+30)+'" cy="'+signCy+'" r="16" fill="'+col+'"/>'+
  '<text class="s8-num" data-art="s'+idx+'num" x="'+(box.signX+30)+'" y="'+(signCy+7)+'" text-anchor="middle" font-size="20" fill="#ffffff">'+sk.covered+'</text>'+
  '</g>'+
  '<text class="s8-lbl" data-art="s'+idx+'word" x="'+(showNum?signCx+16:signCx)+'" y="'+(signCy+7.5)+'" text-anchor="middle" font-size="22" fill="'+col+'">'+word+'</text>'+
  '</g></g>';
}

// Tappable waiting cloud button art (centered at 46, 42 in 92x80 viewBox).
function cloudButtonArt(p){
 return '<g stroke="none"><g transform="translate(46 42)">'+
  '<circle r="34" fill="#ffffff" fill-opacity=".9" stroke="#0284c7" stroke-width="2.6" stroke-dasharray="5 3"/>'+
  puffCloud(p,'white',64,36)+
  '<circle cx="22" cy="-20" r="10.5" fill="#0284c7" stroke="#ffffff" stroke-width="2"/>'+
  '<path d="M22 -24.5 V-15.5 M17.5 -20 H26.5" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round"/>'+
  '</g></g>';
}

function buildScene(p,rawSet){
 const {skies,signs}=normSet(rawSet);
 const boxes=boxesFor(skies.length);
 let body='<g stroke="none"><g clip-path="url(#'+p+'stage)">'+pitchBg(p);
 skies.forEach((sk,i)=>{body+=buildSkyPanel(p,i,sk,boxes[i],signs)});
 body+='</g></g>';
 return defs(p)+body;
}

function applyState(L,state,rawSet){
 const {skies,signs}=normSet(rawSet);
 const cloudBtn=L.one('#cloud');
 if(cloudBtn){
  cloudBtn.style.opacity=state==='clear'?'1':'0';
  cloudBtn.style.transform='translate(0px,0px) scale(1)';
  cloudBtn.disabled=state!=='clear';
 }

 skies.forEach((sk,i)=>{
  const isClear=state==='clear';
  const isWet=state==='wet';
  const isColoured=state==='coloured';
  const showGrid=state==='counted'||isClear||isWet;
  const showSign=showGrid;

  setOp(L,'s'+i+'grid',showGrid?1:0);
  setOp(L,'s'+i+'sign',showSign?1:0);

  const count=isClear?0:isWet?8:sk.covered;
  const fall=isWet?'snow':isColoured?(sk.tone==='dark'?'rain':'none'):sk.fall;
  const showNum=showSign&&fall==='none';

  for(let c=0;c<8;c++){
   setOp(L,'s'+i+'cl'+c,c<count?1:0);
   setOp(L,'s'+i+'hi'+c,(state==='counted'&&fall==='none'&&c<count)?1:0);
  }
  setOp(L,'s'+i+'rain',fall==='rain'?1:0);
  setOp(L,'s'+i+'rainA',fall==='rain'?1:0);
  setOp(L,'s'+i+'rainB',fall==='rain'?1:0);
  setTf(L,'s'+i+'rainA','translate(0px,0px)');
  setTf(L,'s'+i+'rainB','translate(0px,0px)');
  setOp(L,'s'+i+'snow',fall==='snow'?1:0);
  setOp(L,'s'+i+'snowA',fall==='snow'?1:0);
  setOp(L,'s'+i+'snowB',fall==='snow'?1:0);
  setTf(L,'s'+i+'snowA','translate(0px,0px)');
  setTf(L,'s'+i+'snowB','translate(0px,0px)');
  setOp(L,'s'+i+'numBadge',showNum?1:0);
  setTxt(L,'s'+i+'num',String(count));
  setTxt(L,'s'+i+'word',ruleWord(count,fall,signs));
  setSignColor(L,i,count,fall);
  setOp(L,'s'+i+'sun',isColoured?(sk.tone==='dark'?0:.95):(sk.tone==='dark'?0:.45));
 });
}

// fill: clear -> counted (6000 ms). Edge case: covered === 0 stays at 0/sunny without showing a cloud!
function moveFill(L,rawSet){
 const ms=6000;
 const {skies,signs}=normSet(rawSet);
 const sk=skies[0];
 const target=sk.covered;
 const play=[];
 const cues=[];
 for(let c=0;c<target;c++){
  const t0=0.06+(c/target)*0.76;
  const t1=Math.min(.96,t0+0.10);
  play.push(key(L,'s0cl'+c,timed([
   [0,{opacity:0}],[t0,{opacity:0}],[t1,{opacity:1}],[1,{opacity:1}]
  ]),0,ms));
  play.push(key(L,'s0hi'+c,timed([
   [0,{opacity:0}],[t0,{opacity:0}],[t1,{opacity:1}],[1,{opacity:1}]
  ]),0,ms));
  // Update number right after the cloud becomes visible.
  cues.push([Math.round(t1*ms),()=>{
   const n=c+1;
   setTxt(L,'s0num',String(n));
   setTxt(L,'s0word',ruleWord(n,'none',signs));
   setSignColor(L,0,n,'none');
  }]);
 }
 const cloudBtn=L.one('#cloud');
 if(cloudBtn){
  play.push([cloudBtn,timed([
   [0,{opacity:1,transform:'translate(0px,0px) scale(1)'}],
   [.14,{opacity:0,transform:'translate(-36px,26px) scale(.7)'}],
   [1,{opacity:0,transform:'translate(-36px,26px) scale(.7)'}]
  ]),0,ms]);
 }
 return {ms,play:filterKeys(play),cues};
}

// weather: counted -> wet (5200 ms). Edge case: startN === 8 skips cell fade-in & number jumps!
function moveWeather(L,rawSet){
 const ms=5200;
 const {skies,signs}=normSet(rawSet);
 const sk=skies[0];
 const startN=sk.covered;
 const play=[];
 const cues=[];
 for(let c=startN;c<8;c++){
  const frac=(c===6)?0.16:0.32;
  const t1=frac+0.08;
  play.push(key(L,'s0cl'+c,timed([
   [0,{opacity:0}],[frac,{opacity:0}],[t1,{opacity:1}],[1,{opacity:1}]
  ]),0,ms));
  // Highlight parts 7 & 8 with yellow light like the first 6.
  play.push(key(L,'s0hi'+c,timed([
   [0,{opacity:0}],[frac,{opacity:0}],[t1,{opacity:1}],[1,{opacity:1}]
  ]),0,ms));
 }
 if(startN<7){
  cues.push([Math.round(0.24*ms),()=>{
   setTxt(L,'s0num','7');
   setTxt(L,'s0word',ruleWord(7,'none',signs));
   setSignColor(L,0,7,'none');
  }]);
 }
 if(startN<8){
  cues.push([Math.round(0.40*ms),()=>{
   setTxt(L,'s0num','8');
   setTxt(L,'s0word',ruleWord(8,'none',signs));
   setSignColor(L,0,8,'none');
  }]);
 }
 // Rain actually falls -> hides number, sign says rain
 play.push(key(L,'s0rain',timed([
  [0,{opacity:0}],[.48,{opacity:0}],[.54,{opacity:1}],[.74,{opacity:1}],[.80,{opacity:0}],[1,{opacity:0}]
 ]),0,ms));
 play.push(key(L,'s0rainA',fallCycle(.48,.80,3,-8,26,false),0,ms));
 play.push(key(L,'s0rainB',fallCycle(.48,.80,3,-8,26,true),0,ms));
 play.push(key(L,'s0numBadge',timed([
  [0,{opacity:1}],[.48,{opacity:1}],[.54,{opacity:0}],[1,{opacity:0}]
 ]),0,ms));
 cues.push([Math.round(0.54*ms),()=>{
  setTxt(L,'s0word',ruleWord(8,'rain',signs));
  setSignColor(L,0,8,'rain');
 }]);
 // Snow actually falls -> sign says snow
 play.push(key(L,'s0snow',timed([
  [0,{opacity:0}],[.76,{opacity:0}],[.82,{opacity:1}],[1,{opacity:1}]
 ]),0,ms));
 play.push(key(L,'s0snowA',fallCycle(.76,1.0,2,5,24,false),0,ms));
 play.push(key(L,'s0snowB',fallCycle(.76,1.0,2,5,24,true),0,ms));
 cues.push([Math.round(0.80*ms),()=>{
  setTxt(L,'s0word',ruleWord(8,'snow',signs));
  setSignColor(L,0,8,'snow');
 }]);
 return {ms,play:filterKeys(play),cues};
}

// count: sky -> counted (4200 ms). Sign & dry numeric badge show together with counting; cues sorted across panels.
function moveCount(L,rawSet){
 const ms=4200;
 const {skies,signs}=normSet(rawSet);
 const play=[];
 const cues=[];
 skies.forEach((sk,i)=>{
  play.push(key(L,'s'+i+'grid',timed([
   [0,{opacity:0,transform:'translateY(-12px)'}],[.20,{opacity:1,transform:'translateY(0)'}],[1,{opacity:1,transform:'translateY(0)'}]
  ]),0,ms));
  if(sk.fall==='none'){
   // Seed sign at 0 before sign fades in at 0.18, and make numeric badge visible with the sign.
   cues.push([Math.round(0.10*ms),()=>{
    setTxt(L,'s'+i+'num','0');
    setTxt(L,'s'+i+'word',ruleWord(0,'none',signs));
    setSignColor(L,i,0,'none');
   }]);
   play.push(key(L,'s'+i+'numBadge',timed([
    [0,{opacity:0}],[.18,{opacity:0}],[.28,{opacity:1}],[1,{opacity:1}]
   ]),0,ms));
   for(let c=0;c<sk.covered;c++){
    const t0=0.26+(c/Math.max(1,sk.covered))*0.52;
    const t1=Math.min(.92,t0+0.08);
    play.push(key(L,'s'+i+'hi'+c,timed([
     [0,{opacity:0}],[t0,{opacity:0}],[t1,{opacity:1}],[1,{opacity:1}]
    ]),0,ms));
    cues.push([Math.round((t0+0.04)*ms),()=>{
     const n=c+1;
     setTxt(L,'s'+i+'num',String(n));
     setTxt(L,'s'+i+'word',ruleWord(n,'none',signs));
     setSignColor(L,i,n,'none');
    }]);
   }
  }else if(sk.fall==='rain'){
   play.push(key(L,'s'+i+'rainA',fallCycle(.05,1.0,4,-8,26,false),0,ms));
   play.push(key(L,'s'+i+'rainB',fallCycle(.05,1.0,4,-8,26,true),0,ms));
  }else if(sk.fall==='snow'){
   play.push(key(L,'s'+i+'snowA',fallCycle(.05,1.0,3,5,24,false),0,ms));
   play.push(key(L,'s'+i+'snowB',fallCycle(.05,1.0,3,5,24,true),0,ms));
  }
  play.push(key(L,'s'+i+'sign',timed([
   [0,{opacity:0}],[.18,{opacity:0}],[.28,{opacity:1}],[1,{opacity:1}]
  ]),0,ms));
 });
 cues.sort((a,b)=>a[0]-b[0]);
 return {ms,play:filterKeys(play),cues};
}

// colors: sky -> coloured (3200 ms). Light shows white vs dark clouds; dark ones rain actively.
function moveColors(L,rawSet){
 const ms=3200;
 const {skies}=normSet(rawSet);
 const play=[];
 skies.forEach((sk,i)=>{
  if(sk.tone==='dark'){
   play.push(key(L,'s'+i+'rain',timed([
    [0,{opacity:0}],[.34,{opacity:0}],[.48,{opacity:1}],[1,{opacity:1}]
   ]),0,ms));
   play.push(key(L,'s'+i+'rainA',fallCycle(.34,1.0,3,-8,26,false),0,ms));
   play.push(key(L,'s'+i+'rainB',fallCycle(.34,1.0,3,-8,26,true),0,ms));
  }else{
   play.push(key(L,'s'+i+'sun',timed([
    [0,{opacity:.45}],[.55,{opacity:.95}],[1,{opacity:.95}]
   ]),0,ms));
  }
 });
 return {ms,play:filterKeys(play),cues:[]};
}

scene('sky-eight',{
 set:{skies:[{covered:3}],signs:['sunny','cloudy','rain','snow']},
 things:['cloud'],
 draw:(L,set)=>L.full(buildScene(P,set))+
  L.piece('cloud','<div class="s8-piece-cloud" style="width:100%;height:100%">'+svgWrap('0 0 92 80',cloudButtonArt(P+'b-'))+'</div>',[502,16,92,80],{tap:'The cloud',also:'disabled'}),
 states:{
  sky:(L,set)=>applyState(L,'sky',set),
  counted:(L,set)=>applyState(L,'counted',set),
  clear:(L,set)=>applyState(L,'clear',set),
  wet:(L,set)=>applyState(L,'wet',set),
  coloured:(L,set)=>applyState(L,'coloured',set)
 },
 moves:{
  fill:{from:'clear',to:'counted',ms:6000,play:(L,set)=>moveFill(L,set).play,cues:(L,set)=>moveFill(L,set).cues},
  weather:{from:'counted',to:'wet',ms:5200,play:(L,set)=>moveWeather(L,set).play,cues:(L,set)=>moveWeather(L,set).cues},
  count:{from:'sky',to:'counted',ms:4200,play:(L,set)=>moveCount(L,set).play,cues:(L,set)=>moveCount(L,set).cues},
  colors:{from:'sky',to:'coloured',ms:3200,play:(L,set)=>moveColors(L,set).play,cues:(L,set)=>moveColors(L,set).cues}
 },
 cover:set=>{
  const p=P+'c-';
  const raw=set||{skies:[{covered:3}],signs:['sunny','cloudy','rain','snow']};
  const {skies,signs}=normSet(raw);
  const boxes=boxesFor(skies.length);
  let body='<g stroke="none"><g clip-path="url(#'+p+'stage)">'+pitchBg(p);
  skies.forEach((sk,i)=>{
   body+=buildSkyPanel(p,i,sk,boxes[i],signs)
    .replace('data-art="s'+i+'grid" style="opacity:0"','data-art="s'+i+'grid" style="opacity:1"')
    .replace('data-art="s'+i+'sign" style="opacity:0"','data-art="s'+i+'sign" style="opacity:1"');
  });
  body+='</g></g>';
  return svgWrap('0 0 560 300',defs(p)+body);
 }
});
})();
