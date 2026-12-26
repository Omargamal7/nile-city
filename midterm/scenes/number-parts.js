// A chest holds one exact written value; its separate tiles remain the same value.
// Parts stay as strings, including terminal zeroes and any supplied unit.
const NP=mathsKit, NPID='number-parts-';
const npEsc=v=>String(v).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const npT=(x,y,v,size=28,c='#e4f7f6',extra='')=>NP.type(x,y,npEsc(v),size,c,'stroke="none" '+extra);
const npG=(id,b,o=1)=>NP.group(id,b,'style="opacity:'+o+';transform-box:view-box;transform-origin:0 0"');
const npBox=(x,y,w,h,c,st='#6fabb4',r=11)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'" stroke="'+st+'" stroke-width="1.25"/>';
function npLayout(values){
 const n=values.length;
 // Common five-part decompositions fit one row with 22+ SVG unit numbers.
 // Longer written values can use two rows, preserving every plus between terms.
 const long=values.some(v=>String(v).length>6),cols=Math.min(Math.max(1,n),long?3:5),rows=Math.ceil(n/cols);
 const h=rows>2?Math.max(32,120/rows-8):rows===2?49:70,y0=rows===1?207:171;
 const gap=28,w=Math.min(142,(504-(cols-1)*gap)/cols);
 return values.map((v,i)=>{
  const row=Math.floor(i/cols),col=i%cols,k=Math.min(cols,n-row*cols),span=k*w+(k-1)*gap,start=280-span/2;
  const x=start+w/2+col*(w+gap),y=y0+row*(h+13);
  return {v:String(v),x,y,w,h,plus:i?{x:col?x-w/2-gap/2:Math.max(18,start-15),y}:null};
 });
}
function npSets(s){return {n:String(s.n??''),a:npLayout(Array.isArray(s.parts)?s.parts:[]),b:npLayout(Array.isArray(s.next)&&s.next.length?s.next:s.parts||[])}}
const npTile=(p,t,color)=>npBox(t.x-t.w/2,t.y-t.h/2+6,t.w,t.h,'#061827','#061827',8)+npBox(t.x-t.w/2,t.y-t.h/2,t.w,t.h,'url(#'+p+color+')','#dbf6ed',8)+
 '<path d="M'+(t.x-t.w/2+8)+' '+(t.y-t.h/2+6)+'h'+(t.w-16)+'" stroke="#fff6ca" stroke-width="1.3" stroke-opacity=".8" stroke-linecap="round"/>'+
 npT(t.x,t.y+9,t.v,Math.min(30,t.h*.57,Math.max(20,(t.w-15)/(Math.max(1,t.v.length)*.59))),'#173245','data-part-label="1" data-max="'+(t.w-14)+'"');
