
const games=[
 {title:'Film Studio',name:'Arabic',topic:'المفعول لأجله',c:'#c6a6ff',unit:'Scene',goal:'I can spot the word that explains why someone acted.',ask:'Why did the character act? Tell me a different ending in Arabic.',mistakes:['A time or place instead of a reason','An object instead of a reason','A reason that changes the story'],help:'The director gives you a story clue. Pick the words that finish the scene. Tap the highlighted word to try a different ending after the take.',arabic:'اختر السبب الذي يوافق دليل المخرج، ثم شاهد النهاية.',sample:'يقف الشرطي في الشارع تنظيمًا للمرور.',explain:'لماذا يقف الشرطي في الشارع؟ تنظيمًا للمرور. كلمة «تنظيمًا» مفعول لأجله منصوب يبيّن سبب الوقوف.',eng:'A police officer stands in the street to organise traffic. Ask “why?” The word تنظيمًا tells us the purpose. A place tells us where, and a time tells us when.'},
 {title:'Nile Diner',name:'Maths',topic:'Decimals',c:'#ffcb65',unit:'Order',goal:'I can add decimal prices and work out the right change.',ask:'How could you check the change by adding it back to the bill?',mistakes:['Adding menu prices','Finding the change','Comparing a price with a budget'],help:'Run your café. Tap food to build a meal within budget, then ring up the bill and give the customer their change.',sample:'3.95 + 6.30 = 10.25 EGP',explain:'Maria has 3.95 EGP and Yara has 6.3 EGP. Write 6.3 as 6.30 so the decimal points line up. Together they have 10.25 EGP.',eng:'Try it together. Seif has 53.75 EGP and spends 35.05. Subtract the pounds and hundredths to get 18.70 EGP. Check by adding 35.05 and 18.70.'},
 {title:'Rescue Egypt',name:'Social Studies',topic:'موقع مصر الفلكي',c:'#73ddc5',unit:'Flight',goal:'I can use latitude and longitude to locate a point in Egypt.',ask:'Trace one line with a finger. Which number changes as you move east?',mistakes:['Finding the latitude','Finding the longitude','Matching both coordinates'],help:'Tap the grid near the radio signal, or use the arrow controls. Fly to your chosen intersection. If you miss, use the flight report to move closer.',arabic:'حدّد نقطة التقاطع على الخريطة، ثم أرسل المروحية.',sample:'٣٠° شمالًا  ·  ٣١° شرقًا',explain:'تحدّد دوائر العرض الموقع شمالًا أو جنوبًا، وتحدّد خطوط الطول الموقع شرقًا أو غربًا. اتبع دائرة العرض ٣٠ شمالًا حتى تلتقي بخط الطول ٣١ شرقًا.',eng:'Find 30° N on the left and follow its row. Find 31° E along the bottom and follow its column. Where they cross is the destination. Egypt lies north of the Equator and east of Greenwich.'}
]
const showChange=()=>requestAnimationFrame(()=>{const el=$('#advice:not(:empty)')||$('#reply:not(:empty)')||$('#next');if(el&&el.getBoundingClientRect().bottom>window.innerHeight-10)el.scrollIntoView({block:'nearest'})});
const $=s=>document.querySelector(s), main=$('main'), modal=$('dialog')
const ar=n=>String(n).replace(/\d/g,s=>'٠١٢٣٤٥٦٧٨٩'[+s])
const today=()=>{const d=new Date();return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')}
const labels=['Not started','Practising','Got it','Remembered']
const toast=(s,ok=false)=>`<div class="notice ${ok?'ok':''}" role="status">${s}</div>`
function face(n){return svg(54,54,`<circle r="25" cx="27" cy="30" fill="${n?'#84daee':'#ffbc65'}" stroke="none"/><path d="M11 20q-2-18 12-9 5-12 12 0 16-5 10 12" fill="${n?'#8488dc':'#f67d48'}"/><path d="M18 27v4m18-4v4M22 37q5 6 10 0" fill="none" stroke-width="4"/>`)}
const blank=()=>({log:[],plays:[],shop:0})
const key=p=>'nileCity.v2.'+p
const nItems=9
const validDate=d=>typeof d==='string'&&/^\d{4}-\d\d-\d\d$/.test(d)&&!isNaN(Date.parse(d))&&new Date(d).toISOString().slice(0,10)===d&&d<=today()
const valid=(n,max)=>Number.isInteger(n)&&n>=0&&n<max
function verified(d){
 return d&&valid(d.shop,3)&&Array.isArray(d.log)&&Array.isArray(d.plays)&&d.log.every(a=>Array.isArray(a)&&a.length===5&&validDate(a[0])&&valid(a[1],3)&&valid(a[2],nItems)&&valid(a[3],4)&&valid(a[4],4)&&(a[3]===2?a[4]>0:a[4]===0))&&d.plays.every(a=>Array.isArray(a)&&a.length===3&&validDate(a[0])&&valid(a[1],3)&&valid(a[2],4))
}
let lost=false
const users=[0,1].map(p=>{try{const t=localStorage.getItem(key(p));if(!t)return blank();const d=JSON.parse(t);if(verified(d))return d}catch{}lost=true;return blank()})
let player=0,game=-1,g,seq=[],round=0,id=0,local={},mem={},complete=false,repeat=false,missed=[],revisit=[],freshWins=0,model=false
const data=()=>users[player]
function save(){try{localStorage.setItem(key(player),JSON.stringify(data()))}catch{lost=true}}
function progress(i){
 const seen=new Set(),correct=new Set(),tries=[],errors=[0,0,0],resolved=new Set()
 let level=0,got='',last='',hinted=0,prior=0
 for(let [d,k,j,a,e] of data().log){
  if(k!==i)continue
  if(a===3){resolved.add(j);continue}
  if(seen.has(j))continue
  prior=level;last=d;seen.add(j);tries.push(j)
  if(!level)level=1
  if(a===0){
   correct.add(j)
   if(level===2&&got<d)level=3
   else if(level===1&&correct.size>=3){level=2;got=d}
  }else if(a===1){hinted++}
  else if(a===2){errors[e-1]++;if(level>1){level=1;got=''}}
 }
 const due=level===2&&got<today(), events=data().plays.filter(a=>a[1]===i)
 const pending=tries.filter(k=>!resolved.has(k)&&!correct.has(k))
 const issue=errors.indexOf(Math.max(...errors))
 return {level,got,last,due,seen,correct,tries,hinted,events,pending,errors,issue}
}
// First encounters: 0 independent, 1 support used, 2 missed. 3 records completion after practice.
function record(type,error=0){
 if(complete)return
 showChange();let p=progress(game)
 if(!p.seen.has(id)){
  data().log.push([today(),game,id,type,error])
  if(type===0)freshWins++
  save()
 }
 if(type===2&&!missed.includes(id)&&!repeat)missed.push(id)
}
function finishItem(){
 record(0)
 complete=true
 if(progress(game).pending.includes(id)){data().log.push([today(),game,id,3,0]);save()}
}
function interest(a){data().plays.push([today(),game,a]);save()}
function speaker(){return `<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round"><path d="M3 9h5l5-5v16l-5-5H3zM16 9q3 3 0 6M19 5q6 7 0 14"/></svg>`}
function popup(title,body){
 stopVoice()
 modal.innerHTML=`<div class="pophead spread"><h2 id="ptitle">${title}</h2><button autofocus class="pill x" onclick="modal.close()" aria-label="Close">${icon('close',19)}</button></div><div class="popbody">${body}</div>`
 if(!modal.open)modal.showModal();modal.scrollTop=0
}
modal.onclose=stopVoice
function nav(){
 document.body.dataset.game=game
 $('nav').innerHTML=`<div class="bar spread"><div class="row"><button class="brand" onclick="home()" aria-label="Play Lab home">${brand()}Play Lab</button><span class="tag">Grade 5</span></div><div class="row navtools"><button class="pill user" onclick="profiles()"><span class="profile">${face(player)}</span>Player ${player+1}<svg width="13" height="12" aria-hidden="true"><path d="M2 3L6.5 8L11 3" fill="none" stroke="${ink}" stroke-width="2.3" stroke-linecap="round"/></svg></button><button class="pill" onclick="notebook()" aria-label="Parent notebook">${icon('book',19)}<span class="hidemb">Parent notebook</span><span class="mb">Notes</span></button></div></div>`
 document.title=(game<0?'Nile City':g.title)+' · Grade 5'
}
function profiles(){
 popup('Who’s playing?',`<p>Pick your own notebook. Switching players takes you back to the city.</p>${[0,1].map(p=>`<button class="choice" onclick="switchPlayer(${p})"><span class="profile">${face(p)}</span>Player ${p+1} ${p===player?icon('tick'):''}</button>`).join('')}`)
}
function switchPlayer(p){modal.close();if(p!==player){player=p;home()}}
function home(){
 stopVoice();tutor.hidden=true;tutor.innerHTML="";main.hidden=false;game=-1;nav()
 main.innerHTML=`<div class="city"><div class="sun"></div>${sky()}<div class="headline"><h1>Nile City</h1><p>Where to today?</p></div>
 <div class="ports">${games.map((gm,i)=>{const p=progress(i);return `<button class="port" style="--c:${gm.c}" onclick="teach(${i})">${building(i)}<span class="labelbox"><span><span class="port-title">${gm.title}</span><span class="port-sub">${gm.name}<span class="${i===1?'':'hidemb'}"> · </span>${i===1?gm.topic:`<b dir="rtl" lang="ar">${gm.topic}</b>`}</span>${p.level?`<span class="state">${p.due&&p.seen.size<nItems?'Ready for recall':labels[p.level]}</span>`:''}</span><span class="arrow">${icon('next',24)}</span></span></button>`}).join('')}</div>
 <button class="seanote" onclick="mapGoals()">${icon('tick',20)} My milestones</button></div>`
 window.scrollTo(0,0)
}
function mapGoals(){popup('My milestones',games.map((gm,i)=>`<button class="lesson" style="text-align:left;background:${gm.c}60" onclick="modal.close();teach(${i})"><span class="spread"><strong>${gm.title}</strong><span>${labels[progress(i).level]}</span></span><span>${gm.goal}</span></button>`).join('')+'<p>Try three different examples on your own. Show it again on a new one another day. You can always practise.</p>')}
function start(i,again=false){
 game=i;g=games[i];nav();missed=[];revisit=[];freshWins=0;repeat=false;round=0
 const p=progress(i),pool=Array.from({length:nItems},(_,k)=>k),newOnes=pool.filter(k=>!p.seen.has(k))
 const mix=pool.slice().sort(()=>Math.random()-.5)
 // Keep a new item for a recall check on another day.
 if(newOnes.length&&p.got===today()&&p.level===2&&newOnes.length<4)newOnes.pop()
 seq=[...new Set([...(p.due?newOnes.slice(0,1):[]),...p.pending.slice(0,1),...newOnes,...mix.filter(j=>p.seen.has(j))])].slice(0,3)
 interest(again?1:0)
 nextItem()
}
function nextItem(){
 id=repeat?revisit.shift():seq[round]
 model=progress(game).due&&!progress(game).seen.has(id)
 local={};complete=false
 setupFrame()
 if(game===0)filmInit();if(game===1)cafeInit();if(game===2)pilotInit()
 window.scrollTo(0,0)
}
function advance(){
 if(!complete)return
 if(!repeat&&++round<seq.length){nextItem();return}
 if(!repeat){repeat=true;revisit=missed.slice()}
 if(revisit.length){nextItem();return}
 ending()
}
function setupFrame(){
 let known=progress(game).seen.has(id)
 main.innerHTML=`<section class="scene"><div class="spread intop"><button class="link" onclick="home()">${icon('back',19)} Nile City</button><h1>${g.title}</h1><div class="row tools"><button class="pill tiny" onclick="teach(game,true)">Lesson</button><button class="pill tiny" onclick="hint()" id="hint">Hint</button></div></div>
 <div class="screen"><div class="spread pre"><span class="tag">${g.name} / ${repeat?'Take another look':model?'Recall check':known?'Practice':g.unit+' '+(round+1)+' of '+seq.length}</span><div class="meter">${times(seq.length,n=>`<i class="${n<round?'done':n===round?'active':''}"></i>`)}</div></div><div id="work" class="activity"></div><div id="advice" aria-live="polite"></div></div>
 <div class="after"><button class="link tiny" onclick="example()">Rules</button><p class="goal">${g.goal}</p><button class="link" onclick="ending(true)">Finish <span class="sm">for now</span></button></div></section>`
}
function example(){
 if(!complete)record(1)
 popup(g.title,`<p>${g.help}</p>${game===1?`<p class="quiet">Pick one of several meals. You can change the name of your diner using the sign above the menu.</p>`:`<p lang="ar" dir="rtl">${g.arabic}</p>`}
 <div class="lesson" ${game!==1?'dir="rtl" lang="ar"':''}><strong>${g.sample}</strong><p>${g.explain}</p></div><p>${g.eng}</p><div class="row"><button class="pill tiny" onclick="reading((game===1?'en-':'ar-')+game+'-rules',this)">${speaker()} Read aloud</button><button class="pill primary" onclick="modal.close()">Try it ${icon('next',18)}</button></div>${playerControls()}`)
}
function hint(){
 if(complete)return
 showChange();record(1);local.hints=(local.hints||0)+1
 ;[filmHint,cafeHint,pilotHint][game]()
}
function nextButton(){
 $('#hint').hidden=true
 return `<button class="pill primary" id="next" onclick="advance()">${repeat?(revisit.length?'Another try':'Wrap up'):round+1<seq.length?'Next '+g.unit.toLowerCase():missed.length?'Try again':'Wrap up'} ${icon('next',19)}</button>`
}
function ending(early=false){
 stopVoice()
 const p=progress(game)
 main.innerHTML=`<div class="scene"><section class="screen end">${building(game)}<h1>${early?'Taking a break':'That’s a wrap!'}</h1>
 <p>${freshWins?`You solved ${freshWins} fresh ${freshWins===1?'challenge':'challenges'} on your own this visit.`:`You can revisit any activity in the city.`}</p>
 <div class="lesson"><h3>${labels[p.level]}</h3><p>${g.goal}</p><p class="quiet">${nextTip(game,p)}</p></div><p>${g.ask}</p>
 <div class="row center"><button class="pill primary" onclick="start(game,true)">Play again</button><button class="pill" onclick="interest(2);home()">Switch game</button><button class="link" onclick="interest(3);home()">Stop for now</button></div></section></div>`
 window.scrollTo(0,0)
}
function nextTip(i,p){
 if(p.seen.size>=nItems)return 'All nine examples have been tried. Make up a new one together. Replays are for practice.'
 if(p.level===3)return 'Try explaining this to someone else.'
 if(p.level===2)return p.due?'Try a fresh challenge today.':'Save a fresh example for another day.'
 if(p.errors[p.issue])return 'Revisit this together — '+games[i].mistakes[p.issue].toLowerCase()+'.'
 return 'Try a new example. Say how you worked it out.'
}

