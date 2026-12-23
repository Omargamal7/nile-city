// Civilization factors SVG art for ss05. Stage is 560 by 300.
const ink='#152b50'
const skyBg=`<rect width="560" height="300" fill="#a8edfa" stroke="none"/><circle cx="484" cy="52" r="26" fill="#ffd23f" stroke="#f0940f" stroke-width="4"/><rect y="182" width="560" height="118" fill="#f7cf86" stroke="none"/>`
const nileRiver=`<path d="M236 182q20 44-16 118h104q36-74 16-118Z" fill="#4db7ec" stroke="${ink}" stroke-width="3.5"/><path d="M278 196q8 24-6 48m16 10q8 18-4 36" fill="none" stroke="#c7f2ff" stroke-width="3" stroke-linecap="round"/>`
const banks=`<path d="M198 182h38q20 44-16 118h-58q36-74 36-118ZM340 182h42q0 44 36 118h-94q36-74 16-118Z" fill="#45cf95" stroke="none"/>`
const crossArrows=`<g stroke="${ink}" stroke-width="2.5" stroke-linejoin="round" font-family="Fredoka,system-ui,sans-serif" font-weight="600">
<path d="M280 120L156 80" stroke="#152b50" stroke-width="4" stroke-dasharray="8 6" fill="none"/>
<path d="M280 120L404 80" stroke="#152b50" stroke-width="4" stroke-dasharray="8 6" fill="none"/>
<path d="M280 120V60" stroke="#152b50" stroke-width="4" stroke-dasharray="8 6" fill="none"/>
<rect x="78" y="54" width="90" height="28" rx="11" fill="#fffdf4"/><text x="123" y="73" text-anchor="middle" fill="${ink}" font-size="14" stroke="none">Africa</text>
<rect x="235" y="28" width="90" height="28" rx="11" fill="#fffdf4"/><text x="280" y="47" text-anchor="middle" fill="${ink}" font-size="14" stroke="none">Europe</text>
<rect x="392" y="54" width="90" height="28" rx="11" fill="#fffdf4"/><text x="437" y="73" text-anchor="middle" fill="${ink}" font-size="14" stroke="none">Asia</text>
<circle cx="280" cy="120" r="14" fill="#fa684e"/><text x="280" y="125" text-anchor="middle" fill="#fff" font-size="11" stroke="none">EG</text>
</g>`
const naturalTag=`<g font-family="Fredoka,system-ui,sans-serif" font-weight="600" stroke="none"><rect x="26" y="120" width="154" height="30" rx="12" fill="#4db7ec" stroke="${ink}" stroke-width="2"/><text x="103" y="140" text-anchor="middle" fill="${ink}" font-size="14">Natural gifts</text></g>`
const pyramids=`<g stroke="${ink}" stroke-width="3.5" stroke-linejoin="round"><path d="M40 198l58-82 58 82Z" fill="#e5a95e"/><path d="M98 116l58 82H98Z" fill="#c7833a" stroke="none"/><path d="M40 198l58-82 58 82Z" fill="none"/><path d="M126 198l38-52 38 52Z" fill="#f7cf86"/></g>`
const crops=`<rect x="364" y="246" width="88" height="10" rx="4" fill="#a86438" stroke="${ink}" stroke-width="2"/><g stroke="#1f8e5d" stroke-width="4" stroke-linecap="round">${[0,1,2,3].map(i=>`<path d="M${376+i*22} 248v-24m-5-16l5-8 5 8"/>`).join('')}</g>`
const boat=`<g transform="translate(278 228)" stroke="${ink}" stroke-width="3" stroke-linejoin="round"><path d="M-26 0h52l-10 14h-32Z" fill="#b96d38"/><path d="M0 0v-30l20 22Z" fill="#fffdf4"/></g>`
const govShield=`<g transform="translate(458 156)" stroke="${ink}" stroke-width="3.5" stroke-linejoin="round"><path d="M0-28l28 10v20q0 22-28 34-28-12-28-34v-20Z" fill="#7552db"/><path d="M-10 2l7 7 15-16" fill="none" stroke="#ffd23f" stroke-width="4.5" stroke-linecap="round"/></g>`
const humanTag=`<g font-family="Fredoka,system-ui,sans-serif" font-weight="600" stroke="none"><rect x="378" y="88" width="160" height="28" rx="12" fill="#7552db"/><text x="458" y="107" text-anchor="middle" fill="#fff" font-size="14">People &amp; leaders</text></g>`
const builder=`<g transform="translate(152 232)" stroke="${ink}" stroke-width="3" stroke-linejoin="round"><rect x="-12" y="10" width="24" height="30" rx="7" fill="#fa684e"/><circle cy="-4" r="12" fill="#e89b60"/><path d="M-14-10h28v6h-28Z" fill="#ffd23f"/><path d="M-8 40v14m16-14v14" stroke="${ink}" stroke-width="4.5" stroke-linecap="round"/></g>`
const tradeShips=`<g stroke="${ink}" stroke-width="3" stroke-linejoin="round"><g transform="translate(186 150)"><path d="M-20 0h40l-8 10h-24Z" fill="#b96d38"/><path d="M0 0v-22l16 16Z" fill="#ffd23f"/></g><g transform="translate(374 150)"><path d="M-20 0h40l-8 10h-24Z" fill="#b96d38"/><path d="M0 0v-22l-16 16Z" fill="#79e2c1"/></g></g>`
