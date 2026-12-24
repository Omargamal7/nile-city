// Scene: towels — Two wet towels hanging in the shade on a clothesline; windy vs still air.
// Settings: { left: 'wind', right: 'still' }
// States: wet, dry | Moves: dry | Things: []
const K=scienceKit

const TPARTS=Array.from({length:14},(_,i)=>({
 ox:((i*0.41)%1)-0.5,
 oy:((i*0.59)%1)-0.5,
 ph:(i*0.33)%1,
 r:2.3+(i%4)*0.6
}))

function drawTowel(ctx,cx,topY,w,h,opts){
 const {dryness=0,wind=0,time=0}=opts
 const r=Math.round(K.lerp(24,142,dryness))
 const g=Math.round(K.lerp(92,212,dryness))
 const b=Math.round(K.lerp(136,242,dryness))
 const r2=Math.round(K.lerp(15,104,dryness))
 const g2=Math.round(K.lerp(64,186,dryness))
 const b2=Math.round(K.lerp(102,224,dryness))

 ctx.save()
 const sway=wind*(16+dryness*12)
 const lift=wind*(4+dryness*6)
 const wave=(v)=>Math.sin(time*5.8-v*3.4)*sway*v + sway*0.45*v*v

 ctx.save()
 ctx.fillStyle='rgba(16,28,44,0.16)'
 ctx.beginPath()
 ctx.moveTo(cx-w/2+10,topY+8)
 ctx.lineTo(cx+w/2+10,topY+8)
 const steps=12
 for(let i=0;i<=steps;i++){
  const v=i/steps
  ctx.lineTo(cx+w/2+10+wave(v),topY+8+h*v-lift*v*0.3)
 }
 for(let i=steps;i>=0;i--){
  const v=i/steps
  ctx.lineTo(cx-w/2+10+wave(v),topY+8+h*v-lift*v*0.3)
 }
 ctx.closePath();ctx.fill()
 ctx.restore()

 const fg=ctx.createLinearGradient(cx-w/2,topY,cx+w/2,topY)
 fg.addColorStop(0,`rgb(${r2},${g2},${b2})`)
 fg.addColorStop(.26,`rgb(${Math.min(255,r+20)},${Math.min(255,g+22)},${Math.min(255,b+18)})`)
 fg.addColorStop(.52,`rgb(${r},${g},${b})`)
 fg.addColorStop(.78,`rgb(${Math.min(255,r+14)},${Math.min(255,g+16)},${Math.min(255,b+14)})`)
 fg.addColorStop(1,`rgb(${r2},${g2},${b2})`)

 ctx.fillStyle=fg
 ctx.beginPath()
 ctx.moveTo(cx-w/2,topY)
 ctx.lineTo(cx+w/2,topY)
 for(let i=0;i<=steps;i++){
  const v=i/steps
  ctx.lineTo(cx+w/2+wave(v),topY+h*v-lift*v*0.35)
 }
 for(let i=steps;i>=0;i--){
  const v=i/steps
  ctx.lineTo(cx-w/2+wave(v),topY+h*v-lift*v*0.35)
 }
 ctx.closePath()
 ctx.fill()

 const bandV0=0.76,bandV1=0.84
 ctx.fillStyle=`rgba(255,255,255,${K.lerp(0.22,0.52,dryness)})`
 ctx.beginPath()
 ctx.moveTo(cx-w/2+wave(bandV0),topY+h*bandV0-lift*bandV0*0.35)
 ctx.lineTo(cx+w/2+wave(bandV0),topY+h*bandV0-lift*bandV0*0.35)
 ctx.lineTo(cx+w/2+wave(bandV1),topY+h*bandV1-lift*bandV1*0.35)
 ctx.lineTo(cx-w/2+wave(bandV1),topY+h*bandV1-lift*bandV1*0.35)
 ctx.closePath()
 ctx.fill()

 ctx.strokeStyle=`rgba(255,255,255,${K.lerp(0.18,0.55,dryness)})`
 ctx.lineWidth=1.5
 ctx.stroke()

 const wet=1-dryness
 if(wet>0.25){
  const dampG=ctx.createLinearGradient(0,topY+h*0.55,0,topY+h)
  dampG.addColorStop(0,'rgba(8,36,64,0)')
  dampG.addColorStop(1,`rgba(8,36,64,${0.32*wet})`)
  ctx.fillStyle=dampG
  ctx.fill()

  for(let d=0;d<2;d++){
   const u=(time*0.45+d*0.52)%1
   const dx=cx+(d===0?-w*0.24:w*0.2)+wave(1)
   const dy=topY+h-lift*0.35+4+u*38
   const alpha=wet*(1-u)*0.85
   ctx.save()
   ctx.globalAlpha=alpha
   ctx.fillStyle='#5cc8ff'
   ctx.beginPath()
   ctx.moveTo(dx,dy-6)
   ctx.quadraticCurveTo(dx+4,dy+2,dx,dy+4)
   ctx.quadraticCurveTo(dx-4,dy+2,dx,dy-6)
   ctx.fill()
   ctx.restore()
  }
 }

 for(const px of [cx-w*0.34,cx+w*0.34]){
  ctx.fillStyle='#c48a4a'
  ctx.fillRect(px-4,topY-12,8,20)
  ctx.fillStyle='#e4b476'
  ctx.fillRect(px-3,topY-12,3,20)
  ctx.fillStyle='#6c451e'
  ctx.fillRect(px-4,topY-2,8,2)
 }
 ctx.restore()
}

