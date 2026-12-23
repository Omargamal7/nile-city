// Crisp globe art for ss01 (موقع مصر الفلكي). Stage is 560 by 300.
const ink='#152b50'
const space=`<rect width="560" height="300" fill="#21335f" stroke="none"/>${[[42,36],[96,248],[472,42],[518,224],[130,62],[440,264],[205,22],[365,274]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3" fill="#fff" opacity=".8" stroke="none"/>`).join('')}`
const earthBase=`<clipPath id="ss01c"><circle cx="280" cy="150" r="118"/></clipPath>
<circle cx="280" cy="150" r="118" fill="#4db7ec" stroke="none"/>
<g clip-path="url(#ss01c)" stroke="${ink}" stroke-width="2.5" stroke-linejoin="round">
<path d="M210 28q32-8 66 4l22 18-16 18-24-4-16 16-26-4-14-26Z" fill="#45cf95"/>
<path d="M298 66q42-10 92 6l12 42-22 16-18-8-22 24-24-42-22-14Z" fill="#45cf95"/>
<path d="M214 96q36-10 78-4l22 22 14 38q8 30-14 58l-20 42q-18 12-30-6l-8-38-14-24-30-10q-20-26 2-78Z" fill="#45cf95"/>
<path d="M276 92h26l8 24-30 2Z" fill="#fa684e" stroke="${ink}" stroke-width="2.5"/>
<path d="M296 90l18 28-4 6-18-28Z" fill="#4db7ec" stroke="none"/>
</g>
<circle cx="280" cy="150" r="118" fill="none" stroke="${ink}" stroke-width="5"/>`
const latLines=`<g clip-path="url(#ss01c)" fill="none">
<ellipse cx="280" cy="60" rx="84" ry="11" stroke="#c7f2ff" stroke-width="3" opacity=".8"/>
<ellipse cx="280" cy="108" rx="112" ry="13" stroke="#ff865f" stroke-width="5" stroke-dasharray="10 6"/>
<ellipse cx="280" cy="150" rx="119" ry="15" stroke="#ffd23f" stroke-width="7"/>
<ellipse cx="280" cy="192" rx="112" ry="13" stroke="#c7f2ff" stroke-width="3" stroke-dasharray="10 6" opacity=".85"/>
<ellipse cx="280" cy="240" rx="84" ry="11" stroke="#c7f2ff" stroke-width="3" opacity=".8"/>
</g>`
const latLabels=`<g font-family="Fredoka,system-ui,sans-serif" font-weight="600" stroke="none">
<rect x="410" y="135" width="136" height="30" rx="12" fill="#ffd23f"/><text x="478" y="156" text-anchor="middle" fill="${ink}" font-size="21">Equator</text>
<rect x="410" y="92" width="136" height="30" rx="12" fill="#ff865f"/><text x="478" y="113" text-anchor="middle" fill="${ink}" font-size="21">Cancer</text>
<rect x="410" y="45" width="124" height="28" rx="11" fill="#2b4c85" stroke="#c7f2ff" stroke-width="2"/><text x="472" y="64" text-anchor="middle" fill="#e6f9ff" font-size="19">Smaller</text>
</g>`
const lonLines=`<g clip-path="url(#ss01c)" fill="none">
<path d="M280 32Q206 150 280 268" stroke="#ffffff" stroke-width="3" opacity=".55"/>
<path d="M280 32Q354 150 280 268" stroke="#ffffff" stroke-width="3" opacity=".55"/>
<path d="M280 32Q166 150 280 268" stroke="#ffffff" stroke-width="3" opacity=".4"/>
<path d="M280 32Q394 150 280 268" stroke="#ffffff" stroke-width="3" opacity=".4"/>
<path d="M280 32Q244 150 280 268" stroke="#79e2c1" stroke-width="7"/>
</g>`
const lonLabels=`<g font-family="Fredoka,system-ui,sans-serif" font-weight="600" stroke="none">
<rect x="14" y="135" width="134" height="30" rx="12" fill="#79e2c1"/><text x="81" y="156" text-anchor="middle" fill="${ink}" font-size="21">Greenwich</text>
<circle cx="280" cy="32" r="5" fill="#fff"/><text x="280" y="19" text-anchor="middle" fill="#fff" font-size="17">N Pole</text>
<circle cx="280" cy="268" r="5" fill="#fff"/><text x="280" y="290" text-anchor="middle" fill="#fff" font-size="17">S Pole</text>
</g>`
const pin=`<g transform="translate(290 100)"><path d="M0 0C-10-12-10-24 0-24S10-12 0 0Z" fill="#ffd23f" stroke="${ink}" stroke-width="3"/><circle cy="-14" r="4" fill="${ink}" stroke="none"/></g>`
const cancerGlow=`<g clip-path="url(#ss01c)" fill="none"><ellipse cx="280" cy="108" rx="112" ry="13" stroke="#ffffff" stroke-width="12" opacity=".75"/><ellipse cx="280" cy="108" rx="112" ry="13" stroke="#ff5252" stroke-width="6" stroke-dasharray="10 6"/></g>`
const eqGlow=`<g clip-path="url(#ss01c)" fill="none"><ellipse cx="280" cy="150" rx="119" ry="15" stroke="#ffffff" stroke-width="10" opacity=".45"/><ellipse cx="280" cy="150" rx="119" ry="15" stroke="#ffd23f" stroke-width="6"/></g>`
const greenGlow=`<g clip-path="url(#ss01c)" fill="none"><path d="M280 32Q244 150 280 268" stroke="#ffffff" stroke-width="11" opacity=".45"/><path d="M280 32Q244 150 280 268" stroke="#79e2c1" stroke-width="7"/></g>`
const egyptTag=`<g font-family="Fredoka,system-ui,sans-serif" font-weight="700" stroke="none"><rect x="14" y="64" width="106" height="30" rx="12" fill="#fa684e"/><text x="67" y="85" text-anchor="middle" fill="#fff" font-size="16">Egypt</text><path d="M120 82L272 104" stroke="#fa684e" stroke-width="3" stroke-dasharray="6 5" fill="none"/></g>`
