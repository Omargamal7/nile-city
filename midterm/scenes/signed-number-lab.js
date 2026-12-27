// Reusable signed-number reference, ordering, equivalent fraction and absolute-distance scene.
;(()=>{
 const E=v=>String(v).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const F=v=>String(Math.round(v*1000000)/1000000).replace('-','−');
 const R=(x,y,w,h,fill,rx=8,stroke='none',sw=1)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
 // The text helper emits the same exact visual token to the optional authored legend.
 let labelCapture=null;
 const T=(x,y,t,s=19,c='#f2f9ff')=>{labelCapture?.(x,y,t,s);return `<text x="${x}" y="${y}" font-family="system-ui,sans-serif" font-weight="700" font-size="${s}" text-anchor="middle" fill="${c}" style="fill:${c};stroke:none;stroke-width:0;paint-order:normal">${E(t)}</text>`};
 const L=(x,y,X,Y,c='#a9c5d3',w=2,d='')=>`<path d="M${x} ${y}L${X} ${Y}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${d?'stroke-dasharray="'+d+'"':''}/>`;
 const C=(x,y,r,fill,stroke='#eefcff')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="1.8"/>`;
 const G=(k,svg)=>`<g data-signed="${k}">${svg}</g>`;
 const gold='#ffda81',mint='#81e9bf',pink='#f7a0af',blue='#89caed';
 function frame(title){return R(3,2,554,296,'#081b2a',19,'#39778f',3)+R(11,10,538,280,'#123149',16)+R(20,20,520,36,'#1c4d65',10)+T(280,44,title,23)}
 function chip(x,y,txt,col=gold){return R(x-53,y-20,106,38,'#204b61',8,col,1.5)+T(x,y+6,txt,23,col)}
 const nice=(lo,hi)=>{let target=(hi-lo)/10,p=10**Math.floor(Math.log10(target||1)),n=[1,2,2.5,5,10].find(x=>x*p>=target)||10;return n*p}
 function axis(lo,hi,y=188,hide=false){const X=v=>55+(v-lo)/(hi-lo||1)*450;let out=L(42,y,518,y,'#b7d2de',4)+`<path d="M42 ${y}l12 -7v14Z M518 ${y}l-12 -7v14Z" fill="#b7d2de"/>`,st=nice(lo,hi);
  const ticks=[lo,hi];for(let i=Math.ceil(lo/st-1e-8);i<=Math.floor(hi/st+1e-8);i++)ticks.push(i*st);
  const values=[...new Set(ticks.map(v=>Math.round(v*1e8)/1e8))].sort((a,b)=>a-b),labels=[values[0],values.at(-1)];
  if(!hide&&lo<0&&hi>0)labels.push(0);
  const width=v=>Math.max(24,F(v).length*14.5),fits=v=>labels.every(q=>Math.abs(X(v)-X(q))>=(width(v)+width(q))/2+8);
  if(!hide)for(const v of values)if(fits(v))labels.push(v);
  for(const v of values){const major=labels.some(q=>Math.abs(v-q)<1e-7);out+=L(X(v),y-(major?8:5),X(v),y+(major?8:5),'#aac6d5',major?2.5:1.4);if(major)out+=T(X(v),y+30,F(v),24,v===0?gold:'#dce7ed')}
  return {X,out,y};}
 function distance(X,v,y,c){const a=X(0),b=X(v);return L(a,y,b,y,c,6)+L(a,y-8,a,y+8,c,3)+L(b,y-8,b,y+8,c,3)+T((a+b)/2,y-10,F(Math.abs(v)),22,c)}
 function signed(s,k){
  const vals=s.values.map(Number),v=vals[0],m=s.mode,w=(m==='compare'?vals.at(-1):vals[1])??-v;
  let out=frame(m==='below'||m==='opposite'?'Reference zero':m==='absolute'||m==='outside-minus'?'Distance from zero':'Order on a number line');
  if(m==='below'||m==='opposite'){
   const cap=Math.max(5,Math.ceil(Math.max(Math.abs(v),Math.abs(w))/5)*5),sy=n=>165-n/cap*83;
   out+=R(118,72,324,94,'#214f65',0)+R(118,165,324,96,'#154761',0);
   for(let i=0;i<4;i++)out+=L(130,175+i*17,430,175+i*17,'#4386a3',1);
   out+=L(280,72,280,263,'#c4dee6',4)+L(124,165,436,165,gold,3,'6 4')+T(105,171,'0',22,gold);
   for(let t=-cap;t<=cap;t+=cap/5){out+=L(273,sy(t),287,sy(t),'#9dbbc8',2)}
   if(k===0){out+=chip(67,101,m==='below'?F(Math.abs(v)):F(v),gold)+G('moveA',C(280,165,7,gold));if(m==='opposite')out+=C(280,sy(v),7,pink);}
   if(k>=1){out+=G('start',C(280,sy(v),8,pink)+T(335,sy(v)+6,F(v),23,pink));}
   if(k>=2&&m==='opposite')out+=G('other',C(280,sy(-v),8,mint)+T(335,sy(-v)+6,F(-v),23,mint))+L(251,165,251,sy(v),pink,4)+L(251,165,251,sy(-v),mint,4);
   if(k===3)out+=T(280,282,m==='opposite'?F(v)+' + '+F(-v)+' = 0':'0 − '+F(Math.abs(v))+' = '+F(v),22,mint);
   return out;
  }
  const isAbs=m==='absolute'||m==='outside-minus',isBetween=m==='between',lo=isAbs?Math.min(v,w,0)-2:isBetween?Math.min(v,w):Math.floor(Math.min(...vals)-.01),hi=isAbs?Math.max(v,w,0)+2:isBetween?Math.max(v,w):Math.ceil(Math.max(...vals)+.01);
  const {X,out:rail,y}=axis(lo,hi,204,isBetween&&k===0);
  out+=rail;
  if(isAbs){
   out+=chip(160,83,m==='outside-minus'?'−|'+F(v)+'|':'|'+F(v)+'|',pink);
   if(s.compare)out+=chip(400,83,'|'+F(w)+'|',blue);
   if(k===0)out+=G('moveA',C(X(0),204,7,gold));
   if(k>=1)out+=C(X(0),204,8,gold)+G('point',C(X(v),204,8,pink));
   if(k>=2){out+=distance(X,v,174,pink);if(s.compare)out+=distance(X,w,132,blue)+C(X(w),204,8,blue);}
   if(k===3)out+=T(280,279,m==='outside-minus'?'−|'+F(v)+'| = −'+F(Math.abs(v)):(s.compare?'|'+F(v)+'| '+(Math.abs(v)>Math.abs(w)?'>':Math.abs(v)<Math.abs(w)?'<':'=')+' |'+F(w)+'|':'|'+F(v)+'| = '+F(Math.abs(v))),23,mint);
  }else{
   out+=chip(145,86,F(v),pink)+chip(415,86,F(w),blue);if(k===0)out+=G('moveA',C(145,110,7,pink))+G('moveB',C(415,110,7,blue));
   if(k>=1&&vals.length>2){for(const q of vals.slice(1,-1))out+=C(X(q),204,8,gold)+T(X(q),185,F(q),22,gold)}
   if(k>=1)out+=L(X(v),118,X(v),204,pink,2,'5 5')+C(X(v),204,9,pink)+L(X(w),118,X(w),204,blue,2,'5 5')+C(X(w),204,9,blue);
   if(k>=2){
    const mid=(v+w)/2;
    if(isBetween){out+=L(X(Math.min(v,w)),204,X(Math.max(v,w)),204,mint,7)+C(X(v),204,8,'#123149',mint)+C(X(w),204,8,'#123149',mint)+C(X(mid),204,9,mint)+T(X(mid),155,F(mid),23,mint);}
    else out+=L(X(Math.min(v,w)),145,X(Math.max(v,w)),145,mint,4)+`<path d="M${X(Math.max(v,w))} 145l-12 -7v14Z" fill="${mint}"/>`;
   }
   if(k===3)out+=T(280,279,isBetween?F(Math.min(v,w))+' < '+F((v+w)/2)+' < '+F(Math.max(v,w)):(vals.length>2?vals.map(F).join(' < '):F(v)+(v<w?' < ':v>w?' > ':' = ')+F(w)),25,mint);
  }
  return out;
 }
 const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
 function fraction(s,k){
  let [n1,d1,n2,d2]=s.values.map(Number),common=Math.abs(d1*d2/gcd(d1,d2)),nA=n1*common/d1,nB=n2*common/d2;
  let out=frame('Equal denominator');
  const strip=(x,y,num,den,col)=>{const cw=392/den;let o='';for(let i=0;i<den;i++)o+=R(x+i*cw,y,cw-1,38,i<Math.abs(num)?col:'#1f4155',3,'#89a8b5',1);return o;};
  [ [n1,d1,nA,pink,95],[n2,d2,nB,blue,166] ].forEach(([n,d,nn,col,y])=>{out+=T(68,y+24,F(n)+'/'+d,22,col);out+=strip(130,y,k>=2?nn:n,k>=2?common:d,col);if(k>=2)out+=T(280,y+55,F(nn)+'/'+common,22,col)});
  if(k===3)out+=T(280,277,F(nA)+'/'+common+(nA<nB?' < ':nA>nB?' > ':' = ')+F(nB)+'/'+common,26,mint);
  return out;
 }
 function art(s,k){return s.mode==='fraction'?fraction(s,k):signed(s,k)}
 function play(L,s){
   const vals=s.values.map(Number),m=s.mode,v=vals[0],w=(m==='compare'?vals.at(-1):vals[1])??-v;
   const node=k=>L.one('[data-signed="'+k+'"]'),move=(k,dx,dy)=>[node(k),[{transform:'translate(0px,0px)'},{transform:'translate('+dx+'px,'+dy+'px)'}],120,760];
   if(m==='fraction')return [];
   if(m==='below'||m==='opposite'){const cap=Math.max(5,Math.ceil(Math.max(Math.abs(v),Math.abs(w))/5)*5);return [move('moveA',0,-v/cap*83)]}
   const abs=m==='absolute'||m==='outside-minus',between=m==='between',lo=abs?Math.min(v,w,0)-2:between?Math.min(v,w):Math.floor(Math.min(...vals)-.01),hi=abs?Math.max(v,w,0)+2:between?Math.max(v,w):Math.ceil(Math.max(...vals)+.01),X=n=>55+(n-lo)/(hi-lo)*450;
   return abs?[move('moveA',X(v)-X(0),0)]:[move('moveA',X(v)-145,94),move('moveB',X(w)-415,94)];
 }
 // Collect only text actually emitted by this scene's requested state. This
 // is authored SVG-token metadata, not inspection of hidden DOM or answer data.
 // Keep reading order and group nearby visual rows; exact text stays separate.
 const labelStates={neutral:0,located:1,related:2,shown:3};
 function readableLabels(L,s,k){
  const stage=L.one('.pkStage');if(!stage)return [];
  const matrix=stage.querySelector('.pkBack svg')?.getScreenCTM(),scale=matrix?Math.hypot(matrix.c,matrix.d):Math.min(stage.clientWidth/560,stage.clientHeight/300),marks=[];
  labelCapture=(x,y,text,size)=>{if(size*scale<13.02&&String(text).trim())marks.push({x,y,text:String(text).trim()})};
  try{art(s,k)}finally{labelCapture=null}
  const rows=[];marks.sort((a,b)=>a.y-b.y||a.x-b.x).forEach(m=>{let row=rows.find(r=>Math.abs(r.y-m.y)<10);if(!row){row={y:m.y,items:[]};rows.push(row)}if(!row.items.some(v=>v.text===m.text))row.items.push(m)});
  return rows.map(r=>r.items.sort((a,b)=>a.x-b.x).map(v=>v.text));
 }
 function render(L,s,k){L.one('[data-signed-lab]').innerHTML=art(s,k);L.diagramLabels?.(readableLabels(L,s,k))}
 scene('signed-number-lab',{labels:(L,s,state)=>readableLabels(L,s,labelStates[state]??0),set:{mode:'opposite',values:[-8,8],compare:false},things:[],
  draw:(L,s)=>L.full('<g data-signed-lab="">'+art(s,0)+'</g>'),
  states:{neutral:(L,s)=>render(L,s,0),located:(L,s)=>render(L,s,1),related:(L,s)=>render(L,s,2),shown:(L,s)=>render(L,s,3)},
  moves:{show:{from:'neutral',to:'shown',ms:3200,play,cues:(L,s)=>[[850,()=>render(L,s,1)],[1750,()=>render(L,s,2)]]}},cover:s=>'<svg viewBox="0 0 560 300">'+art(s,0)+'</svg>'});
})();
