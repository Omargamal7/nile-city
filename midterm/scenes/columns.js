// Two decimals written one under the other, and added column by column. Lesson ma07 uses it (text MA07; maths book Lesson 1.7, P30-37).
// What it shows: the gold line of the decimal point never moves. The second number slides until its point sits on that line,
// so tenths stand under tenths. An empty place gets a zero. Then each column, from the right, pours its pieces into a tray:
// when ten pieces are there, they join into one rod, and the rod moves one column to the left, where it counts as one piece.
// The camera then looks from ten times farther away, so the rod is the size of one piece of that column: sizes stay true.
// Settings: a and b, two decimals as text, up to three places, such as "113.39". It adds any two it is given.
// States: loose (lined up by the last digit, as a mistake), lined, filled, added. Movements: line, fill, add.
const M=mathsKit,f=M.f
const Y={head:11,carry:29,a:60,b:108,bar:135,sum:160,trayTop:185,trayBottom:297}  // The middles of the rows, top to bottom.
const $=s=>document.querySelector('.S-columns '+s),$$=s=>[...document.querySelectorAll('.S-columns '+s)]
let now=null                                                            // The layout of the picture on the screen.

// Where every digit stands, what each column adds up to, and how long the adding takes.
function layout(set){
 const a=M.parts(set.a),b=M.parts(set.b)
 const I=Math.max(a.int.length,b.int.length),D=Math.max(a.dec.length,b.dec.length),C=I+1+D
 const CW=Math.min(64,Math.floor(470/(C+1))),TW=CW-12,TH=Math.min(38,Math.round(TW*.8))
 const x0=(560-C*CW)/2+10,X=k=>f(x0+(k+.5)*CW),kOf=e=>I-e
 const dig=(p,e)=>e>=0?(p.int[p.int.length-1-e]??''):(p.dec[-e-1]??'')
 const S=Math.min(9.4,(Y.trayBottom-Y.trayTop-8)/10.6,(CW-8)/4.6)
 const cols=[];let carry=0
 for(let e=-D;e<I;e++){
  const da=dig(a,e),db=dig(b,e),cin=carry,total=(+da||0)+(+db||0)+cin
  carry=total>=10?1:0;cols.push({k:kOf(e),e,da,db,cin,total,out:total%10,cout:carry})
 }
 if(carry)cols.push({k:0,e:I,da:'',db:'',cin:1,total:1,out:1,cout:0})
 let t=350
 for(const c of cols){c.t=t;t+=c.total>=10?2000:1350}
 const zeros=r=>{const p=r==='a'?a:b,out=[];for(let e=-1;e>=-D;e--)if(dig(p,e)==='')out.push(kOf(e));return out}
 const bk0=kOf(b.int.length-1),bk1=C-1                                // The second number's own places, from its first digit to the last place.
 return {a,b,I,D,C,CW,TW,TH,x0,X,kOf,dig,S,cols,zeros,bk0,bk1,point:f(x0+(I+1)*CW),shift:(a.dec.length-b.dec.length)||1,ms:t+300,
  box:{x:f(x0+bk0*CW),y:Y.b-TH/2-12,w:(bk1-bk0+1)*CW,h:TH+38}}
}
// The cubes of one column in the tray: where stack s (0 the first number, 1 the second, 2 the piece carried in) has its cube j.
const home=(o,k,s,j)=>[f(o.X(k)+(s-1)*o.S*1.5-o.S*.2),f(Y.trayBottom-6-o.S/2-j*o.S)]

