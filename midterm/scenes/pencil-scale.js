// The same physical pencil is compared with each scaled copy on its own ruler.
// A new row chooses one shared camera scale for BOTH pencils. Their lengths are
// drawn proportionally, even when a 1/100 reference or copy is only a small mark.
const PS=mathsKit,PSP='pencil-scale-';
const psEsc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const psText=(x,y,t,sz=23,col='#eef8fa',more='')=>PS.type(x,y,psEsc(t),sz,col,'stroke="none" '+more);
const psRect=(x,y,w,h,f,st='#7599a6',r=8)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" stroke="${st}" stroke-width="1.2"/>`;
const psG=(n,a,o=1,origin='0 0')=>PS.group(n,a,`style="opacity:${o};transform-box:view-box;transform-origin:${origin}"`);
const psNum=s=>{const x=Number(String(s).replace(/,/g,''));return Number.isFinite(x)&&x>=0?x:0};
function psMultiply(a,b){ // Exact display fallback for reusable settings without results.
 const split=s=>{let [i,f='']=String(s).replace(/,/g,'').split('.');return [BigInt((i||'0')+f),f.length]};
 try{const [i,x]=split(a),[j,y]=split(b),places=x+y,raw=(i*j).toString().padStart(places+1,'0');return places?(raw.slice(0,-places)+'.'+raw.slice(-places)).replace(/\.?0+$/,''):raw}catch{return String(psNum(a)*psNum(b))}
}
function psLayout(s){
 const length=String(s.length??'0'),base=psNum(length),by=Array.isArray(s.by)?s.by:[],results=Array.isArray(s.results)?s.results:[],N=by.length;
 const H=Math.min(76,264/Math.max(1,N)),y0=(300-N*H)/2,X=119,W=319;
 return {length,base,H,X,W,rows:by.map((v,i)=>{let factor=String(v),exact=psMultiply(length,factor),given=results[i],result=String(given!==undefined&&psNum(given)===psNum(exact)?given:exact),end=psNum(result),max=Math.max(base,end,1e-12);return {factor,result,end,max,a:base/max,b:end/max,y:y0+i*H,h:H,x:X,w:W}})};
}
// Normalized pencil tip, wood, lead and eraser, all inside exactly [0,100].
function psPencil(p,x,y,w,h,color){return `<g transform="translate(${x} ${y}) scale(${w/100} ${h/14})"><rect x="0" y="0" width="84" height="14" rx="1.5" fill="url(#${p+color})"/><path d="M84 0 97 4.7 100 7 97 9.3 84 14Z" fill="#f4dfac"/><path d="M97 4.7 100 7 97 9.3Z" fill="#283641"/><rect x="0" y="0" width="8" height="14" rx="1.3" fill="#dd96a0"/><rect x="8" y="0" width="5" height="14" fill="#adbac4"/><path d="M13 2H84M13 7H84" stroke="#fff5cb" stroke-opacity=".7" stroke-width=".8"/><path d="M13 12H84" stroke="#243a45" stroke-opacity=".4" stroke-width="1"/></g>`;}
function psRuler(x,y,w,h,steps=10){let s=psRect(x,y,w,h,'#ead8a6','#cbb378',3);for(let i=0;i<=steps;i++){let xx=x+i*w/steps;s+=`<path d="M${xx} ${y+1}v${i%5===0?h-2:h*.51}" stroke="#684d2e" stroke-width="${i%5===0?1.8:1}"/>`}return s;}
function psArt(p,l){
 let art=PS.board(p);art+=psG('original',psRect(43,65,474,167,'#183a4b','#8bb1bf',14)+psText(280,94,l.length+' cm',37,'#eff9f6','data-neutral="1"')+psPencil(p,85,116,390,36,'blue')+psRuler(85,163,390,27,10)+psText(85,217,'0',25,'#e6eee9')+psText(475,217,l.length,25,'#e6eee9'));
 for(let i=0;i<l.rows.length;i++){
  let r=l.rows[i],y=r.y,h=r.h,top=y+h*.17,z=y+h*.64,ph=Math.min(13,h*.19),ty=y+h*.28,by=y+h*.77,fs=Math.min(22,h*.311),x=r.x,w=r.w;
  // Neutral grey reference; gold copy. Both are on exactly the same scale.
  let b=psRect(17,y+2,526,h-4,'#143345','#638c9f',8)+psText(59,y+h*.28,'× '+r.factor,Math.min(25,h*.34),'#f9e3a3',`data-factor="${i}" data-fit="90"`)+psText(59,y+h*.77,'cm',Math.min(21,h*.311),'#b8d7db');
  b+=`<path d="M${x} ${y+h*.1}V${y+h*.86}" stroke="#c4d8dc" stroke-width="1.2"/><path d="M${x+w} ${y+h*.1}V${y+h*.86}" stroke="#86aab0" stroke-dasharray="3 4" stroke-width="1.2"/>`;
  b+=psRuler(x,y+h*.44,w,Math.min(8,h*.13),10);
  b+=psPencil(p,x,top,w*r.a,ph,'blue')+psText(492,ty,l.length,fs,'#a7dfef',`data-original-label="${i}" data-fit="92"`);
  // The copy is a full camera-width model whose X scaling is exactly the
  // measured fraction; no decorative minimum length. Origin at common zero.
  b+=psG('copy'+i,psPencil(p,x,z,w,ph,'gold'),1,`${x}px ${z}px`);
  b+=psG('result'+i,psText(492,by,r.result,fs,'#f8dca2',`data-result-label="${i}" data-fit="92"`),0);
  art+=psG('row'+i,b,0);
 }
 return art;
}
const psOp=(L,n,v)=>PS.opacity(L,n,v),psScale=(L,n,v)=>PS.scale(L,n,`scaleX(${v})`);
function psFit(L){L.all('[data-fit]').forEach(e=>{e.removeAttribute('textLength');e.removeAttribute('lengthAdjust');const w=Number(e.getAttribute('data-fit'));if(e.getComputedTextLength()>w){e.setAttribute('textLength',w);e.setAttribute('lengthAdjust','spacingAndGlyphs')}})}
function psState(L,s,name){const l=psLayout(s),same=name==='same';psOp(L,'original',same?1:0);for(let i=0;i<l.rows.length;i++){const r=l.rows[i];psOp(L,'row'+i,same?0:1);psScale(L,'copy'+i,same?r.a:r.b);psOp(L,'result'+i,same?0:1)}psFit(L);L.one('#pencil').disabled=true;}
const psCurve=u=>{let lo=0,hi=1;const c=(t,p,q)=>3*(1-t)*(1-t)*t*p+3*(1-t)*t*t*q+t*t*t;for(let i=0;i<24;i++){const m=(lo+hi)/2;c(m,.4,.3)<u?lo=m:hi=m}return c((lo+hi)/2,0,1)};
const psFrames=f=>f.map(([u,v])=>({...v,offset:u===0?0:u===1?1:psCurve(u),easing:'ease-in-out'}));
function psPlan(L,s){const l=psLayout(s),ms=7200,moves=[],span=.83/Math.max(1,l.rows.length),add=(n,f)=>moves.push(PS.key(L,n,psFrames(f),0,ms));add('original',[[0,{opacity:1}],[.06,{opacity:1}],[.12,{opacity:0}],[1,{opacity:0}]]);l.rows.forEach((r,i)=>{const t=.11+i*span,appear=t+span*.12,done=t+span*.69,read=t+span*.78,a=`scaleX(${r.a})`,b=`scaleX(${r.b})`;
 add('row'+i,[[0,{opacity:0}],[t,{opacity:0}],[appear,{opacity:1}],[1,{opacity:1}]]);
 add('copy'+i,[[0,{transform:a}],[appear,{transform:a}],[done,{transform:b}],[1,{transform:b}]]);
 add('result'+i,[[0,{opacity:0}],[done,{opacity:0}],[read,{opacity:1}],[1,{opacity:1}]]);
 });return moves;}
scene('pencil-scale',{set:{length:'15.2',by:['10'],results:['152']},things:['pencil'],draw:(L,s)=>L.full(psArt(PSP,psLayout(s)))+L.piece('pencil',PS.svg('<rect width="100" height="100" fill="none"/>','0 0 100 100'),[280,111,390,86],{tap:'The pencil',also:'disabled'}),states:{same:(L,s)=>psState(L,s,'same'),row:(L,s)=>psState(L,s,'row')},moves:{row:{from:'same',to:'row',ms:7200,play:(L,s)=>psPlan(L,s)}},cover:s=>PS.svg(psArt(PSP+'cover-',psLayout(s)))});
