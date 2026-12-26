// seed-switches: one bean seed and four switches (water, air, warmth, sunlight).
// Contract: handoff/scene-contracts/scenes.md. The scene knows no lesson and no right answer.
// Sprouting happens ONLY when water, air and warm are all true; sun changes nothing at the start.
// Sunlight and fertilizer help later growth, never germination. Every state sets all elements completely.
// Root and shoot scale directly from their physical bean attachment origins (280,106) and (280,86) — zero gap at any frame.
const P='seed-switches-';
const f2=v=>Math.round(v*100)/100;
const ease=u=>{if(u<=0)return 0;if(u>=1)return 1;let a=0,b=1,t=.5;for(let i=0;i<28;i++){t=(a+b)/2;const x=3*(1-t)*(1-t)*t*.4+3*(1-t)*t*t*.3+t*t*t;if(x<u)a=t;else b=t}return 3*(1-t)*t*t+t*t*t};
const T=({x=0,y=0,r=0,sx=1,sy=1,ox=0,oy=0}={})=>'translate('+f2(x+ox)+'px,'+f2(y+oy)+'px) rotate('+f2(r)+'deg) scale('+f2(sx)+','+f2(sy)+') translate('+f2(-ox)+'px,'+f2(-oy)+'px)';

const SW_X=[84,214,346,476];
const SW_Y=234;
const SW_KEYS=['water','air','warm','sun'];
const WATER_BTN={x:84,y:188,w:102,h:96};

const lg=(p,id,stops,a='x1="0" y1="0" x2="0" y2="1"')=>'<linearGradient id="'+p+id+'" '+a+'>'+stops.map(([o,c,op=1])=>'<stop offset="'+o+'%" stop-color="'+c+'" stop-opacity="'+op+'"/>').join('')+'</linearGradient>';
const rg=(p,id,stops)=>'<radialGradient id="'+p+id+'">'+stops.map(([o,c,op=1])=>'<stop offset="'+o+'%" stop-color="'+c+'" stop-opacity="'+op+'"/>').join('')+'</radialGradient>';
const U=(p,id)=>'url(#'+p+id+')';
const defs=p=>'<defs>'+
 lg(p,'gbg',[[0,'#f8f1e2'],[100,'#eadbc0']])+
 lg(p,'gboard',[[0,'#e8d4b4'],[100,'#d3b88e']])+
 lg(p,'gdish',[[0,'#f2fafc'],[100,'#d3e9f0']])+
 rg(p,'gglow',[[0,'#8de07a',.65],[100,'#8de07a',0]])+
 rg(p,'gshadow',[[0,'#3b2a17',.28],[100,'#3b2a17',0]])+
 '</defs>';

const G=(ps,id,inner,extra='')=>{const v=ps.m[id]||{};return '<g id="'+id+'" style="transform-origin:0 0;transform:'+(v.t||'none')+';opacity:'+(v.o??1)+'"'+extra+'>'+inner+'</g>'};

