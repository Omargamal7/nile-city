// Underground mining & minerals SVG art for ss09a. Stage is 560 by 300.
const ink='#152b50'
const skyBg=`<rect width="560" height="122" fill="#a8edfa" stroke="none"/><rect y="122" width="560" height="178" fill="#8b5a3c" stroke="none"/><rect y="114" width="560" height="18" fill="#f7cf86" stroke="${ink}" stroke-width="3"/>`
const rockCover=`<rect x="0" y="132" width="560" height="168" fill="#704832" stroke="none"/><path d="M56 176h86M228 214h104M410 184h88M124 252h94M342 256h90" stroke="#533322" stroke-width="6" stroke-linecap="round"/>`
const pockets=`<g stroke="${ink}" stroke-width="3.5" stroke-linejoin="round">
<polygon points="104,196 138,224 114,258 74,244 76,208" fill="#ffd23f"/>
<polygon points="280,192 318,214 304,256 254,254 244,214" fill="#9fb2c7"/>
<polygon points="456,196 490,222 474,258 428,248 426,212" fill="#c3afff"/>
</g>`
const mineLabels=`<g font-family="Fredoka,system-ui,sans-serif" font-weight="700" stroke="none" text-anchor="middle" font-size="19">
<rect x="44" y="262" width="124" height="30" rx="11" fill="#152b50"/><text x="106" y="283" fill="#ffd23f">Gold</text>
<rect x="218" y="262" width="124" height="30" rx="11" fill="#152b50"/><text x="280" y="283" fill="#d4e6fa">Iron</text>
<rect x="394" y="262" width="124" height="30" rx="11" fill="#152b50"/><text x="456" y="283" fill="#e6dcff">Phosphate</text>
</g>`
const products=`<g stroke="${ink}" stroke-width="3.5" stroke-linejoin="round">
<g transform="translate(106 60) scale(1.35)"><circle r="22" fill="none" stroke="#ffd23f" stroke-width="8"/><circle r="22" fill="none" stroke="${ink}" stroke-width="2.5"/><polygon points="0,-32 10,-22 0,-12 -10,-22" fill="#4db7ec"/></g>
<g transform="translate(280 60) scale(1.35)"><circle r="24" fill="#9fb2c7"/><circle r="10" fill="#a8edfa"/><path d="M0-32v10M0 22v10M-32 0h10M22 0h10" stroke="${ink}" stroke-width="6" stroke-linecap="round"/></g>
<g transform="translate(456 60) scale(1.35)"><rect x="-24" y="-22" width="48" height="48" rx="10" fill="#fffdf4"/><path d="M0 14V-8m0 8q-14-4-14-14 14 0 14 14Zm0-4q14-4 14-14-14 0-14 14Z" fill="#45cf95" stroke="${ink}" stroke-width="2.5"/></g>
</g>`
const linkLines=`<path d="M106 100v86M280 100v86M456 100v86" stroke="#fffdf4" stroke-width="4" stroke-dasharray="8 6" fill="none"/>`
const digTag=`<g font-family="Fredoka,system-ui,sans-serif" font-weight="600" stroke="none"><rect x="164" y="138" width="232" height="32" rx="12" fill="#fa684e"/><text x="280" y="160" text-anchor="middle" fill="#fff" font-size="19">Dug from underground</text></g>`
const goldOnly=`<g stroke="${ink}" stroke-width="3.5" stroke-linejoin="round"><polygon points="280,170 330,204 304,254 246,246 238,198" fill="#ffd23f"/><g transform="translate(280 60) scale(1.35)"><circle r="26" fill="none" stroke="#ffd23f" stroke-width="9"/><circle r="26" fill="none" stroke="${ink}" stroke-width="2.5"/><polygon points="0,-36 12,-24 0,-12 -12,-24" fill="#4db7ec"/></g><path d="M280 106v58" stroke="#fffdf4" stroke-width="5" stroke-dasharray="8 6" fill="none"/></g>`
const phosOnly=`<g stroke="${ink}" stroke-width="3.5" stroke-linejoin="round"><polygon points="280,170 330,204 304,254 246,246 238,198" fill="#c3afff"/><g transform="translate(280 60) scale(1.35)"><rect x="-28" y="-26" width="56" height="54" rx="10" fill="#fffdf4"/><path d="M0 16V-10m0 10q-16-4-16-16 16 0 16 16Zm0-4q16-4 16-16-16 0-16 16Z" fill="#45cf95" stroke="${ink}" stroke-width="2.5"/></g><path d="M280 106v58" stroke="#fffdf4" stroke-width="5" stroke-dasharray="8 6" fill="none"/></g>`
