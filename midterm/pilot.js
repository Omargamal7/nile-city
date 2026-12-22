// Learn Mode shares the two local profiles, never the revision marks.
const pilotLessons={
 a:{title:'Who gets the thanks?',subject:'Arabic',label:'المُثَنَّى',art:pairPitch,cover:'thank',page:'ar18',tag:'Be the replay director',keys:['Your call','Two names for a pair','Movie replay','A new delivery','Finish the line','Your microphone','Two letters','A change of job','Trophy trouble','Make the catch']},
 w:{title:'Pack for kick-off',subject:'Social Studies',label:'الطَّقْس وَالْمُنَاخ',art:weatherPitch,cover:'start',page:'ss6',tag:'Plan the match',keys:['Pack the kit','At kick-off','Over many years','Pick a month','Report from the beach','Your microphone','Weather','Climate','Snow on the mountain','Check the records']}
}
const pilotQs={
 a0:['wait',['Two players run in','Coach thanks both'],1,'thank','enter'],
 w0:['start',['Pack rain jackets','Leave jackets at home'],0,'rain','rain'],
 a3:['books',['The school','The two books'],1,'books','books','','books'],
 w3:['kite',['30 years of wind records','Today’s wind speed'],0,'kite','kite'],
 a4:['books',['booksA','booksB'],1,'books','books','اِشْتَرَيْتُ …','bought'],
 w4:['kite',['climate','weather'],1,'kite','years','','kite'],
 a6:['',['agent','after','object'],2,'','','كَتَبَ الطَّالِبَانِ رِسَالَتَيْنِ.'],
 a7:['',['agent','object','predicate'],0,'','','وَصَلَتِ الرِّسَالَتَانِ.'],
 w6:['',['long','short'],1,'','','مَا الْمَقْصُودُ بِالطَّقْسِ؟'],
 w7:['',['long','short'],0,'','','مَا الْمَقْصُودُ بِالْمُنَاخِ؟'],
 at:['cups',['cupsA','cupsB'],0,'cups','cups','سَقَطَتِ …','fell'],
 au:['cups',['cupsA','cupsB'],1,'cups','cups','أَمْسَكْتُ …','caught'],
 wt:['snow',['Yes, one morning','No, more winters'],1,'snow','snow'],
 wu:['snow',['weather','climate'],1,'years','years']
}
const pilotSteps=['0','1','2','3','4','5','6','7','t','u']
let pm='',ps=0
const pilotData=k=>{const s=shelf();s.pilots??={};return s.pilots[k]??={pos:0,tries:{},done:{},support:{}}}
const pilotName=k=>pilotLessons[k].title
const pilotDue=k=>{const d=pilotData(k);return d.finished&&d.finished<today()&&!d.reviewed}
const pilotSay=(key,lang='en',label='Listen')=>revVoice(lang+'-pilot-'+key,label,'pill tiny pSound')
function home(){
 revMain('learn',`<div class="city pHome"><div class="sun"></div>${sky()}<div class="headline"><h1>Nile City</h1></div>
 <div class="pModes"><span>Learn Mode</span>${pilotSmall?'':revBtn('Exam Mode','examHome()','link')}</div>
 <div class="pTiles">${['a','w'].map(k=>{
 const a=pilotLessons[k],d=pilotData(k),due=pilotDue(k)
 return `<button class="pTile p${k}" data-pilot="${k}" onclick="pilotStart('${k}')"><div class="pArt">${a.art(a.cover).replace('<svg ','<svg preserveAspectRatio="xMidYMid slice" ')}</div><div class="pDesc"><small>${a.subject}</small><strong>${a.title}</strong><span dir="rtl" lang="ar">${a.label}</span></div><div class="pGo">${due?'New challenge':d.replaying&&d.pos?'Continue':d.finished?'Play again':d.pos?'Continue':'Start'} ${icon('next',18)}</div></button>`
 }).join('')}</div>
 <div class="row launchrow center">${revBtn(icon('book',18)+' Learning notes','pilotNotes()')}${pilotSmall?'':revBtn(speaker()+' Listening stories','radioMenu()')+revBtn(icon('die')+' 15 games','originalCity()')}</div></div>`,'home')
}
function pilotStart(k,from){
 pm=k
 const d=pilotData(k)
 ps=from??(pilotDue(k)?Math.max(8,d.pos):d.finished&&!d.replaying?0:d.pos)
 if(ps===0&&d.finished)d.replaying=true
 pilotShow()
}
function pilotNotes(){
 popup('Player '+(player+1)+' · Learn Mode',`<p>Ask for the idea in his own words first. Then ask for one short Arabic phrase. These are separate skills.</p>
 ${['a','w'].map(k=>{
 const d=pilotData(k)
 return `<section class="pLedger p${k}"><h3>${pilotName(k)}</h3>${[['0','Opening decision'],['3','New situation'],['4','Arabic choice'],['6','School question 1'],['7','School question 2'],['t','Later check 1'],['u','Later check 2']].map(([s,label])=>{
 const t=d.tries[s];return `<div><b>${label}</b><span>${!t?'—':(t.right?(t.hint?'With clue':'First try'):(d.done[s]?'After retry':'Try again'))+(t.meaning?' · English':'')}</span></div>`}).join('')}
 <p>${d.model?'Spoken example opened. ':''}${d.reviewed?'Later check played '+d.reviewed:d.finished?(pilotDue(k)?'New check ready':'Come back another day for a new check.'):'Spoken answers are unscored.'}</p>
 <p><b>Ask away from the screen</b><br>${k==='a'?'Two students arrive. A teacher greets them. Which ending changes? Why?':'One morning was foggy. Is that enough to describe a typical winter? Why?'}</p></section>`}).join('')}
 <p>First answers stay on record across replays. English marks an instruction translation. Using audio alone counts as listening, never a hint. A later check uses new examples on another local day.</p>
 <p>${lost?'Storage unavailable. Keep this tab open.':'Use this browser, file and player to keep progress.'}</p>
 ${pilotSmall?'':revBtn('Exam notes','midReport()')}`)
}
function pilotLine(key,gloss=''){
 const txt=pilotAr[key]
 return `<div class="pLine"><div lang="ar" dir="rtl">${txt.replace(/(اللاَّعِبَانِ|اللَّاعِبَانِ|اللَّاعِبَيْنِ|الْيَوْمَ|عَادَةً|الْكِتَابَانِ|الْكِتَابَيْنِ|الْكَأْسَانِ|الْكَأْسَيْنِ)/g,'<mark>$1</mark>')}</div>${gloss?'<p>'+gloss+'</p>':''}${pilotSay(key,'ar','Hear Arabic')}</div>`
}
function pilotFrame(content,art='',heading=''){
 const a=pilotLessons[pm],d=pilotData(pm)
 const inReview=ps>=8
 const n=inReview?ps-7:ps+1,max=inReview?2:8
 d.pos=ps;saveClub()
 revMain('pilot',`<section class="pGame p${pm}"><div class="spread pNav">${revBtn(icon('back',17)+' Learn Mode','home()','link')}<strong>${inReview?'Later check':a.subject} · ${n} / ${max}</strong></div>
 <div class="pTrack">${times(max,i=>'<i class="'+(i<n?'on':'')+'"></i>')}</div>
 <article class="screen"><h1 tabindex="-1">${heading||a.keys[ps]}</h1>${art?`<div class="pArt">${a.art(art)}</div>`:''}
 <div class="pContent">${content}</div>${playerControls(false)}</article>
 <div class="spread pBottom">${ps>0&&ps!==8?revBtn(icon('back',16)+' Back','pilotGo(-1)','link'):''}${revBtn('Start over',"pilotStart('"+pm+"',"+(inReview?8:0)+")",'link tiny')}</div></section>`,pm==='a'?'ar':'ss')
 document.querySelector('.pGame h1').focus({preventScroll:true})
}
function pilotGo(n){ps+=n;pilotShow()}
const pilotNext=(title='Next')=>revBtn(title+icon('next',19),((pm==='a'&&ps===2)||(pm==='w'&&ps===3))&&title!=='Next'?'pilotField()':'pilotGo(1)','pill primary pNext')
function pilotShow(){
 const arMode=pm==='a',s=pilotSteps[ps],k=pm+s,d=pilotData(pm),school=ps===6||ps===7
 if(ps===1||ps===2){
 const second=ps===2,art=arMode?(second?'thank':'enter'):(second?'years':'rain')
 const label=arMode?(second?'The coach thanked the two players.':'The two players ran.'):(second?'Summers here are usually dry.':'The weather is rainy today.')
 const note=arMode?(second?'<bdi lang="ar">ـَيْنِ</bdi> · object':'<bdi lang="ar">ـَانِ</bdi> · doer'):(second?'Climate · years':'Weather · today')
 pilotFrame(`<div class="pTeach"><b>${note}</b>${pilotSay(k)}</div><p>${pilotEn[k]}</p>
 ${pilotLine(art,label)}
 ${!second&&arMode?pilotLine('dual','One player → two players · the dual'):''}
 ${second?revBtn(arMode?'Compare the players':'Compare both reports','pilotCompare()','pill tiny'):''}
 ${pilotNext(second?(arMode?'Direct the replay':'Try a new situation'):arMode?'Now thank them':'Plan a season')}`,art,arMode?(second?'Who gets the thanks?':'Who ran onto the pitch?'):(second?'Plan next summer':'Pack for today'))
 return
 }
 if(ps===5){
 pilotFrame(`<p>${pilotEn[k]}</p>${pilotSay(k)}<div class="pNudge">Try saying it in your own words. Start in English if you like. No microphone or typing needed.</div>
 ${revBtn('Hear an example','pilotModel()','pill')}<div id="pModel"></div>${pilotNext('Try the school questions')}`,arMode?'wait':'start','Your turn to speak')
 return
 }
 const q=pilotQs[k],line=pm+(s==='u'?'tu':s),qid=pm+'q'+(ps-5)
 const inArabic=ps===4||school||s==='u'||k==='at'
 const question=school?`<div class="tag">Sheet ${arMode?'18 · task '+(ps+8):'6 · task '+(ps+5)}</div>
 <div class="pArabic" lang="ar" dir="rtl">${pilotAr[qid]}</div>
 <div class="row">${pilotSay(qid,'ar','Hear question')}${revBtn('In English','pilotSupport("meaning")'.replaceAll('"',"'"))}</div>`:
 `<div class="pAsk"><p>${pilotEn[line]}</p>${pilotSay(line)}</div>${q[5]?`<div class="pArabic" lang="ar" dir="rtl">${q[5]}</div>`:''}`
 const opts=q[1].map((value,i)=>`<div class="pChoice"><button class="pOpt" onclick="pilotCheck(${i})" ${inArabic?'lang="ar" dir="rtl"':''}>${inArabic?pilotAr[value]:value}</button>${inArabic?pilotSay(value,'ar','Hear '+(i+1)):''}</div>`).join('')
 pilotFrame(`${question}<div id="pMeaning"></div>${school?revBtn('Explain the school words','pilotTerms()','link tiny'):''}<div class="pOptions ${inArabic?'':'pTwo'}">${opts}</div><div class="pReply" role="status"></div>${ps>0?revBtn('Give me a clue',"pilotSupport('hint')",'link tiny pHint'):''}<div id="pClue"></div>`,q[0],school?'From your school sheet':undefined)
}
function pilotSupport(kind){
 const d=pilotData(pm),s=pilotSteps[ps],hint=kind==='hint',key=hint?pm+'h':pm+'q'+(ps-5)
 ;(d.support[s]??={})[kind]=true;saveClub()
 const box=$(hint?'#pClue':'#pMeaning')
 if(!box.innerHTML)box.innerHTML=`<div class="pNudge">${pilotEn[key]}${pilotSay(key)}</div>`
 box.scrollIntoView({block:'nearest'})
}
function pilotCompare(){
 const a=pm==='a'
 popup('Spot the change',`<section class="p${pm} pCompare">${pilotLine(a?'enter':'rain',a?'The two players ran.':'The weather is rainy today.')}${pilotLine(a?'thank':'years',a?'The coach thanked the two players.':'Summers here are usually dry.')}<p>${pilotEn[pm+'h']}</p>${pilotSay(pm+'h')}${playerControls(false)}</section>`)
}
function pilotModel(){
 const d=pilotData(pm),key=pm+'5model'
 d.model=true;saveClub()
 const m=$('#pModel')
 if(!m.innerHTML)m.innerHTML=`<p>${pilotEn[key]}</p>${pilotSay(key)}${pm==='a'?pilotLine('pens','The two pens arrived. I saw them both.'):pilotLine('rain')+pilotLine('years')}`
 m.scrollIntoView({block:'nearest'})
}
function pilotCheck(i){
 const s=pilotSteps[ps],k=pm+s,q=pilotQs[k],right=i===q[2],d=pilotData(pm)
 const choices=[...document.querySelectorAll('.pOpt')]
 if(choices[i].disabled)return
 stopVoice()
 if(!d.tries[s])d.tries[s]={...d.support[s],right,day:today()}
 if(right)d.done[s]=true
 saveClub()
 choices[i].classList.add(right?'pRight':'pWrong')
 choices.forEach((b,j)=>{if(right||i===j)b.disabled=true})
 const art=q[right?3:4]
 if(art)document.querySelector('.pGame .pArt').innerHTML=pilotLessons[pm].art(art)
 const key=(s==='u'?pm+'tu':k)+(right?'yes':k==='a6'&&i===1?'prep':k==='a7'&&i===2?'other':'no')
 const end=ps===7||ps===9
 const r=$('.pReply')
 r.className='pReply '+(right?'pGood':'pRetry')
 r.innerHTML=`<div class="spread"><h3>${right?'That works!':'Try another way'}</h3>${pilotSay(key)}</div><p>${pilotEn[key]}</p>${right&&q[6]?pilotLine(q[6],({books:'The two books arrived at school.',bought:'I bought the two books.',kite:'It is windy now.',fell:'The two trophies fell.',caught:'I caught the two trophies.'})[q[6]]):''}${right?(end?revBtn('Team talk '+icon('next'),'pilotWrap()','pill primary pNext'):pilotNext(ps===0?'See why':k==='w3'?'Pick a month':'Next')):''}`
 if(right&&$('.pHint'))$('.pHint').hidden=true
 if(right&&end){if(ps===7){d.finished??=today();d.replaying=false;}else d.reviewed??=today();saveClub()}
 r.scrollIntoView({block:'nearest'})
}
function pilotWrap(){
 const d=pilotData(pm),a=pilotLessons[pm],arMode=pm==='a'
 const list=ps===7?['3','4','6','7']:['t','u']
 const independent=list.filter(s=>d.tries[s]?.right&&!d.tries[s].hint).length
 const prompt=arMode?'Pick two things on your desk. Describe them doing something. Then describe someone moving them. What changes?':'Your friend says one hot day proves every summer is hot. What would you ask to see before you agree?'
 revMain('pilot',`<section class="pGame p${pm}"><div class="screen pWrap"><div class="tag">${a.subject} · Team talk</div><h1>Teach it back</h1><p>${prompt}</p>
 <div class="pNudge">First answers without a concept clue · ${independent} / ${list.length} correct. ${ps===7?'This counts the new situation, Arabic choice and two school questions.':'This later check used new examples.'} Replays leave the first answers in Notes.</div>
 <p>${d.reviewed?'Take a break or try the other lesson.':pilotDue(pm)?'Your next challenge is ready.':'Come back another day for a new challenge.'}</p>
 ${pilotDue(pm)?revBtn('Later check',"pilotStart('"+pm+"',8)",'pill primary'):''}
 ${revBtn('Learn Mode','home()','pill primary')}${revBtn('Learning notes','pilotNotes()')}${!pilotSmall?revBtn('Open exam page '+a.page.slice(2),"midLesson('"+a.page+"')"):''}</div></section>`,arMode?'ar':'ss')
}

