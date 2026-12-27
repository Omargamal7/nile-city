// Look at the letter before the hamza. Book pages 63, 78 and 109. School questions: sheet pages 16 and 17.
const words={
 part:['جُزْء','a part','زْ','#fff','ar-ar08Part','en-ar08Rest'],
 sky:['سَمَاء','sky','ا','#fff','ar-ar08Sky','en-ar08Long'],
 began:['بَدَأَ','it began','دَ','#fff','ar-ar08Began','en-ar08Up']
}
const tiles=L=>L.full(floor)+Object.entries(words).map(([k,w])=>L.piece('t'+k,tile(w[2],w[3]),[390,66,166,166],{shown:false})).join('')+L.piece('post',post,[210,72,56,160],{shown:false})+L.piece('hamza',hamza,[210,122,130,121],{shown:false})
const seat=(L,k)=>{const up=k==='began';for(const x in words)L.show('t'+x,+(x===k));L.show('post',+up);L.show('hamza',1);L.one('#hamza').style.transform=up?'translateY(-96%)':''}
const three=set=>Object.fromEntries(Object.entries(set).map(([k,t])=>[k,`<span lang="ar">${t}</span>`]))
const gap=(ar,en)=>`<div class="pkLine ruText" lang="ar" dir="rtl">${ar}</div><p class="pkEn on">${en}</p>`

