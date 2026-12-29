// Learn Mode shares the two local profiles, never the revision marks.
// The pair lesson is in pair.js. Every other lesson is a folder in midterm/packs/g5t1/lessons and shows up here by itself, in the order it gives.
const pilotLessons=!openPack.pair?{}:{a:{title:'Who gets the thanks?',subject:'ar',order:103,label:'المُثَنَّى',page:'ar17',cover:()=>pairPitch('thank')}}
const lessonGroups=s=>openPack.subjects[s]?.groups||[]
const pilotAll=()=>({...pilotLessons,...lessons})
const pilotDue=k=>k==='a'?pairDue():lessonDue(k)
function pilotStart(k,at){if(k==='a')pairStart(at);else lessonStart(k,at)}
// Under each subject the tiles stand in groups, by the order numbers of the lessons (pack.json).
const pilotGroup=(s,n)=>lessonGroups(s).filter(g=>n>=g[0]).sort((a,b)=>a[0]-b[0]).pop()?.[1]||'Lessons'
// Written practice is an unscored local-only tool, never a game or a lesson answer.
const pilotWritingPaper=()=>!pilotSmall&&typeof writingStudioHTML==='string'&&typeof NileWritingStudio==='object'?(Number(openPack.grade)===5?2:Number(openPack.grade)===6?1:0):0
function pilotWritingButton(subject,group,i){
 const paper=pilotWritingPaper()
 if(subject!=='en'||!paper||group!=='Paper '+paper)return ''
 const label=paper===2?'Narrative writing':'Argumentative writing'
 return `<div class="row center" style="margin:8px 0 16px"><button class="pill primary" data-writing-paper="${paper}" onclick="pilotWritingOpen(${i})">Writing Studio · ${label}</button><small>Plan, draft and review · unscored · local only</small></div>`
}
function pilotWritingOpen(groupIndex){
 const paper=pilotWritingPaper(),groups=openPack.subjects.en?.groups||[]
 if(!paper||!Number.isInteger(groupIndex)||groups[groupIndex]?.[1]!=='Paper '+paper)return
 const back=()=>{home();requestAnimationFrame(()=>document.getElementById('pEn-'+groupIndex)?.scrollIntoView({block:'start'}))}
 revMain('writing',`<section aria-label="A-Level Writing Studio"><div id="writing-host"></div></section>`,'en')
 NileWritingStudio.mount({host:document.getElementById('writing-host'),grade:Number(openPack.grade),html:writingStudioHTML,guestSlot:()=>player,onClose:back})
}

