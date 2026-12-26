// slide-prep: preparing a wet-mount pollen slide from the side.
// Contract: handoff/scene-contracts/scenes.md. Grounded in M56-59 / A33-34.
// Shows the thin cover glass lowered slowly from one side so water spreads smoothly with NO air bubbles.
const P='slide-prep-';
const f2=v=>Math.round(v*100)/100;
const f3=v=>Math.round(v*1000)/1000;
const bez=(s,p,q)=>3*(1-s)*(1-s)*s*p+3*(1-s)*s*s*q+s*s*s;
function ease(u){
 if(u<=0)return 0;if(u>=1)return 1;
 let a=0,b=1;
 for(let i=0;i<26;i++){const m=(a+b)/2;bez(m,.4,.3)<u?a=m:b=m}
 return bez((a+b)/2,0,1);
}
const T=({x=0,y=0,r=0,sx=1,sy=1,ox=0,oy=0}={})=>
 'translate('+f2(x+ox)+'px,'+f2(y+oy)+'px) rotate('+f2(r)+'deg) scale('+f3(sx)+','+f3(sy)+') translate('+f2(-ox)+'px,'+f2(-oy)+'px)';

// ---------- Layout in 560 x 300 stage space (macro side view on lab bench)
const TABLE_Y=222;
const SLIDE={x:92,y:202,w:376,h:20};   // thick glass microscope slide resting on bench
const HINGE={x:196,y:202};             // left contact point where cover glass meets the slide
const FILM_H=12;                       // flat water film thickness under cover glass (190..202)
const COVER_W=168;                     // flat cover glass length (196..364)
const COVER_H=6;                       // thin cover glass thickness (clear at 360px)
const COVER_TOP=HINGE.y-FILM_H-COVER_H;// flat resting top y (184)
const START_ANG=-40;                   // tilted cover glass angle in `ready`

// Exact tip position along the cover glass lower edge (touching slide in `ready`, floating on water film in `covered`).
function coverTip(deg,frac=0.94,yOff=0){
 const r=deg*Math.PI/180,len=COVER_W*frac;
 // Pivot point of cover glass local bottom edge is (HINGE.x, HINGE.y - FILM_H) translated by yOff
 return {x:HINGE.x+len*Math.cos(r),y:(HINGE.y-FILM_H+yOff)+len*Math.sin(r)};
}

