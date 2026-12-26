// Energy sources. Sheet: page 5 Q5 #6 (الطاقة المتجددة), page 7 Q8 #4 (أمثلة), page 2 Q2 #6, page 3 Q2 #11 & Q3 #6. Book: pp. 71–73.
const box=(view,body)=>pairKit.box(view,body,'aria-hidden="true"')
const stage=L=>L.full(skyBg)+
 L.piece('line',box('0 0 560 300',splitLine),[280,0,560,300],{shown:false})+
 L.piece('dirty',box('0 0 560 300',dirtySide),[280,0,560,300],{shown:false})+
 L.piece('dirtyTag',box('0 0 560 300',dirtyTag),[280,0,560,300],{shown:false})+
 L.piece('clean',box('0 0 560 300',cleanSide),[280,0,560,300],{shown:false})+
 L.piece('cleanTag',box('0 0 560 300',cleanTag),[280,0,560,300],{shown:false})+
 L.piece('benban',box('0 0 560 300',benban),[280,0,560,300],{shown:false})+
 L.piece('oil',box('0 0 560 300',oilDrum),[280,0,560,300],{shown:false})+
 L.piece('wind',box('0 0 560 300',windFarm),[280,0,560,300],{shown:false})

lesson({id:'ss09b',order:211.5,subject:'ss',title:'Which power never runs out?',label:'مصادر الطاقة',page:'ss5',
 cover:()=>box('0 0 560 300',skyBg+splitLine+dirtySide+cleanSide+dirtyTag+cleanTag),
 asks:{guess:'Which power never runs out',clean:'Which source is clean and renewable',benban:'What Benban in Aswan uses',oil:'Is oil renewable or not'},
 names:{sun:'Sun and wind',non:'Non-renewable',oil:'Oil and coal',gas:'Natural gas',coal:'Coal',yes:'Renewable'},
 listen:'Renewable energy (sun, wind, water) stays clean and never runs out. Coal, oil, and gas pollute and run out.',
 screens:{
  async see(L){
   L.screen(1,stage(L));L.show('line',1);L.show('dirty',1);L.show('clean',1)
   await L.choose('guess',L.buttons({sun:'Sun and wind',oil:'Oil and coal'}),'sun',{ask:'en-ss09bGuess',free:true})
   L.next('Compare both '+icon('next',19),()=>L.to('sort'))
  },
  async sort(L){
   L.screen(2,stage(L));for(const k of ['line','dirty','clean'])L.show(k,1)
   const showDirty=()=>L.play('en-ss09bDirty',{before:()=>{L.show('dirty',0);L.show('dirtyTag',0);L.show('clean',0);L.show('cleanTag',0)},cues:[[300,()=>{L.show('dirty',1);L.show('dirtyTag',1)}]]})
   const showClean=()=>L.play('en-ss09bClean',{before:()=>{L.show('dirty',1);L.show('dirtyTag',1);L.show('clean',0);L.show('cleanTag',0)},cues:[[300,()=>{L.show('clean',1);L.show('cleanTag',1)}]]})
   // Book page 73. The sheet asks for the governorate, page 4.
   const station=()=>L.run(async()=>{
    L.next();for(const k of ['line','dirty','dirtyTag','clean','cleanTag'])L.show(k,0);L.show('wind')
    L.lines(L.ar('محطة الزعفرانة')+'<p class="pkEn on">Zaafarana: electricity from wind</p>')
    await L.play('en-ss09bZaf',{tail:300})
    L.lines(L.ar('محافظة البحر الأحمر')+'<p class="pkEn on">the Red Sea governorate</p>')
    await L.play('en-ss09bGov',{tail:300});await L.play('ar-ss09bGov',{say:'',tail:300})
    L.next('Use it '+icon('next',19),()=>L.to('use'),'Hear it again',station)
   })
   L.next('Look at coal and oil',()=>L.run(async()=>{
    L.next();await showDirty()
    L.lines(L.ar('الطاقة غير المتجددة')+'<p class="pkEn on">Coal, oil and gas pollute the air, and they run out.</p>')
    await L.play('ar-ss09bNon',{lead:200,tail:200})
    L.next('Now sun, wind and water',()=>L.run(async()=>{
     L.next();await showClean()
     L.lines(L.ar('الطاقة المتجددة')+'<p class="pkEn on">Clean, and there is always more.</p>')
     await L.play('ar-ss09bRen',{lead:200,tail:200})
     L.say('<b>It is clean, and it never runs out!</b>')
     L.next('See a wind station '+icon('next',19),station,'Show again',()=>L.run(async()=>{await showDirty();await showClean()}))
    }))
   }))
   L.say('Two ways to make electricity. What is different?')
  },
  async use(L){
   L.screen(3,stage(L));L.show('line',1);L.show('dirty',1);L.show('clean',1)
   await L.choose('clean',L.buttons({sol:'<span lang="ar" dir="rtl">الطاقة الشمسية</span>',coal:'<span lang="ar" dir="rtl">الفحم</span>'}),'sol',{ask:'en-ss09bCleanQ',wrong:'en-ss09bCleanNo'})
   await L.play('en-ss09bCleanYes');L.show('line',0);L.show('dirty',0);L.show('clean',0);L.show('benban',1)
   await L.choose('benban',L.buttons({sun:'<span lang="ar" dir="rtl">الشمس</span>',gas:'<span lang="ar" dir="rtl">الغاز الطبيعي</span>'}),'sun',{ask:'en-ss09bBenQ',wrong:'en-ss09bBenNo'})
   await L.play('en-ss09bDone')
   L.next(L.data.run.wrong?'One more '+icon('next',19):'The school question '+icon('next',19),()=>L.data.run.wrong?L.to('fresh'):L.finish())
  },
  async fresh(L){
   L.screen(3,stage(L));L.show('oil',1)
   await L.choose('oil',L.buttons({non:'Non-renewable',yes:'Renewable'}),'non',{ask:'en-ss09bFresh',wrong:'en-ss09bFreshNo'})
   await L.play('en-ss09bFreshYes')
   L.next('The school question '+icon('next',19),()=>L.finish())
  }
 },
 games:[{game:'egypt',items:['power','sort','why'],label:'مصادر الطاقة'},
  {game:'egypt-treasure-map',items:['m5-6','m2-3','m5-4'],label:'مصادر الطاقة'}],
 school:[
  {page:5,lines:['٦- أهمية مصادر الطاقة المتجددة (مثل الشمس والرياح) ؟'],hear:'ar-ss09bAsk',mean:'en-ss09bMeans',intro:'en-ss09bStrips',
   strips:[['لأنها طاقة نظيفة','because it is clean energy','ar-ss09bA'],['لا تلوث البيئة','does not pollute the environment','ar-ss09bB'],['ولا تنفد','and never runs out','ar-ss09bC']],
   names:['What kind','What it does not do','How long'],source:'The school’s printed key, page 5.'}
 ],
 later:{page:7,lines:['٤- مثالاً واحداً لمصادر الطاقة المتجددة ومثالاً لمصادر الطاقة غير المتجددة.'],mean:'en-ss09bLater',
  strips:[['الطاقة الشمسية','energy from the sun (from wind or water is right too)','ar-ss09bL1'],['الفحم','coal (oil or natural gas is right too)','ar-ss09bL2']],
  names:['One renewable','One non-renewable'],source:'The school’s printed key, page 7.'}
})
