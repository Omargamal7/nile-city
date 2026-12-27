// One green leaf split into an exposed side and a foil-covered side, with sunlight and a simulated iodine starch check.
const box=(v,b)=>pairKit.box(v,'<g stroke="none">'+b+'</g>','aria-hidden="true"')
const sunSvg=box('0 0 100 100','<circle cx="50" cy="50" r="24" fill="#ffd86b" stroke="#f59e0b" stroke-width="4"/><g stroke="#ffd86b" stroke-width="4" stroke-linecap="round"><path d="M50 8v10M50 82v10M8 50h10M82 50h10M20 20l7 7M73 73l7 7M80 20l-7 7M27 73l-7 7"/></g>')
const dropSvg=box('0 0 100 100','<rect x="38" y="12" width="24" height="18" rx="5" fill="#475569"/><path d="M32 30h36l-6 34c-2 9-22 9-24 0z" fill="#b45309" stroke="#fef3c7" stroke-width="2.5"/><path d="M50 70c-9 10-9 20 0 22s9-12 0-22z" fill="#d97706"/>')
function leafStage(set){
 return `<defs>
  <linearGradient id="lsSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#153248"/><stop offset="100%" stop-color="#214e63"/></linearGradient>
  <clipPath id="lsLeft"><rect x="110" y="70" width="170" height="170"/></clipPath>
  <clipPath id="lsRight"><rect x="280" y="70" width="170" height="170"/></clipPath>
 </defs>
 <rect width="560" height="300" fill="url(#lsSky)"/>
 <rect y="246" width="560" height="54" fill="#1e293b"/>
 <rect y="246" width="560" height="4" fill="#475569"/>
 <g id="lsRays" opacity="0"><polygon points="104,48 160,48 272,226 135,226" fill="#fde68a" opacity=".22"/><g stroke="#fde047" stroke-width="2.5" stroke-dasharray="6 6" opacity=".65"><path d="M126 56L175 138"/><path d="M148 56L222 142"/></g></g>
 <ellipse cx="280" cy="242" rx="148" ry="12" fill="#0f172a" opacity=".45"/>
 <rect x="128" y="88" width="304" height="150" rx="22" fill="#f8fafc" stroke="#94a3b8" stroke-width="3"/>
 <path d="M98 164Q120 162 142 164" stroke="#15803d" stroke-width="8" stroke-linecap="round" fill="none"/>
 <g id="lsHalfL" clip-path="url(#lsLeft)">
  <path id="lsFillL" d="M140 164C165 96 235 88 280 96C325 88 395 96 420 164C395 232 325 240 280 232C235 240 165 232 140 164Z" fill="#22c55e"/>
 </g>
 <g id="lsHalfR" clip-path="url(#lsRight)">
  <path id="lsFillR" d="M140 164C165 96 235 88 280 96C325 88 395 96 420 164C395 232 325 240 280 232C235 240 165 232 140 164Z" fill="#22c55e"/>
 </g>
 <g id="lsVeins" stroke="#14532d" stroke-width="2.2" fill="none" opacity=".55">
  <path d="M142 164H416"/><path d="M195 164L172 130M195 164L172 198M245 164L222 118M245 164L222 210M318 164L342 118M318 164L342 210M368 164L390 132M368 164L390 196"/>
 </g>
 <path d="M280 92V236" stroke="#334155" stroke-width="2" stroke-dasharray="5 4"/>
 <g id="lsFoil" opacity="0">
  <rect x="282" y="92" width="142" height="144" rx="10" fill="${set.cover==='clear'?'#bae6fd':'#cbd5e1'}" fill-opacity="${set.cover==='clear'?'.35':'.96'}" stroke="${set.cover==='clear'?'#38bdf8':'#64748b'}" stroke-width="3"/>
  <path d="M294 106L410 220M340 102L414 176M292 162L352 224" stroke="#f8fafc" stroke-width="2" opacity=".55"/>
 </g>
 <g id="lsPrep" opacity="0"><rect x="196" y="20" width="168" height="30" rx="15" fill="#0f172a" stroke="#38bdf8" stroke-width="1.8"/><circle cx="216" cy="35" r="6" fill="#38bdf8"/><circle cx="280" cy="35" r="6" fill="#fbbf24"/><circle cx="344" cy="35" r="6" fill="#34d399"/></g>
 <g id="lsDrops" opacity="0"><path d="M215 139q-10 14 0 21q10-7 0-21" fill="#b45309" stroke="#78350f" stroke-width="1.2"/><path d="M345 139q-10 14 0 21q10-7 0-21" fill="#b45309" stroke="#78350f" stroke-width="1.2"/></g>
 <g id="lsLightDots" opacity="0" fill="#fde047">${[0,1,2,3,4].map((_,i)=>`<circle cx="${145+i*17}" cy="${85+i*14}" r="4" fill-opacity=".85"/>`).join('')}</g>
 <g id="lsHypothesisX" opacity="0"><circle cx="425" cy="58" r="18" fill="#7f1d1d" stroke="#fecaca" stroke-width="2"/><path d="M416 49L434 67M434 49L416 67" stroke="#fff" stroke-width="4" stroke-linecap="round"/></g>
 <g id="lsWrongFade" opacity="0"><rect x="136" y="92" width="288" height="144" rx="18" fill="#1e293b" opacity=".82"/><path d="M262 146l36 36M298 146l-36 36" stroke="#fb923c" stroke-width="6" stroke-linecap="round"/></g>`
}
function apply(L,set,k){
 const el=s=>L.one(s)
 const lit=['lit','prepped','tested'].includes(k)
 const foiled=['shielded','lit','wrongClear'].includes(k)
 el('#lsRays').style.opacity=lit?1:0;el('#lsLightDots').style.opacity=k==='lit'?1:0;el('#lsHypothesisX').style.opacity=k.startsWith('wrong')?1:0
 el('#lsFoil').style.opacity=foiled?1:0
 el('#lsPrep').style.opacity=['prepped','tested'].includes(k)?1:0
 el('#lsDrops').style.opacity=k==='tested'?.45:0
 el('#lsWrongFade').style.opacity=k==='wrongGone'?1:0
 const leftCol=k==='tested'?'#1e1b4b':k==='prepped'||k==='wrongDark'?'#fef3c7':'#22c55e'
 const rightCol=k==='tested'?'#d97706':k==='prepped'||k==='wrongDark'?'#fef3c7':'#22c55e'
 el('#lsFillL').setAttribute('fill',set.spotOnly&&k==='tested'?'#1e1b4b':leftCol)
 el('#lsFillR').setAttribute('fill',set.spotOnly&&k==='tested'?'#1e1b4b':rightCol)
 el('#lsHalfL').style.opacity=k==='wrongGone'?.15:1
 el('#lsHalfR').style.opacity=k==='wrongGone'?.15:1
 L.show('sun',1);L.show('dropper',['prepped','tested'].includes(k)?1:.55)
}
scene('leaf-starch',{
 set:{cover:'foil',spotOnly:false},
 things:['sun','dropper'],
 draw:(L,set)=>L.full('<g stroke="none">'+leafStage(set)+'</g>')+
  L.piece('sun',sunSvg,[96,52,96,96],{tap:'The sun lamp',also:'disabled'})+
  L.piece('dropper',dropSvg,[476,62,96,96],{tap:'The iodine dropper',also:'disabled'}),
 states:Object.fromEntries(['fresh','shielded','lit','prepped','tested','wrongGone','wrongDark','wrongClear'].map(k=>[k,(L,set)=>apply(L,set,k)])),
 moves:{
  cover:{from:'fresh',to:'shielded',ms:1800,play:L=>[[L.one('#lsFoil'),[{opacity:0,transform:'translateY(-24px)'},{opacity:1,transform:'translateY(0)'}],0,1800]]},
  shine:{from:'shielded',to:'lit',ms:2800,play:L=>[[L.one('#lsRays'),[{opacity:0},{opacity:1}],0,1000],[L.one('#lsLightDots'),[{opacity:0,transform:'translate(-30px,-35px)'},{opacity:1,offset:.28,transform:'translate(0px,0px)'},{opacity:.85,transform:'translate(16px,25px)'}],500,2500]]},
  prepare:{from:'lit',to:'prepped',ms:2600,play:L=>[[L.one('#lsFoil'),[{opacity:1,transform:'translateY(0)'},{opacity:0,transform:'translateY(-45px)',offset:.42},{opacity:0,transform:'translateY(-45px)'}],0,2600],[L.one('#lsPrep'),[{opacity:0},{opacity:1}],700,2600],[L.one('#lsFillL'),[{fill:'#22c55e'},{fill:'#fef3c7',offset:.8},{fill:'#fef3c7'}],1100,2600],[L.one('#lsFillR'),[{fill:'#22c55e'},{fill:'#fef3c7'}],1100,2300]]},
  iodine:{from:'prepped',to:'tested',ms:3200,play:(L,set)=>[[L.one('#lsDrops'),[{opacity:0,transform:'translateY(-38px)'},{opacity:.95,transform:'translateY(0)',offset:.48},{opacity:.45,transform:'translateY(0)'}],0,1600],[L.one('#lsFillL'),[{fill:'#fef3c7'},{fill:'#1e1b4b',offset:.82},{fill:'#1e1b4b'}],1450,3200],[L.one('#lsFillR'),[{fill:'#fef3c7'},{fill:set.spotOnly?'#1e1b4b':'#d97706',offset:.82},{fill:set.spotOnly?'#1e1b4b':'#d97706'}],1450,3200]]},
  oopsGone:{from:'prepped',to:'wrongGone',ms:900,play:()=>[]},
  oopsDark:{from:'prepped',to:'wrongDark',ms:900,play:()=>[]},
  oopsClear:{from:'shielded',to:'wrongClear',ms:900,play:()=>[]}
 },
 cover:set=>box('0 0 560 300',leafStage(set).replace('id="lsFoil" opacity="0"','id="lsFoil" opacity="1"').replace('id="lsRays" opacity="0"','id="lsRays" opacity="1"'))
})
