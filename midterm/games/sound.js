// The sounds of the club, made by the browser itself: no files. Used inside the framed games and by the page around them.
const clubSounds=isOn=>{
 let ctx=null
 const me={
  // One audio context for the whole page. Before the first touch the browser keeps it silent, so nothing is queued up for later.
  audio(on=isOn()){
   if(!on||navigator.userActivation?.hasBeenActive===false)return null
   try{ctx??=new AudioContext();if(ctx.state==='suspended')ctx.resume().catch(()=>{});return ctx}catch{return null}
  },
  tone(freq,at=0,len=.12,type='triangle',vol=.07,to){
   const c=me.audio();if(!c)return
   const t=c.currentTime+at,o=c.createOscillator(),g=c.createGain()
   o.type=type;o.frequency.setValueAtTime(freq,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+len)
   g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(vol,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+len)
   o.connect(g).connect(c.destination);o.start(t);o.stop(t+len+.03)
  },
  sfx(name){
   const n=me.tone
   ;({right(){n(523,0);n(659,.09);n(784,.18,.22)},wrong(){n(210,0,.16,'triangle',.07,130)},tap(){n(420,0,.05,'square',.025)},
    kick(){n(170,0,.13,'triangle',.13,50)},dig(){n(130,0,.09,'square',.06,70);n(95,.1,.1,'square',.06,55)},craft(){n(330,0,.06,'square',.04);n(440,.07,.06,'square',.04);n(880,.15,.2)},
    whistle(){n(2150,0,.14,'sine',.035,2450);n(2450,.16,.2,'sine',.035,2100)},glitch(){n(700,0,.05,'sawtooth',.03,200);n(300,.06,.07,'sawtooth',.03,900)},
    power(){n(180,0,.35,'sine',.07,520)},rotor(){for(let i=0;i<9;i++)n(88,i*.075,.05,'square',.03,60)},coin(){n(988,0,.07,'square',.03);n(1319,.07,.2,'square',.03)},win(){[523,659,784,1047].forEach((f,i)=>n(f,i*.12,i===3?.4:.16))}}[name]||(()=>{}))()
  }
 }
 return me
}
