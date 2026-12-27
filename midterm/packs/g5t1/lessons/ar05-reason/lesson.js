// Ask why. Book page 107. School questions: sheet pages 23, 26 and 33.
const eat=[['أَتَنَاوَلُ','I eat','act'],['الطَّعَامَ الصِّحِّيَّ','healthy food','got'],['حِفَاظً|ا','to protect','why'],['عَلَى صِحَّتِي','my health','-']]
const watch=[['انْتَبِهْ','watch out','act'],['إِلَى إِشَارَاتِ الْمُرُورِ','for the traffic signals','to'],['حِرْصً|ا','to take care','why'],['عَلَى سَلَامَتِكَ','of your safety','-']]
// The same sentence while he picks the ending: the end of the word is not written yet.
const watchGap=watch.map(([a,e,j])=>[a.replace('حِرْصً|ا','حِرْص|؟'),e,j])
const visit=[['زُرْتُ','I visited','act'],['مَهْرَجَانَ الْفُنُونِ','the arts festival','got'],['حُبًّ|ا','out of love','why'],['فِي الْمُوسِيقَى','for music','-']]
const table=L=>L.full(kitchen)+L.piece('food',lunch,[280,0,560,300])+L.piece('kid',one(boy),[96,74,180,212])+L.piece('heart',heart,[196,18,90,84],{shown:false})

