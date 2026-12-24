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
 L.piece('pOnly',box('0 0 560 300',skyBg+pondOnly),[280,0,560,300],{shown:false})

lesson({id:'ss11',order:213,subject:'ss',title:'Why build giant projects?',label:'المشروعات القومية',page:'ss7',
 cover:()=>box('0 0 560 300',skyBg+splitLine+pondSide+fishInPonds+canalSide+newLane+fishTag+canalTag),
 asks:{guess:'What the big projects are for',canal:'The waterway between the two seas',fish:'The fish farm in Kafr El-Sheikh',vision:'The project with the new lane'},
 names:{fun:'To make the map look new',nile:'Nile River',benban:'Benban',ghal:'Birket Ghalioun',suez:'The Suez Canal',needs:'What people need',newS:'The new Suez Canal'},
 listen:'“Birket Ghalioun raises fish in Kafr El-Sheikh. The new Suez Canal lets ships sail both ways at once.”',
 screens:{
  async see(L){
   L.screen(1,stage(L));L.show('line',1);L.show('pond',1);L.show('canal',1)
   await L.choose('guess',L.buttons({needs:'To give people what they need',fun:'To make the map look new'}),'needs',{ask:'en-ss11Guess',free:true})
   L.next('See two projects '+icon('next',19),()=>L.to('build'))
  },
  async build(L){
   L.screen(2,stage(L));L.show('line',1);L.show('pond',1);L.show('canal',1)
   const pondName=L.ar('بركة غليون')+'<p class="pkEn on">Birket Ghalioun: a fish farm in Kafr El-Sheikh.</p>',canalName=L.ar('قناة السويس')+'<p class="pkEn on">The Suez Canal: a new lane since 2015.</p>'
   const grow=()=>L.play('en-ss11Fish',{before:()=>{L.lines(pondName);L.show('fish',0);L.show('fTag',0);L.show('lane2',0);L.show('cTag',0)},cues:[[300,()=>{L.show('fish',1);L.show('fTag',1)}]]})
   const dig=()=>L.play('en-ss11Canal',{before:()=>{L.lines(canalName);L.show('fish',1);L.show('fTag',1);L.show('lane2',0);L.show('cTag',0)},cues:[[300,()=>{L.show('lane2',1);L.show('cTag',1)}]]})
   L.next('Fill the fish ponds',()=>L.run(async()=>{
    L.next();await grow()
    await L.play('ar-ss11Ghalioun',{lead:200,tail:200})
    L.next('Open the second lane',()=>L.run(async()=>{
     L.next();await dig()
     await L.play('ar-ss11Suez',{lead:200,tail:200})
     L.say('<b>Big projects give people what they need.</b>')
     L.next('Use it '+icon('next',19),()=>L.to('use'),'Show again',()=>L.run(async()=>{await grow();await dig()}))
    }))
   }))
   L.say('Empty ponds, and a canal with one lane. What will change?')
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
   L.screen(3,stage(L));L.show('cOnly',1)
   await L.choose('vision',L.buttons({newS:'<span lang="ar" dir="rtl">قناة السويس الجديدة</span><small>the new Suez Canal</small>',ghal:'<span lang="ar" dir="rtl">بركة غليون</span><small>Birket Ghalioun</small>'}),'newS',{ask:'en-ss11Fresh',wrong:'en-ss11FreshNo'})
   await L.play('en-ss11FreshYes')
   L.next('The school question '+icon('next',19),()=>L.finish())
  }
 },
 games:[{game:'egypt-treasure-map',items:['m3-1','m5-2','b01-sharq-uweinat'],label:'المشروعات القومية'}],
 school:[
  {page:7,lines:['٧- مشروع للإستزراع السمكي في كفر الشيخ .'],hear:'ar-ss11Ask',mean:'en-ss11Means',intro:'en-ss11Strips',
   strips:[['بركة غليون','Birket Ghalioun, the fish farm','ar-ss11Ans']],
   names:['The project'],source:'The school’s printed key, page 7.'}
 ],
 later:{page:1,lines:['١- ممر ملاحى عالمى'],mean:'en-ss11Later',
  strips:[['قناة السويس','the Suez Canal','ar-ss11LaterAns']],
  names:['The waterway'],source:'The school’s printed key, page 1.'}
})
