// A material cube, not a numeric trick: every slice is one tenth of its parent.
// The three lens windows show a single selected slice/rod at progressively larger scales.
const ZB=mathsKit, ZS=scienceKit, ZID='zoom-blocks-';
const zbEsc=v=>String(v).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const zbT=(x,y,v,size=22,c='#e4f7f6',extra='')=>ZB.type(x,y,zbEsc(v),size,c,'stroke="none" '+extra);
const zbG=(id,b,o=1)=>ZB.group(id,b,'style="opacity:'+o+';transform-box:view-box;transform-origin:0 0"');
const zbBox=(x,y,w,h,c,st='#6fabb4',r=12)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'" stroke="'+st+'" stroke-width="1.2"/>';
const zbPos=[100,280,460],zbUnits=['0.1','0.01','0.001'],zbParents=['1','0.1','0.01'];
function zbN(s){
 const n=String(s.n??'0.875').replace(/,/g,''),m=n.match(/^(\d*)(?:\.(\d*))?$/),whole=(m?.[1]||'0').replace(/^0+(?=\d)/,''),frac=(m?.[2]||'').padEnd(3,'0');
 return {text:n,whole,digits:[0,1,2].map(i=>Number(frac[i])||0)};
}
function zbPrism(ox,oy,u,w,d,h,style){
 const pos=(x,y,z)=>[ox+(x+.48*y)*u,oy-(z+.34*y)*u].map(p=>p.toFixed(2)).join(',');
 const front=[pos(0,0,0),pos(w,0,0),pos(w,0,h),pos(0,0,h)].join(' ');
 const side=[pos(w,0,0),pos(w,d,0),pos(w,d,h),pos(w,0,h)].join(' ');
 const top=[pos(0,0,h),pos(w,0,h),pos(w,d,h),pos(0,d,h)].join(' ');
 const palette=style==='lit0'?['#e4aa55','#a97136','#ffe6a1']:style==='lit1'?['#69ce89','#327d57','#baf8c8']:style==='lit2'?['#c39ce3','#7851aa','#e8cdfd']:style==='lens'?['#7dcac3','#3e9b9b','#bdf5e9']:['#4aa0b9','#2d6a8c','#9be0e4'];
 const path=(p,c)=>'<polygon points="'+p+'" fill="'+c+'" stroke="#183e51" stroke-width=".9" stroke-linejoin="round"/>';
 return path(side,palette[1])+path(front,palette[0])+path(top,palette[2])+'<path d="M'+pos(0,0,h)+'L'+pos(w,0,h)+'" fill="none" stroke="#e9fbfb" stroke-width=".8" stroke-opacity=".64"/>';
}
function zbGeo(t){
 // Rotate the selected slice to face the camera in window 2; the third
 // is the selected rod. Dimensions remain 10×10×10 → 10×1×10 → 1×1×10.
 if(t===0)return {ox:38,oy:203,u:8.6,dx:8.6,dy:0,spreadX:1.45,spreadY:0,w:1,d:10,h:10};
 if(t===1)return {ox:222,oy:203,u:10.5,dx:10.5,dy:0,spreadX:2.3,spreadY:0,w:1,d:1,h:10};
 return {ox:451,oy:207,u:13.2,dx:0,dy:-13.2,spreadX:0,spreadY:-1.45,w:1,d:1,h:1};
}
const zbMove=(x,y,scale=1)=>'translate('+x+'px,'+y+'px) scale('+scale+')';
function zbPiece(t,j,style){
 const g=zbGeo(t),x=g.ox+g.dx*j,y=g.oy+g.dy*j;
 return zbPrism(x,y,g.u,g.w,g.d,g.h,style);
}
function zbWhole(t,style){const g=zbGeo(t);return zbPrism(g.ox,g.oy,g.u,t<2?10:1,t===0?10:1,10,style)}
function zbArt(p,s){
 let art=ZB.board(p);
 for(let t=0;t<3;t++){
  const x=zbPos[t],g=zbGeo(t);
  art+=zbG('panel'+t,zbBox(x-81,20,162,248,'#102c3a','#628c98',13)+zbT(x,46,zbParents[t],25,'#c2f2ec')+
   '<ellipse cx="'+x+'" cy="'+(g.oy+6)+'" rx="68" ry="12" fill="#071723" opacity=".6"/>',0);
  art+=zbG('baseLabel'+t,zbBox(x-72,226,144,31,'#203d49','#739ca2',8)+zbT(x,247,'10 × '+zbUnits[t],20,'#e2f8f4'),0);
  let group='';
  for(let j=0;j<10;j++)group+=zbG('tile'+t+'-'+j,zbPiece(t,j,'plain')+zbG('lit'+t+'-'+j,zbPiece(t,j,'lit'+t),0)+zbG('lens'+t+'-'+j,zbPiece(t,j,'lens'),0));
  group+=zbG('whole'+t,zbWhole(t,'plain'),1);
  art+=zbG('block'+t,group,t===0?1:0);
  art+=zbG('value'+t,zbBox(x-72,226,144,31,['#6c522b','#245137','#4e3568'][t],['#e9cb8c','#92e6a8','#d9b5fa'][t],9)+zbT(x,247,'',21,['#fff5d5','#d6ffdf','#fce9ff'][t],'data-zcount="'+t+'"'),0);
  if(t<2)art+=zbG('link'+t,'<path d="M'+(x+69)+' 82 Q'+(x+82)+' 62 '+(x+95)+' 82" fill="none" stroke="#acdcd4" stroke-width="2.3" stroke-dasharray="3 3"/><circle cx="'+(x+87)+'" cy="67" r="10" fill="#203f4a" stroke="#c9f4e8" stroke-width="2.2"/><path d="M'+(x+94)+' 74l8 8" stroke="#c9f4e8" stroke-width="3.5" stroke-linecap="round"/>',0);
 }
 art+=zbG('unit',zbBox(215,21,130,45,'#253e46','#8cbdc0',12)+zbT(280,51,'1',32,'#d5f5ed'),1);
 art+=zbG('total',zbBox(113,270,334,23,'#143843','#7caeac',7)+zbT(280,287,'',20,'#d8ffeb','data-ztotal="1"'),0);
 return '<g stroke="none">'+art+'</g>';
}
const zbShow=(L,n,v)=>ZB.opacity(L,n,v);
function zbTilePosition(t,j,split){const g=zbGeo(t);return zbMove(split?g.spreadX*j:0,split?g.spreadY*j:0)}
const zbFirst=zbMove(145,-36,1.35);
const zbLensFrom=t=>t===1?zbMove(75,103,.27):zbMove(200,111,.30);
function zbValue(L,t,n){
 for(let j=0;j<10;j++){zbShow(L,'lit'+t+'-'+j,j<n?1:0);zbShow(L,'lens'+t+'-'+j,t<2&&j===9&&j>=n?1:0)}
 L.one('[data-zcount="'+t+'"]').textContent=n+' × '+zbUnits[t];
}
function zbTotal(L,s){
 const n=zbN(s),whole=n.whole!=='0'?n.whole+' × 1 + ':'';
 // Integer units are independent of the one fractional sample cube.
 const frac='0.'+n.digits.join(''),label=whole?whole+frac+' = '+n.text:n.text;
 const e=L.one('[data-ztotal]');e.textContent=label;e.removeAttribute('textLength');e.removeAttribute('lengthAdjust');
 if(e.getComputedTextLength()>308){e.setAttribute('textLength','308');e.setAttribute('lengthAdjust','spacingAndGlyphs')}
}
function zbState(L,s,name){
 const whole=name==='whole',lit=name==='lit',n=zbN(s);
 for(let t=0;t<3;t++){
  zbShow(L,'panel'+t,whole?0:1);zbShow(L,'baseLabel'+t,!whole&&!lit?1:0);zbShow(L,'block'+t,whole&&t>0?0:1);ZB.scale(L,'block'+t,whole&&t===0?zbFirst:zbMove(0,0));
  zbShow(L,'whole'+t,whole?1:0);zbShow(L,'value'+t,lit?1:0);
  for(let j=0;j<10;j++)ZB.scale(L,'tile'+t+'-'+j,zbTilePosition(t,j,!whole));
  zbValue(L,t,lit?n.digits[t]:0);
  if(whole)for(let j=0;j<10;j++)zbShow(L,'lens'+t+'-'+j,0);
  if(t<2)zbShow(L,'link'+t,whole?0:1);
 }
 zbShow(L,'unit',whole?1:0);zbShow(L,'total',lit?1:0);zbTotal(L,s);L.one('#block').disabled=true;
}
const zbCurve=u=>{let a=0,b=1;const c=(t,p,q)=>3*(1-t)*(1-t)*t*p+3*(1-t)*t*t*q+t*t*t;for(let i=0;i<24;i++){const m=(a+b)/2;c(m,.4,.3)<u?a=m:b=m}return c((a+b)/2,0,1)};
const zbFrames=a=>a.map(([u,v])=>({...v,offset:u===0?0:u===1?1:zbCurve(u),easing:'ease-in-out'}));
function zbPlan(L,s,mode){
 const ms=mode==='light'?4400:mode==='cut'?6900:6300,moves=[],cues=[];
 const add=(id,a)=>moves.push(ZB.key(L,id,zbFrames(a),0,ms)),cue=(u,fn)=>cues.push([Math.round(u*ms),fn]);
 if(mode==='light'){
  const n=zbN(s);
  for(let t=0;t<3;t++){
   const first=.05+t*.28,span=.24/Math.max(1,n.digits[t]);
   add('baseLabel'+t,[[0,{opacity:1}],[first,{opacity:1}],[first+.02,{opacity:0}],[1,{opacity:0}]]);
   add('value'+t,[[0,{opacity:0}],[first+.02,{opacity:0}],[first+.04,{opacity:1}],[1,{opacity:1}]]);
   cue(first+.04,()=>zbValue(L,t,0));
   for(let j=1;j<=n.digits[t];j++)cue(first+.03+j*span,()=>zbValue(L,t,j));
  }
  add('total',[[0,{opacity:0}],[.89,{opacity:0}],[.95,{opacity:1}],[1,{opacity:1}]]);
 }else{
  const cut=mode==='cut',reverse=a=>!cut?a.map(([t,v])=>[1-t,v]).reverse():a;
  const addRev=(id,a)=>add(id,reverse(a));
  addRev('unit',[[0,{opacity:1}],[.04,{opacity:1}],[.14,{opacity:0}],[1,{opacity:0}]]);
  addRev('block0',[[0,{opacity:1,transform:zbFirst}],[.07,{opacity:1,transform:zbFirst}],[.21,{opacity:1,transform:zbMove(0,0)}],[1,{opacity:1,transform:zbMove(0,0)}]]);
  for(let t=0;t<3;t++){
   const came=[.12,.37,.68][t],st=[.22,.48,.79][t],end=[.36,.67,.94][t];
   addRev('panel'+t,[[0,{opacity:0}],[came,{opacity:0}],[came+.08,{opacity:1}],[1,{opacity:1}]]);
   addRev('baseLabel'+t,[[0,{opacity:0}],[end-.07,{opacity:0}],[end,{opacity:1}],[1,{opacity:1}]]);
   if(t>0)addRev('block'+t,[[0,{opacity:0,transform:zbLensFrom(t)}],[came,{opacity:0,transform:zbLensFrom(t)}],[came+.035,{opacity:1,transform:zbLensFrom(t)}],[st,{opacity:1,transform:zbMove(0,0)}],[1,{opacity:1,transform:zbMove(0,0)}]]);
   addRev('whole'+t,[[0,{opacity:1}],[st,{opacity:1}],[st+.035,{opacity:0}],[1,{opacity:0}]]);
   for(let j=0;j<10;j++)addRev('tile'+t+'-'+j,[[0,{transform:zbTilePosition(t,j,false)}],[st,{transform:zbTilePosition(t,j,false)}],[end,{transform:zbTilePosition(t,j,true)}],[1,{transform:zbTilePosition(t,j,true)}]]);
   if(t<2){
    addRev('link'+t,[[0,{opacity:0}],[end-.015,{opacity:0}],[end+.04,{opacity:1}],[1,{opacity:1}]]);
    addRev('lens'+t+'-9',[[0,{opacity:0}],[end-.035,{opacity:0}],[end+.015,{opacity:1}],[1,{opacity:1}]]);
   }
  }
 }
 return {moves,cues};
}
scene('zoom-blocks',{
 set:{n:'0.875'},things:['block'],
 draw:(L,s)=>L.full(zbArt(ZID,s))+L.piece('block',ZB.svg('<rect width="100" height="100" fill="none"/>','0 0 100 100'),[280,39,510,232],{tap:'The block',also:'disabled'}),
 states:Object.fromEntries(['whole','cut','lit'].map(n=>[n,(L,s)=>zbState(L,s,n)])),
 moves:{cut:{from:'whole',to:'cut',ms:6900,play:(L,s)=>zbPlan(L,s,'cut').moves,cues:(L,s)=>zbPlan(L,s,'cut').cues},light:{from:'cut',to:'lit',ms:4400,play:(L,s)=>zbPlan(L,s,'light').moves,cues:(L,s)=>zbPlan(L,s,'light').cues},join:{from:'cut',to:'whole',ms:6300,play:(L,s)=>zbPlan(L,s,'join').moves,cues:(L,s)=>zbPlan(L,s,'join').cues}},
 cover:s=>ZB.svg(ZB.board(ZID+'cover-')+zbBox(211,19,138,45,'#253e46','#8cbdc0',12)+zbT(280,50,'1',32,'#d5f5ed')+zbPrism(190,248,11.5,10,10,10,'plain'))
});
