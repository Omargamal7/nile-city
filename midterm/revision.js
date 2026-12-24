const revNames={ar:'Arabic',ss:'Social Studies'}
const revSets={ar:[[2,13,'The Nile & solving problems'],[14,22,'Language & teamwork'],[23,30,'Diversity & poetry'],[31,33,'Term review']],ss:[[1,2,'Maps & resources'],[3,4,'History & connections'],[5,7,'Explain & compare']]}
let rs='ar',rid='ar2',rIndex=0,rView='',radioStep=0,radioUnit=1,radioBack=null,revZoom=1,revList=[],revPos=0,revReturn=null
const revData=()=>shelf().mid||(shelf().mid={marks:{},later:{},notes:{},pages:{}})
function revPage(id=rid){return revBank[id]}
function revIds(s){return Object.keys(revBank).filter(k=>k.startsWith(s))}
function revCount(k){return revBank[k].items.filter((_,j)=>revData().marks[k+'-'+j]).length}
function revTotal(s){return revIds(s).reduce((a,k)=>a+revPage(k).items.length,0)}
function revSeen(s){return revIds(s).reduce((a,k)=>a+revCount(k),0)}
function revNum(k=rid){return Number(k.slice(2))}
function revStart(s){let p=revData().pages[s];return (revIds(s).includes(p)&&revCount(p)<revPage(p).items.length?p:revIds(s).find(id=>revCount(id)<revPage(id).items.length))||revIds(s)[0]}
const rh=v=>String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
function revMain(view,markup,s=rs){
 stopVoice();resetScene(s==='ar'?0:s==='ss'?2:-1);rView=view
 document.title='Nile City · Midterm'
 main.innerHTML='<div class="revision">'+markup+'</div>'
 window.scrollTo(0,0)
}
function revBtn(label,code,style='pill tiny'){return `<button class="${style}" onclick="${code}">${label}</button>`}
function revVoice(key,title='Listen',cls='pill tiny'){
 return tracks['mid-'+key]?revBtn(speaker()+title,"reading('mid-"+key+"',this)",cls):''
}
function examHome(){
 revMain('city',`<div class="city midcity"><div class="sun"></div>${sky()}<div class="headline"><h1>Nile City</h1><p>Grade 5 &nbsp;·&nbsp; Exam Mode</p></div>
 <div class="ports midports">${['ar','ss'].map((s,i)=>`<button class="port" style="--c:${i?'#73ddc5':'#c7a7ff'}" onclick="midMenu('${s}')">${clubBuilding(i*2)}<span class="labelbox"><span><span class="port-title">${revNames[s]}</span><span class="port-sub">${revSeen(s)?revSeen(s)+' of '+revTotal(s)+' reviewed':revIds(s).length+' lessons · '+revTotal(s)+' tasks'}</span></span><span class="arrow">${icon('next')}</span></span></button>`).join('')}</div>
 <div class="row center launchrow">${revBtn(icon('back')+' Learn Mode','home()')}${revBtn(speaker()+' Listening stories','radioMenu()','pill primary')}${revBtn(icon('die')+' 15 games','originalCity()','pill')}${revData().last&&revPage(revData().last)?revBtn('Resume '+revNames[revData().last.slice(0,2)]+' · p. '+revNum(revData().last),'midLesson(revData().last)','pill'):''}</div></div>`,'home')
}
function revTop(back='home()',title='Nile City',more=''){
 return `<div class="spread learnnav">${revBtn(icon('back',18)+title,back,'link')}${more}</div>`
}
function midMenu(s){
 rs=s
 const first=revStart(s),count=revSeen(s)
 const links=revSets[s].map(([lo,hi,title])=>`<section class="revGroup"><h2>${title}</h2>${revIds(s).filter(k=>revNum(k)>=lo&&revNum(k)<=hi).map(k=>{
 const a=revPage(k),done=revCount(k)
 return `<button class="pageTile" data-rid="${k}" onclick="midLesson('${k}')"><span class="pageNo">${revNum(k)}</span><span><b>${a.title}</b>${AR(a.topic)}</span><small>${done===a.items.length?'Reviewed':done+'/'+a.items.length}</small></button>`
 }).join('')}</section>`).join('')
 revMain('menu',`<section class="scene pages">${revTop('examHome()','Exam Mode',revBtn('My progress','midReport()'))}
 <div class="spread menuhead"><div><span class="tag">Term 1 · ${revNames[s]}</span><h1>Pick a page</h1><p>${count} of ${revTotal(s)} tasks reviewed</p></div>${revBtn((count?'Continue':'Begin')+' · p. '+revNum(first)+icon('next',18),"midLesson('"+first+"')",'pill primary')}</div>
 <div class="row">${s==='ar'?revBtn(speaker()+' Listening','radioMenu(true)'):''}${revBtn('School sheet','showSheet("'+s+'1")'.replaceAll('"',"'"))}${s==='ss'?revBtn('School key',"showSheet('key1')"):''}</div><div class="pagegrid">${links}</div></section>`)
}
function showSheet(k=rid){
 let n=Number(k.match(/\d+/)[0]),code=k.replace(/[0-9]/g,''),max=code==='ar'?33:7
 popup((code==='key'?'School key':revNames[code])+' · '+n+'/'+max,`<div class="spread paperBtns">${n>1?revBtn('Previous',"showSheet('"+code+(n-1)+"')"):'<span></span>'}${revBtn('Zoom +','revZoomPage(this)')}${n<max?revBtn('Next',"showSheet('"+code+(n+1)+"')"):'<span></span>'}</div><div class="paperScroll"><img alt="Original school page ${n}" src="${revSheets[k]}"></div>${revBank[k]?revBtn('Lesson for page '+n,"modal.close();midLesson('"+k+"')",'pill primary'):''}`)
}
function revZoomPage(b){
 const im=modal.querySelector('img'),big=im.style.width==='210%'
 im.style.width=big?'100%':'210%';b.textContent=big?'Zoom +':'Zoom −';im.parentElement.scrollLeft=im.width
}
function midLesson(k){
 rs=k.slice(0,2);rid=k
 const a=revPage(),p=revNum(),v=revData()
 v.pages[rs]=k;v.last=k;saveClub()
 const act=rs==='ar'?(typeof labAR==='function'&&labAR(p)):(typeof labSS==='function'&&labSS(p))
 const j=a.items.findIndex((_,m)=>!v.marks[k+'-'+m])
 const saved=a.items.filter((_,i)=>v.later[k+"-"+i]).length
 const u=p<=13?1:p<=22?2:3
 revMain('lesson',`<div class="scene study revisionLesson">${revTop('midMenu(rs)',revNames[rs],revBtn(icon('book',18)+' Sheet · '+p,'showSheet()'))}
 <article class="screen"><div class="tag">Learn · Page ${p}</div><h1>${a.title}</h1><p class="lead">${a.hook}</p>
 <div id="voicebar" class="row">${revVoice('en-'+k,'English','link listen')}${revVoice('ar-'+k,'Arabic','link listen')}${playerControls(false)}</div>
 <div class="revBody"><div class="revExplain"><p>${a.teach}</p>${line(a.arabic,a.meaning)}
 ${rs==='ar'&&[2,3,13,22,23,24,25,30].includes(p)?revBtn(speaker()+' Listen to the story','listenPage('+u+',0,true)','pill colored'):''}</div>
 <div class="revExplain"><h3>Tap to hear a word</h3><div class="words">${a.words.map(([word,meaning],i)=>`<button class="gloss wordAudio" onclick="reading('mid-ar-${k}-w${i}',this)"><span class="wordPlay">${speaker()}</span>${AR(word)}<strong>${meaning}</strong></button>`).join('')}</div></div></div>
 ${k==='ar13'||k==='ar17'?`<div class="row pairLink">${revBtn(icon('next',18)+' Two of them? Which ending? Short lesson',"pilotStart('a')")}</div>`:''}
 ${Object.values(lessons).filter(o=>o.page===k).map(o=>`<div class="row pairLink">${revBtn(icon('next',18)+' '+o.title+' · Short lesson',`pilotStart('${o.id}')`)}</div>`).join('')}
 ${act?'<section class="miniact">'+act+'</section>':''}
 ${coachMenu(a)}
 <details class="worked" ontoggle="if(this.open && this.isConnected){const v=revData();(v.peek ||= {})['${k}-0']=true;saveClub()}"><summary>Show me a worked example</summary>${revModel(a.items[0])}</details>
 </article>
 <div class="spread revFoot">${saved?revBtn('Retry saved ('+saved+')','beginPlay(0,true)'):''}${revBtn('All '+a.items.length+' tasks','revPick()')}${revBtn((j===0?'Start practice':j<0?'Practise again':'Continue')+icon('next',18),'beginPlay('+Math.max(j,0)+')','pill primary')}</div></div>`)
}
function revModel(x){return `<div class="model">${AR(rh(x[0]))}${AR(rh(x[1]),'sample')}<p>${rh(x[2])}</p></div>`}
function revPick(){
 popup('Page '+revNum()+' · Choose a task',revPage().items.map((x,j)=>`<button class="taskpick" onclick="modal.close();beginPlay(${j})"><b>${j+1}${revData().marks[rid+'-'+j]?' ✓':''}</b><span dir="rtl" lang="ar">${rh(x[0])}</span></button>`).join(''))
}
function midReport(){
 const d=revData(),m=Object.values(d.marks)
 popup('Player '+(player+1)+' · Revision',`<h3>${m.length} tasks reviewed</h3><p>${m.filter(x=>x===1).length} right on the first try · ${m.filter(x=>x===2).length} solved with help · ${m.filter(x=>x===3).length} model answers explored</p>
 ${['ar','ss'].map(s=>revBtn(revNames[s]+' · '+revSeen(s)+' / '+revTotal(s),"modal.close();midMenu('"+s+"')")).join('')}
 <p>Open answers, writing and dictation are for practice. Arabic models are suggestions. The Social Studies answers use the school key. Book audio is computer generated.</p>
 <p>${lost?'Saving is unavailable. Keep this tab open.':'Progress and drafts stay in this browser, separately for each player.'}</p>${backupRow()}`)
}
function radioMenu(back=false){
 radioBack=back?'midMenu("ar")':'home()'
 revMain('radio',`<div class="scene reader">${revTop(back?"midMenu('ar')":'home()',back?'Arabic':'Nile City')}<h1>Listening stories</h1><p>Hear a line in Arabic. Picture it before you check the English.</p>
 <div class="radioCards">${revRadio.map((sec,j)=>`<button class="screen radioCard" onclick="listenPage(${j+1},0,false)">${sceneArt(['mine','kit','film'][j],j)}<b>Unit ${j+1} · ${sec.length-1} lines</b>${AR(sec[0][0])}<h3>${sec[0][1]}</h3></button>`).join('')}</div></div>`,'ar')
}
let radioInLesson=false,autoListen=false
function listenPage(u,j,lesson=false,play=false){
 radioUnit=u;radioStep=j;radioInLesson=lesson;autoListen=play
 const sec=revRadio[u-1],cur=sec[j],last=j===sec.length-1
 revMain('listen',`<div class="scene reader">${revTop(lesson?'midLesson(rid)':'radioMenu()',lesson?'Your lesson':'Stories',revBtn('Lines','chooseLine()'))}
 <article class="screen"><div class="spread"><span class="tag">Unit ${u} · ${j===0?'Title':j+' of '+(sec.length-1)}</span><span class="tag">PDF p. ${u+146}</span></div>
 <h1>${rh(sec[0][1])}</h1><progress class="radioProgress" max="${sec.length}" value="${j+1}"></progress>
 ${AR(rh(cur[0]),'radioLine')}
 <div class="row center">${revBtn(speaker()+' Arabic',"autoListen=false;reading('mid-ar-pass"+u+"-"+j+"',this)",'pill colored lineArabic')}${revBtn(speaker()+(play?'Playing story':'Play through'),"autoListen=true;reading('mid-ar-pass"+u+"-"+j+"',this)",'pill autoplay')}</div>
 ${playerControls(false)}
 <details class="worked"><summary>What does it mean?</summary><p>${rh(cur[1])}</p>${revVoice('en-pass'+u+'-'+j,'English')}</details>
 <p class="quiet">Arabic textbook · printed page ${145+u}. The vowels and translations are reading aids.</p></article>
 <div class="spread revFoot">${j?revBtn(icon('back',19)+' Line','listenPage(radioUnit,radioStep-1,radioInLesson)','link'):'<span></span>'}${last?revBtn('Back to lesson',lesson?'midLesson(rid)':"midLesson('"+['ar2','ar22','ar23'][u-1]+"')",'pill primary'):revBtn('Next line '+icon('next',18),'listenPage(radioUnit,radioStep+1,radioInLesson)','pill primary')}</div></div>`,'ar')
 if(play)document.querySelector('.autoplay').click()
}
function chooseLine(){
 popup('Choose a line',revRadio[radioUnit-1].map((pair,i)=>`<button class="taskpick" onclick="modal.close();listenPage(radioUnit,${i},radioInLesson)"><b>${i||'Title'}</b><span lang="ar" dir="rtl">${rh(pair[0])}</span></button>`).join(''))
}
playerAudio.addEventListener('ended',()=>{
 if(rView==='listen'&&autoListen&&activeVoice?.btn?.classList.contains('autoplay')&&radioStep+1<revRadio[radioUnit-1].length)listenPage(radioUnit,radioStep+1,radioInLesson,true)
},true)
const mapPins=[
 [[20,57],[72,23],[65,76],[29,5],[86,61],[62,42]],
 [[78,79],[32,28],[60,75],[10,86],[31,48],[51,48]],
 [[61,18],[18,18],[80,72],[73,10],[19,92],[29,57]],
 [[66,27],[48,12],[36,65],[71,15],[20,80],[11,52]],
 [[12,26],[52,10],[37,44],[70,45],[73,31],[61,75]]
]
function mapArt(idx){
 let map=rid==='ss1'?Math.floor(idx/6):rid==='ss2'&&idx<12?Math.floor(idx/6)+3:-1
 if(map<0)return ''
 let [x,y]=mapPins[map][idx%6]
 return `<figure class="mapArt"><div><img src="${revSheets['map'+map]}" alt="Worksheet map ${map+1}"><i style="left:${x}%;top:${y}%" aria-hidden="true"></i></div><figcaption>Map ${map+1} · Find ${ar(idx%6+1)} (${idx%6+1})</figcaption></figure>`
}
const revKey=()=>rid+'-'+rIndex
let revMiss=false,revDone=false,revGuided=false
function beginPlay(n,pending=false){
 revList=revPage().items.map((_,i)=>i).filter(i=>pending?revData().later[rid+'-'+i]:i>=n)
 if(!revList.length)return midLesson(rid)
 revPos=0;showPlay()
}
function showPlay(){
 rIndex=revList[revPos];revMiss=false;revDone=false
 const a=revPage(),x=a.items[rIndex],key=revKey(),q=key.replace('-','-q'),v=revData()
 revGuided=!!v.peek?.[key]
 const map=mapArt(rIndex)
 let opts=''
 if(x.length===4){
 const options=[x[1],...x[3]].map((text,i)=>({text,i}))
 for(let j=options.length-1;j>0;j--){const r=Math.floor(Math.random()*(j+1));[options[j],options[r]]=[options[r],options[j]]}
 opts=options.map(({text,i})=>`<button class="ans" onclick="pickRev(this,${i})" lang="ar" dir="rtl">${rh(text)}</button>`).join('')
 }else opts=`<p>Say it aloud or write it here. This is practice.</p><textarea maxlength="2500" aria-label="My own answer" dir="auto" placeholder="اكتب هنا…" oninput="revData().notes[revKey()]=this.value;saveClub()">${rh(v.notes[key])}</textarea>`+revBtn('Compare with a model','answerRev(false)','pill colored')
 v.current=key;v.last=rid;v.pages[rs]=rid;saveClub()
 revMain('play',`<div class="scene quiz">${revTop('midLesson(rid)','Lesson',revBtn(icon('book',17)+' Sheet · '+revNum(),'showSheet()'))}
 <article class="screen"><div class="spread"><span class="tag">${revNames[rs]} · ${rIndex+1} / ${a.items.length}</span>${revBtn('Jump to','revPick()','link tiny')}</div>
 <div class="road">${a.items.map((_,j)=>`<i class="${j===rIndex?'now':v.marks[rid+'-'+j]?'passed':''}"></i>`).join('')}</div>
 <div class="quizgrid ${map?'withmap':''}">${map}<div><div class="row hearq">${revVoice('ar-'+q,'Question')}${revBtn('Words','midWords()','link tiny')}</div>
 ${AR(rh(x[0]),'qText')}
 ${revCards[a.help?.[rIndex]]?revBtn("Show me how · "+revCards[a.help[rIndex]][1],"openCoach('"+a.help[rIndex]+"')","pill tiny coachAsk"):''}
 ${a.help?.[rIndex]==='dict'?`<div class="coachShelf">${revVoice('ar-dict-'+key,'Play practice sentence','pill primary')}<p>Listen, write, then compare. This is a practice sentence. Your teacher may use a different one.</p></div>`:''}
 ${sourceLink()}
 <div class="ansbox">${opts}</div></div></div>
 <div id="checkmsg" aria-live="polite"></div>${playerControls(false)}</article>
 <div class="spread revFoot">${revBtn(icon('back',17)+' Back','revPos?stepRev(-1):midLesson(rid)','link')}
 ${revBtn('Next '+icon('next',18),'skipRev()','pill primary goNext')}</div></div>`)
 document.querySelector('.goNext').innerHTML='Skip '+icon('next',18)
}
function midWords(){
 popup('Word guide',`<div class="words">${revPage().words.map(([word,meaning],i)=>`<button class="gloss wordAudio" onclick="reading('mid-ar-${rid}-w${i}',this)"><span class="wordPlay">${speaker()}</span>${AR(rh(word))}<strong>${rh(meaning)}</strong></button>`).join('')}</div>${playerControls(false)}`)
}
function pickRev(b,i){
 if(revDone)return
 stopVoice()
 if(i===0){b.classList.add('yes');answerRev(true);return}
 revMiss=true;b.disabled=true;b.classList.add('no')
 const v=revData();v.later[revKey()]=true;v.peek=v.peek||{};v.peek[revKey()]=true;saveClub()
 const x=revPage().items[rIndex]
 $('#checkmsg').innerHTML=`<p class="notice">Try once more. ${rh(x[2])}</p>${revVoice('en-'+rid+'-q'+rIndex,'English clue')}`
 $('#checkmsg').scrollIntoView({block:'nearest'})
}
function answerRev(marked){
 if(revDone)return
 stopVoice();revDone=true
 const v=revData(),key=revKey(),x=revPage().items[rIndex]
 if(!v.marks[key])v.marks[key]=marked?(revMiss||revGuided?2:1):3
 if(!revMiss)delete v.later[key]
 saveClub()
 document.querySelectorAll('.ans').forEach(b=>b.disabled=true)
 $('#checkmsg').innerHTML=`<section class="feedbackbox"><h3>${marked?revMiss?'You found it!':'That’s it!':rs==='ar'?'One possible answer':'Check your answer'}</h3>${AR(rh(x[1]),'sample')}<p>${rh(x[2])}</p><div class="row">${revVoice('en-'+rid+'-q'+rIndex,'Explanation')}${revBtn(v.later[key]?'Saved for later ✓':'Try again later','toggleLater(this)','link tiny')}</div></section>`
 $('.road .now').classList.add('passed')
 $('.goNext').innerHTML=(revPos===revList.length-1?'Finish':'Next')+icon('next',18)
 $('#checkmsg').scrollIntoView({block:'nearest'})
}
function toggleLater(b){const later=revData().later;later[revKey()]=!later[revKey()];b.textContent=later[revKey()]?'Saved for later ✓':'Try again later';saveClub()}
function stepRev(n){revPos+=n;showPlay()}
function skipRev(){
 if(!revDone){revData().later[revKey()]=true;saveClub()}
 if(revPos===revList.length-1||(revPos+1)%4===0)roundBreak()
 else stepRev(1)
}
function roundBreak(){
 const end=revPos===revList.length-1
 const v=revData(),marked=revCount(rid),a=revPage(),next=revIds(rs)[revIds(rs).indexOf(rid)+1],again=a.items.filter((_,i)=>v.later[rid+'-'+i]).length
 revMain('break',`<section class="scene reader"><article class="screen finishrev">${svg(200,104,group(100,50,1.3,prop('cup'))+group(45,51,.8,star)+group(155,51,.8,star))}
 <h1>${marked===a.items.length?'Page reviewed':'Time for a team talk'}</h1>
 <p>Page ${revNum()} · ${marked} of ${a.items.length} tasks reviewed</p><p class="quiet">${a.items.filter((_,j)=>v.marks[rid+'-'+j]===3).length} model comparisons · spoken and written answers are unscored</p>
 <div class="model">${AR(a.arabic)}<p>Cover the line and explain it. Can you give a different example?</p><details><summary>Check the meaning</summary>${a.meaning}</details></div>
 <div class="row center">${!end?revBtn('Keep going','stepRev(1)','pill primary'):marked<a.items.length?revBtn('Finish this page','midLesson(rid)','pill primary'):next?revBtn('Next lesson',"midLesson('"+next+"')",'pill primary'):''}
 ${again?revBtn('Retry '+again,'beginPlay(0,true)','pill colored'):''}${revBtn('Pages','midMenu(rs)')}${revBtn('Nile City','home()','link')}</div></article></section>`)
}

