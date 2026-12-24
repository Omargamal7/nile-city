// A puddle on a training pitch, and where its water goes. Lesson sc91 uses it (text S9-1; science book M93, M97).
// What it shows: water leaves the surface as vapor, bit by bit, and spreads until you can't see it. Sun and wind make it faster.
// Without sun it still dries, only more slowly: nothing stops, and nothing boils. The stopwatch shows how much time passed.
// Settings: sun (the sun can come out), wind (the flag and the grass show it). States: wet, smaller, dry.
const K=scienceKit,f=K.f
const P={x:290,y:222,rx:126,ry:36}                                     // The puddle, full.
const SIZE={wet:1,smaller:.56,dry:0}                                    // How much of it is left in each state.
const DOTS=44
const $=s=>document.querySelector('.S-puddle '+s),$$=s=>[...document.querySelectorAll('.S-puddle '+s)]
const persp=(xb,y)=>f(280+(xb-280)*(y-40)/260)                          // A line on the pitch that runs to the far end.

const defs=`<defs>${K.shadowDef('pdShade')}${K.cloudDef('pdCloud')}${K.sunDefs('pd')}${K.watchDefs('pdW')}
<linearGradient id="pdSkyGrey" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#93a7b8"/><stop offset="1" stop-color="#dbe3e8"/></linearGradient>
<linearGradient id="pdSkyBlue" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3d93e0"/><stop offset=".7" stop-color="#9fd0f5"/><stop offset="1" stop-color="#e6f5ff"/></linearGradient>
<linearGradient id="pdGrass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7aa864"/><stop offset=".4" stop-color="#5a9247"/><stop offset="1" stop-color="#2f6a2c"/></linearGradient>
<linearGradient id="pdTrees" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4d7a52"/><stop offset="1" stop-color="#2a4a34"/></linearGradient>
<radialGradient id="pdMud"><stop offset="0" stop-color="#7a5a3c"/><stop offset=".72" stop-color="#8a6a45" stop-opacity=".85"/><stop offset="1" stop-color="#8a6a45" stop-opacity="0"/></radialGradient>
<radialGradient id="pdDampG"><stop offset="0" stop-color="#3b2a1c"/><stop offset=".86" stop-color="#4a3523"/><stop offset="1" stop-color="#5a4029" stop-opacity="0"/></radialGradient>
<linearGradient id="pdWaterG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eef3f6"/><stop offset=".35" stop-color="#b3c3cf"/><stop offset="1" stop-color="#4d6476"/></linearGradient>
<linearGradient id="pdSheenG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d6efff"/><stop offset=".4" stop-color="#5fb2ee"/><stop offset="1" stop-color="#1f5f9c"/></linearGradient>
<radialGradient id="pdBall" cx=".36" cy=".3" r=".75"><stop offset="0" stop-color="#ffffff"/><stop offset=".6" stop-color="#e3e8ed"/><stop offset="1" stop-color="#8d99a5"/></radialGradient>
<linearGradient id="pdCone" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffb066"/><stop offset=".45" stop-color="#ff7a1a"/><stop offset="1" stop-color="#b9480a"/></linearGradient>
<clipPath id="pdClipW"><ellipse cx="${P.x}" cy="${P.y}" rx="${P.rx}" ry="${P.ry}"/></clipPath></defs>`

// The sky alone, so that the sun can stand in front of it and behind the trees.
const sky=`<rect width="560" height="130" fill="url(#pdSkyGrey)"/><rect class="pdBlue" width="560" height="130" fill="url(#pdSkyBlue)" opacity="0"/>
${K.cloud('pdCloud',110,46,.8,'',.9)}${K.cloud('pdCloud',300,30,.6,'',.75)}`
const sunPic=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 92 92" aria-hidden="true" style="overflow:visible"><g class="pdSun">${K.sun('pd',46,46,17)}</g></svg>`

