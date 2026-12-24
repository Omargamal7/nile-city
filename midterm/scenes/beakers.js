// Two glass beakers on a lab bench, one of them covered with plastic wrap. Lesson sc91 uses it (text S9-1; science book M93: two beakers,
// the same water, plastic wrap and a rubber band on one, compare after 2-3 days). The book's own picture is not copied.
// What it shows: days and nights pass and only the open beaker loses water. Under the wrap the vapor bumps against the lid and stays.
// Each beaker has a marker line where the water started, so less water is plain to see.
// Settings: count (1 or 2 beakers), lid (a sheet of plastic wrap lies beside them). States: open, covered, lower.
const K=scienceKit,f=K.f
const BOTTOM=236,TALL=128,RIM=BOTTOM-TALL,W=50                         // A beaker stands on its bottom; W is half its width.
const FULL=80,LOW=46                                                    // Water height at the start, and in an open beaker after the days.
const DOTS=40
const $=s=>document.querySelector('.S-beakers '+s),$$=s=>[...document.querySelectorAll('.S-beakers '+s)]
const places=set=>set.count==1?[262]:[190,350]                          // Where the beakers stand.
const covered=(set,i)=>!!set.lid&&i===places(set).length-1              // The wrap goes on the beaker nearest to it.

const defs=`<defs>${K.shadowDef('bkShade')}
<linearGradient id="bkWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f1e6d2"/><stop offset="1" stop-color="#d6c3a4"/></linearGradient>
<radialGradient id="bkLight" cx=".25" cy=".2" r=".8"><stop offset="0" stop-color="#fff8e6" stop-opacity=".75"/><stop offset="1" stop-color="#fff8e6" stop-opacity="0"/></radialGradient>
<linearGradient id="bkDay" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#58a8ec"/><stop offset="1" stop-color="#cfeaff"/></linearGradient>
<linearGradient id="bkNightG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1838"/><stop offset="1" stop-color="#28406e"/></linearGradient>
<linearGradient id="bkTop" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b98a5a"/><stop offset="1" stop-color="#8e5f36"/></linearGradient>
<linearGradient id="bkFront" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6e4526"/><stop offset="1" stop-color="#4a2c17"/></linearGradient>
<linearGradient id="bkWater" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd2f5" stop-opacity=".75"/><stop offset="1" stop-color="#2f86c8" stop-opacity=".85"/></linearGradient>
<linearGradient id="bkGlass" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffffff" stop-opacity=".5"/><stop offset=".12" stop-color="#ffffff" stop-opacity=".12"/><stop offset=".8" stop-color="#cfe6f2" stop-opacity=".08"/><stop offset="1" stop-color="#5d8aa5" stop-opacity=".35"/></linearGradient>
<radialGradient id="bkCaustic"><stop offset="0" stop-color="#bff0ff" stop-opacity=".8"/><stop offset="1" stop-color="#bff0ff" stop-opacity="0"/></radialGradient>
<linearGradient id="bkFilmG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff" stop-opacity=".75"/><stop offset=".5" stop-color="#e6f4ff" stop-opacity=".3"/><stop offset="1" stop-color="#ffffff" stop-opacity=".6"/></linearGradient></defs>`

