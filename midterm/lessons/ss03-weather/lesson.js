// The weather lesson, "Pack for kick-off". The plan it follows: handoff/review/final-storyboards.md, Lesson 2.
// Weather is a short time (a day, a week, a month). Climate is a long time (a season, a year): Ministry book, page 22.
const box=(body,view='0 0 560 300',more='aria-hidden="true"')=>pairKit.box(view,body,more)

// ---------- The days. How many are wet by the sea is close to real (the storyboard names the source). Which ones is made up.
const days=wet=>Array.from({length:91},(_,i)=>wet.includes(i)?'wet':'dry')
const weeks=counts=>counts.flatMap((n,w)=>[[1,4,6],[0,3,5],[2,3,6]][w%3].slice(0,n).map(d=>w*7+d))
const places={
 // His own pitch in summer: today is wet and so is most of the week. The season is dry.
 own:{season:'The whole summer',wet:[31,85,87,88,90],next:[12,50,51,79],stage:skyKit.own,right:'sprinkler',good:'It is usually dry here. The sprinkler keeps the grass green.'},
 // The pitch by the sea in winter: this week is dry. In 12 of the 13 weeks it rained.
 sea:{season:'The whole winter',wet:weeks([3,2,3,2,3,2,3,2,3,2,3,2,0]),next:weeks([2,3,2,3,2,2,3,2,3,2,3,0,2]),stage:skyKit.sea,right:'drain'}
}
const rainy=wet=>[...new Set(wet.map(d=>Math.floor(d/7)))]
const LONG=91,WEATHER='<span lang="ar" dir="rtl">الطَّقْس</span>',CLIMATE='<span lang="ar" dir="rtl">الْمُنَاخ</span>'
const practice='<small class="skyPractice">Practice numbers</small>'
// One day, one week, one month or the whole season, as one picture.
const mini=(wet,n)=>{
 const k=days(wet)
 if(n===1)return box(skyKit.day(k[90],170,40,220))
 if(n===7)return box(Array.from({length:7},(_,i)=>skyKit.day(k[84+i],8+i*78,111,76)).join(''))
 return box(k.map((d,i)=>i<91-n?'':skyKit.day(d,13.5+Math.floor(i/7)*41,6.5+i%7*41,41)).join(''))
}
const team=(c,t)=>box(pairKit.person(64,68,0,false,c,t)+pairKit.person(172,68,1,false,c,t),'0 0 236 172')
const YELLOW=['#ffcf2e','#e39b12'],DARK=['#3c2c78','#251b52']
const layer=(id,svg,shown=true)=>`<div class="pkPiece pkBack" id="${id}" style="opacity:${shown?1:0}">${svg}</div>`