// The ground: trees, a goal far away, the pitch with its stripes, a muddy patch, the ball and a cone. All of it stands still.
const stripes=[-420,-180,60,300,540,780,1020].map((xb,i)=>i%2?'':`<path d="M${persp(xb,118)} 118L${persp(xb+240,118)} 118L${xb+240} 300L${xb} 300Z" fill="#fff" opacity=".07"/>`).join('')
const ball=(x,y,r)=>`<g transform="translate(${x} ${y})"><circle r="${r}" fill="url(#pdBall)"/><g fill="#22303c"><path d="M0 -6.5L6.2 -2 3.8 5.3H-3.8L-6.2 -2Z" transform="scale(${f(r/21)})"/><path d="M-6.2 -2L-15 -6 -19 3 -14 11 -3.8 5.3" transform="scale(${f(r/21)})" opacity=".9"/><path d="M6.2 -2L15 -6 19 3 14 11 3.8 5.3" transform="scale(${f(r/21)})" opacity=".9"/><path d="M0 -6.5L0 -15 -8 -19 8 -19 0 -15" transform="scale(${f(r/21)})" opacity=".85"/></g><circle r="${r}" fill="none" stroke="#5d6a76" stroke-width="1.2" opacity=".6"/><ellipse cx="${f(-r*.35)}" cy="${f(-r*.45)}" rx="${f(r*.28)}" ry="${f(r*.16)}" fill="#fff" opacity=".8" transform="rotate(-30 ${f(-r*.35)} ${f(-r*.45)})"/></g>`
const cone=(x,y)=>`<g transform="translate(${x} ${y})"><rect x="-21" y="-6" width="42" height="9" rx="3" fill="#b9480a"/><rect x="-21" y="-8" width="42" height="5" rx="2.5" fill="#ff8a33"/><path d="M-3 -54L3 -54 15 -7H-15Z" fill="url(#pdCone)"/><path d="M-8.2 -30H8.2L10.6 -21H-10.6Z" fill="#f4f7fa"/><path d="M-1 -52 -10 -9" stroke="#fff" stroke-width="2" opacity=".45" stroke-linecap="round"/></g>`
const land=`<g fill="url(#pdTrees)">${[[-10,104,40],[40,96,34],[92,102,30],[150,92,38],[214,100,30],[262,94,36],[322,100,32],[372,92,38],[436,100,32],[488,94,36],[545,100,34]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}<rect x="-10" y="100" width="580" height="22"/></g>
<g stroke="#d7dde2" stroke-width="1" opacity=".5">${Array.from({length:29},(_,i)=>`<path d="M${i*20} 104V121"/>`).join('')}<path d="M0 104H560M0 112H560"/></g>
<g stroke="#f6f8fa" stroke-width="2.6" fill="none" stroke-linecap="round"><path d="M70 122V96H152V122"/><path d="M76 98 70 96M146 98 152 96" stroke-width="1.4"/></g><path d="M72 98H150V121H72Z" fill="#fff" opacity=".16"/>
<rect y="117" width="560" height="183" fill="url(#pdGrass)"/>${stripes}
<path d="M${persp(-60,118)} 118L-60 300" stroke="#f4f7f2" stroke-width="3" opacity=".7"/><path d="M0 118H560" stroke="#f4f7f2" stroke-width="1.5" opacity=".55"/>
<ellipse cx="${P.x}" cy="${P.y+4}" rx="${P.rx+52}" ry="${P.ry+20}" fill="url(#pdMud)"/>
${K.shadow('pdShade',134,258,30,8,.55)}${ball(126,236,21)}${K.shadow('pdShade',462,212,28,7,.5)}${cone(456,208)}
<path d="M520 214V128" stroke="#e9edf0" stroke-width="3.2" stroke-linecap="round"/><path d="M521.5 214V129" stroke="#8a96a1" stroke-width="1"/>${K.shadow('pdShade',528,216,14,4,.5)}`

