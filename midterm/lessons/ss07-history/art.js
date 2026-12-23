// Historical kingdoms SVG art for ss07. Stage is 560 by 300.
const ink='#152b50'
const skyBg=`<rect width="560" height="300" fill="#a8edfa" stroke="none"/><circle cx="490" cy="48" r="24" fill="#ffd23f" stroke="#f0940f" stroke-width="4"/><rect y="206" width="560" height="94" fill="#f7cf86" stroke="none"/>`
const whiteCrown=`<g transform="translate(50 80)" stroke="${ink}" stroke-width="3.5" stroke-linejoin="round"><path d="M-24 22Q-22-46 0-58q22 12 24 80Z" fill="#fffdf4"/><circle cx="0" cy="-60" r="8" fill="#fffdf4"/></g>`
const redCrown=`<g transform="translate(50 80)" stroke="${ink}" stroke-width="3.5" stroke-linejoin="round"><path d="M-24 22v-36h26v-36h22v72Z" fill="#fa684e"/><path d="M-12-14q-20-26-4-40" fill="none" stroke="#fa684e" stroke-width="6" stroke-linecap="round"/></g>`
const doubleCrown=`<g transform="translate(280 160)" stroke="${ink}" stroke-width="3.5" stroke-linejoin="round"><path d="M-30 28v-42h32v-42h28v84Z" fill="#fa684e"/><path d="M-14-14Q-12-72 8-82q18 10 20 68Z" fill="#fffdf4"/><circle cx="8" cy="-84" r="9" fill="#ffd23f"/></g>`
const uniteTag=`<g font-family="Fredoka,system-ui,sans-serif" font-weight="600" stroke="none"><rect x="172" y="16" width="216" height="34" rx="12" fill="#152b50"/><text x="280" y="39" text-anchor="middle" fill="#ffd23f" font-size="20">United · 3200 BC</text></g>`
const splitTag=`<g font-family="Fredoka,system-ui,sans-serif" font-weight="600" stroke="none"><rect x="108" y="218" width="124" height="32" rx="12" fill="#fffdf4" stroke="${ink}" stroke-width="2"/><text x="170" y="240" text-anchor="middle" fill="${ink}" font-size="19">South</text><rect x="328" y="218" width="124" height="32" rx="12" fill="#fa684e"/><text x="390" y="240" text-anchor="middle" fill="#fff" font-size="19">North</text></g>`
const card=(x,col,icon)=>`<g transform="translate(${x} 166)" stroke="${ink}" stroke-width="3.5" stroke-linejoin="round"><rect x="-74" y="-88" width="148" height="176" rx="18" fill="${col}"/>${icon}</g>`
const pyrIcon=`<path d="M-46 28L0-46 46 28Z" fill="#ffd23f"/><path d="M0-46L46 28H0Z" fill="#e5a95e" stroke="none"/><path d="M-46 28L0-46 46 28Z" fill="none"/>`
const canalIcon=`<rect x="-52" y="4" width="104" height="28" rx="8" fill="#4db7ec"/><g transform="translate(0 0)"><path d="M-28 4h56l-10 14h-36Z" fill="#b96d38"/><path d="M0 4v-40l26 30Z" fill="#fffdf4"/></g>`
const shieldIcon=`<path d="M0-48l40 14v28q0 30-40 46-40-16-40-46v-28Z" fill="#ffd23f"/><path d="M-14 2l10 10 20-24" fill="none" stroke="${ink}" stroke-width="5" stroke-linecap="round"/>`
const threeCards=`<g>${card(102,'#ffe9a8',pyrIcon)}${card(280,'#c7f2ff',canalIcon)}${card(458,'#d7c7ff',shieldIcon)}</g>`
const cardLabs=`<g font-family="Fredoka,system-ui,sans-serif" font-weight="700" stroke="none" text-anchor="middle" fill="${ink}" font-size="19">
<text x="102" y="230">Old · Pyramids</text><text x="280" y="230">Middle · Trade</text><text x="458" y="230">New · Army</text>
</g>`
const greatPyr=`<g stroke="${ink}" stroke-width="4" stroke-linejoin="round"><path d="M130 220L280 56 430 220Z" fill="#ffd23f"/><path d="M280 56L430 220H280Z" fill="#e5a95e" stroke="none"/><path d="M130 220L280 56 430 220Z" fill="none"/></g>`
const bigShield=`<g stroke="${ink}" stroke-width="3.5" stroke-linejoin="round"><path d="M280 62l72 24v46q0 52-72 80-72-28-72-80V86Z" fill="#7552db"/><path d="M254 136l18 18 36-42" fill="none" stroke="#ffd23f" stroke-width="7" stroke-linecap="round"/></g>`
