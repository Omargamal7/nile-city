// One backup for everything this player has: lessons, Exam Mode, all 15 games, the coins and the clubhouse. As text to copy or as a file.
// Codes from before (NC1-) hold only Film Studio, Nile Diner and Rescue Egypt, and still work.
const saveCode=()=>'NC2-'+player+' '+JSON.stringify({core:data(),all:shelf()})
function readCode(text){
 const raw=text.trim().split('\n').at(-1).trim(),m=raw.match(/^NC([12])-([01]) (\{.*\})$/)
 if(!m)throw Error('This is not a Nile City backup, or a part of it is missing.')
 if(+m[2]!==player)throw Error('This backup belongs to Player '+(+m[2]+1)+'. Switch player first.')
 let v;try{v=JSON.parse(m[3])}catch{throw Error('A part of the backup is missing. Copy the whole text again.')}
 const core=m[1]==='1'?v:v.core,all=m[1]==='1'?null:v.all
 if(!verified(core)||(all!==null&&(typeof all!=='object'||Array.isArray(all)))||(m[1]==='2'&&!all))throw Error('This backup cannot be read.')
 return {core:{log:core.log,plays:core.plays,shop:core.shop},all}
}
transfer=restore=>{
 popup(restore?'Restore progress':'Back up progress',`<p>${restore?'Choose the backup file, or paste the whole backup text. It replaces the progress of Player '+(player+1)+' on this device.':'This backup has everything of Player '+(player+1)+': lessons, Exam Mode, all games, coins and the clubhouse. Use it on another device, or keep it safe.'}</p>
 ${restore?'<p><label class="pill" style="display:inline-flex;cursor:pointer">Choose the file<input type="file" id="backupFile" accept=".txt,text/plain" style="position:absolute;opacity:0;width:1px;height:1px"></label></p>':''}
 <textarea id="backup" rows="6" spellcheck="false" aria-label="Player backup" ${restore?'':'readonly'}></textarea><p role="status" id="cpmsg"></p>
 <div class="row"><button class="pill" onclick="notebook()">Back</button>${restore?'':'<button id="asText" class="pill">Copy text</button>'}<button id="commit" class="pill primary">${restore?'Check backup':'Save as a file'}</button></div>`)
 const box=$('#backup'),msg=$('#cpmsg'),btn=$('#commit')
 if(!restore){
  box.value='Nile City · Player '+(player+1)+' · '+today()+'\n'+games.map((g,i)=>report(i).join('\n')).join('\n\n')+'\n'+saveCode()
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
   if(checked!==box.value){checked=box.value;msg.textContent=(v.all?'This has '+Object.keys(v.all.pilots||{}).length+' lessons and '+(v.all.house?.coins||0)+' coins. ':'This older backup has only Film Studio, Nile Diner and Rescue Egypt. ')+'Replace the progress of Player '+(player+1)+' on this device?';btn.textContent='Yes, replace it';return}
   users[player]=v.core;save()
   if(v.all){shelves[player]=v.all;saveClub()}
   home();popup('Restored','<p>'+(lost?'It is back for now, but this browser cannot keep it. Try another browser.':'Everything is back.')+'</p>')
  }catch(e){checked='';btn.textContent='Check backup';msg.textContent=e.message+' Nothing was changed.'}
 }
}