// Reusable factor icons (centered at 0,0)
function iconFactor(kind,on){
 if(kind==='water')return on
  ?'<path d="M0 -11C5 -3 8 2 8 6A8 8 0 0 1 -8 6C-8 2 -5 -3 0 -11Z" fill="#3da4df" stroke="#1e6691" stroke-width="1.4"/><path d="M-3 4.5A4.4 4.4 0 0 0 0 8" stroke="#e2f7ff" stroke-width="1.6" fill="none" stroke-linecap="round"/>'
  :'<path d="M0 -11C5 -3 8 2 8 6A8 8 0 0 1 -8 6C-8 2 -5 -3 0 -11Z" fill="#f3f1eb" stroke="#9aa3ab" stroke-width="1.5" stroke-dasharray="3 2"/><path d="M-10 -9L10 9" stroke="#cf4538" stroke-width="2.4" stroke-linecap="round"/>';
 if(kind==='air')return on
  ?'<circle cx="-5.5" cy="2.5" r="4" fill="#fff" stroke="#4f93bd" stroke-width="1.5"/><circle cx="2" cy="-5" r="4.6" fill="#fff" stroke="#4f93bd" stroke-width="1.5"/><circle cx="7" cy="5.5" r="3.2" fill="#fff" stroke="#4f93bd" stroke-width="1.5"/>'
  :'<circle cx="-5.5" cy="2.5" r="4" fill="none" stroke="#9aa3ab" stroke-width="1.4" stroke-dasharray="2 2"/><circle cx="2" cy="-5" r="4.6" fill="none" stroke="#9aa3ab" stroke-width="1.4" stroke-dasharray="2 2"/><path d="M-11 -9L11 9" stroke="#cf4538" stroke-width="2.4" stroke-linecap="round"/>';
 if(kind==='warm')return on
  ?'<rect x="-4" y="-12" width="8" height="18" rx="4" fill="#fff" stroke="#5b6e7d" stroke-width="1.4"/><rect x="-2" y="-8.5" width="4" height="14" fill="#e6432e"/><circle cy="7" r="5.5" fill="#e6432e" stroke="#5b6e7d" stroke-width="1.1"/>'
  :'<rect x="-4" y="-12" width="8" height="18" rx="4" fill="#fff" stroke="#5b6e7d" stroke-width="1.4"/><rect x="-2" y="1" width="4" height="6" fill="#2e7fd6"/><circle cy="7" r="5.5" fill="#2e7fd6" stroke="#5b6e7d" stroke-width="1.1"/><g transform="translate(10 -5)" stroke="#2e7fd6" stroke-width="1.6"><path d="M0 -4V4M-4 0H4M-3 -3L3 3M3 -3L-3 3"/></g>';
 if(kind==='fert')return '<rect x="-10" y="-10" width="20" height="20" rx="3.5" fill="#2d7a9e" stroke="#184a61" stroke-width="1.5"/><circle cx="-4" cy="-3" r="2.2" fill="#dff6ff"/><circle cx="3.5" cy="-2" r="2.1" fill="#dff6ff"/><circle cx="-1.5" cy="4" r="2.2" fill="#dff6ff"/><circle cx="4.5" cy="4.5" r="1.8" fill="#dff6ff"/>';
 return on
  ?'<circle r="6.8" fill="#ffd54a" stroke="#c8860f" stroke-width="1.3"/><path d="M0 -13V-9.5M0 9.5V13M-13 0H-9.5M9.5 0H13M-9 -9L-6.6 -6.6M6.6 6.6L9 9M-9 9L-6.6 6.6M6.6 -6.6L9 -9" stroke="#e0a018" stroke-width="2" stroke-linecap="round"/>'
  :'<rect x="-10" y="-10" width="20" height="20" rx="4" fill="#202a3d" stroke="#0c111b" stroke-width="1.3"/><path d="M-2.5 -5.5a5.6 5.6 0 1 0 5.2 8.8a4.5 4.5 0 1 1 -5.2 -8.8Z" fill="#9ca8bf"/>';
}

// Bean seed (centered at 0,0; top edge y=-10, bottom edge y=+10)
const beanArt='<path d="M-20 -2C-20 -13 -7 -16 2 -12C9 -16 20 -14 20 -1C20 10 9 14 0 12C-11 14 -20 9 -20 -2Z" fill="#c98b55" stroke="#784622" stroke-width="2.2"/>'+
 '<ellipse cx="2" cy="-9.5" rx="6" ry="2.4" fill="#f3dfc0"/>'+
 '<path d="M-12 -3Q-4 -8 4 -5" stroke="#e6b98a" stroke-width="1.8" fill="none" stroke-linecap="round"/>';
// Root starts RIGHT at local (0,0) and grows DOWN (+y) — anchored directly at bean bottom (280,106)!
const rootArtLocal='<path d="M0 0C4 12 -3 22 2 36M1 11L12 19M-1 18L-10 26" stroke="#fbf3dc" stroke-width="4.2" fill="none" stroke-linecap="round"/><path d="M0 0C4 12 -3 22 2 36" stroke="#c9b48a" stroke-width="1.4" fill="none"/>';
// Shoot starts RIGHT at local (0,0) and grows UP (-y) — anchored directly at bean top (280,86)!
const shootArtLocal='<path d="M0 0C6 -14 -6 -28 0 -42" stroke="#4ca23b" stroke-width="4.6" fill="none" stroke-linecap="round"/>'+
 '<g transform="translate(0 -42)"><path d="M0 0C-8 -7 -24 -5 -26 6C-18 13 -6 8 0 0Z" fill="#6ec44a" stroke="#2f6e21" stroke-width="1.6"/><path d="M0 0C8 -7 24 -5 26 6C18 13 6 8 0 0Z" fill="#82d458" stroke="#2f6e21" stroke-width="1.6"/></g>';

