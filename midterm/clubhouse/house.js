// Clubhouse, missions, rooms, player outfits, calm shop, and in-game mission strip/toast.
// Uses clubBank, clubThings, houseArt, houseGarden, revMain, revBtn.
;(()=>{
 const sound=typeof clubSounds==='function'?clubSounds(()=>shelf().sound!==false):{sfx(){}}
 // The small Lessons page holds only the games that a lesson opens. Missions of the others stay away there.
 const here=g=>g==='*'||typeof pilotSmall==='undefined'||!pilotSmall||Object.values(lessons).some(o=>lessonGames(o).some(x=>x.game===g))||g==='kit'
 const missions=game=>clubBank.missions(game).filter(m=>[].concat(m.game).some(here))
 let curView='home',shopCat='block',gardenCat='block',missionFilter='top',roomSlot=0,toastTimer=0
 const ROOM_INFO={
  pitch:{name:'Pitch & Kit Locker',short:'Pitch',color:'#58ba4a',slots:['Shelf left','Wall board','Corner','Trophy spot','Ball stand','Bench']},
  museum:{name:'History Museum',short:'Museum',color:'#e6b163',slots:['Pedestal 1','Display wall','Table left','Table right','Centerpiece','Corner']},
  cafe:{name:'Nile Diner',short:'Diner',color:'#ff8a5b',slots:['Counter','Wall sign','Seating','Oven spot','Glow sign','Outside']},
  clinic:{name:'Training Clinic',short:'Clinic',color:'#62d0f7',slots:['Supply shelf','Floor mat','Display','Water spot','Wall screen','Workout']}
 }
 const GAME_LABELS={
  '*':'Any game','penalty-shootout':'Penalty Shootout','plural-crafting':'Plural Crafting','spot-the-foul':'Spot the Foul',
  'egypt-treasure-map':'Treasure Map','era-draft-league':'Era Draft','match-weather-report':'Match Weather',
  'build-a-baller':'Build-a-Baller','team-doctor':'Team Doctor',kit:'Kit Room',mine:'Word Mine',egypt:'Egypt Craft',
  glitch:'Time Glitch',film:'Film Studio',cafe:'Nile Diner',pilot:'Rescue Egypt'
 }
 const escH=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
 const byId=id=>(typeof clubThings!=='undefined'?clubThings:[]).find(t=>t.id===id)
 const dots=(at,total)=>{
  const n=Math.min(Math.max(total||1,1),10)
  const filled=total>10?Math.round((at/total)*n):at
  return `<span class="hDots" role="img" aria-label="${at} of ${total}">${Array.from({length:n},(_,i)=>`<i class="${i<filled?'on':''}"></i>`).join('')}</span>`
 }
 const countRoom=r=>spots.filter(i=>!!clubBank.put[r+':'+i]).length
 const countGarden=()=>Object.keys(clubBank.put).filter(k=>k.startsWith('garden:')).length
 const header=(active)=>{
  const ready=missions().filter(m=>m.ready).length
  const navBtn=(id,label,badge='')=>`<button type="button" class="hTab ${active===id?'on':''}" onclick="houseOpen('${id}')">${label}${badge?`<span class="hBadge">${badge}</span>`:''}</button>`
  return `<div class="hTop">
   ${typeof home==='function'?`<button type="button" class="hBtn hBack" onclick="home()">${typeof icon==='function'?icon('back',17):''} Learn Mode</button>`:''}
   <div class="hCoins" aria-label="${clubBank.coins} coins">${houseCoinIcon(24)}<span>${clubBank.coins}</span></div>
   <div class="hNav" role="navigation" aria-label="Clubhouse">
    ${navBtn('home','House')}
    ${navBtn('missions','Missions',ready?String(ready):'')}
    ${navBtn('garden','Garden')}
    ${navBtn('shop','Shop')}
   </div>
  </div>`
 }
 let myHomeMounted=null
 const myHomeReady=()=>typeof NileHomeUI!=='undefined'&&typeof NileHomeEngine!=='undefined'&&typeof NileHomeArt!=='undefined'&&typeof NileHomeThree!=='undefined'&&typeof NileHomeHost!=='undefined'
 const renderMyHome=()=>'<section class="house"><div id="hMyHomeMount"></div></section>'
 const myHomeEntry=()=>myHomeReady()?'<button type="button" class="hCardBtn hMyHomeEntry" data-go="myhome"><strong>🏡 My Home</strong><span>Walk, furnish and relax in your own home</span></button>':''
 const renderHome=()=>{
  const ms=missions(),ready=ms.filter(m=>m.ready)
  const roomCounts={pitch:countRoom('pitch'),museum:countRoom('museum'),cafe:countRoom('cafe'),clinic:countRoom('clinic')}
  const wear=clubBank.wear
  const nextM=ms.filter(m=>!m.got).sort((a,b)=>(b.ready-a.ready)||((b.at/b.n)-(a.at/a.n)))[0]
  return `<section class="house hHome">${header('home')}
   <div class="hHeroWrap">${houseClubhouseScene({wear,style:design(),readyCount:ready.length,gardenCount:countGarden(),roomCounts})}</div>
   ${myHomeEntry()}
   ${typeof NileLightGames!=='undefined'?'<button type="button" class="hCardBtn hMyHomeEntry" data-go="lightgames"><strong>🧩 Light Games</strong><span>Water Sort, Block Fit and Zoo Surprise · no entry cost</span></button>':''}
   <div class="hRoomRow">
    ${Object.entries(ROOM_INFO).map(([id,r])=>`<button type="button" class="hRoomBtn" style="--rc:${r.color}" onclick="houseOpen('${id}')"><strong>${r.short}</strong><span>${roomCounts[id]} / 12</span></button>`).join('')}
   </div>
   <div class="hQuick">
    <button type="button" class="hCardBtn ${ready.length?'hGlow':''}" onclick="houseOpen('missions')">
     <strong>${ready.length?`${ready.length} mission${ready.length>1?'s':''} ready!`:'Missions'}</strong>
     <span>${nextM?`${escH(nextM.title)}`:'See all missions'}</span>
     ${nextM?dots(nextM.at,nextM.n):''}
    </button>
    <button type="button" class="hCardBtn hOutfitBtn" onclick="houseOpen('outfit')">
     ${houseAvatar(wear,64,design())}
     <div><strong>Player</strong><span>Change outfit</span></div>
    </button>
   </div>
  </section>`
 }
 const renderOutfit=()=>{
  const wear=clubBank.wear,list=(typeof clubThings!=='undefined'?clubThings:[]).filter(t=>t.kind==='wear')
  const owned=list.filter(t=>(clubBank.own[t.id]||0)>0)
  return `<section class="house">${header('home')}
   <div class="hSpread"><h2>Player outfit</h2><button type="button" class="hBtn" onclick="houseOpen('home')">Back</button></div>
   <div class="hOutfitStage">${houseAvatar(wear,210,design())}<div class="hTools">${cycle('hair',['Waves','Curls','Crop'])}${cycle('skin',['Honey','Bronze','Umber','Peach'])}${cycle('specs',['No glasses','Glasses'])}</div><p>Tap an outfit to put it on or take it off.</p></div>
   <div class="hGrid">${owned.length?owned.map(t=>{
    const slot=houseWearSlot[t.id]||'kit',on=wear[slot]===t.id
    return `<div class="hTile ${on?'hOwned':''}"><div class="hPic">${houseArt[t.id]||''}</div><b>${escH(t.name)}</b><button type="button" class="hBtn ${on?'hAlt':'hGo'}" onclick="clubBank.dress('${slot}',${on?'null':`'${t.id}'`});houseOpen('outfit')">${on?'Take off':'Wear'}</button></div>`
   }).join(''):`<p class="hEmpty">You have no outfits yet. Visit the Shop to pick one with coins!</p><button type="button" class="hBtn hGo" onclick="houseOpen('shop')">Go to Shop</button>`}</div>
  </section>`
 }
 const renderMissions=()=>{
  const all=missions()
  const games=[...new Set(all.map(m=>Array.isArray(m.game)?m.game[0]:m.game))]
  let list=all.slice()
  if(missionFilter!=='top')list=list.filter(m=>[].concat(m.game).includes(missionFilter))
  list.sort((a,b)=>{
   if(a.got!==b.got)return a.got-b.got
   if(a.ready!==b.ready)return b.ready-a.ready
   if(!!a.daily!==!!b.daily)return (b.daily?1:0)-(a.daily?1:0)
   return (b.at/(b.n||1))-(a.at/(a.n||1))
  })
  // Eighty cards at once would bury the good ones. Show what is ready and the five nearest.
  if(missionFilter==='top'){const open=list.filter(m=>!m.got&&!m.ready),near=open.filter(m=>m.daily||m.at>0);list=[...list.filter(m=>m.ready),...(near.length>4?near:[...near,...open.filter(m=>!near.includes(m))]).slice(0,5)]}
  const canGo=typeof houseGo==='function'
  const giveText=g=>{
   const parts=[];if(g?.coins)parts.push(`+${g.coins} coins`)
   if(g?.thing){const t=byId(g.thing);parts.push((g.many>1?g.many+'× ':'')+(t?.name||g.thing))}
   return parts.join(' · ')
  }
  return `<section class="house">${header('missions')}
   <div class="hSpread"><h2>Missions</h2><span class="hSub">${all.filter(m=>m.got).length} done</span></div>
   <div class="hFilter">
    <button type="button" class="hChip ${missionFilter==='top'?'on':''}" onclick="houseSetMFilter('top')">Best next</button>
    ${games.map(g=>`<button type="button" class="hChip ${missionFilter===g?'on':''}" onclick="houseSetMFilter('${escH(g)}')">${escH(GAME_LABELS[g]||g)}</button>`).join('')}
   </div>
   <div class="hMissions">${list.length?list.map(m=>{
    const gm=Array.isArray(m.game)?m.game[0]:m.game
    return `<article class="hMCard ${m.ready?'hReady':''} ${m.got?'hDone':''}">
     <div class="hMHead">
      <div><strong>${escH(m.title)}</strong>${m.daily?'<span class="hDaily">Today</span>':''}</div>
      ${m.give?.thing&&houseArt[m.give.thing]?`<div class="hMini">${houseArt[m.give.thing]}</div>`:''}
     </div>
     <p>${escH(m.tell||'')}</p>
     <div class="hMFoot">
      <div class="hProg">${dots(m.at,m.n)}<small>${m.at} / ${m.n}</small></div>
      <div class="hGive">${escH(m.got?'Reward taken':giveText(m.give))}</div>
     </div>
     <div class="hMAct">
      ${m.ready?`<button type="button" class="hBtn hGold" onclick="houseClaim('${escH(m.id)}')">Take it</button>`:m.got?`<span class="hGot">Taken</span>`:''}
      ${!m.got&&!m.ready&&canGo&&gm&&gm!=='*'?`<button type="button" class="hBtn hGo" onclick="houseGo('${escH(gm)}')">Play ${escH(GAME_LABELS[gm]||gm)}</button>`:''}
     </div>
    </article>`
   }).join(''):`<p class="hEmpty">No missions here yet.</p>`}</div>
  </section>`
 }
 // The six original keys stay exactly where they were. Extra spaces fill the
 // rest of the floor. Only the location changes when two pieces trade places.
 const spots=[1,2,3,4,5,6,7,8,9,10,11,12]
 let placing='',moving=false,preview=false
 const resetTools=()=>{roomSlot=0;placing='';moving=false;preview=false}
 const design=()=>shelf().house?.design
 const choice=(key,n)=>{
  const v=design()?.[key]
  return Number.isInteger(v)&&v>=0&&v<n?v:0
 }
 const cycle=(key,options)=>`<button class="hBtn" onclick="houseStyle('${key}',${options.length})">${options[choice(key,options.length)]} ↻</button>`
 window.houseStyle=(key,n)=>{
  const h=shelf().house
  if(!h.design||typeof h.design!=='object'||Array.isArray(h.design))h.design={}
  h.design[key]=(choice(key,n)+1)%n
  saveClub();houseOpen(curView)
 }
 const renderRoom=room=>{
  const info=ROOM_INFO[room],put=clubBank.put,own=clubBank.own
  const available=clubThings.filter(t=>t.kind==='place'&&t.room===room&&own[t.id]&&clubBank.left(t.id)>0)
  const selected=byId(put[room+':'+roomSlot])
  const slots=spots.map(i=>{
   const id=put[room+':'+i],t=byId(id)
   if(!t&&preview)return ''
   const row=Math.floor((i-1)/4),col=(i-1)%4
   const x=50+(col-1.5)*(20+row*1.7),y=41+row*22
   const name=info.slots[i-1]||'Floor '+i
   const active=i===roomSlot
   return `<button class="hSpot ${t?'filled':''} ${active?'sel':''}" style="left:${x}%;top:${y}%;width:${19+row*1.6}%" data-spot="${i}" aria-label="${name}${t?': '+escH(t.name):', empty'}" onclick="houseTarget(${i})">
    ${t?houseFurniture(t,choice('angle-'+t.id,3)):'<span>+</span>'}
   </button>`
  }).join('')
  const action=(label,code)=>`<button class="hBtn" onclick="${code}">${label}</button>`
  const prompt=placing?'Place '+byId(placing).name+' · tap + or replace a piece':
   moving?'Tap + to move or a piece to swap':selected?selected.name:roomSlot?'Choose a piece below':available.length?'Tap + or choose from your inventory':countRoom(room)?'Tap a piece to move, turn or store it':'Visit the shop or style your room below'
  return `<section class="house hBuilder">${header('home')}
   <div class="hSpread"><h2>${info.name}</h2>${action(preview?'Edit':'View','houseTool(\'view\')')}</div>
   <div class="hRoomStage ${moving||placing?'aim':''}">${houseRoomBackdrop(room,choice(room+'Light',3),choice(room+'Floor',3),choice(room+'Rug',3))}${slots}</div>
   ${preview?'':`<div class="hPicker">
    <div class="hSpread"><strong role="status">${escH(prompt)}</strong>
    ${roomSlot||placing?action('Cancel',"houseTool('reset')"):''}</div>
    ${selected&&!moving?`<div class="hTools">${action('Move / swap',"houseTool('move')")}${action('Turn',"houseStyle('angle-"+selected.id+"',3)")}<button class="hBtn" aria-label="Pick up" title="Store in inventory" onclick="houseTool('store')">Store</button></div>`:''}
    ${moving?'':`<div class="hSpread"><b>${selected?'Replace & store current':'Inventory'}</b>${action('Shop for room',"houseRoomShop()")}</div>
    <div class="hPickRow">${available.map(t=>`<button class="hPickItem ${placing===t.id?'on':''}" onclick="houseChoose('${t.id}')" aria-label="${escH(t.name)}"><div class="hMini">${houseArt[t.id]}</div>${escH(t.name)}</button>`).join('')||'<span>Nothing in storage for this room.</span>'}</div>`}
    <div class="hTools">${cycle(room+'Light',['Day','Sunset','Night'])}${cycle(room+'Floor',['Original','Oak','Slate'])}${cycle(room+'Rug',['No rug','Sun rug','River rug'])}</div>
   </div>`}
  </section>`
 }
 window.houseTool=tool=>{
  if(tool==='move')moving=true
  else{
   const view=tool==='view'&&!preview
   if(tool==='store')clubBank.set(curView+':'+roomSlot,null)
   resetTools();preview=view
  }
  houseOpen(curView)
 }
 window.houseTarget=i=>{
  const key=curView+':'+i
  if(moving||placing){
   const ok=moving?clubBank.moveFurniture(curView,roomSlot,i):clubBank.set(key,placing)
   if(ok)sound.sfx('craft')
   resetTools()
  }else{preview=false;roomSlot=i}
  houseOpen(curView)
 }
 window.houseChoose=id=>{
  const t=byId(id)
  if(!t||t.room!==curView||t.kind!=='place'||clubBank.left(id)<1)return
  placing=id
  if(roomSlot)houseTarget(roomSlot)
  else{
   houseOpen(curView)
   document.querySelector('.hRoomStage').scrollIntoView({block:'nearest'})
  }
 }
 window.houseFurnish=id=>{
  const t=byId(id)
  if(!t||t.kind!=='place'||!clubBank.own[id])return
  resetTools()
  if(clubBank.left(id)>0)placing=id
  else roomSlot=spots.find(i=>clubBank.put[t.room+':'+i]===id)||0
  houseOpen(t.room,true)
 }
 window.houseRoomShop=()=>{
  const lastRoom=curView
  shopCat='room';houseOpen('shop')
  document.querySelector('.hTile[data-room="'+lastRoom+'"]')?.scrollIntoView({block:'start'})
 }
 const renderGarden=()=>{
  const all=(typeof clubThings!=='undefined'?clubThings:[]).filter(t=>t.room==='garden'&&t.kind===gardenCat&&(clubBank.own[t.id]||0)>0)
  const tSel=houseGarden.tool,level=clubBank.blockGardenLevel,size=houseGarden.size,price=houseGarden.prices[level+1],signed=typeof NileAccount==='object'&&NileAccount.isSignedIn();
  return `<section class="house">${header('garden')}
   <div class="hSpread"><h2>Garden</h2><button type="button" class="hBtn" onclick="houseOpen('shop')">Get more</button></div>
   <p class="hNote" id="hGardenNote" role="status">Pick from the tray, then tap the garden. Tap an animal with no tool to play!</p>
   <div class="hGardenControls"><div><b>${size} × ${size} garden</b> · ${size*size} building tiles<br><small>${level===3?'Fully expanded':signed?'Next: '+(size+2)+' × '+(size+2):'Sign in to buy more land'}</small></div><button type="button" id="hGardenZoom" class="hBtn" aria-pressed="${houseGarden.zoomed}" onclick="houseGarden.toggleZoom()">${houseGarden.zoomed?'Fit garden':'Zoom to build'}</button></div>
   <div class="hGardenBox" id="hGardenMount"></div>
   <div class="hGardenExpand"><span>${level===3?'All three expansions owned.':(signed?'Expand to '+(size+2)+' × '+(size+2)+' · '+price.toLocaleString()+' coins':'Sign in to expand. Your existing garden stays free.')}</span>${level<3&&signed?`<button type="button" class="hBtn hGold" id="hGardenExpand" onclick="houseExpandBlockGarden(${level+1})" ${clubBank.coins<price?'disabled':''}>${clubBank.coins<price?'Save more coins':'Expand garden'}</button>`:''}</div>
   <div class="hTray">
    <div class="hFilter">
     <button type="button" class="hChip ${!tSel?'on':''}" aria-pressed="${!tSel}" onclick="houseGardenTool(null)">Pet</button>
     <button type="button" class="hChip ${tSel==='pickup'?'on':''}" aria-pressed="${tSel==='pickup'}" onclick="houseGardenTool('pickup')">Pick up</button>
     <span class="hBar" aria-hidden="true"></span>
     ${[['block','Blocks'],['plant','Plants'],['animal','Animals']].map(([k,l])=>`<button type="button" class="hChip hCat ${gardenCat===k?'on':''}" aria-pressed="${gardenCat===k}" onclick="houseSetGCat('${k}')">${l}</button>`).join('')}
    </div>
    <div class="hTrayItems">${all.length?all.map(t=>{
     const left=clubBank.left(t.id),on=tSel===t.id
     return `<button type="button" class="hTrayBtn ${on?'on':''}" data-item="${t.id}" onclick="houseGardenTool('${t.id}')">
      <div class="hMini">${houseArt[t.id]||''}</div><span>${escH(t.name)}</span><small>${left} left</small>
     </button>`
    }).join(''):`<p class="hEmpty">No ${gardenCat}s yet. Earn coins in games and visit the Shop!</p>`}</div>
   </div>
  </section>`
 }
 const renderShop=()=>{
  const all=typeof clubThings!=='undefined'?clubThings:[]
  const cats=[['block','Blocks'],['plant','Plants'],['animal','Animals'],['room','Rooms'],['wear','Outfits']]
  const list=all.filter(t=>shopCat==='room'?t.kind==='place':t.kind===shopCat)
  const wear=clubBank.wear
  return `<section class="house">${header('shop')}
   <div class="hSpread"><h2>Shop</h2><span class="hSub">Calm prices · keep forever</span></div>
   ${myHomeReady()?'<button type="button" class="hCardBtn hMyHomeEntry" data-go="myhome"><strong>🏡 My Home furniture collections</strong><span>Open My Home, then tap Furnish to buy, style and place furniture.</span></button>':''}
   <div class="hFilter">${cats.map(([k,l])=>`<button type="button" class="hChip ${shopCat===k?'on':''}" onclick="houseSetSCat('${k}')">${l}</button>`).join('')}</div>
   <div class="hGrid">${list.map(t=>{
    const own=clubBank.own[t.id]||0,miss=Math.max(0,t.price-clubBank.coins),isOnceOwned=t.once&&own>0
    const slot=houseWearSlot[t.id]
    const btn=isOnceOwned?(slot?`<button type="button" class="hBtn ${wear[slot]===t.id?'hAlt':'hGo'}" onclick="clubBank.dress('${slot}',${wear[slot]===t.id?'null':`'${t.id}'`});houseOpen('shop')">${wear[slot]===t.id?'Wearing':'Wear'}</button>`:`<span class="hGot">Owned</span><button class="hBtn hGo" onclick="houseFurnish('${t.id}')">${clubBank.left(t.id)?'Place':'Find'} · ${ROOM_INFO[t.room].short}</button>`)
     :miss>0?`<span class="hMiss">${miss} more coins</span>`
     :`<button type="button" class="hBtn hGold" onclick="houseBuy('${t.id}')">Get · ${t.price}</button>`
    return `<article data-room="${t.room}" class="hTile ${isOnceOwned?'hOwned':''}">
     <div class="hPic">${houseArt[t.id]||''}</div>
     <b>${escH(t.name)}${t.many>1?` <small>×${t.many}</small>`:''}</b>
     <span class="hPrice">${houseCoinIcon(16)} ${t.price}${own?` · Own ${own}`:''}</span>
     ${btn}
    </article>`
   }).join('')}</div>
  </section>`
 }

 window.houseDestroy=()=>{
  if(typeof NileLightGames!=='undefined')NileLightGames.dispose()
  if(myHomeMounted){myHomeMounted.dispose();myHomeMounted=null}
  if(typeof houseGarden!=='undefined'&&houseGarden.destroy)houseGarden.destroy()
  if(toastTimer){clearTimeout(toastTimer);toastTimer=0}
  document.getElementById('houseToast')?.remove()
  curView='home';resetTools()
 }
 window.houseOpen=(view='home',keepTools=false)=>{
  if(typeof NileLightGames!=='undefined')NileLightGames.dispose()
  if(view==='lightgames'&&typeof NileLightGames==='undefined')view='home'
  if(myHomeMounted){myHomeMounted.dispose();myHomeMounted=null}
  if(view==='myhome'&&!myHomeReady())view='home'
  if(curView==='garden'&&view!=='garden')houseGarden.destroy()
  // The same screen drawn again stays where he was, down the page and along the rows of buttons.
  const same=view===curView&&document.querySelector('.house'),top=same?scrollY:0,along=same?[...document.querySelectorAll('.house .hFilter,.house .hTrayItems')].map(e=>e.scrollLeft):[]
  if(same&&view==='garden')houseGarden.captureView();
  if(view!==curView&&!keepTools)resetTools()
  curView=view
  const html=view==='myhome'?renderMyHome()
   :view==='lightgames'?'<section class="house"><div id="hLightGamesMount"></div></section>'
   :view==='missions'?renderMissions()
   :view==='garden'?renderGarden()
   :view==='shop'?renderShop()
   :view==='outfit'?renderOutfit()
   :ROOM_INFO[view]?renderRoom(view)
   :renderHome()
  revMain('house',html)
  if(view==='lightgames'){NileLightGames.mount(document.getElementById('hLightGamesMount'),{onBack:()=>houseOpen('home')});return}
  if(view==='myhome'){
   const place=document.getElementById('hMyHomeMount')
   try{
    myHomeMounted=NileHomeUI.mount(place,{THREE:NileHomeThree,layout:NileHomeLayout,catalog:NileHomeCatalog,art:NileHomeArt,engine:NileHomeEngine,host:clubBank.homeHost(),onBack:()=>houseOpen('home'),onExpand:(area='garden')=>{houseOpen('myhome');myHomeMounted?.controller.cameraArea?.(area)}})
   }catch(e){
    if(myHomeMounted){myHomeMounted.dispose();myHomeMounted=null}
    const webgl=e?.code==='webgl-unavailable'
    const card=document.createElement('section');card.className='hHomeFallback';card.setAttribute('aria-labelledby','hHomeFallbackTitle');card.setAttribute('data-reason',webgl?'webgl':'load')
    const badge=document.createElement('span');badge.className='hHomeFallbackBadge';badge.textContent='🏡';badge.setAttribute('aria-hidden','true')
    const heading=document.createElement('h2');heading.id='hHomeFallbackTitle';heading.tabIndex=-1;heading.textContent='My Home is taking a break'
    const explanation=document.createElement('p');explanation.textContent=webgl?'This browser could not start WebGL 2, which the 3D home needs. You can try again or use a browser with graphics acceleration enabled.':'My Home could not load this time. You can try opening it again.'
    const safe=document.createElement('p');safe.className='hHomeFallbackSafe';safe.textContent='Your coins, furniture and progress are safe. The original clubhouse and garden still work.'
    const actions=document.createElement('div');actions.className='hHomeFallbackActions'
    for(const [label,view,primary] of [['Try My Home again','myhome',true],['Return to clubhouse','home',false],['Open original garden','garden',false]]){
      const b=document.createElement('button');b.type='button';b.className='hBtn'+(primary?' hGold':'');b.textContent=label;b.onclick=()=>houseOpen(view);actions.append(b)
    }
    card.append(badge,heading,explanation,safe,actions);place.replaceChildren(card);heading.focus()
   }
   return
  }
  if(same){document.querySelectorAll('.house .hFilter,.house .hTrayItems').forEach((e,i)=>{e.scrollLeft=along[i]||0});if(view!=='garden')scrollTo(0,top)}
  // Bind clickable doors inside clubhouse SVG
  document.querySelectorAll('.house [data-go]').forEach(el=>{
   const go=()=>houseOpen(el.dataset.go)
   el.addEventListener('click',go)
   el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();go()}})
  })
  if(view==='garden'){
   const mount=document.getElementById('hGardenMount')
   if(mount)houseGarden.mount(mount,msg=>{const n=document.getElementById('hGardenNote');if(n)n.textContent=msg;houseRefreshTray()},sound.sfx)
   if(same)scrollTo(0,top)
  }
 }
 window.houseRefreshTray=()=>{
  document.querySelectorAll('.house .hTrayBtn').forEach(b=>{
   const id=b.dataset.item,s=b.querySelector('small');if(id&&s)s.textContent=clubBank.left(id)+' left'
  })
 }
 window.houseSetMFilter=f=>{missionFilter=f;houseOpen('missions')}
 window.houseSetSCat=c=>{shopCat=c;houseOpen('shop')}
 window.houseRefreshBlockGarden=()=>{if(curView==='garden'&&document.getElementById('hGardenMount'))houseOpen('garden',true)};
 window.houseExpandBlockGarden=async level=>{
  const btn=document.getElementById('hGardenExpand'),note=document.getElementById('hGardenNote'),price=houseGarden.prices[level];
  if(!btn||btn.disabled||!price||!NileAccount.isSignedIn())return;
  if(clubBank.blockGardenLevel+1!==level){houseRefreshBlockGarden();const fresh=document.getElementById('hGardenNote');if(fresh)fresh.textContent='Your Garden changed in another tab. Choose the next expansion shown.';return}
  if(!confirm('Expand your block Garden to '+(10+2*level)+' × '+(10+2*level)+' for '+price.toLocaleString()+' coins? Existing items stay in place.'))return;
  btn.disabled=true;
  try{const result=await NileAccount.expandBlockGarden(level);if(document.getElementById('hGardenExpand')!==btn)return;if(result.ok){houseOpen('garden');return}if(note)note.textContent=result.message||'Purchase not confirmed. Check your cloud save.'}
  finally{if(document.getElementById('hGardenExpand')===btn)btn.disabled=clubBank.coins<price}
 }
 window.houseSetGCat=c=>{gardenCat=c;houseGarden.select(null);houseOpen('garden')}
 window.houseGardenTool=t=>{houseGarden.select(t);document.querySelectorAll('.hTray .hChip,.hTray .hTrayBtn').forEach(b=>b.classList.remove('on'));houseOpen('garden')}
 window.houseClaim=id=>{if(clubBank.claim(id))sound.sfx('coin');houseOpen('missions')}
 window.houseBuy=id=>{if(clubBank.buy(id))sound.sfx('craft');houseOpen('shop')}

 // Compact strip for the bar above a game: max 40px tall, 170px wide.
 window.houseStrip=game=>{
  const ms=missions(game).filter(m=>!m.got)
  if(!ms.length)return ''
  ms.sort((a,b)=>(b.ready-a.ready)||((b.at/(b.n||1))-(a.at/(a.n||1)))||((b.daily?1:0)-(a.daily?1:0)))
  const m=ms[0]
  return `<div class="houseStrip ${m.ready?'ready':''}" role="status" aria-label="${escH(m.title)}: ${m.at} of ${m.n}">`+
   `<span class="hsTitle">${escH(m.title)}</span>${dots(m.at,m.n)}</div>`
 }

 // Short top toast for coins, 2+ in a row, and finished missions. Never takes taps, gone after 2s.
 window.houseToast=what=>{
  if(!what||typeof what!=='object')return
  let msg='',tone=''
  if(what.event==='mission'){msg=`Mission done: ${what.title}!`;tone='gold'}
  else if(what.event==='answer'){
   const parts=[]
   if(what.coins>0)parts.push(`+${what.coins} coins`)
   if(what.row>=2)parts.push(`${what.row} in a row!`)
   if(what.fast)parts.push('Right! Read it slowly to earn coins')
   msg=parts.join(' · ');tone=what.row>=2&&!what.fast?'gold':''
  }else if(what.event==='claim')msg='Got your reward!'
  else return
  if(!msg)return
  let el=document.getElementById('houseToast')
  if(!el){el=document.createElement('div');el.id='houseToast';el.className='houseToast';el.setAttribute('role','status');el.setAttribute('aria-live','polite');document.body.append(el)}
  // Under the bars at the top, so that the way back, the mission and the Lesson button stay free.
  const bar=[...document.querySelectorAll('.matchbar,.scene .intop,.scene .pre')].filter(x=>x.offsetParent).pop(),frame=document.querySelector('#room:not([hidden]) iframe,.pkRoom iframe')
  el.style.top=Math.max(8,Math.round((frame?frame.getBoundingClientRect().top+50:bar?bar.getBoundingClientRect().bottom+4:8)))+'px'
  el.textContent=msg;el.className=`houseToast on ${tone}`
  clearTimeout(toastTimer);toastTimer=setTimeout(()=>{el?.classList.remove('on')},2000)
 }

 // Keep clubhouse live when dev buttons or game events change the bank.
 if(typeof clubBank!=='undefined'&&clubBank.on){
  clubBank.on(what=>{
   houseToast(what)
   if(typeof rView!=='undefined'&&rView==='house'&&document.querySelector('.house')?.offsetParent&&what.event!=='put'&&what.event!=='wear'){
    const coin=document.querySelector('.house .hCoins span');if(coin)coin.textContent=clubBank.coins
    if(curView==='missions'||curView==='home')houseOpen(curView)
   }
  })
 }
})()
