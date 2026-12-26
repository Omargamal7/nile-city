// Renewable vs non-renewable energy SVG art for ss09b. Stage is 560 by 300.
const ink='#152b50'
const skyBg=`<rect width="560" height="300" fill="#a8edfa" stroke="none"/><rect y="206" width="560" height="94" fill="#45cf95" stroke="${ink}" stroke-width="3"/>`
const dirtySide=`<g stroke="${ink}" stroke-width="3.5" stroke-linejoin="round">
<rect x="64" y="138" width="66" height="80" rx="10" fill="#32395f"/>
<rect x="58" y="156" width="78" height="12" rx="4" fill="#fa684e"/>
<polygon points="154,218 190,174 226,218" fill="#535c6e"/>
<circle cx="96" cy="96" r="18" fill="#9ea8b8" stroke="none"/>
<circle cx="122" cy="76" r="22" fill="#b4bcc9" stroke="none"/>
<circle cx="152" cy="64" r="16" fill="#c9ced6" stroke="none"/>
</g>`
const dirtyTag=`<g font-family="Fredoka,system-ui,sans-serif" font-weight="600" stroke="none"><rect x="38" y="236" width="194" height="34" rx="12" fill="#32395f"/><text x="135" y="259" text-anchor="middle" fill="#ffc8bd" font-size="19">Runs out · Pollutes</text></g>`
const cleanSide=`<g stroke="${ink}" stroke-width="3.5" stroke-linejoin="round">
<circle cx="348" cy="76" r="26" fill="#ffd23f" stroke="#f0940f" stroke-width="4"/>
<polygon points="304,204 328,158 398,158 378,204" fill="#2b4c85"/>
<path d="M322 181h66M348 158l-14 46M372 158l-14 46" stroke="#79e2c1" stroke-width="2.5"/>
<path d="M348 204v16" stroke="${ink}" stroke-width="5"/>
<path d="M466 220v-96" stroke="#fffdf4" stroke-width="8"/>
<path d="M466 220v-96" stroke="${ink}" stroke-width="2.5"/>
<circle cx="466" cy="124" r="8" fill="#ffd23f"/>
<path d="M466 124l-42-16M466 124l26-38M466 124l18 42" stroke="#fffdf4" stroke-width="8" stroke-linecap="round"/>
<path d="M466 124l-42-16M466 124l26-38M466 124l18 42" stroke="${ink}" stroke-width="2.5" stroke-linecap="round"/>
<g transform="translate(-11 0)"><path d="M500 150h24l14 70h-38Z" fill="#c9ced6"/>
<path d="M522 156q18 14 18 62" fill="none" stroke="#fffdf4" stroke-width="15" stroke-linecap="round"/><path d="M522 156q18 14 18 62" fill="none" stroke="#2f9be0" stroke-width="10" stroke-linecap="round" stroke-dasharray="16 9"/>
<path d="M496 221q8-7 16 0t16 0 16 0 12-2" fill="none" stroke="#2f9be0" stroke-width="5" stroke-linecap="round"/>
</g>
</g>`
const cleanTag=`<g font-family="Fredoka,system-ui,sans-serif" font-weight="600" stroke="none"><rect x="306" y="236" width="218" height="34" rx="12" fill="#1f9d63"/><text x="415" y="259" text-anchor="middle" fill="#fff" font-size="19">Clean · Never ends</text></g>`
const benban=`<g stroke="${ink}" stroke-width="3.5" stroke-linejoin="round"><circle cx="280" cy="70" r="34" fill="#ffd23f" stroke="#f0940f" stroke-width="5"/>
<polygon points="116,222 156,154 276,154 244,222" fill="#2b4c85"/><polygon points="284,222 316,154 444,154 412,222" fill="#2b4c85"/>
<path d="M142 188h118M302 188h122" stroke="#79e2c1" stroke-width="3"/>
</g>`
const oilDrum=`<g transform="translate(280 148)" stroke="${ink}" stroke-width="3.5" stroke-linejoin="round"><rect x="-46" y="-56" width="92" height="112" rx="12" fill="#32395f"/><rect x="-54" y="-26" width="108" height="18" rx="5" fill="#fa684e"/><circle cx="14" cy="-84" r="16" fill="#b4bcc9" stroke="none"/><circle cx="-10" cy="-100" r="12" fill="#c9ced6" stroke="none"/></g>`
const splitLine=`<path d="M280 34V274" stroke="${ink}" stroke-width="3" stroke-dasharray="8 6" opacity=".4"/>`
const pill=(x,y,w,t,fill='#152b50',col='#fff',size=20)=>`<g stroke="none"><rect x="${x-w/2}" y="${y-17}" width="${w}" height="34" rx="12" fill="${fill}"/><text x="${x}" y="${y+7}" text-anchor="middle" font-family="Fredoka,system-ui,sans-serif" font-weight="600" font-size="${size}" fill="${col}">${t}</text></g>`
// The wind station at Zaafarana, beside the Red Sea.
const mill=(x,y,s,a)=>`<g transform="translate(${x} ${y}) scale(${s})" stroke-linecap="round" stroke-linejoin="round"><path d="M-6 0-3-120H3L6 0Z" fill="#fff" stroke="${ink}" stroke-width="3"/><g transform="translate(0 -122) rotate(${a})">${[0,120,240].map(r=>`<path d="M0 0Q12-28 0-66-8-28 0 0Z" fill="#fff" stroke="${ink}" stroke-width="3" transform="rotate(${r})"/>`).join('')}<circle r="8" fill="#ffd23f" stroke="${ink}" stroke-width="3"/></g></g>`
const windFarm=`<rect width="560" height="300" fill="#a8edfa" stroke="none"/><path d="M0 196Q120 170 250 190T430 200L560 176V300H0Z" fill="#f7cf86" stroke="${ink}" stroke-width="3"/><path d="M400 300Q392 236 460 216T560 204V300Z" fill="#4db7ec" stroke="${ink}" stroke-width="3"/>${mill(80,236,1.05,10)}${mill(190,222,.95,40)}${mill(296,240,1.1,75)}${mill(392,206,.8,20)}<path d="M20 52h62q16 0 14-14M34 72h108q18 0 16-16M430 60h70q16 0 14-14" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/>${pill(170,274,170,'Zaafarana','#152b50','#ffd23f')}${pill(488,264,110,'Red Sea','#152b50')}`