function pilotField(){
 const a=pm==='a'
 const chart=[['March',9],['April',18],['May',12]]
 const buttons=a?['single','enter'].map((v,i)=>`<div class="pChoice"><button class="pOpt" lang="ar" dir="rtl" onclick="pilotFieldPick(${i})">${pilotAr[v]}</button>${pilotSay(v,'ar','Hear '+(i+1))}</div>`).join(''):`<div class="pChart">${chart.map(([month,days],i)=>`<button class="pBar" onclick="pilotFieldPick(${i})"><b>${days}</b><i style="height:${days*4}px"></i><strong>${month}</strong></button>`).join('')}</div><small>Example club records · average kite days per month</small>`
 pilotFrame(`<div class="pAsk"><p>${pilotEn[pm+'field']}</p>${pilotSay(pm+'field')}</div>${buttons}<div class="pReply" role="status"></div>`,a?'wait':'kite',a?'Direct the replay':'Book the festival')
}
function pilotFieldPick(i){
 const ok=i===1,a=pm==='a',key=pm+'field'+(ok?'yes':'no')
 const btns=[...document.querySelectorAll('.pOpt,.pBar')]
 if(btns[i].disabled)return
 stopVoice()
 btns[i].classList.add(ok?'pRight':'pWrong')
 btns.forEach((b,j)=>b.disabled=b.disabled||ok||i===j)
 if(a&&ok)$('.pGame .pArt').innerHTML=pairPitch('enter')
 const r=$('.pReply')
 r.className='pReply '+(ok?'pGood':'pRetry')
 r.innerHTML=`<div class="spread"><h3>${ok?(a?'Both players!':'April booked!'):'One more try'}</h3>${pilotSay(key)}</div><p>${pilotEn[key]}</p>${ok?pilotNext('Next'):''}`
 r.scrollIntoView({block:'nearest'})
}
function pilotTerms(){
 const a=pm==='a',key=pm+'dict',s=pilotSteps[ps],d=pilotData(pm)
 ;(d.support[s]??={}).hint=true;saveClub()
 popup('School words',`<section class="p${pm} pCompare"><p>${pilotEn[key]}</p>${pilotSay(key)}${a?pilotLine('pDo','The doer · alif marks this pair')+pilotLine('pGet','The object · yaa marks this pair'):pilotLine('pTime','A short period of time')+pilotLine('pLong','A long period of time')}${playerControls(false)}${revBtn('Try the question','modal.close()','pill primary')}</section>`)
}
