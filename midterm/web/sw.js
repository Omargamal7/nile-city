// Keeps the website on the device, so the game opens and speaks without internet.
// web_build.py fills in the names between @ signs below. A changed list makes the browser fetch this file as a new version.
const version='@VERSION@'
const sounds='@SOUNDS@'.split(' ').filter(Boolean)
const pageStore='@OWN@page-'+version,soundStore='@OWN@sounds'
const root=new URL('./',self.location).href
const small=['manifest.webmanifest','icon-192.png','icon-512.png']
const soundUrl=x=>root+'a/'+x+'.mp3'

// The page carries its version near the top. A server that still hands out the old page is asked again.
async function rightPage(cache){
 const r=await fetch(root,{cache})
 if(!r.ok)throw Error('page '+r.status)
 const b=await r.blob(),head=await b.slice(0,3000).text()
 return head.includes('content="'+version+'"')?new Response(b,{headers:{'Content-Type':'text/html; charset=utf-8'}}):null
}
self.addEventListener('install',e=>e.waitUntil((async()=>{
 // The cached response can have good headers but an unreadable body after
 // an offline interval. Retry from the server in that case as well.
 const page=await rightPage('default').catch(()=>null)||await rightPage('reload')
 if(!page)throw Error('The new page is not there yet')
 const c=await caches.open(pageStore)
 await c.put(root,page)
 await c.addAll(small.map(x=>root+x))
 // An update brings only the recordings that are new. A first visit gets them afterwards, with a line that counts.
 let missing=await wanted()
 const previous=(await caches.keys()).some(k=>k.startsWith('@OWN@page-')&&k!==pageStore)
 if(missing.length<sounds.length/2){
  // Do not abandon the update's small download on the first lost request.
  // Keep a previous working page if the small update cannot finish. A first
  // visit or a large download can still be completed later by the open page.
  for(let attempt=0;missing.length&&attempt<4;attempt++){
   const problem=await fetchSounds(missing)
   if(problem!=='net')break
   missing=await wanted()
   if(missing.length&&attempt<3)await new Promise(ok=>setTimeout(ok,500*2**attempt))
  }
  // The already-deployed page may not know how to resume a failed update.
  // Never replace it with a partly saved small update. The next update check
  // retries; already fetched audio remains available, and the old page stays.
  if(previous&&(await wanted()).length){
   await caches.delete(pageStore)
   throw Error('The new recordings are not saved yet')
  }
 }
 // A page that is open goes on as it is. The next time he opens the game it is the new one.
 await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith('@OWN@page-')&&k!==pageStore)await caches.delete(k)
 await self.clients.claim()
})()))

async function wanted(){
 const have=new Set((await (await caches.open(soundStore)).keys()).map(q=>q.url))
 return sounds.filter(x=>!have.has(soundUrl(x)))
}
// Recordings that no page uses any more. Only once the new page is open, because the old one may still play them.
async function tidy(){
 const c=await caches.open(soundStore),mine=new Set(sounds.map(soundUrl))
 for(const q of await c.keys())if(!mine.has(q.url))await c.delete(q)
}
async function fetchSounds(list){
 const c=await caches.open(soundStore),line=[...list];let problem=''
 await Promise.all(Array.from({length:8},async()=>{
  while(line.length&&!problem){
   const u=soundUrl(line.shift())
   try{const r=await fetch(u);if(r.status!==200)throw Error('status '+r.status);await c.put(u,r)}
   catch(err){problem=err.name==='QuotaExceededError'?'full':'net'}
  }}))
 return problem
}
// The open page asks for a handful at a time, so the browser never stops a long download halfway.
self.addEventListener('message',e=>{
 if(e.data?.fetch===undefined)return
 e.waitUntil((async()=>{
  let missing=await wanted(),problem=''
  if(missing.length&&e.data.fetch){problem=await fetchSounds(missing.slice(0,e.data.fetch));missing=await wanted()}
  if(e.data.version===version&&!missing.length)await tidy()
  e.ports[0].postMessage({left:missing.length,all:sounds.length,problem,version})
 })())
})

// A player asks for a part of a recording (Range). The answer from the store must be that part, with status 206.
async function part(request,whole){
 const range=/^bytes=(\d*)-(\d*)$/.exec(request.headers.get('range')||'')
 if(!range)return whole
 const b=await whole.blob(),size=b.size
 const from=range[1]?+range[1]:Math.max(0,size-+range[2]),to=range[1]&&range[2]?Math.min(+range[2],size-1):size-1
 if(from>=size)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+size}})
 return new Response(b.slice(from,to+1),{status:206,headers:{'Content-Type':'audio/mpeg','Accept-Ranges':'bytes','Content-Range':`bytes ${from}-${to}/${size}`,'Content-Length':String(to+1-from)}})
}
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url)
 if(e.request.method!=='GET'||u.origin!==self.location.origin||!u.href.startsWith(root)||u.pathname.startsWith('/api/'))return
 const name=u.href.slice(root.length).split(/[?#]/)[0]
 if(name.startsWith('api/'))return
 if(e.request.mode==='navigate'){
  if(name===''||name==='index.html')e.respondWith(caches.open(pageStore).then(c=>c.match(root)).then(r=>r||fetch(e.request)))
 }else if(/^a\/.+\.mp3$/.test(name))e.respondWith(caches.open(soundStore).then(c=>c.match(root+name)).then(r=>r?part(e.request,r):fetch(e.request)))
 else if(small.includes(name))e.respondWith(caches.open(pageStore).then(c=>c.match(root+name)).then(r=>r||fetch(e.request)))
})