// The room: a wall with a window, a calendar, and the wooden bench. The window shows day or night.
const room=`<rect width="560" height="210" fill="url(#bkWall)"/><rect width="560" height="210" fill="url(#bkLight)"/>
<rect x="22" y="16" width="150" height="104" rx="6" fill="#8b6a4a"/><rect x="30" y="24" width="134" height="88" fill="url(#bkDay)"/>
<g class="bkWinSun"><circle cx="70" cy="52" r="13" fill="#ffe27a"/><circle cx="70" cy="52" r="22" fill="#fff2b0" opacity=".35"/></g>
<g class="bkNight" opacity="0"><rect x="30" y="24" width="134" height="88" fill="url(#bkNightG)"/>${[[48,40],[90,34],[132,48],[150,30],[110,62],[60,74],[142,80]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.4" fill="#fff"/>`).join('')}<circle cx="122" cy="46" r="11" fill="#f3f0dc"/><circle cx="127" cy="42" r="10" fill="url(#bkNightG)"/></g>
<path d="M97 24V112M30 68H164" stroke="#8b6a4a" stroke-width="6"/><path d="M30 24H164V112" fill="none" stroke="#5e442d" stroke-width="2" opacity=".5"/><rect x="16" y="118" width="162" height="9" rx="3" fill="#a17b55"/><rect x="16" y="125" width="162" height="4" fill="#6d4f33" opacity=".6"/>
<g transform="translate(472 26)"><rect x="3" y="4" width="64" height="70" rx="5" fill="#000" opacity=".15"/><rect width="64" height="70" rx="5" fill="#fbfaf6"/><rect width="64" height="20" rx="5" fill="#d7263d"/><rect y="12" width="64" height="8" fill="#d7263d"/><circle cx="18" cy="2" r="3.5" fill="#55636f"/><circle cx="46" cy="2" r="3.5" fill="#55636f"/>
${[1,2,3].map(n=>`<text class="bkDay bkDay${n}" x="32" y="60" text-anchor="middle" font-family="Fredoka,system-ui,sans-serif" font-weight="700" font-size="34" fill="#22303c" opacity="${n===1?1:0}">${n}</text>`).join('')}</g>
<path d="M0 196H560V262H0Z" fill="url(#bkTop)"/>${Array.from({length:7},(_,i)=>`<path d="M0 ${203+i*9}Q140 ${200+i*9+(i%2?4:-3)} 280 ${203+i*9}T560 ${203+i*9}" stroke="#7a4f2c" stroke-width="1" fill="none" opacity=".3"/>`).join('')}
<path d="M0 196H560" stroke="#d8b085" stroke-width="2" opacity=".7"/><path d="M0 262H560V300H0Z" fill="url(#bkFront)"/><path d="M0 262H560" stroke="#e2bd92" stroke-width="2.5" opacity=".7"/>`

// One beaker, drawn in layers so the water can sink without redrawing the glass: the back of the glass, the water, the front of the glass.
const water=(x,i)=>`<g class="bkBody bkBody${i}" style="transform-box:fill-box;transform-origin:50% 100%"><rect x="${x-W+5}" y="${BOTTOM-6-FULL}" width="${2*W-10}" height="${FULL}" fill="url(#bkWater)"/><path d="M${x-W+5} ${BOTTOM-6}Q${x} ${BOTTOM+2} ${x+W-5} ${BOTTOM-6}V${BOTTOM-12}H${x-W+5}Z" fill="#2f86c8" opacity=".5"/></g>
<g class="bkTop bkTop${i}"><ellipse cx="${x}" cy="${BOTTOM-6-FULL}" rx="${W-5}" ry="7" fill="#c7ecff" opacity=".9"/><ellipse cx="${x-10}" cy="${BOTTOM-8-FULL}" rx="${W-22}" ry="2.6" fill="#fff" opacity=".7"/></g>`
const beaker=(x,i)=>`${K.shadow('bkShade',x+6,BOTTOM+2,W+16,9,.5)}<ellipse cx="${x+W+22}" cy="${BOTTOM+4}" rx="34" ry="8" fill="url(#bkCaustic)"/>
<path d="M${x-W} ${RIM}V${BOTTOM-8}Q${x-W} ${BOTTOM} ${x-W+10} ${BOTTOM}H${x+W-10}Q${x+W} ${BOTTOM} ${x+W} ${BOTTOM-8}V${RIM}" fill="#e8f4fb" opacity=".25"/>
<ellipse cx="${x}" cy="${RIM}" rx="${W}" ry="8" fill="#dff1fb" opacity=".25"/>${water(x,i)}
<path d="M${x-W} ${RIM}V${BOTTOM-8}Q${x-W} ${BOTTOM} ${x-W+10} ${BOTTOM}H${x+W-10}Q${x+W} ${BOTTOM} ${x+W} ${BOTTOM-8}V${RIM}" fill="url(#bkGlass)" stroke="#4f7890" stroke-width="1.6" stroke-opacity=".7"/>
<path d="M${x-W+2} ${RIM+3}Q${x-W-6} ${RIM+1} ${x-W-9} ${RIM-5}" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round" stroke-opacity=".9"/><path d="M${x-W+2} ${RIM+4}Q${x-W-6} ${RIM+2} ${x-W-9} ${RIM-4}" fill="none" stroke="#4f7890" stroke-width="1" stroke-opacity=".6"/>
<ellipse cx="${x}" cy="${RIM}" rx="${W}" ry="8" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-opacity=".9"/><ellipse cx="${x}" cy="${RIM}" rx="${W}" ry="8" fill="none" stroke="#4f7890" stroke-width="1" stroke-opacity=".6"/>
${[0,1,2,3,4,5].map(n=>`<path d="M${x+W-16} ${BOTTOM-20-n*16}H${x+W-(n%2?8:4)}" stroke="#ffffff" stroke-width="1.6" opacity=".85"/>`).join('')}
<path d="M${x-W+8} ${RIM+12}V${BOTTOM-14}" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".5"/><path d="M${x-W+17} ${RIM+16}V${RIM+70}" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".35"/>
<path d="M${x-W+3} ${BOTTOM-6-FULL}H${x+W-3}" stroke="#d7263d" stroke-width="3" stroke-dasharray="7 4" stroke-linecap="round"/>`
// The plastic wrap on the beaker: a film stretched over the rim, folds hanging down, a rubber band, and drops under it.
const film=x=>`<g class="bkFilm" style="transform-box:fill-box;transform-origin:50% 100%"><path d="M${x-W-5} ${RIM+2}Q${x-W-4} ${RIM-12} ${x} ${RIM-13}Q${x+W+4} ${RIM-12} ${x+W+5} ${RIM+2}L${x+W+7} ${RIM+16}Q${x+W-6} ${RIM+12} ${x+W-12} ${RIM+19}Q${x} ${RIM+10} ${x-W+12} ${RIM+19}Q${x-W+6} ${RIM+12} ${x-W-7} ${RIM+16}Z" fill="url(#bkFilmG)" stroke="#ffffff" stroke-width="1.4" stroke-opacity=".9"/>
<path d="M${x-W+6} ${RIM-6}Q${x-10} ${RIM-14} ${x+24} ${RIM-9}" stroke="#fff" stroke-width="2.6" fill="none" opacity=".9" stroke-linecap="round"/><path d="M${x+10} ${RIM+6}L${x+18} ${RIM+17}M${x-24} ${RIM+6}L${x-30} ${RIM+16}" stroke="#ffffff" stroke-width="1.2" opacity=".7"/>
<g class="bkDrops" style="transform-box:fill-box;transform-origin:50% 50%">${[[-30,7],[-14,9],[2,10],[18,9],[33,7],[-22,3],[10,4],[26,3]].map(([dx,dy],n)=>`<circle cx="${x+dx}" cy="${RIM+dy}" r="${n%3?2:2.6}" fill="#e9f7ff" stroke="#6aa9d6" stroke-width=".9"/>`).join('')}</g></g>
<path class="bkBand" d="M${x-W-3} ${RIM+5}Q${x} ${RIM+15} ${x+W+3} ${RIM+5}" fill="none" stroke="#c0432c" stroke-width="4.2" stroke-linecap="round" style="transform-box:fill-box;transform-origin:50% 50%"/>`
// The sheet that lies on the bench: what he taps.
const sheet=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-12 -14 120 80" aria-hidden="true" style="overflow:visible"><g class="bkSheet" style="transform-box:fill-box;transform-origin:50% 50%"><ellipse cx="50" cy="46" rx="44" ry="6" fill="#3a2414" opacity=".25"/>
<path d="M6 36L20 14 88 10 92 34 50 44Z" fill="url(#bkFilmG)" stroke="#ffffff" stroke-width="1.6"/><path d="M20 14 34 38M50 12 56 42M70 11 74 38" stroke="#ffffff" stroke-width="1.2" opacity=".75"/><path d="M14 30Q40 24 86 28" stroke="#fff" stroke-width="2.4" opacity=".8" fill="none" stroke-linecap="round"/>
<ellipse cx="78" cy="42" rx="11" ry="4" fill="none" stroke="#c0432c" stroke-width="2.8"/></g></svg>`

