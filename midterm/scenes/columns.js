const K=mathsKit,P='col-';
// Nonnegative decimal strings; exact integer-digit addition, including carries, without floating point.
function layout(s){
 const parse=v=>{const raw=String(v).split('.');return {whole:raw[0]||'0',frac:raw[1]||''}};
 const a=parse(s.a),b=parse(s.b),f=Math.max(a.frac.length,b.frac.length);
 const top=Math.max(a.whole.length,b.whole.length); // reserve one extra place for possible carry
 const hi=top,lo=-f,places=Array.from({length:hi-lo+1},(_,i)=>hi-i);
 const step=Math.min(62,464/(places.length+.4)),gap=f?step*.44:0,span=(places.length-1)*step+gap;
 const x=p=>280-span/2+(hi-p)*step+(p<0?gap:0),dot=x(0)+step/2+gap/2;
 const digits=(v,p)=>p>=0?v.whole[v.whole.length-1-p]??'':v.frac[-p-1]??'';
 let carry=0;const sum={},carries={},parts=[];
 for(let p=lo;p<=hi;p++){
  const incoming=carry,n=+(digits(a,p)||0)+ +(digits(b,p)||0)+incoming;
  sum[p]=n%10;carry=Math.floor(n/10);carries[p]=incoming;
  parts.push({p,carry:!!carry,n,aCount:+(digits(a,p)||0),bCount:+(digits(b,p)||0),incoming,moves:n>9&&p<hi});
 }
 let first=hi;while(first>0&&!sum[first])first--;
 const offset=(a.frac.length-b.frac.length)*step;
 return {a,b,f,hi,lo,places,step,x,dot,digits,sum,carries,parts,first,offset};
}
// Regrouping, for any column that makes ten or more: every piece of the column lies in the tray, also the one that was carried in.
// Ten of them stand in the upper row and leave as one bigger piece. The lower row holds the pieces that stay, and they become the digit below.
const PIECE=16,GAP=2;
const pink=p=>'<defs>'+scienceKit.grad(p+'carry',[[0,'#ffd3e0'],[35,'#f58fb0'],[100,'#c24f7c']],'x2="0" y2="1"')+'</defs>';
function tray(d,part){
 const w=10*PIECE+42,x=Math.max(16,Math.min(544-w,d.x(part.p)-w/2)),y=164;
 const slot=i=>[x+7+(i%10)*PIECE,y+6+(i<10?0:PIECE+7)];
 // Where a piece comes from: the upper digit, the lower digit, or the 1 above the column.
 const from=i=>i<part.aCount?['gold',81]:i<part.aCount+part.bCount?['blue',137]:['carry',45];
 return {x,y,w,h:52,slot,from,row:[x+7,y+6,10*PIECE-GAP,PIECE-GAP],label:x+w-17};
}
function regroup(p,d,part){
 const t=tray(d,part),k=part.p,[rx,ry,rw,rh]=t.row,mid=ry+rh/2;
 const pieces=Array.from({length:part.n},(_,i)=>{const [x,y]=t.slot(i);return K.group('unit'+k+'-'+i,K.tile(p,x,y,PIECE-GAP,t.from(i)[0]),'style="transform-box:fill-box;transform-origin:center"')}).join('');
 const number=(name,y,v,fill)=>K.group(name+k,K.type(t.label,y,v,17,fill),'style="opacity:0"');
 return K.group('regroup'+k,'<rect x="'+t.x+'" y="'+t.y+'" width="'+t.w+'" height="'+t.h+'" rx="9" fill="#0a2031" fill-opacity=".97" stroke="#f5cd7c" stroke-opacity=".7"/>'+
  K.group('ring'+k,'<rect x="'+(rx-3)+'" y="'+(ry-3)+'" width="'+(rw+6)+'" height="'+(rh+6)+'" rx="5" fill="none" stroke="#ff9dbd" stroke-width="2"/>','style="opacity:0"')+
  number('all',t.y+33,part.n,'#fff3d2')+number('ten',mid+6,'10','#ffb3cb')+number('rest',mid+PIECE+13,part.n-10,'#fff3d2')+pieces,'style="opacity:0"')+
  K.group('bar'+k,'<rect x="'+rx+'" y="'+ry+'" width="'+rw+'" height="'+rh+'" rx="4" fill="'+scienceKit.url(p+'carry')+'" stroke="#ffe3ec" stroke-width="1.4"/>'+Array.from({length:9},(_,i)=>'<path d="M'+(rx+(i+1)*rw/10)+' '+(ry+2)+'v'+(rh-4)+'" stroke="#fff" stroke-opacity=".4"/>').join(''),'style="opacity:0;transform-box:fill-box;transform-origin:center"');
}
const regroups=(p,d)=>d.parts.filter(t=>t.moves).map(t=>regroup(p,d,t)).join('');
// The clock eases every movement as a whole. A list of frames that shares one time with others needs its own even clock: this turns a real moment into the eased one.
const ease=u=>{let a=0,b=1;const B=(s,p,q)=>3*(1-s)*(1-s)*s*p+3*(1-s)*s*s*q+s*s*s;for(let i=0;i<30;i++){const m=(a+b)/2;B(m,.4,.3)<u?a=m:b=m}return B(a,0,1)};
const timed=frames=>frames.map(([u,f])=>({...f,offset:u<=0?0:u>=1?1:ease(u),easing:'ease-in-out'}));
const translate=offset=>'translateX('+offset+'px)';
function row(p,d,v,color,missing){
 const w=Math.max(14,d.step*.84),h=45;
 return d.places.map(k=>{
  const n=d.digits(v,k),pad=k<0&&n==='';
  return n!==''?K.chip(p,d.x(k),0,w,h,n,color):pad?K.group(missing+String(k),K.chip(p,d.x(k),0,w,h,'0',color),'style="opacity:0"'):'';
 }).join('')+(d.f?'<circle cx="'+d.dot+'" cy="35" r="4.4" fill="#f8e7a8"/>':'');
}
function backdrop(p,d,cover=false){
 const w=d.step*.88;
 const rails=d.places.map(k=>'<rect x="'+(d.x(k)-w/2)+'" y="17" width="'+w+'" height="256" rx="8" fill="#7998a9" fill-opacity=".065" stroke="#a7dbe8" stroke-opacity=".12"/>'+K.type(d.x(k),31,k===0?'1':k>0?'1'+'0'.repeat(k):'0.'+'0'.repeat(-k-1)+'1',Math.min(17,d.step*.3),'#c8dce2')).join('');
 const results=d.parts.map(({p:k})=>k>d.first?'':K.group('result'+k,K.chip(p,d.x(k),224,w,43,d.sum[k],'result'),'style="opacity:0"')).join('');
 const carries=d.parts.filter(t=>t.moves).map(({p:k})=>K.group('carry'+(k+1),'<circle cx="'+d.x(k+1)+'" cy="45" r="10" fill="'+scienceKit.url(p+'carry')+'" stroke="#ffe3ec"/>'+K.type(d.x(k+1),50,'1',14,'#3a1026'),'style="opacity:0"')).join('');
 const focus=d.parts.map(({p:k})=>K.group('focus'+k,'<rect x="'+(d.x(k)-w/2)+'" y="52" width="'+w+'" height="213" rx="9" fill="none" stroke="#ffe4a5" stroke-width="2.3"/>','style="opacity:0"')).join('');
 return K.board(p)+pink(p)+rails+(d.f?'<path d="M'+d.dot+' 37V269" stroke="#c5bd7c" stroke-dasharray="3 7" stroke-opacity=".6"/>':'')+K.group('aRow','<g transform="translate(0 59)">'+row(p,d,d.a,'gold','za')+'</g>')+K.type(Math.max(22,d.x(d.hi)-w*.64),144,'+',30,'#e3efd9')+'<path d="M30 219H530" stroke="#b0dce0" stroke-width="2" opacity=".67"/>'+results+(d.f?K.group('sumDot','<circle cx="'+d.dot+'" cy="258" r="4.4" fill="#dbf8df"/>','style="opacity:0"'):'')+carries+focus;
}
const bRow=(p,d)=>'<defs>'+scienceKit.grad(p+'blue',[[0,'#bcf3f4'],[32,'#65c7dd'],[100,'#3287b5']],'x2="0" y2="1"')+'</defs>'+K.group('bRow','<g transform="translate(0 12)">'+row(p,d,d.b,'blue','zb')+'</g>','style="transform-box:view-box;transform-origin:center"');
function reset(L,s,k){
 const d=layout(s);K.scale(L,'bRow',translate(k==='loose'?d.offset:0));K.scale(L,'aRow','translateX(0px)');
 const filled=k==='filled'||k==='added';
 for(const p of d.places){
  if(p<0){if(!d.digits(d.a,p))K.opacity(L,'za'+p,filled?1:0);if(!d.digits(d.b,p))K.opacity(L,'zb'+p,filled?1:0)}
  if(p<=d.first)K.opacity(L,'result'+p,k==='added'?1:0);
  K.opacity(L,'focus'+p,0);
  if(d.carries[p])K.opacity(L,'carry'+p,k==='added'?1:0);
 }
 if(d.f)K.opacity(L,'sumDot',k==='added'?1:0);
 // With movement switched off nobody sees the pieces move. So the last picture keeps the first tray open: ten in the ring, and the rest.
 const carried=d.parts.filter(t=>t.moves),open=k==='added'&&L.still()?carried[0]:null;
 for(const t of carried){
  const on=t===open?1:0;
  K.opacity(L,'regroup'+t.p,on);K.opacity(L,'bar'+t.p,0);K.opacity(L,'all'+t.p,0);for(const n of ['ring','ten','rest'])K.opacity(L,n+t.p,on);
  for(let i=0;i<t.n;i++){K.opacity(L,'unit'+t.p+'-'+i,1);K.scale(L,'unit'+t.p+'-'+i,'none')}
 }
}
const ADD=11000;
function addPlan(L,s){
 const d=layout(s),parts=d.parts.filter(t=>t.p<=d.first),weight=t=>t.moves?3.6:1,one=(ADD-600)/parts.reduce((n,t)=>n+weight(t),0);let start=450;
 const moves=[],cues=[];
 for(const p of d.places.filter(p=>p<0))for(const [v,n] of [[d.a,'za'],[d.b,'zb']])if(!d.digits(v,p)){
  moves.push(K.key(L,n+p,[{opacity:0},{opacity:1}],0,350));cues.push([350,()=>K.opacity(L,n+p,1)]);
 }
 parts.forEach(part=>{
  const p=part.p,t=start,end=t+one*weight(part)*.95;start+=one*weight(part);let shown=end;
  moves.push(K.key(L,'focus'+p,timed([[0,{opacity:0}],[.05,{opacity:1}],[.94,{opacity:1}],[1,{opacity:0}]]),t,end));
  if(part.moves){
   const g=tray(d,part),at=u=>t+(end-t)*u,add=(name,frames)=>moves.push(K.key(L,name+p,timed(frames),t,end));
   const fade=(name,on,full,hold,off)=>add(name,[[0,{opacity:0}],[on,{opacity:0}],[full,{opacity:1}],[hold,{opacity:1}],[off,{opacity:0}],[1,{opacity:0}]]);
   add('regroup',[[0,{opacity:0}],[.04,{opacity:1}],[.95,{opacity:1}],[1,{opacity:0}]]);
   for(let i=0;i<part.n;i++){
    const [x,y]=g.slot(i),dx=d.x(p)-x-PIECE/2,dy=g.from(i)[1]-y-PIECE/2,a=.05+.21*i/(part.n-1),there={opacity:1,transform:'translate(0px,0px) scale(1)'},away={opacity:0,transform:'translate('+dx+'px,'+dy+'px) scale(.8)'};
    const leave=i<10?[[.62,there],[.64,{...there,opacity:0}],[1,{...there,opacity:0}]]
     :[[.82,there],[.92,{opacity:.9,transform:'translate('+dx+'px,'+(245-y-PIECE/2)+'px) scale(.7)'}],[.95,{opacity:0,transform:'translate('+dx+'px,'+(245-y-PIECE/2)+'px) scale(.7)'}],[1,{opacity:0,transform:'translate('+dx+'px,'+(245-y-PIECE/2)+'px) scale(.7)'}]];
    moves.push(K.key(L,'unit'+p+'-'+i,timed([[0,away],[a,away],[a+.02,{...away,opacity:1}],[a+.09,there],...leave]),t,end));
   }
   fade('all',.36,.38,.45,.47);fade('ring',.47,.5,.57,.62);fade('ten',.47,.5,.62,.66);
   fade('rest',.47,.5,.9,.94);
   // The ten pieces are one bigger piece now. It moves to the next column and is the 1 above it.
   const [rx,ry,rw,rh]=g.row,go='translate('+(d.x(p+1)-rx-rw/2)+'px,'+(45-ry-rh/2)+'px) scale(.12,1.3)',stay='translate(0px,0px) scale(1,1)';
   add('bar',[[0,{opacity:0,transform:stay}],[.57,{opacity:0,transform:stay}],[.62,{opacity:1,transform:stay}],[.66,{opacity:1,transform:stay}],[.79,{opacity:1,transform:go}],[.82,{opacity:0,transform:go}],[1,{opacity:0,transform:go}]]);
   cues.push([at(.79),()=>K.opacity(L,'carry'+(p+1),1)]);shown=at(.92);
  }
  cues.push([shown,()=>{K.opacity(L,'result'+p,1);if(d.f)K.opacity(L,'sumDot',1)}]);
 });
 return {moves,cues:cues.sort((a,b)=>a[0]-b[0])};
}
scene('columns',{
 set:{a:'1.2',b:'0.34'},things:['b'],
 draw:(L,s)=>{const d=layout(s);return L.full('<g stroke="none">'+backdrop(P,d)+'</g>')+L.piece('b',K.svg(bRow(P+'b',d),'0 0 560 86'),[280,102,560,86],{tap:'Lower number',also:'disabled'})+L.full('<g stroke="none">'+regroups(P,d)+'</g>')},
 states:Object.fromEntries(['loose','lined','filled','added'].map(k=>[k,(L,s)=>reset(L,s,k)])),
 moves:{
  line:{from:'loose',to:'lined',ms:1700,play:(L,s)=>[K.key(L,'bRow',[{transform:translate(layout(s).offset)},{transform:translate(-Math.sign(layout(s).offset)*4),offset:.85},{transform:translate(0)}],0,1700)]},
  fill:{from:'lined',to:'filled',ms:1700,play:(L,s)=>{const d=layout(s);return d.places.filter(p=>p<0).flatMap(p=>[[d.a,'za'],[d.b,'zb']].filter(([v])=>!d.digits(v,p)).map(([,n])=>K.key(L,n+p,[{opacity:0,transform:'translateY(-12px)'},{opacity:1,transform:'translateY(2px)',offset:.77},{opacity:1,transform:'translateY(0)'}],200,1600)))}},
  add:{from:'lined',to:'added',ms:ADD,play:(L,s)=>addPlan(L,s).moves,cues:(L,s)=>addPlan(L,s).cues}
 },
 cover:s=>{const d=layout(s);return K.svg(backdrop(P+'c',d)+'<g transform="translate(0 102)">'+bRow(P+'cb',d)+'</g>')}
});
