// The pair lesson: "Who gets the thanks?" Three screens, a door into Kit Room, the school question, and another day.
// The plan it follows is handoff/review/final-storyboards.md, Lesson 1.
const pairData=()=>{const s=courseShelf();s.pilots??={};return s.pilots.pair??={at:'hear',run:{},school:{}}}
const pairDue=()=>{const d=pairData();return !!d.finished&&d.finished<today()&&!d.day?.date}
const pairLabel=()=>{const d=pairData();return pairDue()?'New challenge':d.at==='menu'?'Play again':/^q/.test(d.at)?'School question':d.at!=='hear'||d.run.pick?'Continue':'Start'}
const pairKeep=change=>{change(pairData());saveClub()}
// Which lesson is on the screen. The weather lesson (sky.js) uses the same clock, screens and strips.
const pairMe={k:'a',title:'Who gets the thanks?',subject:'ar',data:pairData,foot:()=>revBtn('Kit Room','pairRoom()','link tiny')+revBtn('Play the lesson again','pairRestart()','link tiny')}
let pairNow=pairMe
// Explanation rewards follow real forward lesson transitions, never screen
// numbers in a deep link. Only a primary Next click arms a transition.
// The trail is stored with the per-pack lesson, the award flags with its
// owner's bank; the caller's ordinary save commits both and the coins.
const lessonReward=(()=>{
 let s=null
 const owner=()=>s&&s.owner===shelf()&&s.data===pairNow.data()&&s.pack===openPack.id
 const current=(id,d)=>owner()&&s.id===id&&s.data===d
 const begin=(id,d,first,at,explicit,steps)=>{
  const old=d.rewardTrail,normal=!explicit||explicit===first||explicit==='again'
  s={id,data:d,owner:shelf(),pack:openPack.id,steps:steps||3,n:0,initial:true,ready:false,active:false,notice:0,halfNotice:0}
  // Old completed explanations are not paid retroactively. A pre-feature
  // partial needs to begin at the first screen, not jump directly to the end.
  if(clubBank.lessonAwardState(id).finish||((d.first||d.finished)&&!old))return
  // A new, ineligible direct jump may set the old progress record later;
  // keep a zero trail so a subsequent genuine start can still earn once.
  if(!old)d.rewardTrail={at:first,done:0}
  if(!normal)return
  if(at===first)d.rewardTrail={at:first,done:0}
  else if(!old||old.at!==at||d.at!==at||!Number.isInteger(old.done)||old.done<0||old.done>s.steps)return
  s.active=true
 }
 const pay=(d,finish=false)=>{
  const t=d.rewardTrail,half=Math.ceil(s.steps/2)
  if(t.done>=half)s.halfNotice+=clubBank.lessonAward(s.id,'half')
  if(finish){s.notice=clubBank.lessonAward(s.id,'finish');s.active=false}
 }
 const advance=(id,d,at,finish=false)=>{
  if(!current(id,d))return
  if(s.initial){s.initial=false;return}
  if(!s.active)return
  const t=d.rewardTrail
  if(!s.ready||!t||t.at!==d.at||s.n<1||s.n>s.steps||s.n>t.done+1){s.active=false;return}
  s.ready=false
  if(finish&&(s.n!==s.steps||t.done<s.steps-1)){s.active=false;return}
  t.done=Math.max(t.done,s.n);t.at=finish?'done':at
  pay(d,finish);s.n=0
 }
 return {
  begin,
  transition:(id,d,at)=>advance(id,d,at,false),
  finish:(id,d)=>advance(id,d,'done',true),
  disarm(){if(owner())s.ready=false},
  arm(){if(owner()&&s.active)s.ready=true},
  screen(n){if(owner()&&s.active){s.n=n;if(n<1||n>s.steps||n>s.data.rewardTrail.done+1)s.active=false}},
  panel(){
   if(!owner())return ''
   if(s.notice)return '<div class="pkReward pkRewardWin" role="status"><span aria-hidden="true">●</span> Lesson complete! <strong>+'+s.notice+' coins</strong> · Clubhouse: '+clubBank.coins+'</div>'
   if(!s.active||!s.n)return ''
   const a=clubBank.lessonAwardState(s.id)
   if(a.finish)return ''
   return '<div class="pkReward'+(s.halfNotice?' pkRewardWin':'')+'" role="status"><span aria-hidden="true">●</span> '+(a.half?(s.halfNotice?'<strong>+'+s.halfNotice+' earned</strong> · ':'<strong>Halfway earned</strong> · '):'Halfway <strong>+'+clubBank.lessonRewardAmount('half')+'</strong> · ')+'Finish <strong>+'+clubBank.lessonRewardAmount('finish')+' coins</strong></div>'
  }
 }
})()

const pairStill=()=>matchMedia('(prefers-reduced-motion: reduce)').matches

// ---------- One clock. The voice moves the pictures, and only one thing plays at a time.
// A new tape replaces the old one, and whatever waited for the old one never runs.
let pairTape=null,pairTick=0,pairRate=1,pairNoSound=false,pairBeat=null
function pairPlay(name,o={}){
 cancelAnimationFrame(pairTick);pairTape?.moves.forEach(m=>m.cancel());stopVoice();$('#pairCarry')?.remove()
 const [lang,key]=(name||'').split('-')
 if(lang==='en')pairSay(pilotEn[key]);else if(o.say!==undefined)pairSay(o.say)
 return new Promise(ok=>{
  pairTape={name,key,lang,ok,lead:0,tail:0,from:0,cues:[],...o,moves:[],home:document.querySelector('.pair')}
  pairRoll()
 })
}
const pairWait=(ms,o={})=>pairPlay(null,{tail:ms,...o})
// A move ends where the picture is put by a cue at the same moment.
function pairRoll(){
 const t=pairTape
 t.before?.()
 t.moves.forEach(m=>m.cancel())
 t.moves=(t.move?.()||[]).map(([el,frames,start,end])=>{
  const m=el.animate(frames,{delay:start,duration:Math.max(1,end-start),fill:'backwards',easing:'cubic-bezier(.4,0,.3,1)'});m.pause();return m})
 // A line that has no recording yet runs in silence, for about as long as it takes to say.
 t.mute=!!t.name&&!tracks['mid-'+t.lang+'-pilot-'+t.key]
 t.length=name=>t.to?t.to-t.from:pairTimes[name]||(t.mute?500+65*((t.lang==='en'?pilotEn:pilotAr)[t.key]||'').length:0)
 t.voice=t.name?t.length(t.name):0
 if(t.least)t.tail=Math.max(t.tail,t.least-t.lead-t.voice)   // The picture may need longer than the words.
 t.at=0;t.next=0;t.speaking=false;t.over=false;t.last=performance.now()
 pairTick=requestAnimationFrame(pairStep)
}
function pairStep(now){
 const t=pairTape
 if(!t)return
 if(!t.home?.isConnected){pairTape=null;return}
 let at=t.at+Math.min(now-t.last,60)*pairRate
 t.last=now
 const end=t.lead+t.voice
 if(t.name&&!t.over){
  if(!t.speaking&&at>=t.lead){at=t.lead;t.speaking=true;pairSpeak(t)}
  if(t.speaking&&!pairNoSound&&!t.mute){
   if(activeVoice!==t.label){pairHold(t);return}
   const heard=t.lead+Math.max(0,playerAudio.currentTime*1000-t.from)
   if(t.to&&playerAudio.currentTime*1000>=t.to){stopVoice();t.over=true}
   else at=Math.abs(heard-at)>140?Math.max(t.at,heard):Math.max(t.at,at+(heard-at)*.15)
   at=Math.min(at,end)
  }else if(at>=end)t.over=true
 }
 if(t.over)at=Math.max(at,end)
 t.at=at
 t.moves.forEach(m=>{m.currentTime=at})
 while(t.next<t.cues.length&&t.cues[t.next][0]<=at)t.cues[t.next++][1]()
 if((t.over||!t.name)&&at>=end+t.tail){
  while(t.next<t.cues.length)t.cues[t.next++][1]()
  t.after?.()
  t.moves.forEach(m=>m.cancel())
  pairTape=null;t.ok()
  return
 }
 pairTick=requestAnimationFrame(pairStep)
}
function pairSpeak(t){
 if(pairNoSound||t.mute)return
 activeVoice=t.label={key:t.name,btn:document.createElement('button'),label:''}
 playerAudio.src='data:audio/mpeg;base64,'+tracks['mid-'+t.lang+'-pilot-'+t.key].audio
 playerAudio.preservesPitch=true;playerAudio.playbackRate=pairRate
 if(t.from)playerAudio.currentTime=t.from/1000
 playerAudio.play()?.catch(()=>{if(pairTape!==t||activeVoice!==t.label)return;if(t.asked)pairNoSound=true;pairHold(t)})
}
// The sound was refused, or a call or another app stopped it. The sentence waits for him, then starts again from its beginning.
// Refused a second time: the words are on the screen, so the lesson goes on without sound.
function pairHold(t){
 cancelAnimationFrame(pairTick)
 if(pairTape!==t)return
 stopVoice()
 if(pairNoSound){pairRoll();return}
 if($('#pairCarry'))return
 const b=document.createElement('button')
 b.id='pairCarry';b.className='pill primary';b.innerHTML=icon('next',20)+' Carry on'
 b.onclick=()=>{b.remove();t.asked=true;pairRoll()}
 t.home.append(b)
}
playerAudio.addEventListener('ended',()=>{if(pairTape?.speaking)pairTape.over=true})
playerAudio.addEventListener('pause',()=>{const t=pairTape;if(t?.speaking&&!t.mute&&!t.over&&!playerAudio.ended&&playerAudio.paused&&!pairNoSound)pairHold(t)})
document.addEventListener('visibilitychange',()=>{const t=pairTape;if(document.hidden&&t&&t.name&&!t.mute)pairHold(t)})
function pairDo(beat){pairBeat=beat;return beat()}
function pairAgain(){pairBeat?.()}
function pairSlower(){
 pairRate=pairRate<1?1:.7
 if(pairRate<1){pairNow.data().run.slower=true;saveClub()}
 $('#pairSlow').setAttribute('aria-pressed',String(pairRate<1))
 pairAgain()
}
function pairStop(){
 cancelAnimationFrame(pairTick);pairTick=0
 pairTape?.moves?.forEach(m=>{try{m.cancel()}catch{}})
 pairTape=null;pairBeat=null
 $('#pairCarry')?.remove()
}

