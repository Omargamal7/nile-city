// The line that slides down. Book page 61. School question: sheet page 16, group B, second question, number 3.
const drew=[['رَسَمَتِ','drew','act'],['الْبِنْتُ','the girl','did'],['اللَّوْحَ|ات','the paintings','got ends']]
const watered=[['سَقَى','watered','act'],['الْفَلَّاحُ','the farmer','did'],['الْأَرْ|ض','the land','got']]
const waters=[['يَسْقِي','waters','act'],['الْفَلَّاحُ','the farmer','did'],['النَّبَات|َات','the plants','got ends']]
const read=[['تَقْرَأُ','read','act'],['الْفَتَيَاتُ','the girls','did'],['الْمَجَلَّ|ات','the magazines','got']]
// The same plural, but now they do it. The sentence of the school's October worksheet, as in ar01.
const news=[['تَقْرَأُ','read','act'],['الْأَخْبَارَ','the news','got'],['الْمُذِيعَا|تُ','the presenters','did ends']]
const LOW={dx:-.62}
const all=()=>[0,1,2].forEach(i=>light(i))
// The line lands on top, finds no hold on this ending, and slides under the word.
const slip=m=>[m,[{transform:'translate(0,-2.4em) scale(2.4)',opacity:0},{transform:'translate(0,-2.1em) scale(2.4)',opacity:1,offset:.15},{transform:'translate(0,-1.1em) scale(1.8)',opacity:1,offset:.4},{transform:'translate(0,-1.1em) scale(1.8)',opacity:1,offset:.6},{transform:'translate(-.75em,-.6em) scale(2)',opacity:1,offset:.8},{transform:'none',opacity:1}],700,3000]
const fall=m=>[m,[{transform:'none',opacity:1},{transform:'none',opacity:1,offset:.3},{transform:'translate(-1.2em,2.6em) rotate(-70deg)',opacity:0}],0,1300]
const girlStage=L=>L.full(room('#e9f2ff','#d9b98c'))+L.piece('girl',box('0 0 170 200',girl(80,96,1.05)),[96,74,180,212])+L.piece('art',paintings,[370,20,336,194])
const farm=L=>L.full(field)+L.piece('plants',plants,[390,164,300,110])+L.piece('farmer',box('0 0 170 200',farmer(80,96,1.05)),[96,74,180,212])+L.piece('can',can,[194,122,100,80])

