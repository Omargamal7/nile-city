// Two number rows. Only the shared entries connect; the largest receives
// a double ring only in the named factor-list setting.
;(()=>{
 const K=mathsKit,P='number-lists-';
 const esc=v=>String(v).replace(/&/g,'&amp;').replace(/</g,'&lt;');
 const r=(x,y,w,h,f,a='')=>`<rect x="${x}" y="${y}" width="${Math.max(0,w)}" height="${h}" fill="${f}" ${a}/>`;
 const lab=(x,y,t,z=22,color='#e7f8f8',w=120)=>`<text x="${x}" y="${y}" font-family="system-ui,sans-serif" font-weight="750" text-anchor="middle" font-size="${Math.min(z,w/Math.max(1,String(t).length)/.62)}" style="fill:${color};stroke:none;stroke-width:0">${esc(t)}</text>`;
 // Row identifiers are not number tiles. Give longer names their own full-
 // width bands instead of squeezing them into the little factor badge.
 const nameWidth=(t,z)=>Array.from(String(t)).reduce((w,c)=>w+z*(/\s/.test(c)?.36:/[MW@%]/.test(c)?.96:/[A-Z0-9]/.test(c)?.72:/[ilI1.,:;!]/.test(c)?.38:.65),0);
 function wrapName(t,z){
  const lines=[];let line='';
  for(const word of String(t).trim().split(/\s+/)){
   if(line&&nameWidth(line+' '+word,z)>480){lines.push(line);line=''}
   if(nameWidth(word,z)>480){
    for(const c of Array.from(word)){if(line&&nameWidth(line+c,z)>480){lines.push(line);line=''}line+=c}
   }else line+=(line?' ':'')+word;
  }
  if(line)lines.push(line);return lines.length?lines:[''];
 }
 function nameInfo(t){
  let z=22,lines=wrapName(t,z);
  // Normal descriptive labels keep the phone-readable 22-unit type. For
  // exceptional long strings, reduce only as necessary to fit three lines;
  // all of the supplied text remains represented, never ellipsized.
  while(lines.length>3&&z>1){z--;lines=wrapName(t,z)}
  return {text:String(t),z,lines,dy:z+1};
 }
 const labelBand=(n,y,color)=>'<g role="img" aria-label="'+esc(n.text).replace(/"/g,'&quot;')+'">'+n.lines.map((t,i)=>'<text x="280" y="'+(y+i*n.dy)+'" font-family="system-ui,sans-serif" font-weight="750" text-anchor="middle" font-size="'+n.z+'" style="fill:'+color+';stroke:none;stroke-width:0">'+esc(t)+'</text>').join('')+'</g>';
 const group=(id,body,on=false)=>K.group(id,body,`style="opacity:${on?1:0};transform-box:fill-box;transform-origin:center"`);
 const key=v=>{let z=String(v).replace(/,/g,'');if(/^\d+(\.\d+)?$/.test(z)){let [x,y='']=z.split('.');return x.replace(/^0+(?=\d)/,'')+(y.replace(/0+$/,'')?'.'+y.replace(/0+$/,''):'')}return z};
 const bus=(x,y,c)=>`<g transform="translate(${x-25} ${y-16})"><rect x="0" y="2" width="50" height="26" rx="5" fill="#091f2e" opacity=".7"/><rect width="50" height="24" rx="5" fill="${c}" stroke="#edf6d8" stroke-width=".8"/><path d="M6 5h9v10H6zm13 0h10v10H19zm14 0h10v10H33z" fill="#214b61" stroke="#c0d8dc" stroke-width=".65"/><path d="M47 17h3v4h-3" fill="#fff3a1"/><circle cx="11" cy="26" r="5" fill="#152633" stroke="#748e94"/><circle cx="39" cy="26" r="5" fill="#152633" stroke="#748e94"/></g>`;
 function layout(s){
  const a=(Array.isArray(s.a)?s.a:[]).map(String),b=(Array.isArray(s.b)?s.b:[]).map(String),look=s.look,factor=look!=='bus'&&Array.isArray(s.names)&&s.names.length>0,labels=factor?[String(s.names[0]??''),String(s.names[1]??'')]:['',''];
  const wide=factor&&labels.some(t=>nameWidth(t,24)>53||t.length>4),names=labels.map(nameInfo);
  const topLabel=29,bottomLabel=277-(names[1].lines.length-1)*names[1].dy;
  const ys=wide?[Math.max(88,topLabel+(names[0].lines.length-1)*names[0].dy+28),Math.min(203,bottomLabel-43)]:[88,203];
  const aKeys=a.map(key),bKeys=b.map(key),common=[...new Set(aKeys.filter(v=>bKeys.includes(v)))],greatest=common.reduce((u,v)=>u===null||Number(v)>Number(u)?v:u,null);
  const cols=Math.max(a.length,b.length,1),space=(wide?498:438)/cols,w=Math.min(86,space-6);
  const rows=[a,b].map((row,j)=>row.map((v,i)=>({j,i,v,k:key(v),x:(wide?31:92)+space*(i+.5),y:ys[j],w})));
  return {rows,common,greatest,factor,look,labels,wide,names,topLabel,bottomLabel,ys};
 }
 function panel(p,s,d){
  let out=K.board(p)+(d.wide?
    r(21,d.ys[0]-25,518,d.ys[1]-d.ys[0]+50,'#112e3d','rx="14" stroke="#82b7ba" stroke-opacity=".5"')+
    r(25,d.ys[0]-21,510,42,'#274754','rx="9"')+r(25,d.ys[1]-21,510,42,'#274754','rx="9"'):
    r(21,52,518,195,'#112e3d','rx="14" stroke="#82b7ba" stroke-opacity=".5"')+
    r(25,59,510,62,'#274754','rx="9"')+r(25,174,510,62,'#274754','rx="9"'));
  if(d.look==='bus'){
   out+=bus(54,88,'#f6b980')+bus(54,203,'#9cd5ed')+
    `<g transform="translate(280 27)"><circle r="17" fill="#e9f1db" stroke="#6ba7aa" stroke-width="2"/><path d="M0-13v4M13 0H9M0 13V9M-13 0h4M0 0V-8M0 0L7-3" fill="none" stroke="#26434d" stroke-width="1.6" stroke-linecap="round"/><circle r="2" fill="#26434d"/></g>`;
  }else if(d.factor){out+=d.wide?labelBand(d.names[0],d.topLabel,'#ffe5b3')+labelBand(d.names[1],d.bottomLabel,'#b6e5ff'):lab(55,94,d.labels[0]??'',24,'#ffe5b3',57)+lab(55,209,d.labels[1]??'',24,'#b6e5ff',57)}
  for(let j=0;j<d.common.length;j++){
   let v=d.common[j],a=d.rows[0].find(i=>i.k===v),b=d.rows[1].find(i=>i.k===v);
   const y0=a.y+22,y1=b.y-22,mid=Math.ceil((y0+y1)/2);
   out+=group('link'+j,`<path d="M${a.x} ${y0} C${a.x} ${mid-3} ${b.x} ${mid+3} ${b.x} ${y1}" stroke="#91edd1" stroke-width="2.5" fill="none" stroke-dasharray="5 3"/><circle cx="${a.x}" cy="${y0+1}" r="3" fill="#baf5d9"/><circle cx="${b.x}" cy="${y1}" r="3" fill="#baf5d9"/>`);
  }
  for(const row of d.rows)for(const t of row){
   const {i,j,x,y,w,v,k}=t,base=j?'#aad9ef':'#ffd698';
   let g=r(x-w/2,y-18+4,w,36,'#061723','rx="8" opacity=".7"')+r(x-w/2,y-18,w,36,base,'rx="8" stroke="#e0f7e9" stroke-opacity=".6"')+lab(x,y+7,v,28,'#153541',w-6);
   out+=group('item'+j+'-'+i,g);
   out+=group('match'+j+'-'+i,r(x-w/2,y-18,w,36,'#8ce0bd','rx="8" stroke="#d7fff0" stroke-width="1.8"')+lab(x,y+7,v,28,'#133e34',w-6));
   out+=group('ring'+j+'-'+i,r(x-w/2-3,y-21,w+6,42,'none','rx="10" stroke="#ffed8d" stroke-width="2.8"'));
  }
  return '<g stroke="none">'+out+'</g>';
 }
 const show=(L,id,on)=>K.opacity(L,id,on?1:0);
 function state(L,s,k){const d=layout(s),lit=k==='lit';d.common.forEach((v,i)=>show(L,'link'+i,lit));for(const row of d.rows)for(const t of row){let id=t.j+'-'+t.i,match=lit&&d.common.includes(t.k);show(L,'item'+id,lit);show(L,'match'+id,match);show(L,'ring'+id,match&&d.factor&&t.k===d.greatest);for(const k of ['item','match','ring'])K.scale(L,k+id,'none')}}
 const ease=u=>{let a=0,b=1;let B=(s,p,q)=>3*(1-s)*(1-s)*s*p+3*(1-s)*s*s*q+s*s*s;for(let i=0;i<24;i++){const m=(a+b)/2;B(m,.4,.3)<u?a=m:b=m}return B((a+b)/2,0,1)};
 const frames=xs=>xs.map(([u,o])=>({...o,offset:u<=0?0:u>=1?1:ease(u),easing:'ease-in-out'}));
 function plan(L,s){const d=layout(s),moves=[],cues=[],max=Math.max(1,...d.rows.map(a=>a.length)),fill=3400,step=fill/max;
  function reveal(id,start,end,dy=0){moves.push(K.key(L,id,frames([[0,{opacity:0,transform:`translateY(${dy}px)`}],[1,{opacity:1,transform:'translateY(0px)'}]]),start,end));cues.push([end,()=>show(L,id,true)])}
  for(const row of d.rows)for(const t of row)reveal('item'+t.j+'-'+t.i,140+t.i*step,140+(t.i+.66)*step,7);
  let i=0;const span=1400/Math.max(1,d.common.length);
  for(const c of d.common){const t=3650+i*span;reveal('link'+i,t,t+span*.6);for(const row of d.rows)for(const j of row.filter(x=>x.k===c))reveal('match'+j.j+'-'+j.i,t,t+span*.6);i++}
  if(d.factor&&d.greatest!==null)for(const row of d.rows)for(const t of row.filter(x=>x.k===d.greatest))reveal('ring'+t.j+'-'+t.i,5150,5400);
  return {moves,cues:cues.sort((a,b)=>a[0]-b[0])}
 }
 let serial=0;
 scene('number-lists',{set:{a:[],b:[],names:[],look:'plain'},things:[],draw:(L,s)=>L.full(panel(P,s,layout(s))),
  states:{empty:(L,s)=>state(L,s,'empty'),lit:(L,s)=>state(L,s,'lit')},
  moves:{list:{from:'empty',to:'lit',ms:5600,play:(L,s)=>plan(L,s).moves,cues:(L,s)=>plan(L,s).cues}},
  cover:s=>K.svg(panel(P+'c'+(++serial)+'-',s,layout(s)))});
})();
