// Scene: columns — Tactile 3D place-value slate board for decimal addition with spring alignment, zero-fill, and regrouping carry arcs.
// Settings: { a: '113.39', b: '38.1' }
// States: loose, lined, filled, added | Moves: line, fill, add | Things: ['b']
const K=mathsKit

const PAL={
 a:{top:'#57a8ff',bot:'#266fd4',side:'#164694',ink:'#ffffff'},
 b:{top:'#ff9b52',bot:'#e06324',side:'#993c0f',ink:'#ffffff'},
 zero:{top:'#4fe0c0',bot:'#1ea88c',side:'#116e5b',ink:'#0d2b24'},
 sum:{top:'#5ce096',bot:'#24a862',side:'#136b3c',ink:'#ffffff'},
 dot:{top:'#ffe566',bot:'#f0a818',side:'#a66b08',ink:'#1b2638'}
}

const PLACE_NAME=p=>p===3?'Th':p===2?'H':p===1?'T':p===0?'O':p===-1?'t':p===-2?'h':'th'

function layoutBoard(aRaw,bRaw){
 const info=K.parseCols(aRaw,bRaw)
 const {cols,intLen,fracLen}=info
 const hasDot=fracLen>0
 const slots=[]
 for(let i=0;i<intLen;i++)slots.push({type:'col',colIdx:i,col:cols[i]})
 if(hasDot)slots.push({type:'dot'})
 for(let i=intLen;i<cols.length;i++)slots.push({type:'col',colIdx:i,col:cols[i]})

 const n=slots.length
 const dotSlotW=24
 const digitCols=cols.length
 const maxW=460
 const gap=7
 const cellW=Math.min(58,Math.floor((maxW-(hasDot?dotSlotW:0)-(n-1)*gap)/Math.max(1,digitCols)))
 const totalW=digitCols*cellW+(hasDot?dotSlotW:0)+(n-1)*gap
 let x=Math.round((560-totalW)/2)+14
 for(const s of slots){
  s.w=s.type==='dot'?dotSlotW:cellW
  s.x=x
  s.cx=x+s.w/2
  x+=s.w+gap
 }

 const aLastSlot=slots.filter(s=>s.type==='col'&&s.col.a!=='').at(-1)
 const bLastSlot=slots.filter(s=>s.type==='col'&&s.col.b!=='').at(-1)
 let looseShiftX=0
 if(aLastSlot&&bLastSlot){
  looseShiftX=aLastSlot.cx-bLastSlot.cx
  if(Math.abs(looseShiftX)<4)looseShiftX=cellW+gap
 }

 return {info,slots,cellW,gap,looseShiftX,yA:78,yB:140,yLine:196,ySum:212,tileH:46}
}

