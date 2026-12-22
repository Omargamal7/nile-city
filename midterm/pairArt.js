// Two teammates keep their identities as their roles in the sentence change.
function pairPitch(mode='wait') {
  const labels={
    wait:'Two football players in purple shirts wait together at the tunnel.',
    enter:'The same two players run out onto the pitch.',
    thank:'The coach applauds and thanks both players.',
    books:'Two closed books lie side by side on a wooden desk.',
    cups:'Two gold trophies stand side by side at the stadium.'
  }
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
  function tunnel(x,w){
    return g(x,0,r(0,-15,w,144,8,navy)+r(10,-12,w-20,139,6,'#546492')+
      p(`M24 126V26Q24 16 35 16H${w-35}Q${w-24} 16 ${w-24} 26V126Z`,'#162848')+
      flat(p(`M24 126V23L65 56H${w-65}L${w-24} 23V126Z`,'#334573')+r(65,55,w-130,70,0,'#24355c')+
      edge(`M24 64L65 86 M${w-24} 64L${w-65} 86`,'#7d8bb0',5)+
      r(0,86,10,9,0,butter)+r(w-10,86,10,9,0,butter)+r(w/2-37,25,74,5,2,white)+r(w/2-25,41,50,4,2,white)+
      p(`M24 124H${w-24}L${w+32} 163H-32Z`,'#11786964')))
  }
  function ball(x,y){
    return g(x,y,o(0,0,18,18,white)+flat(p('M0-9 8-3 5 6H-5L-8-3ZM-6-17 0-13 6-17ZM-17-6-12 1-17 6ZM17-6 12 1 17 6ZM-14 11-7 11-6 17ZM14 11 7 11 6 17Z',navy))+edge('M0-13V-9M-14 0-7-3M14 0 7-3M-8 13-4 5M8 13 4 5',navy,1.8))
  }
  // Local coordinates are anchored at the shirt collar.
  function person(x,y,id,run=false){
    const coach=id===2, skin=['#e89b60','#b76a48','#d98552'][id], kit=coach?'#f78047':purple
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
      flat(p('M-16 15L-9 26 18 29 19 36Q0 39-18 36Z',coach?'#dc593b':'#5439ae')+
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
  let art=stadium()
  if(mode==='books'){
    art=flat(r(0,0,560,212,0,'#ffcf92')+repeat(5,i=>edge('M0 '+(i*48+9)+'h560','#f2ad6b',3))+
      repeat(7,i=>r(i*75-10,30+(i*77)%152,48,5,3,'#f3b775'))+
      o(210,130,71,63,'#cb824e70')+o(368,129,70,64,'#cb824e70'))+
      book(197,-10,'#8a70ef',badge)+book(355,11,'#28b9ab',p('M-17 9 0-15 17 9Z',butter)+p('M-15 14H15'))+
      sparkle(83,75)+sparkle(468,142,.8)+sparkle(477,55,.5)
  }else if(mode==='cups'){
    art+=shadow(194,174,65)+shadow(366,174,65)+cup(194,purple)+cup(366,'#138d89')+
      sparkle(103,70)+sparkle(455,87,.75)+sparkle(279,27,.65)+sparkle(285,119)
  }else if(mode==='enter'){
    art+=tunnel(-36,195)+shadow(225,181,61)+shadow(385,186,61)+person(221,93,0,true)+person(386,105,1,true)+shadow(482,187,25)+ball(482,167)
  }else if(mode==='thank'){
    art+=shadow(135,181,40)+shadow(244,181,40)+shadow(406,186,46)+person(135,103,0)+person(244,103,1)+person(406,94,2)+
      g(322,40,p('M0-25Q34-25 34-3Q34 8 24 14L26 30 11 19Q-33 25-33-3Q-33-25 0-25Z',white)+
      p('M0 10Q-24-4-12-13Q-5-17 0-9Q6-17 13-12Q23-4 0 10Z','#ff716c'))
  }else{
    art+=tunnel(118,324)+shadow(209,182,44)+shadow(351,182,44)+person(209,103,0)+person(351,103,1)+shadow(280,194,24)+ball(280,176)
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 212" role="img" aria-label="${labels[mode]||labels.wait}" style="display:block;width:100%;height:auto" fill="none" stroke="${navy}" stroke-linejoin="round" stroke-linecap="round" stroke-width="3.5">${art}</svg>`
}
