// The same letter on three trips: a pigeon, a postman, a computer.
const {box,p,g,r,o,flat,edge,label,text,sky,field,pitch,room,ball,paper,laptop,phone,house,pigeon,boy,girl,person,layer,at,go,cover,course,bubble,tick,sign}=textKit
const hills=sky+p('M-20 250 90 110 190 230 290 90 420 240 500 150 600 260V320H-20Z','#b9a58a',4)+flat('<path d="M0 236Q160 210 300 238T560 232V300H0Z" fill="#f3d08a"/><path d="M90 110 66 142 88 136 104 146 118 142ZM290 90 262 130 286 122 304 134 324 130Z" fill="#fff"/>')
const note=(x,y,s=1)=>g(x,y,r(-20,-9,40,18,'#fffdf4',8,3)+edge('M-2-9V9','#fa684e',5),s)
const clock=(x,y,s=1)=>g(x,y,o(0,0,26,26,'#fffdf4')+edge('M0 0V-16M0 0 10 6','#152b50',4),s)
const month=(x,y)=>g(x,y,r(-17,-17,34,36,'#fffdf4',4,3)+flat('<rect x="-15" y="-15" width="30" height="9" fill="#fa684e"/>'))
const rows=flat('<rect width="560" height="300" fill="#e8f3ff"/>')+r(20,24,150,116,'#fffdf4',12,3)+r(20,160,150,116,'#fffdf4',12,3)+pigeon(92,72,1)+laptop(95,218,.85,paper(0,-9,.7))
const months=[0,1,2,3,4,5].map(i=>month(214+i*58,72)).join('')+text('months',360,126,24)
const seconds=clock(226,206,.95)+text('seconds',236,262,24)
const postman=(x,y,s=1)=>g(x,y,person(0,0,1,0,'#335c9b','#1f3d6d')+p('M-34-42Q-30-60 0-60 32-58 34-42L44-34H-34Z','#335c9b')+edge('M-22 2 24 44','#8a5a3c',6)+r(10,34,40,34,'#c98242',5)+paper(30,32,.6),s)
const door=(x,y)=>r(x-34,y-52,68,112,'#c9512f',5)+o(x+20,y+6,4,4,'#ffd23f',2)