const markOk='<circle r="11" fill="#2ea054" stroke="#fff" stroke-width="2"/><path d="M-5 0L-1.5 4L5.5 -4" stroke="#fff" stroke-width="2.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
const markNo='<circle r="11" fill="#d6453a" stroke="#fff" stroke-width="2"/><path d="M-4.5 -4.5L4.5 4.5M4.5 -4.5L-4.5 4.5" stroke="#fff" stroke-width="2.8" fill="none" stroke-linecap="round"/>';

function miniSeed(sprout,x,y,s){
 const sp=sprout?'<g transform="translate(0 6) scale(.52)">'+rootArtLocal+'</g><g transform="translate(0 -6) scale(.52)">'+shootArtLocal+'</g>':'';
 return '<g transform="translate('+x+' '+y+') scale('+s+')">'+sp+'<g transform="scale(.58)">'+beanArt+'</g></g>';
}

function switchesWorld(s){
 const water=s.water!==false,air=s.air!==false,warm=s.warm!==false,sun=!!s.sun;
 return {water,air,warm,sun,sprouts:water&&air&&warm};
}

// One chunky mechanical toggle switch centered at (x, SW_Y)
function switchSvg(ps,k,x){
 const col=k==='water'?'#3da4df':k==='air'?'#5c9ec2':k==='warm'?'#e65a35':'#e0a41a';
 return '<g transform="translate('+x+' '+SW_Y+')">'+
  G(ps,P+'hi-'+k,'<rect x="-50" y="-48" width="100" height="100" rx="16" fill="none" stroke="#f0b218" stroke-width="4.5"/>')+
  '<rect x="-46" y="-44" width="92" height="92" rx="14" fill="#fffaf0" stroke="#9e927f" stroke-width="2"/>'+
  '<g transform="translate(0 -18) scale(1.05)">'+
   G(ps,P+'icon-on-'+k,iconFactor(k,true))+
   G(ps,P+'icon-off-'+k,iconFactor(k,false))+'</g>'+
  // Switch track
  '<rect x="-32" y="10" width="64" height="26" rx="13" fill="#cfd6dc" stroke="#85929c" stroke-width="1.6"/>'+
  G(ps,P+'track-'+k,'<rect x="-32" y="10" width="64" height="26" rx="13" fill="'+col+'" stroke="#4e5861" stroke-width="1.4"/>')+
  // Sliding knob (left = -16 OFF, right = +16 ON)
  G(ps,P+'knob-'+k,'<circle cx="0" cy="23" r="11" fill="#fff" stroke="#5f6b75" stroke-width="1.8"/><circle cx="0" cy="23" r="4" fill="#dfe5ea"/>')+
  '<circle cx="-18" cy="23" r="2.2" fill="#85929c" opacity=".6"/><circle cx="18" cy="23" r="2.2" fill="#fff" opacity=".85"/>'+
  '</g>';
}

