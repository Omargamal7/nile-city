// unfair-race: two players in a running race on a pitch, seen from the side. They run to the goal at the right.
// The contract is in handoff/scene-contracts/scenes.md. The scene knows no lesson and no right answer, and writes no sentence.
// One player starts closer to the goal and wears running shoes; the other starts at the far line in flat sandals.
// At the end the two differences light up together: the head start on the ground, and the shoes on both players.
const P='unfair-race-';
const f2=v=>Math.round(v*100)/100;
// The engine plays every movement with cubic-bezier(.4,0,.3,1) over its whole length. A key meant for time t gets the offset
// that this easing reaches at t, so the keys of different pieces and the cues stay together at their real times.
const ease=u=>{if(u<=0)return 0;if(u>=1)return 1;let a=0,b=1,t=.5;for(let i=0;i<28;i++){t=(a+b)/2;const x=3*(1-t)*(1-t)*t*.4+3*(1-t)*t*t*.3+t*t*t;if(x<u)a=t;else b=t}return 3*(1-t)*t*t+t*t*t};
const T=({x=0,y=0,r=0,sx=1,sy=1,ox=0,oy=0}={})=>'translate('+f2(x+ox)+'px,'+f2(y+oy)+'px) rotate('+f2(r)+'deg) scale('+f2(sx)+','+f2(sy)+') translate('+f2(-ox)+'px,'+f2(-oy)+'px)';

// ---------- The pitch. Players are drawn with their feet at 0,0 and the toes pointing right.
const LANE={a:174,b:272};             // where the feet stand in each lane
const START={a:196,b:62};             // the start line of each player: a stands closer to the goal
const GOAL=484;                       // the goal line
const END={a:GOAL-14,b:300};          // where each one is when the race is over
const RUN={t0:320,t1:2900};           // the running time, in ms of the movement
const HIP=-46,SH=-74;                 // hip and shoulder, above the feet

function pose(name){
 const m={},put=(id,t,o=1)=>{m[id]={t,o}};
 const done=name==='finished';
 ['a','b'].forEach(k=>{
  put(P+'p-'+k,T({x:done?END[k]:START[k],y:LANE[k]}));
  ['leg1','leg2','arm1','arm2'].forEach(n=>put(P+n+'-'+k,T({oy:n.startsWith('leg')?HIP:SH})));
  put(P+'ring-'+k,T(),done?1:0);
 });
 put(P+'gap','none',done?1:0);put(P+'startlit','none',done?1:0);
 return {m};
}
function apply(L,ps){for(const [id,v] of Object.entries(ps.m)){const e=L.one('#'+id);if(e){e.style.transform=v.t;e.style.opacity=v.o}}}
function track(L,ms,from){
 const k={},cur=id=>{const a=k[id];return a&&a.length?a[a.length-1][1]:from.m[id]};
 return {
  go(id,t0,t1,v){if(!from.m[id])return;const c=cur(id),a=k[id]??=[];a.push([Math.max(0,t0),c],[Math.min(ms,Math.max(t0,t1)),{...c,...v}])},
  out(){return Object.entries(k).map(([id,a])=>{
   const el=L.one('#'+id);if(!el)return null;
   const keys=[[0,from.m[id]],...a.sort((x,y)=>x[0]-y[0]),[ms,a[a.length-1][1]]];
   return [el,keys.map(([t,v])=>({offset:ease(t/ms),transform:v.t,opacity:v.o})),0,ms];
  }).filter(Boolean)}
 };
}

