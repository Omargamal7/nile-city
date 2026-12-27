// The one it lands on. Book pages 15 and 30. School question: sheet page 13, fourth question, part one.
const watered=[['سَقَى','watered','act'],['الْفَلَّاحُ','the farmer','did'],['الْأَرْ|ض','the land','got']]
const bought=[['اشْتَرَتِ','bought','act'],['الطَّالِبَةُ','the student','did'],['الْأَقْلَا|م','the pencils','got'],['مِنَ الْمَكْتَبَةِ','from the shop','-']]
const ate=[['أَكَلَ','ate','-'],['الطِّفْ|لُ','the child','did'],['التُّفَّا|ح','the apples','got']]
const put=[['وَضَعَ','put','-'],['الْمُعَلِّمُ','the teacher','did'],['الْكِتَا|ب','the book','got'],['عَلَى الطَّاوِلَةِ','on the table','-']]
// The object before the one who did it: the school worksheet of October. The first line is the same sentence in the usual order.
const tidyA=[['يُرَتِّبُ','tidies','act'],['الْوَلَ|دُ','the boy','did'],['الْغُرْفَ|ة','the room','got']]
const tidyB=[['يُرَتِّبُ','tidies','act'],['الْغُرْفَ|ة','the room','got'],['الْوَلَ|دُ','the boy','did']]
const news=[['تَقْرَأُ','read','-'],['الْأَخْبَا|ر','the news','got'],['الْمُذِيعَا|تُ','the presenters','did']]
const dim=(L,on)=>L.all('.ruW').forEach(w=>{w.classList.toggle('wait',on);w.classList.remove('on')})
const wet=(L,on)=>{L.show('green',on);L.show('water',0)}
const name="<div class='ruName'><span lang='ar'>مَفْعُولٌ بِهِ</span>the one it lands on</div>"

