// seed-cups: one or two cups (or pots, or patches of soil) with seeds, seen from the side, so that water, seeds and air can be seen.
// The contract is in handoff/scene-contracts/scenes.md. The scene knows no lesson and no right answer: it works out from the
// settings what each cup gets, which rows of the list differ and which seeds sprout (water that is not over them, air, warmth).
// Light plays no part in sprouting. Every state is built from one pose, so Again, a jump and reduced motion all land on it.
const P='seed-cups-',ROWS=['seed','water','air','temp','light'];
const f2=v=>Math.round(v*100)/100;
// The engine plays every movement with cubic-bezier(.4,0,.3,1) over its whole length. A key meant for time t gets the offset
// that this easing reaches at t, so keys of different pieces and the cues stay together.
const ease=u=>{if(u<=0)return 0;if(u>=1)return 1;let a=0,b=1,t=.5;for(let i=0;i<28;i++){t=(a+b)/2;const x=3*(1-t)*(1-t)*t*.4+3*(1-t)*t*t*.3+t*t*t;if(x<u)a=t;else b=t}return 3*(1-t)*t*t+t*t*t};
// One transform of the same shape everywhere, so every pair of poses can be blended.
const T=({x=0,y=0,r=0,sx=1,sy=1,ox=0,oy=0}={})=>'translate('+f2(x+ox)+'px,'+f2(y+oy)+'px) rotate('+f2(r)+'deg) scale('+f2(sx)+','+f2(sy)+') translate('+f2(-ox)+'px,'+f2(-oy)+'px)';
// What each kind of vessel looks like, in its own coordinates: 0 is its floor (the ground line for soil), up is negative.
const VES={
 cup:{rim:-72,seedY:-21,hWet:6,hDeep:44,hMax:48,surfW:27,pour:-110,streamEnd:-18,root:17,shoot:33,xs:[-13,0,13],
  lo:[[-20,-31],[2,-36],[19,-30]],hi:[[-16,-55],[6,-62],[21,-52]],therm:[-24,-30,32],label:[13,-56],warn:-88,tap:38},
 pot:{rim:-66,seedY:-34,hWet:0,hDeep:52,hMax:58,surfW:31,pour:-106,streamEnd:-34,root:24,shoot:30,xs:[-14,0,14],
  lo:[[-20,-43],[3,-48],[21,-42]],hi:[[-18,-58],[2,-63],[20,-57]],therm:[-22,-38,22],label:[19,-62],warn:-84,tap:36},
 soil:{rim:-40,seedY:12,hWet:0,hDeep:16,hMax:18,surfW:38,pour:-92,streamEnd:0,root:26,shoot:48,xs:[-16,0,16],
  lo:[[-25,5],[-7,23],[9,4],[25,21]],hi:[[-21,-24],[3,-31],[22,-21]],therm:[40,-8,26],label:[40,-49],warn:-62,tap:10}
};
// Pieces are placed like L.piece places them: x is the middle, y is the top edge.
const CAN={x:50,y:124,w:92,h:84},SC=1.2,BW=110,BH=118;   // vessels are drawn at 1.2 times their own size
const PT=(b,{x,y,r=0})=>'translate('+f2((x-b.x)/b.w*100)+'%,'+f2((y-b.y)/b.h*100)+'%) rotate('+f2(r)+'deg)';

// ---------- What the settings mean
function world(s){
 const v=s.vessel==='pot'||s.vessel==='soil'?s.vessel:'cup',V=VES[v];
 const keys=s.count===1?['a']:['a','b'],g=v==='soil'?176:208,homes=keys.length===1?[236]:[140,330];
 const full=k=>({water:'dry',temp:'warm',light:'light',air:true,seed:'bean',...(s[k]||{})});
 const fridge=v!=='soil'&&keys.some(k=>full(k).temp==='cold');
 let slot=0;
 const cups=keys.map((k,i)=>{
  const c=full(k),cold=c.temp==='cold',dark=c.light==='dark',inF=fridge&&cold,deep=c.water==='deep';
  const at=inF?{x:500,y:slot++?112:208}:{x:homes[i],y:g};
  const covered=dark&&(!cold||v==='soil');    // warm and dark: under the box. Cold and dark: in the closed fridge.
  return {k,i,c,cold,dark,inF,deep,covered,home:{x:homes[i],y:g},at,
   flatBox:covered&&!c.air,                  // a box flat on the table is what shuts the air out
   lid:!c.air&&!deep&&!covered,              // otherwise no air means plastic wrap over the cup
   sprouts:c.water==='wet'&&c.air&&!cold};
 });
 cups.forEach(c=>{c.side=c.at.x+70<=432?1:-1;c.bowl=c.at.x+c.side*72});
 const covered=cups.filter(c=>c.covered),flatCups=covered.length?covered:[cups[0]];
 const deepOnes=cups.filter(c=>c.deep),targets=deepOnes.length?deepOnes:[cups[0]];
 // The water row compares whether a cup has water at all (owner, 25 December): wet and deep both have water, dry has none.
 // The list still shows each cup's own level, and the air row still tells deep water from wet cotton.
 const row=(k,r)=>r==='water'?full(k).water!=='dry':full(k)[r];
 const diff=keys.length<2?[]:ROWS.map(r=>row('a',r)!==row('b',r));
 return {v,V,g,cups,covered,flatCups,nb:flatCups.length,targets,fridge,fridgeDark:cups.filter(c=>c.inF).every(c=>c.dark),
  idle:keys.length===1?[340,404]:[235,404],diff,count:keys.length};
}
const level=(V,c)=>c.water==='dry'?0:c.water==='wet'?V.hWet:V.hDeep;
const pourAt=(V,p)=>({x:p.x-48,y:p.y+V.pour*SC-8-CAN.h/2});   // the top of the can, so that its spout ends over the cup
const tapBase=W=>{const b=W.cups[1]||W.cups[0];return {x:b.home.x,y:W.g-W.V.tap*SC-55,w:96,h:110}};
const boxBase=(W,i)=>({x:W.idle[i],y:W.g-BH,w:BW,h:BH});
const boxId=i=>i?P+'box2':'box';

