// Split desert and Nile food chains on feeding levels from producer base to top carnivore, plus Wadi al-Hitan marine-to-desert fossil transformation.
const box=(v,b)=>pairKit.box(v,b,'aria-hidden="true"')
const lensTap=box('0 0 100 100','<circle cx="46" cy="46" r="26" fill="#fef3c7" fill-opacity=".25" stroke="#fbbf24" stroke-width="5"/><path d="M65 65l18 18" stroke="#fbbf24" stroke-width="6" stroke-linecap="round"/>')
function art(){
 return `<defs>
  <linearGradient id="ndDes" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#451a03"/><stop offset="100%" stop-color="#92400e"/></linearGradient>
  <linearGradient id="ndNil" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#082f49"/><stop offset="100%" stop-color="#0369a1"/></linearGradient>
 </defs>
 <g id="ndSplit">
  <rect width="280" height="300" fill="url(#ndDes)"/>
  <rect x="280" width="280" height="300" fill="url(#ndNil)"/>
  <path d="M280 0V300" stroke="#e2e8f0" stroke-width="2" stroke-dasharray="6 4"/>
  <g id="ndBase">
   <rect x="34" y="226" width="212" height="46" rx="12" fill="#14532d" stroke="#4ade80" stroke-width="2.5"/>
   <path d="M74 260l6-22 6 22 6-18 6 18M182 260c-8-14 0-24 10-16c10-8 18 2 10 16z" fill="#4ade80"/>
   <rect x="314" y="226" width="212" height="46" rx="12" fill="#064e3b" stroke="#34d399" stroke-width="2.5"/>
   <path d="M360 262c-6-14 4-24 8-12c4-14 14-4 8 12zM462 262v-22m10 22v-18" stroke="#34d399" stroke-width="3" fill="#34d399"/>
  </g>
  <g id="ndUpper" opacity="0">
   <rect x="54" y="160" width="172" height="42" rx="11" fill="#1e293b" stroke="#a3e635" stroke-width="2"/>
   <circle cx="140" cy="181" r="10" fill="#a3e635"/>
   <rect x="74" y="96" width="132" height="40" rx="11" fill="#1e293b" stroke="#fb923c" stroke-width="2"/>
   <circle cx="140" cy="116" r="10" fill="#fb923c"/>
   <rect x="94" y="34" width="92" height="38" rx="11" fill="#1e293b" stroke="#facc15" stroke-width="2.5"/>
   <polygon points="140,42 152,62 128,62" fill="#facc15"/>
   <path d="M140 224V204M140 158V138M140 94V74" stroke="#fde047" stroke-width="3.5"/>
   <rect x="334" y="160" width="172" height="42" rx="11" fill="#0f172a" stroke="#38bdf8" stroke-width="2"/>
   <ellipse cx="420" cy="181" rx="15" ry="8" fill="#38bdf8"/>
   <rect x="354" y="96" width="132" height="40" rx="11" fill="#0f172a" stroke="#60a5fa" stroke-width="2"/>
   <ellipse cx="420" cy="116" rx="18" ry="9" fill="#60a5fa"/>
   <rect x="374" y="34" width="92" height="38" rx="11" fill="#0f172a" stroke="#4ade80" stroke-width="2.5"/>
   <path d="M398 56h44l-8-10h-26z" fill="#4ade80"/>
   <path d="M420 224V204M420 158V138M420 94V74" stroke="#7dd3fc" stroke-width="3.5"/>
  </g>
 </g>
 <g id="ndFossil" opacity="0">
  <rect width="560" height="300" fill="#78350f"/>
  <path id="ndSeaLayer" d="M0 0H560V176Q410 192 280 176T0 180Z" fill="#0369a1"/>
  <path d="M0 176Q160 158 320 176T560 168V300H0Z" fill="#b45309"/>
  <g transform="translate(260 226)" stroke="#fef3c7" stroke-width="4" fill="none" stroke-linecap="round">
   <path d="M-110 0C-60-22 30-20 96 4l28-14M96 4l24 14"/>
   <ellipse cx="-116" cy="2" rx="22" ry="12" fill="#fef3c7" fill-opacity=".2"/>
   <path d="M-74-14v24M-48-16v26M-22-16v26M4-14v22M30-10v18"/>
  </g>
 </g>`
}
function apply(L,set,k){
 const fos=k==='ancientSea'||k==='desertFossil'
 L.one('#ndSplit').style.opacity=fos?0:1
 L.one('#ndBase').style.opacity=k==='bare'?0.4:1
 L.one('#ndUpper').style.opacity=k==='chains'?1:0
 L.one('#ndFossil').style.opacity=fos?1:0
 L.one('#ndSeaLayer').style.opacity=k==='ancientSea'?1:.18
 L.show('lens',1)
}
scene('nile-desert-chains',{
 set:{},
 things:['lens'],
 draw:L=>L.full(art())+L.piece('lens',lensTap,[496,52,96,96],{tap:'Time and habitat lens',also:'disabled'}),
 states:Object.fromEntries(['bare','producers','chains','ancientSea','desertFossil'].map(k=>[k,(L,set)=>apply(L,set,k)])),
 moves:{
  buildBase:{from:'bare',to:'producers',ms:1800,play:L=>[[L.one('#ndBase'),[{opacity:.4},{opacity:1}],0,1800]]},
  stackLevels:{from:'producers',to:'chains',ms:2400,play:L=>[[L.one('#ndUpper'),[{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'translateY(0)'}],0,2400]]},
  seaToDesert:{from:'ancientSea',to:'desertFossil',ms:2600,play:L=>[[L.one('#ndSeaLayer'),[{opacity:1},{opacity:.18}],0,2600]]}
 },
 cover:()=>box('0 0 560 300',art().replace('id="ndUpper" opacity="0"','id="ndUpper" opacity="1"'))
})