const screens={
 // ---------- Screen 1. Pack for today
 async pack(L){
  const card=box(`<rect x="3" y="3" width="274" height="126" rx="16" fill="#fff" stroke="#152b50" stroke-width="4"/><text x="140" y="29" text-anchor="middle" stroke="none" fill="#152b50" font-family="Fredoka,system-ui,sans-serif" font-weight="600" font-size="22">Forecast · today</text><g transform="translate(0 38)">${skyKit.three([0,0,1])}</g>`,'0 0 280 132')
  L.screen(1,L.full(pairKit.pitch)+[['team'],['teamJackets',YELLOW],['teamWet',DARK]].map(([id,c],i)=>L.piece(id,team(...(c||[])),[400,110,236,172],{shown:!i})).join('')+
   L.piece('skyCard',card,[132,14,232,109])+`<p class="skyBubble">It’s dry here in summer.</p><div class="pkPiece skyRain" id="skyRain" style="opacity:0">${box(skyKit.sheet,'0 0 560 600','preserveAspectRatio="none" aria-hidden="true"')}</div>`)
  const pick=await L.choose('jackets',L.buttons({pack:skyKit.jackets+'<b>Pack them</b><small>The forecast says rain today.</small>',leave:box(pairKit.person(75,46,1),'0 0 150 96')+'<b>Leave them</b><small>“It’s dry here in summer.”</small>'},'lsRow'),'pack',{ask:'en-skyPack',free:true})
  L.keep(d=>{d.run.jackets=pick})
  const after=()=>{L.show('team',false);L.show(pick==='pack'?'teamJackets':'teamWet')}
  L.next()
  await L.run(async()=>{
   await L.wait(200,{lead:2000,before:()=>L.show('skyRain'),move:()=>L.still()?[]:[[L.one('#skyRain'),[{transform:'translateY(-50%)'},{transform:'none'}],0,2000]],cues:[[L.still()?0:900,after]]})
   await L.play('en-skyRained')
   L.next('Step back '+icon('next',19),()=>L.to('step'))
  })
 },

 // ---------- Screen 2. Step back
 step(L){
  const steps=[[1,'1 day','1 day'],[7,'1 week','1 week · 4 wet days of 7'],[30,'1 month','1 month · 4 wet days of 30'],[LONG,'The whole summer','The whole summer · 5 wet days of 91']],wet=places.own.wet
  let far=0
  L.screen(2,layer('skyWall',box(skyKit.empty()+skyKit.wall({kinds:days(wet),hide:true,rings:wet})))+
   layer('skyToday',box(skyKit.own+`<g transform="translate(182 118)">${pairKit.person(64,68,0,false,...YELLOW)}${pairKit.person(172,68,1,false,...YELLOW)}</g>${skyKit.sheet}`)),
   '<div class="skyHead"></div><div class="skyCount"></div><div class="skyLine"></div>')
  const head=L.one('.skyHead'),count=L.one('.skyCount'),line=L.one('.skyLine'),today=L.one('#skyToday')
  const word=(k,more='')=>{head.innerHTML=(k===WEATHER?WEATHER+' · weather':k===CLIMATE?CLIMATE+' · climate':'<span>?</span>')+more;head.classList.toggle('climate',k===CLIMATE)}
  const lit=n=>{L.all('.skyDay').forEach(d=>d.classList.toggle('on',+d.dataset.d>=91-n));L.all('.skyRing').forEach(d=>d.classList.toggle('on',n>1&&+d.dataset.d>=91-n))}
  const look=(i,k=i===3?CLIMATE:WEATHER)=>{L.show('skyToday',!i);lit(steps[i][0]);count.innerHTML=steps[i][2]+(i?practice:'');word(k)}
  const say=(ar,en)=>{line.innerHTML=ar?L.ar(pilotAr[ar])+`<p class="pkEn on">${en}</p>`:''}
  // Looking again at a step he has seen changes only the picture.
  const nav=i=>L.next('Step back '+icon('next',19),()=>{
   if(i<far){seen(i+1);return}
   far=i+1;L.next();fresh[i+1]()
  },i&&'Step in',()=>{L.keep(d=>{d.run.stepsIn=(d.run.stepsIn||0)+1});seen(i-1)})
  const seen=i=>{L.run(()=>L.wait(100,{before:()=>{say();L.say('');look(i)}}));if(i===3)where();else nav(i)}
  const fresh=[
   ()=>L.run(async()=>{
    await L.play('ar-rain',{lead:300,tail:300,say:'',before:()=>{look(0);say('rain','The weather is rainy today.')}})
    await L.play('en-skyShort',{cues:[[1000,()=>{line.innerHTML=`<div class="skyThree">${box(skyKit.three(),'0 0 280 90')}</div>`}]]})
    nav(0)
   }),
   ()=>L.run(async()=>{
    await L.play('en-skySquare',{lead:L.still()?0:900,before:()=>{say();look(1);if(!L.still()){L.show('skyToday');lit(1)}},
     move:()=>L.still()?[]:[[today,[{transform:'none'},{transform:'translate(43.900%,40.800%) scale(.073,.137)'}],0,800]],
     cues:L.still()?[]:[[800,()=>look(1)]]})
    nav(1)
   }),
   ()=>L.run(async()=>{await L.wait(500,{lead:500,before:()=>{say();L.say('');look(1)},cues:[[400,()=>look(2)]]});L.say('Still weather.');nav(2)}),
   ()=>L.run(async()=>{
    await L.wait(300,{lead:1000,before:()=>{say();L.say('');look(2)},cues:[[300,()=>look(3,WEATHER)],[1000,()=>look(3)]]})
    say('years','The climate here is usually dry in summer.')
    await L.play('ar-years',{tail:300,say:''});await L.play('en-skyLong')
    where()
   })
  ]
  const where=()=>{
   const settled=[];say();word();count.innerHTML=''
   const b=L.buttons({day:mini(wet,1)+'<b>1 day</b>',week:mini(wet,7)+'<b>1 week</b>',month:mini(wet,30)+'<b>1 month</b>',summer:mini(wet,91)+'<b>The whole summer</b>'},'skyFour')
   const names=['day','week','month']
   L.run(()=>L.play('en-skyWhere'))
   lessonPath.splice(0,9,{right:b.summer,wrong:names.map(k=>b[k])})
   names.forEach((k,i)=>b[k].onclick=()=>{
    L.keep(d=>{(d.run.first??={}).where??=k});settled.push(k);b[k].disabled=true
    L.run(()=>L.wait(50,{before:()=>{look(i);b[k].insertAdjacentHTML('beforeend',b[k].querySelector('small')?'':`<small>${WEATHER}</small>`);L.say('Still weather. In your book a day, a week and a month are all short times.')}}))
   })
   b.summer.onclick=()=>{L.keep(d=>{(d.run.first??={}).where??='right'});lessonPath.length=0;L.next();right()}
  }
  const right=()=>L.run(async()=>{
   await L.play('en-skyRight',{tail:200,before:()=>{look(3);line.innerHTML='<p class="skyBubble skyStill">It’s <b hidden>usually</b> dry here in summer.</p>'},cues:[[1700,()=>{line.querySelector('b').hidden=false}]]})
   await L.play('en-skyClear')
   L.say('<b>Say why the forecast and your teammate were both right.</b>')
   await L.wait(L.one('.pkGo')?0:3000)
   let i=3;const end=()=>L.next('Build something '+icon('next',19),()=>L.to('build'),i?'Step in':'Step back',()=>{L.keep(d=>{d.run.stepsIn=(d.run.stepsIn||0)+1});i=i?i-1:3;look(i);end()})
   end()
  })
  fresh[0]()
 },

 // ---------- Screen 3. Build something that lasts
 build(L){
  const place=places.sea,t=pitch(L,'sea','North coast')
  const opened=new Set([1]);let on=0,slips=0
  L.lines(t.cards(true)+'<div class="skyCount"></div>')
  const count=L.one('.skyCount'),card=n=>L.one(`.skyCard[data-n="${n}"]`)
  const open=n=>{
   on=n;opened.add(n);L.keep(d=>{const o=d.run.opened??=[];if(!o.includes(n))o.push(n)})
   t.open(n);count.innerHTML=t.count(n);L.all('.skyCard').forEach(c=>c.classList.toggle('pkMine',+c.dataset.n===n))
   if(n===LONG)card(n).querySelector('b').textContent=place.season
  }
  const trust=()=>{
   on=0;L.all('.skyCard').forEach(c=>{c.disabled=false;c.classList.remove('pkMine');c.onclick=()=>{
    L.say('');open(+c.dataset.n);L.next('I trust this one',()=>{L.keep(d=>{(d.run.first??={}).trust??=on===LONG?'right':String(on)});tools()});path()}})
   L.next();const path=()=>lessonPath.splice(0,9,...(L.one('.pkGo')?[]:[{right:card(LONG),wrong:[card(7)]}]));path()
  }
  const tools=()=>{
   lessonPath.length=0;L.all('.skyCard').forEach(c=>{c.disabled=true;c.classList.toggle('pkMine',+c.dataset.n===on)});t.open(0);count.innerHTML=`You trust: ${t.name(on)}`
   const b=L.buttons(t.tools,'lsRow'),ok=on===LONG
   L.run(()=>L.wait(50,{say:'What will keep this pitch ready?'}))
   lessonPath.splice(0,9,{right:b.drain,wrong:[b.sprinkler]})
   if(slips>1){b.drain.classList.add('pkLit');b.sprinkler.disabled=true}
   for(const [k,x] of Object.entries(b))x.onclick=()=>{
    for(const y of Object.values(b))y.classList.toggle('pkMine',y===x)
    lessonPath.length=0;L.one('.skyPlay')?.remove()
    L.one('.pkDo').insertAdjacentHTML('beforeend','<button class="pill primary pkGo skyPlay">Play it</button>')
    L.one('.skyPlay').onclick=()=>{L.keep(d=>{(d.run.first??={}).tool??=k==='drain'?'right':k});L.next();play(k,ok)}
   }
  }
  const play=(k,ok)=>L.run(async()=>{
   if(k==='drain'&&!ok){
    // The right piece for no reason he can point to. His picture opens wide, and he picks again.
    L.keep(d=>{d.run.wrong=true});slips++;const n=on;await L.wait(300,{before:()=>open(n)})
    const why=()=>L.say(`${n===1?'1 day':'7 days'}. No rain here. What told you to build a drain?`)
    why()
    if(slips>1)card(LONG).classList.add('pkLit')
    trust();pairBeat=why;if(slips>1)[1,7].forEach(x=>{card(x).disabled=true});return   // Again says the reason again. It must not take his new choice away.
   }
   await t.season(k)
   if(k==='sprinkler'){L.keep(d=>{d.run.wrong=true});slips++;await L.play('en-skyFlood');if(slips>1)card(LONG).classList.add('pkLit');trust();pairBeat=()=>L.play('en-skyFlood');return}
   await L.play('en-skyDrain');L.next('Next '+icon('next',19),labels)
  })
  const labels=()=>{
   let held='',wrong=0;const left=new Set(['pTime','pLong'])
   t.open(0);count.innerHTML='';L.run(()=>L.wait(50,{say:'Tap a label. Then tap the picture it fits.'}))
   const b=L.buttons(t.labels,'skyLabels')
   const path=()=>{if(held)lessonPath.splice(0,9,{right:held==='pLong'?card(LONG):card(7),wrong:held==='pLong'?[card(1),card(7)]:[card(LONG)]});else lessonPath.splice(0,9,{right:b[[...left][0]],wrong:[]})}
   for(const [k,x] of Object.entries(b))x.onclick=()=>{held=k;for(const y of Object.values(b))y.classList.toggle('pkMine',y===x);path();L.run(()=>L.play('ar-'+k,{say:k==='pTime'?'a short time':'a long time'}))}
   L.all('.skyCard').forEach(c=>{c.disabled=false;c.classList.remove('pkMine','pkLit');c.onclick=()=>{
    if(!held)return
    const fits=(held==='pLong')===(+c.dataset.n===LONG);L.keep(d=>{(d.run.first??={}).labels??=fits?'right':'wrong'})
    if(!fits){L.keep(d=>{d.run.wrong=true});wrong++;t.flash(c);L.say(`This one is ${t.length(+c.dataset.n)}. Try another picture.`);if(wrong>1)lessonPath[0].right.classList.add('pkLit');return}
    L.all('.pkLit').forEach(x=>x.classList.remove('pkLit'));t.stick(c,held);b[held].disabled=true;b[held].classList.remove('pkMine');left.delete(held);held=''
    if(left.size){path();return}
    lessonPath.length=0;L.all('.skyCard').forEach(x=>{x.disabled=true});L.next()
    L.run(async()=>{L.show('skyJackets');await L.play('en-skyMatch');L.next((L.data.run.wrong?'One more ':'To the door ')+icon('next',19),()=>L.to(L.data.run.wrong?'own':'door'))})
   }})
   path()
  }
  open(1)
  L.run(async()=>{
   await L.play('ar-sunny',{lead:300,tail:300,say:'The weather is sunny today.',before:()=>{t.open(0)}})
   await L.play('en-skyTrust')
  })
  trust()
 },
 own(L){fresh(L,'own','en-skyOwn',1,'sea2')},
 sea2(L){fresh(L,'sea','en-skyLast',2,'why')},

 // Never a third task. The answer with its reason.
 why(L){
  const t=pitch(L,'sea','North coast');L.keep(d=>{d.run.shown=true})
  L.lines('<div class="skyCount"></div><div class="skyLine"></div>')
  L.run(async()=>{
   L.next();L.one('.skyLine').innerHTML='';L.one('.skyCount').innerHTML='';t.look('ready');t.open(0)
   await L.play('en-pairWhy');t.open(LONG);L.one('.skyCount').innerHTML=t.count(LONG)
   await L.play('en-skyShow');L.one('.skyLine').innerHTML=L.ar(pilotAr.pLong)+'<p class="pkEn on">a long time</p>'
   await L.play('ar-pLong',{tail:300,say:''});await t.season('drain')
   L.next('To the door '+icon('next',19),()=>L.to('door'))
  })
 },

 // ---------- The door
 door(L){
  L.record()
  L.screen(3,'',`<div class="skyWords">${[['weather',WEATHER,'weather','pTime','a short time'],['climate',CLIMATE,'climate','pLong','a long time']].map(([k,ar,en,t,short])=>`<button data-say="${k}" data-then="${t}"><b>${ar}</b><span>${en}</span><b lang="ar" dir="rtl">${pilotAr[t].replace('.','')}</b><span>${short}</span></button>`).join('')}</div>`)
  L.say('Tap a word to hear it.')
  L.all('.skyWords button').forEach(b=>b.onclick=()=>L.run(async()=>{await L.play('ar-'+b.dataset.say,{tail:150,say:''});await L.play('ar-'+b.dataset.then,{say:''})}))
  L.next('Open Match Weather '+icon('next',19),()=>L.to('game'),L.data.door&&'School question',()=>L.to('q1'))
 },
 game(L){L.keep(d=>{d.door??=today()});room(L)},

 // ---------- Another day. No choices on the screen
 day(L){
  const winter=days([]).map((_,i)=>[24,25,52].includes(i)||i===90?'snow':'clear'),paper=()=>lessonPaper(lessons.ss03,'day',lessons.ss03.later)
  const write=()=>{
   L.screen(0,'',`<div class="skyWords skyWrite"><div>${box(skyKit.mountain)}<span>This morning</span></div><div>${box(skyKit.wall({kinds:winter}))}<span>The whole winter</span></div></div>`)
   L.next('I wrote them '+icon('next',19),paper,'Show me the words',()=>{L.keep(d=>{(d.day??={}).words='shown'});L.lines(`<div class="skyWords skyWrite">${[['weather',WEATHER,'pTime'],['climate',CLIMATE,'pLong']].map(([,ar,k])=>`<div><b>${ar}</b><b lang="ar" dir="rtl">${pilotAr[k].replace('.','')}</b></div>`).join('')}</div>`);L.next('Next '+icon('next',19),paper)})
   L.run(()=>L.play('en-skyWrite'))
  }
  L.screen(0,layer('morning',box(skyKit.mountain))+layer('winter',box(skyKit.empty()+skyKit.wall({kinds:winter})),false))
  L.next('I said it '+icon('next',19),()=>{L.show('morning',false);L.show('winter');L.next('Next '+icon('next',19),write);L.run(()=>L.play('en-skyWinter'))})
  L.run(()=>L.play('en-wt'))
 }
}

