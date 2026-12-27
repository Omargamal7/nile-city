// Lake, cloud, rain, soil, green plant and animal showing gas exchange and separately toggled evaporation, transpiration, condensation and precipitation.
const box=(v,b)=>pairKit.box(v,'<g stroke="none">'+b+'</g>','aria-hidden="true"')
const cycleTap=box('0 0 100 100','<circle cx="50" cy="50" r="34" fill="#0ea5e9" fill-opacity=".28" stroke="#38bdf8" stroke-width="4"/><path d="M50 26c-12 16-14 26 0 38c14-12 12-22 0-38z" fill="#7dd3fc"/>')
function art(){
 return `<defs>
  <linearGradient id="awSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#0f2942"/><stop offset="100%" stop-color="#1d5475"/></linearGradient>
 </defs>
 <rect width="560" height="300" fill="url(#awSky)"/>
 <circle cx="72" cy="52" r="24" fill="#fde047"/>
 <path d="M0 218Q160 206 300 222T560 214V300H0Z" fill="#3f2e21"/>
 <path d="M24 236Q118 220 214 238Q142 276 34 266Z" fill="#0284c7" stroke="#7dd3fc" stroke-width="2"/>
 <g transform="translate(342 218)">
  <path d="M0 0V-74" stroke="#16a34a" stroke-width="7" stroke-linecap="round"/>
  <path d="M0 0L-18 28M0 8L18 32" stroke="#d6bc9c" stroke-width="3" stroke-linecap="round"/>
  <path d="M0-42C-34-54-46-80-26-90C-10-92-2-68 0-48Z" fill="#22c55e" stroke="#14532d" stroke-width="2"/>
  <path d="M0-54C34-66 46-92 26-102C10-104 2-80 0-60Z" fill="#22c55e" stroke="#14532d" stroke-width="2"/>
 </g>
 <g transform="translate(462 204)">
  <ellipse cx="0" cy="0" rx="22" ry="14" fill="#d97706"/><circle cx="-18" cy="-12" r="10" fill="#f59e0b"/>
  <path d="M-22-20l-4-12 8 8M-14-20l4-12-8 8" fill="#f59e0b"/><path d="M-12 12v12M10 12v12" stroke="#92400e" stroke-width="3.5" stroke-linecap="round"/>
 </g>
 <g id="awEvap" opacity="0" stroke="#7dd3fc" stroke-width="3.5" stroke-linecap="round" fill="none">
  <path d="M86 220C80 192 92 166 86 138"/><polygon points="80,142 86,128 92,142" fill="#7dd3fc" stroke="none"/>
  <path d="M138 222C132 194 144 168 138 140"/><polygon points="132,144 138,130 144,144" fill="#7dd3fc" stroke="none"/>
 </g>
 <g id="awTransp" opacity="0" stroke="#34d399" stroke-width="3.5" stroke-linecap="round" fill="none">
  <path d="M324 122C318 98 304 82 292 70"/><polygon points="287,76 286,62 299,68" fill="#34d399" stroke="none"/>
  <circle cx="338" cy="100" r="3.5" fill="#a7f3d0" stroke="none"/><circle cx="352" cy="88" r="3.5" fill="#a7f3d0" stroke="none"/>
 </g>
 <g id="awVapTokens" opacity="0"><circle id="awV0" cx="86" cy="218" r="4" fill="#bae6fd"/><circle id="awV1" cx="138" cy="218" r="4.5" fill="#bae6fd"/><circle id="awV2" cx="324" cy="122" r="4" fill="#a7f3d0"/></g><g id="awCloud" opacity=".3">
  <path d="M168 78C168 58 192 48 210 58C224 40 258 42 268 60C286 58 298 74 290 88H174C164 86 164 80 168 78Z" fill="#e2e8f0" stroke="#94a3b8" stroke-width="2"/>
 </g>
 <g id="awRainTokens" opacity="0" fill="#38bdf8" stroke="#e0f2fe" stroke-width="1"><path d="M194 94q-5 9 0 13q5-4 0-13"/><path d="M228 92q-5 9 0 13q5-4 0-13"/><path d="M257 90q-5 9 0 13q5-4 0-13"/></g><g id="awSoilReturn" opacity="0"><path d="M232 220Q280 248 340 246" fill="none" stroke="#38bdf8" stroke-width="4" stroke-dasharray="6 4"/><path d="M330 239l10 7l-12 4" stroke="#38bdf8" stroke-width="3" fill="none"/></g><g id="awRain" opacity="0" stroke="#38bdf8" stroke-width="3" stroke-linecap="round">
  <path d="M196 98L188 132M224 100L216 138M252 98L244 134M276 100L268 136"/>
  <path d="M236 160L298 226" stroke-dasharray="5 5"/>
 </g>
 <g id="awAir" opacity="0">
  <path d="M376 146C404 132 426 132 444 148" stroke="#6ee7b7" stroke-width="3.5" fill="none"/><polygon points="440,141 450,152 436,152" fill="#6ee7b7"/>
  <path d="M442 184C418 198 396 198 374 184" stroke="#fdba74" stroke-width="3.5" fill="none"/><polygon points="378,191 368,180 382,180" fill="#fdba74"/>
  <text x="410" y="128" text-anchor="middle" fill="#6ee7b7" font-family="system-ui,sans-serif" font-size="15" font-weight="800">O₂</text>
  <text x="410" y="212" text-anchor="middle" fill="#fdba74" font-family="system-ui,sans-serif" font-size="15" font-weight="800">CO₂</text><g id="awGasTokens" opacity="0"><circle id="awG0" cx="376" cy="146" r="5" fill="#6ee7b7"/><circle id="awG1" cx="442" cy="184" r="5" fill="#fdba74"/></g>
 </g>`
}
function apply(L,set,k){
 L.one('#awEvap').style.opacity=['evap','transp','condense','full'].includes(k)?1:0
 L.one('#awTransp').style.opacity=['transp','condense','full'].includes(k)?1:0
 L.one('#awCloud').style.opacity=['condense','precip','full'].includes(k)?1:.32
 L.one('#awRain').style.opacity=['precip','full'].includes(k)?1:0
 L.one('#awAir').style.opacity=['air','full'].includes(k)?1:0;L.one('#awVapTokens').style.opacity=0;L.one('#awRainTokens').style.opacity=0;L.one('#awGasTokens').style.opacity=0;L.one('#awSoilReturn').style.opacity=k==='full'?1:0
 L.show('drop',1)
}
scene('air-water-exchange',{
 set:{},
 things:['drop'],
 draw:L=>L.full('<g stroke="none">'+art()+'</g>')+L.piece('drop',cycleTap,[498,52,96,96],{tap:'Water drop switch',also:'disabled'}),
 states:Object.fromEntries(['calm','air','evap','transp','condense','precip','full'].map(k=>[k,(L,set)=>apply(L,set,k)])),
 moves:{
  exchangeAir:{from:'calm',to:'air',ms:2700,play:L=>[[L.one('#awAir'),[{opacity:0},{opacity:1,offset:.3},{opacity:1}],0,2700],[L.one('#awGasTokens'),[{opacity:0},{opacity:1,offset:.2},{opacity:0,offset:.95},{opacity:0}],700,2700],[L.one('#awG0'),[{transform:'translate(0,0)'},{transform:'translate(68px,-2px)'}],700,2700],[L.one('#awG1'),[{transform:'translate(0,0)'},{transform:'translate(-68px,2px)'}],700,2700]]},
  liftWater:{from:'air',to:'transp',ms:3000,play:L=>[[L.one('#awAir'),[{opacity:1},{opacity:0,offset:.22},{opacity:0}],0,3000],[L.one('#awEvap'),[{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'translateY(0)',offset:.65},{opacity:1,transform:'translateY(0)'}],0,3000],[L.one('#awTransp'),[{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'translateY(0)'}],400,3000],[L.one('#awVapTokens'),[{opacity:0},{opacity:1,offset:.19},{opacity:0}],800,3000],[L.one('#awV0'),[{transform:'translateY(0)'},{transform:'translateY(-75px)'}],800,3000],[L.one('#awV1'),[{transform:'translateY(0)'},{transform:'translateY(-72px)'}],980,3000],[L.one('#awV2'),[{transform:'translate(0,0)'},{transform:'translate(-25px,-48px)'}],1000,3000]]},
  makeCloud:{from:'transp',to:'condense',ms:3000,play:L=>[[L.one('#awCloud'),[{opacity:.32,transform:'scale(.86)',transformBox:'fill-box',transformOrigin:'center'},{opacity:1,transform:'scale(1)',transformBox:'fill-box',transformOrigin:'center'}],600,3000],[L.one('#awVapTokens'),[{opacity:0},{opacity:.9,offset:.15},{opacity:0}],0,2500],[L.one('#awV0'),[{transform:'translate(0,-75px)'},{transform:'translate(124px,-141px)'}],0,2500],[L.one('#awV1'),[{transform:'translate(0,-72px)'},{transform:'translate(106px,-147px)'}],0,2500],[L.one('#awV2'),[{transform:'translate(-25px,-48px)'},{transform:'translate(-70px,-48px)'}],0,2500]]},
  rain:{from:'condense',to:'full',ms:3600,play:L=>[[L.one('#awRain'),[{opacity:0,transform:'translateY(-12px)'},{opacity:1,transform:'translateY(0)',offset:.45},{opacity:1,transform:'translateY(0)'}],0,3600],[L.one('#awRainTokens'),[{opacity:0,transform:'translateY(0)'},{opacity:1,offset:.1,transform:'translateY(8px)'},{opacity:1,offset:.9,transform:'translateY(122px)'},{opacity:0,transform:'translateY(130px)'}],0,2400],[L.one('#awSoilReturn'),[{opacity:0},{opacity:1}],2100,3600],[L.one('#awAir'),[{opacity:0},{opacity:1}],2900,3600]]}
 },
 cover:()=>box('0 0 560 300',art().replace('id="awEvap" opacity="0"','id="awEvap" opacity="1"').replace('id="awTransp" opacity="0"','id="awTransp" opacity="1"').replace('id="awCloud" opacity=".3"','id="awCloud" opacity="1"').replace('id="awRain" opacity="0"','id="awRain" opacity="1"'))
})
