// The girl with her paintings, the farmer with the plants, the girls with the magazines. Book page 61.
const {box,p,g,sky,farmer,girl,line,word,light,mark,drop}=ruleKit
const room=(wall,floor)=>box('0 0 560 300',`<rect width="560" height="300" fill="${wall}" stroke="none"/><rect y="238" width="560" height="62" fill="${floor}" stroke="none"/>`)
const frame=(x,y,inside)=>g(x,y,p('M-48-38H48V38H-48Z','#c98f56')+p('M-38-28H38V28H-38Z','#fffdf4',2.5)+inside)
const paintings=box('0 0 330 190',frame(56,46,'<circle cx="14" cy="-8" r="10" fill="#ffd23f" stroke="none"/><path d="M-36 26-12-6 8 26Z" fill="#45cf95" stroke="none"/>')+frame(164,46,'<path d="M-36 6Q-18-6 0 6T36 6V26H-36Z" fill="#4db7ec" stroke="none"/><path d="M-10 4H14L8 14H-4ZM2 4V-18L16 2Z" fill="#fa684e" stroke="none"/>')+frame(272,46,'<circle r="8" fill="#ffd23f" stroke="none"/><path d="M0-10A9 9 0 1 1 1-10M10 0A9 9 0 1 1 10 1M-10 0A9 9 0 1 1-10 1M0 10A9 9 0 1 1 1 10" fill="#ff7f9e" stroke="none"/><path d="M0 10V28" stroke="#1f9d63" stroke-width="4"/>')+
 frame(110,140,'<path d="M-20 26V-2L0-20 20-2V26Z" fill="#ffb0a0" stroke="none"/><path d="M-6 26V8H6V26Z" fill="#7552db" stroke="none"/>')+frame(218,140,'<path d="M-24 14Q0-34 24 14Z" fill="#8a70ef" stroke="none"/><path d="M-6-4h.1M8 2h.1" stroke="#fff" stroke-width="7"/>'))
const field=box('0 0 560 300',sky+'<path d="M0 180Q140 170 280 180T560 178V300H0Z" fill="#c98f56" stroke="none"/>')
const plant=(x,y,s=1)=>g(x,y,p('M0 34V-20M0 6Q-26 4-28-18-6-18 0 0ZM0-6Q24-10 26-32 4-30 0-14Z','#1f9d63',3.5),s)
const plants=box('0 0 300 110',[40,110,180,250].map((x,i)=>plant(x,52+(i%2)*10,1.05)).join(''))
const can=box('-6 -30 100 80',p('M0 0H44V38H0Z','#8a70ef')+p('M44 14 76-8M70-16 84 0','none',7)+p('M4 0Q22-26 40 0','none',5))
const magazine=(x,y,c)=>g(x,y,p('M-30-22Q-14-30 0-20 14-30 30-22V20Q14 12 0 22-14 12-30 20Z','#fffdf4')+p('M0-20V22')+p('M-24-12-8-14M-24-2-8-4M8-14 24-12M8-4 24-2','none',3,c))
const readers=box('0 0 420 220',girl(80,96,1.05)+girl(214,96,1.05)+girl(348,96,1.05)+magazine(80,132,'#fa684e')+magazine(214,132,'#28b9ab')+magazine(348,132,'#7552db'))
const sheet=x=>g(x,150,p('M-26-20H26V18H-26Z','#fffdf4')+p('M-18-10H18M-18-1H18M-18 8H6','none',3,'#7a89a5'))
const presenters=box('0 0 420 230',girl(110,96,1.05)+girl(310,96,1.05)+sheet(110)+sheet(310)+p('M10 172H410V224H10Z','#335c9b',4)+p('M0 162H420V180H0Z','#7fa6e8',4))
