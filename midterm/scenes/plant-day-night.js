// Potted green plant inside a clear sample dome with independent photosynthesis and respiration gas arrows and qualitative O2 / CO2 bars.
const box=(v,b)=>pairKit.box(v,b,'aria-hidden="true"')
const skyBtn=box('0 0 100 100','<circle cx="38" cy="40" r="18" fill="#fde047"/><path d="M64 46a18 18 0 1 1-14 26 14 14 0 0 0 14-26z" fill="#cbd5e1"/>')
function stageSvg(set){
 const showBars=set.bars!=='hidden'
 return `<defs>
  <linearGradient id="pgDay" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#1d4ed8"/><stop offset="100%" stop-color="#38bdf8"/></linearGradient>
  <linearGradient id="pgNight" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#090d16"/><stop offset="100%" stop-color="#1e293b"/></linearGradient>
 </defs>
 <rect id="pgSkyDay" width="560" height="300" fill="url(#pgDay)"/>
 <g id="pgSkyNight" opacity="0"><rect width="560" height="300" fill="url(#pgNight)"/><circle cx="136" cy="44" r="2.2" fill="#fff"/><circle cx="212" cy="30" r="1.8" fill="#fff"/><circle cx="352" cy="48" r="2" fill="#fff"/></g>
 <rect y="248" width="560" height="52" fill="#1e293b"/>
 <g id="pgBag" opacity="${set.bag?1:0}">
  <path d="M156 242V92C156 50 344 50 344 92V242Z" fill="#e0f2fe" fill-opacity=".18" stroke="#bae6fd" stroke-width="2.5" stroke-dasharray="6 4"/>
 </g>
 <polygon points="216,196 284,196 272,248 228,248" fill="#b45309" stroke="#78350f" stroke-width="2"/>
 <rect x="210" y="186" width="80" height="14" rx="5" fill="#d97706"/>
 <path d="M250 186V116" stroke="#15803d" stroke-width="7" stroke-linecap="round"/>
 <path d="M250 160C214 146 196 118 216 106C236 102 248 130 250 152Z" fill="#22c55e" stroke="#14532d" stroke-width="2"/>
 <path d="M250 146C286 132 304 104 284 92C264 88 252 116 250 138Z" fill="#22c55e" stroke="#14532d" stroke-width="2"/>
 <path d="M250 124C230 98 238 74 252 72C266 74 270 98 250 124Z" fill="#4ade80" stroke="#14532d" stroke-width="2"/>
 <g id="pgPhoto" opacity="1">
  <path d="M124 108H198" stroke="#facc15" stroke-width="5" stroke-linecap="round"/><polygon points="196,100 212,108 196,116" fill="#facc15"/>
  <path d="M292 108H366" stroke="#34d399" stroke-width="5" stroke-linecap="round"/><polygon points="364,100 380,108 364,116" fill="#34d399"/>
  <rect x="92" y="88" width="44" height="22" rx="6" fill="#0f172a"/><text x="114" y="103" text-anchor="middle" fill="#fde047" font-family="system-ui,sans-serif" font-size="12" font-weight="800">CO₂</text>
  <rect x="384" y="88" width="38" height="22" rx="6" fill="#0f172a"/><text x="403" y="103" text-anchor="middle" fill="#6ee7b7" font-family="system-ui,sans-serif" font-size="12" font-weight="800">O₂</text>
 </g>
 <g id="pgResp" opacity="1">
  <path d="M124 172H198" stroke="#38bdf8" stroke-width="4" stroke-linecap="round"/><polygon points="196,165 210,172 196,179" fill="#38bdf8"/>
  <path d="M292 172H366" stroke="#fb923c" stroke-width="4" stroke-linecap="round"/><polygon points="364,165 378,172 364,179" fill="#fb923c"/>
  <rect x="94" y="180" width="38" height="22" rx="6" fill="#0f172a"/><text x="113" y="195" text-anchor="middle" fill="#7dd3fc" font-family="system-ui,sans-serif" font-size="12" font-weight="800">O₂</text>
  <rect x="382" y="180" width="44" height="22" rx="6" fill="#0f172a"/><text x="404" y="195" text-anchor="middle" fill="#fdba74" font-family="system-ui,sans-serif" font-size="12" font-weight="800">CO₂</text>
 </g>
 <g id="pgBars" opacity="${showBars?1:0}">
  <rect x="444" y="76" width="98" height="156" rx="12" fill="#0f172a" fill-opacity=".88" stroke="#475569" stroke-width="2"/>
  <rect x="462" y="104" width="22" height="94" rx="6" fill="#1e293b"/>
  <rect id="pgBarO2" x="462" y="142" width="22" height="56" rx="6" fill="#34d399"/>
  <rect x="502" y="104" width="22" height="94" rx="6" fill="#1e293b"/>
  <rect id="pgBarCO2" x="502" y="146" width="22" height="52" rx="6" fill="#fb923c"/>
  <text x="473" y="218" text-anchor="middle" fill="#6ee7b7" font-family="system-ui,sans-serif" font-size="12" font-weight="800">O₂</text>
  <text x="513" y="218" text-anchor="middle" fill="#fdba74" font-family="system-ui,sans-serif" font-size="12" font-weight="800">CO₂</text>
 </g>`
}
function setBar(el,h){el.setAttribute('y',String(198-h));el.setAttribute('height',String(h))}
function apply(L,set,k){
 const night=k==='night'||k==='wrongStop'
 L.one('#pgSkyNight').style.opacity=night?1:0
 L.one('#pgPhoto').style.opacity=night?.14:(k==='dayNet'||k==='bagAfter'?1:.88)
 L.one('#pgResp').style.opacity=k==='wrongStop'?.12:1
 L.one('#pgBag').style.opacity=(set.bag||k==='bagBefore'||k==='bagAfter'||k==='wrongCO2Up')?1:0
 L.one('#pgBars').style.opacity=(set.bars!=='hidden'||k==='bagBefore'||k==='bagAfter'||k==='wrongCO2Up')?1:0
 if(k==='bagAfter'){setBar(L.one('#pgBarO2'),80);setBar(L.one('#pgBarCO2'),28)}
 else if(k==='wrongCO2Up'){setBar(L.one('#pgBarO2'),38);setBar(L.one('#pgBarCO2'),78)}
 else if(k==='night'){setBar(L.one('#pgBarO2'),42);setBar(L.one('#pgBarCO2'),68)}
 else{setBar(L.one('#pgBarO2'),54);setBar(L.one('#pgBarCO2'),50)}
 L.show('sky',1)
}
scene('plant-day-night',{
 set:{bag:false,bars:'shown'},
 things:['sky'],
 draw:(L,set)=>L.full(stageSvg(set))+L.piece('sky',skyBtn,[56,52,96,96],{tap:'Day and night switch',also:'disabled'}),
 states:Object.fromEntries(['day','dayNet','night','bagBefore','bagAfter','wrongStop','wrongCO2Up'].map(k=>[k,(L,set)=>apply(L,set,k)])),
 moves:{
  dayFlow:{from:'day',to:'dayNet',ms:2200,play:L=>[[L.one('#pgPhoto'),[{transform:'translateX(-6px)'},{transform:'translateX(6px)',offset:.5},{transform:'translateX(0)'}],0,2200],[L.one('#pgResp'),[{opacity:.7},{opacity:1}],0,2200]]},
  toNight:{from:'dayNet',to:'night',ms:2400,play:L=>[[L.one('#pgSkyNight'),[{opacity:0},{opacity:1}],0,1600],[L.one('#pgPhoto'),[{opacity:1},{opacity:.14}],0,1600]]},
  bagSun:{from:'bagBefore',to:'bagAfter',ms:2600,play:L=>[[L.one('#pgPhoto'),[{opacity:.6},{opacity:1}],0,2600]]},
  oopsStop:{from:'day',to:'wrongStop',ms:900,play:()=>[]},
  oopsCO2:{from:'bagBefore',to:'wrongCO2Up',ms:900,play:()=>[]}
 },
 cover:set=>box('0 0 560 300',stageSvg(set))
})
