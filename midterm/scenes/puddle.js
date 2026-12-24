// Scene: puddle — A sunlit (or cool overcast) stone courtyard puddle that evaporates into invisible vapor.
// Settings: { sun: false, wind: false }
// States: wet, smaller, dry | Moves: rise, dry, slow | Things: ['sun']
const K=scienceKit

const VSEEDS=Array.from({length:28},(_,i)=>({
 ox:Math.sin(i*1.93)*0.82,
 oy:Math.cos(i*2.47)*0.55,
 ph:(i*0.37)%1,
 r:2.4+(i%5)*0.75,
 drift:Math.sin(i*3.1)*22
}))

function drawPuddleShape(ctx,cx,cy,rx,ry){
 ctx.beginPath()
 const N=48
 for(let i=0;i<=N;i++){
  const a=(i/N)*Math.PI*2
  const wobble=1+0.11*Math.sin(a*2+0.4)+0.07*Math.cos(a*3-0.7)+0.04*Math.sin(a*5+1.1)
  const px=cx+Math.cos(a)*rx*wobble
  const py=cy+Math.sin(a)*ry*wobble
  if(i===0)ctx.moveTo(px,py);else ctx.lineTo(px,py)
 }
 ctx.closePath()
}

function renderPuddle(ctx,opts){
 const {
  size=1,
  dampRing=0,
  sunOn=false,
  sunPower=0,
  windPower=0,
  cool=false,
  vaporLevel=0,
  vaporPhase=0,
  camZoom=1,
  camX=280,
  camY=150,
  time=0
 }=opts

 ctx.save()
 K.cam(ctx,camX,camY,camZoom)

 const sky=ctx.createLinearGradient(0,0,0,132)
 if(cool){
  sky.addColorStop(0,'#6d859c')
  sky.addColorStop(.55,'#9db2c4')
  sky.addColorStop(1,'#cad7e0')
 }else if(sunPower>0.3){
  sky.addColorStop(0,'#1f78c8')
  sky.addColorStop(.55,'#64b5f6')
  sky.addColorStop(1,'#ffefc8')
 }else{
  sky.addColorStop(0,'#3b8cd4')
  sky.addColorStop(.6,'#84c5f2')
  sky.addColorStop(1,'#e2f1fa')
 }
 ctx.fillStyle=sky
 ctx.fillRect(-60,-40,680,175)

 const drawCloud=(cx,cy,s,col)=>{
  ctx.save()
  ctx.fillStyle=col
  ctx.beginPath()
  ctx.arc(cx-24*s,cy+4*s,16*s,0,Math.PI*2)
  ctx.arc(cx-6*s,cy-6*s,22*s,0,Math.PI*2)
  ctx.arc(cx+18*s,cy-2*s,18*s,0,Math.PI*2)
  ctx.arc(cx+32*s,cy+6*s,13*s,0,Math.PI*2)
  ctx.fill()
  ctx.restore()
 }
 const drift=Math.sin(time*0.25)*8
 if(cool){
  drawCloud(110+drift,48,1.3,'rgba(220,230,238,0.88)')
  drawCloud(265-drift*0.7,40,1.5,'rgba(202,216,228,0.92)')
  drawCloud(430+drift*0.9,52,1.35,'rgba(214,224,234,0.88)')
 }else{
  drawCloud(125+drift,46,.95,'rgba(255,255,255,0.78)')
  drawCloud(305-drift*0.6,38,.82,'rgba(255,255,255,0.62)')
 }

 const wallG=ctx.createLinearGradient(0,92,0,136)
 wallG.addColorStop(0,cool?'#9da3a8':'#e2bc8e')
 wallG.addColorStop(1,cool?'#7e858c':'#c49562')
 ctx.fillStyle=wallG
 ctx.fillRect(-40,96,640,40)
 ctx.fillStyle=cool?'#b5bcc2':'#f2d5ac'
 ctx.fillRect(-40,92,640,6)
 ctx.fillStyle='rgba(0,0,0,0.14)'
 ctx.fillRect(-40,132,640,5)

 const floorG=ctx.createLinearGradient(0,134,0,310)
 if(cool){
  floorG.addColorStop(0,'#b5babd')
  floorG.addColorStop(.5,'#9ea5aa')
  floorG.addColorStop(1,'#848d94')
 }else{
  floorG.addColorStop(0,'#e7c89c')
  floorG.addColorStop(.5,'#d9b17d')
  floorG.addColorStop(1,'#be9059')
 }
 ctx.fillStyle=floorG
 ctx.fillRect(-60,134,680,190)

 ctx.save()
 ctx.strokeStyle=cool?'rgba(62,72,82,0.22)':'rgba(126,86,42,0.22)'
 ctx.lineWidth=1.3
 const rows=[148,168,194,226,264]
 for(const ry of rows){
  ctx.beginPath();ctx.moveTo(-40,ry);ctx.lineTo(600,ry);ctx.stroke()
 }
 for(let i=-4;i<=10;i++){
  const tx=280+i*52
  const bx=280+i*92
  ctx.beginPath();ctx.moveTo(tx,134);ctx.lineTo(bx,310);ctx.stroke()
 }
 ctx.restore()

 {
  const bx=78,by=162,br=21
  K.shadow(ctx,bx+4,by+br-2,br*1.05,br*0.36,.32)
  const bg=ctx.createRadialGradient(bx-6,by-7,3,bx,by,br)
  bg.addColorStop(0,'#ffffff')
  bg.addColorStop(.65,cool?'#cfd8e0':'#e6edf4')
  bg.addColorStop(1,cool?'#7b8996':'#8d9cad')
  ctx.fillStyle=bg
  ctx.beginPath();ctx.arc(bx,by,br,0,Math.PI*2);ctx.fill()
  ctx.fillStyle='#1d2b3a'
  ctx.beginPath()
  for(let i=0;i<5;i++){
   const a=-Math.PI/2+i*Math.PI*2/5
   const px=bx+Math.cos(a)*7.5,py=by+Math.sin(a)*7.5
   if(i===0)ctx.moveTo(px,py);else ctx.lineTo(px,py)
  }
  ctx.closePath();ctx.fill()
  ctx.strokeStyle='rgba(29,43,58,0.45)';ctx.lineWidth=1.2
  for(let i=0;i<5;i++){
   const a=-Math.PI/2+i*Math.PI*2/5
   ctx.beginPath();ctx.moveTo(bx+Math.cos(a)*7.5,by+Math.sin(a)*7.5);ctx.lineTo(bx+Math.cos(a)*16,by+Math.sin(a)*16);ctx.stroke()
  }
 }

 const px=286,py=214
 const maxRx=142,maxRy=46

 if(dampRing>0.01){
  ctx.save()
  ctx.globalAlpha=dampRing
  drawPuddleShape(ctx,px,py,maxRx*1.04,maxRy*1.06)
  ctx.fillStyle=cool?'rgba(62,74,86,0.28)':'rgba(130,86,38,0.28)'
  ctx.fill()
  ctx.strokeStyle=cool?'rgba(58,72,86,0.34)':'rgba(116,74,30,0.32)'
  ctx.lineWidth=2
  ctx.setLineDash([7,5])
  ctx.stroke()
  ctx.setLineDash([])
  ctx.restore()
 }

 if(size>0.02){
  const rx=maxRx*size,ry=maxRy*size
  ctx.save()
  drawPuddleShape(ctx,px,py+1.5,rx+7,ry+3.5)
  ctx.fillStyle=cool?'rgba(56,72,88,0.34)':'rgba(118,76,34,0.36)'
  ctx.fill()

  drawPuddleShape(ctx,px,py,rx,ry)
  ctx.save()
  ctx.clip()
  const wg=ctx.createLinearGradient(px,py-ry,px,py+ry)
  if(cool){
   wg.addColorStop(0,'#7da9c8')
   wg.addColorStop(.5,'#558eb6')
   wg.addColorStop(1,'#34678d')
  }else{
   wg.addColorStop(0,'#7ed6ff')
   wg.addColorStop(.45,'#2da8e8')
   wg.addColorStop(1,'#1469a8')
  }
  ctx.fillStyle=wg
  ctx.fillRect(px-rx-20,py-ry-20,rx*2+40,ry*2+40)

  const refG=ctx.createRadialGradient(px-rx*.22,py-ry*.25,4,px-rx*.15,py-ry*.1,rx*.75)
  refG.addColorStop(0,'rgba(255,255,255,0.52)')
  refG.addColorStop(.5,'rgba(195,240,255,0.24)')
  refG.addColorStop(1,'rgba(195,240,255,0)')
  ctx.fillStyle=refG
  ctx.fillRect(px-rx-10,py-ry-10,rx*2+20,ry*2+20)

  if(sunOn&&sunPower>0.2){
   const sg=ctx.createRadialGradient(px+rx*.32,py-ry*.18,2,px+rx*.32,py-ry*.18,rx*.42)
   sg.addColorStop(0,`rgba(255,248,198,${0.85*sunPower})`)
   sg.addColorStop(.5,`rgba(255,214,88,${0.36*sunPower})`)
   sg.addColorStop(1,'rgba(255,214,88,0)')
   ctx.fillStyle=sg
   ctx.fillRect(px-rx,py-ry,rx*2,ry*2)
  }

  ctx.strokeStyle='rgba(255,255,255,0.34)'
  ctx.lineWidth=1.5
  for(let r=0;r<3;r++){
   const sh=Math.sin(time*1.8+r*2.1)*6
   ctx.beginPath()
   ctx.ellipse(px-18+r*26+sh,py-6+r*9,rx*(0.24-r*0.03),ry*0.14,0,0,Math.PI*2)
   ctx.stroke()
  }
  ctx.restore()

  drawPuddleShape(ctx,px,py,rx,ry)
  ctx.strokeStyle='rgba(220,248,255,0.82)'
  ctx.lineWidth=2
  ctx.stroke()
  ctx.restore()
 }

 if(sunOn){
  const sx=464,sy=56
  const glowR=sunPower>0.3?92:46
  if(sunPower>0.15){
   ctx.save()
   ctx.globalAlpha=0.22*sunPower
   const rays=[[sx-20,sy+24,px-80,py+10,px-10,py+20],[sx-4,sy+28,px+10,py-10,px+95,py+18],[sx+12,sy+24,px+90,py-15,px+165,py+8]]
   for(const [x0,y0,x1,y1,x2,y2] of rays){
    const rg=ctx.createLinearGradient(x0,y0,(x1+x2)/2,(y1+y2)/2)
    rg.addColorStop(0,'rgba(255,236,148,0.88)')
    rg.addColorStop(1,'rgba(255,236,148,0)')
    ctx.fillStyle=rg
    ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x1,y1);ctx.lineTo(x2,y2);ctx.closePath();ctx.fill()
   }
   ctx.restore()
  }

  const cor=ctx.createRadialGradient(sx,sy,12,sx,sy,glowR)
  cor.addColorStop(0,`rgba(255,244,180,${0.65+0.3*sunPower})`)
  cor.addColorStop(.45,`rgba(255,198,58,${0.25+0.35*sunPower})`)
  cor.addColorStop(1,'rgba(255,180,30,0)')
  ctx.fillStyle=cor
  ctx.beginPath();ctx.arc(sx,sy,glowR,0,Math.PI*2);ctx.fill()

  if(sunPower>0.2){
   ctx.save()
   ctx.translate(sx,sy)
   ctx.rotate(time*0.35)
   ctx.strokeStyle=`rgba(255,222,92,${0.85*sunPower})`
   ctx.lineWidth=3.2
   ctx.lineCap='round'
   for(let i=0;i<10;i++){
    const a=i*Math.PI*2/10
    ctx.beginPath()
    ctx.moveTo(Math.cos(a)*29,Math.sin(a)*29)
    ctx.lineTo(Math.cos(a)*(38+6*sunPower),Math.sin(a)*(38+6*sunPower))
    ctx.stroke()
   }
   ctx.restore()
  }

  const sg=ctx.createRadialGradient(sx-7,sy-7,4,sx,sy,24)
  sg.addColorStop(0,'#fffbe0')
  sg.addColorStop(.55,'#ffd447')
  sg.addColorStop(1,'#f2931e')
  ctx.fillStyle=sg
  ctx.beginPath();ctx.arc(sx,sy,24,0,Math.PI*2);ctx.fill()
 }

 if(windPower>0.05){
  const sweep=(time*110)%620
  K.windRibbon(ctx,((sweep-140)%620)-120,126,165,8,time*4.5,0.68*windPower)
  K.windRibbon(ctx,((sweep+120)%620)-120,168,185,9,time*4.5+1.7,0.75*windPower)
  K.windRibbon(ctx,((sweep+340)%620)-120,206,155,7,time*4.5+3.1,0.62*windPower)
 }

 if(vaporLevel>0.02){
  const rx=Math.max(38,maxRx*Math.max(size,0.35))
  const ry=Math.max(14,maxRy*Math.max(size,0.35))
  for(const s of VSEEDS){
   const u=(s.ph+vaporPhase)%1
   const alpha=vaporLevel*(u<0.15?u/0.15:Math.pow(1-(u-0.15)/0.85,1.45))
   const spread=1+u*1.25
   const windPush=windPower*u*95
   const vx=px+s.ox*rx*spread+Math.sin(u*6+s.ph*10)*8+windPush
   const vy=py+s.oy*ry-u*128
   const vr=s.r*(1-u*0.35)
   K.vaporOrb(ctx,vx,vy,vr,alpha)
  }
 }

 ctx.restore()
}

