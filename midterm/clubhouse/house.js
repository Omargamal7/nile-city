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
 const countRoom=r=>[1,2,3,4,5,6].filter(i=>!!clubBank.put[r+':'+i]).length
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
 const renderHome=()=>{
  const ms=missions(),ready=ms.filter(m=>m.ready)
  const roomCounts={pitch:countRoom('pitch'),museum:countRoom('museum'),cafe:countRoom('cafe'),clinic:countRoom('clinic')}
  const wear=clubBank.wear
  const nextM=ms.filter(m=>!m.got).sort((a,b)=>(b.ready-a.ready)||((b.at/b.n)-(a.at/a.n)))[0]
  return `<section class="house hHome">${header('home')}
   <div class="hHeroWrap">${houseClubhouseScene({wear,readyCount:ready.length,gardenCount:countGarden(),roomCounts})}</div>
   <div class="hRoomRow">
    ${Object.entries(ROOM_INFO).map(([id,r])=>`<button type="button" class="hRoomBtn" style="--rc:${r.color}" onclick="houseOpen('${id}')"><strong>${r.short}</strong><span>${roomCounts[id]} / 6</span></button>`).join('')}
   </div>
   <div class="hQuick">
    <button type="button" class="hCardBtn ${ready.length?'hGlow':''}" onclick="houseOpen('missions')">
     <strong>${ready.length?`${ready.length} mission${ready.length>1?'s':''} ready!`:'Missions'}</strong>
     <span>${nextM?`${escH(nextM.title)}`:'See all missions'}</span>
     ${nextM?dots(nextM.at,nextM.n):''}
    </button>
    <button type="button" class="hCardBtn hOutfitBtn" onclick="houseOpen('outfit')">
     ${houseAvatar(wear,46)}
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
   <div class="hOutfitStage">${houseAvatar(wear,130)}<p>Tap an outfit to put it on or take it off.</p></div>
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
      <div class="hGive">${escH(giveText(m.give))}</div>
     </div>
     <div class="hMAct">
      ${m.ready?`<button type="button" class="hBtn hGold" onclick="houseClaim('${escH(m.id)}')">Take it</button>`:m.got?`<span class="hGot">Taken</span>`:''}
      ${!m.got&&!m.ready&&canGo&&gm&&gm!=='*'?`<button type="button" class="hBtn hGo" onclick="houseGo('${escH(gm)}')">Play ${escH(GAME_LABELS[gm]||gm)}</button>`:''}
     </div>
    </article>`
   }).join(''):`<p class="hEmpty">No missions here yet.</p>`}</div>
  </section>`
 }
 const renderRoom=(room)=>{
  const info=ROOM_INFO[room],ownList=(typeof clubThings!=='undefined'?clubThings:[]).filter(t=>t.room===room&&(clubBank.own[t.id]||0)>0)
  const slots=[1,2,3,4,5,6].map(i=>{
   const id=clubBank.put[room+':'+i],t=id?byId(id):null
   return `<button type="button" class="hSlot ${id?'filled':''} ${roomSlot===i?'sel':''}" onclick="housePickSlot('${room}',${i})" aria-label="${info.slots[i-1]}${t?': '+t.name:', empty'}">
    ${id&&houseArt[id]?houseArt[id]:`<span class="hPlus">+</span>`}
    <small>${t?escH(t.name):escH(info.slots[i-1])}</small>
   </button>`
  }).join('')
  const picker=roomSlot?`<div class="hPicker">
   <div class="hSpread"><strong>${escH(info.slots[roomSlot-1])}</strong><button type="button" class="hBtn" onclick="houseCloseSlot('${room}')">Done</button></div>
   <div class="hPickRow">
    ${clubBank.put[room+':'+roomSlot]?`<button type="button" class="hBtn hAlt" onclick="clubBank.set('${room}:${roomSlot}',null);houseOpen('${room}')">Pick up</button>`:''}
    ${ownList.map(t=>{
     const left=clubBank.left(t.id),here=clubBank.put[room+':'+roomSlot]===t.id
     return `<button type="button" class="hPickItem ${here?'on':''}" ${(left<1&&!here)?'disabled':''} onclick="clubBank.set('${room}:${roomSlot}','${t.id}');houseCloseSlot('${room}')">
      <div class="hMini">${houseArt[t.id]||''}</div><span>${escH(t.name)}</span>
     </button>`
    }).join('')}
    ${!ownList.length?`<p class="hEmpty">You own nothing for this room yet. <button type="button" class="hLink" onclick="houseOpen('shop')">Open Shop</button></p>`:''}
   </div>
  </div>`:''
  return `<section class="house">${header('home')}
   <div class="hSpread"><h2>${info.name}</h2><button type="button" class="hBtn" onclick="houseOpen('home')">House</button></div>
   <div class="hRoomStage">${houseRoomBackdrop(room)}<div class="hSlots">${slots}</div></div>
   ${picker}
  </section>`
 }
 const renderGarden=()=>{
  const all=(typeof clubThings!=='undefined'?clubThings:[]).filter(t=>t.room==='garden'&&t.kind===gardenCat&&(clubBank.own[t.id]||0)>0)
  const tSel=houseGarden.tool
  return `<section class="house">${header('garden')}
   <div class="hSpread"><h2>Garden</h2><button type="button" class="hBtn" onclick="houseOpen('shop')">Get more</button></div>
   <p class="hNote" id="hGardenNote" role="status">Pick from the tray, then tap the garden. Tap an animal with no tool to play!</p>
   <div class="hGardenBox" id="hGardenMount"></div>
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
   <div class="hFilter">${cats.map(([k,l])=>`<button type="button" class="hChip ${shopCat===k?'on':''}" onclick="houseSetSCat('${k}')">${l}</button>`).join('')}</div>
   <div class="hGrid">${list.map(t=>{
    const own=clubBank.own[t.id]||0,miss=Math.max(0,t.price-clubBank.coins),isOnceOwned=t.once&&own>0
    const slot=houseWearSlot[t.id]
    const btn=isOnceOwned?(slot?`<button type="button" class="hBtn ${wear[slot]===t.id?'hAlt':'hGo'}" onclick="clubBank.dress('${slot}',${wear[slot]===t.id?'null':`'${t.id}'`});houseOpen('shop')">${wear[slot]===t.id?'Wearing':'Wear'}</button>`:`<span class="hGot">Owned</span>`)
     :miss>0?`<span class="hMiss">${miss} more coins</span>`
     :`<button type="button" class="hBtn hGold" onclick="houseBuy('${t.id}')">Get · ${t.price}</button>`
    return `<article class="hTile ${isOnceOwned?'hOwned':''}">
     <div class="hPic">${houseArt[t.id]||''}</div>
     <b>${escH(t.name)}${t.many>1?` <small>×${t.many}</small>`:''}</b>
     <span class="hPrice">${houseCoinIcon(16)} ${t.price}${own?` · Own ${own}`:''}</span>
     ${btn}
    </article>`
   }).join('')}</div>
  </section>`
 }

 window.houseOpen=(view='home')=>{
  if(curView==='garden'&&view!=='garden')houseGarden.destroy()
  // The same screen drawn again stays where he was, down the page and along the rows of buttons.
  const same=view===curView&&document.querySelector('.house'),top=same?scrollY:0,along=same?[...document.querySelectorAll('.house .hFilter,.house .hTrayItems')].map(e=>e.scrollLeft):[]
  if(view!==curView)roomSlot=0
  curView=view
  const html=view==='missions'?renderMissions()
   :view==='garden'?renderGarden()
   :view==='shop'?renderShop()
   :view==='outfit'?renderOutfit()
   :ROOM_INFO[view]?renderRoom(view)
   :renderHome()
  revMain('house',html)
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
 window.houseSetGCat=c=>{gardenCat=c;houseGarden.select(null);houseOpen('garden')}
 window.houseGardenTool=t=>{houseGarden.select(t);document.querySelectorAll('.hTray .hChip,.hTray .hTrayBtn').forEach(b=>b.classList.remove('on'));houseOpen('garden')}
 window.housePickSlot=(r,i)=>{roomSlot=i;houseOpen(r)}
 window.houseCloseSlot=r=>{roomSlot=0;houseOpen(r)}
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
