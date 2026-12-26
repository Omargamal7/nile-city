// Place-value tiles slide in a fixed chart. Decimal strings are never converted to floats.
const PC=mathsKit, PP='place-chart-', PC_HEADS=['ten thousands','thousands','hundreds','tens','ones','tenths','hundredths','thousandths'];
const pcEsc=x=>String(x).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const pcLabel=(x,y,text,size=18,fill='#d8eaf0',extra='')=>PC.type(x,y,pcEsc(text),size,fill,extra+' stroke="none"');
const pcGroup=(n,body)=>PC.group(n,body,'style="opacity:0;transform-box:fill-box;transform-origin:center"');
const pcBox=(x,y,w,h,fill,stroke='#82b9cd',r=8)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="1.3"/>`;
const pcVal=(d,p)=>d==='0'?'0':p>=0?d+'0'.repeat(p):'0.'+'0'.repeat(-p-1)+d;
function pcLayout(s){
 const raw=String(s.n).trim().replace(/,/g,'');if(!/^\d+(\.\d*)?$/.test(raw))throw Error('place-chart needs a nonnegative decimal string');
 const [a,frac='']=raw.split('.'),whole=a.replace(/^0+(?=\d)/,'');
 const by=Math.trunc(Number(s.by));if(!Number.isFinite(by)||Math.abs(by)>3)throw Error('place-chart shift must be -3 to 3');
 const all=[...whole,...frac].map((d,i)=>({d,p:whole.length-1-i,i}));
 // A zero before the decimal point is a place holder, not a significant tile.
 let first=all.findIndex(t=>t.d!=='0');if(first<0)first=all.length;
 const tiles=all.slice(first),len=whole.length-1, min=-frac.length;
 const hi=Math.max(0,len,...tiles.map(t=>t.p+by)),lo=Math.min(0,min,min+by),places=Array.from({length:hi-lo+1},(_,i)=>hi-i);
 const gap=lo<0?18:12, step=Math.min(111,(502-gap)/places.length),span=places.length*step+(lo<0?gap:0),left=(560-span)/2;
 const x=p=>left+(hi-p+.5)*step+(p<0?gap:0),dot=x(0)+step/2+(lo<0?gap/2:7);
 const heads=Array.isArray(s.heads)?s.heads:PC_HEADS,head=p=>String(heads[4-p]??(p>=0?'1'+'0'.repeat(p):pcVal('1',p)));
 const current=k=>{const moved=tiles.map(t=>({...t,p:t.p+k}));let top=Math.max(0,...moved.map(t=>t.p)),bottom=Math.min(0,min+k,...moved.map(t=>t.p));const blanks=places.filter(p=>p<=top&&p>=bottom&&!moved.some(t=>t.p===p));return {moved,blanks}};
 return {raw,by,tiles,x,dot,step,places,hi,lo,head,current,dense:places.length>=7,sgn:Math.sign(by),n:Math.abs(by)};
}
function pcTitle(d,p){
 // On a wide chart the short unit remains inside its own column. The full
 // spoken place names are shown at readable size in the matching value cards.
 if(d.dense){const unit=p>=3?pcVal('1',p-3)+'k':pcVal('1',p);
  const fit=unit.length*13>d.step*.86?`textLength="${d.step*.86}" lengthAdjust="spacingAndGlyphs"`:'';
  return '<title>'+pcEsc(d.head(p))+'</title>'+pcLabel(d.x(p),49,unit,21,'#d0e8f0',fit+' data-fit="'+d.step*.86+'"');
 }
 const name=d.head(p).split(' '),lines=name.length>1?name:[name[0]],size=Math.min(19,d.step/(Math.max(...lines.map(w=>w.length))*0.57+1.0));
 return lines.map((w,i)=>pcLabel(d.x(p),name.length>1?37+i*18:47,w,size,'#b8dbe8')).join('');
}
function pcValText(d,n,p){
 const title=n+' '+d.head(p),numeric=pcVal(n,p);
 return {title,numeric};
}
// Dense cards are below the chart, not attached to moving tiles. One row of
// two cards fits each pair of digit values at phone-readable size.
function pcCard(i){const x=24+(i%2)*258,y=149+Math.floor(i/2)*31;return {x,y,w:254,h:29}}
const pcCardText=(x,y,text,size,align,fill,attr='')=>`<text ${attr} x="${x}" y="${y}" font-family="system-ui,sans-serif" font-size="${size}" font-weight="700" text-anchor="${align}" fill="${fill}" stroke="none">${pcEsc(text)}</text>`;
const pcDenseNameSize=(title,numeric)=>Math.min(21,(232-numeric.length*12)/(title.length*.58));
function pcDenseCard(i,title,numeric,attrs={}){
 const c=pcCard(i),size=pcDenseNameSize(title,numeric);
 return pcBox(c.x,c.y,c.w,c.h,'#17394a','#58909f',6)+
 pcCardText(c.x+8,c.y+21,title,size,'start','#bfe7e7',(attrs.name||'')+' data-fit="148"')+
 pcCardText(c.x+c.w-8,c.y+21,numeric,20,'end','#fcf4de',(attrs.value||'')+' data-fit="78"');
}
function pcArt(p,d,s,cover=false){
 const chip=(x,n,zero=false)=>PC.chip(p,x,d.dense?76:82,d.step-9,64,n,zero?'blue':'gold');
 const headers=d.places.map(q=>pcBox(d.x(q)-d.step*.46,22,d.step*.92,d.dense?127:181,'#142d40','#376076',9)+`<path d="M${d.x(q)-d.step*.45} 69h${d.step*.9}" stroke="#274759"/>`+pcGroup('head'+q,pcTitle(d,q))).join('');
 const initialBlanks=d.current(0).blanks,cardPlaces=[...d.tiles.map(t=>t.p),...initialBlanks].sort((a,b)=>b-a);
 const prompts=d.tiles.map(t=>{
  const x=d.x(t.p), a=pcValText(d,t.d,t.p), size=Math.min(19,d.step/(a.numeric.length*.66+1)), nameSize=Math.min(17,d.step/(a.title.length*.59+.7));
  if(d.dense)return pcGroup('digit'+t.i,chip(x,t.d))+
    pcGroup('value'+t.i,pcDenseCard(cardPlaces.indexOf(t.p),a.title,a.numeric,{name:'data-name="'+t.i+'"',value:'data-value="'+t.i+'"'}));
  return pcGroup('digit'+t.i,chip(x,t.d)+
    pcGroup('value'+t.i,pcBox(x-d.step*.43,154,d.step*.86,49,'#17394a','#58909f',7)+
     `<text data-value="${t.i}" x="${x}" y="199" font-family="system-ui,sans-serif" font-size="${size}" font-weight="750" text-anchor="middle" fill="#fcf4de" stroke="none">${a.numeric}</text>`+
     `<text data-name="${t.i}" x="${x}" y="172" font-family="system-ui,sans-serif" font-size="${nameSize}" font-weight="650" text-anchor="middle" fill="#bfe7e7" stroke="none">${pcEsc(a.title)}</text>`));
 }).join('');
 const zeros=d.places.map(q=>d.dense?pcGroup('zero'+q,chip(d.x(q),'0',true))+
    pcGroup('zero-value'+q,initialBlanks.includes(q)?pcDenseCard(cardPlaces.indexOf(q),'0 '+d.head(q),'0'):''):
    pcGroup('zero'+q,chip(d.x(q),'0',true)+pcGroup('zero-value'+q,pcBox(d.x(q)-d.step*.43,154,d.step*.86,49,'#17394a','#58909f',7)+pcLabel(d.x(q),172,'0 '+d.head(q),Math.min(17,d.step/((2+d.head(q).length)*.59+.7)),'#bfe7e7')+pcLabel(d.x(q),199,'0',19,'#fcf4de')))).join('');
 // Show before → after as a separate row only for the worth state, without shifting the point.
 const worth=d.tiles.map(t=>{
  const x=d.x(t.p+d.by),old=pcVal(t.d,t.p),now=pcVal(t.d,t.p+d.by);
  const sz=Math.min(17,d.step/(Math.max(old.length,now.length)*.66+1));
  if(d.dense){const c=pcCard(cardPlaces.indexOf(t.p));return pcGroup('history'+t.i,pcBox(c.x,c.y,c.w,c.h,'#193b43','#64bda9',6)+
    pcCardText(c.x+10,c.y+21,old,20,'start','#9bc8ce','data-fit="100"')+pcLabel(c.x+c.w/2,c.y+21,'→',19,'#c4e8d6')+pcCardText(c.x+c.w-10,c.y+21,now,20,'end','#b6ffd1','data-fit="100"'))}
  return pcGroup('history'+t.i,pcBox(x-d.step*.44,147,d.step*.88,60,'#193b43','#64bda9',7)+pcLabel(x,166,old,17,'#9bc8ce',`data-history-old="" data-fit="${d.step*.82}"`)+
    `<path data-history-arrow="" d="M${x} 174v6m-3 -3 3 3 3 -3" fill="none" stroke="#c4e8d6" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>`+pcLabel(x,201,now,17,'#b6ffd1',`data-history-new="" data-fit="${d.step*.82}"`));
 }).join('');
 const pointer=d.dense?pcGroup('count',pcBox(421,272,108,19,'#0e2636','#76bbcd',6)+
  `<text data-count x="475" y="286" font-family="system-ui,sans-serif" font-size="17" font-weight="800" text-anchor="middle" stroke="none" fill="#d5f5ff">0 / ${d.n}</text>`):pcGroup('count',pcBox(423,216,100,65,'#0e2636','#76bbcd',12)+
  pcLabel(473,234,d.by<0?'→':d.by>0?'←':'•',16,'#92c8d6')+`<text data-count x="473" y="258" font-family="system-ui,sans-serif" font-size="24" font-weight="800" text-anchor="middle" stroke="none" fill="#d5f5ff">0 / ${d.n}</text>`);
 const track=`<path d="M${d.dot} 24V${d.dense?149:203}" stroke="#ffd898" opacity=".79" stroke-width="2.4" stroke-dasharray="5 5"/><circle data-decimal="1" cx="${d.dot}" cy="136" r="5.2" fill="#ffe2a2" stroke="#9f6b26" stroke-width="1.5"/>`;
 const key=pcGroup('key-art',pcBox(218,219,124,65,'#0a1928','#243d4e',13)+pcBox(222,211,116,65,'#206384','#b9e7f3',13)+
  pcLabel(280,252,s.key,Math.min(29,100/(String(s.key).length*.6+.5)),'#ffffff'));
 return '<g stroke="none">'+PC.board(p)+headers+track+prompts+zeros+worth+pointer+key+'</g>';
}
// Each dense card has an independent name column and numeric column with
// a reserved gap. Measure the browser's actual glyph widths (including
// different system fonts), and only compress horizontally when necessary.
function pcFitText(e){
 if(!e||!e.hasAttribute('data-fit'))return;
 const max=Number(e.getAttribute('data-fit'));
 e.removeAttribute('textLength');e.removeAttribute('lengthAdjust');
 const measured=Math.max(e.getComputedTextLength(),e.getBBox().width);
 if(measured>max){e.setAttribute('textLength',max);e.setAttribute('lengthAdjust','spacingAndGlyphs')}
}
function pcFitGroup(L,id){const g=L.one('[data-art="'+id+'"]');if(g)g.querySelectorAll('text[data-fit]').forEach(pcFitText)}
// The sparse history arrow is vector art, not a font glyph whose ascenders
// and descenders can obscure numeric values. Fit it in the actual gap.
function pcFitHistory(L,id){
 const g=L.one('[data-art="'+id+'"]'),old=g?.querySelector('[data-history-old]'),now=g?.querySelector('[data-history-new]'),arrow=g?.querySelector('[data-history-arrow]');
 if(!old||!now||!arrow)return;
 pcFitText(old);pcFitText(now);
 const a=old.getBBox(),b=now.getBBox(),x=Number(old.getAttribute('x')),top=a.y+a.height+1.5,bottom=b.y-1.5;
 const y1=(top+bottom)/2-Math.min(4,Math.max(1,(bottom-top)/2)),y2=(top+bottom)/2+Math.min(4,Math.max(1,(bottom-top)/2)),arm=Math.min(3,(y2-y1)/2);
 arrow.setAttribute('d',`M${x} ${y1}V${y2}M${x-arm} ${y2-arm}L${x} ${y2}L${x+arm} ${y2-arm}`);
}
const pcSetOpacity=(L,id,n)=>PC.opacity(L,id,n);
const pcSetXY=(L,id,dx)=>PC.scale(L,id,`translate(${dx}px,0px)`);
function pcUpdateValues(L,d,t,k,visible){
 const text=L.one('[data-value="'+t.i+'"]'),name=L.one('[data-name="'+t.i+'"]'),v=pcValText(d,t.d,t.p+k);
 text.textContent=v.numeric;text.setAttribute('font-size',d.dense?20:Math.min(19,d.step/(v.numeric.length*.66+1)));
 name.textContent=v.title;name.setAttribute('font-size',d.dense?pcDenseNameSize(v.title,v.numeric):Math.min(17,d.step/(v.title.length*.59+.7)));
 if(d.dense){pcFitText(name);pcFitText(text)}
 pcSetOpacity(L,'value'+t.i,visible?1:0);
}
function pcState(L,s,state){
 const d=pcLayout(s),end=['moved','worth'].includes(state),k=end?d.by:0,named=state==='named',history=state==='worth';
 const showKey=!!s.key&&!['bare','named'].includes(state)&&!(d.dense&&history);
 let key=L.one('#key');key.style.visibility=showKey?'visible':'hidden';key.style.pointerEvents=showKey?'':'none';key.disabled=true;
 if(showKey)key.removeAttribute('aria-hidden');else key.setAttribute('aria-hidden','true');
 pcSetOpacity(L,'key-art',showKey?1:0);
 for(const q of d.places){pcSetOpacity(L,'head'+q,state==='bare'?0:1);pcSetOpacity(L,'zero'+q,d.current(k).blanks.includes(q)?1:0);pcSetOpacity(L,'zero-value'+q,named?1:0);if(d.dense){pcFitGroup(L,'head'+q);pcFitGroup(L,'zero-value'+q)}}
 for(const t of d.tiles){pcSetXY(L,'digit'+t.i,d.x(t.p+k)-d.x(t.p));pcSetOpacity(L,'digit'+t.i,1);pcUpdateValues(L,d,t,k,named);pcSetOpacity(L,'history'+t.i,history?1:0);d.dense?pcFitGroup(L,'history'+t.i):pcFitHistory(L,'history'+t.i)}
 pcSetOpacity(L,'count',s.count&&state!=='bare'?1:0);L.one('[data-count]').textContent=(end?d.n:0)+' / '+d.n;
}
// Invert the engine's outer cubic-bezier easing, so our offsets match real lesson time.
const pcEase=u=>{let a=0,b=1;const c=(t,p,q)=>3*(1-t)*(1-t)*t*p+3*(1-t)*t*t*q+t*t*t;for(let i=0;i<28;i++){const m=(a+b)/2;c(m,.4,.3)<u?a=m:b=m}return c((a+b)/2,0,1)};
const pcFrames=xs=>xs.map(([u,f])=>({...f,offset:u===0?0:u===1?1:pcEase(u),easing:'ease-in-out'}));
function pcNameMoves(L,s){
 const d=pcLayout(s),v=[];for(const [i,q] of d.places.entries()){const t=.08+i*.50/d.places.length;
  v.push(PC.key(L,'head'+q,pcFrames([[0,{opacity:0}],[t,{opacity:0}],[t+.14,{opacity:1}],[1,{opacity:1}]]),0,4200))}
 for(const [i,a] of d.tiles.entries()){const t=.25+i*.48/Math.max(1,d.tiles.length);
  v.push(PC.key(L,'value'+a.i,pcFrames([[0,{opacity:0}],[t,{opacity:0}],[t+.12,{opacity:1}],[1,{opacity:1}]]),0,4200))}
 for(const q of d.current(0).blanks)v.push(PC.key(L,'zero-value'+q,pcFrames([[0,{opacity:0}],[.3,{opacity:0}],[.45,{opacity:1}],[1,{opacity:1}]]),0,4200));
 return v;
}
function pcShiftPlan(L,s,worth){
 const d=pcLayout(s),ms=worth?4400:3200;const start=worth?.21:.11,finish=worth?.75:.87,span=(finish-start)/Math.max(1,d.n);
 const moves=[],cues=[],at=u=>u*ms;
 if(d.dense&&worth)moves.push(PC.key(L,'key-art',pcFrames([[0,{opacity:1}],[.035,{opacity:0}],[1,{opacity:0}]]),0,ms));const translate=(t,k)=>`translate(${d.x(t.p+k)-d.x(t.p)}px,0px)`;
 const landed=[];
 for(let j=1;j<=d.n;j++)landed.push(start+(j-1)*span+span*.72);
 const cuesForStep=(j,u)=>{const k=j*d.sgn;return [at(u),()=>{
   for(const q of d.places)pcSetOpacity(L,'zero'+q,d.current(k).blanks.includes(q)?1:0);
   for(const t of d.tiles)pcUpdateValues(L,d,t,k,worth);L.one('[data-count]').textContent=j+' / '+d.n;
 }]};
 for(const t of d.tiles){
  const f=[[0,{transform:translate(t,0)}]];
  for(let i=0;i<d.n;i++){f.push([start+i*span,{transform:translate(t,i*d.sgn)}],[landed[i],{transform:translate(t,(i+1)*d.sgn)}])}
  f.push([1,{transform:translate(t,d.by)}]);moves.push(PC.key(L,'digit'+t.i,pcFrames(f),0,ms));
  if(worth){moves.push(PC.key(L,'value'+t.i,pcFrames([[0,{opacity:0}],[.05,{opacity:0}],[.15,{opacity:1}],[.81,{opacity:1}],[.89,{opacity:0}],[1,{opacity:0}]]),0,ms));
   moves.push(PC.key(L,'history'+t.i,pcFrames([[0,{opacity:0}],[.83,{opacity:0}],[.91,{opacity:1}],[1,{opacity:1}]]),0,ms));}
 }
 // Each placeholder is removed before a tile can arrive, or appears only after the digits have landed.
 for(let i=0;i<d.n;i++){
  const old=d.current(i*d.sgn).blanks,newer=d.current((i+1)*d.sgn).blanks;
  cues.push([at(start+i*span),()=>{for(const q of old)if(!newer.includes(q))pcSetOpacity(L,'zero'+q,0)}]);
  cues.push(cuesForStep(i+1,landed[i]));
 }
 return {moves,cues:cues.sort((a,b)=>a[0]-b[0])};
}
function pcCover(s){
 const d=pcLayout(s),p=PP+'cover-',tile=d.tiles.map(t=>PC.chip(p,d.x(t.p),86,d.step-9,64,t.d,'gold')).join('')+d.current(0).blanks.map(q=>PC.chip(p,d.x(q),86,d.step-9,64,'0','blue')).join('');
 return PC.svg(PC.board(p)+d.places.map(q=>pcBox(d.x(q)-d.step*.46,22,d.step*.92,181,'#142d40','#376076',9)+pcTitle(d,q)).join('')+tile+`<path d="M${d.dot} 23V204" stroke="#ffd898" stroke-width="2" stroke-dasharray="4 5"/><circle cx="${d.dot}" cy="137" r="5" fill="#ffe2a2"/>`);
}
scene('place-chart',{
 set:{n:'6.5',by:1,count:false,key:'× 10',heads:PC_HEADS},things:['key'],
 draw:(L,s)=>L.full(pcArt(PP,pcLayout(s),s))+L.piece('key',PC.svg('<rect width="124" height="80" fill="none"/>','0 0 124 80'),[280,207,124,80],{tap:'The key',also:'disabled'}),
 states:Object.fromEntries(['bare','placed','named','moved','worth'].map(n=>[n,(L,s)=>pcState(L,s,n)])),
 moves:{name:{from:'bare',to:'named',ms:4200,play:pcNameMoves},step:{from:'placed',to:'moved',ms:3200,play:(L,s)=>pcShiftPlan(L,s,false).moves,cues:(L,s)=>pcShiftPlan(L,s,false).cues},worth:{from:'placed',to:'worth',ms:4400,play:(L,s)=>pcShiftPlan(L,s,true).moves,cues:(L,s)=>pcShiftPlan(L,s,true).cues}},
 cover:pcCover
});