// ---------- What the pitch by the sea and his own pitch share
function pitch(L,where,sign=''){
 const p=places[where],n0=[1,7,LONG]
 L.screen(3,layer('skyBase',box(p.stage))+layer('skyWet',box(skyKit.puddle),false)+layer('skyFlood',box(skyKit.flood),false)+layer('skyDry',box(skyKit.parched),false)+
  L.piece('skyTool','',[330,150,130,126])+L.piece('skyJackets',skyKit.jackets,[180,186,120,77],{shown:false})+(sign?`<span class="skySign">${sign}</span>`:'')+
  `<div class="pkPiece skyNext" id="skyNext" style="opacity:0">${box(skyKit.empty()+skyKit.wall({kinds:days(p.next),hide:true}))}<span>next year</span></div>`+
  layer('skyOpen','',false))
 const labels={pTime:['فَتْرَةٌ زَمَنِيَّةٌ قَصِيرَةٌ','a short time'],pLong:['فَتْرَةٌ زَمَنِيَّةٌ طَوِيلَةٌ','a long time']}
 const t={
  name:n=>n===1?'Today':n===7?'This week':p.season,length:n=>n===1?'1 day':n+' days',
  tools:{sprinkler:skyKit.tool('sprinkler')+'<b>Sprinkler</b><small>adds water</small>',drain:skyKit.tool('drain')+'<b>Drain</b><small>takes water away</small>'},
  labels:Object.fromEntries(Object.entries(labels).map(([k,[ar,en]])=>[k,`<span lang="ar" dir="rtl">${ar}</span><small>${en}</small>`])),
  cards:words=>`<div class="skyCards">${pairMix('cards'+where,n0).map(n=>`<button class="skyCard" data-n="${n}">${words?`<i>${n===LONG?CLIMATE:WEATHER}</i>`:''}${mini(p.wet,n)}<b>${n===1?'Today':n===7?'This week':'The whole season'}</b><small>${t.length(n)}</small><em></em></button>`).join('')}</div>`,
  open(n){L.show('skyOpen',!!n);L.one('#skyOpen').innerHTML=!n?'':n===LONG?box(skyKit.empty()+skyKit.wall({kinds:days(p.wet),weeks:where==='sea'?rainy(p.wet):[]})):`<svg viewBox="0 0 560 300" aria-hidden="true"><rect width="560" height="300" fill="#e9eef5"/></svg><div class="pkPiece pkBack">${mini(p.wet,n)}</div>`},
  count(n){const wet=p.wet.filter(d=>d>=91-n).length;return (n===LONG?p.season+' · '+(where==='sea'?'Rain in 12 of 13 weeks':'5 wet days of 91'):n===1?(wet?'Today it rained':'Today is dry'):`This week · ${wet} wet days of 7`)+practice},
  flash(c){const s=c.querySelector('small');s.classList.remove('skyFlash');void s.offsetWidth;s.classList.add('skyFlash')},
  stick(c,k){c.querySelector('em').innerHTML=`<span lang="ar" dir="rtl">${labels[k][0]}</span>`},
  look(state){L.show('skyWet',state==='wet');L.show('skyFlood',state==='flood');L.show('skyDry',state==='dry')},
  // Next year's season runs along the small wall, week by week, and the pitch shows what his piece does.
  season(k){
   const wet=rainy(p.next),end=where==='sea'?(k==='drain'?'ready':'flood'):(k==='drain'?'dry':'ready'),step=230,still=L.still()
   const show=w=>L.all('#skyNext .skyDay').forEach(d=>d.classList.toggle('on',+d.dataset.d<(w+1)*7))
   const cues=[];for(let w=0;w<13;w++){cues.push([w*step,()=>{show(w);t.look(w>5&&end!=='ready'?end:wet.includes(w)&&where==='sea'?'wet':'ready')}]);if(end==='ready')cues.push([w*step+120,()=>t.look('ready')])}
   return L.wait(700,{lead:still?0:13*step,before:()=>{t.open(0);L.say('');L.show('skyNext');L.one('#skyTool').innerHTML=skyKit.tool(k);if(still){show(12);t.look(end)}else{show(-1);t.look('ready')}},cues:still?[]:[...cues,[13*step,()=>t.look(end)]]})
  }
 }
 return t
}
// A fresh task, all of it in one go: a picture, its label, and what to build. Then Play it once.
function fresh(L,where,voice,n,next){
 const p=places[where],t=pitch(L,where,where==='sea'?'North coast':'Your own pitch');L.keep(d=>{d.run.fresh=n})
 L.lines(t.cards()+'<div class="skyPickers"></div>')
 const pick={},card=x=>L.one(`.skyCard[data-n="${x}"]`)
 const group=(cls,parts)=>`<div class="skyRow ${cls}">${pairMix('row'+cls+where,Object.keys(parts)).map(k=>`<button data-k="${k}">${parts[k]}</button>`).join('')}</div>`
 L.one('.skyPickers').innerHTML=group('skyLabels',t.labels)+group('skyTools',t.tools)
 const lab=L.all('.skyRow.skyLabels button'),tool=L.all('.skyRow.skyTools button')
 const path=()=>{const want=!pick.n?[card(LONG),card(1)]:!pick.label?[lab.find(b=>b.dataset.k==='pLong'),lab.find(b=>b.dataset.k==='pTime')]:!pick.tool?[tool.find(b=>b.dataset.k===p.right),tool.find(b=>b.dataset.k!==p.right)]:null;lessonPath.length=0;if(want)lessonPath.push({right:want[0],wrong:[want[1]]})}
 const ready=()=>{path();if(pick.n&&pick.label&&pick.tool&&!L.one('.pkGo'))L.next('Play it',play)}
 const mark=(list,b)=>list.forEach(x=>x.classList.toggle('pkMine',x===b))
 L.all('.skyCard').forEach(c=>c.onclick=()=>{pick.n=+c.dataset.n;mark(L.all('.skyCard'),c);t.open(pick.n);L.say(t.count(pick.n));ready()})
 lab.forEach(b=>b.onclick=()=>{pick.label=b.dataset.k;mark(lab,b);L.run(()=>L.play('ar-'+pick.label,{say:pick.label==='pTime'?'a short time':'a long time'}));ready()})
 tool.forEach(b=>b.onclick=()=>{pick.tool=b.dataset.k;mark(tool,b);t.open(0);L.one('#skyTool').innerHTML=skyKit.tool(pick.tool);ready()})
 const play=()=>{
  const good={n:pick.n===LONG,label:(pick.label==='pLong')===(pick.n===LONG),tool:pick.tool===p.right},all=good.n&&good.label&&good.tool
  lessonPath.length=0;L.next();L.all('.pkLines button').forEach(b=>{b.disabled=true})
  L.run(async()=>{
   await t.season(pick.tool)
   if(all){L.one('.skyPickers').hidden=true;t.stick(card(LONG),'pLong');if(where==='sea')await L.play('en-skyDrain');else L.say(p.good);L.next('To the door '+icon('next',19),()=>L.to('door'));return}
   if(!good.tool)await L.play(where==='own'?'en-skyDry':'en-skyFlood')
   if(!good.n||!good.label){t.flash(card(pick.n));L.say(`${good.tool?'':'And look: '}${good.tool?'Your':'your'} picture shows ${t.length(pick.n)}. ${good.n?'That is a long time.':'That is too short to build on.'}`)}
   L.next((n===1?'Last one ':'Show me why ')+icon('next',19),()=>L.to(next))
  })
 }
 path();L.run(()=>L.play(voice))
}

