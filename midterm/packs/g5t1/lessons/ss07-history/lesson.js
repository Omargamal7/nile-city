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
 L.piece('bSh',box('0 0 560 300',bigShield),[280,0,560,300],{shown:false})+
 L.piece('caps',box('0 0 560 300',capitals),[280,0,560,300],{shown:false})+
 L.piece('thebes',box('0 0 560 300',thebes),[280,0,560,300],{shown:false})+
 L.piece('first',box('0 0 560 300',firstTag),[280,0,560,300],{shown:false})

const over=(...names)=>L=>L.full(names[0]==='ahmose'?heroBg:skyBg)+names.map(k=>L.piece(k,box('0 0 560 300',({djoser,khufu,khafre,waters,canalCut,ahmose,thutmose,ramses,treaty})[k]),[280,0,560,300],{shown:false})).join('')

lesson({id:'ss07',order:209,subject:'ss',title:'One crown, three big eras',label:'حياة المصري القديم (العصور التاريخية)',page:'ss6',steps:7,
 cover:()=>box('0 0 560 300',skyBg+threeCards+cardLabs),
 asks:{guess:'Why one crown helped build big',mid:'Which era built economic projects',khufu:'Who built the Great Pyramid',mena:'Who unified Egypt in 3200 BC',hero:'Why Ramses is the hero of war and peace'},
 names:{never:'He never fought',fight:'Easier to argue',old:'Old Kingdom',ahmos:'Ahmose',khafre:'Khafre'},
 listen:'Unity under King Mena brought stability. Old Kingdom built pyramids, Middle built trade projects, New built a strong army. Each king by what he did: Djoser the first pyramid, Senusret the canal, Ahmose drove out the Hyksos.',
 screens:{
  async see(L){
   L.screen(1,stage(L));L.show('splitTag',1)
   await L.choose('guess',L.buttons({team:'Peace and big projects',fight:'More fighting inside'}),'team',{ask:'en-ss07Guess',free:true})
   L.next('Meet the two kingdoms '+icon('next',19),()=>L.to('crowns'))
  },
  // Book page 49: two kingdoms, a first union that broke, and a second one that lasted.
  async crowns(L){
   L.screen(2,stage(L));L.show('splitTag',1)
   const apart=()=>{for(const k of ['#cW','#cR'])L.one(k).style.transform=''}
   const meet=()=>L.run(async()=>{
    L.next();L.lines('');apart();for(const k of ['caps','thebes','first'])L.show(k,0);L.show('splitTag',1)
    await L.play('en-ss07North',{tail:300,cues:[[L.said('en-ss07North','capital'),()=>L.show('caps')]]})
    await L.play('en-ss07South',{tail:300})
    await L.play('en-ss07Thebes',{tail:300,before:()=>L.show('thebes')})
    L.lines(chips([['بوتو','Buto: capital of the North'],['نخب','Nekheb: capital of the South'],['طيبة','Thebes: Luxor today']]))
    L.next('The first try '+icon('next',19),first,'Hear it again',meet)
   })
   const first=()=>L.run(async()=>{
    L.next();L.lines('');for(const k of ['caps','thebes'])L.show(k,0)
    const near=[['#cW',64],['#cR',-64]]
    await L.play('en-ss07First',{tail:300,before:()=>{L.show('splitTag',1);L.show('first',0)},move:()=>L.still()?[]:near.map(([k,x])=>[L.one(k),[{transform:'none'},{transform:`translateX(${x}px)`}],300,1500]),
     cues:[[1500,()=>{for(const [k,x] of near)L.one(k).style.transform=`translateX(${x}px)`;L.show('splitTag',0);L.show('first')}]]})
    await L.play('en-ss07Broke',{tail:300,move:()=>L.still()?[]:near.map(([k,x])=>[L.one(k),[{transform:`translateX(${x}px)`},{transform:'none'}],200,1300]),cues:[[200,()=>L.show('first',0)],[1300,()=>{apart();L.show('splitTag',1)}]]})
    await L.play('en-ss07Again',{tail:200})
    L.lines(chips([['أون','On: capital of the first union, 4242 BC'],['من - نفر','Men-Nefer: capital of the second union, 3200 BC']]))
    L.next('Join them like Mena '+icon('next',19),()=>L.to('eras'),'See it again',first)
   })
   meet()
  },
  async eras(L){
   L.screen(3,stage(L))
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
     L.next('Meet the builders '+icon('next',19),()=>L.to('builders'),'Show again',()=>L.run(async()=>{await join();await showThree()}))
    }))
   }))
   L.say('First, join the two crowns of Egypt.')
  },
  // The kings, one era at a time. Book pages 53 to 55.
  async builders(L){
   L.screen(4,over('djoser','khufu','khafre')(L))
   const show=()=>L.run(async()=>{
    L.next();L.lines('');for(const k of ['djoser','khufu','khafre'])L.show(k,0)
    await L.play('en-ss07Djoser',{tail:300,before:()=>L.show('djoser')})
    await L.play('en-ss07Khufu',{tail:300,cues:[[0,()=>L.show('khufu')],[L.said('en-ss07Khufu','Khafre'),()=>L.show('khafre')]]})
    L.lines(chips([['زوسر','Djoser: the first pyramid'],['خوفو','Khufu: the biggest'],['خفرع','Khafre: the middle one and the Sphinx']]))
    L.say('<b>Say who built which.</b>')
    L.next('Go to the Middle Kingdom '+icon('next',19),()=>L.to('canal'),'Hear it again',show)
   })
   show()
  },
  async canal(L){
   L.screen(5,over('waters','canalCut')(L)+L.piece('boat',box('0 0 60 50',boat),[190,30,54,45],{shown:false}))
   const [bw,bh]=[54,45],way=[[0,0],[0,140],[205,140],[282,200]],put=([x,y])=>`translate(${x/bw*100}%,${y/bh*100}%)`
   const sail=()=>L.run(async()=>{
    L.next();L.lines('');L.show('waters');L.show('canalCut',0);L.show('boat',0)
    await L.play('en-ss07Dug',{tail:300,cues:[[L.said('en-ss07Dug','canal'),()=>L.show('canalCut')]]})
    await L.play('en-ss07Sail',{tail:500,least:4600,before:()=>{L.show('boat');L.one('#boat').style.transform=''},move:()=>L.still()?[]:[[L.one('#boat'),way.map((w,i)=>({transform:put(w),offset:[0,.4,.82,1][i]})),200,4200]],cues:[[L.still()?200:4200,()=>{L.one('#boat').style.transform=put(way[3])}]]})
    L.lines(chips([['الملك سنوسرت الثالث','King Senusret the Third'],['قناة سيزوستريس','his canal: the Sesostris Canal']]))
    L.next('Go to the New Kingdom '+icon('next',19),()=>L.to('heroes'),'Sail again',sail)
   })
   sail()
  },
  async heroes(L){
   L.screen(6,over('ahmose','thutmose','ramses','treaty')(L))
   const tell=()=>L.run(async()=>{
    L.next();L.lines('');for(const k of ['ahmose','thutmose','ramses','treaty'])L.show(k,0)
    await L.play('en-ss07Hyksos',{tail:300,before:()=>L.show('ahmose')})
    await L.play('en-ss07Megiddo',{tail:300,before:()=>L.show('thutmose')})
    await L.play('en-ss07Kadesh',{tail:300,before:()=>L.show('ramses'),cues:[[L.said('en-ss07Kadesh','signed'),()=>L.show('treaty')]]})
    await L.play('en-ss07Hero',{tail:200})
    L.next('Why war and peace?',ask,'Hear it again',tell)
   })
   const ask=async()=>{
    L.next()
    await L.choose('hero',L.buttons({both:'He fought, and then he made a treaty',never:'He never fought'},'one'),'both',{ask:'en-ss07HeroQ',wrong:'en-ss07HeroNo'})
    L.lines(chips([['الملكة إياح حتب','Queen Ahhotep'],['الملك أحمس','Ahmose: drove out the Hyksos'],['تحتمس الثالث · مجدو','Thutmose the Third · Megiddo'],['رمسيس الثاني · قادش','Ramses the Second · Kadesh']]))
    await L.play('en-ss07HeroYes')
    L.next('Use it '+icon('next',19),()=>L.to('use'))
   }
   tell()
  },
  async use(L){
   L.screen(7,stage(L));L.show('cW',0);L.show('cR',0);L.show('cards',1)
   await L.choose('mid',L.buttons({mid:'<span lang="ar" dir="rtl">الدولة الوسطى</span>',old:'<span lang="ar" dir="rtl">الدولة القديمة</span>'}),'mid',{ask:'en-ss07MidQ',wrong:'en-ss07MidNo'})
   await L.play('en-ss07MidYes');L.show('cards',0);L.show('gPyr',1)
   await L.choose('khufu',L.buttons({khufu:'<span lang="ar" dir="rtl">خوفو</span>',mina:'<span lang="ar" dir="rtl">مينا</span>'}),'khufu',{ask:'en-ss07KhufuQ',wrong:'en-ss07KhufuNo'})
   await L.play('en-ss07Done')
   L.next(L.data.run.wrong?'One more '+icon('next',19):'The school question '+icon('next',19),()=>L.data.run.wrong?L.to('fresh'):L.finish())
  },
  async fresh(L){
   L.screen(7,stage(L));L.show('cW',0);L.show('cR',0);L.show('double',1)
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