// Main dish & clock sweep (used in ready, result, run, and during miss's live sequential tests!)
function mainView(W,ps,p){
 return G(ps,P+'mainView',
  '<ellipse cx="280" cy="158" rx="78" ry="11" fill="'+U(p,'gshadow')+'"/>'+
  '<circle cx="280" cy="96" r="76" fill="'+U(p,'gdish')+'" stroke="#7ca2b3" stroke-width="3.5"/>'+
  '<circle cx="280" cy="96" r="62" fill="#f7f4eb" stroke="#d5cebd" stroke-width="1.8"/>'+
  G(ps,P+'glow','<circle cx="280" cy="96" r="66" fill="'+U(p,'gglow')+'"/>')+
  // EXPLICIT local attachment wrappers: (280,106) for root, (280,86) for shoot!
  '<g transform="translate(280 106)">'+G(ps,P+'mainRoot',rootArtLocal)+'</g>'+
  '<g transform="translate(280 86)">'+G(ps,P+'mainShoot',shootArtLocal)+'</g>'+
  G(ps,P+'mainSeed','<g transform="translate(280 96)">'+beanArt+'</g>')+
  // Live test status badge beside dish (appears only during miss tests)
  G(ps,P+'resNo','<g transform="translate(384 96) scale(1.65)">'+markNo+'</g>')+
  G(ps,P+'resOk','<g transform="translate(384 96) scale(1.65)">'+markOk+'</g>')+
  // Subtle clock/day-night sweep badge at top-right (NO invented day count!)
  G(ps,P+'clock','<g transform="translate(496 46)"><circle r="24" fill="#fffaf0" stroke="#8e8270" stroke-width="2.2"/>'+
   '<path d="M0 -20A20 20 0 0 1 0 20Z" fill="#233252"/>'+
   '<circle cx="-8" cy="0" r="6" fill="#ffd54a"/><path d="M8 -5a5 5 0 1 0 3 9a4 4 0 1 1 -3 -9Z" fill="#f2f0d8"/>'+
   G(ps,P+'hand','<line x1="0" y1="0" x2="0" y2="-16" stroke="#d94e34" stroke-width="2.6" stroke-linecap="round"/><circle r="2.8" fill="#3a2f22"/>')+
   '</g>')+
  SW_KEYS.map((k,i)=>switchSvg(ps,k,SW_X[i])).join('')
 );
}

// Four side-by-side summary cards for "missed" state (sc35 show2)
function missedView(ps){
 const cards=[
  {miss:'water',sprout:false,x:14},
  {miss:'air',sprout:false,x:149},
  {miss:'warm',sprout:false,x:284},
  {miss:'sun',sprout:true,x:419}
 ];
 const inner=cards.map((c,i)=>G(ps,P+'mcard'+i,
  '<rect x="'+c.x+'" y="26" width="127" height="248" rx="14" fill="#fffaf0" stroke="'+(c.sprout?'#2ea054':'#9e927f')+'" stroke-width="2.8"/>'+
  '<rect x="'+(c.x+16)+'" y="42" width="95" height="60" rx="10" fill="'+(c.sprout?'#eef5ff':'#fdecea')+'" stroke="'+(c.sprout?'#8fa5bd':'#df8880')+'" stroke-width="1.8"/>'+
  '<g transform="translate('+(c.x+63.5)+' 72) scale(1.35)">'+iconFactor(c.miss,false)+'</g>'+
  '<circle cx="'+(c.x+63.5)+'" cy="166" r="40" fill="#f3efe5" stroke="#c8bfb0" stroke-width="1.8"/>'+
  miniSeed(c.sprout,c.x+63.5,168,1.15)+
  '<g transform="translate('+(c.x+63.5)+' 238) scale(1.35)">'+(c.sprout?markOk:markNo)+'</g>'
 )).join('');
 return G(ps,P+'missedGrp',inner);
}

// Three-row table for "table" state (sc35 go1)
function tableView(ps){
 const rows=[
  {miss:'water',y:36},
  {miss:'air',y:118},
  {miss:'warm',y:200}
 ];
 const head='<rect x="52" y="18" width="456" height="264" rx="14" fill="#fffaf0" stroke="#8e8270" stroke-width="2.8"/>'+
  '<line x1="210" y1="26" x2="210" y2="274" stroke="#dfd4c0" stroke-width="2"/>'+
  '<line x1="368" y1="26" x2="368" y2="274" stroke="#dfd4c0" stroke-width="2"/>'+
  '<line x1="60" y1="106" x2="500" y2="106" stroke="#e8decb" stroke-width="1.8"/>'+
  '<line x1="60" y1="188" x2="500" y2="188" stroke="#e8decb" stroke-width="1.8"/>';
 const body=rows.map((r,i)=>G(ps,P+'trow'+i,
  '<rect x="74" y="'+(r.y+2)+'" width="114" height="58" rx="10" fill="#fdecea" stroke="#df8880" stroke-width="1.8"/>'+
  '<g transform="translate(131 '+(r.y+31)+') scale(1.35)">'+iconFactor(r.miss,false)+'</g>'+
  '<circle cx="289" cy="'+(r.y+31)+'" r="27" fill="#f3efe5" stroke="#c8bfb0" stroke-width="1.6"/>'+
  miniSeed(false,289,r.y+32,.88)+
  '<g transform="translate(434 '+(r.y+31)+') scale(1.42)">'+markNo+'</g>'
 )).join('');
 return G(ps,P+'tableGrp',head+body);
}