const defs=`<defs><linearGradient id="clBoard" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#22405e"/><stop offset="1" stop-color="#132a40"/></linearGradient>
<radialGradient id="clSpot" cx=".5" cy=".3" r=".75"><stop offset="0" stop-color="#5d8db8" stop-opacity=".55"/><stop offset="1" stop-color="#5d8db8" stop-opacity="0"/></radialGradient>
<linearGradient id="clTray" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1a29"/><stop offset=".25" stop-color="#16304a"/><stop offset="1" stop-color="#1d3a57"/></linearGradient>
<linearGradient id="clGold" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffe9a3" stop-opacity="0"/><stop offset=".5" stop-color="#ffd34d" stop-opacity=".55"/><stop offset="1" stop-color="#ffe9a3" stop-opacity="0"/></linearGradient>
<linearGradient id="clGlowG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fd8ff" stop-opacity=".05"/><stop offset=".5" stop-color="#9fd8ff" stop-opacity=".22"/><stop offset="1" stop-color="#9fd8ff" stop-opacity=".05"/></linearGradient></defs>`
const val=e=>e>=0?String(10**e):'0.'+'0'.repeat(-e-1)+'1'           // What one piece of a column is worth.
// The board: lanes for the columns with their values on top, the gold line of the point, the bar of the sum and the tray.
const board=o=>`${defs}<rect width="560" height="300" fill="url(#clBoard)"/><rect width="560" height="300" fill="url(#clSpot)"/>
${Array.from({length:o.C},(_,k)=>`<rect x="${f(o.x0+k*o.CW+2)}" y="22" width="${o.CW-4}" height="${Y.sum+22-22}" rx="10" fill="#fff" opacity="${k%2?.05:.08}"/>${k?M.chip(o.X(k),Y.head,val(o.I-k),{size:12.5,h:19,fill:'#e7eff6'}):''}`).join('')}
<rect x="${f(o.x0+o.CW-6)}" y="${Y.bar-2}" width="${f((o.C-1)*o.CW+12)}" height="5" rx="2.5" fill="#e7eff6" opacity=".9"/>
<text x="${f(o.x0+o.CW*.5-4)}" y="${Y.b+11}" text-anchor="middle" font-family="${M.font}" font-weight="700" font-size="34" fill="#e7eff6">+</text>
<rect x="${f(o.point-14)}" y="26" width="28" height="${Y.sum+24-26}" fill="url(#clGold)"/><path d="M${o.point} 26V${Y.sum+24}" stroke="#ffcf3d" stroke-width="2" opacity=".85"/>
<rect x="${f(o.x0+o.CW-6)}" y="${Y.trayTop}" width="${f((o.C-1)*o.CW+12)}" height="${Y.trayBottom-Y.trayTop+2}" rx="10" fill="url(#clTray)"/>
<path d="M${f(o.x0+o.CW-2)} ${Y.trayTop+2}H${f(o.x0+o.C*o.CW+2)}" stroke="#000" stroke-width="3" opacity=".35"/>
${Array.from({length:o.C-2},(_,k)=>`<path d="M${f(o.x0+(k+2)*o.CW)} ${Y.trayTop+6}V${Y.trayBottom-4}" stroke="#fff" stroke-width="1" opacity=".12"/>`).join('')}
<path d="M${o.point} ${Y.trayTop+4}V${Y.trayBottom-2}" stroke="#ffcf3d" stroke-width="1.5" stroke-dasharray="4 4" opacity=".6"/>`
const bead=(x,y,cls='',r=4.6)=>`<g class="${cls}"><circle cx="${x}" cy="${y}" r="${r+2.4}" fill="#ffcf3d" opacity=".35"/><circle cx="${x}" cy="${y}" r="${r}" fill="#ffd84d" stroke="#a8770a" stroke-width="1.2"/><circle cx="${f(x-1.4)}" cy="${f(y-1.5)}" r="1.4" fill="#fff"/></g>`
// One row of a number: its tiles, its point, hollows for the empty places and the zeros that will fill them.
const row=(o,r,y)=>{const p=o[r],out=[]
 for(let k=1;k<o.C;k++){const d=o.dig(p,o.I-k);if(d!=='')out.push(M.tile(o.X(k),y,o.TW,o.TH,d,M.ink[r],{cls:`clT clT-${r}`}))}
 for(const k of o.zeros(r))out.push(M.hollow(o.X(k),y,o.TW,o.TH,`clHole clHole-${r}`),M.tile(o.X(k),y,o.TW,o.TH,'0',M.ink[r],{cls:`clZero clZero-${r}`}))
 return out.join('')+(p.dec.length||o.D?bead(o.point,f(y+o.TH*.36),`clDot-${r}`):'')}
const sums=o=>o.cols.map(c=>M.tile(o.X(c.k),Y.sum,o.TW,o.TH,String(c.out),M.ink.sum,{cls:`clSum clSum${c.k}`})).join('')+(o.D?bead(o.point,f(Y.sum+o.TH*.36),'clDot-sum'):'')
 +o.cols.filter(c=>c.cout).map(c=>M.tile(o.X(c.k-1)+o.TW*.32,Y.carry,o.TW*.42,o.TH*.42,'1',M.ink.gold,{cls:`clCarry clCarry${c.k-1}`})).join('')
const cubes=o=>o.cols.map(c=>{let s=''
 const put=(stack,n,ink)=>{for(let j=0;j<n;j++){const [x,y]=home(o,c.k,stack,j);s+=M.cube(x,y,o.S,ink,`clCube clCube${c.k}-${stack}-${j}`)}}
 put(0,+c.da||0,M.ink.a);put(1,+c.db||0,M.ink.b);put(2,c.cin,M.ink.gold);return s}).join('')

