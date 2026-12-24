// Scene: beakers — Borosilicate glass beakers on a sunlit lab bench; one open, one covered with plastic wrap.
// Settings: { count: 2, lid: true }
// States: open, covered, lower | Moves: cover, days, trapped | Things: ['lid']
const K=scienceKit

const BPARTS=Array.from({length:16},(_,i)=>({
 ox:((i*0.37)%1)*1.5-0.75,
 ph:(i*0.29)%1,
 r:2.5+(i%4)*0.65,
 vx:Math.sin(i*2.1)*0.55
}))

function drawLabRoom(ctx,opts){
 const {dayCycle=0.22,coolRoom=false}=opts
 const sunAngle=dayCycle*Math.PI*2
 const dayFactor=coolRoom?0.35:K.clamp(Math.sin(sunAngle)*0.75+0.55,0,1)

 const wallG=ctx.createLinearGradient(0,0,0,220)
 if(coolRoom){
  wallG.addColorStop(0,'#cfd9e2')
  wallG.addColorStop(1,'#aebcc8')
 }else{
  const r=Math.round(K.lerp(42,238,dayFactor))
  const g=Math.round(K.lerp(54,230,dayFactor))
  const b=Math.round(K.lerp(82,216,dayFactor))
  wallG.addColorStop(0,`rgb(${r},${g},${b})`)
  wallG.addColorStop(1,`rgb(${Math.round(r*0.86)},${Math.round(g*0.85)},${Math.round(b*0.84)})`)
 }
 ctx.fillStyle=wallG
 ctx.fillRect(-60,-40,680,265)

 const wx=70,wy=16,ww=420,wh=138
 ctx.save()
 ctx.beginPath();ctx.rect(wx,wy,ww,wh);ctx.clip()
 const skyG=ctx.createLinearGradient(0,wy,0,wy+wh)
 if(coolRoom){
  skyG.addColorStop(0,'#7c95aa')
  skyG.addColorStop(1,'#b8c9d6')
 }else if(dayFactor>0.45){
  skyG.addColorStop(0,'#2b83d4')
  skyG.addColorStop(1,'#a8ddfa')
 }else if(dayFactor>0.2){
  skyG.addColorStop(0,'#3b4278')
  skyG.addColorStop(.6,'#c26d5c')
  skyG.addColorStop(1,'#f2b978')
 }else{
  skyG.addColorStop(0,'#0e1b38')
  skyG.addColorStop(1,'#243b6b')
 }
 ctx.fillStyle=skyG
 ctx.fillRect(wx,wy,ww,wh)

 if(!coolRoom){
  const cx=wx+ww/2,cy=wy+wh+22,rad=165
  const sx=cx-Math.cos(sunAngle)*rad,sy=cy-Math.sin(sunAngle)*rad*0.72
  if(sy<wy+wh+28){
   const sg=ctx.createRadialGradient(sx,sy,4,sx,sy,38)
   sg.addColorStop(0,'#fffbe0')
   sg.addColorStop(.45,'#ffd447')
   sg.addColorStop(1,'rgba(255,200,40,0)')
   ctx.fillStyle=sg
   ctx.beginPath();ctx.arc(sx,sy,38,0,Math.PI*2);ctx.fill()
   ctx.fillStyle='#ffe169'
   ctx.beginPath();ctx.arc(sx,sy,15,0,Math.PI*2);ctx.fill()
  }
  const mx=cx+Math.cos(sunAngle)*rad,my=cy+Math.sin(sunAngle)*rad*0.72
  if(my<wy+wh+24){
   ctx.fillStyle='#f4f7ff'
   ctx.beginPath();ctx.arc(mx,my,12,0,Math.PI*2);ctx.fill()
   ctx.fillStyle='#192a50'
   ctx.beginPath();ctx.arc(mx+5,my-3,10,0,Math.PI*2);ctx.fill()
  }
  if(dayFactor<0.35){
   ctx.fillStyle=`rgba(255,255,255,${(0.35-dayFactor)*2.4})`
   for(let i=0;i<14;i++){
    const stx=wx+26+((i*73)%370),sty=wy+16+((i*41)%86)
    ctx.beginPath();ctx.arc(stx,sty,1.5,0,Math.PI*2);ctx.fill()
   }
  }
 }
 ctx.restore()

 ctx.strokeStyle=coolRoom?'#8c9aa6':'#f5ede0'
 ctx.lineWidth=7
 ctx.strokeRect(wx,wy,ww,wh)
 ctx.lineWidth=4
 ctx.beginPath();ctx.moveTo(wx+ww/2,wy);ctx.lineTo(wx+ww/2,wy+wh);ctx.stroke()
 ctx.fillStyle='rgba(0,0,0,0.14)'
 ctx.fillRect(wx-6,wy+wh+4,ww+12,5)

 const benchY=212
 const bg=ctx.createLinearGradient(0,benchY,0,305)
 if(coolRoom){
  bg.addColorStop(0,'#b89c80')
  bg.addColorStop(.7,'#987b60')
  bg.addColorStop(1,'#6f5640')
 }else{
  bg.addColorStop(0,'#d4a26a')
  bg.addColorStop(.68,'#b57e46')
  bg.addColorStop(1,'#7d5027')
 }
 ctx.fillStyle=bg
 ctx.fillRect(-60,benchY,680,105)
 ctx.fillStyle='rgba(255,240,210,0.28)'
 ctx.fillRect(-60,benchY,680,3)
 ctx.fillStyle='rgba(40,22,8,0.34)'
 ctx.fillRect(-60,282,680,24)
 ctx.strokeStyle='rgba(80,45,15,0.14)'
 ctx.lineWidth=1.2
 for(let i=0;i<5;i++){
  ctx.beginPath();ctx.moveTo(-40,benchY+14+i*13);ctx.lineTo(600,benchY+16+i*13);ctx.stroke()
 }
}

