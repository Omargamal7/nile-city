// Civilization factors SVG art for ss05. Stage is 560 by 300.
const ink='#152b50'
const skyBg=`<rect width="560" height="300" fill="#a8edfa" stroke="none"/><circle cx="484" cy="52" r="26" fill="#ffd23f" stroke="#f0940f" stroke-width="4"/><rect y="182" width="560" height="118" fill="#f7cf86" stroke="none"/>`
const nileRiver=`<path d="M236 182q20 44-16 118h104q36-74 16-118Z" fill="#4db7ec" stroke="${ink}" stroke-width="3.5"/><path d="M278 196q8 24-6 48m16 10q8 18-4 36" fill="none" stroke="#c7f2ff" stroke-width="3" stroke-linecap="round"/>`
const banks=`<path d="M198 182h38q20 44-16 118h-58q36-74 36-118ZM340 182h42q0 44 36 118h-94q36-74 16-118Z" fill="#45cf95" stroke="none"/>`
const crossArrows=`<g font-family="Fredoka,system-ui,sans-serif" font-weight="600" text-anchor="middle" font-size="21">
<path d="M262 118L176 92M298 118L372 92M280 104V60" stroke="${ink}" stroke-width="4" stroke-dasharray="8 6" fill="none"/>
${[['Africa',120,82],['Europe',280,38],['Asia',428,82]].map(([w,x,y])=>`<rect x="${x-52}" y="${y-22}" width="104" height="38" rx="13" fill="#fffdf4" stroke="${ink}" stroke-width="3"/><text x="${x}" y="${y+5}" fill="${ink}" stroke="none">${w}</text>`).join('')}
<rect x="236" y="104" width="88" height="36" rx="13" fill="#fa684e" stroke="${ink}" stroke-width="3"/><text x="280" y="129" fill="#fff" stroke="none">Egypt</text></g>`
const naturalTag=`<g font-family="Fredoka,system-ui,sans-serif" font-weight="600" stroke="none"><rect x="14" y="246" width="166" height="38" rx="13" fill="#4db7ec" stroke="${ink}" stroke-width="3"/><text x="97" y="272" text-anchor="middle" fill="${ink}" font-size="21">Natural gifts</text></g>`
const pyramids=`<g stroke="${ink}" stroke-width="3.5" stroke-linejoin="round"><path d="M40 198l58-82 58 82Z" fill="#e5a95e"/><path d="M98 116l58 82H98Z" fill="#c7833a" stroke="none"/><path d="M40 198l58-82 58 82Z" fill="none"/><path d="M126 198l38-52 38 52Z" fill="#f7cf86"/></g>`
const crops=`<g stroke="#1f8e5d" stroke-width="4.5" stroke-linecap="round" fill="none">${[0,1,2].map(i=>`<path d="M${352+i*17} ${236}v-30m-6 16l6-7 6 7m-12-10l6-7 6 7"/>`).join('')}</g>`
const boat=`<g transform="translate(278 228)" stroke="${ink}" stroke-width="3" stroke-linejoin="round"><path d="M-26 0h52l-10 14h-32Z" fill="#b96d38"/><path d="M0 0v-30l20 22Z" fill="#fffdf4"/></g>`
const govShield=`<g stroke="${ink}" stroke-width="3.5" stroke-linejoin="round"><path d="M398 128L464 92 530 128Z" fill="#7552db"/><path d="M406 128h116v14H406ZM404 206h120v14H404Z" fill="#fffdf4"/>${[414,440,466,492].map(x=>`<path d="M${x} 142h20v64h-20Z" fill="#fff3c4"/>`).join('')}<circle cx="464" cy="114" r="7" fill="#ffd23f" stroke="none"/></g>`
const humanTag=`<g font-family="Fredoka,system-ui,sans-serif" font-weight="600" stroke="none"><rect x="342" y="250" width="204" height="38" rx="13" fill="#7552db"/><text x="444" y="276" text-anchor="middle" fill="#fff" font-size="21">People &amp; leaders</text></g>`
const builder=ruleKit.g(142,236,pairKit.person(0,0,1,false,'#fa684e','#c9412a'),.52)
const tradeShips=`<g stroke="${ink}" stroke-width="3" stroke-linejoin="round"><g transform="translate(186 150)"><path d="M-20 0h40l-8 10h-24Z" fill="#b96d38"/><path d="M0 0v-22l16 16Z" fill="#ffd23f"/></g><g transform="translate(374 150)"><path d="M-20 0h40l-8 10h-24Z" fill="#b96d38"/><path d="M0 0v-22l-16 16Z" fill="#79e2c1"/></g></g>`
