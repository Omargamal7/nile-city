// When, where, first line, story, last line, name. Book pages 65, 80 and 126. School questions: sheet pages 18 and 23.
const rows={
 when:['يوم الجمعة الماضي','last Friday','start'],
 where:['في القرية','in the village','start'],
 open:['كان يومًا مختلفًا','it was a different day','start'],
 story:['لعبت في الحقول مع أولاد عمي','I played in the fields with my cousins','mid'],
 feel:['كانت زيارة جدتي يومًا لا يُنسى','visiting my grandmother was a day I will never forget','last'],
 name:['آدم','Adam','last']
}
const steps=[[['when','where'],'en-ar10When','ar-ar10P1','<span lang="ar">الزمان والمكان</span><br>when and where'],[['open','story'],'en-ar10Story','ar-ar10P2','<span lang="ar">الموضوع</span><br>the story'],[['feel','name'],'en-ar10Feel','ar-ar10P3','<span lang="ar">الجملة الختامية</span><br>the last line']]
const mail={when:['الأحد، الثامنة صباحًا','Sunday, eight in the morning','start'],where:['مكتب البريد','the post office','start'],story:['سلمت الرسالة إلى صاحبها','I gave the letter to its owner','mid'],feel:['عدت وأنا فخور بعملي','I came back proud of my work','last']}
const day=L=>L.full(village)+L.piece('fog',fog,[280,0,560,300],{shown:false})+L.piece('kid',one(boy),[120,78,180,212])
const mailman=L=>L.full(street)+L.piece('post',post,[110,72,186,219])+L.piece('env',env,[210,150,84,58])

lesson({id:'ar10',order:110,subject:'ar',title:'A day you can keep',label:'كِتَابَةُ الْيَوْمِيَّاتِ',page:'ar18',
 cover:()=>box('0 0 560 300',village.replace('<svg ','<svg width="560" height="300" ')+boy(120,178,1.05)),
 asks:{guess:'Is one line enough?',missing:'What the page needs',last:'A good last line',fresh:'What is missing'},names:{yes:'Yes',no:'No',feel:'The feeling',where:'The place',when:'The day',story:'The story',name:'The name'},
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
     L.next(...(i<2?[['Add the story','Add how it felt'][i],()=>add(i+1)]:['Use it '+icon('next',19),()=>L.to('use')]))
    })
   }
   L.say('Now Adam writes it so that he can keep it.');L.next('Add when and where',()=>add(0))
  },
  async use(L){
   L.screen(3,mailman(L),paper({when:mail.when,where:mail.where,story:mail.story},['when','story']));L.one('[data-row=where]').classList.add('ask')
   await L.choose('missing',L.buttons({where:'Where?',when:'When?'}),'where',{ask:'en-ar10Miss',wrong:'en-ar10MissNo'})
   L.one('[data-row=where]').classList.remove('ask');row('where');await L.play('en-ar10MissYes')
   L.lines(paper({story:mail.story,feel:mail.feel},['story']));L.one('[data-row=feel]').classList.add('ask')
   await L.choose('last',L.buttons({feel:`<span lang="ar">${mail.feel[0]}</span><small>${mail.feel[1]}</small>`,where:`<span lang="ar">${mail.where[0]}</span><small>${mail.where[1]}</small>`},'one'),'feel',{ask:'en-ar10End',wrong:'en-ar10EndNo'})
   L.one('[data-row=feel]').classList.remove('ask');row('feel')
   await L.play('en-ar10Done',{before:()=>L.put('env',330),move:()=>L.still()?[]:[L.slide('env',210,330,0,1200)]})
   L.next(L.data.run.wrong?'One more '+icon('next',19):'The school question '+icon('next',19),()=>L.data.run.wrong?L.to('fresh'):L.finish())
  },
  async fresh(L){
   L.screen(3,'',paper(rows,Object.keys(rows).filter(k=>k!=='when')));L.one('[data-row=when]').classList.add('ask')
   await L.choose('fresh',L.buttons({when:'When it happened',name:'Who wrote it'}),'when',{ask:'en-ar10Fresh',wrong:'en-ar10FreshNo'})
   L.one('[data-row=when]').classList.remove('ask');row('when');await L.play('en-ar10FreshYes')
   L.next('The school question '+icon('next',19),()=>L.finish())
  }
 },
 school:[
  {page:18,lines:['اكتب يوميات ساعي البريد في توصيل الرسالة إلى أصحابها في حدود ٧٠ كلمة مراعيًا عناصر كتابة اليوميات …'],mean:'en-ar10Means',intro:'en-ar10Strips',
   strips:[['الأحد، الثامنة صباحًا، مكتب البريد.','when and where','ar-ar10Sa'],['بدأت يومي سعيدًا.','the first line','ar-ar10Sb'],['سلمت الرسالة إلى صاحبها.','the story: add more of your own','ar-ar10Sc'],['عدت إلى المكتب وأنا فخور بعملي.','the last line: how it felt, then a name','ar-ar10Sd']],
   names:['When and where','First line','Story','Last line and name'],source:'The parts: your Arabic book, page 65. There is no printed answer. These lines are one example. Your own are better.'}
 ],
 later:{page:23,lines:['… اختر يومًا مميَّزًا في حياتك واكتب أحداث هذا اليوم في حدود ٥٠ كلمة …'],mean:'en-ar10Later',
  strips:[['الزمان والمكان','when and where','ar-ar10P1'],['الموضوع','the story','ar-ar10P2'],['الجملة الختامية والتوقيع','the last line and your name','ar-ar10P4']],names:['First','Next','Last'],source:'The parts: your Arabic book, page 65.'}
})
