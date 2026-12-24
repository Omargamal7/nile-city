// Prehistory. Sheet: page 6 Q6 #7 (نزول المصري القديم للنيل), page 6 Q7 #3 (عصور ما قبل التاريخ), page 5 Q6 #2 (النار). Book: pp. 46–49.
const box=(view,body)=>pairKit.box(view,body,'aria-hidden="true"')
const stage=L=>L.full(skyBg+nileValley)+
 L.piece('pGreen',box('0 0 560 300',plateauGreen),[280,0,560,300])+
 L.piece('pDry',box('0 0 560 300',plateauDry),[280,0,560,300],{shown:false})+
 L.piece('fire',box('0 0 560 300',fire),[280,0,560,300])+
 L.piece('caveTag',box('0 0 560 300',caveTag),[280,0,560,300],{shown:false})+
 L.piece('dryTag',box('0 0 560 300',dryTag),[280,0,560,300],{shown:false})+
 L.piece('arrow',box('0 0 560 300',downArrow),[280,0,560,300],{shown:false})+
 L.piece('village',box('0 0 560 300',mudHouse+crops+sheep),[280,0,560,300],{shown:false})+
 L.piece('farmTag',box('0 0 560 300',farmTag),[280,0,560,300],{shown:false})+
 L.piece('write',box('0 0 560 300',writeIcon),[280,0,560,300],{shown:false})+
 L.piece('person',box('0 0 52 80',settler),[180,58,52,80])+
 L.piece('bigFire',box('0 0 560 300',skyBg+bigFire),[280,0,560,300],{shown:false})

