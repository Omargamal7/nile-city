// Shared 3D-shaded Canvas & Maths calculation helpers for the Maths scenes.
// Exact integer-scaled decimal arithmetic (no floating-point drift) + tactile 3D tiles & animations.
const mathsKit=(()=>{
 const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v))
 const lerp=(a,b,t)=>a+(b-a)*t
 const ease={
  outCubic:t=>1-Math.pow(1-clamp(t),3),
  inOutCubic:t=>{t=clamp(t);return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2},
  outBack:t=>{t=clamp(t);const c1=1.70158,c3=c1+1;return 1+c3*Math.pow(t-1,3)+c1*Math.pow(t-1,2)},
  spring:t=>{t=clamp(t);return 1-Math.exp(-7*t)*Math.cos(12*t)}
 }

 const canvas=(id='maCv')=>`<canvas class="pkPiece pkBack" id="${id}" width="560" height="300" style="width:100%;height:100%;display:block"></canvas>`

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

 function stop(el){
  if(!el)return
  el._runId=(el._runId||0)+1
  if(el._raf){cancelAnimationFrame(el._raf);el._raf=0}
 }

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

 function cam(ctx,cx,cy,zoom){
  if(zoom===1&&cx===280&&cy===150)return
  ctx.translate(280,150)
  ctx.scale(zoom,zoom)
  ctx.translate(-cx,-cy)
 }

 function rrect(ctx,x,y,w,h,r){
  r=Math.min(r,w/2,h/2)
  ctx.beginPath()
  ctx.moveTo(x+r,y)
  ctx.arcTo(x+w,y,x+w,y+h,r)
  ctx.arcTo(x+w,y+h,x,y+h,r)
  ctx.arcTo(x,y+h,x,y,r)
  ctx.arcTo(x,y,x+w,y,r)
  ctx.closePath()
 }

 function tile3D(ctx,x,y,w,h,pal,opts={}){
  const depth=opts.depth??5
  const r=opts.r??9
  const lift=opts.lift??0
  const alpha=opts.alpha??1
  const label=opts.label??''
  const fontSize=opts.fontSize??Math.round(h*0.58)
  const glow=opts.glow??''

  ctx.save()
  ctx.globalAlpha=clamp(alpha)
  const yy=y-lift

  ctx.fillStyle=`rgba(10,18,34,${0.26+lift*0.01})`
  rrect(ctx,x+2,y+depth+3+lift*0.35,w,h,r)
  ctx.fill()

  if(glow){
   ctx.shadowColor=glow
   ctx.shadowBlur=16
  }

  ctx.fillStyle=pal.side
  rrect(ctx,x,yy+depth,w,h,r)
  ctx.fill()
  ctx.shadowBlur=0

  const g=ctx.createLinearGradient(x,yy,x,yy+h)
  g.addColorStop(0,pal.top)
  g.addColorStop(1,pal.bot)
  ctx.fillStyle=g
  rrect(ctx,x,yy,w,h,r)
  ctx.fill()

  ctx.strokeStyle='rgba(255,255,255,0.48)'
  ctx.lineWidth=1.4
  rrect(ctx,x+1,yy+1,w-2,h-2,Math.max(2,r-1))
  ctx.stroke()

  const sg=ctx.createLinearGradient(x,yy,x,yy+h*0.48)
  sg.addColorStop(0,'rgba(255,255,255,0.28)')
  sg.addColorStop(1,'rgba(255,255,255,0)')
  ctx.fillStyle=sg
  rrect(ctx,x+2,yy+2,w-4,h*0.46,Math.max(2,r-2))
  ctx.fill()

  if(label!==''){
   ctx.fillStyle=pal.ink||'#ffffff'
   ctx.font=`700 ${fontSize}px Fredoka,system-ui,sans-serif`
   ctx.textAlign='center'
   ctx.textBaseline='middle'
   ctx.fillText(String(label),x+w/2,yy+h/2+1)
  }
  ctx.restore()
 }

 function orb(ctx,x,y,r,topCol,botCol,label=''){
  ctx.save()
  ctx.fillStyle='rgba(10,18,34,0.28)'
  ctx.beginPath()
  ctx.ellipse(x,y+r*0.95,r*0.9,r*0.35,0,0,Math.PI*2)
  ctx.fill()

  const g=ctx.createRadialGradient(x-r*0.3,y-r*0.32,r*0.12,x,y,r)
  g.addColorStop(0,'#ffffff')
  g.addColorStop(0.28,topCol)
  g.addColorStop(1,botCol)
  ctx.fillStyle=g
  ctx.beginPath()
  ctx.arc(x,y,r,0,Math.PI*2)
  ctx.fill()

  if(label){
   ctx.fillStyle='#10202f'
   ctx.font=`700 ${Math.round(r*1.15)}px Fredoka,system-ui,sans-serif`
   ctx.textAlign='center'
   ctx.textBaseline='middle'
   ctx.fillText(label,x,y+0.5)
  }
  ctx.restore()
 }

 function parseCols(aRaw,bRaw){
  const norm=s=>{
   const clean=String(s??'0').trim()
   const [i='0',f='']=clean.split('.')
   return {int:i.replace(/^0+(?=\d)/,'')||'0',frac:f}
  }
  const A=norm(aRaw),B=norm(bRaw)
  const fracLen=Math.max(A.frac.length,B.frac.length)
  const intA=BigInt(A.int+A.frac.padEnd(fracLen,'0'))
  const intB=BigInt(B.int+B.frac.padEnd(fracLen,'0'))
  const sumStr=(intA+intB).toString().padStart(fracLen+1,'0')
  const sumInt=fracLen?sumStr.slice(0,-fracLen):sumStr
  const sumFrac=fracLen?sumStr.slice(-fracLen):''
  const intLen=Math.max(A.int.length,B.int.length,sumInt.length)

  const cols=[]
  for(let p=intLen-1;p>=0;p--){
   const ai=A.int.length-1-p,bi=B.int.length-1-p,si=sumInt.length-1-p
   cols.push({
    place:p,
    a:ai>=0?A.int[ai]:'',
    b:bi>=0?B.int[bi]:'',
    s:si>=0?sumInt[si]:'',
    padA:false,padB:false,
    carryIn:0,carryOut:0
   })
  }
  for(let f=0;f<fracLen;f++){
   cols.push({
    place:-(f+1),
    a:f<A.frac.length?A.frac[f]:'',
    b:f<B.frac.length?B.frac[f]:'',
    s:sumFrac[f]||'0',
    padA:f>=A.frac.length,
    padB:f>=B.frac.length,
    carryIn:0,carryOut:0
   })
  }
  let c=0
  for(let i=cols.length-1;i>=0;i--){
   const col=cols[i]
   col.carryIn=c
   const da=col.a?+col.a:0
   const db=col.b?+col.b:0
   const tot=da+db+c
   col.carryOut=tot>=10?1:0
   c=col.carryOut
  }
  return {A,B,intLen,fracLen,cols,sumText:fracLen?sumInt+'.'+sumFrac:sumInt}
 }

 return {clamp,lerp,ease,canvas,prep,stop,runMove,runIdle,cam,rrect,tile3D,orb,parseCols}
})();