// ---------- Small helpers
const pairAll=(s,el=document)=>[...el.querySelectorAll('.pair '+s)]
const pairOne=s=>document.querySelector('.pair '+s)
const pairSay=text=>{const p=pairOne('.pkSay');if(p)p.innerHTML=text}
const pairSeen={}
// Buttons change places every time.
function pairMix(name,list){
 let out,tag
 do{out=[...list];for(let i=out.length-1;i;i--){const j=Math.floor(Math.random()*(i+1));[out[i],out[j]]=[out[j],out[i]]}tag=out.join()}while(tag===pairSeen[name]&&list.length>1)
 pairSeen[name]=tag
 return out
}
const pairPic=name=>pairKit.box(...pairKit.parts[name],'aria-hidden="true"')
const pairTurtle='<svg viewBox="0 0 32 24" width="29" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 17Q6 5 15 5 23 5 24 17ZM12 6 10 17M18 6 20 17M7 11H23M24 14Q30 13 30 9 28 6 25 9M8 17V21M21 17V21"/></svg>'
const pairLoop='<svg viewBox="0 0 24 24" width="23" height="23" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12A8 8 0 1 1 17.500 6.200M18 2V7H13"/></svg>'
function pairScreen(n,stage,work,kind=''){
 lessonReward.screen(n)
 revMain('pilot',`<section class="pair ${kind} L-${pairNow.k}"><header class="pkTop">${revBtn(icon('back',17)+' Learn Mode','home()','link')}
 ${n?`<span class="pkSteps" role="img" aria-label="Screen ${n} of ${pairNow.steps||3}">${Array.from({length:pairNow.steps||3},(_,i)=>i+1).map(i=>'<i class="'+(i<=n?'on':'')+'"></i>').join('')}</span>`:'<span></span>'}
 <span class="pkTools"><button aria-label="Again" title="Again" onclick="pairAgain()">${pairLoop}</button><button id="pairSlow" aria-label="Slower" title="Slower" aria-pressed="${pairRate<1}" onclick="pairSlower()">${pairTurtle}</button></span></header>
 <h1 class="pkHide" tabindex="-1">${pairNow.title}</h1>${stage}<div class="pkWork">${lessonReward.panel()}${work}</div></section>`,pairNow.subject)
 pairOne('h1').focus({preventScroll:true})
}
const pairBasics='<div class="pkLines"></div><p class="pkSay" role="status"></p><div class="pkDo"></div>'
// One big button for the next step, and sometimes a small one.
function pairNext(label,go,small,goSmall){
 lessonReward.disarm()
 const box=pairOne('.pkDo')
 box.innerHTML=(label?`<button class="pill primary pkGo">${label}</button>`:'')+(small?`<button class="pill tiny pkMore">${small}</button>`:'')
 if(label)pairOne('.pkGo').onclick=e=>{lessonReward.arm();go?.(e)}
 if(small){const b=pairOne('.pkMore'),support=pairNow.k==='a'&&/^(q[123]|day)$/.test(pairData().at)&&/I am stuck|I need my first lines/i.test(small);if(support){b.classList.add('apPairHelp');b.hidden=!arabicPractice.settings().hints;b.onclick=()=>{if(arabicPractice.settings().hints)goSmall()}}else b.onclick=goSmall}
}
// The stage is 560 by 300. Every piece is its own picture, placed by its middle, so it can slide.
function pairPiece(id,body,[x,y,w,h],{tap,shown=true,also=''}={}){
 const at=`left:${(x-w/2)/5.6}%;top:${y/3}%;width:${w/5.6}%;height:${h/3}%`
 return tap?`<button class="pkPiece" id="${id}" data-x="${x}" data-w="${w}" aria-label="${tap}" style="${at}" ${also}>${body}</button>`
  :`<div class="pkPiece" id="${id}" data-x="${x}" data-w="${w}" style="${at}${shown?'':';opacity:0'}" ${also}>${body}</div>`
}
const pairShift=(el,x)=>`translateX(${((x-el.dataset.x)/el.dataset.w*100).toFixed(2)}%)`
const pairPut=(id,x)=>{const el=$('#'+id);el.style.transform=pairShift(el,x);el.dataset.now=x}
const pairSlide=(id,from,to,start,end)=>{const el=$('#'+id),a=pairShift(el,from),b=pairShift(el,to);return pairStill()?[el,[{transform:a},{transform:a,offset:.999},{transform:b}],start,end]:[el,[{transform:a},{transform:b}],start,end]}
const pairShow=(id,on=1)=>{$('#'+id).style.opacity=on?1:0}
const pairFull=(body,view='0 0 560 300')=>`<div class="pkPiece pkBack">${pairKit.box(view,body,'aria-hidden="true"')}</div>`
const pairSpot=(id,x,red,rx,label)=>pairPiece(id,pairKit.box(`0 0 ${rx*2+10} 64`,`<ellipse cx="${rx+5}" cy="20" rx="${rx}" ry="17" fill="${red?'#d7263d':'#ffffff'}" stroke="${red?'#8f1424':'#1e5bb8'}" stroke-width="4.5"/><rect x="${rx+5-Math.min(rx,label.length*6+12)}" y="32" width="${2*Math.min(rx,label.length*6+12)}" height="31" rx="11" fill="#182f4e" stroke="none"/><text x="${rx+5}" y="54" text-anchor="middle" stroke="none" fill="#fff" font-family="Fredoka,system-ui,sans-serif" font-weight="600" font-size="21">${label}</text>`),[x,234,rx*2+10,64],{shown:false})

// ---------- Screen 1. The noisy announcement
const pairScreens={}
const pairArrow=who=>pairKit.small(who==='players')
pairScreens.hear=()=>{
 pairScreen(1,`<div class="pkStage pkLow">${pairFull(pairKit.pitch,'0 0 560 230')}<div class="pkSpeaker">${pairPic('speaker')}</div></div>`,
 `<div class="pkLine pkBig pkNoisy" lang="ar" dir="rtl"><span><b>شَكَرَ</b><i>${pairPic('card')}</i></span><span><b class="pkHole"><u></u></b><i class="pkWhat">?</i></span><span><b>اللَّاعِبَيْنِ.</b><i>${pairPic('players')}</i></span></div>
 <p class="pkSay" role="status"></p><div class="pkPicks">${pairMix('hear',['players','coach']).map(w=>`<button data-who="${w}">${pairArrow(w)}</button>`).join('')}</div><div class="pkDo"></div>`,'pkHear')
 const cover=pairOne('.pkHole u')
 pairAll('.pkPicks button').forEach(b=>b.onclick=()=>{
  pairKeep(d=>{d.run.pick=b.dataset.who;d.opened??=today()})
  pairAll('.pkPicks button').forEach(x=>x.classList.toggle('pkMine',x===b))
  pairNext('See how '+icon('next',19),()=>pairTo('turn'))
  pairDo(()=>pairPlay('en-pairSee'))
 })
 pairDo(async()=>{
  await pairPlay('ar-pairNoisy',{lead:350,tail:250,say:'Listen to the announcement.',
   move:()=>pairStill()?[]:[[cover,[{transform:'translateX(-104%)'},{transform:'none'}],1150,1500]]})
  await pairPlay('en-pairWho')
 })
}
function pairTo(at){pairKeep(d=>{if(at==='door')lessonReward.finish('pair',d);else lessonReward.transition('pair',d,at);d.at=at});pairScreens[at]()}

