// Solute particles spreading uniformly in water solvent, and virtual clear cups tested with paired red and blue litmus strips.
const box=(v,b)=>pairKit.box(v,'<g stroke="none">'+b+'</g>','aria-hidden="true"')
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
  <g id="lcClump" fill="#f8fafc">${[[-10,224],[0,226],[10,224],[-4,216],[6,216],[0,220]].map(([x,y],i)=>`<circle id="lcSolute${i}" cx="${x}" cy="${y}" r="3"/>`).join('')}</g>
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
 </g>
 <g id="lcOverview" opacity="0">
  <rect width="560" height="244" rx="12" fill="#102536"/>
  ${[['Acidic','#fca5a5','#ef4444','#ef4444'],['Alkaline','#93c5fd','#2563eb','#2563eb'],['Neutral','#e2e8f0','#ef4444','#2563eb']].map(([label,col,r,b],i)=>`<g id="lcResult${i}" transform="translate(${102+178*i} 0)" opacity="0">
    <rect x="-78" y="44" width="156" height="190" rx="14" fill="#1e3a52" stroke="${col}" stroke-width="2"/>
    <text x="0" y="64" text-anchor="middle" font-weight="800" fill="${col}" font-size="16">${label}</text>
    <path d="M-55 126L-49 210Q0 218 49 210L55 126Z" fill="#e0f2fe" fill-opacity=".18" stroke="#bae6fd" stroke-width="2.2"/>
    <path d="M-50 163Q0 169 50 163L45 207Q0 215-45 207Z" fill="#7dd3fc" fill-opacity=".3"/>
    <g id="lcPair${i}"><rect x="-29" y="88" width="19" height="95" rx="3" fill="#ef4444" stroke="#fff" stroke-width="1.4"/><rect id="lcR${i}" x="-29" y="163" width="19" height="20" rx="2" fill="${r}"/><rect x="10" y="88" width="19" height="95" rx="3" fill="#2563eb" stroke="#fff" stroke-width="1.4"/><rect id="lcB${i}" x="10" y="163" width="19" height="20" rx="2" fill="${b}"/></g>
   </g>`).join('')}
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
 L.one('#lcOverview').style.opacity=k==='all'?1:0;for(let i=0;i<3;i++)L.one('#lcResult'+i).style.opacity=k==='all'?1:0;L.show('strips',1)
}
function test(L,k){let a=[[L.one('#lcStrips'),[{transform:'translate(0,-34px)'},{transform:'translate(0,38px)',offset:.5},{transform:'translate(0,38px)'}],0,2800]];
 if(k==='acid')a.push([L.one('#lcTipB'),[{fill:'#2563eb'},{fill:'#ef4444',offset:.7},{fill:'#ef4444'}],1400,2800]);
 if(k==='alkali')a.push([L.one('#lcTipR'),[{fill:'#ef4444'},{fill:'#2563eb',offset:.7},{fill:'#2563eb'}],1400,2800]);
 return a;
}
scene('litmus-cups',{
 set:{},
 things:['strips'],
 draw:L=>L.full('<g stroke="none">'+art()+'</g>')+L.piece('strips',stripTap,[496,52,96,96],{tap:'Paired litmus strips',also:'disabled'}),
 states:Object.fromEntries(['clump','uniform','clean','acid','neutral','alkali','all'].map(k=>[k,(L,set)=>apply(L,set,k)])),
 moves:{
  dissolve:{from:'clump',to:'uniform',ms:3000,play:L=>{const start=[[-10,224],[0,226],[10,224],[-4,216],[6,216],[0,220]],end=[[-28,172],[18,168],[-8,192],[28,202],[-24,214],[8,222]];return end.map(([x,y],i)=>[L.one('#lcSolute'+i),[{transform:'translate(0,0)'},{transform:`translate(${x-start[i][0]}px,${y-start[i][1]}px)`}],i*95,3000])}},
  testAll:{from:'clean',to:'all',ms:4200,play:L=>[[L.one('#lcOverview'),[{opacity:0},{opacity:1,offset:.15},{opacity:1}],0,4200],...Array.from({length:3},(_,i)=>[L.one('#lcResult'+i),[{opacity:0},{opacity:1,offset:.25},{opacity:1}],350+i*950,4200]),[L.one('#lcR1'),[{fill:'#ef4444'},{fill:'#2563eb'}],1900,4200],[L.one('#lcB0'),[{fill:'#2563eb'},{fill:'#ef4444'}],750,4200]]},
  testAcid:{from:'clean',to:'acid',ms:2800,play:L=>test(L,'acid')},
  testAlkali:{from:'clean',to:'alkali',ms:2800,play:L=>test(L,'alkali')},
  testNeutral:{from:'clean',to:'neutral',ms:2800,play:L=>test(L,'neutral')}
 },
 cover:()=>box('0 0 560 300',art().replace('id="lcSpread" opacity="0"','id="lcSpread" opacity="1"'))
})
