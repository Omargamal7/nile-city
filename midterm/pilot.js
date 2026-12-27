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
function home(){
 const all=pilotAll(),subjects=Object.keys(openPack.subjects),names=Object.fromEntries(subjects.map(s=>[s,openPack.subjects[s].name]))
 const paperJumps=all&&subjects.includes('en')?openPack.subjects.en.groups.map(([n,label],i)=>`<button onclick="document.getElementById('pEn-${i}')?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})">${label}</button>`).join(''):''
 const tile=k=>{
  const a=all[k]
  return `<button class="pTile p${a.subject==='ar'?'a':'w'}" data-pilot="${k}" onclick="pilotStart('${k}')"><div class="pArt">${a.cover().replace('<svg ','<svg preserveAspectRatio="xMidYMid slice" ')}</div><div class="pDesc"><small>${names[a.subject]}</small><strong>${a.title}</strong><span ${tongue(a.label)}>${a.label}</span></div><div class="pGo">${k==='a'?pairLabel():lessonLabel(k)} ${icon('next',18)}</div></button>`
 }
 revMain('learn',`<div class="city pHome"><div class="sun"></div>${sky()}<div class="headline"><h1>Nile City</h1></div>
 <div class="pModes"><span>Learn Mode</span>${pilotSmall||!Object.keys(revBank).length?'':revBtn('Exam Mode','examHome()','link')}</div>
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
