// Equal-sized fraction pieces, signed decimal equivalence and nested number families.
;(()=>{
 const E=v=>String(v).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const R=(x,y,w,h,c,r=6,z='none',sw=1)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${z}" stroke-width="${sw}"/>`;
 // The text helper emits the same exact visual token to the optional authored legend.
 let labelCapture=null;
 const T=(x,y,v,s=20,c='#eef9ff')=>{labelCapture?.(x,y,v,s);return `<text x="${x}" y="${y}" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="700" font-size="${s}" style="fill:${c};stroke:none;stroke-width:0;paint-order:normal">${E(v)}</text>`};
 const blue='#a7dbfa',pink='#f9adbb',gold='#ffe198',mint='#88ebc5',dim='#b5d6e4';
 const panel=t=>R(3,2,554,296,'#081e2c',18,'#3b7b95',3)+R(11,10,538,280,'#12374b',15)+R(20,20,520,35,'#245670',10)+T(280,44,t,23);
 const box=(x,y,w,h,t,c=blue)=>R(x,y,w,h,'#24546c',8,c,1.6)+T(x+w/2,y+h/2+7,t,Math.min(25,w/Math.max(2,String(t).length*.62)),c);
 const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
 const lcm=(a,b)=>a*b/gcd(a,b);
 const fmt=v=>String(v).replace('-','−');
 const fr=(a,b)=>fmt(a)+'/'+b;
 function strip(x,y,w,h,d,n,c,removed=0,other=0){
  let a=R(x,y,w,h,'#1b3e53',4,dim,1.1),u=w/d;
  for(let i=0;i<d;i++){let selected=i<n,remove=removed&&i>=n-removed&&i<n,add=other&&i>=n&&i<n+other;
   let fill=remove?'#293e51':selected?c:add?pink:'#17394c';
   a+=R(x+i*u+1,y+1,u-2,h-2,fill,1,remove?pink:dim,.8);
   if(remove)a+=`<path d="M${x+i*u+4} ${y+5} L${x+(i+1)*u-4} ${y+h-5} M${x+(i+1)*u-4} ${y+5} L${x+i*u+4} ${y+h-5}" stroke="${pink}" stroke-width="1.9"/>`;
  }return a
 }
 function fractions(s,k){
  const [a,b,c,d]=s.values,L=lcm(b,d),A=a*L/b,C=c*L/d,sub=s.variant==='minus',res=sub?A-C:A+C;
  let out=panel('EQUAL-SIZE PIECES')+T(280,80,fr(a,b)+' '+(sub?'−':'+')+' '+fr(c,d),25,gold);
  out+=T(76,119,fr(a,b),20,blue)+T(76,169,fr(c,d),20,pink);
  const D1=k?L:b,D2=k?L:d,N1=k?A:a,N2=k?C:c;
  out+=strip(127,99,388,34,D1,N1,blue)+strip(127,149,388,34,D2,N2,pink);
  if(k)out+=T(76,137,fr(A,L),17,blue)+T(76,187,fr(C,L),17,pink);
  if(k>=2)out+=strip(127,207,388,37,L,A,blue,sub?C:0,sub?0:C);
  if(k===3)out+=T(280,276,fr(A,L)+' '+(sub?'−':'+')+' '+fr(C,L)+' = '+fr(res,L),23,mint);
  return out;
 }
 function meet(s,k){
  let [a,b]=s.values,L=lcm(a,b),out=panel('COMMON DENOMINATOR')+T(280,82,a+'   |   '+b,26,gold);
  let w=445,X=80;
  for(let row=0;row<2;row++){let q=row?b:a,y=120+row*75,c=row?pink:blue,n=L/q;
   out+=T(47,y+8,q,20,c)+strip(X,y-12,w,36,q,0,c);
   if(k>=1)out+=strip(X,y+26,w,22,L,0,c);
   if(k>=2)out+=T(280,y+19,q+' × '+n+' = '+L,18,c);
  }
  if(k===3)out+=T(280,282,'LCM = '+L,25,mint);
  return out;
 }
 function families(s,k){
  let out=panel('NUMBER FAMILIES');
  if(!k&&s.variant==='choice')return out+box(57,109,446,70,'Integer   |   Whole',gold);
  if(!k)return out+box(55,105,450,57,s.values.join('   |   '),gold);
  out+=R(35,65,490,220,'#1d4d65',13,blue,2)+T(106,90,'Rational',22,blue);
  out+=R(58,102,386,168,'#225e63',12,mint,2)+T(114,126,'Integer',22,mint);
  out+=R(83,142,281,113,'#345c59',11,gold,1.5)+T(127,163,'Whole',22,gold);
  out+=R(106,176,180,65,'#5b6347',9,gold,1.4)+T(196,198,'Counting',22,gold);
  if(k>=2){out+=box(116,204,76,30,'1',gold)+box(197,204,79,30,'8',gold)+box(294,198,58,36,'0',gold)+box(372,156,62,43,s.variant==='choice'?'−4':'−6',mint)+box(454,142,60,46,'3/4',blue);}
  return out;
 }
 function decimal(s,k){
  const [num,den]=s.values,g=gcd(num,den),n=num/g,d=den/g,digits=String(den).length-1,value=fmt((num/den).toFixed(digits));let out=panel('SAME RATIONAL VALUE')+T(280,84,value,30,gold);
  if(!k)return out+box(122,134,316,65,'?',dim);
  const neg=num<0,abs=Math.abs(num),whole=Math.floor(abs/den),part=abs%den;
  out+=box(32,104,83,54,neg?'−':'+',pink);
  if(whole)out+=box(122,104,110,54,whole+' whole',blue);
  const x=whole?250:132,ww=whole?273:390;
  if(den===10)out+=strip(x,113,ww,38,10,part,blue);
  else {const sz=12;for(let i=0;i<100;i++)out+=R(255+(i%10)*sz,101+Math.floor(i/10)*sz,11,11,i<part?blue:'#17394c',1,dim,.5);}
  if(k>=2)out+=box(28,den===100?178:178,190,47,fr(num,den),blue);
  if(k===3)out+=T(280,247,'÷ '+g+' top and bottom',22,gold)+T(280,275,fr(num,den)+' = '+fr(n,d),25,mint);
  return out;
 }
 function art(s,k){return s.mode==='fraction'?fractions(s,k):s.mode==='meet'?meet(s,k):s.mode==='family'?families(s,k):decimal(s,k)}
 // Collect only text actually emitted by this scene's requested state. This
 // is authored SVG-token metadata, not inspection of hidden DOM or answer data.
 // Keep reading order and group nearby visual rows; exact text stays separate.
 const labelStates={neutral:0,first:1,middle:2,shown:3};
 function readableLabels(L,s,k){
  const stage=L.one('.pkStage');if(!stage)return [];
  const matrix=stage.querySelector('.pkBack svg')?.getScreenCTM(),scale=matrix?Math.hypot(matrix.c,matrix.d):Math.min(stage.clientWidth/560,stage.clientHeight/300),marks=[];
  labelCapture=(x,y,text,size)=>{if(size*scale<13.02&&String(text).trim())marks.push({x,y,text:String(text).trim()})};
  try{art(s,k)}finally{labelCapture=null}
  const rows=[];marks.sort((a,b)=>a.y-b.y||a.x-b.x).forEach(m=>{let row=rows.find(r=>Math.abs(r.y-m.y)<10);if(!row){row={y:m.y,items:[]};rows.push(row)}if(!row.items.some(v=>v.text===m.text))row.items.push(m)});
  return rows.map(r=>r.items.sort((a,b)=>a.x-b.x).map(v=>v.text));
 }
 function draw(L,s,k){L.one('[data-fraction-family]').innerHTML=art(s,k);L.diagramLabels?.(readableLabels(L,s,k))}
 scene('fraction-family-workbench',{labels:(L,s,state)=>readableLabels(L,s,labelStates[state]??0),set:{mode:'fraction',values:[1,4,1,6],variant:''},things:[],draw:(L,s)=>L.full('<g data-fraction-family="">'+art(s,0)+'</g>'),states:{neutral:(L,s)=>draw(L,s,0),first:(L,s)=>draw(L,s,1),middle:(L,s)=>draw(L,s,2),shown:(L,s)=>draw(L,s,3)},moves:{show:{from:'neutral',to:'shown',ms:3600,play:()=>[],cues:(L,s)=>[[1150,()=>draw(L,s,1)],[2320,()=>draw(L,s,2)]]}},cover:s=>'<svg viewBox="0 0 560 300">'+art(s,0)+'</svg>'});
})();