lesson({id:'ss06',order:208,subject:'ss',title:'Why did they leave the caves?',label:'حياة المصري القديم «عصور ما قبل التاريخ»',page:'ss6',
 cover:()=>box('0 0 560 300',skyBg+nileValley+plateauDry+fire+mudHouse+crops+sheep+downArrow+writeIcon),
 asks:{guess:'Why cave-dwellers moved to the Nile',life:'What started beside the Nile',end:'What ended prehistory',stay:'If the high land stays green'},
 names:{fun:'For a holiday',cave:'Hunting and moving around',farm:'Farming',must:'They still have to leave'},
 listen:'Drought drove people down to the Nile to farm and settle. Prehistory means all the ages before writing.',
 screens:{
  async see(L){
   L.screen(1,stage(L));L.show('caveTag',1)
   await L.choose('guess',L.buttons({drought:'The high land dried up',fun:'For a short holiday'}),'drought',{ask:'en-ss06Guess',free:true})
   L.next('See why '+icon('next',19),()=>L.to('move'))
  },
  async move(L){
   L.screen(2,stage(L))
   const goDown=()=>L.play('en-ss06Down',{
    before:()=>{L.show('pGreen',1);L.show('pDry',0);L.show('dryTag',0);L.show('arrow',0);L.show('village',0);L.show('farmTag',0);L.show('write',0);L.one('#person').style.transform=''},
    move:()=>L.still()?[]:[[L.one('#person'),[{transform:'translate(0,0)'},{transform:'translate(120px,106px)'}],1100,2600]],
    cues:[[350,()=>{L.show('pGreen',0);L.show('pDry',1);L.show('dryTag',1);L.show('arrow',1)}],[2600,()=>{L.one('#person').style.transform='translate(120px,106px)';L.show('village',1);L.show('farmTag',1)}]]
   })
   const addWrite=()=>L.play('en-ss06Write',{before:()=>{L.show('farmTag',0);L.show('write',0)},cues:[[300,()=>L.show('write',1)]]})
   // First the cave: what fire did for them.
   const cave=()=>L.play('en-ss06Fire',{tail:300,before:()=>L.show('bigFire',1)})
   L.next('Look into the cave',()=>L.run(async()=>{L.next();await cave();L.show('bigFire',0);L.say('Now watch what happens when the rain stops.')
   L.next('Dry the plateau',()=>L.run(async()=>{
    L.next();await goDown()
    L.lines(L.ar('الزراعة والاستقرار')+'<p class="pkEn on">Beside the Nile they farmed and built mud-brick homes.</p>')
    await L.play('ar-ss06Farm',{lead:200,tail:200})
    L.next('Add writing',()=>L.run(async()=>{
     L.next();await addWrite()
     L.lines(L.ar('عصور ما قبل التاريخ')+'<p class="pkEn on">All the ages before humans knew how to write.</p>')
     await L.play('ar-ss06Pre',{lead:200,tail:200})
     L.say('<b>Drought moved them down. Writing started history.</b>')
     L.next('Use it '+icon('next',19),()=>L.to('use'),'Show again',()=>L.run(async()=>{await goDown();await addWrite()}))
    }))
   }))
   }))
   L.say('It is the Old Stone Age. This is a home.')
  },
  async use(L){
   L.screen(3,stage(L));L.show('pGreen',0);L.show('pDry',1);L.show('village',1);L.one('#person').style.transform='translate(120px,106px)'
   await L.choose('life',L.buttons({farm:'Farming in one place',cave:'Hunting and moving around'}),'farm',{ask:'en-ss06LifeQ',wrong:'en-ss06LifeNo'})
   await L.play('en-ss06LifeYes');L.show('write',1)
   await L.choose('end',L.buttons({write:'<span lang="ar" dir="rtl">الكتابة</span>',farm:'<span lang="ar" dir="rtl">الزراعة</span>'}),'write',{ask:'en-ss06EndQ',wrong:'en-ss06EndNo'})
   await L.play('en-ss06Done')
   L.next(L.data.run.wrong?'One more '+icon('next',19):'The school question '+icon('next',19),()=>L.data.run.wrong?L.to('fresh'):L.finish())
  },
  async fresh(L){
   L.screen(3,stage(L));L.show('caveTag',1)
   await L.choose('stay',L.buttons({stay:'They can stay up there',must:'They must still move down'},'one'),'stay',{ask:'en-ss06Fresh',wrong:'en-ss06FreshNo'})
   await L.play('en-ss06FreshYes')
   L.next('The school question '+icon('next',19),()=>L.finish())
  }
 },
 games:[{game:'glitch',items:['fact-0','fact-1'],label:'عصور ما قبل التاريخ'},
  {game:'era-draft-league',items:['era-t2-01','era-t2-02','era-t2-03','era-t2-05','era-t2-06','era-t2-07','era-t2-08'],label:'عصور ما قبل التاريخ'}],
 school:[
  {page:6,lines:['السؤال السادس : ما النتائج المترتبة على ؟','٧- نزول المصرى القديم للحياة بجوار نهر النيل ؟'],hear:'ar-ss06Ask1',mean:'en-ss06Means1',intro:'en-ss06Strips1',
   strips:[['عرف الزراعة والإستقرار','learned farming and settled down','ar-ss06A'],['واستأنس الحيوانات','and tamed animals','ar-ss06B'],['وبنى المنازل من الطوب اللبن','and built mud-brick houses','ar-ss06C']],
   names:['Farming and settling','Animals','Houses'],source:'The school’s printed key, page 6.'},
  {page:6,lines:['السؤال السابع : ما المقصود بالمصطلحات التالية :','٣- عصور ما قبل التاريخ .'],hear:'ar-ss06Ask2',mean:'en-ss06Means2',
   strips:[['العصور التى عاش فيها الإنسان','the ages people lived through','ar-ss06D'],['قبل معرفة الكتابة','before knowing how to write','ar-ss06E']],
   names:['Which ages','Before what'],source:'The school’s printed key, page 6.'}
 ],
 later:{page:5,lines:['٢- اكتشاف المصري القديم للنار في العصر الحجري القديم ؟'],mean:'en-ss06Later',
  strips:[['استخدمها فى طهى الطعام والتدفئة','cooked food and kept warm','ar-ss06L1'],['وإبعاد الحيوانات المفترسة','and kept wild animals away','ar-ss06L2']],
  names:['Cooking and warmth','Safety'],source:'The school’s printed key, page 5.'}
})
