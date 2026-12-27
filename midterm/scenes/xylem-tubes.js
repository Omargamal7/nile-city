// Root hairs, distinct narrow xylem vessels carrying coloured water, stem cross-section spots, wilted-to-firm recovery, and Nile lotus/papyrus.
const box=(v,b)=>pairKit.box(v,'<g stroke="none">'+b+'</g>','aria-hidden="true"')
const dyeTap=box('0 0 100 100','<path d="M28 24h44l-5 54a10 10 0 0 1-10 8H43a10 10 0 0 1-10-8z" fill="#e11d48" fill-opacity=".85" stroke="#ffe4e6" stroke-width="3.5"/><ellipse cx="50" cy="24" rx="22" ry="6" fill="#fda4af"/>')
function art(set){
 return `<defs>
  <linearGradient id="xtSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#102a43"/><stop offset="100%" stop-color="#1f4e68"/></linearGradient>
 </defs>
 <rect width="560" height="300" fill="url(#xtSky)"/>
 <rect y="212" width="560" height="88" fill="#3f2e21"/>
 <rect y="212" width="560" height="5" fill="#785a40"/>
 <g id="xtMain">
  <rect x="208" y="84" width="32" height="132" rx="10" fill="#86efac" stroke="#15803d" stroke-width="2.5"/>
  <path d="M217 214V90M231 214V90" stroke="#dcfce7" stroke-width="4" stroke-linecap="round"/>
  <g id="xtDyeLines" opacity="0" stroke="#e11d48" stroke-width="3.4" stroke-linecap="round">
   <path id="xtDyeStem" d="M217 254V92M231 254V92"/>
   <path id="xtDyeBranch" d="M217 132C194 124 176 112 162 106M231 116C254 108 272 96 286 90"/>
  </g>
  <g stroke="#d6bc9c" stroke-width="2.5" stroke-linecap="round" fill="none">
   <path d="M224 214V268M224 232L184 246M224 246L176 266M224 236L264 250M224 252L272 270"/>
   <path d="M184 246l-14-4M184 246l-12 8M264 250l14-4M264 250l12 8" stroke-width="1.8"/>
  </g>
  <g id="xtRootWater" opacity="0" fill="#fb7185" stroke="#fff" stroke-width="1"><circle cx="168" cy="240" r="4"/><circle cx="279" cy="245" r="4"/><circle cx="198" cy="272" r="4"/></g><circle id="xtToken" cx="217" cy="252" r="7" fill="#fb7185" stroke="#fff" stroke-width="2" opacity="0"/>
  <g id="xtLeafFirm">
   <path d="M212 136C174 122 146 98 158 84C174 78 202 102 214 128Z" fill="#22c55e" stroke="#14532d" stroke-width="2"/>
   <path id="xtVeinL" d="M210 130C188 118 172 104 162 94" stroke="#15803d" stroke-width="2.4" fill="none"/>
   <path d="M236 120C274 106 302 82 290 68C274 62 246 86 234 112Z" fill="#22c55e" stroke="#14532d" stroke-width="2"/>
   <path id="xtVeinR" d="M238 114C260 102 276 88 286 78" stroke="#15803d" stroke-width="2.4" fill="none"/>
  </g>
  <g id="xtLeafWilt" opacity="0">
   <path d="M212 138C180 148 158 174 166 188C180 190 198 166 212 144Z" fill="#84cc16" stroke="#3f6212" stroke-width="2"/>
   <path d="M236 124C268 134 290 160 282 174C268 176 250 152 236 130Z" fill="#84cc16" stroke="#3f6212" stroke-width="2"/>
  </g>
 </g>
 <g id="xtCut" opacity="0" transform="translate(356 64)">
  <rect width="166" height="128" rx="16" fill="#0f172a" stroke="#64748b" stroke-width="2"/>
  <circle cx="83" cy="64" r="42" fill="#bbf7d0" stroke="#15803d" stroke-width="3"/>
  <circle cx="83" cy="64" r="24" fill="#dcfce7"/>
  <g fill="#e11d48">
   <circle cx="83" cy="34" r="5"/><circle cx="109" cy="49" r="5"/><circle cx="109" cy="79" r="5"/>
   <circle cx="83" cy="94" r="5"/><circle cx="57" cy="79" r="5"/><circle cx="57" cy="49" r="5"/>
  </g>
 </g>
 <g id="xtNile" opacity="0" transform="translate(344 58)">
  <rect width="184" height="142" rx="16" fill="#0c4a6e" stroke="#38bdf8" stroke-width="2"/>
  <rect x="8" y="102" width="168" height="32" rx="8" fill="#0284c7"/>
  <ellipse cx="56" cy="108" rx="34" ry="11" fill="#22c55e" stroke="#14532d" stroke-width="2"/>
  <path d="M132 114V38M122 114V46M142 114V44" stroke="#4ade80" stroke-width="4" stroke-linecap="round"/>
  <path d="M132 38l-14-12M132 38l0-15M132 38l14-12" stroke="#86efac" stroke-width="2.5" stroke-linecap="round"/>
 </g>`
}
function apply(L,set,k){
 const dyed=['traced','cutSpots'].includes(k)
 L.one('#xtDyeLines').style.opacity=dyed?1:0;L.one('#xtRootWater').style.opacity=k==='roots'?1:0;for(const id of ['#xtDyeStem','#xtDyeBranch']){const e=L.one(id);e.style.strokeDasharray='none';e.style.strokeDashoffset='0'}
 L.one('#xtVeinL').setAttribute('stroke',dyed?'#e11d48':'#15803d')
 L.one('#xtVeinR').setAttribute('stroke',dyed?'#e11d48':'#15803d')
 L.one('#xtToken').style.opacity=k==='roots'||k==='traced'?1:0
 L.one('#xtToken').setAttribute('cy',k==='traced'?'102':'252')
 L.one('#xtCut').style.opacity=k==='cutSpots'?1:0
 L.one('#xtNile').style.opacity=k==='nilePlants'?1:0
 L.one('#xtLeafWilt').style.opacity=k==='wilted'?1:0
 L.one('#xtLeafFirm').style.opacity=k==='wilted'?0:1
 L.show('dye',1)
}
scene('xylem-tubes',{
 set:{nile:false},
 things:['dye'],
 draw:(L,set)=>L.full('<g stroke="none">'+art(set)+'</g>')+L.piece('dye',dyeTap,[68,58,96,96],{tap:'Coloured water beaker',also:'disabled'}),
 states:Object.fromEntries(['plain','roots','traced','cutSpots','wilted','firm','nilePlants'].map(k=>[k,(L,set)=>apply(L,set,k)])),
 moves:{
  absorb:{from:'plain',to:'roots',ms:2600,play:L=>[[L.one('#xtRootWater'),[{opacity:0,transform:'scale(1.12)',transformBox:'fill-box',transformOrigin:'center'},{opacity:1,transform:'scale(1)',offset:.45,transformBox:'fill-box',transformOrigin:'center'},{opacity:1,transform:'scale(1)',transformBox:'fill-box',transformOrigin:'center'}],0,2600],[L.one('#xtToken'),[{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'translateY(0)'}],1000,2600]]},
  climb:{from:'roots',to:'traced',ms:3600,play:L=>[[L.one('#xtToken'),[{transform:'translateY(0)'},{transform:'translateY(-150px)',offset:.8},{transform:'translateY(-150px)'}],0,3600],[L.one('#xtDyeLines'),[{opacity:0},{opacity:1,offset:.12},{opacity:1}],0,3600],[L.one('#xtDyeStem'),[{strokeDasharray:'170px',strokeDashoffset:'170px'},{strokeDasharray:'170px',strokeDashoffset:'0px',offset:.63},{strokeDasharray:'170px',strokeDashoffset:'0px'}],0,3600],[L.one('#xtDyeBranch'),[{strokeDasharray:'80px',strokeDashoffset:'80px'},{strokeDasharray:'80px',strokeDashoffset:'0px'}],2100,3600],[L.one('#xtVeinL'),[{stroke:'#15803d'},{stroke:'#e11d48'}],2600,3600],[L.one('#xtVeinR'),[{stroke:'#15803d'},{stroke:'#e11d48'}],2600,3600]]},
  slice:{from:'traced',to:'cutSpots',ms:2000,play:L=>[[L.one('#xtCut'),[{opacity:0,transform:'translate(356px,76px) scale(.9)'},{opacity:1,transform:'translate(356px,64px) scale(1)'}],0,2000]]},
  recover:{from:'wilted',to:'firm',ms:2200,play:L=>[[L.one('#xtLeafWilt'),[{opacity:1},{opacity:0}],0,1600],[L.one('#xtLeafFirm'),[{opacity:0},{opacity:1}],600,2200]]},
  showNile:{from:'firm',to:'nilePlants',ms:2000,play:L=>[[L.one('#xtNile'),[{opacity:0},{opacity:1}],0,2000]]},
  recoverNile:{from:'wilted',to:'nilePlants',ms:3900,play:L=>[[L.one('#xtLeafWilt'),[{opacity:1},{opacity:0,offset:.48},{opacity:0}],0,3900],[L.one('#xtLeafFirm'),[{opacity:0,transform:'scaleY(.8)',transformBox:'fill-box',transformOrigin:'center bottom'},{opacity:1,transform:'scaleY(1)',transformBox:'fill-box',transformOrigin:'center bottom',offset:.48},{opacity:1,transform:'scaleY(1)',transformBox:'fill-box',transformOrigin:'center bottom'}],300,3900],[L.one('#xtToken'),[{opacity:0,transform:'translateY(0)'},{opacity:1,transform:'translateY(-36px)',offset:.21},{opacity:1,transform:'translateY(-150px)',offset:.62},{opacity:0,transform:'translateY(-150px)'}],0,2500],[L.one('#xtNile'),[{opacity:0,transform:'translate(344px,78px)'},{opacity:1,transform:'translate(344px,58px)'}],2350,3900]]}
 },
 cover:set=>box('0 0 560 300',art(set).replace('id="xtDyeLines" opacity="0"','id="xtDyeLines" opacity="1"').replace('id="xtCut" opacity="0"','id="xtCut" opacity="1"'))
})