// ---------- Screen 2. Turn the thanks round
const pairLines={
 give:{pre:'شَكَرَ اللَّاعِبَ',end:'انِ',post:' الْمُدَرِّبَ.',en:'<b class="did">They</b> thanked the coach.'},
 get:{pre:'شَكَرَ الْمُدَرِّبُ اللَّاعِبَ',end:'يْنِ',post:'.',en:'The coach thanked <b class="got">them</b>.'},
 arrive:{pre:'وَصَلَ الْكِتَابَ',end:'انِ',post:' إِلَى الْمَدْرَسَةِ.',en:'The two books arrived at school.',help:'<b class="did">They</b> arrived.'},
 buy:{pre:'اِشْتَرَيْتُ الْكِتَابَ',end:'يْنِ',post:'.',en:'I bought the two books.',help:'I bought <b class="got">them</b>.'},
 pensCame:{pre:'وَصَلَ الْقَلَمَ',end:'انِ',post:'.',help:'<b class="did">They</b> arrived.'},
 pensSeen:{pre:'رَأَيْتُ الْقَلَمَ',end:'يْنِ',post:'.',help:'I saw <b class="got">them</b>.'},
 fell:{pre:'سَقَطَتِ الْكَأْسَ',end:'انِ',post:'.'},
 caught:{pre:'أَمْسَكْتُ الْكَأْسَ',end:'يْنِ',post:'.'}
}
const pairJob=k=>pairLines[k].end==='انِ'?'did':'got'
// \u200d keeps the letters joined although the ending has its own colour.
function pairLine(k,state='on'){
 const l=pairLines[k],word=l.pre.split(' ').at(-1)
 return l.pre.slice(0,-word.length)+`<span class="pkWord">${word}\u200d<span class="pkEnd ${pairJob(k)} ${state}">\u200d${l.end}</span></span>`+l.post
}
pairScreens.turn=()=>{
 const {pick}=pairData().run,P=145,C=415,plates={Players:['did it · gave thanks','done to them · got thanks'],Coach:['did it · gave thanks','done to him · got thanks']}
 const pair=(id,look,shown)=>pairPiece(id,pairPic(look),[P,82,226,165],{shown})
 const spots=(who,x)=>[0,1].map(i=>pairSpot('spot'+who+(i?'White':'Red'),x,!i,128,plates[who][i])).join('')
 const coach=(id,c,t)=>pairPiece(id,pairKit.box('0 0 180 178',pairKit.person(98,68,2,false,c,t),'aria-hidden="true"'),[C,80,170,168],{shown:false})
 pairScreen(2,`<div class="pkStage">${pairFull(pairKit.pitch)}${spots('Players',P)}${spots('Coach',C)}
 ${pairPiece('one',pairPic('player'),[P-54,82,123,165])}${pairPiece('mate',pairPic('mate'),[P+54,82,123,165],{shown:false})}${pair('red','playersRed',false)}${pair('blue','playersBlue',false)}
 ${coach('coach')}${coach('coachRed','#d7263d','#8f1424')}${coach('coachBlue','#ffffff','#1e5bb8')}
 ${pairPiece('shout',pairPic('speaker'),[280,4,74,56],{shown:false})}
 ${pairPiece('card',pairPic('card'),[P,18,140,78],{shown:false})}</div>`,pairBasics)
 const looks={before:['one','mate','coach'],give:['red','coachBlue','spotPlayersRed','spotCoachWhite'],get:['blue','coachRed','spotPlayersWhite','spotCoachRed']}
 const jobs=now=>{for(const id of new Set(Object.values(looks).flat()))pairShow(id,looks[now].includes(id))}
 const row=k=>`<div class="pkRow" data-k="${k}"><div class="pkMini ${pick===(k==='give'?'players':'coach')?'pkMine':''}">${pairArrow(k==='give'?'players':'coach')}</div><div><div class="pkLine" lang="ar" dir="rtl">${pairLine(k,'')}</div><p class="pkEn">${pairLines[k].en}</p></div></div>`
 const line=k=>{if(!pairOne(`[data-k=${k}]`))pairOne('.pkLines').insertAdjacentHTML('beforeend',row(k));return pairOne(`[data-k=${k}]`)}
 // The card lands first. Only the ending is still to come, at least half a second later.
 const thanks=k=>{
  const give=k==='give',from=give?P:C,to=give?C:P,[clip,lead,ends]=give?['ar-pairPlayers',700,1140]:['ar-thank',450,2320]
  const land=lead+(give?250:1250),r=line(k),end=r.querySelector('.pkEnd'),start=pairData().run.turned?(give?'get':'give'):give?'before':'give'
  return pairPlay(clip,{lead,tail:500,say:give?'':'The announcement again.',
   before:()=>{jobs(start);end.classList.remove('on');r.querySelector('.pkEn').classList.remove('on');pairPut('card',from);pairShow('card',!pairStill());pairShow('shout',!give)},
   move:()=>pairStill()?[]:[pairSlide('card',from,to,120,land)],
   cues:[[land,()=>{pairPut('card',to);pairShow('card');jobs(k)}],[lead+ends,()=>end.classList.add('on')],[lead+ends+250,()=>r.querySelector('.pkEn').classList.add('on')]]})
 }
 const turn=k=>pairDo(async()=>{
  pairKeep(d=>{d.run.turns=(d.run.turns||0)+1})
  await thanks(k);pairKeep(d=>{d.run.turned=true})
 })
 const side=()=>pairOne('.pkStage').dataset.side
 const first=()=>pairDo(async()=>{
  pairOne('.pkDo').innerHTML='';line('give');jobs('before');pairShow('card',0);pairShow('shout',0)
  await pairPlay('en-pairFirst');await thanks('give')
  pairOne('.pkStage').dataset.side='give'
  pairNext('Turn it round',second)
 })
 const second=()=>pairDo(async()=>{
  pairOne('.pkDo').innerHTML='';line('get').querySelectorAll('.on').forEach(e=>e.classList.remove('on'));jobs('give');pairShow('shout',0)
  await pairPlay('en-pairThen');await thanks('get')
  pairKeep(d=>{d.run.turned=true;d.run.turns=(d.run.turns||0)+1});pairOne('.pkStage').dataset.side='get'
  await pairWait(500);ask()
 })
 const ask=()=>{
  pairOne('.pkLines').classList.add('pkAsk')
  const part=[['the beginning','اللَّا','اللَّا'],['the middle','عِبَ\u200d','عِبَ\u200d'],['the end','\u200dانِ','\u200dيْنِ']]
  pairOne('.pkDo').innerHTML=`<div class="pkParts" dir="rtl">${part.map(([en,,b],i)=>`<button data-i="${i}"><span lang="ar">${b}</span><small dir="ltr">${en}</small></button>`).join('')}</div><button class="pill tiny pkMore">Turn it round</button>`
  const again=()=>{const k=side()==='give'?'get':'give';pairOne('.pkStage').dataset.side=k;turn(k)}
  pairOne('.pkMore').onclick=again
  pairAll('.pkParts button').forEach(b=>b.onclick=()=>{
   const i=+b.dataset.i
   pairKeep(d=>{d.run.part??=part[i][0]})
   b.disabled=true
   b.innerHTML=`<span lang="ar">${part[i][1]} <i>${i<2?'=':'←'}</i> ${part[i][2]}</span><small dir="ltr">${i<2?'the same in both':'it changed'}</small>`
   if(i<2)return
   b.classList.add('pkRight')
   pairAll('.pkParts button').forEach(x=>{x.disabled=true})
   pairOne('.pkLines').classList.remove('pkAsk')
   pairDo(async()=>{
    await pairPlay('en-pairSame')
    pairSay('<b>Say why.</b>')
    await pairWait(pairOne('.pkGo')?0:3000)
    pairNext('Build the ending '+icon('next',19),()=>pairTo('build'),'Turn it round',again)
   })
  })
  pairDo(()=>pairPlay('en-pairPart'))
 }
 pairKeep(d=>{delete d.run.turned})
 pairSay('One player. Who is missing?')
 pairNext('Bring on his teammate',()=>pairDo(async()=>{
  pairOne('.pkDo').innerHTML=''
  const lines=pairOne('.pkLines'),words=w=>{lines.innerHTML=w?`<div class="pkLine pkBig" lang="ar" dir="rtl">${w}</div>`:''}
  await pairPlay('ar-dual',{lead:300,tail:700,say:'',before:()=>{words('');pairShow('mate',0);pairPut('mate',P+54);if($('#pairTwo'))$('#pairTwo').remove()},
   move:()=>pairStill()?[]:[pairSlide('mate',620,P+54,900,1800)],
   cues:[[650,()=>words('لَاعِبٌ')],[900,()=>pairShow('mate')],[2050,()=>words('لَاعِبَ\u200d<span class="pkEnd both on">\u200dانِ</span>')],[3600,()=>pairOne('.pkStage').insertAdjacentHTML('beforeend','<span id="pairTwo" class="pkTag"><span>exactly two ·</span> <span lang="ar" dir="rtl">الْمُثَنَّى</span></span>')]]})
  lines.innerHTML='';$('#pairTwo').remove()
  first()
 }))
 pairBeat=null
}

