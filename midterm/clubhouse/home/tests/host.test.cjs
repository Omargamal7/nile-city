const fs=require('fs'),vm=require('vm'),assert=require('assert/strict'),path=require('path');
const root=path.resolve(__dirname,'../..');
const initial={house:{coins:1500,own:{'locker-bench':1},put:{'pitch:1':'locker-bench'},wear:{kit:'red-kit'},q:{test:{right:'2026-12-26'}},m:{},day:{}},other:{kept:true}};
let saved=JSON.parse(JSON.stringify(initial)),writes=0;
const ctx=vm.createContext({window:null,shelf:()=>saved,saveClub:()=>writes++,today:()=>'2026-12-27',openPack:{first:true},clubThings:[],clubMissions:[],console});ctx.window=ctx;
for(const f of ['home/catalog/items.js','home/catalog/layout.js','home/adapter/host.js','bank.js'])vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),ctx);
const host=vm.runInContext('clubBank.homeHost()',ctx);
let snap=host.snapshot();assert.equal(snap.coins,1500);assert.equal(snap.state.items.length,6);assert.equal(saved.house.put['pitch:1'],'locker-bench');assert.equal(saved.house.own['locker-bench'],1);assert.equal(writes,1);host.snapshot();assert.equal(writes,1);
saved.house.coins+=3150;assert.equal(host.buy('home-chair'),true);assert.equal(host.snapshot().coins,1150);assert.equal(host.snapshot().available['home-chair'],1);
let s=host.snapshot().state;s.serial++;s.items.push({instanceId:'h7',typeId:'home-chair',x:-1.5,z:1,r:0});assert.equal(host.commit('place',s).ok,true);assert.equal(saved.house.put['home:h7'],'home-chair');assert.equal(host.snapshot().available['home-chair'],0);
let dup=host.snapshot().state;dup.serial++;dup.items.push({instanceId:'h8',typeId:'home-chair',x:-1.5,z:2.4,r:0});assert.equal(host.commit('place',dup).ok,false);assert.equal(host.snapshot().coins,1150);
let move=host.snapshot().state;move.items.find(x=>x.instanceId==='h7').z=2.4;move.items.find(x=>x.instanceId==='h7').r=1;assert.equal(host.commit('move',move).ok,true);let blocked=host.snapshot().state;blocked.items.find(x=>x.instanceId==='h7').x=-4;blocked.items.find(x=>x.instanceId==='h7').z=-3;assert.equal(host.commit('move',blocked).ok,false);
let st=host.snapshot().state;st.items=st.items.filter(x=>x.instanceId!=='h7');assert.equal(host.commit('store',st).ok,true);assert.equal(host.snapshot().available['home-chair'],1);assert.equal(saved.house.own['home-chair'],1);
let again=host.snapshot().state;again.serial++;again.items.push({instanceId:'h8',typeId:'home-chair',x:-1.5,z:2.4,r:1});assert.equal(host.commit('place',again).ok,true);assert.equal(host.snapshot().coins,1150);assert.equal(saved.house.put['home:h8'],'home-chair');
let bad=host.snapshot().state;bad.items.find(x=>x.instanceId==='h8').typeId='home-sofa';assert.equal(host.commit('move',bad).ok,false);let fake=host.snapshot().state;fake.serial++;fake.items.push({instanceId:'explode:bad',typeId:'home-chair',x:0,z:0,r:0});assert.equal(host.commit('place',fake).ok,false);
const json=JSON.stringify(saved);saved=JSON.parse(json);const reopened=vm.runInContext('clubBank.homeHost()',ctx).snapshot();assert.equal(reopened.coins,1150);assert.equal(reopened.state.items.find(x=>x.instanceId==='h8').r,1);assert.equal(saved.house.wear.kit,'red-kit');assert.equal(saved.house.q.test.right,'2026-12-26');assert.equal(saved.other.kept,true);
console.log('PASS starter preserves legacy, one-time purchase, single debit, placement/rotation/store/re-place, ownership/overlap rejection, reload and unrelated state.');
// Actual NC2 read validator: accepts valid modern and previous backup, rejects orphan links,
// malformed layout and over-owned duplicates before writing storage.
ctx.pilotSmall=true;ctx.player=0;
vm.runInContext(fs.readFileSync(path.join(root,'../saveCode.js'),'utf8'),ctx);
ctx.candidate=JSON.parse(JSON.stringify(saved));delete ctx.candidate.other;assert(vm.runInContext('saveSound(candidate)',ctx));
ctx.candidate.house.homeV1.items[0].x=123;assert.equal(vm.runInContext('saveSound(candidate)',ctx),false);
ctx.candidate=JSON.parse(JSON.stringify(saved));delete ctx.candidate.other;delete ctx.candidate.house.put['home:h8'];assert.equal(vm.runInContext('saveSound(candidate)',ctx),false);
ctx.candidate=JSON.parse(JSON.stringify(initial));delete ctx.candidate.other;assert(vm.runInContext('saveSound(candidate)',ctx));
console.log('PASS actual NC2 validation preserves compatibility and rejects damaged home state.');
// Finishes use the same inventory without altering floor placement links.
const oldSave=JSON.stringify(saved),before=host.snapshot().state;
assert.equal(host.setDecor('home-chair',true),false);
assert.equal(host.roomDecor().length,4);
assert(host.roomDecor().every(row=>!row.active&&!row.owned));
for(const row of host.roomDecor()){
 saved=JSON.parse(oldSave);saved.house.coins=row.price-1;
 assert.equal(host.setDecor(row.id,true),false);
 assert.equal(host.snapshot().coins,row.price-1);
 saved.house.coins=row.price;
 assert(host.setDecor(row.id,true));
 assert.equal(host.snapshot().coins,0);
 assert(host.setDecor(row.id,false));
 assert(host.setDecor(row.id,true));
 saved=JSON.parse(JSON.stringify(saved));
 assert(host.roomDecor().find(r=>r.id===row.id).active);
 assert.equal(saved.house.own[row.id],1);
 assert.equal(host.snapshot().coins,0);
 assert.deepEqual(host.snapshot().state,before);
 ctx.candidate=JSON.parse(JSON.stringify(saved));delete ctx.candidate.other;
 assert(vm.runInContext('saveSound(candidate)',ctx));
}
saved=JSON.parse(oldSave);
assert(host.roomDecor().every(row=>!row.active&&!row.owned));
console.log('PASS all four finish slots, insufficient funds, free reuse, backup and shelf isolation.');

