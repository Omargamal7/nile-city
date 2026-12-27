// Reusable exact integer grouping, digit testing, prime factors and common multiples.
;(()=>{
 const E=v=>String(v).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const R=(x,y,w,h,c,r=8,z='none',sw=1)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${z}" stroke-width="${sw}"/>`;
 // The text helper emits the same exact visual token to the optional authored legend.
 let labelCapture=null;
 const T=(x,y,v,s=20,c='#edf8ff')=>{labelCapture?.(x,y,v,s);return `<text x="${x}" y="${y}" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="700" font-size="${s}" style="fill:${c};stroke:none;stroke-width:0;paint-order:normal">${E(v)}</text>`};
 const mint='#8fead0',gold='#ffe091',blue='#aee2fb',pink='#f8b6c2',dim='#b5d6e4';
 const panel=t=>R(3,2,554,296,'#091d2d',18,'#3d7f99',3)+R(11,10,538,280,'#12374c',15)+R(20,20,520,35,'#23556d',10)+T(280,44,t,23);
 const box=(x,y,w,h,t,c=blue)=>R(x,y,w,h,'#245269',7,c,1.6)+T(x+w/2,y+h/2+7,t,Math.min(25,w/Math.max(2,String(t).length*.62)),c);
 function split(n){let a=[];for(let p=2;p*p<=n;p++)while(n%p===0){a.push(p);n/=p;}if(n>1)a.push(n);return a}
 function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
 function dots(x,y,n,c,cols=8,sz=17){let a='';for(let i=0;i<n;i++)a+=R(x+i%cols*sz,y+Math.floor(i/cols)*sz,sz-3,sz-3,c,3,'#cee8ec',.6);return a}
 function divide(s,k){
  let [n,d]=s.values,m=Math.floor(n/d),rem=n%d,a=panel('EQUAL GROUPS')+T(280,84,n+' ÷ '+d,25,gold);
  if(!k)return a+R(56,103,448,157,'#1e495c',12,dim,1.6)+dots(83,120,n,blue,16,23);
  let columns=Math.min(6,m),w=470/Math.max(1,columns),h=Math.ceil(m/columns)>1?70:90;
  for(let i=0;i<Math.min(m,k===1?Math.ceil(m/2):m);i++){let x=45+i%columns*w,y=110+Math.floor(i/columns)*(h+7);a+=R(x+2,y,w-5,h,'#1b4157',8,blue,1.4)+dots(x+8,y+10,d,blue,Math.min(d,Math.max(1,Math.floor((w-20)/15))),15)}
  if(k>=2&&rem)a+=box(180,218,200,32,rem+' left',pink);
  if(k===3)a+=T(280,274,n+' = '+m+' × '+d+(rem?' + '+rem:''),24,mint);
  return a;
 }
 function digits(s,k){
  let n=s.values[0],ds=String(n).split('').map(Number),sum=ds.reduce((a,b)=>a+b,0),last=ds.at(-1),a=panel('DIGIT TESTS')+T(280,85,String(n),30,gold);
  if(!k)return s.variant==='choice'?panel('DIGIT TESTS')+box(100,126,360,70,'÷ 2   |   ÷ 3',dim):a+box(100,126,360,70,'?',dim);
  for(let i=0;i<ds.length;i++)a+=box(75+i*(410/ds.length),106,410/ds.length-10,45,ds[i],i===ds.length-1?gold:blue);
  if(s.variant==='ten'){
   a+=box(105,172,165,48,'Last digit: '+last,gold);
   if(k>=2)a+=box(290,172,165,48,last===0?'÷ 10 ✓':'÷ 10 ✗',last===0?mint:pink);
  }else{
   a+=box(75,171,200,47,ds.join(' + ')+' = '+sum,blue);
   if(k>=2)a+=box(291,171,194,47,'÷ 3 '+(sum%3===0?'✓':'✗'),sum%3===0?mint:pink);
   if(k===3)a+=T(280,260,'÷ 2 '+(last%2===0?'✓':'✗')+'    |    ÷ 6 '+(n%6===0?'✓':'✗'),25,n%6===0?mint:gold);
  }return a
 }
 function prime(s,k){
  let nums=s.values,a=panel(s.variant==='tree'?'PRIME FACTORS':'FACTOR PAIRS');
  if(s.variant==='tree'){
   const n=nums[0],parts=split(n);a+=box(200,67,160,41,n,gold);if(!k)return a;
   let first=parts[0],rest=n/first;a+=box(99,120,150,40,first,blue)+box(311,120,150,40,rest,blue)+`<path d="M280 109 L174 120 M280 109 L386 120" stroke="${dim}" stroke-width="2"/>`;
   if(k>=2){let w=470/parts.length;parts.forEach((p,i)=>a+=box(45+i*w+3,183,w-6,46,p,mint));}
   if(k===3)a+=T(280,267,parts.join(' × ')+' = '+n,24,mint);return a;
  }
  let w=470/nums.length;nums.forEach((n,i)=>{let x=45+i*w;a+=box(x+3,70,w-6,48,n,gold);if(k){let f=split(n),pair=n===1?'1':f.length===1?'1 × '+n:f[0]+' × '+n/f[0];a+=box(x+3,130,w-6,48,pair,blue);if(k>=2)a+=box(x+3,191,w-6,42,n===1?'Neither':f.length===1?'Prime':'Composite',n===1?gold:f.length===1?mint:pink)}});return a
 }
 function multiple(s,k){
  const [a,b]=s.values,g=gcd(a,b),l=a*b/g,X=40,Y=500,px=v=>X+(Y-X)*v/l;
  let out=panel('FIRST COMMON MULTIPLE')+T(280,84,a+' and '+b,25,gold);
  out+=R(40,101,480,161,'#173d53',8,dim,1.2);
  for(let i=1;i<=2;i++){let q=i===1?a:b,y=i===1?145:211,c=i===1?blue:pink,n=l/q,seen=k===0?0:k===1?Math.max(1,Math.ceil(n/2)):n;
   out+=T(62,y-18,'×'+q,22,c)+`<path d="M${X} ${y} H${Y}" stroke="${dim}" stroke-width="2"/>`;
   for(let j=1;j<=seen;j++){let x=px(j*q);out+=`<circle cx="${x}" cy="${y}" r="6.5" fill="${c}"/>`+T(x,y+24,j*q,Math.min(22,400/n),c);}
  }
  if(k===3)out+=`<path d="M500 126 V225" stroke="${mint}" stroke-width="3" stroke-dasharray="5 5"/>`+T(280,282,'LCM = '+l,24,mint);
  return out;
 }
 function shared(s,k){
  const [a,b]=s.values,aa=split(a),bb=split(b),rest=[...bb],common=[],left=[];aa.forEach(x=>{let i=rest.indexOf(x);if(i>=0){common.push(x);rest.splice(i,1)}else left.push(x)});
  let out=panel('COMMON PRIME FACTORS')+T(280,83,a+'     |     '+b,25,gold);
  if(!k)return out+box(70,122,180,76,'?',blue)+box(310,122,180,76,'?',pink);
  function cards(ns,x,y,w,c){let u=w/Math.max(1,ns.length);return ns.map((n,i)=>box(x+i*u+2,y,u-4,40,n,c)).join('')}
  if(k===1)return out+cards(aa,55,119,215,blue)+cards(bb,290,119,215,pink);
  out+=R(47,108,466,126,'#214559',12,dim,1.4)+R(210,108,140,126,'#265b58',10,mint,1.4)+T(128,135,a+' only',22,blue)+T(280,135,'Shared',22,mint)+T(431,135,b+' only',22,pink)+cards(left,55,155,147,blue)+cards(common,216,155,128,mint)+cards(rest,357,155,147,pink);
  if(k===3)out+=T(280,272,'GCF = '+(common.length?common.join(' × ')+' = ':'')+gcd(a,b),24,mint);
  return out;
 }
 function groups(s,k){
  const [a,b]=s.values,g=gcd(a,b),x=a/g,y=b/g;let out=panel(s.variant==='sum'?'FACTOR A SUM':'IDENTICAL BASKETS')+T(280,84,s.variant==='sum'?a+' + '+b:a+'   |   '+b,26,gold);
  if(!k)return out+box(75,110,185,80,a,blue)+box(300,110,185,80,b,pink);
  let cols=5,w=470/cols,h=40,n=k===1?Math.min(g,5):g;
  for(let i=0;i<n;i++){let j=i%cols,row=Math.floor(i/cols),px=45+j*w,py=103+row*46;out+=R(px+3,py,w-7,h,'#21485b',7,dim,1.3)+dots(px+9,py+5,x,blue,6,14)+dots(px+9,py+21,y,pink,6,14)}
  if(k===3)out+=T(280,270,s.variant==='sum'?g+'('+x+' + '+y+') = '+(a+b):g+' baskets  ·  '+x+' + '+y+' each',24,mint);
  return out;
 }
 function art(s,k){return s.mode==='divide'?divide(s,k):s.mode==='digits'?digits(s,k):s.mode==='prime'?prime(s,k):s.mode==='multiple'?multiple(s,k):s.mode==='shared'?shared(s,k):groups(s,k)}
 // Collect only text actually emitted by this scene's requested state. This
 // is authored SVG-token metadata, not inspection of hidden DOM or answer data.
 // Keep reading order and group nearby visual rows; exact text stays separate.
 const labelStates={neutral:0,start:1,middle:2,shown:3};
 function readableLabels(L,s,k){
  const stage=L.one('.pkStage');if(!stage)return [];
  const matrix=stage.querySelector('.pkBack svg')?.getScreenCTM(),scale=matrix?Math.hypot(matrix.c,matrix.d):Math.min(stage.clientWidth/560,stage.clientHeight/300),marks=[];
  labelCapture=(x,y,text,size)=>{if(size*scale<13.02&&String(text).trim())marks.push({x,y,text:String(text).trim()})};
  try{art(s,k)}finally{labelCapture=null}
  const rows=[];marks.sort((a,b)=>a.y-b.y||a.x-b.x).forEach(m=>{let row=rows.find(r=>Math.abs(r.y-m.y)<10);if(!row){row={y:m.y,items:[]};rows.push(row)}if(!row.items.some(v=>v.text===m.text))row.items.push(m)});
  return rows.map(r=>r.items.sort((a,b)=>a.x-b.x).map(v=>v.text));
 }
 function draw(L,s,k){L.one('[data-factor-workbench]').innerHTML=art(s,k);L.diagramLabels?.(readableLabels(L,s,k))}
 scene('factor-workbench',{labels:(L,s,state)=>readableLabels(L,s,labelStates[state]??0),set:{mode:'divide',values:[24,6],variant:''},things:[],draw:(L,s)=>L.full('<g data-factor-workbench="">'+art(s,0)+'</g>'),states:{neutral:(L,s)=>draw(L,s,0),start:(L,s)=>draw(L,s,1),middle:(L,s)=>draw(L,s,2),shown:(L,s)=>draw(L,s,3)},moves:{show:{from:'neutral',to:'shown',ms:3600,play:()=>[],cues:(L,s)=>[[1150,()=>draw(L,s,1)],[2300,()=>draw(L,s,2)]]}},cover:s=>'<svg viewBox="0 0 560 300">'+art(s,0)+'</svg>'});
})();
