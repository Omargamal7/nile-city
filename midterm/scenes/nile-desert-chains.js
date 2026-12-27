// Split desert and Nile food chains on feeding levels from producer base to top carnivore, plus Wadi al-Hitan marine-to-desert fossil transformation.
const box=(v,b)=>pairKit.box(v,'<g stroke="none">'+b+'</g>','aria-hidden="true"')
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
   <path d="M48 260l6-22 6 22 6-18 6 18M209 260c-8-14 0-24 10-16c10-8 18 2 10 16z" fill="#4ade80"/><text x="140" y="254" text-anchor="middle" fill="#dcfce7" font-size="15" font-weight="800">Shrubs / grasses</text>
   <rect x="314" y="226" width="212" height="46" rx="12" fill="#064e3b" stroke="#34d399" stroke-width="2.5"/>
   <path d="M328 262c-6-14 4-24 8-12c4-14 14-4 8 12zM508 262v-22m10 22v-18" stroke="#34d399" stroke-width="3" fill="#34d399"/><text x="420" y="254" text-anchor="middle" fill="#dcfce7" font-size="15" font-weight="800">Algae / plants</text>
  </g>
  <g id="ndUpper" opacity="0">
   <rect x="54" y="160" width="172" height="42" rx="11" fill="#1e293b" stroke="#a3e635" stroke-width="2"/>
   <text x="140" y="185" text-anchor="middle" fill="#d9f99d" font-size="15" font-weight="800">Grasshopper, jerboa</text>
   <rect x="74" y="96" width="132" height="40" rx="11" fill="#1e293b" stroke="#fb923c" stroke-width="2"/>
   <text x="140" y="120" text-anchor="middle" fill="#fed7aa" font-size="15" font-weight="800">Carnivores</text>
   <rect x="94" y="34" width="92" height="38" rx="11" fill="#1e293b" stroke="#facc15" stroke-width="2.5"/>
   <text x="140" y="50" text-anchor="middle" fill="#fef08a" font-size="15" font-weight="800">Fennec /</text><text x="140" y="63" text-anchor="middle" fill="#fef08a" font-size="13" font-weight="800">vulture</text>
   <path d="M140 224V204M135 210L140 204L145 210M140 158V138M135 144L140 138L145 144M140 94V74M135 80L140 74L145 80" stroke="#fde047" stroke-width="3.5" fill="none"/>
   <rect x="334" y="160" width="172" height="42" rx="11" fill="#0f172a" stroke="#38bdf8" stroke-width="2"/>
   <text x="420" y="185" text-anchor="middle" fill="#bae6fd" font-size="15" font-weight="800">Tilapia / shrimp</text>
   <rect x="354" y="96" width="132" height="40" rx="11" fill="#0f172a" stroke="#60a5fa" stroke-width="2"/>
   <text x="420" y="120" text-anchor="middle" fill="#bfdbfe" font-size="15" font-weight="800">Nile perch</text>
   <rect x="374" y="34" width="92" height="38" rx="11" fill="#0f172a" stroke="#4ade80" stroke-width="2.5"/>
   <text x="420" y="58" text-anchor="middle" fill="#bbf7d0" font-size="15" font-weight="800">Crocodile</text>
   <path d="M420 224V204M415 210L420 204L425 210M420 158V138M415 144L420 138L425 144M420 94V74M415 80L420 74L425 80" stroke="#7dd3fc" stroke-width="3.5" fill="none"/>
  </g>
 </g>
 <g id="ndFossil" opacity="0">
  <rect width="560" height="300" fill="#78350f"/>
  <path id="ndSeaLayer" d="M0 0H560V176Q410 192 280 176T0 180Z" fill="#0369a1"/>
  <path d="M0 176Q160 158 320 176T560 168V300H0Z" fill="#b45309"/><g id="ndEpoch" opacity="0"><text x="280" y="40" text-anchor="middle" fill="#fff" font-size="16" font-weight="800">Wadi al-Hitan · today</text><path d="M0 115Q140 92 280 115T560 108V173Q410 192 280 176T0 180Z" fill="#d69d53"/></g>
  <g transform="translate(260 226)" stroke="#fef3c7" stroke-width="4" fill="none" stroke-linecap="round">
   <path d="M-110 0C-60-22 30-20 96 4l28-14M96 4l24 14"/>
   <ellipse cx="-116" cy="2" rx="22" ry="12" fill="#fef3c7" fill-opacity=".2"/>
   <path d="M-74-14v24M-48-16v26M-22-16v26M4-14v22M30-10v18"/>
  </g><text id="ndTime" x="280" y="28" text-anchor="middle" fill="#fff" font-size="15" font-weight="800"></text>
 </g>`
}
function apply(L,set,k){
 const fos=k==='ancientSea'||k==='desertFossil'
 L.one('#ndSplit').style.opacity=fos?0:1
 L.one('#ndBase').style.opacity=k==='bare'?0.4:1
 L.one('#ndUpper').style.opacity=k==='chains'?1:0
 L.one('#ndFossil').style.opacity=fos?1:0
 L.one('#ndSeaLayer').style.opacity=k==='ancientSea'?1:0;L.one('#ndEpoch').style.opacity=k==='desertFossil'?1:0;L.one('#ndTime').textContent=k==='ancientSea'?'Ancient sea':''
 L.show('lens',1)
}
scene('nile-desert-chains',{
 set:{},
 things:['lens'],
 draw:L=>L.full('<g stroke="none">'+art()+'</g>')+L.piece('lens',lensTap,[496,52,96,96],{tap:'Time and habitat lens',also:'disabled'}),
 states:Object.fromEntries(['bare','producers','chains','ancientSea','desertFossil'].map(k=>[k,(L,set)=>apply(L,set,k)])),
 moves:{
  buildBase:{from:'bare',to:'producers',ms:1800,play:L=>[[L.one('#ndBase'),[{opacity:.4},{opacity:1}],0,1800]]},
  stackLevels:{from:'producers',to:'chains',ms:2400,play:L=>[[L.one('#ndUpper'),[{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'translateY(0)'}],0,2400]]},
  seaToDesert:{from:'ancientSea',to:'desertFossil',ms:3500,play:L=>[[L.one('#ndSeaLayer'),[{opacity:1},{opacity:0}],0,3500],[L.one('#ndEpoch'),[{opacity:0},{opacity:1}],1000,3500]]}
 },
 cover:()=>box('0 0 560 300',art().replace('id="ndUpper" opacity="0"','id="ndUpper" opacity="1"'))
})
