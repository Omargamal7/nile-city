// One backup for everything this player has: lessons, Exam Mode, all 15 games, the coins and the clubhouse. As text to copy or as a file.
// Codes from before (NC1-) hold only Film Studio, Nile Diner and Rescue Egypt, and still work.
// The small Lessons page has no Film Studio, Nile Diner or Rescue Egypt. Its backups say core:null, and each page takes the backups of the other.
const saveLite=()=>pilotSmall
const guestBackupScoped=()=>typeof gradeGuestHost!=='undefined'&&gradeGuestHost
const guestBackupPrefix=()=>guestBackupScoped()?'NC2-g'+gradeGuestGrade+'-':'NC2-'
const saveCode=()=>guestBackupPrefix()+player+' '+JSON.stringify({core:saveLite()?null:data(),all:shelf()})
const backupRow=()=>`<div class="row">${revBtn('Back up everything','transfer(false)')}${revBtn('Restore a backup','transfer(true)')}</div>${guestBackupScoped()&&!(typeof NileAccount==='object'&&NileAccount.isSignedIn())&&gradeGuestLegacyBackup(player)?'<p>Earlier shared guest data is kept safely. Lessons have been separated by grade; older coins and clubhouse items need a reviewed import, not an automatic copy.</p><div class="row">'+revBtn('Download earlier guest data','gradeGuestExportLegacy()')+'</div>':''}`
// Every part of a backup must have the shape that the game itself writes. One bad part, and nothing is taken.
function saveSound(all){
 const box=v=>!!v&&typeof v==='object'&&!Array.isArray(v),boxes=v=>box(v)&&Object.values(v).every(box),count=v=>Number.isInteger(v)&&v>=0&&v<1e9,text=v=>typeof v==='string'&&v.length<200
 const maybe=(v,ok)=>v===undefined||ok(v),each=(v,ok)=>box(v)&&Object.values(v).every(ok)
 if(!box(all))return false
 const flag=v=>typeof v==='boolean',date=v=>typeof v==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(v)&&!isNaN(Date.parse(v))&&new Date(v).toISOString().slice(0,10)===v&&v<=today()
 const {house,mid,pilots,likes,viewed}=all
 return maybe(house,h=>box(h)&&(typeof NileHomeHost==='undefined'||NileHomeHost.validateBackup(h,typeof NileHomeCatalog==='undefined'?null:NileHomeCatalog,typeof NileHomeLayout==='undefined'?null:NileHomeLayout))&&maybe(h.zooRewardTotal,n=>Number.isSafeInteger(n)&&n>=0)&&maybe(h.blockGardenLevel,n=>Number.isInteger(n)&&n>=0&&n<=3)&&maybe(h.coins,count)&&maybe(h.lessonAwards,a=>box(a)&&Object.entries(a).every(([k,v])=>/^[A-Za-z0-9_-]{1,40}\/[A-Za-z0-9_-]{1,80}$/.test(k)&&box(v)&&Object.keys(v).every(x=>['half','finish'].includes(x)&&v[x]===true)&&(!v.finish||v.half)))&&maybe(h.own,v=>each(v,count))&&maybe(h.put,v=>each(v,text))&&maybe(h.wear,v=>each(v,text))&&maybe(h.q,v=>each(v,q=>box(q)&&maybe(q.right,date)&&maybe(q.miss,date)))&&maybe(h.m,v=>each(v,m=>box(m)&&count(m.n)&&maybe(m.ready,flag)&&maybe(m.got,date)&&maybe(m.date,date)))&&maybe(h.day,d=>box(d)&&maybe(d.date,date)&&(d.date===today()?count(d.coins)&&count(d.run)&&each(d.q,n=>n===1)&&each(d.games,count):maybe(d.coins,count)&&maybe(d.run,count)&&maybe(d.q,v=>each(v,n=>n===1))&&maybe(d.games,v=>each(v,count)))))
  &&maybe(mid,m=>box(m)&&['marks','later','notes','pages','peek'].every(k=>maybe(m[k],box)))
  &&maybe(pilots,p=>boxes(p)&&Object.values(p).every(d=>maybe(d.at,text)&&maybe(d.rewardTrail,t=>box(t)&&text(t.at)&&count(t.done)&&t.done<=100)&&['run','school','first','latest','day','games','played'].every(k=>maybe(d[k],box))))
  &&maybe(likes,box)&&maybe(viewed,box)
  &&maybe(all.packs,p=>boxes(p)&&Object.values(p).every(v=>!v.packs&&saveSound(v)))
  &&Object.entries(all).every(([k,v])=>k==='sound'?typeof v==='boolean':box(v))
}
function readCode(text){
 const raw=text.trim().split('\n').at(-1).trim(),g=raw.match(/^NC([12])-g([56])-([01]) (\{.*\})$/)
 if(guestBackupScoped()){
  if(!g&&/^NC[12]-[01] /.test(raw))throw Error('This older guest backup has no grade identity. Keep the original file for a reviewed import.')
  if(g&&Number(g[2])!==gradeGuestGrade)throw Error('This guest backup belongs to another grade.')
 }
 const m=guestBackupScoped()?(g&&[g[0],g[1],g[3],g[4]]):raw.match(/^NC([12])-([01]) (\{.*\})$/)
 if(!m)throw Error('This is not a Nile City backup, or a part of it is missing.')
 if(+m[2]!==player)throw Error('This backup belongs to Player '+(+m[2]+1)+'. Switch player first.')
 let v;try{v=JSON.parse(m[3])}catch{throw Error('A part of the backup is missing. Copy the whole text again.')}
 const core=m[1]==='1'?v:v.core,all=m[1]==='1'?null:v.all
 if(m[1]==='1'&&saveLite())throw Error('This older backup has only games that are not on this page.')
 if(core==null?m[1]==='1':!saveLite()&&!verified(core))throw Error('This backup is damaged.')
 if(m[1]==='2'&&!saveSound(all))throw Error('This backup is damaged.')
 if((all?.house?.zooRewardTotal??0)>0)throw Error('Collected Zoo rewards belong to the original signed-in account.')
 if((all?.house?.blockGardenLevel??0)>0)throw Error('Paid block Garden belongs to its original account. Sign in there to restore its backup.')
 if(all?.house?.studyCredits!==undefined)throw Error('Study Hub coins belong to their original cloud account. Sign in there to restore an account backup.')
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
   if(v.all&&['homeGardenExpansion','homeRearExpansion','homeLeftExpansion'].some(key=>shelf().house?.[key]===true&&v.all.house?.[key]!==true))throw Error('This older backup would remove your purchased expansion. Keep the current save.')
   if(checked!==box.value){checked=box.value;msg.textContent=(v.all?'This has '+saveLessons(v.all)+' and '+(v.all.house?.coins||0)+' coins. ':'This older backup has only Film Studio, Nile Diner and Rescue Egypt. ')+'Replace the progress of Player '+(player+1)+' on this device?';btn.textContent='Yes, replace it';return}
   // Validate and draw the candidate without writing either storage key. The two
   // profile keys must then be committed together or restored to their old values.
   const lite=saveLite(),old=[lite?null:users[player],shelves[player]],wasLost=lost
   const scoped=(prefix)=>typeof gradeGuestKey==='function'?gradeGuestKey(prefix,player):prefix+player
   const keys=lite?[scoped('nilePilot.')]:[key(player),scoped('nileClub.extra.')]
   const oldText=keys.map(k=>localStorage.getItem(k)),written=[]
   const coreSave=lite?null:save,clubSave=saveClub
   let committed=false
   try{
    if(!lite)save=()=>{}
    saveClub=()=>{}
    if(v.core)users[player]=v.core
    if(v.all)shelves[player]=v.all
    clubBank.missions();if(!lite){games.forEach((_,i)=>report(i));examHome();originalCity()}
    houseOpen('garden');houseOpen('home');home()
    const values=lite?[JSON.stringify(shelf())]:[JSON.stringify(data()),JSON.stringify(shelf())]
    for(let i=0;i<keys.length;i++){
     if(values[i]===oldText[i])continue
     localStorage.setItem(keys[i],values[i]);written.push(i)
    }
    committed=true;lost=false
   }catch{
    let rolledBack=true
    // Storage.setItem is atomic per key. Only keys successfully written need restoring.
    for(const i of written.reverse())try{
     if(oldText[i]===null)localStorage.removeItem(keys[i]);else localStorage.setItem(keys[i],oldText[i])
    }catch{rolledBack=false}
    if(!lite)users[player]=old[0]
    shelves[player]=old[1];lost=wasLost||!rolledBack
    home();modal.open||modal.showModal()
    if(!rolledBack){checked='';btn.textContent='Check backup';msg.textContent='Storage failed during restore. Progress in this tab was preserved, but saved progress may differ. Back up this tab before closing it.';return}
    throw Error('This backup is damaged or the browser could not save it.')
   }finally{if(!lite)save=coreSave;saveClub=clubSave}
   if(committed)popup('Restored','<p>Everything is back.</p>')
  }catch(e){checked='';btn.textContent='Check backup';msg.textContent=e.message+' Nothing was changed.'}
 }
}
const saveLessons=all=>{const n=[all,...Object.values(all.packs||{})].flatMap(v=>Object.values(v.pilots||{})).filter(d=>d.finished||d.first).length;return n===1?'1 finished lesson':n+' finished lessons'}
