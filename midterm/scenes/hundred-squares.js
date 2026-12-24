// Scene: hundred-squares — Tactile 3D 10x10 hundredth trays that fill column-by-column (tenths) and overflow into a second whole square.
// Settings: { a: 13, b: 23 } (0 to 100 each)
// States: empty, full | Moves: color | Things: []
const K=mathsKit

const PAL={
 a:{top:'#ff8a5b',bot:'#e0532c',side:'#9c2e14'},
 b:{top:'#36d1dc',bot:'#148ba8',side:'#0b556b'}
}

const fmtDec=n=>(n/100).toFixed(2)

function drawGridTray(ctx,gx,gy,size,opts){
 const {fillA=0,fillB=0,offset=0,completedGlow=0,popIdx=-1,popT=1}=opts
 const pad=8
 const inner=size-pad*2
 const cell=inner/10

 ctx.save()
 ctx.fillStyle='rgba(8,16,30,0.34)'
 K.rrect(ctx,gx+4,gy+8,size,size,14)
 ctx.fill()

 if(completedGlow>0.02){
  ctx.save()
  ctx.shadowColor='#ffd447'
  ctx.shadowBlur=18*completedGlow
  ctx.strokeStyle=`rgba(255,220,90,${0.95*completedGlow})`
  ctx.lineWidth=3.5
  K.rrect(ctx,gx-2,gy-2,size+4,size+4,16)
  ctx.stroke()
  ctx.restore()
 }

 ctx.fillStyle='#131f33'
 K.rrect(ctx,gx,gy+5,size,size,14)
 ctx.fill()
 const fg=ctx.createLinearGradient(gx,gy,gx,gy+size)
 fg.addColorStop(0,'#2c4163')
 fg.addColorStop(1,'#1e2f4a')
 ctx.fillStyle=fg
 K.rrect(ctx,gx,gy,size,size,14)
 ctx.fill()
 ctx.strokeStyle='rgba(170,210,255,0.22)'
 ctx.lineWidth=1.5
 ctx.stroke()

 ctx.fillStyle='#121e30'
 K.rrect(ctx,gx+pad-2,gy+pad-2,inner+4,inner+4,7)
 ctx.fill()

 for(let c=0;c<10;c++){
  for(let r=0;r<10;r++){
   const localIdx=c*10+r
   const globalIdx=offset+localIdx
   const cx=gx+pad+c*cell
   const cy=gy+pad+r*cell
   const cw=cell-2.2,ch=cell-2.2

   ctx.fillStyle='#1b2c45'
   K.rrect(ctx,cx+1.1,cy+1.1,cw,ch,3)
   ctx.fill()

   let pal=null
   if(globalIdx<fillA)pal=PAL.a
   else if(globalIdx<fillA+fillB)pal=PAL.b

   if(pal){
    const isPop=globalIdx===popIdx
    const sc=isPop?K.ease.outBack(popT):1
    ctx.save()
    ctx.translate(cx+cell/2,cy+cell/2)
    ctx.scale(sc,sc)
    const hw=cw/2,hh=ch/2
    ctx.fillStyle=pal.side
    K.rrect(ctx,-hw,-hh+1.6,cw,ch,3)
    ctx.fill()
    const tg=ctx.createLinearGradient(0,-hh,0,hh)
    tg.addColorStop(0,pal.top)
    tg.addColorStop(1,pal.bot)
    ctx.fillStyle=tg
    K.rrect(ctx,-hw,-hh,cw,ch,3)
    ctx.fill()
    ctx.fillStyle='rgba(255,255,255,0.32)'
    K.rrect(ctx,-hw+1,-hh+1,cw-2,ch*0.36,2)
    ctx.fill()
    ctx.restore()
   }
  }
 }

 ctx.strokeStyle='rgba(255,255,255,0.08)'
 ctx.lineWidth=1
 for(let c=1;c<10;c++){
  const lx=gx+pad+c*cell
  ctx.beginPath();ctx.moveTo(lx,gy+pad);ctx.lineTo(lx,gy+pad+inner);ctx.stroke()
 }

 ctx.restore()
}

function drawPill(ctx,x,y,w,h,bgTop,bgBot,text,ink='#ffffff'){
 ctx.save()
 ctx.fillStyle='rgba(8,16,30,0.3)'
 K.rrect(ctx,x+1,y+3,w,h,10)
 ctx.fill()
 const g=ctx.createLinearGradient(x,y,x,y+h)
 g.addColorStop(0,bgTop)
 g.addColorStop(1,bgBot)
 ctx.fillStyle=g
 K.rrect(ctx,x,y,w,h,10)
 ctx.fill()
 ctx.strokeStyle='rgba(255,255,255,0.28)'
 ctx.lineWidth=1.2
 ctx.stroke()
 ctx.fillStyle=ink
 ctx.font='700 18px Fredoka,system-ui,sans-serif'
 ctx.textAlign='center'
 ctx.textBaseline='middle'
 ctx.fillText(text,x+w/2,y+h/2+1)
 ctx.restore()
}

