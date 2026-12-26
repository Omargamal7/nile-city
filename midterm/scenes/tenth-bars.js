// The ten equal squares make exactly the area of the original bar.
// No change of scale occurs as a bar is cut or as a square is moved away.
const TB=mathsKit, TS=scienceKit, TP='tenth-bars-';
const tbLabel=(x,y,t,size=20,c='#e0f3f5')=>TB.type(x,y,t,size,c,'stroke="none"');
const tbBox=(x,y,w,h,c,st='#6b9ca9',r=10)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${st}" stroke-width="1.4"/>`;
const tbG=(id,b,o=1)=>TB.group(id,b,`style="opacity:${o};transform-box:fill-box;transform-origin:center"`);
const tbInt=v=>Math.max(0,Math.floor(Number(v)||0));
const tbText=(b,sm,l)=>[b?b+' × '+l.large:'',sm?sm+' × '+l.small:''].filter(Boolean).join(' + ')||'0';
function tbLayout(s){
 const ones=tbInt(s.ones),big=tbInt(s.big),cut=Math.min(big,tbInt(s.cut)),take=Math.min(cut*10,tbInt(s.take)),large=s.unit==='hundredth'?'0.01':'0.1',small=s.unit==='hundredth'?'0.001':'0.01';
 const overview=ones>0,x0=overview?217:26,x1=534,hasTake=take>0,split=x0+(x1-x0)*.52;
 const wMain=hasTake?split-12-x0:x1-x0,wAway=hasTake?x1-split-5:0,mx=x0+wMain/2,rx=split+5+wAway/2;
 const rows=Math.max(1,big),gap=Math.min(8,160/(rows*6));
 const cell=Math.min(26,(wMain-30)/10,hasTake?(wAway-22)/10:Infinity,(163-gap*(rows-1))/rows);
 const y=128-(big*(cell+gap)-gap)/2+22,cx=mx-5*cell;
 const rowY=i=>y+i*(cell+gap),start=(i,j)=>({x:cx+j*cell,y:rowY(i)});
 const targets=j=>({x:rx-5*cell+(j%10)*cell,y:150-(Math.ceil(take/10)*(cell+gap)-gap)/2+Math.floor(j/10)*(cell+gap)});
 // Cut the last 'cut' bars. Take the rightmost pieces of the last bar first;
 // the remaining small pieces stay contiguous beside all intact bars.
 const cutStart=big-cut,removed=Array.from({length:take},(_,i)=>({row:big-1-Math.floor(i/10),col:9-(i%10),i}));
 return {ones,big,cut,take,large,small,overview,x0,x1,hasTake,split,wMain,wAway,mx,rx,cell,gap,cx,rowY,start,targets,cutStart,removed};
}
function tbMini(p,l){
 const cols=Math.max(1,Math.min(5,Math.ceil(Math.sqrt(l.ones)))),rows=Math.ceil(l.ones/cols);
 const s=Math.min(34,154/cols,120/Math.max(rows,1)),ox=110-cols*s/2,oy=56;
 const whole=Array.from({length:l.ones},(_,i)=>{const x=ox+(i%cols)*s,y=oy+Math.floor(i/cols)*s;
  return `<rect x="${x+1.5}" y="${y+2.5}" width="${s-2}" height="${s-2}" fill="#182533"/><rect x="${x}" y="${y}" width="${s-2}" height="${s-2}" rx="2" fill="${TS.url(p+'blue')}" stroke="#b6dde0" stroke-width=".8"/>`+
    Array.from({length:9},(_,j)=>`<path d="M${x+(j+1)*(s-2)/10} ${y}v${s-2}" stroke="#3288a5" stroke-width=".42" opacity=".5"/>`).join('');
 }).join('');
 // Preserve the exact area ratio in the overview: a tenth is 1/10 of a whole square,
 // a hundredth 1/100. The separate right-hand lens enlarges this material, not its value.
 const ratio=l.large==='0.1'?.1:.01,wholeSide=s-2,barW=wholeSide*Math.sqrt(10*ratio),barH=barW/10;
 const bcols=Math.max(1,Math.min(l.big,Math.floor(156/(barW+4))||1)),rowsB=Math.ceil(l.big/bcols),bX=110-bcols*(barW+4)/2,
 bY=Math.min(210,oy+rows*s+9),bars=Array.from({length:l.big},(_,i)=>{
  const x=bX+(i%bcols)*(barW+4),y=bY+Math.floor(i/bcols)*(barH+4);
  return Array.from({length:10},(_,j)=>tbG('mini'+i+'-'+j,`<rect x="${x+j*barW/10}" y="${y}" width="${barW/10}" height="${barH}" fill="#e5a54e"/>`)).join('');
 }).join('');
 return tbBox(26,26,169,249,'#0e2636','#518296',13)+tbLabel(110,46,l.ones+' × 1',18,'#c0ecf1')+whole+bars+
  `<path d="M180 217l28 -30" stroke="#e0c27b" stroke-width="2" stroke-dasharray="4 3"/><circle cx="178" cy="218" r="11" stroke="#ffe3a0" stroke-width="3" fill="#253d4d"/><path d="M185 225l8 8" stroke="#ffe3a0" stroke-width="3.5" stroke-linecap="round"/>`;
}
function tbArt(p,l){
 let art=TB.board(p)+(l.overview?tbMini(p,l):'');
 art+=tbBox(l.x0,26,l.wMain,249,'#102a39','#8fbaab',13);
 if(l.overview)art+=`<path d="M${l.x0+7} 38l7 7m-4 -8a8 8 0 1 0 -16 0a8 8 0 0 0 16 0" fill="none" stroke="#e7c781" stroke-width="2" transform="translate(7 17)"/>`;
 art+=tbLabel(l.mx,49,l.large,23,'#f7d99d');
 if(l.hasTake)art+=tbBox(l.split+5,26,l.wAway,249,'#172d40','#759aa8',13)+tbLabel(l.rx,49,'−',25,'#c4d9df');
 // Bars are composed of contiguous identical-area squares with a single outer frame.
 // The division lines are initially hidden. A broken square has no added gap or different area.
 for(let i=0;i<l.big;i++){
  const {x,y}=l.start(i,0),c=l.cell;
  art+=tbG('frame'+i,`<rect x="${x}" y="${y+2}" width="${10*c}" height="${c}" rx="2" fill="#091824" opacity=".7"/>`);
  for(let j=0;j<10;j++){const a=l.start(i,j),c=l.cell;
   art+=tbG('piece'+i+'-'+j,
    `<rect data-cell="1" x="${a.x}" y="${a.y}" width="${c}" height="${c}" fill="${TS.url(p+'gold')}"/>`+
    tbG('edge'+i+'-'+j,`<rect x="${a.x+.4}" y="${a.y+.4}" width="${Math.max(.1,c-.8)}" height="${Math.max(.1,c-.8)}" rx="${Math.min(1,c*.07)}" fill="none" stroke="#704b30" stroke-width=".8"/><path d="M${a.x+1.4} ${a.y+1.7}h${Math.max(.1,c-2.8)}" stroke="#fff5c7" stroke-width=".8" opacity=".7"/>`,0));
  }
  art+=tbG('outline'+i,`<rect x="${x+.4}" y="${y+.4}" width="${10*c-.8}" height="${c-.8}" rx="2.5" fill="${TS.url(p+'gold')}" stroke="#ffe9b6" stroke-width="1.4"/><path d="M${x+3} ${y+2}h${10*c-6}" stroke="#ffedc4" opacity=".8" stroke-width="1.2"/>`);
 }
 const before=tbText(l.big,0,l),ls=Math.min(22,(l.wMain-22)/(before.length*.57+.4));
 art+=`<rect x="${l.x0+9}" y="235" width="${l.wMain-18}" height="31" rx="8" fill="#183b43" stroke="#5f9d99" stroke-width="1.1"/><text data-kept x="${l.mx}" y="256" font-family="system-ui,sans-serif" font-size="${ls}" font-weight="700" text-anchor="middle" stroke="none" fill="#d8f5e9">${before}</text>`;
 if(l.hasTake)art+=`<rect x="${l.split+13}" y="235" width="${l.wAway-16}" height="31" rx="8" fill="#213a4a" stroke="#658896" stroke-width="1.1"/><text data-away x="${l.rx}" y="256" font-family="system-ui,sans-serif" font-size="20" font-weight="700" text-anchor="middle" stroke="none" fill="#a2cddd"></text>`;
 return '<g stroke="none">'+art+'</g>';
}
const tbTrans=(x,y)=>`translate(${x}px,${y}px)`;
const tbOpacity=(L,id,o)=>TB.opacity(L,id,o);
function tbCounts(L,l,cut,removed){
 const k=tbText(l.big-cut,cut*10-removed,l),e=L.one('[data-kept]');
 e.textContent=k;e.setAttribute('font-size',Math.min(22,(l.wMain-22)/(k.length*.57+.6)));
 if(l.hasTake){const a=L.one('[data-away]'),v=removed?removed+' × '+l.small:'';a.textContent=v;a.setAttribute('font-size',Math.min(22,(l.wAway-20)/(v.length*.58+.7)))}
}
function tbState(L,s,state){
 const l=tbLayout(s),broken=state!=='bars',left=state==='left';
 for(let i=0;i<l.big;i++){
  const cut=broken&&i>=l.cutStart;tbOpacity(L,'frame'+i,cut?0:1);tbOpacity(L,'outline'+i,cut?0:1);
  for(let j=0;j<10;j++){const id='piece'+i+'-'+j,e=left&&l.removed.find(r=>r.row===i&&r.col===j),a=l.start(i,j);const t=e?l.targets(e.i):a;
   TB.scale(L,id,tbTrans(t.x-a.x,t.y-a.y));tbOpacity(L,id,e ? .54 : 1);tbOpacity(L,'edge'+i+'-'+j,cut?1:0);
   if(l.overview)tbOpacity(L,'mini'+i+'-'+j,e ? .28 : 1);
  }
 }
 tbCounts(L,l,broken?l.cut:0,left?l.take:0);L.one('#bar').disabled=true;
}
const tbEase=u=>{let a=0,b=1;const c=(t,p,q)=>3*(1-t)*(1-t)*t*p+3*(1-t)*t*t*q+t*t*t;for(let i=0;i<28;i++){const m=(a+b)/2;c(m,.4,.3)<u?a=m:b=m}return c((a+b)/2,0,1)};
const tbFrames=xs=>xs.map(([u,f])=>({...f,offset:u===0?0:u===1?1:tbEase(u),easing:'ease-in-out'}));
function tbPlan(L,s,mode){
 const l=tbLayout(s),ms=mode==='break'?3400:mode==='take'?6500:9000;
 const cutEnd=mode==='break'?.86:mode==='run'?.32:0,cutStart=.06,takeStart=mode==='run'?.38:.08,takeEnd=.9;
 const moves=[],cues=[],add=(id,a)=>moves.push(TB.key(L,id,tbFrames(a),0,ms));
 if(mode!=='take'){
  const span=(cutEnd-cutStart)/Math.max(1,l.cut);
  for(let row=l.cutStart;row<l.big;row++){
   const t=cutStart+(row-l.cutStart)*span,end=t+span*.88;
   add('frame'+row,[[0,{opacity:1}],[t,{opacity:1}],[end,{opacity:0}],[1,{opacity:0}]]);
   add('outline'+row,[[0,{opacity:1}],[t,{opacity:1}],[end,{opacity:0}],[1,{opacity:0}]]);
   for(let j=0;j<10;j++){
    const wake=t+span*.57*j/10,finish=wake+span*.25;
    add('edge'+row+'-'+j,[[0,{opacity:0}],[wake,{opacity:0}],[finish,{opacity:1}],[1,{opacity:1}]]);
   }
   cues.push([end*ms,()=>tbCounts(L,l,row-l.cutStart+1,0)]);
  }
 }
 if(mode!=='break'){
  const span=(takeEnd-takeStart)/Math.max(1,l.take);
  for(const r of l.removed){const a=l.start(r.row,r.col),to=l.targets(r.i),t=takeStart+r.i*span,land=t+span*.91,id='piece'+r.row+'-'+r.col;
   const origin={opacity:1,transform:tbTrans(0,0)},middle={opacity:1,transform:tbTrans((to.x-a.x)*.52,(to.y-a.y)*.52-6)},finish={opacity:.54,transform:tbTrans(to.x-a.x,to.y-a.y)};
   add(id,[[0,origin],[t,origin],[t+span*.46,middle],[land,finish],[1,finish]]);
   cues.push([land*ms,()=>{tbCounts(L,l,l.cut,r.i+1);if(l.overview)tbOpacity(L,'mini'+r.row+'-'+r.col,.28)}]);
  }
 }
 return {moves,cues:cues.sort((a,b)=>a[0]-b[0])};
}
scene('tenth-bars',{
 set:{ones:0,big:1,cut:1,take:0,unit:'tenth'},things:['bar'],
 draw:(L,s)=>{const l=tbLayout(s);return L.full(tbArt(TP,l))+L.piece('bar',TB.svg('<rect width="100" height="100" fill="none"/>','0 0 100 100'),[l.mx,55,l.wMain-16,177],{tap:'The bars',also:'disabled'})},
 states:Object.fromEntries(['bars','broken','left'].map(n=>[n,(L,s)=>tbState(L,s,n)])),
 moves:{break:{from:'bars',to:'broken',ms:3400,play:(L,s)=>tbPlan(L,s,'break').moves,cues:(L,s)=>tbPlan(L,s,'break').cues},take:{from:'broken',to:'left',ms:6500,play:(L,s)=>tbPlan(L,s,'take').moves,cues:(L,s)=>tbPlan(L,s,'take').cues},run:{from:'bars',to:'left',ms:9000,play:(L,s)=>tbPlan(L,s,'run').moves,cues:(L,s)=>tbPlan(L,s,'run').cues}},
 cover:s=>TB.svg(tbArt(TP+'cover-',tbLayout(s)))
});
