// bean: a large bean seed in a garden bed cut open, and the young plant that comes out of it.
// The contract is in handoff/scene-contracts/scenes.md. The scene knows no lesson and no right answer.
// What it shows: the coat, the two halves (cotyledons) full of starch, and the tiny plant (embryo) between them.
// The tiny plant is the young plant at a small size: the same root, stem and leaves grow out of it, so nothing new appears.
// Every state is built from one pose, so Again, a jump into a step and reduced motion all land on the same picture.
const P='bean-';
const f2=v=>Math.round(v*100)/100;
// The engine plays every movement with cubic-bezier(.4,0,.3,1) over its whole length. A key meant for time t gets the offset
// that this easing reaches at t, so the keys of different pieces and the cues stay together at their real times.
const ease=u=>{if(u<=0)return 0;if(u>=1)return 1;let a=0,b=1,t=.5;for(let i=0;i<28;i++){t=(a+b)/2;const x=3*(1-t)*(1-t)*t*.4+3*(1-t)*t*t*.3+t*t*t;if(x<u)a=t;else b=t}return 3*(1-t)*t*t+t*t*t};
// One transform of the same shape everywhere, so every pair of poses can be blended.
const T=({x=0,y=0,r=0,sx=1,sy=1,ox=0,oy=0}={})=>'translate('+f2(x+ox)+'px,'+f2(y+oy)+'px) rotate('+f2(r)+'deg) scale('+f2(sx)+','+f2(sy)+') translate('+f2(-ox)+'px,'+f2(-oy)+'px)';

// ---------- Where things are, in the 560 by 300 picture
const GROUND=186;                     // the top of the soil
const BC={x:280,y:142};               // the middle of the whole bean
const HL={x:213,ox:279},HR={x:347,ox:281},HY=GROUND-2;   // the two halves, and the hinge each one turns on (it stands on the soil)
const RB=158,RL=128,SB=126,SL=96;     // root: base and full length (down). Stem: base and full length (up)
const COAT={x:172,y:195,r:-6};        // where the coat lies once it is off
const GLASS={x:87,y:130,s:.38};       // the bean in the glass of water
const TIP={x:512,y:136};              // the drop hanging at the tip of the dropper, at rest
const SIDE=[[30,-1],[44,1],[62,-1],[78,1],[94,-1],[108,1]];   // side roots: distance from the root's base, and side
// Sizes of the plant: the tiny plant inside the seed, the young plant, the bigger plant.
const SIZE={
 tiny:{root:.22,stem:.26,l1:{y:SB-SL*.26,s:.58,a:76,lx:.62,ly:.5,g:0},l2:{y:SB-SL*.26,s:.01},side:0},
 young:{root:.62,stem:.62,l1:{y:SB-SL*.62,s:.9,a:68,lx:.74,ly:.58,g:0},l2:{y:SB-SL*.62,s:.01},side:3},
 bigger:{root:1,stem:1,l1:{y:62,s:1,a:10,lx:1,ly:1,g:1},l2:{y:SB-SL+1,s:.66},side:6}
};
// The soaked bean is swollen a little and still lies on the soil.
const SOAKED=T({y:(HY-BC.y)*(1-1.08),sx:1.08,sy:1.08,ox:BC.x,oy:BC.y});

// ---------- What the settings mean
const world=s=>({embryo:s.embryo!==false&&s.embryo!=='false',food:s.on==='food'});

// ---------- One pose for each state. Keys are element ids.
function pose(W,name){
 const m={},put=(id,t,o=1)=>{m[id]={t,o}};
 const opened=['split','starch','young','bigger'].includes(name),bean=!W.food;
 const size=W.embryo?(name==='young'?SIZE.young:name==='bigger'?SIZE.bigger:SIZE.tiny):SIZE.tiny;
 const plant=bean&&opened&&W.embryo;
 // sky, night and the calendar
 put(P+'nightsky','none',0);put(P+'sun','none',1);put(P+'moon','none',0);put(P+'night','none',0);
 put(P+'calpage',T(),0);
 // the whole bean: the kernel with its coat
 put(P+'pk',name==='soaked'?SOAKED:opened?T({sx:.22,ox:BC.x,oy:BC.y}):T(),bean&&!opened?1:0);
 put(P+'coatOn',T(),name==='closed'?1:0);put(P+'wrinkle','none',0);
 put(P+'coatOff',T(COAT),bean&&name!=='closed'?1:0);
 // the two halves
 const shrink=name==='bigger'&&W.embryo?.55:1;
 put(P+'halfL',opened?T({sx:shrink,sy:shrink,ox:HL.ox,oy:HY}):T({sx:.11,ox:HL.ox,oy:HY}),bean&&opened?1:0);
 put(P+'halfR',opened?T({sx:shrink,sy:shrink,ox:HR.ox,oy:HY}):T({sx:.11,ox:HR.ox,oy:HY}),bean&&opened?1:0);
 ['L','R'].forEach(k=>{put(P+'dark'+k,'none',name==='starch'?1:0);put(P+'lit'+k,'none',0);put(P+'shriv'+k,'none',shrink<1?1:0)});
 // the plant
 put(P+'eglow','none',name==='split'&&plant?1:0);
 put(P+'root',T({sy:size.root,ox:BC.x,oy:RB}),plant?1:0);put(P+'stem',T({sy:size.stem,ox:BC.x,oy:SB}),plant?1:0);
 put(P+'axis','none',plant?1:0);
 put(P+'leaf1',T({x:BC.x,y:size.l1.y,sx:size.l1.s,sy:size.l1.s}),plant?1:0);
 // the leaves stay pale folded buds until the plant is bigger; only then they unfold and turn green
 put(P+'l1L',T({r:size.l1.a,sx:size.l1.lx,sy:size.l1.ly}),1);
 put(P+'l1R',T({r:-size.l1.a,sx:size.l1.lx,sy:size.l1.ly}),1);
 put(P+'l1gL','none',size.l1.g);put(P+'l1gR','none',size.l1.g);put(P+'l1gC','none',size.l1.g);
 put(P+'leaf2',T({x:BC.x,y:size.l2.y,sx:size.l2.s,sy:size.l2.s}),plant&&size.l2.s>.1?1:0);
 SIDE.forEach(([d,side],i)=>{const on=plant&&i<size.side;put(P+'sr'+i,T({x:BC.x,y:RB+d,sx:on?1:.01,sy:on?1:.01}),on?1:0)});
 // the piece of food, if the iodine goes on food
 put(P+'food','none',W.food?1:0);put(P+'fdark','none',W.food&&name==='starch'?1:0);put(P+'flit','none',0);
 // the dropper and its drops
 put(P+'dropper',T());
 put(P+'dropA',T(TIP),['closed','soaked','split'].includes(name)?1:0);put(P+'dropB',T({...TIP,sx:.01,sy:.01}),0);
 return {m};
}
function apply(L,ps){
 for(const [id,v] of Object.entries(ps.m)){const e=L.one('#'+id);if(e){e.style.transform=v.t;e.style.opacity=v.o}}
}