// What changes: the cloud in front of the sun, the warm light, the puddle, the flag, the grass, the wind, the stopwatch.
const tuft=(x,s)=>`<g class="pdTuft" style="transform-box:fill-box;transform-origin:50% 100%"><g transform="translate(${x} 300) scale(${s})" fill="#2c6a2a">${[[-9,-26,-4],[-4,-36,0],[1,-30,5],[6,-40,9],[11,-24,12]].map(([a,h,b])=>`<path d="M${a} 0Q${a+1} ${h*.6} ${b} ${h}Q${b+1} ${h*.5} ${a+4} 0Z"/>`).join('')}<path d="M-3 0Q-1 -20 1 -32" stroke="#6fae55" stroke-width="1.4" fill="none"/></g></g>`
const gusts=[[30,150,150],[180,128,130],[330,170,160],[60,190,120],[380,140,110]].map(([x,y,w],i)=>`<path class="pdGust" d="M${x} ${y}q${f(w*.3)} -10 ${f(w*.6)} -2t${f(w*.4)} -4" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity="0"/>`).join('')
const dyn=`<g class="pdVeil">${K.cloud('pdCloud',462,76,.74)}</g><g class="pdGreyMore">${K.cloud('pdCloud',380,52,.55,'',.85)}</g>
<rect class="pdWarm" y="117" width="560" height="183" fill="#ffc041" opacity="0"/>
<ellipse class="pdDamp" cx="${P.x}" cy="${P.y}" rx="${P.rx+12}" ry="${P.ry+6}" fill="url(#pdDampG)" opacity=".92"/>
<g class="pdWater" style="transform-box:fill-box;transform-origin:50% 50%"><g clip-path="url(#pdClipW)">
 <ellipse cx="${P.x}" cy="${P.y}" rx="${P.rx}" ry="${P.ry}" fill="url(#pdWaterG)"/>
 <ellipse cx="${P.x}" cy="${P.y-P.ry-4}" rx="${P.rx+10}" ry="${P.ry*.55}" fill="#2f4c3a" opacity=".45"/><ellipse cx="${P.x}" cy="${P.y-P.ry-8}" rx="${P.rx+10}" ry="${P.ry*.5}" fill="#eef3f6" opacity=".5"/>
 <ellipse class="pdSheen" cx="${P.x}" cy="${P.y}" rx="${P.rx}" ry="${P.ry}" fill="url(#pdSheenG)" opacity="0"/>
 <path d="M${P.x-80} ${P.y-14}Q${P.x-20} ${P.y-24} ${P.x+50} ${P.y-18}" stroke="#fff" stroke-width="3" fill="none" opacity=".55" stroke-linecap="round"/>
 <ellipse cx="${P.x+40}" cy="${P.y+8}" rx="34" ry="8" fill="none" stroke="#fff" stroke-width="1" opacity=".3"/><ellipse cx="${P.x+40}" cy="${P.y+8}" rx="18" ry="4" fill="none" stroke="#fff" stroke-width="1" opacity=".35"/>
 <ellipse class="pdGlint" cx="${P.x+70}" cy="${P.y-16}" rx="16" ry="4" fill="#fff7cf" opacity="0"/>
</g><ellipse cx="${P.x}" cy="${P.y}" rx="${P.rx}" ry="${P.ry}" fill="none" stroke="#2a1d12" stroke-width="2" opacity=".55"/><path d="M${P.x-P.rx+14} ${P.y+12}Q${P.x} ${P.y+P.ry+5} ${P.x+P.rx-14} ${P.y+12}" stroke="#e8f1f6" stroke-width="1.6" fill="none" opacity=".45"/></g>
<g class="pdFlag" style="transform-box:view-box;transform-origin:520px 130px"><path d="M520 129Q534 125 552 133Q548 141 551 150Q536 145 520 151Z" fill="#f2c230"/><path d="M520 129Q534 125 552 133" stroke="#fff3b0" stroke-width="1.5" fill="none"/><path d="M528 133 532 148" stroke="#c99a13" stroke-width="1" opacity=".6"/></g>
${gusts}${[[18,1.1],[70,.8],[505,1.2],[548,.9],[240,.7],[395,.85]].map(([x,s])=>tuft(x,s)).join('')}
${K.watch('pdW',40,46,22)}`

const dotsHtml=()=>{const r=K.rand(91);return `<div class="pdDots" style="position:absolute;inset:0;pointer-events:none">${Array.from({length:DOTS},()=>K.dot('pdDot',P.x,P.y,8+r()*3)).join('')}</div>`}

