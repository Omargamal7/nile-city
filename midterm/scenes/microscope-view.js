// microscope-view: top-down microscope slide beside its round 180-degree rotated eyepiece view.
// Contract: handoff/scene-contracts/scenes.md. Grounded in M57 / A33-34.
// Exact optics: pushing the slide by (dx, dy) moves the view image by (-dx, -dy); orientation is rotated 180 degrees.
// Neutrality: `start` never shows push arrows, direction hints, or stage specimen offset toward `at`/`push`.
const P='microscope-view-';
const f2=v=>Math.round(v*100)/100;
const f3=v=>Math.round(v*1000)/1000;
// Inverse of pairRoll()'s cubic-bezier(.4,0,.3,1) so keyframes hit exact ms cues.
const bez=(s,p,q)=>3*(1-s)*(1-s)*s*p+3*(1-s)*s*s*q+s*s*s;
function ease(u){
 if(u<=0)return 0;if(u>=1)return 1;
 let a=0,b=1;
 for(let i=0;i<26;i++){const m=(a+b)/2;bez(m,.4,.3)<u?a=m:b=m}
 return bez((a+b)/2,0,1);
}
const T=({x=0,y=0,r=0,sx=1,sy=1,ox=0,oy=0}={})=>
 'translate('+f2(x+ox)+'px,'+f2(y+oy)+'px) rotate('+f2(r)+'deg) scale('+f3(sx)+','+f3(sy)+') translate('+f2(-ox)+'px,'+f2(-oy)+'px)';

// ---------- Layout constants in 560 x 300 stage space
const STG={cx:152,cy:156,w:202,h:174}; // dark metallic microscope stage on left
const VP={cx:416,cy:156,r:88};         // round bright eyepiece view on right
const SL_W=134,SL_H=58;                // glass microscope slide dimensions
const STEP_X=26,STEP_Y=22;             // visible slide push step
const EDGE_R=46;                       // distance from view center for edge placement (gives room for full perpendicular travel of F & pollen)
const VP_SAFE=85;                      // conservative inner bezel circle (3px breathing room inside r=88 rim)
const F_VP_SCALE=.68;                  // 43.5px tall in view (crisp & readable at 360px, never clips rim)
const F_HW=22*F_VP_SCALE+1;            // rotated F horizontal half-extent incl. stroke (~16)
const F_HH=32*F_VP_SCALE+1;            // rotated F vertical half-extent incl. stroke (~22.8)
const P_RR=17*1.26+1;                  // pollen outer spike radius incl. stroke (~22.4)

const VEC={
 right:{x:1,y:0,sym:'\u2192',opp:'\u2190'},
 left:{x:-1,y:0,sym:'\u2190',opp:'\u2192'},
 up:{x:0,y:-1,sym:'\u2191',opp:'\u2193'},
 down:{x:0,y:1,sym:'\u2193',opp:'\u2191'}
};
const AT_POS={
 centre:{x:0,y:0},
 center:{x:0,y:0},
 left:{x:-EDGE_R,y:0},
 right:{x:EDGE_R,y:0},
 top:{x:0,y:-EDGE_R},
 bottom:{x:0,y:EDGE_R}
};