// ---------- A movement is a list of keys for each piece, laid end to end, from the pose before to the pose after.
// Each list runs over the whole movement and holds its last value to the end, so no piece is let go early.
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
// n days and nights pass between d0 and d1. The calendar turns one page at the end of each night. Its pages carry no
// numbers: the books say only "overnight" and "a few days", so the scene shows time passing without counting it.
function days(tr,d0,d1,n){
 const c=(d1-d0)/n;
 for(let i=0;i<n;i++){
  const a=d0+i*c;
  tr.go(P+'night',a,a+.32*c,{o:.5});tr.go(P+'night',a+.55*c,a+.85*c,{o:0});
  tr.go(P+'nightsky',a,a+.3*c,{o:1});tr.go(P+'nightsky',a+.55*c,a+.85*c,{o:0});
  tr.go(P+'sun',a,a+.25*c,{o:0});tr.go(P+'sun',a+.58*c,a+.85*c,{o:1});
  tr.go(P+'moon',a+.1*c,a+.3*c,{o:1});tr.go(P+'moon',a+.52*c,a+.72*c,{o:0});
  const f=a+.66*c;tr.go(P+'calpage',f,f+1,{o:1,t:T()});tr.go(P+'calpage',f+1,f+300,{o:0,t:T({y:24,r:-22,ox:22})});tr.go(P+'calpage',f+300,f+301,{t:T()});
 }
}
// The plant grows from one size to another between t0 and t1. Side roots come out one after another as the root reaches them.
function grow(tr,from,to,t0,t1){
 const len=t1-t0;
 tr.go(P+'root',t0,t1,{t:T({sy:to.root,ox:BC.x,oy:RB})});
 tr.go(P+'stem',t0+len*.08,t1,{t:T({sy:to.stem,ox:BC.x,oy:SB})});
 tr.go(P+'leaf1',t0+len*.08,t1,{t:T({x:BC.x,y:to.l1.y,sx:to.l1.s,sy:to.l1.s})});
 tr.go(P+'l1L',t0+len*.12,t1,{t:T({r:to.l1.a,sx:to.l1.lx,sy:to.l1.ly})});
 tr.go(P+'l1R',t0+len*.12,t1,{t:T({r:-to.l1.a,sx:to.l1.lx,sy:to.l1.ly})});
 if(to.l1.g>from.l1.g)[P+'l1gL',P+'l1gR',P+'l1gC'].forEach(id=>tr.go(id,t0+len*.25,t0+len*.9,{o:to.l1.g}));
 if(to.l2.s>.1){tr.go(P+'leaf2',t0+len*.22,t0+len*.34,{o:1});tr.go(P+'leaf2',t0+len*.22,t1,{t:T({x:BC.x,y:to.l2.y,sx:to.l2.s,sy:to.l2.s})})}
 for(let i=from.side;i<to.side;i++){
  // a side root comes out when the tip of the root has passed it
  const need=(SIDE[i][0]+10)/RL,u=Math.min(.92,Math.max(.05,(need-from.root)/(to.root-from.root))),a=t0+len*u;
  tr.go(P+'sr'+i,a,a+40,{o:1});tr.go(P+'sr'+i,a+40,Math.min(t1,a+len*.3),{t:T({x:BC.x,y:RB+SIDE[i][0]})});
 }
}
// The coat comes off and lies down on the soil. Then the bean turns on its edge, and its two halves open like a book.
function openUp(W,tr,a,b){
 const d=b-a,t=x=>a+d*x;
 tr.go(P+'coatOn',t(0),t(.12),{t:T({y:-6,r:-4})});
 tr.go(P+'coatOn',t(.12),t(.4),{t:T({x:COAT.x-BC.x,y:COAT.y-BC.y,r:-14,sx:.46,sy:.24})});
 tr.go(P+'coatOn',t(.38),t(.46),{o:0});tr.go(P+'coatOff',t(.38),t(.46),{o:1});
 tr.go(P+'pk',t(.48),t(.64),{t:T({sx:.22,ox:BC.x,oy:BC.y})});
 tr.go(P+'pk',t(.64),t(.66),{o:0});tr.go(P+'halfL',t(.64),t(.66),{o:1});tr.go(P+'halfR',t(.64),t(.66),{o:1});
 tr.go(P+'halfL',t(.66),t(.94),{t:T({ox:HL.ox,oy:HY})});tr.go(P+'halfR',t(.66),t(.94),{t:T({ox:HR.ox,oy:HY})});
 if(W.embryo)[P+'root',P+'axis',P+'stem',P+'leaf1'].forEach(id=>tr.go(id,t(.76),t(.96),{o:1}));
}

