// Two colors of actual hundredths. A one-meter square is a 10x10 grid of identical cells.
const K=mathsKit,P='hs2-',size=17.3,side=15.9,y0=62;
const value=s=>({a:Math.max(0,Math.min(100,Math.trunc(+s.a))),b:Math.max(0,Math.min(100,Math.trunc(+s.b)))});
const trayXs=s=>{const {a,b}=value(s);return a+b>100?[71,316]:[193.5]};
function rows(s){
 const {a,b}=value(s),out=[];
 for(let i=0;i<a+b;i++){
  const grid=Math.floor(i/100),r=Math.floor(i%100/10),c=i%10,color=i<a?'gold':'blue',k=grid+'-'+r+'-'+color;
  let row=out.at(-1);if(!row||row.k!==k){row={k,grid,r,color,cells:[]};out.push(row)}
  row.cells.push(c);
 }return out;
}
function art(p,s,full=false){
 const {a,b}=value(s),xs=trayXs(s);
 const grids=xs.map((x,i)=>{
  const tray='<rect x="'+(x-8)+'" y="'+(y0-7+5)+'" width="189" height="189" rx="12" fill="#06121d"/><rect x="'+(x-8)+'" y="'+(y0-7)+'" width="189" height="189" rx="12" fill="'+scienceKit.url(p+'panel')+'" stroke="#8aaeb7" stroke-width="1.6"/>';
  const holes=Array.from({length:100},(_,n)=>'<rect x="'+(x+n%10*size)+'" y="'+(y0+Math.floor(n/10)*size)+'" width="'+side+'" height="'+side+'" rx="2" fill="#102333" stroke="#7793a1" stroke-opacity=".6" stroke-width=".65"/>').join('');
  const count=Math.max(0,Math.min(100,a+b-i*100));
  const rim=K.group('rim'+i,'<rect x="'+(x-10)+'" y="'+(y0-9)+'" width="193" height="193" rx="14" stroke="#fbd475" stroke-width="3.5" fill="none"/>','style="opacity:'+(full&&count===100?1:0)+';transform-box:fill-box;transform-origin:center"');
  return tray+holes+rim+K.group('total'+i,K.type(x+86.5,266,(full?count:0)+'/100',22,'#e5f7ef'),'style="opacity:'+(full?1:0)+'"');
 }).join('');
 const colored=rows(s).map(r=>K.group('row'+r.k,r.cells.map(c=>K.tile(p,xs[r.grid]+c*size,y0+r.r*size,side,r.color)).join(''),'style="opacity:'+(full?1:0)+'"')).join('');
 return K.board(p)+K.chip(p,174,13,114,34,a+'/100','gold')+K.type(280,38,'+',27,'#f3ecd9')+K.chip(p,386,13,114,34,b+'/100','blue')+grids+colored;
}
function countSet(L,i,n){K.find(L,'total'+i).querySelector('text').textContent=(n===100?'100/100 = 1':n+'/100');K.opacity(L,'total'+i,1);K.opacity(L,'rim'+i,n===100?1:0)}
function state(L,s,k){const {a,b}=value(s);rows(s).forEach(r=>K.opacity(L,'row'+r.k,k==='full'?1:0));trayXs(s).forEach((_,i)=>{countSet(L,i,k==='full'?Math.max(0,Math.min(100,a+b-i*100)):0);K.opacity(L,'total'+i,k==='full'?1:0)})}
function timeline(L,s){
 const chunks=rows(s),n=chunks.length,ms=6200,counts=[0,0],moves=[],cues=[],step=(ms-1150-(trayXs(s).length===2?900:0))/Math.max(1,n);let t=200;
 for(let i=0;i<n;i++){
  const r=chunks[i],grid=r.grid,end=t+step;counts[grid]+=r.cells.length;const count=counts[grid];
  moves.push(K.key(L,'row'+r.k,[{opacity:0,transform:'translateY(-7px)'},{opacity:1,transform:'translateY(2px)',offset:.72},{opacity:1,transform:'translateY(0)'}],t,end));
  cues.push([end,()=>{K.opacity(L,'row'+r.k,1);countSet(L,grid,count)}]);
  // Pause at the completed whole; only then place the remaining cells in tray two.
  if(count===100&&grid===0&&trayXs(s).length===2){moves.push(K.key(L,'rim0',[{opacity:0,transform:'scale(.97)'},{opacity:1,transform:'scale(1.035)',offset:.35},{opacity:1,transform:'scale(1)'}],end,end+700));t=end+900}
  else t=end;
 }
 return {moves,cues};
}
scene('hundred-squares',{
 set:{a:13,b:23},things:[],draw:(L,s)=>L.full('<g stroke="none">'+art(P,s)+'</g>'),
 states:{empty:(L,s)=>state(L,s,'empty'),full:(L,s)=>state(L,s,'full')},
 moves:{color:{from:'empty',to:'full',ms:6200,play:(L,s)=>timeline(L,s).moves,cues:(L,s)=>timeline(L,s).cues}},
 cover:s=>K.svg(art(P+'c',s,true))
});
