// Shared by the framed games. The page around the frame puts clubStore, clubExit, clubStart, clubPart and clubSound in front of this.
// clubPart={items:[…], label:'…'} opens only the questions that belong to one lesson, in that order.
const club=(()=>{
 const $=s=>document.querySelector(s),send=(event,more)=>parent.postMessage({event,...more},'*')
 const part=typeof clubPart==='undefined'?null:clubPart
 const still=()=>matchMedia('(prefers-reduced-motion: reduce)').matches
 const wait=ms=>new Promise(ok=>setTimeout(ok,ms))
 let now=null,helped=false,since=0,dots=null,title=''
 const arabic=typeof clubArabic==='object'&&clubArabic!==null?{...clubArabic}:null
 const english=['english-evidence','english-workshop'].includes(typeof clubStart==='undefined'?'':clubStart)
 let readButton=null,choicesButton=null,hintButton=null,practiceMessage=null,readToggle=null,hintsToggle=null,readingSerial=0,englishReading=false;
 const englishIcon=()=>englishReading?'<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor"/></svg>':'<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9v6h4l5 4V5L7 9zM16 9a4 4 0 0 1 0 6M19 5a9 9 0 0 1 0 14"/></svg>'
 const stopRead=()=>{if(arabic||english){readingSerial++;send(english?'english-stop':'arabic-stop');if(practiceMessage)practiceMessage.textContent='';englishReading=false;if(english&&readButton){readButton.setAttribute('aria-pressed','false');readButton.innerHTML=englishIcon()}}}
 const updatePractice=()=>{if(english){if(readButton)readButton.disabled=now===null;return}if(!arabic)return;document.body.classList.toggle('cbHintsOff',!arabic.hints);if(readButton){readButton.hidden=!arabic.read;readButton.disabled=now===null}if(choicesButton)choicesButton.hidden=!arabic.read||!readChoices().length;if(hintButton){hintButton.hidden=!arabic.hints;hintButton.disabled=now===null}for(const [key,b] of [['read',readToggle],['hints',hintsToggle]])if(b){b.textContent=(key==='read'?'Read aloud':'Hints')+': '+(arabic[key]?'On':'Off');b.setAttribute('aria-pressed',String(arabic[key]))}}
 const visible=e=>!!e?.getClientRects().length&&!e.closest('[hidden]');
 const readChoices=()=>Array.from(me.probe?.readChoices||[]).filter(visible).sort((a,b)=>a===b?0:a.compareDocumentPosition(b)&Node.DOCUMENT_POSITION_FOLLOWING?-1:1);
 const choiceText=e=>(e.closest('.mwChoices')?e.getAttribute('aria-label')||e.innerText||e.textContent:e.innerText||e.textContent||'').trim();
 const practiceParts=()=>{const sels=clubStart==='penalty-shootout'?['#prompt','#sentence:not([hidden])']:clubStart==='plural-crafting'?['#promptAr']:clubStart==='spot-the-foul'?['#qPrompt']:['.q','.qa','.refline','.sheet','.wall','.wwWall','.news-quote'];return [...new Set(sels.flatMap(s=>[...document.querySelectorAll(s)]).filter(visible))].map(e=>(e.innerText||e.textContent||'').trim()).filter(Boolean)};
 const sendRead=(mode)=>{if(!arabic.read||now===null)return;const parts=mode==='choices'?readChoices().map(choiceText).filter(Boolean):practiceParts();if(parts.length){practiceMessage.textContent='Starting read aloud…';send('arabic-read',{parts,mode,id:++readingSerial})}else practiceMessage.textContent='No visible '+(mode==='choices'?'choices':'question text')+' to read.'};
 // Read visible text only. Never traverse DATA, option answer flags, why/result,
 // or a hidden stage. Sort the union by DOM order so there is no correct-first hint.
 const enVisible=e=>visible(e)&&getComputedStyle(e).visibility!=='hidden'
 const enChoices=()=>[...new Set([...(me.probe?.right||[]),...(me.probe?.wrong||[])])].filter(e=>enVisible(e)&&!e.disabled).sort((a,b)=>a===b?0:a.compareDocumentPosition(b)&Node.DOCUMENT_POSITION_FOLLOWING?-1:1)
 const enParts=()=>{
  const text=e=>{let t=e.innerText;const blank=e.querySelector('.blank[aria-label="blank to fill"]');if(blank&&enVisible(blank))t=t.replace(blank.innerText,' blank to fill ');return t.trim().replace(/\s+/g,' ')}
  const stem=['#context','#manuscript','#questPinned','#storySelected','#repairInstruction','#repairText','#essayBench .essay-carry','#prompt'].map($).filter(enVisible).map(text).filter(Boolean)
  const opts=enChoices().map((e,i)=>'Option '+(i+1)+'. '+(e.getAttribute('aria-label')||text(e)).trim()).filter(Boolean)
  return [...new Set(stem)].concat(opts)
 }
 const englishRead=()=>{
  if(now===null)return
  if(englishReading){stopRead();return}
  const parts=enParts();if(!parts.length){practiceMessage.textContent='No visible question text to read.';return}
  englishReading=true;readButton.setAttribute('aria-pressed','true');readButton.innerHTML=englishIcon();practiceMessage.textContent='Starting read aloud…'
  send('english-read',{parts,id:++readingSerial})
 }
 const practiceHint=()=>({ 'penalty-shootout':'Read the sentence and identify who does the action, then what happened and who or what receives it.', 'plural-crafting':'Decide whether the word describes one, two or many, then check its job in the sentence.', 'spot-the-foul':'Look carefully at the beginning and ending of each word. Compare the spelling with the rule you learned.',kit:'Break the sentence into roles before choosing any ending.',mine:'Read the sentence as a whole. Ask what the highlighted task is looking for.' }[clubStart]||'Read the question again and look for its clue word.')
 window.addEventListener('message',e=>{if(e.source!==parent)return;const m=e.data;if(english&&m?.event==='english-status'&&m.id===readingSerial&&practiceMessage){practiceMessage.textContent=m.message||'';englishReading=m.active===true;readButton.setAttribute('aria-pressed',String(englishReading));readButton.innerHTML=englishIcon();return}if(!arabic)return;if(m?.event==='arabic-settings'&&m.settings){arabic.read=m.settings.read!==false;arabic.hints=m.settings.hints!==false;updatePractice()}else if(m?.event==='arabic-status'&&m.id===readingSerial&&practiceMessage)practiceMessage.textContent=m.message||''});
 window.addEventListener('pagehide',stopRead)
 if(english)document.addEventListener('visibilitychange',()=>{if(document.hidden)stopRead()})
 const me={
  part,still,wait,send,probe:{},
  arabicHints:()=>!arabic||arabic.hints,
  sound:typeof clubSound==='undefined'?true:clubSound,
  // The questions of this round: those of the lesson, or the ones the game would take.
  pick:(all,usual)=>part?.items?part.items.map(id=>{const x=all.find(x=>x.id===id);if(!x)throw Error('No question '+id);return x}):usual,
  // audio(), tone() and sfx() come from sound.js.
  ...clubSounds(()=>me.sound),
  // A new question is on the screen. o={right:[…],wrong:[…],see:[…]}: the buttons to press for the right answer (in order, if there are more steps),
  // the buttons that are wrong, and what he must see at the same time as the answers (the picture and the question). The test plays the game with it.
  ask(id,o={}){stopRead();now=id;document.body.classList.remove('said');if(scrollY)scrollTo(0,0);helped=false;since=performance.now();me.probe={id:String(id),...o};updatePractice()},
  // English with Arabic words in it, as HTML: every Arabic part keeps its own order, with its commas and quotation marks.
  mixed(t){return String(t??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]).replace(/«?[\u0600-\u06FF](?:[\u0600-\u06FF\s«»]*[\u0600-\u06FF»])?/g,'<bdi lang="ar" dir="rtl">$&</bdi>')},
  // A second or third step of the same question.
  step(o){stopRead();me.probe={...me.probe,...o};updatePractice()},
  help(){helped=true},
  // The first answer to it. The page around the game keeps count for quests and rewards.
  answer(right,o={}){if(now===null)return;stopRead();document.body.classList.add('said');me.probe={id:now,said:true};send('answer',{id:String(now),right:!!right,help:helped,ms:Math.round(performance.now()-since),...o});now=null;updatePractice()},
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
  end(host,o={}){stopRead();
   me.probe={over:true};updatePractice();send('done',{right:o.right??null,total:o.total??null})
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
   bar.innerHTML=(part?'<button type="button" data-cb="back" aria-label="'+(part.examPractice===true?'Back to exam practice':'Back to the lesson')+'">←<span class="cbWide"> '+(part.examPractice===true?'Practice':'Lesson')+'</span></button><span class="cbLabel"></span>':!o.levels?'<span class="cbLabel"></span>':'<button type="button" data-cb="levels"><span class="cbLabel">Level 1</span> <span aria-hidden="true">▾</span></button>')+
    '<div class="cbDots" role="img"></div><span class="cbScore" aria-label="Score">0</span>'+(arabic?'<button type="button" data-cb="ar-read" aria-label="Read aloud" title="Read question">🔊</button><button type="button" data-cb="ar-choices" aria-label="Read choices" title="Read choices">☷</button><button type="button" data-cb="ar-hint" aria-label="Hint">?</button>':o.rules?'<button type="button" data-cb="rules" aria-label="Rules">📖</button>':'')+(english?'<button type="button" data-cb="en-read" aria-label="Read question and choices aloud" title="Read aloud / Stop" aria-pressed="false" disabled>🔊</button>':'')+'<button type="button" data-cb="tools" aria-label="Settings">⚙</button>'
   document.body.prepend(bar);document.body.classList.add('club');dots=bar.querySelector('.cbDots')
   const panel=(k,title,list)=>{
    const d=document.createElement('dialog');d.className='cbPanel';d.innerHTML=`<header><span>${title}</span><button type="button" aria-label="Close">×</button></header><div></div>`
    for(const x of list)if(x)d.lastChild.append(x)
    d.querySelector('header button').onclick=()=>d.close();d.onclick=e=>{if(e.target===d||(k==='levels'&&e.target.closest('.tier-btn')))d.close()}
    document.body.append(d);return d
   }
   const all=s=>s?[].concat(s).flatMap(x=>[...document.querySelectorAll(x)]):[]
   const panels={levels:!part&&o.levels&&panel('levels','Choose a level',all(o.levels)),tools:panel('tools','Settings',[...all(o.tools),$('.cbSound')]),rules:o.rules&&panel('rules',o.rulesTitle||'Rules',all(o.rules))}
   if(arabic){
    readButton=bar.querySelector('[data-cb="ar-read"]');choicesButton=bar.querySelector('[data-cb="ar-choices"]');hintButton=bar.querySelector('[data-cb="ar-hint"]');
    practiceMessage=document.createElement('p');practiceMessage.className='cbPracticeStatus';practiceMessage.setAttribute('role','status');practiceMessage.setAttribute('aria-live','polite');bar.after(practiceMessage);
    for(const key of ['read','hints']){const b=document.createElement('button');b.type='button';b.className='cbPracticeToggle';b.onclick=()=>{arabic[key]=!arabic[key];if(key==='read'&&!arabic.read)stopRead();send('arabic-setting',{key,on:arabic[key]});updatePractice()};panels.tools.lastChild.prepend(b);if(key==='read')readToggle=b;else hintsToggle=b}
    updatePractice();
   }
   if(english){
    readButton=bar.querySelector('[data-cb="en-read"]');readButton.innerHTML=englishIcon()
    practiceMessage=document.createElement('p');practiceMessage.className='cbPracticeStatus cbEnglishStatus';practiceMessage.setAttribute('role','status');practiceMessage.setAttribute('aria-live','polite');bar.after(practiceMessage)
    updatePractice()
   }
   if(part)all(o.levels).forEach(x=>x.classList.add('cbGone'))
   all(o.rules).forEach(x=>{if('open' in x)x.open=true})
   all(o.gone).forEach(x=>x.classList.add('cbGone'))
   bar.onclick=e=>{const k=e.target.closest('[data-cb]')?.dataset.cb;if(k==='back'){stopRead();send('return')}else if(k==='en-read')englishRead();else if(k==='ar-read')sendRead('question');else if(k==='ar-choices')sendRead('choices');else if(k==='ar-hint'){if(arabic.hints&&now!==null){me.help();practiceMessage.textContent=practiceHint()}}else if(k){if(k==='rules')me.help();panels[k].showModal()}}
   const s=$('#soundToggle'),face=()=>{if(s?.matches('.cbSound'))s.textContent=me.sound?'🔊 Sound on':'🔇 Sound off'};face()
   if(s?.matches('.cbSound'))s.onclick=()=>{s.setAttribute('aria-pressed',String(!me.sound));queueMicrotask(face)}
   s?.addEventListener('click',()=>queueMicrotask(()=>{me.sound=s.getAttribute('aria-pressed')==='true';send('sound',{on:me.sound});if(me.sound)me.sfx('right')}))
   document.addEventListener('click',e=>{if(arabic&&readChoices().some(b=>b.contains(e.target)))stopRead();if(e.target.closest('[data-return]')){stopRead();e.preventDefault();part?send('return'):clubExit()}},true)
  }
 }
 return me
})()
