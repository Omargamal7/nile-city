// Wild plants & animals. Sheet: page 6 Q7 #1 (النبات الطبيعي), page 5 Q5 #7 (المحميات الطبيعية), page 4 Q4a #3 (البردي). Book: pp. 30–33.
const box=(view,body)=>pairKit.box(view,body,'aria-hidden="true"')
const stage=L=>L.full(skyBg)+
 L.piece('wild',box('0 0 560 300',wildSide),[280,0,560,300],{shown:false})+
 L.piece('farm',box('0 0 560 300',farmSide+splitLine),[280,0,560,300],{shown:false})+
 L.piece('grown',box('0 0 560 300',growPlants),[280,0,560,300],{shown:false})+
 L.piece('wildTag',box('0 0 560 300',wildTag),[280,0,560,300],{shown:false})+
 L.piece('life',box('0 0 560 300',gazelle+bird+fish),[280,0,560,300],{shown:false})+
 L.piece('shield',box('0 0 560 300',reserveShield),[280,0,560,300],{shown:false})+
 L.piece('safeTag',box('0 0 560 300',safeTag),[280,0,560,300],{shown:false})+
 L.piece('scroll',box('0 0 560 300',paperScroll+papyrus(120,240,1.15)+papyrus(440,240,1.15)),[280,0,560,300],{shown:false})+
 L.piece('reeds',box('0 0 560 300',useReeds),[280,0,560,300],{shown:false})+
 L.piece('paper',box('0 0 560 300',usePaper),[280,0,560,300],{shown:false})+
 L.piece('scent',box('0 0 560 300',useScent),[280,0,560,300],{shown:false})+
 L.piece('need',box('0 0 560 300',needMat),[280,0,560,300],{shown:false})

