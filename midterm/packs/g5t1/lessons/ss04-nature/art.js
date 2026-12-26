// Wild plants & nature reserve SVG art for ss04. Stage is 560 by 300.
const ink='#152b50'
const skyBg=`<rect width="560" height="300" fill="#a8edfa" stroke="none"/><circle cx="486" cy="48" r="24" fill="#ffd23f" stroke="#f0940f" stroke-width="4"/><path d="M56 54q10-16 28-10 14-18 36-4 20-4 22 14Z" fill="#fffdf4" stroke="none"/><rect y="186" width="560" height="114" fill="#f7cf86" stroke="none"/><path d="M0 194q140 16 280 0t280 0V300H0Z" fill="#45cf95" stroke="none"/><path d="M0 242q150-18 300 0t260-8V300H0Z" fill="#4db7ec" stroke="${ink}" stroke-width="3"/>`
const papyrus=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})" stroke="${ink}" stroke-width="3" stroke-linecap="round">
<path d="M0 0Q-6-42 0-78" fill="none" stroke="#1e8e68" stroke-width="6"/>
<path d="M0-78l-22-18M0-78l-14-26M0-78l-3-29M0-78l11-26M0-78l22-18M0-78l26-6M0-78l-26-6" stroke="#2fb87e" stroke-width="3.5"/>
<circle cx="0" cy="-78" r="5" fill="#ffd23f" stroke="${ink}" stroke-width="2"/>
</g>`
const cactus=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})" stroke="${ink}" stroke-width="3" stroke-linejoin="round">
<path d="M-9 0V-44q0-10 9-10t9 10V0Z" fill="#31b379"/>
<path d="M-9-22q-14 0-14-14v-8q0-6 5-6t5 6v8q0 4 4 4ZM9-16q14 0 14-14v-8q0-6-5-6t-5 6v8q0 4-4 4Z" fill="#31b379"/>
</g>`
const farmer=`<g transform="translate(418 148)" stroke="${ink}" stroke-width="3" stroke-linejoin="round">
<rect x="-14" y="10" width="28" height="36" rx="8" fill="#fa684e"/>
<circle cy="-6" r="14" fill="#e89b60"/>
<path d="M-20-12q20-20 40 0Z" fill="#ffd23f"/>
<path d="M14 20l26 24" stroke="#7e513a" stroke-width="5" stroke-linecap="round"/>
<path d="M-10 46v18m20-18v18" stroke="${ink}" stroke-width="5" stroke-linecap="round"/>
</g>`
const wildSide=`<g>${papyrus(92,238,1.1)}${papyrus(146,242,.9)}${cactus(228,214,.95)}</g>`
const farmSide=`<g>${farmer}<g stroke="${ink}" stroke-width="2.5" stroke-linejoin="round"><path d="M312 222h160v16H312Z" fill="#a86438"/><path d="M332 222v-16m26 16v-20m26 20v-18m26 18v-20" stroke="#2f9e66" stroke-width="4"/></g></g>`
const splitLine=`<path d="M280 76V236" stroke="${ink}" stroke-width="3" stroke-dasharray="8 6" opacity=".6"/>
<g font-family="Fredoka,system-ui,sans-serif" font-weight="600" stroke="none">
<rect x="74" y="80" width="128" height="30" rx="12" fill="#152b50"/><text x="138" y="100" text-anchor="middle" fill="#ffd23f" font-size="20">Wild bank</text>
<rect x="358" y="80" width="128" height="30" rx="12" fill="#fa684e"/><text x="422" y="100" text-anchor="middle" fill="#fff" font-size="20">Farm plot</text>
</g>`
const growPlants=`<g>${papyrus(100,244,1.2)}${papyrus(160,248,.95)}${cactus(390,214,1.05)}${cactus(450,214,.82)}</g>`
const gazelle=`<g transform="translate(262 192)" stroke="${ink}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
<ellipse cx="0" cy="0" rx="26" ry="13" fill="#e59a54"/>
<path d="M18-6l12-22 10 4-6 22Z" fill="#e59a54"/>
<circle cx="34" cy="-24" r="9" fill="#e59a54"/>
<path d="M32-32l-4-16m10 14l2-18" stroke="${ink}" stroke-width="3"/>
<path d="M-16 10l-4 24m12-22l-2 22m20-22l2 22m10-24l4 24" stroke="${ink}" stroke-width="4"/>
</g>`
const bird=`<g transform="translate(454 114)" stroke="${ink}" stroke-width="2.5" stroke-linejoin="round"><path d="M-18 6Q0-16 18 6Q0 16-18 6Z" fill="#fffdf4"/><path d="M-14 2Q-2-14 10 0" fill="#c7f2ff"/><path d="M18 4l12 2-12 5Z" fill="#ff9f1c"/></g>`
const fish=`<g transform="translate(160 272)" stroke="${ink}" stroke-width="2.5" stroke-linejoin="round"><path d="M-18 0Q0-14 18 0Q0 14-18 0Z" fill="#ffd23f"/><path d="M-16 0l-12-8v16Z" fill="#ff865f"/><circle cx="8" cy="-2" r="2.2" fill="${ink}" stroke="none"/></g>`
const reserveShield=`<g stroke-linejoin="round"><rect x="44" y="66" width="472" height="222" rx="22" fill="#45cf95" opacity=".16" stroke="#152b50" stroke-width="4" stroke-dasharray="12 8"/>
<g transform="translate(280 66)"><path d="M0-24l24 8v18q0 20-24 30-24-10-24-30V-16Z" fill="#ffd23f" stroke="${ink}" stroke-width="3.5"/><path d="M-9 2l6 6 13-14" fill="none" stroke="${ink}" stroke-width="4" stroke-linecap="round"/></g>
</g>`
const paperScroll=`<g transform="translate(280 146)" stroke="${ink}" stroke-width="3.5" stroke-linejoin="round"><rect x="-66" y="-44" width="132" height="88" rx="8" fill="#fff3c4"/><path d="M-46-20h92M-46 0h76M-46 20h60" stroke="#c7833a" stroke-width="4" stroke-linecap="round"/><rect x="-74" y="-50" width="148" height="14" rx="7" fill="#d98c4a"/><rect x="-74" y="36" width="148" height="14" rx="7" fill="#d98c4a"/></g>`
const wildTag=`<g font-family="Fredoka,system-ui,sans-serif" font-weight="600" stroke="none"><rect x="190" y="22" width="180" height="32" rx="12" fill="#152b50"/><text x="280" y="43" text-anchor="middle" fill="#ffd23f" font-size="20">No farmer</text></g>`
const safeTag=`<g font-family="Fredoka,system-ui,sans-serif" font-weight="600" stroke="none"><rect x="44" y="22" width="176" height="30" rx="12" fill="#1f9d63"/><text x="132" y="42" text-anchor="middle" fill="#fff" font-size="20">Protected reserve</text></g>`
const pill=(x,y,w,t,fill='#152b50',col='#fff',size=20)=>`<g stroke="none"><rect x="${x-w/2}" y="${y-17}" width="${w}" height="34" rx="12" fill="${fill}"/><text x="${x}" y="${y+7}" text-anchor="middle" font-family="Fredoka,system-ui,sans-serif" font-weight="600" font-size="${size}" fill="${col}">${t}</text></g>`
// What people make of wild plants. Book pages 31 and 32.
const reed=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke-linecap="round"><path d="M0 0V-104M-16 0Q-18-50-12-88M16 0Q18-46 12-84" stroke="#2f8f56" stroke-width="7"/><path d="M0-40Q24-48 30-72M0-58Q-24-64-30-88M-14-30Q-34-36-40-56M14-26Q34-32 40-50" stroke="#45b36b" stroke-width="6"/><path d="M0-104V-128M-12-88V-108M12-84V-104" stroke="#b9854a" stroke-width="12"/></g>`
const mat=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})" stroke="${ink}" stroke-width="3"><path d="M-62-24H62V24H-62Z" fill="#e8c06f"/><path d="M-62-8H62M-62 8H62" stroke="#b9854a"/><path d="M-44-24V24M-26-24V24M-8-24V24M10-24V24M28-24V24M46-24V24" stroke="#b9854a" stroke-dasharray="8 8"/></g>`
const useBg='<rect width="560" height="300" fill="#eaf8f0" stroke="none"/>'
const useReeds=useBg+reed(92,190,1.05)+mat(92,222)+pill(92,274,150,'Mats','#8a5a2c')
const usePaper='<path d="M186 30V280" stroke="#152b50" stroke-width="3" stroke-dasharray="8 6" opacity=".4"/>'+papyrus(280,190,1.3)+`<g transform="translate(280 218)" stroke="${ink}" stroke-width="3"><path d="M-52-24H52V24H-52Z" fill="#fff3c4"/><path d="M-58-30H-46V30H-58ZM46-30H58V30H46Z" fill="#d98c4a"/><path d="M-30-8H30M-30 6H14" stroke="#a9683f"/></g>`+pill(280,274,150,'Paper','#8a5a2c')
const useScent=`<path d="M374 30V280" stroke="${ink}" stroke-width="3" stroke-dasharray="8 6" opacity=".4"/><g stroke="${ink}" stroke-width="3" stroke-linejoin="round"><path d="M466 176V98" stroke="#2f8f56" stroke-width="6"/><path d="M466 150Q442 148 436 126 460 126 466 150ZM466 136Q490 134 496 112 472 112 466 136Z" fill="#45b36b"/>${[0,72,144,216,288].map(a=>`<ellipse cx="466" cy="62" rx="13" ry="20" fill="#d9a3f0" transform="rotate(${a} 466 82)"/>`).join('')}<circle cx="466" cy="82" r="11" fill="#ffd23f"/><path d="M404 200H446V246H404Z" fill="#fff"/><path d="M412 186H438V200H412Z" fill="#fa684e"/><path d="M425 211V235M413 223H437" stroke="#e2493b" stroke-width="7"/><path d="M490 206Q478 214 478 230 478 246 502 246 526 246 526 230 526 214 514 206Z" fill="#c9b6f5"/><path d="M494 190H510V206H494Z" fill="#7552db"/></g>${pill(466,274,182,'Medicine, perfume','#8a5a2c','#fff',19)}`
const needMat=useBg+`${mat(280,150,2.3)}<circle cx="280" cy="150" r="40" fill="#fff" stroke="${ink}" stroke-width="4"/><text x="280" y="170" text-anchor="middle" font-family="Fredoka,system-ui,sans-serif" font-weight="700" font-size="56" fill="${ink}">?</text>${pill(280,254,200,'You need a mat','#8a5a2c')}`
