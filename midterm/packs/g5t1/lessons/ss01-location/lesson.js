// Where is Egypt on the ball? Sheet: page 6 Q7 #6 (دوائر العرض), page 2 Q2 #1 #2 (جرينتش / الاستواء), page 1 map 3 #5 (مدار السرطان). Book: pp. 8–11.
const box=(view,body)=>pairKit.box(view,body,'aria-hidden="true"')
const stage=L=>L.full(space+earthBase)+
 L.piece('lats',box('0 0 560 300',latLines),[280,0,560,300],{shown:false})+
 L.piece('latLabs',box('0 0 560 300',latLabels),[280,0,560,300],{shown:false})+
 L.piece('lons',box('0 0 560 300',lonLines),[280,0,560,300],{shown:false})+
 L.piece('lonLabs',box('0 0 560 300',lonLabels),[280,0,560,300],{shown:false})+
 L.piece('pin',box('0 0 560 300',pin+egyptTag),[280,0,560,300],{shown:false})+
 L.piece('eqGlow',box('0 0 560 300',eqGlow),[280,0,560,300],{shown:false})+
 L.piece('greenGlow',box('0 0 560 300',greenGlow),[280,0,560,300],{shown:false})+
 L.piece('cancerGlow',box('0 0 560 300',cancerGlow),[280,0,560,300],{shown:false})

lesson({id:'ss01',order:201,subject:'ss',title:'Where is Egypt on the ball?',label:'موقع مصر الفلكي',page:'ss6',
 cover:()=>box('0 0 560 300',space+earthBase+latLines+lonLines+pin),
 asks:{guess:'How to find a spot on the globe',big:'Biggest flat circle',stand:'Main standing line',south:'Ring across south Egypt'},
 names:{one:'Only flat lines',cancer:'Tropic of Cancer',eq:'Equator'},
 listen:'Flat rings shrink away from the Equator; standing lines run pole to pole from Greenwich.',
 screens:{
  async see(L){
   L.screen(1,stage(L));L.show('pin',1)
   await L.choose('guess',L.buttons({one:'Only flat lines',two:'Two crossing sets'}),'two',{ask:'en-ss01Guess',free:true})
   L.next('Build the grid '+icon('next',19),()=>L.to('grid'))
  },
  async grid(L){
   L.screen(2,stage(L));L.show('pin',1)
   const addLat=()=>L.play('en-ss01Lat',{before:()=>{L.show('lats',0);L.show('latLabs',0);L.show('lons',0);L.show('lonLabs',0)},cues:[[300,()=>{L.show('lats',1);L.show('latLabs',1)}],[1200,()=>L.show('eqGlow',1)],[2600,()=>L.show('eqGlow',0)]]})
   const addLon=()=>L.play('en-ss01Lon',{before:()=>{L.show('lats',1);L.show('latLabs',1);L.show('lons',0);L.show('lonLabs',0)},cues:[[300,()=>{L.show('lons',1);L.show('lonLabs',1)}],[1200,()=>L.show('greenGlow',1)],[2600,()=>L.show('greenGlow',0)]]})
   L.next('Add flat rings',()=>L.run(async()=>{
    L.next();await addLat()
    L.lines(L.ar('دوائر العرض')+'<p class="pkEn on">Flat rings around the ball. Biggest at the middle.</p>')
    await L.play('ar-ss01Lat',{lead:200,tail:200})
    L.next('Add standing lines',()=>L.run(async()=>{
     L.next();await addLon()
     L.lines(L.ar('خطوط الطول')+'<p class="pkEn on">Standing lines from pole to pole. Main line: Greenwich.</p>')
     await L.play('ar-ss01Lon',{lead:200,tail:200})
     L.say('<b>Now you have a map grid!</b>')
     L.next('Use it '+icon('next',19),()=>L.to('use'),'Show again',()=>L.run(async()=>{await addLat();await addLon()}))
    }))
   }))
   L.say('Start with the flat rings across the ball.')
  },
  async use(L){
   L.screen(3,stage(L));L.show('lats',1);L.show('lons',1)
   await L.choose('big',L.buttons({eq:'Equator <span lang="ar" dir="rtl">الاستواء</span>',cancer:'Cancer <span lang="ar" dir="rtl">السرطان</span>'}),'eq',{ask:'en-ss01Big',wrong:'en-ss01BigNo'})
   L.show('eqGlow',1);await L.play('en-ss01BigYes');L.show('eqGlow',0)
   await L.choose('stand',L.buttons({green:'Greenwich <span lang="ar" dir="rtl">جرينتش</span>',eq:'Equator <span lang="ar" dir="rtl">الاستواء</span>'}),'green',{ask:'en-ss01Stand',wrong:'en-ss01StandNo'})
   L.show('greenGlow',1);await L.play('en-ss01Done')
   L.next(L.data.run.wrong?'One more '+icon('next',19):'The school question '+icon('next',19),()=>L.data.run.wrong?L.to('fresh'):L.finish())
  },
  async fresh(L){
   L.screen(3,stage(L));L.show('lats',1);L.show('pin',1);L.show('cancerGlow',1)
   await L.choose('south',L.buttons({cancer:'<span lang="ar" dir="rtl">مدار السرطان</span>',green:'<span lang="ar" dir="rtl">جرينتش</span>'}),'cancer',{ask:'en-ss01Fresh',wrong:'en-ss01FreshNo'})
   await L.play('en-ss01FreshYes')
   L.next('The school question '+icon('next',19),()=>L.finish())
  }
 },
 games:[{game:'pilot',label:'موقع مصر الفلكي'},
  {game:'egypt-treasure-map',items:['m3-5'],label:'موقع مصر الفلكي'}],
 school:[
  {page:6,lines:['السؤال السابع : ما المقصود بالمصطلحات التالية :','٦-دوائر العرض .'],hear:'ar-ss01Ask',mean:'en-ss01Means',intro:'en-ss01Strips',
   strips:[['دوائر أفقية وهمية','flat imaginary circles','ar-ss01A'],['غير متساوية','not all the same size','ar-ss01B'],['ترسم حول الكرة الأرضية','drawn around the globe','ar-ss01C']],
   names:['Shape','Size','Where'],source:'The school’s printed key, page 6.'}
 ],
 later:{page:2,lines:['٢- أكبر دوائر العرض الرئيسية هي دائرة .......'],mean:'en-ss01Later',
  strips:[['الاستواء','the Equator, the biggest flat circle','ar-ss01LaterAns']],names:['Biggest circle'],source:'The school’s printed key, page 2.'}
})