// ---------- Screen 3. Build the ending
// Where everything stands, before mirroring. Books land beside the school. "Me" goes to the books.
const pairScenes={
 arrive:{red:290,white:95,home:290,wrong:95,start:-110,voice:'en-pairArrive',ask:['books','school'],right:'books',clip:'books',ends:1560,job:'ar-pairDoer',word:'فَاعِلٌ',oops:'en-pairRed'},
 buy:{red:180,white:410,home:410,wrong:118,start:-60,me:240,voice:'en-pairBuy',ask:['me','books'],right:'me',clip:'bought',ends:1600,job:'ar-pairDone',word:'مَفْعُولٌ بِهِ',oops:'en-pairWhite'}
}
function pairSet(k,flip){
 const c=pairScenes[k],X=x=>flip?560-x:x,arrive=k==='arrive'
 const html=`${pairFull(pairKit.yard)}${pairSpot('spotRed',X(c.red),true,arrive?92:112,'did it')}${pairSpot('spotWhite',X(c.white),false,arrive?88:98,'done to them')}
 ${arrive?pairPiece('school',pairPic('school'),[X(476),50,164,193],{tap:'The school'}):pairPiece('me',pairPic('me'),[X(c.me),122,92,114],{tap:'Me'})}
 ${pairPiece('books',pairPic('books'),[X(c.home),126,arrive?196:166,arrive?117:99],{tap:'The two books'})}`
 const actor=arrive?'books':'me',place=X(arrive?c.home:c.me),from=X(c.start)
 return {html,c,X,actor,place,from,
  go:(a,b)=>[pairSlide(actor,from,place,a,b)],
  light:(on=true)=>{pairShow('spotRed',on);pairShow('spotWhite',on)},
  hold:on=>c.ask.forEach(id=>{$('#'+id).disabled=on})}
}
const pairMarked=(state={})=>pairKeep(d=>{Object.assign(d.run,{wrong:true},state)})
// Letters go into the gap by tapping. `lit` shows the right ones after the same step went wrong twice.
function pairBuilder(k,{line,tiles,full,joke}){
 const l=pairLines[k],goal=l.end[0]
 let got=[],lit=false,locked=true,slips=0
 const word=l.pre.split(' ').at(-1),head=l.pre.slice(0,-word.length)
 const draw=()=>{
  const [a,b]=got,good=got.length===2&&b==='ن'&&a!=='ن'
  const gap=!a?'ـ<i></i><i></i>':!b?`\u200d<b>\u200d${a}${a==='ي'?'\u200d':''}</b><i></i>`:`\u200d<b>\u200d${good?(a==='ا'?'انِ':'يْنِ'):a+b}</b>`
  line.innerHTML=head+`<span class="pkWord">${word}<span class="pkGap">${gap}</span></span>`+l.post
  tiles().forEach(t=>{
   const c=t.dataset.letter
   t.disabled=locked||got.length===2&&!got.includes(c)
   t.setAttribute('aria-pressed',String(got.includes(c)))
   t.classList.toggle('pkLit',lit&&!locked&&!got.includes(c)&&c===(got.length?'ن':goal))
  })
 }
 const me={
  tap(c){
   if(got.includes(c)){got=got.filter(x=>x!==c);draw();full?.(false);return}
   if(got.length===2||lit&&c!==(got.length?'ن':goal))return
   got.push(c);draw()
   if(got.length<2){full?.(false);return}
   if(got[1]==='ن'){full?.(true);return}
   locked=true;draw()
   setTimeout(()=>{if(!line.isConnected)return;got=[];locked=false;slips++;joke?.(slips);draw()},650)
  },
  unlock(){locked=false;draw()},lock(){locked=true;draw()},clear(){got=[];draw()},light(){lit=true;got=[];draw()},
  get right(){return got[0]===goal},get ready(){return got.length===2&&got[1]==='ن'},
  tiles:()=>pairMix('letters',['ا','ي','ن']).map(c=>`<button class="pkLetter" lang="ar" data-letter="${c}" disabled>${c}</button>`).join(''),
  draw
 }
 return me
}
pairScreens.build=()=>{
 const run=pairData().run
 if(!run.order)pairKeep(d=>{d.run.order=pairMix('order',['arrive','buy']);d.run.built=[]})
 const k=run.order.find(x=>!run.built.includes(x))
 if(!k)return pairBoth()
 const set=pairSet(k,Math.random()<.5),{c}=set
 let taps=0,plays=0
 pairScreen(3,`<div class="pkStage">${set.html}</div>`,'<div class="pkLines"><div class="pkLine pkBig" lang="ar" dir="rtl"></div><p class="pkEn"></p></div><p class="pkSay" role="status"></p><div class="pkLetters"></div><div class="pkDo"></div>')
 const line=pairOne('.pkLine'),help=pairOne('.pkEn'),letters=pairOne('.pkLetters'),box=pairOne('.pkDo')
 const count=()=>{pairKeep(d=>{d.run.wrong=true})}
 const b=pairBuilder(k,{line,tiles:()=>[...letters.children],full:on=>{if(on)pairNext('Play it',play);else box.innerHTML=''},joke:n=>{
  if(n===2)pairPlay('ar-booksA',{tail:250,say:'Listen to both endings.'}).then(()=>pairPlay('ar-booksB'))
  if(n===3){count();b.light();pairSay('Tap the letters that light up.')}
 }})
 letters.innerHTML=b.tiles();b.draw()
 pairAll('.pkLetter').forEach(t=>t.onclick=()=>b.tap(t.dataset.letter))
 const arrive=()=>pairPut(set.actor,set.place)
 const ask=()=>pairPlay(c.voice,{before:()=>pairPut(set.actor,set.from),move:()=>set.go(250,1500),cues:[[1500,arrive]]})
 const build=()=>pairDo(async()=>{
  b.unlock();set.light();set.hold(true)
  if(k==='arrive')await pairPlay('en-pairEven');else pairSay('Build the ending.')
 })
 c.ask.forEach(id=>$('#'+id).onclick=()=>{
  pairKeep(d=>{((d.run.first??={})[k]??={}).tap??=id})
  if(id===c.right){c.ask.forEach(x=>$('#'+x).classList.remove('pkLit'));build();return}
  count();taps++
  if(taps>1){$('#'+c.right).classList.add('pkLit');set.hold(true);$('#'+c.right).disabled=false}
  pairWait(200,{before:()=>pairPut(set.actor,set.from),move:()=>set.go(0,1000),lead:1000,cues:[[1000,arrive]]})
 })
 const play=()=>{
  pairKeep(d=>{((d.run.first??={})[k]??={}).build??=b.right?'right':'wrong'})
  box.innerHTML='';b.lock()
  return b.right?won():missed()
 }
 const missed=()=>pairDo(async()=>{
  count();plays++;help.innerHTML='';help.classList.remove('on')
  const near=set.X(c.home),far=set.X(c.wrong)
  await pairPlay(c.oops,{lead:900,before:()=>pairPut('books',near),move:()=>[pairSlide('books',near,far,100,850)],cues:[[850,()=>pairPut('books',far)]]})
  help.innerHTML=pairLines[k].help;help.classList.add('on')
  b.clear()
  await pairWait(300,{lead:700,move:()=>[pairSlide('books',far,near,0,650)],cues:[[650,()=>pairPut('books',near)]]})
  pairSay('Build it again.');if(plays>1){b.light();pairSay('Tap the letters that light up.')}
  b.unlock();pairBeat=()=>pairPlay(c.oops)
 })
 const won=()=>pairDo(async()=>{
  letters.hidden=true;help.innerHTML='';$('#pairWord')?.remove()
  await pairPlay('ar-'+c.clip,{lead:300,tail:350,say:'',before:()=>{line.innerHTML=pairLine(k,'');pairPut(set.actor,set.from)},
   move:()=>set.go(0,1100),cues:[[1100,arrive],[300+c.ends,()=>line.querySelector('.pkEnd').classList.add('on')]]})
  help.innerHTML=pairLines[k].en;help.classList.add('on')
  await pairPlay('en-pairCalls',{tail:100})
  pairOne('.pkStage').insertAdjacentHTML('beforeend',`<span id="pairWord" class="pkTag" lang="ar" dir="rtl" style="left:${$('#books').dataset.x/5.6}%">${c.word}</span>`)
  await pairPlay(c.job,{say:`School calls them <span lang="ar" dir="rtl">${c.word}</span>`})
  pairKeep(d=>{if(!d.run.built.includes(k))d.run.built.push(k)})
  pairNext('Next '+icon('next',19),()=>pairScreens.build())
 })
 pairDo(ask)
}
const pairPairOfLines=(first='arrive',second='buy')=>[first,second].map(k=>`<div class="pkRow"><div class="pkMini">${pairStillScene(k)}</div><div><div class="pkLine" lang="ar" dir="rtl">${pairLine(k)}</div><p class="pkEn on"><span lang="ar" dir="rtl">${pairScenes[k].word}</span> · ${pairLines[k].en}</p></div></div>`).join('')
// A finished picture of one sentence: who did it on red, who it was done to on white.
function pairStillScene(k){
 const part=(name,x,y,w)=>{const [view,body]=pairKit.parts[name],[vx,vy,vw]=view.split(' ').map(Number),s=w/vw;return `<g transform="translate(${x-w/2-vx*s} ${y-vy*s}) scale(${s})">${body}</g>`}
 const spot=(x,red)=>`<ellipse cx="${x}" cy="246" rx="118" ry="20" fill="${red?'#d7263d':'#fff'}" stroke="${red?'#8f1424':'#1e5bb8'}" stroke-width="5"/>`
 return pairKit.box('0 0 560 285',pairKit.yard+(k==='arrive'?part('school',470,40,170)+spot(230,true)+part('books',230,110,220):spot(150,true)+spot(410,false)+part('me',150,104,115)+part('books',410,110,220)),'aria-hidden="true"')
}
// Both lines stand one above the other. Then the fresh task or the door.
function pairBoth(){
 pairScreen(3,'','<div class="pkLines">'+pairPairOfLines(...pairData().run.order)+'</div><p class="pkSay" role="status"></p><div class="pkDo"></div>','pkOnly')
 pairDo(()=>pairPlay('en-pairPlace'))
 const again=pairData().run.wrong
 pairNext(again?'One more '+icon('next',19):'To the door '+icon('next',19),()=>pairTo(again?'pens':'door'))
}

