// Squares of 100 boxes: each box is one hundredth, a full square is one whole. Lesson ma07 uses it (text MA07, Go on 1 and 2).
// What it shows: a boxes fill in one colour, then b boxes in another. When a square is full, the boxes go on in a second square.
// The number under each square always matches its boxes. Settings: a and b, hundredths from 0 to 100 each. States: empty, full.
const M=mathsKit,f=M.f
const CELL=16.4,GAP=1.6,PAD=8,SIDE=10*CELL+9*GAP+2*PAD,TOP=12          // The size of a box, and of a whole square.
const $=s=>document.querySelector('.S-hundred-squares '+s),$$=s=>[...document.querySelectorAll('.S-hundred-squares '+s)]
let now=null

function layout(set){
 const a=Math.max(0,Math.min(100,Math.round(+set.a||0))),b=Math.max(0,Math.min(100,Math.round(+set.b||0))),n=a+b>100?2:1
 const gap=40,x0=f((560-n*SIDE-(n-1)*gap)/2),sq=i=>f(x0+i*(SIDE+gap))
 const step=Math.max(18,Math.min(45,3600/Math.max(1,a+b)))             // The time between two boxes: short when there are many.
 const t0=500,pause=450,when=g=>t0+g*step+(g>=a?pause:0)
 return {a,b,n,sq,step,when,ms:when(a+b)+700}
}
// Box g, counted along the rows: which square, and its place.
const cell=(o,g)=>{const s=Math.floor(g/100),c=g%100;return [s,f(o.sq(s)+PAD+(c%10)*(CELL+GAP)),f(TOP+PAD+Math.floor(c/10)*(CELL+GAP))]}
const shown=n=>n===100?'1':'0.'+String(n).padStart(2,'0')               // The number of a square: hundredths, or one whole.
const counts=(o,g)=>[Math.min(100,g),Math.max(0,g-100)]                 // How many boxes each square holds after g boxes.

const defs=`<defs><linearGradient id="hsBack" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fdf3df"/><stop offset="1" stop-color="#ecd9b6"/></linearGradient>
<linearGradient id="hsFrame" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9a7350"/><stop offset="1" stop-color="#5e4128"/></linearGradient>
<linearGradient id="hsWell" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9cdb8"/><stop offset="1" stop-color="#f3ebdc"/></linearGradient>
<linearGradient id="hsA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3fd1c0"/><stop offset="1" stop-color="#14968a"/></linearGradient>
<linearGradient id="hsB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffa45c"/><stop offset="1" stop-color="#e0661f"/></linearGradient></defs>`
// The two numbers, each beside a box of its colour.
const legend=o=>[[o.a,'A',58],[o.b,'B',502]].map(([n,k,x])=>`<g><rect x="${x-44}" y="266" width="88" height="28" rx="14" fill="#fffaf0" stroke="#d9c3a0" stroke-width="1.5"/><rect x="${x-36}" y="273" width="14" height="14" rx="3" fill="url(#hs${k})"/><text x="${x+10}" y="286.5" text-anchor="middle" font-family="${M.font}" font-weight="700" font-size="17" fill="#22303c">${shown(n)}</text></g>`).join('')
// A square: a wooden frame with 100 hollow wells, and a soft shadow under it. Its number stands under it.
const square=(o,i)=>{const x=o.sq(i)
 return `<ellipse cx="${f(x+SIDE/2)}" cy="${f(TOP+SIDE+8)}" rx="${f(SIDE*.52)}" ry="9" fill="#5a3d20" opacity=".22"/><rect class="hsFrame hsFrame${i}" x="${x}" y="${TOP+5}" width="${SIDE}" height="${SIDE}" rx="12" fill="#4a3220"/><rect x="${x}" y="${TOP}" width="${SIDE}" height="${SIDE}" rx="12" fill="url(#hsFrame)"/>
<rect class="hsShine hsShine${i}" x="${f(x-4)}" y="${TOP-4}" width="${SIDE+8}" height="${SIDE+8}" rx="15" fill="none" stroke="#ffd84d" stroke-width="5" opacity="0"/>
${Array.from({length:100},(_,c)=>`<rect x="${f(x+PAD+(c%10)*(CELL+GAP))}" y="${f(TOP+PAD+Math.floor(c/10)*(CELL+GAP))}" width="${CELL}" height="${CELL}" rx="3" fill="url(#hsWell)"/>`).join('')}
<path d="M${x+10} ${TOP+2.5}H${f(x+SIDE-10)}" stroke="#c9a37c" stroke-width="2" stroke-linecap="round"/>
<rect x="${f(x+SIDE/2-46)}" y="${f(TOP+SIDE+20)}" width="92" height="40" rx="12" fill="#22303c"/><text class="hsCount hsCount${i}" x="${f(x+SIDE/2)}" y="${f(TOP+SIDE+49)}" text-anchor="middle" font-family="${M.font}" font-weight="700" font-size="28" fill="#fff">0.00</text>`}
const box=(o,g)=>{const [,x,y]=cell(o,g),k=g<o.a?'A':'B'
 return `<g class="hsBox hsBox${g}" style="transform-box:fill-box;transform-origin:50% 100%"><rect x="${x}" y="${y}" width="${CELL}" height="${CELL}" rx="3" fill="url(#hs${k})"/><rect x="${f(+x+2)}" y="${f(+y+1.6)}" width="${f(CELL-4)}" height="4.2" rx="2" fill="#fff" opacity=".45"/><rect x="${x}" y="${f(+y+CELL-2.4)}" width="${CELL}" height="2.4" rx="1.2" fill="#000" opacity=".18"/></g>`}