function look(k){
 const o=now,lined=k!=='loose'
 M.set($('#b'),{transform:lined?'none':`translateX(${f(o.shift*o.CW/o.box.w*100)}%)`})
 $$('.clT-b').forEach((el,i)=>M.set(el,{transform:lined?'none':`rotate(${[-5,4,-3,6,-4,3,-6][i%7]}deg)`}))
 M.set($$('.clHole'),{opacity:k==='lined'?1:0});M.set($$('.clZero'),{opacity:k==='filled'||k==='added'?1:0,transform:'none'})
 M.set($$('.clSum,.clCarry'),{opacity:k==='added'?1:0,transform:'none'});M.set($('.clDot-sum'),{opacity:k==='added'?1:0})
 M.set($$('.clCube'),{opacity:0,transform:'none'});M.set($('.clGlow'),{opacity:0});M.set($('.clRing'),{opacity:0,transform:'none'})
}

scene('columns',{
 set:{a:'113.39',b:'38.1'},
 things:['b'],
 draw:(L,set)=>{const o=now=layout(set),B=o.box
  return M.layer('clBack',board(o))+M.layer('clGlowL',`<rect class="clGlow" x="${f(-o.CW/2+3)}" y="26" width="${o.CW-6}" height="${Y.trayBottom-24}" rx="12" fill="url(#clGlowG)" stroke="#9fd8ff" stroke-opacity=".35" opacity="0"/>`)
  +M.layer('clTop',row(o,'a',Y.a)+sums(o)+`<g class="clRing" style="transform-box:fill-box;transform-origin:50% 50%"><circle cx="${o.point}" cy="${f(Y.b+o.TH*.36)}" r="13" fill="none" stroke="#ffd84d" stroke-width="3"/></g>`)
  +L.piece('b',`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${B.x} ${B.y} ${B.w} ${B.h}" aria-hidden="true" style="overflow:visible">${row(o,'b',Y.b)}</svg>`,[B.x+B.w/2,B.y,B.w,B.h],{tap:'The second number',also:'disabled'})
  +M.layer('clTray',cubes(o))},
 states:{loose:()=>look('loose'),lined:()=>look('lined'),filled:()=>look('filled'),added:()=>look('added')},
 moves:{
  // The second number lifts, slides until its point sits on the gold line, and lands with a small bump. Its tiles straighten.
  line:{from:'loose',to:'lined',ms:1900,play:()=>{const o=now,sx=f(o.shift*o.CW/o.box.w*100)
   return [M.track($('#b'),[[0,{transform:`translateX(${sx}%)`}],[300,{transform:`translate(${sx}%,-14%)`}],[1150,{transform:'translate(0%,-14%)'}],[1330,{transform:'translate(0%,3%) scaleY(.95)'}],[1480,{transform:'none'}]]),
    ...$$('.clT-b').map((el,i)=>M.track(el,[[0,{transform:`rotate(${[-5,4,-3,6,-4,3,-6][i%7]}deg)`}],[650,{transform:'none'}],[1900,{transform:'none'}]])),
    M.track($('.clRing'),[[0,{opacity:0,transform:'scale(.4)'}],[1330,{opacity:0,transform:'scale(.4)'}],[1450,{opacity:1,transform:'scale(1)'}],[1900,{opacity:0,transform:'scale(2.2)'}]]),
    ...$$('.clHole').map(el=>M.track(el,[[0,{opacity:0}],[1450,{opacity:0}],[1800,{opacity:1}]]))]}},
  // A zero drops into every empty place after the point, with weight.
  fill:{from:'lined',to:'filled',ms:1500,play:()=>[...$$('.clZero').flatMap((el,i)=>[M.track(el,[[0,{opacity:0,transform:'translateY(-70px)'}],[150+i*160,{opacity:0,transform:'translateY(-70px)'}],[260+i*160,{opacity:1,transform:'translateY(-40px)'}],[560+i*160,{opacity:1,transform:'translateY(0px) scaleY(.82)'},'ease-out'],[700+i*160,{opacity:1,transform:'none'}],[1500,{opacity:1,transform:'none'}]])]),
   ...$$('.clHole').map(el=>M.track(el,[[0,{opacity:1}],[500,{opacity:1}],[900,{opacity:0}]]))]},
  // From the right: each column pours its pieces into the tray. Ten pieces join into one rod, the rod moves one column to the left,
  // and the camera steps back, so it becomes one piece there. The pieces that are left make the digit of the sum.
  add:{from:'filled',to:'added',get ms(){return now?.ms||6000},play:()=>{
   const o=now,S=o.S,out=[],glow=[[0,{opacity:0,transform:`translateX(${o.X(o.cols[0].k)}px)`}]]
   const steps={},at=(cls,t,style,easing)=>{(steps[cls]??=[]).push([t,style,easing])}
   for(const c of o.cols){
    const t=c.t,k=c.k,list=[]
    glow.push([t-200,{opacity:1,transform:`translateX(${o.X(k)}px)`}],[t+(c.total>=10?1800:1150),{opacity:1,transform:`translateX(${o.X(k)}px)`}])
    // The cubes of this column, in the order they are taken: the first number's, the second number's, the one carried in.
    for(const [s,n,y] of [[0,+c.da||0,Y.a],[1,+c.db||0,Y.b],[2,c.cin,null]])for(let j=0;j<n;j++)list.push({cls:`clCube${k}-${s}-${j}`,h:home(o,k,s,j),y})
    list.forEach(({cls,h,y},i)=>{
     const d=Math.min(i*25,300)
     if(y!==null){at(cls,t+d,{opacity:0,transform:`translate(${f(o.X(k)-h[0])}px,${f(y-h[1])}px) scale(.6)`});at(cls,t+d+380,{opacity:1,transform:'translate(0px,0px) scale(1)'},'ease-in')}
     else at(cls,t,{opacity:1,transform:'translate(0px,0px) scale(1)'})
    })
    if(c.total>=10){
     const rod=home(o,k,0,0),next=home(o,k-1,2,0)
     list.slice(0,10).forEach(({cls,h},j)=>{
      const rx=f(rod[0]-h[0]),ry=f(rod[1]-j*S-h[1]),nx=f(next[0]-h[0]+S*.2),ny=f(next[1]-j*S-h[1])
      at(cls,t+700,{opacity:1,transform:'translate(0px,0px) scale(1)'});at(cls,t+950,{opacity:1,transform:`translate(${rx}px,${ry}px) scale(1)`})
      at(cls,t+1080,{opacity:1,transform:`translate(${rx}px,${f(ry-8)}px) scale(1)`});at(cls,t+1380,{opacity:1,transform:`translate(${nx}px,${f(ny-8)}px) scale(1)`})
      at(cls,t+1480,{opacity:1,transform:`translate(${nx}px,${ny}px) scale(1)`});at(cls,t+1750,{opacity:0,transform:`translate(${f(next[0]-h[0])}px,${f(next[1]-h[1])}px) scale(.12)`})
     })
     at(`clCube${k-1}-2-0`,t+1600,{opacity:0,transform:'translate(0px,0px) scale(.2)'});at(`clCube${k-1}-2-0`,t+1760,{opacity:1,transform:'translate(0px,0px) scale(1.3)'});at(`clCube${k-1}-2-0`,t+1880,{opacity:1,transform:'translate(0px,0px) scale(1)'})
     at(`clCarry${k-1}`,t+1500,{opacity:0,transform:'translateY(-10px) scale(.5)'});at(`clCarry${k-1}`,t+1700,{opacity:1,transform:'none'})
    }
    // What is left flies up into the row of the sum and becomes its digit.
    const left=list.slice(c.total>=10?10:0),up=c.total>=10?1250:700
    left.forEach(({cls,h},i)=>{at(cls,t+up-150,{opacity:1,transform:'translate(0px,0px) scale(1)'});at(cls,t+up+300+i*15,{opacity:0,transform:`translate(${f(o.X(k)-h[0])}px,${f(Y.sum-h[1])}px) scale(.5)`})})
    at(`clSum${k}`,t+up+150,{opacity:0,transform:'scale(.5)'});at(`clSum${k}`,t+up+380,{opacity:1,transform:'scale(1.12)'});at(`clSum${k}`,t+up+500,{opacity:1,transform:'none'})
   }
   glow.push([o.ms-200,{opacity:0,transform:`translateX(${o.X(o.cols[o.cols.length-1].k)}px)`}])
   out.push(M.track($('.clGlow'),glow),M.track($('.clDot-sum'),[[0,{opacity:0}],[150,{opacity:0}],[500,{opacity:1}],[o.ms,{opacity:1}]]))
   for(const [cls,list] of Object.entries(steps)){
    const el=$('.'+cls);if(!el)continue
    list.sort((p,q)=>p[0]-q[0]);if(list[0][0]>0)list.unshift([0,{...list[0][1]}]);list.push([o.ms,{...list[list.length-1][1]}])
    out.push(M.track(el,list))
   }
   return out.filter(Boolean)}}
 },
 cover:set=>{const o=layout(set);return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 300" aria-hidden="true">${(board(o)+row(o,'a',Y.a)+row(o,'b',Y.b)).replace(/id="cl/g,'id="clc').replace(/url\(#cl/g,'url(#clc').replace(/class="clHole[^"]*"/g,'$& opacity="0"')}</svg>`}
})
