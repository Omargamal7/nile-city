// Symbolic virtual comparison of three equal aqueous containers with aluminium, iron/steel wool, and gold.
const box=(v,b)=>pairKit.box(v,'<g stroke="none">'+b+'</g>','aria-hidden="true"')
const scopeTap=box('0 0 100 100','<rect x="24" y="18" width="52" height="64" rx="12" fill="#0ea5e9" fill-opacity=".28" stroke="#7dd3fc" stroke-width="4"/><circle cx="42" cy="48" r="5" fill="#e0f2fe"/><circle cx="58" cy="38" r="6" fill="#e0f2fe"/>')
function tube(x,tag,metalSvg,reactSvg){
 return `<g transform="translate(${x} 0)">
  <path d="M-46 78V222A46 24 0 0 0 46 222V78Z" fill="#e0f2fe" fill-opacity=".15" stroke="#bae6fd" stroke-width="2.5"/>
  <path d="M-42 132Q0 140 42 132V220A42 20 0 0 1-42 220Z" fill="#38bdf8" fill-opacity=".3"/>
  ${metalSvg}${reactSvg}
  <rect x="-30" y="253" width="60" height="28" rx="7" fill="#0f172a" stroke="#475569" stroke-width="1.5"/>
  <text x="0" y="274" text-anchor="middle" fill="#f8fafc" font-family="system-ui,sans-serif" font-size="22" font-weight="800">${tag}</text>
 </g>`
}
function art(){
 const al=tube(118,'Al','<rect id="maAl" style="transform-box:fill-box;transform-origin:center bottom" x="-18" y="192" width="36" height="24" rx="5" fill="#cbd5e1" stroke="#f8fafc" stroke-width="2"/>','<g id="maBubAl" opacity="0" fill="#e0f2fe" stroke="#7dd3fc" stroke-width="1.4"><circle cx="-14" cy="176" r="4.5"/><circle cx="6" cy="162" r="5"/><circle cx="-6" cy="146" r="4.5"/><circle cx="14" cy="150" r="4"/></g>')
 const fe=tube(280,'Fe','<path id="maFe" style="transform-box:fill-box;transform-origin:center bottom" d="M-20 206c6-14 16 12 22-4s12 14 18 0c-6 14-24 16-40 4z" fill="#94a3b8" stroke="#cbd5e1" stroke-width="2.5"/>','<g id="maBubFe" opacity="0" fill="#e0f2fe" stroke="#7dd3fc" stroke-width="1.4"><circle cx="-12" cy="180" r="4"/><circle cx="8" cy="166" r="4.5"/><circle cx="-2" cy="150" r="4"/></g>')
 const au=tube(442,'Au','<polygon id="maAu" points="-20,214 -10,190 12,190 20,214" fill="#facc15" stroke="#fef08a" stroke-width="2"/>','<g id="maShineAu" opacity="0" stroke="#fef08a" stroke-width="2.5" stroke-linecap="round"><path d="M0 170v10M-5 175h10M22 180v8M18 184h8"/></g>')
 return `<defs><linearGradient id="maBg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#0d1f33"/><stop offset="100%" stop-color="#193954"/></linearGradient></defs>
 <rect width="560" height="300" fill="url(#maBg)"/>
 <rect y="252" width="560" height="48" fill="#1e293b"/>
 ${al}${fe}${au}`
}
function apply(L,set,k){
 const on=k==='reacting'||k==='goldContrast'
 L.one('#maBubAl').style.opacity=on?1:0
 L.one('#maBubFe').style.opacity=on?1:0
 L.one('#maAl').style.transform=on?'scale(.65)':'scale(1)'
 L.one('#maFe').style.transform=on?'scale(.72)':'scale(1)'
 L.one('#maShineAu').style.opacity=k==='goldContrast'?1:0
 L.show('compare',1)
}
scene('metal-acid-tubes',{
 set:{},
 things:['compare'],
 draw:L=>L.full('<g stroke="none">'+art()+'</g>')+L.piece('compare',scopeTap,[520,4,76,76],{tap:'Start virtual comparison',also:'disabled'}),
 states:Object.fromEntries(['before','reacting','goldContrast'].map(k=>[k,(L,set)=>apply(L,set,k)])),
 moves:{
  react:{from:'before',to:'reacting',ms:3600,play:L=>[[L.one('#maBubAl'),[{opacity:0,transform:'translateY(18px)'},{opacity:1,transform:'translateY(5px)',offset:.24},{opacity:1,transform:'translateY(-22px)',offset:.65},{opacity:1,transform:'translateY(-8px)'}],0,3600],[L.one('#maBubFe'),[{opacity:0,transform:'translateY(15px)'},{opacity:1,transform:'translateY(5px)',offset:.24},{opacity:1,transform:'translateY(-20px)',offset:.65},{opacity:1,transform:'translateY(-6px)'}],200,3600],[L.one('#maAl'),[{transform:'scale(1)'},{transform:'scale(.65)'}],750,3600],[L.one('#maFe'),[{transform:'scale(1)'},{transform:'scale(.72)'}],950,3600]]},
  contrastGold:{from:'reacting',to:'goldContrast',ms:1800,play:L=>[[L.one('#maShineAu'),[{opacity:0},{opacity:1}],0,1800]]}
 },
 cover:()=>box('0 0 560 300',art().replace('id="maBubAl" opacity="0"','id="maBubAl" opacity="1"').replace('id="maShineAu" opacity="0"','id="maShineAu" opacity="1"'))
})