lesson({id:'ar05',order:105,subject:'ar',title:'Ask the sentence why',label:'الْمَفْعُولُ لِأَجْلِهِ',page:'ar23',practicePages:["ar23","ar26","ar33"],
 cover:()=>box('0 0 560 300',kitchen.replace('<svg ','<svg width="560" height="300" ')+salad+water+burger+boy(100,170,1.05)+g(160,20,p('M45 76Q4 46 8 24 14 4 34 10 42 12 45 22 48 12 56 10 76 4 82 24 86 46 45 76Z','#ff6a6a',4))),
 asks:{guess:'Does the sentence give a reason?',why:'Which word says why',end:'How the word is written',fresh:'The festival'},names:{yes:'Yes',no:'No',act:'Watch out',what:'The traffic signals',visit:'I visited',fest:'The festival',u:'حِرْصٌ',i:'حِرْصٍ'},
 listen:'“I ask why, and this one word answers. Its sign is fatha.”',
 screens:{
  async guess(L){
   L.screen(1,table(L),line(eat,{en:false}))
   await L.choose('guess',L.buttons({yes:'Yes, it says why',no:'No, only what'}),'yes',{ask:[['ar-ar05Eat',{lead:300,tail:300,say:'Listen.'}],'en-ar05Guess'],free:true})
   L.next('Ask it '+icon('next',19),()=>L.to('ask'))
  },
  // He asks the sentence two questions. Each one lights the part that answers it.
  async ask(L){
   L.screen(2,table(L),line(eat))
   const b=L.buttons({what:'What do I eat?',why:'Why do I eat it?'});let asked=0
   const reset=()=>L.all('.ruW').forEach(w=>w.classList.remove('on'))
   const path=()=>lessonPath.splice(0,9,{right:asked?b.why:b.what,wrong:[]});path()
   L.run(()=>L.play('en-ar05Tap'))
   b.what.onclick=()=>{asked=1;path();b.what.classList.add('pkMine');b.why.classList.remove('pkMine');L.run(()=>L.play('en-ar05What',{before:()=>{reset();mark(2);light(1);L.show('heart',0)}}))}
   b.why.onclick=()=>{
    lessonPath.length=0;b.why.classList.add('pkMine');b.what.classList.remove('pkMine')
    L.run(async()=>{
     L.next()
     await L.play('en-ar05Why',{before:()=>{reset();light(2);L.show('heart',1)},move:()=>L.still()?[]:[[L.one('#heart'),[{transform:'scale(.2)'},{transform:'scale(1.15)',offset:.7},{transform:'none'}],200,1100]]})
     await L.play('ar-ar05Eat',{lead:200,tail:300,say:''})
     if(!L.one('.ruName'))L.one('.pkLines').insertAdjacentHTML('beforeend','<div class="ruName"><span lang="ar">مَفْعُولٌ لِأَجْلِهِ</span>the word that says why</div>')
     await L.play('ar-ar05Name',{tail:300,say:''});await L.play('en-ar05Lines')
     L.next('Use it '+icon('next',19),()=>L.to('use'))
    })
   }
  },
  async use(L){
   L.screen(3,L.full(street)+L.piece('car',car,[474,206,150,80])+L.piece('lamp',lamp(true),[232,34,76,190])+L.piece('kid',one(boy),[120,78,180,212]),line(watch,{tap:true}))
   await L.choose('why',{act:word(0),what:word(1),why:word(2)},'why',{ask:[['ar-ar05Watch',{lead:300,tail:300,say:''}],'en-ar05Tap3'],wrong:{act:'en-ar05NoDo',what:'en-ar05NoWhat'}})
   light(2);await L.play('en-ar05Yes')
   L.lines(line(watchGap));light(2)
   await L.choose('end',L.buttons({a:'<span lang="ar">حِرْصًا</span>',u:'<span lang="ar">حِرْصٌ</span>',i:'<span lang="ar">حِرْصٍ</span>'},'three'),'a',{ask:'en-ar05End',wrong:'en-ar05Top'})
   L.lines(line(watch));light(2)
   await L.play('en-ar05Done')
   L.next(L.data.run.wrong?'One more '+icon('next',19):'The school question '+icon('next',19),()=>L.data.run.wrong?L.to('fresh'):L.finish())
  },
  async fresh(L){
   L.screen(3,L.full(stageShow)+L.piece('notes',notes,[400,60,220,143])+L.piece('girl',one(girl),[150,74,180,212]),line(visit,{tap:true}))
   await L.choose('fresh',{visit:word(0),fest:word(1),why:word(2)},'why',{ask:[['ar-ar05Fest',{lead:300,tail:300,say:''}],'en-ar05Fresh'],wrong:'en-ar05Ask'})
   light(2);await L.play('en-ar05Done')
   L.next('The school question '+icon('next',19),()=>L.finish())
  }
 },
 games:[{game:'film',label:'المفعول لأجله'},
  {game:'kit',items:['sc-5','kt-5','sg-5','ref-2'],label:'المفعول لأجله'},
  {game:'mine',items:['job-1-2'],label:'المفعول لأجله'}],
 school:[
  {page:23,lines:['التلميذ الذكيُّ يَذهب للمدرسة <u>حبًّا</u> للعِلْم …','أعرب ما تحته خط. ١ حبًّا:'],mean:'en-ar05Means',intro:'en-ar05Strips',
   strips:[['مفعول لأجله منصوب','the word that says why, with its ending','ar-ar05Sa'],['وعلامة نصبه الفتحة','its sign is the line on top','ar-ar05Sb']],names:['Its job','Its sign'],source:'The rule and its words: your Arabic book, page 107. This sheet has no printed answers.'},
  {page:26,lines:['… ويهتمُّ بتحصيل العِلْم اهتمامًا كبيرًا <u>رغبة</u> في نهضة بلده …','أعرب ما تحته خط. ٢ رغبة:'],mean:'en-ar05Means2',
   strips:[['مفعول لأجله منصوب','the word that says why, with its ending','ar-ar05Sa'],['وعلامة نصبه الفتحة','its sign is the line on top','ar-ar05Sb']],names:['Its job','Its sign'],source:'Your Arabic book, page 107.'}
 ],
 later:{page:33,lines:['… يذهب الإنسان للريف <u>حصولًا</u> على الصفاء الذهني …','أعرب ما تحته خط. ١ حصولًا:'],mean:'en-ar05Later',strips:[['مفعول لأجله منصوب','the word that says why, with its ending','ar-ar05Sa'],['وعلامة نصبه الفتحة','its sign is the line on top','ar-ar05Sb']],names:['Its job','Its sign'],source:'Your Arabic book, page 107.'}
})
