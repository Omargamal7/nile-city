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
   <path d="M48 260l6-22 6 22 6-18 6 18M209 260c-8-14 0-24 10-16c10-8 18 2 10 16z" fill="#4ade80"/><text id="ndDesProducer" x="140" y="254" text-anchor="middle" fill="#dcfce7" font-size="20" font-weight="800">Shrubs / grasses</text>
   <rect x="314" y="226" width="212" height="46" rx="12" fill="#064e3b" stroke="#34d399" stroke-width="2.5"/>
   <path d="M328 262c-6-14 4-24 8-12c4-14 14-4 8 12zM508 262v-22m10 22v-18" stroke="#34d399" stroke-width="3" fill="#34d399"/><text id="ndNileProducer" x="420" y="254" text-anchor="middle" fill="#dcfce7" font-size="20" font-weight="800">Algae / plants</text>
  </g>
  <g id="ndUpper" opacity="0">
   <rect x="54" y="160" width="172" height="42" rx="11" fill="#1e293b" stroke="#a3e635" stroke-width="2"/>
   <text x="140" y="185" text-anchor="middle" fill="#d9f99d" font-size="15" font-weight="800">Grasshopper, jerboa</text>
   <rect x="74" y="96" width="132" height="40" rx="11" fill="#1e293b" stroke="#fb923c" stroke-width="2"/>
   <text x="140" y="121" text-anchor="middle" fill="#fed7aa" font-size="20" font-weight="800">Carnivores</text>
   <rect x="94" y="34" width="92" height="38" rx="11" fill="#1e293b" stroke="#facc15" stroke-width="2.5"/>
   <text x="140" y="50" text-anchor="middle" fill="#fef08a" font-size="15" font-weight="800">Fennec /</text><text x="140" y="63" text-anchor="middle" fill="#fef08a" font-size="13" font-weight="800">vulture</text>
   <g transform="translate(22 183)" fill="#bef264" stroke="#365314" stroke-width="1.5"><ellipse rx="12" ry="6"/><path d="M-7 2l-10 13M6 3l12 11M-5-4l-9-11" fill="none" stroke="#d9f99d" stroke-width="2.5" stroke-linecap="round"/><circle cx="10" cy="-5" r="5"/></g>
   <g transform="translate(20 115)" fill="#fdba74" stroke="#78350f" stroke-width="1.5"><path d="M-13 8L-7-4L-7-15L2-7L11-15L11-4L17 8L2 15Z"/><circle cx="-3" cy="2" r="1.6" fill="#451a03"/><circle cx="8" cy="2" r="1.6" fill="#451a03"/></g>
   <g transform="translate(245 52)" fill="#fef08a" stroke="#a16207" stroke-width="1.5"><path d="M-20 0L-8-13L0-3L8-13L20 0L7 1L0 11L-7 1Z"/></g>
   <path d="M140 224V204M135 210L140 204L145 210M140 158V138M135 144L140 138L145 144M140 94V74M135 80L140 74L145 80" stroke="#fde047" stroke-width="3.5" fill="none"/>
   <rect x="334" y="160" width="172" height="42" rx="11" fill="#0f172a" stroke="#38bdf8" stroke-width="2"/>
   <text x="420" y="185" text-anchor="middle" fill="#bae6fd" font-size="15" font-weight="800">Tilapia / shrimp</text>
   <rect x="354" y="96" width="132" height="40" rx="11" fill="#0f172a" stroke="#60a5fa" stroke-width="2"/>
   <text x="420" y="122" text-anchor="middle" fill="#bfdbfe" font-size="20" font-weight="800">Nile perch</text>
   <rect x="374" y="34" width="92" height="38" rx="11" fill="#0f172a" stroke="#4ade80" stroke-width="2.5"/>
   <text x="420" y="58" text-anchor="middle" fill="#bbf7d0" font-size="15" font-weight="800">Crocodile</text>
   <g transform="translate(298 182)" fill="#7dd3fc" stroke="#075985" stroke-width="1.8"><ellipse rx="13" ry="7"/><path d="M12 0L23-8V8Z"/><circle cx="-7" cy="-2" r="1.7" fill="#0c4a6e"/></g>
   <g transform="translate(300 115)" fill="#93c5fd" stroke="#1e40af" stroke-width="1.8"><ellipse rx="13" ry="7"/><path d="M12 0L23-8V8Z"/><path d="M-6-5L0-13L7-5Z"/><circle cx="-8" cy="-2" r="1.7" fill="#172554"/></g>
   <g transform="translate(300 53)" fill="#6ee7b7" stroke="#064e3b" stroke-width="1.8"><path d="M-20 7Q-28-4-14-5L10-5L22 0L9 6L-13 7Z"/><path d="M-10 7l-4 8M4 7l2 8" fill="none" stroke="#6ee7b7" stroke-width="3"/><circle cx="10" cy="-3" r="2" fill="#052e16"/></g>
   <path d="M420 224V204M415 210L420 204L425 210M420 158V138M415 144L420 138L425 144M420 94V74M415 80L420 74L425 80" stroke="#7dd3fc" stroke-width="3.5" fill="none"/>
  </g>
 </g>
 <g id="ndFossil" opacity="0">
  <rect width="560" height="300" fill="#78350f"/>
  <path id="ndSeaLayer" d="M0 0H560V176Q410 192 280 176T0 180Z" fill="#0369a1"/>
  <path d="M0 176Q160 158 320 176T560 168V300H0Z" fill="#b45309"/><g id="ndEpoch" opacity="0"><text x="280" y="44" text-anchor="middle" fill="#fff" font-size="22" font-weight="800">Wadi al-Hitan · today</text><path d="M0 115Q140 92 280 115T560 108V173Q410 192 280 176T0 180Z" fill="#d69d53"/></g>
  <g transform="translate(260 226)" stroke="#fef3c7" stroke-width="4" fill="none" stroke-linecap="round">
   <path d="M-110 0C-60-22 30-20 96 4l28-14M96 4l24 14"/>
   <ellipse cx="-116" cy="2" rx="22" ry="12" fill="#fef3c7" fill-opacity=".2"/>
   <path d="M-74-14v24M-48-16v26M-22-16v26M4-14v22M30-10v18"/>
  </g><text id="ndTime" x="280" y="36" text-anchor="middle" fill="#fff" font-size="22" font-weight="800"></text>
 </g>`
}
function apply(L,set,k){
 const fos=k==='ancientSea'||k==='desertFossil'
 L.one('#ndSplit').style.opacity=fos?0:1
 L.one('#ndBase').style.opacity=1;L.one('#ndNileProducer').style.visibility=k==='producer_question'?'hidden':'visible'
 L.one('#ndUpper').style.opacity=k==='chains'?1:0
 L.one('#ndFossil').style.opacity=fos?1:0
 L.one('#ndSeaLayer').style.opacity=k==='ancientSea'?1:0;L.one('#ndEpoch').style.opacity=k==='desertFossil'?1:0;L.one('#ndTime').textContent=k==='ancientSea'?'Ancient sea':''
 L.show('lens',1)
}
scene('nile-desert-chains',{
 set:{},
 things:['lens'],
 draw:L=>L.full('<g stroke="none">'+art()+'</g>')+L.piece('lens',lensTap,[520,4,76,76],{tap:'Time and habitat lens',also:'disabled'}),
 labels:(L,set,k)=>L.one('.pkStage')?.clientWidth>=530?[]:k==='chains'?[['Shrubs / grasses','Grasshopper, jerboa','Carnivores','Fennec /','vulture'],['Algae / plants','Tilapia / shrimp','Nile perch','Crocodile']]:k==='producer_question'?['Shrubs / grasses']:['bare','producers'].includes(k)?['Shrubs / grasses','Algae / plants']:[],
 states:Object.fromEntries(['bare','producer_question','producers','chains','ancientSea','desertFossil'].map(k=>[k,(L,set)=>apply(L,set,k)])),
 moves:{
  buildBase:{from:'bare',to:'producers',ms:1800,play:L=>[[L.one('#ndBase'),[{transform:'translateY(7px)'},{transform:'translateY(0px)'}],0,1800]]},
  stackLevels:{from:'producers',to:'chains',ms:2400,play:L=>[[L.one('#ndUpper'),[{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'translateY(0)'}],0,2400]]},
  seaToDesert:{from:'ancientSea',to:'desertFossil',ms:3500,play:L=>[[L.one('#ndSeaLayer'),[{opacity:1},{opacity:0}],0,3500],[L.one('#ndEpoch'),[{opacity:0},{opacity:1}],1000,3500]]}
 },
 cover:()=>box('0 0 560 300',art().replace('id="ndUpper" opacity="0"','id="ndUpper" opacity="1"'))
})