// ---------- Pictures
const lg=(id,stops,a='x1="0" y1="0" x2="0" y2="1"')=>'<linearGradient id="'+P+id+'" '+a+'>'+stops.map(([o,c,op=1])=>'<stop offset="'+o+'%" stop-color="'+c+'" stop-opacity="'+op+'"/>').join('')+'</linearGradient>';
const rg=(id,stops)=>'<radialGradient id="'+P+id+'">'+stops.map(([o,c,op=1])=>'<stop offset="'+o+'%" stop-color="'+c+'" stop-opacity="'+op+'"/>').join('')+'</radialGradient>';
const U=id=>'url(#'+P+id+')';
const defs='<defs>'+lg('sky',[[0,'#79c3f0'],[100,'#e6f6ff']])+lg('nsky',[[0,'#0d1736'],[100,'#2b3d6e']])+lg('soil',[[0,'#8a5c3b'],[100,'#4e3020']])+
 lg('wood',[[0,'#d59c62'],[100,'#9c6337']])+lg('glass',[[0,'#ffffff',.55],[20,'#d8f1fb',.14],[70,'#e8f7fc',.06],[100,'#ffffff',.5]],'x1="0" y1="0" x2="1" y2="0"')+
 lg('water',[[0,'#9adcf2',.5],[100,'#2f8fc4',.62]])+lg('amber',[[0,'#7a3b12'],[45,'#b8662a'],[100,'#6a300e']],'x1="0" y1="0" x2="1" y2="0"')+
 lg('coat',[[0,'#b4653a'],[100,'#7f3d20']])+lg('kern',[[0,'#f4ebbd'],[100,'#d8c98a']])+lg('face',[[0,'#fbf3cf'],[100,'#e9dca2']])+
 lg('axisg',[[0,'#4f9a35'],[14,'#4f9a35'],[42,'#82b658'],[74,'#d9e0b2'],[100,'#f6eed6']])+lg('axisS',[[0,'#4f9a35',0],[18,'#4f9a35',.2],[55,'#8fa462',.9],[100,'#bda97a',1]])+lg('foodg',[[0,'#fbf6e8'],[100,'#e8dcc0']])+lg('ink',[[0,'#2a2f58'],[100,'#141632']])+
 rg('glow',[[0,'#fff6b8',1],[45,'#ffe066',.75],[100,'#ffe066',0]])+rg('sunglow',[[0,'#fff3b0',.95],[100,'#fff3b0',0]])+rg('shadow',[[0,'#3a2412',.32],[100,'#3a2412',0]])+'</defs>';
