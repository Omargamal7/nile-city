const ink='#172e4d',paper='#fffdf7',coral='#ff865f',mint='#79e2c1',yellow='#ffdb58',lilac='#c3afff'
function icon(name,size=21){
 const d={back:'M20 12H4m7-7-7 7 7 7',next:'M4 12h16m-7-7 7 7-7 7',book:'M5 5a2 2 0 012-2h12v18H7a2 2 0 01-2-2zM3 7h4M3 12h4M3 17h4M11 8h4m-4 4h3',die:'M4 2h16q2 0 2 2v16q0 2-2 2H4q-2 0-2-2V4q0-2 2-2ZM7 7h.2M17 7h.2M12 12h.2M7 17h.2M17 17h.2',again:'M4 5v6h6M4.5 10a8 8 0 1 1 1 7',close:'M5 5l14 14M19 5 5 19',copy:'M8 8h12v13H8zM4 16H3V3h12v1',pen:'M4 15l12-12q1-1 2 0l3 3q1 1 0 2L9 20l-6 1zM14 5l5 5M4 15l5 5',tick:'M3 13l6 6L21 5',person:'M7 7a4 4 0 1 0 8 0 4 4 0 1 0-8 0M3 20a8 7 0 0 1 16 0z',duo:'M4 7a3.5 3.5 0 1 0 7 0 3.5 3.5 0 1 0-7 0M1 20a6.5 6.5 0 0 1 13 0zM15 4a3.5 3.5 0 0 1 0 7m2 3q5 0 5 6h-5'}
 return '<svg aria-hidden="true" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+(name==='die'?3:2.4)+'" stroke-linecap="round" stroke-linejoin="round"><path d="'+d[name]+'"/></svg>'
}
function brand(){return `<svg viewBox="0 0 56 56" width="48" height="48" aria-hidden="true"><g stroke="${ink}" stroke-width="3" stroke-linejoin="round" transform="rotate(-10 28 28)">
<path fill="${yellow}" d="M28 3Q36 2 39 15Q55 12 53 23Q53 28 43 34Q51 49 40 50Q36 51 28 44Q19 55 13 49Q9 46 13 34Q-2 28 4 20Q7 16 17 16Q21 2 28 3Z"/>
<path fill="none" stroke-linecap="round" d="M19 29Q28 39 37 29M22 21v3m12-3v3"/></g></svg>`}

