// Ptolemaic & Roman timeline SVG art for ss08. Stage is 560 by 300.
const ink='#152b50'
const skyBg=`<rect width="560" height="300" fill="#a8edfa" stroke="none"/><rect y="210" width="560" height="90" fill="#4db7ec" stroke="${ink}" stroke-width="3"/>`
const ship=(x,y,sailCol)=>`<g transform="translate(${x} ${y})" stroke="${ink}" stroke-width="3.5" stroke-linejoin="round"><path d="M-42 0h84l-16 20h-52Z" fill="#b96d38"/><path d="M0 0v-58" stroke="${ink}" stroke-width="5"/><path d="M0-54l38 38H0Z" fill="${sailCol}"/></g>`
const arriveScene=`<rect y="182" width="560" height="28" fill="#f7cf86" stroke="none"/>${ship(160,214,'#ffd23f')}<g transform="translate(410 156)" stroke="${ink}" stroke-width="3" stroke-linejoin="round"><rect x="-36" y="-26" width="72" height="52" rx="10" fill="#fa684e"/><path d="M-12-8l24 16m0-16l-24 16" stroke="#fff" stroke-width="5" stroke-linecap="round"/></g><g font-family="Fredoka,system-ui,sans-serif" font-weight="600" stroke="none"><rect x="78" y="42" width="164" height="34" rx="12" fill="#152b50"/><text x="160" y="65" text-anchor="middle" fill="#ffd23f" font-size="20">Alexander</text><rect x="328" y="42" width="164" height="34" rx="12" fill="#fa684e"/><text x="410" y="65" text-anchor="middle" fill="#fff" font-size="20">Persian rule</text></g>`
const stepBox=(x,col,body)=>`<g transform="translate(${x} 138)" stroke="${ink}" stroke-width="3.5" stroke-linejoin="round"><rect x="-58" y="-68" width="116" height="136" rx="16" fill="${col}"/>${body}</g>`
const t1=stepBox(78,'#ffe9a8','<path d="M-24 16h48l-10 14h-28Z" fill="#b96d38"/><path d="M0 16v-44l26 30Z" fill="#fa684e"/>')
const t2=stepBox(212,'#c7f2ff','<path d="M-16 32l8-64h16l8 64Z" fill="#fffdf4"/><circle cx="0" cy="-38" r="10" fill="#ffd23f"/>')
const t3=stepBox(348,'#ffc8bd','<path d="M-28 16l24-36 16 14 16-24" fill="none" stroke="#b01328" stroke-width="6" stroke-linecap="round"/><path d="M-32 30h64" stroke="#152b50" stroke-width="5" stroke-linecap="round"/>')
const t4=stepBox(482,'#c9f5df','<path d="M0-38l30 12v20q0 22-30 34-30-12-30-34v-20Z" fill="#45cf95"/><path d="M-10 0l7 7 15-16" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>')
const timeLine=`<path d="M136 138h18M270 138h20M406 138h18" stroke="${ink}" stroke-width="4" stroke-linecap="round"/>`
const timeLabels=`<g font-family="Fredoka,system-ui,sans-serif" font-weight="700" stroke="none" text-anchor="middle" fill="#fff" font-size="18">
<rect x="20" y="226" width="116" height="32" rx="11" fill="#152b50"/><text x="78" y="248">Alexander</text>
<rect x="154" y="226" width="116" height="32" rx="11" fill="#152b50"/><text x="212" y="248">Ptolemies</text>
<rect x="290" y="226" width="116" height="32" rx="11" fill="#b01328"/><text x="348" y="248">31 BC</text>
<rect x="424" y="226" width="116" height="32" rx="11" fill="#1f9d63"/><text x="482" y="248">641 AD</text>
</g>`
const actiumScene=`<g>${ship(156,196,'#c7f2ff')}${ship(404,196,'#fa684e')}<g transform="translate(280 120)" stroke="${ink}" stroke-width="3.5" stroke-linejoin="round"><circle r="38" fill="#ffd23f"/><text x="0" y="8" text-anchor="middle" font-family="Fredoka,system-ui,sans-serif" font-weight="700" font-size="22" fill="${ink}" stroke="none">31 BC</text></g></g>`
const revoltScene=`<rect y="182" width="560" height="28" fill="#f7cf86" stroke="none"/><g transform="translate(280 144)" stroke="${ink}" stroke-width="3.5" stroke-linejoin="round"><rect x="-124" y="-56" width="248" height="112" rx="20" fill="#ffc8bd"/><path d="M-64-36v32m0 14v4M0-42v38m0 14v4M64-36v32m0 14v4" stroke="#b01328" stroke-width="8" stroke-linecap="round"/><text x="0" y="42" text-anchor="middle" font-family="Fredoka,system-ui,sans-serif" font-weight="700" font-size="22" fill="#152b50" stroke="none">Unfair Roman rule</text></g>`
