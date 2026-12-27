// Clear bag around a leafy plant compared with a leafless stem, tracing liquid water into vapour through stomata and droplets on the bag.
const box=(v,b)=>pairKit.box(v,b,'aria-hidden="true"')
const bagTap=box('0 0 100 100','<rect x="20" y="14" width="60" height="72" rx="14" fill="#bae6fd" fill-opacity=".45" stroke="#38bdf8" stroke-width="4"/><circle cx="38" cy="40" r="4" fill="#e0f2fe"/><circle cx="60" cy="54" r="5" fill="#e0f2fe"/>')
function art(set){
 const two=set.compare!==false
 return `<defs>
  <linearGradient id="lbSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#0f2942"/><stop offset="100%" stop-color="#1e4e68"/></linearGradient>
 </defs>
 <rect width="560" height="300" fill="url(#lbSky)"/>
 <circle cx="508" cy="46" r="24" fill="#fde047" opacity=".9"/>
 <rect y="248" width="560" height="52" fill="#1e293b"/>
 <g transform="translate(${two?155:230} 0)">
  <polygon points="-36,198 36,198 26,248 -26,248" fill="#b45309" stroke="#78350f" stroke-width="2"/>
  <path d="M0 198V96" stroke="#16a34a" stroke-width="7" stroke-linecap="round"/>
  <path id="lbLiquid" d="M0 210V110" stroke="#38bdf8" stroke-width="3.5" stroke-dasharray="5 5" opacity="0"/>
  <path d="M0 164C-38 150-54 122-32 110C-14 106-2 134 0 156Z" fill="#22c55e" stroke="#14532d" stroke-width="2"/>
  <path d="M0 148C38 134 54 106 32 94C14 90 2 118 0 140Z" fill="#22c55e" stroke="#14532d" stroke-width="2"/>
  <path d="M0 118C-22 94-14 70 0 68C14 70 22 94 0 118Z" fill="#4ade80" stroke="#14532d" stroke-width="2"/>
  <path d="M-74 192V84C-74 42 74 42 74 84V192Q0 202-74 192Z" fill="#e0f2fe" fill-opacity=".18" stroke="#7dd3fc" stroke-width="2.5"/>
  <g id="lbVapour" opacity="0" fill="#bae6fd">
   <circle cx="-32" cy="140" r="3"/><circle cx="-46" cy="128" r="2.8"/><circle cx="32" cy="124" r="3"/><circle cx="48" cy="112" r="2.8"/><circle cx="-18" cy="96" r="2.8"/>
  </g>
  <g id="lbDrops" opacity="0" fill="#38bdf8">
   <circle cx="-62" cy="98" r="4.5"/><circle cx="-58" cy="132" r="5"/><circle cx="-64" cy="162" r="4"/><circle cx="60" cy="94" r="4.5"/><circle cx="64" cy="128" r="5"/><circle cx="58" cy="164" r="4.2"/><circle cx="-18" cy="60" r="4.2"/><circle cx="22" cy="62" r="4.5"/>
  </g>
 </g>
 <g id="lbBare" transform="translate(385 0)" opacity="${two?1:0}">
  <polygon points="-34,198 34,198 24,248 -24,248" fill="#b45309" stroke="#78350f" stroke-width="2"/>
  <path d="M0 198V104M0 152L-18 134M0 134L18 118" stroke="#78716c" stroke-width="5" stroke-linecap="round"/>
  <path d="M-66 192V88C-66 48 66 48 66 88V192Q0 202-66 192Z" fill="#e0f2fe" fill-opacity=".15" stroke="#7dd3fc" stroke-width="2.5"/>
 </g>
 <g id="lbPoreBox" opacity="0" transform="translate(318 68)">
  <rect width="196" height="118" rx="16" fill="#062c22" stroke="#34d399" stroke-width="2.5"/>
  <ellipse cx="98" cy="58" rx="44" ry="26" fill="#22c55e" stroke="#14532d" stroke-width="2.5"/>
  <ellipse id="lbPoreOpen" cx="98" cy="58" rx="18" ry="8" fill="#022c22"/>
  <g id="lbPoreMist" fill="#7dd3fc"><circle cx="88" cy="40" r="3.5"/><circle cx="106" cy="32" r="3.5"/><circle cx="98" cy="22" r="3"/></g>
 </g>`
}
function apply(L,set,k){
 const two=set.compare!==false&&k!=='stomata'&&k!=='closedPore'
 L.one('#lbBare').style.opacity=two?1:0
 L.one('#lbLiquid').style.opacity=['flowing','stomata','droplets'].includes(k)?1:0
 L.one('#lbVapour').style.opacity=['flowing','stomata','droplets'].includes(k)?1:0
 L.one('#lbDrops').style.opacity=k==='droplets'?1:0
 L.one('#lbPoreBox').style.opacity=['stomata','closedPore'].includes(k)?1:0
 L.one('#lbPoreOpen').setAttribute('ry',k==='closedPore'?'1.5':'8')
 L.one('#lbPoreMist').style.opacity=k==='closedPore'?.1:1
 L.show('bag',1)
}
scene('leaf-bag-vapour',{
 set:{compare:true},
 things:['bag'],
 draw:(L,set)=>L.full(art(set))+L.piece('bag',bagTap,[60,54,96,96],{tap:'The clear bag',also:'disabled'}),
 states:Object.fromEntries(['start','flowing','stomata','closedPore','droplets'].map(k=>[k,(L,set)=>apply(L,set,k)])),
 moves:{
  escape:{from:'start',to:'flowing',ms:2200,play:L=>[[L.one('#lbLiquid'),[{opacity:0},{opacity:1}],0,1100],[L.one('#lbVapour'),[{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'translateY(-8px)'}],700,2200]]},
  zoomPores:{from:'flowing',to:'stomata',ms:2000,play:L=>[[L.one('#lbPoreBox'),[{opacity:0,transform:'translate(318px,78px) scale(.9)'},{opacity:1,transform:'translate(318px,68px) scale(1)'}],0,2000]]},
  closePores:{from:'stomata',to:'closedPore',ms:1800,play:L=>[[L.one('#lbPoreMist'),[{opacity:1},{opacity:.1}],0,1800]]},
  condense:{from:'flowing',to:'droplets',ms:2400,play:L=>[[L.one('#lbDrops'),[{opacity:0},{opacity:1}],400,2400]]}
 },
 cover:set=>box('0 0 560 300',art(set).replace('id="lbDrops" opacity="0"','id="lbDrops" opacity="1"'))
})
