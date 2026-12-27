// Reusable input-output machine, rule table and coordinate plotting. No lesson prose or answer key.
;(()=>{
 const E=v=>String(v).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const F=v=>String(Math.round(v*100000)/100000).replace('-','−');
 const R=(x,y,w,h,c,r=8,z='none',sw=1)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${z}" stroke-width="${sw}"/>`;
 // The text helper emits the same exact visual token to the optional authored legend.
 let labelCapture=null;
 const T=(x,y,v,s=19,c='#eff9ff')=>{labelCapture?.(x,y,v,s);return `<text x="${x}" y="${y}" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="700" font-size="${s}" style="fill:${c};stroke:none;stroke-width:0;paint-order:normal" fill="${c}">${E(v)}</text>`};
 const L=(x,y,X,Y,c='#96becb',w=2,d='')=>`<path d="M${x} ${y}L${X} ${Y}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" ${d?'stroke-dasharray="'+d+'"':''}/>`;
 const C=(x,y,r,c,z='#d3eff8')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${z}" stroke-width="1.5"/>`;
 const G=(id,b)=>`<g data-fp="${id}">${b}</g>`;
 const gold='#ffe197',mint='#7fefc6',blue='#8fd6f4',pink='#f8b4ae',pale='#b1cddd';
 function board(title){return R(3,2,554,296,'#081b2a',19,'#39778f',3)+R(11,10,538,280,'#123149',16)+R(20,20,520,35,'#1d506a',10)+T(280,44,title,23)}
 function arrow(x,y,X,Y,c=gold){let dx=X-x,dy=Y-y,ang=Math.atan2(dy,dx),a=[X-10*Math.cos(ang-.65),Y-10*Math.sin(ang-.65)],b=[X-10*Math.cos(ang+.65),Y-10*Math.sin(ang+.65)];return L(x,y,X,Y,c,3)+`<path d="M${X} ${Y}L${a.join(' ')}L${b.join(' ')}Z" fill="${c}"/>`;}
 function label(a,b){return 'y = '+(a===1?'x':a===-1?'−x':F(a)+'x')+(b>0?' + '+F(b):b<0?' − '+F(-b):'')}
 function chip(x,y,txt,c,w=100){return R(x-w/2+2,y-21,w,44,'#091d2b',9)+R(x-w/2,y-25,w,44,'#24556d',9,c,2)+T(x,y+6,txt,25,c)}
 function machine(s,k){
  let a=s.a,b=s.b,x=s.inputs[0],role=s.variant==='role',flowers=s.variant==='flowers',pencils=s.variant==='pencils';
  if(s.variant==='contrast'&&k>=2){a=s.other[0];b=s.other[1];x=s.other[2];}
  const prod=a*x,y=prod+b,show=k>0;
  let out=board('INPUT  →  RULE  →  OUTPUT');
  out+=T(280,84,flowers?'7 flowers / bouquet':pencils?'7 EGP / pencil':label(a,b),25,gold);
  const inputs=flowers?(show?'Bouquets':'?'):pencils?'Pencils':role?(show?'x':'?'):'x',output=flowers?(show?'Flowers':'?'):pencils?'EGP':role?(show?'y':'?'):'y';
  out+=R(23,112,124,100,'#1b4057',11,'#619bb0')+R(206,102,148,120,'#1a5267',13,'#82b7c2')+R(413,112,124,100,'#1b4057',11,'#619bb0');
  out+=T(85,137,inputs,22,blue)+T(280,127,'× '+F(a),22,gold)+T(280,185,b?' '+(b>0?'+ '+F(b):'− '+F(-b)):'',23,b?pink:gold)+T(475,137,flowers&&k===0?'?':output,22,mint);
  out+=arrow(149,166,200,166)+arrow(359,166,410,166);
  if((role||flowers)&&k===0)out+=chip(85,174,'?',blue,82);else out+=G('input',chip(85,174,F(x),blue,82));
  if(k===0)out+=G('token',C(159,166,7,blue));
  if(k>=1)out+=T(280,153,F(a)+' × '+F(x),20,'#d8f4ff')+T(280,218,F(prod),21,gold);
  if(k>=2)out+=chip(475,174,F(y),mint,82);else out+=chip(475,174,'?',mint,82);
  if(k===3)out+=T(280,263,F(a)+' × '+F(x)+(b>0?' + '+F(b):b<0?' − '+F(-b):'')+' = '+F(y),24,mint);
  return out;
 }
 function table(s,k){
  let a=s.a,b=s.b,inputs=s.inputs,find=s.variant==='find';
  if(s.variant==='contrast'&&k>=2){a=s.other[0];b=s.other[1];inputs=s.other.slice(2);}
  let out=board('RULE TABLE'),n=inputs.length,step=Math.min(106,416/n),x0=114;
  out+=R(34,94,69,42,'#1d536c',7)+T(68,121,'x',22,blue)+R(34,160,69,42,'#1d536c',7)+T(68,187,'y',22,mint);
  let raw=inputs.map(i=>a*i+b);
  for(let i=0;i<n;i++){let x=x0+i*step,known=find||k>=2||k===1&&i===0;
   out+=R(x,94,step-6,42,'#25546e',6,blue)+T(x+(step-6)/2,121,F(inputs[i]),22,blue);
   out+=R(x,160,step-6,42,known?'#256050':'#244556',6,known?mint:'#587b88')+T(x+(step-6)/2,187,known?F(raw[i]):'?',22,known?mint:pale);
   if(k>=2&&i<n-1){out+=T(x+step-3,154,'+'+F(inputs[i+1]-inputs[i]),20,blue);out+=T(x+step-3,226,(raw[i+1]-raw[i]>=0?'+':'')+F(raw[i+1]-raw[i]),20,gold);}
  }
  if(!find||k>=2)out+=T(280,83,label(a,b),24,gold);
  if(k===1&&find)out+=T(280,83,'x = 0',22,gold);
  if(k===3)out+=T(280,264,'× '+F(a)+(b?'   '+(b>0?'+ ':'− ')+F(Math.abs(b)):''),23,mint);
  return out;
 }
 function grid(s,k){
  const x=s.inputs[0],y=s.inputs[1],points=s.variant==='series'?s.points:[[x,y]],series=s.variant==='series',hidden=s.variant==='check';
  const maxX=Math.max(4,...points.map(p=>p[0])),maxY=Math.max(7,...points.map(p=>p[1])),d=Math.min(26,190/Math.max(maxX,maxY)),gx=n=>76+n*d,gy=n=>256-n*d;
  let out=board('COORDINATE GRID');
  for(let i=0;i<=maxX;i++)out+=L(gx(i),gy(0),gx(i),gy(maxY),'#42677c',1.1)+T(gx(i),279,i,22);
  for(let i=1;i<=maxY;i++)out+=L(gx(0),gy(i),gx(maxX),gy(i),'#42677c',1.1)+T(58,gy(i)+6,i,22);
  out+=arrow(gx(0),gy(0),gx(maxX)+15,gy(0),pale)+arrow(gx(0),gy(0),gx(0),gy(maxY)-14,pale)+T(gx(maxX)+23,279,'x',22,blue)+T(36,gy(maxY)-8,'y',22,mint);
  const sx=408;
  if(series){
   out+=R(338,74,194,179,'#1d4055',10,'#6293a3')+T(387,100,'x',22,blue)+T(483,100,'y',22,mint);
   points.forEach(([u,v],i)=>{const y0=120+i*32,reveal=k>=2||k===1&&i<2;
    out+=R(351,y0-16,72,27,'#285972',5)+T(387,y0+5,u,22,blue)+R(447,y0-16,72,27,'#285972',5)+T(483,y0+5,reveal?v:'?',22,mint);
    if(reveal)out+=G('point'+i,C(gx(u),gy(v),6.5,i===2?gold:mint));
   });
  }else{
   if(!hidden||k>1)out+=chip(sx,99,'('+F(x)+', '+F(y)+')',gold,126);
   else out+=T(sx,99,label(s.a,s.b),22,gold);
   if(k===0)out+=G('cursor',C(gx(0),gy(0),8,gold));
   if(k>=1)out+=arrow(gx(0),gy(0),gx(x),gy(0),blue)+L(gx(x),gy(0),gx(x),gy(y),blue,2,'5 5');
   if(k>=2)out+=arrow(gx(x),gy(0),gx(x),gy(y),mint)+C(gx(x),gy(y),8,mint)+T(sx,164,'x = '+F(x),22,blue)+T(sx,203,'y = '+F(y),22,mint);
   if(k===3&&hidden)out+=T(sx,247,F(s.a)+' × '+F(x)+' + '+F(s.b)+' = '+F(y),19,mint);
  }
  return out;
 }
 function art(s,k){return s.mode==='table'?table(s,k):s.mode==='grid'?grid(s,k):machine(s,k)}
 function inputTarget(L,s){
   const target=s.mode==='grid'?[76,206,105,78]:s.mode==='table'?[68,97,82,90]:[85,112,124,100];
   return L.piece('start','<svg viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" fill="transparent"/></svg>',target,{tap:s.mode==='grid'?'Origin':s.mode==='table'?'Input column':'Input card',also:'disabled'});
 }
 // Collect only text actually emitted by this scene's requested state. This
 // is authored SVG-token metadata, not inspection of hidden DOM or answer data.
 // Keep reading order and group nearby visual rows; exact text stays separate.
 const labelStates={neutral:0,rule:1,outputs:2,shown:3};
 function readableLabels(L,s,k){
  const stage=L.one('.pkStage');if(!stage)return [];
  const matrix=stage.querySelector('.pkBack svg')?.getScreenCTM(),scale=matrix?Math.hypot(matrix.c,matrix.d):Math.min(stage.clientWidth/560,stage.clientHeight/300),marks=[];
  labelCapture=(x,y,text,size)=>{if(size*scale<13.02&&String(text).trim())marks.push({x,y,text:String(text).trim()})};
  try{art(s,k)}finally{labelCapture=null}
  const rows=[];marks.sort((a,b)=>a.y-b.y||a.x-b.x).forEach(m=>{let row=rows.find(r=>Math.abs(r.y-m.y)<10);if(!row){row={y:m.y,items:[]};rows.push(row)}if(!row.items.some(v=>v.text===m.text))row.items.push(m)});
  return rows.map(r=>r.items.sort((a,b)=>a.x-b.x).map(v=>v.text));
 }
 function render(L,s,k){L.one('[data-function-pipeline]').innerHTML=art(s,k);L.diagramLabels?.(readableLabels(L,s,k))}
 function play(L,s){if(s.mode==='machine'){let e=L.one('[data-fp=token]');return [[e,[{transform:'translateX(0px)'},{transform:'translateX(95px)'},{transform:'translateX(132px)'}],170,1050]];}
  if(s.mode==='grid'&&s.variant!=='series'){const [x,y]=s.inputs,d=Math.min(26,190/Math.max(4,x,7,y)),e=L.one('[data-fp=cursor]');return [[e,[{transform:'translate(0px,0px)'},{transform:'translate('+x*d+'px,0px)',offset:.52},{transform:'translate('+x*d+'px,'+(-y*d)+'px)'}],160,1450]];}
  return [];}
 const cues=(L,s)=>[[s.mode==='grid'&&s.variant!=='series'?1500:1100,()=>render(L,s,1)],[2250,()=>render(L,s,2)]];
 scene('function-pipeline',{labels:(L,s,state)=>readableLabels(L,s,labelStates[state]??0),set:{mode:'machine',a:2,b:1,inputs:[2,5],points:[],variant:'',other:[]},things:['start'],
 draw:(L,s)=>L.full('<g data-function-pipeline="">'+art(s,0)+'</g>')+inputTarget(L,s),
 states:{neutral:(L,s)=>render(L,s,0),rule:(L,s)=>render(L,s,1),outputs:(L,s)=>render(L,s,2),shown:(L,s)=>render(L,s,3)},
 moves:{show:{from:'neutral',to:'shown',ms:3600,play,cues}},
 cover:s=>'<svg viewBox="0 0 560 300">'+art(s,0)+'</svg>'});
})();
