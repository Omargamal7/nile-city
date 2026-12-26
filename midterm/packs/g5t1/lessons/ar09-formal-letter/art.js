// The letter travels to the headteacher. Book pages 19, 34 and 111.
const {box,p,g,boy,teacher,paper,row}=ruleKit
const office=box('0 0 560 300',`<rect width="560" height="300" fill="#fff0e0" stroke="none"/><rect y="236" width="560" height="64" fill="#c98f56" stroke="none"/>${p('M376 30H470V88H376Z','#fff')}${p('M392 74 412 48 428 64 440 54 456 74Z','#ffd23f',3)}`)
const desk=box('0 0 560 300',p('M316 176H524V262H316Z','#b5764a',4)+p('M300 168H540V190H300Z','#a9683f',4))
const env=box('0 0 110 76',p('M6 6H104V70H6Z','#fffdf4',4)+p('M6 6 55 44 104 6','none',4)+`<circle cx="55" cy="44" r="8" fill="#e2493b" stroke="#152b50" stroke-width="3"/>`)
const smile=box('0 0 90 80',p('M10 8H80Q86 8 86 14V48Q86 54 80 54H44L30 72V54H10Q4 54 4 48V14Q4 8 10 8Z','#c9f5df',4)+p('M26 30 40 42 64 18','none',7,'#1f9d63'))
const huh=box('0 0 90 80',p('M10 8H80Q86 8 86 14V48Q86 54 80 54H44L30 72V54H10Q4 54 4 48V14Q4 8 10 8Z','#fff',4)+`<text x="45" y="46" text-anchor="middle" stroke="none" fill="#152b50" font-family="Fredoka,system-ui,sans-serif" font-weight="700" font-size="40">?</text>`)
const one=(who,...a)=>box('0 0 170 200',who(80,96,1.05,...a))
const letterPart=([k,lines,en])=>`<section class="wlPart ${k}">${lines.map(l=>`<p lang="ar" dir="rtl">${l}</p>`).join('')}<small>${en}</small></section>`
// The plan before he writes: [the word he hears, what stands on the card].
const plan=[['Who','Who is it for?'],['What do','What do you want?'],['Why','Why?'],['What is','What is your idea?'],['Please','Please, thank you, your name and the date']]
const joinWords=[['في البداية','at first'],['لاحقًا','later'],['لذلك','so'],['وأخيرًا','and at last']]
const planCard=`<ol class="plCard">${plan.map(([,t])=>`<li class="plRow"><i></i>${t}</li>`).join('')}</ol><div class="plJoin">${joinWords.map(([a,e])=>`<div><b lang="ar" dir="rtl">${a}</b><small>${e}</small></div>`).join('')}</div>`
