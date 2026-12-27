// Put waw first and listen. Book pages 17 and 32. School questions: sheet pages 4, 5 and 6.
const talk=(first,rest,en)=>big(`<span class="aWaw">وَ</span><span class="aFirst">${first}</span>${rest}`,en)
const listen=['ا','سْتَمِعْ','listen!'],ahmad=['أَ','حْمَدُ','Ahmed, a name']
const took=[['أَخَذَ','took','act'],['أُسَامَةُ','Osama','did'],['الْكِتَابَ','the book','got']]
const waste=[['لَا','do not','-'],['أُسْرِفُ','I waste','act'],['فِي اسْتِخْدَامِ','in using','-'],['الْمَاءِ','the water','got']]
const stage=L=>L.full(room)+L.piece('loud',loud,[284,20,200,140])+L.piece('quiet',quiet,[284,20,200,140],{shown:false})+L.piece('kid',one(teacher,0),[110,74,180,212])
const sound=(L,on)=>{L.show('loud',+on);L.show('quiet',+!on);L.one('.aFirst')?.classList.toggle('aQuiet',!on)}

lesson({id:'ar07',order:107,subject:'ar',title:'The alif that goes quiet',label:'هَمْزَةُ الْقَطْعِ وَأَلِفُ الْوَصْلِ',page:'ar4',practicePages:["ar4","ar5","ar6","ar14","ar22","ar31","ar33"],
 cover:()=>box('0 0 560 300',room.replace('<svg ','<svg width="560" height="300" ')+teacher(110,170,1.05)+g(230,90,speaker)+p('M272 60 316 120M316 60 272 120','none',9,'#c9412a')),
 asks:{guess:'Will the first sound stay?',tap:'The alif that goes quiet',sign:'The small mark of “the book”',spell:'How to write it',fresh:'The alif that is always heard'},names:{line:'Below',top:'On top',yes:'Yes, it stays',no:'No, it goes quiet',took:'Took',osama:'Osama',book:'The book',a:'استخدمته',b:'إستخدمته',water:'The water',waste:'I waste'},
 listen:'“I put waw in front. If the first sound disappears, it is the quiet alif, and it has no hamza.”',
 screens:{
  async guess(L){
   L.screen(1,stage(L),talk(...listen))
   await L.choose('guess',L.buttons({yes:'Yes, it stays',no:'No, it goes quiet'}),'no',{ask:[['ar-ar07Listen',{lead:300,tail:300,say:'Listen.'}],'en-ar07Guess'],free:true})
   L.next('Try it '+icon('next',19),()=>L.to('join'))
  },
  // The little waw comes from the right. One alif goes quiet, one does not.
  async join(L){
   const slide=()=>L.still()?[]:[[L.one('.aWaw'),[{transform:'translateX(70px)',opacity:0},{transform:'none',opacity:1}],0,500]]
   const show=(w,key,on,why,name,then)=>{
    L.screen(2,stage(L),talk(...w));sound(L,true)
    L.run(async()=>L.say('Put the small waw in front.'))
    L.next('Put it in front',()=>L.run(async()=>{
     L.next()
     await L.play(key,{lead:500,tail:300,say:'',before:()=>{L.one('.aWaw').classList.add('on');sound(L,true)},move:slide,cues:[[500,()=>sound(L,on)]]})
     if(!L.one('.ruName'))L.one('.pkLines').insertAdjacentHTML('beforeend',`<div class="ruName"><span lang="ar">${name[0]}</span>${name[1]}</div>`)
     await L.play(why);L.next(...then)
    }))
   }
   // Alone, the quiet alif is heard again. Its sound says where the small mark goes.
   const alone=then=>{
    L.screen(2,stage(L),big('<span style="color:var(--butter)">اِ</span>سْتَمِعْ','listen!'));sound(L,true)
    L.run(async()=>{L.next();await L.play('ar-ar07Listen',{lead:300,tail:300,say:'Listen.'});await L.play('en-ar07Low');L.next('Try another word '+icon('next',19),then)})
   }
   show(listen,'ar-ar07AndListen',false,'en-ar07Quiet',['أَلِفُ الْوَصْلِ','goes quiet'],['Now say it alone '+icon('next',19),()=>alone(()=>show(ahmad,'ar-ar07AndAhmad',true,'en-ar07Stay',['هَمْزَةُ الْقَطْعِ','always heard'],['Use it '+icon('next',19),()=>L.to('use')]))])
  },
  async use(L){
   L.screen(3,stage(L),line(took,{tap:true}));sound(L,true)
   await L.choose('tap',{took:word(0),osama:word(1),book:word(2)},'book',{ask:[['ar-ar07Took',{lead:300,tail:300,say:''}],'en-ar07Tap'],wrong:'en-ar07Hamza'})
   light(2);sound(L,false);await L.play('ar-ar07AndBook',{say:''});await L.play('en-ar07Al')
   sound(L,true);L.lines(big('الْكِتَابَ','the book'))
   await L.choose('sign',L.buttons({top:'<span lang="ar">اَلْكِتَابَ</span><small>on top</small>',line:'<span lang="ar">اِلْكِتَابَ</span><small>below</small>'}),'top',{ask:[['ar-ar07Book',{lead:300,tail:300,say:'Listen.'}],'en-ar07Sign'],wrong:'en-ar07SignNo'})
   await L.play('en-ar07SignYes')
   sound(L,true);L.lines('<div class="pkLine ruText" lang="ar" dir="rtl">اشْتَرَيْتُ حَاسُوبًا، ثُمَّ ............ فِي الدِّرَاسَةِ.</div>')
   await L.choose('spell',L.buttons({a:'<span lang="ar">اسْتَخْدَمْتُهُ</span>',b:'<span lang="ar">إِسْتَخْدَمْتُهُ</span>'}),'a',{ask:[['ar-ar07Pc',{lead:300,tail:300,say:''}],'en-ar07Spell'],wrong:'en-ar07SpellNo'})
   sound(L,false);await L.play('en-ar07Done')
   L.next(L.data.run.wrong?'One more '+icon('next',19):'The school question '+icon('next',19),()=>L.data.run.wrong?L.to('fresh'):L.finish())
  },
  async fresh(L){
   L.screen(3,stage(L),line(waste,{tap:true}));sound(L,true)
   await L.choose('fresh',{waste:word(1),water:word(3)},'waste',{ask:[['ar-ar07Waste',{lead:300,tail:300,say:''}],'en-ar07Fresh'],wrong:'en-ar07FreshNo'})
   light(1);await L.play('en-ar07FreshYes')
   L.next('The school question '+icon('next',19),()=>L.finish())
  }
 },
 games:[{game:'spot-the-foul',items:['g3-t1-01','g3-t1-02','g3-t1-03','g3-t1-04','g3-t1-05','g3-t1-06','g3-t1-07','g3-t1-08','g3-t1-09','g3-t1-10','g3-t3-01','g3-t3-02','g3-t3-03','g3-t3-04','g3-t3-08'],label:'همزة القطع وألف الوصل'}],
 school:[
  {page:4,lines:['حدِّد همزة الوصل بوضع خطٍّ أسفلها، واضبِطها ضبطًا صحيحًا:','٢ اثنان لا يشبعان: طالب علم وطالب مال.'],mean:'en-ar07Means',intro:'en-ar07Strips',
   strips:[['<u>اِ</u>ثنان','two, with the line below its quiet alif','ar-ar07Two']],names:['The word'],ticks:['underlined the right alif','put its small line below'],source:'The rule: your Arabic book, page 17. This sheet has no printed answers.'},
  {page:6,lines:['حدِّد همزة الوصل بوضع خط أسفلها واضبطها ضبطًا صحيحًا:','١ وقعَتْ نظَّارتي على الأرض وانكسرت.'],mean:'en-ar07Means2',
   strips:[['<u>اَ</u>لأرض','the ground, it starts with an a sound','ar-ar07Ground'],['<u>اِ</u>نكسرت','it broke, it starts with an i sound','ar-ar07Broke']],names:['First word','Second word'],source:'The rule: your Arabic book, page 17.'}
 ],
 later:{page:5,lines:['حدِّد همزة الوصل بوضع خطٍّ أسفلها، واضبِطها ضبطًا صحيحًا:','١ سِنِّي اثنتان وعشرون سنة.'],mean:'en-ar07Later',strips:[['<u>اِ</u>ثنتان','two, with the line below its quiet alif','ar-ar07TwoF']],names:['The word'],source:'The rule: your Arabic book, page 17.'}
})