function npArt(p,l){
 let art=NP.board(p);
 art+=npBox(99,40,362,110,'#0a2130','#719ba7',20)+npBox(108,48,344,94,'#263f50','#8cb5ba',16);
 art+=npG('lid','<path d="M109 63Q116 43 138 41H421Q444 43 451 63V91H109Z" fill="url(#'+p+'gold)" stroke="#ffe5ab" stroke-width="1.6"/><path d="M123 54H436" stroke="#fff0c6" stroke-width="2" stroke-linecap="round"/><rect x="261" y="72" width="38" height="22" rx="5" fill="#704f28" stroke="#eac78b" stroke-width="1.3"/><circle cx="280" cy="82" r="3.5" fill="#e8c98b"/>');
 art+=npG('opening',npBox(113,83,334,53,'#081a26','#9db4ad',13)+'<path d="M119 129H440" stroke="#93cfbd" stroke-width="2.1" stroke-opacity=".6"/>',0);
 // Number written on the chest stays in place for every state, including recut.
 const valuePlate=npBox(153,96,254,43,'#183a48','#a5ced0',9)+npT(280,125,l.n,Math.min(32,Math.max(20,224/(Math.max(1,l.n.length)*.61))),'#effcf6','data-main-label="1" data-max="236"');
 for(const [key,arr] of [['a',l.a],['b',l.b]]){
  for(let i=0;i<arr.length;i++){
   const t=arr[i];art+=npG(key+i,npTile(p,t,key==='a'?'gold':'result'),0);
   if(t.plus)art+=npG(key+'plus'+i,npT(t.plus.x,t.plus.y+9,'+',30,'#bce5df'),0);
  }
 }
 return '<g stroke="none">'+art+valuePlate+'</g>';
}
const npMove=(x,y,s=1)=>'translate('+x+'px,'+y+'px) scale('+s+')';
const npOrig=t=>npMove(280-t.x,158-t.y);
const npShow=(L,n,o)=>NP.opacity(L,n,o);
function npFit(L){
 L.all('[data-max]').forEach(e=>{
  e.removeAttribute('textLength');e.removeAttribute('lengthAdjust');
  const max=Number(e.getAttribute('data-max'));if(e.getComputedTextLength()>max){e.setAttribute('textLength',max);e.setAttribute('lengthAdjust','spacingAndGlyphs')}
 });
}
function npState(L,s,name){
 const l=npSets(s),whole=name==='whole',active=name==='recut'?'b':'a';
 NP.scale(L,'lid',whole?npMove(0,0):npMove(0,-21));
 npShow(L,'lid',1);npShow(L,'opening',whole?0:1);
 for(const [key,arr] of [['a',l.a],['b',l.b]])for(let i=0;i<arr.length;i++){
  const visible=!whole&&key===active;npShow(L,key+i,visible?1:0);NP.scale(L,key+i,visible?npMove(0,0):npOrig(arr[i]));
  if(i)npShow(L,key+'plus'+i,visible?1:0);
 }
 npFit(L);L.one('#box').disabled=true;
}
const npCurve=u=>{let a=0,b=1;const c=(t,p,q)=>3*(1-t)*(1-t)*t*p+3*(1-t)*t*t*q+t*t*t;for(let i=0;i<24;i++){const m=(a+b)/2;c(m,.4,.3)<u?a=m:b=m}return c((a+b)/2,0,1)};
const npFrames=a=>a.map(([u,v])=>({...v,offset:u===0?0:u===1?1:npCurve(u),easing:'ease-in-out'}));
function npPlan(L,s,mode){
 const l=npSets(s),open=mode==='open',ms=open?4400:5800,moves=[],add=(id,a)=>moves.push(NP.key(L,id,npFrames(a),0,ms));
 if(open){
  add('lid',[[0,{transform:npMove(0,0)}],[.07,{transform:npMove(0,0)}],[.23,{transform:npMove(0,-21)}],[1,{transform:npMove(0,-21)}]]);
  add('opening',[[0,{opacity:0}],[.07,{opacity:0}],[.23,{opacity:1}],[1,{opacity:1}]]);
 }else{
  add('lid',[[0,{transform:npMove(0,-21)}],[.4,{transform:npMove(0,-21)}],[.49,{transform:npMove(0,0)}],[.55,{transform:npMove(0,0)}],[.67,{transform:npMove(0,-21)}],[1,{transform:npMove(0,-21)}]]);
  add('opening',[[0,{opacity:1}],[.4,{opacity:1}],[.49,{opacity:0}],[.55,{opacity:0}],[.67,{opacity:1}],[1,{opacity:1}]]);
  // Each old tile returns into the original chest, before the second split.
  const span=.30/Math.max(1,l.a.length);
  for(let i=0;i<l.a.length;i++){
   const t=l.a[i],st=.07+i*span,arr=st+span*.80;
   add('a'+i,[[0,{opacity:1,transform:npMove(0,0)}],[st,{opacity:1,transform:npMove(0,0)}],[arr,{opacity:1,transform:npOrig(t)}],[arr+span*.17,{opacity:0,transform:npOrig(t)}],[1,{opacity:0,transform:npOrig(t)}]]);
   if(i)add('aplus'+i,[[0,{opacity:1}],[Math.max(.015,st-span),{opacity:1}],[Math.max(.04,st-span+.06),{opacity:0}],[1,{opacity:0}]]);
  }
 }
 const key=open?'a':'b',arr=open?l.a:l.b,start=open?.24:.66,span=(open?.64:.25)/Math.max(1,arr.length);
 for(let i=0;i<arr.length;i++){
  const t=arr[i],st=start+i*span,end=st+span*.8;
  add(key+i,[[0,{opacity:0,transform:npOrig(t)}],[st,{opacity:0,transform:npOrig(t)}],[st+span*.18,{opacity:1,transform:npOrig(t)}],[end,{opacity:1,transform:npMove(0,0)}],[1,{opacity:1,transform:npMove(0,0)}]]);
  if(i)add(key+'plus'+i,[[0,{opacity:0}],[end-.02,{opacity:0}],[end+.01,{opacity:1}],[1,{opacity:1}]]);
 }
 return moves;
}
scene('number-parts',{
 set:{n:'34.527',parts:['30','4','0.5','0.02','0.007'],next:[]},things:['box'],
 draw:(L,s)=>L.full(npArt(NPID,npSets(s)))+L.piece('box',NP.svg('<rect width="100" height="100" fill="none"/>','0 0 100 100'),[280,25,370,132],{tap:'The number',also:'disabled'}),
 states:Object.fromEntries(['whole','parts','recut'].map(n=>[n,(L,s)=>npState(L,s,n)])),
 moves:{open:{from:'whole',to:'parts',ms:4400,play:(L,s)=>npPlan(L,s,'open')},recut:{from:'parts',to:'recut',ms:5800,play:(L,s)=>npPlan(L,s,'recut')}},
 cover:s=>NP.svg(npArt(NPID+'cover-',npSets(s)))
});
