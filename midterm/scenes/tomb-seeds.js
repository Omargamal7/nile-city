// tomb-seeds: wheat seeds in a jar in a dry Egyptian tomb.
// Contract: handoff/scene-contracts/scenes.md. The scene knows no lesson and no right answer.
// Scientific truth (M50): NEVER show that these ancient seeds sprout. Only show dry stored wheat seeds
// and one opened seed revealing pale starch inside — no sprout, no root, no water, no green shoot.
const P='tomb-seeds-';
const f2=v=>Math.round(v*100)/100;
const ease=u=>{if(u<=0)return 0;if(u>=1)return 1;let a=0,b=1,t=.5;for(let i=0;i<28;i++){t=(a+b)/2;const x=3*(1-t)*(1-t)*t*.4+3*(1-t)*t*t*.3+t*t*t;if(x<u)a=t;else b=t}return 3*(1-t)*t*t+t*t*t};
const T=({x=0,y=0,r=0,sx=1,sy=1,ox=0,oy=0}={})=>'translate('+f2(x+ox)+'px,'+f2(y+oy)+'px) rotate('+f2(r)+'deg) scale('+f2(sx)+','+f2(sy)+') translate('+f2(-ox)+'px,'+f2(-oy)+'px)';

const lg=(p,id,stops,a='x1="0" y1="0" x2="0" y2="1"')=>'<linearGradient id="'+p+id+'" '+a+'>'+stops.map(([o,c,op=1])=>'<stop offset="'+o+'%" stop-color="'+c+'" stop-opacity="'+op+'"/>').join('')+'</linearGradient>';
const rg=(p,id,stops)=>'<radialGradient id="'+p+id+'">'+stops.map(([o,c,op=1])=>'<stop offset="'+o+'%" stop-color="'+c+'" stop-opacity="'+op+'"/>').join('')+'</radialGradient>';
const U=(p,id)=>'url(#'+p+id+')';
const defs=p=>'<defs>'+
 lg(p,'gwall',[[0,'#b8986c'],[55,'#9e7d54'],[100,'#7b5d3b']])+
 lg(p,'gfloor',[[0,'#8c6b47'],[100,'#63482d']])+
 lg(p,'gjar',[[0,'#b35e34'],[40,'#d4804f'],[100,'#8d4320']],'x1="0" y1="0" x2="1" y2="0"')+
 lg(p,'gray',[[0,'#fff3bd',.58],[100,'#fff3bd',0]],'x1="1" y1="0" x2="0" y2="1"')+
 rg(p,'glens',[[0,'#fffdf5'],[80,'#f2e5c6'],[100,'#e0cfa8']])+
 rg(p,'gshadow',[[0,'#22160a',.5],[100,'#22160a',0]])+
 '</defs>';

const G=(ps,id,inner,extra='')=>{const v=ps.m[id]||{};return '<g id="'+id+'" style="transform-origin:0 0;transform:'+(v.t||'none')+';opacity:'+(v.o??1)+'"'+extra+'>'+inner+'</g>'};

// Carved stone block joints for ancient limestone tomb wall
const stoneLines='<g stroke="#705334" stroke-width="1.6" opacity=".45">'+
 '<line x1="0" y1="54" x2="560" y2="54"/><line x1="0" y1="108" x2="560" y2="108"/><line x1="0" y1="162" x2="560" y2="162"/><line x1="0" y1="216" x2="560" y2="216"/>'+
 '<line x1="90" y1="0" x2="90" y2="54"/><line x1="260" y1="0" x2="260" y2="54"/><line x1="430" y1="0" x2="430" y2="54"/>'+
 '<line x1="170" y1="54" x2="170" y2="108"/><line x1="350" y1="54" x2="350" y2="108"/>'+
 '<line x1="80" y1="108" x2="80" y2="162"/><line x1="270" y1="108" x2="270" y2="162"/><line x1="460" y1="108" x2="460" y2="162"/>'+
 '<line x1="150" y1="162" x2="150" y2="216"/><line x1="390" y1="162" x2="390" y2="216"/>'+
 '</g>';

