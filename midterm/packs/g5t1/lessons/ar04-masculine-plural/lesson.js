// One team, two endings. Book page 76. School questions: sheet pages 19 and 18, and the model answer printed on page 22.
const readIt=[['قَرَأَ','read','act'],['الْمُعَلِّم|ُونَ','the teachers','did ends'],['مُحْتَوَاهُمَا','what they said','-']]
const honoured=[['كَرَّمَ','honoured','act'],['الْمُدِيرُ','the headteacher','did'],['الْمُعَلِّم|ِينَ','the teachers','got ends']]
const advised=[['نَصَحَ','advised','act'],['الْمُدَرِّبُ','the coach','did'],['اللَّاعِب|…','the players','got ends'],['قَبْلَ الْمُبَارَاةِ','before the match','-']]
const praised=[['أَشَادَ','praised','act'],['الْمَسْئُول|…','the officials','did ends'],['بِأُسْلُوبِ الْكَاتِبَيْنِ','the two writers’ style','-']]
const thanked=[['شَكَرَتِ','thanked','act'],['التِّلْمِيذَةُ','the pupil','did'],['الْمُعَلِّم|…','the teachers','got ends'],['فِي الْمَدْرَسَةِ','at school','-']]
// Two and many, side by side: book page 76. Then four kinds of words in one row, as in the exam.
const deliver=[['سَلَّمَ','delivered','act'],['سَاعِي الْبَرِيدِ','the postman','did'],['الرِّسَالَتَ|يْنِ','the two letters','got ends']]
const advisedAll=[['نَصَحَ','advised','act'],['الْمُدَرِّبُ','the coach','did'],['اللَّاعِبِ|ينَ','the players','got ends'],['قَبْلَ الْمُبَارَاةِ','before the match','-']]
const rewarded=[['كَافَأَ','rewarded','act'],['الْمُدِيرُ','the director','did'],['الْعَامِلِ|ينَ','the workers','got ends']]
const mixed=[
 ['apples','top',[['أَكَلَ','ate','act'],['الطِّفْلُ','the child','did'],['التُّفَّا|ح','the apples','got']],'ar-ar01Apples','en-ar04SignTop'],
 ['plants','low',[['يَسْقِي','waters','act'],['الْفَلَّاحُ','the farmer','did'],['النَّبَات|َات','the plants','got ends']],'ar-ar02Plants','en-ar02Look'],
 ['letters','yaa',deliver,'ar-ar04Deliver','en-ar04SignYaa'],
 ['teachers','yaa',[['شَكَرَتِ','thanked','act'],['التِّلْمِيذَةُ','the pupil','did'],['الْمُعَلِّمِ|ينَ','the teachers','got ends']],'ar-ar04Thanks','en-ar04SignYaa']
]
const signs={top:'<span lang="ar">الْفَتْحَةُ</span><small>small line on top</small>',low:'<span lang="ar">الْكَسْرَةُ</span><small>small line below</small>',yaa:'<span lang="ar">الْيَاءُ</span><small>the letter yaa</small>'}
const WA='ُونَ',YA='ِينَ',lit=(...n)=>n.forEach(i=>light(i))
const endings=L=>L.buttons({wa:'<span lang="ar">ـُونَ</span>',ya:'<span lang="ar">ـِينَ</span>'})
const flip=i=>[word(i).querySelector('b'),[{transform:'scaleY(1)'},{transform:'scaleY(.05)',offset:.5},{transform:'scaleY(1)'}]]