function renderColumns(ctx,set,opts){
 const {
  alignT=0,
  fillT=0,
  addStep=-1,
  activeCol=-1,
  activeSub=0,
  spineFlash=0,
  camZoom=1,camX=280,camY=150,time=0
 }=opts

 const L=layoutBoard(set.a,set.b)
 const {info,slots,looseShiftX,yA,yB,yLine,ySum,tileH}=L
 const dotSlot=slots.find(s=>s.type==='dot')

 ctx.save()
 K.cam(ctx,camX,camY,camZoom)

 const bg=ctx.createLinearGradient(0,0,0,300)
 bg.addColorStop(0,'#172438')
 bg.addColorStop(.55,'#1f314d')
 bg.addColorStop(1,'#142033')
 ctx.fillStyle=bg
 ctx.fillRect(-60,-40,680,380)

 K.rrect(ctx,22,16,516,268,20)
 ctx.fillStyle='#243856'
 ctx.fill()
 ctx.strokeStyle='rgba(154,196,245,0.22)'
 ctx.lineWidth=2
 ctx.stroke()

 for(const s of slots){
  if(s.type==='col'){
   const isAct=s.colIdx===activeCol
   K.rrect(ctx,s.x-2,30,s.w+4,238,10)
   ctx.fillStyle=isAct?'rgba(255,216,96,0.13)':'rgba(10,18,32,0.28)'
   ctx.fill()
   if(isAct){
    ctx.strokeStyle='rgba(255,216,96,0.55)'
    ctx.lineWidth=1.8
    ctx.stroke()
   }
   ctx.fillStyle=s.col.place<0?'#7ee0d2':'#9bc4f7'
   ctx.font='700 13px Fredoka,system-ui,sans-serif'
   ctx.textAlign='center'
   ctx.textBaseline='middle'
   ctx.fillText(PLACE_NAME(s.col.place),s.cx,43)
  }
 }

 if(dotSlot){
  const glowA=0.22+alignT*0.35+spineFlash*0.43
  const sg=ctx.createLinearGradient(dotSlot.cx,32,dotSlot.cx,266)
  sg.addColorStop(0,`rgba(255,220,90,${glowA*0.35})`)
  sg.addColorStop(.5,`rgba(255,220,90,${glowA})`)
  sg.addColorStop(1,`rgba(255,220,90,${glowA*0.35})`)
  ctx.fillStyle=sg
  K.rrect(ctx,dotSlot.cx-4,34,8,230,4)
  ctx.fill()
  if(spineFlash>0.02){
   ctx.fillStyle=`rgba(255,244,170,${spineFlash*0.55})`
   K.rrect(ctx,dotSlot.cx-10,34,20,230,10)
   ctx.fill()
  }
 }

 ctx.fillStyle='#ffbd73'
 ctx.font='700 32px Fredoka,system-ui,sans-serif'
 ctx.textAlign='center'
 ctx.textBaseline='middle'
 const bSlots=slots.filter(s=>s.type==='col'&&s.col.b!=='')
 const minBX=bSlots.length?bSlots[0].x+K.lerp(looseShiftX,0,alignT):slots[0].x
 ctx.fillText('+',Math.max(42,Math.min(slots[0].x,minBX)-26),yB+tileH/2)

 const barX=slots[0].x-6,barW=(slots.at(-1).x+slots.at(-1).w)-barX+6
 const barG=ctx.createLinearGradient(barX,yLine,barX+barW,yLine)
 barG.addColorStop(0,'rgba(148,192,240,0.45)')
 barG.addColorStop(.5,'rgba(220,240,255,0.85)')
 barG.addColorStop(1,'rgba(148,192,240,0.45)')
 ctx.fillStyle=barG
 K.rrect(ctx,barX,yLine,barW,5,3)
 ctx.fill()

 for(const s of slots){
  if(s.type==='dot'){
   K.orb(ctx,s.cx,yA+tileH-11,6.5,PAL.dot.top,PAL.dot.bot)
  }else if(s.col.a!==''){
   const lift=(s.colIdx===activeCol&&activeSub<0.45)?Math.sin(activeSub/0.45*Math.PI)*6:0
   K.tile3D(ctx,s.x,yA,s.w,tileH,PAL.a,{label:s.col.a,lift})
  }else if(s.col.padA){
   if(fillT>0.01){
    const e=K.ease.outBack(fillT)
    K.tile3D(ctx,s.x,yA-(1-e)*26,s.w,tileH,PAL.zero,{label:'0',alpha:K.clamp(fillT*1.4)})
   }else{
    ctx.strokeStyle='rgba(126,224,210,0.38)'
    ctx.lineWidth=2
    ctx.setLineDash([5,4])
    K.rrect(ctx,s.x+2,yA+2,s.w-4,tileH-4,8)
    ctx.stroke()
    ctx.setLineDash([])
   }
  }
 }

 const bShiftX=K.lerp(looseShiftX,0,alignT)
 const bLift=(alignT>0.01&&alignT<0.99)?Math.sin(alignT*Math.PI)*9:0
 ctx.save()
 ctx.translate(bShiftX,0)
 for(const s of slots){
  if(s.type==='dot'){
   K.orb(ctx,s.cx,yB+tileH-11-bLift,6.5,PAL.dot.top,PAL.dot.bot)
  }else if(s.col.b!==''){
   const colLift=(s.colIdx===activeCol&&activeSub<0.45)?Math.sin(activeSub/0.45*Math.PI)*6:0
   K.tile3D(ctx,s.x,yB,s.w,tileH,PAL.b,{label:s.col.b,lift:bLift+colLift})
  }else if(s.col.padB&&alignT>0.85){
   if(fillT>0.01){
    const e=K.ease.outBack(fillT)
    K.tile3D(ctx,s.x,yB-(1-e)*26,s.w,tileH,PAL.zero,{label:'0',alpha:K.clamp(fillT*1.4)})
   }else{
    ctx.strokeStyle='rgba(126,224,210,0.42)'
    ctx.lineWidth=2
    ctx.setLineDash([5,4])
    K.rrect(ctx,s.x+2,yB+2,s.w-4,tileH-4,8)
    ctx.stroke()
    ctx.setLineDash([])
   }
  }
 }
 ctx.restore()

 const totalCols=info.cols.length
 for(const s of slots){
  if(s.type==='dot'){
   if(addStep>=info.fracLen){
    K.orb(ctx,s.cx,ySum+tileH-11,6.5,PAL.dot.top,PAL.dot.bot)
   }
   continue
  }
  const fromRight=totalCols-1-s.colIdx
  const carryDone=s.col.carryIn===1&&(fromRight<=addStep||(s.colIdx===activeCol&&activeSub>=0))
  if(carryDone){
   K.orb(ctx,s.cx,yA-14,11,'#fff3a0','#f5a614','+1')
  }

  if(fromRight<addStep){
   K.tile3D(ctx,s.x,ySum,s.w,tileH,PAL.sum,{label:s.col.s})
  }else if(s.colIdx===activeCol&&activeSub>0.42){
   const dropT=K.ease.outBack((activeSub-0.42)/0.58)
   K.tile3D(ctx,s.x,ySum-(1-dropT)*18,s.w,tileH,PAL.sum,{
    label:s.col.s,alpha:K.clamp((activeSub-0.42)*3),glow:'#5ce096'
   })
  }

  if(s.colIdx===activeCol&&s.col.carryOut===1&&activeSub>0.35&&activeSub<0.98){
   const nextSlot=slots.find(x=>x.type==='col'&&x.colIdx===s.colIdx-1)
   if(nextSlot){
    const ct=K.ease.inOutCubic((activeSub-0.35)/0.6)
    const cx=K.lerp(s.cx,nextSlot.cx,ct)
    const cy=K.lerp(yB,yA-14,ct)-Math.sin(ct*Math.PI)*56
    for(let k=1;k<=3;k++){
     const kt=Math.max(0,ct-k*0.07)
     const tx=K.lerp(s.cx,nextSlot.cx,kt)
     const ty=K.lerp(yB,yA-14,kt)-Math.sin(kt*Math.PI)*56
     ctx.fillStyle=`rgba(255,226,110,${0.45/k})`
     ctx.beginPath();ctx.arc(tx,ty,6-k,0,Math.PI*2);ctx.fill()
    }
    K.orb(ctx,cx,cy,12,'#fff7b8','#f5a614','+1')
   }
  }
 }

 ctx.restore()
}

