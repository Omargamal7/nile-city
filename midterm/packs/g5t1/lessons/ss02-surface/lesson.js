// Egypt's landforms. Sheet: page 5 Q5 #10 (جبال البحر الأحمر), page 7 Q8 #9 (جبل الشايب) & #10 (وادي العريش). Book: pp. 14–19.
const box=(view,body)=>pairKit.box(view,body,'aria-hidden="true"')
const stage=L=>L.full(sky)+
 L.piece('blockL',box('0 0 560 300',flatGround),[280,0,560,300])+
 L.piece('blockRFlat',box('0 0 560 300',mtnFlat),[280,0,560,300])+
 L.piece('blockRMtn',box('0 0 560 300',mtnBlock),[280,0,560,300],{shown:false})+
 L.piece('sea',box('0 0 560 300',seaWater),[280,0,560,300],{shown:false})+
 L.piece('arrows',box('0 0 560 300',crackArrows),[280,0,560,300],{shown:false})+
 L.piece('faultLabs',box('0 0 560 300',faultLabels),[280,0,560,300],{shown:false})+
 L.piece('outside',box('0 0 560 300',outsideArt),[280,0,560,300],{shown:false})+
 L.piece('outLabs',box('0 0 560 300',outsideLabels),[280,0,560,300],{shown:false})+
 L.piece('peak',box('0 0 560 300',peakArrow),[280,0,560,300],{shown:false})+
 L.piece('wadi',box('0 0 560 300',wadiScene),[280,0,560,300],{shown:false})+
 L.piece('low',box('0 0 560 300',lowLand),[280,0,560,300],{shown:false})+
 L.piece('ground',box('0 0 560 300',lowWater),[280,0,560,300],{shown:false})
const rise=(L,el,dy,a,b)=>L.still()?[]:[[L.one(el),[{transform:'translateY(0)'},{transform:`translateY(${dy}px)`}],a,b]]

