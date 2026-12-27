// My Home catalogue v1; coordinator-owned. Price is host-only, model geometry uses footprint.
;(() => {
 const item=(id,label,category,price,rarity,w,d,solid,allowedZones,actions,access)=>Object.freeze({id,label,category,price,rarity,footprint:Object.freeze({w,d}),solid,allowedZones:Object.freeze(allowedZones),actions:Object.freeze(actions),...(access?{access:Object.freeze({...access})}:{})});
 const all=['living','bedroom','veranda','garden'];
 const entries=[
 item('home-sofa','Velvet sofa','Living',70,'everyday',2,.9,true,['living'],['sit']),
 item('home-bed','Cozy bed','Bedroom',65,'everyday',1.7,2.1,true,['bedroom'],['rest']),
 item('home-table','Tea table','Living',30,'everyday',1.1,.65,true,['living','veranda','garden'],['tea']),
 item('home-chair','Armchair','Living',35,'everyday',.85,.85,true,all,['sit']),
 item('home-bench','Garden bench','Garden',35,'everyday',1.6,.65,true,['veranda','garden'],['sit']),
 item('home-swing','Garden swing','Garden',120,'upgrade',1.65,1.65,true,['veranda','garden'],['swing'],{x:0,z:1.30}),
 item('home-flowers','Garden flowers','Garden',25,'everyday',.74,.74,true,['planting'],['water']),
 item('home-pool','Swimming pool','Garden',650,'luxury',3.6,2.55,true,['garden'],['swim'],{x:0,z:1.755}),
 item('home-jacuzzi','Jacuzzi','Garden',900,'luxury',2.1,2.1,true,['garden'],['soak'],{x:0,z:1.53}),
 item('home-sphynx','Rare Sphynx cat','Pets',1500,'luxury',1.30,1.05,true,all,['pet'],{x:0,z:1.0}),
 item('home-kitchen','Cooking station','Living',180,'upgrade',2.10,.85,true,['living'],['cook'],{x:0,z:.93}),
 item('home-plant','Potted palm','Decor',20,'everyday',.65,.65,true,all,[]),
 item('home-lamp','Brass lamp','Decor',25,'everyday',.45,.45,true,all,['toggle']),
 item('home-shelf','Bookshelf','Living',45,'everyday',1.2,.45,true,['living','bedroom'],['read']),
 item('home-rug','Woven carpet','Decor',20,'everyday',2.1,1.5,false,all,[]),
 ];
 window.NileHomeCatalog=Object.freeze(Object.fromEntries(entries.map(x=>[x.id,x])));
})();