// ---------- Pictures
const lg=(p,id,stops,a='x1="0" y1="0" x2="0" y2="1"')=>'<linearGradient id="'+p+id+'" '+a+'>'+stops.map(([o,c,op=1])=>'<stop offset="'+o+'%" stop-color="'+c+'" stop-opacity="'+op+'"/>').join('')+'</linearGradient>';
const rg=(p,id,stops)=>'<radialGradient id="'+p+id+'">'+stops.map(([o,c,op=1])=>'<stop offset="'+o+'%" stop-color="'+c+'" stop-opacity="'+op+'"/>').join('')+'</radialGradient>';
const G=(ps,id,inner)=>{const v=ps.m[id]||{};return '<g id="'+id+'" style="transform-origin:0 0;transform:'+(v.t||'none')+';opacity:'+(v.o??1)+'">'+inner+'</g>'};
function pitch(p){
 const U=id=>'url(#'+p+id+')';
 const stripes=Array.from({length:8},(_,i)=>'<rect x="'+(i*70)+'" y="112" width="35" height="188" fill="#ffffff" opacity=".05"/>').join('');
 return '<defs>'+lg(p,'sky',[[0,'#78c2ef'],[100,'#dff3ff']])+lg(p,'grass',[[0,'#79bd52'],[100,'#4f9638']])+lg(p,'stand',[[0,'#8b97a8'],[100,'#5d687a']])+
  rg(p,'shadow',[[0,'#1d3a12',.38],[100,'#1d3a12',0]])+'</defs>'+
  '<rect width="560" height="112" fill="'+U('sky')+'"/><circle cx="62" cy="34" r="14" fill="#ffe17a"/><circle cx="62" cy="34" r="22" fill="#fff3b0" opacity=".35"/>'+
  // a low stand and a fence far behind the pitch
  '<path d="M0 76H560V112H0Z" fill="'+U('stand')+'"/><path d="M0 84H560M0 94H560M0 104H560" stroke="#a9b4c3" stroke-width="2"/>'+
  [30,90,150,210,270,330,390,450,510].map((x,i)=>'<circle cx="'+x+'" cy="'+(80+(i%3)*9)+'" r="3.4" fill="'+['#e07a4a','#f2c14e','#5b8fd8'][i%3]+'"/>').join('')+
  '<rect y="108" width="560" height="6" fill="#2f5d8a"/>'+
  '<rect y="112" width="560" height="188" fill="'+U('grass')+'"/>'+stripes+
  // two lanes, marked in white
  '<path d="M0 132H560M0 214H560M0 296H560" stroke="#ffffff" stroke-width="3" opacity=".85"/>'+
  // the goal at the right: posts, crossbar and net, with the goal line on the grass
  '<path d="M'+GOAL+' 120V300" stroke="#ffffff" stroke-width="5"/>'+
  '<g stroke="#e9eef2" stroke-width="1" opacity=".75">'+Array.from({length:8},(_,i)=>'<path d="M'+(500+i*8)+' 124L'+(508+i*7)+' 292"/>').join('')+Array.from({length:10},(_,i)=>'<path d="M498 '+(130+i*17)+'H556"/>').join('')+'</g>'+
  '<path d="M498 292V122H556" stroke="#ffffff" stroke-width="6" fill="none" stroke-linejoin="round"/><path d="M498 122L556 104" stroke="#ffffff" stroke-width="3"/>';
}
// The two start lines stay on the grass. The head start between them lights up at the end.
function marks(ps){
 const y=(LANE.a+LANE.b)/2+20,x0=START.b,x1=START.a;
 return '<path d="M'+START.a+' 136V210" stroke="#ffffff" stroke-width="4"/><path d="M'+START.b+' 218V294" stroke="#ffffff" stroke-width="4"/>'+
  G(ps,P+'startlit','<path d="M'+START.a+' 136V210M'+START.b+' 218V294" stroke="#ffd93a" stroke-width="7" stroke-linecap="round"/>')+
  G(ps,P+'gap','<path d="M'+x1+' 216V294" stroke="#ffd93a" stroke-width="3" stroke-dasharray="6 5"/><rect x="'+x0+'" y="'+(y-11)+'" width="'+(x1-x0)+'" height="22" rx="11" fill="#ffe36b" stroke="#c99a12" stroke-width="2.4"/>'+
   '<path d="M'+(x0+14)+' '+y+'H'+(x1-14)+'M'+(x0+24)+' '+(y-7)+'L'+(x0+12)+' '+y+'L'+(x0+24)+' '+(y+7)+'M'+(x1-24)+' '+(y-7)+'L'+(x1-12)+' '+y+'L'+(x1-24)+' '+(y+7)+'" stroke="#6b4b06" stroke-width="3.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>');
}
// Running shoes: bright, thick sole with spikes and a stripe. Sandals: a flat thin sole and one strap.
const shoe=good=>good?'<path d="M-6 -10H6Q10 -10 13 -6Q20 -5 21 -1V2H-7V-6Q-7 -10 -6 -10Z" fill="#ff3b30" stroke="#7a1410" stroke-width="1.3"/><path d="M-7 2H21V5H-7Z" fill="#ffffff" stroke="#7a1410" stroke-width="1"/>'+
  '<path d="M-3 5V8M4 5V8M11 5V8M17 5V8" stroke="#30343a" stroke-width="1.8" stroke-linecap="round"/><path d="M-3 -5L10 -4" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round"/><path d="M2 -10L5 -6M6 -10L9 -6" stroke="#ffffff" stroke-width="1.2"/>'
 :'<path d="M-7 3H20Q22 3 21 5H-7Z" fill="#8a6440" stroke="#4e3420" stroke-width="1.1"/><path d="M5 3Q6 -5 11 -6" stroke="#4e3420" stroke-width="2.6" fill="none" stroke-linecap="round"/>';
