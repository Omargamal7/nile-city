// One backup for everything this player has: lessons, Exam Mode, all 15 games, the coins and the clubhouse. As text to copy or as a file.
// Codes from before (NC1-) hold only Film Studio, Nile Diner and Rescue Egypt, and still work.
// The small Lessons page has no Film Studio, Nile Diner or Rescue Egypt. Its backups say core:null, and each page takes the backups of the other.
const saveLite=()=>pilotSmall
const saveCode=()=>'NC2-'+player+' '+JSON.stringify({core:saveLite()?null:data(),all:shelf()})
const backupRow=()=>`<div class="row">${revBtn('Back up everything','transfer(false)')}${revBtn('Restore a backup','transfer(true)')}</div>`
// Every part of a backup must have the shape that the game itself writes. One bad part, and nothing is taken.
function saveSound(all){
 const box=v=>!!v&&typeof v==='object'&&!Array.isArray(v),boxes=v=>box(v)&&Object.values(v).every(box),count=v=>Number.isInteger(v)&&v>=0&&v<1e9,text=v=>typeof v==='string'&&v.length<200
 const maybe=(v,ok)=>v===undefined||ok(v),each=(v,ok)=>box(v)&&Object.values(v).every(ok)
 if(!box(all))return false
 const {house,mid,pilots,likes,viewed}=all
 return maybe(house,h=>box(h)&&maybe(h.coins,count)&&maybe(h.own,v=>each(v,count))&&maybe(h.put,v=>each(v,text))&&maybe(h.wear,v=>each(v,text))&&maybe(h.q,boxes)&&maybe(h.m,boxes)&&maybe(h.day,d=>box(d)&&maybe(d.coins,count)&&maybe(d.run,count)&&maybe(d.q,box)&&maybe(d.games,v=>each(v,count))))
  &&maybe(mid,m=>box(m)&&['marks','later','notes','pages','peek'].every(k=>maybe(m[k],box)))
  &&maybe(pilots,p=>boxes(p)&&Object.values(p).every(d=>maybe(d.at,text)&&['run','school','first','latest','day','games','played'].every(k=>maybe(d[k],box))))
  &&maybe(likes,box)&&maybe(viewed,box)
  &&maybe(all.packs,p=>boxes(p)&&Object.values(p).every(v=>!v.packs&&saveSound(v)))
  &&Object.entries(all).every(([k,v])=>k==='sound'?typeof v==='boolean':box(v))
}
function readCode(text){
 const raw=text.trim().split('\n').at(-1).trim(),m=raw.match(/^NC([12])-([01]) (\{.*\})$/)
 if(!m)throw Error('This is not a Nile City backup, or a part of it is missing.')
 if(+m[2]!==player)throw Error('This backup belongs to Player '+(+m[2]+1)+'. Switch player first.')
 let v;try{v=JSON.parse(m[3])}catch{throw Error('A part of the backup is missing. Copy the whole text again.')}
 const core=m[1]==='1'?v:v.core,all=m[1]==='1'?null:v.all
 if(m[1]==='1'&&saveLite())throw Error('This older backup has only games that are not on this page.')
 if(core==null?m[1]==='1':!saveLite()&&!verified(core))throw Error('This backup is damaged.')
 if(m[1]==='2'&&!saveSound(all))throw Error('This backup is damaged.')
 return {core:core&&!saveLite()?{log:core.log,plays:core.plays,shop:core.shop}:null,all}
}
var transfer=restore=>{
 popup(restore?'Restore progress':'Back up progress',`<p>${restore?'Choose the backup file, or paste the whole backup text. It replaces the progress of Player '+(player+1)+' on this device.':'This backup has everything of Player '+(player+1)+': '+(saveLite()?'lessons':'lessons, Exam Mode, all games')+', coins and the clubhouse. Use it on another device, or keep it safe.'}</p>
 ${restore?'<p><label class="pill" style="display:inline-flex;cursor:pointer">Choose the file<input type="file" id="backupFile" accept=".txt,text/plain" style="position:absolute;opacity:0;width:1px;height:1px"></label></p>':''}
 <textarea id="backup" rows="6" spellcheck="false" aria-label="Player backup" ${restore?'':'readonly'}></textarea><p role="status" id="cpmsg"></p>
 <div class="row"><button class="pill" onclick="notebook()">Back</button>${restore?'':'<button id="asText" class="pill">Copy text</button>'}<button id="commit" class="pill primary">${restore?'Check backup':'Save as a file'}</button></div>`)
 const box=$('#backup'),msg=$('#cpmsg'),btn=$('#commit')
 if(!restore){
  box.value='Nile City · Player '+(player+1)+' · '+today()+'\n'+(saveLite()?'':games.map((g,i)=>report(i).join('\n')).join('\n\n')+'\n')+saveCode()
  $('#asText').onclick=async()=>{box.select();try{await navigator.clipboard.writeText(box.value);msg.textContent='Copied.'}catch{msg.textContent='Copy the highlighted text using your device’s Copy command.'}}
  btn.onclick=()=>{
   const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([box.value],{type:'text/plain'}));a.download='nile-city-player-'+(player+1)+'-'+today()+'.txt';a.click()
   setTimeout(()=>URL.revokeObjectURL(a.href),4000);msg.textContent='Saved with your downloads.'
  }
  return
 }
 let checked=''
 const fresh=()=>{checked='';msg.textContent='';btn.textContent='Check backup'}
 box.oninput=fresh
 $('#backupFile').onchange=async e=>{const f=e.target.files[0];if(!f)return;fresh();box.value=await f.text();btn.click()}
 btn.onclick=()=>{
  try{
   const v=readCode(box.value)
   if(checked!==box.value){checked=box.value;msg.textContent=(v.all?'This has '+saveLessons(v.all)+' and '+(v.all.house?.coins||0)+' coins. ':'This older backup has only Film Studio, Nile Diner and Rescue Egypt. ')+'Replace the progress of Player '+(player+1)+' on this device?';btn.textContent='Yes, replace it';return}
   // The new progress is tried out first. It is written only when every screen can be drawn with it; otherwise the old one comes back.
   const old=[saveLite()?null:users[player],shelves[player]]
   try{
    if(v.core)users[player]=v.core
    if(v.all)shelves[player]=v.all
    clubBank.missions();if(!saveLite()){games.forEach((_,i)=>report(i));examHome();originalCity()}
    houseOpen('garden');houseOpen('home');home()
   }catch{
    if(!saveLite())users[player]=old[0]
    shelves[player]=old[1];home();modal.open||modal.showModal();throw Error('This backup is damaged.')
   }
   if(!saveLite())save()
   saveClub();popup('Restored','<p>'+(lost?'It is back for now, but this browser cannot keep it. Try another browser.':'Everything is back.')+'</p>')
  }catch(e){checked='';btn.textContent='Check backup';msg.textContent=e.message+' Nothing was changed.'}
 }
}
const saveLessons=all=>{const n=[all,...Object.values(all.packs||{})].flatMap(v=>Object.values(v.pilots||{})).filter(d=>d.finished||d.first).length;return n===1?'1 finished lesson':n+' finished lessons'}
