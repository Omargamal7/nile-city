// National projects. Sheet: page 7 Q8 #7 (بركة غليون), page 1 map 3 #1 (قناة السويس), page 2 map 2 #2 (بركة غليون). Book: pp. 83–88.
const box=(view,body)=>pairKit.box(view,body,'aria-hidden="true"')
const stage=L=>L.full(skyBg)+
 L.piece('line',box('0 0 560 300',splitLine),[280,0,560,300],{shown:false})+
 L.piece('pond',box('0 0 560 300',pondSide),[280,0,560,300],{shown:false})+
 L.piece('fish',box('0 0 560 300',fishInPonds),[280,0,560,300],{shown:false})+
 L.piece('canal',box('0 0 560 300',canalSide),[280,0,560,300],{shown:false})+
 L.piece('lane2',box('0 0 560 300',newLane),[280,0,560,300],{shown:false})+
 L.piece('fTag',box('0 0 560 300',fishTag),[280,0,560,300],{shown:false})+
 L.piece('cTag',box('0 0 560 300',canalTag),[280,0,560,300],{shown:false})+
 L.piece('cOnly',box('0 0 560 300',skyBg+canalOnly),[280,0,560,300],{shown:false})+
 L.piece('pOnly',box('0 0 560 300',skyBg+pondOnly),[280,0,560,300],{shown:false})+
 L.piece('vOnly',box('0 0 560 300',skyBg+visionOnly),[280,0,560,300],{shown:false})

lesson({id:'ss11',order:213,subject:'ss',title:'Why build giant projects?',label:'المشروعات القومية',page:'ss7',
 cover:()=>box('0 0 560 300',skyBg+splitLine+pondSide+fishInPonds+canalSide+newLane+fishTag+canalTag),
 asks:{guess:'Why Egypt builds giant national projects',canal:'Global waterway linking Egypt’s two seas',fish:'Fish farm in Kafr El-Sheikh',vision:'Meeting needs without harming the future'},
 names:{fun:'Just to paint new maps',nile:'Nile River',benban:'Benban',crowd:'Traffic crowding'},
 listen:'National projects meet Egypt’s big needs for today and tomorrow: Birket Ghalioun raises fish in Kafr El-Sheikh, and the new Suez Canal lane lets ships sail both ways at once.',
 screens:{
  async see(L){
   L.screen(1,stage(L));L.show('line',1);L.show('pond',1);L.show('canal',1)
   await L.choose('guess',L.buttons({needs:'Meet big needs for today and tomorrow',fun:'Just to paint new maps'}),'needs',{ask:'en-ss11Guess',free:true})
   L.next('See two projects '+icon('next',19),()=>L.to('build'))
  },
  async build(L){
   L.screen(2,stage(L));L.show('line',1);L.show('pond',1);L.show('canal',1)
   const grow=()=>L.play('en-ss11Fish',{before:()=>{L.show('fish',0);L.show('fTag',0);L.show('lane2',0);L.show('cTag',0)},cues:[[300,()=>{L.show('fish',1);L.show('fTag',1)}]]})
   const dig=()=>L.play('en-ss11Canal',{before:()=>{L.show('fish',1);L.show('fTag',1);L.show('lane2',0);L.show('cTag',0)},cues:[[300,()=>{L.show('lane2',1);L.show('cTag',1)}]]})
   L.next('Fill the fish ponds',()=>L.run(async()=>{
    L.next();await grow()
    L.lines(L.ar('بركة غليون')+'<p class="pkEn on">Birket Ghalioun, Kafr El-Sheikh: fish for Egypt and export.</p>')
    await L.play('ar-ss11Ghalioun',{lead:200,tail:200})
    L.next('Open the second lane',()=>L.run(async()=>{
     L.next();await dig()
     L.lines(L.ar('قناة السويس')+'<p class="pkEn on">New lane (2015): ships sail both ways with less waiting.</p>')
     await L.play('ar-ss11Suez',{lead:200,tail:200})
     L.say('<b>Big projects serve today and protect tomorrow!</b>')
     L.next('Use it '+icon('next',19),()=>L.to('use'),'Show again',()=>L.run(async()=>{await grow();await dig()}))
    }))
   }))
   L.say('Start with the empty fish ponds on the north coast.')
  },
  async use(L){
   L.screen(3,stage(L));L.show('cOnly',1)
   await L.choose('canal',L.buttons({suez:'<span lang="ar" dir="rtl">قناة السويس</span>',nile:'<span lang="ar" dir="rtl">نهر النيل</span>'}),'suez',{ask:'en-ss11CanalQ',wrong:'en-ss11CanalNo'})
   await L.play('en-ss11CanalYes');L.show('cOnly',0);L.show('pOnly',1)
   await L.choose('fish',L.buttons({ghal:'<span lang="ar" dir="rtl">بركة غليون</span>',benban:'<span lang="ar" dir="rtl">بنبان</span>'}),'ghal',{ask:'en-ss11FishQ',wrong:'en-ss11FishNo'})
   await L.play('en-ss11Done')
   L.next(L.data.run.wrong?'One more '+icon('next',19):'The school question '+icon('next',19),()=>L.data.run.wrong?L.to('fresh'):L.finish())
  },
  async fresh(L){
   L.screen(3,stage(L));L.show('vOnly',1)
   await L.choose('vision',L.buttons({sust:'<span lang="ar" dir="rtl">التنمية المستدامة</span>',crowd:'<span lang="ar" dir="rtl">الازدحام المروري</span>'}),'sust',{ask:'en-ss11Fresh',wrong:'en-ss11FreshNo'})
   await L.play('en-ss11FreshYes')
   L.next('The school question '+icon('next',19),()=>L.finish())
  }
 },
 school:[
  {page:7,lines:['٧- مشروع للإستزراع السمكي في كفر الشيخ .'],hear:'ar-ss11Ask',mean:'en-ss11Means',intro:'en-ss11Strips',
   strips:[['بركة غليون','Birket Ghalioun (fish farm)','ar-ss11Ans']],
   names:['Project name'],source:'The school’s printed key, page 7.'}
 ],
 later:{page:1,lines:['١- ممر ملاحى عالمى'],mean:'en-ss11Later',
  strips:[['قناة السويس','the Suez Canal','ar-ss11LaterAns']],
  names:['Waterway name'],source:'The school’s printed key, page 1.'}
})
