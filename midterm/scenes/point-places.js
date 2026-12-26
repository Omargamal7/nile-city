// The digits are strings: no binary floating-point conversion or loss of a final zero.
// The dot explores equally spaced slots; in counted mode the two groups grow from the right.
const PP=mathsKit, PPID='point-places-';
const ppEsc=v=>String(v).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const ppInt=v=>Math.max(0,Math.floor(Number(v)||0));
function ppLayout(s){
 const raw=String(s.digits).replace(/[^0-9]/g,'')||'0',a=ppInt(s.places?.[0]),b=ppInt(s.places?.[1]),total=a+b;
 // Preserve literal digits, but a decimal smaller than one needs enough leading zeroes.
 const all=raw.padStart(Math.max(raw.length,total+1),'0'),pad=all.length-raw.length;
 const pitch=Math.min(82,478/Math.max(all.length,raw.length)),start=280-(all.length-1)*pitch/2,
  rawPitch=Math.min(82,478/raw.length),rawStart=280-(raw.length-1)*rawPitch/2;
 const x=i=>start+i*pitch,slot=k=>x(all.length-k)-pitch/2;
 const bareX=i=>rawStart+(i-pad)*rawPitch,shown=k=>{const val=raw.padStart(Math.max(raw.length,k+1),'0');return k?val.slice(0,-k)+'.'+val.slice(-k):raw};
 // Try successive positions, never run a long unteachably fast list for a large input.
 const tries=[total+1,total-1,total].filter((k,i,allK)=>k>=0&&k<all.length&&allK.indexOf(k)===i);
 return {raw,a,b,total,all,pad,pitch,x,slot,bareX,shown,tries,about:String(s.about??'')};
}
const ppG=(id,art,o=1)=>PP.group(id,art,'style="opacity:'+o+';transform-box:view-box;transform-origin:0 0"');
const ppT=(x,y,v,size=24,fill='#e1f7f8',extra='')=>PP.type(x,y,ppEsc(v),size,fill,'stroke="none" '+extra);
const ppBox=(x,y,w,h,fill,stroke='#7199a8',r=12)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="1.2"/>';
function ppArt(p,l){
 let art=PP.board(p);
 art+=ppBox(22,73,516,119,'#0a1d2b','#86aab5',15)+ppBox(30,81,500,101,'#17394a','#345a67',10);
 for(let i=0;i<l.all.length;i++){
  const x=l.x(i),w=l.pitch*.76,sz=Math.min(51,l.pitch*.66),bare=i<l.pad?0:1;
  art+=ppG('digit'+i,ppBox(x-w/2,97,w,67,'#24485a','#7ca4b3',8)+
   ppG('blue'+i,ppBox(x-w/2,97,w,67,'#66d1e2','#baf8ff',8),0)+
   ppG('gold'+i,ppBox(x-w/2,97,w,67,'#e9b568','#fff3c6',8),0)+
   ppT(x,145,l.all[i],sz,'#f4fbff','data-digit="'+i+'"'),bare);
 }
 for(const i of l.tries.filter(v=>v>0))art+=ppG('ghost'+i,'<circle cx="'+l.slot(i)+'" cy="151" r="'+Math.min(5,l.pitch*.10)+'" fill="#82aeb9" opacity=".42"/>',0);
 art+=ppG('dot','<circle cx="0" cy="151" r="'+Math.min(7,l.pitch*.13)+'" fill="#fff4b8" stroke="#e7b861" stroke-width="2.2"/><path d="M0 171v8" stroke="#f5d98f" stroke-width="2" stroke-linecap="round"/>',0);
 art+=ppG('estimate',ppBox(155,15,250,50,'#1f3d49','#95b4b5',11)+ppT(280,48,'≈ '+l.about,30,'#d9eff0'),0);
 art+=ppG('compare',ppBox(55,199,450,77,'#163644','#86c4bd',13)+ppT(280,229,'',29,'#dff8e7','data-candidate="1"')+ppT(280,267,'',20,'#bad4d7','data-relation="1"'),0);
 art+=ppG('counts',ppBox(64,208,432,63,'#15323f','#789dae',13)+ppBox(83,218,110,41,'#60bdcf','#d9f7ff',9)+ppBox(225,218,110,41,'#e9b568','#fff0b9',9)+ppBox(367,218,110,41,'#276b63','#a8e8c1',9)+
  ppT(138,246,'',31,'#122b3a','data-group-a="1"')+ppT(208,247,'+',30)+ppT(280,246,'',31,'#30291b','data-group-b="1"')+ppT(351,247,'=',28)+ppT(422,246,'',31,'#e6fff2','data-group-total="1"'),0);
 return '<g stroke="none">'+art+'</g>';
}
const ppTrans=x=>'translate('+x+'px,0px)';
const ppShow=(L,n,v)=>PP.opacity(L,n,v);
function ppCount(L,l,k){
 for(let i=0;i<l.all.length;i++){
  const r=l.all.length-i,blue=r<=Math.min(k,l.a),gold=r>l.a&&r<=k;
  ppShow(L,'blue'+i,blue?1:0);ppShow(L,'gold'+i,gold?1:0);
  L.one('[data-digit="'+i+'"]').setAttribute('fill',blue||gold?'#173345':'#f4fbff');
 }
 L.one('[data-group-a]').textContent=String(Math.min(l.a,k));
 L.one('[data-group-b]').textContent=String(Math.max(0,k-l.a));
 L.one('[data-group-total]').textContent=String(k);
}
function ppCandidate(L,l,k){
 L.one('[data-candidate]').textContent=l.shown(k);
 // Compare exact displayed candidates to the estimate without numerical conversion.
 const av=l.about.replace(/,/g,'').trim(),cand=l.shown(k);
 const val=v=>{const [i,f='']=v.split('.');return {i:i.replace(/^0+(?=\d)/,''),f}};
 let relation='';
 if(/^\d+(?:\.\d+)?$/.test(av)){
  const a=val(cand),b=val(av),n=Math.max(a.f.length,b.f.length),af=a.f.padEnd(n,'0'),bf=b.f.padEnd(n,'0');
  const cmp=a.i.length!==b.i.length?Math.sign(a.i.length-b.i.length):a.i!==b.i?(a.i>b.i?1:-1):af===bf?0:af>bf?1:-1;
  relation=(cmp>0?'>':cmp<0?'<':'=')+' '+l.about;
 }
 L.one('[data-relation]').textContent=relation;
 const el=L.one('[data-candidate]');el.removeAttribute('textLength');el.removeAttribute('lengthAdjust');
 if(el.getComputedTextLength()>414){el.setAttribute('textLength','414');el.setAttribute('lengthAdjust','spacingAndGlyphs')}
}
function ppState(L,s,name){
 const l=ppLayout(s),bare=name==='bare',tried=name==='tried';
 for(let i=0;i<l.all.length;i++){
  ppShow(L,'digit'+i,bare&&i<l.pad?0:1);PP.scale(L,'digit'+i,ppTrans(bare?l.bareX(i)-l.x(i):0));
 }
 ppShow(L,'counts',name==='counted'?1:0);ppShow(L,'estimate',!bare&&l.about?1:0);ppShow(L,'compare',tried?1:0);
 ppCount(L,l,name==='counted'?l.total:0);
 ppCandidate(L,l,tried?l.total:0);
 for(const i of l.tries.filter(v=>v>0))ppShow(L,'ghost'+i,tried&&i!==l.total?1:0);
 PP.scale(L,'dot',ppTrans(bare?l.slot(0):l.slot(l.total)));
 ppShow(L,'dot',!bare&&l.total>0?1:0);
 const tap=L.one('#point');tap.disabled=true;
}
const ppCurve=u=>{let a=0,b=1;const c=(t,p,q)=>3*(1-t)*(1-t)*t*p+3*(1-t)*t*t*q+t*t*t;for(let i=0;i<24;i++){const m=(a+b)/2;c(m,.4,.3)<u?a=m:b=m}return c((a+b)/2,0,1)};
const ppFrames=arr=>arr.map(([u,v])=>({...v,offset:u===0?0:u===1?1:ppCurve(u),easing:'ease-in-out'}));
function ppPlan(L,s,mode){
 const l=ppLayout(s),ms=mode==='try'?6200:mode==='count'?4800:2800;
 const moves=[],cues=[],add=(id,arr)=>moves.push(PP.key(L,id,ppFrames(arr),0,ms));
 const cue=(u,fn)=>cues.push([Math.round(ms*u),fn]);
 for(let i=0;i<l.all.length;i++)add('digit'+i,[[0,{opacity:i<l.pad?0:1,transform:ppTrans(l.bareX(i)-l.x(i))}],[.12,{opacity:1,transform:ppTrans(0)}],[1,{opacity:1,transform:ppTrans(0)}]]);
 if(mode==='try'){
  add('estimate',[[0,{opacity:0}],[.12,{opacity:l.about?1:0}],[1,{opacity:l.about?1:0}]]);
  // The old numerical comparison clears while the dot travels; it cannot contradict the moving point.
  cue(.12,()=>ppCandidate(L,l,0));
  const frames=[[0,{opacity:0,transform:ppTrans(l.slot(0))}],[.16,{opacity:0,transform:ppTrans(l.slot(0))}]];
  const span=.69/Math.max(1,l.tries.length);
  for(let j=0;j<l.tries.length;j++){
   const n=l.tries[j],prev=j?l.tries[j-1]:0,st=.16+j*span,land=st+span*.43;
   frames.push([st+.001,{opacity:prev?1:0,transform:ppTrans(l.slot(prev))}],[land,{opacity:n?1:0,transform:ppTrans(l.slot(n))}],[st+span*.97,{opacity:n?1:0,transform:ppTrans(l.slot(n))}]);
   cue(st+.001,()=>ppShow(L,'compare',0));
   cue(land,()=>{ppCandidate(L,l,n);ppShow(L,'compare',1);if(prev>0&&prev!==l.total)ppShow(L,'ghost'+prev,1)});
  }
  frames.push([1,{opacity:l.total?1:0,transform:ppTrans(l.slot(l.total))}]);add('dot',frames);
 }else{
  add('counts',[[0,{opacity:0}],[.15,{opacity:1}],[1,{opacity:1}]]);
  add('estimate',[[0,{opacity:0}],[.78,{opacity:0}],[.88,{opacity:l.about?1:0}],[1,{opacity:l.about?1:0}]]);
  if(mode==='place'){
   cue(.53,()=>ppCount(L,l,l.total));
   add('dot',[[0,{opacity:0,transform:ppTrans(l.slot(0))}],[.28,{opacity:l.total?1:0,transform:ppTrans(l.slot(0))}],[.53,{opacity:l.total?1:0,transform:ppTrans(l.slot(l.total))}],[1,{opacity:l.total?1:0,transform:ppTrans(l.slot(l.total))}]]);
  }else{
   const frames=[[0,{opacity:0,transform:ppTrans(l.slot(0))}],[.17,{opacity:0,transform:ppTrans(l.slot(0))}]];
   const span=.65/Math.max(1,l.total);
   for(let k=1;k<=l.total;k++){
    const st=.17+(k-1)*span,land=st+span*.5;frames.push([st+.001,{opacity:k===1?0:1,transform:ppTrans(l.slot(k-1))}],[land,{opacity:1,transform:ppTrans(l.slot(k))}],[st+span*.97,{opacity:1,transform:ppTrans(l.slot(k))}]);cue(land,()=>ppCount(L,l,k));
   }
   frames.push([1,{opacity:l.total?1:0,transform:ppTrans(l.slot(l.total))}]);add('dot',frames);
  }
 }
 return {moves,cues};
}
scene('point-places',{
 set:{digits:'4292',places:[1,1],about:''},things:['point'],
 draw:(L,s)=>L.full(ppArt(PPID,ppLayout(s)))+L.piece('point',PP.svg('<rect x="4" y="9" width="92" height="82" rx="18" fill="#183744" stroke="#efcf77" stroke-width="2.5"/><circle cx="50" cy="49" r="10" fill="#fff1a5"/><path d="M36 72h28" stroke="#b5d9d7" stroke-width="2" stroke-linecap="round"/>','0 0 100 100'),[280,199,115,93],{tap:'The point',also:'disabled'}),
 states:Object.fromEntries(['bare','tried','counted'].map(n=>[n,(L,s)=>ppState(L,s,n)])),
 moves:{try:{from:'bare',to:'tried',ms:6200,play:(L,s)=>ppPlan(L,s,'try').moves,cues:(L,s)=>ppPlan(L,s,'try').cues},count:{from:'bare',to:'counted',ms:4800,play:(L,s)=>ppPlan(L,s,'count').moves,cues:(L,s)=>ppPlan(L,s,'count').cues},place:{from:'bare',to:'counted',ms:2800,play:(L,s)=>ppPlan(L,s,'place').moves,cues:(L,s)=>ppPlan(L,s,'place').cues}},
 cover:s=>PP.svg(ppArt(PPID+'cover-',ppLayout(s)))
});
