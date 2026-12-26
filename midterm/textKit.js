// Shared by the twelve lessons about the Arabic texts (midterm/packs/g5t1/lessons/tx…): guess, try, the text in three small steps, use.
// The words of a step stand in the book's passage. The lesson's notes.md says on which page.
const textKit=(()=>{
 const {box,p,g,sky,boy,girl,farmer,teacher,line}=ruleKit,navy='#152b50'
 const o=(x,y,rx,ry,c,w=3.5)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" stroke="${navy}" stroke-width="${w}"/>`
 const r=(x,y,w,h,c,rx=4,s=3.5)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${c}" stroke="${navy}" stroke-width="${s}"/>`
 const flat=b=>`<g stroke="none">${b}</g>`
 const edge=(d,c=navy,w=5,more='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" ${more}/>`
 const text=(t,x,y,size=22,c=navy)=>`<text x="${x}" y="${y}" text-anchor="middle" stroke="none" fill="${c}" font-family="Fredoka,system-ui,sans-serif" font-weight="600" font-size="${size}">${t}</text>`
 const label=(t,x,y,c='#fffdf4',ink=navy)=>{const w=t.length*11.5+26;return r(x-w/2,y-19,w,38,c,13,3)+text(t,x,y+8,21,ink)}
 // Places
 const field=sky+flat('<rect y="196" width="560" height="104" fill="#7ccf8f"/>')
 const pitch=sky+flat('<rect y="150" width="560" height="150" fill="#51d8a4"/><path d="M0 200H560V250H0Z" fill="#38c892"/>')+edge('M0 158H560','#eafff4',4)
 const room=flat('<rect width="560" height="300" fill="#ffe9cc"/><rect y="226" width="560" height="74" fill="#e0b27c"/>')+r(400,30,120,96,'#bfeaf7',6,4)+edge('M460 30V126M400 78H520',navy,3)
 const river=sky+flat('<rect y="150" width="560" height="150" fill="#7ccf8f"/><path d="M0 206Q140 190 280 206T560 206V262Q420 276 280 262T0 262Z" fill="#4db7ec"/>')+edge('M60 226H120M210 240H280M380 226H450','#c7f2ff',4)
 // Things. Each one stands around its own middle.
 const ball=(x,y,s=1)=>g(x,y,o(0,0,17,17,'#fff')+flat(`<path d="M0-8 8-2 5 7H-5L-8-2Z" fill="${navy}"/>`)+edge('M0-8V-16M8-2 15-6M5 7 9 14M-5 7-9 14M-8-2-15-6',navy,2.5),s)
 const goal=(x,y,s=1,hole='')=>g(x,y,edge('M-56 50V-44H56V50','#fff',8)+edge('M-34-44V46M-12-44V46M12-44V46M34-44V46M-56-22H56M-56 2H56M-56 26H56','#ffffffb0',2)+hole,s)
 const bottle=(x,y,s=1,full=true)=>g(x,y,p('M-10-34H10V-22Q20-16 20-4V38H-20V-4Q-20-16-10-22Z','#f1fbff')+(full?flat('<path d="M-18 0H18V36H-18Z" fill="#4db7ec"/>'):'')+r(-12,-46,24,13,'#fa684e',3),s)
 const wheat=(x,y,s=1,c='#e8b72c')=>g(x,y,[-22,0,22].map(k=>edge(`M${k} 40V-10`,c==='#e8b72c'?'#b98514':'#9a7b52',4)+[0,1,2].map(i=>`<path d="M${k} ${-4-i*13}q-11-3-9-14 10 1 9 14Zm0 0q11-3 9-14-10 1-9 14Z" fill="${c}" stroke="${navy}" stroke-width="2"/>`).join('')).join(''),s)
 const plant=(x,y,s=1,dry=false)=>g(x,y,edge(dry?'M0 30Q0 4 14-2':'M0 30V-12',dry?'#a98a5a':'#1f8e5d',5)+(dry?p('M14-2Q30-2 26 18 12 16 14-2ZM2 14Q-14 12-16 28 0 30 2 14Z','#d9bd84',3):p('M0-10Q-24-14-24-34 0-32 0-10ZM0-10Q24-14 24-34 0-32 0-10ZM0 12Q-22 8-22-8-2-8 0 12Z','#45cf95',3)),s)
 const tree=(x,y,s=1,c='#1f9d63')=>g(x,y,edge('M0 46V0','#8a5a3c',12)+o(0,-24,36,34,c),s)
 const flower=(x,y,kind,s=1)=>g(x,y,edge('M0 60V8','#1f8e5d',5)+p('M0 40Q-20 36-20 20-2 22 0 40Z','#45cf95',3)+(kind==='rose'?o(0,0,20,20,'#e3304c')+edge('M-10 0Q-6-12 4-10 14-4 6 6-2 10-4 2','#8f1424',3):[0,45,90,135,180,225,270,315].map(a=>g(0,0,o(0,-16,7,11,'#fff',2.5),1,a)).join('')+o(0,0,9,9,'#ffd23f',3)),s)
 const vase=(x,y,s=1)=>g(x,y,p('M-30-34H30L22 0Q34 22 22 44H-22Q-34 22-22 0Z','#7552db'),s)
 const boat=(x,y,s=1)=>g(x,y,p('M-34 0H34L22 18H-22Z','#b96d38')+p('M0-2V-60L32-10Z','#fffdf4')+edge('M0 0V-64',navy,4),s)
 const bin=(x,y,s=1)=>g(x,y,p('M-22-24H22L17 34H-17Z','#2a9d6f')+r(-28,-34,56,11,'#1c6e4e',4)+edge('M-8-10-6 22M8-10 6 22','#1c6e4e',4),s)
 const wrapper=(x,y,s=1,a=0)=>g(x,y,p('M-16-9 16-9 16 9-16 9Z','#ff9563')+p('M-16-9-27-13-25 11-16 9ZM16-9 27-13 25 11 16 9Z','#ffd23f'),s,a)
 const loaf=(x,y,s=1)=>g(x,y,p('M-30 12Q-36-14 0-16 36-14 30 12Z','#d98c4a')+edge('M-14-8-8 4M2-10 8 2M16-7 21 3','#8a5a3c',3),s)
 const paper=(x,y,s=1,c='#fffdf4')=>g(x,y,r(-24,-17,48,34,c,4)+edge('M-22-14 0 4 22-14',navy,3),s)
 const phone=(x,y,s=1,body='')=>g(x,y,r(-42,-66,84,132,navy,12)+r(-35,-54,70,106,'#dff3ff',4,2)+body,s)
 const laptop=(x,y,s=1,body='')=>g(x,y,r(-62,-50,124,82,navy,8)+r(-54,-43,108,68,'#dff3ff',3,2)+body+p('M-76 34H76L68 46H-68Z','#9aa3b2'),s)
 const heart=(x,y,s=1)=>g(x,y,p('M0 26Q-34 2-28-14-20-30 0-14 20-30 28-14 34 2 0 26Z','#ff6a6a'),s)
 const tick=(x,y,s=1)=>g(x,y,o(0,0,20,20,'#2f9e44')+edge('M-9 0-2 8 10-7','#fff',5),s)
 const cross=(x,y,s=1)=>g(x,y,o(0,0,20,20,'#e2483d')+edge('M-8-8 8 8M8-8-8 8','#fff',5),s)
 const bubble=(x,y,w,h,body,side=-1)=>g(x,y,p(`M${-w/2} ${-h/2}H${w/2}V${h/2}H${side*w/6+12}L${side*w/3} ${h/2+22} ${side*w/6-12} ${h/2}H${-w/2}Z`,'#fff')+body)
 const house=(x,y,s=1,roof=true)=>g(x,y,r(-50,-20,100,80,'#fff0cf')+r(-12,18,24,42,'#7a5a8c')+(roof?p('M-64-20 0-70 64-20Z','#c9512f'):''),s)
 const radio=(x,y,s=1)=>g(x,y,edge('M22-26V-58',navy,4)+r(-34,-28,68,56,'#4d6b46',7)+o(-12,2,14,14,'#dfe8d2')+r(10,-10,16,8,'#ffd23f',2,2)+r(10,6,16,8,'#fa684e',2,2),s)
 const drop=(x,y,s=1)=>g(x,y,p('M0-16Q14 4 10 12 0 20-10 12-14 4 0-16Z','#4db7ec',3),s)
 const pigeon=(x,y,s=1,note=true)=>g(x,y,p('M-44 4Q-20-24 12-14 20-30 34-24 44-18 48-12L36-8Q30 18-4 18-24 18-44 4Z','#c5cbdc')+p('M-14-6Q-26-44 0-52 10-26 8-4Z','#8f9ab8')+`<circle cx="33" cy="-16" r="3" fill="${navy}" stroke="none"/>`+edge('M4 18V32M-4 32H12','#fa684e',4)+(note?g(4,40,r(-13,-6,26,12,'#fffdf4',5,2.5)):''),s)
 const shirt=(x,y,s=1,c='#d7263d')=>g(x,y,p('M-19-42L-7-46Q0-37 7-46L19-42 45-23 34-7 24-13V44H-24V-13L-34-7-45-23Z',c),s)
 const sign=(t,x,y,c='#ffe9a8')=>edge(`M${x} ${y}V${y+70}`,'#8a5a3c',8)+label(t,x,y,c)
 const person=(x,y,s,i,c,t)=>g(x,y,pairKit.person(0,0,i,false,c,t),s)
 // A layer is as big as the whole picture, so that a thing is drawn where it stands. go() moves it by dx, dy.
 const shift=(x,y)=>`translate(${x/5.6}%,${y/3}%)`
 const layer=(L,id,body,shown=true)=>L.piece(id,box('0 0 560 300',body),[280,0,560,300],{shown})
 const at=(L,id,x,y)=>{L.one('#'+id).style.transform=shift(x,y)}
 const go=(L,id,[a,b],[c,d],from,to)=>[L.one('#'+id),L.still()?[{transform:shift(a,b)},{transform:shift(a,b),offset:.999},{transform:shift(c,d)}]:[{transform:shift(a,b)},{transform:shift(c,d)}],from,to]
 const cover=body=>()=>box('0 0 560 300',body)

 const course=o=>lesson({...o,subject:'ar',screens:{
  async guess(L){
   L.screen(1,o.guess.stage(L))
   await L.choose('guess',L.buttons(o.guess.buttons,o.guess.kind),o.guess.right,{ask:o.guess.ask,free:true})
   L.next('Try it '+icon('next',19),()=>L.to('test'))
  },
  async test(L){
   const t=o.test;L.screen(2,(t.stage||o.guess.stage)(L));t.set?.(L)
   L.say(t.say);L.next(t.button,()=>L.run(async()=>{
    L.next();await L.play(t.line,{tail:300,before:()=>t.set?.(L),move:()=>t.move?.(L)||[],cues:(t.cues||[]).map(([ms,f])=>[ms,()=>f(L)])})
    L.next('Now the Arabic text '+icon('next',19),()=>L.to('story'))
   }))
  },
  // The text itself: every step lights up a part of the picture, then gives its words from the book.
  async story(L){
   const n=o.story.length
   L.screen(2,o.scene(L)+o.story.map((s,i)=>layer(L,'s'+i,s.art,false)).join(''))
   const step=i=>L.run(async()=>{
    const s=o.story[i];L.next()
    await L.play(s.line,{tail:250,before:()=>{L.lines('');for(let k=0;k<n;k++)L.show('s'+k,k<i)},cues:[[250,()=>L.show('s'+i)]]})
    L.show('s'+i);L.lines(line(s.words.map(([a,e])=>[a,e,'got']),{id:'txLine'}));L.all('.ruW').forEach(w=>w.classList.add('on'))
    await L.play(s.say,{tail:300})
    if(i<n-1)L.next('Next '+icon('next',19),()=>step(i+1))
    else{await L.play(o.idea);L.next('Use it '+icon('next',19),()=>L.to('use'))}
   })
   step(0)
  },
  async use(L){
   const u=o.use;L.screen(3,u.stage(L));u.set?.(L)
   await L.choose('use',L.buttons(u.buttons,u.kind),u.right,{ask:u.ask,wrong:u.wrong,oops:u.oops&&(k=>u.oops(L,k))})
   await L.play(u.yes,{before:()=>u.set?.(L),move:()=>u.move?.(L)||[],cues:(u.cues||[]).map(([ms,f])=>[ms,()=>f(L)])})
   L.next(L.data.run.wrong?'One more '+icon('next',19):(o.practiceLabel||'The school question')+' '+icon('next',19),()=>L.data.run.wrong?L.to('fresh'):L.finish())
  },
  async fresh(L){
   const f=o.fresh;L.screen(3,f.stage(L))
   await L.choose('fresh',L.buttons(f.buttons,f.kind),f.right,{ask:f.ask,wrong:f.wrong})
   await L.play(f.yes,{cues:(f.cues||[]).map(([ms,c])=>[ms,()=>c(L)])})
   L.next((o.practiceLabel||'The school question')+' '+icon('next',19),()=>L.finish())
  }
 }})
 return {box,p,g,o,r,flat,edge,text,label,sky,field,pitch,room,river,ball,goal,bottle,wheat,plant,tree,flower,vase,boat,bin,wrapper,loaf,paper,phone,laptop,heart,tick,cross,bubble,house,radio,drop,shirt,sign,pigeon,person,boy,girl,farmer,teacher,layer,at,go,cover,course}
})();
