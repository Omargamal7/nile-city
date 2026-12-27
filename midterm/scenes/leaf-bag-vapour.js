// Clear bag around a leafy plant compared with a leafless stem, tracing liquid water into vapour through stomata and droplets on the bag.
const box=(v,b)=>pairKit.box(v,'<g stroke="none">'+b+'</g>','aria-hidden="true"')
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
  <g stroke="#e7c7a3" fill="none" stroke-width="2.3" stroke-linecap="round"><path d="M0 201V244M0 218L-18 233M0 219L18 232M-18 233l-7 3 M18 232l7 3"/></g><circle id="lbRootToken" cx="0" cy="237" r="5" fill="#38bdf8" stroke="#e0f2fe" stroke-width="1.5" opacity="0"/><path d="M0 198V96" stroke="#16a34a" stroke-width="7" stroke-linecap="round"/>
  <path id="lbLiquid" d="M0 210V110" stroke="#38bdf8" stroke-width="3.5" stroke-dasharray="5 5" opacity="0"/>
  <path d="M0 164C-38 150-54 122-32 110C-14 106-2 134 0 156Z" fill="#22c55e" stroke="#14532d" stroke-width="2"/>
  <path d="M0 148C38 134 54 106 32 94C14 90 2 118 0 140Z" fill="#22c55e" stroke="#14532d" stroke-width="2"/>
  <path d="M0 118C-22 94-14 70 0 68C14 70 22 94 0 118Z" fill="#4ade80" stroke="#14532d" stroke-width="2"/>
  <path d="M-74 192V84C-74 42 74 42 74 84V192Q0 202-74 192Z" fill="#e0f2fe" fill-opacity=".18" stroke="#7dd3fc" stroke-width="2.5"/>
  <g id="lbVapour" opacity="0" fill="#bae6fd">
   <circle cx="-32" cy="140" r="3"/><circle cx="-46" cy="128" r="2.8"/><circle cx="32" cy="124" r="3"/><circle cx="48" cy="112" r="2.8"/><circle cx="-18" cy="96" r="2.8"/>
  </g>
  <g id="lbDrops" opacity="0" fill="#38bdf8">
   ${[[-62,98,4.5],[-58,132,5],[-64,162,4],[60,94,4.5],[64,128,5],[58,164,4.2],[-18,60,4.2],[22,62,4.5]].map(([x,y,r],i)=>`<circle id="lbDroplet${i}" cx="${x}" cy="${y}" r="${r}" stroke="#e0f2fe" stroke-width="1.1" style="transform-box:fill-box;transform-origin:center"/>`).join('')}
  </g>
 </g>
 <g id="lbBare" transform="translate(385 0)" opacity="${two?1:0}">
  <polygon points="-34,198 34,198 24,248 -24,248" fill="#b45309" stroke="#78350f" stroke-width="2"/>
  <path d="M0 198V104M0 152L-18 134M0 134L18 118" stroke="#78716c" stroke-width="5" stroke-linecap="round"/>
  <path d="M-66 192V88C-66 48 66 48 66 88V192Q0 202-66 192Z" fill="#e0f2fe" fill-opacity=".15" stroke="#7dd3fc" stroke-width="2.5"/>
 </g>
 <g id="lbPoreBox" opacity="0" transform="translate(318 68)">
  <rect width="196" height="118" rx="16" fill="#062c22" stroke="#34d399" stroke-width="2.5"/>
  <ellipse cx="98" cy="58" rx="51" ry="31" fill="#166534" stroke="#4ade80" stroke-width="2.5"/><g fill="#4ade80" stroke="#14532d" stroke-width="2"><path d="M67 56C68 32 90 33 96 48C82 48 82 68 96 69C91 83 67 79 67 56Z"/><path d="M129 56C128 32 106 33 100 48C114 48 114 68 100 69C105 83 129 79 129 56Z"/></g>
  <ellipse id="lbPoreOpen" cx="98" cy="58" rx="18" ry="8" fill="#022c22"/>
  <g id="lbPoreMist" fill="#7dd3fc"><circle cx="88" cy="40" r="3.5"/><circle cx="106" cy="32" r="3.5"/><circle cx="98" cy="22" r="3"/></g>
 </g>`
}
function apply(L,set,k){
 const two=set.compare!==false&&k!=='stomata'&&k!=='closedPore'
 L.one('#lbBare').style.opacity=two?1:0
 L.one('#lbLiquid').style.opacity=['flowing','stomata','droplets'].includes(k)?1:0;L.one('#lbRootToken').style.opacity=0;for(let i=0;i<8;i++)L.one('#lbDroplet'+i).style.opacity=1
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
 draw:(L,set)=>L.full('<g stroke="none">'+art(set)+'</g>')+L.piece('bag',bagTap,[60,54,96,96],{tap:'The clear bag',also:'disabled'}),
 states:Object.fromEntries(['start','flowing','stomata','closedPore','droplets'].map(k=>[k,(L,set)=>apply(L,set,k)])),
 moves:{
  escape:{from:'start',to:'flowing',ms:3200,play:L=>[[L.one('#lbRootToken'),[{opacity:0,transform:'translateY(0)'},{opacity:1,offset:.12,transform:'translateY(-12px)'},{opacity:1,offset:.87,transform:'translateY(-124px)'},{opacity:0,transform:'translateY(-127px)'}],0,2250],[L.one('#lbLiquid'),[{opacity:0,strokeDashoffset:'18px'},{opacity:1,strokeDashoffset:'-4px',offset:.65},{opacity:1,strokeDashoffset:'-4px'}],350,3200],[L.one('#lbVapour'),[{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'translateY(-8px)'}],1950,3150]]},
  zoomPores:{from:'flowing',to:'stomata',ms:2700,play:L=>[[L.one('#lbBare'),[{opacity:1},{opacity:0,offset:.18},{opacity:0}],0,2700],[L.one('#lbPoreBox'),[{opacity:0,transform:'translate(318px,78px) scale(.9)'},{opacity:1,transform:'translate(318px,68px) scale(1)',offset:.45},{opacity:1,transform:'translate(318px,68px) scale(1)'}],500,2700],[L.one('#lbPoreMist'),[{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'translateY(-6px)'}],1450,2600]]},
  closePores:{from:'stomata',to:'closedPore',ms:1800,play:L=>[[L.one('#lbPoreMist'),[{opacity:1},{opacity:.1}],0,1800]]},
  condense:{from:'flowing',to:'droplets',ms:3300,play:L=>[[L.one('#lbVapour'),[{opacity:1,transform:'translateY(0)'},{opacity:.65,transform:'translateY(-25px)'}],0,3100],[L.one('#lbDrops'),[{opacity:0},{opacity:1,offset:.18},{opacity:1}],450,3300],...Array.from({length:8},(_,i)=>[L.one('#lbDroplet'+i),[{opacity:0,transform:'scale(.2)'},{opacity:1,transform:'scale(1)'}],800+i*185,1500+i*185])]}
 },
 cover:set=>box('0 0 560 300',art(set).replace('id="lbDrops" opacity="0"','id="lbDrops" opacity="1"'))
})