lesson({id:'ss04',order:206,subject:'ss',title:'Who planted the wild reeds?',label:'النباتات الطبيعية والحيوانات البرية',page:'ss6',steps:4,
 cover:()=>box('0 0 560 300',skyBg+growPlants+gazelle+bird+fish+reserveShield),
 asks:{guess:'Who planted the wild reeds',wild:'What a wild plant is',safe:'Why build nature reserves',field:'Are plants in a farm wild?',mat:'Which plant makes a mat'},
 names:{papyrus:'Papyrus',farmer:'A farmer planted them',crop:'Farm crops',hunt:'A place for hunters',farm:'To grow food',yes:'Yes, they are wild'},
 listen:'Wild plants grow on their own without human help; nature reserves protect rare wildlife from dying out. Reeds make mats, and papyrus made paper.',
 screens:{
  async see(L){
   L.screen(1,stage(L));L.show('wild',1);L.show('farm',1)
   await L.choose('guess',L.buttons({farmer:'A farmer planted them',alone:'Nobody'}),'alone',{ask:'en-ss04Guess',free:true})
   L.next('See how '+icon('next',19),()=>L.to('grow'))
  },
  async grow(L){
   L.screen(2,stage(L))
   const sprout=()=>L.play('en-ss04Grow',{before:()=>{L.show('grown',0);L.show('wildTag',0);L.show('life',0);L.show('shield',0);L.show('safeTag',0)},cues:[[300,()=>{L.show('grown',1);L.show('wildTag',1)}]]})
   const protect=()=>L.play('en-ss04Safe',{before:()=>{L.show('grown',1);L.show('wildTag',0);L.show('life',1);L.show('shield',0);L.show('safeTag',0)},cues:[[400,()=>{L.show('shield',1);L.show('safeTag',1)}]]})
   L.next('Let them grow',()=>L.run(async()=>{
    L.next();await sprout()
    L.lines(L.ar('النبات الطبيعي')+'<p class="pkEn on">Grows on its own, with no farmer.</p>')
    await L.play('ar-ss04Wild',{lead:200,tail:200})
    L.next('Protect wildlife',()=>L.run(async()=>{
     L.next();await protect()
     L.lines(L.ar('المحميات الطبيعية')+'<p class="pkEn on">Safe places for rare plants and animals.</p>')
     await L.play('ar-ss04Res',{lead:200,tail:200})
     L.say('<b>Wild plants grow alone. Reserves keep them safe.</b>')
     L.next('What are they good for? '+icon('next',19),()=>L.to('uses'),'Show again',()=>L.run(async()=>{await sprout();await protect()}))
    }))
   }))
   L.say('No farmer here. Let nature grow.')
  },
  // Book pages 31 and 32.
  async uses(L){
   L.screen(3,stage(L))
   const show=()=>L.run(async()=>{
    L.next();L.lines('');for(const k of ['reeds','paper','scent','need'])L.show(k,0)
    await L.play('en-ss04Reeds',{tail:400,before:()=>L.show('reeds'),cues:[[L.said('en-ss04Reeds','Papyrus'),()=>L.show('paper')]]})
    await L.play('en-ss04Scent',{tail:400,before:()=>L.show('scent')})
    L.lines(L.ar('نبات البوص')+'<p class="pkEn on">The reed plant: for mats. Papyrus was for paper.</p>');await L.wait(1200) // Pronunciation not yet verified; keep the Arabic plant name and the English explanation visible.
    L.next('Pick a plant '+icon('next',19),pick,'Show again',show)
   })
   const pick=async()=>{
    L.next();L.lines('');for(const k of ['reeds','paper','scent'])L.show(k,0);L.show('need')
    await L.choose('mat',L.buttons({reeds:'Reeds <span lang="ar" dir="rtl">البوص</span>',papyrus:'Papyrus <span lang="ar" dir="rtl">البردي</span>'}),'reeds',{ask:'en-ss04Mat',wrong:'en-ss04MatNo'})
    L.show('need',0);L.show('reeds');await L.play('en-ss04MatYes')
    L.next('Use it '+icon('next',19),()=>L.to('use'))
   }
   show()
  },
  async use(L){
   L.screen(4,stage(L));L.show('grown',1);L.show('life',1)
   await L.choose('wild',L.buttons({wild:'Grows on its own',crop:'Planted by a farmer'}),'wild',{ask:'en-ss04WildQ',wrong:'en-ss04WildNo'})
   await L.play('en-ss04WildYes');L.show('shield',1)
   await L.choose('safe',L.buttons({save:'To keep rare animals and plants safe',hunt:'To give hunters a place',farm:'To grow more food'},'one'),'save',{ask:'en-ss04SafeQ',wrong:'en-ss04SafeNo'})
   await L.play('en-ss04Done')
   L.next(L.data.run.wrong?'One more '+icon('next',19):'Practice in Habitat Keeper '+icon('next',19),()=>L.data.run.wrong?L.to('fresh'):L.finish())
  },
  async fresh(L){
   L.screen(4,stage(L));L.show('farm',1);L.show('wild',1)
   await L.choose('field',L.buttons({no:'No, a farmer planted them',yes:'Yes, all plants are wild'},'one'),'no',{ask:'en-ss04Fresh',wrong:'en-ss04FreshNo'})
   await L.play('en-ss04FreshYes')
   L.next('Practice in Habitat Keeper '+icon('next',19),()=>L.finish())
  }
 },
 games:[{game:'egypt',items:['ss04-wild-bank','ss04-papyrus-paper','ss04-reed-mat','ss04-reserve-protect'],label:'Nile Habitat Keeper'}],
 school:[
  {page:6,lines:['السؤال السابع : ما المقصود بالمصطلحات التالية :','١- النبات الطبيعي .'],hear:'ar-ss04Ask',mean:'en-ss04Means',intro:'en-ss04Strips',
   strips:[['هو الذي ينمو تلقائياً','it grows on its own','ar-ss04A'],['دون تدخل الإنسان','without human help','ar-ss04B']],
   names:['How it grows','Without whom'],source:'The school’s printed key, page 6.'}
 ],
 later:{page:5,lines:['٧- أهمية المحميات الطبيعية ؟'],mean:'en-ss04Later',
  strips:[['لحماية الحيوانات والنباتات','to protect animals and plants','ar-ss04L1'],['والطيور والأسماك المهددة بالإنقراض','birds and fish threatened with extinction','ar-ss04L2']],
  names:['Protects what','From what'],ticks:['named what it protects','said threatened with extinction'],source:'The school’s printed key, page 5.'}
})