function renderTowels(ctx,set,opts){
 const {
  dryProg=0,
  vaporPhase=0,
  camZoom=1,
  camX=280,
  camY=150,
  time=0
 }=opts

 const lWind=set.left==='wind'
 const rWind=set.right==='wind'

 ctx.save()
 K.cam(ctx,camX,camY,camZoom)

 const bg=ctx.createLinearGradient(0,0,0,300)
 bg.addColorStop(0,'#7c94a8')
 bg.addColorStop(.52,'#9db0bf')
 bg.addColorStop(1,'#7d8c99')
 ctx.fillStyle=bg
 ctx.fillRect(-60,-40,680,360)

 ctx.fillStyle='#465868'
 ctx.fillRect(-40,0,640,26)
 ctx.fillStyle='rgba(20,34,48,0.18)'
 ctx.fillRect(-40,26,640,18)

 const gr=ctx.createLinearGradient(0,248,0,310)
 gr.addColorStop(0,'#8d98a2')
 gr.addColorStop(1,'#6d7782')
 ctx.fillStyle=gr
 ctx.fillRect(-60,248,680,70)

 const drawPost=(x)=>{
  const pg=ctx.createLinearGradient(x-9,0,x+9,0)
  pg.addColorStop(0,'#634328')
  pg.addColorStop(.4,'#9c6c42')
  pg.addColorStop(1,'#4d321c')
  ctx.fillStyle=pg
  ctx.fillRect(x-8,46,16,222)
  ctx.fillStyle='#b38152'
  ctx.fillRect(x-10,42,20,7)
 }
 drawPost(32)
 drawPost(528)
 ctx.fillStyle='rgba(255,255,255,0.18)'
 ctx.fillRect(278,34,4,218)

 ctx.strokeStyle='#3c4650'
 ctx.lineWidth=3
 ctx.beginPath()
 ctx.moveTo(32,68)
 ctx.quadraticCurveTo(280,82,528,68)
 ctx.stroke()
 ctx.strokeStyle='rgba(255,255,255,0.35)'
 ctx.lineWidth=1
 ctx.beginPath()
 ctx.moveTo(32,67)
 ctx.quadraticCurveTo(280,81,528,67)
 ctx.stroke()

 const sides=[
  {cx:158,isWind:lWind,x0:44,x1:268},
  {cx:402,isWind:rWind,x0:292,x1:516}
 ]

 for(const s of sides){
  const dry=s.isWind?dryProg:dryProg*0.08
  const windAmt=s.isWind?(0.55+0.45*dryProg):0

  if(s.isWind){
   const sw=((time*95)%90)
   K.windRibbon(ctx,s.x0+4+sw*0.55,104,126,7,time*5.2+0.4,0.85)
   K.windRibbon(ctx,s.x0+14+((sw+45)%90)*0.5,154,136,8,time*5.2+2.0,0.92)
   K.windRibbon(ctx,s.x0+6+((sw+70)%90)*0.55,202,118,6,time*5.2+3.6,0.80)
  }

  drawTowel(ctx,s.cx,75,112,138,{dryness:dry,wind:windAmt,time})

  const vLevel=s.isWind?(dryProg>0.02?(1-dryProg*0.72)*0.95:0.25):0.18
  for(const p of TPARTS){
   const u=(p.ph+vaporPhase*(s.isWind?1.8:0.45))%1
   const alpha=vLevel*(u<0.15?u/0.15:Math.pow(1-(u-0.15)/0.85,1.4))
   const vx=s.cx+p.ox*92+(s.isWind?u*72:0)
   const vy=145+p.oy*96-u*(s.isWind?44:34)
   K.vaporOrb(ctx,vx,vy,p.r,alpha)
  }
 }

 ctx.restore()
}

