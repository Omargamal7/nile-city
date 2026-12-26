// Adam's day in the village, and a postman's day. Book pages 65, 80 and 126.
const {box,p,g,sky,boy,girl,paper,row}=ruleKit
const village=box('0 0 560 300',sky+`<path d="M0 190Q140 170 280 190T560 186V300H0Z" fill="#45cf95" stroke="none"/>${p('M360 120H480V214H360Z','#fff0cf',4)}${p('M346 124 420 74 494 124Z','#c9512f',4)}${p('M404 164H436V214H404Z','#7a5a8c',4)}${p('M250 210V150','none',9,'#8a5a3c')}<circle cx="250" cy="128" r="36" fill="#1f9d63" stroke="#152b50" stroke-width="4"/><circle cx="238" cy="120" r="7" fill="#f0453a"/><circle cx="262" cy="134" r="7" fill="#f0453a"/>`)
const fog=box('0 0 560 300','<rect width="560" height="300" fill="#dfe5ee" opacity=".93" stroke="none"/><text x="280" y="190" text-anchor="middle" stroke="none" fill="#152b50" font-family="Fredoka,system-ui,sans-serif" font-weight="700" font-size="120">?</text>')
const street=box('0 0 560 300',sky+`<rect y="206" width="560" height="94" fill="#9aa3b2" stroke="none"/>${p('M340 80H520V240H340Z','#ffb0a0',4)}${p('M326 86 430 30 534 86Z','#8a4a5c',4)}${p('M404 158H456V240H404Z','#335c9b',4)}${p('M358 110H390V144H358ZM472 110H504V144H472Z','#fffdf4',3)}`)
const env=box('0 0 90 62',p('M5 5H85V57H5Z','#fffdf4',4)+p('M5 5 45 36 85 5','none',4))
const post=box('0 0 170 200',g(80,96,pairKit.person(0,0,2,false,'#335c9b','#1f3d6d'),1.05))
const one=who=>box('0 0 170 200',who(80,96,1.05))
const pagePart=([k,lines,en])=>`<section class="wlPart ${k}">${lines.map(l=>`<p lang="ar" dir="rtl">${l}</p>`).join('')}<small>${en}</small></section>`
// The plan before he writes: [the word he hears, what stands on the card].
const plan=[['When','When and where?'],['What came first','What came first?'],['What came next','What came next?'],['How','How did you feel?'],['Your name','Your name and the date']]
const joinWords=[['في البداية','at first'],['لاحقًا','later'],['لذلك','so'],['وأخيرًا','and at last']]
const planCard=`<ol class="plCard">${plan.map(([,t])=>`<li class="plRow"><i></i>${t}</li>`).join('')}</ol><div class="plJoin">${joinWords.map(([a,e])=>`<div><b lang="ar" dir="rtl">${a}</b><small>${e}</small></div>`).join('')}</div>`
