// A cuttable area board. A 5-unit sliver stays a 5-unit sliver: the readable
// matching cards, not distorted geometry, explain very large and small cuts.
;(()=>{
 const K=mathsKit,P='area-divide-',C=['#90e2cb','#80c4f1','#fbd48c','#bcb1f4','#efa9c8','#b7df8d'];
 const esc=t=>String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
 const raw=t=>String(t??'0').replace(/,/g,'').trim();
 const num=t=>Number(raw(t));
 const dc=t=>{let [a,b='']=raw(t).split('.');return /^\d+$/.test(a)&&/^\d*$/.test(b)?[BigInt(a+b),b.length]:[0n,0]};
 function fmt(v,p){let s=v.toString().padStart(p+1,'0'),a=p?s.slice(0,-p):s,b=p?s.slice(-p).replace(/0+$/,''):'';return a.replace(/\B(?=(\d{3})+(?!\d))/g,',')+(b?'.'+b:'')}
 function sum(a){let d=a.map(dc),p=Math.max(0,...d.map(x=>x[1]));return fmt(d.reduce((v,[x,q])=>v+x*10n**BigInt(p-q),0n),p)}
 const r=(x,y,w,h,f,more='')=>`<rect x="${x}" y="${y}" width="${Math.max(0,w)}" height="${Math.max(0,h)}" fill="${f}" ${more}/>`;
 const lab=(x,y,t,z=22,ink='#eef8f7',space=150)=>`<text x="${x}" y="${y}" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="750" font-size="${Math.min(z,space/Math.max(1,String(t).length)/.61)}" style="fill:${ink};stroke:none;stroke-width:0">${esc(t)}</text>`;
 const grp=(id,body,on=false)=>K.group(id,body,`style="opacity:${on?1:0};transform-box:fill-box;transform-origin:center"`);
 const card=(x,y,w,h,t,fill='#183747',ink='#effaf5',z=24)=>r(x-w/2,y+3,w,h,'#061a23','rx="7" opacity=".8"')+r(x-w/2,y,w,h,fill,'rx="7" stroke="#b3d0c9" stroke-opacity=".42"')+lab(x,y+h*.69,t,z,ink,w-8);
 const trim=t=>String(t);
 function get(s){
  const N=num(s.n),D=num(s.by),valid=Number.isFinite(N)&&N>=0&&Number.isFinite(D)&&D>0;
  let pieces=Array.isArray(s.pieces)?s.pieces.map(trim):[],tops=Array.isArray(s.tops)?s.tops.map(trim):[],left=trim(s.left??0);
  // Default whole contains no supplied partition; other states are still well defined.
  if(!pieces.length&&valid){const q=Math.floor(N/D);if(q>0){pieces=[String(q*D)];tops=[String(q)];left=String(Number((N-q*D).toFixed(12)))}else left=trim(s.n)}
  const total=valid?N:0,x=79,y=123,W=426,H=77;
  const vals=pieces.map((v,i)=>({v,top:tops[i]??'',col:C[i%C.length],i,w:total?W*Math.max(0,num(v))/total:0}));
  let pos=x;for(const v of vals){v.x=pos;pos+=v.w}
  const rem={x:pos,w:total?W*Math.max(0,num(left))/total:0};
  return {N,D,valid,x,y,W,H,vals,left,rem,q:sum(tops),total};
 }
 function art(p,s,d){
  const {x,y,W,H,vals,left,rem,q}=d,defs='<defs>'+C.map((c,i)=>scienceKit.grad(p+'c'+i,[[0,c],[100,['#3a937e','#366caa','#be893b','#7264a5','#ad577c','#658844'][i]]],'x2="0" y2="1"')).join('')+scienceKit.grad(p+'blank',[[0,'#d9e1c7'],[100,'#7c9a94']],'x2="0" y2="1"')+'</defs>';
  let a=K.board(p)+defs+r(20,50,520,172,'#0d2534','rx="14" stroke="#7497a2" stroke-opacity=".42"');
  a+=r(x-3,y-3,W+6,H+6,'#071923','rx="4"')+grp('outline',r(x,y,d.total?W:0,H,scienceKit.url(p+'blank'),'stroke="#c9e6d6" stroke-width="1.2"')+(d.total?lab(x+W/2,y+H/2+8,s.n,31,'#15343b',W-20):lab(x+W/2,y+H/2+8,s.n,31)),true);
  // The known values are always visible, independent of the unknown partition.
  a+=grp('areaKnown',card(280,23,154,34,s.n,'#d5e5d6','#12333a',25),true)+grp('sideKnown',card(43,143,56,32,s.by,'#ffda9a','#213741',22),true);
  a+=grp('areaHalo',r(199,20,162,40,'none','rx="10" stroke="#ffebac" stroke-width="2.5"'))+
     grp('sideHalo',r(13,139,60,41,'none','rx="10" stroke="#ffebac" stroke-width="2.5"'));
  a+=grp('unknown',`<path d="M79 111v-7m0 4h426m0-4v7" stroke="#fce7a5" stroke-width="2" fill="none"/>`+card(280,64,72,34,'?','#f4d694','#263b3e',28));
  let n=vals.length,slot=418/Math.max(1,n),cw=Math.min(112,Math.max(20,slot-8));
  for(const v of vals){
   let {i,col,w}=v,cx=x+slot*(i+.5),physical=v.x+w/2;
   a+=grp('piece'+i,r(v.x,y+4,w,H,'#06151f','opacity=".7"')+r(v.x,y,w,H,scienceKit.url(p+'c'+i%C.length),'stroke="#173b40" stroke-width=".65"')+
    (w>42?lab(physical,y+H/2+7,v.v,24,'#112d36',w-6):''));
   // A matching leader always links each area/top card to its real slice.
   a+=grp('card'+i,`<path d="M${cx} 105L${physical} ${y-9}" stroke="${col}" stroke-width="1.2" fill="none"/>`+
    card(cx,57,cw,24,v.top,col,'#13333b',21)+card(cx,83,cw,23,v.v,'#204553','#f1f9ef',19));
   a+=grp('knife'+i,`<path d="M${v.x+w} ${y-5}V${y+H+6}" stroke="#fff3ba" stroke-width="2.3" stroke-dasharray="4 3"/>`);
  }
  a+=grp('remainder',(rem.w>0?r(rem.x,y,rem.w,H,'#ffbe73','stroke="#fbe7aa" stroke-width=".6"'):'')+
      `<path d="M${Math.min(x+W,rem.x+rem.w/2)} ${y+H+3}L495 220" stroke="#fbc878" stroke-width="1.4" fill="none"/>`+card(492,217,90,32,left,'#ffe1a2','#25363d',23));
  a+=grp('total',card(278,217,153,32,q,scienceKit.url(p+'result'),'#123b32',27));
  // Separate role labels travel into place; none of these appears in whole.
  const tags=[['dividend',280,20,154],['divisor',43,143,56],['quotient',278,217,153],['remainder',492,217,90]];
  tags.forEach(([name,cx,yy,w],i)=>{
   let ty=i===0?7:i===1?176:251;
   a+=grp('tag'+i,r(cx-Math.max(w,72)/2,ty,Math.max(w,72),18,'#c3d8d3','rx="4" stroke="#173c47" stroke-width=".7"')+lab(cx,ty+13,name,16,'#203e42',Math.max(w,72)-4));
  });
  // The original area is recovered from the visible quotient and remainder.
  const eq=q+' × '+String(s.by)+' + '+left+' = '+String(s.n);
  a+=grp('equation',r(35,270,490,27,'#142f3e','rx="7" stroke="#7ebdb7"')+lab(280,287,eq,22,'#fff0b3',476));
  return '<g stroke="none">'+a+'</g>';
 }
 const show=(L,id,on)=>K.opacity(L,id,on?1:0),shift=(L,id,v)=>K.scale(L,id,v);
 const ids=d=>['outline','areaHalo','sideHalo','unknown','remainder','total','equation',...Array.from({length:4},(_,i)=>'tag'+i),...d.vals.flatMap(v=>['piece'+v.i,'card'+v.i,'knife'+v.i])];
 function state(L,s,k){
  const d=get(s);for(const id of ids(d)){show(L,id,false);shift(L,id,'none')}
  show(L,'areaKnown',true);show(L,'sideKnown',true);
  const cut=['taken','checked','labelled'].includes(k);
  show(L,'outline',!cut);show(L,'unknown',k==='named');show(L,'areaHalo',k==='named');show(L,'sideHalo',k==='named');
  if(cut){for(const v of d.vals){show(L,'piece'+v.i,true);shift(L,'piece'+v.i,k==='checked'?'none':'translateY(-8px)');show(L,'card'+v.i,true)}show(L,'remainder',true);show(L,'total',true);if(k==='labelled'||s.words)for(let i=0;i<4;i++)show(L,'tag'+i,true)}
  show(L,'equation',k==='checked');
 }
 const specs={take:['whole','taken',6800],name:['whole','named',2800],check:['taken','checked',3800],label:['taken','labelled',6400]};
 const ease=u=>{let a=0,b=1;let B=(s,p,q)=>3*(1-s)*(1-s)*s*p+3*(1-s)*s*s*q+s*s*s;for(let i=0;i<24;i++){const m=(a+b)/2;B(m,.4,.3)<u?a=m:b=m}return B((a+b)/2,0,1)};
 const frames=xs=>xs.map(([u,o])=>({...o,offset:u<=0?0:u>=1?1:ease(u),easing:'ease-in-out'}));
 function plan(L,s,k){
  const d=get(s),ms=specs[k][2],moves=[],cues=[];
  const a=(id,f,t,end=ms)=>moves.push(K.key(L,id,frames(f),t,end));
  const cue=(t,id,on)=>cues.push([t,()=>show(L,id,on)]);
  if(k==='take'){
   // Keep the uncut material in place until all pieces are identified. The
   // opaque cut pieces cover their source, then slide up a little together.
   const span=(ms-1250)/Math.max(1,d.vals.length);
   for(const v of d.vals){const t=180+v.i*span,c=t+span*.38,done=c+span*.43;
    a('knife'+v.i,[[0,{opacity:0}],[.22,{opacity:1}],[.74,{opacity:1}],[1,{opacity:0}]],t,c);
    const lift=ms-1050,finish=ms-520,frac=(lift-c)/(finish-c);
    a('piece'+v.i,[[0,{opacity:0,transform:'translateY(0px)'}],[Math.min(.11,frac*.55),{opacity:1,transform:'translateY(0px)'}],[frac,{opacity:1,transform:'translateY(0px)'}],[1,{opacity:1,transform:'translateY(-8px)'}]],c,finish);
    cue(finish,'piece'+v.i,true);cues.push([finish,()=>shift(L,'piece'+v.i,'translateY(-8px)')]);a('card'+v.i,[[0,{opacity:0,transform:'translateY(7px)'}],[1,{opacity:1,transform:'translateY(0px)'}]],c,done);cue(done,'card'+v.i,true);
   }
   // Lift all cut pieces together only after all the pieces and remainder
   // are visible. No area is duplicated during the sequential slicing.
   const end=ms-1050;cue(end,'outline',false);cue(end,'remainder',true);
   cue(ms-300,'total',true);
  }else if(k==='name'){
   for(const [id,t] of [['areaHalo',100],['sideHalo',720],['unknown',1490]]){a(id,[[0,{opacity:0}],[1,{opacity:1}]],t,t+400);cue(t+400,id,true)}
  }else if(k==='check'){
   for(const v of d.vals){a('piece'+v.i,[[0,{transform:'translateY(-8px)'}],[1,{transform:'translateY(0px)'}]],200,1550);cues.push([1550,()=>shift(L,'piece'+v.i,'none')])}
   if(s.words)for(let i=0;i<4;i++)cue(1800+i*150,'tag'+i,true);
   a('equation',[[0,{opacity:0,transform:'translateY(-4px)'}],[1,{opacity:1,transform:'translateY(0px)'}]],2150,2900);cue(2900,'equation',true);
  }else if(k==='label')for(let i=0;i<4;i++){const t=250+i*1450;a('tag'+i,[[0,{opacity:0,transform:i===0?'translateY(8px)':'translateY(-9px)'}],[1,{opacity:1,transform:'translateY(0px)'}]],t,t+600);cue(t+600,'tag'+i,true)}
  return {moves,cues:cues.sort((a,b)=>a[0]-b[0])};
 }
 let ix=0;
 scene('area-divide',{set:{n:'2,207',by:'7',pieces:[],tops:[],left:'0',words:false},things:['piece'],
  draw:(L,s)=>L.full(art(P,s,get(s)))+L.piece('piece','<svg viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" fill="transparent"/></svg>',[292,120,426,96],{tap:'Cut the rectangle',also:'disabled'}),
  states:Object.fromEntries(['whole','named','taken','checked','labelled'].map(k=>[k,(L,s)=>state(L,s,k)])),
  moves:Object.fromEntries(Object.entries(specs).map(([k,[from,to,ms]])=>[k,{from,to,ms,play:(L,s)=>plan(L,s,k).moves,cues:(L,s)=>plan(L,s,k).cues}])),
  cover:s=>K.svg(art(P+'cover'+(++ix)+'-',s,get(s)))});
})();
