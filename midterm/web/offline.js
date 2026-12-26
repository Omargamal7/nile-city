// Only on the website: keeps the game on this device and says how far that is.
const web={left:null,all:0,problem:'',wait:false,busy:false,touched:false,misses:0,wake:null,started:false,refill:false,mb:'@MB@'}
const webVersion=document.querySelector('meta[name=nile-version]').content
function offlineText(){
 if(!('serviceWorker' in navigator)||web.left===null)return ''
 if(!web.left)return 'Saved on this device. The game works without internet.'
 const done=Math.floor(100*(web.all-web.left)/web.all)
 if(web.problem==='full')return 'This device is too full to keep the whole game. '+done+'% of the recordings are saved.'
 if(web.wait)return `<button class="pill tiny" onclick="web.wait=false;webFill()">Save for offline (${web.mb} MB)</button>`
 if(web.problem&&(web.misses>3||navigator.onLine===false))return 'No internet at the moment. '+done+'% of the recordings are saved.'
 return 'Saving the game on this device: '+done+'%. Keep it open.'
}
function offlineLine(){return `<p class="quiet center offlineLine" role="status">${offlineText()}</p>`}
function webShow(){document.querySelectorAll('.offlineLine').forEach(p=>{const t=offlineText();if(p.innerHTML!==t)p.innerHTML=t})}
function webAsk(n){return new Promise(async ok=>{
 const c=new MessageChannel(),slow=setTimeout(()=>ok({left:web.left??1,all:web.all||1,problem:'net'}),60000)
 c.port1.onmessage=e=>{clearTimeout(slow);ok(e.data)}
 ;(await navigator.serviceWorker.ready).active.postMessage({fetch:n,version:webVersion},[c.port2])
})}
async function webFill(){
 if(web.busy)return
 web.busy=true
 do{
  web.refill=false
  const before=web.left
  Object.assign(web,await webAsk(web.wait?0:40))
  // One lost download is normal on Wi-Fi. It asks again after 1, 2, 4 … 60 seconds, or as soon as the internet is back.
  web.misses=web.problem!=='net'?0:web.left<before?1:web.misses+1
  webShow()
  if(web.misses)await new Promise(ok=>{web.wake=ok;setTimeout(ok,Math.min(60000,500*2**web.misses))})
 }while(web.refill||(web.left&&web.problem!=='full'&&!web.wait))
 web.busy=false
}
// A newer version is already on the device: change to it now, if he has not started anything.
async function webNewer(){
 const {version}=await webAsk(0)
 if(!version||version===webVersion||web.touched||sessionStorage.nileTried===version)return false
 sessionStorage.nileTried=version;location.reload();return true
}
// The active worker may still have recordings to save even when the old game
// is open and must not reload. If a previous fill is busy, ask again afterwards.
async function webChanged(){
 if(await webNewer()||!web.started)return
 web.refill=true
 web.wake?.()
 webFill()
}
async function webStart(){
 if(!('serviceWorker' in navigator))return
 addEventListener('pointerdown',()=>{web.touched=true},{once:true,capture:true})
 navigator.serviceWorker.addEventListener('controllerchange',webChanged)
 await navigator.serviceWorker.register('sw.js')
 if(await webNewer())return
 navigator.storage?.persist?.()
 // On mobile data the big download waits for a tap.
 const net=navigator.connection
 web.wait=!!(net&&(net.saveData||net.type==='cellular'))
 web.started=true
 webFill()
}
addEventListener('online',()=>{web.wake?.();if(web.left)webFill()})
addEventListener('offline',webShow)
webStart().catch(()=>{})