// ---------- The fresh tasks. One go each: point, build both endings, then Play it once.
const pairFresh={
 pens:{rows:{pensCame:['pens','me'],pensSeen:['me','pens']},thing:'pens',name:'The two pens',voice:'en-pairPens',next:'last',clips:[['ar-pens',1360,3420]],w:[150,130]},
 last:{rows:{arrive:['books','school'],buy:['me','books']},thing:'books',name:'The two books',voice:'en-pairLast',next:'show',clips:[['ar-books',1560],['ar-bought',1600]],w:[190,113]}
}
const pairNames={me:'Me',school:'The school',books:'The two books',pens:'The two pens'}
const pairFreshTask=id=>()=>{
 const f=pairFresh[id],keys=Object.keys(f.rows),flip=Math.random()<.5,X=x=>flip?560-x:x,RED=230,WHITE=445,ME=RED-75,far=-110,n=id==='pens'?1:2
 pairKeep(d=>{d.run.fresh=n})
 const rows=pairMix('rows'+id,keys)
 pairScreen(3,`<div class="pkStage pkLow">${pairFull(pairKit.yard,'0 0 560 300')}${pairSpot('spotRed',X(RED),true,112,'did it')}${pairSpot('spotWhite',X(WHITE),false,98,'done to them')}
 ${id==='last'?pairPiece('school',pairPic('school'),[X(66),70,150,176]):''}${pairPiece('me',pairPic('me'),[X(ME),130,86,107],{shown:false})}${pairPiece(f.thing,pairPic(f.thing),[X(RED),124,...f.w],{shown:false})}</div>`,
 `<p class="pkSay" role="status"></p><div class="pkTasks">${rows.map(k=>`<div class="pkTask" data-k="${k}"><div class="pkLine" lang="ar" dir="rtl"></div><p class="pkEn"></p><div class="pkPair"><span class="pkWhoAsk">Who did it?</span><span class="pkWho">${pairMix('who'+k,f.rows[k]).map(w=>`<button data-who="${w}" aria-label="${pairNames[w]}">${pairPic(w)}</button>`).join('')}</span><span class="pkLetters"></span></div></div>`).join('')}</div><div class="pkDo"></div>`,'pkFresh')
 const task={},box=pairOne('.pkDo')
 let failed=false,done=false
 const check=()=>{if(!done&&(failed||keys.every(k=>task[k].who&&task[k].b.ready))){if(failed)finish();else pairNext('Play it',finish)}else if(!done)box.innerHTML=''}
 rows.forEach(k=>{
  const el=pairOne(`[data-k=${k}]`),letters=el.querySelector('.pkLetters')
  const t=task[k]={el,who:null}
  const b=t.b=pairBuilder(k,{line:el.querySelector('.pkLine'),tiles:()=>[...letters.children],full:check,joke:s=>{if(s===3){failed=true;check()}}})
  letters.innerHTML=b.tiles();b.draw()
  letters.querySelectorAll('button').forEach(x=>x.onclick=()=>b.tap(x.dataset.letter))
  el.querySelectorAll('[data-who]').forEach(w=>w.onclick=()=>{
   if(!t.who)b.unlock()
   t.who=w.dataset.who
   el.querySelectorAll('[data-who]').forEach(x=>x.setAttribute('aria-pressed',String(x===w)))
   check()
  })
 })
 const thing=f.thing,put=(piece,x)=>{pairPut(piece,X(x));pairShow(piece)}
 const reset=()=>{pairShow('me',0);pairShow(thing,0);pairPut(thing,X(far));pairPut('me',X(far));pairShow('spotRed',0);pairShow('spotWhite',0)}
 const came=(a,b,to=RED)=>pairSlide(thing,X(far),X(to),a,b),me=(a,b)=>pairSlide('me',X(far),X(ME),a,b),over=(a,b,to=WHITE,from=RED)=>pairSlide(thing,X(from),X(to),a,b)
 // The intro shows what happened, without colours, so nothing gives the answer away.
 const [t1,t2]=id==='pens'?[1100,2900]:[1000,3000]
 const intro=()=>pairPlay(f.voice,{before:reset,
  move:()=>[[...came(t1,t1+900)]],
  cues:[[t1,()=>pairShow(thing)],[t1+900,()=>put(thing,RED)],[t2,()=>put(thing,WHITE)],[t2+200,()=>put('me',ME)]]})
 const finish=()=>{
  done=true;box.innerHTML='';rows.forEach(k=>{task[k].b.lock();task[k].el.querySelectorAll('button').forEach(x=>{x.disabled=true})})
  const wrong=k=>task[k].who!==f.rows[k][0]||!task[k].b.right||!task[k].b.ready
  if(!keys.some(wrong)&&!failed){win();return}
  // The picture plays what he built. The pair lands on the spot his ending names.
  const [one,two]=keys,landOne=task[one].b.ready&&!task[one].b.right?WHITE:RED,landTwo=task[two].b.ready&&!task[two].b.right?RED+60:WHITE
  pairDo(async()=>{
   pairSay('')
   await pairWait(500,{lead:3000,before:()=>{reset();pairShow('spotRed');pairShow('spotWhite');pairShow(thing)},move:()=>[[...came(100,1000,landOne)]],
    cues:[[1000,()=>put(thing,landOne)],[2000,()=>{put('me',ME);put(thing,landTwo)}]]})
   keys.forEach(k=>{if(wrong(k)||failed){const h=task[k].el.querySelector('.pkEn');h.innerHTML=pairLines[k].help;h.classList.add('on')}})
   if(id==='pens')pairNext('Last one '+icon('next',19),()=>pairTo('last'))
   else{pairKeep(d=>{d.run.shown=true});pairNext('Show me why '+icon('next',19),()=>pairTo('show'))}
  })
 }
 const win=()=>pairDo(async()=>{
  pairSay('')
  const line=k=>task[k].el.querySelector('.pkLine'),on=k=>line(k).querySelector('.pkEnd').classList.add('on')
  const start=()=>{reset();pairShow(thing);pairShow('spotRed');pairShow('spotWhite');keys.forEach(k=>{line(k).innerHTML=pairLine(k,'')})}
  if(id==='pens')await pairPlay('ar-pens',{lead:500,tail:500,before:start,move:()=>[came(0,1200)],
   cues:[[1200,()=>put(thing,RED)],[1860,()=>on(keys[0])],[2700,()=>{put(thing,WHITE);put('me',ME)}],[3920,()=>on(keys[1])]]})
  else{
   await pairPlay('ar-books',{lead:300,tail:300,before:start,move:()=>[came(0,1100)],cues:[[1100,()=>put(thing,RED)],[1860,()=>on('arrive')]]})
   await pairPlay('ar-bought',{lead:500,tail:300,cues:[[100,()=>{put(thing,WHITE);put('me',ME)}],[2100,()=>on('buy')]]})
  }
  pairNext('To the door '+icon('next',19),()=>pairTo('door'))
 })
 pairDo(intro)
}
pairScreens.pens=pairFreshTask('pens')
pairScreens.last=pairFreshTask('last')
// Never a third task. The two sentences, each with its reason.
pairScreens.show=()=>{
 const part=(k,why)=>{
  const set=pairSet(k,false),{c}=set
  pairScreen(3,`<div class="pkStage">${set.html}</div>`,'<div class="pkLines"><div class="pkLine pkBig" lang="ar" dir="rtl"></div><p class="pkEn"></p></div><p class="pkSay" role="status"></p><div class="pkDo"></div>')
  set.hold(true)
  const line=pairOne('.pkLine'),there=()=>{pairPut(set.actor,set.place);set.light()}
  line.innerHTML=pairLine(k,'')
  return pairDo(async()=>{
   pairPut(set.actor,set.from)
   if(k==='arrive')await pairPlay('en-pairWhy')
   await pairPlay(why,{before:()=>{pairPut(set.actor,set.from);set.light(false);line.querySelector('.pkEnd').classList.remove('on')},move:()=>set.go(200,1400),cues:[[1400,there]]})
   await pairPlay('ar-'+c.clip,{lead:200,tail:300,cues:[[200+c.ends,()=>line.querySelector('.pkEnd').classList.add('on')]]})
   pairOne('.pkEn').innerHTML=pairLines[k].en;pairOne('.pkEn').classList.add('on')
   if(k==='arrive')pairNext('Next '+icon('next',19),()=>part('buy','en-pairWhyGet'))
   else pairNext('To the door '+icon('next',19),()=>pairTo('door'))
  })
 }
 part('arrive','en-pairWhyDo')
}

