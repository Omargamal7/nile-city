// A line on the floor, a letter tile, and the hamza that comes down. Book pages 63, 78 and 109.
const {box,p,g,big}=ruleKit
const glyph=(t,x,y,size,fill)=>`<text x="${x}" y="${y}" text-anchor="middle" direction="rtl" font-family="Noto Naskh Arabic,serif" font-weight="700" font-size="${size}" fill="${fill}" stroke="none">${t}</text>`
const floor=box('0 0 560 300',`<rect width="560" height="300" fill="#e8f3ff" stroke="none"/><rect y="232" width="560" height="68" fill="#ffdf9a" stroke="none"/>${p('M0 232H560','none',6)}`)
const tile=(t,col)=>box('0 0 180 180',p('M14 10H166Q172 10 172 16V164Q172 170 166 170H14Q8 170 8 164V16Q8 10 14 10Z',col,5)+glyph(t,90,118,96,'#152b50'))
const hamza=box('0 0 140 130',glyph('ء',70,112,170,'#c9412a'))
const post=box('0 0 60 170',p('M18 8Q30 2 42 8V162H18Z','#335c9b',4))
const pitch=box('0 0 560 300',`<rect width="560" height="300" fill="#bfeaf7" stroke="none"/><rect y="120" width="560" height="180" fill="#45cf95" stroke="none"/>${p('M280 120V300M0 210H560','none',4,'#fff')}<circle cx="280" cy="210" r="46" fill="none" stroke="#fff" stroke-width="4"/>${pairKit.person(130,190,0)}${pairKit.person(430,190,1)}<circle cx="280" cy="212" r="13" fill="#fff" stroke="#152b50" stroke-width="3.500"/>`)
const idea=box('0 0 560 300',`<rect width="560" height="300" fill="#fff0cf" stroke="none"/><rect y="232" width="560" height="68" fill="#d9b382" stroke="none"/>${pairKit.person(180,180,0,false,'#5f7a4a','#45603a')}${p('M330 120Q300 60 360 44 420 34 432 88 436 118 408 138V162H356V138Q338 136 330 120Z','#ffd23f',5)}${p('M358 176H406M364 190H400','none',6)}${p('M300 60 276 46M384 18V-4M462 66 488 54','none',6,'#f0940f')}`)
const cup=box('0 0 560 300',`<rect width="560" height="300" fill="#e9f7ef" stroke="none"/><rect y="222" width="560" height="78" fill="#d9b382" stroke="none"/>${p('M200 70H360L338 240H222Z','#dff3ff',5)}<path d="M205 88H355L336 236H224Z" fill="#6fbdf0" stroke="none"/>${p('M200 70H360','none',5)}`)