function drawLooseLid(ctx,cx,cy,scale=1,rot=0){
 ctx.save()
 ctx.translate(cx,cy)
 ctx.rotate(rot)
 ctx.scale(scale,scale)
 K.shadow(ctx,2,12,42,12,.24)
 const g=ctx.createLinearGradient(-40,-10,40,12)
 g.addColorStop(0,'rgba(240,252,255,0.88)')
 g.addColorStop(.5,'rgba(195,235,255,0.58)')
 g.addColorStop(1,'rgba(255,255,255,0.82)')
 ctx.fillStyle=g
 ctx.beginPath()
 ctx.ellipse(0,0,42,14,0,0,Math.PI*2)
 ctx.fill()
 ctx.strokeStyle='rgba(255,255,255,0.95)'
 ctx.lineWidth=1.8
 ctx.stroke()
 ctx.strokeStyle='rgba(255,255,255,0.85)'
 ctx.lineWidth=1.4
 ctx.beginPath()
 ctx.moveTo(-22,-4);ctx.quadraticCurveTo(0,-9,22,-2)
 ctx.moveTo(-16,5);ctx.quadraticCurveTo(6,2,26,6)
 ctx.stroke()
 ctx.strokeStyle='#ff7b3b'
 ctx.lineWidth=3.6
 ctx.beginPath()
 ctx.ellipse(0,3,36,10,0,0,Math.PI*2)
 ctx.stroke()
 ctx.restore()
}