const G=(ps,id,inner,extra='')=>{const v=ps.m[id]||{};return '<g id="'+id+'" style="transform-origin:0 0;transform:'+(v.t||'none')+';opacity:'+(v.o??1)+'"'+extra+'>'+inner+'</g>'};
// The outline of a bean seen from its broad side: 134 by 90, its middle at 0,0, the dent with the scar on top.
const KID='M-63 4C-66 -24 -44 -44 -16 -42C-6 -41 0 -36 6 -36C16 -36 28 -44 44 -42C60 -40 68 -22 65 2C62 30 36 46 2 44C-32 46 -60 32 -63 4Z';
function garden(ps){
 const o=[];
 o.push('<rect width="560" height="'+GROUND+'" fill="'+U('sky')+'"/>',G(ps,P+'nightsky','<rect width="560" height="'+GROUND+'" fill="'+U('nsky')+'"/><circle cx="210" cy="30" r="1.3" fill="#fff"/><circle cx="390" cy="22" r="1.1" fill="#fff"/><circle cx="330" cy="58" r="1" fill="#fff"/><circle cx="430" cy="44" r="1.2" fill="#fff"/>'),
  G(ps,P+'sun','<circle cx="152" cy="34" r="22" fill="'+U('sunglow')+'"/><circle cx="152" cy="34" r="12" fill="#ffd54a"/>'),
  G(ps,P+'moon','<path d="M158 20a14 14 0 1 0 6 26a11 11 0 1 1 -6 -26Z" fill="#f2f0d8"/>'),
  '<path d="M0 160Q90 136 190 152T380 146T560 150V'+GROUND+'H0Z" fill="#a7cf92"/><path d="M0 174Q140 160 280 172T560 168V'+GROUND+'H0Z" fill="#87b773"/>',
  // the bed is cut open in front, so the soil and what grows in it can be seen
  '<rect y="'+GROUND+'" width="560" height="'+(300-GROUND)+'" fill="'+U('soil')+'"/><path d="M0 '+GROUND+'Q140 '+(GROUND-4)+' 280 '+GROUND+'T560 '+(GROUND-1)+'" stroke="#5f8f4a" stroke-width="5" fill="none"/>'+
  [[24,226,5],[70,262,4],[132,240,6],[196,284,4],[372,234,5],[420,276,6],[486,246,4],[538,282,5],[240,212,3],[330,262,4]].map(([x,y,r])=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+r+'" ry="'+f2(r*.6)+'" fill="#6e4730" opacity=".75"/>').join('')+
  '<path d="M0 '+(GROUND+3)+'H560" stroke="#3a2416" stroke-width="1" opacity=".35"/>');
 return o.join('');
}
function crate(x,w){
 return '<ellipse cx="'+(x+w/2)+'" cy="'+(GROUND+1)+'" rx="'+(w/2+6)+'" ry="4" fill="'+U('shadow')+'"/><rect x="'+x+'" y="152" width="'+w+'" height="'+(GROUND-152)+'" rx="2" fill="'+U('wood')+'" stroke="#6f4423" stroke-width="1.4"/>'+
  '<path d="M'+(x+2)+' 164H'+(x+w-2)+'M'+(x+2)+' 176H'+(x+w-2)+'" stroke="#8a5530" stroke-width="1.2"/><path d="M'+x+' 152.8H'+(x+w)+'" stroke="#f0c697" stroke-width="1.2"/>';
}
// The glass of water stands on a crate at the left. Its back and water are drawn behind the bean, its front over it.
const glassBack='<path d="M46 70L50 150Q75 154 100 150L104 70Z" fill="#eaf7fc" fill-opacity=".35"/><path d="M47.5 88L50.6 150Q75 153.5 99.4 150L102.5 88Z" fill="'+U('water')+'"/><ellipse cx="75" cy="88" rx="27.5" ry="2.6" fill="#d9f3fb" fill-opacity=".9" stroke="#86c8e2" stroke-width=".8"/>';
const glassFront='<path d="M47.5 88L50.6 150Q75 153.5 99.4 150L102.5 88Z" fill="#6cc0e4" fill-opacity=".16"/><path d="M46 70L50 150Q75 154 100 150L104 70" fill="'+U('glass')+'" stroke="#9fc3d2" stroke-width="1.8"/>'+
 '<ellipse cx="75" cy="70" rx="29" ry="3.6" fill="none" stroke="#b9dce8" stroke-width="2"/><path d="M52 78L55 144M98 80L95 142" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" opacity=".6"/>';
// The iodine: a brown bottle with its cap on, and the dropper in a small wooden holder beside it.
const bottle='<ellipse cx="470" cy="152" rx="20" ry="3" fill="#3a2412" opacity=".25"/><path d="M452 112Q452 104 462 102V94H478V102Q488 104 488 112V148Q488 152 484 152H456Q452 152 452 148Z" fill="'+U('amber')+'" stroke="#4a1f08" stroke-width="1.2"/>'+
 '<rect x="460" y="86" width="20" height="10" rx="2" fill="#2b2b2b"/><rect x="457" y="118" width="26" height="22" rx="2" fill="#f6efe0" opacity=".92"/><path d="M462 124H478M462 129H474M462 134H476" stroke="#b9a98a" stroke-width="1.4"/><path d="M456 108V146" stroke="#e7a56e" stroke-width="2" stroke-linecap="round" opacity=".55"/>'+
 '<rect x="528" y="96" width="5" height="56" fill="#8c5a33"/><rect x="520" y="150" width="20" height="3" fill="#8c5a33"/><path d="M528 101H517" stroke="#8c5a33" stroke-width="3"/><path d="M516 97V105" stroke="#5c3a20" stroke-width="2"/>';
const dropperArt='<ellipse cx="512" cy="70" rx="8.5" ry="11" fill="#b23a2b" stroke="#6e1e14" stroke-width="1.2"/><path d="M507 64Q509 60 512 60" stroke="#e98a7a" stroke-width="1.6" fill="none"/><rect x="506" y="80" width="12" height="5" rx="1.5" fill="#6e1e14"/>'+
 '<path d="M509 85H515L514.4 124L512.6 131H511.4L509.6 124Z" fill="#e6f5fb" fill-opacity=".75" stroke="#8fb3c2" stroke-width="1"/><path d="M509.9 108H514.1L513.8 124L512.4 130H511.6L510.2 124Z" fill="#a4561a"/>';
const dropArt='<path d="M0 -6.5C3 -2.4 5 .6 5 3A5 5 0 0 1 -5 3C-5 .6 -3 -2.4 0 -6.5Z" fill="#a4561a" stroke="#5e2a08" stroke-width=".9"/><ellipse cx="-1.6" cy="2" rx="1.2" ry="1.8" fill="#f0b27a" opacity=".8"/>';
// A bean with its coat on, the bean without its coat, and the crumpled coat.
const coatArt='<path d="'+KID+'" fill="'+U('coat')+'" stroke="#5a2a14" stroke-width="2"/><path d="M-44 -18Q-20 -32 6 -26" stroke="#d48a5d" stroke-width="3" fill="none" stroke-linecap="round" opacity=".6"/>'+
 [[-30,12],[-8,24],[22,14],[40,-12],[-46,-4],[8,-8],[34,26]].map(([x,y])=>'<ellipse cx="'+x+'" cy="'+y+'" rx="3.4" ry="2" fill="#5f2c15" opacity=".45"/>').join('')+
 '<ellipse cx="5" cy="-34" rx="11" ry="3.6" fill="#f1e2c0" stroke="#4a2410" stroke-width="1.4"/><path d="M-4 -34H14" stroke="#4a2410" stroke-width="1"/>';
