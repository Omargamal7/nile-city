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
  parts.push({p,carry:!!carry,n,aCount:+(digits(a,p)||0),bCount:+(digits(b,p)||0),incoming});
 }
 let first=hi;while(first>0&&!sum[first])first--;
 const offset=(a.frac.length-b.frac.length)*step;
 return {a,b,f,hi,lo,places,step,x,dot,digits,sum,carries,parts,first,offset};
}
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
 const carries=d.parts.filter(({p:k,carry})=>carry&&k<d.hi).map(({p:k,aCount,bCount})=>{
  // Ten equal cells, then one equal-area bar, travel to the next place; only that local regrouping is magnified.
  const side=Math.min(13,d.step*.24),baseX=d.x(k)-side*2.5;
  const cells=Array.from({length:10},(_,n)=>K.group('unit'+k+'-'+n,K.tile(p,baseX+(n%5)*side,180+Math.floor(n/5)*side,side-.6,n<aCount?'gold':n<aCount+bCount?'blue':'result'))).join('');
  const tray='<rect x="'+(baseX-10)+'" y="165" width="'+(side*5+20)+'" height="47" rx="9" fill="#0a2031" stroke="#f5cd7c" stroke-opacity=".6"/>';
  const bar='<rect x="'+baseX+'" y="180" width="'+(side*5)+'" height="'+(side*2)+'" rx="3" fill="'+scienceKit.url(p+'gold')+'" stroke="#ffe9a6"/>';
  return K.group('regroup'+k,K.group('tray'+k,tray)+K.group('cells'+k,cells)+K.group('bar'+k,bar+K.type(d.x(k),197,'1',17,'#17354b'),'style="opacity:0"')+K.group('ten'+k,K.type(d.x(k),178,'10',16,'#ffd595')),'style="opacity:0;transform-box:fill-box;transform-origin:center"')+
   K.group('carry'+(k+1),'<circle cx="'+d.x(k+1)+'" cy="43" r="10" fill="#ffc96c" stroke="#fff0ca"/>'+K.type(d.x(k+1),47,'1',14,'#19334b'),'style="opacity:0"');
 }).join('');
 const focus=d.parts.map(({p:k})=>K.group('focus'+k,'<rect x="'+(d.x(k)-w/2)+'" y="52" width="'+w+'" height="213" rx="9" fill="none" stroke="#ffe4a5" stroke-width="2.3"/>','style="opacity:0"')).join('');
 return K.board(p)+rails+(d.f?'<path d="M'+d.dot+' 37V269" stroke="#c5bd7c" stroke-dasharray="3 7" stroke-opacity=".6"/>':'')+K.group('aRow','<g transform="translate(0 59)">'+row(p,d,d.a,'gold','za')+'</g>')+K.type(Math.max(22,d.x(d.hi)-w*.64),150,'+',30,'#e3efd9')+'<path d="M30 219H530" stroke="#b0dce0" stroke-width="2" opacity=".67"/>'+results+(d.f?K.group('sumDot','<circle cx="'+d.dot+'" cy="258" r="4.4" fill="#dbf8df"/>','style="opacity:0"'):'')+carries+focus;
}
const bRow=(p,d)=>'<defs>'+scienceKit.grad(p+'blue',[[0,'#bcf3f4'],[32,'#65c7dd'],[100,'#3287b5']],'x2="0" y2="1"')+'</defs>'+K.group('bRow','<g transform="translate(0 18)">'+row(p,d,d.b,'blue','zb')+'</g>','style="transform-box:view-box;transform-origin:center"');
function reset(L,s,k){
 const d=layout(s);K.scale(L,'bRow',translate(k==='loose'?d.offset:0));K.scale(L,'aRow','translateX(0px)');
 const filled=k==='filled'||k==='added';
 for(const p of d.places){
  if(p<0){if(!d.digits(d.a,p))K.opacity(L,'za'+p,filled?1:0);if(!d.digits(d.b,p))K.opacity(L,'zb'+p,filled?1:0)}
  if(p<=d.first)K.opacity(L,'result'+p,k==='added'?1:0);
  K.opacity(L,'focus'+p,0);
  if(d.carries[p])K.opacity(L,'carry'+p,k==='added'?1:0);
  if(d.parts.find(t=>t.p===p).carry&&p<d.hi){K.opacity(L,'regroup'+p,0);K.scale(L,'regroup'+p,'translateX(0px)');K.opacity(L,'cells'+p,1);K.opacity(L,'bar'+p,0);K.opacity(L,'tray'+p,1);K.opacity(L,'ten'+p,1)}
 }
 if(d.f)K.opacity(L,'sumDot',k==='added'?1:0);
}
function addPlan(L,s){
 const d=layout(s),parts=d.parts.filter(t=>t.p<=d.first),ms=8800,interval=(ms-600)/Math.max(1,parts.length);
 const moves=[],cues=[];
 for(const p of d.places.filter(p=>p<0))for(const [v,n] of [[d.a,'za'],[d.b,'zb']])if(!d.digits(v,p)){
  moves.push(K.key(L,n+p,[{opacity:0},{opacity:1}],0,350));cues.push([350,()=>K.opacity(L,n+p,1)]);
 }
 parts.forEach(({p,carry,aCount,bCount},i)=>{
  const t=450+i*interval,end=t+interval*.91;
  moves.push(K.key(L,'focus'+p,[{opacity:0},{opacity:1,offset:.16},{opacity:1,offset:.72},{opacity:0}],t,end));
  if(carry&&p<d.hi){
   const delta=d.x(p+1)-d.x(p);
   // The same ten pieces become one grouped block before travelling one place left.
   moves.push(K.key(L,'regroup'+p,[{opacity:0,transform:'translate(0px,0px) scale(.92)'},{opacity:1,transform:'translate(0px,0px) scale(1)',offset:.18},{opacity:1,transform:'translate(0px,0px) scale(1)',offset:.66},{opacity:1,transform:'translate('+delta+'px,-121px) scale(.58)',offset:.9},{opacity:0,transform:'translate('+delta+'px,-146px) scale(.30)'}],t,end));
   for(let j=0;j<10;j++){
    const y=j<aCount?-60:j<aCount+bCount?-23:-105;
    moves.push(K.key(L,'unit'+p+'-'+j,[{transform:'translateY('+y+'px)',opacity:0},{transform:'translateY(0px)',opacity:1}],t+interval*.025*j,t+interval*(.24+.025*j)));
   }
   moves.push(K.key(L,'cells'+p,[{opacity:1},{opacity:1,offset:.42},{opacity:0,offset:.66},{opacity:0}],t,end));
   moves.push(K.key(L,'bar'+p,[{opacity:0},{opacity:0,offset:.43},{opacity:1,offset:.66},{opacity:1}],t,end));moves.push(K.key(L,'ten'+p,[{opacity:1},{opacity:1,offset:.43},{opacity:0,offset:.66},{opacity:0}],t,end));moves.push(K.key(L,'tray'+p,[{opacity:1},{opacity:1,offset:.65},{opacity:0,offset:.75},{opacity:0}],t,end));
   cues.push([end,()=>K.opacity(L,'carry'+(p+1),1)]);
  }
  cues.push([end,()=>{K.opacity(L,'result'+p,1);if(d.f)K.opacity(L,'sumDot',1)}]);
 });
 return {moves,cues:cues.sort((a,b)=>a[0]-b[0])};
}
scene('columns',{
 set:{a:'1.2',b:'0.34'},things:['b'],
 draw:(L,s)=>{const d=layout(s);return L.full('<g stroke="none">'+backdrop(P,d)+'</g>')+L.piece('b',K.svg(bRow(P+'b',d),'0 0 560 86'),[280,102,560,86],{tap:'Lower number',also:'disabled'})},
 states:Object.fromEntries(['loose','lined','filled','added'].map(k=>[k,(L,s)=>reset(L,s,k)])),
 moves:{
  line:{from:'loose',to:'lined',ms:1700,play:(L,s)=>[K.key(L,'bRow',[{transform:translate(layout(s).offset)},{transform:translate(-Math.sign(layout(s).offset)*4),offset:.85},{transform:translate(0)}],0,1700)]},
  fill:{from:'lined',to:'filled',ms:1700,play:(L,s)=>{const d=layout(s);return d.places.filter(p=>p<0).flatMap(p=>[[d.a,'za'],[d.b,'zb']].filter(([v])=>!d.digits(v,p)).map(([,n])=>K.key(L,n+p,[{opacity:0,transform:'translateY(-12px)'},{opacity:1,transform:'translateY(2px)',offset:.77},{opacity:1,transform:'translateY(0)'}],200,1600)))}},
  add:{from:'lined',to:'added',ms:8800,play:(L,s)=>addPlan(L,s).moves,cues:(L,s)=>addPlan(L,s).cues}
 },
 cover:s=>{const d=layout(s);return K.svg(backdrop(P+'c',d)+'<g transform="translate(0 102)">'+bRow(P+'cb',d)+'</g>')}
});
