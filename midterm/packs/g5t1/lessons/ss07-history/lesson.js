// Historical ages. Sheet: page 6 Q6 #4 (الملك مينا ٣٢٠٠ ق.م.), page 5 Q5 #5 (الدولة الوسطى), page 4 Q5 #2 (الدولة القديمة). Book: pp. 52–55.
const box=(view,body)=>pairKit.box(view,body,'aria-hidden="true"')
const stage=L=>L.full(skyBg)+
 L.piece('cW',box('0 0 100 120',whiteCrown),[170,86,100,120])+
 L.piece('cR',box('0 0 100 120',redCrown),[390,86,100,120])+
 L.piece('splitTag',box('0 0 560 300',splitTag),[280,0,560,300],{shown:false})+
 L.piece('double',box('0 0 560 300',doubleCrown+uniteTag),[280,0,560,300],{shown:false})+
 L.piece('cards',box('0 0 560 300',threeCards),[280,0,560,300],{shown:false})+
 L.piece('cLabs',box('0 0 560 300',cardLabs),[280,0,560,300],{shown:false})+
 L.piece('gPyr',box('0 0 560 300',greatPyr),[280,0,560,300],{shown:false})+
 L.piece('bSh',box('0 0 560 300',bigShield),[280,0,560,300],{shown:false})

