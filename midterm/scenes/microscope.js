// microscope: a school compound microscope seen from the side beside its round eyepiece view.
// Contract: handoff/scene-contracts/scenes.md. Knows no lesson, no sentence, and no right answer.
// Safe focusing sequence: lowest power first -> bring lens close watching from the side -> look in and move lens away.
// Lighting: bright cloudy window ONLY (never direct sunlight, per M56-59).
// Magnification: strictly linear relative diameter in both `times` and `both` views.
 const P='microscope-';
 const f2=v=>Math.round(v*100)/100;
 const f3=v=>Math.round(v*1000)/1000;
 const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 // Inverse of pairRoll()'s cubic-bezier(.4,0,.3,1) so keyframes hit exact ms cues.
 const bez=(s,p,q)=>3*(1-s)*(1-s)*s*p+3*(1-s)*s*s*q+s*s*s;
 function ease(u){
  if(u<=0)return 0;if(u>=1)return 1;
  let a=0,b=1;
  for(let i=0;i<26;i++){const m=(a+b)/2;bez(m,.4,.3)<u?a=m:b=m}
  return bez((a+b)/2,0,1);
 }
 // Uniform transform string so any two poses interpolate smoothly.
 const T=({x=0,y=0,r=0,sx=1,sy=1,ox=0,oy=0}={})=>
  'translate('+f2(x+ox)+'px,'+f2(y+oy)+'px) rotate('+f2(r)+'deg) scale('+f3(sx)+','+f3(sy)+') translate('+f2(-ox)+'px,'+f2(-oy)+'px)';

 // ---------- Layout constants in 560 x 300 stage space
 const OX=156;                   // optical axis x of eyepiece, objective, slide, condenser, mirror
 const TUR_Y=112;                // revolving nosepiece pivot y (moves down by dy)
 const GLASS_Y=186;              // top surface of cover slip
 const STAGE_Y=194;              // top surface of stage
 const KNOB={x:240,y:114};       // coarse/fine adjustment knob center (clear above high badge)
 const MIR={x:OX,y:240};         // reflector mirror gimbal center
 const VP={cx:444,cy:130,r:80};  // single round eyepiece viewport (room above/below for 22px chips)
 const BL={cx:364,cy:134,r:53};  // low-power comparison viewport (wide, bright)
 const BH={cx:492,cy:134,r:53};  // high-power comparison viewport (narrow, darker)

 // Body tube vertical offsets (low barrel bottom is TUR_Y + 40 = 152 at dy=0):
 // bench=0 (gap 34), wide=6 (gap 28), close=30.5 (gap 3.5), sharp=18 (gap 16), crash=35 (hits glass at 187).
 const DY={bench:0,wide:6,close:30.5,sharp:18,crash:35,times:6};
 // Turret angles: low sits at local 0 deg, high sits at local -68 deg.
 // +34 deg parks both symmetrically (+34/-34) in bench with wide separation and zero hint toward either lens.
 const ANG={park:34,low:0,high:68};
 // Mirror tilt: -10 deg tilted away (dark), +34 deg angled toward bright window (lit).
 const MTILT={off:-10,on:34};

 // ---------- Settings normalization
 const DEFAULT_NAMES=['eyepiece','objective lens','stage','adjustment knob','reflector'];
 function cfg(s){
  const eye=Number(s.eyepiece)>0?Number(s.eyepiece):10;
  const obj=Number(s.objective)>0?Number(s.objective):10;
  const low=obj>10?4:obj;
  const high=obj>10?obj:40;
  const mag=eye*obj;
  const rawNames=Array.isArray(s.names)&&s.names.length>=5?s.names:DEFAULT_NAMES;
  const names=DEFAULT_NAMES.map((d,i)=>String(rawNames[i]??d));
  // Strictly linear magnification scale in `times`: 400x -> 3.16 (spike radius ~50 in r=80 viewport),
  // 100x -> 0.79 (1/4 diameter of 400x), 40x -> 0.316 (1/10 diameter of 400x).
  const magScale=3.16*(mag/400);
  const lowLabel=low+'×',highLabel=high+'×',eyeLabel=eye+'×',objLabel=obj+'×',magLabel=mag+'×';
  // Strictly linear diameter ratio in `both`: highScale / lowScale === high / low.
  const bothRatio=high/Math.max(1,low);
  const lowScale=bothRatio<=4.5?.42:Math.min(.42,3.0/bothRatio);
  const highScale=lowScale*bothRatio;
  // Exact cropped radius inside low-power circle corresponding 1:1 to high-power circle BH.r.
  const cropR=BL.r/Math.max(1,bothRatio);
  // Fit equation chip positions cleanly for 2- to 5-character numbers inside x: 272..552.
  const bw=t=>Math.max(54,Math.round(t.length*12.5+16));
  const eqEw=bw(eyeLabel),eqOw=bw(objLabel),eqMw=Math.max(70,bw(magLabel));
  const eqGap=22,eqTotal=eqEw+eqGap+eqOw+eqGap+eqMw;
  const eqLeft=Math.min(286,548-eqTotal);
  const eqEx=eqLeft+eqEw/2,eqX1=eqLeft+eqEw+eqGap/2,eqOx=eqLeft+eqEw+eqGap+eqOw/2,eqX2=eqLeft+eqEw+eqGap+eqOw+eqGap/2,eqMx=eqLeft+eqEw+eqGap+eqOw+eqGap+eqMw/2;
  return {eye,obj,low,high,mag,names,magScale,lowLabel,highLabel,eyeLabel,objLabel,magLabel,bothRatio,lowScale,highScale,cropR,useHighInTimes:obj>10,
   eq:{ew:eqEw,ow:eqOw,mw:eqMw,ex:eqEx,x1:eqX1,ox:eqOx,x2:eqX2,mx:eqMx}};
 }

 // ---------- Objective badge positions: low always left of OX (inside lens hitbox), high always well right (outside lens hitbox)
 function lowTagXY(ang,dy){
  if(Math.abs(ang-ANG.park)<1)return {x:98,y:138+dy};   // bench: strictly inside button#lens [63..145, 102..182]
  if(Math.abs(ang-ANG.high)<1)return {x:80,y:126+dy};
  return {x:108,y:136+dy};
 }
 function highTagXY(ang,dy){
  if(Math.abs(ang-ANG.park)<1)return {x:196,y:172+dy}; // bench: strictly outside button#lens (dead zone >=22 units) & below knob
  if(Math.abs(ang-ANG.high)<1)return {x:198,y:146+dy};
  return {x:206,y:156+dy};
 }

 // ---------- Single pose builder: every state sets every animated piece completely
 function pose(C,name){
  const m={},put=(k,t,o=1)=>{m[k]={t,o}};
  const lit=['wide','sharp','bright','cracked','times','both'].includes(name);
  const isSharp=['sharp','times','both'].includes(name);
  const isBlur=['wide','cracked'].includes(name);
  const isCrack=name==='cracked';
  const isTimes=name==='times';
  const isBoth=name==='both';
  const isNamed=name==='named';
  const dy=name==='wide'?DY.wide:name==='sharp'||name==='both'?DY.sharp:name==='cracked'?DY.crash:name==='times'?DY.times:DY.bench;
  const turAng=isTimes?(C.useHighInTimes?ANG.high:ANG.low):(['wide','sharp','cracked','both'].includes(name)?ANG.low:ANG.park);
  const knobAng=name==='wide'?0:name==='sharp'||name==='both'?62:name==='cracked'?170:0;
  const mirAng=lit?MTILT.on:MTILT.off;
  const lp=lowTagXY(turAng,dy),hp=highTagXY(turAng,dy);

  put('tube',T({y:dy}),1);
  put('turret',T({r:turAng,ox:OX,oy:TUR_Y}),1);
  put('tagLow',T(lp),1);
  put('tagHigh',T(hp),1);
  put('knobWheel',T({r:knobAng,ox:KNOB.x,oy:KNOB.y}),1);
  put('mirrorGlass',T({r:mirAng,ox:MIR.x,oy:MIR.y}),1);
  put('winRay',T(),lit?1:0);
  put('stageRay',T(),lit?1:0);
  put('slideCrack',T(),isCrack?1:0);
  put('spark',T({sx:.2,sy:.2,ox:OX,oy:GLASS_Y}),0);

  // Subtle cues / icons
  put('eyeSide',T(),0);
  put('eyeTop',T(),0);
  put('gapMark',T(),0);
  put('arrowUp',T(),0);
  put('arrowDown',T(),0);
  put('warnRim',T(),isCrack?1:0);
  put('warnTri',T(),isCrack?1:0);
  put('lensSpot',T(),0);
  put('mirSpot',T(),0);
  put('eyeSpot',T(),0);

  // Single round eyepiece view (hidden during `named` so dedicated parts panel owns right space cleanly)
  put('vpSingle',T(),isBoth||isNamed?0:1);
  put('vpBright',T(),lit?1:0);
  put('pollenBlur',T({x:VP.cx,y:VP.cy,sx:isCrack?.58:.48,sy:isCrack?.58:.48}),isBlur?1:0);
  put('pollenSharp',T({x:VP.cx,y:VP.cy,sx:.48,sy:.48}),isSharp&&!isTimes?1:0);
  put('pollenTimes',T({x:VP.cx,y:VP.cy,sx:C.magScale,sy:C.magScale}),isTimes?1:0);
  put('vpCrack',T(),isCrack?1:0);
  put('zoomRing',T(),0);

  // Dual comparison views (`both`)
  put('vpDual',T(),isBoth?1:0);
  put('vpLowG',T({x:0,y:0,sx:1,sy:1,ox:BL.cx,oy:BL.cy}),isBoth?1:0);
  put('vpHighG',T({x:0,y:0,sx:1,sy:1,ox:BH.cx,oy:BH.cy}),isBoth?1:0);
  put('dualTags',T(),isBoth?1:0);
  put('dualLinks',T(),isBoth?1:0);

  // Dedicated readable parts panel + numbered microscope badges (`named`)
  put('partsPanel',T(),isNamed?1:0);
  for(let i=0;i<5;i++){
   put('pin'+i,T(),isNamed?1:0);
   put('row'+i,T(),isNamed?1:0);
   put('rowHi'+i,T(),0);
   put('hl'+i,T(),0);
  }

  // Magnification equation chips (`times`)
  put('flyEye',T({x:0,y:0}),0);
  put('flyObj',T({x:0,y:0}),0);
  put('eqRow',T(),isTimes?1:0);
  put('eqProd',T({sx:1,sy:1,ox:C.eq.mx,oy:242}),isTimes?1:0);
  put('timesTag',T(),isTimes?1:0);
  return {m};
 }

 const find=(L,k)=>L.one('[data-art="'+k+'"]');
 function apply(L,ps){
  for(const [k,v] of Object.entries(ps.m)){
   const e=find(L,k);if(e){e.style.transform=v.t;e.style.opacity=v.o}
  }
 }
 // Collects ONE keyframe track per animated piece, holding final state to full ms.
 function track(L,ms,from){
  const list={},cur=k=>{const a=list[k];return a&&a.length?a[a.length-1][1]:from.m[k]};
  return {
   go(k,t0,t1,v){
    if(!from.m[k])return;
    const c=cur(k),a=list[k]??=[];
    a.push([Math.max(0,t0),c],[Math.min(ms,Math.max(t0,t1)),{...c,...v}]);
   },
   set(k,t,v){
    if(!from.m[k])return;
    const c=cur(k),a=list[k]??=[];
    a.push([Math.max(0,t),{...c,...v}]);
   },
   out(){
    return Object.entries(list).map(([k,a])=>{
     const el=find(L,k);if(!el)return null;
     a.sort((x,y)=>x[0]-y[0]);
     const raw=[[0,from.m[k]],...a,[ms,a[a.length-1][1]]];
     const keys=[];
     for(const [t,v] of raw){
      if(keys.length&&Math.abs(keys[keys.length-1][0]-t)<1e-6)keys[keys.length-1]=[t,v];
      else keys.push([t,v]);
     }
     if(keys.length<2)keys.push([ms,keys[0][1]]);
     const frames=keys.map(([t,v])=>({offset:ease(t/ms),transform:v.t,opacity:v.o,easing:'linear'}));
     return [el,frames,0,ms];
    }).filter(Boolean);
   }
  };
 }

 // ---------- SVG Defs (prefixed with microscope- so stage and cover never collide)
 function defs(p){
  const lg=(id,stops,a='x1="0" y1="0" x2="0" y2="1"')=>'<linearGradient id="'+p+id+'" '+a+'>'+stops.map(([o,c,op=1])=>'<stop offset="'+o+'%" stop-color="'+c+'" stop-opacity="'+op+'"/>').join('')+'</linearGradient>';
  const rg=(id,stops,a='')=>'<radialGradient id="'+p+id+'" '+a+'>'+stops.map(([o,c,op=1])=>'<stop offset="'+o+'%" stop-color="'+c+'" stop-opacity="'+op+'"/>').join('')+'</radialGradient>';
  return '<defs>'+
   lg('wall',[[0,'#dfeaf2'],[62,'#eaf1f6'],[100,'#cfdbe4']])+
   lg('bench',[[0,'#d4a26a'],[14,'#bc844c'],[100,'#83552d']])+
   lg('winSky',[[0,'#cde6fa'],[55,'#eef6fd'],[100,'#fbfdff']])+
   lg('winRay',[[0,'#f4fbff',.48],[55,'#e3f4ff',.22],[100,'#e3f4ff',.08]],'x1="0" y1="0" x2="1" y2="1"')+
   lg('stageBeam',[[0,'#ffffff',.42],[45,'#e8f7ff',.26],[100,'#fffdf2',.48]],'x1="0" y1="1" x2="0" y2="0"')+
   lg('metal',[[0,'#f2f6fa'],[28,'#cfd9e3'],[72,'#8f9fae'],[100,'#5d6d7d']],'x1="0" y1="0" x2="1" y2="0"')+
   lg('metalDark',[[0,'#586776'],[45,'#374452'],[100,'#1f2833']],'x1="0" y1="0" x2="1" y2="0"')+
   lg('arm',[[0,'#edf2f7'],[35,'#c6d2dd'],[85,'#8798a8'],[100,'#5c6c7c']],'x1="0" y1="0" x2="1" y2="1"')+
   lg('mirrorFace',[[0,'#f4fbff'],[42,'#a6cfe6'],[62,'#e5f5fd'],[100,'#6c9db8']],'x1="0" y1="0" x2="1" y2="0"')+
   lg('glass',[[0,'#e9f8ff',.8],[50,'#bfe7f7',.52],[100,'#e9f8ff',.85]],'x1="0" y1="0" x2="1" y2="0"')+
   rg('vpDark',[[0,'#1e2938'],[72,'#0f1722'],[100,'#090d14']])+
   rg('vpLight',[[0,'#ffffff'],[68,'#eef5fa'],[100,'#cad8e4']])+
   rg('vpDim',[[0,'#dfe8ee'],[58,'#b5c4d0'],[100,'#6c7e8e']])+
   rg('pollenCore',[[0,'#fff09b'],[42,'#f2b932'],[82,'#cc7d16'],[100,'#9a5308']],'cx="38%" cy="35%" r="65%"')+
   rg('shadow',[[0,'#2b1a0c',.38],[100,'#2b1a0c',0]])+
   '<filter id="'+p+'blur" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="2.6"/></filter>'+
   '<clipPath id="'+p+'clipVP"><circle cx="'+VP.cx+'" cy="'+VP.cy+'" r="'+VP.r+'"/></clipPath>'+
   '<clipPath id="'+p+'clipBL"><circle cx="'+BL.cx+'" cy="'+BL.cy+'" r="'+BL.r+'"/></clipPath>'+
   '<clipPath id="'+p+'clipBH"><circle cx="'+BH.cx+'" cy="'+BH.cy+'" r="'+BH.r+'"/></clipPath>'+
   '</defs>';
 }

 // ---------- Reusable drawings
 // Spiky luffa-style golden pollen grain centered at (0,0), outer spike radius ~1.32*r.
 function pollenGrain(p,r=12){
  const spikes=12;let pts='';
  for(let i=0;i<spikes*2;i++){
   const a=i*Math.PI/spikes,rr=i%2?r*.92:r*1.32;
   pts+=(i?'L':'M')+f2(Math.cos(a)*rr)+' '+f2(Math.sin(a)*rr);
  }
  return '<path d="'+pts+'Z" fill="url(#'+p+'pollenCore)" stroke="#9e5e0c" stroke-width=".9" stroke-linejoin="round"/>'+
   '<circle cx="'+f2(-r*.22)+'" cy="'+f2(-r*.24)+'" r="'+f2(r*.4)+'" fill="#fff7b8" opacity=".45"/>'+
   '<circle cx="'+f2(r*.24)+'" cy="'+f2(r*.18)+'" r="'+f2(r*.13)+'" fill="#8c4c0a" opacity=".5"/>'+
   '<circle cx="'+f2(-r*.1)+'" cy="'+f2(r*.32)+'" r="'+f2(r*.11)+'" fill="#8c4c0a" opacity=".45"/>'+
   '<circle cx="'+f2(r*.3)+'" cy="'+f2(-r*.22)+'" r="'+f2(r*.1)+'" fill="#8c4c0a" opacity=".4"/>';
 }
 // Five pollen grains arranged around (0,0): center hero + 4 companions for wide vs narrow clarity.
 function pollenField(p){
  const grains=[[0,0,12],[-56,-34,8.5],[58,-42,7.5],[-52,46,8],[62,38,9]];
  return grains.map(([x,y,r])=>'<g transform="translate('+x+' '+y+')">'+pollenGrain(p,r)+'</g>').join('');
 }
 // Crack lines shared across eyepiece view (no sentences!).
 const crackLines='<path d="M402 88L428 118L450 112L476 136L508 128M428 118L416 154L394 176M450 112L458 72M450 112L464 148L494 182M464 148L440 166M416 154L440 166" fill="none" stroke="#1b2632" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>'+
  '<path d="M402 88L428 118L450 112L476 136L508 128M428 118L416 154L394 176M450 112L458 72M450 112L464 148L494 182" fill="none" stroke="#ffffff" stroke-width=".9" opacity=".8" stroke-linecap="round" stroke-linejoin="round"/>';
 // Watching-eye icon (neutral crisp graphic: tells child WHERE to look with sound off).
 const eyeIcon='<ellipse cx="0" cy="0" rx="13" ry="7.8" fill="#ffffff" stroke="#1f3b52" stroke-width="2"/><circle cx="0" cy="0" r="4.4" fill="#2c7bb6"/><circle cx="0" cy="0" r="2.2" fill="#102030"/><circle cx="-1.6" cy="-1.6" r="1.2" fill="#fff"/>';
 // Large readable pill chip (22px SVG -> ~13.2 CSS px at 360px wide).
 function numChip(text,x,y,w,h,bg,fg,bd,cls='ms-pill'){
  return '<rect x="'+(x-w/2)+'" y="'+(y-h/2)+'" width="'+w+'" height="'+h+'" rx="'+(h/2)+'" fill="'+bg+'" stroke="'+bd+'" stroke-width="1.8"/>'+
   '<text x="'+x+'" y="'+(y+7.2)+'" text-anchor="middle" fill="'+fg+'" class="'+cls+'">'+esc(text)+'</text>';
 }
 // Large lens badge centered at (0,0) for objective tags (20px SVG -> ~12 CSS px at 360px wide).
 function lensBadge(text,bg,fg,bd){
  const w=Math.max(48,Math.round(text.length*11.6+16)),h=28;
  return '<rect x="'+(-w/2)+'" y="'+(-h/2)+'" width="'+w+'" height="'+h+'" rx="10" fill="'+bg+'" stroke="'+bd+'" stroke-width="1.8"/>'+
   '<text x="0" y="6.8" text-anchor="middle" fill="'+fg+'" class="ms-badge">'+esc(text)+'</text>';
 }
 // Highlight ring for parts tour / tap guidance.
 const ring=(k,cx,cy,rx,ry)=>'<ellipse data-art="'+k+'" class="ms-fx" cx="'+cx+'" cy="'+cy+'" rx="'+rx+'" ry="'+ry+'" fill="none" stroke="#f59e0b" stroke-width="4" opacity="0"/>';
 // Numbered part marker dot on microscope (matches rows 1..5 in parts panel).
 function pinDot(i,cx,cy){
  return '<g data-art="pin'+i+'" class="ms-fx" opacity="0">'+
   '<circle cx="'+cx+'" cy="'+cy+'" r="13" fill="#1d3557" stroke="#ffffff" stroke-width="2"/>'+
   '<text x="'+cx+'" y="'+(cy+6.2)+'" text-anchor="middle" fill="#ffffff" font-size="18" class="ms-num">'+(i+1)+'</text></g>';
 }

 // ---------- Background: lab room wall, bright cloudy window (NO SUN!), wooden bench
 function roomArt(p){
  return '<rect width="560" height="268" fill="url(#'+p+'wall)"/>'+
   '<path d="M0 220H560" stroke="#c3d0da" stroke-width="1.2"/>'+
   // Bright cloudy daylight window (kept above low-lens badge zone; explicitly NO sun, per M56-59)
   '<g><rect x="6" y="16" width="52" height="104" rx="4" fill="url(#'+p+'winSky)" stroke="#92a8ba" stroke-width="2"/>'+
   '<path d="M11 48Q18 38 28 43Q37 36 47 45Q52 49 48 54H13Q9 52 11 48Z" fill="#ffffff" opacity=".92"/>'+
   '<path d="M20 84Q27 76 37 80Q46 74 52 82Q54 88 49 90H20Z" fill="#ffffff" opacity=".84"/>'+
   '<path d="M32 16V120M6 68H58" stroke="#92a8ba" stroke-width="2"/>'+
   '<rect x="3" y="118" width="58" height="5" rx="2" fill="#e8eef3" stroke="#92a8ba" stroke-width="1.2"/></g>'+
   // Soft daylight wash rays from window to mirror (controlled by winRay opacity)
   '<g data-art="winRay" class="ms-fx" opacity="0">'+
   '<polygon points="56,22 56,116 172,248 136,232" fill="url(#'+p+'winRay)"/>'+
   '<path d="M58 46L150 236M58 78L154 240M58 106L148 246" stroke="#ffffff" stroke-width="1.6" opacity=".48" stroke-dasharray="5 5"/>'+
   '</g>'+
   // Lab bench
   '<rect y="266" width="560" height="34" fill="url(#'+p+'bench)"/>'+
   '<path d="M0 266H560" stroke="#e9c190" stroke-width="1.6"/>'+
   '<path d="M0 281H560M40 292H220M310 289H510" stroke="#6f4624" stroke-width="1" opacity=".32"/>'+
   // Soft contact shadow under microscope base
   '<ellipse cx="174" cy="272" rx="88" ry="6" fill="url(#'+p+'shadow)"/>';
 }

 // ---------- Microscope side view
 function scopeArt(p,C){
  // Low & high objective barrels in local turret space (pivot at OX, TUR_Y)
  const lowBar='<g transform="translate('+OX+' '+TUR_Y+')">'+
   '<rect x="-8.5" y="4" width="17" height="32" rx="3" fill="url(#'+p+'metal)" stroke="#4a5b6b" stroke-width="1.2"/>'+
   '<rect x="-8.5" y="24" width="17" height="5" fill="#e5534b"/>'+
   '<rect x="-6.5" y="36" width="13" height="4" rx="1.2" fill="#2f3b48"/>'+
   '<ellipse cx="0" cy="40" rx="5.2" ry="1.6" fill="#7ecdf0"/></g>';
  const highBar='<g transform="translate('+OX+' '+TUR_Y+') rotate(-68)">'+
   '<rect x="-8.5" y="4" width="17" height="44" rx="3" fill="url(#'+p+'metal)" stroke="#4a5b6b" stroke-width="1.2"/>'+
   '<rect x="-8.5" y="34" width="17" height="5" fill="#2b7ec9"/>'+
   '<rect x="-6.5" y="48" width="13" height="4" rx="1.2" fill="#2f3b48"/>'+
   '<ellipse cx="0" cy="52" rx="5.2" ry="1.6" fill="#7ecdf0"/></g>';

  // Knurled adjustment knob centered at KNOB (x=240, y=114)
  const teeth=Array.from({length:12},(_,i)=>'<line x1="0" y1="-21" x2="0" y2="-16.5" transform="rotate('+(i*30)+')" stroke="#1d2732" stroke-width="2.2" stroke-linecap="round"/>').join('');
  const knobWheel='<g data-art="knobWheel" class="ms-move" style="transform-origin:0 0">'+
   '<g transform="translate('+KNOB.x+' '+KNOB.y+')">'+
   '<circle r="22" fill="url(#'+p+'metalDark)" stroke="#1a222c" stroke-width="1.4"/>'+teeth+
   '<circle r="15" fill="#526273" stroke="#2c3846" stroke-width="1.2"/>'+
   '<circle r="9.5" fill="url(#'+p+'metal)" stroke="#3e4e5e" stroke-width="1"/>'+
   '<rect x="-2" y="-14" width="4" height="5.5" rx="1" fill="#ffd23f"/>'+
   '</g></g>';

  // Curved C-arm + vertical rack rail behind body tube
  const arm='<path d="M172 74H218Q246 74 248 106V192Q248 232 212 256H180V238H202Q224 222 224 190V114Q224 94 206 94H172Z" fill="url(#'+p+'arm)" stroke="#4c5c6d" stroke-width="1.5" stroke-linejoin="round"/>'+
   '<rect x="171" y="68" width="12" height="90" rx="2" fill="#3b4958" stroke="#222d38" stroke-width="1"/>'+
   Array.from({length:11},(_,i)=>'<line x1="172" y1="'+(74+i*7.6)+'" x2="182" y2="'+(74+i*7.6)+'" stroke="#7a8c9e" stroke-width="1"/>').join('');

  // Reflector light cone passing up through condenser & slide
  const stageRay='<g data-art="stageRay" class="ms-fx" opacity="0">'+
   '<polygon points="'+(OX-14)+',240 '+(OX+14)+',240 '+(OX+8)+',194 '+(OX-8)+',194" fill="url(#'+p+'stageBeam)"/>'+
   '<polygon points="'+(OX-8)+',188 '+(OX+8)+',188 '+(OX+12)+',152 '+(OX-12)+',152" fill="url(#'+p+'stageBeam)" opacity=".7"/>'+
   '</g>';

  // Base, gimbal & reflector mirror
  const base='<path d="M98 268Q100 252 120 252H232Q250 252 254 268V272H98Z" fill="url(#'+p+'metalDark)" stroke="#1f2833" stroke-width="1.5" stroke-linejoin="round"/>'+
   '<rect x="114" y="256" width="124" height="4" rx="2" fill="#708294" opacity=".45"/>'+
   '<path d="M'+(OX-13)+' 252V244M'+(OX+13)+' 252V244M'+(OX-13)+' 244Q'+OX+' 258 '+(OX+13)+' 244" fill="none" stroke="#627385" stroke-width="3" stroke-linecap="round"/>'+
   '<g data-art="mirrorGlass" class="ms-move" style="transform-origin:0 0">'+
   '<ellipse cx="'+MIR.x+'" cy="'+MIR.y+'" rx="25" ry="6.8" fill="#526273" stroke="#2c3846" stroke-width="1.3"/>'+
   '<ellipse cx="'+MIR.x+'" cy="'+(MIR.y-1.6)+'" rx="22" ry="4.6" fill="url(#'+p+'mirrorFace)" stroke="#8eb6cc" stroke-width=".9"/>'+
   '</g>';

  // Stage, condenser hole, clips, glass slide, cover slip, tiny pollen, and slide crack overlay
  const stage='<rect x="104" y="'+STAGE_Y+'" width="120" height="10" rx="2.5" fill="url(#'+p+'metalDark)" stroke="#1d2630" stroke-width="1.4"/>'+
   '<rect x="'+(OX-9)+'" y="'+STAGE_Y+'" width="18" height="10" fill="#202a36"/>'+
   '<ellipse cx="'+OX+'" cy="'+(STAGE_Y+1.5)+'" rx="9" ry="2.2" fill="#9bc7dc" opacity=".55"/>'+
   '<path d="M114 '+STAGE_Y+'V187H130M196 '+STAGE_Y+'V187H180" fill="none" stroke="#cbd5e1" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>'+
   '<rect x="120" y="188" width="72" height="5.5" rx="1" fill="url(#'+p+'glass)" stroke="#6a9db5" stroke-width="1.1"/>'+
   '<rect x="'+(OX-12)+'" y="'+GLASS_Y+'" width="24" height="2.4" rx=".6" fill="#d9f4ff" stroke="#5c93ad" stroke-width=".8"/>'+
   '<circle cx="'+OX+'" cy="188.6" r="1.8" fill="#e6a622"/>'+
   '<g data-art="slideCrack" class="ms-fx" opacity="0">'+
   '<path d="M'+(OX-11)+' 186.5L'+(OX-3)+' 190L'+OX+' 186.5L'+(OX+6)+' 191.5L'+(OX+11)+' 187" fill="none" stroke="#1d2630" stroke-width="1.7" stroke-linecap="round"/>'+
   '<path d="M'+OX+' 186.5L'+(OX-5)+' 193M'+OX+' 186.5L'+(OX+4)+' 193" fill="none" stroke="#1d2630" stroke-width="1.2"/>'+
   '<path d="M'+(OX-11)+' 186.5L'+(OX-3)+' 190L'+OX+' 186.5L'+(OX+6)+' 191.5L'+(OX+11)+' 187" fill="none" stroke="#ffffff" stroke-width=".6" opacity=".85"/>'+
   '</g>'+
   '<g data-art="spark" class="ms-move" style="transform-origin:0 0" opacity="0">'+
   '<path d="M'+OX+' 176L'+(OX+3)+' 183L'+(OX+11)+' 181L'+(OX+5)+' 186L'+(OX+12)+' 192L'+(OX+3)+' 189L'+OX+' 197L'+(OX-3)+' 189L'+(OX-12)+' 192L'+(OX-5)+' 186L'+(OX-11)+' 181L'+(OX-3)+' 183Z" fill="#ffd23f" stroke="#d93829" stroke-width="1.1"/>'+
   '</g>';

  // Moving body tube + eyepiece + revolving turret
  const eyeChipW=Math.max(54,Math.round(C.eyeLabel.length*11.8+16));
  const tube='<g data-art="tube" class="ms-move" style="transform-origin:0 0">'+
   '<rect x="'+(OX-16)+'" y="22" width="32" height="9" rx="3" fill="url(#'+p+'metalDark)" stroke="#1b242e" stroke-width="1.3"/>'+
   '<ellipse cx="'+OX+'" cy="22.5" rx="14" ry="2.6" fill="#4f6375"/>'+
   '<rect x="'+(OX-11)+'" y="31" width="22" height="27" fill="url(#'+p+'metalDark)" stroke="#1f2833" stroke-width="1.2"/>'+
   numChip(C.eyeLabel,OX,45,eyeChipW,28,'#fff8e1','#10233b','#b58318','ms-badge')+
   '<rect x="'+(OX-14)+'" y="58" width="28" height="50" rx="2" fill="url(#'+p+'metal)" stroke="#4c5c6d" stroke-width="1.3"/>'+
   '<rect x="'+(OX-18)+'" y="102" width="36" height="8" rx="3" fill="url(#'+p+'metalDark)" stroke="#1f2833" stroke-width="1.2"/>'+
   '<g data-art="turret" class="ms-move" style="transform-origin:0 0">'+
   lowBar+highBar+
   '<path d="M'+(OX-22)+' 110Q'+OX+' 122 '+(OX+22)+' 110L'+(OX+18)+' 105H'+(OX-18)+'Z" fill="#3a4756" stroke="#1f2833" stroke-width="1.2"/>'+
   '</g></g>'+
   // Large upright objective tags kept well apart (low strictly inside lens hitbox, high strictly outside)
   '<g data-art="tagLow" class="ms-move" style="transform-origin:0 0">'+
   lensBadge(C.lowLabel,'#fff4f2','#8b1d18','#c83d36')+'</g>'+
   '<g data-art="tagHigh" class="ms-move" style="transform-origin:0 0">'+
   lensBadge(C.highLabel,'#eef6ff','#123d69','#2268ad')+'</g>';

  // Pedagogical cues: side-watching eye, top-eyepiece eye, safe gap bracket, up/down arrows
  const cues='<g data-art="eyeSide" class="ms-fx" opacity="0">'+
   '<line x1="94" y1="184" x2="'+(OX-16)+'" y2="184" stroke="#0d9488" stroke-width="1.8" stroke-dasharray="3 3"/>'+
   '<g transform="translate(82 184)">'+eyeIcon+'</g></g>'+
   '<g data-art="eyeTop" class="ms-fx" opacity="0">'+
   '<line x1="'+OX+'" y1="10" x2="'+OX+'" y2="23" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="3 3"/>'+
   '<g transform="translate('+OX+' 12) scale(.86)">'+eyeIcon+'</g></g>'+
   '<g data-art="gapMark" class="ms-fx" opacity="0">'+
   '<path d="M'+(OX-22)+' 181H'+(OX-27)+'V186H'+(OX-22)+'" fill="none" stroke="#0f766e" stroke-width="2.2" stroke-linecap="round"/>'+
   '<circle cx="'+(OX-27)+'" cy="183.5" r="2.4" fill="#14b8a6"/></g>'+
   '<g data-art="arrowUp" class="ms-fx" opacity="0">'+
   '<path d="M276 142V100M267 110L276 98L285 110" fill="none" stroke="#0f766e" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/></g>'+
   '<g data-art="arrowDown" class="ms-fx" opacity="0">'+
   '<path d="M276 100V142M267 132L276 144L285 132" fill="none" stroke="#dc2626" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/></g>';

  return '<g>'+stageRay+base+arm+stage+tube+knobWheel+cues+'</g>';
 }

 // ---------- Right side: eyepiece viewport(s), equation strip, and dedicated large parts panel
 function viewArt(p,C){
  const single='<g data-art="vpSingle" class="ms-move" style="transform-origin:0 0">'+
   '<circle cx="'+VP.cx+'" cy="'+VP.cy+'" r="'+(VP.r+8)+'" fill="#23303d" stroke="#131b24" stroke-width="2"/>'+
   '<circle cx="'+VP.cx+'" cy="'+VP.cy+'" r="'+(VP.r+2.5)+'" fill="#485a6c"/>'+
   '<g clip-path="url(#'+p+'clipVP)">'+
   '<circle cx="'+VP.cx+'" cy="'+VP.cy+'" r="'+VP.r+'" fill="url(#'+p+'vpDark)"/>'+
   '<circle data-art="vpBright" class="ms-fx" cx="'+VP.cx+'" cy="'+VP.cy+'" r="'+VP.r+'" fill="url(#'+p+'vpLight)" opacity="0"/>'+
   '<g data-art="pollenBlur" class="ms-move" style="transform-origin:0 0" filter="url(#'+p+'blur)" opacity="0">'+pollenField(p)+'</g>'+
   '<g data-art="pollenSharp" class="ms-move" style="transform-origin:0 0" opacity="0">'+pollenField(p)+'</g>'+
   // Linear-scaled hero pollen grain (exact relative diameter across 40x / 100x / 400x!)
   '<g data-art="pollenTimes" class="ms-move" style="transform-origin:0 0" opacity="0">'+pollenGrain(p,12)+'</g>'+
   // Exact cropped circular ring marking the high-power field inside the low-power view
   '<circle data-art="zoomRing" class="ms-fx" cx="'+VP.cx+'" cy="'+VP.cy+'" r="'+f2(VP.r/Math.max(1,C.bothRatio))+'" fill="none" stroke="#2563eb" stroke-width="2.2" stroke-dasharray="4 3" opacity="0"/>'+
   '<g data-art="vpCrack" class="ms-fx" opacity="0">'+crackLines+'</g>'+
   '</g>'+
   '<path d="M'+(VP.cx-54)+' '+(VP.cy-38)+'A68 68 0 0 1 '+(VP.cx+16)+' '+(VP.cy-62)+'" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round" opacity=".28"/>'+
   '<circle data-art="warnRim" class="ms-fx" cx="'+VP.cx+'" cy="'+VP.cy+'" r="'+(VP.r+7)+'" fill="none" stroke="#dc2626" stroke-width="5" opacity="0"/>'+
   '<g data-art="warnTri" class="ms-fx" opacity="0"><g transform="translate('+(VP.cx+62)+' '+(VP.cy-62)+')">'+
   '<path d="M0 -14L14 10H-14Z" fill="#ffd23f" stroke="#b91c1c" stroke-width="2.2" stroke-linejoin="round"/>'+
   '<path d="M0 -6V2" stroke="#7f1d1d" stroke-width="2.6" stroke-linecap="round"/><circle cx="0" cy="6" r="1.6" fill="#7f1d1d"/></g></g>'+
   '</g>';

  // Dual comparison views (`both`): exact linear ratio (`highScale / lowScale === high / low`)!
  const dual='<g data-art="vpDual" class="ms-fx" opacity="0">'+
   '<g data-art="dualLinks" class="ms-fx" opacity="0">'+
   '<line x1="'+(BL.cx+f2(C.cropR*.7))+'" y1="'+(BL.cy-f2(C.cropR*.7))+'" x2="'+(BH.cx-24)+'" y2="'+(BH.cy-48)+'" stroke="#3b6e9c" stroke-width="1.5" stroke-dasharray="4 3"/>'+
   '<line x1="'+(BL.cx+f2(C.cropR*.7))+'" y1="'+(BL.cy+f2(C.cropR*.7))+'" x2="'+(BH.cx-24)+'" y2="'+(BH.cy+48)+'" stroke="#3b6e9c" stroke-width="1.5" stroke-dasharray="4 3"/>'+
   '</g>'+
   '<g data-art="vpLowG" class="ms-move" style="transform-origin:0 0">'+
   '<circle cx="'+BL.cx+'" cy="'+BL.cy+'" r="'+(BL.r+6)+'" fill="#23303d" stroke="#131b24" stroke-width="1.8"/>'+
   '<g clip-path="url(#'+p+'clipBL)">'+
   '<circle cx="'+BL.cx+'" cy="'+BL.cy+'" r="'+BL.r+'" fill="url(#'+p+'vpLight)"/>'+
   '<g transform="translate('+BL.cx+' '+BL.cy+') scale('+f2(C.lowScale)+')">'+pollenField(p)+'</g>'+
   '<circle cx="'+BL.cx+'" cy="'+BL.cy+'" r="'+f2(C.cropR)+'" fill="none" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="3 2"/>'+
   '</g></g>'+
   '<g data-art="vpHighG" class="ms-move" style="transform-origin:0 0">'+
   '<circle cx="'+BH.cx+'" cy="'+BH.cy+'" r="'+(BH.r+6)+'" fill="#1a2430" stroke="#0d131a" stroke-width="1.8"/>'+
   '<g clip-path="url(#'+p+'clipBH)">'+
   '<circle cx="'+BH.cx+'" cy="'+BH.cy+'" r="'+BH.r+'" fill="url(#'+p+'vpDim)"/>'+
   '<g transform="translate('+BH.cx+' '+BH.cy+') scale('+f2(C.highScale)+')">'+pollenField(p)+'</g>'+
   '</g></g>'+
   '<g data-art="dualTags" class="ms-fx" opacity="0">'+
   numChip(C.lowLabel,BL.cx,222,Math.max(66,Math.round(C.lowLabel.length*13+20)),34,'#fff8e1','#10233b','#c83d36')+
   numChip(C.highLabel,BH.cx,222,Math.max(66,Math.round(C.highLabel.length*13+20)),34,'#e2ebf3','#10233b','#2268ad')+
   '</g></g>';

  // Spacious readable equation bar (`22px` SVG -> ~13.2 CSS px at 360px wide!)
  const E=C.eq;
  const eq='<g data-art="eqRow" class="ms-fx" opacity="0">'+
   numChip(C.eyeLabel,E.ex,242,E.ew,34,'#fff8e1','#10233b','#b58318')+
   '<text x="'+E.x1+'" y="249" text-anchor="middle" fill="#10233b" font-size="22" class="ms-num">×</text>'+
   numChip(C.objLabel,E.ox,242,E.ow,34,'#eef6ff','#10233b','#2268ad')+
   '<text x="'+E.x2+'" y="249" text-anchor="middle" fill="#10233b" font-size="22" class="ms-num">=</text>'+
   '<g data-art="eqProd" class="ms-move" style="transform-origin:0 0">'+
   numChip(C.magLabel,E.mx,242,E.mw,36,'#14532d','#ffffff','#0a361d')+'</g></g>'+
   '<g data-art="timesTag" class="ms-fx" opacity="0">'+
   numChip(C.magLabel,VP.cx,24,Math.max(82,E.mw),34,'#14532d','#ffffff','#0a361d')+'</g>'+
   '<g data-art="flyEye" class="ms-move" style="transform-origin:0 0" opacity="0">'+
   numChip(C.eyeLabel,OX,45,E.ew,34,'#fff8e1','#10233b','#b58318')+'</g>'+
   '<g data-art="flyObj" class="ms-move" style="transform-origin:0 0" opacity="0">'+
   numChip(C.objLabel,OX,138,E.ow,34,'#eef6ff','#10233b','#2268ad')+'</g>';

  // Dedicated right-pane readable parts panel (`21px` SVG -> ~12.6 CSS px at 360px wide!) + matching 1..5 dots on microscope
  const highlights=ring('hl0',OX,38,24,18)+ring('hl1',130,136,28,24)+ring('hl2',162,196,64,12)+ring('hl3',KNOB.x,KNOB.y,26,26)+ring('hl4',MIR.x,MIR.y,30,13)+
   ring('lensSpot',106,138,34,26)+ring('mirSpot',MIR.x,MIR.y,30,14)+ring('eyeSpot',OX,44,26,18);
  const pins=pinDot(0,192,38)+pinDot(1,100,106)+pinDot(2,88,196)+pinDot(3,274,114)+pinDot(4,198,240);
  const rows=C.names.map((nm,i)=>{
   const y=22+i*48;
   // Scale gently only if an unusually long custom string would exceed the 206px text column.
   const fs=nm.length>18?Math.max(15,Math.round(21*18/nm.length)):21;
   return '<g data-art="row'+i+'" class="ms-fx" opacity="0">'+
    '<rect x="294" y="'+y+'" width="256" height="40" rx="10" fill="#ffffff" stroke="#b9c9d8" stroke-width="1.6"/>'+
    '<rect data-art="rowHi'+i+'" class="ms-fx" x="294" y="'+y+'" width="256" height="40" rx="10" fill="#fff3c4" stroke="#f59e0b" stroke-width="2.6" opacity="0"/>'+
    '<circle cx="316" cy="'+(y+20)+'" r="13" fill="#1d3557"/>'+
    '<text x="316" y="'+(y+26.5)+'" text-anchor="middle" fill="#ffffff" font-size="18" class="ms-num">'+(i+1)+'</text>'+
    '<text x="336" y="'+(y+27)+'" fill="#10233b" class="ms-lbl"'+(fs<21?' style="font-size:'+fs+'px"':'')+'>'+esc(nm)+'</text></g>';
  }).join('');
  const partsPanel='<g data-art="partsPanel" class="ms-fx" opacity="0">'+
   '<rect x="288" y="14" width="268" height="248" rx="14" fill="#f5f9fc" stroke="#8aa1b5" stroke-width="1.8"/>'+
   rows+'</g>';

  return highlights+single+dual+eq+partsPanel+pins;
 }

 function buildSVG(p,C){
  return defs(p)+roomArt(p)+scopeArt(p,C)+viewArt(p,C);
 }

 // ---------- Scene definition
 const STATES=['bench','wide','sharp','named','bright','cracked','times','both'],states={};
 STATES.forEach(n=>{states[n]=(L,s)=>apply(L,pose(cfg(s),n))});

 function mkMove(from,to,ms,build){
  return {
   from,to,ms,
   play:(L,s)=>{const C=cfg(s),tr=track(L,ms,pose(C,from));build(C,tr);return tr.out()}
  };
 }

 scene('microscope',{
  set:{eyepiece:10,objective:10,names:DEFAULT_NAMES},
  things:['lens','knob','mirror'],
  draw:(L,s)=>{
   const C=cfg(s);
   return L.full('<g stroke="none">'+buildSVG(P,C)+'</g>')+
    // Separate hitboxes: lens strictly wraps the shorter low-power barrel & its badge [63..145, 102..182],
    // leaving a >=22 SVG unit dead zone before high-power 40x barrel & badge [167..225, 160..188].
    L.piece('lens','',[104,102,82,80],{tap:'The lowest lens',also:'disabled'})+
    L.piece('knob','',[248,74,80,80],{tap:'The knob',also:'disabled'})+
    L.piece('mirror','',[OX,200,88,80],{tap:'The reflector',also:'disabled'});
  },
  states,
  moves:{
   // Lowest lens turns into place, reflector angles to bright window, round view opens wide & bright (blurry).
   low:mkMove('bench','wide',2800,(C,tr)=>{
    tr.go('lensSpot',0,450,{o:1});
    tr.go('turret',350,1350,{t:T({r:ANG.low,ox:OX,oy:TUR_Y})});
    tr.go('tube',350,1350,{t:T({y:DY.wide})});
    tr.go('tagLow',350,1350,{t:T(lowTagXY(ANG.low,DY.wide))});
    tr.go('tagHigh',350,1350,{t:T(highTagXY(ANG.low,DY.wide))});
    tr.go('lensSpot',1200,1650,{o:0});
    tr.go('mirrorGlass',1150,1850,{t:T({r:MTILT.on,ox:MIR.x,oy:MIR.y})});
    tr.go('winRay',1450,2050,{o:1});
    tr.go('stageRay',1550,2100,{o:1});
    tr.go('vpBright',1650,2450,{o:1});
    tr.go('pollenBlur',1750,2550,{o:1});
   }),
   // Safe focus: side eye watches lens come very close to cover glass, then eyepiece eye watches lens move AWAY to sharp.
   focus:mkMove('wide','sharp',5200,(C,tr)=>{
    // Phase 1: watch from the side, bring lens close (safe thin gap left)
    tr.go('eyeSide',150,650,{o:1});
    tr.go('tube',650,2150,{t:T({y:DY.close})});
    tr.go('tagLow',650,2150,{t:T(lowTagXY(ANG.low,DY.close))});
    tr.go('tagHigh',650,2150,{t:T(highTagXY(ANG.low,DY.close))});
    tr.go('knobWheel',650,2150,{t:T({r:128,ox:KNOB.x,oy:KNOB.y})});
    tr.go('gapMark',1850,2250,{o:1});
    // Phase 2: switch eye to eyepiece, turn knob back, move lens AWAY while image sharpens
    tr.go('gapMark',2450,2800,{o:0});
    tr.go('eyeSide',2350,2750,{o:0});
    tr.go('eyeTop',2450,2900,{o:1});
    tr.go('arrowUp',2750,3100,{o:1});
    tr.go('tube',2850,4500,{t:T({y:DY.sharp})});
    tr.go('tagLow',2850,4500,{t:T(lowTagXY(ANG.low,DY.sharp))});
    tr.go('tagHigh',2850,4500,{t:T(highTagXY(ANG.low,DY.sharp))});
    tr.go('knobWheel',2850,4500,{t:T({r:62,ox:KNOB.x,oy:KNOB.y})});
    tr.go('pollenBlur',3050,4550,{o:0});
    tr.go('pollenSharp',3050,4550,{o:1});
    tr.go('arrowUp',4550,5050,{o:0});
    tr.go('eyeTop',4600,5080,{o:0});
   }),
   // Dedicated readable parts panel opens on the right; each part lights up in usage order.
   parts:mkMove('bench','named',5000,(C,tr)=>{
    tr.go('vpSingle',0,280,{o:0});
    tr.go('partsPanel',100,360,{o:1});
    for(let i=0;i<5;i++){
     const a=240+i*850;
     tr.go('hl'+i,a,a+200,{o:1});
     tr.go('pin'+i,a,a+240,{o:1});
     tr.go('row'+i,a+40,a+300,{o:1});
     tr.go('rowHi'+i,a+40,a+240,{o:1});
     tr.go('hl'+i,a+640,a+850,{o:0});
     tr.go('rowHi'+i,a+640,a+850,{o:0});
    }
   }),
   // Reflector turns toward the bright cloudy window (no sun), lighting the dark view.
   light:mkMove('bench','bright',2800,(C,tr)=>{
    tr.go('mirSpot',0,420,{o:1});
    tr.go('mirrorGlass',350,1450,{t:T({r:MTILT.on,ox:MIR.x,oy:MIR.y})});
    tr.go('winRay',1150,1850,{o:1});
    tr.go('stageRay',1400,2050,{o:1});
    tr.go('vpBright',1550,2500,{o:1});
    tr.go('mirSpot',2200,2650,{o:0});
   }),
   // Wrong way: looking through eyepiece while cranking lens DOWN hits cover glass and cracks it.
   crash:mkMove('wide','cracked',3000,(C,tr)=>{
    tr.go('eyeTop',0,420,{o:1});
    tr.go('arrowDown',250,600,{o:1});
    tr.go('tube',400,1750,{t:T({y:DY.crash})});
    tr.go('tagLow',400,1750,{t:T(lowTagXY(ANG.low,DY.crash))});
    tr.go('tagHigh',400,1750,{t:T(highTagXY(ANG.low,DY.crash))});
    tr.go('knobWheel',400,1750,{t:T({r:170,ox:KNOB.x,oy:KNOB.y})});
    tr.go('pollenBlur',450,1750,{t:T({x:VP.cx,y:VP.cy,sx:.58,sy:.58})});
    tr.go('spark',1750,1850,{o:1,t:T({sx:1.25,sy:1.25,ox:OX,oy:GLASS_Y})});
    tr.go('spark',1850,2180,{o:0,t:T({sx:.2,sy:.2,ox:OX,oy:GLASS_Y})});
    tr.go('slideCrack',1780,1960,{o:1});
    tr.go('vpCrack',1780,2020,{o:1});
    tr.go('warnRim',1820,2150,{o:1});
    tr.go('warnTri',1860,2220,{o:1});
    tr.go('arrowDown',2200,2600,{o:0});
    tr.go('eyeTop',2300,2750,{o:0});
   }),
   // Eyepiece and objective numbers glide together and multiply into total magnification.
   multiply:mkMove('bench','times',3000,(C,tr)=>{
    const tAng=C.useHighInTimes?ANG.high:ANG.low,E=C.eq;
    tr.go('eyeSpot',0,350,{o:1});tr.go('lensSpot',0,350,{o:1});
    tr.go('turret',150,900,{t:T({r:tAng,ox:OX,oy:TUR_Y})});
    tr.go('tube',150,900,{t:T({y:DY.times})});
    tr.go('tagLow',150,900,{t:T(lowTagXY(tAng,DY.times))});
    tr.go('tagHigh',150,900,{t:T(highTagXY(tAng,DY.times))});
    tr.go('mirrorGlass',200,900,{t:T({r:MTILT.on,ox:MIR.x,oy:MIR.y})});
    tr.go('winRay',650,1150,{o:1});tr.go('stageRay',750,1200,{o:1});
    tr.go('vpBright',850,1350,{o:1});
    // Flying chips from eyepiece (OX,45) -> (E.ex,242) and objective (OX,138) -> (E.ox,242)
    tr.go('flyEye',300,450,{o:1});
    tr.go('flyEye',450,1320,{t:T({x:E.ex-OX,y:242-45})});
    tr.go('flyObj',560,710,{o:1});
    tr.go('flyObj',710,1520,{t:T({x:E.ox-OX,y:242-138})});
    tr.go('eyeSpot',900,1250,{o:0});tr.go('lensSpot',900,1250,{o:0});
    tr.go('eqRow',1500,1750,{o:1});
    tr.go('flyEye',1550,1750,{o:0});tr.go('flyObj',1600,1800,{o:0});
    tr.go('eqProd',1750,2050,{o:1,t:T({sx:1.15,sy:1.15,ox:E.mx,oy:242})});
    tr.go('eqProd',2050,2350,{t:T({sx:1,sy:1,ox:E.mx,oy:242})});
    tr.go('pollenTimes',1650,2350,{o:1});
    tr.go('timesTag',1900,2350,{o:1});
   }),
   // Single sharp view divides into side-by-side low power (wide/bright) and high power (narrow/darker) at exact ratio.
   both:mkMove('sharp','both',3600,(C,tr)=>{
    const lowStart={x:VP.cx-BL.cx,y:VP.cy-BL.cy,sx:1.25,sy:1.25,ox:BL.cx,oy:BL.cy};
    const lowMid={x:(VP.cx-BL.cx)*.65,y:(VP.cy-BL.cy)*.65,sx:1.16,sy:1.16,ox:BL.cx,oy:BL.cy};
    const highStart={x:VP.cx-BH.cx,y:VP.cy-BH.cy,sx:.28,sy:.28,ox:BH.cx,oy:BH.cy};
    const highMid={x:(VP.cx-BH.cx)*.72,y:(VP.cy-BH.cy)*.72,sx:.52,sy:.52,ox:BH.cx,oy:BH.cy};
    tr.go('zoomRing',150,550,{o:1});
    tr.set('vpLowG',620,{o:0,t:T(lowStart)});
    tr.set('vpHighG',620,{o:0,t:T(highStart)});
    tr.go('vpSingle',650,1500,{o:0});
    tr.go('zoomRing',650,1150,{o:0});
    tr.go('vpDual',650,900,{o:1});
    tr.go('vpLowG',650,1050,{o:1,t:T(lowMid)});
    tr.go('vpLowG',1050,1950,{t:T({x:0,y:0,sx:1,sy:1,ox:BL.cx,oy:BL.cy})});
    tr.go('vpHighG',780,1120,{o:1,t:T(highMid)});
    tr.go('vpHighG',1120,2080,{t:T({x:0,y:0,sx:1,sy:1,ox:BH.cx,oy:BH.cy})});
    tr.go('dualLinks',1950,2550,{o:1});
    tr.go('dualTags',2000,2550,{o:1});
   })
  },
  cover:s=>{
   const C=cfg(s),ps=pose(C,'sharp');
   let svg=buildSVG(P,C);
   for(const [k,v] of Object.entries(ps.m)){
    const re=new RegExp('data-art="'+k+'"([^>]*)style="([^"]*)"');
    if(re.test(svg))svg=svg.replace(re,'data-art="'+k+'"$1style="transform-origin:0 0;transform:'+v.t+';opacity:'+v.o+'"');
    else svg=svg.replace('data-art="'+k+'"','data-art="'+k+'" style="transform-origin:0 0;transform:'+v.t+';opacity:'+v.o+'"');
   }
   svg=svg.replace(/id="microscope-/g,'id="microscope-c-').replace(/url\(#microscope-/g,'url(#microscope-c-');
   return '<svg viewBox="0 0 560 300" stroke="none" aria-hidden="true">'+svg+'</svg>';
  }
 });
