// Shared 3D-shaded Canvas & SVG helpers for the Science scenes.
// Runs 100% offline, DPR-capped for smooth 60fps on modest Android tablets (Lenovo Tab M10 HD).
const scienceKit=(()=>{
 const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v))
 const lerp=(a,b,t)=>a+(b-a)*t
 const ease={
  outCubic:t=>1-Math.pow(1-clamp(t),3),
  inOutCubic:t=>{t=clamp(t);return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2},
  outBack:t=>{t=clamp(t);const c1=1.70158,c3=c1+1;return 1+c3*Math.pow(t-1,3)+c1*Math.pow(t-1,2)},
  outBounce:t=>{
   t=clamp(t)
   if(t<1/2.75)return 7.5625*t*t
   if(t<2/2.75)return 7.5625*(t-=1.5/2.75)*t+.75
   if(t<2.5/2.75)return 7.5625*(t-=2.25/2.75)*t+.9375
   return 7.5625*(t-=2.625/2.75)*t+.984375
  },
  spring:t=>{t=clamp(t);return 1-Math.exp(-6.5*t)*Math.cos(13*t)}
 }

 // Full-stage responsive canvas (logical 560x300)
 const canvas=(id='scCv')=>`<canvas class="pkPiece pkBack" id="${id}" width="560" height="300" style="width:100%;height:100%;display:block"></canvas>`

 // Prepare 2D context at crisp DPR (capped at 2 for tablet GPU/RAM safety)
 function prep(el){
  if(!el)return null
  const dpr=Math.min(window.devicePixelRatio||1,2)
  const W=560,H=300
  const pw=Math.round(W*dpr),ph=Math.round(H*dpr)
  if(el.width!==pw||el.height!==ph){el.width=pw;el.height=ph}
  const ctx=el.getContext('2d')
  ctx.setTransform(dpr,0,0,dpr,0,0)
  return ctx
 }

 // Stop any active rAF loop on this canvas
 function stop(el){
  if(!el)return
  el._runId=(el._runId||0)+1
  if(el._raf){cancelAnimationFrame(el._raf);el._raf=0}
 }

 // Run a movement loop synced to pairTape.at (respects Again, Slower, pairRate, reduced-motion, screen exit)
 function runMove(el,ms,render){
  if(!el)return
  stop(el)
  const id=el._runId
  const tape=typeof pairTape!=='undefined'?pairTape:null
  const t0=performance.now()
  function frame(now){
   if(!el.isConnected||el._runId!==id)return
   const ctx=prep(el)
   if(!ctx)return
   let at
   if(tape&&typeof pairTape!=='undefined'&&pairTape===tape)at=tape.at
   else at=(now-t0)*(typeof pairRate!=='undefined'?pairRate:1)
   const p=clamp(at/Math.max(1,ms),0,1)
   render(ctx,p,now*0.001)
   if(p<1&&(!tape||(typeof pairTape!=='undefined'&&pairTape===tape))){
    el._raf=requestAnimationFrame(frame)
   }
  }
  el._raf=requestAnimationFrame(frame)
 }

 // Gentle ambient idle loop (disabled automatically under prefers-reduced-motion)
 function runIdle(el,render){
  if(!el)return
  stop(el)
  const ctx0=prep(el)
  if(ctx0)render(ctx0,0)
  if(typeof pairStill==='function'&&pairStill())return
  const id=el._runId
  const t0=performance.now()
  function frame(now){
   if(!el.isConnected||el._runId!==id)return
   const ctx=prep(el)
   if(!ctx)return
   render(ctx,(now-t0)*0.001)
   el._raf=requestAnimationFrame(frame)
  }
  el._raf=requestAnimationFrame(frame)
 }

 // Camera transform: zoom around focal point (cx, cy) while keeping view centered
 function cam(ctx,cx,cy,zoom){
  if(zoom===1&&cx===280&&cy===150)return
  ctx.translate(280,150)
  ctx.scale(zoom,zoom)
  ctx.translate(-cx,-cy)
 }

 // Soft 3D contact shadow ellipse
 function shadow(ctx,x,y,rx,ry,alpha=.28){
  ctx.save()
  const g=ctx.createRadialGradient(x,y,rx*.1,x,y,rx)
  g.addColorStop(0,`rgba(12,24,42,${alpha})`)
  g.addColorStop(.65,`rgba(12,24,42,${alpha*.45})`)
  g.addColorStop(1,'rgba(12,24,42,0)')
  ctx.fillStyle=g
  ctx.beginPath()
  ctx.ellipse(x,y,rx,ry,0,0,Math.PI*2)
  ctx.fill()
  ctx.restore()
 }

 // Pearlescent 3D water vapor particle
 function vaporOrb(ctx,x,y,r,alpha){
  if(alpha<=.01||r<=.3)return
  ctx.save()
  ctx.globalAlpha=clamp(alpha)
  const g=ctx.createRadialGradient(x-r*.3,y-r*.32,r*.08,x,y,r)
  g.addColorStop(0,'rgba(255,255,255,0.96)')
  g.addColorStop(.45,'rgba(198,236,255,0.78)')
  g.addColorStop(.82,'rgba(116,196,245,0.34)')
  g.addColorStop(1,'rgba(116,196,245,0)')
  ctx.fillStyle=g
  ctx.beginPath()
  ctx.arc(x,y,r,0,Math.PI*2)
  ctx.fill()
  ctx.restore()
 }

 // Sculpted translucent 3D wind ribbon with tapered curl
 function windRibbon(ctx,x,y,len,amp,phase,alpha=.65){
  if(alpha<=.01)return
  ctx.save()
  ctx.globalAlpha=clamp(alpha)
  ctx.lineCap='round'
  const g=ctx.createLinearGradient(x,y,x+len,y)
  g.addColorStop(0,'rgba(255,255,255,0)')
  g.addColorStop(.25,'rgba(232,248,255,0.9)')
  g.addColorStop(.75,'rgba(186,232,255,0.85)')
  g.addColorStop(1,'rgba(255,255,255,0)')
  ctx.strokeStyle=g
  ctx.lineWidth=3.4
  ctx.beginPath()
  const steps=18
  for(let i=0;i<=steps;i++){
   const u=i/steps
   const px=x+u*len
   const py=y+Math.sin(u*Math.PI*2.2+phase)*amp*(0.35+0.65*u)
   if(i===0)ctx.moveTo(px,py);else ctx.lineTo(px,py)
  }
  // Small trailing swirl
  const ex=x+len,ey=y+Math.sin(Math.PI*2.2+phase)*amp
  ctx.quadraticCurveTo(ex+12,ey-10,ex+4,ey-16)
  ctx.stroke()
  ctx.restore()
 }

 // Reusable 3D Borosilicate Glass Beaker
 function beaker(ctx,cx,baseY,w,h,fillFrac,opts={}){
  const rx=w/2,ry=Math.max(10,w*0.145)
  const topY=baseY-h
  const startMark=opts.startMark??null
  const fog=opts.fog??0
  const covered=!!opts.covered
  const lidY=opts.lidY??topY
  const lidScale=opts.lidScale??1
  const drops=opts.drops??0
  const time=opts.time??0

  ctx.save()
  // Soft contact shadow + cyan caustic glow on bench
  shadow(ctx,cx+4,baseY+5,rx*1.18,ry*1.28,.34)
  if(fillFrac>.05){
   const cg=ctx.createRadialGradient(cx+10,baseY+4,rx*.1,cx+10,baseY+4,rx*.95)
   cg.addColorStop(0,`rgba(96,216,255,${0.26*fillFrac})`)
   cg.addColorStop(1,'rgba(96,216,255,0)')
   ctx.fillStyle=cg
   ctx.beginPath()
   ctx.ellipse(cx+10,baseY+4,rx*.95,ry*.9,0,0,Math.PI*2)
   ctx.fill()
  }

  // Back glass wall
  const bgGlass=ctx.createLinearGradient(cx-rx,topY,cx+rx,topY)
  bgGlass.addColorStop(0,'rgba(200,234,250,0.34)')
  bgGlass.addColorStop(.25,'rgba(240,250,255,0.14)')
  bgGlass.addColorStop(.78,'rgba(175,218,242,0.18)')
  bgGlass.addColorStop(1,'rgba(140,192,226,0.36)')
  ctx.fillStyle=bgGlass
  ctx.beginPath()
  ctx.moveTo(cx-rx,topY)
  ctx.lineTo(cx-rx,baseY)
  ctx.ellipse(cx,baseY,rx,ry,0,Math.PI,0,true)
  ctx.lineTo(cx+rx,topY)
  ctx.ellipse(cx,topY,rx,ry,0,0,Math.PI,true)
  ctx.closePath()
  ctx.fill()

  // Glass base thickness
  ctx.fillStyle='rgba(170,220,245,0.38)'
  ctx.beginPath()
  ctx.ellipse(cx,baseY,rx*.96,ry*.92,0,0,Math.PI*2)
  ctx.fill()

  // Liquid volume inside beaker
  if(fillFrac>0.01){
   const innerRx=rx-3.5
   const innerRy=ry-1.8
   const liqH=(h-18)*clamp(fillFrac,0,1)
   const liqY=baseY-liqH
   const wg=ctx.createLinearGradient(cx-innerRx,liqY,cx+innerRx,baseY)
   wg.addColorStop(0,'rgba(44,178,238,0.84)')
   wg.addColorStop(.32,'rgba(82,208,252,0.72)')
   wg.addColorStop(.7,'rgba(26,138,208,0.82)')
   wg.addColorStop(1,'rgba(18,98,166,0.90)')
   ctx.fillStyle=wg
   ctx.beginPath()
   ctx.moveTo(cx-innerRx,liqY)
   ctx.lineTo(cx-innerRx,baseY-2)
   ctx.ellipse(cx,baseY-2,innerRx,innerRy,0,Math.PI,0,true)
   ctx.lineTo(cx+innerRx,liqY)
   ctx.closePath()
   ctx.fill()

   // Meniscus top ellipse with bright sky reflection
   const mg=ctx.createRadialGradient(cx-innerRx*.25,liqY-2,4,cx,liqY,innerRx)
   mg.addColorStop(0,'rgba(220,250,255,0.95)')
   mg.addColorStop(.55,'rgba(104,218,255,0.86)')
   mg.addColorStop(1,'rgba(36,156,222,0.92)')
   ctx.fillStyle=mg
   ctx.beginPath()
   ctx.ellipse(cx,liqY,innerRx,innerRy*.88,0,0,Math.PI*2)
   ctx.fill()

   // Meniscus front bright rim
   ctx.strokeStyle='rgba(235,252,255,0.88)'
   ctx.lineWidth=1.8
   ctx.beginPath()
   ctx.ellipse(cx,liqY,innerRx*.96,innerRy*.82,0,0.08*Math.PI,0.92*Math.PI)
   ctx.stroke()

   // Subtle surface ripple shimmer
   ctx.strokeStyle='rgba(255,255,255,0.35)'
   ctx.lineWidth=1.2
   ctx.beginPath()
   ctx.ellipse(cx+Math.sin(time*1.6)*3,liqY,innerRx*.52,innerRy*.34,0,0,Math.PI*2)
   ctx.stroke()
  }

  // Optional start-level dashed marker ring (shows how much water left!)
  if(startMark!==null){
   const markY=baseY-(h-18)*clamp(startMark,0,1)
   ctx.save()
   ctx.strokeStyle='rgba(255,212,72,0.95)'
   ctx.lineWidth=2.2
   ctx.setLineDash([6,4])
   ctx.beginPath()
   ctx.ellipse(cx,markY,rx-1,ry*.82,0,0.05*Math.PI,0.95*Math.PI)
   ctx.stroke()
   ctx.setLineDash([])
   ctx.fillStyle='#ffd448'
   ctx.beginPath()
   ctx.moveTo(cx-rx-8,markY)
   ctx.lineTo(cx-rx-1,markY-4)
   ctx.lineTo(cx-rx-1,markY+4)
   ctx.closePath()
   ctx.fill()
   ctx.restore()
  }

  // Internal fog / condensation mist on upper glass when covered
  if(fog>0.01){
   const fg=ctx.createLinearGradient(cx,topY,cx,topY+h*.45)
   fg.addColorStop(0,`rgba(235,248,255,${0.48*fog})`)
   fg.addColorStop(1,'rgba(235,248,255,0)')
   ctx.fillStyle=fg
   ctx.fillRect(cx-rx+3,topY+4,w-6,h*.45)
  }

  // Condensation droplets clinging under the wrap & upper wall
  if(drops>0.05){
   const pts=[[-0.58,.08,3.2],[-0.28,.12,3.8],[0.04,.10,4.2],[0.36,.13,3.5],[0.62,.09,3.0],[-0.42,.19,2.8],[0.18,.18,3.1],[0.50,.21,2.6]]
   for(const [ox,oy,dr] of pts){
    const r=dr*clamp(drops)
    const dx=cx+ox*(rx-6),dy=topY+oy*h
    const dg=ctx.createRadialGradient(dx-r*.3,dy-r*.3,r*.1,dx,dy,r)
    dg.addColorStop(0,'rgba(255,255,255,0.95)')
    dg.addColorStop(.55,'rgba(170,230,255,0.82)')
    dg.addColorStop(1,'rgba(64,160,220,0.45)')
    ctx.fillStyle=dg
    ctx.beginPath()
    ctx.arc(dx,dy,r,0,Math.PI*2)
    ctx.fill()
   }
  }

  // Graduated measurement ticks on front glass
  ctx.strokeStyle='rgba(255,255,255,0.72)'
  ctx.lineWidth=1.5
  for(let i=1;i<=4;i++){
   const ty=baseY-(h-18)*(i/4.6)
   const len=i%2===0?14:8
   ctx.beginPath()
   ctx.moveTo(cx+rx-12-len,ty)
   ctx.lineTo(cx+rx-10,ty)
   ctx.stroke()
  }

  // Front glass specular vertical streaks (3D cylindrical glass look!)
  const specL=ctx.createLinearGradient(cx-rx+6,topY,cx-rx+22,topY)
  specL.addColorStop(0,'rgba(255,255,255,0.58)')
  specL.addColorStop(.5,'rgba(255,255,255,0.22)')
  specL.addColorStop(1,'rgba(255,255,255,0)')
  ctx.fillStyle=specL
  ctx.fillRect(cx-rx+7,topY+ry*.6,14,h-ry*1.1)

  const specR=ctx.createLinearGradient(cx+rx-14,topY,cx+rx-5,topY)
  specR.addColorStop(0,'rgba(255,255,255,0)')
  specR.addColorStop(1,'rgba(255,255,255,0.34)')
  ctx.fillStyle=specR
  ctx.fillRect(cx+rx-14,topY+ry*.6,9,h-ry*1.1)

  // Outer glass contour & top lip
  ctx.strokeStyle='rgba(224,246,255,0.85)'
  ctx.lineWidth=2.2
  ctx.beginPath()
  ctx.moveTo(cx-rx,topY)
  ctx.lineTo(cx-rx,baseY)
  ctx.ellipse(cx,baseY,rx,ry,0,Math.PI,0,true)
  ctx.lineTo(cx+rx,topY)
  ctx.stroke()

  ctx.strokeStyle='rgba(255,255,255,0.92)'
  ctx.lineWidth=2.5
  ctx.beginPath()
  ctx.ellipse(cx,topY,rx+1,ry,0,0,Math.PI*2)
  ctx.stroke()

  // Optional stretched plastic wrap lid on top of beaker
  if(covered){
   ctx.save()
   ctx.translate(cx,lidY)
   ctx.scale(lidScale,lidScale)
   const lg=ctx.createRadialGradient(-rx*.22,-4,4,0,0,rx*1.12)
   lg.addColorStop(0,'rgba(255,255,255,0.72)')
   lg.addColorStop(.55,'rgba(216,244,255,0.38)')
   lg.addColorStop(1,'rgba(165,218,246,0.52)')
   ctx.fillStyle=lg
   ctx.beginPath()
   ctx.ellipse(0,0,rx+4,ry+3,0,0,Math.PI*2)
   ctx.fill()
   ctx.fillStyle='rgba(224,246,255,0.42)'
   ctx.beginPath()
   ctx.ellipse(0,8,rx+5,ry+2,0,0.04*Math.PI,0.96*Math.PI)
   ctx.lineTo(rx+4,0)
   ctx.ellipse(0,0,rx+4,ry+3,0,0,Math.PI,true)
   ctx.closePath()
   ctx.fill()
   ctx.strokeStyle='rgba(255,255,255,0.88)'
   ctx.lineWidth=1.6
   ctx.beginPath()
   ctx.moveTo(-rx*.55,-3);ctx.quadraticCurveTo(-rx*.1,-8,rx*.35,-2)
   ctx.moveTo(-rx*.3,4);ctx.quadraticCurveTo(rx*.15,1,rx*.55,5)
   ctx.stroke()
   ctx.strokeStyle='#ff7b3b'
   ctx.lineWidth=3.6
   ctx.beginPath()
   ctx.ellipse(0,11,rx+3.5,ry*.88,0,0.06*Math.PI,0.94*Math.PI)
   ctx.stroke()
   ctx.strokeStyle='#ffc49e'
   ctx.lineWidth=1.1
   ctx.beginPath()
   ctx.ellipse(0,10,rx+3.5,ry*.88,0,0.16*Math.PI,0.52*Math.PI)
   ctx.stroke()
   ctx.restore()
  }
  ctx.restore()
 }

 return {clamp,lerp,ease,canvas,prep,stop,runMove,runIdle,cam,shadow,vaporOrb,windRibbon,beaker}
})();