const coverSvg=set=>`<svg viewBox="0 0 560 300" aria-hidden="true">
<defs>
 <linearGradient id="pdSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#2279c9"/><stop offset="65%" stop-color="#76c2f5"/><stop offset="100%" stop-color="#ffefc6"/></linearGradient>
 <linearGradient id="pdFlr" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#e7c79a"/><stop offset="100%" stop-color="#be8e58"/></linearGradient>
 <linearGradient id="pdWat" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#87dcff"/><stop offset="45%" stop-color="#2ca6e6"/><stop offset="100%" stop-color="#1467a6"/></linearGradient>
 <radialGradient id="pdSun" cx="35%" cy="35%" r="65%"><stop offset="0%" stop-color="#fffce0"/><stop offset="55%" stop-color="#ffd23f"/><stop offset="100%" stop-color="#f08c1a"/></radialGradient>
 <radialGradient id="pdGlow" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#ffe77a" stop-opacity=".75"/><stop offset="100%" stop-color="#ffbe2e" stop-opacity="0"/></radialGradient>
</defs>
<rect width="560" height="136" fill="url(#pdSky)"/>
<rect y="96" width="560" height="40" fill="#d9ad7b"/><rect y="92" width="560" height="6" fill="#f3d8b0"/>
<rect y="136" width="560" height="164" fill="url(#pdFlr)"/>
<g stroke="#7a5226" stroke-opacity=".22" stroke-width="1.3"><line x1="0" y1="168" x2="560" y2="168"/><line x1="0" y1="210" x2="560" y2="210"/><line x1="0" y1="260" x2="560" y2="260"/><line x1="140" y1="136" x2="40" y2="300"/><line x1="280" y1="136" x2="280" y2="300"/><line x1="420" y1="136" x2="520" y2="300"/></g>
<circle cx="464" cy="58" r="68" fill="url(#pdGlow)"/><circle cx="464" cy="58" r="24" fill="url(#pdSun)"/>
<ellipse cx="286" cy="216" rx="146" ry="48" fill="#70461e" fill-opacity=".28"/>
<ellipse cx="286" cy="214" rx="136" ry="43" fill="url(#pdWat)" stroke="#dcf7ff" stroke-width="2.2"/>
<ellipse cx="256" cy="202" rx="64" ry="14" fill="#fff" fill-opacity=".35"/>
<g fill="#fff" fill-opacity=".82"><circle cx="230" cy="176" r="4"/><circle cx="272" cy="154" r="3.4" fill-opacity=".62"/><circle cx="312" cy="168" r="3.8" fill-opacity=".72"/><circle cx="294" cy="126" r="2.8" fill-opacity=".38"/><circle cx="248" cy="132" r="2.6" fill-opacity=".34"/><circle cx="338" cy="144" r="3" fill-opacity=".46"/></g>
</svg>`