lesson({id:'ar04',order:104,subject:'ar',title:'One team, two endings',label:'جَمْعُ الْمُذَكَّرِ السَّالِمِ',page:'ar19',practicePages:["ar13","ar17","ar18","ar19","ar20","ar22","ar33"],steps:5,
 cover:()=>box('0 0 560 300',hall.replace('<svg ','<svg width="560" height="300" ')+pairKit.person(110,166,2,false,'#335c9b','#1f3d6d')+[0,1,2].map(i=>teacher(270+i*104,166,1,i)+g(270+i*104,166,`<g transform="translate(-66 26)">${medal(66)}</g>`,.9)).join('')),
 asks:{guess:'Which ending when they get something',coach:'The coach and the players',officials:'The officials',fresh:'The pupil and the teachers',workers:'How many workers, by the ending',apples:'Which sign: the apples',plants:'Which sign: the plants',letters:'Which sign: the two letters',teachers:'Which sign: the teachers'},names:{two:'Exactly two',top:'The line on top',low:'The line below',yaa:'The yaa',wa:'ـُونَ',ya:'ـِينَ'},
 listen:'“They did it: waw. It landed on them: yaa. Ayni is two, eena is many.”',
 screens:{
  async guess(L){
   L.screen(1,L.full(hall)+L.piece('head',head,[92,76,180,200])+L.piece('team',teachers,[375,76,330,200])+L.piece('medals',medals,[160,30,220,34]),'')
   await L.choose('guess',L.buttons({wa:'<span lang="ar">الْمُعَلِّمُونَ</span>',ya:'<span lang="ar">الْمُعَلِّمِينَ</span>'}),'ya',{ask:['en-ar04Two',['ar-ar04Wa',{say:''}],['ar-ar04Ya',{say:'',tail:250}],'en-ar04Guess'],free:true})
   L.next('Let me see '+icon('next',19),()=>L.to('turn'))
  },
  // The same three teachers. First they do something, then something lands on them.
  async turn(L){
   L.screen(2,L.full(hall)+L.piece('head',head,[92,76,180,200],{shown:false})+L.piece('team',teachers,[375,76,330,200],{shown:false})+L.piece('readers',readers,[375,76,330,200])+L.piece('medals',medals,[160,30,330,50],{shown:false}),line(readIt))
   const does=()=>L.run(async()=>{
    L.next();await L.play('ar-ar04Read',{lead:300,tail:200,say:'',before:()=>lit(0,1)})
    await L.play('en-ar04Did');L.next('Now give them medals',gets,'Hear it again',does)
   })
   const gets=()=>{
    for(const [k,on] of [['head',1],['team',1],['readers',0],['medals',1]])L.show(k,on)
    const show=()=>L.run(async()=>{
     L.next()
     await L.play('en-ar04Got',{before:()=>{L.lines(line(honoured));lit(0,1,2);end(2,WA);L.put('medals',160)},
      move:()=>L.still()?[]:[[L.one('#medals'),[{transform:'none'},{transform:`translate(${(375-160)/330*100}%,325%)`}],300,1700],[...flip(2),2000,2700]],
      cues:[[1700,()=>{L.one('#medals').style.transform=`translate(${(375-160)/330*100}%,325%)`}],[2350,()=>end(2,YA)]]})
     await L.play('ar-ar04Honour',{lead:200,tail:300,say:''})
     L.lines(line(honoured)+'<div class="ruName"><span lang="ar">جَمْعُ مُذَكَّرٍ سَالِمٌ</span>a plural with these endings</div>');lit(0,1,2)
     await L.play('ar-ar04Name',{tail:300,say:''})
     L.say('<b>Say when the waw turns into a yaa.</b>')
     L.next('Two or many? '+icon('next',19),()=>L.to('two'),'Turn it again',()=>{L.next();L.show('head',0);L.show('team',0);L.show('medals',0);L.show('readers',1);L.lines(line(readIt));does()})
    })
    show()
   }
   does()
  },
  // Both have a yaa. The sound tells two from many.
  async two(L){
   L.screen(3,L.full(twoBg)+L.piece('post',postman,[76,78,180,212])+L.piece('mail',twoLetters,[188,120,96,132],{shown:false})+L.piece('team',players,[410,88,280,170],{shown:false}),line(deliver)+line(advisedAll,{id:'ruLineB'}))
   const both=()=>L.run(async()=>{
    L.next();L.show('mail',0);L.show('team',0);L.one('#ruLineB').style.visibility='hidden'
    await L.play('ar-ar04Deliver',{lead:300,tail:400,say:'',before:()=>{lit(0,1,2);L.show('mail')}})
    await L.play('ar-ar04Advise',{lead:300,tail:400,say:'',before:()=>{L.one('#ruLineB').style.visibility='';[0,1,2].forEach(i=>light(i,true,'ruLineB'));L.show('team')}})
    await L.play('en-ar04Two2',{tail:300});await L.play('en-ar04Many',{tail:300});await L.play('en-ar04BothYaa')
    L.next('Try one '+icon('next',19),workers,'Hear both again',both)
   })
   const workers=async()=>{
    L.next();L.one('.pkStage').innerHTML=L.full(hall)+L.piece('head',head,[92,76,180,200])+L.piece('hidden',hiddenWorkers,[375,76,330,200])+L.piece('crew',crew,[375,76,330,200],{shown:false})
    L.lines(line(rewarded));lit(0,1,2)
    await L.choose('workers',L.buttons({many:'Three or more',two:'Exactly two'}),'many',{ask:[['ar-ar04Reward',{lead:300,tail:300,say:''}],'en-ar04Workers'],wrong:'en-ar04WorkersNo'})
    L.show('hidden',0);L.show('crew');await L.play('ar-ar04Reward',{lead:200,tail:300,say:'<b>Yes. The end is eena: many.</b>'})
    L.next('Use it '+icon('next',19),()=>L.to('use'))
   }
   both()
  },
  // The exam mixes the endings. One sentence at a time, and he names the sign. The voice reads the sentence only after his answer.
  async signs(L){
   L.screen(5,'','')
   for(const [i,[name,right,words,ar,wrong]] of mixed.entries()){
    L.lines(`<div class="pkBigText">${i+1} of ${mixed.length}</div>`+line(words));lit(0,1,2)
    await L.choose(name,L.buttons(signs,'three'),right,{ask:i?'en-ar04Sign':['en-ar04SignAll','en-ar04Sign'],wrong})
    if(right!=='yaa')ruleKit.mark(2,right,right==='low'?{dx:-.62}:{})
    await L.play(ar,{lead:200,tail:600,say:''})
   }
   L.next(L.data.run.wrong?'One more '+icon('next',19):'The school question '+icon('next',19),()=>L.data.run.wrong?L.to('fresh'):L.finish())
  },
  // With the wrong ending the players become the ones who advise.
  async use(L){
   L.screen(4,L.full(pitch)+L.piece('coach',coach,[96,80,180,200])+L.piece('team',players,[385,80,330,200])+L.piece('talk',bubble(false),[196,8,150,90])+L.piece('back',bubble(true),[250,8,150,90],{shown:false}),line(advised));lit(0)                 // no colour on the people yet: it would give the ending away
   const turned=on=>{L.show('talk',!on);L.show('back',on)}
   await L.choose('coach',endings(L),'ya',{ask:'en-ar04Coach',wrong:'en-ar04Oops',oops:()=>{turned(true);end(2,WA)}})
   turned(false);end(2,YA);lit(1,2);await L.play('ar-ar04Advise',{say:'',tail:300})
   L.screen(4,L.full(hall)+L.piece('team',readers,[280,76,330,200]),line(praised));lit(0)
   await L.choose('officials',endings(L),'wa',{ask:'en-ar04Off',wrong:'en-ar04OffNo',oops:()=>end(1,YA)})
   end(1,WA);lit(1);await L.play('ar-ar04Praise',{say:'',tail:300});await L.play('en-ar04Done')
   L.next('All the signs '+icon('next',19),()=>L.to('signs'))
  },
  async fresh(L){
   L.screen(5,L.full(hall)+L.piece('pupil',pupil,[96,76,180,212])+L.piece('letter',letters,[186,150,76,58])+L.piece('team',teachers,[385,76,330,200]),line(thanked));lit(0)
   await L.choose('fresh',endings(L),'ya',{ask:'en-ar04Fresh',wrong:'en-ar04FreshNo',oops:()=>end(2,WA)})
   end(2,YA);lit(1,2);await L.play('ar-ar04Thank',{say:'',tail:300});await L.play('en-ar04Done')
   L.next('The school question '+icon('next',19),()=>L.finish())
  }
 },
 games:[{game:'kit',items:['sc-2','kt-2','sg-2','sc-3','kt-3','sg-3'],label:'جمع المذكر السالم'},
  {game:'mine',items:['job-0-1','job-0-3','job-1-0'],label:'جمع المذكر السالم'},
  {game:'penalty-shootout',items:['g1-t2-02','g1-t2-06','g1-t2-07','g1-t2-08'],label:'جمع المذكر السالم'},
  {game:'plural-crafting',items:['g2-t1-01','g2-t1-07','g2-t1-08','g2-t1-09'],label:'جمع المذكر السالم'}],
 school:[
  {page:19,lines:['… وكرَّم المدير <u>المعلِّمين</u> على جهودهم مع الطلاب.','أعرب ما تحته خط. ٢ المعلِّمين:'],mean:'en-ar04Means',intro:'en-ar04Strips',
   strips:[['مفعول به منصوب','the one it lands on, with its object ending','ar-ar04Sa'],['وعلامة نصبه الياء','its sign is the yaa','ar-ar04Sb'],['لأنه جمع مذكر سالم','because it is a plural with these endings','ar-ar04Sc']],names:['Its job','Its sign','Why'],source:'The sheet prints this answer itself, on page 22.'},
  {page:18,lines:['… وقد قرأ <u>المعلِّمون</u> محتواهما بعناية …','أعرب ما تحته خط. ٣ المعلِّمون:'],mean:'en-ar04Means2',
   strips:[['فاعل مرفوع','the one who did it','ar-ar04Ta'],['وعلامة رفعه الواو','its sign is the waw','ar-ar04Tb'],['لأنه جمع مذكر سالم','because it is a plural with these endings','ar-ar04Sc']],names:['Its job','Its sign','Why'],source:'The same pattern as the answer on page 22. This page has no printed answers.'}
 ],
 later:{page:22,lines:['أكمِل الجُمَل التالية بجمع مذكَّر مناسب …','٣ شاهدتُ ............ في موقع البِناء.'],mean:'en-ar04Later',strips:[['المهندسينَ','the engineers','ar-ar04Ua'],['مفعول به منصوب وعلامة نصبه الياء','it lands on them, so its sign is the yaa','ar-ar04Ub'],['لأنه جمع مذكر سالم','because it is a plural with these endings','ar-ar04Sc']],names:['A word that fits','Its job and sign','Why'],source:'The sheet prints this pattern on page 22. Other words with this ending fit too.'}
})