function coachMenu(a){
 const topics=[...new Set(a.help||[])].filter(t=>revCards[t])
 return topics.length?`<details class="coachShelf"><summary>Show me how · ${topics.length} short lessons</summary><div class="row">${topics.map(t=>revBtn(revCards[t][1],"openCoach('"+t+"')")).join('')}</div></details>`:''
}
function openCoach(t){
 if(rView==='play'&&!revDone){
  revGuided=true
  const v=revData();(v.peek ||= {})[revKey()]=true;saveClub()
 }
 const [term,title,lesson,example,meaning]=revCards[t]
 popup(title,`<section class="coachCard">${rView==='play'&&revPage().cue?`<p class="askCue"><strong>What to do</strong><br>${rh(revPage().cue[rIndex])}</p>`:''}<h3 lang="ar" dir="rtl">${term}</h3>${revVoice('en-coach-'+t,'Explain in English')}<p>${lesson}</p><div class="coachExample"><div lang="ar" dir="rtl">${example}</div><p dir="auto">${meaning}</p>${revVoice('ar-coach-'+t,'Hear the Arabic')}</div>${playerControls(false)}<button class="pill primary" onclick="modal.close()">${rView==='play'?'Try the question':'Back to lesson'}</button></section>`)
}
function sourceLink(){
 if(rs!=='ar')return ''
 const p=revNum()
 const ranges={10:[6,9],12:[7,11],15:[2,14],16:[3,15],17:[3,16],18:[3,17],19:[3,18],20:[3,19],24:[2,23],25:[4,24],26:[4,25],29:[1,28],30:[6,29],31:[9,30]}
 let dest=ranges[p]&&rIndex<=ranges[p][0]?ranges[p][1]:0
 if(p===31&&rIndex<3)dest=29
 if(p===31&&rIndex===14)dest=32
 if(p===32&&rIndex<5)dest=31
 return dest?revBtn('Read page '+dest,"showSheet('ar"+dest+"')",'link tiny coachAsk'):''
}