// ---------- The door
pairScreens.door=()=>{
 // The first time through stays on record. Later times are kept beside it.
 pairKeep(d=>{d.run.date??=today();d.run.result=d.run.wrong?'help':'alone';d.run.evId??='ls-pair-'+today()+'-'+Math.random().toString(36).slice(2,10);d.first??={...d.run};d.latest={...d.run}})
 if(typeof NileAccount==='object'){const evId=pairData().run?.evId;if(evId)NileAccount.recordEvent({id:evId,kind:'lesson',action:'completed',code:'lesson:pair',label:pairMe.title})}
 const kits={home:['ا','Home kit','ـَانِ','did','did it','ar-pDo'],away:['ي','Away kit','ـَيْنِ','got','done to them','ar-pGet']}
 pairScreen(3,'',`<div class="pkLines">${pairPairOfLines()}</div><p class="pkSay" role="status">Tap each shirt.</p>
 <div class="pkShirts">${pairMix('kits',['home','away']).map(k=>{const [letter,name,end,job,en]=kits[k];return `<button data-kit="${k}">${pairKit.shirt(k==='home',letter)}<span><b>${name}</b><span lang="ar" class="${job}">${end}</span><small>${en}</small></span></button>`}).join('')}</div><div class="pkDo"></div>`,'pkOnly pkDoor')
 const tapped=new Set(),open=()=>{
  if(pairOne('.pkOpen'))return
  pairNext('Open Kit Room '+icon('next',19),pairRoom,pairData().door&&'School question',()=>pairTo('q1'))
  pairOne('.pkDo').insertAdjacentHTML('afterbegin','<p class="pkOpen"><i aria-hidden="true"><b></b><b></b></i>Players 1 and 2 are your pair.</p>')
 }
 pairAll('[data-kit]').forEach(b=>b.onclick=()=>{
  const clip=kits[b.dataset.kit][5]
  b.classList.add('pkMine');tapped.add(clip)
  pairDo(()=>pairPlay(clip,{say:`<span lang="ar" dir="rtl">${pilotAr[clip.slice(3)]}</span>`}))
  if(tapped.size>1)open()
 })
 if(pairData().door)open()
 pairBeat=null
}

// Kit Room, opened at the pair: players 1 and 2. It runs from its own copy of the record, so the game in the menu keeps its own place.
function pairRoom(){
 pairKeep(d=>{d.door??=today();d.at='q1'})
 const kept=pairData().kit
 revMain('pilot',`<section class="pair pkRoom"><iframe title="Kit Room" sandbox="allow-scripts"></iframe></section>`,'ar')
 clubOpen(pairOne('iframe'),'tryouts',{start:'kit',part:{items:['sc-0','kt-0','sg-0','sc-1','kt-1','sg-1'],label:'المثنّى'},saved:kept?JSON.stringify(kept):null,on:{
  progress:(_,o)=>pairKeep(d=>{d.kit=o}),return:()=>pairTo('door'),school:()=>{pairKeep(d=>{d.played??=today()});pairTo('q1')}}})
}

// ---------- After the game: the school question, on paper
const pairAnswers={
 did:{clip:'ar-pairLineDo',cuts:[0,1850,4330],strips:[['فاعل مرفوع','did it, home kit'],['وعلامة رفعه الألف','its sign is <bdi lang="ar">الألف</bdi>'],['لأنه مثنّى','because it is a pair']]},
 got:{clip:'ar-pairLineGet',cuts:[0,2560,5080],strips:[['مفعول به منصوب','done to them, away kit'],['وعلامة نصبه الياء','its sign is <bdi lang="ar">الياء</bdi>'],['لأنه مثنّى','because it is a pair']]}
}
const pairStripNames=['The job and its kit','The sign','Why']
const pairSource='Suggested answer. Same pattern as the Arabic sheet’s example on page 22.'
const pairStrip=(a,i)=>`<b ${tongue(a.strips[i][0])}>${a.strips[i][0]}</b><small>${a.strips[i][1]}</small>`
// A strip is a part of one long recording (clip and cuts), or it has its own recording as its third entry.
const pairHearStrip=(a,i)=>a.clip?pairPlay(a.clip,{from:a.cuts[i],to:a.cuts[i+1],...a.with?.(i)}):a.strips[i][2]?pairPlay(a.strips[i][2],{tail:200}):pairWait(200)
async function pairHearAll(a){
 if(a.clip)return pairPlay(a.clip,{lead:300,...a.with?.()})
 for(let i=0;i<a.strips.length;i++)await pairHearStrip(a,i)
}
const pairSheet=(page,line,task='')=>`<div class="pkSheet"><small>Arabic sheet · page ${page}</small><p lang="ar" dir="rtl">«${line}»</p>${task?`<p class="pkTaskLine" lang="ar" dir="rtl">«${task}»</p>`:''}</div>`
const pairFoot=()=>`<footer class="pkFoot">${pairNow.foot()}</footer>`
function pairPaper(stage,work,kind=''){
 pairScreen(0,stage,`<div class="pkLines">${work}</div><p class="pkSay" role="status"></p><div class="pkDo"></div>${pairFoot()}`,'pkPaper '+kind)
 if(pairNow.k==='a'&&/^(q[123]|day)$/.test(pairData().at)&&/[\u0600-\u06FF]/.test(work)){
  const at=pairData().at,initial=!!pairOne('.pkSheet'),key=initial?({q1:'mid-ar-pilot-pairSentence',q2:'mid-ar-pilot-aq1',q3:'mid-ar-pilot-aq2'}[at]||null):null;
  arabicPractice.mount(pairOne('.pkLines'),{text:()=>pairOne('.pkLine,.pkSheet')?.textContent||'',key,hint:'Identify the word and its role in the sentence before writing its ending.',onChange:s=>{pairAll('.pkStrip.pkClosed,.apPairHelp').forEach(b=>b.hidden=!s.hints)}})
 }
}
// The two students stand on red and the two messages on white, as in the sentence.
function pairWriters(){
 return `<div class="pkStage pkLow">${pairFull(pairKit.yard)}${pairSpot('spotRed',150,true,112,'did it')}${pairSpot('spotWhite',420,false,98,'done to them')}
 ${pairPiece('writers',pairPic('players'),[150,86,216,157])}${pairPiece('pens',pairPic('pens'),[215,150,82,71],{shown:false})}${pairPiece('letters',pairPic('messages'),[420,168,176,64],{shown:false})}</div>`
}
const pairWriting={before:()=>{pairShow('spotRed');pairShow('letters',0);pairShow('pens',!pairStill());pairPut('pens',215)},
 move:()=>pairStill()?[]:[pairSlide('pens',215,380,200,1100)],
 cues:[[1100,()=>{pairShow('pens',0);pairShow('letters');pairShow('spotWhite')}]]}
