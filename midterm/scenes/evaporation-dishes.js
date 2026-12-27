// Two virtual evaporation dishes (no real heating): saltwater leaves solid crystals while carbonated sparkling water releases dissolved CO2 gas.
const box=(v,b)=>pairKit.box(v,'<g stroke="none">'+b+'</g>','aria-hidden="true"')
const airTap=box('0 0 100 100','<path d="M22 58h44a10 10 0 1 0-10-10M18 42h32a8 8 0 1 1-8 8M26 72h36" fill="none" stroke="#7dd3fc" stroke-width="5" stroke-linecap="round"/>')
function art(){
 return `<defs>
  <linearGradient id="edBg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#102336"/><stop offset="100%" stop-color="#1b3b54"/></linearGradient>
 </defs>
 <rect width="560" height="300" fill="url(#edBg)"/>
 <rect y="238" width="560" height="62" fill="#1e293b"/>
 <g transform="translate(164 0)">
  <path d="M-86 184L-68 232Q0 244 68 232L86 184Z" fill="#e0f2fe" fill-opacity=".18" stroke="#cbd5e1" stroke-width="3"/>
  <path id="edLiqA" style="transform-box:fill-box;transform-origin:center bottom" d="M-76 198Q0 206 76 198L64 230Q0 240-64 230Z" fill="#38bdf8" fill-opacity=".42"/>
  <g id="edVapA" opacity="0" stroke="#bae6fd" stroke-width="2.5" stroke-linecap="round" fill="none">
   <path d="M-32 174c-6-14 6-24 0-38"/><path d="M0 170c-6-14 6-24 0-38"/><path d="M32 174c-6-14 6-24 0-38"/>
  </g>
  <g id="edCrystals" style="transform-box:fill-box;transform-origin:center bottom" opacity="0" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1">
   <rect x="-42" y="220" width="10" height="10" transform="rotate(12 -37 225)"/><rect x="-20" y="222" width="11" height="11"/>
   <rect x="2" y="221" width="10" height="10" transform="rotate(-15 7 226)"/><rect x="24" y="222" width="10" height="10"/>
   <rect x="-8" y="216" width="9" height="9"/><rect x="14" y="217" width="9" height="9"/>
  </g>
 <text x="0" y="262" text-anchor="middle" fill="#e0f2fe" font-size="15" font-weight="800">Saltwater</text></g>
 <g transform="translate(396 0)">
  <path d="M-86 184L-68 232Q0 244 68 232L86 184Z" fill="#e0f2fe" fill-opacity=".18" stroke="#cbd5e1" stroke-width="3"/>
  <path id="edLiqB" style="transform-box:fill-box;transform-origin:center bottom" d="M-76 198Q0 206 76 198L64 230Q0 240-64 230Z" fill="#38bdf8" fill-opacity=".42"/>
  <g id="edGasB" fill="#e0f2fe" stroke="#7dd3fc" stroke-width="1.5">
   <circle cx="-28" cy="214" r="4.5"/><circle cx="-6" cy="208" r="5"/><circle cx="18" cy="216" r="4.5"/><circle cx="34" cy="206" r="4"/>
  </g>
  <g id="edGasOut" opacity="0" fill="#e0f2fe" stroke="#7dd3fc" stroke-width="1.5">
   <circle cx="-26" cy="148" r="5"/><circle cx="2" cy="132" r="5.5"/><circle cx="26" cy="144" r="5"/>
  </g><g id="edVapB" opacity="0" stroke="#bae6fd" stroke-width="2.5" stroke-linecap="round" fill="none"><path d="M-32 174c-6-14 6-24 0-38"/><path d="M0 170c-6-14 6-24 0-38"/><path d="M32 174c-6-14 6-24 0-38"/></g><text x="0" y="262" text-anchor="middle" fill="#e0f2fe" font-size="15" font-weight="800">Sparkling water</text>
 </g>`
}
function apply(L,set,k){
 const dryA=['saltDry','bothDry'].includes(k),dryB=k==='bothDry',escapeB=['gasEscaping','bothDry'].includes(k)
 L.one('#edLiqA').style.opacity=dryA?0:1
 L.one('#edVapA').style.opacity=k==='evaporating'||dryA?1:0
 L.one('#edCrystals').style.opacity=dryA?1:0
 L.one('#edLiqB').style.opacity=dryB?0:1
 L.one('#edGasB').style.opacity=dryB?0:1
 L.one('#edGasOut').style.opacity=escapeB?1:0;L.one('#edVapB').style.opacity=0
 L.show('air',1)
}
scene('evaporation-dishes',{
 set:{},
 things:['air'],
 draw:L=>L.full('<g stroke="none">'+art()+'</g>')+L.piece('air',airTap,[496,52,96,96],{tap:'Evaporation step',also:'disabled'}),
 states:Object.fromEntries(['full','evaporating','saltDry','gasEscaping','bothDry'].map(k=>[k,(L,set)=>apply(L,set,k)])),
 moves:{
  drySalt:{from:'full',to:'saltDry',ms:3300,play:L=>[[L.one('#edVapA'),[{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'translateY(-8px)',offset:.55},{opacity:.1,transform:'translateY(-15px)'}],0,3300],[L.one('#edLiqA'),[{opacity:1,transform:'scaleY(1)'},{opacity:.7,transform:'scaleY(.35)',offset:.6},{opacity:0,transform:'scaleY(.02)'}],300,3300],[L.one('#edCrystals'),[{opacity:0,transform:'scale(.1)'},{opacity:1,transform:'scale(1)'}],1700,3300]]},
  releaseGas:{from:'saltDry',to:'bothDry',ms:4200,play:L=>[[L.one('#edGasB'),[{opacity:1,transform:'translateY(0)'},{opacity:0,transform:'translateY(-44px)',offset:.4},{opacity:0,transform:'translateY(-44px)'}],0,4200],[L.one('#edGasOut'),[{opacity:0,transform:'translateY(34px)'},{opacity:1,transform:'translateY(-14px)',offset:.36},{opacity:1,transform:'translateY(-14px)'}],0,4200],[L.one('#edVapB'),[{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'translateY(-8px)',offset:.65},{opacity:0,transform:'translateY(-15px)'}],1750,4200],[L.one('#edLiqB'),[{opacity:1,transform:'scaleY(1)'},{opacity:.65,transform:'scaleY(.4)',offset:.6},{opacity:0,transform:'scaleY(.02)'}],1700,4200]]}
 },
 cover:()=>box('0 0 560 300',art().replace('id="edCrystals" opacity="0"','id="edCrystals" opacity="1"').replace('id="edGasOut" opacity="0"','id="edGasOut" opacity="1"'))
})
