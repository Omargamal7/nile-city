// Why do we get four seasons? Book pages 24 and 25. School questions: sheet pages 4, 5 and 6, with the printed key.
// Where the small Earth stands on its trip, and how far the near globe leans to the Sun: the straight light lands on 23.5° south, 0°, 23.5° north, 0°.
const year={
 winter:{at:[228,150],lean:23.5,ar:'فصل الشتاء',en:'winter',date:'21 December',key:'en-ss03cWinter',say:'ar-ss03cWinter'},
 spring:{at:[132,80],lean:0,ar:'فصل الربيع',en:'spring',date:'21 March',key:'en-ss03cSpring',say:'ar-ss03cSpring'},
 summer:{at:[36,150],lean:-23.5,ar:'فصل الصيف',en:'summer',date:'21 June',key:'en-ss03cSummer',say:'ar-ss03cSummer'},
 autumn:{at:[132,220],lean:0,ar:'فصل الخريف',en:'autumn',date:'23 September',key:'en-ss03cAutumn',say:'ar-ss03cAutumn'}
}
const order=['winter','spring','summer','autumn']
const stage=(L,at)=>L.full(space+rays)+L.piece('small',box('0 0 60 60',small),[132,120,60,60])+L.piece('near',box('0 0 240 240',near),[424,24,252,252])+L.piece('night',box('0 0 240 240',night),[424,24,252,252])
const spot=k=>{const [x,y]=year[k].at;return `translate(${(x-132)/60*100}%,${(y-150)/60*100}%)`}
const put=(L,k)=>{L.one('#small').style.transform=spot(k);L.one('#near').style.transform=`rotate(${year[k].lean}deg)`}
// A quarter of the trip, along the orbit.
const trip=(L,from,to,a,b)=>{
 const turn={winter:0,spring:-90,summer:-180,autumn:-270},s=turn[from],steps=[0,.25,.5,.75,1].map(t=>{const r=(s-90*t)*Math.PI/180;return {transform:`translate(${(96*Math.cos(r))/60*100}%,${(70*Math.sin(r))/60*100}%)`,offset:t}})
 return [[L.one('#small'),steps,a,b],[L.one('#near'),[{transform:`rotate(${year[from].lean}deg)`},{transform:`rotate(${year[to].lean}deg)`}],a,b]]
}
const name=k=>`<div class="pkLine" lang="ar" dir="rtl">${year[k].ar}</div><p class="pkEn on">${year[k].en} in Egypt, from ${year[k].date}</p>`