lesson({id:'ar01',order:101,subject:'ar',title:'Where does it land?',label:'الْمَفْعُولُ بِهِ',page:'ar13',practicePages:["ar13","ar23","ar26","ar28"],steps:4,
 cover:()=>box('0 0 560 300',sky+land+farmer(120,170,1.05)+g(170,150,can)+g(256,146,water)),
 asks:{guess:'Where the water landed',eat:'Which word gets the line',end:'How the word is written',fresh:'The new sentence',news:'Object first: which word gets the line'},
 names:{presenters:'The presenters',farmer:'On the farmer',child:'The child',teacher:'The teacher',u:'التُّفَّاحُ',i:'التُّفَّاحِ'},
 listen:'“The action lands on this word, so here it gets the small line on top.”',
 screens:{
  // Screen 1. He only listens and guesses.
  async guess(L){
   L.screen(1,field(L),line(watered,{en:false}))
   await L.choose('guess',L.buttons({land:'On the land',farmer:'On the farmer'}),'land',{ask:[['ar-ar01Water',{lead:300,tail:300,say:'Listen.'}],'en-ar01Guess'],free:true})
   L.next('Let me see '+icon('next',19),()=>L.to('build'))
  },
  // Screen 2. Word by word: the action, who did it, where it landed. The line falls when the water does.
  async build(L){
   L.screen(2,field(L),line(watered))
   const first=()=>L.run(async()=>{
    L.next()
    await L.play('en-ar01Order',{before:()=>{wet(L,false);dim(L,true);mark(2)},cues:[[700,()=>{word(0).classList.remove('wait');light(0)}],[2300,()=>{word(1).classList.remove('wait');light(1)}]]})
    let m
    await L.play('en-ar01Land',{lead:300,before:()=>{wet(L,false);word(2).classList.add('wait');m=mark(2,'top',{shown:false})},
     move:()=>L.still()?[]:[drop(m,1500,2300)],cues:[[0,()=>L.show('water')],[900,()=>{wet(L,true);L.show('water',0);word(2).classList.remove('wait');light(2)}],[L.still()?1500:2300,()=>{m.style.opacity=1}]]})
    await L.play('ar-ar01Water',{lead:200,tail:300,say:''})
    L.next('Next '+icon('next',19),many,'Water it again',first)
   })
   const many=()=>{
    L.screen(2,L.full(shop)+L.piece('girl',box('0 0 170 200',girl(80,96,1.05)),[110,72,180,212])+L.piece('pencils',box('0 0 250 170',pencils),[395,110,230,156]),line(bought))
    const show=()=>L.run(async()=>{
     let m
     await L.play('ar-ar01Pens',{lead:300,tail:200,say:'',before:()=>{for(const i of [0,1,2])light(i);m=mark(2,'top',{shown:false})}})
     await L.play('en-ar01Many',{before:()=>{m=mark(2,'top',{shown:false})},move:()=>L.still()?[]:[drop(m,900,1700)],cues:[[L.still()?900:1700,()=>{m.style.opacity=1}]]})
     if(!L.one('.ruName'))L.one('.pkLines').insertAdjacentHTML('beforeend',name)
     await L.play('ar-ar01Name',{lead:200,tail:300,say:''})
     await L.play('en-ar01Kind');L.one('.pkLines').insertAdjacentHTML('beforeend',"<div class='ruName'><span lang='ar'>جَمْعُ تَكْسِيرٍ</span>a plural that changes inside</div>")
     await L.play('ar-ar01Tb',{lead:200,tail:300,say:''})
     L.say('<b>Say which word gets the line, and why.</b>')
     L.next('Next '+icon('next',19),()=>L.to('swap'))
    })
    show()
   }
   first()
  },
  // The words change places. The line stays with the thing it lands on, not with the last word.
  async swap(L){
   L.screen(3,L.full(bedroom)+L.piece('mess',box('0 0 560 300',mess),[280,0,560,300])+L.piece('kid',one(boy),[130,74,180,212]),line(tidyA))
   L.run(async()=>{
    L.next();L.lines(line(tidyA));L.show('mess');let m
    await L.play('ar-ar01Tidy',{lead:300,tail:300,say:'',before:()=>{for(const i of [0,1,2])light(i);m=mark(2,'top')},cues:[[1200,()=>L.show('mess',0)]]})
    await L.play('en-ar01Tidy',{tail:300})
    await L.play('ar-ar01Swap',{lead:300,tail:300,say:'',before:()=>{L.lines(line(tidyB));for(const i of [0,1,2])light(i);mark(1,'top')}})
    await L.play('en-ar01Swap');await L.play('en-ar01Moved')
    L.next('Try one '+icon('next',19),async()=>{
     L.next();L.one('.pkStage').innerHTML=L.full(studio)+L.piece('anna',one(girl),[150,82,170,200])+L.piece('noor',one(girl),[410,82,170,200])+L.piece('paper',box('0 0 120 90',newsPaper),[280,150,130,98])+L.piece('odd',box('0 0 120 90',newsFace),[280,132,190,143],{shown:false})
     L.lines(line(news,{tap:true}))
     const odd=on=>{L.show('odd',on);L.show('paper',!on)}
     await L.choose('news',{news:word(1),presenters:word(2)},'news',{ask:[['ar-ar01News',{lead:300,tail:300,say:''}],'en-ar01News'],wrong:'en-ar01NewsNo',oops:()=>odd(true)})
     odd(false);mark(1,'top');light(1);await L.play('en-ar01NewsYes')
     L.next('Use it '+icon('next',19),()=>L.to('use'))
    })
   })
  },
  // Screen 4. If the child gets the line, the sentence says that the apple ate the child.
  async use(L){
   L.screen(4,L.full(yard)+L.piece('kid',box('0 0 170 200',boy(80,96,1.05)),[150,78,180,212])+L.piece('apples',box('0 0 220 130',apple(56,76,.95)+apple(166,76,.95)),[380,150,220,130])+
    L.piece('giant',box('0 0 220 220',apple(110,122,2.05,mean)),[360,52,250,250],{shown:false})+L.piece('tiny',box('0 0 170 200',boy(80,96,1.05)),[110,170,100,118],{shown:false}),line(ate,{tap:true}))
   const turned=on=>{for(const [id,x] of [['kid',!on],['apples',!on],['giant',on],['tiny',on]])L.show(id,x);ruleKit.end(1,on?'ل':'لُ');if(on)mark(1,'top')}
   light(1);await L.choose('eat',{child:word(1),apples:word(2)},'apples',{ask:[['ar-ar01Apples',{lead:300,tail:300,say:''}],'en-ar01Eat'],wrong:'en-ar01Oops',oops:()=>turned(true)})
   turned(false);light(2)
   await L.play('en-ar01Yes')
   await L.choose('end',L.buttons({a:'<span lang="ar">التُّفَّاحَ</span>',u:'<span lang="ar">التُّفَّاحُ</span>',i:'<span lang="ar">التُّفَّاحِ</span>'},'three'),'a',{ask:'en-ar01End',wrong:'en-ar01Top'})
   mark(2,'top')                                       // only now: before, the word would show him the answer
   await L.play('en-ar01Done')
   L.next(L.data.run.wrong?'One more '+icon('next',19):'The school question '+icon('next',19),()=>L.data.run.wrong?L.to('fresh'):L.finish())
  },
  // Only after a wrong tap: the same idea in a new picture. Never a third task.
  async fresh(L){
   L.screen(4,L.full(desk)+L.piece('book',box('0 0 100 60',book),[430,146,110,66])+L.piece('teacher',box('0 0 170 200',ruleKit.teacher(80,96,1.05)),[190,72,180,212]),line(put,{tap:true}))
   await L.choose('fresh',{teacher:word(1),book:word(2)},'book',{ask:[['ar-ar01Book',{lead:300,tail:300,say:''}],'en-ar01Fresh'],wrong:'en-ar01Which'})
   mark(2,'top');light(2);await L.play('en-ar01Done')
   L.next('The school question '+icon('next',19),()=>L.finish())
  }
 },
 games:[{game:'penalty-shootout',items:['g1-t1-01','g1-t1-02','g1-t1-03','g1-t1-04','g1-t1-05','g1-t1-06','g1-t1-07','g1-t1-08','g1-t1-09','g1-t1-10','g1-t3-01','g1-t3-02','g1-t3-03','g1-t3-04','g1-t3-05','g1-t3-06','g1-t3-07'],label:'المفعول به'}],
 school:[
  {page:13,lines:['… ينتظر الحفيدان: مالك وعمر الصيف بفارغ الصبر لزيارتها …','استخرج من الفقرة السابقة:','١ مفعولًا به مفردًا، وأعرِبه:'],mean:'en-ar01Means',intro:'en-ar01Strips',
   strips:[['الصيفَ','the summer','ar-ar01Sa'],['مفعول به منصوب','the one it lands on, with its object ending','ar-ar01Sb'],['وعلامة نصبه الفتحة الظاهرة','and its sign is the small line on top','ar-ar01Sc']],
   names:['The word','Its job','Its sign'],source:'The rule and its words: your Arabic book, page 30. This sheet has no printed answers.'},
  {page:13,lines:['… وتروي الجدة قِصَصًا مُسلِّية …','٢ مفعولًا به جمعًا، وبيِّن نَوعَه:'],mean:'en-ar01Means2',
   strips:[['قِصَصًا','stories','ar-ar01Ta'],['جمع تكسير','a plural that changes inside the word','ar-ar01Tb']],names:['The word','Which kind of plural'],source:'The kinds of plural: your Arabic book, page 30. The word has no «ال» here, so its small line is written twice.'}
 ],
 later:{page:23,lines:['… ويذاكر <u>الدروس</u> …','أعرب ما تحته خط. ٢ الدروس:'],mean:'en-ar01Later',strips:[['مفعول به منصوب','the one it lands on','ar-ar01Sb'],['وعلامة نصبه الفتحة','its sign is the small line on top','ar-ar01Ua'],['لأنه جمع تكسير','because it is a plural that changes inside','ar-ar01Ub']],names:['Its job','Its sign','Why'],source:'Your Arabic book, page 30. The sheet uses the same words on page 26.'}
})