const el=L=>L.one('#pdCv')

scene('puddle',{
 set:{sun:false,wind:false},
 things:['sun'],
 draw:(L,set)=>K.canvas('pdCv')+L.piece('sun','',[464,14,92,86],{tap:'The sun',also:'disabled'}),
 states:{
  wet:(L,set)=>K.runIdle(el(L),(ctx,t)=>renderPuddle(ctx,{
   size:1,dampRing:0,sunOn:set.sun,sunPower:set.sun?0.35:0,windPower:set.wind?0.35:0,
   cool:!set.sun&&!set.wind,vaporLevel:0.22,vaporPhase:t*0.18,time:t
  })),
  smaller:(L,set)=>K.runIdle(el(L),(ctx,t)=>renderPuddle(ctx,{
   size:0.56,dampRing:0.78,sunOn:set.sun,sunPower:set.sun?0.7:0,windPower:set.wind?0.5:0,
   cool:false,vaporLevel:0.85,vaporPhase:0.35+t*0.26,camZoom:1.22,camX:284,camY:186,time:t
  })),
  dry:(L,set)=>K.runIdle(el(L),(ctx,t)=>renderPuddle(ctx,{
   size:0,dampRing:0.55,sunOn:set.sun,sunPower:set.sun?1:0,windPower:set.wind?0.75:0,
   cool:false,vaporLevel:0,time:t
  }))
 },
 moves:{
  rise:{
   from:'wet',to:'smaller',ms:3400,
   before:(L,set)=>K.runMove(el(L),3400,(ctx,p,t)=>{
    const e=K.ease.inOutCubic(p)
    renderPuddle(ctx,{
     size:K.lerp(1,0.56,e),
     dampRing:K.lerp(0,0.8,e),
     sunOn:set.sun,sunPower:set.sun?0.6:0,windPower:set.wind?0.4:0,
     cool:false,
     vaporLevel:K.lerp(0.25,1,K.ease.outCubic(p)),
     vaporPhase:p*2.2,
     camZoom:K.lerp(1,1.38,e),
     camX:K.lerp(280,286,e),
     camY:K.lerp(150,192,e),
     time:t
    })
   }),
   play:()=>[]
  },
  dry:{
   from:'wet',to:'dry',ms:3200,
   before:(L,set)=>K.runMove(el(L),3200,(ctx,p,t)=>{
    const sunBurst=K.ease.outCubic(Math.min(1,p*3.2))
    const shrink=K.ease.inOutCubic(p)
    renderPuddle(ctx,{
     size:K.lerp(1,0,shrink),
     dampRing:K.lerp(0.1,0.68,shrink)*(1-0.25*p),
     sunOn:set.sun,
     sunPower:set.sun?K.lerp(0.35,1,sunBurst):0,
     windPower:set.wind?K.lerp(0.25,1,sunBurst):0,
     cool:!set.sun&&!set.wind,
     vaporLevel:(1-p*0.85)*(set.sun||set.wind?1:0.5),
     vaporPhase:p*(set.sun&&set.wind?4.2:2.6),
     camZoom:K.lerp(1,1.12,Math.sin(p*Math.PI)),
     camX:284,camY:170,time:t
    })
   }),
   play:()=>[]
  },
  slow:{
   from:'wet',to:'dry',ms:5200,
   before:(L)=>K.runMove(el(L),5200,(ctx,p,t)=>{
    const shrink=p
    renderPuddle(ctx,{
     size:K.lerp(1,0,shrink),
     dampRing:K.lerp(0.08,0.6,shrink),
     sunOn:false,sunPower:0,windPower:0,
     cool:true,
     vaporLevel:0.42*(1-p*0.75),
     vaporPhase:p*1.6,
     camZoom:1,camX:280,camY:150,time:t*0.5
    })
   }),
   play:()=>[]
  }
 },
 cover:coverSvg
})