lesson({id:'ar08',order:108,subject:'ar',title:'Where does the hamza sit?',label:'الْهَمْزَةُ الْمُتَطَرِّفَةُ عَلَى السَّطْرِ',page:'ar16',practicePages:["ar16","ar17"],
 cover:()=>box('0 0 560 300',floor.replace('<svg ','<svg width="560" height="300" ')+g(300,66,tile('زْ','#fff').replace('<svg ','<svg width="166" height="166" '))+g(140,112,hamza.replace('<svg ','<svg width="130" height="121" '))),
 asks:{guess:'Where the hamza sits',start:'How to write “start”',began:'Where the hamza of “it began” sits',clever:'How to write “cleverness”',fresh:'How to write “full”'},names:{line:'On the line',letter:'On a letter',waw:'on waw',alif:'on alif',ya:'on yaa'},
 listen:'“The letter before it has no vowel, so the hamza stays down on the line.”',
 screens:{
  async guess(L){
   L.screen(1,tiles(L),big('جُزْ<span style="color:var(--butter)">ـ؟</span>'.replace('ـ',''),'a part'))
   L.show('tpart',1)
   await L.choose('guess',L.buttons({line:'Down on the line',letter:'Up on a letter'}),'line',{ask:[['ar-ar08Part',{lead:300,tail:300,say:'Listen.'}],'en-ar08Guess'],free:true})
   L.next('Let me see '+icon('next',19),()=>L.to('move'))
  },
  // He picks a word. The letter before the hamza decides: the hamza stays down, or an alif comes up under it.
  async move(L){
   L.screen(2,tiles(L),big('…',''))
   const b=L.buttons(Object.fromEntries(Object.entries(words).map(([k,w])=>[k,`<span lang="ar">${w[0]}</span><small>${w[1]}</small>`])),'three'),seen=new Set(),keys=Object.keys(words)
   const path=()=>{const left=keys.filter(k=>!seen.has(k));lessonPath.splice(0,9,...(left.length?[{right:b[left[0]],wrong:[]}]:[]))};path()
   L.run(()=>L.play('en-ar08Pick'))
   for(const k of keys)b[k].onclick=()=>{
    seen.add(k);path();for(const x of keys)b[x].classList.toggle('pkMine',x===k)
    const w=words[k],up=k==='began',last=seen.size===3
    L.run(async()=>{
     await L.play(w[4],{lead:400,say:'',tail:300,before:()=>{seat(L,k);L.lines(big(w[0],w[1]))},move:()=>L.still()?[]:[[L.one('#hamza'),[{transform:'translateY(-150%)'},{transform:up?'translateY(-96%)':'none'}],0,900],...(up?[[L.one('#post'),[{transform:'translateY(100%)',opacity:0},{transform:'none',opacity:1}],0,800]]:[])]})
     await L.play(w[5]);if(last)L.next('Use it '+icon('next',19),()=>L.to('use'))
    })
   }
  },
  async use(L){
   L.screen(3,L.full(pitch),gap('انْتَظَرْنَا كَثِيرًا قَبْلَ ............ الْمُبَارَاةِ.','We waited a long time before the start of the match.'))
   await L.choose('start',L.buttons(three({waw:'بَدْؤِ',line:'بَدْءِ',alif:'بَدْأِ'}),'three'),'line',{ask:[['ar-ar08Match',{lead:300,tail:300,say:''}],'en-ar08Start'],wrong:'en-ar08Look'})
   await L.play('en-ar08Yes1')
   // The same letters, but now the letter before the hamza has a short a. Here “on the line” is the wrong answer.
   const began=on=>{L.show('tbegan',1);L.show('hamza',+on);L.show('post',+on);L.one('#hamza').style.transform=on?'translateY(-96%)':''}
   L.screen(3,tiles(L),big('بَدَ<span style="color:var(--butter)">؟</span>','it began'));began(false)
   await L.choose('began',L.buttons({line:'Down on the line',letter:'Up on an alif'}),'letter',{ask:[['ar-ar08Began',{lead:300,tail:300,say:'Listen.'}],'en-ar08Began2'],wrong:'en-ar08Short'})
   L.lines(big('بَدَأَ','it began'));began(true);await L.play('en-ar08Up')
   L.screen(3,L.full(idea),gap('فِكْرَةُ الْجُنْدِيِّ أَحْمَدَ إِدْرِيسَ تَدُلُّ عَلَى ............','The soldier’s idea shows how clever he is.'))
   await L.choose('clever',L.buttons(three({ya:'الذَّكَائِ',alif:'الذَّكَاأِ',line:'الذَّكَاءِ'}),'three'),'line',{ask:[['ar-ar08Clever',{lead:300,tail:300,say:''}],'en-ar08Clever2'],wrong:'en-ar08LongNo'})
   await L.play('en-ar08Done')
   L.next(L.data.run.wrong?'One more '+icon('next',19):'The school question '+icon('next',19),()=>L.data.run.wrong?L.to('fresh'):L.finish())
  },
  async fresh(L){
   L.screen(3,L.full(cup),gap('الْكُوبُ ............ بِالْمَاءِ.','The cup is full of water.'))
   await L.choose('fresh',L.buttons(three({ya:'مَمْلُوئٌ',line:'مَمْلُوءٌ',waw:'مَمْلُوؤٌ'}),'three'),'line',{ask:[['ar-ar08Cup',{lead:300,tail:300,say:''}],'en-ar08Fresh'],wrong:'en-ar08LongNo'})
   await L.play('en-ar08Done')
   L.next('The school question '+icon('next',19),()=>L.finish())
  }
 },
 games:[{game:'spot-the-foul',items:['g3-t2-01','g3-t2-02','g3-t2-03','g3-t2-04','g3-t2-05','g3-t2-09','g3-t3-07'],label:'الهمزة المتطرفة'}],
 school:[
  {page:16,lines:['… وهي جزء من أجزاء مظاهر التواصل البشري …','٤ كلمة بها همزة متطرِّفة، ووضِّح سبب كتابتها على السطر:'],mean:'en-ar08Means',intro:'en-ar08Strips',
   strips:[['جُزْء','a part','ar-ar08Part'],['لأنها سبقها حرف ساكن','because a letter with no vowel comes before it','ar-ar08Why']],names:['The word','Why'],source:'The rule and its words: your Arabic book, page 63. This sheet has no printed answers. The word أجزاء fits too.'}
 ],
 later:{lines:['كانَ ضَوْءُ المِصباحِ خَافتًا.','أُبيِّنُ سببَ كتابةِ الهمزةِ على السَّطرِ'],mean:'en-ar08Later',strips:[['لأنها سبقها حرف ساكن','because a letter with no vowel comes before it','ar-ar08Why']],names:['Why'],source:'An exercise from your Arabic book, page 78.'}
})
