const K=mathsKit,P='hs-';
const size=17, gap=1.4, tileSize=size-gap, y0=64, xs=[73,317];
const value=s=>({a:Math.max(0,Math.min(100,Math.trunc(+s.a))),b:Math.max(0,Math.min(100,Math.trunc(+s.b)))});
function rows(s){
 const {a,b}=value(s),out=[];
 for(let i=0;i<a+b;i++){
  const grid=Math.floor(i/100),r=Math.floor(i%100/10),c=i%10,color=i<a?'gold':'blue',k=grid+'-'+r+'-'+color;
  let row=out.at(-1);
  if(!row||row.k!==k){row={k,grid,r,color,cells:[]};out.push(row)}
  row.cells.push(c);
 }
 return out;
}
function art(p,s,full=false){
 const {a,b}=value(s);
 const grids=xs.map((x,i)=>{
  const tray='<rect x="'+(x-9)+'" y="'+(y0-9+5)+'" width="188" height="188" rx="12" fill="#06121d"/><rect x="'+(x-9)+'" y="'+(y0-9)+'" width="188" height="188" rx="12" fill="'+scienceKit.url(p+'panel')+'" stroke="#6a96a7" stroke-width="1.5"/>';
  const holes=Array.from({length:100},(_,n)=>'<rect x="'+(x+n%10*size)+'" y="'+(y0+Math.floor(n/10)*size)+'" width="'+tileSize+'" height="'+tileSize+'" rx="2" fill="#101e30" stroke="#526f83" stroke-width=".65"/>').join('');
  const number=Math.max(0,Math.min(100,a+b-i*100));
  return tray+holes+K.group('total'+i,K.type(x+85,262,number+'/100',21,'#e5f7ef'),'style="opacity:'+(full?1:0)+'"');
 }).join('');
 const colored=rows(s).map(r=>K.group('row'+r.k,r.cells.map(c=>K.tile(p,xs[r.grid]+c*size,y0+r.r*size,tileSize,r.color)).join(''),'style="opacity:'+(full?1:0)+'"')).join('');
 return K.board(p)+K.chip(p,174,15,112,34,a+'/100','gold')+K.type(280,40,'+',25,'#e3efd9')+K.chip(p,386,15,112,34,b+'/100','blue')+grids+colored;
}
function state(L,s,k){rows(s).forEach(r=>K.opacity(L,'row'+r.k,k==='full'?1:0));[0,1].forEach(i=>K.opacity(L,'total'+i,k==='full'?1:0))}
scene('hundred-squares',{
 set:{a:13,b:23},things:[],draw:(L,s)=>L.full('<g stroke="none">'+art(P,s)+'</g>'),states:{empty:(L,s)=>state(L,s,'empty'),full:(L,s)=>state(L,s,'full')},
 moves:{color:{from:'empty',to:'full',ms:4400,play:(L,s)=>{const chunks=rows(s),step=3800/Math.max(1,chunks.length);return chunks.map((r,i)=>K.key(L,'row'+r.k,[{opacity:0,transform:'translateY(-4px)'},{opacity:1,transform:'translateY(1px)',offset:.76},{opacity:1,transform:'translateY(0)'}],170+i*step,170+(i+1)*step))},cues:(L,s)=>{const chunks=rows(s),step=3800/Math.max(1,chunks.length);return chunks.map((r,i)=>[170+(i+1)*step,()=>K.opacity(L,'row'+r.k,1)])}}},
 cover:s=>K.svg(art(P+'c',s,true))
});
