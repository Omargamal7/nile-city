// Two wet towels on washing lines in the shade, with a wall between two places. Lesson sc91 uses it (text S9-1; science book M93, M97).
// What it shows: the towel in the wind dries much faster. The one in still air dries too, only slowly, so it is still wet at the end.
// Before the answer both towels are equally wet: the picture only shows where the wind blows, never which towel wins.
// Settings: left and right, each 'wind' or 'still'. States: wet, dry.
const K=scienceKit,f=K.f
const LINE=86,TW=104,TH=118                                             // The height of the lines, and the size of a towel.
const SIDES={left:150,right:410}                                        // The middle of each towel.
const DOTS=40
const $=s=>document.querySelector('.S-towels '+s),$$=s=>[...document.querySelectorAll('.S-towels '+s)]
const windy=(set,side)=>set[side]==='wind'

const defs=`<defs>${K.shadowDef('twShade')}
<linearGradient id="twWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c9d3d8"/><stop offset="1" stop-color="#a7b4bb"/></linearGradient>
<linearGradient id="twFloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9aa5ab"/><stop offset="1" stop-color="#6f7c84"/></linearGradient>
<linearGradient id="twBrick" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b5654a"/><stop offset=".6" stop-color="#9c4f37"/><stop offset="1" stop-color="#7a3a28"/></linearGradient>
<linearGradient id="twSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8cc6ef"/><stop offset="1" stop-color="#dff1fb"/></linearGradient>
<linearGradient id="twDryG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffe9a0"/><stop offset=".5" stop-color="#ffd25a"/><stop offset="1" stop-color="#e9b23a"/></linearGradient>
<linearGradient id="twWetG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#a85f0e"/><stop offset=".5" stop-color="#8e4a06"/><stop offset="1" stop-color="#6c3504"/></linearGradient>
<linearGradient id="twAwning" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2d7f8c"/><stop offset="1" stop-color="#1d5c66"/></linearGradient>
<linearGradient id="twShadeTop" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d1b24" stop-opacity=".45"/><stop offset="1" stop-color="#0d1b24" stop-opacity="0"/></linearGradient></defs>`

// The place: a wall with an opening on each side, a brick pillar between them, a tiled floor and an awning that makes shade.
const back=`<rect width="560" height="236" fill="url(#twWall)"/>
${[[34,226],[334,526]].map(([a,b])=>`<path d="M${a+10} 236V70Q${(a+b)/2} 40 ${b-10} 70V236Z" fill="url(#twSky)"/><path d="M${a+10} 236V70Q${(a+b)/2} 40 ${b-10} 70V236" fill="none" stroke="#8d9aa1" stroke-width="5"/><path d="M${a+10} 200H${b-10}V236H${a+10}Z" fill="#6f8e5a" opacity=".55"/>`).join('')}
<path d="M0 236H560L620 300H-60Z" fill="url(#twFloor)"/>${Array.from({length:9},(_,i)=>`<path d="M${i*70} 236L${f((i*70-280)*1.5+280)} 300" stroke="#5d6970" stroke-width="1" opacity=".5"/>`).join('')}<path d="M0 258H560M0 280H560" stroke="#5d6970" stroke-width="1" opacity=".4"/>
<rect x="258" y="30" width="44" height="210" fill="url(#twBrick)"/>${Array.from({length:14},(_,i)=>`<path d="M258 ${44+i*14}H302${i%2?'M280 '+(44+i*14)+'V'+(58+i*14):'M270 '+(44+i*14)+'V'+(58+i*14)+'M292 '+(44+i*14)+'V'+(58+i*14)}" stroke="#f0d7c8" stroke-width="1" opacity=".45"/>`).join('')}
${K.shadow('twShade',280,242,40,7,.55)}<rect x="0" y="0" width="560" height="120" fill="url(#twShadeTop)"/>
<path d="M0 0H560V26H0Z" fill="url(#twAwning)"/>${Array.from({length:14},(_,i)=>`<path d="M${i*40} 26Q${i*40+20} 44 ${i*40+40} 26" fill="${i%2?'#e9f2f3':'#2d7f8c'}"/><rect x="${i*40}" y="0" width="20" height="26" fill="#e9f2f3" opacity="${i%2?0:.85}"/>`).join('')}
${[24,536].map(x=>`<rect x="${x-4}" y="60" width="8" height="182" rx="3" fill="#7f8b92"/><rect x="${x-2}" y="62" width="2" height="178" fill="#c5cdd2"/>${K.shadow('twShade',x,243,14,4,.5)}`).join('')}
<path d="M24 ${LINE}Q141 ${LINE+10} 258 ${LINE}M302 ${LINE}Q419 ${LINE+10} 536 ${LINE}" stroke="#f4f6f7" stroke-width="1.8" fill="none"/>`

