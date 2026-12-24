// The farmer and the dry land, the pencils, the child and the apples. Book sentences, pages 15 and 30.
const {box,p,g,sky,farmer,girl,boy,line,word,light,mark,drop}=ruleKit
const land=`<path d="M0 176Q140 166 280 176T560 174V300H0Z" fill="#c98f56" stroke="none"/>${[[250,214],[350,250],[450,206],[300,280],[500,268],[410,286]].map(([x,y])=>p(`M${x} ${y}l14-9 12 11 16-8M${x+14} ${y-9}l3-10`,'none',3,'#8f5d2f')).join('')}`
const greenLand=`<path d="M0 176Q140 166 280 176T560 174V300H0Z" fill="#45cf95" stroke="none"/>${[[250,232],[320,268],[390,226],[450,272],[520,236]].map(([x,y])=>g(x,y,p('M0 20V-14M0 2Q-20 0-20-16-4-16 0-2ZM0-8Q18-10 20-28 2-26 0-12Z','#1f9d63',3))).join('')}`
const can=p('M0 0H44V38H0Z','#8a70ef')+p('M44 14 76-8M70-16 84 0','none',7)+p('M4 0Q22-26 40 0','none',5)
const water=[0,1,2,3].map(i=>p(`M${4+i*13} ${4-i*3}Q${26+i*24} ${20+i*4} ${30+i*30} ${70+i*6}`,'none',6,'#2f8fe0')).join('')
const field=L=>L.full(box('0 0 560 300',sky+land))+L.piece('green',box('0 0 560 300',greenLand),[280,-3,572,306],{shown:false})+
 L.piece('farmer',box('0 0 170 200',farmer(80,96,1.05)),[110,72,180,212])+L.piece('can',box('-6 -30 100 80',can),[208,120,100,80])+L.piece('water',box('0 0 140 100',water),[318,112,140,100],{shown:false})
const pencil=(x,c,h=0)=>g(x,0,p('M-13-70H13V44L0 76-13 44Z',c)+p('M-13 44H13L0 76Z','#ffe0b0')+p('M-13-54H13','none',4)+p('M-4 66 0 76 4 66Z','#152b50'),1,h)
const shop=box('0 0 560 300',`<rect width="560" height="300" fill="#fff0cf" stroke="none"/><rect y="236" width="560" height="64" fill="#e8c48f" stroke="none"/>${p('M250 60H540V96H250ZM250 150H540V160H250Z','#c98f56')}${[0,1,2,3].map(i=>g(290+i*68,34,p('M-22-30H22V26H-22Z',['#7fd3c8','#ffb0a0','#b9a7ff','#ffd97a'][i])+p('M-12-14H12M-12-2H12','none',3))).join('')}`)
const pencils=box('0 0 250 170',[['#8a70ef',-12],['#fa684e',-4],['#28b9ab',5],['#ffd23f',12]].map(([c,h],i)=>pencil(36+i*58,c,h).replace(' 0)',' 80)')).join(''))
const apple=(x,y,s=1,face='')=>g(x,y,p('M0-26Q-14-40-32-30-50-14-40 14-26 44 0 34 26 44 40 14 50-14 32-30 14-40 0-26Z','#f0453a')+p('M0-28Q0-44 10-52','none',5,'#6b4a2f')+p('M8-42Q22-58 36-46 22-34 8-42Z','#45cf95',3)+face,s)
const mean='<path d="M-20-10-6-4M20-10 6-4" stroke="#152b50" stroke-width="4"/><circle cx="-12" cy="2" r="4" fill="#152b50"/><circle cx="12" cy="2" r="4" fill="#152b50"/><path d="M-20 14H20Q14 30 0 28-14 30-20 14Z" fill="#fff" stroke="#152b50" stroke-width="3"/><path d="M-10 14V22M0 14V24M10 14V22" stroke="#152b50" stroke-width="3"/>'
const yard=pairKit.box('0 0 560 300',pairKit.yard)
const desk=box('0 0 560 300',`<rect width="560" height="300" fill="#e7f3ee" stroke="none"/><rect y="244" width="560" height="56" fill="#d9b98c" stroke="none"/>${p('M210 24H520V112H210Z','#2f6b57')}${p('M300 188H530V206H300ZM322 206V276M508 206V276','#c98f56',4)}`)
const book=box('0 0 100 60',p('M4 14H92V52H4Z','#8a70ef')+p('M4 14Q0 33 4 52M12 22H84','none',3,'#fff'))
