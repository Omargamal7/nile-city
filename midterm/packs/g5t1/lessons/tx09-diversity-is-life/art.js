// A bridge that is too low for the boat, and a friend who saw it.
const {box,p,g,r,o,flat,edge,label,text,sky,field,pitch,room,ball,goal,tree,flower,heart,boy,girl,person,layer,at,go,cover,course,bubble,tick,cross}=textKit
const water=sky+flat('<rect y="176" width="560" height="124" fill="#4db7ec"/><path d="M0 150H70L120 300H0ZM560 150H490L440 300H560Z" fill="#7ccf8f"/>')+edge('M150 270H210M300 286H370M330 214H390','#c7f2ff',4)
const span=(top)=>p(`M60 170V150Q280 ${top-60} 500 150V170Q280 ${top-34} 60 170Z`,'#c98242',4)
const low=span(150),high=span(16)
const sail=g(150,220,p('M-40 0H40L26 22H-26Z','#b96d38')+p('M0-4V-92L42-14Z','#fffdf4')+edge('M0 0V-96','#152b50',5))
const bump=g(212,132,edge('M-14-10-26-22M0-16V-32M14-10 26-22','#fa684e',6))
const board=(x,body)=>r(x-92,46,184,140,'#fffdf4',8,4)+g(x,116,body)
const yardA=r(-70,-44,140,88,'#51d8a4',4,3)+edge('M0-44V44M-70-18H-50V18H-70M70-18H50V18H70','#fff',3.5)
const trees=[[-44,-8],[4,8],[48,-8]].map(([x,y])=>tree(x,y,.72)).join('')
const both=r(-70,-34,100,72,'#51d8a4',4,3)+edge('M-20-34V38','#fff',3.5)+tree(54,-16,.6)+tree(54,26,.6)
const sum=(t)=>r(160,60,240,130,'#1f5c4a',8,6)+text('10 + 10 =',240,138,32,'#fff')+text(t,346,138,36,'#ffd23f')
