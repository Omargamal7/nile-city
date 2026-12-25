// True relative areas with separate readable product cards. All values derive from the lesson settings.
const K=mathsKit,P='area-dot-',palette=[['#8fe0ce','#377e77'],['#ffcf8b','#b77d36'],['#9ed2ff','#4e7aa8'],['#f6a5c3','#a95578'],['#dfef9d','#809a42'],['#c4b3ff','#7666af']];
const clean=v=>String(v).replace(/,/g,'');
function decimal(v){const [w,f='']=clean(v).split('.');if(!/^\d+$/.test(w)||!/^[0-9]*$/.test(f))throw Error('area expects decimal strings');return [BigInt(w+f),f.length]}
function format(n,p){const v=n.toString().padStart(p+1,'0'),a=p?v.slice(0,-p):v,b=p?v.slice(-p).replace(/0+$/,''):'';return a.replace(/\B(?=(\d{3})+(?!\d))/g,',')+(b?'.'+b:'')}
function product(a,b){const [x,p]=decimal(a),[y,q]=decimal(b);return format(x*y,p+q)}
function sum(a){const vals=a.map(decimal),p=Math.max(0,...vals.map(v=>v[1]));return format(vals.reduce((r,[x,q])=>r+x*10n**BigInt(p-q),0n),p)}
const esc=v=>String(v).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
const n=v=>Number(clean(v));
const label=(x,y,v,size=17,color='#edf8f2',align='middle')=>`<text x="${x}" y="${y}" font-family="system-ui,sans-serif" font-weight="700" font-size="${size}" text-anchor="${align}" style="fill:${color};stroke:none;stroke-width:0">${esc(v)}</text>`;
// High-contrast numbers remain readable over the physical dot grid.
const pill=(x,y,t,size=19,fill='#f9efcc',ink='#12343b')=>{
 const w=Math.max(size+10,String(t).length*size*.62+12);
 return rect(x-w/2,y-size*.72,w,size+8,fill,'rx="5" stroke="#163746" stroke-width="1"')+label(x,y+size*.18,t,size,ink);
};
const rect=(x,y,w,h,fill,extra='')=>`<rect x="${x}" y="${y}" width="${Math.max(0,w)}" height="${Math.max(0,h)}" fill="${fill}" ${extra}/>`;
const group=(id,body,visible=false)=>K.group(id,body,`style="opacity:${visible?1:0};transform-box:fill-box;transform-origin:center"`);
const shift=(x,y)=>`translate(${x}px,${y}px)`;
function labels1D(anchors,min,max,gap){const out=anchors.map(x=>Math.min(max,Math.max(min,x)));for(let i=1;i<out.length;i++)out[i]=Math.max(out[i],out[i-1]+gap);if(out.length&&out.at(-1)>max){out[out.length-1]=max;for(let i=out.length-2;i>=0;i--)out[i]=Math.min(out[i],out[i+1]-gap)}return out}
function layout(s){
 const w=n(s.w),h=n(s.h),wrong=s.wrongW?Math.max(w,n(s.wrongW)):w;if(!(w>0&&h>0))throw Error('area dimensions must be positive');
 // Keep the exact fractions of each axis; only an extremely thin overall rectangle is magnified along its thin axis.
 const scale=Math.min(300/wrong,146/h),WW=Math.min(300,Math.max(82,wrong*scale)),H=Math.min(146,Math.max(70,h*scale)),W=WW*w/wrong;
 const x=43+(314-WW)/2,y=83+(146-H)/2,ws=s.cutW.map(v=>W*n(v)/w),hs=s.cutH.map(v=>H*n(v)/h),cells=[];let yy=y;
 for(let j=0;j<hs.length;j++){let xx=x;for(let i=0;i<ws.length;i++){const a=s.cutW[i],b=s.cutH[j];cells.push({i,j,x:xx,y:yy,w:ws[i],h:hs[j],a,b,val:product(a,b),dx:(i-(ws.length-1)/2)*10,dy:(j-(hs.length-1)/2)*14});xx+=ws[i]}yy+=hs[j]}
 const total=sum(cells.map(c=>c.val)),rowValues=hs.map((_,j)=>cells.filter(c=>c.j===j).map(c=>c.val));
 const xx=ws.reduce((a,v,i)=>(a.push((a.length?a.at(-1)+ws[i-1]/2:x)+v/2),a),[]),yyc=hs.reduce((a,v,i)=>(a.push((a.length?a.at(-1)+hs[i-1]/2:y)+v/2),a),[]);
 return {x,y,W,H,WW,ws,hs,cells,total,rowValues,xa:xx,ya:yyc,xl:labels1D(xx,50,352,37),yl:labels1D(yyc,86,223,28)};
}
function dotGrid(x,y,w,h,a,b){let nx=n(a),ny=n(b);if(!Number.isInteger(nx)||!Number.isInteger(ny)||nx*ny>400)return '';let out='';const rx=Math.min(w/nx,h/ny)*.27;for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){let cx=x+(i+.5)*w/nx,cy=y+(j+.5)*h/ny;out+=`<circle cx="${cx}" cy="${cy+1}" r="${rx}" fill="#142e3a" opacity=".6"/><circle cx="${cx}" cy="${cy}" r="${rx}" fill="#f4fbef" stroke="#234451" stroke-width=".5"/>`}return out}
function panel(p,d,s){
 const def='<defs>'+palette.map(([a,b],i)=>scienceKit.grad(p+'cell'+i,[[0,a],[100,b]],'x2="0" y2="1"')).join('')+scienceKit.grad(p+'stone',[[0,'#f6edcd'],[45,'#c8bc96'],[100,'#a49976']],'x2="0" y2="1"')+'</defs>';
 const base=K.board(p)+def+rect(24,40,338,202,'#142c3b','rx="13" stroke="#88adbb" stroke-opacity=".38"')+rect(371,40,165,202,'#102536','rx="13" stroke="#88adbb" stroke-opacity=".38"')+`<path d="M24 248H536" stroke="#aecfd0" stroke-opacity=".32"/>`;
 const slab=(x,y,w,h,fill)=>rect(x,y+4,w,h,'#081b23','rx="1" opacity=".58"')+rect(x,y,w,h,fill,'stroke="#091c27" stroke-width="0.85"')+`<path d="M${x} ${y+1}h${w}" stroke="#fff" stroke-width=".8" opacity=".48"/>`;
 const whole=slab(d.x,d.y,d.W,d.H,scienceKit.url(p+'stone'))+(s.look==='dots'?dotGrid(d.x,d.y,d.W,d.H,s.w,s.h):'');
 let body=base+group('wrong',s.wrongW?slab(d.x,d.y,d.WW,d.H,'#b95f4f')+rect(d.x+d.W,d.y,d.WW-d.W,d.H,'#ffbe72','stroke="#fff0bb" stroke-width="1.5"')+label(d.x+d.WW/2,d.y+d.H+25,s.wrongW,19,'#ffc88a'):'')+group('neutral',whole,true);
 const ticks=(x1,y1,x2,y2)=>`<path d="M${x1} ${y1}L${x2} ${y2}M${x1} ${y1-4}v8M${x2} ${y2-4}v8" fill="none" stroke="#b5dbe1" stroke-width="1"/>`;
 body+=group('wholeDims',ticks(d.x,d.y-13,d.x+d.W,d.y-13)+label(d.x+d.W/2,d.y-20,s.w,21)+`<path d="M${d.x-7} ${d.y}v${d.H}m-4 0h8M${d.x-11} ${d.y}h8" stroke="#b5dbe1" stroke-width="1" fill="none"/>`+label(d.x-17,d.y+d.H/2+5,s.h,17,'#edf8f2','end'),true);
 let part='';for(let i=0;i<d.xa.length;i++){const y=d.y-10,x=d.xa[i],tx=d.xl[i];part+=`<path d="M${x} ${d.y}V${y}L${tx} ${y-8}" stroke="#c5d5cf" fill="none" stroke-width="1"/>`+label(tx,y-12,s.cutW[i],19,'#f5dfaf')}
 for(let j=0;j<d.ya.length;j++){let y=d.ya[j],ty=d.yl[j];part+=`<path d="M${d.x} ${y}h-8L${d.x-13} ${ty}" stroke="#c5d5cf" fill="none" stroke-width="1"/>`+label(d.x-16,ty+5,s.cutH[j],18,'#f5dfaf','end')}
 body+=group('partDims',part);
 // Labels stay next to their own rectangle while the parts dock; the merged dimension
 // replaces them at the location where both labels meet.
 const mergeW=d.ws.map((_,i)=>({x:d.xl[i],y:d.y-22,dx:(i-(d.ws.length-1)/2)*10,targetX:d.x+d.W/2}));
 const mergeH=d.hs.map((_,j)=>({x:d.x-20,y:d.yl[j],dy:(j-(d.hs.length-1)/2)*14,targetY:d.y+d.H/2}));
 mergeW.forEach((a,i)=>body+=group('mergeW'+i,pill(a.x,a.y,s.cutW[i],19)));
 mergeH.forEach((a,j)=>body+=group('mergeH'+j,pill(a.x,a.y,s.cutH[j],19)));
 const sums=[s.cutW,s.cutH].filter(v=>v.length>1);
 let joinMath='';
 sums.forEach((v,i)=>{const yy=84+i*65,expr=v.join(' + '),z=Math.min(21,130/(expr.length*.62));joinMath+=rect(382,yy-29,145,58,'#214453','rx="8" stroke="#83b6b7"')+label(454,yy-7,expr,z,'#dcefe8')+label(454,yy+19,'= '+sum(v),26,'#ffe4ab')});
 body+=group('joinMath',joinMath);
 // The division lines traverse the rectangle; colored pieces occupy exactly the same proportional regions.
 let xx=d.x;d.ws.slice(0,-1).forEach((v,i)=>{xx+=v;body+=group('cutW'+i,`<path d="M${xx} ${d.y}v${d.H}" stroke="#fff0b2" stroke-width="2.5" stroke-dasharray="${d.H}"/>`)});let yy=d.y;d.hs.slice(0,-1).forEach((v,i)=>{yy+=v;body+=group('cutH'+i,`<path d="M${d.x} ${yy}h${d.W}" stroke="#fff0b2" stroke-width="2.5" stroke-dasharray="${d.W}"/>`)});
 const spacing=Math.min(45,187/Math.max(1,d.cells.length)),cy=i=>49+spacing*(i+.5),stacked=d.cells.length<=4;
 d.cells.forEach((c,i)=>{const col=palette[i%6][0];let tile=slab(c.x,c.y,c.w,c.h,scienceKit.url(p+'cell'+i%6))+(s.look==='dots'?dotGrid(c.x,c.y,c.w,c.h,c.a,c.b):'');
  // Show a product directly in a cell only when it really fits; a color-matched card always carries the full expression.
  const z=Math.min(25,c.h*.48,c.w/(String(c.val).length*.72));const inside=z>=14?(s.look==='dots'?pill(c.x+c.w/2,c.y+c.h/2,c.val,z):label(c.x+c.w/2,c.y+c.h/2+z*.34,c.val,z,'#10333b')):'';
  body+=group('piece'+i,tile+group('inside'+i,inside)+group('halo'+i,rect(c.x+.7,c.y+.7,c.w-1.4,c.h-1.4,'none','stroke="#fff5b7" stroke-width="2.1"')));
  const top=cy(i)-spacing*.45;const card=rect(381,top,145,spacing-3,'#193b4a','rx="6" stroke="#709ca8" stroke-opacity=".46"')+rect(387,top+5,11,Math.max(7,spacing-13),col,'rx="2"');
  // Separate callout key preserves tiny areas and the readable mathematical relationship.
  const term=`${c.a} × ${c.b}`,answer='= '+c.val,compact=`${c.a}×${c.b}`,numberWidth=t=>[...t].reduce((w,ch)=>w+('.,'.includes(ch)?.32:.64),0);
  body+=group('expression'+i,card+(stacked?label(462,cy(i)-4,term,Math.min(20,115/(term.length*.61)),'#e7f6ee'):label(400,cy(i)+4,compact,Math.min(18,65/numberWidth(compact)),'#e7f6ee','start')))+group('value'+i,stacked?label(462,cy(i)+16,answer,Math.min(23,117/(answer.length*.62)),'#ffe4ab'):label(469,cy(i)+4,'=',15,'#e7f6ee')+label(521,cy(i)+4,c.val,Math.min(20,44/numberWidth(c.val)),'#ffe4ab','end'));
  body+=group('lead'+i,`<path d="M${c.x+c.w/2} ${c.y+c.h/2} Q360 ${c.y+c.h/2} 377 ${cy(i)}" stroke="${col}" stroke-width="1.5" stroke-dasharray="3 3" fill="none"/><circle cx="${c.x+c.w/2}" cy="${c.y+c.h/2}" r="2.6" fill="#fff6cf"/>`);
 });
 const rowAnchors=d.ya.map((v,j)=>v+(j-(d.hs.length-1)/2)*14),rowCenters=labels1D(rowAnchors,66,217,51);
 d.rowValues.forEach((vals,j)=>{const yy=rowCenters[j]-23;body+=group('row'+j,`<path d="M${d.x+d.W+4} ${rowAnchors[j]}L377 ${rowCenters[j]}" stroke="#91bbb9" stroke-opacity=".7" stroke-width="1.6" fill="none"/>`+rect(381,yy,145,46,'#214453','rx="7" stroke="#83b6b7"')+label(453,yy+17,vals.join(' + '),Math.min(17,132/(vals.join(' + ').length*.58)),'#c7e0de')+label(453,yy+38,'= '+sum(vals),23,'#ffe4ab'))});
 body+=group('total',rect(361,251,175,36,scienceKit.url(p+'result'),'rx="8" stroke="#d0f6f0"')+label(448,276,'= '+d.total,Math.min(24,160/(String(d.total).length+2)/.68),'#16372e'));
 return `<g stroke="none">${body}</g>`;
}
const setVisible=(L,id,on)=>K.opacity(L,id,on?1:0), setMove=(L,id,v)=>K.scale(L,id,v);
function reset(L,s,k){const d=layout(s),pieces=['cut','joined','rows','apart','merged'].includes(k),value=['joined'].includes(k),apart=k==='apart',rows=k==='rows';
 setVisible(L,'neutral',!pieces);setVisible(L,'wrong',k==='overlay');setVisible(L,'wholeDims',['whole','overlay','merged'].includes(k));setVisible(L,'partDims',['cut','joined'].includes(k));setVisible(L,'joinMath',k==='merged');
 d.ws.forEach((_,i)=>{setVisible(L,'mergeW'+i,apart);setMove(L,'mergeW'+i,apart?shift((i-(d.ws.length-1)/2)*10,0):'none')});
 d.hs.forEach((_,j)=>{setVisible(L,'mergeH'+j,apart);setMove(L,'mergeH'+j,apart?shift(0,(j-(d.hs.length-1)/2)*14):'none')});
 setMove(L,'wrong','none');
 setVisible(L,'total',['joined','rows','merged'].includes(k));
 d.ws.slice(0,-1).forEach((_,i)=>setVisible(L,'cutW'+i,false));d.hs.slice(0,-1).forEach((_,i)=>setVisible(L,'cutH'+i,false));d.rowValues.forEach((_,i)=>setVisible(L,'row'+i,rows));
 d.cells.forEach((c,i)=>{setVisible(L,'piece'+i,pieces);setMove(L,'piece'+i,apart?shift(c.dx,c.dy):rows?shift(0,c.dy):'none');setVisible(L,'inside'+i,value||rows);setVisible(L,'expression'+i,value||apart);setVisible(L,'value'+i,value);setVisible(L,'lead'+i,false);setVisible(L,'halo'+i,k==='joined'&&s.lit.length===2&&clean(s.lit[0])===clean(c.a)&&clean(s.lit[1])===clean(c.b));});
}
const specs={cut:['whole','cut',3200],fill:['cut','joined',5600],run:['whole','joined',7200],rows:['whole','rows',7200],overlay:['whole','overlay',3600],merge:['apart','merged',5200]};
const ease=u=>{let a=0,b=1;const B=(s,p,q)=>3*(1-s)*(1-s)*s*p+3*(1-s)*s*s*q+s*s*s;for(let i=0;i<30;i++){let m=(a+b)/2;B(m,.4,.3)<u?a=m:b=m}return B((a+b)/2,0,1)};
const keyed=xs=>xs.map(([u,f])=>({...f,offset:u<=0?0:u>=1?1:ease(u),easing:'ease-in-out'}));
function plan(L,s,name){const d=layout(s),ms=specs[name][2],moves=[],cues=[],seen=new Set();const add=(id,frames,a,b)=>{if(seen.has(id))throw Error('duplicate motion '+id);seen.add(id);moves.push(K.key(L,id,keyed(frames),a,b))};const cue=(at,id,on)=>cues.push([at,()=>setVisible(L,id,on)]);
 // The engine applies its animations with fill:'backwards'. A completed animation
 // stops affecting the DOM before longer narration ends: commit its finishing
 // properties with a cue at that same instant, not only in the final reset.
 const place=(at,id,transform)=>cues.push([at,()=>setMove(L,id,transform)]);
 const cutting=['cut','run','rows'].includes(name),filling=['fill','run','rows'].includes(name),cutEnd=name==='cut'?2450:1900;
 if(cutting){const cuts=[...d.ws.slice(0,-1).map((_,i)=>['cutW'+i,d.H]),...d.hs.slice(0,-1).map((_,i)=>['cutH'+i,d.W])];cuts.forEach(([id,len],i)=>{const a=110+i*(cutEnd-650)/Math.max(cuts.length,1),b=a+520;const e=cutEnd+100,u=(b-a)/(e-a);add(id,[[0,{opacity:0,strokeDashoffset:len}],[.035,{opacity:1,strokeDashoffset:len}],[u,{opacity:1,strokeDashoffset:0}],[.95,{opacity:1,strokeDashoffset:0}],[1,{opacity:0,strokeDashoffset:0}]],a,e)});
  cue(cutEnd,'neutral',false);cue(cutEnd,'wholeDims',false);cue(cutEnd,'partDims',true);d.cells.forEach((c,i)=>cue(cutEnd,'piece'+i,true));
 }
 if(filling){const start=name==='fill'?290:cutEnd+230,finish=name==='rows'?4800:ms-800,dur=(finish-start)/d.cells.length;
  d.cells.forEach((c,i)=>{const t=start+i*dur,e=t+dur*.86;add('lead'+i,[[0,{opacity:0}],[.17,{opacity:1}],[.78,{opacity:1}],[1,{opacity:0}]],t,e);cue(t,'expression'+i,true);cue(e,'inside'+i,true);cue(e,'value'+i,true)});
  if(name==='rows'){cue(4950,'partDims',false);d.cells.forEach((c,i)=>{add('piece'+i,[[0,{transform:'none'}],[1,{transform:shift(0,c.dy)}]],4950,5900);place(5900,'piece'+i,shift(0,c.dy));cue(6000,'expression'+i,false);cue(6000,'value'+i,false)});d.rowValues.forEach((_,j)=>cue(6050+j*300,'row'+j,true));cue(ms-320,'total',true)}
  else{if(s.lit.length===2){const i=d.cells.findIndex(c=>clean(c.a)===clean(s.lit[0])&&clean(c.b)===clean(s.lit[1]));if(i>=0)cue(ms-500,'halo'+i,true)}cue(ms-360,'total',true)}
 }
 if(name==='overlay'){add('wrong',[[0,{opacity:0,transform:'translateX(12px)'}],[.24,{opacity:1,transform:'translateX(12px)'}],[1,{opacity:1,transform:'none'}]],120,2400);place(2400,'wrong','none');cue(2400,'wrong',true)}
 if(name==='merge'){
  const dock=2350,joined=3400;
  const xShift=i=>(i-(d.ws.length-1)/2)*10,yShift=j=>(j-(d.hs.length-1)/2)*14;
  d.cells.forEach((c,i)=>{add('piece'+i,[[0,{transform:shift(c.dx,c.dy)}],[.17,{transform:shift(c.dx,c.dy)}],[1,{transform:shift(0,0)}]],350,dock);place(dock,'piece'+i,'none');cue(joined,'expression'+i,false)});
  // Split dimensions travel with their pieces, then converge and fade where
  // the new whole dimension appears. A single dimension is unchanged.
  const transition=(id,initial,end,split)=>{
   const stop=shift(0,0),dest=split?end:stop;
   add(id,[[0,{opacity:1,transform:initial}],[.15,{opacity:1,transform:initial}],[(dock-350)/(joined-350),{opacity:1,transform:stop}],[.83,{opacity:1,transform:split?dest:stop}],[1,{opacity:0,transform:dest}]],350,joined);
   place(joined,id,dest);cue(joined,id,false);
  };
  d.ws.forEach((_,i)=>transition('mergeW'+i,shift(xShift(i),0),shift(d.x+d.W/2-d.xl[i],0),d.ws.length>1));
  d.hs.forEach((_,j)=>transition('mergeH'+j,shift(0,yShift(j)),shift(0,d.y+d.H/2-d.yl[j]),d.hs.length>1));
  cue(joined,'wholeDims',true);cue(joined,'joinMath',true);cue(4500,'total',true);
 }
 return {moves,cues:cues.sort((a,b)=>a[0]-b[0])};
}
let coverSeq=0;
scene('area-cut',{
 set:{w:'206',h:'45',cutW:['200','6'],cutH:['40','5'],total:'',names:false,wrongW:'',look:'floor',lit:[]},things:['floor'],
 draw:(L,s)=>{const d=layout(s);return L.full(panel(P,d,s))+L.piece('floor','<svg viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" fill="transparent"/></svg>',[d.x+d.W/2,d.y,Math.max(80,d.W),Math.max(80,d.H)],{tap:'Floor',also:'disabled'})},
 states:Object.fromEntries(['whole','cut','joined','rows','overlay','apart','merged'].map(k=>[k,(L,s)=>reset(L,s,k)])),
 moves:Object.fromEntries(Object.entries(specs).map(([k,[from,to,ms]])=>[k,{from,to,ms,play:(L,s)=>plan(L,s,k).moves,cues:(L,s)=>plan(L,s,k).cues}])),
 cover:s=>K.svg(panel(P+'cover-'+(++coverSeq)+'-',layout(s),s))
});
