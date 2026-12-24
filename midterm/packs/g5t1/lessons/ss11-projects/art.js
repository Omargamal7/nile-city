// National projects SVG art for ss11. Stage is 560 by 300.
const ink='#152b50'
const skyBg=`<rect width="560" height="300" fill="#a8edfa" stroke="none"/><circle cx="280" cy="44" r="22" fill="#ffd23f" stroke="#f0940f" stroke-width="4"/>`
const splitLine=`<path d="M280 80V276" stroke="${ink}" stroke-width="3" stroke-dasharray="8 6" opacity=".45"/>`
const ship=(x,y,dir=1,s=1.7)=>`<g transform="translate(${x} ${y}) scale(${dir*s} ${s})" stroke="${ink}" stroke-width="2.6" stroke-linejoin="round"><path d="M-16 0h32l-6 10h-20Z" fill="#d94e34"/><rect x="-8" y="-11" width="12" height="11" fill="#fffdf4"/><rect x="4" y="-8" width="7" height="8" fill="#ffd23f"/></g>`
const fish=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})" fill="#ffd23f" stroke="${ink}" stroke-width="2"><ellipse cx="0" cy="0" rx="11" ry="6"/><polygon points="9,0 16,-5 16,5"/><circle cx="-5" cy="-1.5" r="1.4" fill="${ink}" stroke="none"/></g>`
const pondSide=`<rect x="0" y="92" width="280" height="36" fill="#2b7cb3" stroke="${ink}" stroke-width="3"/>
<rect x="0" y="128" width="280" height="172" fill="#45cf95" stroke="${ink}" stroke-width="3"/>
<g stroke="${ink}" stroke-width="3">${[0,1,2].map(c=>[0,1].map(r=>`<rect x="${22+c*82}" y="${142+r*48}" width="70" height="38" rx="8" fill="#4db7ec"/>`).join('')).join('')}</g>`
const fishInPonds=`<g>${[0,1,2].map(c=>[0,1].map(r=>fish(56+c*82,161+r*48,1.7)).join('')).join('')}</g>`
const canalSide=`<rect x="280" y="92" width="280" height="208" fill="#f6d591" stroke="${ink}" stroke-width="3"/>
<rect x="280" y="92" width="280" height="34" fill="#2b7cb3" stroke="${ink}" stroke-width="3"/>
<rect x="280" y="218" width="280" height="82" fill="#2b7cb3" stroke="${ink}" stroke-width="3"/>
<rect x="320" y="124" width="82" height="96" fill="#4db7ec" stroke="${ink}" stroke-width="3"/>
${ship(361,152,1)}${ship(361,196,-1)}`
// The old canal runs from sea to sea. The new lane (from x=b) leaves it and joins it again, as on the map on page 87.
const lanes=(a,b,y,h,w)=>`<g stroke="${ink}" stroke-width="3" stroke-linejoin="round"><path d="M${a} ${y}H${a+w}V${y+9}H${b+w}V${y+h-9}H${a+w}V${y+h}H${a}Z" fill="#4db7ec"/><rect x="${a+w}" y="${y+28}" width="${b-a-w}" height="${h-56}" rx="6" fill="#f6d591"/></g>
<g fill="none" stroke="#fffdf4" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path d="M${a+w/2} ${y+34}v-20m-9 9 9-10 9 10"/><path d="M${b+w/2} ${y+h-38}v20m-9-9 9 10 9-10"/></g>`
const newLane=lanes(320,440,124,96,82)+ship(361,186,1)+ship(481,154,-1)
const fishTag=`<g font-family="Fredoka,system-ui,sans-serif" font-weight="600" stroke="none"><rect x="24" y="248" width="232" height="34" rx="12" fill="#1f9d63"/><text x="140" y="271" text-anchor="middle" fill="#fff" font-size="19">Birket Ghalioun · fish</text></g>`
const canalTag=`<g font-family="Fredoka,system-ui,sans-serif" font-weight="600" stroke="none"><rect x="308" y="248" width="224" height="34" rx="12" fill="#152b50"/><text x="420" y="271" text-anchor="middle" fill="#ffd23f" font-size="19">Suez · both ways</text></g>`
const canalOnly=`<rect y="82" width="560" height="218" fill="#f6d591" stroke="${ink}" stroke-width="3"/>
<rect y="82" width="560" height="44" fill="#2b7cb3" stroke="${ink}" stroke-width="3"/>
<rect y="236" width="560" height="64" fill="#2b7cb3" stroke="${ink}" stroke-width="3"/>
${lanes(150,310,124,114,104)}${ship(202,196,1,2.2)}${ship(362,166,-1,2.2)}
<g font-family="Fredoka,system-ui,sans-serif" font-weight="600" font-size="21" fill="#fff" stroke="none"><text x="18" y="112">Mediterranean Sea</text><text x="18" y="280">Red Sea</text></g>`
const pondOnly=`<rect y="82" width="560" height="44" fill="#2b7cb3" stroke="${ink}" stroke-width="3"/>
<rect y="126" width="560" height="174" fill="#45cf95" stroke="${ink}" stroke-width="3"/>
<g stroke="${ink}" stroke-width="3">${[0,1,2].map(c=>[0,1].map(r=>`<rect x="${56+c*156}" y="${146+r*68}" width="132" height="52" rx="10" fill="#4db7ec"/>${fish(122+c*156,172+r*68,2.4)}`).join('')).join('')}</g>`