function look(set,k){
 places(set).forEach((x,i)=>{
  const low=k==='lower'&&!covered(set,i)
  K.set($('.bkBody'+i),{transform:low?`scaleY(${LOW/FULL})`:'none'});K.set($('.bkTop'+i),{transform:low?`translateY(${FULL-LOW}px)`:'none'})
 })
 const on=!!set.lid&&k!=='open'
 K.set($('.bkFilm'),{opacity:on?1:0,transform:'none'});K.set($('.bkBand'),{opacity:on?1:0,transform:'none'});K.set($('.bkDrops'),{opacity:on&&k==='lower'?1:0,transform:'none'})
 K.set($('#lid'),{visibility:set.lid?'visible':'hidden'});K.set($('.bkSheet'),{opacity:set.lid&&k==='open'?1:0,transform:'none'})
 K.set($('.bkNight'),{opacity:0});K.set($('.bkDark'),{opacity:0});K.set($('.bkWinSun'),{transform:'none'})
 $$('.bkDay').forEach((t,i)=>K.set(t,{opacity:i===(k==='lower'?2:0)?1:0}))
 K.set($('.bkCam'),{transform:'none',transformOrigin:`${f(places(set).slice(-1)[0]/5.6)}% ${f(RIM/3)}%`});K.set($$('.bkDot'),{opacity:0,transform:'none'})
}
// Days and nights pass: the window goes dark and light, the room with it, and the calendar turns its pages.
function days(ms,count=3){
 const out=[],day=ms/count,night=[[0,{opacity:0}]]
 for(let d=0;d<count;d++){
  const t=d*day
  night.push([t+day*.42,{opacity:0}],[t+day*.58,{opacity:1}],[t+day*.84,{opacity:1}],[t+day*.98,{opacity:0}])
  out.push([$('.bkWinSun'),[{transform:'translate(-20px,24px)'},{transform:'translate(40px,-10px)',offset:.5},{transform:'translate(90px,30px)'}],t,t+day*.5])
 }
 night.push([ms,{opacity:0}])
 out.push(K.track($('.bkNight'),night),K.track($('.bkDark'),night.map(([t,o])=>[t,{opacity:o.opacity*.42}])))
 // The calendar: page n shows while day n lasts.
 for(let n=1;n<=count;n++){
  const fr=[[0,{opacity:n===1?1:0}]]
  if(n>1)fr.push([(n-1)*day-60,{opacity:0}],[(n-1)*day+60,{opacity:1}])
  if(n<count)fr.push([n*day-60,{opacity:1}],[n*day+60,{opacity:0}])
  fr.push([ms,{opacity:n===count?1:0}]);out.push(K.track($('.bkDay'+n),fr))
 }
 return out
}
// Vapor from the water that is there at its moment: in an open beaker it rises out and fades; under the wrap it bumps and stays.
function steam(set,{start,end,each,stay,only}){
 const r=K.rand(33),dots=$$('.bkDot'),out=[];let k=0
 places(set).forEach((x,i)=>{
  if(only!==undefined&&i!==only)return
  const lid=covered(set,i),n=each(lid)
  for(let j=0;j<n&&k<dots.length;j++,k++){
   const el=dots[k],t=start+(end-start)*(j+r()*.6)/n,low=!lid&&!stay?(t-start)/(end-start)*(FULL-LOW):0
   const dx=x-280+(r()-.5)*(2*W-24),top=BOTTOM-6-FULL+low
   el.style.left=f((280-el.dataset.d/2)/5.6)+'%';el.style.top=f((BOTTOM-6-FULL-el.dataset.d/2)/3)+'%'
   out.push(lid?K.bump(el,t,1700,top-RIM-4,(r()-.5)*20,{x:f(dx),y:f(low)}):K.rise(el,t,1800,70+r()*40,(r()-.5)*40,{x:f(dx),y:f(low)}))
  }
 })
 return out
}