// One player. leg1 and arm1 are drawn behind the body, leg2 and arm2 in front.
function player(ps,k,p){
 const good=k==='a',shirt=good?'#f08a24':'#3c7fe0',dark=good?'#a85810':'#22508f',skin=good?'#c98a5e':'#a8714a',back=good?'#a9714a':'#8a5a39',hair=good?'#2b1c12':'#3a2618';
 const leg=(n,shade)=>G(ps,P+n+'-'+k,'<path d="M0 '+HIP+'L1 -6" stroke="'+shade+'" stroke-width="9" stroke-linecap="round"/><path d="M0 '+(HIP-2)+'L0.4 '+(HIP+15)+'" stroke="#20314f" stroke-width="13" stroke-linecap="round"/><g transform="translate(0 -6)">'+shoe(good)+'</g>');
 const arm=(n,shade)=>G(ps,P+n+'-'+k,'<path d="M0 '+SH+'L3 '+(SH+16)+'L8 '+(SH+28)+'" stroke="'+shade+'" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M0 '+(SH-1)+'L1.5 '+(SH+9)+'" stroke="'+shirt+'" stroke-width="9" stroke-linecap="round"/>');
 const ring=G(ps,P+'ring-'+k,'<ellipse cx="6" cy="-3" rx="27" ry="14" fill="none" stroke="#ffd93a" stroke-width="5"/><ellipse cx="6" cy="-3" rx="27" ry="14" fill="none" stroke="#6b4b06" stroke-width="1.2" stroke-dasharray="4 3"/>');
 const body='<path d="M-12 '+(SH-3)+'Q0 '+(SH-8)+' 12 '+(SH-3)+'L11 '+(HIP+1)+'H-11Z" fill="'+shirt+'" stroke="'+dark+'" stroke-width="1.4"/><path d="M-10 '+(SH+9)+'H10" stroke="#ffffff" stroke-width="2.6" opacity=".75"/>'+
  '<path d="M-11 '+(HIP-1)+'H11L12 '+(HIP+10)+'H-12Z" fill="#20314f"/><rect x="-3.5" y="'+(SH-10)+'" width="7" height="8" fill="'+skin+'"/>'+
  '<circle cy="'+(SH-19)+'" r="13" fill="'+skin+'" stroke="#5a3820" stroke-width="1.2"/><path d="M-13 '+(SH-21)+'Q-11 '+(SH-36)+' 2 '+(SH-34)+'Q14 '+(SH-33)+' 13 '+(SH-22)+'Q4 '+(SH-28)+' -13 '+(SH-21)+'Z" fill="'+hair+'"/>'+
  '<circle cx="7" cy="'+(SH-20)+'" r="1.8" fill="#1a1a1a"/><path d="M5 '+(SH-12)+'Q8 '+(SH-11)+' 10 '+(SH-13)+'" stroke="#5a3820" stroke-width="1.3" fill="none"/>';
 return '<ellipse cx="4" cy="2" rx="22" ry="4.5" fill="url(#'+p+'shadow)"/>'+leg('leg1',back)+arm('arm1',back)+body+leg('leg2',skin)+arm('arm2',skin)+ring;
}
function scenery(ps,p){
 return pitch(p)+marks(ps)+['a','b'].map(k=>G(ps,P+'p-'+k,'<g transform="scale(1.3)">'+player(ps,k,p)+'</g>')).join('');
}

// ---------- The scene
const states={line:L=>apply(L,pose('line')),finished:L=>apply(L,pose('finished'))};
scene('unfair-race',{
 set:{},
 things:[],
 draw:L=>L.full('<g stroke="none">'+scenery(pose('line'),P)+'</g>'),
 states,
 moves:{
  // They run. The one with both advantages reaches the goal first. Then the two differences light up together.
  run:{from:'line',to:'finished',ms:3600,play:L=>{
   const from=pose('line'),to=pose('finished'),tr=track(L,3600,from),{t0,t1}=RUN;
   ['a','b'].forEach(k=>{
    const x0=START[k],x1=END[k],y=LANE[k],steps=k==='a'?14:12,step=(t1-t0)/steps,id=P+'p-'+k;
    // a small crouch, then the run at an even pace, with a little bounce at each step
    tr.go(id,t0-220,t0,{t:T({x:x0-3,y:y+3})});
    for(let i=0;i<steps;i++){
     const a=t0+i*step,u=(i+1)/steps,x=x0+(x1-x0)*u;
     tr.go(id,a,a+step/2,{t:T({x:x0+(x1-x0)*(i+.5)/steps,y:y-4})});tr.go(id,a+step/2,a+step,{t:T({x,y})});
     const s=i%2?1:-1;
     tr.go(P+'leg1-'+k,a,a+step,{t:T({r:30*s,oy:HIP})});tr.go(P+'leg2-'+k,a,a+step,{t:T({r:-30*s,oy:HIP})});
     tr.go(P+'arm1-'+k,a,a+step,{t:T({r:-36*s,oy:SH})});tr.go(P+'arm2-'+k,a,a+step,{t:T({r:36*s,oy:SH})});
    }
    ['leg1','leg2','arm1','arm2'].forEach(n=>tr.go(P+n+'-'+k,t1,t1+260,{t:to.m[P+n+'-'+k].t}));
   });
   // both differences light up together, after the race
   [P+'gap',P+'startlit',P+'ring-a',P+'ring-b'].forEach(id=>tr.go(id,3080,3420,{o:1}));
   return tr.out();
  }}
 },
 cover:()=>'<svg viewBox="0 0 560 300" stroke="none" aria-hidden="true">'+scenery(pose('line'),P+'c-').replace(/id="unfair-race-(?!c-)/g,'data-was="')+'</svg>'
});
