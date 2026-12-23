// Cross-section art for ss02 (مظاهر سطح مصر). Stage is 560 by 300. Inspired by Ministry book p. 19.
const ink='#152b50'
const sky=`<rect width="560" height="300" fill="#a8edfa" stroke="none"/><circle cx="72" cy="54" r="24" fill="#ffd23f" stroke="#f0940f" stroke-width="4"/><path d="M135 56q12-18 32-12 16-20 40-6 22-4 26 18Z" fill="#fffdf4" stroke="none"/><path d="M350 48q10-14 26-10 14-14 32-4 18-4 22 14Z" fill="#fffdf4" stroke="none"/>`
const flatGround=`<g stroke="${ink}" stroke-width="3.5" stroke-linejoin="round"><rect x="20" y="176" width="256" height="104" rx="6" fill="#d98c4a"/><rect x="20" y="176" width="256" height="28" rx="4" fill="#f7cf86"/><rect x="20" y="218" width="256" height="22" fill="#b96d38" stroke="none"/></g>`
const mtnBlock=`<g stroke="${ink}" stroke-width="3.5" stroke-linejoin="round">
<path d="M284 176l42-62 34 38 44-76 48 56 38-36 50 80V280H284Z" fill="#c97242"/>
<path d="M326 114l16 18-16-2-12 12ZM404 76l22 26-22-4-16 18ZM490 96l18 22-20-2-12 14Z" fill="#fff3dc" stroke="none"/>
<rect x="284" y="218" width="256" height="22" fill="#a8572e" stroke="none"/>
<rect x="284" y="176" width="256" height="104" rx="4" fill="none"/>
</g>`
const mtnFlat=`<g stroke="${ink}" stroke-width="3.5" stroke-linejoin="round"><rect x="284" y="176" width="256" height="104" rx="6" fill="#d98c4a"/><rect x="284" y="176" width="256" height="28" rx="4" fill="#f7cf86"/><rect x="284" y="218" width="256" height="22" fill="#b96d38" stroke="none"/></g>`
const seaWater=`<path d="M20 184q32-8 64 0t64 0 64 0 64 0V204H20Z" fill="#4db7ec" stroke="${ink}" stroke-width="3"/>`
const crackArrows=`<g stroke="${ink}" stroke-width="2.5" stroke-linejoin="round">
<path d="M280 120V286" stroke="#ff5252" stroke-width="6" stroke-dasharray="9 6" fill="none"/>
<path d="M248 164l-14 0 0 28-14 0 21 26 21-26-14 0Z" fill="#fffdf4"/>
<path d="M312 214l14 0 0-34 14 0-21-26-21 26 14 0Z" fill="#ffd23f"/>
</g>`
const faultLabels=`<g font-family="Fredoka,system-ui,sans-serif" font-weight="600" stroke="none">
<rect x="336" y="24" width="194" height="32" rx="12" fill="#152b50"/><text x="433" y="45" text-anchor="middle" fill="#ffd23f" font-size="15">Cracked & pushed UP</text>
<rect x="44" y="132" width="176" height="32" rx="12" fill="#4db7ec" stroke="${ink}" stroke-width="2"/><text x="132" y="153" text-anchor="middle" fill="${ink}" font-size="15">Dropped DOWN</text>
</g>`
const outsideArt=`<g stroke="${ink}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
<rect x="20" y="120" width="520" height="160" rx="10" fill="#f7cf86"/>
<path d="M20 206q60-34 128-6 66 28 134 0t140-8 118 14V280H20Z" fill="#e5a95e" stroke="none"/>
<path d="M20 206q60-34 128-6 66 28 134 0t140-8 118 14" fill="none" stroke="#c7833a" stroke-width="4"/>
<path d="M210 120l30 88q26 18 52 0l30-88Z" fill="#4db7ec" opacity=".88" stroke="${ink}" stroke-width="3"/>
<path d="M244 120l14 78m24-78l-14 78" stroke="#c7f2ff" stroke-width="3" fill="none"/>
<path d="M380 156q26-14 52 0m-40 22q32-16 64 0" fill="none" stroke="#fffdf4" stroke-width="5"/>
<path d="M62 82q10-20 34-16 18-24 46-6 22-4 28 18 14 4 8 20H64q-12-4-2-16Z" fill="#7c96b8"/>
<path d="M90 106l-6 18m26-18l-6 18m26-18l-6 18" stroke="#4db7ec" stroke-width="4"/>
</g>`
const outsideLabels=`<g font-family="Fredoka,system-ui,sans-serif" font-weight="600" stroke="none">
<rect x="190" y="24" width="166" height="32" rx="12" fill="#4db7ec" stroke="${ink}" stroke-width="2"/><text x="273" y="45" text-anchor="middle" fill="${ink}" font-size="15">Water carves valleys</text>
<rect x="372" y="88" width="164" height="32" rx="12" fill="#ffd23f" stroke="${ink}" stroke-width="2"/><text x="454" y="109" text-anchor="middle" fill="${ink}" font-size="15">Wind shapes dunes</text>
</g>`
const wadiScene=`<rect width="560" height="300" fill="#b7efff" stroke="none"/>
<rect y="140" width="560" height="160" fill="#f7cf86" stroke="none"/>
<path d="M0 140l90-38 80 34 70-18V140Z" fill="#d98c4a" stroke="${ink}" stroke-width="3"/>
<path d="M320 140l80-30 90-14 70 44Z" fill="#d98c4a" stroke="${ink}" stroke-width="3"/>
<path d="M262 300Q248 228 286 176T278 52" fill="none" stroke="#c7833a" stroke-width="58" stroke-linecap="butt"/>
<path d="M262 300Q248 228 286 176T278 52" fill="none" stroke="#7fd8f5" stroke-width="20" stroke-linecap="butt" stroke-dasharray="14 10"/>
<path d="M0 54q280 22 560 0V0H0Z" fill="#4db7ec" stroke="${ink}" stroke-width="3"/>
<text x="280" y="34" text-anchor="middle" font-family="Fredoka,system-ui,sans-serif" font-weight="700" font-size="18" fill="#fff" stroke="none">Mediterranean Sea</text>
<rect x="190" y="242" width="180" height="32" rx="12" fill="#152b50"/><text x="280" y="263" text-anchor="middle" font-family="Fredoka,system-ui,sans-serif" font-weight="600" font-size="15" fill="#ffd23f" stroke="none">Dry valley in Sinai</text>`
const peakArrow=`<g stroke="none" font-family="Fredoka,system-ui,sans-serif" font-weight="700"><circle cx="404" cy="76" r="10" fill="#ffd23f" stroke="${ink}" stroke-width="3"/><rect x="330" y="22" width="148" height="32" rx="12" fill="#fa684e"/><text x="404" y="43" text-anchor="middle" fill="#fff" font-size="15">Highest peak?</text></g>`
