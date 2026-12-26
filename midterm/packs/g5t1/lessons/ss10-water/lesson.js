// Water resources. Sheet: page 5 Q5 #3 (أهمية المياه العذبة), page 7 Q8 #2 (التلوث) & #3 (أمثلة), page 3 Q3 #4 & #11. Book: pp. 76–80.
const box=(view,body)=>pairKit.box(view,body,'aria-hidden="true"')
const stage=L=>L.full(skyBg)+
 L.piece('line',box('0 0 560 300',splitLine),[280,0,560,300],{shown:false})+
 L.piece('fresh',box('0 0 560 300',freshSide),[280,0,560,300],{shown:false})+
 L.piece('salty',box('0 0 560 300',saltySide),[280,0,560,300],{shown:false})+
 L.piece('fTag',box('0 0 560 300',freshTag),[280,0,560,300],{shown:false})+
 L.piece('sTag',box('0 0 560 300',saltyTag),[280,0,560,300],{shown:false})+
 L.piece('shield',box('0 0 560 300',keepClean),[280,0,560,300],{shown:false})+
 L.piece('plant',box('0 0 560 300',skyBg+plantScene),[280,0,560,300],{shown:false})+
 L.piece('nile',box('0 0 560 300',skyBg+nileScene),[280,0,560,300],{shown:false})+
 L.piece('oasis',box('0 0 560 300',oasisScene),[280,0,560,300],{shown:false})+
 L.piece('below',box('0 0 560 300',belowWater),[280,0,560,300],{shown:false})