function cfg(s){
 const thing=String(s.thing||'pollen')==='F'?'F':'pollen';
 const rawAt=String(s.at||'centre').toLowerCase();
 const at=AT_POS[rawAt]?rawAt:'centre';
 const rawPush=String(s.push||'right').toLowerCase();
 const push=VEC[rawPush]?rawPush:'right';
 const pv=VEC[push];
 const startAt=AT_POS[at];
 // Exact opposite optical shift in the view:
 // From an edge matching `push`, it moves squarely into the center (0,0).
 // From `centre`, it moves toward the opposite edge.
 // Otherwise shift strictly along the commanded opposite axis, holding the perpendicular coordinate EXACTLY FIXED,
 // and clamp only the commanded axis using shape-specific bounds so F and pollen never clip the r=88 bezel!
 let endX=startAt.x-pv.x*EDGE_R;
 let endY=startAt.y-pv.y*EDGE_R;
 if((at==='left'&&push==='left')||(at==='right'&&push==='right')||(at==='top'&&push==='up')||(at==='bottom'&&push==='down')){
  endX=0;endY=0;
 }else if(pv.x!==0){
  endY=startAt.y;
  const maxX=thing==='F'
   ?Math.max(0,Math.sqrt(Math.max(0,VP_SAFE*VP_SAFE-Math.pow(Math.abs(endY)+F_HH,2)))-F_HW)
   :Math.max(0,Math.sqrt(Math.max(0,Math.pow(VP_SAFE-P_RR,2)-endY*endY)));
  endX=f2(Math.max(-maxX,Math.min(maxX,endX)));
 }else{
  endX=startAt.x;
  const maxY=thing==='F'
   ?Math.max(0,Math.sqrt(Math.max(0,VP_SAFE*VP_SAFE-Math.pow(Math.abs(endX)+F_HW,2)))-F_HH)
   :Math.max(0,Math.sqrt(Math.max(0,Math.pow(VP_SAFE-P_RR,2)-endX*endX)));
  endY=f2(Math.max(-maxY,Math.min(maxY,endY)));
 }
 return {thing,at,push,pv,slideEnd:{x:pv.x*STEP_X,y:pv.y*STEP_Y},viewStart:startAt,viewEnd:{x:endX,y:endY}};
}

// Compute arrow polygon path pointing along unit vector (ux, uy) from (x0,y0) to (x1,y1).
function arrowPath(x0,y0,x1,y1,hw=6,hh=13,hl=16){
 const dx=x1-x0,dy=y1-y0,len=Math.hypot(dx,dy)||1,ux=dx/len,uy=dy/len,nx=-uy,ny=ux;
 const bx=x1-ux*hl,by=y1-uy*hl;
 const p=(x,y)=>f2(x)+' '+f2(y);
 return 'M'+p(x0+nx*hw,y0+ny*hw)+'L'+p(bx+nx*hw,by+ny*hw)+'L'+p(bx+nx*hh,by+ny*hh)+
  'L'+p(x1,y1)+'L'+p(bx-nx*hh,by-ny*hh)+'L'+p(bx-nx*hw,by-ny*hw)+'L'+p(x0-nx*hw,y0-ny*hw)+'Z';
}

// ---------- Single pose builder: every state sets every animated piece completely
function pose(C,name){
 const m={},put=(k,t,o=1)=>{m[k]={t,o}};
 const isMoved=name==='moved';
 const isFlip=name==='flipped';
 const sx=isMoved?C.slideEnd.x:0,sy=isMoved?C.slideEnd.y:0;
 const vx=isMoved?C.viewEnd.x:C.viewStart.x,vy=isMoved?C.viewEnd.y:C.viewStart.y;

 // Main slide + fingers assembly (kept strictly centered & symmetrical in `start` for neutrality)
 put('slideG',T({x:sx,y:sy}),isFlip?0:1);
 put('fingersG',T({x:sx,y:sy}),isFlip?0:1);
 put('stageDeck',T(),isFlip?.32:1);
 put('stageClips',T(),isFlip?0:1);
 // View specimen (hidden during `flipped`, replaced by large centered comparison artwork)
 put('vpObj',T({x:VP.cx+vx,y:VP.cy+vy,r:180}),isFlip?0:1);

 // Push-only indicators: STRICTLY hidden in `start` and `flipped`!
 put('slideArrow',T(),isMoved?1:0);
 put('viewArrow',T(),isMoved?1:0);
 put('pushChips',T(),isMoved?1:0);
 put('slideSpot',T(),0);

 // Flipped side-by-side comparison (`look` -> `flipped`)
 put('flipCard',T({sx:isFlip?1:.62,sy:isFlip?1:.62,ox:STG.cx,oy:STG.cy}),isFlip?1:0);
 put('flipView',T({x:VP.cx,y:VP.cy,r:180,sx:isFlip?1:.5,sy:isFlip?1:.5}),isFlip?1:0);
 put('flyObj',isFlip?T({x:VP.cx,y:VP.cy,r:180,sx:1,sy:1}):T({x:STG.cx,y:STG.cy,r:0,sx:.65,sy:.65}),0);
 put('flipArc',T(),isFlip?1:0);
 put('flipChip',T(),isFlip?1:0);

 // Clean permanent noun labels
 put('lblSlide',T(),1);
 put('lblView',T(),1);
 return {m};
}