const coverSvg=()=>`<svg viewBox="0 0 560 300" aria-hidden="true">
<defs>
 <linearGradient id="clBg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#172438"/><stop offset="100%" stop-color="#1f314d"/></linearGradient>
 <linearGradient id="clA" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#57a8ff"/><stop offset="100%" stop-color="#266fd4"/></linearGradient>
 <linearGradient id="clB" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ff9b52"/><stop offset="100%" stop-color="#e06324"/></linearGradient>
 <linearGradient id="clS" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#5ce096"/><stop offset="100%" stop-color="#24a862"/></linearGradient>
</defs>
<rect width="560" height="300" fill="url(#clBg)"/>
<rect x="24" y="18" width="512" height="264" rx="20" fill="#243856" stroke="#9ac4f5" stroke-opacity=".22" stroke-width="2"/>
<rect x="315" y="34" width="8" height="230" rx="4" fill="#ffdc5a" fill-opacity=".65"/>
<g font-family="Fredoka,system-ui,sans-serif" font-weight="700" font-size="26" text-anchor="middle" fill="#fff">
 <rect x="120" y="72" width="52" height="44" rx="9" fill="url(#clA)"/><text x="146" y="102">1</text>
 <rect x="180" y="72" width="52" height="44" rx="9" fill="url(#clA)"/><text x="206" y="102">1</text>
 <rect x="240" y="72" width="52" height="44" rx="9" fill="url(#clA)"/><text x="266" y="102">3</text>
 <circle cx="319" cy="104" r="6.5" fill="#ffd94a"/>
 <rect x="344" y="72" width="52" height="44" rx="9" fill="url(#clA)"/><text x="370" y="102">3</text>
 <rect x="404" y="72" width="52" height="44" rx="9" fill="url(#clA)"/><text x="430" y="102">9</text>
 <rect x="180" y="134" width="52" height="44" rx="9" fill="url(#clB)"/><text x="206" y="164">3</text>
 <rect x="240" y="134" width="52" height="44" rx="9" fill="url(#clB)"/><text x="266" y="164">8</text>
 <circle cx="319" cy="166" r="6.5" fill="#ffd94a"/>
 <rect x="344" y="134" width="52" height="44" rx="9" fill="url(#clB)"/><text x="370" y="164">1</text>
 <rect x="404" y="134" width="52" height="44" rx="9" fill="#32c9a9"/><text x="430" y="164" fill="#0d2b24">0</text>
 <rect x="115" y="190" width="346" height="5" rx="3" fill="#dceeff"/>
 <rect x="120" y="206" width="52" height="44" rx="9" fill="url(#clS)"/><text x="146" y="236">1</text>
 <rect x="180" y="206" width="52" height="44" rx="9" fill="url(#clS)"/><text x="206" y="236">5</text>
 <rect x="240" y="206" width="52" height="44" rx="9" fill="url(#clS)"/><text x="266" y="236">1</text>
 <circle cx="319" cy="238" r="6.5" fill="#ffd94a"/>
 <rect x="344" y="206" width="52" height="44" rx="9" fill="url(#clS)"/><text x="370" y="236">4</text>
 <rect x="404" y="206" width="52" height="44" rx="9" fill="url(#clS)"/><text x="430" y="236">9</text>
</g>
</svg>`