lesson({id:'ss10',order:212,subject:'ss',title:'Why can’t we drink the sea?',label:'موارد المياه',page:'ss5',
 cover:()=>box('0 0 560 300',skyBg+splitLine+freshSide+saltySide+freshTag+saltyTag),
 asks:{guess:'Can you water crops from the sea',med:'Is the Mediterranean fresh or salty',desal:'Which station takes the salt out',main:'Main source of fresh water in Egypt'},
 names:{no:'No, it is too salty',yes:'Yes, any water works',fresh:'Fresh water',baqar:'Bahr El-Baqar',sea:'Red Sea'},
 listen:'Fresh water (Nile, Lake Nasser, rain, groundwater) is for drinking and farming; sea water is salty and needs desalination at Ain Sokhna.',
 screens:{
  async see(L){
   L.screen(1,stage(L));L.show('line',1);L.show('fresh',1);L.show('salty',1)
   await L.choose('guess',L.buttons({no:'No, it is too salty',yes:'Yes, any water works'}),'no',{ask:'en-ss10Guess',free:true})
   L.next('Compare water '+icon('next',19),()=>L.to('sort'))
  },
  async sort(L){
   L.screen(2,stage(L));L.show('line',1);L.show('fresh',1);L.show('salty',1)
   const types=()=>L.play('en-ss10Types',{before:()=>{L.show('fTag',0);L.show('sTag',0);L.show('shield',0)},cues:[[300,()=>{L.show('fTag',1);L.show('sTag',1)}]]})
   const keep=()=>L.play('en-ss10Keep',{before:()=>{L.show('fTag',1);L.show('sTag',1);L.show('shield',0)},cues:[[300,()=>L.show('shield',1)]]})
   L.next('Which one is fresh?',()=>L.run(async()=>{
    L.next();await types()
    L.lines(L.ar('المياه العذبة')+'<p class="pkEn on">For drinking, farming, industry, homes and fishing.</p>')
    await L.play('ar-ss10Fresh',{lead:200,tail:200})
    L.next('Is there more?',ground)
   }))
   // The fourth kind of fresh water in the book, page 77.
   const ground=()=>L.run(async()=>{
    L.next();L.show('oasis');L.show('below',0)
    await L.play('en-ss10Under',{tail:300,cues:[[L.said('en-ss10Under','fresh'),()=>L.show('below')]]})
    L.lines(L.ar('المياه الجوفية')+'<p class="pkEn on">groundwater</p>')
    await L.play('en-ss10Ground',{tail:300,before:()=>L.show('below')});await L.play('ar-ss02Ground',{say:'',tail:300})
    L.next('Protect the water',()=>L.run(async()=>{
     L.show('oasis',0);L.show('below',0)
     L.next();await keep()
     L.lines(L.ar('تحلية مياه البحر')+'<p class="pkEn on">Taking the salt out of sea water.</p>')
     await L.play('ar-ss10Desal',{lead:200,tail:200})
     L.say('<b>Fresh water is precious. Keep it clean!</b>')
     L.next('Use it '+icon('next',19),()=>L.to('use'),'Show again',()=>L.run(async()=>{await types();await keep()}))
    }))
   })
   L.say('A river and a sea. What is different?')
  },
  async use(L){
   L.screen(3,stage(L));L.show('salty',1);L.show('fresh',1);L.show('line',1)
   await L.choose('med',L.buttons({salty:'<span lang="ar" dir="rtl">مياه مالحة</span>',fresh:'<span lang="ar" dir="rtl">مياه عذبة</span>'}),'salty',{ask:'en-ss10MedQ',wrong:'en-ss10MedNo'})
   await L.play('en-ss10MedYes');L.show('salty',0);L.show('fresh',0);L.show('line',0);L.show('plant',1)
   await L.choose('desal',L.buttons({sokhna:'<span lang="ar" dir="rtl">العين السخنة</span>',baqar:'<span lang="ar" dir="rtl">بحر البقر</span>'}),'sokhna',{ask:'en-ss10DesQ',wrong:'en-ss10DesNo'})
   await L.play('en-ss10Done')
   L.next(L.data.run.wrong?'One more '+icon('next',19):'Practice on the map '+icon('next',19),()=>L.data.run.wrong?L.to('fresh'):L.finish())
  },
  async fresh(L){
   L.screen(3,stage(L));L.show('nile',1)
   await L.choose('main',L.buttons({nile:'<span lang="ar" dir="rtl">نهر النيل</span>',sea:'<span lang="ar" dir="rtl">البحر الأحمر</span>'}),'nile',{ask:'en-ss10FreshQ',wrong:'en-ss10FreshNo'})
   await L.play('en-ss10FreshYes')
   L.next('Practice on the map '+icon('next',19),()=>L.finish())
  }
 },
 // Book printed pp. 76–78 (PDF pp. 77–79); revision sheet maps, p. 1, nos. 3 and 16.
 // Freshwater: Lake Nasser and Nile; salty water: Mediterranean and Lake Bardawil.
 games:[{game:'egypt-treasure-map',items:['m1-3','m2-6','m1-4','m3-4'],label:'Fresh and salty water'}],
 school:[
  {page:5,lines:['٣- أهمية المياه العذبة في حياتنا ؟'],hear:'ar-ss10Ask1',mean:'en-ss10Means1',intro:'en-ss10Strips1',
   strips:[['تستخدم في الشرب والزراعة','for drinking and farming','ar-ss10A'],['والصناعة والأغراض المنزلية','industry and home uses','ar-ss10B'],['وصيد الأسماك','and fishing','ar-ss10C']],
   names:['Two uses','Two more','One more'],source:'The school’s printed key, page 5.'},
  {page:7,lines:['٢- مقترحاً واحداً للحفاظ على المياه من التلوث.'],hear:'ar-ss10Ask2',mean:'en-ss10Means2',
   strips:[['عدم إلقاء المخلفات في نهر النيل والترع','do not throw waste in the Nile and canals','ar-ss10D'],['معالجة مياه الصرف قبل تصريفها','treat wastewater before releasing it','ar-ss10E']],
   names:['One idea','Or this one'],source:'The school’s printed key, page 7.'}
 ],
 later:{page:7,lines:['٣- مثالاً واحداً للمياه العذبة ومثالاً واحداً للمياه المالحة في مصر.'],mean:'en-ss10Later',
  strips:[['نهر النيل','the River Nile (Lake Nasser or rain is right too)','ar-ss10L1'],['البحر المتوسط','the Mediterranean Sea (the Red Sea is right too)','ar-ss10L2']],
  names:['Fresh example','Salty example'],source:'The school’s printed key, page 7.'}
})
