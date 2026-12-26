// Why did it get dark? The sheet's question: page 5, question 6, number 3. The book: page 25, and the printed key, page 5.
const box=(view,body)=>pairKit.box(view,body,'aria-hidden="true"')
// The stage: the sun, the Earth with one flag, and a small picture of what he sees at that flag.
const stage=L=>L.full(space)+
 L.piece('earth',box('0 0 220 220',globe+flag(10,110,-90,'#fa684e')),[330,40,220,220])+
 L.piece('shade',box('0 0 220 220',dark),[330,40,220,220])+
 L.piece('seeDay',box('0 0 160 150',pitch(false)),[497,8,116,109])+L.piece('seeNight',box('0 0 160 150',pitch(true)),[497,8,116,109],{shown:false})
const see=(L,night)=>{L.show('seeDay',!night);L.show('seeNight',night)}
const turn=(L,deg)=>{L.one('#earth').style.transform=`rotate(${deg}deg)`}
// From above the North Pole the Earth turns to the left, so the turn is negative.
const spin=(L,from,to,a,b)=>[L.one('#earth'),[{transform:`rotate(${from}deg)`},{transform:`rotate(${to}deg)`}],a,b]

lesson({id:'ss03b',order:204,subject:'ss',title:'Who switched off the sun?',label:'اللَّيْل وَالنَّهَار',page:'ss5',
 cover:()=>box('0 0 560 300',space+`<g transform="translate(220 40)">${globe}${flag(10,110,-90,'#fa684e')}${dark}</g>`),
 asks:{why:'Why it gets dark',friend:'The other side of the Earth',long:'How long one turn takes'},
 names:{sun:'The sun went away',day:'Daytime',year:'One year'},
 listen:'“The sun stays. We turn away from it.” Then: one full turn is one day and one night.',
 screens:{
  // Screen 1. He decides first. Nothing is marked wrong here.
  async see(L){
   L.screen(1,stage(L));see(L,false)
   await L.choose('why',L.buttons({sun:'The sun goes away',turn:'The Earth turns'}),'turn',{ask:'en-ss03bWhy',free:true})
   L.next('Let me see '+icon('next',19),()=>L.to('turn'))
  },
  // Screen 2. The picture shows why.
  async turn(L){
   L.screen(2,stage(L))
   const half=()=>L.play('en-ss03bTurn',{before:()=>{turn(L,0);see(L,false)},move:()=>L.still()?[]:[spin(L,0,-180,900,3400)],cues:[[2200,()=>see(L,true)],[3400,()=>turn(L,-180)]]})
   const back=()=>L.play('en-ss03bBack',{before:()=>{turn(L,-180);see(L,true)},move:()=>L.still()?[]:[spin(L,-180,-360,600,3100)],cues:[[1900,()=>see(L,false)],[3100,()=>turn(L,-360)]]})
   L.next('Turn the Earth',()=>L.run(async()=>{
    L.next();await half()
    L.next('Keep turning',()=>L.run(async()=>{
     L.next();await back()
     L.lines(L.ar('تَعَاقُبُ اللَّيْلِ وَالنَّهَارِ')+'<p class="pkEn on">Night and day take turns.</p>')
     await L.play('ar-ss03bTurns',{lead:300,tail:300});L.say('<b>Say why it gets dark.</b>')
     await L.wait(2500)
     L.next('Use it '+icon('next',19),()=>L.to('use'),'Turn it again',()=>L.run(async()=>{await half();await back()}))
    }))
   }))
   L.say('It is noon on your pitch.')
  },
  // Screen 3. A new case, then the mistake the sheet asks about.
  async use(L){
   L.screen(3,stage(L));see(L,false)
   L.one('.pkStage').insertAdjacentHTML('beforeend',L.piece('mate',box('0 0 220 220',flag(210,110,90,'#ffd23f')),[330,40,220,220]))
   await L.choose('friend',L.buttons({day:'Daytime',night:'Night'}),'night',{ask:'en-ss03bFriend',wrong:'en-ss03bLook'})
   await L.play('en-ss03bYes')
   await L.choose('long',L.buttons({day:'24 hours',year:'One year'}),'day',{ask:'en-ss03bLong',wrong:'en-ss03bYear'})
   await L.play('en-ss03bDone')
   L.next(L.data.run.wrong?'One more '+icon('next',19):'Try it in Match Weather '+icon('next',19),()=>L.data.run.wrong?L.to('fresh'):L.finish())
  },
  // Only after a wrong tap: the same idea in a new picture. Never a third task.
  async fresh(L){
   L.screen(3,stage(L));turn(L,-180);see(L,true);L.show('seeNight',0)
   await L.choose('fresh',L.buttons({day:'Bright',night:'Dark'}),'night',{ask:'en-ss03bFresh',wrong:'en-ss03bLook'})
   see(L,true);await L.play('en-ss03bShade')
   L.next('Try it in Match Weather '+icon('next',19),()=>L.finish())
  }
 },
 // Book printed p. 29 (PDF p. 30, Q4أ-2), sheet pp. 3 and 5: spin vs orbit.
 games:[{game:'match-weather-report',items:['mwr-t3-08'],label:'The Earth turns and travels'}],
 school:[
  {page:5,lines:['السؤال السادس : ما النتائج المترتبة على ؟','٣- دوران الأرض حول نفسها أمام الشمس كل ٢٤ ساعة.'],hear:'ar-ss03bAsk',mean:'en-ss03bMeans',intro:'en-ss03bStrips',
   strips:[['تعاقب','taking turns, one after the other','ar-ss03bA'],['الليل والنهار','night and day','ar-ss03bB']],names:['What happens','To what'],source:'The school’s printed key, page 5.'}
 ],
 later:{page:3,lines:['٢- تدور الأرض حول نفسها مرة كل عام .'],mean:'en-ss03bLater',strips:[['خطأ','wrong','ar-ss03bWrong'],['٢٤ ساعة','24 hours, not a year','ar-ss03bDay']],names:['Right or wrong','What it should say'],ticks:['right or wrong','why, in my own words'],source:'The school’s printed key, page 3.'}
})
