// Two hands, then the whole picture: a player helps the other team's player up.
const {box,p,g,r,o,flat,edge,label,text,sky,field,pitch,room,ball,heart,boy,girl,farmer,teacher,person,layer,at,go,cover,course,bubble,tick}=textKit
const hands=edge('M60 236 252 168','#152b50',62)+edge('M60 236 252 168','#e89b60',52)+edge('M500 236 308 168','#152b50',62)+edge('M500 236 308 168','#b76a48',52)+edge('M40 243 104 220','#7552db',60)+edge('M520 243 456 220','#fa684e',60)+p('M226 128Q280 100 334 130 350 168 326 196 280 214 234 196 208 164 226 128Z','#e89b60',5)+edge('M246 150Q276 136 304 150M242 172Q276 158 306 172','#152b50',4.5)+p('M322 132Q344 150 334 186L306 192Q318 160 300 138Z','#b76a48',4.5)
const close=flat('<rect width="560" height="300" fill="#51d8a4"/>')+hands
const fallen=g(372,214,p('M-6 6 60 20 66 34-8 30Z','#fffdf4')+p('M-30-20Q-6-34 12-14L10 30H-30Z','#fa684e')+edge('M-24-8-66-44','#152b50',19)+edge('M-24-8-68-46','#b76a48',12)+o(-6,-52,27,26,'#b76a48')+p('M-34-58Q-30-86-4-84 26-82 22-52 8-70-34-58Z','#392733')+edge('M-16-54V-50M4-54V-50M-14-40Q-6-34 4-41','#152b50',3.5),1.05)
const helper=person(210,136,1.15,0)+edge('M236 156 296 166','#152b50',20)+edge('M236 156 298 167','#e89b60',13)
const world=flat('<rect width="560" height="300" fill="#dff3ff"/>')+o(280,330,300,170,'#4db7ec',5)+flat('<path d="M40 256Q120 200 210 214 236 250 180 272 110 300 60 290ZM330 206Q430 200 500 260 470 290 400 262 330 250 330 206Z" fill="#45cf95"/>')
const crowd=[[70,'#fa684e',1],[170,'#7552db',0],[390,'#2a9d6f',1],[490,'#ffb01f',0]]
const oranges=[[250,262],[300,274],[356,254],[214,280],[402,276]].map(([x,y])=>o(x,y,13,13,'#ff9a2f',3)).join('')
const bag=p('M300 216 356 206 366 246 312 252Z','#c98242')
