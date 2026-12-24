// Learn Mode shares the two local profiles, never the revision marks.
// The pair lesson is in pair.js. Every other lesson is a folder in midterm/lessons and shows up here by itself, in the order it gives.
const pilotLessons={a:{title:'Who gets the thanks?',subject:'ar',order:103,label:'المُثَنَّى',page:'ar17',cover:()=>pairPitch('thank')}}
const pilotAll=()=>({...pilotLessons,...lessons})
const pilotDue=k=>k==='a'?pairDue():lessonDue(k)
function pilotStart(k,at){if(k==='a')pairStart(at);else lessonStart(k,at)}
// Under each subject the tiles stand in groups, by the order numbers of the lessons.
const pilotGroups=[[100,'Rules'],[106.5,'Spelling and writing'],[110.5,'Reading texts'],[200,'Our land and weather'],[206.5,'Ancient Egypt'],[210.5,'What Egypt has']]
const pilotGroup=n=>pilotGroups.filter(g=>n>=g[0]).pop()[1]
function home(){
 const all=pilotAll(),names={ar:'Arabic',ss:'Social Studies'}
 const tile=k=>{
  const a=all[k]
  return `<button class="pTile p${a.subject==='ar'?'a':'w'}" data-pilot="${k}" onclick="pilotStart('${k}')"><div class="pArt">${a.cover().replace('<svg ','<svg preserveAspectRatio="xMidYMid slice" ')}</div><div class="pDesc"><small>${names[a.subject]}</small><strong>${a.title}</strong><span dir="rtl" lang="ar">${a.label}</span></div><div class="pGo">${k==='a'?pairLabel():lessonLabel(k)} ${icon('next',18)}</div></button>`
 }
 revMain('learn',`<div class="city pHome"><div class="sun"></div>${sky()}<div class="headline"><h1>Nile City</h1></div>
 <div class="pModes"><span>Learn Mode</span>${pilotSmall?'':revBtn('Exam Mode','examHome()','link')}</div>
 ${pilotHouse()}
 <div class="pJump">${['ar','ss'].map(s=>`<button onclick="document.getElementById('pS-${s}').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})">${names[s]}</button>`).join('')}</div>
 ${['ar','ss'].map(s=>{
  const mine=Object.keys(all).filter(k=>all[k].subject===s).sort((x,y)=>all[x].order-all[y].order)
  if(!mine.length)return ''
  const rows=[...new Set(mine.map(k=>pilotGroup(all[k].order)))].map(g=>[g,mine.filter(k=>pilotGroup(all[k].order)===g)])
  return `<h2 class="pSubject" id="pS-${s}">${names[s]}</h2>`+rows.map(([g,ks])=>`<h3 class="pGroup">${g}</h3><div class="pTiles pMany">${ks.map(tile).join('')}</div>`).join('')}).join('')}
 <div class="row launchrow center">${revBtn(icon('book',18)+' Learning notes','pilotNotes()')}${pilotSmall?'':revBtn(speaker()+' Listening stories','radioMenu()')+revBtn(icon('die')+' 15 games','originalCity()')}</div>${typeof offlineLine==='function'?offlineLine():''}</div>`,'home')
}
// The way to the clubhouse: missions, coins, garden and shop.
function pilotHouse(){
 if(typeof houseOpen!=='function')return ''
 const ready=clubBank.missions().filter(m=>m.ready).length
 return `<button class="pHouse" onclick="houseOpen('home')">${houseAvatar(clubBank.wear,48)}<span>Clubhouse<small>${ready?ready+' mission'+(ready>1?'s':'')+' ready':'Missions, garden and shop'}</small></span><b>${houseCoinIcon(24)} ${clubBank.coins}</b></button>`
}
function pilotNotes(){
 popup('Player '+(player+1)+' · Learn Mode',`<p>Ask for the idea in his own words first. Then ask for one short Arabic phrase. These are separate skills.</p>
 ${pairNotes()}${Object.values(lessons).sort((a,b)=>a.order-b.order).map(lessonNotes).join('')}
 <p>First answers stay on record across replays. A later check uses new examples on another local day.</p>
 <p>${lost?'Storage unavailable. Keep this tab open.':'Use this browser, file and player to keep progress.'}</p>
 ${backupRow()}${pilotSmall?'':revBtn('Exam notes','midReport()')}`)
}
