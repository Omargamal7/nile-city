// When? Where? Book page 122. School questions: sheet pages 26, 28 and 33.
const field=[['يَرْوِي','waters','act'],['الْفَلَّاحُ','the farmer','did'],['الْحَقْلَ','the field','got'],['صَبَاحًا','in the morning','when']]
const stood=[['وَقَفْتُ','I stood','act'],['أَمَامَ','in front of','where'],['مَحَلِّ الزُّهُورِ','the flower shop','-']]
const travel=[['يُسَافِرُ','travel','act'],['السُّيَّاحُ','the tourists','did'],['إِلَى أُسْوَانَ','to Aswan','to'],['شِتَاءً','in winter','when']]
const stop=[['مَحَطَّةُ الْحَافِلَاتِ','the bus stop','is'],['أَمَامَ','in front of','where'],['الْمَيْدَانِ','the square','sq']]
const back=[['يَعُودُ','comes back','act'],['الْأَبُ','the father','did'],['مِنْ عَمَلِهِ','from work','to'],['مَسَاءً','in the evening','when']]
const times={morning:['صَبَاحًا','in the morning','ar-ar06Morning'],evening:['مَسَاءً','in the evening','ar-ar06Evening'],night:['لَيْلًا','at night','ar-ar06Night']}
const places={front:['أَمَامَ','in front of','ar-ar06Front'],inside:['دَاخِلَ','inside','ar-ar06Inside'],above:['فَوْقَ','on top of','ar-ar06Above']}
const label=([ar,en])=>`<span lang="ar">${ar}</span><small>${en}</small>`
const fields=L=>Object.keys(times).map(k=>L.piece('f'+k,fieldAt(k),[280,-3,572,306],{shown:k==='morning'})).join('')+L.piece('farmer',one(farmer),[120,74,180,212])+L.piece('can',can,[218,122,100,80])
const time=(L,k)=>Object.keys(times).forEach(x=>L.show('f'+x,x===k))
const spots={front:[106,1,80],inside:[350,.62,152],above:[350,.5,-9]}
// He walks to the place the word names. Inside, only the upper half shows behind the door step.
const place=(L,k)=>{for(const x in spots)L.show('p'+x,x===k)}
const set=(i,[ar,en])=>{const w=word(i);w.querySelector('b').textContent=ar;w.querySelector('small').textContent=en}