const coverSvg=set=>`<svg viewBox="0 0 560 300" aria-hidden="true">
<defs>
 <linearGradient id="twBg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#7c94a8"/><stop offset="100%" stop-color="#9db0bf"/></linearGradient>
 <linearGradient id="twWet" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#13486e"/><stop offset="50%" stop-color="#226f9e"/><stop offset="100%" stop-color="#13486e"/></linearGradient>
 <linearGradient id="twDry" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#68b8e0"/><stop offset="50%" stop-color="#9fe0fc"/><stop offset="100%" stop-color="#68b8e0"/></linearGradient>
</defs>
<rect width="560" height="300" fill="url(#twBg)"/>
<rect width="560" height="24" fill="#465868"/>
<rect y="248" width="560" height="52" fill="#7c8792"/>
<path d="M30 68Q280 82 530 68" fill="none" stroke="#3c4650" stroke-width="3"/>
<rect x="104" y="75" width="110" height="136" rx="4" fill="url(#twDry)"/>
<rect x="346" y="75" width="110" height="136" rx="4" fill="url(#twWet)"/>
<path d="M50 112Q120 96 190 114M64 162Q138 148 214 166" fill="none" stroke="#e4f7ff" stroke-width="3.5" stroke-linecap="round" stroke-opacity=".8"/>
</svg>`

const el=L=>L.one('#twCv')

scene('towels',{
 set:{left:'wind',right:'still'},
 things:[],
 draw:(L)=>K.canvas('twCv'),
 states:{
  wet:(L,set)=>K.runIdle(el(L),(ctx,t)=>renderTowels(ctx,set,{dryProg:0,vaporPhase:t*0.2,time:t})),
  dry:(L,set)=>K.runIdle(el(L),(ctx,t)=>renderTowels(ctx,set,{dryProg:1,vaporPhase:t*0.22,time:t}))
 },
 moves:{
  dry:{
   from:'wet',to:'dry',ms:3400,
   before:(L,set)=>K.runMove(el(L),3400,(ctx,p,t)=>{
    const e=K.ease.inOutCubic(p)
    renderTowels(ctx,set,{
     dryProg:e,
     vaporPhase:p*2.6,
     camZoom:K.lerp(1,1.08,Math.sin(p*Math.PI)),
     camX:280,camY:148,time:t
    })
   }),
   play:()=>[]
  }
 },
 cover:coverSvg
})
