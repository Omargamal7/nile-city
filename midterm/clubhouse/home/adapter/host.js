// My Home host: a narrow transactional adapter for the existing club bank.
// No rendering, no parallel currency, no independent localStorage.
;(() => {
 const clone=x=>JSON.parse(JSON.stringify(x));
 const object=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
 const finite=n=>typeof n==='number'&&Number.isFinite(n), whole=(n,min,max)=>Number.isInteger(n)&&n>=min&&n<=max;
 const validId=s=>typeof s==='string'&&/^[A-Za-z0-9_-]{1,20}$/.test(s);
 const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
 const key=id=>'home:'+id;
 const cleanItem=i=>({instanceId:i.instanceId,typeId:i.typeId,x:i.x,z:i.z,r:i.r});
 const cleanAvatar=a=>({x:a.x,z:a.z,heading:a.heading,look:{skin:a.look.skin,hair:a.look.hair,shirt:a.look.shirt,...(a.look.outfit===undefined?{}:{outfit:a.look.outfit})}});
 const cleanState=s=>({v:1,items:s.items.map(cleanItem),avatar:cleanAvatar(s.avatar),serial:s.serial});
 const rectangle=(x,z,w,d,r=0)=>({l:x-(r%2?d:w)/2,rr:x+(r%2?d:w)/2,t:z-(r%2?w:d)/2,b:z+(r%2?w:d)/2});
 const overlap=(a,b)=>a.l<b.rr-1e-6&&a.rr>b.l+1e-6&&a.t<b.b-1e-6&&a.b>b.t+1e-6;
 const inside=(a,z)=>a.l>=z.xMin-1e-6&&a.rr<=z.xMax+1e-6&&a.t>=z.zMin-1e-6&&a.b<=z.zMax+1e-6;
 function validate(state,catalog,layout){
  if(!object(state)||state.v!==1||!Array.isArray(state.items)||state.items.length>150||!whole(state.serial,0,1000000))return false;
  const a=state.avatar;
  if(!object(a)||!finite(a.x)||!finite(a.z)||!finite(a.heading)||Math.abs(a.heading)>Math.PI*1000||
     !layout.zones.some(z=>a.x>=z.xMin&&a.x<=z.xMax&&a.z>=z.zMin&&a.z<=z.zMax)||
     !object(a.look)||!['skin','hair','shirt'].every(k=>whole(a.look[k],0,15))||(a.look.outfit!==undefined&&!whole(a.look.outfit,0,5)))return false;
  const ids=new Set(),solid=[];
  for(const i of state.items){
   if(!object(i)||!validId(i.instanceId)||ids.has(i.instanceId)||typeof i.typeId!=='string'||!Object.hasOwn(catalog,i.typeId)||!finite(i.x)||!finite(i.z)||!whole(i.r,0,3))return false;
   ids.add(i.instanceId);
   const spec=catalog[i.typeId], b=rectangle(i.x,i.z,spec.footprint.w,spec.footprint.d,i.r);
   if(!layout.zones.some(z=>spec.allowedZones.includes(z.id)&&inside(b,z)))return false;
   if(layout.obstacles.some(o=>overlap(b,rectangle(o.x,o.z,o.w,o.d,o.r))))return false;
   if(spec.solid){if(solid.some(v=>overlap(v,b)))return false;solid.push(b)}
  }
  return true;
 }
 function placedCounts(put){const c=Object.create(null);for(const v of Object.values(put))c[v]=(c[v]||0)+1;return c}
 function available(b,catalog){const count=placedCounts(b.put);return Object.fromEntries(Object.keys(catalog).map(id=>[id,Math.max(0,(b.own[id]||0)-(count[id]||0))]))}
 function verifyLinks(b,state,catalog){
  const existing=Object.entries(b.put).filter(([k])=>k.startsWith('home:'));
  if(existing.length!==state.items.length||state.items.some(i=>b.put[key(i.instanceId)]!==i.typeId))return false;
  const count=placedCounts(b.put);
  return Object.keys(catalog).every(id=>(count[id]||0)<=(b.own[id]||0));
 }
 function verifyFinishLinks(b,finishes){
  const specs=new Map(finishes.map(row=>[row.id,row]));
  for(const [id,n] of Object.entries(b.own||{}))if(id.startsWith('finish-')&&(!specs.has(id)||!whole(n,0,1)))return false;
  for(const [k,id] of Object.entries(b.put||{})){
   const isSlot=k.startsWith('finish:'),isFinish=typeof id==='string'&&id.startsWith('finish-');
   if(isSlot||isFinish){const spec=specs.get(id);if(!spec||k!=='finish:'+spec.slot||b.own?.[id]!==1)return false}
  }
  return true;
 }
 const layoutFor=(b,layout)=>layout.forEntitlements?layout.forEntitlements(b.homeGardenExpansion===true,b.homeRearExpansion===true,b.homeLeftExpansion===true):b.homeGardenExpansion===true&&layout.expanded?layout.expanded:layout;
 function create({bank,tell,buy,catalog,layout,finishes=[]}){
  if(!catalog||!layout)throw Error('Home catalogue/layout unavailable');
  function initialize(){
   const b=bank();
   if(!verifyFinishLinks(b,finishes))throw Error('Room décor inventory is inconsistent. Keep the backup; no changes made.');
   if(b.homeV1!==undefined){
    if(!validate(b.homeV1,catalog,layoutFor(b,layout))||!verifyLinks(b,b.homeV1,catalog))throw Error('Home save is inconsistent. Keep the backup; no changes made.');
    return b;
   }
   if(Object.keys(b.put).some(k=>k.startsWith('home:')))throw Error('Existing home placement without coordinates. Keep the backup; no changes made.');
   const items=layout.starterItems.map((i,n)=>cleanItem({instanceId:'h'+(n+1),...i}));
   const state={v:1,items,avatar:{...layout.spawn,heading:0,look:{skin:0,hair:0,shirt:0}},serial:items.length};
   if(!validate(state,catalog,layoutFor(b,layout)))throw Error('Starter layout invalid.');
   const own={...b.own},put={...b.put};
   for(const i of items){const count=placedCounts(put)[i.typeId]||0;if((own[i.typeId]||0)<=count)own[i.typeId]=count+1;put[key(i.instanceId)]=i.typeId}
   b.own=own;b.put=put;b.homeV1=state;tell({event:'home:initialized'});
   return b;
  }
  function snapshot(){const b=initialize();return {state:clone(b.homeV1),coins:b.coins,available:available(b,catalog)}}
  function reject(reason,b){return {ok:false,reason,state:b?.homeV1?clone(b.homeV1):null}}
  function commit(kind,proposed,details={}){
   let b;try{b=initialize()}catch(e){return reject(e.message)}
   if(!validate(proposed,catalog,layoutFor(b,layout)))return reject('This placement or home state is invalid.',b);
   const next=cleanState(proposed),old=b.homeV1;
   if(next.serial<old.serial)return reject('Item sequence cannot go backwards.',b);
   const oldBy=new Map(old.items.map(i=>[i.instanceId,i])),newBy=new Map(next.items.map(i=>[i.instanceId,i]));
   const added=next.items.filter(i=>!oldBy.has(i.instanceId)),removed=old.items.filter(i=>!newBy.has(i.instanceId));
   const changed=next.items.filter(i=>oldBy.has(i.instanceId)&&!same(i,oldBy.get(i.instanceId)));
   if(changed.some(i=>oldBy.get(i.instanceId).typeId!==i.typeId))return reject('An owned item cannot change type.',b);
   // Single operation, never bulk mint or replace; exact existing stable IDs survive.
   if(added.length+removed.length+changed.length>1)return reject('Change only one item at a time.',b);
   if(added.length&&kind!=='place'||removed.length&&kind!=='store'||changed.length&&!['place','move','rotate'].includes(kind))return reject('Unexpected placement change.',b);
   if(added.length&&next.serial<=old.serial)return reject('New item needs a new sequence.',b);
   if(!added.length&&next.serial!==old.serial)return reject('Unexpected new item sequence.',b);
   const put={...b.put};if(removed.length)delete put[key(removed[0].instanceId)];
   if(added.length)put[key(added[0].instanceId)]=added[0].typeId;
   const count=placedCounts(put);
   if(Object.keys(catalog).some(id=>(count[id]||0)>(b.own[id]||0)))return reject('You do not own another one of that item.',b);
   if(!verifyLinks({...b,put},next,catalog))return reject('Placement and inventory disagree.',b);
   if(same(next,old))return {ok:true,state:clone(old)};
   b.put=put;b.homeV1=next;tell({event:'home:change',kind});
   return {ok:true,state:clone(next)};
  }
  function roomDecor(){
   const b=initialize();
   return finishes.map(spec=>{
    const owned=b.own[spec.id]>0;
    return {...spec,owned,active:owned&&b.put['finish:'+spec.slot]===spec.id};
   });
  }
  function setDecor(id,active){
   const spec=finishes.find(row=>row.id===id);
   if(!spec||typeof active!=='boolean')return false;
   const b=initialize(),slot='finish:'+spec.slot;
   if(active){
    if(!b.own[id]&&!buy(id))return false;
    b.put[slot]=id;
   }else if(b.put[slot]===id)delete b.put[slot];
   else return false;
   tell({event:'put',place:slot,id:active?id:null});
   return true;
  }
  const expansionOffer=area=>{if(!['rear','left'].includes(area))return null;const key=area==='rear'?'homeRearExpansion':'homeLeftExpansion';return {unlocked:bank()[key]===true,price:layout[area+'ExpansionPrice']||0}};
  function expandHouse(area){
   if(typeof NileAccount==='object'&&NileAccount.isSignedIn())return false;
   const offer=expansionOffer(area);if(!offer||offer.unlocked||!Number.isSafeInteger(offer.price)||offer.price<=0)return false;
   const b=initialize(),key=area==='rear'?'homeRearExpansion':'homeLeftExpansion';
   if(b[key]===true||!Number.isSafeInteger(b.coins)||b.coins<offer.price)return false;
   // Validate before debit, including every existing placement.
   if(!validate(b.homeV1,catalog,layoutFor({...b,[key]:true},layout)))return false;
   b.coins-=offer.price;b[key]=true;tell({event:'home:'+area+'-expanded'});return true;
  }
  return {expansionOffer,expandHouse,snapshot,commit,roomDecor,setDecor,layout:()=>layoutFor(bank(),layout),gardenOffer:()=>({unlocked:bank().homeGardenExpansion===true,price:layout.gardenExpansionPrice||0}),expandGarden(){if(typeof NileAccount==='object'&&NileAccount.isSignedIn())return false;const b=initialize(),price=layout.gardenExpansionPrice;if(!layout.expanded||!Number.isSafeInteger(price)||price<=0||b.homeGardenExpansion===true||!Number.isSafeInteger(b.coins)||b.coins<price)return false;b.coins-=price;b.homeGardenExpansion=true;tell({event:'home:garden-expanded'});return true},buy(typeId){initialize();if(!Object.hasOwn(catalog,typeId))return false;return buy(typeId)}};
 }
 function validateBackup(b,catalog,layout){if(!object(b)||['homeGardenExpansion','homeRearExpansion','homeLeftExpansion'].some(key=>b[key]!==undefined&&b[key]!==true)||!verifyFinishLinks(b,window.NileHomeFinishes||[]))return false;const has=Object.keys(b.put||{}).some(k=>k.startsWith('home:'));if(b.homeV1===undefined)return !has;if(!catalog||!layout||!object(b.own)||!object(b.put))return false;return validate(b.homeV1,catalog,layoutFor(b,layout))&&verifyLinks(b,b.homeV1,catalog)}
 window.NileHomeHost=Object.freeze({create,validate,validateBackup});
})();