function renderBeakers(ctx,set,opts){
 const count=set.count===1?1:2
 const hasLid=set.lid!==false&&count===2
 const {
  leftFill=0.76,
  rightFill=0.76,
  showMark=false,
  lidState='side',
  lidT=0,
  dayCycle=0.22,
  openVapor=0,
  trappedVapor=0,
  vaporPhase=0,
  fog=0,
  drops=0,
  camZoom=1,
  camX=280,
  camY=150,
  time=0
 }=opts

 ctx.save()
 K.cam(ctx,camX,camY,camZoom)
 drawLabRoom(ctx,{dayCycle,coolRoom:count===1&&!set.lid})

 const baseY=258,bw=94,bh=134
 const leftX=count===1?280:168
 const rightX=348

 K.beaker(ctx,leftX,baseY,bw,bh,leftFill,{
  startMark:showMark?0.76:null,
  covered:false,
  time
 })

 if(openVapor>0.02){
  const liqY=baseY-(bh-18)*leftFill
  for(const p of BPARTS){
   const u=(p.ph+vaporPhase)%1
   const alpha=openVapor*(u<0.15?u/0.15:Math.pow(1-(u-0.15)/0.85,1.3))
   const vx=leftX+p.ox*(bw*0.36)*(1+u*0.85)+Math.sin(u*7+p.ph*9)*5
   const vy=liqY-u*120
   K.vaporOrb(ctx,vx,vy,p.r*(1-u*0.25),alpha)
  }
 }

 if(count===2){
  const topY=baseY-bh
  let covered=lidState==='on'
  let lidY=topY,lidScale=1
  if(lidState==='on'&&lidT>0&&lidT<1){
   lidScale=1+Math.sin(lidT*Math.PI*2)*0.04*(1-lidT)
  }

  K.beaker(ctx,rightX,baseY,bw,bh,rightFill,{
   startMark:showMark?0.76:null,
   covered,
   lidY,lidScale,
   fog,drops,time
  })

  if(trappedVapor>0.02){
   const liqY=baseY-(bh-18)*rightFill
   const ceilingY=topY+14
   const span=Math.max(20,liqY-ceilingY)
   for(const p of BPARTS){
    const u=(p.ph+vaporPhase)%1
    let yFrac,hitFlash=0
    if(u<0.55){
     yFrac=u/0.55
    }else{
     const b=(u-0.55)/0.45
     yFrac=1-b*0.55
     hitFlash=Math.max(0,1-b*4)
    }
    const vx=rightX+p.ox*(bw*0.34)+p.vx*14*Math.sin(u*Math.PI*2)
    const vy=liqY-yFrac*span
    K.vaporOrb(ctx,vx,vy,p.r*1.1,trappedVapor*0.92)
    if(hitFlash>0.05){
     ctx.save()
     ctx.strokeStyle=`rgba(255,255,255,${0.7*hitFlash*trappedVapor})`
     ctx.lineWidth=1.4
     ctx.beginPath()
     ctx.ellipse(vx,ceilingY-1,4+(1-hitFlash)*8,2+(1-hitFlash)*3,0,0,Math.PI*2)
     ctx.stroke()
     ctx.restore()
    }
   }
  }

  if(hasLid&&lidState==='side'){
   drawLooseLid(ctx,474,242,1,0)
  }else if(hasLid&&lidState==='flying'){
   const e=K.ease.inOutCubic(lidT)
   const lx=K.lerp(474,rightX,e)
   const ly=K.lerp(242,topY,e)-Math.sin(e*Math.PI)*92
   const rot=Math.sin(e*Math.PI)*-0.28
   const sc=K.lerp(1,1.12,e)
   drawLooseLid(ctx,lx,ly,sc,rot)
  }
 }

 ctx.restore()
}

const coverSvg=()=>`<svg viewBox="0 0 560 300" aria-hidden="true">
<defs>
 <linearGradient id="bkWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#e8e2d6"/><stop offset="100%" stop-color="#c9bfb0"/></linearGradient>
 <linearGradient id="bkSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#2b83d4"/><stop offset="100%" stop-color="#a8ddfa"/></linearGradient>
 <linearGradient id="bkWood" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#d4a26a"/><stop offset="100%" stop-color="#8b592c"/></linearGradient>
 <linearGradient id="bkWat" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#2cb2ee"/><stop offset="50%" stop-color="#6ad5ff"/><stop offset="100%" stop-color="#1978b8"/></linearGradient>
</defs>
<rect width="560" height="215" fill="url(#bkWall)"/>
<rect x="70" y="18" width="420" height="136" fill="url(#bkSky)" stroke="#f5ede0" stroke-width="6"/>
<rect y="212" width="560" height="88" fill="url(#bkWood)"/>
<ellipse cx="180" cy="260" rx="52" ry="15" fill="#10202f" fill-opacity=".24"/>
<path d="M135 124v132a45 12 0 0 0 90 0V124" fill="#d8f0fc" fill-opacity=".35" stroke="#eef9ff" stroke-width="2.2"/>
<path d="M139 194v60a41 10 0 0 0 82 0v-60" fill="url(#bkWat)" fill-opacity=".86"/>
<ellipse cx="180" cy="194" rx="41" ry="10" fill="#b4ecff"/>
<ellipse cx="180" cy="124" rx="45" ry="12" fill="none" stroke="#fff" stroke-width="2.2"/>
<ellipse cx="376" cy="260" rx="52" ry="15" fill="#10202f" fill-opacity=".24"/>
<path d="M331 124v132a45 12 0 0 0 90 0V124" fill="#d8f0fc" fill-opacity=".35" stroke="#eef9ff" stroke-width="2.2"/>
<path d="M335 156v98a41 10 0 0 0 82 0v-98" fill="url(#bkWat)" fill-opacity=".86"/>
<ellipse cx="376" cy="156" rx="41" ry="10" fill="#b4ecff"/>
<ellipse cx="376" cy="124" rx="48" ry="13" fill="#e6f8ff" fill-opacity=".65" stroke="#fff" stroke-width="2"/>
<path d="M329 135a47 11 0 0 0 94 0" fill="none" stroke="#ff7b3b" stroke-width="4"/>
<g fill="#fff" fill-opacity=".8"><circle cx="172" cy="160" r="3.5"/><circle cx="192" cy="142" r="3" fill-opacity=".55"/><circle cx="176" cy="112" r="2.6" fill-opacity=".35"/></g>
</svg>`