// Reserved finish slots must not accept forged, unowned or mismatched links.
saved=JSON.parse(oldSave);
const validFinish=JSON.parse(oldSave);
validFinish.house.own['finish-walls']=1;validFinish.house.put['finish:walls']='finish-walls';
ctx.candidate=validFinish;delete ctx.candidate.other;assert(vm.runInContext('saveSound(candidate)',ctx));
for(const change of [
 h=>delete h.own['finish-walls'],
 h=>h.put['finish:walls']='home-chair',
 h=>h.put['finish:floor']='finish-walls',
 h=>h.put['pitch:2']='finish-walls',
 h=>h.own['finish-walls']=2,
 h=>h.put['finish:unknown']='finish-walls'
]){
 ctx.candidate=JSON.parse(JSON.stringify(validFinish));change(ctx.candidate.house);
 assert.equal(vm.runInContext('saveSound(candidate)',ctx),false);
}
assert.equal(vm.runInContext("clubBank.set('finish:walls','home-chair')",ctx),false);
assert.equal(vm.runInContext("clubBank.set('pitch:2','finish-walls')",ctx),false);
console.log('PASS reserved décor slots reject malformed backup and generic placement.');

// Paid extension: old profile remains unchanged, a single atomic debit buys the entitlement.
saved=JSON.parse(oldSave);const untouched=JSON.stringify(saved),writeBefore=writes;
assert.equal(host.layout().zones.find(z=>z.id==='garden').zMax,9.6);
assert.equal(host.expandGarden(),false);assert.equal(JSON.stringify(saved),untouched);assert.equal(writes,writeBefore);
saved.house.coins=119999;assert.equal(host.expandGarden(),false);assert.equal(saved.house.coins,119999);assert.equal(writes,writeBefore);
saved.house.coins=125300;const oldHome=JSON.stringify(saved.house.homeV1);assert.equal(host.expandGarden(),true);assert.equal(saved.house.coins,5300);assert.equal(saved.house.homeGardenExpansion,true);assert.equal(JSON.stringify(saved.house.homeV1),oldHome);assert.equal(writes,writeBefore+1);
assert.equal(host.expandGarden(),false);assert.equal(saved.house.coins,5300);assert.equal(writes,writeBefore+1);
assert.equal(host.layout().zones.find(z=>z.id==='garden').zMax,13.1);
assert(host.buy('home-flowers'));const crop=host.snapshot().state;crop.serial++;crop.items.push({instanceId:'h'+crop.serial,typeId:'home-flowers',x:-4.3,z:11.5,r:0});assert(host.commit('place',crop).ok);
ctx.candidate=JSON.parse(JSON.stringify(saved));delete ctx.candidate.other;assert(vm.runInContext('saveSound(candidate)',ctx));delete ctx.candidate.house.homeGardenExpansion;assert.equal(vm.runInContext('saveSound(candidate)',ctx),false);
const paid=JSON.stringify(saved);saved=JSON.parse(JSON.stringify(initial));assert.equal(host.gardenOffer().unlocked,false);assert.equal(host.layout().zones.find(z=>z.id==='garden').zMax,9.6);assert.equal(saved.house.coins,1500);
saved=JSON.parse(paid);assert.equal(host.gardenOffer().unlocked,true);assert.equal(host.snapshot().coins,2800);assert.equal(host.snapshot().state.items.find(i=>i.typeId==='home-flowers').z,11.5);
console.log('PASS extension: insufficient funds no-op, one atomic spend, duplicate no-op, new bounds, NC2 entitlement/placement validation, profile isolation, reload.');
// Exact balance and real navigation/placement bounds, including the visible but unowned outer parcel.
saved=JSON.parse(JSON.stringify(initial));saved.house.coins=120000;host.snapshot();
vm.runInContext(fs.readFileSync(path.join(root,'home/engine/core.js'),'utf8'),ctx);
const bounds=vm.runInContext(`(()=>{let h=clubBank.homeHost(),C=NileHomeEngine._core;let w={layout:h.layout(),catalog:NileHomeCatalog,state:h.snapshot().state,available:{'home-flowers':1}};return [C.canOccupy(1,11,w),C.canPlace({typeId:'home-flowers',x:-4.3,z:11.5,r:0},w).ok]})()`,ctx);
assert.equal(JSON.stringify(bounds),'[false,false]');assert(host.expandGarden());assert.equal(host.snapshot().coins,0);assert.equal(host.expandGarden(),false);
const unlocked=vm.runInContext(`(()=>{let h=clubBank.homeHost(),C=NileHomeEngine._core;let w={layout:h.layout(),catalog:NileHomeCatalog,state:h.snapshot().state,available:{'home-flowers':1}};return [C.canOccupy(1,11,w),C.canPlace({typeId:'home-flowers',x:-4.3,z:11.5,r:0},w).ok,C.canOccupy(7,11,w)]})()`,ctx);
assert.equal(JSON.stringify(unlocked),'[true,true,false]');console.log('PASS exact coin balance and locked/outside geometry never walkable or placeable.');

