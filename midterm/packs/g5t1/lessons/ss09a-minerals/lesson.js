// Mining & minerals. Sheet: page 6 Q7 #2 (التعدين), page 5 Q5 #9 (الفوسفات), page 4 Q4a #1 (الذهب) & #5 (الحديد). Book: pp. 68–70.
const box=(view,body)=>pairKit.box(view,body,'aria-hidden="true"')
const stage=L=>L.full(skyBg)+
 L.piece('cover',box('0 0 560 300',rockCover),[280,0,560,300])+
 L.piece('pockets',box('0 0 560 300',pockets),[280,0,560,300],{shown:false})+
 L.piece('links',box('0 0 560 300',linkLines),[280,0,560,300],{shown:false})+
 L.piece('labs',box('0 0 560 300',mineLabels),[280,0,560,300],{shown:false})+
 L.piece('digTag',box('0 0 560 300',digTag),[280,0,560,300],{shown:false})+
 L.piece('prods',box('0 0 560 300',products),[280,0,560,300])+
 L.piece('phos',box('0 0 560 300',skyBg+phosOnly),[280,0,560,300],{shown:false})+
 L.piece('gold',box('0 0 560 300',skyBg+goldOnly),[280,0,560,300],{shown:false})

lesson({id:'ss09a',order:211,subject:'ss',title:'What hides under Egypt’s sand?',label:'الثروة المعدنية',page:'ss6',
 cover:()=>box('0 0 560 300',skyBg+pockets+linkLines+products+mineLabels),
 asks:{guess:'Where metals come from',phos:'What phosphate is used for',iron:'Where iron is mined',gold:'Mineral mined at Sukari'},
 names:{trees:'Made in a factory',jewel:'Making jewellery',sukari:'Sukari Mine',iron:'Iron'},
 listen:'Mining gets minerals out from under the ground, or from near its surface. Gold makes jewellery, iron builds machines, and phosphate is used to make farm fertilizers.',
 screens:{
  async see(L){
   L.screen(1,stage(L))
   await L.choose('guess',L.buttons({ground:'From under the ground',trees:'Made in a factory'}),'ground',{ask:'en-ss09aGuess',free:true})
   L.next('Look underground '+icon('next',19),()=>L.to('dig'))
  },
  async dig(L){
   L.screen(2,stage(L))
   const open=()=>L.play('en-ss09aDig',{before:()=>{L.show('cover',1);L.show('pockets',0);L.show('links',0);L.show('labs',0);L.show('digTag',0)},cues:[[300,()=>{L.show('cover',0);L.show('pockets',1);L.show('digTag',1)}]]})
   const link=()=>L.play('en-ss09aLink',{before:()=>{L.show('cover',0);L.show('pockets',1);L.show('digTag',0);L.show('links',0);L.show('labs',0)},cues:[[300,()=>{L.show('links',1);L.show('labs',1)}]]})
   L.next('Dig underground',()=>L.run(async()=>{
    L.next();await open()
    L.lines(L.ar('التعدين')+'<p class="pkEn on">Getting minerals and energy sources out from under the ground, or from near its surface.</p>')
    await L.play('ar-ss09aMine',{lead:200,tail:200})
    L.next('Match to products',()=>L.run(async()=>{
     L.next();await link()
     L.lines(L.ar('الفوسفات')+'<p class="pkEn on">Gold: jewellery. Iron: machines. Phosphate: farm fertilizers.</p>')
     await L.play('ar-ss09aPhos',{lead:200,tail:200})
     // The two places of the questions on the next screen.
     L.lines(`<div class="pkLine" lang="ar" dir="rtl">منجم السكري</div><p class="pkEn on">Sukari Mine: gold, in the Eastern Desert.</p><div class="pkLine" lang="ar" dir="rtl">الواحات البحرية</div><p class="pkEn on">Bahariya Oasis: iron, in the Western Desert.</p>`)
     await L.play('en-ss09aWhere',{tail:300})
     L.say('<b>Dig it out, then put it to work!</b>')
     L.next('Use it '+icon('next',19),()=>L.to('use'),'Show again',()=>L.run(async()=>{await open();await link()}))
    }))
   }))
   L.say('Open the rock layer to see what is hidden.')
  },
  async use(L){
   L.screen(3,stage(L));L.show('cover',0);L.show('prods',0);L.show('phos',1)
   await L.choose('phos',L.buttons({fert:'Fertilizers and insect sprays',jewel:'Gold jewellery'}),'fert',{ask:'en-ss09aPhosQ',wrong:'en-ss09aPhosNo'})
   await L.play('en-ss09aPhosYes');L.show('phos',0);L.show('pockets',1);L.show('prods',1)
   await L.choose('iron',L.buttons({bah:'<span lang="ar" dir="rtl">الواحات البحرية</span>',suk:'<span lang="ar" dir="rtl">منجم السكري</span>'}),'bah',{ask:'en-ss09aIronQ',wrong:'en-ss09aIronNo'})
   await L.play('en-ss09aDone')
   L.next(L.data.run.wrong?'One more '+icon('next',19):'The school question '+icon('next',19),()=>L.data.run.wrong?L.to('fresh'):L.finish())
  },
  async fresh(L){
   L.screen(3,stage(L));L.show('cover',0);L.show('prods',0);L.show('gold',1)
   await L.choose('gold',L.buttons({gold:'<span lang="ar" dir="rtl">الذهب</span>',iron:'<span lang="ar" dir="rtl">الحديد</span>'}),'gold',{ask:'en-ss09aFresh',wrong:'en-ss09aFreshNo'})
   await L.play('en-ss09aFreshYes')
   L.next('The school question '+icon('next',19),()=>L.finish())
  }
 },
 games:[{game:'egypt',items:['map-iron','craft-iron','map-gold','craft-gold','map-phos','craft-phos','map-mang','craft-mang','recall-0','recall-1'],label:'الثروة المعدنية'},
  {game:'egypt-treasure-map',items:['m2-5','m3-3','m4-3','m4-4','m5-3','m5-5'],label:'الثروة المعدنية'}],
 school:[
  {page:6,lines:['السؤال السابع : ما المقصود بالمصطلحات التالية :','٢- التعدين .'],hear:'ar-ss09aAsk1',mean:'en-ss09aMeans1',intro:'en-ss09aStrips1',
   strips:[['استخراج المعادن ومصادر الطاقة','digging out minerals and energy','ar-ss09aA'],['من باطن الأرض','from under the ground','ar-ss09aB']],
   names:['What is dug out','From where'],source:'The school’s printed key, page 6.'},
  {page:5,lines:['٩- أهمية خام الفوسفات ؟'],hear:'ar-ss09aAsk2',mean:'en-ss09aMeans2',
   strips:[['يدخل في صناعة الأسمدة الزراعية','is used to make farm fertilizers','ar-ss09aC'],['والمبيدات الحشرية','and insect sprays','ar-ss09aD']],
   names:['First use','Second use'],source:'The school’s printed key, page 5.'}
 ],
 later:{page:4,lines:['١- معدن يُستخدم في صناعة الحُلي ويُستخرج من منجم السكري هو ...'],mean:'en-ss09aLater',
  strips:[['الذهب','gold','ar-ss09aLaterAns']],names:['Mineral name'],source:'The school’s printed key, page 4.'}
})