// Sealed terracotta Egyptian amphora / storage jar at x=122, resting on floor y=252
function jarSvg(ps,p){
 const drySeeds=Array.from({length:11},(_,i)=>{
  const sx=100+((i*13)%44),sy=128+((i*7)%10);
  return '<ellipse cx="'+sx+'" cy="'+sy+'" rx="5.5" ry="3.2" transform="rotate('+((i*37)%60-30)+' '+sx+' '+sy+')" fill="#d4aa54" stroke="#856224" stroke-width="1"/>';
 }).join('');
 return '<g>'+
  '<ellipse cx="122" cy="254" rx="58" ry="10" fill="'+U(p,'gshadow')+'"/>'+
  // Jar body
  '<path d="M96 126C92 142 74 156 72 192C70 226 88 250 122 250C156 250 174 226 172 192C170 156 152 142 148 126Z" fill="'+U(p,'gjar')+'" stroke="#662e14" stroke-width="2.2"/>'+
  // Decorative ancient bands
  '<path d="M77 174Q122 184 167 174M74 190Q122 200 170 190" stroke="#4d2410" stroke-width="3" fill="none" opacity=".55"/>'+
  // Open jar rim & visible wheat seeds inside
  '<ellipse cx="122" cy="126" rx="28" ry="9" fill="#592811" stroke="#662e14" stroke-width="2"/>'+
  '<g>'+drySeeds+'</g>'+
  '<path d="M92 126A30 9.5 0 0 0 152 126" fill="none" stroke="#d4804f" stroke-width="4.5"/>'+
  // Clay stopper lid (lifts off in "open")
  G(ps,P+'lid','<path d="M94 126L100 108H144L150 126Q122 136 94 126Z" fill="#a86238" stroke="#5c2c12" stroke-width="2"/>'+
   '<ellipse cx="122" cy="108" rx="22" ry="5" fill="#c77e4e" stroke="#5c2c12" stroke-width="1.6"/>')+
  '</g>';
}

// Large circular cutaway magnifier showing ONE opened wheat seed with pale starch inside (NO sprout!)
function seedZoomSvg(ps,p){
 const leftHalf=G(ps,P+'halfL',
  '<path d="M0 -54C-28 -50 -46 -26 -46 0C-46 28 -26 52 0 54L0 -54Z" fill="#cf9e4c" stroke="#7a541a" stroke-width="2.4"/>'+
  '<path d="M0 -42C-20 -38 -34 -20 -34 0C-34 22 -20 39 0 42Z" fill="#f7f0d6" stroke="#c9b47e" stroke-width="1.6"/>'+
  '<ellipse cx="-16" cy="-8" rx="5" ry="9" fill="#ebe0b8" opacity=".8"/><ellipse cx="-12" cy="16" rx="6" ry="7" fill="#ebe0b8" opacity=".8"/>'
 );
 const rightHalf=G(ps,P+'halfR',
  '<path d="M0 -54C28 -50 46 -26 46 0C46 28 26 52 0 54L0 -54Z" fill="#d9aa56" stroke="#7a541a" stroke-width="2.4"/>'+
  '<path d="M0 -42C20 -38 34 -20 34 0C34 22 20 39 0 42Z" fill="#faf4de" stroke="#c9b47e" stroke-width="1.6"/>'+
  '<ellipse cx="16" cy="-6" rx="5.5" ry="10" fill="#efe4be" opacity=".8"/><ellipse cx="12" cy="18" rx="5.5" ry="6.5" fill="#efe4be" opacity=".8"/>'
 );
 // Tiny dry dormant embryo speck at bottom (never green, never sprouting!)
 const embryo='<ellipse cx="0" cy="34" rx="5.5" ry="8" fill="#c2a463" stroke="#7a5e24" stroke-width="1.2"/>';
 const starchLabel=G(ps,P+'lbl','<rect x="-54" y="54" width="108" height="32" rx="8" fill="#fffaf0" stroke="#8a6c34" stroke-width="2"/><text x="0" y="77" text-anchor="middle" font-size="21" font-weight="800" font-family="system-ui,sans-serif" fill="#3a2a12">starch</text>');
 return G(ps,P+'zoom',
  // Callout line connecting jar mouth to magnifier
  '<path d="M148 124L266 78" stroke="#f5e3ad" stroke-width="2.5" stroke-dasharray="6 5" opacity=".85"/>'+
  '<circle cx="348" cy="148" r="96" fill="'+U(p,'glens')+'" stroke="#7d582b" stroke-width="5"/>'+
  '<circle cx="348" cy="148" r="88" fill="none" stroke="#fff9e6" stroke-width="2" opacity=".7"/>'+
  '<g transform="translate(348 142)">'+embryo+leftHalf+rightHalf+starchLabel+'</g>'+
  // Subtle age badge matching approved lesson ("over three thousand years old"), >=12 CSS px at 360px
  '<rect x="418" y="14" width="126" height="38" rx="9" fill="#fffaf0" stroke="#8a6c34" stroke-width="2"/><text x="481" y="40" text-anchor="middle" font-size="21" font-weight="800" font-family="system-ui,sans-serif" fill="#3a2a12">3000+ yr</text>'
 );
}