// House wings coexist with all garden variants without relocating any saved object.
const rearPrice=ctx.NileHomeLayout.rearExpansionPrice,leftPrice=ctx.NileHomeLayout.leftExpansionPrice;
assert.equal(rearPrice,50000);assert.equal(leftPrice,20000);assert.equal(ctx.NileHomeLayout.gardenExpansionPrice,120000);
for(let flags=0;flags<8;flags++){
 saved=JSON.parse(JSON.stringify(initial));saved.house.coins=1000000;
 const original=JSON.stringify(host.snapshot().state);
 if(flags&1)assert(host.expandGarden());
 if(flags&2)assert(host.expandHouse('rear'));
 if(flags&4)assert(host.expandHouse('left'));
 assert.equal(JSON.stringify(host.snapshot().state),original);
 const result=vm.runInContext(`(()=>{const h=clubBank.homeHost(),C=NileHomeEngine._core,w={layout:h.layout(),catalog:NileHomeCatalog,state:h.snapshot().state,available:{'home-chair':1}};
 return [C.canOccupy(-2,-7,w),C.canOccupy(-7.5,1.5,w),C.canOccupy(2,11,w),C.canPlace({typeId:'home-chair',x:-5.575,z:-3.575,r:0},w).ok,
 C.canPlace({typeId:'home-chair',x:-3,z:-7,r:0},w).ok,C.canPlace({typeId:'home-chair',x:-7.5,z:1.5,r:0},w).ok,
 (C.findPath({x:-2,z:1.75},{x:-2,z:-7},w)?.at(-1)?.z??0)<-6.9,(C.findPath({x:-2,z:1.75},{x:-7.5,z:1.5},w)?.at(-1)?.x??0)<-7.4]})()`,ctx);
 const rear=!!(flags&2),left=!!(flags&4);
 assert.equal(JSON.stringify(result),JSON.stringify([rear,left,!!(flags&1),true,rear,left,rear,left]),flags+' '+JSON.stringify(result));
 const c=host.snapshot().coins;
 assert.equal(host.expandHouse('invalid'),false);if(rear)assert.equal(host.expandHouse('rear'),false);if(left)assert.equal(host.expandHouse('left'),false);
 assert.equal(host.snapshot().coins,c);
 assert.equal(host.layout().zones.find(z=>z.id==='garden').zMax,flags&1?13.1:9.6);
 assert.equal(host.layout().walls.filter(w=>w.relocatedLivingFinish).length,(rear?1:0)+(left?1:0));
}
saved=JSON.parse(JSON.stringify(initial));saved.house.coins=leftPrice-1;host.snapshot();assert(!host.expandHouse('left'));assert.equal(host.snapshot().coins,leftPrice-1);
saved.house.coins=rearPrice+leftPrice;assert(host.expandHouse('rear'));assert(host.expandHouse('left'));assert.equal(host.snapshot().coins,0);
const state=host.snapshot().state;state.items.find(i=>i.typeId==='home-sofa').x=-3;state.items.find(i=>i.typeId==='home-sofa').z=-7;
assert(host.commit('move',state).ok);
ctx.candidate=JSON.parse(JSON.stringify(saved));delete ctx.candidate.other;assert(vm.runInContext('saveSound(candidate)',ctx));delete ctx.candidate.house.homeRearExpansion;assert(!vm.runInContext('saveSound(candidate)',ctx));
saved=JSON.parse(JSON.stringify(saved));assert.equal(host.snapshot().state.items.find(i=>i.typeId==='home-sofa').z,-7);
console.log('PASS rear and left independent purchase, all eight geometry combinations/nav/old edge placement, duplicate and insufficient no-op, room use and reload, NC2 rejects removed entitlement.');

