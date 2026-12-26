;(()=>{
const K=mathsKit,P='recttiles-',r=(x,y,w,h,f,o='')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+f+'" '+o+'/>',lab=(x,y,t,z=23,c='#edf9f4',extra='')=>K.type(x,y,t,z,c,extra),g=(id,b,o=0)=>K.group(id,b,'style="opacity:'+o+';transform-origin:0 0"'),fmt=n=>String(n),pairs=n=>{let a=[];for(let i=1;i*i<=n;i++)if(n%i===0)a.push([i,n/i]);return a};
// Engine uses a global cubic-bezier; pre-map multi-keyframe offsets so picture cues
// align with real elapsed milestones, rather than showing labels ahead of tiles.
const clockFrac=x=>{if(x<=0||x>=1)return Math.min(1,Math.max(0,x));let l=0,h=1;for(let i=0;i<24;i++){let t=(l+h)/2,v=3*(1-t)*(1-t)*t*.4+3*(1-t)*t*t*.3+t*t*t;if(v<x)l=t;else h=t}let t=(l+h)/2;return 3*(1-t)*t*t+t*t*t};
const timed=frames=>frames.map(f=>({...f,offset:clockFrac(f.offset),easing:'linear'}));

function info(s){
 const arr=(Array.isArray(s.counts)&&s.counts.length?s.counts:[24,7]).slice(0,2).map(v=>Math.max(0,Math.min(500,Math.floor(Number(v)||0))));
 const a0=Math.sqrt(Math.max(1,arr[0])),a1=Math.sqrt(Math.max(1,arr[1]||1));const w=arr.length===1?[532]:[Math.max(158,Math.min(374,532*a0/(a0+a1))),0];if(arr.length===2)w[1]=532-w[0];
 let left=14;return arr.map((n,i)=>{let W=w[i],x=left;left+=W;let ps=pairs(n),rowH=230/Math.max(1,ps.length),maxRows=Math.max(1,...ps.map(p=>p[0])),u=Math.min(26,(W-88)/Math.max(1,n),Math.max(.45,(rowH-8)/maxRows));let rows=ps.map(([a,b],j)=>({a,b,y:59+rowH*(j+.5),x:x+76+(W-88-b*u)/2}));return {n,i,x,W,ps,rows,u,rowH,col:i?'gold':'blue'}})
}
function tile(p,q,x,y){return K.tile(p,x+.35,y+.35,Math.max(.25,q.u-.7),q.col)}
function heap(q,j){let cols=Math.max(1,Math.min(q.n,Math.floor((q.W-30)/Math.max(.1,q.u*1.25)))),rows=Math.ceil(q.n/cols),c=j%cols,rr=Math.floor(j/cols),w=Math.min(cols,q.n)*q.u*1.2;return [q.x+(q.W-w)/2+c*q.u*1.2+((rr%2)*.16*q.u),171-rows*q.u*.56+rr*q.u*1.12]}
function pos(q,row,j){let v=q.rows[row];return [v.x+(j%v.b)*q.u,v.y-v.a*q.u/2+Math.floor(j/v.b)*q.u]}
function art(p,s){let a=K.board(p);for(const q of info(s)){const {i,x,W,n,u,rows,col}=q;a+=r(x+2,15,W-4,270,'#203b4b','rx="11" stroke="#7aa6ad" stroke-opacity=".75"')+r(x+8,21,W-16,33,'#132c3e','rx="8"')+lab(x+W/2,46,n,27,i?'#ffdfa5':'#b0eefc');
 for(let row=0;row<rows.length;row++){let v=rows[row];let labels=r(x+9,v.y-16,66,32,'#102632','rx="7" stroke="#6f999d"')+lab(x+42,v.y+7,v.a+'×'+v.b,20,'#eef9f4');
 // Completed rows are retained as examples, rather than pretending more physical tiles were added.
 let tiles='';for(let j=0;j<n;j++){let p0=pos(q,row,j);tiles+=tile(p,q,...p0)}
 a+=g('example'+i+'-'+row,r(v.x-4,v.y-v.a*u/2-4,v.b*u+8,v.a*u+8,'#102632','rx="5" stroke="#66899a"')+tiles+labels);
 }
 if(n===0)a+=g('zero'+i,lab(x+W/2,165,'0',31,'#bce9dc'),1);
 for(let j=0;j<n;j++){let [hx,hy]=heap(q,j);a+=g('loose'+i+'-'+j,tile(p,q,hx,hy),1)}
 }return a}
const show=(L,id,o)=>{let e=K.find(L,id);if(e)e.style.opacity=o};
function state(L,s,k){for(const q of info(s)){for(let j=0;j<q.n;j++){let e=K.find(L,'loose'+q.i+'-'+j);if(e){e.style.transform='none';e.style.opacity=k==='heap'?1:0}}for(let row=0;row<q.rows.length;row++)show(L,'example'+q.i+'-'+row,k==='arranged'?1:0)}}
function plan(L,s){let D=info(s),moves=[],cues=[],span=5300/Math.max(1,...D.map(q=>q.rows.length));for(let q of D){if(!q.rows.length)continue;const start=350;
 for(let j=0;j<q.n;j++){let [hx,hy]=heap(q,j),f=[{offset:0,transform:'translate(0px,0px)'},{offset:start/6200,transform:'translate(0px,0px)'}];for(let row=0;row<q.rows.length;row++){let [x,y]=pos(q,row,j),t=start+span*row,lag=(j%Math.min(q.n,24))*Math.min(7,span/160),pre=row?pos(q,row-1,j):[hx,hy];f.push({offset:(t+lag)/6200,transform:'translate('+ (pre[0]-hx)+'px,'+(pre[1]-hy)+'px)'},{offset:(t+span*.66+lag)/6200,transform:'translate('+(x-hx)+'px,'+(y-hy)+'px)'})}let last=f[f.length-1];f.push({...last,offset:1});moves.push([K.find(L,'loose'+q.i+'-'+j),timed(f),0,6200]);}
 for(let row=0;row<q.rows.length;row++){let t=start+span*(row+.82),id='example'+q.i+'-'+row;cues.push([t,()=>show(L,id,1)]);}
 let end=start+span*(q.rows.length-.05);cues.push([end,()=>{for(let j=0;j<q.n;j++)show(L,'loose'+q.i+'-'+j,0)}]);
 }return {moves,cues:cues.sort((a,b)=>a[0]-b[0])}}
let ix=0;scene('tile-rectangles',{set:{counts:[24,7]},things:[],draw:(L,s)=>L.full(art(P,s)),states:{heap:(L,s)=>state(L,s,'heap'),arranged:(L,s)=>state(L,s,'arranged')},moves:{arrange:{from:'heap',to:'arranged',ms:6200,play:(L,s)=>plan(L,s).moves,cues:(L,s)=>plan(L,s).cues}},cover:s=>K.svg(art(P+'c'+(++ix),s))})
})();
