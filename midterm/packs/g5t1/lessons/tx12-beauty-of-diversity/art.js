// Walls and a roof, a picture that needs two colours, and a banner that needs every letter.
const {box,p,g,r,o,flat,edge,label,text,sky,field,pitch,room,ball,drop,tick,boy,girl,person,layer,at,go,cover,course,bubble}=textKit
const grey=flat('<rect width="560" height="300" fill="#c3d3e2"/><rect y="236" width="560" height="64" fill="#7ccf8f"/>')+p('M60 60Q56 34 90 36 104 12 140 26 176 14 188 40 214 42 208 62ZM330 54Q328 30 360 32 376 8 410 22 446 12 456 36 480 38 476 56Z','#eef3f8',3)
const walls=r(178,140,20,104,'#fff0cf')+r(362,140,20,104,'#fff0cf')+r(178,232,204,16,'#a9683f',3)
const roof=p('M150 144 280 66 410 144Z','#c9512f')
const rainIn=[[222,110],[262,128],[302,112],[342,130],[240,170],[284,186],[326,172]].map(([x,y])=>drop(x,y,.7)).join('')
const pool=flat('<path d="M200 231Q280 206 360 231Z" fill="#4db7ec"/>')
const rainOut=[[120,110],[150,176],[110,206],[430,112],[412,180],[452,206],[70,150],[490,150]].map(([x,y])=>drop(x,y,.7)).join('')
const easel=(x,body)=>edge(`M${x-90} 280 ${x} 40 ${x+90} 280`,'#8a5a3c',9)+r(x-104,44,208,150,'#fffdf4',4,5)+`<svg x="${x-100}" y="48" width="200" height="142" viewBox="0 0 200 142">${flat(body)}</svg>`
const green='<rect y="70" width="200" height="72" fill="#45cf95"/><circle cx="40" cy="58" r="22" fill="#1f9d63"/><circle cx="164" cy="60" r="18" fill="#1f9d63"/>'
const blue='<rect width="200" height="70" fill="#a8dcf7"/><circle cx="40" cy="58" r="22" fill="#1f9d63"/><circle cx="164" cy="60" r="18" fill="#1f9d63"/><path d="M0 104Q100 84 200 104V130Q100 112 0 130Z" fill="#2f7fd0"/>'
const letters=(n)=>edge('M60 60V270M500 60V270','#8a5a3c',9)+[['G',0],['O',1],['A',2],['L',3]].map(([t,i])=>r(82+i*102,78,90,104,['#fa684e','#ffd23f','#7ccf8f','#a9ceff'][i],8,4)+(i>=n?text(t,127+i*102,156,72):text('?',127+i*102,154,62,'#ffffffb0'))).join('')
