// Water resources. Sheet: page 5 Q5 #3 (أهمية المياه العذبة), page 7 Q8 #2 (التلوث) & #3 (أمثلة), page 3 Q3 #4 & #11. Book: pp. 76–80.
const box=(view,body)=>pairKit.box(view,body,'aria-hidden="true"')
const stage=L=>L.full(skyBg)+
 L.piece('line',box('0 0 560 300',splitLine),[280,0,560,300],{shown:false})+
 L.piece('fresh',box('0 0 560 300',freshSide),[280,0,560,300],{shown:false})+
 L.piece('salty',box('0 0 560 300',saltySide),[280,0,560,300],{shown:false})+
 L.piece('fTag',box('0 0 560 300',freshTag),[280,0,560,300],{shown:false})+
 L.piece('sTag',box('0 0 560 300',saltyTag),[280,0,560,300],{shown:false})+
 L.piece('shield',box('0 0 560 300',cleanShield),[280,0,560,300],{shown:false})+
 L.piece('plant',box('0 0 560 300',skyBg+plantScene),[280,0,560,300],{shown:false})+
 L.piece('nile',box('0 0 560 300',skyBg+nileScene),[280,0,560,300],{shown:false})

lesson({id:'ss10',order:212,subject:'ss',title:'Why can’t we drink the sea?',label:'موارد المياه',page:'ss5',
 cover:()=>box('0 0 560 300',skyBg+splitLine+freshSide+saltySide+freshTag+saltyTag),
 asks:{guess:'Can sea water water crops directly',med:'Is the Mediterranean fresh or salty',desal:'Which plant desalinates seawater',main:'Main source of fresh water in Egypt'},
 names:{yes:'Yes, sea water works',fresh:'Fresh water',baqar:'Bahr El-Baqar',sea:'Red Sea'},
 listen:'Fresh water (Nile, Lake Nasser, rain) is for drinking and farming; sea water is salty and needs desalination at Ain Sokhna.',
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
   L.next('Label both sides',()=>L.run(async()=>{
    L.next();await types()
    L.lines(L.ar('المياه العذبة')+'<p class="pkEn on">Nile, Lake Nasser, rain: drink, farm, industry, homes, fish.</p>')
    await L.play('ar-ss10Fresh',{lead:200,tail:200})
    L.next('Protect the water',()=>L.run(async()=>{
     L.next();await keep()
     L.lines(L.ar('تحلية مياه البحر')+'<p class="pkEn on">Keep the Nile clean. Ain Sokhna turns seawater fresh.</p>')
     await L.play('ar-ss10Desal',{lead:200,tail:200})
     L.say('<b>Fresh water is precious. Keep it clean!</b>')
     L.next('Use it '+icon('next',19),()=>L.to('use'),'Show again',()=>L.run(async()=>{await types();await keep()}))
    }))
   }))
   L.say('Compare the river side and the sea side.')
  },
  async use(L){
   L.screen(3,stage(L));L.show('salty',1);L.show('fresh',1);L.show('line',1)
   await L.choose('med',L.buttons({salty:'<span lang="ar" dir="rtl">مياه مالحة</span>',fresh:'<span lang="ar" dir="rtl">مياه عذبة</span>'}),'salty',{ask:'en-ss10MedQ',wrong:'en-ss10MedNo'})
   await L.play('en-ss10MedYes');L.show('salty',0);L.show('fresh',0);L.show('line',0);L.show('plant',1)
   await L.choose('desal',L.buttons({sokhna:'<span lang="ar" dir="rtl">العين السخنة</span>',baqar:'<span lang="ar" dir="rtl">بحر البقر</span>'}),'sokhna',{ask:'en-ss10DesQ',wrong:'en-ss10DesNo'})
   await L.play('en-ss10Done')
   L.next(L.data.run.wrong?'One more '+icon('next',19):'The school question '+icon('next',19),()=>L.data.run.wrong?L.to('fresh'):L.finish())
  },
  async fresh(L){
   L.screen(3,stage(L));L.show('nile',1)
   await L.choose('main',L.buttons({nile:'<span lang="ar" dir="rtl">نهر النيل</span>',sea:'<span lang="ar" dir="rtl">البحر الأحمر</span>'}),'nile',{ask:'en-ss10FreshQ',wrong:'en-ss10FreshNo'})
   await L.play('en-ss10FreshYes')
   L.next('The school question '+icon('next',19),()=>L.finish())
  }
 },
 school:[
  {page:5,lines:['٣- أهمية المياه العذبة في حياتنا ؟'],hear:'ar-ss10Ask1',mean:'en-ss10Means1',intro:'en-ss10Strips1',
   strips:[['تستخدم في الشرب والزراعة','for drinking and farming','ar-ss10A'],['والصناعة والأغراض المنزلية','industry and home uses','ar-ss10B'],['وصيد الأسماك','and fishing','ar-ss10C']],
   names:['Drink & farm','Industry & homes','Fish'],source:'The school’s printed key, page 5.'},
  {page:7,lines:['٢- مقترحاً واحداً للحفاظ على المياه من التلوث.'],hear:'ar-ss10Ask2',mean:'en-ss10Means2',
   strips:[['عدم إلقاء المخلفات فى نهر النيل والترع','do not throw waste in the Nile and canals','ar-ss10D'],['معالجة مياه الصرف قبل تصريفها','treat wastewater before releasing it','ar-ss10E']],
   names:['Stop waste','Treat water'],source:'The school’s printed key, page 7.'}
 ],
 later:{page:7,lines:['٣- مثالاً واحداً للمياه العذبة ومثالاً واحداً للمياه المالحة في مصر.'],mean:'en-ss10Later',
  strips:[['نهر النيل','the Nile River (or Lake Nasser, rain)','ar-ss10L1'],['البحر المتوسط','the Mediterranean Sea (or Red Sea, Bardawil)','ar-ss10L2']],
  names:['Fresh example','Salty example'],source:'The school’s printed key, page 7.'}
})