lesson({id:'ar06',order:106,subject:'ar',title:'When? Where?',label:'ظَرْفَا الزَّمَانِ وَالْمَكَانِ',page:'ar26',practicePages:["ar26","ar28","ar29","ar31","ar33"],
 cover:()=>box('0 0 560 300',fieldAt('evening').replace('<svg ','<svg width="560" height="300" ')+farmer(130,170,1.05)+g(196,150,p('M0 0H44V38H0Z','#8a70ef')+p('M44 14 76-8M70-16 84 0','none',7)+p('M4 0Q22-26 40 0','none',5))),
 asks:{guess:'When the farmer waters',when:'The word for when',where:'The word for where',fresh:'The father'},names:{morning:'In the morning',night:'At night',who:'The tourists',to:'To Aswan',stop:'The bus stop',square:'The square',dad:'The father',work:'From work'},
 listen:'“This word tells when. That word tells where. Both get the line on top.”',
 screens:{
  async guess(L){
   L.screen(1,L.piece('grey',box('0 0 560 300','<rect width="560" height="300" fill="#c9d3df" stroke="none"/><path d="M0 178Q140 166 280 178T560 176V300H0Z" fill="#9fb8ab" stroke="none"/><text x="400" y="130" text-anchor="middle" stroke="none" fill="#152b50" font-family="Fredoka,system-ui,sans-serif" font-weight="600" font-size="90">?</text>'),[280,-3,572,306])+L.piece('farmer',one(farmer),[120,74,180,212])+L.piece('can',can,[218,122,100,80]),line(field,{en:false}))
   await L.choose('guess',L.buttons({morning:'In the morning',night:'At night'}),'morning',{ask:[['ar-ar06Field',{lead:300,tail:300,say:'Listen.'}],'en-ar06Guess'],free:true})
   L.next('Let me see '+icon('next',19),()=>L.to('move'))
  },
  // One word moves the clock. One word moves him.
  async move(L){
   L.screen(2,fields(L),line(field))
   const turn=(set0,i,show,intro,name,then)=>{
    const seen=new Set(),keys=Object.keys(set0)
    L.one('.pkLines').insertAdjacentHTML('beforeend',`<div class="ruName"><span lang="ar">${name[0]}</span>${name[1]}</div><div class="pkPicks lsPicks three">${keys.map(k=>`<button data-name="${k}">${label(set0[k])}</button>`).join('')}</div>`)
    const b=Object.fromEntries(keys.map(k=>[k,L.one(`[data-name="${k}"]`)]))
    const path=()=>{const left=keys.filter(k=>!seen.has(k));lessonPath.splice(0,9,...(left.length&&seen.size<2?[{right:b[left[0]],wrong:[]}]:[]))};path()
    L.next();L.run(()=>L.play(intro,{before:()=>light(i)}))
    for(const k of keys)b[k].onclick=()=>{
     seen.add(k);path();for(const x of keys)b[x].classList.toggle('pkMine',x===k)
     L.run(()=>L.play(set0[k][2],{say:set0[k][1],before:()=>{show(L,k);set(i,set0[k])}}))
     if(seen.size>1)L.next(...then)
    }
   }
   const second=()=>{
    L.screen(2,L.full(town)+L.piece('shop',shop,[280,40,560,300])+Object.entries(spots).map(([k,[x,s,y]])=>L.piece('p'+k,one(boy),[x,y,180*s,212*s],{shown:k==='front'})).join('')+L.piece('step',doorEdge,[280,40,560,300]),line(stood))
    turn(places,1,place,'en-ar06Where',['ظَرْفُ مَكَانٍ','the word for where'],['Use it '+icon('next',19),()=>L.to('use')])
   }
   turn(times,3,time,'en-ar06When',['ظَرْفُ زَمَانٍ','the word for when'],['Now where '+icon('next',19),second])
  },
  async use(L){
   L.screen(3,L.full(aswan),line(travel,{tap:true}))
   await L.choose('when',{act:word(0),who:word(1),to:word(2),when:word(3)},'when',{ask:[['ar-ar06Travel',{lead:300,tail:300,say:''}],'en-ar06TapWhen'],wrong:{act:'en-ar06Ask1',who:'en-ar06Ask1',to:'en-ar06Aswan'}})
   light(3);await L.play('en-ar06Yes1')
   L.screen(3,L.full(square)+L.piece('bus',bus,[170,140,230,125]),line(stop,{tap:true}))
   await L.choose('where',{stop:word(0),where:word(1),square:word(2)},'where',{ask:[['ar-ar06Stop',{lead:300,tail:300,say:''}],'en-ar06TapWhere'],wrong:{stop:'en-ar06Ask2',square:'en-ar06Square'}})
   light(1);await L.play('en-ar06Done')
   L.next(L.data.run.wrong?'One more '+icon('next',19):'Practice in Word Mine '+icon('next',19),()=>L.data.run.wrong?L.to('fresh'):L.finish())
  },
  async fresh(L){
   L.screen(3,L.full(home)+L.piece('dad',box('0 0 170 200',pairKit.person(80,96,2,false,'#335c9b','#1f3d6d')),[210,74,180,212]),line(back,{tap:true}))
   await L.choose('fresh',{act:word(0),dad:word(1),work:word(2),when:word(3)},'when',{ask:[['ar-ar06Back',{lead:300,tail:300,say:''}],'en-ar06Fresh'],wrong:'en-ar06Ask1'})
   light(3);await L.play('en-ar06Done')
   L.next('Practice in Word Mine '+icon('next',19),()=>L.finish())
  }
 },
 // When & Where: the exact flower-shop passage (book printed p. 118, school sheet pp. 26/28)
 // and winter travel example from the grammar rule (book printed p. 122).
 games:[{game:'mine',items:['ar06-time','ar06-place','ar06-winter'],label:'When & Where'}],
 school:[
  {page:26,lines:['أنتَ حين تقِف حائرًا أمام محَلِّ الزهور …','من خلال الفقرة السابقة استخرج:','١ ظرف زمان، وأعربه:'],mean:'en-ar06Means',intro:'en-ar06Strips',
   strips:[['حينَ','when, at the time','ar-ar06Sa'],['ظرف زمان منصوب','the word for when, with its ending','ar-ar06Sb'],['وعلامة نصبه الفتحة','its sign is the line on top','ar-ar06Sc']],names:['The word','Its job','Its sign'],source:'The rule: your Arabic book, page 122. The word itself stands in the reading text, page 118. This sheet has no printed answers.'},
  {page:28,lines:['أنتَ حين تقِف حائرًا أمام محَلِّ الزهور …','من خلال الفِقْرة السابقة استخرج:','١ ظرف مكان:'],mean:'en-ar06Means2',
   strips:[['أمامَ','in front of','ar-ar06Ta']],names:['The word'],source:'Your Arabic book, page 122, has the same word.'}
 ],
 later:{page:33,lines:['… تشرق الشمس صباحًا على أرضه …','استخرج من الفِقْرة: ٢ ظرفًا للزمان:'],mean:'en-ar06Later',strips:[['صباحًا','in the morning','ar-ar06Morning']],names:['The word'],source:'Your Arabic book, page 122, has the same word.'}
})