const el=L=>L.one('#clCv')

scene('columns',{
 set:{a:'113.39',b:'38.1'},
 things:['b'],
 draw:(L,set)=>{
  const B=layoutBoard(set.a,set.b)
  const bS=B.slots.filter(s=>s.type==='col'&&s.col.b!=='')
  const x0=(bS.length?bS[0].x:180)+B.looseShiftX-10
  const x1=(bS.length?bS.at(-1).x+bS.at(-1).w:440)+B.looseShiftX+10
  const bw=Math.max(110,x1-x0),bcx=Math.min(550-bw/2,Math.max(bw/2+10,(x0+x1)/2))
  return K.canvas('clCv')+L.piece('b','',[bcx,126,bw,78],{tap:'Slide '+set.b,also:'disabled'})
 },
 states:{
  loose:(L,set)=>K.runIdle(el(L),(ctx,t)=>renderColumns(ctx,set,{alignT:0,fillT:0,addStep:-1,time:t})),
  lined:(L,set)=>K.runIdle(el(L),(ctx,t)=>renderColumns(ctx,set,{alignT:1,fillT:0,addStep:-1,time:t})),
  filled:(L,set)=>K.runIdle(el(L),(ctx,t)=>renderColumns(ctx,set,{alignT:1,fillT:1,addStep:-1,time:t})),
  added:(L,set)=>{
   const info=K.parseCols(set.a,set.b)
   K.runIdle(el(L),(ctx,t)=>renderColumns(ctx,set,{alignT:1,fillT:1,addStep:info.cols.length,time:t}))
  }
 },
 moves:{
  line:{
   from:'loose',to:'lined',ms:2000,
   before:(L,set)=>K.runMove(el(L),2000,(ctx,p,t)=>{
    const moveT=K.ease.outBack(Math.min(1,p/0.75))
    const flash=p>0.68?Math.sin(Math.min(1,(p-0.68)/0.32)*Math.PI):0
    renderColumns(ctx,set,{alignT:moveT,fillT:0,addStep:-1,spineFlash:flash,time:t})
   }),
   play:()=>[]
  },
  fill:{
   from:'lined',to:'filled',ms:1600,
   before:(L,set)=>K.runMove(el(L),1600,(ctx,p,t)=>{
    renderColumns(ctx,set,{alignT:1,fillT:K.clamp(p*1.25),addStep:-1,time:t})
   }),
   play:()=>[]
  },
  add:{
   from:'filled',to:'added',ms:3800,
   before:(L,set)=>{
    const info=K.parseCols(set.a,set.b)
    const n=info.cols.length
    K.runMove(el(L),3800,(ctx,p,t)=>{
     const scaled=p*n
     const step=Math.min(n,Math.floor(scaled))
     const sub=scaled-step
     const activeCol=step<n?n-1-step:-1
     renderColumns(ctx,set,{
      alignT:1,fillT:1,
      addStep:step,
      activeCol,activeSub:sub,
      time:t
     })
    })
   },
   play:()=>[]
  }
 },
 cover:coverSvg
})