// ---------- One pose for each state. Keys are element ids; pieces are given as numbers too, for the cover.
function pose(W,name){
 const m={},pc={},V=W.V;
 const put=(id,t,o=1)=>{m[id]={t,o}};
 const before=name==='before',later=name==='after'||name==='drowned',fl=['flooded','drowned','rescued'].includes(name);
 const boxing=name==='flat'||name==='gap',listed=name==='listed';
 put(P+'nightsky','none',0);put(P+'sun','none',1);put(P+'moon','none',0);put(P+'rays','none',1);
 put(P+'calnum','none',1);put(P+'calpage',T(),0);
 if(W.fridge){const open=!before&&!W.fridgeDark;put(P+'door',T({ox:446,sx:open?-.2:1}));put(P+'lamp','none',open?1:0);put(P+'fdark','none',open?0:.74)}
 put(P+'panel',T({y:listed?0:-150}),listed?1:0);
 ROWS.forEach((r,n)=>{const lit=!!W.diff[n];put(P+'rowh'+n,'none',listed&&lit?1:0);put(P+'rowc'+n,'none',listed?(lit?1:.42):0)});
 const nd=W.diff.filter(Boolean).length;
 put(P+'frameG','none',listed&&nd===1?1:0);put(P+'frameR','none',listed&&nd>1?1:0);
 W.cups.forEach(c=>{
  const k=c.k,tg=fl&&W.targets.includes(c),pos=before?c.home:c.at;
  const h=before?0:tg?(name==='rescued'?V.hWet:V.hDeep):level(V,c.c);
  const under=!before&&(tg?name!=='rescued':c.deep);
  const flatOver=(name==='flat'&&W.flatCups.includes(c))||(!before&&!boxing&&c.flatBox);
  const lidOn=!before&&c.lid&&!(tg&&name==='rescued');
  const airOK=before||(name==='gap'&&W.flatCups.includes(c))||c.c.air||(tg&&name==='rescued');
  const grown=later&&!tg&&c.sprouts,cold=!before&&c.cold;
  put(P+'cup-'+k,T({x:pos.x-c.home.x,y:pos.y-c.home.y,ox:c.side*30}));
  put(P+'water-'+k,T({sy:Math.max(h,.01)/V.hMax}));put(P+'surf-'+k,T({y:-h}),h>.5?1:0);
  put(P+'wet-'+k,'none',!before&&(tg||c.c.water!=='dry')?1:0);
  put(P+'seeds-'+k,T({y:under?3:0}));
  V.xs.forEach((_,j)=>{put(P+'root-'+k+j,T({sy:grown?1:.01}),grown?1:0);put(P+'shoot-'+k+j,T({sx:grown?1:.01,sy:grown?1:.01}),grown?1:0)});
  put(P+'airlo-'+k,'none',airOK&&!under&&!flatOver&&!lidOn?1:0);put(P+'airhi-'+k,'none',!lidOn&&!flatOver?1:0);
  put(P+'bub-'+k,T(),0);put(P+'lid-'+k,T({y:lidOn?0:-26}),lidOn?1:0);
  put(P+'warn-'+k,T(),tg&&name!=='rescued'?1:0);
  put(P+'merc-'+k,T({sy:cold?.28:.86}));put(P+'mercb-'+k,'none',cold?1:0);put(P+'bulbb-'+k,'none',cold?1:0);
  put(P+'frost-'+k,'none',cold&&W.v==='soil'?1:0);
  put(P+'stream-'+k,T({sy:.01}),0);
  const bowl=tg&&name==='rescued';
  put(P+'bowl-'+k,T({x:bowl?0:c.side*44}),bowl?1:0);put(P+'bowlw-'+k,T({sy:bowl?1:.01}),bowl?1:0);put(P+'out-'+k,T({sy:.01}),0);
  if(c===(W.cups[1]||W.cups[0])){pc.b={x:pos.x,y:pos.y-V.tap*SC-55};put('b',PT(tapBase(W),pc.b))}
 });
 for(let i=0;i<W.nb;i++){
  let p,o=1,lift=0;const fc=W.flatCups[i],cc=W.covered[i];
  if(boxing){p=fc.at;lift=name==='gap'?8:0}
  else if(before||!cc){p={x:W.idle[i],y:W.g};o=cc?1:0}
  else{p=cc.at;lift=cc.flatBox?0:8}
  pc['box'+i]={x:p.x,y:p.y-BH-lift,o};put(boxId(i),PT(boxBase(W,i),pc['box'+i]),o);
  // The two small blocks wait on the roof of the box, and go under its edges when it stands on them.
  const bl=lift?[[p.x-50,p.y],[p.x+50,p.y]]:[[p.x-14,p.y-BH-lift],[p.x+14,p.y-BH-lift]];
  put(P+'blkL'+i,T({x:bl[0][0],y:bl[0][1]}),o);put(P+'blkR'+i,T({x:bl[1][0],y:bl[1][1]}),o);
  put(P+'flowstop'+i,'none',name==='flat'?1:0);put(P+'flowin'+i,'none',name==='gap'?1:0);
 }
 pc.can={x:CAN.x,y:CAN.y,r:0};put('can',PT(CAN,pc.can));put(P+'night','none',0);
 return {m,pc,cal:later?4:1};
}
function apply(L,W,ps){
 for(const [id,v] of Object.entries(ps.m)){const e=L.one('#'+id);if(e){e.style.transform=v.t;e.style.opacity=v.o}}
 const n=L.one('#'+P+'caln');if(n)n.textContent=ps.cal;
}

// ---------- A movement is a list of keys for each piece, laid end to end, from the pose before to the pose after.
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
// Days and nights pass between d0 and d1, and the seeds that can sprout do.
function days(W,tr,d0,d1,growers){
 const n=3,c=(d1-d0)/n,len=d1-d0;
 for(let i=0;i<n;i++){
  const a=d0+i*c;
  tr.go(P+'night',a,a+.32*c,{o:.55});tr.go(P+'night',a+.5*c,a+.82*c,{o:0});
  tr.go(P+'nightsky',a,a+.3*c,{o:1});tr.go(P+'nightsky',a+.52*c,a+.82*c,{o:0});
  tr.go(P+'sun',a,a+.25*c,{o:0});tr.go(P+'sun',a+.56*c,a+.82*c,{o:1});
  tr.go(P+'moon',a+.08*c,a+.3*c,{o:1});tr.go(P+'moon',a+.5*c,a+.7*c,{o:0});
  tr.go(P+'rays',a,a+.28*c,{o:0});tr.go(P+'rays',a+.55*c,a+.84*c,{o:1});
  const f=a+.66*c;tr.go(P+'calpage',f,f+1,{o:1,t:T()});tr.go(P+'calpage',f+1,f+320,{o:0,t:T({y:30,r:24,ox:22})});tr.go(P+'calpage',f+320,f+321,{t:T()});
  tr.go(P+'calnum',f-60,f,{o:0});tr.go(P+'calnum',f+60,f+200,{o:1});
 }
 growers.forEach(cp=>W.V.xs.forEach((_,j)=>{
  const r0=d0+len*(.12+j*.05),s0=d0+len*(.34+j*.05);
  tr.go(P+'root-'+cp.k+j,r0,r0+30,{o:1});tr.go(P+'root-'+cp.k+j,r0+30,d0+len*.62,{t:T()});
  tr.go(P+'shoot-'+cp.k+j,s0,s0+30,{o:1});tr.go(P+'shoot-'+cp.k+j,s0+30,d1-40,{t:T()});
 }));
}
const dayCues=(L,d0,d1)=>[0,1,2].map(i=>[d0+(i+.66)*(d1-d0)/3,()=>{const n=L.one('#'+P+'caln');if(n)n.textContent=i+2}]);
// He pours: the can flies to the cup, tilts, water runs until it reaches the level, the can comes back upright.
function pour(W,tr,cp,where,t0,dur,h,deepNow){
 const V=W.V,k=cp.k,pp=pourAt(V,where),w0=t0+520,w1=w0+dur;
 tr.go('can',t0,t0+350,{t:PT(CAN,{...pp,r:0})});tr.go('can',t0+350,t0+500,{t:PT(CAN,{...pp,r:35})});
 tr.go(P+'stream-'+k,t0+470,t0+620,{t:T(),o:1});tr.go(P+'stream-'+k,w1,w1+90,{o:0});tr.go(P+'stream-'+k,w1+90,w1+100,{t:T({sy:.01})});
 tr.go(P+'water-'+k,w0,w1,{t:T({sy:Math.max(h,.01)/V.hMax})});tr.go(P+'surf-'+k,w0,w1,{t:T({y:-h}),o:h>.5?1:0});
 tr.go(P+'wet-'+k,w0,w0+320,{o:1});
 if(deepNow){
  tr.go(P+'airlo-'+k,w0+dur*.35,w0+dur*.7,{o:0});
  tr.go(P+'bub-'+k,w0+dur*.3,w0+dur*.42,{o:1});tr.go(P+'bub-'+k,w0+dur*.42,w1+120,{o:0,t:T({y:-(V.hDeep+V.seedY)})});tr.go(P+'bub-'+k,w1+120,w1+130,{t:T()});
  tr.go(P+'seeds-'+k,w0+dur*.6,w1,{t:T({y:3})});
 }
 tr.go('can',w1,w1+130,{t:PT(CAN,{...pp,r:0})});
 return w1+130;
}
const pourPlan=W=>{let t=300;const out=W.cups.filter(c=>c.c.water!=='dry').map(c=>{const d=c.deep?900:450,p={c,t0:t,d};t+=650+d;return p});return {out,end:t}};
const daysPlan=W=>{const p=pourPlan(W),S=p.out.length?p.end:300;return {...p,S,D0:S+1150,D1:6820}};

