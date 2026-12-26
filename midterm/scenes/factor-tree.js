// Real factor trees: split a composite using the supplied valid first
// pair, then trial-divide automatically until only primes remain.
;(()=>{
 const K=mathsKit,P='factor-tree-',pairColors=['#f3d381','#9de0d1','#b7c6ff','#ffc2dc','#a7e39f'];
 const esc=v=>String(v).replace(/&/g,'&amp;').replace(/</g,'&lt;');
 const r=(x,y,w,h,f,a='')=>`<rect x="${x}" y="${y}" width="${Math.max(0,w)}" height="${h}" fill="${f}" ${a}/>`;
 const lab=(x,y,t,z=23,color='#f7faf6',w=200)=>`<text x="${x}" y="${y}" font-family="system-ui,sans-serif" font-weight="750" text-anchor="middle" font-size="${Math.min(z,w/Math.max(1,String(t).length)/.63)}" style="fill:${color};stroke:none;stroke-width:0">${esc(t)}</text>`;
 const g=(id,body,on=false)=>K.group(id,body,`style="opacity:${on?1:0};transform-box:fill-box;transform-origin:center"`);
 function integer(v){try{let n=BigInt(String(v).replace(/,/g,''));return n>=0n?n:0n}catch(e){return 0n}}
 function divisor(n){if(n<4n)return 0n;if(n%2n===0n)return 2n;for(let d=3n;d*d<=n;d+=2n)if(n%d===0n)return d;return 0n}
 function tree(raw,j,span,left){
  let seq=0,nodes=[],leaves=[],edges=[];
  function make(n,dep,first){
   const node={n,id:j+'-'+seq++,dep,children:[],prime:false};nodes.push(node);
   let d=divisor(n),p=Array.isArray(first)?first.map(integer):[];
   if(d){if(p.length===2&&p[0]>1n&&p[1]>1n&&p[0]*p[1]===n)node.children=p.map(v=>make(v,dep+1));else node.children=[make(d,dep+1),make(n/d,dep+1)]}
   else{node.prime=n>=2n;leaves.push(node)}
   for(const c of node.children)edges.push([node,c]);
   return node;
  }
  const root=make(integer(raw.n),0,raw.first),depth=Math.max(1,...nodes.map(o=>o.dep)),primes=leaves.filter(x=>x.prime),spacing=span/Math.max(1,leaves.length),w=Math.min(j===0?88:80,spacing-8),levels=Math.min(51,130/depth);
  for(let i=0;i<leaves.length;i++){leaves[i].x=left+(i+.5)*spacing;leaves[i].index=i}
  function pos(o){if(o.children.length){o.children.forEach(pos);o.x=(o.children[0].x+o.children[1].x)/2}o.y=o.dep===0?36:o.prime?179:36+o.dep*levels;o.w=Math.max(12,Math.min(w,span-12));o.h=o.dep===0?35:30;}
  pos(root);return {j,nodes,root,primes,edges,depth};
 }
 function layout(s){
  let inp=Array.isArray(s.trees)&&s.trees.length?s.trees.slice(0,2):[{n:24,first:[4,6]}],span=inp.length===1?476:234,trees=inp.map((raw,j)=>tree(raw,j,span,inp.length===1?42:28+j*270));
  let pairs=[],taken=new Set();if(trees.length===2)for(const a of trees[0].primes){const b=trees[1].primes.find(x=>x.n===a.n&&!taken.has(x.id));if(b){pairs.push({a,b,n:a.n});taken.add(b.id)}}
  let common=trees.length===2?pairs.reduce((a,v)=>a*v.n,1n):1n;
  return {trees,pairs,common};
 }
 const chip=(node,fill,ink='#17333d')=>node.n<2n?lab(node.x,node.y+8,String(node.n),26,'#fff0c9',node.w):r(node.x-node.w/2,node.y-node.h/2+4,node.w,node.h,'#071520','rx="6" opacity=".75"')+r(node.x-node.w/2,node.y-node.h/2,node.w,node.h,fill,'rx="6" stroke="#b9e2db" stroke-opacity=".55"')+`<path d="M${node.x-node.w/2+5} ${node.y-node.h/2+4}h${Math.max(0,node.w-10)}" stroke="#fff" stroke-opacity=".6" stroke-width="1"/>`+lab(node.x,node.y+7,String(node.n),24,ink,node.w-5);
 function equation(x,y,ns,target,maxw){
  const term=ns.map(String).join(' × ')+(ns.length?' = ':'')+String(target);
  return r(x-maxw/2,y-18,maxw,36,'#173c45','rx="8" stroke="#7acaba"')+lab(x,y+7,term,27,'#fff1ba',maxw-14);
 }
 function art(p,s,d){
  let out=K.board(p)+r(20,12,520,191,'#0f2838','rx="14" stroke="#6f9ba6" stroke-opacity=".45"');
  if(d.trees.length===2)out+=`<path d="M280 20v178" stroke="#6e9eab" stroke-opacity=".46" stroke-dasharray="4 4"/>`;
  for(const t of d.trees){
   for(const [a,b] of t.edges)out+=g('edge'+b.id,`<path d="M${a.x} ${a.y+a.h/2} C${a.x} ${a.y+28} ${b.x} ${b.y-32} ${b.x} ${b.y-b.h/2}" fill="none" stroke="#bdd3d5" stroke-width="2" stroke-linecap="round"/>`);
   for(const node of t.nodes){
    const fill=node.dep===0?'#c9e6ef':node.prime?'#95e3bf':'#f3d39d';
    out+=g('node'+node.id,chip(node,fill),node.dep===0);
    if(node.prime)out+=g('pale'+node.id,chip(node,'#536d76','#e5ece9'));
    if(node.prime){const ix=d.pairs.findIndex(q=>q.a.id===node.id||q.b.id===node.id);out+=g('match'+node.id,chip(node,ix>=0?pairColors[ix%pairColors.length]:'#a1e3c5'));}
   }
   const side=d.trees.length===1?280:(t.j?413:147),width=d.trees.length===1?486:244;
   const ns=t.primes.map(n=>n.n);
   out+=g('eq'+t.j,equation(side,263,ns,t.root.n,width));
   // Each prime block moves from its real leaf into a true multiplication row.
   const sp=(width-30)/Math.max(1,ns.length),tw=Math.min(57,sp-12);
   for(let i=0;i<t.primes.length;i++){
    let n=t.primes[i],dest=side-width/2+15+sp*(i+.5),clone={...n,x:dest,y:223,w:Math.max(13,tw),h:32};
    out+=g('carry'+n.id,chip(clone,'#95e3bf'));
    if(i)out+=g('times'+n.id,lab(dest-sp/2,230,'×',22,'#fbefc6',12));
   }
  }
  if(d.trees.length===2){
   const count=d.pairs.length,span=400/Math.max(1,count);
   for(let i=0;i<count;i++){const q=d.pairs[i],center=80+span*(i+.5),w=Math.min(37,span*.4),col=pairColors[i%pairColors.length],a={...q.a,x:center-w*.52,y:224,w,h:31},b={...q.b,x:center+w*.52,y:224,w,h:31};
    out+=g('pairedA'+i,chip(a,col))+g('pairedB'+i,chip(b,col));
    out+=g('pairMark'+i,`<path d="M${center-w} 244h${w*2}m-${w*2} 0v-4m${w*2} 4v-4" stroke="${col}" stroke-width="2" fill="none"/>`);
   }
   out+=g('common',equation(280,271,d.pairs.map(q=>q.n),d.common,488));
  }
  return '<g stroke="none">'+out+'</g>';
 }
 const show=(L,id,on)=>K.opacity(L,id,on?1:0);
 const shift=(L,id,v)=>K.scale(L,id,v);
 function state(L,s,k){
  const d=layout(s),root=k==='root',shared=k==='shared',joined=k==='joined';
  for(const t of d.trees){for(const node of t.nodes){show(L,'node'+node.id,!joined&&(root?node.dep===0:true));shift(L,'node'+node.id,'none');
      if(node.prime){const m=d.pairs.find(x=>x.a.id===node.id||x.b.id===node.id);show(L,'pale'+node.id,shared&&!m);show(L,'match'+node.id,(shared&&!!m)||(!root&&!joined&&!shared&&node.dep===0));show(L,'carry'+node.id,joined);shift(L,'carry'+node.id,'none');if(t.primes.indexOf(node)>0)show(L,'times'+node.id,joined)}}
   for(const [a,b] of t.edges)show(L,'edge'+b.id,!root&&!joined);show(L,'eq'+t.j,joined);
  }
  for(let i=0;i<d.pairs.length;i++){for(const id of ['pairedA','pairedB','pairMark']){show(L,id+i,shared);shift(L,id+i,'none')}}
  if(d.trees.length===2)show(L,'common',shared);
 }
 const specs={split:['root','split',5200],again:['root','second',7600],share:['root','shared',7600],multiply:['split','joined',3600]};
 const ease=u=>{let a=0,b=1;let B=(s,p,q)=>3*(1-s)*(1-s)*s*p+3*(1-s)*s*s*q+s*s*s;for(let i=0;i<24;i++){const m=(a+b)/2;B(m,.4,.3)<u?a=m:b=m}return B((a+b)/2,0,1)};
 const frames=xs=>xs.map(([u,o])=>({...o,offset:u<=0?0:u>=1?1:ease(u),easing:'ease-in-out'}));
 const transl=(x,y)=>`translate(${x}px,${y}px)`;
 function plan(L,s,k){const d=layout(s),ms=specs[k][2],moves=[],cues=[];
  const on=(t,id,v=true)=>cues.push([t,()=>show(L,id,v)]);
  function appear(id,t,e,from='none'){moves.push(K.key(L,id,frames([[0,{opacity:0,transform:from}],[.14,{opacity:1,transform:from}],[1,{opacity:1,transform:'none'}]]),t,e));on(e,id)}
  if(k!=='multiply'){
   for(const t of d.trees){let start=k==='again'?180+t.j*3450:180;let len=k==='again'?3100:k==='share'?4450:4500;let per=len/Math.max(1,t.depth);for(const [a,b] of t.edges){const at=start+(b.dep-1)*per,end=at+per*.66;appear('edge'+b.id,at,at+per*.30);appear('node'+b.id,at+per*.12,end,transl(a.x-b.x,a.y-b.y))}}
   if(k!=='share')for(const t of d.trees)if(t.root.prime)on(ms-400,'match'+t.root.id);
   if(k==='share'&&d.trees.length===2){
    const matched=new Set(d.pairs.flatMap(x=>[x.a.id,x.b.id]));
    for(const t of d.trees)for(const node of t.primes)if(!matched.has(node.id))on(4760,'pale'+node.id);
    const dur=2050/Math.max(1,d.pairs.length);
    d.pairs.forEach((q,i)=>{const t=4800+i*dur,span=400/Math.max(1,d.pairs.length),cx=80+span*(i+.5),w=Math.min(37,span*.4);
     on(t,'match'+q.a.id);on(t,'match'+q.b.id);
     appear('pairedA'+i,t,t+dur*.65,transl(q.a.x-(cx-w*.52),q.a.y-224));
     appear('pairedB'+i,t,t+dur*.65,transl(q.b.x-(cx+w*.52),q.b.y-224));on(t+dur*.73,'pairMark'+i);
    });on(7140,'common');
   }
  }else{
   for(const t of d.trees){const side=d.trees.length===1?280:(t.j?413:147),width=d.trees.length===1?486:244,sp=(width-30)/Math.max(1,t.primes.length);
    for(const node of t.nodes)if(!node.prime)on(350,'node'+node.id,false);
    for(const [a,b] of t.edges)on(350,'edge'+b.id,false);
    t.primes.forEach((node,i)=>{const at=390+i*150,end=at+1200,dest=side-width/2+15+sp*(i+.5);on(at,'node'+node.id,false);if(node.dep===0)on(at,'match'+node.id,false);moves.push(K.key(L,'carry'+node.id,frames([[0,{opacity:0,transform:transl(node.x-dest,node.y-223)}],[.002,{opacity:1,transform:transl(node.x-dest,node.y-223)}],[1,{opacity:1,transform:'none'}]]),at,end));on(end,'carry'+node.id);if(i)on(end,'times'+node.id);});on(2850,'eq'+t.j);
   }
  }
  return {moves,cues:cues.sort((a,b)=>a[0]-b[0])};
 }
 let seq=0;scene('factor-tree',{set:{trees:[{n:24,first:[4,6]}]},things:['root'],
  draw:(L,s)=>{const d=layout(s),a=d.trees[0].root;return L.full(art(P,s,d))+L.piece('root','<svg viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" fill="transparent"/></svg>',[a.x,0,100,80],{tap:'Split this number',also:'disabled'})},
  states:Object.fromEntries(['root','split','second','shared','joined'].map(k=>[k,(L,s)=>state(L,s,k)])),
  moves:Object.fromEntries(Object.entries(specs).map(([k,[from,to,ms]])=>[k,{from,to,ms,play:(L,s)=>plan(L,s,k).moves,cues:(L,s)=>plan(L,s,k).cues}])),
  cover:s=>K.svg(art(P+'c'+(++seq)+'-',s,layout(s)))});
})();
