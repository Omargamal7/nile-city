// Drawings for the weather lesson: the wall of days, the forecast card, the pitch by the sea and what you can build.
const skyKit=(()=>{
  const navy='#152b50',butter='#ffe378',white='#fffdf4'
  const p=(d,c='none',w=3.5,s=navy)=>`<path d="${d}" fill="${c}" stroke="${s}" stroke-width="${w}"/>`
  const r=(x,y,w,h,rad,c,s=navy,k=3.5)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rad}" fill="${c}" stroke="${s}" stroke-width="${k}"/>`
  const o=(x,y,rx,ry,c,s='none',k=0)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" stroke="${s}" stroke-width="${k}"/>`
  const g=(x,y,body,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${body}</g>`
  const list=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
  const drop=(x,y,s=1,c='#fff')=>g(x,y,`<path d="M0-11C5-3 8 1 8 5A8 8 0 0 1-8 5C-8 1-5-3 0-11Z" fill="${c}" stroke="none"/>`,s)
  const cloud=(x,y,s,c=white)=>g(x,y,p('M-38 14C-58 14-58-10-36-10-32-34 2-36 8-16 34-26 48 14 28 14Z',c),s)
  const sun=(x,y,s)=>g(x,y,list(8,i=>`<g transform="rotate(${i*45})">${p('M0-19V-26','none',4,'#f0940f')}</g>`)+o(0,0,13,13,'#ffd23f','#f0940f',3),s)
  const flake=(x,y,s)=>g(x,y,list(3,i=>`<g transform="rotate(${i*60})">${p('M0-11V11M-4-8 0-4 4-8M-4 8 0 4 4 8','none',2.6,'#2b6fb5')}</g>`),s)
  // One square is one day. Dry: yellow with a sun. Wet: blue with a drop. Snow: white with a flake.
  const day=(kind,x,y,c)=>{
    const k=c/41,look={dry:['#ffe58a','#d59a13'],wet:['#2f7fd6','#174f91'],snow:['#ffffff','#5b8fc4'],clear:['#cfe6f7','#8db4d4']}[kind]
    return g(x,y,r(1.5,1.5,38,38,7,look[0],look[1],2)+(kind==='wet'?drop(20.5,21,1.15):kind==='dry'?o(20.5,20.5,7,7,'#f7a81b'):kind==='snow'?flake(20.5,20.5,.95):''),k)
  }
  // The last square is today. Days run down, weeks run across.
  function wall({kinds,x=13.500,y=6.500,cell=41,rings=[],weeks=[],hide=false}){
    return list(91,i=>`<g class="skyDay${hide?'':' on'}" data-d="${i}">${day(kinds[i],x+Math.floor(i/7)*cell,y+i%7*cell,cell)}</g>`)+
      weeks.map(w=>`<rect class="skyWeek" x="${x+w*cell-1}" y="${y-2}" width="${cell+1}" height="${7*cell+4}" rx="8" fill="none" stroke="${navy}" stroke-width="4.5"/>`).join('')+
      rings.map(i=>`<rect class="skyRing" data-d="${i}" x="${x+Math.floor(i/7)*cell-1}" y="${y+i%7*cell-1}" width="${cell+1}" height="${cell+1}" rx="9" fill="none" stroke="#ff7a1a" stroke-width="5"/>`).join('')
  }
  const empty=(x=13.500,y=6.500,cell=41)=>r(-4,-4,568,308,0,'#e9eef5','none',0)+list(91,i=>g(x+Math.floor(i/7)*cell,y+i%7*cell,r(1.5,1.5,38,38,7,'#f7f9fc','#cdd7e4',2),cell/41))
  const thermo=(lit)=>p('M-7-24A7 7 0 0 1 7-24V6A13 13 0 1 1-7 6Z',white)+o(0,16,8,8,lit?'#ff6a55':'#9fb1c6')+p('M0 12V-14','none',5,lit?'#ff6a55':'#9fb1c6')
  const wind=(lit)=>p('M-28-9H9Q23-9 21-20 17-29 9-23M-28 3H22Q34 4 31 15 26 23 17 17M-28 15H1','none',5,lit?'#2b9e8f':'#9fb1c6')
  const rain=(lit)=>cloud(0,-8,.62,lit?'#cfe4fb':'#e4e9f0')+drop(-15,18,.8,lit?'#1f6fd0':'#9fb1c6')+drop(1,23,.8,lit?'#1f6fd0':'#9fb1c6')+drop(17,18,.8,lit?'#1f6fd0':'#9fb1c6')
  const three=(lit=[1,1,1])=>[[thermo,52],[wind,140],[rain,228]].map(([f,x],i)=>`<g class="skyPart" data-part="${i}">${r(x-39,8,78,74,14,lit[i]?'#fff6cf':'#f4f6f9',lit[i]?navy:'#b9c5d4',lit[i]?3.5:2.5)}${g(x,45,f(lit[i]))}</g>`).join('')
  // The pitch by the sea. The grass is one flat field, so water and dry ground can lie on it.
  const grass='M0 168H560V300H0Z'
  const lines='<g fill="none" stroke="#eafff5" stroke-width="4"><path d="M0 178H560M280 178V300M0 205H70L38 300M560 205H490L522 300"/><ellipse cx="280" cy="242" rx="62" ry="27"/></g>'
  const goal=(x,m)=>g(x,150,`<g transform="scale(${m} 1)">${p('M0 62V0H46L58 48V72','none',7,white)}${p('M0 0 14 56M16 0 28 62M32 0 44 66M4 18H50M7 38H55','none',1.8,white)}</g>`)
  const sea=r(0,0,560,300,0,'#a9e5fa','none',0)+sun(86,46,1.35)+cloud(410,46,.95)+cloud(246,34,.6)+r(0,96,560,60,0,'#1fa9c9','none',0)+
    list(9,i=>p(`M${14+i*64} ${108+i%3*13}q8 6 16 0q8 6 16 0`,'none',3,white))+
    g(474,100,p('M-14 0-9-62H9L14 0Z',white,3)+p('M-12-20H12M-10-42H10','none',9,'#fa684e')+r(-11,-78,22,17,4,butter,navy,3)+p('M-14-78 0-92 14-78Z','#fa684e',3))+
    p('M0 150Q140 140 280 150T560 148V172H0Z','#f4dca6','#e2c37c',3)+`<path d="${grass}" fill="#45cf95" stroke="none"/>`+list(5,i=>`<path d="M${i*112+20} 168h56l-14 132h-76Z" fill="#37bd85" stroke="none"/>`)+lines+goal(18,1)+goal(542,-1)
  const own=r(0,0,560,300,0,'#a9e5fa','none',0)+sun(86,42,1.2)+cloud(400,40,.9)+list(8,i=>r(i*74-14,[96,74,108,84,100,70,92,80][i],66,90,4,['#f2b26d','#c9d8ee','#fdb4ab','#bfaef9'][i%4],navy,3)+list(4,j=>r(i*74-2+(j%2)*26,[96,74,108,84,100,70,92,80][i]+12+(j>1)*24,14,14,2,'#fffdf4',navy,2)))+`<path d="${grass}" fill="#45cf95" stroke="none"/>`+list(5,i=>`<path d="M${i*112+20} 168h56l-14 132h-76Z" fill="#37bd85" stroke="none"/>`)+lines+goal(18,1)+goal(542,-1)
  const mountain=r(0,0,560,300,0,'#a9e5fa','none',0)+cloud(80,60,1)+cloud(480,50,.9)+p('M20 300 190 80 250 150 320 50 540 300Z','#5b7ea6')+p('M190 80 152 130 178 122 196 142 214 118 250 150ZM320 50 268 118 292 112 312 136 334 110 352 134 370 112 392 128Z','#fff')+p('M0 260Q140 230 280 256T560 250V300H0Z','#fff')+list(26,i=>o((i*83+24)%560,(i*59+17)%240,3,3,'#fff'))
  const flood=`<path d="M0 182Q90 174 180 184T370 182 560 186V300H0Z" fill="#4aa7e6" stroke="none" opacity=".88"/>`+list(8,i=>p(`M${24+i*70} ${208+i%3*30}q12 8 24 0q12 8 24 0`,'none',3.5,'#d9f1ff'))
  const puddle=o(180,232,72,15,'#6fbdf0')+o(392,262,86,17,'#6fbdf0')+o(420,204,48,9,'#6fbdf0')
  const parched=`<path d="${grass}" fill="#d9b45b" stroke="none"/>`+lines+list(7,i=>p(`M${30+i*78} ${205+i%3*32}l16 9-6 13 19 8M${46+i*78} ${214+i%3*32}l15-6`,'none',3,'#a37a2b'))
  const sparkle=(x,y)=>g(x,y,p('M0-15Q2-2 13 0 2 2 0 15-2 2-13 0-2-2 0-15Z',white,2.5))
  const sheet=r(0,0,560,600,0,'#4f7fae33','none',0)+list(70,i=>p(`M${(i*83+11)%560} ${(i*131+20)%590}l-7 24`,'none',4,'#e6f6ff'))
  const tools={
    sprinkler:p('M0 58V6','none',11)+p('M0 58V6','none',5,'#9aa9bd')+r(-15,-8,30,16,6,'#fa684e')+[-1,1].map(d=>[[60,-14],[46,-40],[24,-54]].map(([x,y])=>p(`M${d*14}-6Q${d*x*.6} ${y-14} ${d*x} ${y+24}`,'none',4.5,'#2f7fd6')).join('')).join('')+r(-26,54,52,9,4,navy),
    drain:r(-52,-8,104,54,9,'#8896aa')+list(5,i=>p(`M${-36+i*18} 2V36`,'none',7))+p('M-24-56Q-8-46-8-22M24-56Q8-46 8-22','none',6,'#2f7fd6')+p('M-20-32-8-18 3-32M-3-32 8-18 20-32','none',5,'#2f7fd6')
  }
  const tool=(name,more='aria-hidden="true"')=>pairKit.box('-70 -66 140 136',tools[name],more)
  const jackets=pairKit.box('0 0 150 96',[[42,'#ffcf2e'],[108,'#ffcf2e']].map(([x,c])=>g(x,48,p('M-13-34Q0-44 13-34L32-22 40 14 27 19 22 4V40H-22V4L-27 19-40 14-32-22Z',c)+p('M0-28V38','none',3)+p('M-13-34Q0-20 13-34','#e39b12',3)+drop(-10,14,.6,'#2f7fd6')+drop(12,24,.6,'#2f7fd6'))).join(''),'aria-hidden="true"')
  return {own,mountain,wall,empty,day,three,sea,flood,puddle,parched,sheet,tool,tools,jackets,sparkle,drop,cloud,sun}
})()
