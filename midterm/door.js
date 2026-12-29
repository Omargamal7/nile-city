// The way into the games. Every framed game is opened here: from the menu as a whole, or from a lesson at the questions that belong to it.
// A game cannot reach the page or its storage. It sends messages, and each message is checked here.
const clubFrames=new WeakMap()
// o={start,part,saved,on}: which game of the pack, the questions of a lesson, its saved text, and what to do with each message.
function clubOpen(frame,name,{start=name,part=null,saved=null,on}){
 const js=x=>JSON.stringify(x).replace(/</g,'\\u003c')
 const gen=typeof NileAccount==='object'?NileAccount.gen():0
 const arabic=['penalty-shootout','plural-crafting','spot-the-foul','kit','mine'].includes(start)&&(openPack.about[start]?.subject??'ar')==='ar'
 const english=['english-evidence','english-workshop'].includes(start)
 clubFrames.set(frame,{on,game:start,gen,arabic,english,examLesson:part?.examLesson,items:part?.items})
 frame.srcdoc=bundles[name].replace('<head>',()=>`<head><script>
 const clubStart=${js(start)},clubPart=${js(part)},clubSound=${shelf().sound!==false},clubArabic=${js(arabic?arabicPractice.settings():null)},clubExit=()=>parent.postMessage({event:'return'},'*');
 let clubValue=${js(saved)};
 const clubStore={getItem:()=>clubValue,setItem:(_,value)=>{clubValue=value;parent.postMessage({event:'progress',value},'*')}};
 <\/script>`)
}
window.addEventListener('message',e=>{
 const frame=[...document.querySelectorAll('iframe')].find(f=>f.contentWindow===e.source),door=frame&&clubFrames.get(frame),m=e.data
 if(!door||!frame.isConnected||!m||typeof m!=='object')return
 if(typeof NileAccount==='object'&&door.gen!==NileAccount.gen())return
 if(door.english&&m.event==='english-stop'){if(typeof arabicPractice==='object')arabicPractice.stopOwner(frame);return}
 if(door.english&&m.event==='english-read'){
  const parts=m.parts,id=m.id;
  if(!Number.isSafeInteger(id)||id<1||!Array.isArray(parts)||!parts.length||parts.length>64||parts.some(t=>typeof t!=='string'||!t.trim()||t.length>4000)||parts.reduce((n,t)=>n+t.length,0)>20000)return;
  if(typeof arabicPractice!=='object'){frame.contentWindow.postMessage({event:'english-status',id,message:'Read aloud is unavailable in this view.',active:false},'*');return}
  arabicPractice.readEnglishParts({parts:parts.map((text,i)=>({text,label:i?'part '+(i+1):'question'})),owner:frame,notify:message=>{
   if(frame.isConnected&&clubFrames.get(frame)===door&&(typeof NileAccount!=='object'||door.gen===NileAccount.gen()))frame.contentWindow.postMessage({event:'english-status',id,message,active:message.startsWith('Reading ')},'*')
  }});return
 }
 if(door.arabic&&m.event==='arabic-setting'){
  if(arabicPractice.change(m.key,m.on))frame.contentWindow.postMessage({event:'arabic-settings',settings:arabicPractice.settings()},'*');return
 }
 if(door.arabic&&m.event==='arabic-stop'){arabicPractice.stopOwner(frame);return}
 if(door.arabic&&m.event==='arabic-read'){
  const texts=Array.isArray(m.parts)?m.parts:typeof m.text==='string'?[m.text]:[];
  if(!texts.length||texts.length>64||texts.some(t=>typeof t!=='string'||t.length>4000)||texts.reduce((n,t)=>n+t.length,0)>20000)return;
  const choices=m.mode==='choices',id=m.id;
  arabicPractice.readParts({parts:texts.map((text,i)=>({text,label:choices?'Choice '+(i+1):i?'Question context '+i:'Question'})),owner:frame,notify:message=>{if(frame.isConnected&&clubFrames.get(frame)===door)frame.contentWindow.postMessage({event:'arabic-status',id,message},'*')}});return
 }
 if(m.event==='sound'){shelf().sound=m.on===true;saveClub();return}
 if(m.event==='progress'){
  if(typeof m.value!=='string'||m.value.length>600000)return
  try{const v=JSON.parse(m.value);if(v&&typeof v==='object'&&!Array.isArray(v))door.on.progress?.(m.value,v)}catch{}
  return
 }
 if(m.event==='answer'&&typeof m.id==='string'&&/^[\w-]{1,40}$/.test(m.id)&&typeof m.right==='boolean'){
  clubBank.answer({game:door.game,id:m.id,right:m.right,help:m.help===true,ms:Number(m.ms)||0})
  if(typeof pilotExamGameChoice==='function'&&door.examLesson&&door.items?.includes(m.id))pilotExamGameChoice(door.examLesson,door.game,m.id,m.examChoice)
 }
 if(m.event==='done'){
  clubBank.done({game:door.game})
  if(typeof NileAccount==='object')NileAccount.recordEvent({kind:'game',action:'round-complete',code:'game:'+door.game,label:clubNames[door.game]||door.game,correct:m.right,total:m.total})
 }
 if(['return','school','done'].includes(m.event))door.on[m.event]?.(m)
})

