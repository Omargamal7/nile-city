// A ball rolls over a line. The smallest complete scene, made as an example: one drawing, five states, three movements. Lessons sc02 and sc03 of the sample pack use it.
// The rule behind it: IFAB, Laws of the Game, Law 9 and Law 10. The whole ball must be over the line.
const X={start:120,on:330,nearly:375,over:410,far:440}                      // Where the middle of the ball is. The line is at 330.
const grass={goal:['#8fd3a5','#c9ecd4'],side:['#8fd3a5','#e9c98f']}         // What lies behind the line: the goal, or the ground beside the pitch.
const field=set=>`<rect width="560" height="300" fill="${grass[set.line][0]}"/><rect x="330" width="230" height="300" fill="${grass[set.line][1]}"/><rect x="322" width="16" height="300" fill="#fff"/>`
const ball='<circle cx="50" cy="50" r="46" fill="#fff" stroke="#10202f" stroke-width="6"/><circle cx="50" cy="50" r="13" fill="#10202f"/>'
const roll=(from,to)=>({from,to,ms:1700,play:L=>[L.slide('ball',X[from],X[to],300,1700)]})
scene('goal-line',{
 set:{line:'goal'},                                                         // Every setting a lesson may change, with its usual value.
 things:['ball'],                                                           // What he can tap.
 draw:(L,set)=>L.full(field(set))+L.piece('ball',pairKit.box('0 0 100 100',ball,'aria-hidden="true"'),[120,100,100,100],{tap:'The ball',also:'disabled'}),
 states:Object.fromEntries(Object.keys(X).map(k=>[k,L=>L.put('ball',X[k])])),
 moves:{short:roll('start','on'),through:roll('on','far'),far:roll('start','far')},
 cover:set=>pairKit.box('0 0 560 300',field(set)+'<g transform="translate(280 100)">'+ball+'</g>','aria-hidden="true"')
})
