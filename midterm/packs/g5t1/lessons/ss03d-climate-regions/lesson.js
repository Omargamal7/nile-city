// One country, two climates. Book pages 23 and 27. School question: sheet page 1, third map, number 6, with the printed key.
const at={sea:[68,9],desert:[94,138],mountain:[216,80]}
const heat={sea:52,desert:104,mountain:30}
const where=Object.keys(at)
const base=(L,regions)=>L.full('<rect width="560" height="300" fill="#eef6ff" stroke="none"/>')+L.piece('map',box('0 0 338 300',map(false)),[169,0,338,300])+L.piece('mapR',box('0 0 338 300',map(true)),[169,0,338,300],{shown:!!regions})
const stage=(L,regions)=>base(L,regions)+where.map(k=>L.piece('v'+k,box('0 0 236 170',views[k]),[449,8,206,148],{shown:false})+L.piece('t'+k,box('0 0 64 164',thermo(heat[k])),[380,172,48,123],{shown:false})).join('')+L.piece('pin',box('0 0 52 74',pin),[17,0,34,48],{shown:false})+L.piece('kid',box('0 0 170 200',pairKit.person(80,96,0)),[480,168,108,127])
const go=(L,k)=>{for(const x of where){L.show('v'+x,+(x===k));L.show('t'+x,+(x===k))}L.show('pin',1);const [x,y]=at[k];L.one('#pin').style.transform=`translate(${x/34*100}%,${y/48*100}%)`}
const med='<span lang="ar">البحر المتوسط</span><small>the Mediterranean one</small>',des='<span lang="ar">الصحراوي الحار</span><small>the hot desert one</small>'