const find=(L,k)=>L.one('[data-art="'+k+'"]');
function apply(L,ps){
 for(const [k,v] of Object.entries(ps.m)){
  const e=find(L,k);if(e){e.style.transform=v.t;e.style.opacity=v.o}
 }
}
// One monotonic inverse-eased track per element, holding final pose to full ms.
function track(L,ms,from){
 const list={},cur=k=>{const a=list[k];return a&&a.length?a[a.length-1][1]:from.m[k]};
 return {
  go(k,t0,t1,v){
   if(!from.m[k])return;
   const c=cur(k),a=list[k]??=[];
   a.push([Math.max(0,t0),c],[Math.min(ms,Math.max(t0,t1)),{...c,...v}]);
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

// ---------- SVG artwork helpers
function defs(p){
 const lg=(id,stops,a='x1="0" y1="0" x2="0" y2="1"')=>'<linearGradient id="'+p+id+'" '+a+'>'+stops.map(([o,c,op=1])=>'<stop offset="'+o+'%" stop-color="'+c+'" stop-opacity="'+op+'"/>').join('')+'</linearGradient>';
 const rg=(id,stops,a='')=>'<radialGradient id="'+p+id+'" '+a+'>'+stops.map(([o,c,op=1])=>'<stop offset="'+o+'%" stop-color="'+c+'" stop-opacity="'+op+'"/>').join('')+'</radialGradient>';
 return '<defs>'+
  lg('wall',[[0,'#dfeaf2'],[62,'#eaf1f6'],[100,'#cfdbe4']])+
  lg('stage',[[0,'#415263'],[55,'#2d3b49'],[100,'#1f2934']])+
  lg('metal',[[0,'#f2f6fa'],[50,'#b6c4d1'],[100,'#6e7e8f']],'x1="0" y1="0" x2="1" y2="1"')+
  lg('bezel',[[0,'#52667a'],[45,'#2f3e4f'],[100,'#1c2733']],'x1="0" y1="0" x2="1" y2="1"')+
  lg('glass',[[0,'#f4fbff',.92],[42,'#c7e8f8',.76],[100,'#9ed2ec',.86]])+
  lg('skin',[[0,'#f0c5a0'],[55,'#dfaa80'],[100,'#c4865c']])+
  rg('hole',[[0,'#fffdf2'],[68,'#e7f4fb'],[100,'#b7d6e6']])+
  rg('field',[[0,'#ffffff'],[72,'#eff7fb'],[100,'#cfe1eb']])+
  rg('pollenCore',[[0,'#fff09b'],[42,'#f2b932'],[82,'#cc7d16'],[100,'#9a5308']],'cx="38%" cy="35%" r="65%"')+
  rg('shadow',[[0,'#152536',.32],[100,'#152536',0]])+
  '<clipPath id="'+p+'vpClip"><circle cx="'+VP.cx+'" cy="'+VP.cy+'" r="'+VP.r+'"/></clipPath>'+
  '</defs>';
}
// Spiky golden luffa pollen grain matching microscope.js and slide-prep.js.
// Includes one subtle darker pore near top-right so 180-degree rotation is optically true even for pollen.
function pollenArt(p,r=17){
 const spikes=12;let pts='';
 for(let i=0;i<spikes*2;i++){
  const a=i*Math.PI/spikes,rr=i%2?r*.88:r*1.26;
  pts+=(i?'L':'M')+f2(Math.cos(a)*rr)+' '+f2(Math.sin(a)*rr);
 }
 return '<path d="'+pts+'Z" fill="url(#'+p+'pollenCore)" stroke="#9a5b0c" stroke-width="1.3" stroke-linejoin="round"/>'+
  '<circle cx="'+f2(-r*.2)+'" cy="'+f2(-r*.22)+'" r="'+f2(r*.36)+'" fill="#fff8be" opacity=".5"/>'+
  '<circle cx="'+f2(r*.32)+'" cy="'+f2(-r*.18)+'" r="'+f2(r*.2)+'" fill="#a65a0b" opacity=".52"/>';
}
// Explicit asymmetric capital letter F path (upright at 0deg; rotate(180) = upside down AND left-right swapped).
// Centered at (0,0), spanning roughly x:-22..22, y:-32..32 at scale 1.
const F_PATH='M-20 -32H22V-18H-4V-5H16V8H-4V32H-20Z';
function specimen(p,thing,scale=1,pollenR=17){
 if(thing==='F'){
  return '<g transform="scale('+f3(scale)+')">'+
   '<path d="'+F_PATH+'" fill="#10233b" stroke="#0b1726" stroke-width="1.2" stroke-linejoin="round"/>'+
   '<rect x="-20" y="-32" width="42" height="14" rx="1" fill="#0d9488"/>'+
   '</g>';
 }
 return '<g transform="scale('+f3(scale)+')">'+pollenArt(p,pollenR)+'</g>';
}
// Clean rounded pill label (20-21px SVG -> ~12.0-12.6 CSS px at 360px wide).
function tagPill(k,x,y,w,text,bg='#ffffff',bd='#1d3557',fg='#10233b',cls='mv-lbl'){
 return '<g data-art="'+k+'" class="mv-fx">'+
  '<rect x="'+f2(x-w/2)+'" y="'+f2(y-15)+'" width="'+w+'" height="30" rx="15" fill="'+bg+'" stroke="'+bd+'" stroke-width="1.8"/>'+
  '<text x="'+x+'" y="'+(y+7)+'" text-anchor="middle" fill="'+fg+'" class="'+cls+'">'+text+'</text></g>';
}

function buildSVG(p,C){
 const bg='<rect width="560" height="300" fill="url(#'+p+'wall)"/>'+
  '<ellipse cx="'+STG.cx+'" cy="'+(STG.cy+STG.h/2+7)+'" rx="108" ry="11" fill="url(#'+p+'shadow)"/>'+
  '<ellipse cx="'+VP.cx+'" cy="'+(VP.cy+VP.r+14)+'" rx="94" ry="11" fill="url(#'+p+'shadow)"/>';

 // Left: top-down dark metallic microscope stage
 const sx0=STG.cx-STG.w/2,sy0=STG.cy-STG.h/2;
 const stageDeck='<g data-art="stageDeck" class="mv-fx">'+
  '<rect x="'+sx0+'" y="'+sy0+'" width="'+STG.w+'" height="'+STG.h+'" rx="16" fill="url(#'+p+'stage)" stroke="#18222d" stroke-width="2.2"/>'+
  '<rect x="'+(sx0+7)+'" y="'+(sy0+7)+'" width="'+(STG.w-14)+'" height="'+(STG.h-14)+'" rx="11" fill="none" stroke="#62788e" stroke-width="1.2" opacity=".55"/>'+
  '<circle cx="'+STG.cx+'" cy="'+STG.cy+'" r="35" fill="url(#'+p+'hole)" stroke="#16202a" stroke-width="3"/>'+
  '<circle cx="'+STG.cx+'" cy="'+STG.cy+'" r="31" fill="none" stroke="#fff" stroke-width="1.4" opacity=".6"/>'+
  '</g>';

 // Subtle metal stage clips at top edge (leave slide center completely unobstructed & hint no direction)
 const stageClips='<g data-art="stageClips" class="mv-fx">'+
  '<path d="M'+(STG.cx-72)+' '+(sy0+16)+'V'+(sy0+36)+'H'+(STG.cx-56)+'V'+(sy0+30)+'" fill="none" stroke="url(#'+p+'metal)" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>'+
  '<circle cx="'+(STG.cx-72)+'" cy="'+(sy0+16)+'" r="4.5" fill="#9fb0bf" stroke="#283542" stroke-width="1.3"/>'+
  '<path d="M'+(STG.cx+72)+' '+(sy0+16)+'V'+(sy0+36)+'H'+(STG.cx+56)+'V'+(sy0+30)+'" fill="none" stroke="url(#'+p+'metal)" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>'+
  '<circle cx="'+(STG.cx+72)+'" cy="'+(sy0+16)+'" r="4.5" fill="#9fb0bf" stroke="#283542" stroke-width="1.3"/>'+
  '</g>';

 // Translucent glass slide centered on stage; tiny specimen dot stays centered on the slide in `start` so `use`/`fresh` never leak answers
 const slideG='<g data-art="slideG" class="mv-move" style="transform-origin:0 0">'+
  '<rect x="'+(STG.cx-SL_W/2)+'" y="'+(STG.cy-SL_H/2)+'" width="'+SL_W+'" height="'+SL_H+'" rx="4" fill="url(#'+p+'glass)" stroke="#4c839e" stroke-width="2"/>'+
  '<rect x="'+(STG.cx-SL_W/2+7)+'" y="'+(STG.cy-SL_H/2+4)+'" width="'+(SL_W-14)+'" height="5" rx="2.5" fill="#ffffff" opacity=".68"/>'+
  '<rect x="'+(STG.cx-23)+'" y="'+(STG.cy-23)+'" width="46" height="46" rx="2" fill="#e8f7ff" fill-opacity=".55" stroke="#5d95b0" stroke-width="1.4"/>'+
  '<g transform="translate('+STG.cx+' '+STG.cy+')">'+specimen(p,C.thing,C.thing==='F'?.42:.58,12)+'</g>'+
  '</g>';

 // Two symmetrical fingertips touching the bottom-left and bottom-right slide corners (neutral for all 4 push directions!)
 const finger=(x,y,ang)=>'<g transform="translate('+x+' '+y+') rotate('+ang+')">'+
  '<rect x="-11" y="0" width="22" height="54" rx="11" fill="url(#'+p+'skin)" stroke="#9e643e" stroke-width="1.6"/>'+
  '<rect x="-7.5" y="4" width="15" height="14" rx="7" fill="#fae2d2" stroke="#c88d67" stroke-width="1"/>'+
  '</g>';
 const fingersG='<g data-art="fingersG" class="mv-move" style="transform-origin:0 0">'+
  finger(STG.cx-60,STG.cy+24,-18)+
  finger(STG.cx+60,STG.cy+24,18)+
  '</g>';

 // Subtle tap spotlight on the slide during `push`
 const slideSpot='<rect data-art="slideSpot" class="mv-fx" x="'+(STG.cx-SL_W/2-4)+'" y="'+(STG.cy-SL_H/2-4)+'" width="'+(SL_W+8)+'" height="'+(SL_H+8)+'" rx="7" fill="none" stroke="#f59e0b" stroke-width="5" opacity="0"/>';

 // Right: round eyepiece view with subtle crosshairs & compass ticks
 const bezel='<circle cx="'+VP.cx+'" cy="'+VP.cy+'" r="'+(VP.r+9)+'" fill="url(#'+p+'bezel)" stroke="#151f29" stroke-width="2"/>'+
  '<circle cx="'+VP.cx+'" cy="'+VP.cy+'" r="'+VP.r+'" fill="url(#'+p+'field)" stroke="#627b91" stroke-width="1.5"/>';
 const ticks='<g stroke="#6a8599" stroke-width="1.6" stroke-linecap="round" opacity=".55">'+
  '<line x1="'+VP.cx+'" y1="'+(VP.cy-VP.r+2)+'" x2="'+VP.cx+'" y2="'+(VP.cy-VP.r+12)+'"/>'+
  '<line x1="'+VP.cx+'" y1="'+(VP.cy+VP.r-12)+'" x2="'+VP.cx+'" y2="'+(VP.cy+VP.r-2)+'"/>'+
  '<line x1="'+(VP.cx-VP.r+2)+'" y1="'+VP.cy+'" x2="'+(VP.cx-VP.r+12)+'" y2="'+VP.cy+'"/>'+
  '<line x1="'+(VP.cx+VP.r-12)+'" y1="'+VP.cy+'" x2="'+(VP.cx+VP.r-2)+'" y2="'+VP.cy+'"/>'+
  '<line x1="'+(VP.cx-12)+'" y1="'+VP.cy+'" x2="'+(VP.cx+12)+'" y2="'+VP.cy+'" stroke-dasharray="3 3"/>'+
  '<line x1="'+VP.cx+'" y1="'+(VP.cy-12)+'" x2="'+VP.cx+'" y2="'+(VP.cy+12)+'" stroke-dasharray="3 3"/>'+
  '</g>';

 // Specimen inside the round view (rotated exact 180 deg)
 const vpObj='<g clip-path="url(#'+p+'vpClip)">'+
  '<g data-art="vpObj" class="mv-move" style="transform-origin:0 0">'+
  specimen(p,C.thing,C.thing==='F'?F_VP_SCALE:1,17)+
  '</g></g>';

 // Push arrows (STRICTLY opacity:0 in `start` and `flipped`!)
 const pv=C.pv;
 const sa0={x:STG.cx+pv.x*26,y:STG.cy+pv.y*22};
 const sa1={x:STG.cx+pv.x*80,y:STG.cy+pv.y*74};
 const slideArrow='<g data-art="slideArrow" class="mv-fx" opacity="0">'+
  '<path d="'+arrowPath(sa0.x,sa0.y,sa1.x,sa1.y,5.5,12,15)+'" fill="#0d9488" stroke="#ffffff" stroke-width="2" stroke-linejoin="round"/></g>';

 // View opposite arrow from start position toward end position inside viewport
 const vdx=C.viewEnd.x-C.viewStart.x,vdy=C.viewEnd.y-C.viewStart.y,vlen=Math.hypot(vdx,vdy);
 let vaPath='';
 if(vlen>4){
  const ux=vdx/vlen,uy=vdy/vlen;
  const clr=C.thing==='F'?(Math.abs(ux)>.5?F_HW+3:F_HH+3):(P_RR+2);
  const x0=VP.cx+C.viewStart.x+ux*10,y0=VP.cy+C.viewStart.y+uy*10;
  const x1=VP.cx+C.viewEnd.x-ux*clr,y1=VP.cy+C.viewEnd.y-uy*clr;
  if((x1-x0)*ux+(y1-y0)*uy>12){
   vaPath=arrowPath(x0,y0,x1,y1,5,11,13);
  }else{
   // Clamped short travel (e.g. pushing further past an already-near edge): draw a clear short arrow along the true view direction on the roomier inward side.
   const bx0=VP.cx+C.viewEnd.x+ux*clr,by0=VP.cy+C.viewEnd.y+uy*clr;
   const bx1=VP.cx+C.viewEnd.x+ux*(clr+18),by1=VP.cy+C.viewEnd.y+uy*(clr+18);
   const rx0=VP.cx+C.viewEnd.x-ux*(clr+20),ry0=VP.cy+C.viewEnd.y-uy*(clr+20);
   const rx1=VP.cx+C.viewEnd.x-ux*(clr+2),ry1=VP.cy+C.viewEnd.y-uy*(clr+2);
   if(Math.hypot(bx1-VP.cx,by1-VP.cy)<VP.r-10)vaPath=arrowPath(bx0,by0,bx1,by1,4.5,10,11);
   else vaPath=arrowPath(rx0,ry0,rx1,ry1,4.5,10,11);
  }
 }
 const viewArrow='<g data-art="viewArrow" class="mv-fx" opacity="0" clip-path="url(#'+p+'vpClip)">'+
  (vaPath?'<path d="'+vaPath+'" fill="#d97706" stroke="#ffffff" stroke-width="2" stroke-linejoin="round"/>':'')+'</g>';

 // Flipped side-by-side comparison cards (`look` -> `flipped`)
 const flipCard='<g data-art="flipCard" class="mv-move" style="transform-origin:0 0" opacity="0">'+
  '<rect x="'+(STG.cx-68)+'" y="'+(STG.cy-68)+'" width="136" height="136" rx="14" fill="url(#'+p+'glass)" stroke="#3f7c98" stroke-width="2.4"/>'+
  '<line x1="'+(STG.cx-54)+'" y1="'+STG.cy+'" x2="'+(STG.cx+54)+'" y2="'+STG.cy+'" stroke="#6293ab" stroke-width="1.3" stroke-dasharray="4 4" opacity=".6"/>'+
  '<line x1="'+STG.cx+'" y1="'+(STG.cy-54)+'" x2="'+STG.cx+'" y2="'+(STG.cy+54)+'" stroke="#6293ab" stroke-width="1.3" stroke-dasharray="4 4" opacity=".6"/>'+
  '<g transform="translate('+STG.cx+' '+STG.cy+')">'+specimen(p,C.thing,C.thing==='F'?1.42:1.55,22)+'</g>'+
  '</g>';
 const flipView='<g clip-path="url(#'+p+'vpClip)">'+
  '<g data-art="flipView" class="mv-move" style="transform-origin:0 0" opacity="0">'+
  specimen(p,C.thing,C.thing==='F'?1.42:1.55,22)+
  '</g></g>';
 // Animated flying copy gliding from slide to view while turning 0 -> 180 deg
 const flyObj='<g data-art="flyObj" class="mv-move" style="transform-origin:0 0" opacity="0">'+
  specimen(p,C.thing,C.thing==='F'?1.42:1.55,22)+
  '</g>';

 // Curved 180-degree rotation arc between the two panels during `flipped` (kept well above the flying letter!)
 const flipArc='<g data-art="flipArc" class="mv-fx" opacity="0">'+
  '<path d="M242 104Q284 74 324 104" fill="none" stroke="#0d9488" stroke-width="3.6" stroke-linecap="round"/>'+
  '<path d="M313 102L326 106L322 92" fill="none" stroke="#0d9488" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>'+
  '<rect x="252" y="46" width="64" height="28" rx="14" fill="#e6f7f5" stroke="#0d9488" stroke-width="1.8"/>'+
  '<text x="284" y="67" text-anchor="middle" fill="#0b4f4a" class="mv-pill">180\u00b0</text>'+
  '</g>';

 // Permanent top noun labels (21px SVG -> ~12.6 CSS px at 360px wide)
 const lblSlide=tagPill('lblSlide',STG.cx,32,84,'slide');
 const lblView=tagPill('lblView',VP.cx,32,80,'view');

 // State-only bottom indicator pills (strictly opacity:0 in `start`!)
 const pushChips='<g data-art="pushChips" class="mv-fx" opacity="0">'+
  '<rect x="86" y="258" width="132" height="30" rx="15" fill="#e6f7f5" stroke="#0d9488" stroke-width="1.8"/>'+
  '<text x="152" y="280" text-anchor="middle" fill="#0b4f4a" class="mv-pill">slide '+pv.sym+'</text>'+
  '<rect x="350" y="258" width="132" height="30" rx="15" fill="#fef3e2" stroke="#d97706" stroke-width="1.8"/>'+
  '<text x="416" y="280" text-anchor="middle" fill="#7c3a06" class="mv-pill">view '+pv.opp+'</text>'+
  '</g>';
 const flipChip='<g data-art="flipChip" class="mv-fx" opacity="0">'+
  '<rect x="152" y="258" width="256" height="30" rx="15" fill="#e6f7f5" stroke="#0d9488" stroke-width="1.8"/>'+
  '<text x="280" y="280" text-anchor="middle" fill="#0b4f4a" class="mv-pill">upside down \u00b7 180\u00b0</text>'+
  '</g>';

 // Subtle outer frame ring for the eyepiece stays crisp above the clipped field
 const bezelRim='<circle cx="'+VP.cx+'" cy="'+VP.cy+'" r="'+VP.r+'" fill="none" stroke="#22303e" stroke-width="2.4"/>';

 return defs(p)+bg+stageDeck+stageClips+slideSpot+slideG+fingersG+slideArrow+
  bezel+ticks+vpObj+viewArrow+flipView+bezelRim+flipCard+flipArc+flyObj+
  lblSlide+lblView+pushChips+flipChip;
}

scene('microscope-view',{
 set:{thing:'pollen',at:'centre',push:'right'},
 things:['slide'],
 draw:(L,s)=>{
  const C=cfg(s);
  return L.full('<g stroke="none">'+buildSVG(P,C)+'</g>')+
   // Generous hitbox over the centered slide [76..228, 111..201] (~90x53 CSS px at 360px)
   L.piece('slide','',[STG.cx,STG.cy-45,152,90],{tap:'The slide',also:'disabled'});
 },
 states:{
  start:(L,s)=>apply(L,pose(cfg(s),'start')),
  moved:(L,s)=>apply(L,pose(cfg(s),'moved')),
  flipped:(L,s)=>apply(L,pose(cfg(s),'flipped'))
 },
 moves:{
  // Simultaneous push of slide and exact opposite motion in the eyepiece view.
  push:{
   from:'start',to:'moved',ms:2800,
   play:(L,s)=>{
    const C=cfg(s),tr=track(L,2800,pose(C,'start'));
    tr.go('slideSpot',0,340,{o:.7});
    tr.go('slideSpot',340,700,{o:0});
    // Push starts cleanly after brief tap acknowledgement and settles smoothly by 2200 ms.
    tr.go('slideG',420,2180,{t:T({x:C.slideEnd.x,y:C.slideEnd.y})});
    tr.go('fingersG',420,2180,{t:T({x:C.slideEnd.x,y:C.slideEnd.y})});
    tr.go('vpObj',420,2180,{t:T({x:VP.cx+C.viewEnd.x,y:VP.cy+C.viewEnd.y,r:180})});
    tr.go('slideArrow',580,980,{o:1});
    tr.go('viewArrow',580,980,{o:1});
    tr.go('pushChips',1450,1950,{o:1});
    return tr.out();
   }
  },
  // Camera moves from slide to view; specimen stands on its head and swaps left/right (exact 180-deg turn).
  look:{
   from:'start',to:'flipped',ms:3200,
   play:(L,s)=>{
    const C=cfg(s),tr=track(L,3200,pose(C,'start'));
    // Reveal enlarged upright specimen on slide card first
    tr.go('fingersG',0,520,{o:0});
    tr.go('slideG',0,520,{o:0});
    tr.go('stageClips',0,420,{o:0});
    tr.go('stageDeck',0,620,{o:.32});
    tr.go('vpObj',0,520,{o:0});
    tr.go('flipCard',220,820,{o:1,t:T({sx:1,sy:1,ox:STG.cx,oy:STG.cy})});
    // Flying copy departs the slide, arcs upward cleanly, and rotates steadily 0 -> 180 deg across to the view
    tr.go('flyObj',720,860,{o:1,t:T({x:STG.cx,y:STG.cy,r:0,sx:1,sy:1})});
    const steps=[
     [860,STG.cx,STG.cy,0],
     [1220,218,158,45],
     [1580,284,154,90],
     [1940,350,158,135],
     [2300,VP.cx,VP.cy,180]
    ];
    for(let i=0;i<steps.length-1;i++){
     const [t0]=steps[i],[t1,x1,y1,r1]=steps[i+1];
     tr.go('flyObj',t0,t1,{t:T({x:x1,y:y1,r:r1,sx:1,sy:1})});
    }
    tr.go('flipArc',1380,1920,{o:1});
    tr.go('flipView',2050,2480,{o:1,t:T({x:VP.cx,y:VP.cy,r:180,sx:1,sy:1})});
    tr.go('flyObj',2320,2620,{o:0,t:T({x:VP.cx,y:VP.cy,r:180,sx:1,sy:1})});
    tr.go('flipChip',2150,2620,{o:1});
    return tr.out();
   }
  }
 },
 cover:s=>{
  const C=cfg(s),ps=pose(C,'start');
  let svg=buildSVG(P,C);
  for(const [k,v] of Object.entries(ps.m)){
   const re=new RegExp('data-art="'+k+'"([^>]*)style="([^"]*)"');
   if(re.test(svg))svg=svg.replace(re,'data-art="'+k+'"$1style="transform-origin:0 0;transform:'+v.t+';opacity:'+v.o+'"');
   else svg=svg.replace('data-art="'+k+'"','data-art="'+k+'" style="transform-origin:0 0;transform:'+v.t+';opacity:'+v.o+'"');
  }
  svg=svg.replace(/id="microscope-view-/g,'id="microscope-view-c-').replace(/url\(#microscope-view-/g,'url(#microscope-view-c-');
  return '<svg viewBox="0 0 560 300" stroke="none" aria-hidden="true">'+svg+'</svg>';
 }
});
