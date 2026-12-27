// Start, middle, end. Book pages 19, 34 and 111. School questions: sheet pages 7, 31 and 32.
const rows={
 to:['السيد الفاضل/ مدير المدرسة','Dear Sir, the headteacher','start'],
 hello:['تحية طيبة، وبعد','a polite hello','start'],
 want:['أرسل إليكم هذه الرسالة لطلب …','what you want','start'],
 why:['أنتم تعلمون أن …','why it matters','mid'],
 idea:['لذلك أقترح أن …','your idea','mid'],
 ask:['لذا أرجو الموافقة على طلبي','please say yes','last'],
 thanks:['ولكم جزيل الشكر والاحترام','thank you','last'],
 name:['أمجد محمد · الصف الخامس<br>٢٠٢٥/١٠/٢٨م','name, class and date','last']
}
const parts={start:['المقدمة','the start',['to','hello','want'],'en-ar09Start'],mid:['الموضوع','the middle',['why','idea'],'en-ar09Mid'],last:['الخاتمة','the end',['ask','thanks','name'],'en-ar09Last']}
// The whole letter of the book, page 19, word for word.
const whole=[
 ['start',['السيد الفاضل/ مُدِير المَدْرَسة','تحيَّةً طيِّبةً، وبعدُ..','فإنِّي أُرسِلُ إليكم هذه الرسالةَ؛ لطَلَبِ المُوافَقةِ على إقامةِ مسرحيَّةٍ تحكِي قِصَّةَ نَهْرِ النِّيلِ عَبْرَ العُصُورِ.'],'Dear Sir. He asks for a play about the story of the Nile.','ar-ar09Wa','en-ar09Wa'],
 ['mid',['أنتم تعلَمونَ أنَّ نَهْرَ النِّيلِ هو سِرُّ الحياةِ لنا جميعًا؛ لأننا منه نشرَبُ، ومنه يروِي الفلَّاحونَ الأرضَ التي نأكُلُ منها، ومنه نصِيدُ السَّمَكَ؛ فهو كَنْزٌ غالٍ بينَ أيدِينا؛ ينبغِي أنْ نُحافِظَ عليه؛','لذلك أقترِحُ أنْ نُقِيمَ نشاطًا مسرحيًّا، يُقدِّمُ فيه التلاميذُ مسرحيَّةً تحكِي تاريخَ نَهْرِ النِّيلِ عَبْرَ العُصُورِ؛ كَيْ نتعلَّمَ أهميتَه وكيفيةَ حِمايتِه.'],'Why: we drink from the Nile, farmers water the land, we catch fish. His idea: the pupils act a play.','ar-ar09Wb','en-ar09Wb'],
 ['last',['إنَّ أهمِّيةَ نَهْرِ النيلِ بالنسبةِ لنا تتطلَّبُ الاهتمامَ ونَشْرَ الوَعْيِ للحِفاظِ عليه؛ لذا أرجُو المُوافَقةَ على طَلَبِي.','ولكم جزيلُ الشُّكْرِ والاحترامِ','أمجد محمد','الصف الخامس ١/٥','٢٠٢٥/١٠/٢٨م'],'Please say yes, thank you. His name, his class and the date.','ar-ar09Wc','en-ar09Wc']
]
const stage=L=>L.full(office)+L.piece('kid',one(boy),[96,74,180,212])+L.piece('head',one(teacher,0),[424,38,152,179])+L.piece('desk',desk,[280,0,560,300])+L.piece('env',env,[214,140,104,72])+L.piece('smile',smile,[330,16,92,82],{shown:false})+L.piece('huh',huh,[330,16,92,82],{shown:false})
const face=(L,k)=>{L.show('smile',+(k==='smile'));L.show('huh',+(k==='huh'))}

