// Shared by the framed games. The page around the frame puts clubStore, clubExit, clubStart, clubPart and clubSound in front of this.
// clubPart={items:[…], label:'…'} opens only the questions that belong to one lesson, in that order.
const club=(()=>{
 const $=s=>document.querySelector(s),send=(event,more)=>parent.postMessage({event,...more},'*')
 const part=typeof clubPart==='undefined'?null:clubPart
 const still=()=>matchMedia('(prefers-reduced-motion: reduce)').matches
 const wait=ms=>new Promise(ok=>setTimeout(ok,ms))
 let now=null,helped=false,since=0,ctx=null,dots=null,title=''
 const me={
  part,still,wait,send,probe:{},
  sound:typeof clubSound==='undefined'?true:clubSound,
  // The questions of this round: those of the lesson, or the ones the game would take.
  pick:(all,usual)=>part?.items?part.items.map(id=>{const x=all.find(x=>x.id===id);if(!x)throw Error('No question '+id);return x}):usual,
  // One audio context for the whole game. Before the first touch the browser keeps it silent, so nothing is queued up for later.
  audio(on=me.sound){
   if(!on||navigator.userActivation?.hasBeenActive===false)return null
   try{ctx??=new AudioContext();if(ctx.state==='suspended')ctx.resume().catch(()=>{});return ctx}catch{return null}
  },
  tone(freq,at=0,len=.12,type='triangle',vol=.07,to){
   const c=me.audio();if(!c)return
   const t=c.currentTime+at,o=c.createOscillator(),g=c.createGain()
   o.type=type;o.frequency.setValueAtTime(freq,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+len)
   g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(vol,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+len)
   o.connect(g).connect(c.destination);o.start(t);o.stop(t+len+.03)
  },
  sfx(name){
   const n=me.tone
   ;({right(){n(523,0);n(659,.09);n(784,.18,.22)},wrong(){n(210,0,.16,'triangle',.07,130)},tap(){n(420,0,.05,'square',.025)},
    kick(){n(170,0,.13,'triangle',.13,50)},dig(){n(130,0,.09,'square',.06,70);n(95,.1,.1,'square',.06,55)},craft(){n(330,0,.06,'square',.04);n(440,.07,.06,'square',.04);n(880,.15,.2)},
    whistle(){n(2150,0,.14,'sine',.035,2450);n(2450,.16,.2,'sine',.035,2100)},glitch(){n(700,0,.05,'sawtooth',.03,200);n(300,.06,.07,'sawtooth',.03,900)},
    power(){n(180,0,.35,'sine',.07,520)},win(){[523,659,784,1047].forEach((f,i)=>n(f,i*.12,i===3?.4:.16))}}[name]||(()=>{}))()
  },
   // A new question is on the screen. o={right:[…],wrong:[…],see:[…]}: the buttons to press for the right answer (in order, if there are more steps),
  // the buttons that are wrong, and what he must see at the same time as the answers (the picture and the question). The test plays the game with it.
  ask(id,o={}){now=id;if(scrollY)scrollTo(0,0);helped=false;since=performance.now();me.probe={id:String(id),...o}},
  // A second or third step of the same question.
  step(o){me.probe={...me.probe,...o}},
  help(){helped=true},
  // The first answer to it. The page around the game keeps count for quests and rewards.
  answer(right,o={}){if(now===null)return;me.probe={id:now,said:true};send('answer',{id:String(now),right:!!right,help:helped,ms:Math.round(performance.now()-since),...o});now=null},
  // The button that leads to the next question. It stays at the bottom of the screen, and why (the explanation) moves into view.
  ready(button,why){
   button.classList.add('cbNext');me.probe={...me.probe,next:button,why}
   requestAnimationFrame(()=>{const v=why?.getBoundingClientRect();if(v&&v.bottom>innerHeight-74)scrollBy({top:Math.min(v.bottom-innerHeight+80,v.top-54),behavior:still()?'auto':'smooth'})})
  },
  // A ball, or another small thing, flies from one word to another, so that he sees where the action lands.
  async fly(from,to,what='⚽',ms=620){
   if(!from||!to)return
   const a=from.getBoundingClientRect(),b=to.getBoundingClientRect(),x=r=>r.left+r.width/2-16,y=r=>r.top+r.height/2-18
   if(!still()){
    const el=document.createElement('div');el.className='cbFly';el.innerHTML=what;el.setAttribute('aria-hidden','true');document.body.append(el)
    const lift=Math.max(50,Math.abs(x(a)-x(b))*.35)
    await el.animate([{transform:`translate(${x(a)}px,${y(a)}px)`},{transform:`translate(${(x(a)+x(b))/2}px,${Math.max(50,Math.min(y(a),y(b))-lift)}px) rotate(180deg)`,offset:.5},{transform:`translate(${x(b)}px,${y(b)}px) rotate(360deg)`}],{duration:ms,easing:'ease-in-out'}).finished
    el.remove()
   }
   to.classList.remove('cbLand');void to.offsetWidth;to.classList.add('cbLand')
  },
  // The end of a round. In a lesson the way on is the school question.
  end(host,o={}){
   me.probe={over:true};send('done',{right:o.right??null,total:o.total??null})
   requestAnimationFrame(()=>scrollTo(0,Math.max(0,host.getBoundingClientRect().top+scrollY-56)))
   if(!part)return
   host.querySelector('.cbSchool')?.remove()
   const b=document.createElement('button');b.type='button';b.className='cbSchool';b.textContent=part.after||'Now the school question';b.onclick=()=>send('school')
   host.prepend(b)
  },
  // level, n and total are numbers; marks is one of 'yes', 'no' or null for every question.
  status({level,n,total,score,marks=[]}){
   if(!dots)return
   $('#clubBar .cbLabel').textContent=part?part.label||'Practice':title||'Level '+level
   dots.innerHTML=Array.from({length:total},(_,i)=>`<i class="${marks[i]||''} ${i===n?'now':''}"></i>`).join('');dots.setAttribute('aria-label',`Question ${Math.min(n+1,total)} of ${total}`)
   $('#clubBar .cbScore').textContent=score
  },
  // o.name: the title, for a game without levels. o.gone: what the bar replaces. o.levels: the game's own level buttons. o.tools: its own switches. o.rules: its own rule cards.
  bar(o){
   const bar=document.createElement('div');bar.id='clubBar';title=o.name||''
   if(!$('#soundToggle'))document.body.insertAdjacentHTML('beforeend',`<button type="button" id="soundToggle" class="cbSound" aria-pressed="${me.sound}"></button>`)
   bar.innerHTML=(part?'<button type="button" data-cb="back" aria-label="Back to the lesson">←<span class="cbWide"> Lesson</span></button><span class="cbLabel"></span>':!o.levels?'<span class="cbLabel"></span>':'<button type="button" data-cb="levels"><span class="cbLabel">Level 1</span> <span aria-hidden="true">▾</span></button>')+
    '<div class="cbDots" role="img"></div><span class="cbScore" aria-label="Score">0</span>'+(o.rules?'<button type="button" data-cb="rules" aria-label="Rules">📖</button>':'')+'<button type="button" data-cb="tools" aria-label="Settings">⚙</button>'
   document.body.prepend(bar);document.body.classList.add('club');dots=bar.querySelector('.cbDots')
   const panel=(k,title,list)=>{
    const d=document.createElement('dialog');d.className='cbPanel';d.innerHTML=`<header><span>${title}</span><button type="button" aria-label="Close">×</button></header><div></div>`
    for(const x of list)if(x)d.lastChild.append(x)
    d.querySelector('header button').onclick=()=>d.close();d.onclick=e=>{if(e.target===d||(k==='levels'&&e.target.closest('.tier-btn')))d.close()}
    document.body.append(d);return d
   }
   const all=s=>s?[].concat(s).flatMap(x=>[...document.querySelectorAll(x)]):[]
   const panels={levels:!part&&o.levels&&panel('levels','Choose a level',all(o.levels)),tools:panel('tools','Settings',[...all(o.tools),$('.cbSound')]),rules:o.rules&&panel('rules',o.rulesTitle||'Rules',all(o.rules))}
   if(part)all(o.levels).forEach(x=>x.classList.add('cbGone'))
   all(o.rules).forEach(x=>{if('open' in x)x.open=true})
   all(o.gone).forEach(x=>x.classList.add('cbGone'))
   bar.onclick=e=>{const k=e.target.closest('[data-cb]')?.dataset.cb;if(k==='back')send('return');else if(k){if(k==='rules')me.help();panels[k].showModal()}}
   const s=$('#soundToggle'),face=()=>{if(s?.matches('.cbSound'))s.textContent=me.sound?'🔊 Sound on':'🔇 Sound off'};face()
   if(s?.matches('.cbSound'))s.onclick=()=>{s.setAttribute('aria-pressed',String(!me.sound));queueMicrotask(face)}
   s?.addEventListener('click',()=>queueMicrotask(()=>{me.sound=s.getAttribute('aria-pressed')==='true';send('sound',{on:me.sound})}))
   document.addEventListener('click',e=>{if(e.target.closest('[data-return]')){e.preventDefault();part?send('return'):clubExit()}},true)
  }
 }
 return me
})()
