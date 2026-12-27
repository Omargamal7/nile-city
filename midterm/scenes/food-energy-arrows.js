// Food-chain organism nodes with food-derived energy tokens moving along arrows from food toward the eater.
const box=(v,b)=>pairKit.box(v,b,'aria-hidden="true"')
const tokenTap=box('0 0 100 100','<circle cx="50" cy="50" r="32" fill="#facc15" stroke="#fef08a" stroke-width="5"/><path d="M54 24L34 54h15l-3 22 20-30H51z" fill="#78350f"/>')
const CHAINS={
 grass5:[['#22c55e','M-16 16l8-28 8 28 8-24 6 24'],['#84cc16','M-16 6q16-16 32 0l-8 10h-18z'],['#10b981','M-18 10a18 14 0 1 1 36 0z'],['#d97706','M-20 10q10-20 20 0t20 0'],['#f59e0b','M-22 4q12-18 22-4q10-14 22 4l-22 10z']],
 leaves3:[['#22c55e','M-18 4C-8-16 12-16 18 4C12 20-8 20-18 4Z'],['#a3e635','M-18 4a7 7 0 1 1 12 0a7 7 0 1 1 12 0a7 7 0 1 1 12 0'],['#38bdf8','M-18 4q14-16 28-2l10-6-4 14-16 6z']],
 wheat3:[['#eab308','M0 18V-16M-8 6l8-8 8 8M-8-4l8-8 8 8'],['#84cc16','M-16 6q16-16 32 0l-8 10h-18z'],['#10b981','M-18 10a18 14 0 1 1 36 0z']]
}
function art(set){
 const list=CHAINS[set.chain]||CHAINS.grass5,n=list.length
 const xs=n===5?[66,173,280,387,494]:[125,280,435]
 const nodes=list.map(([col,d],i)=>`<g transform="translate(${xs[i]} 164)">
  <rect x="-38" y="-44" width="76" height="88" rx="16" fill="#0f172a" stroke="${col}" stroke-width="3"/>
  <path d="${d}" fill="${col}" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="0" cy="-28" r="7" fill="${i===0?'#fde047':'#334155'}"/>
 </g>`).join('')
 const fwd=xs.slice(0,-1).map((x,i)=>{const x2=xs[i+1];return `<g><path d="M${x+42} 164H${x2-48}" stroke="#4ade80" stroke-width="5" stroke-linecap="round"/><polygon points="${x2-50},155 ${x2-38},164 ${x2-50},173" fill="#4ade80"/></g>`}).join('')
 const rev=xs.slice(0,-1).map((x,i)=>{const x2=xs[i+1];return `<g><path d="M${x+48} 164H${x2-42}" stroke="#fb923c" stroke-width="5" stroke-linecap="round"/><polygon points="${x+50},155 ${x+38},164 ${x+50},173" fill="#fb923c"/></g>`}).join('')
 const dots=xs.slice(0,-1).map((x,i)=>`<path d="M${x+44} 164H${xs[i+1]-44}" stroke="#64748b" stroke-width="3" stroke-dasharray="5 5"/>`).join('')
 return `<defs><linearGradient id="feBg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#0d2235"/><stop offset="100%" stop-color="#173a4e"/></linearGradient></defs>
 <rect width="560" height="300" fill="url(#feBg)"/>
 <circle cx="66" cy="52" r="24" fill="#fde047" opacity=".9"/>
 <path d="M66 80V114" stroke="#fde047" stroke-width="3" stroke-dasharray="4 4"/>
 <g id="feNeutral">${dots}</g>
 <g id="feFwd" opacity="0">${fwd}</g>
 <g id="feRev" opacity="0">${rev}<path d="M266 82l28 28M294 82l-28 28" stroke="#fb923c" stroke-width="6" stroke-linecap="round"/></g>
 ${nodes}
 <g id="feTok" opacity="0"><circle cx="${xs[0]}" cy="164" r="13" fill="#facc15" stroke="#fff" stroke-width="2.5"/></g>
 <g id="feApex" opacity="0"><circle cx="${xs[n-1]}" cy="100" r="16" fill="#f59e0b" stroke="#fef3c7" stroke-width="2.5"/></g>`
}
function apply(L,set,k){
 const list=CHAINS[set.chain]||CHAINS.grass5,n=list.length
 const xs=n===5?[66,173,280,387,494]:[125,280,435]
 L.one('#feNeutral').style.opacity=k==='mystery'?1:0
 L.one('#feFwd').style.opacity=['arrows','moved','apex'].includes(k)?1:0
 L.one('#feRev').style.opacity=k==='wrongBack'?1:0
 const tok=L.one('#feTok')
 tok.style.opacity=['arrows','moved','apex'].includes(k)?1:0
 tok.style.transform=`translateX(${(k==='moved'||k==='apex'?xs[n-1]-xs[0]:0)}px)`
 L.one('#feApex').style.opacity=k==='apex'?1:0
 L.show('energy',1)
}
scene('food-energy-arrows',{
 set:{chain:'grass5'},
 things:['energy'],
 draw:(L,set)=>L.full(art(set))+L.piece('energy',tokenTap,[496,48,96,96],{tap:'Energy token',also:'disabled'}),
 states:Object.fromEntries(['mystery','arrows','moved','apex','wrongBack'].map(k=>[k,(L,set)=>apply(L,set,k)])),
 moves:{
  showArrows:{from:'mystery',to:'arrows',ms:1800,play:L=>[[L.one('#feFwd'),[{opacity:0},{opacity:1}],0,1800]]},
  passEnergy:{from:'arrows',to:'moved',ms:2600,play:(L,set)=>{
   const n=(CHAINS[set.chain]||CHAINS.grass5).length,dx=n===5?428:310
   return [[L.one('#feTok'),[{transform:'translateX(0)'},{transform:`translateX(${dx}px)`}],0,2600]]
  }},
  topLink:{from:'moved',to:'apex',ms:1800,play:L=>[[L.one('#feApex'),[{opacity:0,transform:'scale(.7)'},{opacity:1,transform:'scale(1)'}],0,1800]]},
  oopsBack:{from:'mystery',to:'wrongBack',ms:900,play:()=>[]}
 },
 cover:set=>box('0 0 560 300',art(set).replace('id="feFwd" opacity="0"','id="feFwd" opacity="1"'))
})
