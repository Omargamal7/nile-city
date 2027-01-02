// Zoo UI: only revealed server state, no economic mutation here.
;(()=>{'use strict'
 const items={
  'paw-print':['🐾','Paw Print'],'leaf-badge':['🍃','Leaf Badge'],'safari-compass':['🧭','Safari Compass'],'feather-pin':['🪶','Feather Pin'],'golden-star':['🌟','Golden Zoo Star']
 };
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const label=id=>items[id]?.[1]||'Collectible';
 const chip=id=>items[id]?'<span class="zoo-chip" title="'+label(id)+'">'+items[id][0]+' '+label(id)+'</span>':'';
 const btn=(text,a,extra='')=>'<button type="button" data-zoo="'+a+'" '+extra+'>'+text+'</button>';
 const blank=()=>({available:true,runsUsed:0,run:0,version:0,level:0,checkpoint:0,state:'ready',pending:0,pendingItems:[],awarded:0,awardedItems:[],history:[],gallery:[]});
 let disposeMount=null;
 function dispose(){if(disposeMount){disposeMount();disposeMount=null}}
 function mount(root,{onBack}){
  dispose();let alive=true,busy=false,round=null,phase='choose',message='';
  const account=typeof NileAccount==='object'&&NileAccount.isSignedIn();
  const identity=account?NileAccount.getProfile()?.id:null,grade=account?NileAccount.getProfile()?.grade:null;
  const same=()=>alive&&(!account||(NileAccount.isSignedIn()&&NileAccount.getProfile()?.id===identity&&NileAccount.getProfile()?.grade===grade));
  const phaseFor=r=>r?.state==='active'&&r.level>0?'decide':'choose';
  const preview=()=>{round=blank();phase='choose';message='Practice preview only. No coins or collectibles are awarded.';draw()};
  function draw(focus=null){
   if(!same())return;
   const r=round,terminal=r&&['keeper','banked','grand'].includes(r.state),pending=r?.pending??0;
   const last=r?.history?.at(-1),revealed=last&&(phase==='decide'&&!terminal||r.state==='keeper'||r.state==='grand');
   const checkpointHit=r?.state==='active'&&phase==='decide'&&r.level>0&&r.level===r.checkpoint;
   const outcome=checkpointHit?'🛟 Safe checkpoint '+r.level+'! All gifts through this level are secured. You can collect & finish or continue.':!revealed?'':last.kind==='keeper'?'👮 Meet the friendly zoo keeper! Your run is finished. Safe checkpoint gifts and existing coins are kept.':last.kind==='grand'?'🌟 Level 10! The Golden Zoo Star and grand prize are collected.':last.kind==='coins'?'🎁 '+last.coins+' coins added to your uncollected gifts.':'🎁 You found '+label(last.item)+'.';
   const state=!r?(busy?'Connecting to Zoo…':'Zoo is not ready. Refresh to try again.'):!r.available?'Daily Zoo is not enabled yet.':r.state==='ready'?'Ready for a free run.':terminal?(r.state==='keeper'?'Visit finished. No existing coins were lost.':r.state==='grand'?'Grand prize secured!':'Your gifts have been collected.'):'Level '+Math.min(r.level+(phase==='choose'?1:0),10)+' of 10';
   const doors=r&&r.state==='active'&&phase==='choose'?'<div class="zoo-doors" aria-label="Five zoo doors">'+Array.from({length:5},(_,i)=>btn('<span class="zoo-door" aria-hidden="true"><i></i></span><b>Door '+(i+1)+'</b>','door','data-door="'+i+'" aria-label="Open door '+(i+1)+'"')).join('')+'</div>':'';
   const actions=!r||!r.available?btn('Refresh Zoo','refresh'):r.state==='ready'||terminal?r.runsUsed<2?btn(account?'Start free run '+(r.runsUsed+1):'Start preview','start','class="zoo-primary"'):'<p class="zoo-rest">Both free runs are finished for today. Enjoy the other Light Games.</p>':phase==='decide'?'<div class="zoo-actions">'+btn('Collect &amp; finish','collect','class="zoo-primary"')+(r.level<10?btn('Continue to level '+(r.level+1),'continue'):'')+'</div>':'';
   root.innerHTML='<section class="zoo-shell" aria-labelledby="zoo-title"><div class="zoo-top">'+btn('← Light Games','back')+btn('Refresh','refresh')+'</div><div class="zoo-hero"><div class="zoo-sky" aria-hidden="true">🌴 🦒 🐘 🌴</div><h2 id="zoo-title">Zoo Surprise</h2><p>Five doors. Four safe choices and one friendly keeper at every level. Two free runs each Cairo day, no timer and no entry cost. Uncollected gifts are only for today’s run.</p><p>Collect &amp; finish after any safe level, or continue. Levels 3, 6 and 9 automatically bank your accumulated gifts. If the keeper ends your run, only gifts since your last checkpoint disappear. Level 10 secures 1,000 coins and a Golden Zoo Star. Duplicate badges have no coin value.</p></div>'+
    (!account?'<p class="zoo-preview">Guest preview only · no actual rewards.</p>':'')+
    '<div class="zoo-meter"><span>Free runs: '+(r?.runsUsed??0)+' / 2</span><span>'+esc(state)+'</span></div>'+
    '<div class="zoo-pending"><b>At risk: '+pending.toLocaleString()+' coins</b><div>'+((r?.pendingItems??[]).map(chip).join('')||'No badges yet')+'</div></div>'+
    '<div class="zoo-safe"><b>Safe loot: '+(r?.awarded??0).toLocaleString()+' coins</b><div>'+((r?.awardedItems??[]).map(chip).join('')||'No secured badges yet')+'</div><small>Checkpoint '+(r?.checkpoint??0)+' / 9</small></div>'+
    (outcome?'<p class="zoo-result" role="status">'+esc(outcome)+'</p>':'')+doors+
    (terminal&&r.state!=='keeper'?'<p class="zoo-banked"><b>Collected: '+r.awarded.toLocaleString()+' coins</b> '+r.awardedItems.map(chip).join('')+'</p>':'')+
    actions+'<p class="zoo-note" role="status" aria-live="polite">'+esc(message)+'</p>'+
    '<div class="zoo-gallery"><h3>Your Zoo collection</h3><div>'+Object.keys(items).map(id=>r?.gallery?.includes(id)?chip(id):'<span class="zoo-chip zoo-locked">◇ '+label(id)+' · not collected</span>').join('')+'</div></div></section>';
   root.querySelectorAll('button[data-zoo]').forEach(b=>{if(b.dataset.zoo!=='back')b.disabled=busy});
   if(focus)root.querySelector(focus)?.focus({preventScroll:true});
  }
  async function request(action,extra={}){
   if(!same()||busy)return;
   busy=true;message=action==='status'?'Checking your Zoo progress…':'Checking your choice…';draw();
   const result=await NileAccount.zooRequest(action,extra);
   if(!same())return;
   busy=false;
   if(result?.ok&&result.round){round=result.round;phase=phaseFor(round);message='';draw('[data-zoo="'+(round.state==='active'&&phase==='decide'?'collect':'start')+'"]')}
   else{round=null;message=result?.message||'Zoo is unavailable. Refresh before continuing.';draw('[data-zoo="refresh"]')}
  }
  function local(action,door){
   // A no-reward sample only. No bank, API, or storage access.
   if(action==='start'){round={...blank(),runsUsed:round.runsUsed+1,run:round.runsUsed+1,state:'active'};phase='choose'}
   else if(action==='door'){const r=round,keeper=Math.floor(Math.random()*5);let o;
    if(door===keeper){o={door,kind:'keeper'};r.state='keeper';r.pending=0;r.pendingItems=[]}
    else if(r.level===9){o={door,kind:'grand',coins:1000,item:'golden-star'};r.level=10;r.state='grand';r.awarded+=r.pending+1000;r.awardedItems=[...new Set([...r.awardedItems,...r.pendingItems,'golden-star'])];r.pending=0;r.pendingItems=[]}
    else{const choices=[{kind:'coins',coins:50},{kind:'coins',coins:100},...Object.keys(items).filter(id=>id!=='golden-star').map(item=>({kind:'collectible',item}))];o={door,...choices[Math.floor(Math.random()*choices.length)]};r.level++;r.pending+=o.coins??0;if(o.item)r.pendingItems=[...new Set([...r.pendingItems,o.item])];if([3,6,9].includes(r.level)){r.awarded+=r.pending;r.awardedItems=[...new Set([...r.awardedItems,...r.pendingItems])];r.pending=0;r.pendingItems=[];r.checkpoint=r.level}phase='decide'}r.history.push(o);r.version++
   }else if(action==='collect'){round.state='banked';round.awarded+=round.pending;round.awardedItems=[...new Set([...round.awardedItems,...round.pendingItems])];round.pending=0;round.pendingItems=[]}
   message='Practice preview · no real account rewards.';draw()
  }
  function click(e){
   const b=e.target.closest('button[data-zoo]');if(!b||!root.contains(b)||!same())return;
   const a=b.dataset.zoo;if(a==='back'){onBack();return}if(busy||b.disabled)return;
   if(a==='refresh'){if(account)request('status');else draw();return}
   if(a==='continue'&&round?.state==='active'&&phase==='decide'){phase='choose';message='Choose any of the five doors.';draw('[data-zoo="door"]');return}
   if(a==='start'&&round&&round.runsUsed<2&&round.state!=='active'){if(account)request('start',{day:round.day,run:round.runsUsed+1});else local(a);return}
   if(!round||round.state!=='active')return;
   if(a==='door'&&phase==='choose'){const door=Number(b.dataset.door);if(account)request('open',{day:round.day,run:round.run,version:round.version,door});else local(a,door)}
   if(a==='collect'&&phase==='decide'){if(account)request('collect',{day:round.day,run:round.run,version:round.version});else local(a)}
  }
  root.addEventListener('click',click);disposeMount=()=>{alive=false;root.removeEventListener('click',click)};
  if(account)request('status');else preview();
 }
 window.NileZoo=Object.freeze({mount,dispose});
})()
