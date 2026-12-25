// Area model: exact decimal products, neutral questions, conserved pieces. Scene helpers are private.
;(function install(scene){
 const raw=v=>String(v).replace(/,/g,'');
 function dec(v){let [a,b='']=raw(v).split('.');return [BigInt((a||'0')+b),b.length]}
 function fmt(n,p){let s=n.toString().padStart(p+1,'0'),a=p?s.slice(0,-p):s,b=p?s.slice(-p).replace(/0+$/,''):'';return a.replace(/\B(?=(\d{3})+(?!\d))/g,',')+(b?'.'+b:'')}
 function mul(a,b){let [x,p]=dec(a),[y,q]=dec(b);return fmt(x*y,p+q)}
 function sum(v){let d=v.map(dec),p=Math.max(0,...d.map(x=>x[1]));return fmt(d.reduce((n,[x,q])=>n+x*10n**BigInt(p-q),0n),p)}
 const num=v=>Number(raw(v)),esc=v=>String(v).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
 const r=(x,y,w,h,f,e='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${e}/>`;
 const t=(x,y,v,z=24,f='#eff9f4',e='')=>`<text x="${x}" y="${y}" dominant-baseline="central" text-anchor="middle" font-family="system-ui,sans-serif" font-size="${z}" font-weight="750" fill="${f}" stroke="none" style="stroke:none;paint-order:normal" ${e}>${esc(v)}</text>`;
 const g=(id,b,o=0)=>`<g data-ac="${id}" style="opacity:${o};transform:translate(0px,0px)">${b}</g>`;
 const grad=(id,a,b)=>`<linearGradient id="area-cut-${id}" x2=".18" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`,u=id=>`url(#area-cut-${id})`;
 const colors=[['#bce8df','#4f998f'],['#f5d5a2','#bb8751'],['#b5d9f1','#658ba9'],['#e5c3d1','#aa7894'],['#dce4a8','#8b9e59'],['#c3c4ef','#8587be']];
 function layout(s){
  const w=num(s.w),h=num(s.h),wrong=num(s.wrongW)||w;
  // Every area and every side uses the same scale; inset cards are NOT part of the floor.
  const scale=Math.min(310/Math.max(w,wrong),154/h);
  const W=w*scale,H=h*scale,ws=s.cutW.map(v=>num(v)*scale),hs=s.cutH.map(v=>num(v)*scale);
  const x=52+(310-Math.max(w,wrong)*scale)/2,y=77+(154-H)/2,cells=[];
  let yy=y;
  hs.forEach((hh,j)=>{let xx=x;ws.forEach((ww,i)=>{let a=s.cutW[i],b=s.cutH[j];cells.push({i,j,x:xx,y:yy,w:ww,h:hh,a,b,v:mul(a,b),dx:(i-(ws.length-1)/2)*16,dy:(j-(hs.length-1)/2)*22});xx+=ww});yy+=hh});
  return {x,y,W,H,ws,hs,cells,wrongW:wrong*scale,total:sum(cells.map(c=>c.v)),rowSums:hs.map((_,j)=>sum(cells.filter(c=>c.j===j).map(c=>c.v)))};
 }
 function art(s,d,cover=false){
  let {x,y,W,H,cells}=d;
  const defs=`<defs>${grad('bg','#263f50','#101e2a')}${grad('slab','#e0d8ba','#9a9278')}${grad('ink','#294f5b','#173541')}${grad('gold','#fff0b0','#db9a42')}${colors.map((c,i)=>grad('tile'+i,...c)).join('')}<pattern id="area-cut-grain" width="23" height="23" patternUnits="userSpaceOnUse"><path d="M0 23H23V0" stroke="#fff" opacity=".10" fill="none"/><circle cx="5" cy="8" r=".7" fill="#fff" opacity=".18"/></pattern><radialGradient id="area-cut-light"><stop stop-color="#b9dbda" stop-opacity=".18"/><stop offset="1" stop-color="#b9dbda" stop-opacity="0"/></radialGradient></defs>`;
  const base=r(0,0,560,300,u('bg'))+`<ellipse cx="190" cy="75" rx="320" ry="210" fill="${u('light')}"/>`+r(12,12,536,276,'none','rx="16" stroke="#77959a" stroke-opacity=".32"')+`<path d="M24 277H536" stroke="#88a9af" opacity=".22"/>`;
  const slab=(a,b,c,e,f)=>r(a,b+7,c,e,'#07131c','rx="2" opacity=".75"')+r(a,b+4,c,e,'#536460','rx="2"')+r(a,b,c,e,f,'stroke="#243e47" stroke-width=".45"')+r(a,b,c,e,u('grain'))+`<path d="M${a+1} ${b+1}h${Math.max(0,c-2)}" stroke="#fff" opacity=".45"/>`;
  const dots=(a,b,c,e,n,m)=>{let nx=num(n),ny=num(m),out='';if(!Number.isInteger(nx)||!Number.isInteger(ny)||nx*ny>400)return out;for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){let px=a+(i+.5)*c/nx,py=b+(j+.5)*e/ny,z=Math.min(c/nx,e/ny)*.23;out+=`<circle cx="${px}" cy="${py+1.5}" r="${z}" fill="#153642"/><circle cx="${px}" cy="${py}" r="${z}" fill="#eef8e8"/>`}return out};
  const dim=(a,b,c,e,v,vert=false)=>`<path d="M${a} ${b}L${c} ${e} ${vert?`M${a-4} ${b}h8M${c-4} ${e}h8`:`M${a} ${b-4}v8M${c} ${e-4}v8`}" fill="none" stroke="#bdcfc9" stroke-width="1.5"/>`+t(vert?a-21:(a+c)/2,vert?(b+e)/2:b-16,v,21);
  const wd=dim(x,y-15,x+W,y-15,s.w)+dim(x-14,y,x-14,y+H,s.h,true),neutral=slab(x,y,W,H,u('slab'))+(s.look==='dots'?dots(x,y,W,H,s.w,s.h):'');
  if(cover)return defs+base+neutral+wd;
  let labels='',xx=x,yy=y;
  // Small dimensions are shown on the matched inset cards instead of cramming labels onto the floor.
  d.ws.forEach((w,i)=>{if(w>=38)labels+=dim(xx,y-15,xx+w,y-15,s.cutW[i]);xx+=w});
  d.hs.forEach((h,j)=>{if(h>=30)labels+=dim(x-14,yy,x-14,yy+h,s.cutH[j],true);yy+=h});
  const badge=(cx,cy,v,z=23)=>{let w=Math.max(46,String(v).length*z*.61+12);return r(cx-w/2,cy-16,w,32,u('ink'),'rx="7" stroke="#83b8b7"')+t(cx,cy,v,z)};
  let body=defs+base+g('wrong',slab(x,y,d.wrongW,H,'#b16c52')+r(x+Math.min(W,d.wrongW),y,Math.abs(d.wrongW-W),H,'#f1a75b','opacity=".8"')+dim(x,y+H+35,x+d.wrongW,y+H+35,s.wrongW||s.w))+g('neutral',neutral,1);
  // Colored pieces remain physically proportional. Each inset swatch is paired to its exact same color.
  // Insets are framed on a distinct rail, outside the dimensioned floor.
  const rowHeight=Math.min(45,207/cells.length);
  const railY=24, railX=378, railW=170;
  body+=g('rail',r(railX,railY,railW,rowHeight*cells.length+8,'#101f2a','rx="8" stroke="#719497" stroke-dasharray="4 3"')+
    '<circle cx="392" cy="13" r="6" fill="none" stroke="#b9d9cf" stroke-width="1.5"/><path d="M396.5 17.5l5 5M389 13h6m-3-3v6" stroke="#b9d9cf" stroke-width="1.5" fill="none"/>');
  cells.forEach((c,k)=>{
   const {x,y,w,h,a,b,v}=c,cx=x+w/2,cy=y+h/2, col=colors[k%colors.length],color=u('tile'+k%colors.length);
   // Thin borders cannot obscure the smallest cells; exact colored top faces conserve area.
   let plate=r(x,y,w,h,color)+r(x,y,w,h,u('grain'))+(s.look==='dots'?dots(x,y,w,h,a,b):'');
   const ry=railY+4+k*rowHeight, my=ry+rowHeight/2;
   const factor=b+' × '+a;
   const card=r(railX+5,ry+2,railW-10,rowHeight-4,'#243c48','rx="5"')+
    r(railX+11,my-9,18,18,color,'rx="2"')+
    t(railX+69,my,factor,Math.min(19,75/(factor.length*.58)));
   const reveal=t(railX+132,my,(s.names?'= ':'')+v,Math.min(21,69/(((s.names?2:0)+String(v).length)*.58)));
   // For tiny parts a matching colored pin indicates location without covering its true area.
   const highlight=r(x,y,w,h,'none','stroke="#fff3a5" stroke-width="1.8"')+r(railX+5,ry+2,railW-10,rowHeight-4,'none','rx="5" stroke="#fff3a5" stroke-width="2"');
   body+=g('p'+k,plate)+g('a'+k,card)+g('v'+k,reveal)+g('l'+k,highlight);
  });
  let cx=x,cy=y;
  d.ws.slice(0,-1).forEach((v,i)=>{cx+=v;body+=g('cw'+i,`<path d="M${cx} ${y}v${H}" stroke="#193d49" stroke-width="1.4" stroke-dasharray="${H}"/>`)});
  d.hs.slice(0,-1).forEach((v,i)=>{cy+=v;body+=g('ch'+i,`<path d="M${x} ${cy}h${W}" stroke="#193d49" stroke-width="1.4" stroke-dasharray="${W}"/>`)});
  body+=g('wholeDims',wd,1)+g('partDims',labels);
  d.hs.forEach((h,j)=>{body+=g('row'+j,badge(100+j*150,265,d.rowSums[j],21))});
  body+=g('total',r(438,235,108,42,u('gold'),'rx="8" stroke="#f9e7ad"')+t(492,256,`= ${d.total}`,Math.min(24,94/((d.total.length+2)*.58)),'#233b43'));
  return body;
 }
 const get=(L,id)=>L.one(`[data-ac="${id}"]`),tr=(x=0,y=0)=>`translate(${x}px,${y}px)`;
 function props(s,d,k){
  let p={},put=(id,opacity=0,transform=tr())=>p[id]={opacity,transform};
  let parts=['cut','joined','rows','apart','merged'].includes(k),vals=['joined','rows'].includes(k);
  put('neutral',parts?0:1);put('rail',['cut','joined','rows','apart'].includes(k)?1:0);put('wrong',k==='overlay'&&s.wrongW?1:0);
  put('wholeDims',['whole','overlay','merged'].includes(k)?1:0);put('partDims',['cut','joined'].includes(k)?1:0);
  d.cells.forEach((c,i)=>{put('p'+i,parts?1:0,k==='apart'?tr(c.dx,c.dy):k==='rows'?tr(0,c.dy):tr());put('v'+i,vals?1:0);put('a'+i,['cut','joined','rows','apart'].includes(k)?1:0);put('l'+i,k==='joined'&&s.lit.length===2&&raw(s.lit[0])===raw(c.a)&&raw(s.lit[1])===raw(c.b)?1:0)});
  d.ws.slice(0,-1).forEach((_,i)=>put('cw'+i,0));d.hs.slice(0,-1).forEach((_,i)=>put('ch'+i,0));d.hs.forEach((_,j)=>put('row'+j,k==='rows'?1:0));put('total',['joined','rows','merged'].includes(k)?1:0);return p;
 }
 function state(L,s,k){let d=layout(s);for(let [id,p] of Object.entries(props(s,d,k)))Object.assign(get(L,id).style,p)}
 const spec={cut:['whole','cut',3200],fill:['cut','joined',5600],run:['whole','joined',7200],rows:['whole','rows',7200],overlay:['whole','overlay',3600],merge:['apart','merged',5200]};
 function animate(L,s,name){
  let d=layout(s),[from,to,ms]=spec[name],a=props(s,d,from),b=props(s,d,to),keys={};
  for(let id of Object.keys(a))keys[id]=[{...a[id],offset:0}];
  function at(id,msAt,p){keys[id].push({...p,offset:msAt/ms})}
  function change(id,start,end,p){at(id,start,a[id]);at(id,end,p)}
  if(['cut','run','rows'].includes(name)){
   let end=name==='cut'?2700:2100,ids=[...d.ws.slice(0,-1).map((_,i)=>['cw'+i,d.H]),...d.hs.slice(0,-1).map((_,i)=>['ch'+i,d.W])];
   ids.forEach(([id,length],i)=>{let start=200+i*(end-750)/Math.max(1,ids.length);at(id,start,{opacity:0,transform:tr(),strokeDashoffset:length});at(id,start+50,{opacity:1,transform:tr(),strokeDashoffset:length});at(id,Math.min(end,start+550),{opacity:1,transform:tr(),strokeDashoffset:0});at(id,end,{opacity:1,transform:tr(),strokeDashoffset:0});at(id,end+200,{...b[id],strokeDashoffset:0})});
   change('neutral',end,end+200,b.neutral);change('wholeDims',end-250,end+200,b.wholeDims);
   change('partDims',end,end+200,{opacity:1,transform:tr()});change('rail',end,end+200,b.rail);d.cells.forEach((c,i)=>change('a'+i,end,end+200,b['a'+i]));
   d.cells.forEach((c,i)=>{change('p'+i,end,end+200,{opacity:1,transform:tr()});if(name==='rows'){at('p'+i,5400,{opacity:1,transform:tr()});at('p'+i,6200,b['p'+i])}});
   if(name==='rows'){at('partDims',5350,{opacity:1,transform:tr()});at('partDims',5700,b.partDims)}
  }
  if(['fill','run','rows'].includes(name)){
   let start=name==='fill'?350:2450,end=name==='rows'?5150:name==='fill'?4200:5700,step=(end-start)/d.cells.length;
   d.cells.forEach((c,i)=>{let q=start+i*step;change('v'+i,q,q+Math.min(390,step*.8),b['v'+i]);if(b['l'+i].opacity)change('l'+i,ms-650,ms-250,b['l'+i])});
   if(name==='rows')d.hs.forEach((_,j)=>change('row'+j,6200,6500,b['row'+j]));
   change('total',name==='fill'?4750:name==='rows'?6650:6100,name==='fill'?5200:name==='rows'?7000:6500,b.total);
  }
  if(name==='overlay'){at('wrong',350,{opacity:0,transform:tr(22,0)});at('wrong',1750,b.wrong)}
  if(name==='merge'){
   d.cells.forEach((c,i)=>{change('a'+i,500,1200,b['a'+i]);at('p'+i,650,a['p'+i]);at('p'+i,3000,{opacity:1,transform:tr()});at('p'+i,3400,b['p'+i])});
   change('rail',500,1200,b.rail);change('wholeDims',3400,3900,b.wholeDims);change('total',4050,4650,b.total);
  }
  return Object.keys(keys).map(id=>{let f=keys[id];f.push({...b[id],offset:1});return [get(L,id),f.sort((a,b)=>a.offset-b.offset),0,ms]});
 }
 scene('area-cut',{
  set:{w:'206',h:'45',cutW:['200','6'],cutH:['40','5'],total:'',names:false,wrongW:'',look:'floor',lit:[]},things:['floor'],
  draw:(L,s)=>{let d=layout(s);return L.full('<g stroke="none">'+art(s,d)+'</g>')+L.piece('floor','<svg viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" fill="transparent"/></svg>',[d.x+d.W/2,d.y,Math.max(80,d.W),Math.max(80,d.H)],{tap:'The floor',also:'disabled'})},
  states:Object.fromEntries(['whole','cut','joined','rows','overlay','apart','merged'].map(k=>[k,(L,s)=>state(L,s,k)])),
  moves:Object.fromEntries(Object.entries(spec).map(([k,[from,to,ms]])=>[k,{from,to,ms,play:(L,s)=>animate(L,s,k)}])),
  cover:s=>`<svg viewBox="0 0 560 300" aria-hidden="true"><g stroke="none">${art(s,layout(s),true)}</g></svg>`
 });
})(scene);