// ---------- Match Weather, opened at its five weather questions. It runs from its own copy of the record.
// pilot_build.py checks that the marked place is in the game exactly once.
const mark='  renderSeasonsChips(null);\n  startTier(1);\n})();'
function onlyWeather(){
 // This runs inside Match Weather. Its first five questions, in their order, then the way back.
 ITEMS.splice(5)
 const send=event=>parent.postMessage({event},'*')
 document.querySelector('.back-link').textContent='← Lesson'
 document.addEventListener('click',e=>{if(e.target.closest('[data-return]')){e.preventDefault();e.stopImmediatePropagation();send('return')}},true)
 document.querySelector('.tier-nav').style.display='none'
 const score=updateScoreboard,end=finishRound
 updateScoreboard=()=>{score();els.roundLabel.textContent='الطقس والمناخ'}
 startTier=()=>{Object.assign(state,{tier:1,inRematch:false,queue:ITEMS.map(buildPreparedQuestion),qIndex:0,score:0,streak:0,bestRunStreak:0,firstTryCorrect:0,roundMissed:[]});renderQuestion()}
 const go=document.createElement('button');go.type='button';go.id='schoolBtn';go.className='primary-btn';go.textContent='Now the school question';go.onclick=()=>send('school')
 finishRound=()=>{end();els.nextTierBtn.hidden=true;els.nextTierBtn.after(go)}
}
let frame=null,mine=null
function room(L){
 mine=L;L.keep(d=>{d.at='q1'})
 const saved=JSON.stringify(L.data.game||null).replace(/</g,'\\u003c')
 revMain('pilot','<section class="pair pkRoom"><iframe title="Match Weather" sandbox="allow-scripts"></iframe></section>','ss')
 frame=L.one('iframe')
 const hooks=`<script>let clubValue=${saved};const clubStore={getItem:()=>clubValue,setItem:(_,value)=>{clubValue=value;parent.postMessage({event:'progress',value},'*')}};<\/script>`
 frame.srcdoc=bundles['match-weather-report'].replace('<head>',()=>'<head>'+hooks).replace(mark,()=>'  ('+onlyWeather+')();\n'+mark)
}
window.addEventListener('message',e=>{
 if(!frame?.isConnected||e.source!==frame.contentWindow)return
 const m=e.data
 if(m?.event==='return')mine.to('door')
 else if(m?.event==='school'){mine.keep(d=>{d.played??=today()});mine.to('q1')}
 else if(m?.event==='progress'&&typeof m.value==='string'&&m.value.length<200000)mine.keep(d=>{d.game=m.value})
})

