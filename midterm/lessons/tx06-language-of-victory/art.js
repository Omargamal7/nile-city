// A secret word on the pitch, then the Nubian messages of October.
const {box,p,g,r,o,flat,edge,label,text,sky,field,pitch,room,ball,radio,paper,boy,girl,person,layer,at,go,cover,course,bubble,tick,cross}=textKit
const blue=(x,y,s=1)=>person(x,y,s,0,'#2f7fd0','#1e5bb8')
const red=(x,y,s=1)=>person(x,y,s,1,'#e2483d','#a52a20')
const call=bubble(280,48,130,56,text('“Moon!”',0,9,26),1)
const moon=(x,y,s=1)=>g(x,y,p('M8-22Q-22-18-20 4-16 24 10 22-8 14-8 0-8-14 8-22Z','#ffd23f'),s)
const card=g(316,60,r(-104,-52,208,104,'#fffdf4',10,4)+moon(-66,0,1.1)+text('=',-30,10,30)+ball(10,18,.8)+edge('M28 14Q48-8 70-6M58-18 72-6 60 8','#2f7fd0',6),.84)
const desert=flat('<rect width="560" height="300" fill="#bfeaf7"/><circle cx="500" cy="44" r="24" fill="#ffd23f"/><path d="M0 196Q140 156 280 196T560 190V300H0Z" fill="#f3d08a"/><path d="M0 240Q200 210 560 246V300H0Z" fill="#e5b96a"/>')
const soldier=(x,y,s,i)=>g(x,y,person(0,0,1,i,'#8a9a5b','#5d6b38')+p('M-34-42Q-30-62 0-64 32-62 34-42L34-34H-34Z','#5d6b38'),s)
const waves=edge('M212 96Q228 116 212 136M232 84Q256 116 232 148M252 72Q284 116 252 160','#7552db',6)
const listener=(x,y,s,name,i)=>person(x,y,s,i,i?'#fa684e':'#2a9d6f',i?'#c9412a':'#1c6e4e')
const plan=r(300,70,200,150,'#fffdf4',6,4)+edge('M330 190H470M350 190V120H450V190M336 124 400 84 464 124','#2f7fd0',5)
const strange=g(400,207,edge('M-80 0q10-14 20 0t20 0M-20-4l10 8 10-8M20 4q10-14 20 0M52 4V-8M64 4V-8M76 4V-8','#152b50',5))
