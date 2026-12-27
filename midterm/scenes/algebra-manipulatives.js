// Algebra with reusable symbolic cards, signed constants, grouped variables and staged evaluation.
;(()=>{
 const E=v=>String(v).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const F=v=>String(Math.round(v*1000000)/1000000).replace('-','−');
 const R=(x,y,w,h,c,r=8,z='none',sw=1)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${z}" stroke-width="${sw}"/>`;
 // The text helper emits the same exact visual token to the optional authored legend.
 let labelCapture=null;
 const T=(x,y,v,s=20,c='#f2f9ff')=>{labelCapture?.(x,y,String(v).replace(/ {2,}/g,'  |  '),s);return `<text x="${x}" y="${y}" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="700" font-size="${s}" fill="${c}" style="fill:${c};stroke:none;stroke-width:0;paint-order:normal">${E(String(v).replace(/ {2,}/g,'  |  '))}</text>`};
 const L=(x,y,X,Y,c='#9fc4d7',w=2,d='')=>`<path d="M${x} ${y}L${X} ${Y}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" ${d?'stroke-dasharray="'+d+'"':''}/>`;
 const G=(id,b)=>`<g data-alg="${id}">${b}</g>`;
 const mint='#80efc9',gold='#ffe091',pink='#ffc4c8',blue='#a1ddf7',muted='#b0cbd8';
 const panel=(s)=>R(3,2,554,296,'#081b2a',18,'#39778f',3)+R(11,10,538,280,'#123149',15)+R(20,20,520,35,'#1c5069',10)+T(280,44,s,23);
 const box=(x,y,w,h,text,c=blue)=>R(x+1,y+4,w,h,'#071622',7)+R(x,y,w,h,'#24566b',7,c,1.7)+T(x+w/2,y+h/2+7,text,Math.min(24,w/Math.max(2,String(text).length*.60)),c);
 const terms=(nums,v)=>nums.map(([a,b],i)=>({a,b,label:a?((a===1?'':a===-1?'−':F(a))+v):(F(b))}));
 const sign=(x)=>x>=0?'+ '+F(x):'− '+F(-x);
 const expr=(a,b,v)=>((a===1?'':a===-1?'−':F(a))+v)+(b?' '+sign(b):'');
 function tokens(x,y,count,label,c,cols=8,sz=28){
  let out='';for(let j=0;j<Math.min(Math.abs(count),24);j++){let q=x+(j%cols)*sz,t=y+Math.floor(j/cols)*sz;
   out+=R(q,t,sz-2,sz-2,c,4,'#c9e5e5',.7);
  }return out;
 }
 function sum(s,k){const parts=terms(s.terms,s.v),xs=parts.map((_,i)=>80+i*150),n=parts.length,move=parts.filter(p=>p.a),constant=parts.filter(p=>!p.a),a=parts.reduce((n,p)=>n+p.a,0),b=parts.reduce((n,p)=>n+p.b,0);
  let out=panel('TERM CARDS')+T(280,83,s.source,25,gold);
  if(k===0){parts.forEach((p,i)=>out+=G('term'+i,box(xs[i],115,100,57,p.label,p.a?blue:pink)));return out}
  out+=R(33,109,320,130,'#193d4d',11,blue,2)+R(371,109,154,130,'#193d4d',11,pink,2)+T(193,134,s.v+' tiles',22,blue)+T(448,134,b<0?'−1 units':'1 units',22,pink);
  let x=45;move.forEach(p=>{out+=box(x,145,100,35,p.label,blue);x+=108;});
  constant.forEach((p,i)=>out+=box(392,145+i*38,110,34,p.label,pink));
  if(k>=2){out+=tokens(53,197,a,s.v,blue,10,27);if(b)out+=tokens(390,197,b,b<0?'−1':'1',pink,5,24);}
  if(k===3)out+=T(280,270,s.variant==='coefficient'?(F(a)+' × '+s.v):expr(a,b,s.v),26,mint);
  return out;
 }
 function relation(s,k){let out=panel('RELATION SYMBOLS');const n=s.lines.length;
  if(s.variant==='single'&&k===0)return out+box(190,110,180,64,'?',gold);
  s.lines.forEach((line,i)=>{let y=85+i*63;if(n===1)y=115;out+=box(55,y,220,48,line,blue);
    if(k>0){const label=s.labels[i];out+=L(282,y+24,328,y+24,gold,3)+box(336,y,165,48,label,mint);}
  });return out}
 function translate(s,k){let [a,b]=s.values,v=s.v,group=s.variant==='group';let out=panel('BUILD THE EXPRESSION');
  const words=s.words.length?s.words:[s.source],n=words.length,w=Math.min(240,470/n);words.forEach((v,i)=>{const x=280-n*w/2+i*w;out+=box(x+3,70,w-6,43,v,i?blue:gold);})
  if(k===0)return out+R(89,147,382,73,'#1e4054',10,'#6a8591')+T(280,191,'?',27,gold);
  if(group){
   const g=Math.min(4,a),w=470/g;for(let i=0;i<g;i++){let x=45+i*w;out+=R(x+2,119,w-5,101,'#1d4154',9,blue,2)+T(x+w/2,143,'( '+v+' '+sign(b)+' )',22,blue);
    out+=tokens(x+12,158,1,v,blue,1,22)+tokens(x+42,154,b,b<0?'−1':'1',pink,4,20);}
   out+=T(154,235,v+' tile',22,blue)+T(405,235,b<0?'−1 unit':'1 unit',22,pink);
   if(k>=2)out+=T(280,269,F(a)+'('+v+' '+sign(b)+')',26,mint);
  }else{
   out+=box(43,134,145,58,s.variant==='minus'?v:F(b),gold)+T(220,172,s.variant==='minus'?'−':'+',31,gold)+box(265,134,252,58,s.variant==='minus'?F(-b):F(a)+' × '+v,blue);
   if(k===3)out+=T(280,254,s.variant==='minus'?v+' − '+F(-b):F(b)+' + '+(a===1?'':F(a))+v,25,mint);
  }return out;
 }
 function stages(s,k){
  const list=s.lines,last=Math.min(k,list.length-1),out=panel(s.mode==='power'?'POWERS':'STEP BY STEP');
  let a=out;for(let i=0;i<=last;i++){let compact=s.mode==='power',y=69+i*(compact?38:49),w=480;a+=R(40,y,w,compact?32:41,i===last&&k>0?'#245e54':'#213e53',8,i===last&&k>0?mint:'#567a8e',1.5)+T(280,y+(compact?23:27),list[i],Math.min(25,440/Math.max(1,list[i].length*.58)),i===last&&k>0?mint:'#f2f9ff')}
  if(s.mode==='power'&&k>=2){let [base,pow]=s.values,units=base**pow;if(units<=64&&base>0){let n=Math.min(base,8),groups=pow===3?base:1,sz=Math.min(10,49/n,420/(n*groups)),span=n*sz+9,x0=280-groups*span/2,y=239;for(let q=0;q<groups;q++)for(let j=0;j<n*n;j++)a+=R(x0+q*span+(j%n)*sz,y+Math.floor(j/n)*sz,sz-1,sz-1,q%2?gold:blue,1.5)}}
  return a;
 }
 function distribution(s,k){
  const [mul,constant,extra=0]=s.values,v=s.v,n=Math.max(1,Math.min(5,mul)),a=mul+extra,b=mul*constant;
  let out=panel('GROUPS AND TERMS')+T(280,83,s.source,25,gold);
  if(k===0)return out+box(155,130,250,65,'?',blue);
  if(k===3){out+=R(30,106,260,126,'#193e52',10,blue,1.7)+R(307,106,222,126,'#193e52',10,pink,1.7)+T(160,132,s.v+' tiles',22,blue)+T(416,132,b<0?'−1 units':'1 units',22,pink)+tokens(51,149,a,v,blue,7,29)+tokens(321,149,b,b<0?'−1':'1',pink,7,25)+T(280,269,expr(a,b,v),27,mint);return out}
  const step=470/n;
  for(let i=0;i<n;i++){let x=44+i*step;out+=R(x+2,107,step-5,94,'#1b4860',10,blue,1.7)+T(x+step/2,131,'('+v+' '+sign(constant)+')',22,blue);
   out+=tokens(x+11,147,1,v,blue,1,24)+tokens(x+45,145,constant,constant<0?'−1':'1',pink,4,19);}
  if(extra){out+=T(112,222,'+ '+F(extra)+v,21,blue)+tokens(183,203,extra,v,blue,7,23);}else if(k===1)out+=T(156,232,v+' tile',22,blue)+T(407,232,constant<0?'−1 unit':'1 unit',22,pink);
  if(k>=2){out+=T(280,extra?261:235,expr(mul,mul*constant,v)+(extra?' + '+F(extra)+v:''),24,gold);}
  if(k===3)out+=T(280,269,expr(a,b,v),27,mint);
  return out;
 }
 function counter(s,k){const [a,b,c,d]=s.values,vals=[0,1,2];let out=panel('CHECK MORE THAN ONE INPUT')+T(280,84,s.source,23,gold);
  if(k===0)return out+box(100,117,150,70,'?',blue)+box(310,117,150,70,'?',pink);
  for(let i=0;i<vals.length;i++){const y=104+i*48,x=vals[i],visible=k>=2||i===0;out+=box(50,y,80,39,F(x),gold)+box(149,y,155,39,visible?F(a*x+b):'?',blue)+box(330,y,155,39,visible?F(c*x+d):'?',pink)+T(317,y+28,visible?(a*x+b===c*x+d?'=':'≠'):'?',22,visible&&a*x+b!==c*x+d?pink:mint)}
  if(k===3)out+=T(280,273,expr(a,b,s.v)+' ≠ '+expr(c,d,s.v),24,gold);return out}
 function art(s,k){return s.mode==='sum'?sum(s,k):s.mode==='relation'?relation(s,k):s.mode==='translate'?translate(s,k):s.mode==='distribution'?distribution(s,k):s.mode==='counter'?counter(s,k):stages(s,k)}
 // Collect only text actually emitted by this scene's requested state. This
 // is authored SVG-token metadata, not inspection of hidden DOM or answer data.
 // Keep reading order and group nearby visual rows; exact text stays separate.
 const labelStates={neutral:0,identified:1,transformed:2,shown:3};
 function readableLabels(L,s,k){
  const stage=L.one('.pkStage');if(!stage)return [];
  const matrix=stage.querySelector('.pkBack svg')?.getScreenCTM(),scale=matrix?Math.hypot(matrix.c,matrix.d):Math.min(stage.clientWidth/560,stage.clientHeight/300),marks=[];
  labelCapture=(x,y,text,size)=>{if(size*scale<13.02&&String(text).trim())marks.push({x,y,text:String(text).trim()})};
  try{art(s,k)}finally{labelCapture=null}
  const rows=[];marks.sort((a,b)=>a.y-b.y||a.x-b.x).forEach(m=>{let row=rows.find(r=>Math.abs(r.y-m.y)<10);if(!row){row={y:m.y,items:[]};rows.push(row)}if(!row.items.some(v=>v.text===m.text))row.items.push(m)});
  return rows.map(r=>r.items.sort((a,b)=>a.x-b.x).map(v=>v.text));
 }
 function render(L,s,k){L.one('[data-algebra-manipulatives]').innerHTML=art(s,k);L.diagramLabels?.(readableLabels(L,s,k))}
 function play(L,s){if(s.mode!=='sum')return [];let n=s.terms.length,varIndex=0,constantIndex=0;
  return s.terms.map(([a,b],i)=>{let from=80+i*150,target=a?45+108*(varIndex++):392,el=L.one('[data-alg=term'+i+']');return [el,[{transform:'translate(0px,0px)'},{transform:'translate('+String(target-from)+'px,20px)'}],180+i*100,950+i*100]});}
 scene('algebra-manipulatives',{labels:(L,s,state)=>readableLabels(L,s,labelStates[state]??0),set:{mode:'sum',v:'x',source:'',terms:[],values:[],words:[],lines:[],labels:[],variant:''},things:[],
 draw:(L,s)=>L.full('<g data-algebra-manipulatives="">'+art(s,0)+'</g>'),
 states:{neutral:(L,s)=>render(L,s,0),identified:(L,s)=>render(L,s,1),transformed:(L,s)=>render(L,s,2),shown:(L,s)=>render(L,s,3)},
 moves:{show:{from:'neutral',to:'shown',ms:3600,play,cues:(L,s)=>[[1250,()=>render(L,s,1)],[2400,()=>render(L,s,2)]]}},
 cover:s=>'<svg viewBox="0 0 560 300">'+art(s,0)+'</svg>'});
})();