// ---------- From a lesson. games:[{game:'penalty-shootout',items:['g1-t1-01',…],label:'المفعول به'}] in the lesson's own file.
const clubNames={'penalty-shootout':'Penalty Shootout','plural-crafting':'Plural Crafting','spot-the-foul':'Spot the Foul','egypt-treasure-map':'Treasure Map','era-draft-league':'Era Draft League','match-weather-report':'Match Weather','build-a-baller':'Build-a-Baller','team-doctor':'Team Doctor',kit:'Kit Room',mine:'Word Mine',egypt:'Egypt Craft',glitch:'Time Glitch',film:'Film Studio',cafe:'Nile Diner',pilot:'Rescue Egypt'}
for(const [k,{topic,title}] of Object.entries(openPack.about))clubNames[k]??=title||topic
const clubPack=k=>Object.hasOwn(bundles,k)?k:'tryouts'
const lessonGames=o=>(o.games||[]).filter(g=>!['film','pilot'].includes(g.game)||!pilotSmall)
function lessonDoor(o){
 const L=o.L,list=lessonGames(o)
 L.keep(d=>{d.at='door'});lessonPath.length=0;pairBeat=null
 pairScreen(3,`<div class="pkStage pkLow"><div class="pkPiece pkBack">${o.cover()}</div></div>`,`<div class="pkLines"><div class="pkBigText">Now use it in ${list.length>1?'a game':clubNames[list[0].game]}.</div></div><p class="pkSay" role="status"></p><div class="pkDo"></div>`,'pkDoor')
 pairOne('.pkDo').innerHTML=`<div class="pkMenu">${list.map((g,i)=>revBtn(clubNames[g.game]+(L.data.played?.[i]?' ✓':'')+' '+icon('next',19),`lessonGame('${o.id}',${i})`,i?'pill':'pill primary')).join('')}${o.school?.length?revBtn('School question',`lessonStart('${o.id}','q1')`,'link tiny'):revBtn('Back to lesson menu',`lessonStart('${o.id}','menu')`,'link tiny')}</div>`
}
// A round has at most eight questions. Where a lesson has more, the ones he does not know yet come first, and the next visit brings others.
const lessonRound=g=>g.items.length<9||clubPack(g.game)==='tryouts'?g.items:g.items.slice().sort((a,b)=>clubBank.knows(g.game,a)-clubBank.knows(g.game,b)).slice(0,8)
function lessonGame(id,i){
 const o=lessons[id],L=o.L,g=lessonGames(o)[i],keep=change=>L.keep(change)
 keep(d=>{d.door??=today();d.at='door'})
 const over=()=>{keep(d=>{(d.played??={})[i]??=today()});L.to(o.school?.length?'q1':'menu')}
 if(g.game==='film'||g.game==='pilot'){clubCore({...g,back:()=>L.to('door')},over);return}
 revMain('pilot',`<section class="pair pkRoom"><iframe title="${clubNames[g.game]}" sandbox="allow-scripts"></iframe></section>`,o.subject)
 clubOpen(pairOne('iframe'),clubPack(g.game),{start:g.game,part:{items:lessonRound(g),examLesson:id,label:g.label||clubNames[g.game],after:o.school?.length?'Now the school question':'Back to lesson menu'},saved:L.data.games?.[i]||null,on:{
  progress:value=>keep(d=>{(d.games??={})[i]=value}),return:()=>L.to('door'),school:over}})
}