function renderSquares(ctx,set,opts){
 const a=K.clamp(Math.round(Number(set.a)||0),0,100)
 const b=K.clamp(Math.round(Number(set.b)||0),0,100)
 const tot=a+b
 const two=tot>100
 const {
  shownA=0,
  shownB=0,
  showTotal=false,
  popIdx=-1,
  popT=1,
  time=0
 }=opts

 const bg=ctx.createLinearGradient(0,0,0,300)
 bg.addColorStop(0,'#162338')
 bg.addColorStop(.6,'#1e314d')
 bg.addColorStop(1,'#142033')
 ctx.fillStyle=bg
 ctx.fillRect(0,0,560,300)

 const totalShown=shownA+shownB
 const firstFull=totalShown>=100?1:0

 if(!two){
  drawGridTray(ctx,180,22,200,{
   fillA:shownA,fillB:shownB,offset:0,
   completedGlow:firstFull,popIdx,popT
  })
 }else{
  drawGridTray(ctx,74,26,190,{
   fillA:shownA,fillB:shownB,offset:0,
   completedGlow:firstFull,popIdx,popT
  })
  drawGridTray(ctx,296,26,190,{
   fillA:shownA,fillB:shownB,offset:100,
   completedGlow:totalShown>=200?1:0,popIdx,popT
  })
  if(firstFull){
   K.orb(ctx,262,32,14,'#fff5a8','#f0a818','1')
  }
 }

 const py=244,ph=36
 drawPill(ctx,102,py,86,ph,'#ff8a5b','#e0532c',fmtDec(a))
 ctx.fillStyle='#cfe4ff'
 ctx.font='700 22px Fredoka,system-ui,sans-serif'
 ctx.textAlign='center'
 ctx.textBaseline='middle'
 ctx.fillText('+',204,py+ph/2+1)
 drawPill(ctx,220,py,86,ph,'#36d1dc','#148ba8',fmtDec(b))
 ctx.fillStyle='#cfe4ff'
 ctx.fillText('=',322,py+ph/2+1)
 if(showTotal||totalShown>0){
  drawPill(ctx,338,py,108,ph,'#5ce096','#24a862',fmtDec(showTotal?tot:totalShown))
 }else{
  drawPill(ctx,338,py,108,ph,'#263a59','#1a2a42','?','#8fb2db')
 }
}

const coverSvg=()=>`<svg viewBox="0 0 560 300" aria-hidden="true">
<defs>
 <linearGradient id="hsBg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#162338"/><stop offset="100%" stop-color="#1e314d"/></linearGradient>
</defs>
<rect width="560" height="300" fill="url(#hsBg)"/>
<rect x="74" y="26" width="190" height="190" rx="14" fill="#253a5a" stroke="#ffd447" stroke-width="3"/>
<rect x="84" y="36" width="170" height="170" rx="6" fill="#ff7847"/>
<rect x="237" y="36" width="17" height="170" fill="#28b8c8"/>
<rect x="296" y="26" width="190" height="190" rx="14" fill="#253a5a" stroke="#9ac4f5" stroke-opacity=".3" stroke-width="2"/>
<rect x="306" y="36" width="170" height="170" rx="6" fill="#172840"/>
<rect x="306" y="36" width="66" height="170" rx="4" fill="#28b8c8"/>
<rect x="102" y="242" width="86" height="34" rx="9" fill="#e85f35"/>
<rect x="220" y="242" width="86" height="34" rx="9" fill="#1b9bb6"/>
<rect x="338" y="242" width="108" height="34" rx="9" fill="#2cb86e"/>
<g font-family="Fredoka,system-ui,sans-serif" font-weight="700" font-size="18" text-anchor="middle" fill="#fff">
 <text x="145" y="265">0.97</text><text x="204" y="265">+</text><text x="263" y="265">0.42</text><text x="322" y="265">=</text><text x="392" y="265">1.39</text>
</g>
</svg>`

const el=L=>L.one('#hsCv')

scene('hundred-squares',{
 set:{a:13,b:23},
 things:[],
 draw:(L)=>K.canvas('hsCv'),
 states:{
  empty:(L,set)=>K.runIdle(el(L),(ctx,t)=>renderSquares(ctx,set,{shownA:0,shownB:0,showTotal:false,time:t})),
  full:(L,set)=>{
   const a=K.clamp(Math.round(Number(set.a)||0),0,100)
   const b=K.clamp(Math.round(Number(set.b)||0),0,100)
   K.runIdle(el(L),(ctx,t)=>renderSquares(ctx,set,{shownA:a,shownB:b,showTotal:true,time:t}))
  }
 },
 moves:{
  color:{
   from:'empty',to:'full',ms:3600,
   before:(L,set)=>{
    const a=K.clamp(Math.round(Number(set.a)||0),0,100)
    const b=K.clamp(Math.round(Number(set.b)||0),0,100)
    K.runMove(el(L),3600,(ctx,p,t)=>{
     let sA=0,sB=0,popIdx=-1,popT=1
     if(p<0.44){
      const f=K.ease.inOutCubic(p/0.44)*a
      sA=Math.min(a,Math.ceil(f))
      popIdx=sA-1;popT=f-Math.floor(f)||1
     }else if(p<0.50){
      sA=a;sB=0
     }else{
      sA=a
      const f=K.ease.inOutCubic(Math.min(1,(p-0.50)/0.46))*b
      sB=Math.min(b,Math.ceil(f))
      popIdx=a+sB-1;popT=f-Math.floor(f)||1
     }
     renderSquares(ctx,set,{shownA:sA,shownB:sB,showTotal:p>=0.98,popIdx,popT,time:t})
    })
   },
   play:()=>[]
  }
 },
 cover:coverSvg
})
