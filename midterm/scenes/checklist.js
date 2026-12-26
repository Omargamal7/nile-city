// A reusable clipboard: only the supplied words, with one purposeful check at a time.
;(()=>{
const P='checklist-',K=mathsKit,D={lines:['What do I know?']},esc=x=>String(x).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const R=(x,y,w,h,f,a='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="9" fill="${f}" ${a}/>`,G=(id,b)=>`<g data-cl="${id}" style="opacity:0;transform-origin:0 0;transform-box:view-box">${b}</g>`;
const path=(d,f,s='none',w=1)=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const text=(x,y,t,f=27,c='#293f47')=>`<text x="${x}" y="${y}" font-family="system-ui,sans-serif" font-size="${f}" font-weight="700" fill="${c}" stroke="none">${esc(t)}</text>`;
function lines(s){return (s.lines||[]).slice(0,5).map(String)}
function rows(s){let all=lines(s),n=Math.max(1,all.length),wrap=all.map(t=>{let a=[''];for(let w of t.split(/\s+/)){let i=a.length-1;if(a[i]&&(a[i].length+w.length+1)*.53*23>345)a.push(w);else a[i]+=(a[i]?' ':'')+w}return a}),total=wrap.reduce((a,v)=>a+v.length,0)||1,unit=(236-7*n)/total;let y=34;
 return wrap.map(arr=>{let h=7+unit*arr.length,f=Math.min(29,unit/1.43,345/(Math.max(...arr.map(v=>Math.max(1,v.length)))*.53)),r={h,y,f,arr,gap:unit};y+=h;return r})
}
function art(s){
 const n=lines(s).length;
 return K.board(P)+`<defs><linearGradient id="${P}paper" x2="0" y2="1"><stop stop-color="#fff8df"/><stop offset="1" stop-color="#e9d6ad"/></linearGradient><linearGradient id="${P}hand" x2="0" y2="1"><stop stop-color="#f4c99c"/><stop offset="1" stop-color="#bd8053"/></linearGradient></defs>`+
 R(45,19,470,270,'#102d39')+R(49,14,462,267,'#7d6244','stroke="#cba76c" stroke-width="3"')+R(63,24,434,248,`url(#${P}paper)`)+R(192,9,176,24,'#7f979a','stroke="#d6e1da" stroke-width="2"')+R(225,13,110,7,'#d4ded5')+
 lines(s).map((t,i)=>{let {h,y,f,arr,gap}=rows(s)[i],cy=y+h/2,base=R(77,y+2,406,h-4,'#f5e9cc','stroke="#d4bd92" stroke-width="1"')+R(91,cy-15,30,30,'#fff9e7','stroke="#60828a" stroke-width="2.6"')+arr.map((a,j)=>text(138,cy+(j-(arr.length-1)/2)*gap+f*.35,a,f)).join('');
 return base+G('glow'+i,R(77,y+2,406,h-4,'none','stroke="#47a290" stroke-width="3.2"')+R(91,cy-15,30,30,'#d6efdc','stroke="#378675" stroke-width="2.6"'))+G('tick'+i,`<path data-cl-path="${i}" d="M96 ${cy}l8 8 14 -17" fill="none" stroke="#216e60" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/>`)}).join('')+
 path('M41 210Q26 201 18 215L0 246V287H41Q64 283 75 261L73 226Q76 213 64 210Q53 208 48 220Z',`url(#${P}hand)`,'#8c624b',2)+path('M519 210Q534 201 542 215L560 246V287H519Q496 283 485 261L487 226Q484 213 496 210Q507 208 512 220Z',`url(#${P}hand)`,'#8c624b',2)
}
const clamp=t=>Math.min(1,Math.max(0,t)),E=t=>{t=clamp(t);return t*t*(3-2*t)},node=(L,id)=>L.one('[data-cl="'+id+'"]'),pth=(L,i)=>L.one('[data-cl-path="'+i+'"]');
function set(L,s,k){lines(s).forEach((_,i)=>{node(L,'glow'+i).style.opacity=k==='ticked'?'1':'0';node(L,'tick'+i).style.opacity=k==='ticked'?'1':'0';pth(L,i).style.strokeDashoffset=k==='ticked'?'0':'1'})}
function play(L,s){let n=Math.max(1,lines(s).length),d=3650/n,out=[],end=4200;
 // pairRoll interprets the fourth tuple entry as an absolute endpoint and
 // holds the first frame before playback. Every row therefore uses the whole
 // movement timeline, holding its revealed state until terminal state applies.
 const step=(el,key,a,b,start,finish)=>[el,[{[key]:a,offset:0},{[key]:a,offset:start/end},{[key]:b,offset:finish/end},{[key]:b,offset:1}],0,end];
 lines(s).forEach((_,i)=>{let start=150+i*d;out.push(step(node(L,'glow'+i),'opacity',0,1,start,start+d*.25));out.push(step(node(L,'tick'+i),'opacity',0,1,start+d*.21,start+d*.43));out.push(step(pth(L,i),'strokeDashoffset',1,0,start+d*.24,start+d*.76))});return out}
scene('checklist',{set:D,things:[],draw:(L,s)=>L.full(art(s)),states:{empty:(L,s)=>set(L,s,'empty'),ticked:(L,s)=>set(L,s,'ticked')},moves:{tick:{from:'empty',to:'ticked',ms:4200,play}},cover:s=>`<svg viewBox="0 0 560 300" aria-hidden="true">${art(s)}</svg>`});
})();