// The picture in a state, without movement. Every piece is put in place.
function look(set,k){
 const size=SIZE[k],bright=k==='dry'&&set.sun
 K.set($('.pdCam'),{transform:'none'})
 K.set($('.pdWater'),{transform:`scale(${size||.02})`,opacity:size?1:0})
 K.set($('.pdDamp'),{opacity:k==='dry'?.3:.92})
 K.set($('.pdSun'),{opacity:bright?1:.5});K.set($('.pdVeil'),{transform:bright?'translate(140px,-6px)':'none',opacity:bright?0:1})
 K.set($('.pdGreyMore'),{opacity:set.sun?0:1});K.set($('.pdBlue'),{opacity:bright?1:0});K.set($('.pdWarm'),{opacity:bright?.12:0})
 K.set($('.pdSheen'),{opacity:bright?.55:0});K.set($('.pdGlint'),{opacity:bright?.9:0});K.set($('.pdRays'),{transform:'none'})
 K.set($('.pdFlag'),{transform:set.wind?'none':'rotate(76deg)'})
 K.set($$('.pdTuft'),{transform:set.wind?'skewX(-16deg)':'none'})
 K.set($$('.pdGust'),{opacity:set.wind?.45:0,transform:'none'})
 K.set($$('.pdDot'),{opacity:0,transform:'none'})
 K.set($('.pdWHand'),{transform:'none'})
}

// Water leaves the surface: dots from inside the water that is left at their moment, spread over the time given.
function vapor(set,{from,to,n,first=0,life,up,start,end,still=false}){
 const r=K.rand(7+n),dots=$$('.pdDot').slice(first,first+n),out=[]
 dots.forEach((el,i)=>{
  const t=start+(end-start)*i/Math.max(1,n-1),s=from+(to-from)*Math.min(1,(t-start)/(end-start||1))
  const a=r()*Math.PI*2,d=Math.sqrt(r())*Math.max(.12,s)*.85
  const side=set.wind&&!still?110+r()*70:(r()-.5)*70
  out.push(K.rise(el,t,life*(.85+r()*.3),up*(.8+r()*.4),side,{x:f(Math.cos(a)*d*P.rx),y:f(Math.sin(a)*d*P.ry)}))
 })
 return out
}
// The wind: the flag flutters, the grass sways and streaks of air run past, for as long as the movement lasts.
function wind(ms){
 if(!ms)return []
 const n=Math.max(4,Math.round(ms/380)),flag=[],tuft=[]
 for(let i=0;i<=n;i++){flag.push([ms*i/n,{transform:`rotate(${i%2?5:-4}deg) scaleX(${i%2?.92:1})`}]);tuft.push([ms*i/n,{transform:`skewX(${i%2?-22:-10}deg)`}])}
 const out=[K.track($('.pdFlag'),flag),...$$('.pdTuft').map(el=>K.track(el,tuft))]
 $$('.pdGust').forEach((el,i)=>{for(let t=i*260;t<ms-700;t+=1300)out.push([el,[{transform:'translateX(-60px)',opacity:0},{transform:'translateX(30px)',opacity:.7,offset:.4},{transform:'translateX(150px)',opacity:0}],t,t+900])})
 return out
}
// How much time passes, in turns of the stopwatch hand.
const turns=(el,n,start,end)=>K.steady(el,v=>({transform:`rotate(${K.f(v)}deg)`}),0,n*360,start,end,Math.max(12,n*12))

