// The club's bank: what he earned, what he owns, where it stands, and how far each mission is. Nothing here draws anything.
// Games pay for recall; an explanation pays two one-time completion milestones, independent of accuracy. Exam Mode stays free of coins.
// He is never paid for guessing fast in games, for game help, or for the same game question twice on one day,
// and nothing he has can be lost.
const clubBank=(()=>{
 const rewardRate=20,reward=n=>n*rewardRate
 // Daily allowance is stored in the same base units as older offline builds.
 // The spendable award is multiplied only at payout: 150 units = 3,000 new coins.
 const pay={first:5,fixed:3,recall:10},cap=150,quick=1200          // an answer faster than this pays nothing
 const listeners=new Set()
 const bank=()=>{
  const s=shelf(),b=s.house??={}
  // A new garden starts with a chicken, a sunflower and some grass, so there is something to do from the first minute.
  b.coins??=0;b.own??={chicken:1,sunflower:1,grass:4};b.put??={};b.wear??={};b.q??={};b.m??={};b.day??={}
  if(b.day.date!==today())b.day={date:today(),coins:0,q:{},games:{},run:0}
  return b
 }
 const tell=what=>{saveClub();for(const f of listeners)f(what)}
 const finishes=()=>typeof NileHomeFinishes==='undefined'?[]:NileHomeFinishes
 const things=()=>[...finishes(),...(typeof clubThings==='undefined'?[]:clubThings),...(typeof NileHomeCatalog==='undefined'?[]:Object.values(NileHomeCatalog).map(t=>({id:t.id,name:t.label,kind:'home',room:'home',price:t.price}))) ]
 const missions=()=>typeof clubMissions==='undefined'?[]:clubMissions.map(m=>({...m,give:{...m.give,...(m.give?.coins?{coins:reward(m.give.coins)}:{})}}))
 const fits=(m,game)=>m.game==='*'||[].concat(m.game).includes(game)
 // How far a mission is. A daily one starts again every day; the others keep their count.
 const state=m=>{const b=bank(),s=b.m[m.id]??={n:0};if(m.daily&&s.date!==today())b.m[m.id]={n:0,date:today()};return b.m[m.id]}
 const count=(m,n)=>{const s=state(m);if(s.got||s.ready)return;s.n=n;if(s.n>=m.n){s.n=m.n;s.ready=true;tell({event:'mission',id:m.id,title:m.title,give:m.give})}}
 const me={
  get coins(){return bank().coins},
  get blockGardenLevel(){const n=bank().blockGardenLevel;return Number.isInteger(n)&&n>=0&&n<=3?n:0},
  get own(){return {...bank().own}},
  get put(){return {...bank().put}},
  get wear(){return {...bank().wear}},
  on(f){listeners.add(f);return ()=>listeners.delete(f)},
  // One first answer in a game. right=false is never punished.
  answer({game,id,right,help=false,ms=0}){
   const b=bank(),k=me.key(game,id),q=b.q[k]??={},again=b.day.q[k],alone=right&&!help,fair=alone&&ms>=quick
   b.day.games[game]=(b.day.games[game]||0)+1;b.day.run=alone?b.day.run+(fair?1:0):0         // a guess that is right breaks no row, but does not add to it
   let coins=0,why=''
   if(fair&&!again){
    if(q.right&&q.right<today()){why='recall';q.right=today()}
    else if(!q.right){why=q.miss?'fixed':'first';q.right=today()}
    if(why){const units=Math.min(pay[why],Math.max(0,cap-b.day.coins));b.day.coins+=units;coins=reward(units);b.coins+=coins;b.day.q[k]=1}
   }
   if(!right)q.miss=today()
   for(const m of missions()){
    if(!fits(m,game)||(m.items&&!m.items.includes(id)))continue
    const s=state(m)
    if(m.kind==='row')count(m,alone?(s.n||0)+(fair?1:0):0)
    else if(m.kind==='right'&&why)count(m,s.n+1)
    else if(m.kind==='fix'&&why==='fixed')count(m,s.n+1)
    else if(m.kind==='recall'&&why==='recall')count(m,s.n+1)
    else if(m.kind==='games')count(m,Object.keys(b.day.games).length)
   }
   tell({event:'answer',game,id,right,coins,why,row:b.day.run,fast:alone&&!fair})
   return coins
  },
  // One-time explanation reward flags share the same save envelope as coins.
  // This mutates, but deliberately does not save: the caller commits the route
  // trail and the award together in its ordinary lesson save.
  lessonRewardAmount(milestone){return milestone==='half'?reward(5):milestone==='finish'?reward(10):0},
  lessonAwardState(id){const b=bank(),k=openPack.id+'/'+id;return {...(b.lessonAwards?.[k]||{})}},
  lessonAward(id,milestone){
   if(!/^[A-Za-z0-9_-]{1,80}$/.test(id)||!['half','finish'].includes(milestone))return 0
   const b=bank(),k=openPack.id+'/'+id,awards=b.lessonAwards??={},a=awards[k]??={}
   if(a[milestone]||(milestone==='finish'&&!a.half))return 0
   const coins=me.lessonRewardAmount(milestone)
   a[milestone]=true;b.coins+=coins
   return coins
  },
  // Did he ever get this question right by himself?
  knows(game,id){return !!bank().q[me.key(game,id)]?.right},
  // The first pack keeps its short keys, so nothing that was saved before is lost.
  key:(game,id)=>(openPack.first?'':openPack.id+'.')+game+'/'+id,
  // A whole round of a game is over.
  done({game}){
   for(const m of missions())if(m.kind==='round'&&fits(m,game))count(m,state(m).n+1)
   tell({event:'done',game})
  },
  // The missions as he sees them. Give a game to get only the ones he can do there.
  missions(game){return missions().filter(m=>!game||fits(m,game)).map(m=>{const s=state(m);return {...m,at:Math.min(s.n,m.n),ready:!!s.ready&&!s.got,got:!!s.got}})},
  // He takes what a finished mission gives: coins, and perhaps a thing.
  claim(id){
   const m=missions().find(m=>m.id===id),s=m&&state(m);if(!m||!s.ready||s.got)return false
   s.got=today();const b=bank();b.coins+=m.give.coins||0;if(m.give.thing)b.own[m.give.thing]=(b.own[m.give.thing]||0)+(m.give.many||1)
   tell({event:'claim',id})
   if(typeof NileAccount==='object')NileAccount.recordEvent({kind:'clubhouse',action:'mission-claimed',code:'mission:'+m.id,label:m.title||m.id})
   return true
  },
  buy(id){
   const t=things().find(t=>t.id===id),b=bank();if(!t||!(t.price>=0)||b.coins<t.price||(t.once&&b.own[id]))return false
   b.coins-=t.price;b.own[id]=(b.own[id]||0)+(t.many||1);tell({event:'buy',id})
   if(typeof NileAccount==='object')NileAccount.recordEvent({kind:'clubhouse',action:'item-bought',code:'item:'+t.id,label:t.name||t.id})
   return true
  },
  // How many of a thing are not standing anywhere yet.
  left(id){const b=bank();return (b.own[id]||0)-Object.values(b.put).filter(v=>v===id).length},
  // A place is a short name such as 'garden:4,7' or 'pitch:shelf'. Putting a thing down, or null to pick it up again. Nothing gets lost.
  set(place,id){
   const b=bank();const cell=/^garden:(\d+),(\d+),(\d+)$/.exec(place);if(cell&&id){const n=10+2*me.blockGardenLevel;if(+cell[1]>=n||+cell[2]>=n||+cell[3]>=4)return false}if(String(place).startsWith('finish:')||(typeof id==='string'&&id.startsWith('finish-')))return false;if(!/^[a-z]+:[\w,-]{1,20}$/.test(place)||(id&&b.put[place]!==id&&me.left(id)<1))return false
   if(id)b.put[place]=id;else delete b.put[place]
   tell({event:'put',place,id});return true
  },
  // Commit both ends together. No intermediate save with a missing piece.
  moveFurniture(room,from,to){
   const b=bank(),a=room+':'+from,z=room+':'+to
   const fitsRoom=id=>things().some(t=>t.id===id&&t.kind==='place'&&t.room===room&&b.own[id]>0)
   if(![from,to].every(i=>Number.isInteger(i)&&i>=1&&i<=12)||!fitsRoom(b.put[a])||(b.put[z]&&!fitsRoom(b.put[z])))return false
   const item=b.put[a]
   if(b.put[z])b.put[a]=b.put[z];else delete b.put[a]
   b.put[z]=item
   tell({event:'put',place:z,id:item});return true
  },
  homeHost(){if(typeof NileHomeHost==='undefined'||typeof NileHomeCatalog==='undefined'||typeof NileHomeLayout==='undefined')return null;return NileHomeHost.create({bank,tell,buy:id=>me.buy(id),finishes:finishes(),catalog:NileHomeCatalog,layout:NileHomeLayout})},
  // Authenticated Study Hub receipts add only the not-yet-applied cumulative delta.
  // A separate ledger from lesson/game rewards; guest shelves never receive these grants.
  studyCredit(r){
   const p=typeof NileAccount==='object'?NileAccount.getProfile():null
   if(!p||!r||r.profile!==p.id||r.grade!==p.grade||!Number.isSafeInteger(r.total)||r.total<0||r.total>=1e9||typeof r.proof!=='string'||!(/^[a-f0-9]{64}$/).test(r.proof))return 0
   const b=bank(),old=b.studyCredits
   if(old&&(old.profile!==p.id||old.grade!==p.grade||!Number.isSafeInteger(old.total)||old.total<0))return 0
   const n=r.total-(old?.total||0)
   if(n<=0||!Number.isSafeInteger(b.coins)||b.coins<0||b.coins+n>=1e9)return 0
   b.coins+=n;b.studyCredits={profile:r.profile,grade:r.grade,total:r.total,proof:r.proof}
   tell({event:'study-credit',coins:n})
   return n
  },
  dress(slot,id){const b=bank();if(id&&!b.own[id])return false;if(id)b.wear[slot]=id;else delete b.wear[slot];tell({event:'wear',slot,id});return true}
 }
 return me
})()
