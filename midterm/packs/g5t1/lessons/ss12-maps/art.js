// The outline map of the school sheet (pages 1 and 2), traced from paper/map0.png to map4.png. One frame for everything: 600 by 500.
const ink='#152b50',font='font-family="Fredoka,system-ui,sans-serif" font-weight="600"'
const p=(d,c='none',w=2.5,s=ink,also='')=>`<path d="${d}" fill="${c}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${also}/>`
const north='M-420-34L-40-28 20-8 38 8 45 26 78 21 110 27 145 34 170 44 205 53 225 58 245 53 260 45 272 36 286 28 300 27 320 22 340 25 355 28 366 38 376 40 392 48 410 44 428 44 450 42 466 35 480 20 487 8 505-34'
const redWest='386 98 380 112 390 130 394 143 410 165 433 192 440 215 452 230 453 248 470 282 485 305 505 345 530 372 538 379 525 381 525 400 534 425 545 437 560 440 588 466 592 500 600 640'
const sinaiShore='395 118 405 132 416 144 418 165 440 187 466 202'
const egypt=`M45 26L31 30 38 55 25 88 32 118 37 135V470H588L${redWest.split(' ').reduce((a,x,i,l)=>i%2?a:[l[i]+' '+l[i+1],...a],[]).filter(x=>+x.split(' ')[1]<466).join(' ')} ${sinaiShore} 474 185 475 175 485 145 498 119 490 95 480 70 467 38L450 0H45Z`
const river='M313 500L332 468 345 455 372 442 392 434 404 412 400 382 402 330 388 312 385 300 398 285 394 276 375 282 355 265 330 235 308 216 306 195 303 180 312 150 325 130 329 105 325 88 318 83'
const left='M318 83L308 78 306 55 300 42 288 30',right='M318 83L327 65 330 50 345 35 355 28'
const lake='M401 384Q412 402 402 420 390 440 370 442M399 394Q388 390 384 400M370 442Q346 450 332 468L316 492'
const sea=`<path d="${north}V-700H-420Z" fill="#7fd0f2" stroke="none"/><path d="M${redWest}H900V460L592 300 580 290 572 275 555 245 537 225 520 200 510 186 483 186 487 165 492 145 498 119 485 145 475 175 474 185 466 202 440 187 418 165 416 144 405 132 395 118Z" fill="#7fd0f2" stroke="none"/>`
const shores=p(north)+p('M'+redWest)+p(`M386 98L${sinaiShore} 474 185 475 175 485 145 498 119 492 145 487 165 483 186 510 186 520 200 537 225 555 245 572 275 580 290 592 300 900 460`)
const nile=p(river,'none',7,'#2f8fe0')+p(left,'none',5,'#2f8fe0')+p(right,'none',5,'#2f8fe0')+p(lake,'none',13,'#2f8fe0')
const canal=p('M376 40L377 75 383 88 386 98','none',4.5,'#2f8fe0')
const borders=p('M45 26L31 30 38 55 25 88 32 118 37 135V470H590M467 38L480 70 490 95 498 119','none',3,'#c23b3b','stroke-dasharray="11 7"')
const land=`<rect x="-420" y="-700" width="1400" height="1900" fill="#ece4d2" stroke="none"/>`
const map=land+`<path d="${egypt}" fill="#f8d995" stroke="none"/>`+sea+nile+canal+shores+borders
// Coloured parts of the land, laid under the water.
const tint=(d,c)=>`<path d="${d}" fill="${c}" fill-opacity=".62" stroke="none"/>`
const western=tint(`M45 26L31 30 38 55 25 88 32 118 37 135V470H331L${river.slice(1).replace('L',' ').split(' ').reduce((a,x,i,l)=>i%2?a:[...a,l[i]+' '+l[i+1]],[]).slice(2).join(' ')} 308 78 306 55 300 42 286 28 272 36 260 45 245 53 225 58 205 53 170 44 145 34 110 27 78 21Z`,'#f0a24a')
const eastern=tint(`M318 83L325 88 329 105 325 130 312 150 303 180 306 195 308 216 330 235 355 265 375 282 394 276 398 285 385 300 388 312 402 330 400 382 404 412 392 434 372 442 345 455 331 470H588L560 440 545 437 534 425 525 400 525 381 538 379 530 372 505 345 485 305 470 282 453 248 452 230 440 215 433 192 410 165 394 143 390 130 380 112 386 98 383 88 377 75 376 40 366 38 355 28 345 35 330 50 327 65Z`,'#e2653f')
const sinai=tint(`M376 40L392 48 410 44 428 44 450 42 466 35 480 70 490 95 498 119 485 145 475 175 474 185 466 202 440 187 418 165 416 144 405 132 395 118 386 98 383 88 377 75Z`,'#9a7bea')
const desert=tint('M37 150V470H588L560 440 545 437 534 425 525 400 505 345 485 305 453 248 433 192 394 143 380 112 300 112Z','#ff8a4c')
// A name on the map: a dot, and the Arabic beside it. side: r, l, t or b.
let tagSize=17
const tag=(x,y,text,side='r',dot=true)=>{
 const size=tagSize,r=size*.36,G=r+3,w=text.length*size*.5+16,h=size*1.75,X=side==='r'?x+G:side==='l'?x-G-w:x-w/2,Y=side==='t'?y-G-h:side==='b'?y+G:y-h/2
 return (dot?`<circle cx="${x}" cy="${y}" r="${r}" fill="#d7263d" stroke="#fff" stroke-width="2.500"/>`:'')+`<rect x="${X}" y="${Y}" width="${w}" height="${h}" rx="8" fill="${ink}" stroke="none"/><text x="${X+w/2}" y="${Y+h*.68}" text-anchor="middle" direction="rtl" lang="ar" font-family="'Noto Arabic',Tahoma,sans-serif" font-weight="700" font-size="${size}" fill="#fff" stroke="none">${text}</text>`
}
const ask=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><circle r="19" fill="#ffd23f" stroke="${ink}" stroke-width="4"/><text y="9" text-anchor="middle" ${font} font-size="26" fill="${ink}" stroke="none">?</text></g>`
// The five maps of the sheet: where each number stands (in percent, as in exam.js), and the low land with its arrow on the second one.
const spots=[[[20,57],[72,23],[65,76],[29,5],[86,61],[62,42]],[[78,79],[32,28],[60,75],[10,86],[31,48],[51,48]],[[61,18],[18,18],[80,72],[73,10],[19,92],[29,57]],[[66,27],[48,12],[36,65],[71,15],[20,80],[11,52]],[[12,26],[52,10],[37,44],[70,45],[73,31],[61,75]]]
const digits='١٢٣٤٥٦'
const plain=land+`<path d="${egypt}" fill="#fffdf4" stroke="none"/>`+sea.replaceAll('#7fd0f2','#dff3fb')+nile.replaceAll('#2f8fe0','#5aa7e0')+canal+shores+borders
const school=(m,lit=[])=>plain+(m===1?`<ellipse cx="262" cy="100" rx="22" ry="9" fill="#d9d9d9" stroke="${ink}" stroke-width="3"/>`+p('M212 137L244 119M244 119L232 120M244 119L238 130'):'')+
 spots[m].map(([x,y],i)=>`<g transform="translate(${x*6} ${y*5})">${lit.includes(i+1)?`<circle r="28" fill="#ffd23f" stroke="${ink}" stroke-width="3.500"/>`:''}<text y="14" text-anchor="middle" font-family="'Noto Arabic',Tahoma,sans-serif" font-weight="700" font-size="44" fill="${ink}" stroke="none">${digits[i]}</text></g>`).join('')
const paperView='-216.500 -22 1033 553'
