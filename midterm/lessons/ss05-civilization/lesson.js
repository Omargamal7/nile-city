// Factors of Ancient Egyptian civilization. Sheet: page 4 Q5 #1 (نهر النيل), page 5 Q5 #4 (الموقع الجغرافي), page 3 Q2 #12 (الحكومة المركزية). Book: pp. 40–42.
const box=(view,body)=>pairKit.box(view,body,'aria-hidden="true"')
const stage=L=>L.full(skyBg+banks+nileRiver)+
 L.piece('nat',box('0 0 560 300',crossArrows),[280,0,560,300],{shown:false})+
 L.piece('natTag',box('0 0 560 300',naturalTag),[280,0,560,300],{shown:false})+
 L.piece('hum',box('0 0 560 300',pyramids+crops+boat+builder+govShield),[280,0,560,300],{shown:false})+
 L.piece('humTag',box('0 0 560 300',humanTag),[280,0,560,300],{shown:false})+
 L.piece('trade',box('0 0 560 300',tradeShips),[280,0,560,300],{shown:false})

lesson({id:'ss05',order:207,subject:'ss',title:'Why did Egypt build so big?',label:'عوامل قيام الحضارة المصرية القديمة',page:'ss4',
 cover:()=>box('0 0 560 300',skyBg+banks+nileRiver+pyramids+crops+boat+govShield+crossArrows),
 asks:{guess:'Could the Nile alone build civilization',gov:'Job of the central government',loc:'What Egypt’s location helped',made:'What people made themselves',nile:'Natural gift or human effort'},
 names:{nileOnly:'Yes, water was enough',flood:'Bring the flood',hide:'Hiding from others',place:'The place on the map',human:'Human effort'},
 listen:'Both parts were needed: natural gifts like the Nile and location, plus human effort, an army, and a central government.',
 screens:{
  async see(L){
   L.screen(1,stage(L))
   await L.choose('guess',L.buttons({nileOnly:'Yes, water was enough',both:'Needs people too'}),'both',{ask:'en-ss05Guess',free:true})
   L.next('See both parts '+icon('next',19),()=>L.to('parts'))
  },
  async parts(L){
   L.screen(2,stage(L))
   const addNat=()=>L.play('en-ss05Nat',{before:()=>{L.show('nat',0);L.show('natTag',0);L.show('hum',0);L.show('humTag',0)},cues:[[300,()=>{L.show('nat',1);L.show('natTag',1)}]]})
   const addHum=()=>L.play('en-ss05Hum',{before:()=>{L.show('nat',1);L.show('natTag',0);L.show('hum',0);L.show('humTag',0)},cues:[[300,()=>{L.show('hum',1);L.show('humTag',1)}]]})
   L.next('Add natural gifts',()=>L.run(async()=>{
    L.next();await addNat()
    L.lines(L.ar('الموقع الجغرافي')+'<p class="pkEn on">A crossroads between three continents.</p>')
    await L.play('ar-ss05Loc',{lead:200,tail:200})
    L.next('Add human effort',()=>L.run(async()=>{
     L.next();await addHum()
     L.lines(L.ar('الحكومة المركزية')+'<p class="pkEn on">People farmed, built, and leaders organized it all.</p>')
     await L.play('ar-ss05Gov',{lead:200,tail:200})
     L.say('<b>Nature + Teamwork = Great Civilization!</b>')
     L.next('Use it '+icon('next',19),()=>L.to('use'),'Show again',()=>L.run(async()=>{await addNat();await addHum()}))
    }))
   }))
   L.say('Start with what nature gave Egypt.')
  },
  async use(L){
   L.screen(3,stage(L));L.show('hum',1)
   await L.choose('gov',L.buttons({care:'Care for people’s needs',flood:'Bring the Nile flood'}),'care',{ask:'en-ss05GovQ',wrong:'en-ss05GovNo'})
   await L.play('en-ss05GovYes');L.show('nat',1);L.show('trade',1)
   await L.choose('loc',L.buttons({trade:'Meeting and trading',hide:'Hiding from others'}),'trade',{ask:'en-ss05LocQ',wrong:'en-ss05LocNo'})
   await L.play('en-ss05Done')
   await L.choose('made',L.buttons({gov:'<span lang="ar" dir="rtl">الحكومة المركزية</span><small>the central government</small>',place:'<span lang="ar" dir="rtl">الموقع الجغرافي</span><small>Egypt’s place on the map</small>'}),'gov',{ask:'en-ss05MadeQ',wrong:'en-ss05MadeNo'})
   await L.play('en-ss05MadeYes')
   L.next(L.data.run.wrong?'One more '+icon('next',19):'The school question '+icon('next',19),()=>L.data.run.wrong?L.to('fresh'):L.finish())
  },
  async fresh(L){
   L.screen(3,stage(L))
   await L.choose('nile',L.buttons({nat:'Natural gift',human:'Human effort'}),'nat',{ask:'en-ss05Fresh',wrong:'en-ss05FreshNo'})
   await L.play('en-ss05FreshYes')
   L.next('The school question '+icon('next',19),()=>L.finish())
  }
 },
 games:[{game:'era-draft-league',items:['era-t1-01','era-t1-02','era-t1-03','era-t1-04','era-t1-05','era-t1-06','era-t1-07','era-t1-08','era-t1-09','era-t1-10'],label:'عوامل قيام الحضارة المصرية القديمة'}],
 school:[
  {page:4,lines:['السؤال الخامس : بم تفسر ؟','١- أهمية نهر النيل للمصري القديم ؟'],hear:'ar-ss05Ask1',mean:'en-ss05Means1',intro:'en-ss05Strips1',
   strips:[['ساعد على معرفة الزراعة','helped them learn farming','ar-ss05A'],['واستقرار المصري القديم على ضفافه','and settle on its banks','ar-ss05B'],['وقيام الحضارة المصرية القديمة','and build ancient Egyptian civilization','ar-ss05C']],
   names:['What it taught','Where they lived','Big result'],source:'The school’s printed key, page 4.'},
  {page:5,lines:['٤- أهمية الموقع الجغرافي لمصر ؟'],hear:'ar-ss05Ask2',mean:'en-ss05Means2',
   strips:[['جعل مصر ملتقى قارات العالم القديم','made Egypt meet the Old World continents','ar-ss05D'],['وسهل اتصالها وتجارتها مع دول العالم','and made trade and contact easy','ar-ss05E']],
   names:['Where it sat','What it made easy'],source:'The school’s printed key, page 5.'}
 ],
 later:{page:3,lines:['١٢- من العوامل البشرية لقيام الحضارة المصرية القديمة ومهمتها رعاية مصالح المواطنين ...'],mean:'en-ss05Later',
  strips:[['الحكومة المركزية','the central government','ar-ss05LaterAns']],names:['Human factor'],source:'The school’s printed key, page 3.'}
})