const STATES=['dark','inside'];
function pose(name){
 const m={};
 const put=(id,t,o=1)=>{m[id]={t,o}};
 const isOpen=name==='inside';
 put(P+'shade','none',isOpen?.12:.64);
 put(P+'ray','none',isOpen?1:0);
 put(P+'lid',T({x:isOpen?68:0,y:isOpen?124:0,r:isOpen?6:0}),isOpen?.98:1);
 put(P+'zoom',T({sx:isOpen?1:.25,sy:isOpen?1:.25,ox:148,oy:124}),isOpen?1:0);
 put(P+'halfL',T({x:isOpen?-12:0,r:isOpen?-6:0}),1);
 put(P+'halfR',T({x:isOpen?12:0,r:isOpen?6:0}),1);
 put(P+'lbl',T(),isOpen?1:0);
 return {m};
}
function apply(L,ps){
 for(const [id,v] of Object.entries(ps.m)){const e=L.one('#'+id);if(e){e.style.transform=v.t;e.style.opacity=v.o}}
}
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
function scenery(ps,p){
 return defs(p)+
  '<rect width="560" height="236" fill="'+U(p,'gwall')+'"/>'+
  stoneLines+
  '<rect y="234" width="560" height="66" fill="'+U(p,'gfloor')+'"/>'+
  '<line x1="0" y1="234" x2="560" y2="234" stroke="#5c4228" stroke-width="2.5"/>'+
  // Subtle geometric ancient frieze band near top
  '<rect x="0" y="10" width="560" height="10" fill="#6b4a26" opacity=".35"/>'+
  jarSvg(ps,p)+
  G(ps,P+'ray','<path d="M560 0L400 0L70 250H320Z" fill="'+U(p,'gray')+'"/>')+
  seedZoomSvg(ps,p)+
  G(ps,P+'shade','<rect width="560" height="300" fill="#17110b"/>');
}

const states={};
STATES.forEach(n=>{states[n]=(L)=>apply(L,pose(n))});

scene('tomb-seeds',{
 set:{},
 things:[],
 draw:(L)=>{
  const ps=pose('dark');
  return L.full('<g stroke="none">'+scenery(ps,P)+'</g>');
 },
 states,
 moves:{
  // Light enters the dry dark tomb, the jar lid lifts, one seed zooms in and opens to show its starch (NO sprout).
  open:{from:'dark',to:'inside',ms:3600,play:(L)=>{
   const tr=track(L,3600,pose('dark'));
   tr.go(P+'ray',100,950,{o:1});
   tr.go(P+'shade',100,950,{o:.12});
   tr.go(P+'lid',600,1050,{t:T({x:26,y:-36,r:14}),o:1});
   tr.go(P+'lid',1050,1600,{t:T({x:68,y:124,r:6}),o:.98});
   tr.go(P+'zoom',1300,2200,{t:T({ox:148,oy:124}),o:1});
   tr.go(P+'halfL',2150,3000,{t:T({x:-12,r:-6})});
   tr.go(P+'halfR',2150,3000,{t:T({x:12,r:6})});
   tr.go(P+'lbl',2750,3200,{o:1});
   return tr.out();
  }}
 },
 cover:()=>{
  const ps=pose('inside');
  return '<svg viewBox="0 0 560 300" stroke="none" aria-hidden="true">'+scenery(ps,P+'c-').replace(/id="tomb-seeds-(?!c-)/g,'data-was="')+'</svg>';
 }
});