// ---------- Pictures
const lg=(p,id,stops,a='x1="0" y1="0" x2="0" y2="1"')=>'<linearGradient id="'+p+id+'" '+a+'>'+stops.map(([o,c,op=1])=>'<stop offset="'+o+'%" stop-color="'+c+'" stop-opacity="'+op+'"/>').join('')+'</linearGradient>';
const rg=(p,id,stops)=>'<radialGradient id="'+p+id+'">'+stops.map(([o,c,op=1])=>'<stop offset="'+o+'%" stop-color="'+c+'" stop-opacity="'+op+'"/>').join('')+'</radialGradient>';
const U=(p,id)=>'url(#'+p+id+')';
const defs=p=>'<defs>'+lg(p,'wall',[[0,'#f7ecd9'],[100,'#e8d2b2']])+lg(p,'wood',[[0,'#d39a63'],[100,'#a86d3f']])+lg(p,'apron',[[0,'#8e5731'],[100,'#6a3d22']])+lg(p,'floor',[[0,'#c3b6a4'],[100,'#8c8073']])+
 lg(p,'day',[[0,'#6fbff0'],[100,'#d8f1ff']])+lg(p,'nsky',[[0,'#0d1736'],[100,'#2a3b6c']])+lg(p,'glass',[[0,'#ffffff',.6],[18,'#d8f1fb',.16],[60,'#e8f7fc',.08],[100,'#ffffff',.55]],'x1="0" y1="0" x2="1" y2="0"')+
 lg(p,'water',[[0,'#8fdaf2',.62],[100,'#2a8bc0',.78]])+lg(p,'fin',[[0,'#eef9fd'],[100,'#c3e3ef']])+lg(p,'steel',[[0,'#f4f8fa'],[100,'#cfdbe2']],'x1="0" y1="0" x2="1" y2="0"')+lg(p,'soil',[[0,'#9a6a45'],[100,'#5b3a25']])+
 lg(p,'pot',[[0,'#c9673c'],[50,'#e08a58'],[100,'#a94f2a']],'x1="0" y1="0" x2="1" y2="0"')+lg(p,'sky',[[0,'#7cc6f2'],[100,'#e9f7ff']])+lg(p,'card',[[0,'#d8a970'],[100,'#b98448']])+
 lg(p,'ray',[[0,'#fff7d2',.55],[100,'#fff7d2',0]],'x1="0" y1="0" x2="1" y2="1"')+rg(p,'glow',[[0,'#fff3b0',.95],[100,'#fff3b0',0]])+rg(p,'shadow',[[0,'#3a2412',.34],[100,'#3a2412',0]])+'</defs>';