scene('beakers',{
 set:{count:2,lid:true},
 things:['lid'],
 draw:(L,set)=>{const xs=places(set),last=xs[xs.length-1]
  return `<div class="bkCam">${K.layer('bkRoom',defs+room)}${K.layer('bkGlassL',xs.map(beaker).join(''))}${L.piece('lid',sheet,[480,200,120,80],{tap:'The plastic wrap',also:'disabled'})}
  ${K.layer('bkDyn',film(last)+'<rect class="bkDark" width="560" height="300" fill="#0b1630" opacity="0"/>')}
  <div style="position:absolute;inset:0;pointer-events:none">${Array.from({length:DOTS},(_,i)=>K.dot('bkDot',280,BOTTOM-6-FULL,5.5+(i%3))).join('')}</div></div>`},
 states:{open:(L,set)=>look(set,'open'),covered:(L,set)=>look(set,'covered'),lower:(L,set)=>look(set,'lower')},
 moves:{
  // The sheet lifts off the bench, flies over and lands on the beaker with a little bounce. The rubber band snaps round it.
  cover:{from:'open',to:'covered',ms:2800,play:(L,set)=>{
   if(!set.lid)return []
   const xs=places(set),x=xs[xs.length-1],dx=(x-480)/120*100,dy=(RIM-8-240)/80*100
   return [
    K.go($('.bkSheet'),[{transform:'none',opacity:1},{transform:`translate(${f(dx*.35)}%,-150%) rotate(-14deg) scale(1.05)`,opacity:1,offset:.4},{transform:`translate(${f(dx)}%,${f(dy-40)}%) rotate(4deg) scale(1.15,.9)`,opacity:1,offset:.8},{transform:`translate(${f(dx)}%,${f(dy)}%) scale(1.2,.7)`,opacity:0}],0,1500),
    K.go($('.bkFilm'),[{opacity:0,transform:'scaleY(1.3)'},{opacity:1,transform:'scaleY(.78)',offset:.35},{opacity:1,transform:'scaleY(1.08)',offset:.7},{opacity:1,transform:'none'}],1350,2100),
    K.go($('.bkBand'),[{opacity:0,transform:'scale(1.35)'},{opacity:1,transform:'scale(.95)',offset:.6},{opacity:1,transform:'none'}],2050,2500),
    K.go($('.bkCam'),[{transform:'none'},{transform:'scale(1.06)',offset:.5},{transform:'none'}],600,2800)].filter(Boolean)}},
  // Two or three days pass. Only the open beaker sinks below its line; under the wrap the drops stay inside.
  days:{from:'covered',to:'lower',ms:8000,play:(L,set)=>[
   ...days(8000),
   ...places(set).flatMap((x,i)=>covered(set,i)?[K.go($('.bkDrops'),[{opacity:0},{opacity:1}],2000,6000)]:[
    K.go($('.bkBody'+i),[{transform:'none'},{transform:`scaleY(${LOW/FULL})`}],300,7600),K.go($('.bkTop'+i),[{transform:'none'},{transform:`translateY(${FULL-LOW}px)`}],300,7600)]),
   ...steam(set,{start:300,end:7000,each:lid=>lid?8:14})].filter(Boolean)},
  // The camera goes close to the covered beaker: the dots rise, bump against the wrap and stay inside. Without a wrap they get out.
  trapped:{from:'lower',to:'lower',ms:6000,play:(L,set)=>{
   const xs=places(set),x=xs[xs.length-1]
   $('.bkCam').style.transformOrigin=`${f(x/5.6)}% ${f((RIM+44)/3)}%`
   return [K.go($('.bkCam'),[{transform:'none'},{transform:'scale(1.75)',offset:.15},{transform:'scale(1.75)',offset:.82},{transform:'none'}],0,6000),
    ...(set.lid?[K.go($('.bkDrops'),[{transform:'scale(1)'},{transform:'scale(1.25)'}],1500,5000)]:[]),
    ...steam(set,{start:900,end:4600,each:()=>16,stay:true,only:xs.length-1})].filter(Boolean)}}
 },
 cover:set=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 300" aria-hidden="true">${(defs+room+places(set).map(beaker).join('')+film(places(set).slice(-1)[0])).replace(/id="bk/g,'id="bkc').replace(/url\(#bk/g,'url(#bkc').replace('class="bkDrops"','class="bkDrops" opacity="0"')}</svg>`
})