lesson({id:'ss02',order:202,subject:'ss',title:'How did Egypt get its mountains?',label:'مظاهر سطح مصر',page:'ss5',steps:4,
 cover:()=>box('0 0 560 300',sky+flatGround+seaWater+mtnBlock+crackArrows),
 asks:{guess:'What built the Red Sea Mountains',how:'Force that built the mountains',peak:'Highest Eastern Desert peak',wadi:'Sinai dry valley',siwa:'Why people live in Siwa and not in Qattara'},
 names:{high:'Siwa is higher',wind:'Wind and sand',shayeb:'Jabal El-Shayeb',arish:'Wadi El-Arish'},
 listen:'Deep cracks pushed the Red Sea Mountains up. Water and wind carved valleys and dunes on top. People live in Siwa because there is water under the ground.',
 screens:{
  async see(L){
   L.screen(1,stage(L));L.show('blockRFlat',0);L.show('blockRMtn',1);L.show('sea',1)
   await L.choose('guess',L.buttons({wind:'Wind piled sand',crack:'Cracks deep inside'}),'crack',{ask:'en-ss02Guess',free:true})
   L.next('See how '+icon('next',19),()=>L.to('force'))
  },
  async force(L){
   L.screen(2,stage(L))
   const crack=()=>L.play('en-ss02Crack',{
    before:()=>{L.show('outside',0);L.show('outLabs',0);L.show('blockL',1);L.show('blockRFlat',1);L.show('blockRMtn',0);L.show('sea',0);L.show('arrows',0);L.show('faultLabs',0);L.one('#blockL').style.transform='';L.one('#blockRFlat').style.transform=''},
    move:()=>[...rise(L,'#blockL',22,900,2600),...rise(L,'#blockRFlat',-26,900,2600)],
    cues:[[700,()=>L.show('arrows',1)],[2600,()=>{L.one('#blockL').style.transform='translateY(22px)';L.show('blockRFlat',0);L.show('blockRMtn',1);L.show('sea',1);L.show('faultLabs',1)}]]
   })
   const carve=()=>L.play('en-ss02Carve',{
    before:()=>{L.show('outside',0);L.show('outLabs',0);L.show('blockL',0);L.show('blockRFlat',0);L.show('blockRMtn',0);L.show('sea',0);L.show('arrows',0);L.show('faultLabs',0)},
    cues:[[300,()=>{L.show('outside',1);L.show('outLabs',1)}]]
   })
   L.next('Crack the ground',()=>L.run(async()=>{
    L.next();await crack()
    L.lines(L.ar('حركات انكسارية')+'<p class="pkEn on">Cracks push rock up to build mountains.</p>')
    await L.play('ar-ss02Fault',{lead:200,tail:200})
    L.next('Add water and wind',()=>L.run(async()=>{
     L.next();await carve()
     L.lines(L.ar('الأودية الجافة')+'<p class="pkEn on">Water carves dry valleys. Wind shapes sand dunes.</p>')
     await L.play('ar-ss02Wadi',{lead:200,tail:200})
     L.show('outside',0);L.show('outLabs',0);L.show('blockRMtn',1);L.show('blockL',1);L.show('sea',1)
     // The two names of the questions on the next screen.
     L.lines(`<div class="pkLine" lang="ar" dir="rtl">جبل الشايب</div><p class="pkEn on">Jabal El-Shayeb: a mountain. Jabal means mountain.</p><div class="pkLine" lang="ar" dir="rtl">وادي العريش</div><p class="pkEn on">Wadi El-Arish: a dry valley. Wadi means valley.</p>`)
     await L.play('en-ss02Names',{tail:300})
     L.say('<b>Inside forces lift. Outside forces carve!</b>')
     L.next('Low land '+icon('next',19),()=>L.to('low'),'Show again',()=>L.run(async()=>{await crack();await carve()}))
    }))
   }))
   L.say('Watch what happens when rock cracks underground.')
  },
  // The book asks this itself, page 17; the reason stands on page 16.
  async low(L){
   L.screen(3,stage(L));for(const k of ['blockL','blockRFlat'])L.show(k,0);L.show('low')
   await L.choose('siwa',L.buttons({water:'Siwa has water under the ground for farms',high:'Siwa is higher'},'one'),'water',{ask:['en-ss02Low','en-ss02People'],wrong:'en-ss02LowNo'})
   await L.play('en-ss02LowYes',{tail:200,before:()=>L.show('ground')})
   L.lines(L.ar('المياه الجوفية')+'<p class="pkEn on">water under the ground</p>');await L.play('ar-ss02Ground',{say:'',tail:300})
   L.next('Use it '+icon('next',19),()=>L.to('use'))
  },
  async use(L){
   L.screen(4,stage(L));L.show('blockRFlat',0);L.show('blockRMtn',1);L.show('sea',1)
   await L.choose('how',L.buttons({crack:'<span lang="ar" dir="rtl">حركات انكسارية</span>',wind:'Wind & dunes'}),'crack',{ask:'en-ss02How',wrong:'en-ss02HowNo'})
   L.show('arrows',1);await L.play('en-ss02HowYes');L.show('arrows',0)
   L.show('peak',1)
   await L.choose('peak',L.buttons({shayeb:'<span lang="ar" dir="rtl">جبل الشايب</span>',arish:'<span lang="ar" dir="rtl">وادي العريش</span>'}),'shayeb',{ask:'en-ss02Peak',wrong:'en-ss02PeakNo'})
   await L.play('en-ss02Done')
   L.next(L.data.run.wrong?'One more '+icon('next',19):'The school question '+icon('next',19),()=>L.data.run.wrong?L.to('fresh'):L.finish())
  },
  async fresh(L){
   L.screen(4,stage(L));L.show('blockL',0);L.show('blockRFlat',0);L.show('wadi',1)
   await L.choose('wadi',L.buttons({arish:'<span lang="ar" dir="rtl">وادي العريش</span>',shayeb:'<span lang="ar" dir="rtl">جبل الشايب</span>'}),'arish',{ask:'en-ss02Fresh',wrong:'en-ss02FreshNo'})
   await L.play('en-ss02FreshYes')
   L.next('The school question '+icon('next',19),()=>L.finish())
  }
 },
 games:[{game:'egypt-treasure-map',items:['m1-1','m1-2','m1-3','m1-4','m1-5','m1-6','m2-6','m4-1','m2-1','m2-2','m2-4','m3-2','m3-4','m4-2','m4-5','m4-6','m5-1','b01-damietta','b01-shayeb','b01-maaza','b01-st-catherine'],label:'مظاهر سطح مصر'}],
 school:[
  {page:5,lines:['السؤال الخامس : بم تفسر ؟','١٠- نشأة جبال البحر الأحمر ؟'],hear:'ar-ss02Ask',mean:'en-ss02Means',intro:'en-ss02Strips',
   strips:[['بسبب حركات انكسارية','because of cracking movements','ar-ss02A'],['في باطن الأرض','deep inside the Earth','ar-ss02B']],
   names:['What caused it','Where'],source:'The school’s printed key, page 5 (typo «بسس» corrected to «بسبب»).'}
 ],
 later:{page:7,lines:['١٠- وادي جاف بشبه جزيرة سيناء ويصب في البحر المتوسط .'],mean:'en-ss02Later',
  strips:[['وادي العريش','Wadi El-Arish','ar-ss02LaterAns']],names:['Dry valley name'],source:'The school’s printed key, page 7.'}
})
