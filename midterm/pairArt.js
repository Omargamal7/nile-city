// Drawings for the pair lesson. The same two teammates stay who they are while their job in the sentence changes.
const pairKit=(()=>{
  const navy='#152b50', butter='#ffe378', purple='#7552db', white='#fffdf4'
  const p=(d,c='none')=>`<path d="${d}" fill="${c}"/>`
  const r=(x,y,w,h,rad,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rad}" fill="${c}"/>`
  const o=(x,y,rx,ry,c)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}"/>`
  const g=(x,y,body,s=1,a=0)=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})">${body}</g>`
  const flat=body=>`<g stroke="none">${body}</g>`
  const edge=(d,c,w)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}"/>`
  const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
  const sparkle=(x,y,s=1)=>g(x,y,p('M0-14Q2-2 12 0Q2 2 0 14Q-2 2-12 0Q-2-2 0-14Z',white),s)
  const badge=p('M0-16 5-6 16-4 8 4 10 15 0 10-10 15-8 4-16-4-5-6Z',butter)
  const shadow=(x,y,w)=>flat(o(x,y,w,7,'#10797960'))
  function stadium(){
    const crowd=['#7cebdd','#97b6e6','#ffce82','#fdb4ab','#bfaef9']
    return flat(r(0,0,560,212,0,'#a8edfa')+o(460,37,26,26,'#ffea94')+
      p('M-10 52Q5 33 25 41Q35 4 63 22Q79 14 85 32Q111 30 116 52ZM355 54Q359 39 379 44Q397 12 420 39Q437 37 443 54Z',white)+
      p('M0 44Q270 82 560 44V122H0Z','#5383b4')+
      repeat(3,j=>repeat(38,i=>o(i*15+7*(j%2),59+Math.sin(i/37*Math.PI)*17+13*j,5.5,6,crowd[(i*3+j+i%3)%5])))+
      p('M0 94Q280 115 560 94V126H0Z','#294875')+
      repeat(18,i=>g(i*36-15,102+Math.sin(i/16*Math.PI)*8,p('M0 0H28L21 10H-7Z',i%2?'#80dec7':'#cdadff')))+
      r(0,119,560,95,0,'#51d8a4')+p('M0 119H110L57 212H0ZM194 119H280V212H159ZM382 119H469L554 212H430Z','#38c892')+
      edge('M0 135H560M0 165Q93 169 103 213M560 165Q467 169 457 213','#c9ffe1',3)+
      repeat(16,i=>g(18+(i*71)%532,150+(i*23)%58,p('M-4-4 0 1 4-6 2 4H-2Z','#139d77'))))
  }
  // Local coordinates are anchored at the shirt collar.
  function person(x,y,id,run=false,shirtColour=null,trim=null){
    const coach=id===2, skin=['#e89b60','#b76a48','#d98552'][id], kit=shirtColour||(coach?'#f78047':purple)
    const arm=d=>edge(d,navy,20)+edge(d,skin,13)
    const leg=(d,X,Y,a)=>edge(d,navy,22)+edge(d,white,15)+g(X,Y,p('M-10-7Q-4-2 6-6L16-1Q22 3 17 8H-10Z',id===1?'#ff9563':butter)+edge('M-10 7H16',navy,2.4),1,a)
    const legs=run?leg('M-9 40L-26 63-51 54',-53,54,68)+leg('M9 41L30 47 37 77',38,78,-13)
      :leg('M-10 39L-15 80',-15,80,-2)+leg('M10 39L16 80',17,80,0)
    const arms=coach?arm('M21 15L38 26 53 1')+arm('M-20 15L-1 28 41-3'):
      run?arm('M-19 12L-36 8-48 23')+arm('M20 13L35 18 46 0'):
      arm('M-17 11L-31 24-23 33')+arm('M19 11L29 24 22 33')
    const shorts=p('M-19 32H19L24 54 4 56 0 47-5 56-24 54Z','#32395f')+
      edge('M-16 39L-18 49M16 39L18 49',white,3)
    const shirt=p('M-11-4L-21 0-30 12-19 21-16 16-20 37Q-1 41 20 37L17 16 21 21 30 12 21 0 10-4Z',kit)+
      flat(p('M-16 15L-9 26 18 29 19 36Q0 39-18 36Z',trim||(coach?'#dc593b':'#5439ae'))+
      edge('M-17 2L-6 17H6L17 2',coach?white:'#c5b7ff',4)+r(-13,26,24,3,1.5,white))+
      g(10,16,badge,.38)+p('M-9-6Q0 15 9-6Z',skin)
    const hair=id===0?p('M-29-9Q-44-29-26-36L-30-44Q-12-42-4-48Q11-55 21-43L29-45Q40-33 27-17L19-27Q3-16-14-20L-21-7Z','#332943'):
      id===1?p('M-30-8Q-44-14-38-28Q-42-36-29-40Q-27-55-13-48Q-3-60 8-49Q23-55 25-44Q43-40 34-25Q37-13 27-11L22-22Q13-18 8-25Q-2-15-11-23Q-15-16-22-18L-23-9Z','#392733')+flat(p('M-29-32Q-27-45-15-39Q-26-37-29-32ZM-8-39Q0-50 7-40Z','#724951')):
      p('M-31-9Q-39-39-4-43Q31-47 28-15L21-26H-17L-20-9Z',navy)+
      p('M-35-25Q-33-49-6-50Q20-52 26-31L44-27Q48-22 26-22Z','#ff8b4e')+
      g(-2,-37,badge,.49)
    const head=g(run?10:0,-24,o(-28,0,7,8,skin)+o(28,0,7,8,skin)+
      p('M-27-16Q-28-34 0-35Q27-35 28-14V2Q29 23 3 24Q-26 24-27 6Z',skin)+hair+
      flat(o(-6,-3,3.5,5.5,navy)+o(17,-3,3.5,5.5,navy)+o(-14,6,5,2.5,'#ef795c')+o(22,6,4,2.5,'#ef795c')+o(-5,-5,1.2,1.6,white)+o(18,-5,1.2,1.6,white))+
      (coach?p('M-24 5Q-12 17 5 10Q11 17 26 6Q24 25 5 25Q-16 25-24 5Z','#4e3040')+edge('M1 14Q7 18 14 13',white,2.7):p('M0 8Q6 12 13 7Q8 21 0 8Z',white)),1,run?5:0)
    let body=legs+shorts+(coach?'':arms)+shirt+(coach?arms+edge('M46-15V-21M57-11 64-17M61-1 69-2',butter,4):'')+head
    if(run)body=flat(edge('M-80-28H-47M-95-14H-55M-79 35H-55M-101 47H-76',white,4))+body
    return g(x,y,coach?`<g transform="scale(-1 1)">${body}</g>`:body,coach?1.04:.9)
  }
  function book(x,a,c,mark){
    return g(x,107,r(-50,-55,104,134,9,c)+r(-44,-49,96,120,6,white)+
      edge('M-39 64H47','#a9b3c1',2.5)+p('M20 61V86L28 80 36 86V61Z','#fa684e')+
      r(-52,-74,104,132,8,c)+p('M-38-73V57')+flat(r(-32,-67,77,116,4,'#ffffff24')+r(-21,28,56,5,2,white))+
      o(6,-16,30,30,white)+g(6,-16,mark,1.15),1,a)
  }
  function cup(x,band){
    return g(x,105,p('M-39-56H-66Q-67-4-31-7L-32-18Q-54-16-55-45H-38ZM39-56H66Q67-4 31-7L32-18Q54-16 55-45H38Z',butter)+
      p('M-8-2H8V20L22 32H-22L-8 20Z','#f9ba32')+
      p('M-41-63H41Q40 4 0 8Q-40 4-41-63Z','#ffca3a')+
      flat(p('M36-60H18Q22-6-9 3Q35 10 36-60Z','#f39a2a')+edge('M-31-48Q-30-28-24-21','#fff7b5',5))+
      r(-46,-69,92,13,5,butter)+g(0,-30,badge,1.12)+r(-26,28,52,10,4,butter)+r(-37,38,74,31,5,band)+r(-23,45,46,15,3,butter))
  }
  const pen=(x,y,c,a=-32)=>g(x,y,p('M-9-58Q0-66 9-58V34L0 56-9 34Z',c)+p('M-9 34H9L0 56Z',butter)+flat(p('M-3 48H3L0 56Z',navy)+r(-4,-48,4,66,2,'#ffffff66'))+edge('M-9-34H9',navy,3),1,a)
  const message=(x,y,c)=>g(x,y,r(-44,-30,88,60,7,white)+edge('M-42-26 0 8 42-26M-42 27-12-1M42 27 12-1',navy,3)+o(0,6,10,10,c))
  const parts={
    books:['135 25 282 168',book(197,-10,'#8a70ef',badge)+book(355,11,'#28b9ab',p('M-17 9 0-15 17 9Z',butter)+p('M-15 14H15'))],
    pens:['0 0 150 130',pen(48,66,'#8a70ef')+pen(104,66,'#28b9ab')],
    messages:['0 0 210 76',message(52,38,'#fa684e')+message(158,38,'#fa684e')],
    cups:['124 30 312 150',cup(194,purple)+cup(366,'#138d89')],
    cup:['124 30 140 150',cup(194,purple)],
    me:['-50 -62 100 124',r(-46,-58,92,116,14,butter)+o(0,-16,28,28,'#ffc48a')+flat(o(-10,-19,3.5,5,navy)+o(10,-19,3.5,5,navy))+edge('M-11-5Q0 6 11-5',navy,3.5)+p('M-29-20Q-30-46 0-46 30-46 29-20 14-36-8-34-24-32-29-20Z','#4b342c')+word('Me',0,46,27,navy)],
    school:['0 0 170 200',r(6,34,158,164,6,'#f2b26d')+p('M0 38 85 4 170 38Z','#e2653f')+r(50,82,70,116,6,'#335c9b')+edge('M85 84V198',navy,3)+o(76,142,3.5,3.5,butter)+o(94,142,3.5,3.5,butter)+r(27,46,116,28,5,white)+word('School',85,67,21,navy)],
    office:['0 0 170 200',r(6,14,158,184,6,'#c9d8ee')+r(46,72,78,126,6,'#8a5a3c')+o(110,138,5,5,butter)+r(40,30,90,30,5,white)+edge('M54 45H116',navy,4)],
    speaker:['0 0 200 150',p('M20 56H62L132 14V136L62 94H20Z','#ff9563')+r(8,50,24,50,7,navy)+p('M54 94H84L92 132H64Z',butter)+o(133,75,15,61,'#ffd9b0')+edge('M160 48Q174 75 160 102M178 34Q200 75 178 116',white,7)],
    card:['0 0 140 78',p('M12 4H128Q136 4 136 12V52Q136 60 128 60H80L70 73 60 60H12Q4 60 4 52V12Q4 4 12 4Z',white)+arabic('شُكْرًا!',70,42,29,navy)],
    players:['0 0 236 172',person(64,68,0)+person(172,68,1)],
    playersRed:['0 0 236 172',person(64,68,0,false,'#d7263d','#8f1424')+person(172,68,1,false,'#d7263d','#8f1424')],
    playersBlue:['0 0 236 172',person(64,68,0,false,'#ffffff','#1e5bb8')+person(172,68,1,false,'#ffffff','#1e5bb8')],
    player:['0 0 128 172',person(64,68,0)],
    mate:['0 0 128 172',person(64,68,1)],
    coach:['0 0 180 178',person(98,68,2)],
    hands:['0 0 320 110',[[84,'#e89b60'],[236,'#e89b60']].map(([x,c])=>g(x,58,p('M-58-22Q-66-38-50-42-42-40-40-24L-34-4Q0 12 34-4L40-24Q42-40 50-42 66-38 58-22L48 16Q40 34 18 36V52H-18V36Q-40 34-48 16Z',c))).join('')],
    shelf:['0 0 420 40',r(4,4,412,20,5,'#a9683f')+p('M50 24V38M370 24V38')]
  }
  function word(t,x,y,size,c){return `<text x="${x}" y="${y}" text-anchor="middle" stroke="none" fill="${c}" font-family="Fredoka,system-ui,sans-serif" font-weight="600" font-size="${size}">${t}</text>`}
  function arabic(t,x,y,size,c){return `<text x="${x}" y="${y}" text-anchor="middle" direction="rtl" lang="ar" stroke="none" fill="${c}" font-family="'Noto Arabic',Tahoma,Arial,sans-serif" font-weight="700" font-size="${size}">${t}</text>`}
  const pen0=`fill="none" stroke="${navy}" stroke-linejoin="round" stroke-linecap="round" stroke-width="3.5"`
  const box=(view,body,more='')=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${view}" ${pen0} ${more}>${body}</svg>`
  const pitch=`<g transform="scale(1 1.42)">${stadium()}</g>`
  const yard=flat(r(0,0,560,300,0,'#bfeaf7')+o(470,46,24,24,'#ffea94')+p('M40 70Q52 48 74 58 88 36 112 52 134 48 138 70ZM300 58Q312 40 330 48 346 32 364 46 380 44 384 58Z',white)+r(0,196,560,104,0,'#f3dcae')+r(0,190,560,12,0,'#7ccf8f'))
  // A small picture for the first screen and beside a finished line: an arrow from the one who thanks to the one who is thanked.
  function small(playersThank){
    const from=playersThank?256:330,to=playersThank?330:256,d=playersThank?-1:1
    return box('0 0 560 268',`<g transform="translate(0 -34)">${pitch}</g>`+person(98,130,0)+person(204,130,1)+person(436,126,2)+
      [[white,17],[navy,8]].map(([c,w])=>edge(`M${from} 74H${to}M${to+d*20} 56 ${to} 74 ${to+d*20} 92`,c,w)).join(''),`role="img" aria-label="${playersThank?'An arrow goes from the two players to the coach.':'An arrow goes from the coach to the two players.'}"`)
  }
  const cover=box('0 0 560 212',stadium()+shadow(135,181,40)+shadow(244,181,40)+shadow(406,186,46)+person(135,103,0)+person(244,103,1)+person(406,94,2)+
      g(322,40,p('M0-25Q34-25 34-3Q34 8 24 14L26 30 11 19Q-33 25-33-3Q-33-25 0-25Z',white)+
      p('M0 10Q-24-4-12-13Q-5-17 0-9Q6-17 13-12Q23-4 0 10Z','#ff716c')),'role="img" aria-label="The coach applauds and thanks both players." style="display:block;width:100%;height:auto"')
  const shirt=(home,letter)=>box('0 0 100 100',`<path d="M31 8L43 4Q50 13 57 4L69 8L95 27L84 43L74 37L74 94L26 94L26 37L16 43L5 27Z" fill="${home?'#d7263d':'#ffffff'}" stroke="${home?'#8f1424':'#1e5bb8'}" stroke-width="4"/>`+arabic(letter,50,72,48,home?'#ffffff':'#163a73'),'aria-hidden="true"')
  return {parts,person,box,pitch,yard,small,cover,shirt}
})()
const pairPitch=()=>pairKit.cover
