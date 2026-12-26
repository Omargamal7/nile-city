// A fixed decimal-point rail, place-value tiles, and a comparison lamp that stops
// at the first unequal place. Missing fractional digits compare as zero; a second
// movement inserts those zeroes without changing either written value.
const CC=mathsKit, CCP='compare-columns-';
const ccEsc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ccRect=(x,y,w,h,f,s='#87aab1',r=8)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" stroke="${s}" stroke-width="1.3"/>`;
const ccText=(x,y,t,size=34,f='#f6fbfc',extra='')=>CC.type(x,y,ccEsc(t),size,f,'stroke="none" '+extra);
const ccG=(n,a,o=1)=>CC.group(n,a,`style="opacity:${o};transform-box:view-box;transform-origin:0 0"`);
function ccLayout(s){
 const parse=t=>{const raw=String(t??'0'),[i,f='']=raw.replace(/,/g,'').split('.');return {raw,i:i||'0',f,point:raw.includes('.'),commas:[...raw.split('.')[0]].reduce((a,c,j,r)=>{if(c===',')a.push(r.slice(j+1).filter(x=>x!==',').length);return a},[])}};
 const a=parse(s.a),b=parse(s.b),I=Math.max(a.i.length,b.i.length),F=Math.max(a.f.length,b.f.length),n=I+F;
 const pitch=Math.min(77,490/(n+.48)),gap=pitch*.42,start=280-(n*pitch+gap)/2+pitch/2,point=start+(I-.5)*pitch+gap/2,x=j=>start+j*pitch+(j<I?0:gap);
 const aligned=r=>[...r.i.padStart(I,' '),...r.f.padEnd(F,' ')];const A=aligned(a),B=aligned(b),v=c=>c===' '?0:Number(c);
 const k=A.findIndex((c,j)=>v(c)!==v(B[j])),winner=k<0?-1:v(A[k])>v(B[k])?0:1,stop=k<0?n-1:k;
 return {a,b,A,B,I,F,n,pitch,gap,point,x,winner,k,stop};
}
function ccArt(p,l){
 let art=CC.board(p),w=l.pitch*.78,sz=Math.min(46,l.pitch*.70);
 art+=ccRect(22,36,516,214,'#0d2739','#547f94',13)+`<path d="M${l.point} 43V245" stroke="#b8d5e2" stroke-width="2" stroke-dasharray="6 5"/>`;
 // Tiles for every column; empty cells have no numeral until the zero movement.
 for(let j=0;j<l.n;j++){
  let x=l.x(j);art+=ccG('column'+j,ccRect(x-w/2,48,w,187,'#193d52','#55798a',8),0);
  art+=ccG('equal'+j,`<path d="M${x-9} 143l6 6 12-13" fill="none" stroke="#a7e6bb" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`,0);
 }
 for(let r=0;r<2;r++){
  let y=r?184:91,R=r?l.b:l.a,ds=r?l.B:l.A,body='';
  for(let j=0;j<l.n;j++){
   const x=l.x(j),d=ds[j],pad=d===' '&&j>=l.I;
   body+=ccRect(x-w/2,y-31,w,56,d===' '?'#153243':'#2b5367',d===' '?'#345467':'#82a7b6',8);
   body+=ccG('win'+r+'_'+j,ccRect(x-w/2,y-31,w,56,'url(#'+p+'gold)','#ffefb6',8),0);
   if(d!==' ')body+=ccText(x,y+11,d,sz,'#f9fdff',`data-digit="${r}_${j}"`);
   if(pad)body+=ccG('zero'+r+'_'+j,ccText(x,y+11,'0',sz,'#91b8c6',`data-pad="${r}_${j}"`),0);
  }
  for(const pos of R.commas){const j=l.I-pos; if(j>0&&j<l.I)body+=ccText((l.x(j-1)+l.x(j))/2,y+20,',',Math.min(20,l.pitch*.32),'#e1efef')}
  if(R.point)body+=`<circle cx="${l.point}" cy="${y+13}" r="${Math.min(6,l.pitch*.10)}" fill="#e8f1ef"/>`;
  else if(l.F>0)body+=ccG('padpoint'+r,`<circle cx="${l.point}" cy="${y+13}" r="${Math.min(6,l.pitch*.10)}" fill="#91b8c6"/>`,0);
  art+=ccG('row'+r,body);
 }
 // A single moving inspection outline; dots and checkmarks don't move before the comparison.
 art+=ccG('scanner',`<rect x="${l.x(0)-w/2-4}" y="48" width="${w+8}" height="187" rx="9" fill="none" stroke="#f3da83" stroke-width="3.5"/>`,0);
 const relation=l.winner<0?'=':l.winner===0?'>':'<';
 let fs=Math.min(33,440/(l.a.raw.length+l.b.raw.length+3)*1.55);
 art+=ccG('verdict',ccRect(30,254,500,36,'#173f43','#91c9b2',9)+ccText(280,281,l.a.raw+' '+relation+' '+l.b.raw,fs,'#e3f6de','data-verdict="1"'),0);
 return art;
}
const ccOp=(L,n,v)=>CC.opacity(L,n,v),ccMove=(L,n,x,y)=>CC.scale(L,n,`translate(${x}px,${y}px)`);
function ccSet(L,s,name){
 const l=ccLayout(s),done=name!=='lined',pad=name==='padded';
 for(let j=0;j<l.n;j++){
  ccOp(L,'column'+j,done&&j<=l.stop ? .32 : 0);ccOp(L,'equal'+j,done&&(l.k<0||j<l.k)?1:0);
  for(let r=0;r<2;r++){
   let winning=done&&j===l.k&&r===l.winner,d=(r?l.B:l.A)[j];ccOp(L,'win'+r+'_'+j,winning?1:0);
   const digit=L.one('[data-digit="'+r+'_'+j+'"]');if(digit)digit.setAttribute('fill',winning?'#182d38':'#f9fdff');
   if(d===' '&&j>=l.I){ccOp(L,'zero'+r+'_'+j,pad?1:0);ccMove(L,'zero'+r+'_'+j,0,0)}
  }
 }
 for(let r=0;r<2;r++){ccMove(L,'row'+r,0,done&&r===l.winner?-6:0);if(!(r?l.b:l.a).point&&l.F>0)ccOp(L,'padpoint'+r,pad?1:0)}
 ccOp(L,'scanner',0);ccMove(L,'scanner',0,0);ccOp(L,'verdict',done?1:0);
 L.one('#column').disabled=true;
}
// Undo the engine easing for timeline offsets, then hold every final frame until the move ends.
const ccCurve=u=>{let lo=0,hi=1;const c=(t,p,q)=>3*(1-t)*(1-t)*t*p+3*(1-t)*t*t*q+t*t*t;for(let i=0;i<24;i++){let m=(lo+hi)/2;c(m,.4,.3)<u?lo=m:hi=m}return c((lo+hi)/2,0,1)};
const ccFrames=f=>f.map(([u,v])=>({...v,offset:u===0?0:u===1?1:ccCurve(u),easing:'ease-in-out'}));
function ccCheck(L,s){
 const l=ccLayout(s),ms=4600,moves=[],cues=[],span=.68/Math.max(1,l.stop+1),start=.08,trans=j=>`translate(${l.x(j)-l.x(0)}px,0px)`;
 let scan=[[0,{opacity:0,transform:trans(0)}],[start,{opacity:1,transform:trans(0)}]];
 for(let j=0;j<=l.stop;j++){
  let land=start+j*span,hit=land+span*.56;
  if(j>0)scan.push([land,{opacity:1,transform:trans(j-1)}],[land+span*.25,{opacity:1,transform:trans(j)}]);
  scan.push([land+span*.86,{opacity:1,transform:trans(j)}]);
  cues.push([Math.round(hit*ms),()=>{ccOp(L,'column'+j,.32);if(j===l.k){ccOp(L,'win'+l.winner+'_'+j,1);L.one('[data-digit="'+l.winner+'_'+j+'"]').setAttribute('fill','#182d38');ccMove(L,'row'+l.winner,0,-6)}else ccOp(L,'equal'+j,1)}]);
 }
 scan.push([.82,{opacity:0,transform:trans(l.stop)}],[1,{opacity:0,transform:trans(l.stop)}]);moves.push(CC.key(L,'scanner',ccFrames(scan),0,ms));cues.push([Math.round(.83*ms),()=>ccOp(L,'verdict',1)]);return {moves,cues};
}
function ccZeros(L,s){const l=ccLayout(s),ms=2800,moves=[];let pads=[];for(let r=0;r<2;r++){if(!(r?l.b:l.a).point&&l.F>0)pads.push('padpoint'+r);for(let j=l.I;j<l.n;j++)if((r?l.B:l.A)[j]===' ')pads.push('zero'+r+'_'+j)}const span=.76/Math.max(1,pads.length);pads.forEach((n,i)=>{const b=.08+i*span,e=b+span*.8;moves.push(CC.key(L,n,ccFrames([[0,{opacity:0,transform:'translate(0px,-23px)'}],[b,{opacity:0,transform:'translate(0px,-23px)'}],[e,{opacity:1,transform:'translate(0px,0px)'}],[1,{opacity:1,transform:'translate(0px,0px)'}]]),0,ms))});return moves;}
scene('compare-columns',{set:{a:'10.1',b:'10.011'},things:['column'],draw:(L,s)=>L.full(ccArt(CCP,ccLayout(s)))+L.piece('column',CC.svg('<rect width="100" height="100" fill="none"/>','0 0 100 100'),[ccLayout(s).x(0),48,Math.max(78,ccLayout(s).pitch),187],{tap:'The first column',also:'disabled'}),states:Object.fromEntries(['lined','decided','padded'].map(n=>[n,(L,s)=>ccSet(L,s,n)])),moves:{check:{from:'lined',to:'decided',ms:4600,play:(L,s)=>ccCheck(L,s).moves,cues:(L,s)=>ccCheck(L,s).cues},zeros:{from:'decided',to:'padded',ms:2800,play:(L,s)=>ccZeros(L,s)}},cover:s=>CC.svg(ccArt(CCP+'cover-',ccLayout(s)))});