function look(k){
 const o=now,g=k==='full'?o.a+o.b:0,c=counts(o,g)
 M.set($$('.hsBox'),{opacity:g?1:0,transform:'none'})
 for(let i=0;i<o.n;i++){const t=$('.hsCount'+i);if(t)t.textContent=shown(c[i]);M.set($('.hsShine'+i),{opacity:c[i]===100&&o.n>1?.9:0})}
}

scene('hundred-squares',{
 set:{a:13,b:23},
 things:[],
 draw:(L,set)=>{const o=now=layout(set)
  return M.layer('hsBackL',defs+'<rect width="560" height="300" fill="url(#hsBack)"/>'+Array.from({length:o.n},(_,i)=>square(o,i)).join('')+legend(o))
   +M.layer('hsBoxes',Array.from({length:o.a+o.b},(_,g)=>box(o,g)).join(''))},
 states:{empty:()=>look('empty'),full:()=>look('full')},
 moves:{
  // The boxes drop in one by one: first a in one colour, a short pause, then b in the other. A full square shines and the boxes go on.
  color:{from:'empty',to:'full',get ms(){return now?.ms||4000},
   play:()=>{const o=now;return [...$$('.hsBox').map((el,g)=>{const t=o.when(g)
     return M.track(el,[[0,{opacity:0,transform:'translateY(-18px) scale(1.25)'}],[t,{opacity:0,transform:'translateY(-18px) scale(1.25)'}],[t+90,{opacity:1,transform:'translateY(-6px) scale(1.1)'}],[t+200,{opacity:1,transform:'translateY(0px) scaleY(.88)'}],[t+290,{opacity:1,transform:'none'}],[Math.max(o.ms,t+300),{opacity:1,transform:'none'}]])}),
    ...(o.a+o.b>100?[M.track($('.hsShine0'),[[0,{opacity:0}],[o.when(99)+250,{opacity:0}],[o.when(99)+420,{opacity:1}],[o.ms,{opacity:.9}]])]:[])]},
   // The numbers under the squares count along with the boxes.
   cues:()=>{const o=now;return Array.from({length:o.a+o.b},(_,g)=>[o.when(g)+150,()=>{const c=counts(o,g+1);for(let i=0;i<o.n;i++){const t=$('.hsCount'+i);if(t)t.textContent=shown(c[i])}}])}}
 },
 cover:set=>{const o=layout(set);return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 300" aria-hidden="true">${(defs+'<rect width="560" height="300" fill="url(#hsBack)"/>'+Array.from({length:o.n},(_,i)=>square(o,i)).join('')+legend(o)+Array.from({length:o.a+o.b},(_,g)=>box(o,g)).join('')).replace(/id="hs/g,'id="hsc').replace(/url\(#hs/g,'url(#hsc').replace(/>0\.00</g,'>'+shown(o.a+o.b)+'<')}</svg>`}
})
