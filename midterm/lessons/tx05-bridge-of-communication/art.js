// A noisy pitch where only a hand can talk, two islands, a face on a silent call.
const {box,p,g,r,o,flat,edge,label,text,sky,field,pitch,room,ball,laptop,house,boy,girl,person,layer,at,go,cover,course,bubble,tick}=textKit
const noise=[[60,60],[170,40],[390,44],[500,64]].map(([x,y])=>edge(`M${x-20} ${y+26}L${x-34} ${y+6}M${x} ${y+20}V${y-6}M${x+20} ${y+26}L${x+34} ${y+6}`,'#fa684e',6)).join('')
const spot=x=>`<ellipse cx="${x}" cy="246" rx="58" ry="22" fill="#ffffff55" stroke="#fff" stroke-width="5" stroke-dasharray="12 9"/>`
const arm=edge('M262 138 210 150','#152b50',21)+edge('M262 138 208 150','#b76a48',14)+edge('M208 150 186 154','#152b50',12)+edge('M206 150 187 154','#b76a48',6)
const mate=person(284,122,1.1,1)+arm
const thumb=bubble(86,70,84,72,p('M-6 24H14Q24 24 23 14L22-2Q22-8 14-8H4V-22Q4-30-3-28L-6-10-14 0V24Z','#e89b60')+r(-26,-2,12,28,'#7552db',3,3),1)
const sea=flat('<rect width="560" height="300" fill="#bfeaf7"/><circle cx="280" cy="44" r="24" fill="#ffd23f"/><rect y="180" width="560" height="120" fill="#4db7ec"/>')+edge('M40 270H110M250 282H320M440 268H520','#c7f2ff',4)
const island=x=>p(`M${x-92} 226Q${x} 150 ${x+92} 226 ${x} 256 ${x-92} 226Z`,'#ffe08a')
const bridge=p('M190 206Q280 130 370 206V222Q280 150 190 222Z','#c9833a',4)+edge('M206 196V168M243 176V146M280 170V138M317 176V146M354 196V168M206 168Q280 116 354 168','#8a5a3c',5)
const words=bubble(92,40,92,52,text('Hello!',0,8,23),1)
const wave=bubble(468,42,78,60,p('M-14 22V-2L-20-14-13-17-6-6V-22H1V-7L6-21 12-19 9-4 17-12 22-6 12 10 8 22Z','#e89b60'),-1)
const smile=bubble(280,52,76,64,o(0,0,22,22,'#ffd23f',3)+edge('M-9-6V-3M9-6V-3M-10 6Q0 16 10 6','#152b50',4),1)
const face=(ok)=>g(0,-12,o(-22,2,20,20,'#e89b60',3)+edge('M-30-2V1M-15-2V1','#152b50',4)+(ok?edge('M-30 9Q-22 16-14 9','#152b50',3.5):edge('M-31-9-25-6M-14-9-20-6M-30 13Q-22 5-14 13','#152b50',3.5)))
const tower=(x,y,lean=0)=>g(x,y,[0,1,2,3].map(i=>r(-22+lean*i*(i>1?1.6:1),-24-i*24,44,24,['#fa684e','#ffd23f','#2a9d6f','#7552db'][i],3)).join(''))
const fallen=r(300,206,44,24,'#7552db',3)+g(410,212,r(-22,-12,44,24,'#2a9d6f',3),1,28)+r(352,206,44,24,'#ffd23f',3)+g(470,214,r(-22,-12,44,24,'#fa684e',3),1,-16)
const desk=r(20,230,520,18,'#a9683f',5)
