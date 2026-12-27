
;(()=>{
const D={mode:'cards',labels:['Read','Choose','Check','Explain'],index:0,selected:0,heading:''};
const E=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const R=(x,y,w,h,f,stroke='#466d7d',rx=12)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+rx+'" fill="'+f+'" stroke="'+stroke+'" stroke-width="2"/>';
const L=(x,y,u,v,c='#6d9fb1',w=3,d='')=>'<path d="M'+x+' '+y+'L'+u+' '+v+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" '+(d?'stroke-dasharray="'+d+'"':'')+'/>';
const T=(x,y,s,f=22,c='#eef7f3',w=480)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="650" font-size="'+Math.min(f,w/(Math.max(1,String(s).length)*.6))+'" fill="'+c+'">'+E(s)+'</text>';
const dot=(x,y,r=10,c='#8ac8c6')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" stroke="#f2d493" stroke-width="2"/>';
const col=(i,on)=>on?'#e2bd73':['#286879','#365981','#57617d','#486e64','#745579'][i%5];
const txtcol=on=>on?'#122c39':'#eff7f3';
function art(s,show){
 let a=Array.isArray(s.labels)?s.labels.slice(0,6):D.labels,ix=Math.min(a.length-1,Math.max(0,Number(s.index)||0)),out=R(10,10,540,280,'#10283c','#508597',18)+R(18,18,524,48,'#1c4055','#31586b',12)+T(280,49,s.heading||'English workbench',24);
 const active=i=>show&&i===ix;
 const tile=(x,y,w,h,i)=>R(x,y,w,h,col(i,active(i)),active(i)?'#ffe8a9':'#7ca1ae',12)+T(x+w/2,y+h/2+6,a[i],20,txtcol(active(i)),w-12);
 if(s.mode==='story'){
   let points=a.map((_,i)=>[54+i*452/Math.max(1,a.length-1),236-Math.sin(i*Math.PI/Math.max(1,a.length-1))*118]);
   for(let i=1;i<points.length;i++)out+=L(...points[i-1],...points[i],show?'#dfbd74':'#628999',6);
   for(let i=0;i<points.length;i++){let [x,y]=points[i];out+=dot(x,y,active(i)?13:8,col(i,active(i)));out+=T(x,y+(i===0||i===points.length-1?30:-19),a[i],15,active(i)?'#ffe7a4':'#e7f2f6',108)}
 }else if(s.mode==='timeline'){
   out+=L(48,172,510,172,'#a1c4ce',6)+'<path d="M510 172l-16 -9v18z" fill="#a1c4ce"/>';
   let step=452/Math.max(1,a.length-1);
   a.forEach((_,i)=>{let x=54+i*step,y=i%2===0?111:218;out+=L(x,172,x,y,'#789dab',2)+dot(x,172,active(i)?13:9,col(i,active(i)))+tile(Math.min(438,Math.max(20,x-60)),y-23,102,42,i)})
 }else if(s.mode==='argument'){
   let pt=[[280,104],[145,177],[415,177],[280,248]];
   out+=L(280,124,145,154,'#d1be91',3)+L(280,124,415,154,'#d1be91',3)+L(145,199,280,227,'#d1be91',3)+L(415,199,280,227,'#d1be91',3);
   a.forEach((_,i)=>{let [x,y]=pt[i]||[280,250];out+=tile(x-100,y-23,200,46,i)})
 }else if(s.mode==='poetry'){
   a.forEach((_,i)=>{let y=93+i*46;out+=R(56,y,448,40,col(i,active(i)),active(i)?'#ffe2a2':'#527e8a',7)+T(280,y+25,a[i],19,txtcol(active(i)),420);if(show&&i===ix)out+=dot(36,y+20,8,'#f5cb75')});
 }else if(s.mode==='chain'||s.mode==='practice'){
   let w=Math.min(114,(480-(a.length-1)*12)/a.length),x0=(560-(a.length*w+(a.length-1)*12))/2;
   a.forEach((_,i)=>{let x=x0+i*(w+12);out+=tile(x,133,w,76,i);if(i<a.length-1)out+=L(x+w,171,x+w+12,171,'#8fc0c5',3)});
   out+=L(x0,232,560-x0,232,'#7c9f9f',3);
 }else{
   a.forEach((_,i)=>{let x=36+(i%2)*252,y=86+Math.floor(i/2)*91;out+=tile(x,y,236,78,i)});
 }
 return out
}
const get=L=>L.one('[data-eng6-stage]');
scene('english-g6-cards',{set:D,things:[],draw:(L,s)=>L.full('<g data-eng6-stage="">'+art(s,false)+'</g>'),states:{neutral:(L,s)=>{get(L).innerHTML=art(s,false)},shown:(L,s)=>{get(L).innerHTML=art(s,true)}},moves:{show:{from:'neutral',to:'shown',ms:800,play:(L,s)=>{let e=get(L);e.innerHTML=art(s,true);return [[e,[{opacity:.45},{opacity:1}],0,800]]}}},cover:s=>'<svg viewBox="0 0 560 300">'+art(s,false)+'</svg>'});
})();