lesson({id:'ss03c',order:205,subject:'ss',title:'Why does summer come back?',label:'الْفُصُول الْمُنَاخِيَّة',page:'ss5',
 cover:()=>box('0 0 560 300',space+rays+`<g transform="translate(102 50)">${small}</g><g transform="translate(298 24) scale(1.05) rotate(-23.5 120 120)">${near}</g>`),
 asks:{guess:'Why the beach is cold in December',winter:'Where the light lands in winter',after:'What follows spring',fresh:'The light on the line across Egypt'},
 names:{sun:'The Sun got weaker',cancer:'Tropic of Cancer',eq:'Equator',autumn:'Autumn',winter:'Winter'},
 listen:'“The Earth goes around the Sun. The straight light lands on another line, so the season changes.”',
 screens:{
  async guess(L){
   const two=`<div class="ssTwo"><figure>${box('0 0 160 110',summer)}<figcaption>June</figcaption></figure><figure>${box('0 0 160 110',winter)}<figcaption>December</figcaption></figure></div>`
   L.screen(1,'',two)
   await L.choose('guess',L.buttons({sun:'The Sun got weaker',trip:'The Earth moved'}),'trip',{ask:'en-ss03cGuess',free:true})
   L.next('Follow the Earth '+icon('next',19),()=>L.to('trip'))
  },
  // One tap is three months. The small Earth goes a quarter of the way, and the near globe shows where the straight light lands.
  async trip(L){
   L.screen(2,stage(L),name('winter'));put(L,'winter')
   const go=i=>{
    const from=order[(i+3)%4],to=order[i%4]
    L.run(async()=>{
     L.next()
     await L.play(year[to].key,{lead:i?1500:200,tail:300,before:()=>{put(L,i?from:to);L.lines(name(i?from:to))},move:()=>i&&!L.still()?trip(L,from,to,0,1500):[],cues:i?[[1500,()=>{put(L,to);L.lines(name(to))}]]:[]})
     put(L,to);L.lines(name(to));await L.play(year[to].say,{say:'',tail:200})
     if(i<4)L.next('Three months later',()=>go(i+1))
     else{await L.play('en-ss03cYear');L.next('Use it '+icon('next',19),()=>L.to('use'))}
    })
   }
   go(0)
  },
  async use(L){
   L.screen(3,stage(L));put(L,'spring')
   const b=L.buttons({cancer:'<span lang="ar">مدار السرطان</span><small>the line across Egypt</small>',eq:'<span lang="ar">الاستواء</span><small>the middle line</small>',cap:'<span lang="ar">مدار الجدي</span><small>the south line</small>'},'one')
   await L.choose('winter',b,'cap',{ask:'en-ss03cPut',wrong:{cancer:'en-ss03cCancerNo',eq:'en-ss03cEqNo'},oops:k=>put(L,k==='cancer'?'summer':'spring')})
   await L.play('en-ss03cPutYes',{before:()=>put(L,'winter')})
   put(L,'spring')
   await L.choose('after',L.buttons({summer:'Summer',autumn:'Autumn',winter:'Winter'},'three'),'summer',{ask:'en-ss03cAfter',wrong:'en-ss03cAfterNo'})
   await L.play('en-ss03cDone',{before:()=>put(L,'summer'),move:()=>L.still()?[]:trip(L,'spring','summer',0,1500)})
   L.next(L.data.run.wrong?'One more '+icon('next',19):'The school question '+icon('next',19),()=>L.data.run.wrong?L.to('fresh'):L.finish())
  },
  async fresh(L){
   L.screen(3,stage(L));put(L,'summer')
   await L.choose('fresh',L.buttons({summer:'Summer',winter:'Winter'}),'summer',{ask:'en-ss03cFresh',wrong:'en-ss03cFreshNo'})
   await L.play('en-ss03cFreshYes')
   L.next('The school question '+icon('next',19),()=>L.finish())
  }
 },
 games:[{game:'match-weather-report',items:['mwr-t2-04','mwr-t2-05','mwr-t2-06','mwr-t2-07','mwr-t2-08','mwr-t2-09','mwr-t2-10','mwr-t2-11','mwr-t3-09','mwr-t3-10','mwr-t3-11','mwr-t3-12'],label:'الفصول المناخية'}],
 school:[
  {page:5,lines:['السؤال السادس : ما النتائج المترتبة على ؟','١- دوران الأرض حول الشمس ؟'],hear:'ar-ss03cAsk',mean:'en-ss03cMeans',intro:'en-ss03cStrips',
   strips:[['تعاقب','taking turns, one after the other','ar-ss03cA'],['الفصول الأربعة','the four seasons','ar-ss03cB']],names:['What happens','To what'],source:'The school’s printed key, page 5.'},
  {page:6,lines:['٦- نشاط رياح الخماسين في فصل الربيع ؟'],hear:'ar-ss03cAsk2',mean:'en-ss03cMeans2',
   strips:[['إصابة الإنسان ببعض أمراض الجهاز التنفسي','people get some breathing illnesses','ar-ss03cC'],['وتضر بالمحاصيل الزراعية','and it harms the crops','ar-ss03cD']],names:['To people','To farms'],source:'The school’s printed key, page 6.'}
 ],
 later:{page:4,lines:['٦- يبدأ فصل الشتاء عندما تتعامد الشمس على مدار .......'],mean:'en-ss03cLater',strips:[['الجدي','the south line, far from Egypt','ar-ss03cE']],names:['The line'],source:'The school’s printed key, page 4.'}
})
