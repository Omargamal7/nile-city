// Decimal subtraction, using exact place digits; written marks and physical pieces tell the same story.
const K=mathsKit,P='cmin-',MS=12000;
const parse=v=>{const s=String(v).trim().replace(/,/g,'');if(!/^\d+(\.\d*)?$/.test(s))throw Error('columns-minus expects a nonnegative decimal');const [w,f='']=s.split('.');return {w:w.replace(/^0+(?=\d)/,''),f}};
const place=p=>p===0?'1':p>0?'1'+'0'.repeat(p):'0.'+'0'.repeat(-p-1)+'1';
function layout(s){
 const a=parse(s.a),b=parse(s.b),f=Math.max(a.f.length,b.f.length),hi=Math.max(a.w.length,b.w.length)-1,lo=-f;
 const places=Array.from({length:hi-lo+1},(_,i)=>hi-i),step=Math.min(70,450/(places.length+.6)),gap=f?step*.47:0,span=(places.length-1)*step+gap;
 const x=p=>280-span/2+(hi-p)*step+(p<0?gap:0),dot=x(0)+step/2+gap/2;
 const raw=(v,p)=>p>=0?v.w[v.w.length-1-p]??'':v.f[-p-1]??'';
 const av={},bv={},events=[],out={},marks={};for(const p of places){av[p]=+(raw(a,p)||0);bv[p]=+(raw(b,p)||0)}
 for(let p=lo;p<=hi;p++){
  if(av[p]<bv[p]){
   let q=p+1;while(q<=hi&&av[q]===0)q++;if(q>hi)throw Error('columns-minus expects a >= b');
   for(let d=q;d>p;d--){const n=events.length,donor=av[d],receiver=av[d-1];av[d]--;av[d-1]+=10;events.push({kind:'borrow',n,p:d-1,from:d,donor,receiver,afterDonor:av[d],afterReceiver:av[d-1],oldDonor:marks[d],oldReceiver:marks[d-1]});marks[d]='mark'+n+'d';marks[d-1]='mark'+n+'r'}
  }
  const n=events.length;out[p]=av[p]-bv[p];events.push({kind:'take',n,p,amount:av[p],take:bv[p],left:out[p]});
 }
 let first=hi;while(first>0&&out[first]===0)first--;
 const recap=events.find(e=>e.kind==='take'&&e.amount>=10)||events.find(e=>e.kind==='take'&&e.take>0)||events.find(e=>e.kind==='take');
 return {a,b,f,hi,lo,places,step,x,dot,raw,events,out,marks,first,recap};
}
const hidden=(name,body,extra='')=>K.group(name,body,'style="opacity:0;transform-box:fill-box;transform-origin:center" '+extra);
const show=(L,name,on)=>K.opacity(L,name,on?1:0);
const shift=(x,y)=>`translate(${x}px,${y}px)`;
const piece=16,space=19;
const leftSlot=i=>[49+(i%10)*space,173+Math.floor(i/10)*22];
const rightSlot=i=>[345+(i%9)*space,173+Math.floor(i/9)*22];
const label=(x,y,t,size=16,fill='#e9f4f1')=>K.type(x,y,String(t),size,fill,`style="fill:${fill}!important"`);
const box=(x,y,w,h,fill='#0a2031',stroke='#709baf')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="9" fill="${fill}" stroke="${stroke}" stroke-opacity=".82"/>`;
function pieceArt(p,x,y,color='gold'){return K.tile(p,x,y,piece,color)}
function takePanel(p,d,e){
 const n=e.n,tiles=Array.from({length:e.amount},(_,i)=>{const [x,y]=leftSlot(i);return K.group(`take${n}-${i}`,pieceArt(p,x,y),'style="transform-box:fill-box;transform-origin:center"')}).join('');
 return hidden('panel'+n,box(29,146,502,78,'#091d2d','#94c6cd')+box(38,166,231,51,'#132b39','#e8bd78')+box(333,166,187,51,'#102b3d','#6ebed6')+
 label(154,161,e.amount,16,'#ffe1a1')+label(301,195,'→',25,'#c6e1e5')+label(427,161,e.take,16,'#a4ebf5')+
 hidden('rest'+n,box(124,148,60,18,'#153e3d','#8edac1')+label(154,162,e.left,16,'#a9f4c9')+label(290,161,`${e.amount} − ${e.take} = ${e.left}`,15,'#a9f4c9'))+tiles+(e.left===0?hidden('zero'+n,label(154,195,'0',24,'#a9f4c9')):''));
}
// A single bigger unit is partitioned into ten equal smaller units, not ten new units.
function borrowPanel(p,d,e){
 const n=e.n,rx=312,ry=183,w=10*space-3,barX=57,barY=183;
 const cells=Array.from({length:10},(_,i)=>hidden(`split${n}-${i}`,pieceArt(p,rx+i*space,ry))).join('');
 const grid=Array.from({length:9},(_,i)=>`<path d="M${barX+(i+1)*space} ${barY+1}v${piece-2}" stroke="#ffe3b0" stroke-opacity=".55"/>`).join('');
 const rod=hidden('rod'+n,`<rect x="${barX}" y="${barY+2}" width="${w}" height="${piece}" rx="4" fill="#081625"/><rect x="${barX}" y="${barY}" width="${w}" height="${piece}" rx="4" fill="${scienceKit.url(p+'gold')}" stroke="#fff0cd"/>`+grid);
 return hidden('panel'+n,box(29,146,502,78,'#091d2d','#e8bd78')+label(149,164,`1 × ${place(e.from)}`,17,'#ffe1a1')+label(407,164,`10 × ${place(e.p)}`,17,'#ffe1a1')+label(276,195,'→',28,'#ffe1a1')+rod+cells+hidden('landing'+n,label(407,216,`${e.receiver} + 10`,16,'#a9f4c9')));
}
function art(p,d){
 const {x,step,places,f,dot}=d,w=step*.84,h=34;
 const header=places.map(k=>`<rect x="${x(k)-w/2}" y="12" width="${w}" height="130" rx="8" fill="#93bacb" fill-opacity=".06" stroke="#91c8dc" stroke-opacity=".13"/>`+label(x(k),22,place(k),Math.min(16,step/(place(k).length*.66)),'#a5bfce')).join('');
 const row=(v,y,color,pad)=>places.map(k=>{const n=d.raw(v,k);return n!==''?K.chip(p,x(k),y,w,h,n,color):k<0?hidden(pad+k,K.chip(p,x(k),y,w,h,'0',color)):''}).join('');
 const marks=d.events.filter(e=>e.kind==='borrow').map(e=>hidden('mark'+e.n+'d',label(x(e.from),43,e.afterDonor,Math.min(21,step*.48),'#ffb6cc'))+hidden('mark'+e.n+'r',label(x(e.p),43,e.afterReceiver,Math.min(21,step*.48),'#ffb6cc'))).join('');
 const strike=places.map(k=>hidden('strike'+k,`<path d="M${x(k)-w*.43} 77l${w*.86} -20" stroke="#7b2441" stroke-width="2.8" stroke-linecap="round"/>`)).join('');
 const focus=places.map(k=>hidden('focus'+k,`<rect x="${x(k)-w/2}" y="42" width="${w}" height="98" rx="8" fill="none" stroke="#ffe4a5" stroke-width="2.3"/>`)).join('');
 const results=places.filter(k=>k<=d.first).map(k=>hidden('result'+k,K.chip(p,x(k),246,w,34,d.out[k],'result'))).join('');
 const decimal=f?`<path d="M${dot} 30V141M${dot} 229V288" stroke="#efce8b" opacity=".6" stroke-dasharray="3 5"/><circle cx="${dot}" cy="72" r="3.8" fill="#ffe3a0"/><circle cx="${dot}" cy="121" r="3.8" fill="#ffe3a0"/>`:'';
 return K.board(p)+header+decimal+row(d.a,48,'gold','za')+row(d.b,97,'blue','zb')+label(Math.max(23,x(d.hi)-w*.8),121,'−',26)+marks+strike+focus+`<path d="M29 234H531" stroke="#c2e7eb" stroke-width="2" opacity=".7"/>`+results+(f?hidden('resultdot',`<circle cx="${dot}" cy="272" r="3.8" fill="#b2f2cc"/>`):'')+
 d.events.map(e=>e.kind==='borrow'?borrowPanel(p,d,e):takePanel(p,d,e)).join('');
}
function reset(L,s,state){
 const d=layout(s),filled=state!=='lined',done=state==='done';
 for(const k of d.places){for(const [v,id] of [[d.a,'za'],[d.b,'zb']])if(k<0&&!d.raw(v,k)){show(L,id+k,filled);K.scale(L,id+k,'none')}
  show(L,'strike'+k,done&&!!d.marks[k]);show(L,'focus'+k,false);if(k<=d.first)show(L,'result'+k,done);
 }
 if(d.f)show(L,'resultdot',done);
 for(const e of d.events){const n=e.n,isRecap=done&&L.still()&&e===d.recap;show(L,'panel'+n,isRecap);if(e.kind==='borrow'){
  show(L,'mark'+n+'d',done&&d.marks[e.from]==='mark'+n+'d');show(L,'mark'+n+'r',done&&d.marks[e.p]==='mark'+n+'r');show(L,'rod'+n,false);show(L,'landing'+n,false);K.scale(L,'rod'+n,'none');for(let i=0;i<10;i++){show(L,'split'+n+'-'+i,false);K.scale(L,'split'+n+'-'+i,'none')}
 }else{show(L,'rest'+n,isRecap);if(e.left===0){show(L,'zero'+n,isRecap);K.scale(L,'zero'+n,'none')}for(let i=0;i<e.amount;i++){const [sx,sy]=leftSlot(i),[tx,ty]=i<e.take?rightSlot(i):leftSlot(i-e.take);K.scale(L,'take'+n+'-'+i,isRecap?shift(tx-sx,ty-sy):'none');show(L,'take'+n+'-'+i,true)}}}
}
// The engine eases time across each movement. Convert desired real offsets to its eased positions.
const ease=u=>{let a=0,b=1;const cubic=(t,p,q)=>3*(1-t)*(1-t)*t*p+3*(1-t)*t*t*q+t*t*t;for(let i=0;i<30;i++){const m=(a+b)/2;cubic(m,.4,.3)<u?a=m:b=m}return cubic((a+b)/2,0,1)};
const frames=xs=>xs.map(([u,o])=>({...o,offset:u===0?0:u===1?1:ease(u),easing:'ease-in-out'}));
function pads(L,d,dur){const a=[];for(const k of d.places.filter(k=>k<0))for(const [v,id] of [[d.a,'za'],[d.b,'zb']])if(!d.raw(v,k))a.push(K.key(L,id+k,[{opacity:0,transform:'translateY(-12px)'},{opacity:1,transform:'translateY(0px)',offset:.85},{opacity:1,transform:'translateY(0px)'}],80,dur));return a}
function padCues(L,d,dur){return d.places.filter(k=>k<0).flatMap(k=>[[d.a,'za'],[d.b,'zb']].filter(([v])=>!d.raw(v,k)).map(([,id])=>[dur,()=>{show(L,id+k,true);K.scale(L,id+k,'none')}]))}
function plan(L,s){
 const d=layout(s),moves=pads(L,d,480),cues=padCues(L,d,480),fixed=new Set(),weight=e=>e.kind==='borrow'?2.5:e.amount||e.take?2:.95,total=d.events.reduce((a,e)=>a+weight(e),0);let start=560;
 // Complex subtractions get proportionally more of the twelve-second clock. All stages have a distinct hold for the quantity, transfer and result.
 for(const e of d.events){const n=e.n,t=start,span=(MS-850)*weight(e)/total,end=t+span;start=end;const at=u=>t+span*u,add=(id,f)=>{if(fixed.has(id))throw Error('duplicate movement '+id);fixed.add(id);moves.push(K.key(L,id,frames(f),t,end))};
  const panel='panel'+n;add(panel,[[0,{opacity:0}],[.06,{opacity:1}],[.97,{opacity:1}],[1,{opacity:0}]]);
  cues.push([t,()=>show(L,'focus'+e.p,true)],[end,()=>show(L,'focus'+e.p,false)]);
  if(e.kind==='borrow'){
   cues.push([t,()=>show(L,'focus'+e.from,true)],[end,()=>show(L,'focus'+e.from,false)]);
   const dx=d.x(e.from)-150,dy=62-190,there={opacity:1,transform:'translate(0px,0px)'},source={opacity:0,transform:shift(dx,dy)+' scale(.22,.7)'};
   add('rod'+n,[[0,source],[.05,{...source,opacity:1}],[.21,there],[.41,there],[.48,{...there,opacity:0}],[1,{...there,opacity:0}]]);
   // Exactly ten pieces separate from the ten sections of the one rod and travel across together.
   for(let i=0;i<10;i++){const ori={opacity:0,transform:shift(57-312,0)},split={...ori,opacity:1},land={opacity:1,transform:'translate(0px,0px)'},to={opacity:0,transform:shift(d.x(e.p)-312-i*space-piece/2,62-183-piece/2)+' scale(.5)'};
    add(`split${n}-${i}`,[[0,ori],[.41,ori],[.48,split],[.68,land],[.81,land],[.93,{...to,opacity:1}],[.98,to],[1,to]])}
   add('landing'+n,[[0,{opacity:0}],[.68,{opacity:0}],[.73,{opacity:1}],[.89,{opacity:1}],[1,{opacity:0}]]);
   cues.push([at(.48),()=>{if(e.oldDonor)show(L,e.oldDonor,false);show(L,'mark'+n+'d',true);show(L,'strike'+e.from,true)}],[at(.94),()=>{if(e.oldReceiver)show(L,e.oldReceiver,false);show(L,'mark'+n+'r',true);show(L,'strike'+e.p,true)}]);
  }else{
   const visible=e.p<=d.first;
   for(let i=0;i<e.amount;i++){const [sx,sy]=leftSlot(i),[tx,ty]=i<e.take?rightSlot(i):leftSlot(i-e.take),land=shift(tx-sx,ty-sy),origin=shift(d.x(e.p)-sx-piece/2,68-sy-piece/2)+' scale(.5)';
    // Removed pieces stay in the blue tray. Each remaining piece first counts in the left tray,
    // then settles into its own written answer chip. The chip appears while the pieces arrive.
    const settle=shift(d.x(e.p)-sx-piece/2,263-sy-piece/2)+' scale(.38)';
    const tail=i>=e.take&&visible?[[.77,{opacity:1,transform:land}],[.91,{opacity:.9,transform:settle}],[.965,{opacity:0,transform:settle}],[1,{opacity:0,transform:settle}]]:[[1,{opacity:1,transform:land}]];
    add('take'+n+'-'+i,[[0,{opacity:0,transform:origin}],[.05,{opacity:1,transform:origin}],[.23,{opacity:1,transform:'translate(0px,0px)'}],[.38,{opacity:1,transform:'translate(0px,0px)'}],[.63,{opacity:1,transform:land}],...tail])}
   add('rest'+n,[[0,{opacity:0}],[.63,{opacity:0}],[.70,{opacity:1}],[.87,{opacity:1}],[.95,{opacity:0}],[1,{opacity:0}]]);
   // An empty tray is zero, not a fake physical piece. Its numeral moves down instead.
   if(e.left===0){
    const settle=shift(d.x(e.p)-154,263-188);
    add('zero'+n,visible?[[0,{opacity:0,transform:'translate(0px,0px)'}],[.63,{opacity:0,transform:'translate(0px,0px)'}],[.7,{opacity:1,transform:'translate(0px,0px)'}],[.77,{opacity:1,transform:'translate(0px,0px)'}],[.91,{opacity:.9,transform:settle}],[.965,{opacity:0,transform:settle}],[1,{opacity:0,transform:settle}]]:[[0,{opacity:0}],[.63,{opacity:0}],[.7,{opacity:1}],[.97,{opacity:1}],[1,{opacity:0}]]);
   }
   if(visible){
    add('result'+e.p,[[0,{opacity:0}],[.89,{opacity:0}],[.95,{opacity:1}],[1,{opacity:1}]]);
    cues.push([at(.91),()=>{if(d.f)show(L,'resultdot',true)}],[end,()=>show(L,'result'+e.p,true)]);
   }
  }
 }
 return {moves,cues:cues.sort((a,b)=>a[0]-b[0])};
}
scene('columns-minus',{
 set:{a:'0.2',b:'0.05'},things:[],draw:(L,s)=>L.full('<g stroke="none">'+art(P,layout(s))+'</g>'),
 states:Object.fromEntries(['lined','filled','done'].map(k=>[k,(L,s)=>reset(L,s,k)])),
 moves:{fill:{from:'lined',to:'filled',ms:2200,play:(L,s)=>pads(L,layout(s),1750),cues:(L,s)=>padCues(L,layout(s),1750)},subtract:{from:'lined',to:'done',ms:MS,play:(L,s)=>plan(L,s).moves,cues:(L,s)=>plan(L,s).cues}},
 cover:s=>K.svg('<g stroke="none">'+art(P+'c-',layout(s))+'</g>')
});