const G=(ps,id,inner,extra='')=>{const v=ps.m[id]||{};return '<g id="'+id+'" style="transform-origin:0 0;transform:'+(v.t||'none')+';opacity:'+(v.o??1)+'"'+extra+'>'+inner+'</g>'};
const air=(pts,r=2.1)=>pts.map(([x,y],i)=>'<circle cx="'+x+'" cy="'+y+'" r="'+(r+(i%2)*.5)+'" fill="#ffffff" stroke="#5f9fc4" stroke-width="1"/>').join('');
const bean='<path d="M-7 -.5C-7 -4.6 -2.4 -5.8 .6 -4.3C3 -5.6 7.2 -5 7.2 -.6C7.2 3.6 3 5 0 4.4C-4 5.1 -7 3.2 -7 -.5Z" fill="#c98b55" stroke="#784622" stroke-width="1"/><ellipse cx=".5" cy="-3.5" rx="2" ry=".9" fill="#f4e3c4"/><path d="M-4.5 -1.5Q-2 -3 1 -2" stroke="#e6b98a" stroke-width="1" fill="none"/>';
const other='<path d="M0 -6.5C3 -4.5 4 1 2.6 4.6C1.5 6.3 -1.5 6.3 -2.6 4.6C-4 1 -3 -4.5 0 -6.5Z" fill="#33302c" stroke="#161412" stroke-width=".9"/><path d="M-1.2 -4.2L-1.6 4.4M1.2 -4.2L1.6 4.4" stroke="#ece5d6" stroke-width=".8"/>';
function sprout(ps,id,kind,h,down){
 const leaf=kind==='bean'?'<path d="M0 0C-4 -3 -11 -2 -12 3C-8 6 -3 4 0 0Z" fill="#7ccb4f" stroke="#3f7d2a" stroke-width=".8"/><path d="M0 0C4 -3 11 -2 12 3C8 6 3 4 0 0Z" fill="#8bd75c" stroke="#3f7d2a" stroke-width=".8"/>'
  :'<path d="M0 0C-3 -2 -9 -4 -12 -2C-9 1 -4 1 0 0Z" fill="#7ccb4f" stroke="#3f7d2a" stroke-width=".7"/><path d="M0 0C3 -2 9 -4 12 -2C9 1 4 1 0 0Z" fill="#8bd75c" stroke="#3f7d2a" stroke-width=".7"/>';
 const root='<path d="M0 2C1.5 '+f2(down*.4)+' -1.5 '+f2(down*.7)+' .8 '+f2(down)+'M.3 '+f2(down*.45)+'L4 '+f2(down*.62)+'M-.2 '+f2(down*.7)+'L-3.6 '+f2(down*.86)+'" stroke="#fbf3dc" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M0 2C1.5 '+f2(down*.4)+' -1.5 '+f2(down*.7)+' .8 '+f2(down)+'" stroke="#c9b48a" stroke-width=".7" fill="none"/>';
 const stem='<path d="M0 -2C3 '+f2(-h*.35)+' -3 '+f2(-h*.7)+' 0 '+f2(-h)+'" stroke="#5aa83d" stroke-width="'+(kind==='bean'?2.8:2)+'" fill="none" stroke-linecap="round"/><g transform="translate(0 '+f2(-h)+')">'+leaf+'</g>';
 return {root:G(ps,P+'root-'+id,root),shoot:G(ps,P+'shoot-'+id,stem)};
}
const letterBadge=(x,y,k)=>'<circle cx="'+x+'" cy="'+y+'" r="8.5" fill="'+(k==='a'?'#e0663a':'#3a7fe0')+'" stroke="#ffffff" stroke-width="1.8"/><text x="'+x+'" y="'+(y+4)+'" text-anchor="middle" font-size="12" font-weight="800" font-family="system-ui,sans-serif" fill="#ffffff">'+k.toUpperCase()+'</text>';
function thermo(ps,k,[x,y,len]){
 return '<g transform="translate('+x+' '+y+')"><rect x="-3.2" y="'+(-len-3)+'" width="6.4" height="'+(len+4)+'" rx="3.2" fill="#ffffff" fill-opacity=".92" stroke="#7d8f9c" stroke-width=".9"/>'+
 G(ps,P+'merc-'+k,'<rect x="-1.4" y="'+(-len)+'" width="2.8" height="'+len+'" fill="#e3402e"/>'+G(ps,P+'mercb-'+k,'<rect x="-1.4" y="'+(-len)+'" width="2.8" height="'+len+'" fill="#2e7fd6"/>'))+
 '<circle cy="3" r="4.4" fill="#e3402e" stroke="#7d8f9c" stroke-width=".9"/>'+G(ps,P+'bulbb-'+k,'<circle cy="3" r="3.6" fill="#2e7fd6"/>')+'<path d="M2 '+(-len*.8)+'h2.4M2 '+(-len*.5)+'h2.4M2 '+(-len*.2)+'h2.4" stroke="#7d8f9c" stroke-width=".8"/></g>';
}
function vessel(W,ps,p,c){
 const V=W.V,k=c.k,v=W.v,ins=[],seedArt=c.c.seed==='other'?other:bean;
 const sp=V.xs.map((x,j)=>({x,...sprout(ps,k+j,c.c.seed==='other'?'other':'bean',V.shoot*[.92,1,.8][j],V.root*[1,.85,.95][j])}));
 const roots=sp.map(s=>'<g transform="translate('+s.x+' '+V.seedY+')">'+s.root+'</g>').join(''),shoots=sp.map(s=>'<g transform="translate('+s.x+' '+(V.seedY-1)+')">'+s.shoot+'</g>').join('');
 const seeds=G(ps,P+'seeds-'+k,V.xs.map((x,j)=>'<g transform="translate('+x+' '+V.seedY+') rotate('+[-12,6,16][j]+')">'+seedArt+'</g>').join(''));
 const bub=G(ps,P+'bub-'+k,V.xs.map((x,j)=>'<circle cx="'+(x+3)+'" cy="'+(V.seedY-5-j*2)+'" r="1.9" fill="#ffffff" fill-opacity=".8" stroke="#5f9fc4" stroke-width=".8"/>').join(''));
 const water=G(ps,P+'water-'+k,'<rect x="'+(-V.surfW-12)+'" y="'+(-V.hMax)+'" width="'+(2*V.surfW+24)+'" height="'+V.hMax+'" fill="'+U(p,'water')+'"/>');
 const surf=G(ps,P+'surf-'+k,'<ellipse rx="'+V.surfW+'" ry="2.4" fill="#d7f3fb" fill-opacity=".85" stroke="#7cc3df" stroke-width=".8"/>');
 const stream='<g transform="translate(-2 '+V.pour+')">'+G(ps,P+'stream-'+k,'<path d="M0 0Q2 '+f2((V.streamEnd-V.pour)*.5)+' 0 '+(V.streamEnd-V.pour)+'" stroke="#6cc6ea" stroke-width="3.4" fill="none" stroke-linecap="round" stroke-opacity=".9"/>')+'</g>';
 const warn=G(ps,P+'warn-'+k,'<g transform="translate(0 '+V.warn+')"><path d="M0 -11L11 8H-11Z" fill="#ffd23f" stroke="#3b2a05" stroke-width="2" stroke-linejoin="round"/><path d="M0 -4V2" stroke="#3b2a05" stroke-width="2.6" stroke-linecap="round"/><circle cy="5.2" r="1.5" fill="#3b2a05"/></g>');
 const lidArt=v==='soil'?'<path d="M-40 -2Q0 -8 40 -2L40 1H-40Z" fill="#dff4fb" fill-opacity=".7" stroke="#bfe6f2"/>':'<path d="M'+(-(v==='pot'?39:35))+' '+(V.rim-1)+'Q0 '+(V.rim-9)+' '+(v==='pot'?39:35)+' '+(V.rim-1)+'L'+(v==='pot'?37:33)+' '+(V.rim+5)+'Q0 '+(V.rim-2)+' '+(-(v==='pot'?37:33))+' '+(V.rim+5)+'Z" fill="#e3f6fb" fill-opacity=".72" stroke="#c0e6f1" stroke-width="1"/><path d="M'+(-(v==='pot'?37:33))+' '+(V.rim+4)+'Q0 '+(V.rim+9)+' '+(v==='pot'?37:33)+' '+(V.rim+4)+'" stroke="#c48b3c" stroke-width="2.6" fill="none"/>';
 const lid=G(ps,P+'lid-'+k,lidArt);
 const airlo=G(ps,P+'airlo-'+k,air(V.lo)),airhi=G(ps,P+'airhi-'+k,air(V.hi));
 if(v==='cup'){
  ins.push('<ellipse cy="2" rx="36" ry="4.6" fill="'+U(p,'shadow')+'"/>','<path d="M-32 -72L-25 -1Q0 3 25 -1L32 -72Z" fill="#dff3fb" fill-opacity=".28"/>',
   '<path d="M-25 -2Q-27 -12 -22 -16Q-17 -21 -10 -17Q-4 -22 3 -18Q9 -22 15 -17Q21 -21 24 -14Q27 -8 25 -2Q0 1 -25 -2Z" fill="#fbf8f1" stroke="#d8d1c1" stroke-width="1"/>',
   G(ps,P+'wet-'+k,'<path d="M-25 -2Q-27 -12 -22 -16Q-17 -21 -10 -17Q-4 -22 3 -18Q9 -22 15 -17Q21 -21 24 -14Q27 -8 25 -2Q0 1 -25 -2Z" fill="#a9c6d3"/><path d="M-20 -9Q-10 -12 0 -9T20 -9" stroke="#e7f6fb" stroke-width="1" fill="none"/>'),
   roots,seeds,shoots,'<g clip-path="url(#'+p+'clip-'+k+')">'+water+'</g>',surf,bub,airlo,airhi,
   '<path d="M-32 -72L-25 -1Q0 3 25 -1L32 -72" fill="'+U(p,'glass')+'" stroke="#9fc3d2" stroke-width="1.8"/><ellipse cy="-72" rx="32" ry="4.4" fill="none" stroke="#b9dce8" stroke-width="2"/><path d="M-26 -64L-21 -8M24 -66L20 -10" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" opacity=".6"/>',
   thermo(ps,k,V.therm),letterBadge(V.label[0],V.label[1],k),lid,warn,stream);
  return '<clipPath id="'+p+'clip-'+k+'"><path d="M-31 -72L-24 -1Q0 2 24 -1L31 -72Z"/></clipPath>'+ins.join('');
 }
 if(v==='pot'){
  ins.push('<ellipse cy="2" rx="38" ry="5" fill="'+U(p,'shadow')+'"/>','<path d="M-34 -60L-26 0H26L34 -60Z" fill="#7d3b1f"/>',
   '<path d="M-31 -34L-25.5 -1H25.5L31 -34Q0 -37 -31 -34Z" fill="'+U(p,'soil')+'"/>',G(ps,P+'wet-'+k,'<path d="M-31 -34L-25.5 -1H25.5L31 -34Q0 -37 -31 -34Z" fill="#3e271a" fill-opacity=".72"/>'),
   '<path d="M-20 -14l2 1M8 -22l2 -1M-4 -8l2 1M16 -10l-2 1" stroke="#c49a74" stroke-width="1.2"/>',
   roots,seeds,shoots,'<g clip-path="url(#'+p+'clip-'+k+')">'+water+'</g>',surf,bub,airlo,airhi,
   '<path d="M-34 -60L-26 0H-20L-27.5 -60Z" fill="'+U(p,'pot')+'"/><path d="M34 -60L26 0H20L27.5 -60Z" fill="'+U(p,'pot')+'"/><path d="M-27.5 -60L-20 0M27.5 -60L20 0" stroke="#f2b48d" stroke-width="1.2" stroke-dasharray="3 2"/>',
   '<path d="M-39 -66H39V-58H-39Z" fill="'+U(p,'pot')+'" stroke="#8a3f1f" stroke-width="1"/><path d="M-32 -66H32V-58H-32" fill="none" stroke="#f2b48d" stroke-width="1" stroke-dasharray="3 2"/>',
   thermo(ps,k,V.therm),letterBadge(V.label[0],V.label[1],k),lid,warn,stream);
  return '<clipPath id="'+p+'clip-'+k+'"><path d="M-33 -60L-25.5 0H25.5L33 -60Z"/></clipPath>'+ins.join('');
 }
 // A patch of soil, cut open so that the seeds in the ground can be seen.
 ins.push(G(ps,P+'wet-'+k,'<path d="M-40 0H40V58Q0 66 -40 58Z" fill="#3e271a" fill-opacity=".55"/>'),'<path d="M-40 0V58Q0 66 40 58V0" fill="none" stroke="#e0c49c" stroke-width="1" stroke-dasharray="3 3" opacity=".7"/>',
  roots,seeds,shoots,water,surf,bub,airlo,airhi,G(ps,P+'frost-'+k,'<path d="M-42 -1H42" stroke="#f4fbff" stroke-width="3" stroke-dasharray="2 3"/>'+[-30,-12,6,24].map(x=>'<g transform="translate('+x+' -6)" stroke="#ffffff" stroke-width="1.2"><path d="M0 -3V3M-3 0H3M-2 -2L2 2M2 -2L-2 2"/></g>').join('')),
  '<rect x="38" y="-44" width="4" height="64" fill="#8c6239"/><rect x="31" y="-58" width="18" height="18" rx="3" fill="#f2e2c2" stroke="#8c6239"/>',
  thermo(ps,k,[46,-10,22]),letterBadge(40,-49,k),lid,warn,stream);
 return ins.join('');
}
function room(W,ps,p){
 const out=[],soil=W.v==='soil';
 if(soil){
  out.push('<rect width="560" height="180" fill="'+U(p,'sky')+'"/>',G(ps,P+'nightsky','<rect width="560" height="180" fill="'+U(p,'nsky')+'"/>'),
   G(ps,P+'sun','<circle cx="60" cy="44" r="20" fill="'+U(p,'glow')+'"/><circle cx="60" cy="44" r="11" fill="#ffd54a"/>'),
   G(ps,P+'moon','<path d="M74 30a14 14 0 1 0 6 26a11 11 0 1 1 -6 -26Z" fill="#f2f0d8"/>'),
   '<path d="M0 150Q120 128 240 146T560 140V180H0Z" fill="#9cc58a"/><path d="M0 166Q160 150 300 162T560 158V180H0Z" fill="#7fae6c"/>',
   G(ps,P+'rays','<path d="M60 44L230 176H330Z" fill="'+U(p,'ray')+'"/>'),
   '<rect y="176" width="560" height="124" fill="'+U(p,'soil')+'"/><path d="M0 176Q140 171 280 176T560 175" stroke="#5f8f4a" stroke-width="5" fill="none"/>'+
   [30,96,180,268,350,430,510].map((x,i)=>'<ellipse cx="'+x+'" cy="'+(220+(i*37)%60)+'" rx="'+(4+i%3)+'" ry="2.6" fill="#7a5235" opacity=".7"/>').join(''),
   '<rect x="126" y="62" width="4" height="114" fill="#8c6239"/>');
 }else{
  out.push('<rect width="560" height="248" fill="'+U(p,'wall')+'"/><rect y="246" width="560" height="54" fill="'+U(p,'floor')+'"/><path d="M0 246H560" stroke="#a79886" stroke-width="2"/>',
   '<rect x="10" y="12" width="90" height="104" rx="4" fill="#fbf7ef" stroke="#b79f80" stroke-width="2"/><rect x="16" y="18" width="78" height="92" fill="'+U(p,'day')+'"/>',
   G(ps,P+'nightsky','<rect x="16" y="18" width="78" height="92" fill="'+U(p,'nsky')+'"/>'),
   G(ps,P+'sun','<circle cx="68" cy="44" r="17" fill="'+U(p,'glow')+'"/><circle cx="68" cy="44" r="9.5" fill="#ffd54a"/>'),
   G(ps,P+'moon','<path d="M44 34a11 11 0 1 0 5 21a9 9 0 1 1 -5 -21Z" fill="#f2f0d8"/>'),
   '<path d="M55 18V110M16 64H94" stroke="#fbf7ef" stroke-width="4"/><rect x="6" y="114" width="98" height="7" rx="2" fill="#d9c4a3"/>',
   G(ps,P+'rays','<path d="M96 22L96 112L262 206L440 206Z" fill="'+U(p,'ray')+'"/>'),
   '<path d="M0 200H446V212H0Z" fill="'+U(p,'wood')+'"/><path d="M0 212H446V228H0Z" fill="'+U(p,'apron')+'"/><rect x="18" y="228" width="14" height="68" fill="#7a4a2a"/><rect x="408" y="228" width="14" height="68" fill="#7a4a2a"/><path d="M0 200.5H446" stroke="#f0c494" stroke-width="1.2"/>');
  if(W.fridge)out.push('<rect x="446" y="34" width="110" height="264" rx="10" fill="'+U(p,'steel')+'" stroke="#93a6b2" stroke-width="2"/><rect x="456" y="46" width="90" height="244" rx="6" fill="'+U(p,'fin')+'"/>',
   '<path d="M458 210H544M458 130H544" stroke="#a8cfe0" stroke-width="3"/>'+[[470,80],[528,100],[480,180],[530,250],[466,262],[512,160]].map(([x,y])=>'<g transform="translate('+x+' '+y+')" stroke="#ffffff" stroke-width="1.2" opacity=".9"><path d="M0 -4V4M-4 0H4M-3 -3L3 3M3 -3L-3 3"/></g>').join(''),
   G(ps,P+'lamp','<circle cx="501" cy="56" r="34" fill="'+U(p,'glow')+'"/><rect x="491" y="48" width="20" height="6" rx="3" fill="#fff6c8"/>'),'<rect x="491" y="48" width="20" height="6" rx="3" fill="none" stroke="#9fb4c0"/>');
 }
 out.push('<g transform="translate(106 12)"><rect x="2" y="3" width="44" height="54" rx="4" fill="#5b4632" opacity=".25"/><rect width="44" height="54" rx="4" fill="#ffffff" stroke="#b7a68c" stroke-width="1.4"/><rect width="44" height="12" rx="4" fill="#cc4a35"/><path d="M11 -3V6M33 -3V6" stroke="#5b3b2d" stroke-width="2.6" stroke-linecap="round"/>'+
  G(ps,P+'calnum','<text id="'+P+'caln" x="22" y="45" text-anchor="middle" font-size="27" font-weight="800" font-family="system-ui,sans-serif" fill="#2b3a4a">'+ps.cal+'</text>')+
  '<g transform="translate(0 12)">'+G(ps,P+'calpage','<rect width="44" height="42" rx="3" fill="#fbfaf5" stroke="#cfc4b2"/>')+'</g></g>');
 return out.join('');
}
function boxInner(p){
 return '<path d="M0 8L8 0H84L92 8V98H86V12H6V98H0Z" fill="'+U(p,'card')+'" stroke="#7b5226" stroke-width="1.4" stroke-linejoin="round"/><path d="M6 12H86V98H6Z" fill="#1b1209" fill-opacity=".66"/>'+
  '<path d="M6 12H86V98" fill="none" stroke="#f0d3a3" stroke-width="1.2" stroke-dasharray="4 3"/><path d="M6 98V12" stroke="#f0d3a3" stroke-width="1.2" stroke-dasharray="4 3"/><path d="M34 0V8H58V0" fill="#e9c58f" stroke="#7b5226" stroke-width="1"/>';
}
const block=(ps,id)=>G(ps,id,'<rect x="-4.5" y="-8.5" width="9" height="8.5" rx="1.2" fill="#c7a06a" stroke="#6e4c25" stroke-width="1"/><path d="M-3 -6H3" stroke="#e9cf9f" stroke-width="1"/>');
function flows(W,ps,i){
 const c=W.flatCups[i],x=c.at.x,y=c.at.y-4,arrow=(d,cls)=>'<path d="'+d+'" stroke="#2f6f96" stroke-width="4.4" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".35"/><path d="'+d+'" stroke="#e8f8ff" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
 const stop=arrow('M'+(x-98)+' '+y+'H'+(x-62)+'M'+(x-68)+' '+(y-5)+'L'+(x-62)+' '+y+'L'+(x-68)+' '+(y+5))+arrow('M'+(x+98)+' '+y+'H'+(x+62)+'M'+(x+68)+' '+(y-5)+'L'+(x+62)+' '+y+'L'+(x+68)+' '+(y+5))+
  '<path d="M'+(x-58)+' '+(y-9)+'V'+(y+3)+'M'+(x+58)+' '+(y-9)+'V'+(y+3)+'" stroke="#2f6f96" stroke-width="2.4" stroke-linecap="round"/>';
 const into=arrow('M'+(x-98)+' '+(y-1)+'H'+(x-40)+'Q'+(x-30)+' '+(y-1)+' '+(x-30)+' '+(y-16)+'M'+(x-35)+' '+(y-11)+'L'+(x-30)+' '+(y-17)+'L'+(x-25)+' '+(y-11))+arrow('M'+(x+98)+' '+(y-1)+'H'+(x+40)+'Q'+(x+30)+' '+(y-1)+' '+(x+30)+' '+(y-16)+'M'+(x+25)+' '+(y-11)+'L'+(x+30)+' '+(y-17)+'L'+(x+35)+' '+(y-11));
 return G(ps,P+'flowstop'+i,stop)+G(ps,P+'flowin'+i,into);
}
function bowl(W,ps,p,c){
 const g=c.at.y,x=c.bowl,s=c.side;
 if(W.v==='soil')return '<g transform="translate('+x+' '+g+')">'+G(ps,P+'bowl-'+c.k,'<path d="M-26 0Q0 14 26 0" fill="#4a2e1c" stroke="#3a2416"/>'+G(ps,P+'bowlw-'+c.k,'<path d="M-24 1Q0 12 24 1Z" fill="#5fb6dc" fill-opacity=".85"/>'))+
  G(ps,P+'out-'+c.k,'<path d="M'+(-s*50)+' -3Q'+(-s*30)+' -4 '+(-s*12)+' 1" stroke="#6cc6ea" stroke-width="3.4" fill="none" stroke-linecap="round"/>')+'</g>';
 return '<g transform="translate('+x+' '+g+')">'+G(ps,P+'bowl-'+c.k,'<ellipse cy="1" rx="26" ry="3.5" fill="'+U(p,'shadow')+'"/><path d="M-24 -18Q-22 0 0 0Q22 0 24 -18Z" fill="#f2f0ea" stroke="#9ea7ad" stroke-width="1.4"/>'+
  '<g transform="translate(0 -1)">'+G(ps,P+'bowlw-'+c.k,'<path d="M-20 -11Q-18 -1 0 -1Q18 -1 20 -11Z" fill="#5fb6dc" fill-opacity=".85"/>')+'</g><ellipse cy="-18" rx="24" ry="3" fill="none" stroke="#9ea7ad" stroke-width="1.2"/>')+
  '<g transform="translate('+(-s*9)+' -80)">'+G(ps,P+'out-'+c.k,'<path d="M0 0Q'+(s*3)+' 33 0 66" stroke="#6cc6ea" stroke-width="3.2" fill="none" stroke-linecap="round" stroke-opacity=".9"/>')+'</g></g>';
}
const legend={
 seed:'<g transform="scale(1.15)" opacity=".75">'+bean.replace(/#c98b55/,'#d8d2c6').replace(/#784622/,'#6f6a62')+'</g>',
 water:'<path d="M0 -8C4 -2 6 1 6 3.5A6 6 0 0 1 -6 3.5C-6 1 -4 -2 0 -8Z" fill="#cfd8de" stroke="#6f6a62" stroke-width="1.2"/>',
 air:'<g opacity=".8">'+air([[-5,2],[1,-4],[5,4]],2.3).replace(/#5f9fc4/g,'#6f6a62')+'</g>',
 temp:'<rect x="-2.6" y="-9" width="5.2" height="13" rx="2.6" fill="#fff" stroke="#6f6a62" stroke-width="1.1"/><circle cy="5.5" r="3.8" fill="#cfd8de" stroke="#6f6a62" stroke-width="1.1"/>',
 light:'<circle r="4.5" fill="#e7e2d6" stroke="#6f6a62" stroke-width="1.1"/><path d="M0 -9V-7M0 7V9M-9 0H-7M7 0H9M-6.4 -6.4L-5 -5M5 5L6.4 6.4M-6.4 6.4L-5 5M5 -5L6.4 -6.4" stroke="#6f6a62" stroke-width="1.2"/>'
};
function value(row,c){
 if(row==='seed')return '<g transform="scale(1.25)">'+(c.seed==='other'?other:bean)+'</g>';
 if(row==='water'){const h=c.water==='dry'?0:c.water==='wet'?2.6:11;return '<path d="M-7 -9L-5.6 8H5.6L7 -9" fill="#ffffff" stroke="#6b8796" stroke-width="1.1"/>'+(h?'<path d="M-6.7 '+(7.6-h)+'H6.7L5.6 7.6H-5.6Z" fill="#5fb6dc" fill-opacity=".85"/>':'')+'<g transform="translate(0 3.4) scale(.55)">'+bean+'</g>'+(h?'<path d="M-6.7 '+(7.6-h)+'H6.7" stroke="#2f86b5" stroke-width="1"/>':'')}
 if(row==='air')return c.air?air([[-5,2],[1,-4],[5,4]],2.4):'<g opacity=".5">'+air([[-5,2],[1,-4],[5,4]],2.4).replace(/#ffffff/g,'none').replace(/stroke-width="1"/g,'stroke-width="1" stroke-dasharray="1.5 1.5"')+'</g><path d="M-9 -8H9" stroke="#6b8796" stroke-width="2" stroke-linecap="round"/>';
 if(row==='temp')return c.temp==='cold'?'<rect x="-2.6" y="-9" width="5.2" height="13" rx="2.6" fill="#fff" stroke="#6b8796"/><rect x="-1.2" y="0" width="2.4" height="4" fill="#2e7fd6"/><circle cy="5.5" r="3.8" fill="#2e7fd6"/><g transform="translate(8 -5)" stroke="#2e7fd6" stroke-width="1.2"><path d="M0 -3.5V3.5M-3.5 0H3.5M-2.5 -2.5L2.5 2.5M2.5 -2.5L-2.5 2.5"/></g>'
  :'<rect x="-2.6" y="-9" width="5.2" height="13" rx="2.6" fill="#fff" stroke="#6b8796"/><rect x="-1.2" y="-7" width="2.4" height="11" fill="#e3402e"/><circle cy="5.5" r="3.8" fill="#e3402e"/>';
 return c.light==='dark'?'<rect x="-7.5" y="-7.5" width="15" height="15" rx="3" fill="#1d2536" stroke="#0b0f18"/><path d="M-2 -4a4.5 4.5 0 1 0 4 7a3.6 3.6 0 1 1 -4 -7Z" fill="#8792a8"/>'
  :'<circle r="4.6" fill="#ffd54a" stroke="#c98a10"/><path d="M0 -9.5V-7M0 7V9.5M-9.5 0H-7M7 0H9.5M-6.7 -6.7L-5 -5M5 5L6.7 6.7M-6.7 6.7L-5 5M5 -5L6.7 -6.7" stroke="#e0a21a" stroke-width="1.6" stroke-linecap="round"/>';
}
function panel(W,ps){
 const cs=W.cups.map(c=>c.c),cols=[292,386];
 const rows=ROWS.map((r,n)=>{const y=34+n*20;return G(ps,P+'rowh'+n,'<rect x="174" y="'+(y-9.5)+'" width="252" height="19" rx="6" fill="#ffe36b" stroke="#e0b21a" stroke-width="1.2"/>')+
  G(ps,P+'rowc'+n,'<g transform="translate(198 '+y+') scale(1.1)">'+legend[r]+'</g>'+cs.map((c,i)=>'<g transform="translate('+cols[i]+' '+y+') scale(1.2)">'+value(r,c)+'</g>').join(''))}).join('');
 const frame=(id,col)=>G(ps,P+id,'<rect x="168" y="2" width="264" height="124" rx="10" fill="none" stroke="'+col+'" stroke-width="5"/>');
 return G(ps,P+'panel','<rect x="171" y="6" width="264" height="124" rx="10" fill="#4a3a28" opacity=".18"/><rect x="168" y="2" width="264" height="124" rx="10" fill="#fffaf0" stroke="#9aa0a8" stroke-width="3"/><path d="M226 10V120M339 24V120" stroke="#e6dccb" stroke-width="1.2"/>'+
  W.cups.map((c,i)=>letterBadge(cols[i],15,c.k)).join('')+rows+frame('frameG','#2fa35d')+frame('frameR','#d8433a'));
}
const canInner='<path d="M14 30Q12 8 32 8H40Q60 8 58 30" fill="none" stroke="#2f7a55" stroke-width="5"/><path d="M14 28H58L56 74Q36 80 16 74Z" fill="#46a876" stroke="#24603f" stroke-width="1.6"/><path d="M20 34V68" stroke="#8fd6ad" stroke-width="3" stroke-linecap="round"/>'+
 '<path d="M56 62L84 24" stroke="#2f7a55" stroke-width="6" stroke-linecap="round"/><path d="M80 18L90 26L86 30L77 22Z" fill="#c9d6cf" stroke="#24603f" stroke-width="1.2"/><circle cx="85.5" cy="23" r=".9" fill="#24603f"/><circle cx="83" cy="21" r=".9" fill="#24603f"/>';
function scenery(W,ps,p){
 const cups=W.cups.map(c=>'<g transform="translate('+c.home.x+' '+c.home.y+')">'+G(ps,P+'cup-'+c.k,'<g transform="scale('+SC+')">'+vessel(W,ps,p,c)+'</g>')+'</g>').join('');
 const blocks=Array.from({length:W.nb},(_,i)=>block(ps,P+'blkL'+i)+block(ps,P+'blkR'+i)+flows(W,ps,i)).join('');
 const front=W.fridge?G(ps,P+'fdark','<rect x="456" y="46" width="90" height="244" rx="6" fill="#0d1a2c"/>')+G(ps,P+'door','<path fill-rule="evenodd" d="M446 44Q446 34 456 34H546Q556 34 556 44V288Q556 298 546 298H456Q446 298 446 288ZM458 48V288H544V48Z" fill="'+U(p,'steel')+'" stroke="#93a6b2" stroke-width="1.6"/><path d="M458 48H544V288H458Z" fill="none" stroke="#7d93a0" stroke-width="1.4" stroke-dasharray="5 4"/><rect x="449" y="120" width="5" height="64" rx="2.5" fill="#9fb2bd"/>'):'';
 return defs(p)+room(W,ps,p)+blocks+cups+W.cups.map(c=>bowl(W,ps,p,c)).join('')+front+panel(W,ps);
}

// ---------- The scene
const states={},STATES=['before','ready','after','listed','flooded','drowned','rescued','flat','gap'];
STATES.forEach(n=>{states[n]=(L,s)=>{const W=world(s);apply(L,W,pose(W,n))}});
function move(from,to,ms,build,cues){
 return {from,to,ms,play:(L,s)=>{const W=world(s),tr=track(L,ms,pose(W,from));build(W,tr,pose(W,to));return tr.out()},cues:cues&&((L,s)=>cues(L,world(s)))};
}
scene('seed-cups',{
 set:{count:2,a:{water:'wet',temp:'warm',light:'light',air:true,seed:'bean'},b:{water:'dry',temp:'warm',light:'light',air:true,seed:'bean'},vessel:'cup'},
 things:['can','b','box'],
 draw:(L,s)=>{
  const W=world(s),ps=pose(W,'ready'),svg=v=>'<svg viewBox="'+v+'" stroke="none" aria-hidden="true">';
  return L.full('<g stroke="none">'+scenery(W,ps,P)+'</g>')+
   L.piece('b','',[tapBase(W).x,tapBase(W).y,96,110],{tap:(W.cups[1]?'Cup B':'Cup A'),also:'disabled'})+
   Array.from({length:W.nb},(_,i)=>L.piece(boxId(i),svg('0 0 92 98')+boxInner(P)+'</svg>',[W.idle[i],W.g-BH,BW,BH],i?{}:{tap:'The box',also:'disabled'})).join('')+
   L.piece('can',svg('0 0 92 84')+canInner+'</svg>',[CAN.x,CAN.y,CAN.w,CAN.h],{tap:'The watering can',also:'disabled'})+
   L.piece(P+'night',svg('0 0 560 300')+'<rect width="560" height="300" fill="#0a1333"/></svg>',[280,0,560,300]);
 },
 states,
 moves:{
  // He waters, a seed is lowered, the box goes on, the fridge closes. Then days and nights pass.
  days:move('before','after',7000,(W,tr,to)=>{
   const D=daysPlan(W),S=D.S,V=W.V;
   D.out.forEach(p=>pour(W,tr,p.c,p.c.home,p.t0,p.d,level(V,p.c.c),p.c.deep));
   if(D.out.length)tr.go('can',D.end,D.end+380,{t:to.m.can.t});
   W.cups.forEach(c=>{
    const k=c.k,id=P+'cup-'+k,isB=c===(W.cups[1]||W.cups[0]);
    if(c.lid){tr.go(P+'lid-'+k,S,S+160,{o:1});tr.go(P+'lid-'+k,S+160,S+520,{t:to.m[P+'lid-'+k].t})}
    if(c.cold){tr.go(P+'merc-'+k,S+500,S+1300,{t:to.m[P+'merc-'+k].t});tr.go(P+'mercb-'+k,S+500,S+1000,{o:1});tr.go(P+'bulbb-'+k,S+500,S+1000,{o:1})}
    if(c.cold&&W.v==='soil')tr.go(P+'frost-'+k,S+200,S+1000,{o:1});
    if(c.inF){
     const dx=c.at.x-c.home.x,dy=c.at.y-c.home.y,o=c.side*30,lift=W.cups.some(x=>x!==c&&!x.inF&&x.home.x>c.home.x)?-84:0;
     const steps=lift?[[S+240,S+420,{x:0,y:lift}],[S+420,S+700,{x:dx,y:lift}],[S+700,S+860,{x:dx,y:dy}]]:dy?[[S+240,S+640,{x:dx,y:0}],[S+640,S+860,{x:dx,y:dy}]]:[[S+240,S+860,{x:dx,y:0}]];
     steps.forEach(([a,b,q])=>{tr.go(id,a,b,{t:T({...q,ox:o})});if(isB)tr.go('b',a,b,{t:PT(tapBase(W),{x:c.home.x+q.x,y:c.home.y+q.y-V.tap*SC-55})})});
    }
   });
   if(W.fridge){tr.go(P+'door',S,S+260,{t:T({ox:446,sx:-.2})});tr.go(P+'lamp',S,S+200,{o:1});tr.go(P+'fdark',S,S+240,{o:0});
    if(W.fridgeDark){tr.go(P+'door',S+880,S+1080,{t:T({ox:446,sx:1})});tr.go(P+'lamp',S+900,S+1040,{o:0});tr.go(P+'fdark',S+920,S+1120,{o:.74})}}
   W.covered.forEach((c,i)=>{
    const b=boxBase(W,i),end=to.pc['box'+i],up={x:W.idle[i],y:b.y-34};
    tr.go(boxId(i),S,S+240,{t:PT(b,up)});tr.go(boxId(i),S+240,S+680,{t:PT(b,{x:end.x,y:end.y-30})});tr.go(boxId(i),S+680,S+920,{t:PT(b,end)});
    ['blkL','blkR'].forEach((n,j)=>{const id=P+n+i;tr.go(id,S,S+240,{t:T({x:W.idle[i]+(j?14:-14),y:up.y})});tr.go(id,S+240,S+620,{t:to.m[id].t})});
   });
   days(W,tr,D.D0,D.D1,W.cups.filter(c=>c.sprouts));
  },(L,W)=>{const D=daysPlan(W);return dayCues(L,D.D0,D.D1)}),
  // Only the days and nights pass.
  grow:move('ready','after',4600,(W,tr)=>days(W,tr,300,4300,W.cups.filter(c=>c.sprouts)),(L)=>dayCues(L,300,4300)),
  // The list runs down both cups, row by row. Rows that differ light up, then the frame takes its colour.
  compare:move('ready','listed',4200,(W,tr,to)=>{
   tr.go(P+'panel',100,700,{t:T(),o:1});
   ROWS.forEach((_,n)=>{const a=850+n*520,id=P+'rowc'+n;tr.go(id,a,a+300,{o:to.m[id].o});if(to.m[P+'rowh'+n].o)tr.go(P+'rowh'+n,a+120,a+380,{o:1})});
   ['frameG','frameR'].forEach(n=>{if(to.m[P+n].o)tr.go(P+n,3550,3900,{o:1})});
  }),
  // Too much water goes into the cup, until it stands over the seeds. The warning shows.
  flood:move('ready','flooded',3000,(W,tr,to)=>{
   let t=250;const d=W.targets.length>1?420:1050;
   W.targets.forEach(c=>{t=pour(W,tr,c,c.at,t,d,W.V.hDeep,true)});
   tr.go('can',t,t+380,{t:to.m.can.t});
   const w0=Math.min(t,2380);W.targets.forEach(c=>{const id=P+'warn-'+c.k;tr.go(id,w0,w0+10,{t:T({sx:.3,sy:.3,oy:W.V.warn})});tr.go(id,w0+10,w0+260,{t:T({sx:1.15,sy:1.15,oy:W.V.warn}),o:1});tr.go(id,w0+260,w0+460,{t:T()})});
  }),
  // Days pass under the water. Nothing sprouts there.
  wait:move('flooded','drowned',3600,(W,tr)=>days(W,tr,300,3300,W.cups.filter(c=>c.sprouts&&!W.targets.includes(c))),(L)=>dayCues(L,300,3300)),
  // Water is poured off into a bowl until the seeds touch the air. The cotton stays wet.
  rescue:move('flooded','rescued',3000,(W,tr,to)=>W.targets.forEach(c=>{
   const k=c.k,V=W.V,id=P+'cup-'+k,base={x:c.at.x-c.home.x,y:c.at.y-c.home.y,ox:c.side*30},tilt=W.v==='soil'?0:c.side*17;
   tr.go(P+'bowl-'+k,0,500,{t:T(),o:1});tr.go(id,500,900,{t:T({...base,r:tilt})});
   tr.go(P+'out-'+k,820,980,{t:T(),o:1});tr.go(P+'out-'+k,1950,2100,{o:0});tr.go(P+'out-'+k,2100,2110,{t:T({sy:.01})});
   tr.go(P+'water-'+k,880,2000,{t:to.m[P+'water-'+k].t});tr.go(P+'surf-'+k,880,2000,{t:to.m[P+'surf-'+k].t,o:to.m[P+'surf-'+k].o});
   tr.go(P+'bowlw-'+k,920,2100,{t:T(),o:1});tr.go(P+'seeds-'+k,1700,2000,{t:T()});tr.go(id,2000,2400,{t:T(base)});
   tr.go(P+'warn-'+k,2100,2450,{t:T({sx:.3,sy:.3,oy:V.warn}),o:0});tr.go(P+'warn-'+k,2450,2460,{t:T()});
   tr.go(P+'airlo-'+k,2300,2800,{o:1});if(to.m[P+'lid-'+k].o===0)tr.go(P+'lid-'+k,1800,2200,{o:0});
  })),
  // The box is lifted onto small blocks. Air flows in, no light does.
  lift:move('flat','gap',2800,(W,tr,to)=>W.flatCups.forEach((c,i)=>{
   const b=boxBase(W,i),end=to.pc['box'+i];
   tr.go(boxId(i),0,620,{t:PT(b,{x:end.x,y:end.y-16})});['blkL','blkR'].forEach(n=>tr.go(P+n+i,520,1200,{t:to.m[P+n+i].t}));
   tr.go(boxId(i),1300,1850,{t:PT(b,end)});tr.go(P+'flowstop'+i,1550,1950,{o:0});tr.go(P+'flowin'+i,1900,2400,{o:1});
   [P+'airlo-'+c.k,P+'airhi-'+c.k].forEach(id=>{if(to.m[id].o)tr.go(id,2050,2650,{o:1})});
  }))
 },
 cover:s=>{
  const W=world(s),ps=pose(W,'ready'),p=P+'c-';
  const boxes=Array.from({length:W.nb},(_,i)=>{const b=ps.pc['box'+i];return b.o?'<g transform="translate('+(b.x-BW/2)+' '+b.y+') scale('+f2(BW/92)+' '+f2(BH/98)+')">'+boxInner(p)+'</g>':''}).join('');
  return '<svg viewBox="0 0 560 300" stroke="none" aria-hidden="true">'+scenery(W,ps,p).replace(/id="seed-cups-(?!c-)/g,'data-was="')+boxes+'<g transform="translate('+(CAN.x-CAN.w/2)+' '+CAN.y+')">'+canInner+'</g></svg>';
 }
});