const el=L=>L.one('#bkCv')

scene('beakers',{
 set:{count:2,lid:true},
 things:['lid'],
 draw:(L,set)=>K.canvas('bkCv')+L.piece('lid','',[474,198,96,86],{tap:'The plastic wrap lid',also:'disabled'}),
 states:{
  open:(L,set)=>K.runIdle(el(L),(ctx,t)=>renderBeakers(ctx,set,{
   leftFill:0.76,rightFill:0.76,lidState:'side',openVapor:0.2,vaporPhase:t*0.2,time:t
  })),
  covered:(L,set)=>K.runIdle(el(L),(ctx,t)=>renderBeakers(ctx,set,{
   leftFill:0.76,rightFill:0.76,lidState:'on',openVapor:0.25,trappedVapor:0.22,vaporPhase:t*0.22,time:t
  })),
  lower:(L,set)=>K.runIdle(el(L),(ctx,t)=>renderBeakers(ctx,set,{
   leftFill:0.42,rightFill:0.73,showMark:true,lidState:'on',
   openVapor:0.3,trappedVapor:set.count===1?0:0.45,vaporPhase:t*0.25,
   fog:0.65,drops:0.85,time:t
  }))
 },
 moves:{
  cover:{
   from:'open',to:'covered',ms:2000,
   before:(L,set)=>K.runMove(el(L),2000,(ctx,p,t)=>{
    const landed=p>=0.76
    renderBeakers(ctx,set,{
     leftFill:0.76,rightFill:0.76,
     lidState:landed?'on':'flying',
     lidT:landed?(p-0.76)/0.24:p/0.76,
     openVapor:0.22,vaporPhase:t*0.2,
     camZoom:K.lerp(1,1.08,Math.sin(p*Math.PI)),
     camX:K.lerp(280,350,Math.sin(p*Math.PI)),
     camY:K.lerp(150,165,Math.sin(p*Math.PI)),
     time:t
    })
   }),
   play:()=>[]
  },
  days:{
   from:'covered',to:'lower',ms:4200,
   before:(L,set)=>K.runMove(el(L),4200,(ctx,p,t)=>{
    const e=K.ease.inOutCubic(p)
    const dayCycle=(0.22+p*3.0)%1
    renderBeakers(ctx,set,{
     leftFill:K.lerp(0.76,0.42,e),
     rightFill:K.lerp(0.76,0.73,e),
     showMark:p>0.12,
     lidState:'on',
     dayCycle,
     openVapor:0.95,
     trappedVapor:0.65,
     vaporPhase:p*5.5,
     fog:K.lerp(0,0.65,e),
     drops:K.lerp(0,0.85,e),
     time:t
    })
   }),
   play:()=>[]
  },
  trapped:{
   from:'lower',to:'lower',ms:3400,
   before:(L,set)=>K.runMove(el(L),3400,(ctx,p,t)=>{
    const z=p<0.25?K.ease.inOutCubic(p/0.25):p>0.82?K.ease.inOutCubic((1-p)/0.18):1
    renderBeakers(ctx,set,{
     leftFill:0.42,rightFill:0.73,showMark:true,lidState:'on',
     openVapor:0.35,trappedVapor:1.0,vaporPhase:p*3.6,
     fog:0.7,drops:0.95,
     camZoom:K.lerp(1,1.38,z),
     camX:K.lerp(280,348,z),
     camY:K.lerp(150,154,z),
     time:t
    })
   }),
   play:()=>[]
  }
 },
 cover:coverSvg
})