const wrinkleArt='<path d="M-44 -4Q-36 4 -28 -4T-12 -4M-20 20Q-12 28 -4 20T12 20M16 -14Q24 -6 32 -14T48 -14M-40 22Q-34 30 -28 22" stroke="#4a210f" stroke-width="2.2" fill="none" stroke-linecap="round"/>';
const kernelArt='<path d="'+KID+'" fill="'+U('kern')+'" stroke="#a79a5e" stroke-width="2"/><path d="M-40 -14Q-18 -30 6 -24" stroke="#ffffff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".5"/><path d="M4 -34Q2 4 6 42" stroke="#bcae6e" stroke-width="1.6" fill="none" opacity=".8"/>';
const coatOffArt='<path d="M-30 4Q-26 -6 -12 -4Q-4 -9 6 -4Q16 -10 26 -4Q34 -2 32 4Q14 9 -2 6Q-18 9 -30 4Z" fill="'+U('coat')+'" stroke="#5a2a14" stroke-width="1.4"/><path d="M-22 1Q-14 -3 -6 1M4 0Q12 -4 20 0" stroke="#d48a5d" stroke-width="1.4" fill="none" opacity=".7"/>'+
 '<path d="M-12 7Q-4 3 6 7" stroke="#f1e2c0" stroke-width="2" fill="none"/>';
