// Fresh vs salty water SVG art for ss10. Stage is 560 by 300.
const ink='#152b50'
const skyBg=`<rect width="560" height="300" fill="#a8edfa" stroke="none"/><circle cx="280" cy="48" r="24" fill="#ffd23f" stroke="#f0940f" stroke-width="4"/>`
const splitLine=`<path d="M280 86V278" stroke="${ink}" stroke-width="3" stroke-dasharray="8 6" opacity=".45"/>`
const freshSide=`<rect x="0" y="204" width="280" height="96" fill="#45cf95" stroke="${ink}" stroke-width="3"/>
<rect x="0" y="236" width="280" height="64" fill="#4db7ec" stroke="${ink}" stroke-width="3"/>
<g transform="translate(88 158)" stroke="${ink}" stroke-width="3.5" stroke-linejoin="round"><path d="M-20-26h40l-6 54h-28Z" fill="#fffdf4"/><path d="M-16-4h32l-4 30h-24Z" fill="#7fd8f5" stroke="none"/></g>
<g stroke="#1f8e5d" stroke-width="5" stroke-linecap="round">${[0,1,2].map(i=>`<path d="M${172+i*22} 226v-36m-5-14l5-8 5 8"/>`).join('')}</g>`
const saltySide=`<rect x="280" y="204" width="280" height="96" fill="#2b7cb3" stroke="${ink}" stroke-width="3"/>
<path d="M300 226q22-12 44 0t44 0 44 0 44 0 44 0" fill="none" stroke="#c7f2ff" stroke-width="4" stroke-linecap="round"/>
<g transform="translate(420 144)" stroke="${ink}" stroke-width="3.5" stroke-linejoin="round"><polygon points="-28,28 0,-28 28,28" fill="#fffdf4"/><circle cx="-12" cy="14" r="4" fill="#c7f2ff" stroke="none"/><circle cx="10" cy="18" r="4" fill="#c7f2ff" stroke="none"/></g>`
const freshTag=`<g font-family="Fredoka,system-ui,sans-serif" font-weight="600" stroke="none"><rect x="44" y="248" width="192" height="34" rx="12" fill="#1f9d63"/><text x="140" y="271" text-anchor="middle" fill="#fff" font-size="19">Fresh · Drink &amp; farm</text></g>`
const saltyTag=`<g font-family="Fredoka,system-ui,sans-serif" font-weight="600" stroke="none"><rect x="330" y="248" width="180" height="34" rx="12" fill="#152b50"/><text x="420" y="271" text-anchor="middle" fill="#c7f2ff" font-size="19">Salty · Sea water</text></g>`
const cleanShield=`<g stroke-linejoin="round"><path d="M140 82l26 9v18q0 20-26 30-26-10-26-30V91Z" fill="#ffd23f" stroke="${ink}" stroke-width="3.5"/><path d="M130 108l7 7 14-16" fill="none" stroke="${ink}" stroke-width="4" stroke-linecap="round"/></g>`
const plantScene=`<rect y="196" width="560" height="104" fill="#2b7cb3" stroke="${ink}" stroke-width="3"/>
<g transform="translate(280 156)" stroke="${ink}" stroke-width="3.5" stroke-linejoin="round"><rect x="-92" y="-42" width="184" height="84" rx="16" fill="#fffdf4"/><path d="M-54 6h46m0 0l-12-12m12 12l-12 12" fill="none" stroke="#4db7ec" stroke-width="6" stroke-linecap="round"/><circle cx="38" cy="6" r="20" fill="#7fd8f5"/><path d="M32 6l4 4 9-10" fill="none" stroke="${ink}" stroke-width="4" stroke-linecap="round"/></g>
<g font-family="Fredoka,system-ui,sans-serif" font-weight="600" stroke="none"><rect x="172" y="226" width="216" height="34" rx="12" fill="#152b50"/><text x="280" y="249" text-anchor="middle" fill="#ffd23f" font-size="19">Sea → Drinking water</text></g>`
const nileScene=`<rect y="182" width="560" height="118" fill="#45cf95" stroke="${ink}" stroke-width="3"/><path d="M210 182q26 48-20 118h180q46-70 20-118Z" fill="#4db7ec" stroke="${ink}" stroke-width="3.5"/><g transform="translate(280 132)" stroke="${ink}" stroke-width="3.5" stroke-linejoin="round"><path d="M0-36q28 42 28 60a28 28 0 0 1-56 0q0-18 28-60Z" fill="#7fd8f5"/></g>`