lesson({id:'ss07',order:209,subject:'ss',title:'One crown, three big eras',label:'حياة المصري القديم (العصور التاريخية)',page:'ss6',
 cover:()=>box('0 0 560 300',skyBg+threeCards+cardLabs),
 asks:{guess:'Why one crown helped build big',mid:'Which era built economic projects',khufu:'Who built the Great Pyramid',mena:'Who unified Egypt in 3200 BC'},
 names:{fight:'Easier to argue',old:'Old Kingdom',ahmos:'Ahmose',khafre:'Khafre'},
 listen:'Unity under King Mena brought stability. Old Kingdom built pyramids, Middle built trade projects, New built a strong army.',
 screens:{
  async see(L){
   L.screen(1,stage(L));L.show('splitTag',1)
   await L.choose('guess',L.buttons({team:'Peace and big projects',fight:'More fighting inside'}),'team',{ask:'en-ss07Guess',free:true})
   L.next('Join the crowns '+icon('next',19),()=>L.to('eras'))
  },
  async eras(L){
   L.screen(2,stage(L))
   const join=()=>L.play('en-ss07Join',{
    before:()=>{L.show('cW',1);L.show('cR',1);L.show('splitTag',1);L.show('double',0);L.show('cards',0);L.show('cLabs',0);L.one('#cW').style.transform='';L.one('#cR').style.transform=''},
    move:()=>L.still()?[]:[[L.one('#cW'),[{transform:'translateX(0)'},{transform:'translateX(100px)'}],700,1900],[L.one('#cR'),[{transform:'translateX(0)'},{transform:'translateX(-100px)'}],700,1900]],
    cues:[[1900,()=>{L.show('cW',0);L.show('cR',0);L.show('splitTag',0);L.show('double',1)}]]
   })
   const showThree=()=>L.play('en-ss07Three',{before:()=>{L.show('double',0);L.show('cards',0);L.show('cLabs',0)},cues:[[300,()=>{L.show('cards',1);L.show('cLabs',1)}]]})
   L.next('Unite Egypt',()=>L.run(async()=>{
    L.next();await join()
    L.lines(L.ar('الملك مينا')+'<p class="pkEn on">He joined South and North in 3200 BC.</p>')
    await L.play('ar-ss07Mena',{lead:200,tail:200})
    L.next('See the 3 kingdoms',()=>L.run(async()=>{
     L.next();await showThree()
     L.lines(L.ar('الرخاء الاقتصادي')+'<p class="pkEn on">That is the name of the middle era: the age of economic prosperity.</p>')
     await L.play('ar-ss07Mid',{lead:200,tail:200})
     L.say('<b>One united team, three big chapters!</b>')
     L.next('Use it '+icon('next',19),()=>L.to('use'),'Show again',()=>L.run(async()=>{await join();await showThree()}))
    }))
   }))
   L.say('First, join the two crowns of Egypt.')
  },
  async use(L){
   L.screen(3,stage(L));L.show('cW',0);L.show('cR',0);L.show('cards',1)
   await L.choose('mid',L.buttons({mid:'<span lang="ar" dir="rtl">الدولة الوسطى</span>',old:'<span lang="ar" dir="rtl">الدولة القديمة</span>'}),'mid',{ask:'en-ss07MidQ',wrong:'en-ss07MidNo'})
   await L.play('en-ss07MidYes');L.show('cards',0);L.show('gPyr',1)
   await L.choose('khufu',L.buttons({khufu:'<span lang="ar" dir="rtl">خوفو</span>',mina:'<span lang="ar" dir="rtl">مينا</span>'}),'khufu',{ask:'en-ss07KhufuQ',wrong:'en-ss07KhufuNo'})
   await L.play('en-ss07Done')
   L.next(L.data.run.wrong?'One more '+icon('next',19):'The school question '+icon('next',19),()=>L.data.run.wrong?L.to('fresh'):L.finish())
  },
  async fresh(L){
   L.screen(3,stage(L));L.show('cW',0);L.show('cR',0);L.show('double',1)
   await L.choose('mena',L.buttons({mina:'<span lang="ar" dir="rtl">مينا</span>',khufu:'<span lang="ar" dir="rtl">خوفو</span>'}),'mina',{ask:'en-ss07Fresh',wrong:'en-ss07FreshNo'})
   await L.play('en-ss07FreshYes')
   L.next('The school question '+icon('next',19),()=>L.finish())
  }
 },
 games:[{game:'glitch',items:['fact-2','fact-3','fact-4','fact-5','timeline'],label:'العصور التاريخية'},
  {game:'era-draft-league',items:['era-t2-04','era-t2-09','era-t2-10','era-t2-11','era-t2-12','era-t3-05','era-t3-10','era-t3-11','era-t3-12','era-t3-14'],label:'العصور التاريخية'}],
 school:[
  {page:6,lines:['السؤال السادس : ما النتائج المترتبة على ؟','٤- توحيد الملك مينا لمصر عام ٣٢٠٠ ق.م.'],hear:'ar-ss07Ask1',mean:'en-ss07Means1',intro:'en-ss07Strips1',
   strips:[['تأسيس أول أسرة حاكمة في مصر','Egypt’s first ruling family','ar-ss07A'],['بناء مدينة «من - نفر»','building the city of Men-Nefer','ar-ss07B'],['تحقيق الإستقرار','bringing stability','ar-ss07C']],
   names:['First family','Capital city','Result'],source:'The school’s printed key, page 6.'},
  {page:5,lines:['٥- تسمية عصر الدولة الوسطى بعصر «الرخاء الاقتصادي» ؟'],hear:'ar-ss07Ask2',mean:'en-ss07Means2',
   strips:[['لإهتمام ملوكها بإقامة المشروعات الإقتصادية','because kings built economic projects','ar-ss07D'],['فى الزراعة والصناعة والتجارة','in farming, industry, and trade','ar-ss07E']],
   names:['What they built','Which areas'],source:'The school’s printed key, page 5.'}
 ],
 later:{page:4,lines:['٢- تسمية عصر الدولة القديمة بعصر «بُناة الأهرامات» ؟'],mean:'en-ss07Later',
  strips:[['لكثرة ماشيده ملوكها','because its kings built so many','ar-ss07L1'],['من أهرامات ضخمة','huge pyramids','ar-ss07L2']],
  names:['Who built them','What they built'],source:'The school’s printed key, page 4.'}
})