const times=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const group=(x,y,s,inner,r=0)=>`<g transform="translate(${x} ${y}) scale(${s}) rotate(${r})">${inner}</g>`
const rect=(x,y,w,h,c,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`
const circ=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
const path=(d,c='none')=>`<path d="${d}" fill="${c}"/>`
const svg=(w,h,body,cls='')=>`<svg class="${cls}" aria-hidden="true" viewBox="0 0 ${w} ${h}" stroke="${ink}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg">${body}</svg>`
const none=body=>`<g stroke="none">${body}</g>`
const star=`<path d="M0-17L5-6 17-5 8 4 11 16 0 10-11 16-8 4-17-5-5-6Z" fill="#ffe260"/>`
const plane=`<g stroke-width="4">
<path d="M-29 14v14m48-12v12m-65 1h79q10 0 12-8"/>
<path d="M-8-30v-15m-59-2H53m-92 41-53-8-9-25h12l9 13 51 2" fill="#f75144"/>
<path d="M-47-10q9-28 42-24 39 0 52 30 8 23-24 23h-41q-31-2-29-29Z" fill="#ff6248"/>
<path d="M6-33v30q0 8 11 8h29q6-28-40-38Z" fill="#93ebf8"/>
<path d="M13-25l13 16m-4-12 8 9" stroke="#fff" stroke-width="3"/>
${rect(-34,-21,28,24,'#274867',7)}
${path('M-20-15v12m-6-6h12').replace('fill="none"','stroke="#fff"')}
${circ(-91,-23,8,'#ffe064')}
<path d="M-106-33l30 20m-25 6 20-32" stroke-width="3"/>
<path d="M-55-44h94" stroke="#fbffff" stroke-width="2"/>
</g>`
function burger(){
return `<g stroke-width="4">
${rect(-59,18,118,27,'#f7a440',14)}
${rect(-64,0,128,28,'#82452e',13)}
${path('M-60 0l30 18 19-12L9 21 41 4 60 2V-9H-60Z','#ffda43')}
${rect(-58,-18,116,16,'#f95543',8)}
${path('M-60-20q-18 14 1 19 10 3 15-6 12 13 25 0 19 15 33 1 17 10 25-2 14 10 25 1 6-7-6-13Z','#9cde49')}
${path('M-61-23c6-52 111-52 122 0q3 9-12 9h-98q-14 0-12-9Z','#ffb443')}
<path d="M-52-30q12-21 42-23" stroke="#ffe08a" stroke-width="6"/>
<path stroke="#fff3bc" d="M-34-30l4-3m14-9 6 3m12 8 5-2m11-9 5 2m11 11 5 2"/>
<path d="M-44 34h17" stroke="#ffdf88"/></g>`}
const clap=`<g stroke-width="4">${rect(-55,-26,110,72,'#34315a',7)}
<path d="M-52-26H53V-6H-52ZM-54-26l-5-19L46-71l5 18Z" fill="#fff7df"/>
<path d="M-31-25l-11 18h15l13-18Zm36 0L-7-7H9l12-18Zm32 0L24-7h16l12-18ZM-47-47l16 15 13-4-15-15Zm35-9L4-41l14-4L2-60Zm32-8 16 15 12-4-15-15Z" fill="#34315a"/>
<path d="M-39 10h78m-78 18h78M-5 28V11" stroke="#fff6df" stroke-width="4"/></g>`
function palm(x,y,s,flip=1){
return group(x,y,s,`<g transform="scale(${flip} 1)" stroke-width="3"><path d="M-9 0Q-10-65 8-119L18-114Q1-58 10 0Z" fill="#c78247"/>
<path d="M-4-22l11-3M-3-46l10-2M0-66l10 1M6-93l7 3" stroke="#7e513a"/>
${group(13,-113,1,[-150,-118,-70,-15,32,86,135].map((a,i)=>group(0,0,1,path('M0 0Q18-35 64-12L44-10l-7-4 1 5-12 3-5-4v5Z',['#258873','#3bb37a','#95d750','#a6d752','#30ad78','#158571','#4dc477'][i]),a)).join(''))}
${circ(10,-109,6,'#c37936')+circ(21,-109,5,'#ebaa44')}</g>`)}
function cloud(x,y,s){return group(x,y,s,path("M0 0q1-15 29-15 15-38 62-22 33-64 96-4 29-14 47 11 62-7 65 30Z","#fffdf3"))}
function sky(){
let city=times(49,i=>{let h=25+(i*79%45)+12*Math.cos(i*1.2);return group(i*33-10,338-h,1,rect(0,0,32,h+4,i%2?'#93c9d5':'#a4cfd2')+times(3,j=>rect(4+j*10,9,5,10,'#75b0c2'))+rect(5,-5,18,6,'#95c3cf'))})
return `<svg aria-hidden="true" class="sky" viewBox="0 0 1520 610" preserveAspectRatio="none">
<defs><linearGradient id="skyline" x2="0" y2="1"><stop stop-color="#77d5fa"/><stop stop-color="#b5edff" offset=".32"/><stop stop-color="#fff0bd" offset=".6"/></linearGradient><linearGradient id="water" x2="0" y2="1"><stop stop-color="#51cdda"/><stop stop-color="#37b2d1" offset="1"/></linearGradient></defs>


<g class="clouds">${cloud(-100,140,1.38)+cloud(284,105,.6)+cloud(1006,144,.53)+cloud(1206,170,1.4)+cloud(422,228,.77)}</g>
${path('M0 295L169 130 332 295 427 185 578 304 1029 293 1150 215 1217 284 1354 182 1520 294V350H0Z','#f9cf83')}
${path('M169 130L126 294H332ZM427 185L399 304H578ZM1354 182L1315 300H1520Z','#e5ac71')}
${group(500,95,.85,`<path d="M5 260L15 96Q8 75 11 67H41Q44 75 37 96L48 260Z" fill="#75a9bd"/><path d="M13 106l22 35-26 45 31 50m-1-130-27 35 30 45-31 50M26 68V16" stroke="#d5ecec" stroke-width="4" fill="none"/>${rect(6,70,40,8,'#578fa9',4)+rect(12,61,28,8,'#578fa9')+rect(24,10,4,51,'#6496a6') }`)}
${city}
${times(68,i=>circ(i*23,342,10+i*37%18,'#56afa0'))}
${rect(0,344,1520,266,'url(#water)')}
${times(100,i=>rect(i*213%1520,351+(i*61%256),10+i*37%68,3,i%3?'#a2f5ef91':'#279dbe88',2))}
<g fill="none" stroke="#397999" stroke-width="3.6" stroke-linecap="round">${[[294,64,1],[332,46,.6],[1080,73,.8],[1110,92,.55],[1360,78,.95]].map(([x,y,s])=>group(x,y,s,path('M0 0q10-4 17 6 6-12 18-10'))).join('')}</g>
</svg>`
}
function building(i){
let base=`<ellipse cx="200" cy="300" rx="192" ry="18" fill="#1775a5" opacity=".45" stroke="none"/>${rect(16,263,368,38,'#db9260',20)+rect(12,246,376,42,'#fff0bd',24)}
${palm(50,257,.86,i===1?1:-1)}${palm(339,258,.94,i===2?1:-1)}
${times(12,j=>circ((j<6?46:273)+j%6*16,241+((j*239)%15),13+j*13%10,['#36ab7c','#94d14b','#52c367'][j%3]))}`
let door=(x,y,w,h)=>rect(x,y,w,h,'#305271',6)+rect(x+5,y+6,w-10,h-12,'#88e3ec',3)+none(path(`M${x+7} ${y+h*.55}l${w*.42} -${h*.46}h${w*.3}l-${w*.72} ${h*.77}Z`,'#cff7ef'))+path(`M${x+w/2} ${y+5}v${h-8}`)
let face=i===0?`
${rect(77,122,246,142,'#8562bf',7)+rect(77,133,246,100,'#b39af9',8)}
${rect(107,91,186,85,'#bd9cf9',7)}
${times(2,j=>group(81+j*206,111,1,rect(0,0,31,150,'#af8bea',5)+rect(-4,-6,39,19,'#8056be',4)+rect(6,10,19,121,'#ffd35b',6)))}
${door(152,189,96,75)}
${times(2,j=>group(118+j*132,205,1,rect(0,0,30,43,'#623c9d',3)+rect(3,3,24,29,j?'#60e0de':'#ff9388',2)+group(15,18,.52,star)))}
${rect(61,144,278,51,'#874db6',13)+rect(65,134,270,53,'#e05b91',10)+rect(76,144,248,33,'#fff0b4',5)}
${none(times(20,j=>circ(87+j*12,139,3,'#fffab9')+circ(87+j*12,182,3,'#fffab9')))}
${group(115,160,.67,star)+group(285,160,.67,star)}
<text x="200" y="170" font-size="28" text-anchor="middle" fill="${ink}" stroke="none" font-family="Fredoka" font-weight="700" letter-spacing="2">STUDIO</text>
${group(201,93,1.07,clap,-7)}
${rect(137,257,126,11,'#c998f6',3)+rect(123,268,154,11,'#ff8ab0',4)}
${group(98,87,.7,star,-15)+group(284,63,.66,star,18)}
`:i===1?`
${rect(77,135,246,130,'#ed7450',10)+rect(78,166,244,78,'#ffe1a4',4)}
${door(165,179,70,86)+door(90,186,63,45)+door(246,186,63,45)}
${rect(80,108,240,34,'#ff7752',10)+rect(72,113,256,13,'#ffd176',7)}
${times(9,j=>path(`M${83+26*j} 131h26l${(j-3)*5} 32q-2 24-31 0Z`,j%2?'#fff5ce':'#ff5d4a'))}
${group(200,79,1.13,burger(),-6)}
${group(103,77,.54,star,-8)+group(289,55,.66,star,25)}
${times(2,j=>group(82+j*191,242,1,rect(0,0,43,10,'#ffc25b',4)+path('M21 10v16m-17 1h34')))}
${rect(152,263,96,12,'#fff1c4',5)}
`:`
${rect(70,148,251,116,'#ffb55c',7)+rect(77,155,237,101,'#faedd4',4)}
${rect(66,167,256,18,'#fc704a',4)+rect(90,190,135,74,'#264461',7)+rect(98,197,118,65,'#487691',5)}
${times(4,j=>path(`M100 ${203+j*12}H214`))}
${rect(233,118,88,146,'#ffda82',6)+rect(225,108,104,25,'#f65642',7)+rect(234,87,87,23,'#fff3c1',7)}
${door(244,147,66,40)+door(253,206,47,58)}
${rect(57,135,175,22,'#5c92a9',9)+rect(56,131,178,14,'#fff5d2',6)}
${path('M281 86V28L326 40 318 53 281 47','#ff5a44')}
${circ(281,25,6,'#ffdf65')}
<g class="float">${group(165,92,1.17,plane,-5)}</g>
${path('M83 270h148l18 9H67Z','#97b1b6')+path('M124 270l-7 8m73-8 8 8')}
${group(62,63,.56,star,13)}
`
return svg(400,320,base+face,'building')
}

