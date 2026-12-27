// Parameter-driven equation balance and inequality number-line demonstrations.
// Pictures contain only mathematical notation and labels; lesson text/choices live elsewhere.
;(()=>{
 const esc=v=>String(v).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const f=n=>Number.isInteger(n)?String(n):String(Math.round(n*10000)/10000);
 const R=(x,y,w,h,fill,rx=8,stroke='none',sw=1)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
 // The text helper emits the same exact visual token to the optional authored legend.
 let labelCapture=null;
 const T=(x,y,t,size=18,fill='#f3f9ff',align='middle')=>{labelCapture?.(x,y,t,size);return `<text x="${x}" y="${y}" font-size="${size}" font-family="system-ui,sans-serif" font-weight="700" fill="${fill}" style="fill:${fill};stroke:none;stroke-width:0;paint-order:normal" text-anchor="${align}">${esc(t)}</text>`};
 const L=(x,y,X,Y,c='#9fc4d7',w=2,d='')=>`<path d="M${x} ${y}L${X} ${Y}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${d?'stroke-dasharray="'+d+'"':''}/>`;
 const C=(x,y,r,fill,stroke='none',sw=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
 const G=(key,b)=>`<g data-bl="${key}">${b}</g>`;
 const gold='#ffe391',mint='#72e8bf',red='#ffb489',blue='#245b78',ink='#111d2b';
 function frame(mode){return R(3,2,554,296,'#071a29',20,'#3c7890',3)+R(11,11,538,278,'#123048',16)+R(20,20,520,38,'#1f4d66',10)+T(280,45,mode==='eq'?'⚖   Balance workshop':'Number line',23)}
 function block(x,y,w,h,val,fill=blue){return R(x+2,y+4,w,h,'#071520',7)+R(x,y,w,h,fill,7,'#7cadbb',1.6)+R(x+4,y+3,w-8,4,'#a2c5d2',2)+T(x+w/2,y+h/2+7,val,22)}
 function equation(s,stage){
  let [a,b,c]=s.values.map(Number);a=Math.max(1,a);const v=(c-b)/a,d=c-b,n=stage<=1?c:d,visible=stage>0;
  let out=frame('eq')+L(98,205,462,205,'#debb76',8)+C(280,205,10,gold,ink,2)+`<path d="M280 212L250 257H310Z" fill="#446f82" stroke="#78a2b2" stroke-width="1.8"/>`+R(214,258,132,12,'#1c536c',6);
  const expr=stage===0?`${a===1?'':a}□${b?' + '+b:''} = ${c}`:stage===1?(b?`${a===1?'':a}□ + ${b} − ${b} = ${c} − ${b}`:`${a===1?'':a}□ = ${c}`):stage===2?`${a===1?'':a}□ = ${f(d)}`:`□ = ${f(v)}`;
  out+=T(280,87,expr,27,stage===3?mint:gold);
  out+=L(98,205,98,220)+L(462,205,462,220)+R(40,197,220,8,'#779ba7',5)+R(300,197,220,8,'#779ba7',5);
  const wt=Math.min(60,174/Math.max(a,1)),span=wt+8,cx=150-a*span/2;
  if(stage<3){for(let i=0;i<a;i++)out+=block(cx+i*span,128,wt,61,'□',blue);}
  else{for(let i=0;i<a;i++)out+=G('x'+i,block(cx+i*span,128,wt,61,f(v),'#226659'))}
  if(b&&stage<=1){out+=G('lhsMinus',block(83,98,55,28,b,'#9b6138'));if(stage===1)out+=T(152,117,'−'+b,16,red)}
  const bundles=stage===3?a:1;
  if(stage<3){
    const units=Math.max(0,Math.min(40,n));let dots='';for(let i=0;i<units&&Number.isInteger(n);i++){
      let x=330+(i%10)*17,y=124+Math.floor(i/10)*16;
      const drop=stage===1&&i>=d;
      dots+=G(i>=d&&b?'rhsMinus':'token',R(x,y,12,12,drop?'#fb9c70':'#ffe391',3,'#402f19'));
    }
    out+=dots;
    if(!Number.isInteger(n)||n>40)out+=block(380,120,60,61,f(n),'#805b36');
    if(stage===1)out+=T(402,114,'−'+b,16,red);
  }else{
   let cx2=410-a*span/2;
   for(let i=0;i<a;i++)out+=G('group'+i,block(cx2+i*span,128,wt,61,f(v),'#226659'))
  }
  if(stage===0)out+=T(410,191,c,22,gold);
  if(stage===2)out+=T(410,191,f(d),22,gold);
  if(stage===3)out+=T(280,286,`${a} × ${f(v)}${b?' + '+b:''} = ${c}`,22,mint);
  return out;
 }
 function inequality(s,stage){
  const [raw,sg,domain]=s.values,v=Number(raw),inclusive=sg.includes('=')||sg==='≤'||sg==='≥',left=sg.startsWith('<')||sg==='≤';
  const lo=Math.floor(v)-5,hi=Math.ceil(v)+5,X=n=>60+(n-lo)/(hi-lo||1)*440,Y=184;
  let out=frame('ineq')+T(280,83,domain==='N'?'ℕ : 0, 1, 2, …':domain==='Z'?'ℤ : integers':'ℚ : rational numbers',23);
  out+=L(44,Y,516,Y,'#b3cad4',4)+`<path d="M44 ${Y}l12 -7v14Z M516 ${Y}l-12 -7v14Z" fill="#b3cad4"/>`;
  const mark=v=>Number.isInteger(v)?v:f(v);
  for(let k=lo;k<=hi;k++){out+=L(X(k),Y-7,X(k),Y+7,'#9fbec8',2)+T(X(k),Y+30,mark(k),22)}
  if(stage===0){out+=T(280,131,domain==='N'?'ℕ':domain==='Z'?'ℤ':'ℚ',23,'#92bbd0');return out}
  const boundary=X(v);out+=T(280,130,`x ${sg} ${f(v)}`,28,gold);
  out+=L(boundary,145,boundary,177,gold,2,'5 4')+C(boundary,Y,inclusive?8:9,inclusive?gold:'#123048',gold,3);
  if(stage>=2){
   if(domain==='Q'){
    let edge=left?49:511;
    out+=G('ray',L(boundary,Y,edge,Y,mint,7)+`<path d="M${edge} ${Y}l${left?13:-13} -9v18Z" fill="${mint}"/>`);
   }else{
    for(let k=lo;k<=hi;k++)if((domain!=='N'||k>=0)&&(left?(inclusive?k<=v:k<v):(inclusive?k>=v:k>v)))out+=G('valid',C(X(k),Y,7,mint,'#174c4f',2));
   }
   out+=C(boundary,Y,inclusive?8:9,inclusive?mint:'#123048',mint,3);
 if(domain!=='Q')out+=T(left?42:522,Y+6,'…',16,mint);
  }
  out+=T(280,271,stage===1?(inclusive?'●':'○'):domain==='Q'?'ℚ':domain==='N'?'ℕ':'ℤ',25,mint);
  return out;
 }
 function art(s,k){if(s.mode==='ineq'&&s.variant==='worked'&&k>=2){const show=k===2?{...s,values:[4,'>','Z']}:{...s,values:[9,'≤','Q']};return inequality(show,3)+(k===2?T(280,99,'3x > 12 ⇒ x > 4',19,mint):'')}return s.mode==='ineq'?inequality(s,k):equation(s,k)}
 // Collect only text actually emitted by this scene's requested state. This
 // is authored SVG-token metadata, not inspection of hidden DOM or answer data.
 // Keep reading order and group nearby visual rows; exact text stays separate.
 const labelStates={neutral:0,boundary:1,isolated:2,shown:3};
 function readableLabels(L,s,k){
  const stage=L.one('.pkStage');if(!stage)return [];
  const matrix=stage.querySelector('.pkBack svg')?.getScreenCTM(),scale=matrix?Math.hypot(matrix.c,matrix.d):Math.min(stage.clientWidth/560,stage.clientHeight/300),marks=[];
  labelCapture=(x,y,text,size)=>{if(size*scale<13.02&&String(text).trim())marks.push({x,y,text:String(text).trim()})};
  try{art(s,k)}finally{labelCapture=null}
  const rows=[];marks.sort((a,b)=>a.y-b.y||a.x-b.x).forEach(m=>{let row=rows.find(r=>Math.abs(r.y-m.y)<10);if(!row){row={y:m.y,items:[]};rows.push(row)}if(!row.items.some(v=>v.text===m.text))row.items.push(m)});
  return rows.map(r=>r.items.sort((a,b)=>a.x-b.x).map(v=>v.text));
 }
 function render(L,s,k){L.one('[data-balance-line]').innerHTML=art(s,k);L.diagramLabels?.(readableLabels(L,s,k))}
 const show=(L,s)=>[[800,()=>render(L,s,1)],[1700,()=>render(L,s,2)]];
 function move(L,s){if(s.mode!=='eq'||!s.values[1])return [];return Array.from(L.one('[data-balance-line]').querySelectorAll('[data-bl=lhsMinus], [data-bl=rhsMinus]')).map(el=>[el,[{opacity:1,transform:'translateY(0)'},{opacity:0.25,transform:'translateY(-13px)'}],200,750]);}
 let cover=0;
 scene('math-balance-line',{labels:(L,s,state)=>readableLabels(L,s,labelStates[state]??0),set:{mode:'eq',values:[2,3,13],kind:0,label:'',variant:''},things:[],
 draw:(L,s)=>L.full('<g data-balance-line="">'+art(s,0)+'</g>'),
 states:{neutral:(L,s)=>render(L,s,0),boundary:(L,s)=>render(L,s,1),isolated:(L,s)=>render(L,s,2),shown:(L,s)=>render(L,s,3)},
 moves:{show:{from:'neutral',to:'shown',ms:2900,play:move,cues:show},
    first:{from:'neutral',to:'isolated',ms:2200,play:move,cues:show}},
 cover:s=>'<svg viewBox="0 0 560 300">'+art(s,0)+'</svg>'});
})();