// Timeline for "line" state (sc35 go2): LARGE >=12 CSS px labels at 360px (font-size=21 SVG units!)
function lineView(ps){
 const axis='<path d="M32 166H528M514 154L528 166L514 178" stroke="#7d6e58" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
 const center=G(ps,P+'lineMid',
  '<circle cx="280" cy="148" r="56" fill="#fffaf0" stroke="#2ea054" stroke-width="3.6"/>'+
  miniSeed(true,280,152,1.28)
 );
 const left=G(ps,P+'lineLeft',
  '<rect x="14" y="78" width="198" height="142" rx="16" fill="#e6f5ec" stroke="#2ea054" stroke-width="2.8"/>'+
  '<text x="113" y="109" text-anchor="middle" font-size="21" font-weight="800" font-family="system-ui,sans-serif" fill="#186032">1 · 2 · 3</text>'+
  '<g transform="translate(52 162) scale(1.5)">'+iconFactor('water',true)+'</g>'+
  '<g transform="translate(113 162) scale(1.5)">'+iconFactor('air',true)+'</g>'+
  '<g transform="translate(174 162) scale(1.5)">'+iconFactor('warm',true)+'</g>'
 );
 const right=G(ps,P+'lineRight',
  '<rect x="348" y="78" width="198" height="142" rx="16" fill="#fff5de" stroke="#d99616" stroke-width="2.8"/>'+
  '<text x="447" y="109" text-anchor="middle" font-size="21" font-weight="800" font-family="system-ui,sans-serif" fill="#825305">+ later</text>'+
  '<g transform="translate(408 162) scale(1.55)">'+iconFactor('sun',true)+'</g>'+
  '<g transform="translate(484 162) scale(1.55)">'+iconFactor('fert',true)+'</g>'
 );
 return G(ps,P+'lineGrp',axis+center+left+right);
}

