// The model for an English lesson that has no exam page and no school question: Science and Maths in Learn Mode.
// Five steps here, because the idea needs them. A wrong tap in "use" brings one fresh case. The question for another day comes the next day.
// The rule: IFAB, Laws of the Game, Law 10 (a goal) and Law 9 (ball out of play): the whole ball must be over the line.
const field='<rect width="560" height="300" fill="#8fd3a5"/><rect x="330" width="230" height="300" fill="#c9ecd4"/><rect x="322" width="16" height="300" fill="#fff"/>'
const ball='<circle cx="50" cy="50" r="46" fill="#fff" stroke="#10202f" stroke-width="6"/><circle cx="50" cy="50" r="13" fill="#10202f"/>'
const stage=L=>L.full(field)+L.piece('ball',pairKit.box('0 0 100 100',ball,'aria-hidden="true"'),[120,100,100,100])
// Rolls the ball from x to x. With motion switched off it stands at the end at once.
const roll=(L,key,from,to)=>L.play(key,{before:()=>L.put('ball',from),move:()=>L.still()?[]:[L.slide('ball',from,to,300,1700)],cues:[[1700,()=>L.put('ball',to)]]})
const calls={goal:'A goal',no:'Not a goal'}
lesson({id:'sc02',order:302,subject:'sc',title:'When is it a goal?',label:'The whole ball',steps:5,
 cover:()=>pairKit.box('0 0 560 300',field+'<g transform="translate(280 100)">'+ball+'</g>','aria-hidden="true"'),
 asks:{guess:'His guess',use:'A ball that is nearly over the line',fresh:'The fresh case'},names:calls,
 listen:'The whole ball must cross the line, not a part of it.',
 screens:{
  // 1. He decides first. Nothing is marked.
  async guess(L){
   L.screen(1,stage(L));L.put('ball',330)
   await L.choose('guess',L.buttons(calls),'no',{ask:'en-sc02Guess',free:true})
   L.next('Let me see '+icon('next',19),()=>L.to('part'))
  },
  // 2. One change: the ball rolls a little too short. The button stands inside L.run, so that Again and Slower bring it back.
  async part(L){
   L.screen(2,stage(L));await L.run(async()=>{L.next();await roll(L,'en-sc02Part',120,330);L.next('Roll it on '+icon('next',19),()=>L.to('whole'))})
  },
  // 3. The same ball, all the way.
  async whole(L){
   L.screen(3,stage(L));await L.run(async()=>{L.next();await roll(L,'en-sc02Whole',330,440);L.next('What about the sides? '+icon('next',19),()=>L.to('side'))})
  },
  // 4. The idea goes on: the same rule at another line.
  async side(L){
   L.screen(4,stage(L));await L.run(async()=>{L.next();await roll(L,'en-sc02Side',120,330);L.next('Use it '+icon('next',19),()=>L.to('use'))})
  },
  // 5. A new case that no step before has shown: nearly over is not over. A wrong tap brings one fresh case, never a third.
  async use(L){
   L.screen(5,stage(L));L.put('ball',375)
   await L.choose('use',L.buttons(calls),'no',{ask:'en-sc02Use',wrong:'en-sc02Look'})
   L.next(L.data.run.wrong?'One more '+icon('next',19):'Done '+icon('next',19),()=>L.data.run.wrong?L.to('fresh'):L.finish())
  },
  async fresh(L){
   L.screen(5,stage(L));L.put('ball',410)
   await L.choose('fresh',L.buttons(calls),'goal',{ask:'en-sc02Fresh',wrong:'en-sc02Look'})
   L.next('Done '+icon('next',19),()=>L.finish())
  }
 },
 later:{lines:['The ball is in the air. Half of it is over the goal line. Then the keeper punches it out. Is it a goal? Why?'],mean:'en-sc02Later',
  strips:[['No goal.','the answer','en-sc02A'],['The whole ball must be over the line.','the reason','en-sc02B']],names:['Goal?','Why?'],source:'Our own question. The rule: Laws of the Game, Law 10.'}
})
