// Three successive observation states: shiny starting aluminium -> clear post-reaction solution -> dull white non-bubbling residue.
const box=(v,b)=>pairKit.box(v,b,'aria-hidden="true"')
const checkTap=box('0 0 100 100','<circle cx="50" cy="50" r="34" fill="#38bdf8" fill-opacity=".22" stroke="#7dd3fc" stroke-width="4"/><rect x="34" y="42" width="32" height="18" rx="4" fill="#f8fafc"/>')
function art(){
 return `<defs><linearGradient id="rcBg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#0e2034"/><stop offset="100%" stop-color="#1a3952"/></linearGradient></defs>
 <rect width="560" height="300" fill="url(#rcBg)"/>
 <rect y="246" width="560" height="54" fill="#1e293b"/>
 <g id="rcS1" transform="translate(106 0)">
  <rect x="-66" y="70" width="132" height="160" rx="16" fill="#0f172a" stroke="#64748b" stroke-width="2.5"/>
  <rect x="-26" y="142" width="52" height="32" rx="6" fill="#cbd5e1" stroke="#f8fafc" stroke-width="2.5"/>
  <path d="M-16 126v10M-21 131h10M18 128v8M14 132h8" stroke="#fef08a" stroke-width="2.2" stroke-linecap="round"/>
  <circle cx="-12" cy="116" r="4" fill="#7dd3fc"/><circle cx="8" cy="106" r="4.5" fill="#7dd3fc"/>
  <text x="0" y="94" text-anchor="middle" fill="#94a3b8" font-family="system-ui,sans-serif" font-size="13" font-weight="800">1</text>
 </g>
 <g id="rcS2" opacity=".3" transform="translate(280 0)">
  <rect x="-66" y="70" width="132" height="160" rx="16" fill="#0f172a" stroke="#38bdf8" stroke-width="2.5"/>
  <path d="M-40 124V202A40 16 0 0 0 40 202V124Z" fill="#e0f2fe" fill-opacity=".16" stroke="#bae6fd" stroke-width="2"/>
  <path d="M-36 154Q0 160 36 154V200A36 14 0 0 1-36 200Z" fill="#38bdf8" fill-opacity=".32"/>
  <text x="0" y="94" text-anchor="middle" fill="#7dd3fc" font-family="system-ui,sans-serif" font-size="13" font-weight="800">2</text>
 </g>
 <g id="rcS3" opacity=".25" transform="translate(454 0)">
  <rect x="-66" y="70" width="132" height="160" rx="16" fill="#0f172a" stroke="#34d399" stroke-width="2.5"/>
  <path d="M-46 184L-34 212Q0 220 34 212L46 184Z" fill="#e0f2fe" fill-opacity=".18" stroke="#cbd5e1" stroke-width="2.5"/>
  <path id="rcWhite" d="M-26 206Q-12 192 0 198Q14 190 26 206Z" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <g id="rcNoBubble" opacity="0"><circle cx="0" cy="148" r="18" fill="#1e293b" stroke="#fb923c" stroke-width="2.5"/><path d="M-8 140l16 16M8 140l-16 16" stroke="#fb923c" stroke-width="3" stroke-linecap="round"/></g>
  <text x="0" y="94" text-anchor="middle" fill="#6ee7b7" font-family="system-ui,sans-serif" font-size="13" font-weight="800">3</text>
 </g>`
}
function apply(L,set,k){
 L.one('#rcS2').style.opacity=['clear','white','tested'].includes(k)?1:.28
 L.one('#rcS3').style.opacity=['white','tested'].includes(k)?1:.25
 L.one('#rcNoBubble').style.opacity=k==='tested'?1:0
 L.show('residue',1)
}
scene('residue-compare',{
 set:{},
 things:['residue'],
 draw:L=>L.full(art())+L.piece('residue',checkTap,[496,36,96,96],{tap:'Test the white residue',also:'disabled'}),
 states:Object.fromEntries(['shiny','clear','white','tested'].map(k=>[k,(L,set)=>apply(L,set,k)])),
 moves:{
  toClear:{from:'shiny',to:'clear',ms:2000,play:L=>[[L.one('#rcS2'),[{opacity:.28},{opacity:1}],0,2000]]},
  toWhite:{from:'clear',to:'white',ms:2200,play:L=>[[L.one('#rcS3'),[{opacity:.25},{opacity:1}],0,2200]]},
  retest:{from:'white',to:'tested',ms:2000,play:L=>[[L.one('#rcNoBubble'),[{opacity:0,transform:'scale(.7)'},{opacity:1,transform:'scale(1)'}],0,2000]]}
 },
 cover:()=>box('0 0 560 300',art().replace('id="rcS2" opacity=".3"','id="rcS2" opacity="1"').replace('id="rcS3" opacity=".25"','id="rcS3" opacity="1"'))
})