const STATES=['ready','result','missed','table','line'];
function pose(W,name){
 const m={};
 const put=(id,t,o=1)=>{m[id]={t,o}};
 const isReady=name==='ready',isRes=name==='result',isMiss=name==='missed',isTab=name==='table',isLine=name==='line';
 const showMain=isReady||isRes;
 const sprouted=isRes&&W.sprouts;

 put(P+'mainView',T(),showMain?1:0);
 put(P+'glow',T(),sprouted?1:0);
 // Anchored directly at local (0,0) inside translate(280,106) and translate(280,86)!
 put(P+'mainRoot',T({sy:sprouted?1:.01}),sprouted?1:0);
 put(P+'mainShoot',T({sx:sprouted?1:.01,sy:sprouted?1:.01}),sprouted?1:0);
 put(P+'mainSeed',T(),showMain?1:0);
 put(P+'resNo',T({sx:.6,sy:.6,ox:384,oy:96}),0);
 put(P+'resOk',T({sx:.6,sy:.6,ox:384,oy:96}),0);
 put(P+'clock',T(),isRes?1:0);
 put(P+'hand',T({r:isRes?360:0}),isRes?1:0);
 SW_KEYS.forEach(k=>{
  const on=W[k];
  put(P+'hi-'+k,'none',0);
  put(P+'track-'+k,'none',on?1:0);
  put(P+'knob-'+k,T({x:on?16:-16}),1);
  put(P+'icon-on-'+k,'none',on?1:0);
  put(P+'icon-off-'+k,'none',on?0:1);
 });

 put(P+'missedGrp','none',isMiss?1:0);
 for(let i=0;i<4;i++)put(P+'mcard'+i,T({y:isMiss?0:18}),isMiss?1:0);

 put(P+'tableGrp',T({y:isTab?0:-14}),isTab?1:0);
 for(let i=0;i<3;i++)put(P+'trow'+i,T({y:isTab?0:-24}),isTab?1:0);

 put(P+'lineGrp','none',isLine?1:0);
 put(P+'lineMid',T({sx:isLine?1:.3,sy:isLine?1:.3,ox:280,oy:148}),isLine?1:0);
 put(P+'lineLeft',T({x:isLine?0:-40}),isLine?1:0);
 put(P+'lineRight',T({x:isLine?0:40}),isLine?1:0);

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
function move(from,to,ms,build){
 return {from,to,ms,play:(L,s)=>{const W=switchesWorld(s),tr=track(L,ms,pose(W,from));build(W,tr,pose(W,to));return tr.out()}};
}

const states={};
STATES.forEach(n=>{states[n]=(L,s)=>apply(L,pose(switchesWorld(s),n))});

scene('seed-switches',{
 set:{water:true,air:true,warm:true,sun:false},
 things:['water'],
 draw:(L,s)=>{
  const W=switchesWorld(s),ps=pose(W,'ready');
  const full=defs(P)+'<rect width="560" height="300" fill="'+U(P,'gbg')+'"/>'+
   '<rect y="182" width="560" height="118" fill="'+U(P,'gboard')+'"/><line x1="0" y1="182" x2="560" y2="182" stroke="#c3a77d" stroke-width="2"/>'+
   mainView(W,ps,P)+missedView(ps)+tableView(ps)+lineView(ps);
  return L.full('<g stroke="none">'+full+'</g>')+
   L.piece('water','',[WATER_BTN.x,WATER_BTN.y,WATER_BTN.w,WATER_BTN.h],{tap:'The water switch',also:'disabled'});
 },
 states,
 moves:{
  // 1. Sequentially highlight & engage each switch one by one (without changing ready's neutral settings),
  //    sweep the clock, then grow root/shoot cleanly anchored at (280,106) and (280,86) ONLY if water+air+warm are ON.
  run:move('ready','result',4200,(W,tr)=>{
   SW_KEYS.forEach((k,i)=>{
    const t0=80+i*320,x=W[k]?16:-16;
    tr.go(P+'hi-'+k,t0,t0+120,{o:1});
    tr.go(P+'knob-'+k,t0,t0+140,{t:T({x:W[k]?x-10:x+10})});
    tr.go(P+'knob-'+k,t0+140,t0+280,{t:T({x})});
    tr.go(P+'track-'+k,t0,t0+240,{o:W[k]?1:0});
    tr.go(P+'hi-'+k,t0+240,t0+340,{o:0});
   });
   tr.go(P+'clock',1420,1720,{o:1});
   tr.go(P+'hand',1500,3400,{t:T({r:360}),o:1});
   if(W.sprouts){
    tr.go(P+'mainRoot',2050,2850,{t:T({sy:1}),o:1});
    tr.go(P+'mainShoot',2650,3650,{t:T({sx:1,sy:1}),o:1});
    tr.go(P+'glow',2750,3650,{o:1});
   }else{
    tr.go(P+'mainSeed',2550,2780,{t:T({x:-4})});
    tr.go(P+'mainSeed',2780,3010,{t:T({x:4})});
    tr.go(P+'mainSeed',3010,3240,{t:T({x:0})});
   }
  }),

  // 2. Begin a fresh controlled experiment only after the neutral picture:
  // all four factors on, then one at a time off, observe, and restore all on.
  // Knob, colored track and factor icon always reflect the same settled state.
  miss:move('ready','missed',7600,(W,tr)=>{
   const switchTo=(k,on,t0,t1)=>{
    tr.go(P+'knob-'+k,t0,t1,{t:T({x:on?16:-16})});
    tr.go(P+'track-'+k,t0,t1,{o:on?1:0});
    tr.go(P+'icon-on-'+k,t0,t1,{o:on?1:0});
    tr.go(P+'icon-off-'+k,t0,t1,{o:on?0:1});
   };
   // Keep ready truthful to the supplied settings. Once the movement starts,
   // reset the live experiment to a closed seed and a visible all-ON baseline.
   SW_KEYS.forEach(k=>{
    if(!W[k]){
     tr.go(P+'hi-'+k,0,120,{o:1});
     switchTo(k,true,0,230);
     tr.go(P+'hi-'+k,330,450,{o:0});
    }
   });
   const tests=[
    {k:'water',sprout:false,t0:650},
    {k:'air',sprout:false,t0:2100},
    {k:'warm',sprout:false,t0:3550},
    {k:'sun',sprout:true,t0:5000}
   ];
   tests.forEach(({k,sprout,t0})=>{
    tr.go(P+'hi-'+k,t0,t0+120,{o:1});
    switchTo(k,false,t0,t0+220);
    if(sprout){
     // Without sunlight, the seed still sprouts. Keep both physical anchors.
     tr.go(P+'mainRoot',t0+300,t0+760,{t:T({sy:1}),o:1});
     tr.go(P+'mainShoot',t0+480,t0+980,{t:T({sx:1,sy:1}),o:1});
     tr.go(P+'glow',t0+500,t0+960,{o:1});
     tr.go(P+'resOk',t0+520,t0+720,{t:T({ox:384,oy:96}),o:1});
     tr.go(P+'resOk',t0+1040,t0+1160,{t:T({sx:.6,sy:.6,ox:384,oy:96}),o:0});
    }else{
     tr.go(P+'mainSeed',t0+340,t0+500,{t:T({x:-4})});
     tr.go(P+'mainSeed',t0+500,t0+660,{t:T({x:4})});
     tr.go(P+'mainSeed',t0+660,t0+800,{t:T({x:0})});
     tr.go(P+'resNo',t0+380,t0+560,{t:T({ox:384,oy:96}),o:1});
     tr.go(P+'resNo',t0+940,t0+1060,{t:T({sx:.6,sy:.6,ox:384,oy:96}),o:0});
    }
    // Finish showing the result before restoring the tested factor.
    // Sun is restored to ON too, not the original input setting.
    const restoreStart=t0+(sprout?1170:1080),restoreEnd=t0+(sprout?1370:1250);
    switchTo(k,true,restoreStart,restoreEnd);
    tr.go(P+'hi-'+k,restoreStart,restoreEnd,{o:0});
   });
   // Leave all four factors on together, then show the same four-result summary.
   tr.go(P+'mainView',6650,7040,{o:0});
   tr.go(P+'missedGrp',6750,7150,{o:1});
   [0,1,2,3].forEach(i=>{
    const a=6750+i*140;
    tr.go(P+'mcard'+i,a,a+420,{t:T({y:0}),o:1});
   });
  }),

  // 3. Drop the three necessary-factor test rows into the table one by one.
  table:move('ready','table',4800,(W,tr)=>{
   tr.go(P+'mainView',0,380,{o:0});
   tr.go(P+'tableGrp',300,750,{t:T(),o:1});
   [0,1,2].forEach(i=>{
    const a=950+i*1050;
    tr.go(P+'trow'+i,a,a+580,{t:T(),o:1});
   });
  }),

  // 4. Sort the factors left (before sprout: water, air, warm) and right (after sprout: sun, fertilizer).
  line:move('ready','line',4200,(W,tr)=>{
   tr.go(P+'mainView',0,380,{o:0});
   tr.go(P+'lineGrp',200,550,{o:1});
   tr.go(P+'lineMid',350,950,{t:T({ox:280,oy:148}),o:1});
   tr.go(P+'lineLeft',1150,2050,{t:T({x:0}),o:1});
   tr.go(P+'lineRight',2250,3150,{t:T({x:0}),o:1});
  })
 },
 cover:s=>{
  const W=switchesWorld(s),ps=pose(W,'ready'),p=P+'c-';
  const full=defs(p)+'<rect width="560" height="300" fill="'+U(p,'gbg')+'"/>'+
   '<rect y="182" width="560" height="118" fill="'+U(p,'gboard')+'"/>'+
   mainView(W,ps,p);
  return '<svg viewBox="0 0 560 300" stroke="none" aria-hidden="true">'+full.replace(/id="seed-switches-(?!c-)/g,'data-was="')+'</svg>';
 }
});
