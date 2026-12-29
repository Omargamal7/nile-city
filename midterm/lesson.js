// The shared part of every lesson that lives in its own folder, midterm/packs/g5t1/lessons/<id>-<name>/. How to write one: midterm/packs/LESSONS.md.
// It runs on the clock and the screens of pair.js. Only one tool changes this file; the others change only their own folders.
const lessons={}
const lessonData=id=>{const s=courseShelf();s.pilots??={};return s.pilots[id]??={at:Object.keys(lessons[id].screens)[0],run:{},school:{}}}
const lessonDue=id=>{const d=lessonData(id);return !!lessons[id].later&&!!d.finished&&d.finished<today()&&!d.day?.date}
const lessonLabel=id=>{const d=lessonData(id);return lessonDue(id)?'New challenge':d.at==='menu'?'Play again':/^q\d/.test(d.at)?'School question':d.opened?'Continue':'Start'}
const lessonPath=[]                                   // The answers of the step on the screen, for the automatic checks only.
function lesson(o){
 if(!openPack.subjects[o.subject])throw Error('Lesson '+o.id+': no subject '+o.subject+' in pack.json')
 if(lessons[o.id])throw Error('Two lessons are called '+o.id)
 const first=Object.keys(o.screens)[0]
 const me={k:o.id,title:o.title,subject:o.subject,steps:o.steps,data:()=>lessonData(o.id),foot:()=>revBtn('Play the lesson again',`lessonStart('${o.id}','again')`,'link tiny')}
 const L=o.L={
  get data(){return lessonData(o.id)},
  keep(change){change(L.data);saveClub()},
  // Go to a screen, to q1, q2 (the school questions), to day (another day) or to menu.
  to(at){
   if(!o.screens[at]&&!/^(q\d|day|menu|door)$/.test(at))throw Error('No screen called '+at)
   L.keep(d=>{lessonReward.transition(o.id,d,at);d.at=at;d.opened??=today()});lessonPath.length=0;pairBeat=null
   if(o.screens[at])o.screens[at](L)
   else if(at==='menu')lessonMenu(o)
   else if(at==='door')lessonDoor(o)
   else if(at==='day'&&o.later?.choices)lessonRecall(o)
   else if(at==='day')lessonPaper(o,'day',o.later)
   else lessonPaper(o,+at.slice(1),o.school[at.slice(1)-1])
  },
  // n is 1 to 3, or 1 to o.steps in a longer lesson. The stage is a picture of 560 by 300. The work is what stands under it.
  screen(n,stage,work='',kind=''){pairScreen(n,stage?`<div class="pkStage">${stage}</div>`:'',`<div class="pkLines">${work}</div>${'<p class="pkSay" role="status"></p><div class="pkDo"></div>'}`,kind+(stage?'':' pkOnly'))},
  lines(html){pairOne('.pkLines').innerHTML=html},
  run:pairDo,play:pairPlay,wait:pairWait,say:pairSay,next:pairNext,piece:pairPiece,full:pairFull,slide:pairSlide,put:pairPut,show:pairShow,still:pairStill,one:pairOne,all:pairAll,mix:pairMix,
  ar:text=>`<div class="pkLine" lang="ar" dir="rtl">${text}</div>`,
  // The moment in a line when he hears a word, near enough: said('en-key','word'). For cues.
  said(key,w){const t=pilotEn[key.slice(3)],i=t.indexOf(w);if(i<0)throw Error(key+': '+w);return Math.round((pairTimes[key]||500+65*t.length)*i/t.length)},
  // Buttons in a new order every time. Gives them back by name, ready for choose().
  buttons(parts,kind=''){
   const names=Object.keys(parts)
   pairOne('.pkDo').innerHTML=`<div class="pkPicks lsPicks ${kind}">${pairMix(o.id+names.join(),names).map(k=>`<button data-name="${k}">${parts[k]}</button>`).join('')}</div>`
   return Object.fromEntries(names.map(k=>[k,pairOne(`.lsPicks [data-name="${k}"]`)]))
  },
  // Waits until he taps one thing in the picture. Not a question, so nothing is marked or kept.
  touch(id,ask){
   const b=pairOne('#'+id);b.disabled=false;b.classList.add('pkLit')
   return new Promise(ok=>{
    lessonPath.splice(0,9,{right:b,wrong:[]})
    b.onclick=()=>{b.disabled=true;b.classList.remove('pkLit');lessonPath.length=0;pairBeat=null;ok()}
    if(ask)pairDo(()=>pairPlay(ask))
   })
  },
  // Grade 6 science/maths demonstrations only: make one unmarked action available
  // both through the picture and through a large ordinary button. The picture
  // controls are never a substitute for a marked answer.
  stageStatic(action='static'){
   const stage=L.one('.pkStage');if(!stage)return
   stage.dataset.sceneAction=action
   stage.querySelectorAll('.pkSceneHit').forEach(x=>x.remove())
   stage.querySelectorAll('button.pkPiece,.pkPiece[role="button"],.pkPiece[data-tap]').forEach(x=>{
    // Older Grade 6 scenes emitted centered 560 × 300 design coordinates in
    // pixels. Make those hit boxes responsive without changing their artwork.
    // Modern L.piece targets already use percentages and are left untouched.
    if(x.hasAttribute('data-tap')&&['left','top','width','height'].every(k=>/^-?\d+(?:\.\d+)?px$/.test(x.style[k]))){
     for(const [k,basis] of [['left',560],['top',300],['width',560],['height',300]])x.style[k]=(parseFloat(x.style[k])/basis*100)+'%'
    }
    if(x.tagName==='BUTTON')x.disabled=true;else{x.setAttribute('aria-disabled','true');x.tabIndex=-1}
    x.classList.remove('pkLit');x.onclick=null;x.onkeydown=null
   })
  },
  sceneHit(stage,label){
   const b=document.createElement('button');b.type='button';b.className='pkSceneHit';b.setAttribute('aria-label',label)
   const t=document.createElement('span');t.textContent=label;b.append(t)
   stage.append(b);return b
  },
  sceneAction({thing,ask}={}){
   const stage=L.one('.pkStage');L.stageStatic('ready')
   const target=thing?L.one('#'+thing):L.sceneHit(stage,'Tap picture to play')
   if(!target)throw Error('Missing scene action target '+o.id+': '+thing)
   if(target.tagName==='BUTTON')target.disabled=false;else{target.removeAttribute('aria-disabled');target.tabIndex=0}
   if(thing)target.classList.add('pkLit')
   const fallback=document.createElement('button');fallback.type='button';fallback.className='pill primary pkGo g6SceneStart'
   fallback.textContent='▶ Start animation'
   L.one('.pkDo').replaceChildren(fallback)
   if(!ask)L.say('Tap the picture or press Start animation.')
   return new Promise(ok=>{
    let done=false
    const start=()=>{
     if(done||!stage.isConnected)return
     done=true;target.classList.remove('pkLit');target.onclick=null;target.onkeydown=null;fallback.disabled=true
     L.stageStatic('playing');lessonPath.length=0;pairBeat=null;ok()
    }
    lessonPath.splice(0,9,{right:target,wrong:[],sceneAction:true,fallback})
    target.onclick=start;fallback.onclick=start
    if(target.tagName!=='BUTTON')target.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();start()}}
    if(ask)pairDo(()=>pairPlay(ask))
   })
  },
  sceneReplay(replay){
   const stage=L.one('.pkStage');L.stageStatic('replay')
   const hit=L.sceneHit(stage,'Tap picture to replay')
   hit.onclick=()=>{if(!stage.isConnected)return;hit.disabled=true;replay()}
  },
  // Waits for the right one of some buttons, or of some pieces made with {tap:'…'}.
  // A wrong tap says why. After two wrong taps the right one lights up and is the only one left.
  // The first tap is kept for the adult, and one wrong tap means a fresh task later (L.data.run.wrong).
  choose(name,buttons,right,{ask,wrong,free,oops}={}){
   return new Promise(ok=>{
    let slips=0
    lessonPath.splice(0,9,{right:buttons[right],wrong:Object.keys(buttons).filter(k=>k!==right).map(k=>buttons[k])})
    for(const [k,b] of Object.entries(buttons)){
     b.disabled=false
     b.onclick=()=>{
      if(!free&&typeof pilotExamChoice==='function')pilotExamChoice(o.id,name,Object.keys(buttons).indexOf(k))
      L.keep(d=>{if(free){(d.run.guesses??={})[name]??={choice:k,label:b.textContent?.trim()||o.names?.[k]||k}}else (d.run.first??={})[name]??=k===right?'right':k})
      if(k===right||free){for(const x of Object.values(buttons)){x.disabled=true;x.classList.remove('pkLit')}b.classList.add(free?'pkMine':'pkRight');lessonPath.length=0;pairBeat=null;ok(k);return}
      L.keep(d=>{d.run.wrong=true});slips++;b.disabled=true
      if(slips>1){for(const x of Object.values(buttons))x.disabled=true;buttons[right].disabled=false;buttons[right].classList.add('pkLit')}
      const why=wrong&&typeof wrong==='object'?wrong[k]:wrong
      // oops(k) changes the picture, so that he sees what his answer would mean.
      if(why)pairDo(()=>pairPlay(why,{before:()=>oops?.(k)}));else oops?.(k)
     }
    }
    // One line, or several in a row: ['ar-key','en-key'], or with its own options: [['ar-key',{say:'Listen.'}],'en-key'].
    if(ask)pairDo(async()=>{for(const a of [].concat(ask))await pairPlay(...[].concat(a))})
   })
  },
  // The end of the lesson. The first time through stays on record; later times are kept beside it.
  // A lesson without a school question (Science, Maths) is finished here. So its question for another day comes the next day.
  record(){let evId='';if(typeof pilotExamFinishLesson==='function')pilotExamFinishLesson(o.id);L.keep(d=>{lessonReward.finish(o.id,d);d.run.date=today();d.run.result=d.run.wrong?'help':'alone';d.run.evId??='ls-'+o.id+'-'+today()+'-'+Math.random().toString(36).slice(2,10);evId=d.run.evId;d.first??={...d.run};d.latest={...d.run};if(!o.school?.length)d.finished??=today()});if(typeof NileAccount==='object'&&evId)NileAccount.recordEvent({id:evId,kind:'lesson',action:'completed',code:'lesson:'+o.id,label:o.title})},
  finish(){L.record();L.to(lessonGames(o).length?'door':o.school?.length?'q1':'menu')}
 }
 o.start=at=>{
  pairNow=me;pairNoSound=false
  const explicit=at
  if(at==='again'){L.keep(d=>{d.run={}});at=first}
  const d=L.data
  if(!at&&/^q\d/.test(d.at)&&!o.school?.[d.at.slice(1)-1])d.at=first
  const target=at||(lessonDue(o.id)?'day':o.screens[d.at]||/^(q\d|menu)$/.test(d.at)||(d.at==='door'&&lessonGames(o).length)?d.at:first)
  if(typeof pilotExamBeginLesson==='function')pilotExamBeginLesson(o.id,first,target,explicit)
  lessonReward.begin(o.id,d,first,target,explicit,o.steps||3)
  L.to(target)
 }
 lessons[o.id]=o
}
function lessonStart(id,at){lessons[id].start(at)}

