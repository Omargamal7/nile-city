// Reusable data workshop: categories, numerical plots, five-number summaries, equal sharing,
// range/mode and outlier influence. No lesson prose, no marked-answer knowledge.
;(()=>{
 const E=v=>String(v).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const f=n=>Number.isInteger(n)?String(n):String(Math.round(n*10000)/10000);
 const R=(x,y,w,h,fill,rx=8,stroke='none',sw=1)=>`<rect x="${x}" y="${y}" width="${Math.max(0,w)}" height="${Math.max(0,h)}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
 // The text helper emits the same exact visual token to the optional authored legend.
 let labelCapture=null;
 const T=(x,y,t,size=18,fill='#f5faff',align='middle')=>{labelCapture?.(x,y,t,size);return `<text x="${x}" y="${y}" font-size="${size}" font-family="system-ui,sans-serif" font-weight="700" fill="${fill}" style="fill:${fill};stroke:none;stroke-width:0;paint-order:normal" text-anchor="${align}">${E(t)}</text>`};
 const L=(x,y,X,Y,c='#9fc4d7',w=2,d='')=>`<path d="M${x} ${y}L${X} ${Y}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${d?'stroke-dasharray="'+d+'"':''}/>`;
 const C=(x,y,r,fill,stroke='none',sw=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
 const G=(key,b)=>`<g data-stat="${key}">${b}</g>`;
 const colors=['#56c6d6','#f1ba64','#9ce3a7','#c1b2f5','#f6988c','#82c5f5'];
 const mint='#80efc9',gold='#ffdd82',pale='#b8d4e0',violet='#c5adf7';
 const mean=a=>a.reduce((n,v)=>n+v,0)/a.length;
 const med=a=>a.length%2?a[(a.length-1)/2]:(a[a.length/2-1]+a[a.length/2])/2;
 const cnt=a=>a.reduce((m,x)=>(m[x]=(m[x]||0)+1,m),{});
 const frame=()=>R(3,2,554,296,'#081b2a',19,'#39778f',3)+R(11,10,538,280,'#123149',16)+R(20,20,520,35,'#1c4d65',10)+T(280,44,'DATA WORKSHOP',23);
 function axis(a,y=220){let lo=Math.floor(Math.min(...a)),hi=Math.ceil(Math.max(...a));if(lo===hi){lo--;hi++} const step=Math.max(1,Math.ceil((hi-lo)/7)),X=v=>58+(v-lo)/(hi-lo)*444;
  let out=L(45,y,515,y,'#b1cbd4',3);
  let ticks=[];for(let k=lo;k<=hi;k+=step)ticks.push(k);if(ticks.at(-1)!==hi)ticks.push(hi);
  const actual=[...new Set(a)].sort((x,y)=>x-y);if(actual.length<=7&&actual.every((v,i)=>!i||X(v)-X(actual[i-1])>=32))ticks=actual;
  for(let k of ticks)out+=L(X(k),y-5,X(k),y+6)+T(X(k),y+25,k,22);
  return {X,out};}
 function card(x,y,w,h,v,accent='#245b78'){return R(x+1,y+4,w,h,'#071520',7)+R(x,y,w,h,accent,7,'#7cadbb',1.5)+T(x+w/2,y+h/2+7,f(v),22)}
 function cards(a,y,active=[]){let step=Math.min(62,455/a.length),w=step-5,x0=280-a.length*step/2;return a.map((v,i)=>G('card'+i,card(x0+i*step,y,w,35,v,active.includes(i)?'#8b552e':'#245b78'))).join('')}
 function dots(a,X,y,color='#70cee4'){let m={};return a.map((v,i)=>{let n=(m[v]||0);m[v]=n+1;return G('dot'+i,C(X(v),y-10-n*16,6.8,color,'#d5f6ff',1.3))}).join('')}
 function bars(s,k){
  const a=s.values.map(Number),hist=s.mode==='hist',max=Math.max(...a,1),Y=225,dy=110/max,w=hist?124:84;
  let out=frame(),names=s.labels?.length===a.length?s.labels:a.map((_,i)=>hist?(i*10+'–<'+(i+1)*10):String.fromCharCode(65+i));
  const gridX=84,stepX=hist?w:124;
  for(let v=0;v<=max;v++){out+=L(gridX,Y-v*dy,486,Y-v*dy,'#45677e',1);if(v%Math.max(1,Math.ceil(max/4))===0)out+=T(65,Y-v*dy+6,v,22)}
  out+=L(gridX,Y,498,Y,pale,3)+L(gridX,Y,gridX,109,pale,3);
  a.forEach((v,i)=>{
   const x=hist?gridX+i*stepX:gridX+21+i*stepX,base=x+w/2,col=colors[i%colors.length];
   const height=v*dy;
   out+=T(base,247,names[i],22);
   if(k===0||k===1){for(let j=0;j<v;j++)out+=G('unit'+i+'-'+j,R(x+(hist?0:3),Y-(j+1)*dy,w-(hist?0:6),Math.max(2,dy-2),col,Math.min(5,dy/3),'#163845',1));}
   else out+=R(x,Y-height,w,height,col,hist?0:5,'#c0e8e7',1.1);
   if(k>0)out+=T(base,Y-height-8,v,22,gold);
  });
  if(k===3)out+=T(280,279,a.join(' + ')+' = '+a.reduce((x,y)=>x+y,0),22,mint);
  if(k===1)out+=T(280,80,hist?'Intervals':'Categories',22,gold);
  if(k===2)out+=T(280,80,'Frequency',22,gold);
  return out;
 }
 function dotPlot(s,k){const a=s.values.map(Number),{X,out:line}=axis(a,225);let out=frame()+line;
  if(k===0)out+=cards(a,72);
  else if(k===1)out+=cards(a,72);
  out+=dots(a,X,225);
  if(k===2)out+=Object.entries(cnt(a)).map(([v,n])=>T(X(+v),225-10-(n-1)*16-17,n,22,gold)).join('');
  if(k===3)out+=T(280,92,Object.values(cnt(a)).join(' + ')+' = '+a.length,24,mint);
  return out;}
 function boxPlot(s,k){
  const a=s.values.map(Number),sorted=[...a].sort((x,y)=>x-y),summary=s.variant==='summary';
  const n=sorted.length,h=Math.floor(n/2),m=med(sorted);
  let q1=summary?sorted[1]:med(sorted.slice(0,h)),q3=summary?sorted[3]:med(sorted.slice(Math.ceil(n/2)));
  if(!Number.isFinite(q1))q1=sorted[0];if(!Number.isFinite(q3))q3=sorted.at(-1);
  const A=[sorted[0],q1,m,q3,sorted.at(-1)],{X,out:line}=axis(sorted,240);
  let out=frame()+line;
  if(k===0)return out+cards(a,94);
  const central=n%2?[h]:[h-1,h];
  if(summary){out+=cards(sorted,72,k>=2?[3]:[]);if(k>=2){const step=Math.min(62,455/n),x0=280-n*step/2;['Min','Q1','Q2','Q3','Max'].forEach((t,i)=>out+=T(x0+i*step+(step-5)/2,130,t,22,i===3?gold:pale));}}
  else{
   out+=cards(sorted,68,k>=2?central:[]);
   if(k>=1){let step=Math.min(62,455/n),x0=280-n*step/2,w=step-5,lastLow=h-1,firstHigh=Math.ceil(n/2);
    if(h>0)out+=L(x0,115,x0+lastLow*step+w,115,'#58cfe2',4)+L(x0+firstHigh*step,115,x0+(n-1)*step+w,115,'#c4a3fa',4);
    if(k>=2&&s.variant==='median')out+=T(280,144,n%2?'Q2 = '+f(m):`(${sorted[h-1]} + ${sorted[h]}) ÷ 2 = ${f(m)}`,21,mint);
   }
  }
  const cy=187,x0=X(A[0]),x1=X(A[1]),x2=X(A[2]),x3=X(A[3]),x4=X(A[4]);
  if(k>=2){out+=L(x0,cy,x4,cy,'#93dcd1',3)+L(x0,cy-12,x0,cy+12)+L(x4,cy-12,x4,cy+12)+R(x1,cy-19,x3-x1,38,'#36798b',4,mint,2)+L(x2,cy-20,x2,cy+20,gold,4);}
  if(k===3){const labels=['Min','Q1','Q2','Q3','Max'];let left=36;
   for(let i=0;i<5;i++){const x=left+i*105;out+=R(x,144,92,25,i===2?'#825432':'#24556e',5)+T(x+46,162,labels[i]+' '+f(A[i]),22,i===2?gold:'#ecfaff');}
  }
  return out;
 }
 const unitPos=(a,i,j)=>{const n=a.length,cell=Math.min(145,470/n),x0=280-n*cell/2+cell/2;return [x0+i*cell-22+(j%4)*14,208-Math.floor(j/4)*15]};
 function sharePlan(a){const avg=mean(a),good=a.every(Number.isInteger)&&Number.isInteger(avg)&&a.every(v=>v>=0&&v<=24),plan=[];
  if(!good)return plan;let needed=[];for(let i=0;i<a.length;i++)for(let j=a[i];j<avg;j++)needed.push([i,j]);
  for(let i=0;i<a.length;i++)for(let j=avg;j<a[i];j++){let q=needed.shift();if(q)plan.push({i,j,to:q})}return plan;
 }
 function sharing(s,k){let a=s.values.map(Number),av=mean(a),arr=k>=3?a.map(()=>av):a,cell=Math.min(145,470/a.length),x0=280-a.length*cell/2+cell/2;
  let out=frame();if(k===0)out+=T(280,93,a.join(' · '),23,gold);
  if(k===1)out+=T(280,93,a.join(' + '),23,gold);
  if(k===2)out+=T(280,93,'Total = '+f(a.reduce((x,y)=>x+y,0)),22,gold);
  if(k===3)out+=T(280,91,`${f(a.reduce((x,y)=>x+y,0))} ÷ ${a.length} = ${f(av)}`,26,mint);
  arr.forEach((v,i)=>{const x=x0+i*cell;out+=R(x-cell/2+8,116,cell-16,117,'#203e50',12,'#829cab')+R(x-cell/2+10,219,cell-20,11,'#5a8394',4);
   if(Number.isInteger(v)&&v>=0&&v<=24){for(let j=0;j<v;j++){let [xx,yy]=unitPos(arr,i,j);out+=G('u'+i+'_'+j,R(xx,yy,10,12,colors[i%colors.length],3,'#f0e6cb',0.8));}}
   else out+=R(x-18,216-Math.min(85,v/Math.max(...a,1)*85),36,Math.min(85,v/Math.max(...a,1)*85),colors[i%colors.length],5);
   out+=T(x,256,f(v),22,k>=3?mint:pale);});
  return out;
 }

 function balanceMean(s,k){
   const a=s.values.map(Number),m=mean(a),{X,out:line}=axis(a,237),centre=X(m);
   let out=frame()+line+dots(a,X,237)+cards(a,65);
   if(k>=1)out+=L(X(a[0]),178,X(a.at(-1)),178,'#d6c48c',7);
   if(k>=2){out+=`<path d="M${centre} 182l-17 34h34Z" fill="#deb865"/>`+L(centre,115,centre,237,mint,3,'4 4');
   for(let i=0;i<Math.floor(a.length/2);i++){const u=a[i],v=a[a.length-1-i];if(Math.abs(u+v-2*m)<1e-8)out+=L(X(u),150+i*11,X(v),150+i*11,colors[i],3);}
   }
   if(k===3)out+=T(280,127,`(${a.join(' + ')}) ÷ ${a.length} = ${f(m)}`,21,mint);
   return out;
 }
 function spread(s,k){const raw=s.values.map(Number),a=[...raw].sort((x,y)=>x-y),{X,out:line}=axis(a,231),m=med(a),av=mean(a),range=a.at(-1)-a[0],freq=cnt(a),best=Math.max(...Object.values(freq)),modes=best>1?Object.keys(freq).filter(x=>freq[x]===best).map(Number):[];
  let out=frame()+line+dots(a,X,231);
  if(k===0)return out+cards(raw,71);
  out+=cards(a,65,k>=2?[Math.floor((a.length-1)/2),Math.ceil((a.length-1)/2)]:[]);
  const showRange=s.variant!=='mode',showMode=s.variant!=='range';
  if(k>=2&&showRange){const x0=X(a[0]),x1=X(a.at(-1));out+=L(x0,155,x1,155,gold,3)+L(x0,148,x0,162,gold,3)+L(x1,148,x1,162,gold,3)+T(280,145,`${a.at(-1)} − ${a[0]} = ${range}`,20,gold);}
  if(k>=2&&showMode){for(let v of modes)out+=C(X(v),222,11,'none',mint,3);}
  if(k===3){if(s.variant==='range')out+=T(280,119,'Range = '+range,22,mint);else if(s.variant==='mode')out+=T(280,119,'Mode: '+(modes.length?modes.join(', '):'none'),22,mint);
   else{out+=L(X(m),175,X(m),231,mint,3,'4 4')+L(X(av),175,X(av),231,violet,3,'4 4')+T(280,118,`Median ${f(m)} · Mean ${f(av)} · Mode ${modes.join(', ')||'none'}`,20,mint);}
  }
  return out;}
 function art(s,k){if(s.mode==='bars'||s.mode==='hist')return bars(s,k);if(s.mode==='dots')return dotPlot(s,k);if(s.mode==='box')return boxPlot(s,k);if(s.mode==='mean')return s.variant==='balance'?balanceMean(s,k):sharing(s,k);return spread(s,k)}
 // Collect only text actually emitted by this scene's requested state. This
 // is authored SVG-token metadata, not inspection of hidden DOM or answer data.
 // Keep reading order and group nearby visual rows; exact text stays separate.
 const labelStates={neutral:0,sorted:1,classified:2,shown:3};
 function readableLabels(L,s,k){
  const stage=L.one('.pkStage');if(!stage)return [];
  const matrix=stage.querySelector('.pkBack svg')?.getScreenCTM(),scale=matrix?Math.hypot(matrix.c,matrix.d):Math.min(stage.clientWidth/560,stage.clientHeight/300),marks=[];
  labelCapture=(x,y,text,size)=>{if(size*scale<13.02&&String(text).trim())marks.push({x,y,text:String(text).trim()})};
  try{art(s,k)}finally{labelCapture=null}
  const rows=[];marks.sort((a,b)=>a.y-b.y||a.x-b.x).forEach(m=>{let row=rows.find(r=>Math.abs(r.y-m.y)<10);if(!row){row={y:m.y,items:[]};rows.push(row)}if(!row.items.some(v=>v.text===m.text))row.items.push(m)});
  return rows.map(r=>r.items.sort((a,b)=>a.x-b.x).map(v=>v.text));
 }
 function render(L,s,k){L.one('[data-stat-workshop]').innerHTML=art(s,k);L.diagramLabels?.(readableLabels(L,s,k))}
 function play(L,s){if(s.mode==='mean'&&s.variant!=='balance'){
  const a=s.values.map(Number);return sharePlan(a).map(({i,j,to},n)=>{let [x,y]=unitPos(a,i,j),[X,Y]=unitPos(a,to[0],to[1]),elem=L.one('[data-stat="u'+i+'_'+j+'"]');return [elem,[{transform:'translate(0px,0px)'},{transform:`translate(${(X-x)/2}px,${Y-y-36}px)`,offset:.55},{transform:`translate(${X-x}px,${Y-y}px)`}],350+n*100,1400+n*110]});
 }
  if(s.mode==='bars'||s.mode==='hist'||s.mode==='dots'){let arr=[...L.one('[data-stat-workshop]').querySelectorAll('[data-stat^=unit],[data-stat^=dot]')];return arr.map((elem,j)=>[elem,[{opacity:.35,transform:'translateY(-24px)'},{opacity:1,transform:'translateY(0px)'}],80+j*35,500+j*35]);}
  return [];
 }
 const cues=(L,s)=>s.mode==='mean'&&s.variant!=='balance'?[[2400,()=>render(L,s,3)]]:[[850,()=>render(L,s,1)],[1800,()=>render(L,s,2)]];
 scene('math-statistics-workshop',{labels:(L,s,state)=>readableLabels(L,s,labelStates[state]??0),set:{mode:'dots',values:[2,4,4,6],kind:0,label:'',variant:'',labels:[]},things:[],
 draw:(L,s)=>L.full('<g data-stat-workshop="">'+art(s,0)+'</g>'),
 states:{neutral:(L,s)=>render(L,s,0),sorted:(L,s)=>render(L,s,1),classified:(L,s)=>render(L,s,2),shown:(L,s)=>render(L,s,3)},
 moves:{show:{from:'neutral',to:'shown',ms:3200,play,cues},first:{from:'neutral',to:'classified',ms:2400,play,cues:(L,s)=>s.mode==='mean'?[[2000,()=>render(L,s,2)]]:[[750,()=>render(L,s,1)],[1600,()=>render(L,s,2)]]}},
 cover:s=>'<svg viewBox="0 0 560 300">'+art(s,0)+'</svg>'});
})();
