// Ptolemies & Romans. Sheet: page 6 Q6 #8 #9 #10, page 5 Q5 #8, page 3 Q2 #9. Book: pp. 58–61.
const box=(view,body)=>pairKit.box(view,body,'aria-hidden="true"')
const stage=L=>L.full(skyBg)+
 L.piece('arrive',box('0 0 560 300',arriveScene),[280,0,560,300],{shown:false})+
 L.piece('slots',box('0 0 560 300',slots),[280,0,560,300],{shown:false})+
 L.piece('step1',box('0 0 560 300',t1+t2),[280,0,560,300],{shown:false})+
 L.piece('step2',box('0 0 560 300',timeLine+t3+t4),[280,0,560,300],{shown:false})+
 L.piece('lab1',box('0 0 560 300',lab1),[280,0,560,300],{shown:false})+
 L.piece('labs',box('0 0 560 300',timeLabels),[280,0,560,300],{shown:false})+
 L.piece('actium',box('0 0 560 300',actiumScene),[280,0,560,300],{shown:false})+
 L.piece('revolt',box('0 0 560 300',revoltScene),[280,0,560,300],{shown:false})+
 L.piece('born',box('0 0 560 300',bornScene),[280,0,560,300],{shown:false})+
 L.piece('builtBy',box('0 0 560 300',builtScene),[280,0,560,300],{shown:false})