// ---------- The school question. The strips are parts of one recording; the three pictures light up as he hears them.
const light=(on)=>()=>pairAll('.skyPart').forEach(x=>x.classList.toggle('on',on.includes(+x.dataset.part)))
const parts=()=>`<div class="pkPiece pkBack">${box(`<rect width="560" height="300" fill="#dff3ff" stroke="none"/><g transform="translate(14 65) scale(1.9)">${skyKit.three()}</g>`)}</div>`
const lights=[[3033,[0]],[3941,[0,1]],[4860,[0,1,2]]]
const answer=(clip,cuts,last,en,shift)=>({clip,cuts,order:[2,0,1],names:['What','Which three things','How long'],
 strips:[['وصف حالة الجو','describes the air'],['من حيث الحرارة والرياح والأمطار','its heat, wind and rain'],[last,en]],
 with:i=>i===undefined||i===1?{before:light([]),cues:lights.map(([at,on])=>[at+shift-(i?cuts[1]:-300),light(on)])}:{before:light(i===0?[0,1,2]:[])},
 ticks:['what','heat, wind, rain','how long'],source:'The school’s printed key, page 6. The extra words on page 22 of your book are right too.'})

lesson({id:'ss03',order:203,subject:'ss',title:'Pack for kick-off',label:'الطَّقْس وَالْمُنَاخ',page:'ss6',menu:'It is the same air. How long do you look?',
 cover:()=>weatherPitch('start'),screens,
 asks:{jackets:'His pick for today',where:'Where weather turns into climate',trust:'The picture he trusted',tool:'What he built first',labels:'The two time labels'},
 names:{leave:'left the jackets',day:'1 day',week:'1 week',month:'1 month',1:'today only',7:'the week',sprinkler:'the sprinkler',wrong:'mixed up'},
 listen:'“The forecast was one day. He meant the whole summer.” Then: “I looked at the whole season, because it has to last.”',
 school:[
  {page:6,lines:['ما المقصود بالمصطلحات التالية :','٤- الطقس .'],hear:'ar-wq1',mean:'en-skyMeans',intro:'en-skyStart',stage:parts,...answer('ar-short',[0,2340,5920,9270],'لفترة زمنية قصيرة','over a short time',0)},
  {page:6,lines:['٥- المناخ .'],hear:'ar-wq2',mean:'en-skyOne',stage:parts,...answer('ar-long',[0,2400,6080,9400],'لفترة زمنية طويلة','over a long time',100)}
 ],
 later:{page:7,lines:['وجه الاختلاف بين: الطقس والمناخ (من حيث المدة الزمنية فقط).'],names:['الطقس','المناخ'],
  strips:[['الطقس : وصف حالة الجو من حيث الحرارة والرياح والأمطار لفترة زمنية قصيرة','weather: the air over a short time','ar-short'],['المناخ : وصف حالة الجو من حيث الحرارة والرياح والأمطار لفترة زمنية طويلة','climate: the same words, over a long time','ar-long']],source:'The school’s printed key, page 7.'}
})
