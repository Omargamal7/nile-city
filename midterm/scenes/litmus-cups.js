// Solute particles spreading uniformly in water solvent, and virtual clear cups tested with paired red and blue litmus strips.
const box=(v,b)=>pairKit.box(v,b,'aria-hidden="true"')
const stripTap=box('0 0 100 100','<rect x="26" y="14" width="18" height="72" rx="4" fill="#ef4444" stroke="#fff" stroke-width="2"/><rect x="56" y="14" width="18" height="72" rx="4" fill="#3b82f6" stroke="#fff" stroke-width="2"/>')
function art(){
 return `<defs>
  <linearGradient id="lcBg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#0f1f30"/><stop offset="100%" stop-color="#1e3a52"/></linearGradient>
 </defs>
 <rect width="560" height="300" fill="url(#lcBg)"/>
 <rect y="244" width="560" height="56" fill="#1e293b"/>
 <g transform="translate(150 0)">
  <path d="M-56 108L-48 236Q0 248 48 236L56 108Z" fill="#e0f2fe" fill-opacity=".16" stroke="#bae6fd" stroke-width="2.5"/>
  <path d="M-50 152Q0 160 50 152L46 234Q0 245-46 234Z" fill="#38bdf8" fill-opacity=".34"/>
  <g id="lcClump" fill="#f8fafc"><circle cx="-10" cy="224" r="4"/><circle cx="0" cy="226" r="4.5"/><circle cx="10" cy="224" r="4"/><circle cx="-4" cy="216" r="4"/><circle cx="6" cy="216" r="4"/></g>
  <g id="lcSpread" opacity="0" fill="#f8fafc"><circle cx="-28" cy="172" r="3"/><circle cx="18" cy="168" r="3"/><circle cx="-8" cy="192" r="3"/><circle cx="28" cy="202" r="3"/><circle cx="-24" cy="214" r="3"/><circle cx="8" cy="222" r="3"/></g>
 </g>
 <g transform="translate(370 0)">
  <path d="M-64 108L-54 236Q0 248 54 236L64 108Z" fill="#e0f2fe" fill-opacity=".16" stroke="#bae6fd" stroke-width="2.5"/>
  <path d="M-58 152Q0 160 58 152L52 234Q0 245-52 234Z" fill="#7dd3fc" fill-opacity=".28"/>
  <g id="lcStrips" transform="translate(0 -34)">
   <rect x="-28" y="64" width="18" height="76" rx="3" fill="#ef4444" stroke="#f8fafc" stroke-width="1.5"/>
   <rect id="lcTipR" x="-28" y="108" width="18" height="32" rx="2" fill="#ef4444"/>
   <rect x="10" y="64" width="18" height="76" rx="3" fill="#3b82f6" stroke="#f8fafc" stroke-width="1.5"/>
   <rect id="lcTipB" x="10" y="108" width="18" height="32" rx="2" fill="#3b82f6"/>
  </g>
 </g>`
}
function apply(L,set,k){
 const spread=k!=='clump'
 L.one('#lcClump').style.opacity=spread?0:1
 L.one('#lcSpread').style.opacity=spread?1:0
 const dipped=['acid','neutral','alkali'].includes(k)
 L.one('#lcStrips').style.transform=dipped?'translate(0,38px)':'translate(0,-34px)'
 L.one('#lcTipR').setAttribute('fill',k==='alkali'?'#2563eb':'#ef4444')
 L.one('#lcTipB').setAttribute('fill',k==='acid'?'#ef4444':'#2563eb')
 L.show('strips',1)
}
scene('litmus-cups',{
 set:{},
 things:['strips'],
 draw:L=>L.full(art())+L.piece('strips',stripTap,[496,52,96,96],{tap:'Paired litmus strips',also:'disabled'}),
 states:Object.fromEntries(['clump','uniform','clean','acid','neutral','alkali'].map(k=>[k,(L,set)=>apply(L,set,k)])),
 moves:{
  dissolve:{from:'clump',to:'uniform',ms:2000,play:L=>[[L.one('#lcClump'),[{opacity:1},{opacity:0}],0,1400],[L.one('#lcSpread'),[{opacity:0},{opacity:1}],600,2000]]},
  testAcid:{from:'clean',to:'acid',ms:2200,play:L=>[[L.one('#lcStrips'),[{transform:'translate(0,-34px)'},{transform:'translate(0,38px)'}],0,1600]]},
  testAlkali:{from:'clean',to:'alkali',ms:2200,play:L=>[[L.one('#lcStrips'),[{transform:'translate(0,-34px)'},{transform:'translate(0,38px)'}],0,1600]]},
  testNeutral:{from:'clean',to:'neutral',ms:2200,play:L=>[[L.one('#lcStrips'),[{transform:'translate(0,-34px)'},{transform:'translate(0,38px)'}],0,1600]]}
 },
 cover:()=>box('0 0 560 300',art().replace('id="lcSpread" opacity="0"','id="lcSpread" opacity="1"'))
})