lesson({id:'ss08',order:210,subject:'ss',title:'Why did rulers keep changing?',label:'مصر في عصري البطالمة والرومان',page:'ss6',
 cover:()=>box('0 0 560 300',skyBg+t1+t2+timeLine+t3+t4+lab1+timeLabels),
 asks:{guess:'Why Egyptians welcomed Alexander',actium:'Result of the Battle of Actium',after:'Who ruled after Alexander died',roman:'Result of bad Roman rule'},
 names:{gold:'He was an Egyptian',persia:'The Persians came back',oct:'Octavius',cheer:'They just accepted it'},
 listen:'First Alexander, then the Ptolemies until the battle of Actium, then the Romans until 641 AD. Harsh rule made people wish for a change.',
 screens:{
  async see(L){
   L.screen(1,stage(L));L.show('arrive',1)
   await L.choose('guess',L.buttons({free:'To be free from the Persians',gold:'He was an Egyptian'}),'free',{ask:'en-ss08Guess',free:true})
   L.next('See the chain '+icon('next',19),()=>L.to('chain'))
  },
  async chain(L){
   L.screen(2,stage(L));L.show('slots',1)
   const ptolemies=()=>L.play('en-ss08Pt',{before:()=>{L.show('step1',0);L.show('step2',0);L.show('labs',0);L.show('lab1',0)},cues:[[300,()=>{L.show('step1',1);L.show('lab1',1)}]]})
   const romans=()=>L.play('en-ss08Rom',{before:()=>{L.show('step1',1);L.show('lab1',1);L.show('step2',0);L.show('labs',0)},cues:[[300,()=>{L.show('step2',1);L.show('labs',1)}]]})
   L.next('Alexander and the Ptolemies',()=>L.run(async()=>{
    L.next();await ptolemies()
    L.lines(L.ar('بطليموس الأول')+'<p class="pkEn on">After Alexander died, Ptolemy I ruled Egypt.</p>')
    await L.play('ar-ss08Pt',{lead:200,tail:200})
    L.next('What did they build?',built)
   }))
   // Book pages 59 and 60. The sheet asks where Alexander was born, page 4.
   const built=()=>L.run(async()=>{
    L.next();L.lines(L.ar('مقدونيا')+'<p class="pkEn on">Macedonia</p>');L.show('builtBy',0);L.show('born')
    await L.play('en-ss08Born',{tail:200});await L.play('ar-ss08Mac',{say:'',tail:300})
    L.lines(chips([['منارة الإسكندرية','the lighthouse of Alexandria'],['مكتبة الإسكندرية','the library of Alexandria']]));L.show('born',0);L.show('builtBy')
    await L.play('en-ss08Built',{tail:300})
    L.next('Actium and the Romans',()=>L.run(async()=>{
     L.show('builtBy',0)
     L.next();await romans()
     L.lines(L.ar('معركة أكتيوم البحرية')+'<p class="pkEn on">In 31 BC, Rome took over until 641 AD.</p>')
     await L.play('ar-ss08Act',{lead:200,tail:200})
     L.say('<b>Unfair rule brought change, again and again.</b>')
     L.next('Use it '+icon('next',19),()=>L.to('use'),'Show again',()=>L.run(async()=>{await ptolemies();await romans()}))
    }))
   })
   L.say('Four pictures are missing. Who came first?')
  },
  async use(L){
   L.screen(3,stage(L));L.show('actium',1)
   await L.choose('actium',L.buttons({rom:'It became a Roman province',persia:'The Persians came back'}),'rom',{ask:'en-ss08ActQ',wrong:'en-ss08ActNo'})
   await L.play('en-ss08ActYes');L.show('actium',0);L.show('slots',1)
   await L.choose('after',L.buttons({pt:'<span lang="ar" dir="rtl">بطليموس الأول</span>',oct:'<span lang="ar" dir="rtl">أكتافيوس</span>'}),'pt',{ask:'en-ss08AfterQ',wrong:'en-ss08AfterNo'})
   await L.play('en-ss08Done',{before:()=>{for(const k of ['step1','step2','lab1','labs'])L.show(k,1)}})
   L.next(L.data.run.wrong?'One more '+icon('next',19):'The school question '+icon('next',19),()=>L.data.run.wrong?L.to('fresh'):L.finish())
  },
  async fresh(L){
   L.screen(3,stage(L));L.show('revolt',1)
   await L.choose('roman',L.buttons({revolt:'They rose up in revolts',cheer:'They just accepted it'}),'revolt',{ask:'en-ss08Fresh',wrong:'en-ss08FreshNo'})
   await L.play('en-ss08FreshYes')
   L.next('The school question '+icon('next',19),()=>L.finish())
  }
 },
 games:[{game:'glitch',items:['fact-6','fact-7'],label:'مصر في عصري البطالمة والرومان'},
  {game:'era-draft-league',items:['era-t3-01','era-t3-02','era-t3-03','era-t3-04','era-t3-06','era-t3-07','era-t3-08','era-t3-09','era-t3-13'],label:'مصر في عصري البطالمة والرومان'}],
 school:[
  {page:6,lines:['السؤال السادس : ما النتائج المترتبة على ؟','٩- معركة أكتيوم البحرية ٣١ ق . م ؟'],hear:'ar-ss08Ask1',mean:'en-ss08Means1',intro:'en-ss08Strips1',
   strips:[['انتهاء دولة البطالمة','the end of Ptolemaic rule','ar-ss08A'],['وأصبحت مصر ولاية رومانية','and Egypt became a Roman province','ar-ss08B']],
   names:['What ended','What Egypt became'],source:'The school’s printed key, page 6.'},
  {page:5,lines:['٨- ترحيب المصريين القدماء بالإسكندر الأكبر ؟'],hear:'ar-ss08Ask2',mean:'en-ss08Means2',
   strips:[['ليخلصهم من ظلم الفرس','to free them from Persian injustice','ar-ss08C']],
   names:['Why they welcomed him'],source:'The school’s printed key, page 5.'}
 ],
 later:{page:6,lines:['٨- معاملة الروم للمصريين معاملة سيئة ؟'],mean:'en-ss08Later',
  strips:[['قيام المصريين بثورات ضدهم','the Egyptians rose up against them','ar-ss08LaterAns']],
  names:['What Egyptians did'],source:'Your book, page 61. The printed key, page 6, says the same.'}
})
