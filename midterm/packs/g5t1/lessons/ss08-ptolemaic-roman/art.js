// Ptolemaic & Roman timeline SVG art for ss08. Stage is 560 by 300.
const ink='#152b50'
const skyBg=`<rect width="560" height="300" fill="#a8edfa" stroke="none"/><rect y="210" width="560" height="90" fill="#4db7ec" stroke="${ink}" stroke-width="3"/>`
const ship=(x,y,sailCol)=>`<g transform="translate(${x} ${y})" stroke="${ink}" stroke-width="3.5" stroke-linejoin="round"><path d="M-42 0h84l-16 20h-52Z" fill="#b96d38"/><path d="M0 0v-58" stroke="${ink}" stroke-width="5"/><path d="M0-54l38 38H0Z" fill="${sailCol}"/></g>`
const who=(x,y,s,i,shirt,trim)=>`<g transform="translate(${x} ${y}) scale(${s})">${pairKit.person(0,0,i,false,shirt,trim)}</g>`
const straw=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})" stroke="${ink}" stroke-width="4" stroke-linejoin="round"><path d="M-56-40Q0-62 56-40 0-26-56-40ZM-28-46Q-24-74 0-74 24-74 28-46 0-38-28-46Z" fill="#f0c95a"/></g>`
const helmet=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})" stroke="${ink}" stroke-width="4" stroke-linejoin="round"><path d="M-10-70Q0-98 34-84 48-60 40-34L28-40Q32-62-10-70Z" fill="#fa684e"/><path d="M-34-34Q-34-72 0-72 34-72 34-34L22-38H-22Z" fill="#ffd23f"/></g>`
const pill=(x,y,w,t,fill,col='#fff')=>`<g stroke="none"><rect x="${x-w/2}" y="${y-17}" width="${w}" height="34" rx="12" fill="${fill}"/><text x="${x}" y="${y+7}" text-anchor="middle" font-family="Fredoka,system-ui,sans-serif" font-weight="600" font-size="20" fill="${col}">${t}</text></g>`
const sand=`<rect y="196" width="560" height="104" fill="#f7cf86" stroke="none"/>`
const arriveScene=sand+who(120,148,1.1,0,'#e8e2d0','#a52a20')+helmet(120,146,1.1)+who(356,152,1,1,'#2a9d6f','#1c6e4e')+straw(356,130,.8)+who(462,152,1,0,'#c98242','#8a5a3c')+straw(462,130,.8)+pill(120,264,150,'Alexander','#152b50','#ffd23f')+pill(409,264,150,'Egyptians','#152b50')+pill(409,34,190,'Persian rule','#c9412a')
const stepBox=(x,col,body)=>`<g transform="translate(${x} 138)" stroke="${ink}" stroke-width="3.5" stroke-linejoin="round"><rect x="-58" y="-68" width="116" height="136" rx="16" fill="${col}"/>${body}</g>`
const t1=stepBox(78,'#ffe9a8',`<g transform="translate(0 26) scale(.95)"><ellipse cx="0" cy="-24" rx="30" ry="28" fill="#e89b60"/><path d="M-11-22V-17M11-22V-17M-8-8Q0-2 8-8" fill="none" stroke-linecap="round"/></g>${helmet(0,36,.95)}`)
const t2=stepBox(212,'#c7f2ff','<path d="M-16 32l8-64h16l8 64Z" fill="#fffdf4"/><circle cx="0" cy="-38" r="10" fill="#ffd23f"/>')
const t3=stepBox(348,'#ffc8bd','<path d="M-38-22 0-48 38-22Z" fill="#fffdf4"/><path d="M-28-18V26M-9-18V26M9-18V26M28-18V26" stroke-width="13" stroke-linecap="butt"/><path d="M-28-18V26M-9-18V26M9-18V26M28-18V26" stroke="#fffdf4" stroke-width="7" stroke-linecap="butt"/><path d="M-42 26h84v14h-84Z" fill="#fffdf4"/>')
const t4=stepBox(482,'#c9f5df','<path d="M0-38l30 12v20q0 22-30 34-30-12-30-34v-20Z" fill="#45cf95"/><path d="M-10 0l7 7 15-16" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>')
const timeLine=`<path d="M136 138h18M270 138h20M406 138h18" stroke="${ink}" stroke-width="4" stroke-linecap="round"/>`
const slots=[78,212,348,482].map(x=>`<rect x="${x-58}" y="70" width="116" height="136" rx="16" fill="#ffffff88" stroke="${ink}" stroke-width="3" stroke-dasharray="9 8"/>`).join('')
const lab1=pill(78,232,120,'Alexander','#152b50','#ffd23f')+pill(212,232,120,'Ptolemies','#152b50')
const timeLabels=pill(348,232,120,'Romans','#b01328')+pill(482,232,120,'641 AD','#1c7a50')+pill(280,34,110,'31 BC','#ffd23f',ink)+`<path d="M280 54V120" stroke="${ink}" stroke-width="4" stroke-dasharray="7 6"/>`
const big=(x,col)=>`<g transform="translate(${x} 0) scale(1.45)">${ship(0,142,col)}</g>`
const actiumScene=`<g>${big(130,'#c7f2ff')}${big(430,'#fa684e')}</g>`+pill(280,40,220,'Actium · 31 BC','#ffd23f',ink)
const bang=(x,y)=>`<path d="M${x} ${y}v18m0 12v2" stroke="#b01328" stroke-width="8" stroke-linecap="round"/>`
const revoltScene=sand+who(150,160,1.05,0,'#c98242','#8a5a3c')+who(280,160,1.05,1,'#2a9d6f','#1c6e4e')+who(410,160,1.05,0,'#e8e2d0','#a9683f')+straw(150,138,.85)+straw(280,138,.85)+straw(410,138,.85)+bang(215,84)+bang(345,84)+pill(280,34,230,'Unfair Roman rule','#c9412a')