// Temporary, date-scoped route into the existing A-Level games. Read the
// actual lesson links; do not create another question bank or change lesson state.
const pilotExamStart='2026-12-29',pilotExamEnd='2026-12-30'
function pilotExamPlan(){
 const day=today()
 if(day<pilotExamStart||day>pilotExamEnd||openPack.term!==1)return null
 const grade=Number(openPack.grade),paper=grade===5?2:grade===6?1:0
 if(!paper||openPack.id!=='g'+grade+'t1')return null
 const groups=grade===5?[
  ['Reading Detective','Reading',501,505,'english-evidence',()=> 'Reading Detective'],
  ['Vocabulary Quest','Vocabulary',506,511,'english-workshop',()=> 'Vocabulary Quest'],
  ['Story Studio and Writer’s Workshop','Writing',512,515,'english-workshop',n=>n===512?'Story Studio':'Writer’s Workshop']
 ]:[
  ['Reading Detective','Reading',601,604,'english-evidence',()=> 'Reading Detective'],
  ['Grammar Repair Shop and Writer’s Workshop','Grammar',605,612,'english-workshop',n=>n===610?'Writer’s Workshop':'Grammar Repair Shop'],
  ['Essay Architect','Essay',613,615,'english-workshop',()=> 'Essay Architect']
 ]
 const prefix=openPack.id+'-en-p'+paper+'-',byOrder=new Map(Object.values(lessons).filter(o=>o.subject==='en').map(o=>[o.order,o]))
 const sections=[]
 for(const [name,short,first,last,game,mode] of groups){
  if(!openPack.games.includes(game)||clubPack(game)!==game)return null
  const rows=[]
  for(let n=first;n<=last;n++){
   const o=byOrder.get(n),links=o&&lessonGames(o).filter(g=>g.game===game)
   if(!o||pilotGroup('en',o.order)!=='Paper '+paper||links.length!==1)return null
   const items=links[0].items
   if(!Array.isArray(items)||!items.length||items.some(id=>typeof id!=='string'||!id.startsWith(prefix)))return null
   rows.push({n,title:o.title,game,mode:mode(n),items})
  }
  sections.push({name,short,rows})
 }
 return {grade,paper,sections}
}
const pilotExamText=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
// Prototype answer evidence. Enrollment is disabled in account.js. Stage
// real marked choices from a normal explanation until its existing finish
// action, not a navigation/checkbox. Never send an unfinished lesson.
let pilotExamTrail=null
function pilotExamBeginLesson(id,first,target,explicit){
 if(typeof NileAccount!=='object'||!NileAccount.examProofEnabled()){pilotExamTrail=null;return}
 const plan=pilotExamPlan(),row=plan?.sections.flatMap(s=>s.rows).find(r=>'E'+r.n===String(id).toUpperCase())
 const gen=typeof NileAccount==='object'?NileAccount.gen():-1
 if(!row){pilotExamTrail=null;return}
 if(target===first){pilotExamTrail={id,gen,row:row.n,choices:[]};return}
 if(explicit||pilotExamTrail?.id!==id||pilotExamTrail?.gen!==gen)pilotExamTrail=null
}
function pilotExamChoice(id,name,index){
 if(!['use','fresh'].includes(name)||!Number.isInteger(index)||index<0)return
 const t=pilotExamTrail
 if(t?.id===id&&typeof NileAccount==='object'&&t.gen===NileAccount.gen()&&t.choices.length<64)t.choices.push({name,index})
}
// The enrolled exam checklist requires the authored fresh case even after a
// correct first answer. Ordinary (including disabled) lessons still skip it.
function pilotExamNeedsFresh(id){
 const t=pilotExamTrail
 return t?.id===id&&typeof NileAccount==='object'&&NileAccount.examProofEnabled()&&t.gen===NileAccount.gen()&&t.choices.some(c=>c.name==='use')&&!t.choices.some(c=>c.name==='fresh')
}
function pilotExamFinishLesson(id){
 const t=pilotExamTrail;pilotExamTrail=null
 if(t?.id!==id||typeof NileAccount!=='object'||t.gen!==NileAccount.gen())return
 if(!NileAccount.examProofEnabled()){NileAccount.noteExamProofProblem();return}
 if(!['use','fresh'].every(n=>t.choices.some(c=>c.name===n)))return
 for(const c of t.choices)NileAccount.recordExamChoice('lesson:E'+t.row+':'+c.name,c.index)
}
function pilotExamGameChoice(id,game,item,index){
 if(typeof NileAccount!=='object'||!NileAccount.examProofEnabled())return
 if(!Number.isInteger(index)||index<0)return
 const plan=pilotExamPlan(),row=plan?.sections.flatMap(s=>s.rows).find(r=>'E'+r.n===String(id).toUpperCase())
 if(row?.game===game&&row.items.includes(item)&&typeof NileAccount==='object')NileAccount.recordExamChoice('game:E'+row.n+':'+game+':'+item,index)
}