lesson({id:'ar02',order:102,subject:'ar',title:'The line that slides down',label:'جَمْعُ الْمُؤَنَّثِ السَّالِمِ',page:'ar16',practicePages:["ar15","ar16","ar17"],steps:4,
 cover:()=>box('0 0 560 300',`<rect width="560" height="300" fill="#e9f2ff" stroke="none"/><rect y="238" width="560" height="62" fill="#d9b98c" stroke="none"/>`+girl(110,166,1.05)+`<g transform="translate(206 22)">${paintings.replace('<svg ','<svg width="330" height="190" ')}</g>`),
 asks:{guess:'What the line will do',plants:'The plants',land:'The land',fresh:'The magazines'},names:{top:'On top',low:'Below',stay:'It stays on top',slide:'It slides down'},
 listen:'“This plural was made by adding two letters, so the line goes below.” And: “They did it, so they get the small curl on top.”',
 screens:{
  async guess(L){
   L.screen(1,girlStage(L),line(drew.map(([a,e,j])=>[a,e,j.split(' ')[0]])));all()
   await L.choose('guess',L.buttons({stay:'It stays on top',slide:'It slides down'}),'slide',{ask:[['ar-ar02Draw',{lead:300,tail:300,say:''}],'en-ar02Guess'],free:true})
   L.next('Let me see '+icon('next',19),()=>L.to('slide'))
  },
  async slide(L){
   L.screen(2,girlStage(L),line(drew));all()
   const show=(again)=>L.run(async()=>{
    let m
    await L.play('en-ar02Slide',{before:()=>{m=mark(2,'low',{...LOW,shown:false})},move:()=>L.still()?[]:[slip(m)],cues:[[L.still()?900:3000,()=>{m.style.opacity=1}]]})
    await L.play('ar-ar02Draw',{lead:200,tail:300,say:''})
    again()
   })
   const more=()=>{
    L.screen(2,farm(L),line(waters));all()
    L.run(async()=>{
     let m
     await L.play('ar-ar02Plants',{lead:300,tail:200,say:'',before:()=>{m=mark(2,'low',{...LOW,shown:false})}})
     await L.play('en-ar02Rule',{before:()=>{m=mark(2,'low',{...LOW,shown:false})},move:()=>L.still()?[]:[slip(m)],cues:[[L.still()?900:3000,()=>{m.style.opacity=1}]]})
     if(!L.one('.ruName'))L.one('.pkLines').insertAdjacentHTML('beforeend','<div class="ruName"><span lang="ar">جَمْعُ مُؤَنَّثٍ سَالِمٌ</span>a plural with this ending</div>')
     await L.play('ar-ar02Name',{lead:200,tail:300,say:''})
     L.say('<b>Say why the line goes below.</b>')
     L.next('When they do it '+icon('next',19),()=>L.to('doer'))
    })
   }
   const first=()=>show(()=>L.next('Another word '+icon('next',19),more,'Slide it again',()=>{L.next();first()}))
   first()
  },
  // In these sentences, this plural uses kasra as the object and damma as the subject.
  async doer(L){
   L.screen(3,L.full(room('#e8f0ff','#c9b8e8'))+L.piece('news',presenters,[280,52,430,236]),line(news))
   L.run(async()=>{
    L.next()
    await L.play('ar-ar01News',{lead:300,tail:300,say:'',before:all})
    await L.play('en-ar02Doer',{tail:300})
    await L.play('en-ar02Only',{tail:300})
    await L.play('en-ar02Curl',{tail:300})
    L.say('<b>Say who does it. Then say which sign they get.</b>')
    L.next('Use it '+icon('next',19),()=>L.to('use'))
   })
  },
  // The land has no such ending. There the line stays on top, as before.
  async use(L){
   const ask=async(name,words,right,o)=>{
    L.screen(4,farm(L),line(words.map(([a,e,j])=>[a,e,j.split(' ')[0]])));all();const top=words===watered
    if(top)L.show('plants',0)
    const b=L.buttons({top:'On top',low:'Below'})
    await L.choose(name,b,right,{...o,oops:k=>{const m=mark(2,k==='top'?'top':'low',k==='top'?{}:LOW);if(!L.still()){const [el,f,a,z]=fall(m);el.animate(f,{delay:a,duration:z,fill:'forwards'})}else m.style.opacity=.3}})
    mark(2,right==='top'?'top':'low',right==='top'?{}:LOW)
   }
   await ask('plants',waters,'low',{ask:[['ar-ar02Plants',{lead:300,tail:300,say:''}],'en-ar02Plants'],wrong:'en-ar02Look'})
   await L.play('en-ar02Yes')
   await ask('land',watered,'top',{ask:[['ar-ar02Land',{lead:300,tail:300,say:''}],'en-ar02Land'],wrong:'en-ar02Not'})
   await L.play('en-ar02Done')
   L.next(L.data.run.wrong?'One more '+icon('next',19):'The school question '+icon('next',19),()=>L.data.run.wrong?L.to('fresh'):L.finish())
  },
  async fresh(L){
   L.screen(4,L.full(room('#fff0cf','#e8c48f'))+L.piece('girls',readers,[280,60,430,226]),line(read));all()
   await L.choose('fresh',L.buttons({top:'On top',low:'Below'}),'low',{ask:[['ar-ar02Read',{lead:300,tail:300,say:''}],'en-ar02Fresh'],wrong:'en-ar02Look'})
   mark(2,'low',LOW);await L.play('en-ar02Yes')
   L.next('The school question '+icon('next',19),()=>L.finish())
  }
 },
 games:[{game:'plural-crafting',items:['g2-t1-02','g2-t1-03','g2-t1-04','g2-t1-05','g2-t3-06','g2-t3-07'],label:'جمع المؤنث السالم'},
  {game:'penalty-shootout',items:['g1-t2-01','g1-t2-03','g1-t2-04','g1-t2-10','g1-t3-08','g1-t3-09'],label:'جمع المؤنث السالم'},
  {game:'kit',items:['sc-4','kt-4','sg-4','ref-1'],label:'جمع المؤنث السالم'}],
 school:[
  {page:16,lines:['يتحدَّث المثقَّف لغات مختلفة …','استخرج من الفقرة:','٣ جمع مُؤنَّث سالمًا يعرب مفعولًا به منصوبًا بالكسرة:'],mean:'en-ar02Means',intro:'en-ar02Strips',
   strips:[['لغاتٍ','languages','ar-ar02Sa'],['مفعول به منصوب','the one it lands on, with its object ending','ar-ar02Sb'],['وعلامة نصبه الكسرة','its sign is the small line below','ar-ar02Sc'],['لأنه جمع مؤنث سالم','because it is a plural with this ending','ar-ar02Sd']],
   names:['The word','Its job','Its sign','Why'],source:'The rule and its words: your Arabic book, page 61. This sheet has no printed answers.'}
 ],
 later:{lines:['تحكِي الجَدَّةُ ............','(الحكاياتُ – الحكاياتِ)'],mean:'en-ar02Later',strips:[['الحكاياتِ','the stories','ar-ar02Ua'],['لأنه جمع مؤنث سالم','because it is a plural with this ending','ar-ar02Sd']],names:['The right word','Why'],source:'An exercise from your Arabic book, page 61.'}
})