scene('puddle',{
 set:{sun:false,wind:false},
 things:['sun'],
 draw:(L,set)=>`<div class="pdCam">${K.layer('pdSky',defs+sky)}${L.piece('sun',sunPic,[486,10,92,92],{tap:'The sun',also:'disabled'})}${K.layer('pdLand',land)}${K.layer('pdDyn',dyn)}${dotsHtml()}</div>`,
 states:{wet:(L,set)=>look(set,'wet'),smaller:(L,set)=>look(set,'smaller'),dry:(L,set)=>look(set,'dry')},
 moves:{
  // The camera goes down close to the water. Dots leave its surface one after another, spread and fade. Then the camera goes back.
  rise:{from:'wet',to:'smaller',ms:6000,play:(L,set)=>[
   K.go($('.pdCam'),[{transform:'scale(1)'},{transform:'scale(1.8)',offset:.18},{transform:'scale(1.8)',offset:.8},{transform:'scale(1)'}],0,6000),
   K.go($('.pdWater'),[{transform:'scale(1)'},{transform:`scale(${SIZE.smaller})`}],700,5200),
   ...vapor(set,{from:1,to:SIZE.smaller,n:26,life:1900,up:85,start:1000,end:4600,still:true}),
   ...(set.wind?wind(6000):[]),turns($('.pdWHand'),1,0,6000)].filter(Boolean)},
  // Dried with the sun and wind that are set. The sun comes out first, if it is set.
  dry:{from:'wet',to:'dry',ms:6000,play:(L,set)=>{
   const lit=set.sun?900:0,speed=(set.sun?1:0)+(set.wind?1:0)
   return [
    ...(set.sun?[K.go($('.pdVeil'),[{transform:'none',opacity:1},{transform:'translate(140px,-6px)',opacity:0}],0,1100),K.go($('.pdSun'),[{opacity:.5},{opacity:1}],100,900),
     K.go($('.pdBlue'),[{opacity:0},{opacity:1}],200,1200),K.go($('.pdWarm'),[{opacity:0},{opacity:.12}],300,1400),K.go($('.pdSheen'),[{opacity:0},{opacity:.55}],300,1400),
     K.go($('.pdGlint'),[{opacity:0},{opacity:.9}],600,1400),K.go($('.pdRays'),[{transform:'rotate(0deg)'},{transform:'rotate(50deg)'}],0,6000)]:[]),
    K.go($('.pdWater'),[{transform:'scale(1)',opacity:1},{transform:'scale(.08)',opacity:1,offset:.94},{transform:'scale(.02)',opacity:0}],lit+200,5400),
    K.go($('.pdDamp'),[{opacity:.92},{opacity:.92,offset:.6},{opacity:.3}],lit,5800),
    ...vapor(set,{from:1,to:.05,n:18+speed*12,life:set.sun?1300:1700,up:set.sun?120:90,start:lit+300,end:5000}),
    ...(set.wind?wind(6000):[]),turns($('.pdWHand'),3-speed,0,6000)].filter(Boolean)}},
  // A cool day: no sun. Only a few dots leave, far apart, and the stopwatch goes round many times. It still dries.
  slow:{from:'wet',to:'dry',ms:9600,play:(L,set)=>[
   K.go($('.pdWater'),[{transform:'scale(1)',opacity:1,easing:'linear'},{transform:'scale(.08)',opacity:1,offset:.95},{transform:'scale(.02)',opacity:0}],300,9200),
   K.go($('.pdDamp'),[{opacity:.92},{opacity:.92,offset:.7},{opacity:.3}],0,9500),
   ...vapor(set,{from:1,to:.05,n:11,life:2400,up:70,start:500,end:8600,still:!set.wind}),
   ...(set.wind?wind(9600):[]),turns($('.pdWHand'),8,0,9600)].filter(Boolean)}
 },
 // For the home screen: the wet puddle on a sunny day, with a few drops of vapor rising.
 cover:set=>{const r=K.rand(5);return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 300" aria-hidden="true">${defs.replace(/id="pd/g,'id="pdc').replace(/url\(#pd/g,'url(#pdc')}${(sky+`<g transform="translate(440 10)">${K.sun('pd',46,46,17)}</g>`+land+dyn).replace(/url\(#pd/g,'url(#pdc').replace('class="pdVeil"','class="pdVeil" opacity="0"').replace('class="pdBlue" width="560" height="130" fill="url(#pdcSkyBlue)" opacity="0"','class="pdBlue" width="560" height="130" fill="url(#pdcSkyBlue)" opacity="1"').replace('class="pdSheen" cx','class="pdSheen" opacity=".5" cx').replace(/class="pdGreyMore"/,'class="pdGreyMore" opacity="0"')}${Array.from({length:9},(_,i)=>`<circle cx="${f(P.x-90+i*22+r()*10)}" cy="${f(P.y-30-r()*70)}" r="${f(3+r()*2)}" fill="#e9f6ff" stroke="#7fb9e6" stroke-width="1.2" opacity="${f(.9-i%3*.25)}"/>`).join('')}</svg>`}
})