// One half (cotyledon), its flat inner face to the front. mirror is -1 for the left half.
function halfArt(ps,k,cx,mirror,W){
 const tr='translate('+cx+' '+BC.y+') scale('+mirror+',1)';
 // where the tiny plant sat: with no tiny plant (eaten by a worm) a small dark hollow stays at the hinge
 const hollow=W.embryo?'':'<path d="M-66 -16Q-58 -18 -54 -6Q-52 6 -56 14Q-60 18 -66 16Z" fill="#7d6236" stroke="#5a4222" stroke-width="1"/><circle cx="-56" cy="22" r="1.6" fill="#8d7444"/><circle cx="-52" cy="-20" r="1.2" fill="#8d7444"/>';
 return '<g transform="'+tr+'">'+G(ps,P+'lit'+k,'<path d="'+KID+'" fill="none" stroke="#ffd93a" stroke-width="11" stroke-linejoin="round" opacity=".85"/>')+
  '<path d="'+KID+'" fill="'+U('face')+'" stroke="#b7a25c" stroke-width="2.2"/>'+
  '<path d="M-58 0Q-20 -10 30 -18M-56 8Q-10 6 40 18M-40 -24Q-4 -26 30 -34" stroke="#e2cf8b" stroke-width="1.4" fill="none"/><path d="M-50 -14Q-20 -30 10 -28" stroke="#ffffff" stroke-width="3.6" fill="none" stroke-linecap="round" opacity=".55"/>'+hollow+
  G(ps,P+'dark'+k,'<path d="'+KID+'" fill="'+U('ink')+'" stroke="#0e1026" stroke-width="2.2"/>'+[[-30,-10,9],[10,14,11],[30,-20,7],[-6,-26,6],[-40,20,6]].map(([x,y,r])=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+r+'" ry="'+f2(r*.6)+'" fill="#3b4277" opacity=".6"/>').join('')+'<path d="M-50 -14Q-20 -30 10 -28" stroke="#8d96d6" stroke-width="3" fill="none" stroke-linecap="round" opacity=".35"/>'+hollow.replace(/#7d6236/,'#0b0c1e'))+
  G(ps,P+'shriv'+k,'<path d="'+KID+'" fill="#b8a25a" fill-opacity=".38"/><path d="M-50 -6Q-40 2 -30 -6T-10 -6T10 -6M-40 16Q-30 24 -20 16T0 16T20 16M0 -24Q10 -16 20 -24T40 -24" stroke="#8a7640" stroke-width="2" fill="none"/>')+'</g>';
}
const rootArt='<path d="M'+(BC.x-4)+' '+RB+'C'+(BC.x-3.4)+' '+(RB+44)+' '+(BC.x-2)+' '+(RB+96)+' '+BC.x+' '+(RB+RL)+'C'+(BC.x+2)+' '+(RB+96)+' '+(BC.x+3.4)+' '+(RB+44)+' '+(BC.x+4)+' '+RB+'Z" fill="#f6eed6"/>'+
 '<path d="M'+(BC.x-4)+' '+RB+'C'+(BC.x-3.4)+' '+(RB+44)+' '+(BC.x-2)+' '+(RB+96)+' '+BC.x+' '+(RB+RL)+'C'+(BC.x+2)+' '+(RB+96)+' '+(BC.x+3.4)+' '+(RB+44)+' '+(BC.x+4)+' '+RB+'" fill="none" stroke="#bda97a" stroke-width="1.1"/>'+
 '<path d="M'+BC.x+' '+(RB+4)+'V'+(RB+RL-14)+'" stroke="#e2d3ab" stroke-width="1" opacity=".8"/>';
const axisArt='<path d="M'+(BC.x-2.5)+' '+(SB-4)+'C'+(BC.x-2.6)+' '+(SB+10)+' '+(BC.x-3.8)+' '+(RB-10)+' '+(BC.x-4)+' '+(RB+3)+'H'+(BC.x+4)+'C'+(BC.x+3.8)+' '+(RB-10)+' '+(BC.x+2.6)+' '+(SB+10)+' '+(BC.x+2.5)+' '+(SB-4)+'Z" fill="'+U('axisg')+'"/>'+
 '<path d="M'+(BC.x-2.5)+' '+(SB-4)+'C'+(BC.x-2.6)+' '+(SB+10)+' '+(BC.x-3.8)+' '+(RB-10)+' '+(BC.x-4)+' '+(RB+3)+'M'+(BC.x+2.5)+' '+(SB-4)+'C'+(BC.x+2.6)+' '+(SB+10)+' '+(BC.x+3.8)+' '+(RB-10)+' '+(BC.x+4)+' '+(RB+3)+'" fill="none" stroke="'+U('axisS')+'" stroke-width="1"/>'+
 '<path d="M'+(BC.x-1)+' '+(SB-3)+'Q'+BC.x+' '+(SB+14)+' '+BC.x+' '+(RB+4)+'" stroke="#dfecc4" stroke-width="1.1" fill="none" opacity=".65"/>';
const sideArt=side=>'<path d="M0 0Q'+(side*9)+' 2 '+(side*19)+' 11" stroke="#f6eed6" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M0 0Q'+(side*9)+' 2 '+(side*19)+' 11" stroke="#bda97a" stroke-width=".6" fill="none" stroke-dasharray="3 3"/>';
const stemArt='<path d="M'+BC.x+' '+(SB+2)+'C'+BC.x+' '+(SB-30)+' '+(BC.x+1.5)+' '+(SB-66)+' '+BC.x+' '+(SB-SL)+'" stroke="#4f9a35" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M'+(BC.x-1)+' '+SB+'C'+(BC.x-1)+' '+(SB-30)+' '+(BC.x+.5)+' '+(SB-66)+' '+(BC.x-1)+' '+(SB-SL+4)+'" stroke="#9fdc7a" stroke-width="1.4" fill="none" opacity=".7"/>';
const leafBud='<path d="M0 1C-6 -5 -9 -16 -3 -25C-1 -17 -.5 -6 0 1Z" fill="#e4ecb2" stroke="#9aae5c" stroke-width="1.1"/><path d="M0 1C6 -5 9 -16 3 -25C1 -17 .5 -6 0 1Z" fill="#d6e39a" stroke="#9aae5c" stroke-width="1.1"/><circle r="2.2" fill="#b9cf7a"/>';
const leafShape=d=>'<path d="M0 0C'+(d*10)+' -9 '+(d*26)+' -10 '+(d*36)+' 0C'+(d*26)+' 10 '+(d*10)+' 9 0 0Z"';
const leafHalf=(ps,d,cPale,cGreen)=>leafShape(d)+' fill="'+cPale+'" stroke="#9aae5c" stroke-width="1.1"/><path d="M'+(d*2)+' 0Q'+(d*18)+' -1 '+(d*30)+' 0" stroke="#9aae5c" stroke-width=".9" fill="none"/>'+
 G(ps,P+'l1g'+(d<0?'L':'R'),leafShape(d)+' fill="'+cGreen+'" stroke="#3a7a26" stroke-width="1.1"/><path d="M'+(d*2)+' 0Q'+(d*18)+' -1 '+(d*30)+' 0" stroke="#3a7a26" stroke-width=".9" fill="none"/>');
const leaf1Art=ps=>G(ps,P+'l1L',leafHalf(ps,-1,'#e4ecb2','#7ccb4f'))+G(ps,P+'l1R',leafHalf(ps,1,'#d6e39a','#8bd75c'))+'<circle r="2.2" fill="#b9cf7a"/>'+G(ps,P+'l1gC','<circle r="2.4" fill="#5aa83d"/>');
// A plain piece of food on a plate: no name, no shape of anything known.
const foodArt=ps=>'<ellipse cx="280" cy="'+(GROUND-2)+'" rx="96" ry="10" fill="'+U('shadow')+'"/><ellipse cx="280" cy="'+(GROUND-6)+'" rx="92" ry="11" fill="#f4f6f7" stroke="#a9b3b9" stroke-width="1.4"/><ellipse cx="280" cy="'+(GROUND-7)+'" rx="70" ry="7" fill="none" stroke="#d6dde1" stroke-width="1.2"/>'+
 G(ps,P+'flit','<rect x="203" y="104" width="154" height="76" rx="26" fill="none" stroke="#ffd93a" stroke-width="11" opacity=".85"/>')+
 '<rect x="206" y="107" width="148" height="70" rx="24" fill="'+U('foodg')+'" stroke="#bfae86" stroke-width="2"/><path d="M222 120Q260 112 300 118" stroke="#ffffff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".7"/>'+
 [[236,140],[262,156],[300,136],[322,158],[338,126],[252,128]].map(([x,y])=>'<ellipse cx="'+x+'" cy="'+y+'" rx="3" ry="2" fill="#d8c9a6"/>').join('')+
 G(ps,P+'fdark','<rect x="206" y="107" width="148" height="70" rx="24" fill="'+U('ink')+'" stroke="#0e1026" stroke-width="2"/>'+[[236,140,10],[290,128,12],[326,156,9]].map(([x,y,r])=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+r+'" ry="'+f2(r*.6)+'" fill="#3b4277" opacity=".6"/>').join(''));
function calendar(ps){
 return '<g transform="translate(6 10)"><rect x="2" y="3" width="44" height="54" rx="4" fill="#3a2412" opacity=".22"/><rect width="44" height="54" rx="4" fill="#ffffff" stroke="#b7a68c" stroke-width="1.4"/><rect width="44" height="12" rx="4" fill="#cc4a35"/><path d="M11 -3V6M33 -3V6" stroke="#5b3b2d" stroke-width="2.6" stroke-linecap="round"/>'+
  '<path d="M9 24H35M9 32H35M9 40H35M9 48H27" stroke="#c9c2b3" stroke-width="2" stroke-linecap="round"/>'+
  '<g transform="translate(0 12)">'+G(ps,P+'calpage','<rect width="44" height="42" rx="3" fill="#fbfaf5" stroke="#cfc4b2"/><path d="M9 12H35M9 20H35M9 28H35M9 36H27" stroke="#c9c2b3" stroke-width="2" stroke-linecap="round"/>')+'</g></g>';
}
function scenery(W,ps){
 const plant=G(ps,P+'root',rootArt)+SIDE.map(([d,side],i)=>G(ps,P+'sr'+i,sideArt(side))).join('')+G(ps,P+'stem',stemArt)+G(ps,P+'axis',axisArt)+G(ps,P+'leaf2',leafBud)+G(ps,P+'leaf1',leaf1Art(ps));
 return defs+garden(ps)+crate(40,94)+crate(440,100)+bottle+'<g transform="translate(12 0)">'+glassBack+'</g>'+
  G(ps,P+'coatOff','<ellipse cy="4" rx="34" ry="4" fill="'+U('shadow')+'"/>'+coatOffArt)+
  '<ellipse cx="'+BC.x+'" cy="'+(GROUND+1)+'" rx="150" ry="6" fill="'+U('shadow')+'" opacity="'+(W.food?0:.8)+'"/>'+
  G(ps,P+'pk','<g transform="translate('+BC.x+' '+BC.y+')">'+kernelArt+G(ps,P+'coatOn',coatArt+G(ps,P+'wrinkle',wrinkleArt))+'</g>')+
  G(ps,P+'food',foodArt(ps))+
  G(ps,P+'halfL',halfArt(ps,'L',HL.x,-1,W))+G(ps,P+'halfR',halfArt(ps,'R',HR.x,1,W))+
  G(ps,P+'eglow','<ellipse cx="'+BC.x+'" cy="'+(SB+14)+'" rx="30" ry="40" fill="'+U('glow')+'"/>')+plant+
  '<g transform="translate(12 0)">'+glassFront+'</g>'+G(ps,P+'dropper',dropperArt)+G(ps,P+'dropA',dropArt)+G(ps,P+'dropB',dropArt)+calendar(ps)+
  G(ps,P+'night','<rect width="560" height="300" fill="#0a1333"/>');
}

// ---------- The scene
const STATES=['closed','soaked','split','starch','young','bigger'],states={};
STATES.forEach(n=>{states[n]=(L,s)=>apply(L,pose(world(s),n))});
function move(from,to,ms,build,cues){
 return {from,to,ms,play:(L,s)=>{const W=world(s),tr=track(L,ms,pose(W,from));build(W,tr);return tr.out()},cues:cues&&((L,s)=>cues(L,world(s)))};
}
// The dropper is over a spot from t0. A drop falls on it and soaks in. The first drop hangs at the tip from the start and
// travels with the dropper from t (when it begins to move); the second one forms at the tip. Gives the time when the drop lands.
function drip(tr,id,dx,t0,t){
 const over={x:TIP.x+dx,y:TIP.y-44};
 if(t===undefined){tr.go(id,t0-12,t0-2,{t:T({...over,sx:.01,sy:.01})});tr.go(id,t0-2,t0,{o:1});tr.go(id,t0,t0+180,{t:T({...over,sx:1,sy:1})})}
 else tr.go(id,t,t0,{t:T(over)});
 const land=t0+(t===undefined?180:0)+230,at={x:over.x,y:BC.y-4};
 tr.go(id,land-230,land,{t:T({...at,sy:1.15,sx:.9})});tr.go(id,land,land+90,{t:T({...at,y:at.y+3,sx:1.9,sy:.35})});tr.go(id,land+90,land+260,{o:0});
 return land;
}
scene('bean',{
 set:{embryo:true,on:'bean'},
 things:['bean','drop','water'],
 draw:(L,s)=>{
  const W=world(s),ps=pose(W,'closed');
  return L.full('<g stroke="none">'+scenery(W,ps)+'</g>')+
   L.piece('bean','',[BC.x,92,156,104],{tap:W.food?'The food':'The bean',also:'disabled'})+
   L.piece('drop','',[492,54,104,104],{tap:'The drop of iodine',also:'disabled'})+
   L.piece('water','',[87,60,98,98],{tap:'The water',also:'disabled'});
 },
 states,
 moves:{
  // The bean opens. The tiny plant between the halves lights up.
  open:move('closed','split',2800,(W,tr)=>{
   if(W.food)return;
   openUp(W,tr,200,2150);
   if(W.embryo)tr.go(P+'eglow',2050,2450,{o:1});
  }),
  // The two halves light up. A drop of iodine falls on each, and they turn blue-black.
  iodine:move('split','starch',2600,(W,tr)=>{
   tr.go(P+'eglow',100,500,{o:0});
   const lit=W.food?['flit']:['litL','litR'];lit.forEach(n=>tr.go(P+n,150,550,{o:1}));
   tr.go(P+'dropper',450,700,{t:T({y:-40})});
   if(W.food){
    const dx=BC.x-TIP.x;tr.go(P+'dropper',700,1150,{t:T({x:dx,y:-44})});tr.go(P+'dropA',450,700,{t:T({x:TIP.x,y:TIP.y-40})});
    const land=drip(tr,P+'dropA',dx,1150,700);tr.go(P+'fdark',land,land+600,{o:1});tr.go(P+'dropper',land+150,land+700,{t:T()});
   }else{
    const dl=HL.x-TIP.x,dr=HR.x-TIP.x;
    tr.go(P+'dropper',700,1050,{t:T({x:dl,y:-44})});tr.go(P+'dropA',450,700,{t:T({x:TIP.x,y:TIP.y-40})});
    const a=drip(tr,P+'dropA',dl,1050,700);tr.go(P+'darkL',a,a+500,{o:1});
    tr.go(P+'dropper',a+60,a+260,{t:T({x:dr,y:-44})});
    const b=drip(tr,P+'dropB',dr,a+260);tr.go(P+'darkR',b,b+420,{o:1});
    tr.go(P+'dropper',b+80,b+480,{t:T()});
   }
   lit.forEach(n=>tr.go(P+n,2100,2480,{o:0}));
  }),
  // Day turns to night over the water glass. The coat gets soft and comes off.
  soak:move('closed','soaked',3000,(W,tr)=>{
   days(tr,1250,2450,1);
   if(W.food)return;
   const at=(x,y,s)=>T({x:x-BC.x,y:y-BC.y,sx:s,sy:s,ox:BC.x,oy:BC.y});
   tr.go(P+'pk',150,600,{t:at(BC.x,82,.66)});tr.go(P+'pk',600,1000,{t:at(GLASS.x,58,.42)});tr.go(P+'pk',1000,1250,{t:at(GLASS.x,GLASS.y,GLASS.s)});
   tr.go(P+'pk',1350,2050,{t:at(GLASS.x,GLASS.y-1,.42)});
   tr.go(P+'wrinkle',1400,1900,{o:1});
   tr.go(P+'coatOn',1950,2150,{t:T({y:-16,r:-8,ox:0,oy:0})});tr.go(P+'coatOn',2000,2150,{o:0});
   tr.go(P+'coatOff',1990,2000,{t:T({x:GLASS.x,y:GLASS.y-14,sx:.6,sy:.6})});tr.go(P+'coatOff',2000,2150,{o:1});
   tr.go(P+'pk',2200,2450,{t:at(GLASS.x,44,.5)});tr.go(P+'pk',2450,2900,{t:SOAKED});
   tr.go(P+'coatOff',2250,2500,{t:T({x:GLASS.x+6,y:48,sx:.7,sy:.7})});tr.go(P+'coatOff',2500,2950,{t:T(COAT)});
  }),
  // The tiny plant grows: a root goes down, a stem with leaves goes up. Without a tiny plant the days pass and nothing grows.
  grow:move('split','young',4200,(W,tr)=>{
   tr.go(P+'eglow',100,500,{o:0});
   days(tr,350,3950,3);
   if(W.embryo&&!W.food)grow(tr,SIZE.tiny,SIZE.young,500,3850);
  }),
  // The halves get smaller while the plant gets bigger, at the same speed.
  feed:move('young','bigger',4200,(W,tr)=>{
   days(tr,300,3950,4);
   if(!W.embryo||W.food)return;
   grow(tr,SIZE.young,SIZE.bigger,600,3850);
   tr.go(P+'halfL',600,3850,{t:T({sx:.55,sy:.55,ox:HL.ox,oy:HY})});tr.go(P+'halfR',600,3850,{t:T({sx:.55,sy:.55,ox:HR.ox,oy:HY})});
   tr.go(P+'shrivL',1200,3850,{o:1});tr.go(P+'shrivR',1200,3850,{o:1});
  }),
  // The whole way once more: coat off, the bean opens, root out, stem up.
  sprout:move('closed','young',3800,(W,tr)=>{
   days(tr,1800,3700,3);
   if(W.food)return;
   openUp(W,tr,150,1650);
   if(W.embryo)grow(tr,SIZE.tiny,SIZE.young,1850,3650);
  })
 },
 cover:s=>{
  const W=world(s),ps=pose(W,W.food?'split':'young');
  return '<svg viewBox="0 0 560 300" stroke="none" aria-hidden="true">'+scenery(W,ps).replace(/id="bean-/g,'data-was="').replace(/url\(#bean-/g,'url(#bean-c-').replace(/<(linear|radial)Gradient data-was="/g,'<$1Gradient id="bean-c-')+'</svg>';
 }
});
