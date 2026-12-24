// The craft festival: cloth, a silk kimono and a copper jug, first apart and then in one picture.
const {box,p,g,r,o,flat,edge,label,text,sky,field,room,boy,girl,person,plant,layer,at,go,cover,course,bubble,tick,heart}=textKit
const cloth=(x,y,s=1)=>g(x,y,r(-34,-44,68,88,'#e2653f',3)+p('M-34-24-17-40 0-24 17-40 34-24V-10L17-26 0-10-17-26-34-10Z','#ffd23f',2.5)+p('M-34 14-17-2 0 14 17-2 34 14V28L17 12 0 28-17 12-34 28Z','#2a9d6f',2.5)+edge('M-28 44V54M-14 44V54M0 44V54M14 44V54M28 44V54','#e2653f',4),s)
const kimono=(x,y,s=1)=>g(x,y,p('M-18-46H18L58-30V6L30 0V50H-30V0L-58 6V-30Z','#7cc4b0')+p('M-18-46 6 2V50H-6V2L18-46Z','#fffdf4',3)+r(-30,-2,60,17,'#e3304c',2,3)+[[-42,-14],[42,-14],[-18,32],[20,36]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="5" fill="#fa84c0"/>`).join(''),s)
const jug=(x,y,s=1)=>g(x,y,edge('M22-14Q54-20 44 14 38 30 24 30','#152b50',12)+edge('M22-14Q54-20 44 14 38 30 24 30','#c9743a',6)+p('M-12-48H16L12-28Q34-14 34 14 34 44 0 46-34 44-34 14-34-14-10-28L-24-40Z','#d98246')+edge('M-28 4H28M-30 22H30','#8a4a1c',3.5),s)
const stalls=sky+flat('<rect y="196" width="560" height="104" fill="#f3dcae"/>')+[100,280,460].map((x,i)=>p(`M${x-78} 60H${x+78}L${x+66} 32H${x-66}Z`,['#fa684e','#7552db','#2a9d6f'][i])+edge(`M${x-70} 60V232M${x+70} 60V232`,'#8a5a3c',8)+r(x-78,214,156,24,'#a9683f',4)).join('')
const frame=r(96,50,368,196,'#fff6d8',6,14)+`<rect x="96" y="50" width="368" height="196" rx="6" fill="none" stroke="#c98a1c" stroke-width="8"/>`
const pot=(x,y,s=1)=>g(x,y,p('M-26-26H26L20 26H-20Z','#c9643a')+r(-30,-34,60,12,'#e0814f',3),s)
const basket=(x,y,s=1)=>g(x,y,edge('M-40-6-6-92M40-6 6-92','#8a5a3c',4)+p('M-44-10H44Q40 34 0 36-40 34-44-10Z','#e0b050')+edge('M-42 2H42M-36 16H36M-24-10V30M0-10V34M24-10V30','#a97a24',3),s)
const plantIn=(x,y,s=1)=>plant(x,y,s)
