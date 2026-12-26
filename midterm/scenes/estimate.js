// Estimation is a reasonableness check, not the exact calculation.
// Values always come from the lesson; no arithmetic or rounding happens here.
const K=mathsKit,S=scienceKit,P='estimate-';
const defaults={a:'2.361',b:'3.783',op:'+',near:[],about:'',exact:'',near2:[],about2:'',wrong:'',limit:''};
const esc=v=>String(v??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const val=v=>String(v??'');
const has=v=>v!==undefined&&v!==null&&val(v)!=='';
const R=(x,y,w,h,fill,more='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="9" fill="${fill}" ${more}/>`;
const label=(x,y,v,size=24,color='#eff8f8',extra='')=>`<text x="${x}" y="${y}" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="700" font-size="${size}" style="stroke:none;fill:${color}" ${extra}>${esc(v)}</text>`;
const wfit=(v,w,max)=>Math.min(max,(w-18)/Math.max(1,val(v).length*.61));
function numberLayout(v,w,max,kind=false){
 const t=val(v),one=wfit(t,w,max);
 if(one>=20||t.length<11)return {lines:[t],f:one,gap:0};
 // For exceptionally long quantities, retain every character and keep groups
 // together where possible. Two lines are a single number on one physical card.
 const mid=t.length/2,cuts=[];
 for(let i=1;i<t.length;i++)if(t[i-1]===','||t[i-1]===' ')cuts.push(i);
 const at=cuts.length?cuts.sort((a,b)=>Math.abs(a-mid)-Math.abs(b-mid))[0]:Math.round(mid);
 const lines=[t.slice(0,at),t.slice(at)],f=Math.min(kind?18:22,...lines.map(x=>wfit(x,w,max)));
 return {lines,f,gap:Math.min(20,f*1.05)};
}
function digits(x,y,v,w,max=33,color='#13313d',kind=false){
 const {lines,f,gap}=numberLayout(v,w,max,kind);
 return lines.map((t,i)=>{
  const len=t.length*f*.61,yy=y+(i-lines.length+1)*gap;
  return `<text x="${x}" y="${yy}" text-anchor="middle" font-family="ui-monospace,Consolas,monospace" font-weight="700" font-size="${f}" style="stroke:none;fill:${color}"${len>0?' textLength="'+len+'" lengthAdjust="spacingAndGlyphs"':''}>${esc(t)}</text>`
 }).join('');
}
const art=(id,body,shown=false)=>S.group(P+id,body,`style="opacity:${shown?1:0};transform:none" aria-hidden="true"`);
const initial={a:153,b:407,w:212,h:63,y:20};
const row={xs:[99,279,457],w:150,h:57,y:109};
const secondY=205;
const shades={original:'paper',friend:'amber',approx:'mint',exact:'ice',wrong:'rose'};
function solids(p){
 return '<defs>'+[
 ['paper','#f4fbfc','#bedde4','#85b0be'],
 ['amber','#fff0bd','#f6c66b','#cc9145'],
 ['mint','#c1f4df','#7ed4b0','#4cac8a'],
 ['ice','#e0edff','#a9cdf4','#6b9ed0'],
 ['rose','#ffd0ce','#f28f80','#b55054'],
 ['steel','#789ca9','#254b60','#0e2636']
 ].map(([id,a,b,c])=>S.grad(p+id,[[0,a],[48,b],[100,c]],'x2="0" y2="1"')).join('')+'</defs>';
}
function card(p,x,y,w,h,v,color,max=31,kind=''){
 const id=shades[color]||color;
 return R(x-w/2,y+5,w,h,'#071622','opacity=".75"')+R(x-w/2,y,w,h,S.url(p+id),'stroke="#f3f8eb" stroke-opacity=".65" stroke-width="1.1"')+
 `<path d="M${x-w/2+11} ${y+5}H${x+w/2-11}" stroke="#fff" stroke-width="1.8" stroke-linecap="round" opacity=".62"/>`+
 (kind?label(x,y+12,kind,14,color==='wrong'?'#7a1830':'#244d56'): '')+
 digits(x,y+(numberLayout(v,w,max,!!kind).lines.length>1?h-8:(kind?h*.79:h*.67)),v,w,max,color==='wrong'?'#691c2c':'#173744',!!kind);
}
function board(p){
 let body=K.board(p)+solids(p);
 // Subtle inlaid rails and fasteners form a physical number-workbench, not a scale.
 body+=R(20,91,520,88,'#101f2e','stroke="#7fa1ac" stroke-opacity=".25"')+
 R(20,188,520,95,'#102433','stroke="#7199a7" stroke-opacity=".25"')+
 '<path d="M31 181H529M31 285H529" stroke="#b2d6da" stroke-opacity=".16" stroke-width="1"/>';
 for(const x of [26,534])for(const y of [15,286])body+=`<circle cx="${x}" cy="${y}" r="3.5" fill="#9eb9c4" stroke="#182e40" stroke-width="1"/>`;
 return body;
}
function originals(p,s){
 return card(p,initial.a,initial.y,initial.w,initial.h,s.a,'original',38)+
 label(280,initial.y+44,s.op,35,'#f2d98e')+
 card(p,initial.b,initial.y,initial.w,initial.h,s.b,'original',38);
}
const rail=(x1,x2)=>`<path d="M${x1} 86 Q${x1} 97 ${x2} 102" stroke="#e9c276" stroke-width="2.1" fill="none" stroke-dasharray="4 3" opacity=".9"/><path d="M${x2-5} 98l5 5 5-5" fill="none" stroke="#e9c276" stroke-width="2" stroke-linecap="round"/>`;
function rowParts(p,s,second=false){
 const n=second?s.near2:s.near, a=second?s.about2:s.about, y=second?secondY:row.y, suf=second?'2':'1', r=row.xs;
 return art('fA'+suf,has(n?.[0])?card(p,r[0],y,row.w,row.h,n[0],'friend',31):'')+
 art('fOp'+suf,label(189,y+39,s.op,28,'#f2d98e'))+
 art('fB'+suf,has(n?.[1])?card(p,r[1],y,row.w,row.h,n[1],'friend',31):'')+
 art('fEqual'+suf,label(368,y+39,'=',28,'#d9e9ef'))+
 art('fAnswer'+suf,has(a)?card(p,r[2],y,row.w,row.h,a,'approx',29,second?'≈':'≈'):'')+
 (second?'':art('zeroAnswer',has(a)?card(p,r[2],y,row.w,row.h,a,'exact',31,'='):''));
}
function mask(p,x,y,num){
 if(!val(num).endsWith('0'))return '';
 // Fixed monospaced textLength supplies the exact last glyph's coordinate.
 const lay=numberLayout(num,initial.w,38),f=lay.f,cw=f*.61,xx=x+lay.lines[lay.lines.length-1].length*cw/2-cw/2,yy=y+(lay.lines.length>1?initial.h-8:initial.h*.67);
 const width=Math.max(14,cw+2);
 return R(xx-width/2,yy-f*.82,width,f*.99,'#d39455','stroke="#8f603b" stroke-width="1.2"')+
 `<path d="M${xx-width*.35} ${yy-f*.64}q${width*.3} -5 ${width*.6} 0" fill="none" stroke="#ffe0b3" stroke-width="2" stroke-linecap="round"/>`+
 `<path d="M${xx} ${yy+4}v13q4 7 12 0l8-11q2-4-3-7l-7 6V${yy-f*.16}q-3-6-7 0z" fill="#eeb978" stroke="#9b6c43" stroke-width="1.4"/>`;
}
function shield(x,y){
 return `<path d="M${x} ${y-23}q16 9 25 8v19q0 15-25 25-25-10-25-25v-19q9 1 25-8z" fill="#73bfc4" stroke="#b4e7df" stroke-width="2"/><path d="M${x-10} ${y-2}l7 8 13-14" fill="none" stroke="#f6fff1" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`;
}
function picture(p,s,cover=false){
 let body=board(p)+originals(p,s);
 if(cover)return body;
 body+=art('railA',rail(initial.a,row.xs[0]))+art('railB',rail(initial.b,row.xs[1]));
 // Actual operand cards travel down toward the friendly values. The values are exchanged at docking.
 body+=art('flyA',card(p,row.xs[0],row.y,row.w,row.h,s.a,'original',30))+
 art('flyB',card(p,row.xs[1],row.y,row.w,row.h,s.b,'original',30));
 body+=rowParts(p,s)+rowParts(p,s,true);
 body+=art('way2',label(99,secondY-7,'≈',20,'#e8d18c')+label(279,secondY-7,'≈',20,'#e8d18c'));
 // Exact and estimate use different colors and different mathematical signs.
 body+=art('exact',has(s.exact)?card(p,row.xs[2],secondY,row.w,57,s.exact,'exact',29,'='):'');
 body+=art('limit',has(s.limit)?'<path d="M208 219H352M208 211v16M352 211v16" stroke="#f3c275" stroke-width="2" fill="none"/>'+
 label(280,210,'LIMIT',13,'#f2d98e')+digits(280,254,s.limit,138,26,'#f8e2aa'):'');
 body+=art('wrong',has(s.wrong)?card(p,113,secondY,152,row.h,s.wrong,'wrong',29):'');
 body+=art('cross',has(s.wrong)?'<path d="M50 240L161 240" stroke="#9b2932" stroke-width="3" stroke-linecap="round" opacity=".74"/><circle cx="184" cy="253" r="13" fill="#a52f35" stroke="#ffd1c7" stroke-width="1.8"/><path d="M178 247l12 12m0-12-12 12" stroke="#fff" stroke-width="3.2" stroke-linecap="round"/>':'');
 body+=art('shield',shield(310,233));
 body+=art('maskA',mask(p,initial.a,initial.y,s.a))+art('maskB',mask(p,initial.b,initial.y,s.b));
 return body;
}
const ids=['railA','railB','flyA','flyB','fA1','fOp1','fB1','fEqual1','fAnswer1','fA2','fOp2','fB2','fEqual2','fAnswer2','zeroAnswer','way2','exact','limit','wrong','cross','shield','maskA','maskB'];
const part=(L,id)=>S.find(L,P+id);
function put(L,id,on,tf='none'){
 const el=part(L,id);el.style.opacity=on?1:0;el.style.transform=tf;
}
const yes1=['railA','railB','fA1','fOp1','fB1','fEqual1','fAnswer1'];
const yes2=['fA2','fOp2','fB2','fEqual2','fAnswer2','way2'];
function reset(L,s,k){
 const yes=new Set;
 if(k!=='start'){
  if(k==='zeros'){['maskA','maskB','fA1','fOp1','fB1','fEqual1','zeroAnswer'].forEach(v=>yes.add(v))}
  else yes1.forEach(v=>yes.add(v));
  if(k==='checked'){if(has(s.exact))yes.add('exact');if(has(s.limit))yes.add('limit');if(has(s.wrong)){yes.add('wrong');yes.add('cross')}}
  if(k==='two')yes2.forEach(v=>yes.add(v));
  if(k==='stopped'&&has(s.wrong)){yes.add('wrong');yes.add('cross');yes.add('shield')}
 }
 ids.forEach(id=>put(L,id,yes.has(id)));
}
// WAAPI uses fill:backwards and the engine's cubic-bezier. Keep movements
// on their own key list, commit final transforms immediately at docking.
const B=(t,p,q)=>3*(1-t)*(1-t)*t*p+3*(1-t)*t*t*q+t*t*t;
function invEase(u){let a=0,b=1;for(let i=0;i<27;i++){const m=(a+b)/2;B(m,.4,.3)<u?a=m:b=m}return B((a+b)/2,0,1)}
const keyed=x=>x.map(([u,f])=>({...f,offset:u<=0?0:u>=1?1:invEase(u),easing:'ease-in-out'}));
const T=(x,y)=>`translate(${x}px,${y}px)`;
const specs={round:['start','joined',3600],check:['start','checked',5600],ways:['joined','two',4200],stop:['joined','stopped',3400],zeros:['start','zeros',3600]};
function plan(L,s,k){
 const M=[],C=[],seen=new Set;
 const cue=(t,id,on,tf='none')=>C.push([t,()=>put(L,id,on,tf)]);
 const anim=(id,fr,start,end)=>{if(seen.has(id))throw Error('Repeated movement '+id);seen.add(id);M.push(S.key(L,P+id,keyed(fr),start,end))};
 const appear=(id,from,to,dx=0,dy=10)=>{
  anim(id,[[0,{opacity:0,transform:T(dx,dy)}],[.16,{opacity:.7,transform:T(dx*.7,dy*.7)}],[1,{opacity:1,transform:'none'}]],from,to);cue(to,id,true)
 };
 const fly=(id,from,to,dx,dy,join)=>{
  anim(id,[[0,{opacity:0,transform:T(dx,dy)}],[.13,{opacity:1,transform:T(dx,dy)}],[.76,{opacity:1,transform:'none'}],[1,{opacity:0,transform:'none'}]],from,to);
  cue(to,id,false);appear(join,to-140,to+210,0,0);
 };
 function rounding(out){
  appear('railA',50,350,0,-5);appear('railB',650,950,0,-5);
  fly('flyA',200,1120,initial.a-row.xs[0],initial.y-row.y,'fA1');
  fly('flyB',810,1900,initial.b-row.xs[1],initial.y-row.y,'fB1');
  appear('fOp1',1900,2180,0,-8);
  appear('fEqual1',2250,2530,0,-8);
  if(has(s.about))appear('fAnswer1',2420,out,24,0);
 }
 if(k==='round')rounding(3350);
 if(k==='check'){
  rounding(3200);
  if(has(s.exact))appear('exact',3500,4920,0,-24);
  if(has(s.limit))appear('limit',4350,5120,0,7);
  if(has(s.wrong)){appear('wrong',4620,5190,-22,0);appear('cross',5200,5480,0,0)}
 }
 if(k==='ways'){
  appear('way2',150,500,0,-7);appear('fA2',500,1390,0,20);appear('fB2',1150,2180,0,20);
  appear('fOp2',2040,2380,0,-7);appear('fEqual2',2420,2750,0,-7);appear('fAnswer2',2700,3830,24,0);
 }
 if(k==='stop'&&has(s.wrong)){
  // Wrong card travels toward the estimate, meets the keeper and rebounds.
  // It ends well apart from the estimate, crossed out.
  appear('shield',800,1250,80,-30);
  anim('wrong',[[0,{opacity:0,transform:T(-31,0)}],[.12,{opacity:1,transform:T(-15,0)}],[.49,{opacity:1,transform:T(94,0)}],[.58,{opacity:1,transform:T(123,0)}],[.72,{opacity:1,transform:T(0,0)}],[1,{opacity:1,transform:T(0,0)}]],150,2900);
  cue(2900,'wrong',true);appear('cross',2940,3270,0,0);
 }
 if(k==='zeros'){
  // Masks are rendered only for a genuine trailing zero; the easy pair itself is supplied.
  if(val(s.a).endsWith('0'))appear('maskA',150,880,0,-24);
  if(val(s.b).endsWith('0'))appear('maskB',850,1540,0,-24);
  appear('fA1',1590,2100,0,-14);appear('fB1',1800,2330,0,-14);
  appear('fOp1',2080,2420,0,-6);appear('fEqual1',2380,2640,0,-7);appear('zeroAnswer',2640,3370,18,0);
 }
 return {moves:M,cues:C.sort((a,b)=>a[0]-b[0])};
}
let seq=0;
scene('estimate',{
 set:defaults,things:['a'],
 draw:(L,s)=>L.full(picture(P,s))+L.piece('a','<svg viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" fill="transparent"/></svg>',[initial.a,initial.y,initial.w,88],{tap:'The first number',also:'disabled'}),
 states:Object.fromEntries(['start','joined','checked','two','stopped','zeros'].map(k=>[k,(L,s)=>reset(L,s,k)])),
 moves:Object.fromEntries(Object.entries(specs).map(([k,[from,to,ms]])=>[k,{from,to,ms,play:(L,s)=>plan(L,s,k).moves,cues:(L,s)=>plan(L,s,k).cues}])),
 cover:s=>K.svg(picture(P+'cover-'+(++seq)+'-',s,true))
});
