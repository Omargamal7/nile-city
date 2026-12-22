// A pupil can explore the lesson, try the game, then return to the same round.
const districts=[
 {name:'Arabic',tag:'اللغة العربية',accent:'#c7a7ff',list:['penalty-shootout','film','plural-crafting','kit','spot-the-foul','mine']},
 {name:'Maths',tag:'Decimal prices',accent:'#ffcb65',list:['cafe']},
 {name:'Social Studies',tag:'الدراسات الاجتماعية',accent:'#73ddc5',list:['match-weather-report','pilot','egypt','egypt-treasure-map','glitch','era-draft-league']},
 {name:'Science',tag:'Bones & growth',accent:'#ff997f',list:['build-a-baller','team-doctor']}
]
const titles={film:'Film Studio',cafe:'Nile Diner',pilot:'Rescue Egypt','penalty-shootout':'Penalty Shootout','plural-crafting':'Plural Crafting',kit:'Kit Room','spot-the-foul':'Spot the Foul',mine:'Word Mine','match-weather-report':'Match Weather',egypt:'Egypt Craft','egypt-treasure-map':'Treasure Map',glitch:'Time Glitch','era-draft-league':'Era Draft League','build-a-baller':'Build-a-Baller','team-doctor':'Team Doctor'}
const coreIds=['film','cafe','pilot']
const questions={film:'Can one word change the whole movie?',cafe:'Would you spot the wrong change?',pilot:'Can you find a tent without an address?'}
const pictureKeys={film:0,cafe:0,pilot:0,'match-weather-report':1,egypt:3,glitch:1,'era-draft-league':3,'build-a-baller':2,'team-doctor':0,'spot-the-foul':3,'plural-crafting':2,kit:3,mine:2}
const room=document.createElement('div')
room.id='matchroom';room.hidden=true;document.body.append(room)
let district=0,clubId='',clubStep=0,roundFrame=null
const districtsInOrder=[0,2,1,3]
const getClubData=p=>{try{const v=JSON.parse(localStorage.getItem('nileClub.extra.'+p)||'{}');if(v&&typeof v==='object'&&!Array.isArray(v))return v}catch{lost=true}return {}}
const shelves=[getClubData(0),getClubData(1)]
function saveClub(){try{localStorage.setItem('nileClub.extra.'+player,JSON.stringify(shelves[player]))}catch{lost=true}}
const shelf=()=>shelves[player]
const pack=k=>Object.hasOwn(bundles,k)?k:'tryouts'
function statsOf(k){
 const record=shelf()[pack(k)]||{}
 const rec=record.games?.[k]
 const first=Number(rec?.first)||0,total=Number(rec?.total)||0
 const levels=Array.isArray(record.tiersCompleted)?record.tiersCompleted.filter(Boolean).length:0
 const played=Number(record.totalPlayed)||0
 const best=Math.min(100,Number(record.bestAccuracy)||0)
 const inProgress=record.runs?.[k]&&!record.runs[k].fin
 return {rec,levels,played,best,first,total,inProgress}
}
const favourites=()=>Object.keys(titles).filter(k=>shelf().likes?.[k]===true)
function markFavourite(k){
 const v=shelf(); v.likes=v.likes||{};v.likes[k]=!v.likes[k];saveClub()
 const b=document.querySelector('[data-like="'+k+'"]')
 if(b){b.setAttribute('aria-pressed',String(v.likes[k]));b.setAttribute('aria-label',(v.likes[k]?'Remove favourite ':'Save favourite ')+titles[k])}
}
function clearRoom(){
 if(roundFrame){roundFrame=null;room.replaceChildren()}
 room.hidden=true;document.querySelector('nav').hidden=false
}
function resetScene(i){
 stopVoice();clearRoom()
 tutor.hidden=true;tutor.innerHTML='';main.hidden=false;game=-1;nav()
 district=i;document.body.dataset.game=i
}
function home(){
 resetScene(-1)
 main.innerHTML=`<div class="city"><div class="sun"></div>${sky()}
 <div class="headline"><h1>Nile City</h1><p>Which subject will you play today?</p></div>
 <div class="ports clubports">${districtsInOrder.map(i=>{
  const d=districts[i]
  return `<button class="port" data-club="${i}" style="--c:${d.accent}" onclick="${i===1?'teach(1)':'showClub('+i+')'}">${clubBuilding(i)}
   <span class="labelbox"><span><span class="port-title">${d.name}</span><span class="port-sub">${i===0||i===2?'<b lang="ar" dir="rtl">'+d.tag+'</b>':d.tag}</span></span><span class="arrow">${icon('next',22)}</span></span></button>`
 }).join('')}</div>
 <div class="clubrow"><button class="pill primary" onclick="openStory('penalty-shootout')">${icon('next',20)} Try a penalty kick</button>
 <button class="pill" onclick="myShelf()">${icon('book',19)} My games</button></div></div>`
 window.scrollTo(0,0)
}
function tinyStatus(k){
 const n=coreIds.indexOf(k)
 if(n>=0){const p=progress(n);return p.level?labels[p.level]:''}
 const s=statsOf(k)
 if(s.inProgress)return 'In progress'
 if(s.total)return s.first+' / '+s.total+' first try'
 if(s.levels)return s.levels+' / 3 rounds'
 return ''
}
function myShelf(){
 const fav=favourites()
 const followed=Object.keys(titles).filter(k=>tinyStatus(k)||shelf().viewed?.[k])
 const jump=k=>`<button class="choice" onclick="modal.close();openStory('${k}')"><span>${titles[k]}</span><small>${tinyStatus(k)||'Lesson'}</small></button>`
 popup('My games',`<h3>Favourites</h3>${fav.map(jump).join('')||'<p>Tap a star beside a game to keep it here.</p>'}<h3>Visited</h3>${followed.map(jump).join('')||'<p>Visit a lesson to add it to your list.</p>'}<h3>Pick a subject</h3><div class="row">${districtsInOrder.map(i=>`<button class="pill tiny" onclick="modal.close();showClub(${i})">${districts[i].name}</button>`).join('')}</div>`)
}
function starBtn(k){
 const on=favourites().includes(k)
 return `<button data-like="${k}" class="starbtn" aria-label="${on?'Remove favourite ':'Save favourite '}${titles[k]}" aria-pressed="${on}" onclick="markFavourite('${k}')">${svg(46,46,group(23,23,1,star))}</button>`
}
function showClub(i){
 resetScene(i)
 const d=districts[i]
 main.innerHTML=`<section class="scene clubPage"><div class="spread"><button class="link" onclick="home()">${icon('back')} Nile City</button><button class="pill tiny" onclick="myShelf()">My games</button></div>
 <h1>${d.name}</h1><p>Pick a story to explore before you play.</p><div class="clubGrid">${d.list.map(k=>{
 const intro=stories[k],status=tinyStatus(k),ar=i===0||i===2
 return `<article class="clubCard">${starBtn(k)}<button class="goStory" data-story="${k}" onclick="openStory('${k}')">
 ${sceneArt(k,pictureKeys[k]||0)}
 <span class="cardtext"><span class="spread"><b>${titles[k]}</b>${icon('next')}</span>
 <span>${intro?intro.title:questions[k]}</span>
 <span class="cardtail"><span ${ar?'lang="ar" dir="rtl"':''}>${intro?intro.topic:games[i].topic}</span>${status?'<small>'+status+'</small>':''}</span></span></button></article>`
 }).join('')}</div></section>`
 window.scrollTo(0,0)
}
function openStory(k,back=false){
 if(!back)clearRoom()
 const i=districts.findIndex(d=>d.list.includes(k))
 district=i;clubId=k
 const v=shelf();v.viewed=v.viewed||{};v.viewed[k]=true;saveClub()
 if(coreIds.includes(k)){teach(i);return}
 game=-1;nav();document.body.dataset.game=i
 document.querySelector('nav').hidden=false;room.hidden=true
 main.hidden=true;tutor.hidden=false
 const d=districts[i],s=stories[k], bilingual=!!s.words.length
 tutor.innerHTML=`<div class="scene study clubStudy">
 <div class="spread learnnav"><button class="link" onclick="showClub(district)">${icon('back')}${d.name}</button>
 <div class="row">${starBtn(k)}<button class="pill primary tiny startRound" onclick="playClub()">${back?'Resume game':statsOf(k).inProgress?'Continue game':'Play game'} ${icon('next',17)}</button></div></div>
 <article class="screen"><div class="spread"><span class="tag">${titles[k]}</span><span class="topic" ${bilingual?'lang="ar" dir="rtl"':''}>${s.topic}</span></div>
 <h1 tabindex="-1">${s.title}</h1><p class="lead">${s.why}</p>
 <div id="voicebar" class="row"><button class="link listen" onclick="readStep('en',this)">${speaker()} Listen in English</button>${bilingual?`<button class="link listen" onclick="readStep('ar',this)">${speaker()} Hear Arabic</button>`:''}${playerControls()}</div>
 <div class="teachpane"><div id="picture"></div><div id="teaching" aria-live="polite"></div></div>
 <div class="hands"><strong>Try it together</strong><p>${s.try}</p></div>
 </article>
 <div class="spread lessonNav"><button class="link" id="prior" onclick="clubStep?moveStep(clubStep-1):showClub(district)">${icon('back',17)} Back</button>
 <div class="meter">${times(s.steps.length,()=>'<i></i>')}</div><button id="ahead" class="pill primary" onclick="advanceClub()"></button></div>
 <details class="credit"><summary>Lesson source</summary><p>${s.source}</p></details></div>`
 moveStep(back?clubStep:0)
 window.scrollTo(0,0)
}
function readStep(lang,btn){reading(lang+'-'+clubId+'-'+clubStep,btn)}
function schoolText(s){return s.replace(/[\u0600-\u06ff][\u0600-\u06ff\s]*/g,v=>'<bdi lang="ar" dir="rtl">'+v.trim()+'</bdi>'+(v.endsWith(' ')?' ':''))}
function moveStep(n){
 stopVoice()
 const s=stories[clubId],part=s.steps[n],k=clubId
 clubStep=n
 const read=$('#voicebar .spoken');read.hidden=true;read.open=false
 $('#voicebar .voiceMessage').textContent=''
 $('#picture').innerHTML=sceneArt(k,n)+`<div class="switches">${s.steps.map((p,j)=>`<button class="pill tiny" aria-pressed="${j===n}" onclick="moveStep(${j})">${p.tab}</button>`).join('')}</div>`+(part.ar?line(part.ar.replace(/\*([^*]+)\*/g,'<mark>$1</mark>'),part.meaning):'')
 $('#teaching').innerHTML=`<p class="tag">Step ${n+1} of ${s.steps.length}</p><h2>${part.focus}</h2><p>${part.explain}</p><div class="schoolHint">${schoolText(part.note)}</div>
 ${s.words.length?`<div class="row recallBar"><button class="pill tiny" onclick="clubWords()">${speaker()} Word guide</button><button class="link tiny" onclick="readFromPanel('${k}',this)">${speaker()} Hear this line</button></div>`:''}`
 document.querySelectorAll('.lessonNav .meter i').forEach((el,j)=>el.className=j<n?'done':j===n?'active':'')
 $('#ahead').innerHTML=(n+1===s.steps.length?(roundFrame?'Resume game':'Play game'):'Next step')+icon('next',17)
}
function readFromPanel(k,btn){reading('ar-'+k+'-'+clubStep,btn)}
function advanceClub(){
 if(clubStep+1<stories[clubId].steps.length){moveStep(clubStep+1);window.scrollTo(0,0)}
 else playClub()
}
function clubWords(){
 const k=clubId,s=stories[k]
 popup('Hear the words',`<p>Tap a word, say it back, then find it in the story.</p><div class="words">${s.words.map(([ar,en],j)=>`<button class="gloss wordAudio" onclick="reading('ar-${k}-term-${j}',this)"><span class="wordPlay">${speaker()}</span>${AR(ar)}<strong>${en}</strong></button>`).join('')}</div>${playerControls(false)}`)
}
function playClub(){
 stopVoice()
 tutor.hidden=true;main.hidden=true;room.hidden=false;document.querySelector('nav').hidden=true
 window.scrollTo(0,0)
 if(roundFrame)return
 const k=clubId,name=pack(k)
 room.innerHTML=`<div class="matchbar spread"><button class="link" onclick="showClub(district)">${icon('back',18)} ${districts[district].name}</button>
 <b>${titles[k]}</b><button class="pill tiny" onclick="openStory(clubId,true)">${icon('book',18)} Lesson</button></div><iframe title="${titles[k]}" sandbox="allow-scripts"></iframe>`
 // Only this player's game record passes to the frame. The frame cannot access local storage.
 const frame=roundFrame=room.querySelector('iframe')
 const saved=JSON.stringify(JSON.stringify(shelf()[name]||null)).replace(/</g,'\\u003c')
 const hooks=`<script>
 const clubStart=${JSON.stringify(k)},clubExit=()=>parent.postMessage({event:'return'},'*');
 let clubValue=${saved};
 const clubStore={
  getItem:()=>clubValue,
  setItem:(_,value)=>{clubValue=value;parent.postMessage({event:'progress',value},'*')}
 };
 document.addEventListener('click',e=>{if(e.target.closest('[data-return]')){e.preventDefault();clubExit()}})
 <\/script>`
 frame.srcdoc=bundles[name].replace('<head>',()=>'<head>'+hooks)
}
window.addEventListener('message',event=>{
 if(!roundFrame||event.source!==roundFrame.contentWindow)return
 const msg=event.data
 if(msg?.event==='return'){showClub(district);return}
 if(msg?.event!=='progress'||typeof msg.value!=='string'||msg.value.length>600000)return
 try{
  const obj=JSON.parse(msg.value)
  if(!obj||typeof obj!=='object'||Array.isArray(obj))return
  shelf()[pack(clubId)]=obj;saveClub()
 }catch{}
})
function clubReport(){
 const f=favourites()
 return `<h3>Favourite games</h3><p>${f.map(k=>titles[k]).join(' · ')||'Tap a star beside a game to save it here.'}</p>
 <h3>Practice rounds</h3>
 <p class="quiet">Round results and first tries use different measures. A retry helps with practice. These games do not award a later-day recall mark.</p>
 ${[0,2,3].map(i=>`<section class="ledger" style="--shade:${districts[i].accent}"><h3>${districts[i].name}</h3>${districts[i].list.filter(k=>stories[k]).map(k=>{
 const s=statsOf(k),remark=s.rec?.miss?.[0],like={yes:'Play again',maybe:'Maybe',no:'No'}[s.rec?.rating]
 const clean=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
 return `<details class="entry"><summary>${titles[k]} · ${s.played?s.levels+'/3 tiers':s.total?s.first+'/'+s.total+' first try':s.inProgress?'In progress':shelf().viewed?.[k]?'Visited':'New'}</summary>
 ${s.played?'<p>'+s.played+' rounds · Best accuracy '+s.best+'%</p>':''}
 ${remark?'<p>Revisit · '+clean(remark)+'</p>':''}${like?'<p>Would play again · '+clean(like)+'</p>':''}
 <p>${stories[k].try}</p><small>${stories[k].source}</small></details>`
 }).join('')}</section>`).join('')}
 <p class="quiet">Copy and restore below apply only to the three original games. All other results stay in this browser.</p>`
}