// A Grade 6 recall is a short multiple-choice challenge, not a handwriting test.
function lessonRecall(o){
 const L=o.L,q=o.later,parts=q.choices
 if(!parts||!Object.hasOwn(parts,q.right))throw Error('Invalid recall choices '+o.id)
 L.screen(0,`<div class="pkPiece pkBack">${o.cover()}</div>`,`<h2>${q.lines[0]}</h2>`,'pkRecall')
 const buttons=L.buttons(parts,'one')
 const isArabic=o.subject==='ar'
 if(isArabic)arabicPractice.mount(pairOne('.pkLines'),{text:()=>q.lines[0],key:q.mean?.startsWith('en-')?'mid-en-pilot-'+q.mean.slice(3):null,choices:()=>pairAll('.lsPicks button'),uniformChoices:true})
 lessonPath.splice(0,9,{right:buttons[q.right],wrong:Object.keys(buttons).filter(k=>k!==q.right).map(k=>buttons[k])})
 for(const [k,b] of Object.entries(buttons))b.onclick=()=>{
  if(isArabic)arabicPractice.stop()
  L.keep(d=>{(d.day??={}).first??=(k===q.right?'right':k)})
  if(k!==q.right){b.disabled=true;pairSay('Not quite. Try another choice.');return}
  for(const v of Object.values(buttons))v.disabled=true
  b.classList.add('pkRight');lessonPath.length=0;pairBeat=null
  L.keep(d=>{(d.day??={}).date??=today()})
  L.lines(`<h2>${q.lines[0]}</h2><p>${q.strips.map(x=>x[0]).join(' ')}</p>`)
  pairNext('Done for today '+icon('next',19),()=>L.to('menu'))
 }
}