// Optional wardrobe index is backward compatible, exact and never a purchase.
saved=JSON.parse(JSON.stringify(initial));const oldLook=host.snapshot().state;
assert(!('outfit' in oldLook.avatar.look));
const wardrobe=host.snapshot().state;wardrobe.avatar.look.outfit=3;wardrobe.avatar.look.skin=2;
const oldBalance=host.snapshot().coins,oldOwned=JSON.stringify(saved.house.own);
assert(host.commit('look',wardrobe).ok);assert.equal(host.snapshot().state.avatar.look.outfit,3);
assert.equal(host.snapshot().coins,oldBalance);assert.equal(JSON.stringify(saved.house.own),oldOwned);
saved=JSON.parse(JSON.stringify(saved));assert.equal(host.snapshot().state.avatar.look.outfit,3);
ctx.candidate=JSON.parse(JSON.stringify(saved));delete ctx.candidate.other;assert(vm.runInContext('saveSound(candidate)',ctx));
for(const bad of [-1,6,1.5,'3',null]){
 const s=host.snapshot().state;s.avatar.look.outfit=bad;assert.equal(host.commit('look',s).ok,false);
 ctx.candidate=JSON.parse(JSON.stringify(saved));delete ctx.candidate.other;ctx.candidate.house.homeV1.avatar.look.outfit=bad;assert.equal(vm.runInContext('saveSound(candidate)',ctx),false);
}
assert.equal(host.snapshot().state.avatar.look.outfit,3);console.log('PASS old save, selected wardrobe preserved, invalid outfit rejected by host and NC2, no coins/ownership change.');
