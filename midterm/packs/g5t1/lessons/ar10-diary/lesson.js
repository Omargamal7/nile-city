// When, where, first line, story, last line, name. Book pages 65, 80 and 126. School questions: sheet pages 18 and 23.
const rows={
 when:['يوم الجمعة الماضي','last Friday','start'],
 where:['في القرية','in the village','start'],
 open:['كان يومًا مختلفًا','it was a different day','mid'],
 story:['لعبت في الحقول مع أولاد عمي','I played in the fields with my cousins','mid'],
 feel:['كانت زيارة جدتي يومًا لا يُنسى','visiting my grandmother was a day I will never forget','last'],
 name:['آدم','Adam','last']
}
const steps=[[['when','where'],'en-ar10When','ar-ar10P1','<span lang="ar">الزمان والمكان</span><br>when and where'],[['open','story'],'en-ar10Story','ar-ar10P2','<span lang="ar">الموضوع</span><br>the story'],[['feel','name'],'en-ar10Feel','ar-ar10P3','<span lang="ar">الجملة الختامية</span><br>the last line']]
const mail={when:['الأحد، الثامنة صباحًا','Sunday, eight in the morning','start'],where:['مكتب البريد','the post office','start'],story:['سلمت الرسالة إلى صاحبها','I gave the letter to its owner','mid'],feel:['عدت وأنا فخور بعملي','I came back proud of my work','last']}
// The whole page of the book, page 65, word for word. top, open, story and close follow the colours printed there.
const whole=[
 ['top',['يومُ الجُمُعةِ الماضِي كانَ يومًا مُختلِفًا؛ فقد ذهَبْتُ مع أُسْرتي لزيارةِ جَدَّتي في القريةِ.'],'When, and where: last Friday, in the village.','ar-ar10Wa','en-ar10Wa'],
 ['open',['هذا اليومُ كان رائعًا؛ لأنني قَضَيْتُ وقتًا مُمتِعًا مع أُسْرتي وجَدَّتي؛ فنحن لم نجتَمِعْ منذُ فترةٍ؛ لأنَّني كُنتُ في فترةِ الامتحاناتِ.'],'The first lines: a wonderful day. They had not been together for a while, because of his exams.','ar-ar10Wb','en-ar10Wb'],
 ['story',['عندَما وصَلْتُ استقْبَلَتني جَدَّتي بابتِسامةٍ جميلةٍ وضمَّتْني إليها باشتِياقٍ، لَعِبْتُ في الحقولِ مع أولادِ عمِّي، وكانَ الجوُّ مُعتدِلًا، والطبيعةُ ساحِرةً، وقطَفْنا بعضَ الثِّمارِ المُختلفةِ من الأشجارِ، كانَتْ رائحتُها زكيَّةً وطَعْمُها لذيذًا، ثُمَّ جلَسْنا معَ جَدَّتي، وحكَتْ لنا قِصَصًا عن طُفولتِها، وتناوَلْنا طعامًا لذيذًا جهَّزَتْه بنَفْسِها، شعَرْتُ بالراحةِ والسعادةِ، وأنا في هذا المكانِ المليءِ بالحَنانِ والحُبِّ،'],'The story, step by step: a hug from Grandma, the fields, the fruit, her stories, the food.','ar-ar10Wc','en-ar10Wc'],
 ['close',['كانَتْ زيارةُ جَدَّتي يومًا لا يُنسَى، وأتمنَّى أنْ أُكرِّرَها قريبًا.','آدم','٢٠٢٥/١١/٢٠م'],'The last line: a day he will never forget. Then his name and the date.','ar-ar10Wd','en-ar10Wd']
]
const day=L=>L.full(village)+L.piece('fog',fog,[280,0,560,300],{shown:false})+L.piece('kid',one(boy),[120,78,180,212])
const mailman=L=>L.full(street)+L.piece('post',post,[110,72,186,219])+L.piece('env',env,[210,150,84,58])