// He compares his paper with the answer and ticks for himself. Nothing is graded.
function pairCompare(n,a,next,small,goSmall){
 const t=pairNow.data().school[n]?.ticks||{},keep=change=>{change(pairNow.data().school[n]??={});saveClub()}
 pairOne('.pkLines').innerHTML=`<div class="pkAnswer"><p ${tongue(a.strips.map(s=>s[0]).join())}>${a.strips.map((s,i)=>`<button data-i="${i}">${s[0]}${a.plain?'':i<2?'،':'.'}</button>`).join(' ')}</p><small>${a.source||pairSource}</small></div>
 <p class="pkTickAsk">Look at your paper. Tick what you wrote.</p><div class="pkTicks">${(a.ticks||['job','kit','sign','why']).map(x=>`<label><input type="checkbox" data-tick="${x}" ${t[x]?'checked':''}> ${x}</label>`).join('')}</div>`
 pairAll('.pkAnswer button').forEach(b=>b.onclick=()=>pairDo(()=>pairHearStrip(a,+b.dataset.i)))
 pairAll('[data-tick]').forEach(b=>b.onchange=()=>keep(q=>{(q.ticks??={})[b.dataset.tick]=b.checked}))
 keep(q=>{q.date??=today()})
 pairSay('')
 pairNext(...next,small,goSmall)
 pairDo(()=>pairHearAll(a))
}
// Hear it, say it, cover it, write it, check it. One strip at a time, each in its own place on the line.
function pairStrips(a,intro,done){
 const order=a.order||a.strips.map((_,i)=>i),names=a.names||pairStripNames,last=order.length-1
 const step=i=>{
  const now=order[i],covered=on=>{pairOne('.pkStrip.now').classList.toggle('pkCovered',on)}
  pairOne('.pkLines').innerHTML=`<ol class="pkStrips">${a.strips.map((_,j)=>order.indexOf(j)<=i?`<li class="pkStrip ${j===now?'now':''}">${pairStrip(a,j)}</li>`:`<li class="pkStrip pkClosed">${names[j]}</li>`).join('')}</ol>`
  pairSay('Hear it. Say it.')
  pairNext('Cover it',()=>{
   covered(true);pairSay('Now write it on your paper.')
   pairNext('Check it',()=>{covered(false);pairSay('The same? Good. Not yet? Fix your line.')
    pairNext(i<last?'Next strip '+icon('next',19):'See the whole line '+icon('next',19),()=>i<last?step(i+1):done())})
  })
  return pairDo(async()=>{
   if(!i&&intro)await pairPlay(intro,{tail:200})
   pairSay('Hear it. Say it.');await pairHearStrip(a,now)
  })
 }
 step(0)
}
pairScreens.q1=()=>{
 const a=pairAnswers.did
 const write=()=>{
  pairPaper(pairWriters(),`<div class="pkBigText">Write what you can first.</div><div class="pkLine" lang="ar" dir="rtl">كَتَبَ <u>الطَّالِبَانِ</u> رِسَالَتَيْنِ.</div>`)
  pairWriting.before();pairWriting.cues[0][1]();pairShow('spotRed');pairBeat=null
  pairSay('Take your pen and paper.')
  pairNext('I tried '+icon('next',19),()=>{pairPaper('','');pairStrips(a,'en-pairStrips',()=>pairCompare(1,a,['The other pair '+icon('next',19),()=>pairTo('q2')]))})
 }
 const who=()=>{
  pairPaper(pairWriters(),'<div class="pkLine pkBig" lang="ar" dir="rtl">كَتَبَ <u>الطَّالِبَانِ</u> رِسَالَتَيْنِ.</div>')
  pairNext('I said it '+icon('next',19),write)
  pairDo(async()=>{await pairWait(1500,pairWriting);await pairPlay('en-pairWrote')})
 }
 pairPaper('',pairSheet(17,'كتب <u>الطالبان</u> رسالتَين','أعرب ما تحته خط.'))
 pairNext('Next '+icon('next',19),who)
 pairDo(async()=>{
  const task=pairOne('.pkTaskLine');task.classList.add('on');
 })
}
pairScreens.q2=()=>{
 const a=pairAnswers.got
 const write=()=>{
  pairPaper('',`<div class="pkFirst"><small>Your first line, on your paper</small><p lang="ar" dir="rtl">${pairAnswers.did.strips.map(s=>s[0]).join('، ')}</p></div><div class="pkLine" lang="ar" dir="rtl">كَتَبَ الطَّالِبَانِ <u>رِسَالَتَيْنِ</u>.</div>
  <ol class="pkStrips">${pairStripNames.map((n,i)=>`<li><button class="pkStrip pkClosed" data-i="${i}">${n}</button></li>`).join('')}</ol>`)
  pairSay('Write the new line under your first one. Tap a strip only if you need it.')
  pairAll('.pkStrip').forEach(b=>b.onclick=()=>{
   const i=+b.dataset.i
   if(b.classList.contains('pkClosed')){if(!arabicPractice.settings().hints)return;b.classList.remove('pkClosed');b.innerHTML=pairStrip(a,i);pairKeep(d=>{const q=d.school[2]??={};q.strips=[...new Set([...(q.strips||[]),i])]})}
   else if(b.classList.toggle('pkCovered'))return
   pairSay('Hear it. Say it. Tap it to cover it. Then write it.')
   pairDo(()=>pairHearStrip(a,i))
  })
  pairBeat=null
  pairNext('Compare '+icon('next',19),()=>{pairPaper('','');pairKeep(d=>{d.finished??=today()});pairCompare(2,a,['Done for today',()=>pairTo('menu')],'One more line',()=>pairTo('q3'))})
 }
 const change=()=>{
  const steps=['رسالة','رسالتـ','رسالتَيْنِ'],show=i=>{pairOne('.pkGrow').innerHTML=steps.slice(0,i+1).map((w,j)=>`<span class="${j===i?'now':''}">${w}</span>`).join('<i>←</i>')}
  pairPaper(pairWriters(),'<div class="pkLine pkBig pkGrow" lang="ar" dir="rtl"></div>')
  pairWriting.cues[0][1]();pairShow('spotRed')
  pairSay('One message. Make it a pair.');pairNext('Next '+icon('next',19),write)
  pairDo(()=>pairWait(600,{before:()=>show(0),cues:[[1100,()=>show(1)],[2300,()=>show(2)]],lead:2400}))
 }
 const other=()=>{
  pairPaper(pairWriters(),'<div class="pkLine pkBig" lang="ar" dir="rtl">كَتَبَ الطَّالِبَانِ <u>رِسَالَتَيْنِ</u>.</div>')
  pairWriting.cues[0][1]();pairShow('spotRed')
  pairNext('I said it '+icon('next',19),change)
  pairDo(()=>pairPlay('en-pairOther'))
 }
 pairPaper('',pairSheet(18,'كتب الطالبان <u>رسالتَينِ</u>'))
 pairNext('Next '+icon('next',19),other)
 // The school question is read only when the pupil taps Read aloud.
}
pairScreens.q3=()=>{
 const a=pairAnswers.did,moved=()=>{pairPut('letters',330)}
 const stage=`<div class="pkStage pkLow">${pairFull(pairKit.yard)}${pairSpot('spotRed',330,true,108,'did it')}<div class="pkPiece" id="spotGrey" style="left:${222/5.6}%;top:78.500%;width:${216/5.6}%;height:12%">${pairKit.box('0 0 216 36','<ellipse cx="108" cy="18" rx="105" ry="15" fill="#c9ced6" stroke="#8b94a1" stroke-width="4"/>','aria-hidden="true"')}</div>
 ${pairPiece('office',pairPic('office'),[485,40,150,176])}${pairPiece('letters',pairPic('messages'),[330,166,176,64])}</div>`
 const go={before:()=>pairPut('letters',-110),move:()=>[pairSlide('letters',-110,330,200,1500)],cues:[[1500,moved]]}
 pairPaper(stage,pairSheet(18,'وصلت <u>الرسالتان</u> إلى المديرين'))
 const write=()=>{
  pairNext('Compare '+icon('next',19),()=>{pairShow('spotGrey',0);pairShow('spotRed');pairCompare(3,a,['Done',()=>pairTo('menu')])},'I am stuck. Show my earlier lines',()=>{
   pairKeep(d=>{(d.school[3]??={}).earlier=true})
   pairOne('.pkLines').insertAdjacentHTML('beforeend',['did','got'].map(x=>`<div class="pkFirst"><p lang="ar" dir="rtl">${pairAnswers[x].strips.map(s=>s[0]).join('، ')}</p></div>`).join(''));pairOne('.pkMore').remove()
  })
  pairDo(()=>pairPlay('en-pairMine',go))
 }
 pairNext('Next '+icon('next',19),write)
 pairDo(()=>pairWait(400,{lead:1600,...go}))
}
pairScreens.menu=()=>{
 const d=pairData()
 pairScreen(0,`<div class="pkStage pkLow">${pairFull(pairKit.pitch)}${pairPiece('two',pairPic('players'),[280,76,260,189])}</div>`,`<h2>Same two players. New job. New ending.</h2>
 <p>${pairDue()?'Your new challenge is ready.':d.day?.date?'You did the challenge. Say it to someone at home.':'A new challenge comes on another day.'}</p>
 <div class="pkMenu">${[pairDue()&&['New challenge','pairTo(\'day\')','pill primary'],!pilotSmall&&['Open exam page 17','midLesson(\'ar17\')','pill primary'],[d.school[3]?.date?'Line 3 again':'Line 3, for page 18','pairTo(\'q3\')','pill'],['Kit Room','pairRoom()','pill'],['School question again','pairTo(\'q1\')','pill'],['Play the lesson again','pairRestart()','pill']].filter(Boolean).map(([l,c,s])=>revBtn(l,c,s)).join('')}</div><p class="pkSay" hidden></p>`,'pkPaper')
 pairBeat=null
}

