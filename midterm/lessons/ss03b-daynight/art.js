// Pictures are SVG strings. A full stage is 560 by 300. Colours and outline match the rest of the game.
const ink='#152b50'
const sun='<circle cx="62" cy="150" r="44" fill="#ffd23f" stroke="#f0940f" stroke-width="5"/>'+[0,1,2].map(i=>`<path d="M122 ${100+i*50}H196" stroke="#ffd23f" stroke-width="9" fill="none"/>`).join('')
const space=`<rect width="560" height="300" fill="#26356b" stroke="none"/>${[[250,30],[330,268],[520,40],[540,190],[230,250],[478,282],[300,18]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3" fill="#fff" stroke="none"/>`).join('')}${sun}`
// The Earth from above the North Pole. The sun is on the left, so the left half is always the bright half.
const globe=`<circle cx="110" cy="110" r="100" fill="#4db7ec" stroke="${ink}" stroke-width="5"/><path d="M60 60q40-30 70 0t-10 50-50 20-10-70ZM130 140q35-10 45 15t-40 25-5-40Z" fill="#45cf95" stroke="${ink}" stroke-width="3"/>`
const dark='<path d="M110 7A103 103 0 0 1 110 213Z" fill="#0d1838" opacity=".62" stroke="none"/>'
const flag=(x,y,turn,colour)=>`<g transform="translate(${x} ${y}) rotate(${turn})"><circle r="9" fill="#fff" stroke="${ink}" stroke-width="4"/><path d="M0-6V-46" stroke="#fff" stroke-width="6" fill="none"/><path d="M2-46 34-34 2-22Z" fill="${colour}" stroke="${ink}" stroke-width="3.500"/></g>`
const goal='<path d="M30 122V62H130V122M46 62V122M64 62V122M82 62V122M100 62V122M116 62V122M30 80H130M30 98H130" fill="none" stroke="#fff" stroke-width="3.500"/>'
const pitch=night=>`<rect width="160" height="150" fill="${night?'#1b2550':'#a9e5fa'}" stroke="none"/>${night?'<circle cx="124" cy="32" r="14" fill="#fff3c4" stroke="none"/><circle cx="40" cy="26" r="3" fill="#fff" stroke="none"/><circle cx="78" cy="42" r="3" fill="#fff" stroke="none"/>':'<circle cx="124" cy="32" r="17" fill="#ffd23f" stroke="#f0940f" stroke-width="4"/>'}<rect y="118" width="160" height="32" fill="${night?'#1f6b54':'#45cf95'}" stroke="none"/>${goal}`
