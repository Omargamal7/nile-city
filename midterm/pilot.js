// Learn Mode shares the two local profiles, never the revision marks.
// The pair lesson is in pair.js. Every other lesson is a folder in midterm/lessons and shows up here by itself, in the order it gives.
const pilotLessons={a:{title:'Who gets the thanks?',subject:'ar',order:103,label:'المُثَنَّى',page:'ar17',cover:()=>pairPitch('thank')}}
const pilotAll=()=>({...pilotLessons,...lessons})
const pilotDue=k=>k==='a'?pairDue():lessonDue(k)
function pilotStart(k,at){if(k==='a')pairStart(at);else lessonStart(k,at)}
function home(){
 const all=pilotAll(),names={ar:'Arabic',ss:'Social Studies'}
 const tile=k=>{
  const a=all[k]
  return `<button class="pTile p${a.subject==='ar'?'a':'w'}" data-pilot="${k}" onclick="pilotStart('${k}')"><div class="pArt">${a.cover().replace('<svg ','<svg preserveAspectRatio="xMidYMid slice" ')}</div><div class="pDesc"><small>${names[a.subject]}</small><strong>${a.title}</strong><span dir="rtl" lang="ar">${a.label}</span></div><div class="pGo">${k==='a'?pairLabel():lessonLabel(k)} ${icon('next',18)}</div></button>`
 }
 revMain('learn',`<div class="city pHome"><div class="sun"></div>${sky()}<div class="headline"><h1>Nile City</h1></div>
 <div class="pModes"><span>Learn Mode</span>${pilotSmall?'':revBtn('Exam Mode','examHome()','link')}</div>
 ${['ar','ss'].map(s=>{
  const mine=Object.keys(all).filter(k=>all[k].subject===s).sort((x,y)=>all[x].order-all[y].order)
  return mine.length?`<h2 class="pSubject">${names[s]}</h2><div class="pTiles ${mine.length>2?'pMany':''}">${mine.map(tile).join('')}</div>`:''}).join('')}
 <div class="row launchrow center">${revBtn(icon('book',18)+' Learning notes','pilotNotes()')}${pilotSmall?'':revBtn(speaker()+' Listening stories','radioMenu()')+revBtn(icon('die')+' 15 games','originalCity()')}</div></div>`,'home')
}
function pilotNotes(){
 popup('Player '+(player+1)+' · Learn Mode',`<p>Ask for the idea in his own words first. Then ask for one short Arabic phrase. These are separate skills.</p>
 ${pairNotes()}${Object.values(lessons).sort((a,b)=>a.order-b.order).map(lessonNotes).join('')}
 <p>First answers stay on record across replays. A later check uses new examples on another local day.</p>
 <p>${lost?'Storage unavailable. Keep this tab open.':'Use this browser, file and player to keep progress.'}</p>
 ${pilotSmall?'':revBtn('Exam notes','midReport()')}`)
}
