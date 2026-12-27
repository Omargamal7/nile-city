// Film Studio, Nile Diner and Rescue Egypt live in the page itself, not in a frame. This adds what the framed games get from club.js:
// answers for the missions and coins, sound, a round for a lesson, and movements that show why an answer is right or wrong.
const coreSound=clubSounds(()=>shelf().sound!==false)
let coreSince=0,coreHelp=false,coreSaid=true,corePart=null
const coreId=()=>coreIds[game],coreSay=right=>{if(coreSaid)return;coreSaid=true;clubBank.answer({game:coreId(),id:'item-'+id,right,help:coreHelp,ms:Math.round(performance.now()-coreSince)})}
{
 // The games' own functions stay as they are. Each is wrapped here.
 const was={record,finishItem,setupFrame,ending,start,showClub,toggleDish,fly,playTake,hint,example}
 record=(type,error=0)=>{
  if(!complete){if(type===1)coreHelp=true;if(type===2){if(coreId()==='film')arabicPractice.stop();coreSound.sfx('wrong');coreSay(false)}}
  was.record(type,error)
 }
 finishItem=()=>{if(coreId()==='film')arabicPractice.stop();coreSay(true);coreSound.sfx('right');was.finishItem()}
 setupFrame=()=>{
  was.setupFrame();coreSince=performance.now();coreHelp=false;coreSaid=repeat
  const tools=$('.scene .tools')
  tools.insertAdjacentHTML('beforeend',`<button class="pill tiny" onclick="coreMute(this)" aria-label="Sound" aria-pressed="${shelf().sound!==false}">${shelf().sound===false?'🔇':'🔊'}</button>`)
  if(corePart){
   const back=$('.scene .intop .link');back.innerHTML=icon('back',19)+' Lesson';back.setAttribute('onclick','coreBack()')
   tools.firstElementChild.remove();$('.scene .after').remove()
  }else if(typeof houseStrip==='function')$('.scene .pre').insertAdjacentHTML('beforeend',houseStrip(coreId()))
  if(coreId()==='film'){const h=$('#hint');if(h)h.hidden=true;arabicPractice.mount($('.scene .screen'),{text:()=>complete?'':[$('#caption')?.textContent,$('.dialogue')?.textContent].filter(Boolean).join(' '),choices:()=>complete?[]:document.querySelectorAll('#takes .choice'),hint:'Ask why the character acted, not where or when.',onHint:()=>{if(!complete){coreHelp=true}},onChange:s=>{const rule=$('.scene .after button');if(rule)rule.hidden=!s.hints;if(!s.hints&&!complete)$('#advice').replaceChildren()}})}
 }
 hint=()=>{if(coreId()==='film'){if(!complete&&arabicPractice.settings().hints){coreHelp=true;$('#advice').textContent='Ask why the character acted, not where or when.'}return}was.hint()}
 example=()=>{if(coreId()==='film'&&!arabicPractice.settings().hints)return;was.example()}
 start=(i,again=false)=>{corePart=null;was.start(i,again)}
 showClub=i=>{corePart=null;was.showClub(i)}
 ending=(early=false)=>{
  if(coreId()==='film')arabicPractice.stop();
  if(!early){
   coreSound.sfx('win');clubBank.done({game:coreId()})
   if(typeof NileAccount==='object')NileAccount.recordEvent({kind:'game',action:'round-complete',code:'game:'+coreId(),label:g?.title||coreId(),correct:freshWins,total:seq.length})
  }
  if(!corePart){was.ending(early);return}
  const over=corePart.over
  main.innerHTML=`<div class="scene"><section class="screen end">${building(game)}<h1>That’s a wrap!</h1><div class="lesson"><p>${g.goal}</p></div><p>${g.ask}</p><div class="row center"><button class="pill primary" id="coreSchool">Now the school question ${icon('next',18)}</button></div></section></div>`
  $('#coreSchool').onclick=()=>{corePart=null;over()}
  window.scrollTo(0,0)
 }
 playTake=a=>{was.playTake(a);if(a)coreSound.sfx('craft')}
 toggleDish=k=>{const n=local.tray?.length;was.toggleDish(k);if(local.tray?.length!==n){coreSound.sfx(local.tray.length>n?'tap':'dig');if(local.tray.length>n)coreFly($(`[data-dish="${k}"] svg`),document.querySelectorAll('.tray-item')[n])}}
 fly=()=>{const at=local.flying;was.fly();if(!at&&local.flying)coreSound.sfx('rotor')}
}
function coreMute(b){const v=shelf();v.sound=v.sound===false;saveClub();b.textContent=v.sound?'🔊':'🔇';b.setAttribute('aria-pressed',String(v.sound));if(v.sound)coreSound.sfx('tap')}
function coreBack(){const back=corePart?.back;corePart=null;back?.()}
// A copy of the picture goes from the menu to the tray, or money across the counter.
function coreFly(from,to,ms=380){
 if(!from||!to||matchMedia('(prefers-reduced-motion: reduce)').matches)return
 const a=from.getBoundingClientRect(),b=to.getBoundingClientRect(),el=document.createElement('div');el.setAttribute('aria-hidden','true')
 el.style.cssText=`position:fixed;z-index:60;pointer-events:none;left:${a.left}px;top:${a.top}px;width:${a.width}px;height:${a.height}px`;el.append(from.cloneNode(true));document.body.append(el)
 const s=b.width/a.width;to.style.visibility='hidden'
 el.animate([{transform:'none'},{transform:`translate(${b.left+b.width/2-a.left-a.width/2}px,${b.top+b.height/2-a.top-a.height/2}px) scale(${Math.min(1,s)})`}],{duration:ms,easing:'cubic-bezier(.3,0,.3,1)'}).finished.finally(()=>{el.remove();to.style.visibility=''})
}
// A round for a lesson: up to five scenes or flights, the ones he has not seen first.
function clubCore(o,over){
 const i=coreIds.indexOf(o.game),seen=progress(i).seen,all=(o.items||Array.from({length:nItems},(_,k)=>k)).slice().sort((a,b)=>seen.has(a)-seen.has(b)||a-b)
 resetScene(i===2?2:0)
 game=i;g=games[i];nav();missed=[];revisit=[];freshWins=0;repeat=false;round=0
 corePart={over,back:o.back};seq=all.slice(0,5);nextItem()
}
// Film Studio: a wrong pick shows which question it does answer.
function filmAsks(s,v){
 const t=s[v+2],kind=v===2&&s[6]===2?'what':/^(في|أمام|على) /.test(t)?'where':'when'
 return {what:['🎯','ماذا؟','What?'],where:['📍','أين؟','Where?'],when:['⏰','متى؟','When?']}[kind]
}
function filmMiss(s,v){
 const tv=$('#filmframe'),[pic,ar,en]=v===1?['🎬','لماذا؟','Why? But a different story']:filmAsks(s,v)
 tv.querySelector('.asks')?.remove()
 tv.insertAdjacentHTML('beforeend',`<div class="asks"><b>${pic}</b><span lang="ar" dir="rtl">${s[v+2]}</span><strong><span lang="ar" dir="rtl">${ar}</span> ${en}</strong></div>`)
}
// Rescue Egypt: after a miss an arrow shows which way the signal is, along one line at a time. After a hit the box comes down.
function pilotArrow(dn,de){
 const {n,e}=local,x=X(e),y=Y(n),one=(dx,dy,c)=>`<path d="M${x} ${y}l${dx} ${dy}" stroke="${c}" stroke-width="9" fill="none"/><path d="M${x+dx} ${y+dy}l${dx?-Math.sign(dx)*15:-11} ${dy?-Math.sign(dy)*15:-11}m${dx?0:22} ${dx?22:0}L${x+dx} ${y+dy}" stroke="${c}" stroke-width="9" fill="none"/>`
 $('#route').innerHTML=(dn?one(0,-Math.sign(dn)*70,'#b93a48'):'')+(de?one(Math.sign(de)*70,0,'#1f5fa8'):'')
}
function pilotDrop(){
 const {n,e}=local
 $('#route').insertAdjacentHTML('beforeend',`<g transform="translate(${X(e)} ${Y(n)})"><g class="crate"><path d="M-22-34q22-30 44 0-11-7-22 0-11-7-22 0Zm0 0L-9-12M22-34 9-12M0-34V-12" fill="#fff" stroke="${ink}" stroke-width="2.5"/><rect x="-12" y="-12" width="24" height="20" rx="3" fill="#ffce48" stroke="${ink}" stroke-width="3"/><path d="M0-9V5M-7-2H7" stroke="#d6402f" stroke-width="4"/></g></g>`)
}