// ---------- The school question, on paper. The first one goes strip by strip. In the others he writes first and opens a strip only if he needs it.
function lessonPaper(o,n,q){
 const L=o.L,day=n==='day',names=q.names||q.strips.map((_,i)=>'Part '+(i+1)),a={...q,names,ticks:q.ticks||names,plain:true}
 const sheet=`${q.page?`<div class="pkSheet"><small>${openPack.subjects[o.subject].sheet} · page ${q.page}</small>${q.lines.map(l=>`<p ${tongue(l)}>«${l.replace(/ ([:.؟])$/,'\u00a0$1')}»</p>`).join('')}</div>`:`<div class="pkLine pkBig ruText" ${tongue((q.lines||[]).join())}>${(q.lines||[]).join('<br>')}</div>`}`
 const stage=q.stage?`<div class="pkStage pkLow">${q.stage()}</div>`:''
 const isArabic=o.subject==='ar';
 const paper=(top,work)=>{if(isArabic)arabicPractice.stop();lessonPath.length=0;pairPaper(top,work);if(isArabic&&work.includes(sheet))arabicPractice.mount(pairOne('.pkLines'),{text:(q.lines||[]).join(' '),key:q.hear?.startsWith('ar-')?'mid-ar-pilot-'+q.hear.slice(3):null,hint:'Read the school question carefully and identify what it asks you to do.',onChange:s=>{pairAll('.pkStrip.pkClosed').forEach(b=>b.hidden=!s.hints)}})}
 const last=()=>{
  if(day)L.keep(d=>{(d.day??={}).date??=today()});else if(n===o.school.length)L.keep(d=>{d.finished??=today()})
  paper('','')
  pairCompare(n,a,day||n===o.school.length?['Done for today',()=>L.to('menu')]:['Next question '+icon('next',19),()=>L.to('q'+(n+1))])
 }
 const strips=()=>{paper('','');pairStrips(a,q.intro||'',last)}
 const write=()=>{
  if(n===1){
   paper(stage,sheet+'<div class="pkBigText">Write what you can first.</div>');pairBeat=null
   pairSay('Take your pen and paper.');pairNext('I tried '+icon('next',19),strips);return
  }
  paper(stage,sheet+`<ol class="pkStrips">${names.map((x,i)=>`<li><button class="pkStrip pkClosed" data-i="${i}">${x}</button></li>`).join('')}</ol>`)
  pairSay('Write it on your paper. Tap a strip only if you need it.');pairBeat=null
  pairAll('.pkStrip').forEach(b=>b.onclick=()=>{
   const i=+b.dataset.i
   if(b.classList.contains('pkClosed')){if(isArabic&&!arabicPractice.settings().hints)return;b.classList.remove('pkClosed');b.innerHTML=pairStrip(a,i);L.keep(d=>{const s=day?(d.day??={}):(d.school[n]??={});s.strips=[...new Set([...(s.strips||[]),i])]})}
   else if(b.classList.toggle('pkCovered'))return
   pairSay('Hear it. Say it. Tap it to cover it. Then write it.');pairDo(()=>pairHearStrip(a,i))
  })
  pairNext('Compare '+icon('next',19),last)
 }
 paper(stage,sheet);pairNext('Next '+icon('next',19),write)
 if(!isArabic)pairDo(async()=>{if(q.hear)await pairPlay(q.hear,{lead:300,tail:300,say:''});if(q.mean)await pairPlay(q.mean)})
}
function lessonMenu(o){
 const L=o.L,d=L.data,page=!pilotSmall&&!!revBank[o.page]
 // Source-verified Arabic practice pages are optional. Keep the established page
 // link when no list exists, and expose each listed valid page once in the full build.
 const pages=!pilotSmall&&o.subject==='ar'&&Array.isArray(o.practicePages)?[...new Set([o.page,...o.practicePages])].filter(k=>typeof k==='string'&&/^ar\d+$/.test(k)&&revBank[k]?.items?.length):[]
 const examLinks=pages.length?pages.map((k,i)=>['Practice exam page '+k.slice(2),`midLesson('${k}');beginPlay(0)`,i?'pill':'pill primary']):page?[['Open exam page '+o.page.slice(2),`midLesson('${o.page}')`,'pill primary']]:[]
 pairScreen(0,`<div class="pkStage pkLow"><div class="pkPiece pkBack">${o.cover()}</div></div>`,`<h2>${o.menu||o.title}</h2>
 <p>${lessonDue(o.id)?'Your new challenge is ready.':d.day?.date?'You did the challenge. Say it to someone at home.':o.later?'A new challenge comes on another day.':''}</p>
 <div class="pkMenu">${[lessonDue(o.id)&&['New challenge',`lessonStart('${o.id}','day')`,'pill primary'],...examLinks,...lessonGames(o).map((g,i)=>[clubNames[g.game],`lessonGame('${o.id}',${i})`,'pill']),o.school?.length&&['School question again',`lessonStart('${o.id}','q1')`,'pill'],['Play the lesson again',`lessonStart('${o.id}','again')`,'pill']].filter(Boolean).map(([l,c,s])=>revBtn(l,c,s)).join('')}</div><p class="pkSay" hidden></p>`,'pkPaper')
 pairBeat=null
}

