// Food-chain organism nodes with food-derived energy tokens moving along arrows from food toward the eater.
const box=(v,b)=>pairKit.box(v,'<g stroke="none">'+b+'</g>','aria-hidden="true"')
const tokenTap=box('0 0 100 100','<circle cx="50" cy="50" r="32" fill="#facc15" stroke="#fef08a" stroke-width="5"/><path d="M54 24L34 54h15l-3 22 20-30H51z" fill="#78350f"/>')
const icons={
 grass:['#22c55e','M-20 18L-14 -3L-6 16L0 -21L6 16L15 -7L20 18Z','Grass'],
 hopper:['#84cc16','M-21 8Q-12 -5 7 3L18 -7L23 2L18 9L3 12L-10 22L-17 21L-5 12Z M-4 5L-17 -5L-25 -1','Grasshopper'],
 frog:['#10b981','M-21 12Q-24 -2 -12 -6Q-15 -17 -5 -17Q2 -17 2 -9Q11 -18 17 -12Q25 -6 17 2Q30 17 18 18L7 13Q0 23 -10 13L-21 17Z','Frog'],
 snake:['#d97706','M-23 10Q-6 -21 8 8Q20 29 24 1Q24 -11 13 -11L11 -3Q20 -3 14 8Q7 16 -2 -4Q-12 -25 -25 1Z','Snake'],
 eagle:['#f59e0b','M-32 -7Q-16 -24 0 -4Q16 -24 32 -7L17 0L24 9L6 5L1 17L-4 6L-24 9L-17 1Z','Eagle'],
 leaf:['#22c55e','M-23 12C-15 -25 13 -24 24 -18C22 11 -4 24 -23 12ZM-23 12L15 -13','Leaves'],
 caterpillar:['#a3e635','M-24 11a8 8 0 1 1 14 0a8 8 0 1 1 14 0a8 8 0 1 1 14 0a8 8 0 1 1 12 0','Caterpillar'],
 bird:['#38bdf8','M-23 12Q-19 -10 -2 -5Q6 -20 17 -10L23 -5L16 -2Q14 13 -3 17L-16 19Z','Bird'],
 wheat:['#eab308','M0 21V-21M-12 6Q-15 -6 0 -4Q15 -16 12 -4L0 7M-9 -6Q-14 -18 0 -15Q13 -25 11 -11L0 0','Wheat']
};
const CHAINS={grass5:['grass','hopper','frog','snake','eagle'],leaves3:['leaf','caterpillar','bird'],wheat3:['wheat','hopper','frog']};
function art(set){
 const list=CHAINS[set.chain]||CHAINS.grass5,n=list.length
 const xs=n===5?[66,173,280,387,494]:[125,280,435]
 const nodes=list.map((key,i)=>{const [col,d,label]=icons[key];return `<g transform="translate(${xs[i]} 164)">
  <rect x="-38" y="-44" width="76" height="88" rx="16" fill="#0f172a" stroke="${col}" stroke-width="3"/>
  <path d="${d}" fill="${col}" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
  <circle id="feReceived${i}" cx="0" cy="-28" r="7" fill="#fde047" opacity="${i===0?1:.12}"/>
  <text x="0" y="65" text-anchor="middle" fill="#e2e8f0" font-size="15" font-weight="800">${label}</text>
 </g>`}).join('')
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
 L.one('#feApex').style.opacity=k==='apex'?1:0;for(let i=0;i<n;i++)L.one('#feReceived'+i).style.opacity=i===0||['moved','apex'].includes(k)?1:.12
 L.show('energy',1)
}
scene('food-energy-arrows',{
 set:{chain:'grass5'},
 things:['energy'],
 draw:(L,set)=>L.full('<g stroke="none">'+art(set)+'</g>')+L.piece('energy',tokenTap,[496,48,96,96],{tap:'Energy token',also:'disabled'}),
 states:Object.fromEntries(['mystery','arrows','moved','apex','wrongBack'].map(k=>[k,(L,set)=>apply(L,set,k)])),
 moves:{
  showArrows:{from:'mystery',to:'arrows',ms:1800,play:L=>[[L.one('#feFwd'),[{opacity:0},{opacity:1}],0,1800]]},
  passEnergy:{from:'arrows',to:'moved',ms:4000,play:(L,set)=>{
   const n=(CHAINS[set.chain]||CHAINS.grass5).length,dx=n===5?428:310,frames=[];const dur=4000;for(let i=0;i<n;i++){const x=dx*i/(n-1),t=i/(n-1);frames.push({transform:`translateX(${x}px)`,offset:i===0?0:t-.075},{transform:`translateX(${x}px)`,offset:i===n-1?1:t+.075});}return [[L.one('#feTok'),frames,0,dur],...Array.from({length:n-1},(_,i)=>[L.one('#feReceived'+(i+1)),[{opacity:.12},{opacity:1,offset:.5},{opacity:1}],Math.max(0,dur*((i+1)/(n-1)-.075)),dur])]
  }},
  topLink:{from:'moved',to:'apex',ms:1800,play:L=>[[L.one('#feApex'),[{opacity:0,transform:'scale(.7)'},{opacity:1,transform:'scale(1)'}],0,1800]]},
  oopsBack:{from:'mystery',to:'wrongBack',ms:900,play:()=>[]}
 },
 cover:set=>box('0 0 560 300',art(set).replace('id="feFwd" opacity="0"','id="feFwd" opacity="1"'))
})
