// National projects SVG art for ss11. Stage is 560 by 300.
const ink='#152b50'
const skyBg=`<rect width="560" height="300" fill="#a8edfa" stroke="none"/><circle cx="280" cy="44" r="22" fill="#ffd23f" stroke="#f0940f" stroke-width="4"/>`
const splitLine=`<path d="M280 80V276" stroke="${ink}" stroke-width="3" stroke-dasharray="8 6" opacity=".45"/>`
const ship=(x,y,dir=1)=>`<g transform="translate(${x} ${y}) scale(${dir} 1)" stroke="${ink}" stroke-width="2.6" stroke-linejoin="round"><path d="M-16 0h32l-6 10h-20Z" fill="#d94e34"/><rect x="-8" y="-11" width="12" height="11" fill="#fffdf4"/><rect x="4" y="-8" width="7" height="8" fill="#ffd23f"/></g>`
const fish=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})" fill="#ffd23f" stroke="${ink}" stroke-width="2"><ellipse cx="0" cy="0" rx="11" ry="6"/><polygon points="9,0 16,-5 16,5"/><circle cx="-5" cy="-1.5" r="1.4" fill="${ink}" stroke="none"/></g>`
const pondSide=`<rect x="0" y="92" width="280" height="36" fill="#2b7cb3" stroke="${ink}" stroke-width="3"/>
<rect x="0" y="128" width="280" height="172" fill="#45cf95" stroke="${ink}" stroke-width="3"/>
<g stroke="${ink}" stroke-width="3">${[0,1,2].map(c=>[0,1].map(r=>`<rect x="${22+c*82}" y="${142+r*48}" width="70" height="38" rx="8" fill="#4db7ec"/>`).join('')).join('')}</g>`
const fishInPonds=`<g>${[0,1,2].map(c=>[0,1].map(r=>fish(56+c*82,161+r*48,.85)).join('')).join('')}</g>`
const canalSide=`<rect x="280" y="92" width="280" height="208" fill="#f6d591" stroke="${ink}" stroke-width="3"/>
<rect x="280" y="92" width="280" height="34" fill="#2b7cb3" stroke="${ink}" stroke-width="3"/>
<rect x="280" y="218" width="280" height="82" fill="#2b7cb3" stroke="${ink}" stroke-width="3"/>
<rect x="382" y="124" width="44" height="96" fill="#4db7ec" stroke="${ink}" stroke-width="3"/>
${ship(404,154,1)}${ship(404,194,-1)}`
const newLane=`<rect x="382" y="124" width="44" height="96" fill="#4db7ec" stroke="${ink}" stroke-width="3"/>
<rect x="434" y="124" width="44" height="96" fill="#4db7ec" stroke="${ink}" stroke-width="3"/>
<rect x="426" y="126" width="8" height="92" fill="#f6d591" stroke="none"/>
<path d="M404 196v-52m-6 8l6-9 6 9" fill="none" stroke="#fffdf4" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M456 144v52m-6-8l6 9 6-9" fill="none" stroke="#fffdf4" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
${ship(404,174,1)}${ship(456,166,-1)}`
const fishTag=`<g font-family="Fredoka,system-ui,sans-serif" font-weight="600" stroke="none"><rect x="24" y="248" width="232" height="34" rx="12" fill="#1f9d63"/><text x="140" y="271" text-anchor="middle" fill="#fff" font-size="19">Ghalioun · Fish farm</text></g>`
const canalTag=`<g font-family="Fredoka,system-ui,sans-serif" font-weight="600" stroke="none"><rect x="308" y="248" width="224" height="34" rx="12" fill="#152b50"/><text x="420" y="271" text-anchor="middle" fill="#ffd23f" font-size="19">Suez · Two-way ships</text></g>`
const canalOnly=`<rect y="82" width="560" height="218" fill="#f6d591" stroke="${ink}" stroke-width="3"/>
<rect y="82" width="560" height="44" fill="#2b7cb3" stroke="${ink}" stroke-width="3"/>
<rect y="236" width="560" height="64" fill="#2b7cb3" stroke="${ink}" stroke-width="3"/>
<rect x="216" y="124" width="56" height="114" fill="#4db7ec" stroke="${ink}" stroke-width="3"/>
<rect x="288" y="124" width="56" height="114" fill="#4db7ec" stroke="${ink}" stroke-width="3"/>
<path d="M244 214v-66m-7 9l7-10 7 10M316 146v66m-7-9l7 10 7-10" fill="none" stroke="#fffdf4" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
${ship(244,186,1)}${ship(316,174,-1)}`
const pondOnly=`<rect y="82" width="560" height="44" fill="#2b7cb3" stroke="${ink}" stroke-width="3"/>
<rect y="126" width="560" height="174" fill="#45cf95" stroke="${ink}" stroke-width="3"/>
<g stroke="${ink}" stroke-width="3">${[0,1,2].map(c=>[0,1].map(r=>`<rect x="${56+c*156}" y="${146+r*68}" width="132" height="52" rx="10" fill="#4db7ec"/>${fish(122+c*156,172+r*68,1.1)}`).join('')).join('')}</g>`
const visionOnly=`<rect y="196" width="560" height="104" fill="#45cf95" stroke="${ink}" stroke-width="3"/>
<g stroke="#1f8e5d" stroke-width="6" stroke-linecap="round">${[0,1,2,3].map(i=>`<path d="M${56+i*28} 234v-46m-6-12l6-9 6 9"/>`).join('')}</g>
<rect x="206" y="212" width="148" height="62" rx="12" fill="#4db7ec" stroke="${ink}" stroke-width="3.5"/>
${fish(280,243,1.2)}
<rect x="382" y="212" width="154" height="62" rx="12" fill="#2b7cb3" stroke="${ink}" stroke-width="3.5"/>
${ship(459,246,1)}`