// ---------- Single pose builder: every state sets every animated piece completely
function pose(name){
 const m={},put=(k,t,o=1)=>{m[k]={t,o}};
 const flat=name==='covered';
 const ang=flat?0:START_ANG;
 const yOff=flat?0:FILM_H;
 const tip=coverTip(ang,0.94,yOff);
 // Cover glass pivots cleanly around its left bottom edge so it touches the slide at `ready` and rests flush on the water film at `covered`.
 put('coverG',T({y:yOff,r:ang,ox:HINGE.x,oy:HINGE.y-FILM_H}),1);
 // Tweezers grip the right tip while lowering, then open gently from the heel pivot and lift cleanly clear of labels.
 put('tweezer',flat?T({x:tip.x+24,y:tip.y-76,r:-16}):T({x:tip.x,y:tip.y,r:-12}),1);
 put('tzJaw',T({r:flat?-10:0,ox:58,oy:-32}),1);
 // Water drop: convex dome fully enclosing all 5 pollen grains (196..301) when ready; spreads smoothly flat (190..202) under cover glass when covered.
 put('waterDrop',T({sx:flat?1:.64,sy:flat?.18:1,ox:HINGE.x,oy:HINGE.y}),flat?0:1);
 put('waterFlat',T({sx:flat?1:.52,sy:1,ox:HINGE.x,oy:HINGE.y}),flat?1:0);
 // Pollen sits submerged inside the dome (191..194) and settles cleanly inside the flat water film (195.5..196.5), strictly between cover bottom (190) and slide top (202).
 put('pollenG',T({y:flat?3.5:0}),1);
 // Subtle retreating air-escape chevrons (shown only while lowering, zero trapped bubbles in `covered`).
 put('airWave',T({x:flat?172:0}),0);
 // Subtle lower-direction guide ring & arc arrow (shown briefly during `lower`).
 put('glassSpot',T(),0);
 put('arcCue',T(),0);
 // Clear noun labels (21px SVG -> ~12.6 CSS px at 360px wide); cover labels appear ONLY when stationary and anchored directly to the glass edge!
 put('lblSlide',T(),1);
 put('lblWater',T(),1);
 put('lblCoverUp',T(),flat?0:1);
 put('lblCoverFlat',T(),flat?1:0);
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

// ---------- SVG artwork
function defs(p){
 const lg=(id,stops,a='x1="0" y1="0" x2="0" y2="1"')=>'<linearGradient id="'+p+id+'" '+a+'>'+stops.map(([o,c,op=1])=>'<stop offset="'+o+'%" stop-color="'+c+'" stop-opacity="'+op+'"/>').join('')+'</linearGradient>';
 const rg=(id,stops,a='')=>'<radialGradient id="'+p+id+'" '+a+'>'+stops.map(([o,c,op=1])=>'<stop offset="'+o+'%" stop-color="'+c+'" stop-opacity="'+op+'"/>').join('')+'</radialGradient>';
 return '<defs>'+
  lg('wall',[[0,'#dfeaf2'],[62,'#eaf1f6'],[100,'#cfdbe4']])+
  lg('bench',[[0,'#d4a26a'],[14,'#bc844c'],[100,'#83552d']])+
  lg('slideGlass',[[0,'#eef9ff',.88],[38,'#c5e8f8',.62],[82,'#a8d8ee',.72],[100,'#e6f6fc',.9]])+
  lg('coverGlass',[[0,'#ffffff',.94],[50,'#d8f2ff',.72],[100,'#8ec7e4',.88]])+
  lg('water',[[0,'#c6f0ff',.82],[45,'#5ec0ec',.74],[100,'#2e94c8',.78]])+
  lg('metal',[[0,'#f4f7fa'],[45,'#b8c5d1'],[100,'#6d7e8f']],'x1="0" y1="0" x2="1" y2="1"')+
  rg('pollenCore',[[0,'#fff09b'],[42,'#f2b932'],[82,'#cc7d16'],[100,'#9a5308']],'cx="38%" cy="35%" r="65%"')+
  rg('shadow',[[0,'#3b2310',.36],[100,'#3b2310',0]])+
  '</defs>';
}
// Spiky golden luffa pollen grain matching microscope.js.
function pollenGrain(p,r=3.6){
 const spikes=10;let pts='';
 for(let i=0;i<spikes*2;i++){
  const a=i*Math.PI/spikes,rr=i%2?r*.9:r*1.28;
  pts+=(i?'L':'M')+f2(Math.cos(a)*rr)+' '+f2(Math.sin(a)*rr);
 }
 return '<path d="'+pts+'Z" fill="url(#'+p+'pollenCore)" stroke="#9e5e0c" stroke-width=".7" stroke-linejoin="round"/>'+
  '<circle cx="'+f2(-r*.22)+'" cy="'+f2(-r*.22)+'" r="'+f2(r*.35)+'" fill="#fff7b8" opacity=".48"/>';
}
// Clean rounded pill label (21px SVG -> ~12.6 CSS px at 360px wide).
function pill(k,x,y,w,tx,ty,text,bg='#ffffff',bd='#1d3557',op=1){
 const rx=x-w/2,ry=y-15,lx=tx<rx?rx:(tx>rx+w?rx+w:x),ly=ty<ry?ry:(ty>ry+30?ry+30:y);
 return '<g data-art="'+k+'" class="sp-fx" opacity="'+op+'">'+
  '<line x1="'+lx+'" y1="'+ly+'" x2="'+tx+'" y2="'+ty+'" stroke="#1d3557" stroke-width="1.8" stroke-linecap="round"/>'+
  '<circle cx="'+tx+'" cy="'+ty+'" r="3" fill="#f59e0b" stroke="#1d3557" stroke-width="1.2"/>'+
  '<rect x="'+rx+'" y="'+ry+'" width="'+w+'" height="30" rx="15" fill="'+bg+'" stroke="'+bd+'" stroke-width="1.8"/>'+
  '<text x="'+x+'" y="'+(y+7)+'" text-anchor="middle" fill="#10233b" class="sp-lbl">'+text+'</text></g>';
}

function buildSVG(p){
 const bg='<rect width="560" height="'+(TABLE_Y+2)+'" fill="url(#'+p+'wall)"/>'+
  '<path d="M0 176H560" stroke="#c3d0da" stroke-width="1.2"/>'+
  '<rect y="'+TABLE_Y+'" width="560" height="'+(300-TABLE_Y)+'" fill="url(#'+p+'bench)"/>'+
  '<path d="M0 '+TABLE_Y+'H560" stroke="#e9c190" stroke-width="1.8"/>'+
  '<path d="M0 248H560M30 278H250M340 274H530" stroke="#6f4624" stroke-width="1.1" opacity=".3"/>'+
  '<ellipse cx="280" cy="'+(TABLE_Y+4)+'" rx="200" ry="7" fill="url(#'+p+'shadow)"/>';

 // Thick glass microscope slide (macro side cross-section)
 const slide='<rect x="'+SLIDE.x+'" y="'+SLIDE.y+'" width="'+SLIDE.w+'" height="'+SLIDE.h+'" rx="3" fill="url(#'+p+'slideGlass)" stroke="#5b8fa8" stroke-width="2"/>'+
  '<rect x="'+(SLIDE.x+8)+'" y="'+(SLIDE.y+3)+'" width="'+(SLIDE.w-16)+'" height="3.5" rx="1.5" fill="#ffffff" opacity=".68"/>'+
  '<path d="M'+(SLIDE.x+2)+' '+(SLIDE.y+SLIDE.h-2)+'H'+(SLIDE.x+SLIDE.w-2)+'" stroke="#42728a" stroke-width="1.2" opacity=".5"/>';

 // Water drop (tall convex dome at left-center; scaled sx=0.64 -> x=196..301 so all 5 pollen grains are completely submerged!)
 const waterDrop='<g data-art="waterDrop" class="sp-move" style="transform-origin:0 0">'+
  '<path d="M'+HINGE.x+' '+HINGE.y+'C'+(HINGE.x+2)+' 152 '+(HINGE.x+88)+' 146 '+(HINGE.x+164)+' '+HINGE.y+'Z" fill="url(#'+p+'water)" stroke="#2e88b8" stroke-width="1.6"/>'+
  '<path d="M'+(HINGE.x+24)+' 176Q'+(HINGE.x+64)+' 160 '+(HINGE.x+110)+' 171" fill="none" stroke="#ffffff" stroke-width="3.2" stroke-linecap="round" opacity=".68"/>'+
  '</g>';
 // Flat thin water film spreading cleanly edge-to-edge under the cover glass (190..202, zero air bubbles)
 const waterFlat='<g data-art="waterFlat" class="sp-move" style="transform-origin:0 0" opacity="0">'+
  '<path d="M'+(HINGE.x-2)+' '+HINGE.y+'V'+(HINGE.y-FILM_H)+'Q'+(HINGE.x+COVER_W/2)+' '+(HINGE.y-FILM_H-1)+' '+(HINGE.x+COVER_W+2)+' '+(HINGE.y-FILM_H)+'V'+HINGE.y+'Z" fill="url(#'+p+'water)" stroke="#2e88b8" stroke-width="1.3"/>'+
  '<rect x="'+(HINGE.x+6)+'" y="'+(HINGE.y-FILM_H+2)+'" width="'+(COVER_W-12)+'" height="2" rx="1" fill="#ffffff" opacity=".58"/>'+
  '</g>';

 // Golden spiky pollen grains sitting strictly inside the water drop (ready: 196..301) AND strictly between glass surfaces (covered: y 190..202)
 const grains=[[225,192.5,3.4],[239,192.0,3.8],[253,192.5,3.3],[267,192.5,3.6],[280,192.5,3.2]];
 const pollen='<g data-art="pollenG" class="sp-move" style="transform-origin:0 0">'+
  grains.map(([x,y,r])=>'<g transform="translate('+x+' '+y+')">'+pollenGrain(p,r)+'</g>').join('')+
  '</g>';

 // Retreating air-escape chevrons (visible only during lowering to show air escaping out the open right side)
 const airWave='<g data-art="airWave" class="sp-move" style="transform-origin:0 0" opacity="0">'+
  '<path d="M250 184L258 190L250 196M262 184L270 190L262 196" fill="none" stroke="#0e7490" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>'+
  '</g>';

 // Thin cover glass hinged cleanly at left contact point HINGE
 const cover='<g data-art="coverG" class="sp-move" style="transform-origin:0 0">'+
  '<rect x="'+HINGE.x+'" y="'+COVER_TOP+'" width="'+COVER_W+'" height="'+COVER_H+'" rx="1.6" fill="url(#'+p+'coverGlass)" stroke="#3e7d9d" stroke-width="1.7"/>'+
  '<line x1="'+(HINGE.x+8)+'" y1="'+(COVER_TOP+2)+'" x2="'+(HINGE.x+COVER_W-12)+'" y2="'+(COVER_TOP+2)+'" stroke="#ffffff" stroke-width="1.6" stroke-linecap="round" opacity=".88"/>'+
  '</g>';

 // Subtle curved lowering arc indicator (shown during `lower`)
 const arcCue='<g data-art="arcCue" class="sp-fx" opacity="0">'+
  '<path d="M352 118Q386 150 384 182" fill="none" stroke="#0d9488" stroke-width="3.2" stroke-dasharray="6 5" stroke-linecap="round"/>'+
  '<path d="M375 174L384 186L393 174" fill="none" stroke="#0d9488" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></g>';

 // Compact metal tweezers joined at heel (58, -32) so jaw opens cleanly without clipping top edge
 const tweezer='<g data-art="tweezer" class="sp-move" style="transform-origin:0 0">'+
  '<g data-art="tzJaw" class="sp-move" style="transform-origin:0 0">'+
  '<path d="M0 -6L56 -36L60 -29L3 -2Z" fill="url(#'+p+'metal)" stroke="#394959" stroke-width="1.4" stroke-linejoin="round"/>'+
  '</g>'+
  '<path d="M1 1L60 -29L63 -23L4 5Z" fill="url(#'+p+'metal)" stroke="#394959" stroke-width="1.4" stroke-linejoin="round"/>'+
  '<circle cx="58" cy="-32" r="4.5" fill="#4f6375" stroke="#24303c" stroke-width="1.2"/>'+
  '</g>';

 // Highlight stroke along the tilted cover glass during `lower`
 const readyRight=coverTip(START_ANG,1,FILM_H);
 const glassSpot='<path data-art="glassSpot" class="sp-fx" d="M'+HINGE.x+' '+HINGE.y+'L'+f2(readyRight.x)+' '+f2(readyRight.y)+'" fill="none" stroke="#f59e0b" stroke-width="12" stroke-linecap="round" opacity="0"/>';

 // Phone-readable noun labels (21px SVG -> ~12.6 CSS px at 360px wide).
 // `water` hits pure blue water directly in BOTH states (207, 197); cover glass labels show ONLY when stationary and strictly anchored!
 const readyMid=coverTip(START_ANG,0.68,FILM_H);
 const labels=pill('lblSlide',112,262,86,136,222,'slide')+
  pill('lblWater',110,146,86,207,197,'water','#eef8ff','#1d6fa5')+
  pill('lblCoverUp',462,126,144,f2(readyMid.x+2),f2(readyMid.y-2),'cover glass','#ffffff','#1d3557',1)+
  pill('lblCoverFlat',462,168,144,364,187,'cover glass','#ffffff','#1d3557',0);

 return defs(p)+bg+slide+waterDrop+waterFlat+pollen+airWave+glassSpot+cover+arcCue+tweezer+labels;
}

scene('slide-prep',{
 set:{},
 things:['glass'],
 draw:L=>L.full('<g stroke="none">'+buildSVG(P)+'</g>')+
  // Generous hitbox over the tilted cover glass [192..360, 78..202] (~100x74 CSS px at 360px)
  L.piece('glass','',[276,78,168,124],{tap:'The thin glass',also:'disabled'}),
 states:{
  ready:L=>apply(L,pose('ready')),
  covered:L=>apply(L,pose('covered'))
 },
 moves:{
  // Cover glass lowers slowly from the left hinge, pushing air cleanly out the right side as water spreads flat.
  lower:{
   from:'ready',to:'covered',ms:3600,
   play:L=>{
    const tr=track(L,3600,pose('ready'));
    tr.go('glassSpot',0,380,{o:.55});
    tr.go('arcCue',120,520,{o:1});
    tr.go('glassSpot',380,820,{o:0});
    // Hide tilted cover label BEFORE glass begins rotating at 520 ms, and show flat label ONLY after glass rests dead-flat at 2580 ms (zero floating pointers!)
    tr.go('lblCoverUp',340,510,{o:0});
    tr.go('lblCoverFlat',2590,2900,{o:1});
    // Smooth incremental lowering angles so cover glass lifts gently onto the water film and tweezers stay locked to the tip
    const steps=[[520,START_ANG,FILM_H],[920,-32,FILM_H*.8],[1340,-24,FILM_H*.6],[1760,-16,FILM_H*.4],[2180,-8,FILM_H*.2],[2580,0,0]];
    tr.go('airWave',650,900,{o:1,t:T({x:0})});
    tr.go('airWave',900,2420,{t:T({x:126})});
    tr.go('airWave',2420,2680,{o:0,t:T({x:172})});
    for(let i=0;i<steps.length-1;i++){
     const [t0]=steps[i],[t1,a1,y1]=steps[i+1];
     const p1=coverTip(a1,0.94,y1),u=i/(steps.length-2);
     tr.go('coverG',t0,t1,{t:T({y:y1,r:a1,ox:HINGE.x,oy:HINGE.y-FILM_H})});
     tr.go('tweezer',t0,t1,{t:T({x:p1.x,y:p1.y,r:-12+u*4})});
    }
    // Water spreads continuously rightward & flattens ahead of the closing glass so every grain stays submerged throughout
    tr.go('waterDrop',560,2100,{t:T({sx:.95,sy:.26,ox:HINGE.x,oy:HINGE.y})});
    tr.go('waterDrop',2100,2580,{o:0,t:T({sx:1,sy:.18,ox:HINGE.x,oy:HINGE.y})});
    tr.go('waterFlat',1600,2520,{o:1,t:T({sx:1,sy:1,ox:HINGE.x,oy:HINGE.y})});
    tr.go('pollenG',760,2480,{t:T({y:3.5})});
    tr.go('arcCue',2350,2750,{o:0});
    // Tweezers open gently from heel pivot and lift cleanly away, clear of all labels and edges
    const endTip=coverTip(0,0.94,0);
    tr.go('tzJaw',2620,2950,{t:T({r:-10,ox:58,oy:-32})});
    tr.go('tweezer',2660,3220,{t:T({x:endTip.x+24,y:endTip.y-76,r:-16})});
    return tr.out();
   }
  }
 },
 cover:()=>{
  const ps=pose('ready');
  let svg=buildSVG(P);
  for(const [k,v] of Object.entries(ps.m)){
   const re=new RegExp('data-art="'+k+'"([^>]*)style="([^"]*)"');
   if(re.test(svg))svg=svg.replace(re,'data-art="'+k+'"$1style="transform-origin:0 0;transform:'+v.t+';opacity:'+v.o+'"');
   else svg=svg.replace('data-art="'+k+'"','data-art="'+k+'" style="transform-origin:0 0;transform:'+v.t+';opacity:'+v.o+'"');
  }
  svg=svg.replace(/id="slide-prep-/g,'id="slide-prep-c-').replace(/url\(#slide-prep-/g,'url(#slide-prep-c-');
  return '<svg viewBox="0 0 560 300" stroke="none" aria-hidden="true">'+svg+'</svg>';
 }
});
