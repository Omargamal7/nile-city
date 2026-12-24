// A rose and a daisy that do not fight, in front of the flower shop.
const {box,p,g,r,o,flat,edge,label,text,sky,field,pitch,room,ball,goal,flower,vase,heart,boy,girl,person,layer,at,go,cover,course,bubble,tick}=textKit
const shop=sky+flat('<rect y="222" width="560" height="78" fill="#d8c3a5"/>')+r(150,70,390,160,'#fff0cf',4)+p('M136 74H554L540 40H150Z','#e2653f')+edge('M206 42 200 74M272 42 268 74M340 42V74M408 42 412 74M476 42 482 74','#fff',7)+r(176,150,338,80,'#8a5a3c',4)
const pots=(list)=>list.map(([x,k])=>flower(x,98,k,.85)).join('')+r(176,150,338,80,'#8a5a3c',4)
const table=room+r(120,240,320,20,'#a9683f',5)
const garden=field+r(40,216,480,60,'#a9683f',10)
const inside=(x,y)=>g(x,y,o(0,0,34,34,'#ffffffcc',3)+g(0,-10,flower(0,0,'daisy',.55)))
const can=g(180,28,p('M-30-14H22V24H-30Z','#4db7ec')+edge('M22-6Q44-4 40 14 34 22 22 20','#152b50',5)+edge('M-30 8-58-14','#152b50',8)+[[-70,2],[-62,16],[-78,20]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4" fill="#2f7fd0" stroke="none"/>`).join(''))
const comic=(a,b)=>r(170,56,220,170,'#fffdf4',5)+edge('M280 56V226','#152b50',4)+(a?g(224,150,pairKit.person(0,0,0),.62)+g(336,150,pairKit.person(0,0,1,false,'#2a9d6f','#1c6e4e'),.62):'')+(b?bubble(226,84,84,32,text('Help!',0,7,20),1)+bubble(336,84,84,32,text('I’m coming!',0,7,19),-1):'')
