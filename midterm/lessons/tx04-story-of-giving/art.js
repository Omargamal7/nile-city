// From the river to a shirt: the river waters the cotton, the loom weaves the thread.
const {box,p,g,r,o,flat,edge,label,text,sky,field,river,tree,flower,plant,bottle,ball,shirt,drop,boy,girl,farmer,layer,at,go,cover,course}=textKit
const land=flat('<rect width="560" height="300" fill="#f3dcae"/><rect width="96" height="300" fill="#4db7ec"/>')+edge('M96 0V300')+edge('M24 80H60M34 150H70M20 230H56','#c7f2ff',4)+label('Nile',49,34)
const puff=(x,y)=>g(x,y,o(-8,0,11,11,'#fff',3)+o(8,0,11,11,'#fff',3)+o(0,-9,11,11,'#fff',3))
const cotton=(x,y,s=1)=>g(x,y,edge('M0 66V-20M0 34-28 8M0 24 28-4','#1f8e5d',5)+p('M0 52Q-26 50-28 32-4 32 0 52Z','#45cf95',3)+puff(0,-26)+puff(-32,2)+puff(32,-10),s)
const loom=(x,y,s=1)=>g(x,y,r(-52,-66,104,12,'#8a5a3c')+r(-52,56,104,12,'#8a5a3c')+r(-52,-66,12,134,'#a9683f')+r(40,-66,12,134,'#a9683f')+r(-34,6,68,46,'#fffdf4',2,2.5)+edge('M-28-54V6M-14-54V6M0-54V6M14-54V6M28-54V6','#fffdf4',3.5)+edge('M-34 20H34M-34 34H34','#c5cbdc',2.5),s)
const gap=`<circle cx="182" cy="150" r="46" fill="none" stroke="#152b50" stroke-width="4" stroke-dasharray="10 8"/>`+text('?',182,166,46)
const wetLine=edge('M96 206H176','#4db7ec',14)
const thread=edge('M226 128Q260 108 292 124M400 150H434','#fffdf4',7)
const mud=edge('M0 200Q140 184 280 200T560 200','#8a5a3c',18)+edge('M0 268Q140 254 280 268T560 268','#8a5a3c',18)
const garden=['#e3304c','#ffd23f','#ff9563','#7552db','#fa84c0','#4db7ec'].map((c,i)=>g(60+i*88,186,edge('M0 70V8','#1f8e5d',5)+[0,72,144,216,288].map(a=>g(0,0,o(0,-15,10,13,c,2.5),1,a)).join('')+o(0,0,9,9,'#fff3c4',3))).join('')