// ---------- For the adult
function lessonNotes(o){
 const d=o.L.data,r=d.latest||d.run
 if(!d.opened)return ''
 const ticks=n=>{const q=d.school[n];return q?.date?(Object.keys(q.ticks||{}).filter(x=>q.ticks[x]).join(', ')||'no ticks')+(q.strips?.length?' · opened '+q.strips.length+' strips':''):'—'}
 // A free prediction has no correct answer. Older versions wrote the
 // arbitrary default option as "right"; do not reinterpret that legacy value.
 const isLegacyGuess=k=>k==='guess'||(o.id==='ss03'&&k==='jackets')||(o.id==='ss03b'&&k==='why')
 const escGuess=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
 const guesses=r.guesses||{},guessRows=Object.entries(guesses).map(([k,v])=>[o.asks?.[k]||k,'Unmarked guess: '+escGuess(v?.label||o.names?.[v?.choice]||v?.choice||'choice not retained')])
 for(const [k,v] of Object.entries(r.first||{}))if(isLegacyGuess(k)&&!Object.hasOwn(guesses,k))guessRows.push([o.asks?.[k]||k,v==='right'?'Unmarked guess (choice not retained)':'Unmarked guess: '+escGuess(o.names?.[v]||v)])
 const marked=Object.entries(r.first||{}).filter(([k])=>!isLegacyGuess(k)&&!Object.hasOwn(guesses,k))
 const rows=[['Opened',d.opened],['Whole lesson',d.first?(d.first.result==='alone'?'Alone the first time':'With help the first time'):'not finished yet'],...guessRows,...marked.map(([k,v])=>[o.asks?.[k]||k,v==='right'?'right first time':'first tap: '+(o.names?.[v]||v)]),...(o.school||[]).map((_,i)=>['School question '+(i+1)+', his own ticks',ticks(i+1)]),...(o.later?[['Another day',d.day?.date||(lessonDue(o.id)?'ready now':'not yet')]]:[])]
 return `<section class="pLedger p${o.subject==='ar'?'a':'w'}"><h3>${o.title}</h3>${rows.map(([a,b])=>`<div><b>${a}</b><span>${b}</span></div>`).join('')}${o.listen?`<p><b>Listen for</b><br>${o.listen}</p>`:''}</section>`
}
