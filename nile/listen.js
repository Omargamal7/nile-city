// A single local recording plays at a time. Keep playback inside the
// original button gesture, including when the user changes languages.
const playerAudio = new Audio()
let activeVoice=null, speed=1
const pauseGlyph='<svg viewBox="0 0 20 20" width="19" height="19" aria-hidden="true"><path d="M6 4v12m8-12v12" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></svg>'
function reading(key,btn){
 const clip=tracks[key]
 if(!clip)return
 if(activeVoice && activeVoice.btn===btn && activeVoice.key===key){
  if(!playerAudio.paused){playerAudio.pause();syncVoice();return}
  // Resume the current recording, maintaining playback position.
 }else{
  stopVoice()
  const scope=btn.closest('dialog') || tutor
  const msg=scope.querySelector('.voiceMessage')
  const controls=scope.querySelector('.playing')
  const transcript=scope.querySelector('.spoken')
  activeVoice={key,btn,scope,msg,controls,label:btn.innerHTML,word:btn.classList.contains('wordAudio')}
  if(msg)msg.textContent=''
  if(transcript){
   transcript.hidden=!clip.text
   const line=transcript.querySelector('p')
   line.lang=key.slice(0,2);line.dir=key.startsWith('ar')?'rtl':'ltr'
   line.textContent=clip.text||''
  }
  playerAudio.src='data:audio/mpeg;base64,'+clip.audio
  playerAudio.preservesPitch=true
  if(controls){
   controls.hidden=false
   controls.querySelector('select').value=String(speed)
   controls.querySelector('progress').value=0
   controls.querySelector('output').textContent='0:00'
  }
 }
 const current=activeVoice
 playerAudio.playbackRate=speed
 const request=playerAudio.play()
 if(request)request.catch(e=>{if(activeVoice===current)voiceProblem(e.name)})
 syncVoice()
}
function stopVoice(){
 const prev=activeVoice
 if(!prev)return
 activeVoice=null
 playerAudio.pause()
 playerAudio.removeAttribute('src')
 playerAudio.load()
 prev.btn.innerHTML=prev.label
 prev.btn.classList.remove('reading')
 prev.btn.removeAttribute('aria-pressed')
 if(prev.controls)prev.controls.hidden=true
}
function voiceProblem(problem){
 if(!activeVoice)return
 const msg=activeVoice.msg
 stopVoice()
 if(msg)msg.textContent=problem==='NotAllowedError'?'Tap Listen again to allow audio. If you are in a file preview, open the game in your browser.':'Audio could not play. Open Nile City in a browser and tap Listen again.'
}
function syncVoice(){
 if(!activeVoice)return
 const {btn,word}=activeVoice,paused=playerAudio.paused
 const text=(paused?'Resume':'Pause')
 btn.classList.add('reading')
 btn.setAttribute('aria-pressed',String(!paused))
 if(word)btn.querySelector('.wordPlay').innerHTML=paused?speaker():pauseGlyph
 else btn.innerHTML=(paused?speaker():pauseGlyph)+text
}
function changeSpeed(value){
 speed=Number(value)
 playerAudio.playbackRate=speed
}
playerAudio.addEventListener('play',syncVoice)
playerAudio.addEventListener('pause',syncVoice)
playerAudio.addEventListener('ended',()=>{if(playerAudio.ended)stopVoice()})
playerAudio.addEventListener('error',()=>{if(playerAudio.error)voiceProblem('media')})
playerAudio.addEventListener('timeupdate',()=>{
 if(!activeVoice?.controls || !Number.isFinite(playerAudio.duration) || !playerAudio.duration)return
 const panel=activeVoice.controls
 const seconds=n=>Math.floor(n/60)+':'+String(Math.floor(n%60)).padStart(2,'0')
 panel.querySelector('progress').value=Math.min(1,playerAudio.currentTime/playerAudio.duration)
 panel.querySelector('output').textContent=seconds(playerAudio.currentTime)+' / '+seconds(playerAudio.duration)
})
window.addEventListener('pagehide',stopVoice)
function playerControls(transcript=true){
 return '<div class="playing" hidden><progress max="1" value="0" aria-label="Playback progress"></progress><output></output><select aria-label="Reading speed" onchange="changeSpeed(this.value)"><option value="0.8">Slower</option><option value="1">Normal</option><option value="1.15">Faster</option></select><button class="link tiny" onclick="stopVoice()">Stop</button></div>'+(transcript?'<details hidden class="spoken"><summary>Read along</summary><p></p></details>':'')+'<span class="quiet voiceMessage" role="status"></span>'
}
function hear(arabic,btn){
 reading((arabic?'ar-':'en-')+game+'-'+pageNum+'-'+stepNum,btn)
}
