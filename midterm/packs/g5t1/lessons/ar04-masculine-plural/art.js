// The three teachers, the headteacher with the medals, the coach with the players. Book page 76, sheet pages 18 and 19.
const {box,p,g,sky,farmer,girl,boy,teacher,line,word,light,end}=ruleKit
const hall=box('0 0 560 300',`<rect width="560" height="300" fill="#e7f3ee" stroke="none"/><rect y="238" width="560" height="62" fill="#d9b98c" stroke="none"/>${p('M28 26H216V112H28Z','#2f6b57')}${p('M50 56H150M50 78H124','none',4,'#d5f0e4')}`)
const pitch=pairKit.pitch
const three=(who)=>box('0 0 330 200',[0,1,2].map(i=>who(66+i*100,96,1.0,i)).join(''))
const teachers=three(teacher)
const readers=box('0 0 330 200',[0,1,2].map(i=>teacher(66+i*100,96,1,i)+g(66+i*100,134,p('M-28-18Q-14-26 0-16 14-26 28-18V16Q14 8 0 18-14 8-28 16Z','#fffdf4')+p('M0-16V18','none',3)+p('M-22-8-8-10M8-10 22-8M-22 0-8-2M8-2 22 0','none',2.5,'#7a89a5'))).join(''))
const medal=x=>g(x,20,p('M-10-18H10L4 6H-4Z','#7552db',3)+'<circle cy="16" r="13" fill="#ffd23f"/><path d="M0 8 3 14 9 15 4 19 6 25 0 21-6 25-4 19-9 15-3 14Z" fill="#fff" stroke-width="2"/>')
const medals=box('0 0 330 50',[66,166,266].map(medal).join(''))
const head=box('0 0 180 200',pairKit.person(90,96,2,false,'#335c9b','#1f3d6d'))
const coach=box('0 0 180 200',pairKit.person(98,96,2))
const players=three((x,y,s,i)=>g(x,y,pairKit.person(0,0,i%2),s))
const bubble=flip=>box('0 0 150 90',g(flip?150:0,0,`<g transform="scale(${flip?-1:1} 1)">${p('M14 6H136Q144 6 144 14V56Q144 64 136 64H60L38 84 42 64H14Q6 64 6 56V14Q6 6 14 6Z','#fffdf4')}</g>`)+p('M36 24H116M36 42H92','none',6,'#7a89a5'))
const letters=box('0 0 90 70',p('M6 8H84V62H6Z','#fffdf4')+p('M6 10 45 40 84 10')+'<circle cx="45" cy="44" r="8" fill="#fa684e"/>')
const pupil=box('0 0 170 200',girl(80,96,1.05))
