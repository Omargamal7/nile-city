// A tiny lesson that shows the parts. Real lessons follow midterm/packs/LESSONS.md; the model to copy is packs/g5t1/lessons/ss03b-daynight/.
const ball='<rect width="560" height="300" fill="#8fd3a5"/><circle cx="280" cy="150" r="60" fill="#fff" stroke="#10202f" stroke-width="6"/>'
lesson({id:'sc01',order:301,subject:'sc',title:'A sample lesson',label:'Football rules',page:'sc1',
 cover:()=>pairKit.box('0 0 560 300',ball,'aria-hidden="true"'),
 asks:{many:'How many players'},names:{nine:'9 players'},listen:'One goalkeeper and ten others make eleven.',
 screens:{
  async see(L){
   L.screen(1,L.full(ball));await L.play('en-sc01Start')
   L.next('Use it '+icon('next',19),()=>L.to('use'))
  },
  async use(L){
   L.screen(3,L.full(ball))
   await L.choose('many',L.buttons({eleven:'11 players',nine:'9 players'}),'eleven',{ask:'en-sc01Ask',wrong:'en-sc01No'})
   L.next('The school question '+icon('next',19),()=>L.finish())
  }
 },
 games:[{game:'penalty-shootout',items:['sample-1','sample-3'],label:'Football rules'}],
 school:[{page:1,lines:['How many players does one team have on the pitch at the start?'],strips:[['Eleven players.','one goalkeeper and ten others']],names:['The number'],source:'Laws of the Game, Law 3'}],
 later:{page:1,lines:['Who may use his hands?'],strips:[['The goalkeeper.','the player who may use his hands']],names:['The player'],source:'Laws of the Game, Law 3'}
})