const pilotExamProofStatus=()=>typeof NileAccount==='object'&&NileAccount.examProofStatus()?'<p data-exam-proof-status role="status">'+pilotExamText(NileAccount.examProofStatus())+'</p>':''
function pilotExamShortcut(){
 const plan=pilotExamPlan();if(!plan)return ''
 return `<button class="pExamShortcut" data-aexam-paper="${plan.paper}" onclick="pilotExamOpen()"><span>Wed 30 Dec · A-Level English</span><strong>Paper ${plan.paper} exam practice</strong><small>15 direct game rounds · Grade ${plan.grade} ${icon('next',18)}</small></button>`
}
// External study-checklist links carry only the public lesson order. Always
// validate against the current grade, paper, date and exact existing game link.
function pilotExamLinked(){
 const m=/^#exam-E([0-9]{3})$/.exec(location.hash),plan=m&&pilotExamPlan()
 const row=plan?.sections.flatMap(s=>s.rows).find(r=>r.n===Number(m[1]))
 return row?{plan,row}:null
}
function pilotExamForgetLink(){
 if(/^#exam-E[0-9]{3}$/.test(location.hash)){
  try{history.replaceState(history.state,'',location.href.split('#')[0])}catch{}
 }
}
function pilotExamLinkedOpen({plan,row:r}){
 // One explicit Play tap, with account status visible first. A link never
 // starts scoring, chooses a profile, or silently submits an answer.
 revMain('learn',`<section class="scene pExamPage" aria-label="Linked English exam practice"><button class="link pExamBack" onclick="pilotExamOpen()">${icon('back',20)} All exam practice</button>
 <h1>English Paper ${plan.paper}</h1><p>Grade ${plan.grade} · Wed 30 Dec 2026</p>
 ${typeof NileAccount==='object'?NileAccount.statusBar():''}
 <section class="pExamGroup"><h2>${pilotExamText(r.title)}</h2><div class="pExamRows"><button class="pExamRound" data-aexam-order="${r.n}" onclick="pilotExamGame(${r.n})"><span><strong>Play ${r.mode}</strong><small>${r.items.length} exact lesson questions</small></span>${icon('next',20)}</button></div></section>
 <p>Opening this link does not complete the game or award coins.</p>${pilotExamProofStatus()}</section>`,'en')
}
window.addEventListener('hashchange',()=>{
 const linked=pilotExamLinked();if(linked)pilotExamLinkedOpen(linked)
})
// Account restore/sign-in may render home again; retain the exact selection.
// An explicit tap on the regular home brand, unlike that restore, exits it.
document.addEventListener('click',e=>{if(e.target.closest?.('nav .brand'))pilotExamForgetLink()},true)
function pilotExamOpen(){
 pilotExamForgetLink()
 const plan=pilotExamPlan();if(!plan){home();return}
 revMain('learn',`<section class="scene pExamPage" aria-label="English exam practice"><button class="link pExamBack" onclick="home()">${icon('back',20)} Nile City</button>
 <h1>English Paper ${plan.paper}</h1><p>Grade ${plan.grade} · Wed 30 Dec 2026</p><p>Pick a game and practice its exact lesson questions. Your usual lessons and rewards stay as they are.</p>${pilotExamProofStatus()}
 <div class="pExamJumps" role="group" aria-label="Jump to exam topic">${plan.sections.map((s,i)=>`<button onclick="document.getElementById('aExamGroup-${i}').scrollIntoView({block:'start'})">${s.short}</button>`).join('')}</div>
 ${plan.sections.map((s,i)=>`<section class="pExamGroup" id="aExamGroup-${i}"><h2>${s.name}</h2><div class="pExamRows">${s.rows.map(r=>`<button class="pExamRound" data-aexam-order="${r.n}" onclick="pilotExamGame(${r.n})"><span><strong>${pilotExamText(r.title)}</strong><small>${r.mode} · ${r.items.length} questions</small></span>${icon('next',20)}</button>`).join('')}</div></section>`).join('')}
 </section>`,'en')
}
function pilotExamGame(order){
 const plan=pilotExamPlan(),r=plan?.sections.flatMap(s=>s.rows).find(x=>x.n===order)
 if(!r){pilotExamOpen();return}
 // Use canonical game/IDs and ordinary clubBank scoring. Unlike lessonGame,
 // this standalone entry deliberately does not write the lesson's at/door/played state.
 revMain('pilot',`<section class="pair pkRoom pExamGame"><iframe title="${r.mode}" sandbox="allow-scripts"></iframe></section>`,'en')
 clubOpen(pairOne('iframe'),clubPack(r.game),{start:r.game,part:{items:r.items,label:r.mode,after:'Back to exam practice',examPractice:true,examLesson:'E'+r.n},on:{return:pilotExamOpen,school:pilotExamOpen}})
}