lesson({id:'ar09',order:109,subject:'ar',title:'A letter that gets a yes',label:'الرِّسَالَةُ الرَّسْمِيَّةُ',page:'ar7',practicePages:["ar7","ar8","ar14","ar31","ar32"],steps:5,
 cover:()=>box('0 0 560 300',office.replace('<svg ','<svg width="560" height="300" ')+boy(96,170,1.05)+teacher(430,124,.9,0)+p('M316 176H524V262H316Z','#b5764a',4)+p('M300 168H540V190H300Z','#a9683f',4)+g(210,120,p('M6 6H104V70H6Z','#fffdf4',4)+p('M6 6 55 44 104 6','none',4))),
 asks:{guess:'A better way to begin',first:'What comes first',where:'Where the reason goes',fresh:'What is missing',idea:'The words that open his idea'},names:{know:'You know that …',please:'Please say yes',hey:'Hey!',sir:'Dear Sir',hello:'The hello',thanks:'The thank you',start:'The start',mid:'The middle',last:'The end',name:'The name'},
 listen:'“Start: who it is for, a polite hello, what I want. Middle: why. End: please, thank you, my name.”',
 screens:{
  async guess(L){
   L.screen(1,stage(L))
   await L.choose('guess',L.buttons({hey:'“Hey! We want a trip!”',sir:'“Dear Sir, …”'}),'sir',{ask:'en-ar09Guess',free:true})
   L.next('Write the letter '+icon('next',19),()=>L.to('build'))
  },
  // Three taps fill the paper: start, middle, end.
  async build(L){
   L.screen(2,'',paper(rows))
   const keys=Object.keys(parts),add=i=>{
    const [ar,en,list,key]=parts[keys[i]]
    L.run(async()=>{
     L.next()
     await L.play(key,{tail:300,before:()=>list.forEach(k=>row(k,false)),cues:list.map((k,j)=>[300+j*1300,()=>row(k)])})
     list.forEach(k=>row(k))
     await L.play(['ar-ar09P1','ar-ar09P2','ar-ar09P3'][i],{say:`<span lang="ar">${ar}</span><br>${en}`,tail:300})
     L.next(...(i<2?[['Add the middle','Add the end'][i],()=>add(i+1)]:['See a whole letter '+icon('next',19),()=>L.to('whole')]))
    })
   }
   L.say('A letter has three parts.');L.next('Add the start',()=>add(0))
  },
  // The book's own letter, one part at a time, then all of it.
  async whole(L){
   L.screen(3,'','<div class="wlPage"></div>')
   const page=()=>L.one('.wlPage')
   const part=i=>L.run(async()=>{
    L.next();page().innerHTML=letterPart(whole[i]);page().scrollIntoView({block:'start'})
    await L.play(whole[i][4],{tail:300})
    L.next(i<2?['Next: the middle','Next: the end'][i]:'Find his idea',()=>i<2?part(i+1):find())   // He may go on before the reading ends.
    await L.play(whole[i][3],{say:'Listen, and follow with your finger.'})
   })
   const find=async()=>{
    L.next();page().innerHTML=letterPart(whole[1])
    await L.choose('idea',L.buttons({idea:'<span lang="ar">لذلك أقترِحُ أنْ …</span>',know:'<span lang="ar">أنتم تعلَمونَ أنَّ …</span>',please:'<span lang="ar">لذا أرجُو المُوافَقةَ …</span>'},'one'),'idea',{ask:'en-ar09Idea',wrong:'en-ar09IdeaNo'})
    page().innerHTML=whole.map(letterPart).join('');await L.play('en-ar09IdeaYes')
    L.next('Send it '+icon('next',19),()=>L.to('use'))
   }
   part(0)
  },
  async use(L){
   L.screen(4,stage(L))
   const arb=k=>`<span lang="ar">${rows[k][0]}</span><small>${rows[k][1]}</small>`
   await L.choose('first',L.buttons({hello:arb('hello'),to:arb('to'),thanks:arb('thanks')},'one'),'to',{ask:'en-ar09First',wrong:'en-ar09FirstNo',oops:()=>face(L,'huh')})
   await L.play('en-ar09FirstYes',{before:()=>face(L)})
   await L.choose('where',L.buttons({start:'The start',mid:'The middle',last:'The end'},'three'),'mid',{ask:'en-ar09Where',wrong:'en-ar09WhereNo',oops:()=>face(L,'huh')})
   await L.play('en-ar09Done',{before:()=>{face(L);L.put('env',330)},move:()=>L.still()?[]:[L.slide('env',214,330,0,1200)],cues:[[1300,()=>face(L,'smile')]]})
   L.next(L.data.run.wrong?'One more '+icon('next',19):'Plan your own '+icon('next',19),()=>L.to(L.data.run.wrong?'fresh':'plan'))
  },
  async fresh(L){
   L.screen(4,'',paper(rows,Object.keys(rows).filter(k=>k!=='name')));L.one('[data-row=name]').classList.add('ask')
   await L.choose('fresh',L.buttons({name:'Your name and class',hello:'A polite hello'}),'name',{ask:'en-ar09Fresh',wrong:'en-ar09FreshNo'})
   row('name');await L.play('en-ar09FreshYes')
   L.next('Plan your own '+icon('next',19),()=>L.to('plan'))
  },
  // From the example to his own words: a small plan, and the joining words of book page 111.
  async plan(L){
   L.screen(5,'',planCard)
   const say=()=>L.run(async()=>{
    L.next();const rows=L.all('.plRow'),joins=L.one('.plJoin');rows.forEach(r=>r.classList.remove('on'));joins.classList.remove('on')
    await L.play('en-ar09Plan',{tail:300,cues:plan.map(([w],i)=>[L.said('en-ar09Plan',w),()=>rows[i].classList.add('on')])})
    rows.forEach(r=>r.classList.add('on'));joins.classList.add('on')
    // Keep the Arabic linking words visible (audio pronunciation is not yet verified).
    await L.play('en-ar09Join',{tail:200});await L.wait(2500)
    await L.play('en-ar09Tick')
    L.next('Practice in Message Workshop '+icon('next',19),()=>L.finish(),'Hear the plan again',say)
   })
   say()
  }
 },
 games:[{game:'mine',items:["message-letter-book", "message-letter-plan"],label:"Message Workshop · Letters"}],
 school:[
  {page:7,lines:['اكتب رسالة رسمية توجِّهها إلى مدير المدرسة تطلُب منه إقامة رحلة مدرسية لزيارة منطقة السد العالي.'],mean:'en-ar09Means',intro:'en-ar09Strips',
   strips:[['السيد الفاضل/ مدير المدرسة، تحية طيبة، وبعد','who it is for, and a polite hello','ar-ar09Sa'],['أرسل إليكم هذه الرسالة لطلب إقامة رحلة مدرسية لزيارة منطقة السد العالي','what you want','ar-ar09Sb'],['أنتم تعلمون أن …','why it matters: finish it yourself','ar-ar09Sc'],['لذا أرجو الموافقة على طلبي، ولكم جزيل الشكر والاحترام','please, thank you, then your name and class','ar-ar09Sd']],
   ticks:['Who it is for','What I want','Why','My idea','Please, thank you, my name and the date'],
   names:['Start: who','Start: what you want','Middle: why','End'],source:'The parts and the polite words: the letter in your Arabic book, page 19. There is no printed answer. Your own reason is the best one.'}
 ],
 later:{page:31,lines:['اكتب رسالة رسمية توجِّهها إلى المشرِف الطلابي، تشرح له مشكلة تواجه الطلاب بالفِناء المدرسي …'],mean:'en-ar09Later',
  strips:[['السيد الفاضل …','who it is for, and a polite hello','ar-ar09La'],['فأنتم تعلمون أنَّ …','the problem, and your idea','ar-ar09Lb'],['لذا أرجو الموافقة على طلبي','please, then your name and class','ar-ar09Lc']],names:['Start','Middle','End'],source:'The sheet gives you these openings itself, on page 32.'}
})