// One towel: a dry layer, a wet layer over it that fades as it dries, drips, pegs, and a wet patch on the floor under it.
const towel=(side,x)=>{
 const L=x-TW/2,T=LINE+4,shape=`M${L} ${T}H${L+TW}V${T+TH-8}Q${L+TW} ${T+TH} ${L+TW-8} ${T+TH}H${L+8}Q${L} ${T+TH} ${L} ${T+TH-8}Z`
 return `<ellipse class="twPatch twPatch-${side}" cx="${x}" cy="262" rx="58" ry="10" fill="#4c5a62"/>
<g class="twTowel twTowel-${side}" style="transform-box:fill-box;transform-origin:50% 0%">
 <path d="${shape}" fill="url(#twDryG)"/>${[T+TH-32,T+TH-22].map(y=>`<rect x="${L}" y="${y}" width="${TW}" height="5" fill="#fff7e0"/>`).join('')}
 ${Array.from({length:8},(_,i)=>`<path d="M${L+8+i*12} ${T+8}V${T+TH-40}" stroke="#ffffff" stroke-width="2" opacity=".25"/>`).join('')}
 <g class="twWet twWet-${side}"><path d="${shape}" fill="url(#twWetG)" opacity=".86"/>${[T+TH-32,T+TH-22].map(y=>`<rect x="${L}" y="${y}" width="${TW}" height="5" fill="#d8b98c" opacity=".7"/>`).join('')}<path d="M${L+14} ${T+12}Q${L+20} ${T+60} ${L+12} ${T+TH-14}" stroke="#ffe6b8" stroke-width="3" fill="none" opacity=".35" stroke-linecap="round"/><path d="M${L+TW-26} ${T+20}Q${L+TW-20} ${T+50} ${L+TW-28} ${T+80}" stroke="#ffe6b8" stroke-width="2" fill="none" opacity=".25"/></g>
 <path d="M${L} ${T+TH-8}Q${L} ${T+TH} ${L+8} ${T+TH}H${L+TW-8}Q${L+TW} ${T+TH} ${L+TW} ${T+TH-8}" stroke="#5a2e05" stroke-width="1.6" fill="none" opacity=".35"/>
 <path d="M${L} ${T}H${L+TW}" stroke="#fff" stroke-width="3" opacity=".5"/>
 ${[L+16,L+TW-16].map(px=>`<rect x="${px-4}" y="${LINE-6}" width="8" height="18" rx="2" fill="#e8554e"/><rect x="${px-1}" y="${LINE-5}" width="2" height="16" fill="#ffb0a8"/>`).join('')}
 ${[L+22,x+4,L+TW-20].map((dx,i)=>`<path class="twDrip twDrip-${side}" d="M${dx} ${T+TH+1}q-3.4 5 0 7.6q3.4 -2.6 0 -7.6Z" fill="#c7ecff" stroke="#5aa6d6" stroke-width=".8" style="transform-box:fill-box;transform-origin:50% 0%"/>`).join('')}
</g>`}
// The wind on one side: streaks of air and a small plant that leans.
const plant=(side,x)=>`<g transform="translate(${x} 236)"><path d="M-14 0H14L11 22H-11Z" fill="#b5654a"/><rect x="-16" y="-4" width="32" height="7" rx="2" fill="#c97a5c"/>
<g class="twLeaves twLeaves-${side}" style="transform-box:fill-box;transform-origin:50% 100%">${[[-12,-34,-20],[-4,-46,-6],[4,-42,10],[12,-30,22]].map(([a,h,b])=>`<path d="M0 -3Q${a} ${h*.6} ${b} ${h}Q${(a+b)/2+4} ${h*.4} 2 -3Z" fill="#3f8c4a"/>`).join('')}</g></g>`
const gusts=side=>{const x0=SIDES[side]-112;return [[0,58,70],[120,50,60],[-6,140,40],[4,196,44],[60,226,90],[150,236,50]].map(([dx,y,w])=>`<path class="twGust twGust-${side}" d="M${x0+dx} ${y}q${f(w*.3)} -6 ${f(w*.55)} -1t${f(w*.45)} -2" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity="0"/>`).join('')}