lesson({id:'ar10',order:110,subject:'ar',title:'A day you can keep',label:'كِتَابَةُ الْيَوْمِيَّاتِ',page:'ar18',practicePages:["ar18","ar19","ar20","ar23","ar31"],steps:5,
 cover:()=>box('0 0 560 300',village.replace('<svg ','<svg width="560" height="300" ')+boy(120,178,1.05)),
 asks:{guess:'Is one line enough?',missing:'What the page needs',last:'A good last line',fresh:'What is missing',felt:'The words that say how he felt'},names:{felt:'I felt …',play:'I played …',sat:'We sat …',yes:'Yes',no:'No',feel:'The feeling',where:'The place',when:'The day',story:'The story',name:'The name'},
 listen:'“When, where, what happened, how it felt, and my name.”',
 screens:{
  async guess(L){
   L.screen(1,day(L),L.ar('كان يومًا مختلفًا'));L.show('fog',1);L.one('#kid').style.zIndex=3
   await L.choose('guess',L.buttons({yes:'Yes, that is enough',no:'No, too little'}),'no',{ask:[['ar-ar10Open',{lead:300,tail:300,say:'Listen.'}],'en-ar10Guess'],free:true})
   L.next('Help Adam '+icon('next',19),()=>L.to('build'))
  },
  // Every tap adds a part, and the day comes back.
  async build(L){
   L.screen(2,'',paper(rows))
   const add=i=>{
    const [list,key,ar,say]=steps[i]
    L.run(async()=>{
     L.next()
     await L.play(key,{tail:300,before:()=>list.forEach(k=>row(k,false)),cues:list.map((k,j)=>[300+j*1400,()=>row(k)])})
     list.forEach(k=>row(k));await L.play(ar,{say,tail:300})
     L.next(...(i<2?[['Add the story','Add how it felt'][i],()=>add(i+1)]:['See the whole page '+icon('next',19),()=>L.to('whole')]))
    })
   }
   L.say('Now Adam writes it so that he can keep it.');L.next('Add when and where',()=>add(0))
  },
  // The book's own page, one part at a time, then all of it.
  async whole(L){
   L.screen(3,'','<div class="wlPage"></div>')
   const page=()=>L.one('.wlPage')
   const part=i=>L.run(async()=>{
    L.next();page().innerHTML=pagePart(whole[i]);page().scrollIntoView({block:'start'})
    await L.play(whole[i][4],{tail:300})
    L.next(i<3?['The first lines','The story','The last line'][i]:'Find a feeling',()=>i<3?part(i+1):find())   // He may go on before the reading ends.
    await L.play(whole[i][3],{say:'Listen, and follow with your finger.'})
   })
   const find=async()=>{
    L.next();page().innerHTML=pagePart(whole[2])
    await L.choose('felt',L.buttons({felt:'<span lang="ar">شعَرْتُ بالراحةِ والسعادةِ</span>',play:'<span lang="ar">لَعِبْتُ في الحقولِ</span>',sat:'<span lang="ar">جلَسْنا معَ جَدَّتي</span>'},'one'),'felt',{ask:'en-ar10Felt',wrong:'en-ar10FeltNo'})
    page().innerHTML=whole.map(pagePart).join('');await L.play('en-ar10FeltYes')
    L.next('Use it '+icon('next',19),()=>L.to('use'))
   }
   part(0)
  },
  async use(L){
   L.screen(4,mailman(L),paper({when:mail.when,where:mail.where,story:mail.story},['when','story']))
   await L.choose('missing',L.buttons({where:'Where was he?',when:'Which day was it?',story:'What did he do?'},'one'),'where',{ask:'en-ar10Miss',wrong:'en-ar10MissNo'})
   L.one('[data-row=where]').classList.remove('ask');row('where');await L.play('en-ar10MissYes')
   L.lines(paper({story:mail.story,feel:mail.feel},['story']));L.one('[data-row=feel]').classList.add('ask')
   await L.choose('last',L.buttons({feel:`<span lang="ar">${mail.feel[0]}</span><small>${mail.feel[1]}</small>`,where:`<span lang="ar">${mail.where[0]}</span><small>${mail.where[1]}</small>`},'one'),'feel',{ask:'en-ar10End',wrong:'en-ar10EndNo'})
   L.one('[data-row=feel]').classList.remove('ask');row('feel')
   await L.play('en-ar10Done',{before:()=>L.put('env',330),move:()=>L.still()?[]:[L.slide('env',210,330,0,1200)]})
   L.next(L.data.run.wrong?'One more '+icon('next',19):'Plan your own '+icon('next',19),()=>L.to(L.data.run.wrong?'fresh':'plan'))
  },
  async fresh(L){
   L.screen(4,'',paper(rows,Object.keys(rows).filter(k=>k!=='when')));L.one('[data-row=when]').classList.add('ask')
   await L.choose('fresh',L.buttons({when:'When it happened',name:'Who wrote it'}),'when',{ask:'en-ar10Fresh',wrong:'en-ar10FreshNo'})
   L.one('[data-row=when]').classList.remove('ask');row('when');await L.play('en-ar10FreshYes')
   L.next('Plan your own '+icon('next',19),()=>L.to('plan'))
  },
  // From the example to his own words: a small plan, and the joining words of book page 111.
  async plan(L){
   L.screen(5,'',planCard)
   const say=()=>L.run(async()=>{
    L.next();const rows=L.all('.plRow'),joins=L.one('.plJoin');rows.forEach(r=>r.classList.remove('on'));joins.classList.remove('on')
    await L.play('en-ar10Plan',{tail:300,cues:plan.map(([w],i)=>[L.said('en-ar10Plan',w),()=>rows[i].classList.add('on')])})
    rows.forEach(r=>r.classList.add('on'));joins.classList.add('on')
    // Keep the Arabic linking words visible (audio pronunciation is not yet verified).
    await L.play('en-ar09Join',{tail:200});await L.wait(2500)
    await L.play('en-ar09Tick')
    L.next('Practice in Message Workshop '+icon('next',19),()=>L.finish(),'Hear the plan again',say)
   })
   say()
  }
 },
 games:[{game:'mine',items:["message-diary-book", "message-diary-plan"],label:"Message Workshop · Diaries"}],
 school:[
  {page:18,lines:['اكتب يوميات ساعي البريد في توصيل الرسالة إلى أصحابها في حدود ٧٠ كلمة مراعيًا عناصر كتابة اليوميات …'],mean:'en-ar10Means',intro:'en-ar10Strips',
   strips:[['الأحد، الثامنة صباحًا، مكتب البريد.','when and where','ar-ar10Sa'],['بدأت يومي سعيدًا.','the first line','ar-ar10Sb'],['سلمت الرسالة إلى صاحبها.','the story: add more of your own','ar-ar10Sc'],['عدت إلى المكتب وأنا فخور بعملي.','the last line: how it felt, then a name','ar-ar10Sd']],
   ticks:['When and where','What came first','What came next','How I felt','My name and the date'],
   names:['When and where','First line','Story','Last line and name'],source:'The parts: your Arabic book, page 65. There is no printed answer. These lines are one example. Your own are better.'}
 ],
 later:{page:23,lines:['… اختر يومًا مميَّزًا في حياتك واكتب أحداث هذا اليوم في حدود ٥٠ كلمة …'],mean:'en-ar10Later',
  strips:[['الزمان والمكان','when and where','ar-ar10P1'],['الموضوع','the story','ar-ar10P2'],['الجملة الختامية والتوقيع','the last line and your name','ar-ar10P4']],names:['First','Next','Last'],source:'The parts: your Arabic book, page 65.'}
})