function home(){
 const linked=pilotExamLinked();if(linked){pilotExamLinkedOpen(linked);return}
 pilotExamForgetLink()
 const all=pilotAll(),subjects=Object.keys(openPack.subjects),names=Object.fromEntries(subjects.map(s=>[s,openPack.subjects[s].name]))
 const paperJumps=all&&subjects.includes('en')?openPack.subjects.en.groups.map(([n,label],i)=>`<button onclick="document.getElementById('pEn-${i}')?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})">${label}</button>`).join(''):''
 const tile=k=>{
  const a=all[k]
  return `<button class="pTile p${a.subject==='ar'?'a':'w'}" data-pilot="${k}" onclick="pilotStart('${k}')"><div class="pArt">${a.cover().replace('<svg ','<svg preserveAspectRatio="xMidYMid slice" ')}</div><div class="pDesc"><small>${names[a.subject]}</small><strong>${a.title}</strong><span ${tongue(a.label)}>${a.label}</span></div><div class="pGo">${k==='a'?pairLabel():lessonLabel(k)} ${icon('next',18)}</div></button>`
 }
 revMain('learn',`<div class="city pHome"><div class="sun"></div>${sky()}<div class="headline"><h1>Nile City</h1></div>
 <div class="pModes"><span>Learn Mode</span>${pilotSmall||!Object.keys(revBank).length?'':revBtn('Exam Mode','examHome()','link')}</div>
 ${pilotExamShortcut()}
 ${typeof NileAccount==='object'?NileAccount.statusBar():''}
 ${courseSwitch()}
 ${pilotSmall||!openPack.games.length?'':`<div class="row center">${revBtn(icon('die')+' Practice · '+gamesLabel(),'originalCity()','pill')}</div>`}
 ${pilotHouse()}
 <div class="pJump">${subjects.filter(s=>Object.values(all).some(o=>o.subject===s)).map(s=>`<button onclick="document.getElementById('pS-${s}').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})">${names[s]}</button>`).join('')}${paperJumps}</div>
 ${subjects.map(s=>{
  const mine=Object.keys(all).filter(k=>all[k].subject===s).sort((x,y)=>all[x].order-all[y].order)
  if(!mine.length)return ''
  const rows=[...new Set(mine.map(k=>pilotGroup(s,all[k].order)))].map(g=>[g,mine.filter(k=>pilotGroup(s,all[k].order)===g)])
  return `<h2 class="pSubject" id="pS-${s}">${names[s]}</h2>`+rows.map(([g,ks],i)=>`<h3 class="pGroup" ${s==='en'?'id="pEn-'+i+'"':''}>${g}</h3>${pilotWritingButton(s,g,i)}<div class="pTiles pMany">${ks.map(tile).join('')}</div>`).join('')}).join('')}
 <div class="row launchrow center">${revBtn(icon('book',18)+' Learning notes','pilotNotes()')}${pilotSmall?'':(revRadio.length?revBtn(speaker()+' Listening stories','radioMenu()'):'')+revBtn(icon('die')+' '+gamesLabel(),'originalCity()')}</div>${typeof offlineLine==='function'?offlineLine():''}</div>`,'home')
}
// The way to the clubhouse: missions, coins, garden and shop.
function pilotHouse(){
 if(typeof houseOpen!=='function')return ''
 const ready=clubBank.missions().filter(m=>m.ready).length
 return `<button class="pHouse" onclick="houseOpen('home')">${houseAvatar(clubBank.wear,48)}<span>Clubhouse<small>${ready?ready+' mission'+(ready>1?'s':'')+' ready':'Missions, garden and shop'}</small></span><b>${houseCoinIcon(24)} ${clubBank.coins}</b></button>`
}
function pilotNotes(){
 popup('Player '+(player+1)+' · Learn Mode',`<p>${openPack.subjects.ar||openPack.subjects.ss?'Ask for the idea in his own words first. Then ask for one short Arabic phrase. These are separate skills.':'Ask the learner to explain the idea in English, then try the short practice game.'}</p>
 ${openPack.pair?pairNotes():''}${Object.values(lessons).sort((a,b)=>a.order-b.order).map(lessonNotes).join('')}
 <p>First answers stay on record across replays. A later check uses new examples on another local day.</p>
 <p>${lost?'Storage unavailable. Keep this tab open.':'Use this browser, file and player to keep progress.'}</p>
 ${backupRow()}${pilotSmall||!Object.keys(revBank).length?'':revBtn('Exam notes','midReport()')}`)
}