function look(set,k){
 for(const side of ['left','right']){
  const w=windy(set,side)
  K.set($('.twWet-'+side),{opacity:k==='dry'?(w?0:.55):1});K.set($('.twPatch-'+side),{opacity:k==='dry'?(w?0:.3):.55})
  K.set($$('.twDrip-'+side),{opacity:k==='dry'&&w?0:1,transform:'none'})
  K.set($('.twTowel-'+side),{transform:w?'skewX(-13deg) rotate(-4deg) scaleX(.93)':'none'})
  K.set($('.twLeaves-'+side),{transform:w?'skewX(-18deg)':'none'})
  K.set($$('.twGust-'+side),{opacity:w?.5:0,transform:'none'})
 }
 K.set($$('.twDot'),{opacity:0,transform:'none'})
}
// Drops fall from the hem to the floor, one after another, as long as the towel is wet enough.
function drips(side,until){
 const out=[]
 $$('.twDrip-'+side).forEach((el,i)=>{for(let t=i*430;t<until;t+=1300)out.push([el,[{transform:'none',opacity:1},{transform:'translateY(1500%) scaleY(1.3)',opacity:1,offset:.9},{transform:'translateY(1560%) scale(1.6,.2)',opacity:0}],t,t+620])})
 return out
}

scene('towels',{
 set:{left:'wind',right:'still'},
 things:[],
 draw:(L,set)=>`${K.layer('twBack',defs+back)}${K.layer('twFront',Object.entries(SIDES).map(([s,x])=>towel(s,x)+gusts(s)).join('')+plant('left',214)+plant('right',474))}
  <div style="position:absolute;inset:0;pointer-events:none">${Array.from({length:DOTS},(_,i)=>K.dot('twDot',280,150,6+(i%3))).join('')}</div>`,
 states:{wet:(L,set)=>look(set,'wet'),dry:(L,set)=>look(set,'dry')},
 moves:{
  // The same time passes on both sides. The towel in the wind flaps, gives off a stream of vapor and turns light and dry.
  // The towel in still air gives off a little vapor and only gets a bit lighter. It still drips.
  dry:{from:'wet',to:'dry',ms:7000,play:(L,set)=>{
   const r=K.rand(12),out=[],dots=$$('.twDot');let k=0
   for(const [side,x] of Object.entries(SIDES)){
    const w=windy(set,side),n=w?24:8
    out.push(K.go($('.twWet-'+side),[{opacity:1},{opacity:w?0:.55}],500,w?5200:6600),K.go($('.twPatch-'+side),[{opacity:.55},{opacity:w?0:.3}],800,w?5600:6800))
    out.push(...drips(side,w?1800:6400))
    if(w){
     const flap=[],leaf=[];for(let i=0;i<=18;i++){flap.push([7000*i/18,{transform:`skewX(${i%2?-17:-9}deg) rotate(${i%2?-6:-2}deg) scaleX(${i%2?.9:.96})`}]);leaf.push([7000*i/18,{transform:`skewX(${i%2?-24:-12}deg)`}])}
     out.push(K.track($('.twTowel-'+side),flap),K.track($('.twLeaves-'+side),leaf))
     $$('.twGust-'+side).forEach((el,i)=>{for(let t=i*240;t<6400;t+=1200)out.push([el,[{transform:'translateX(-40px)',opacity:0},{transform:'translateX(20px)',opacity:.75,offset:.4},{transform:'translateX(110px)',opacity:0}],t,t+850])})
    }
    for(let j=0;j<n&&k<dots.length;j++,k++){
     const el=dots[k],t=500+(w?4600:6000)*j/n,dx=x-280+(r()-.5)*(TW-14),dy=(LINE+14+r()*(TH-30))-150
     out.push(K.rise(el,t,w?1300:2400,w?60:55,w?130+r()*50:(r()-.5)*24,{x:f(dx),y:f(dy),o:w?.95:.8}))
    }
   }
   K.set($$('.twDrip'),{opacity:0});for(const side of Object.keys(SIDES))if(!windy(set,side))K.set($$('.twDrip-'+side),{opacity:1})
   return out.filter(Boolean)}}
 },
 cover:set=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 300" aria-hidden="true">${(defs+back+Object.entries(SIDES).map(([s,x])=>towel(s,x)).join('')+plant('left',214)+plant('right',474)).replace(/id="tw/g,'id="twc').replace(/url\(#tw/g,'url(#twc')}</svg>`
})