// ---------- Another day. No choices on the screen
pairScreens.day=()=>{
 const gap=k=>{const l=pairLines[k];return l.pre+'ـ<span class="pkGap"><i></i><i></i></span>'+l.post}
 const shelf=pairPiece('shelf',pairPic('shelf'),[280,132,420,40]),cups=(y=26,shown=true)=>pairPiece('cups',pairPic('cups'),[280,y,220,106],{shown})
 const drop=(id,from,to,a,b)=>{const el=$('#'+id),t=y=>`translateY(${(y/106*100).toFixed(1)}%)`;return [el,[{transform:t(from)},{transform:t(to)}],a,b]}
 const down=()=>{$('#cups').style.transform='translateY(144%)'}
 const first=()=>{
  pairPaper(`<div class="pkStage pkLow">${pairFull(pairKit.pitch)}${shelf}${cups()}</div>`,`<div class="pkLine pkBig" lang="ar" dir="rtl">${gap('fell')}</div><p>Say it. Then write its line on paper: job, kit, sign and why.</p>`)
  pairNext('I wrote it '+icon('next',19),fall,'I need my first lines',()=>{
   pairKeep(d=>{(d.day??={}).lines=true})
   pairOne('.pkLines').insertAdjacentHTML('beforeend',`<div class="pkFirst"><p lang="ar" dir="rtl">${pairAnswers.did.strips.map(s=>s[0]).join('، ')}</p><p lang="ar" dir="rtl">${pairAnswers.got.strips.map(s=>s[0]).join('، ')}</p></div>`);pairOne('.pkMore').remove()
  })
  pairDo(()=>pairPlay('en-pairFell'))
 }
 const fall=()=>{
  const line=pairOne('.pkLine');line.innerHTML=pairLine('fell','');pairOne('.pkLines>p').remove()
  pairNext('Next '+icon('next',19),second)
  pairDo(()=>pairPlay('ar-fell',{lead:300,tail:400,say:'',before:()=>{$('#cups').style.transform='';line.querySelector('.pkEnd').classList.remove('on')},
   move:()=>pairStill()?[]:[drop('cups',0,152,150,850)],cues:[[850,down],[1900,()=>line.querySelector('.pkEnd').classList.add('on')]]}))
 }
 const second=()=>{
  pairPaper(`<div class="pkStage pkLow">${pairFull(pairKit.pitch)}${pairPiece('hands',pairPic('hands'),[280,190,320,110],{shown:false})}${cups(20)}</div>`,`<div class="pkLine pkBig" lang="ar" dir="rtl">${gap('caught')}</div><p>Say it first. Then write its line.</p>`)
  pairNext('I wrote it '+icon('next',19),()=>{
   const line=pairOne('.pkLine');line.innerHTML=pairLine('caught','');pairOne('.pkLines>p').remove()
   pairKeep(d=>{(d.day??={}).date??=today()})
   pairNext('Done',()=>pairTo('menu'),'That went well. One more',third)
   pairDo(()=>pairPlay('ar-caught',{lead:300,tail:400,say:'',before:()=>{$('#cups').style.transform='';pairShow('hands');line.querySelector('.pkEnd').classList.remove('on')},
    move:()=>pairStill()?[]:[drop('cups',0,88,150,850)],cues:[[850,()=>{$('#cups').style.transform='translateY(83%)'}],[1800,()=>line.querySelector('.pkEnd').classList.add('on')]]}))
  })
  pairDo(()=>pairPlay('en-pairCaught'))
 }
 const third=()=>{
  pairPaper('',pairSheet(18,'فأرسل المدير العام الهَدِيَّتَين <u>للطالبَينِ</u>'))
  pairKeep(d=>{(d.day??={}).extra=true})
  // «لِـ» stands before the word, so it is neither who did it nor who got it. The ending is the second one again.
  pairNext('I wrote it '+icon('next',19),()=>{
   pairNext('Done',()=>pairTo('menu'))
   pairDo(()=>pairPlay('en-pairGiftsWhy',{before:()=>pairOne('.pkSheet,.pkLines')?.scrollIntoView({block:'nearest'})}))
  })
  pairDo(()=>pairPlay('en-pairGifts'))
 }
 pairPaper(`<div class="pkStage pkLow">${pairFull(pairKit.pitch)}${pairPiece('cup',pairPic('cup'),[280,60,170,182])}</div>`,'<div class="pkLine pkBig" lang="ar" dir="rtl">الْكَأْس</div>')
 pairSay('One trophy.');pairNext('Now two '+icon('next',19),first);pairBeat=null
}

function pairStart(at){pairNow=pairMe;pairNoSound=false;const d=pairData(),target=at||(pairDue()?'day':d.at);lessonReward.begin('pair',d,'hear',target,at,3);pairTo(target)}
function pairRestart(){pairNow=pairMe;pairKeep(d=>{d.run={};lessonReward.begin('pair',d,'hear','hear','again',3)});pairTo('hear')}

// ---------- For the adult
function pairNotes(){
 const d=pairData(),r=d.latest||{...d.run},yes=x=>x?'yes':'no'
 const ticks=n=>{const q=d.school[n];return q?.date?(['job','kit','sign','why'].filter(x=>q.ticks?.[x]).join(', ')||'no ticks')+(n===2&&q.strips?.length?' · opened '+q.strips.length+' of 3 strips':'')+(n===3&&q.earlier?' · used his earlier lines':''):'—'}
 const run=(name,x)=>!x?'':`<div><b>${name}</b><span>${x.result==='alone'?'Alone':'With help'}</span></div><div><b>Fresh tasks needed</b><span>${x.fresh||0}</span></div><div><b>Answer shown</b><span>${yes(x.shown)}</span></div>`
 const tap=k=>{const t=d.run.first?.[k]||r.first?.[k];return t?.tap?(t.tap===pairScenes[k].right?'right':'not yet')+(t.build?' · ending '+t.build:''):'—'}
 const rows=[['Opened',d.opened||'—'],['His pick at the start',{players:'The players thanked the coach',coach:'The coach thanked the players'}[r.pick]||'—'],['Which part changed, first tap',r.part||'—'],['Turned it round',(r.turns||0)+' times'],['Used Slower',yes(r.slower)],['The books arrived, first try',tap('arrive')],['He bought them, first try',tap('buy')]]
 return `<section class="pLedger pa"><h3>${pilotLessons.a.title}</h3>${rows.map(([a,b])=>`<div><b>${a}</b><span>${b}</span></div>`).join('')}
 ${run('Building the endings',d.first)}${d.latest&&d.latest.date!==d.first?.date?run('Latest time',d.latest):''}
 ${[['School line 1',1],['School line 2',2],['School line 3',3]].map(([a,n])=>`<div><b>${a}, his own ticks</b><span>${ticks(n)}</span></div>`).join('')}
 <div><b>Another day</b><span>${d.day?.date?d.day.date+(d.day.lines?' · used his first lines':' · without his first lines'):pairDue()?'ready now':'not yet'}</span></div>
 <p>${d.played?'He has seen the answers to lines 1 and 2 in Kit Room, so line 3 shows more.':'“Alone” means no wrong tap while building the endings.'} Please look at his paper.</p>
 <p><b>Listen for</b><br>“They got the thanks, so the end changed.” First the job, then the ending.</p></section>`
}
