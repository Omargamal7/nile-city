// A channel from the Nile that splits: one arm to the wheat, one arm through the water works to a bottle.
const {box,p,g,r,o,flat,edge,label,text,sky,field,river,bottle,wheat,bin,wrapper,ball,drop,boy,girl,farmer,layer,at,go,cover,course,bubble,tick}=textKit
const land=flat('<rect width="560" height="300" fill="#f3dcae"/>')
const dryBed=edge('M96 150H190M190 150Q230 150 236 110T300 76H420M190 150Q230 150 236 196T300 226H420','#c9a868',26)
const wet=edge('M96 150H164','#4db7ec',20)
const toWheat=edge('M160 150H190Q230 150 236 110T300 76H430','#4db7ec',20)
const toBottle=edge('M160 150H190Q230 150 236 196T300 226H440','#4db7ec',20)
const nile=flat('<rect width="96" height="300" fill="#4db7ec"/>')+edge('M96 0V300')+edge('M24 60H60M34 120H70M20 210H56','#c7f2ff',4)+label('Nile',49,34)
const works=r(290,196,92,60,'#c9d8ee',6)+p('M302 196V172H320V196M340 196V160H358V196Z','#9fb3d1')+text('cleans it',336,234,19)
const gate=r(150,108,18,84,'#8a5a3c',4)+r(140,98,38,16,'#e2653f',4)
const canal=field+flat('<path d="M300 210H560V300H240Z" fill="#4db7ec"/>')+edge('M300 210H560M300 210 240 300')+edge('M350 244H410M440 272H500','#c7f2ff',4)
const rug=flat('<path d="M30 236H210L190 286H8Z" fill="#fa684e"/><path d="M60 236H84L64 286H38ZM120 236H146L128 286H100Z" fill="#fffdf4"/>')
const tap=(on)=>flat('<rect width="560" height="300" fill="#dff3f0"/><rect y="236" width="560" height="64" fill="#b7d9d3"/>')+p('M250 60H330V84H296V112H270V84H250Z','#9aa3b2')+edge('M290 60V40M270 40H310',undefined,7)+(on?edge('M283 114V176','#4db7ec',13):'')+p('M226 170H342L328 250H240Z','#ffd23f')+flat('<path d="M232 176H336L334 190H234Z" fill="#4db7ec"/>')+(on?edge('M224 176Q206 200 212 244M344 176Q362 200 356 244','#4db7ec',9)+flat('<path d="M150 252Q280 236 420 252 280 272 150 252Z" fill="#4db7ec"/>'):'')