lesson({id:'ss03d',order:205.5,subject:'ss',title:'One country, two climates',label:'الْأَقَالِيم الْمُنَاخِيَّة',page:'ss1',steps:4,
 cover:()=>box('0 0 560 300','<rect width="560" height="300" fill="#eef6ff" stroke="none"/>'+map(true)+`<g transform="translate(346 8) scale(.87)">${views.desert}</g><g transform="translate(356 176) scale(.72)">${thermo(104)}</g><g transform="translate(420 170) scale(.63)">${pairKit.person(80,96,0)}</g>`),
 asks:{guess:'Who is hotter in summer?',farm:'Where rain waters the farm',six:'The region of number 6',fresh:'The region of Aswan'},
 names:{sea:'By the sea',dry:'In the desert',med:'The Mediterranean region',des:'The desert region'},
 listen:'“The north by the sea is mild and gets winter rain. Almost all the rest is hot desert.” And: “Snow on Saint Catherine is in winter. Rain in the desert is rare, but it can be a flood.”',
 screens:{
  async guess(L){
   L.screen(1,stage(L));L.show('vsea',1)
   await L.choose('guess',L.buttons({sea:'The child by the sea',dry:'The child in the desert'}),'dry',{ask:'en-ss03dGuess',free:true})
   L.next('Travel and see '+icon('next',19),()=>L.to('travel'))
  },
  // He visits three places. Then the places with the same climate get the same colour.
  async travel(L){
   L.screen(2,stage(L))
   const b=L.buttons({sea:'By the sea',desert:'In the desert',mountain:'Up the mountain'},'three'),seen=new Set()
   const path=()=>{const left=where.filter(k=>!seen.has(k));lessonPath.splice(0,9,...(left.length?[{right:b[left[0]],wrong:[]}]:[]))};path()
   L.run(()=>L.play('en-ss03dPick'))
   const colour=()=>L.run(async()=>{
    L.next();for(const k of where){L.show('v'+k,0);L.show('t'+k,0)}L.show('pin',0)
    await L.play('en-ss03dStrip',{tail:300,before:()=>L.show('mapR',0),cues:[[500,()=>L.show('mapR',1)]]})
    L.lines(L.ar('إقليم مناخ البحر المتوسط')+'<p class="pkEn on">mild, with rain in winter</p>');await L.play('ar-ss03dMed',{say:'',tail:300})
    await L.play('en-ss03dRest',{tail:300})
    L.lines(L.ar('الإقليم الصحراوي الحار')+'<p class="pkEn on">very hot in summer, almost no rain</p>');await L.play('ar-ss03dDes',{say:'',tail:300})
    L.next('Two surprises '+icon('next',19),()=>L.to('surprise'))
   })
   for(const k of where)b[k].onclick=()=>{
    seen.add(k);path();for(const x of where)b[x].classList.toggle('pkMine',x===k)
    const last=seen.size===3
    L.run(async()=>{await L.play({sea:'en-ss03dSea',desert:'en-ss03dDesert',mountain:'en-ss03dMount'}[k],{before:()=>go(L,k)});if(last)L.next('Colour the map '+icon('next',19),colour)})
   }
  },
  // Book pages 22, 25 and 27: snow on the high mountain, and rain that comes all at once.
  async surprise(L){
   L.screen(3,L.full('<rect width="560" height="300" fill="#eef6ff" stroke="none"/>')+['winter','summer','dryWadi','flood'].map(k=>L.piece(k,box('0 0 560 300',({winter,summer,dryWadi,flood})[k]),[280,0,560,300],{shown:false})).join(''))
   const only=(...on)=>{for(const k of ['winter','summer','dryWadi','flood'])L.show(k,+on.includes(k))}
   const snow=()=>L.run(async()=>{
    L.next();L.lines('')
    await L.play('en-ss03dSnow',{tail:300,before:()=>only('winter'),cues:[[L.said('en-ss03dSnow','not in summer'),()=>only('winter','summer')]]})
    await L.play('en-ss03dHigh',{tail:300})
    L.lines(`<div class="pkLine ruText" lang="ar" dir="rtl">جبل سانت كاترين · شتاءً</div><p class="pkEn on">Saint Catherine · in winter</p>`)
    L.next('The other surprise '+icon('next',19),rain,'Hear it again',snow)
   })
   const rain=()=>L.run(async()=>{
    L.next();L.lines('')
    await L.play('en-ss03dRain',{tail:300,before:()=>only('dryWadi'),cues:[[L.said('en-ss03dRain','rain'),()=>only('flood')]]})
    L.lines(L.ar('سيول غزيرة')+'<p class="pkEn on">heavy floods</p>')
    await L.play('en-ss03dFlood',{tail:200});await L.play('ar-ss03dFlood',{say:'',tail:300})
    L.next('Use it '+icon('next',19),()=>L.to('use'),'See the rain again',rain)
   })
   snow()
  },
  async use(L){
   L.screen(4,base(L,true)+L.piece('wet',box('0 0 236 170',field(true)),[449,76,206,148],{shown:false})+L.piece('dry',box('0 0 236 170',field(false)),[449,76,206,148],{shown:false})+L.piece('six',box('0 0 338 300',six),[169,0,338,300],{shown:false}))
   await L.choose('farm',L.buttons({med:'The green north',des:'The yellow part'}),'med',{ask:'en-ss03dFarm',wrong:'en-ss03dFarmNo',oops:()=>L.show('dry',1)})
   await L.play('en-ss03dFarmYes',{before:()=>{L.show('dry',0);L.show('wet',1)}})
   L.show('wet',0);L.show('six',1);L.show('mapR',0)
   await L.choose('six',L.buttons({med,des},'one'),'des',{ask:'en-ss03dSix',wrong:'en-ss03dSixNo',oops:()=>L.show('mapR',1)})
   await L.play('en-ss03dDone',{before:()=>L.show('mapR',1)})
   L.next(L.data.run.wrong?'One more '+icon('next',19):'The school question '+icon('next',19),()=>L.data.run.wrong?L.to('fresh'):L.finish())
  },
  async fresh(L){
   L.screen(4,stage(L));L.show('vdesert',1);L.show('tdesert',1);L.show('pin',1);L.one('#pin').style.transform=`translate(${193/34*100}%,${191/48*100}%)`
   await L.choose('fresh',L.buttons({med,des},'one'),'des',{ask:'en-ss03dFresh',wrong:'en-ss03dFreshNo'})
   await L.play('en-ss03dDone',{before:()=>L.show('mapR',1)})
   L.next('The school question '+icon('next',19),()=>L.finish())
  }
 },
 games:[{game:'match-weather-report',items:['mwr-t1-06','mwr-t1-07','mwr-t1-08','mwr-t1-09','mwr-t1-10','mwr-t2-01','mwr-t2-02','mwr-t2-03','mwr-t3-01','mwr-t3-02','mwr-t3-03','mwr-t3-04','mwr-t3-05','mwr-t3-06'],label:'الأقاليم المناخية'},
  {game:'egypt-treasure-map',items:['b01-med-climate','m3-6'],label:'الأقاليم المناخية'}],
 school:[
  {page:1,stage:()=>box('0 0 560 300','<rect width="560" height="300" fill="#7fcdf2" stroke="none"/>'+`<svg x="111" width="338" height="300" viewBox="0 0 338 300">${map(false,six)}</svg>`),lines:['السؤال الأول ( أ ) لاحظ خريطة مصر ثم أجب :','٦- اقليم مناخى ............'],mean:'en-ss03dMeans',intro:'en-ss03dStrips',
   strips:[['الصحراوي','the desert one','ar-ss03dA']],names:['The region'],source:'The school’s printed key, page 1. The number stands in the same part of the map there.'}
 ],
 later:{lines:['ندرة الأمطار إحدى الخصائص المناخية التي تميز إقليم ............'],mean:'en-ss03dLater',strips:[['الصحراوي الحار','the hot desert one','ar-ss03dB']],names:['The region'],source:'A question from the Ministry book, page 27. The answer is in the text on the same page.'}
})
