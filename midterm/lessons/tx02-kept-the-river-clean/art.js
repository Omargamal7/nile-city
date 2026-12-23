// One channel, two gardens, and a brick in the way. Then the ancient Egyptian and what he says.
const {box,p,g,r,o,flat,edge,label,text,sky,field,pitch,river,room,bottle,plant,ball,loaf,drop,boy,girl,person,layer,at,go,cover,course,bubble,tick,heart}=textKit
const land=sky+flat('<rect y="120" width="560" height="180" fill="#f3dcae"/>')+edge('M0 150H560','#c9a868',34)
const bed=(x)=>r(x-76,196,152,72,'#a9683f',10)
const pipe=x=>edge(`M${x} 160V200`,'#c9a868',22)
const water1=edge('M0 150H292','#4db7ec',26)+edge('M160 160V198','#4db7ec',15)
const water2=edge('M284 150H560','#4db7ec',26)+edge('M410 160V198','#4db7ec',15)
const brick=r(284,122,34,54,'#c9512f',4)+edge('M284 149H318M301 122V149','#7a2f1c',3)
const row=(x,dry)=>[-44,0,44].map(k=>plant(x+k,206,.95,dry)).join('')
// The ancient Egyptian: the same person, in linen, with a band around his hair.
const old=(x,y,s)=>g(x,y,person(0,0,1,1,'#fff6dc','#d8b36a')+p('M-37-40Q0-56 34-40L34-31Q0-46-37-31Z','#ffd23f',3),s)
const roll=(x,y)=>loaf(x,y,.9)
