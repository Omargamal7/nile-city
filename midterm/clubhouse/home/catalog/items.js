// My Home catalogue v1; coordinator-owned. Price is host-only, model geometry uses footprint.
;(() => {
 const item=(id,label,category,price,rarity,w,d,solid,allowedZones,actions,access)=>Object.freeze({id,label,category,price,rarity,footprint:Object.freeze({w,d}),solid,allowedZones:Object.freeze(allowedZones),actions:Object.freeze(actions),...(access?{access:Object.freeze({...access})}:{})});
 const all=['living','bedroom','veranda','garden'];
 // Fixed living-room finishes use inventory slots, never floor placements.
 window.NileHomeFinishes=Object.freeze([
  ['walls','Sunset palm mural',800],
  ['floor','Honey oak parquet',650],
  ['windows','Walnut window frames',450],
  ['curtains','Amber linen curtains',350]
 ].map(([slot,name,price])=>Object.freeze({id:'finish-'+slot,slot,name,price,kind:'finish',once:true})));
 const entries=[
 item('home-sofa','Velvet sofa','Living',700,'everyday',2,.9,true,['living'],['sit']),
 item('home-bed','Cozy bed','Bedroom',650,'everyday',1.7,2.1,true,['bedroom'],['rest']),
 item('home-table','Tea table','Living',300,'everyday',1.1,.65,true,['living','veranda','garden'],['tea']),
 item('home-chair','Armchair','Living',350,'everyday',.85,.85,true,all,['sit']),
 item('home-bench','Garden bench','Garden',350,'everyday',1.6,.65,true,['veranda','garden'],['sit']),
 item('home-swing','Garden swing','Garden',1200,'upgrade',1.65,1.65,true,['veranda','garden'],['swing'],{x:0,z:1.30}),
 item('home-flowers','Garden flowers','Garden',250,'everyday',.74,.74,true,['planting'],['water']),
 item('home-pool','Swimming pool','Garden',6500,'luxury',3.6,2.55,true,['garden'],['swim'],{x:0,z:1.755}),
 item('home-jacuzzi','Jacuzzi','Garden',9000,'luxury',2.1,2.1,true,['garden'],['soak'],{x:0,z:1.53}),
 item('home-sphynx','Rare Sphynx cat','Pets',15000,'luxury',1.30,1.05,true,all,['pet'],{x:0,z:1.0}),
 item('home-kitchen','Cooking station','Living',1800,'upgrade',2.10,.85,true,['living'],['cook'],{x:0,z:.93}),
 item('home-plant','Potted palm','Decor',200,'everyday',.65,.65,true,all,[]),
 item('home-lamp','Brass lamp','Decor',250,'everyday',.45,.45,true,all,['toggle']),
 item('home-shelf','Bookshelf','Living',450,'everyday',1.2,.45,true,['living','bedroom'],['read']),
 item('home-rug','Woven carpet','Decor',200,'everyday',2.1,1.5,false,all,[]),

 // Curated floor-placeable collections; existing definitions remain identical.
 Object.freeze({...item('home-desk-modern','Studio desk','Living',550,'everyday',1.25,0.55,true,['living','bedroom'],[]),style:'modern'}),
 Object.freeze({...item('home-arc-modern','Arc floor light','Decor',400,'everyday',0.75,0.76,true,['living','bedroom'],["toggle"]),style:'modern'}),
 Object.freeze({...item('home-console-vintage','Vintage radio console','Decor',550,'everyday',0.94,0.48,true,['living','bedroom'],[]),style:'vintage'}),
 Object.freeze({...item('home-chaise-vintage','Velvet reading chaise','Living',800,'everyday',1.65,0.78,true,['living','bedroom'],["sit"]),style:'vintage'}),
 Object.freeze({...item('home-lantern-egypt','Brass fanous','Decor',300,'everyday',0.46,0.46,true,all,["toggle"]),style:'nile'}),
 Object.freeze({...item('home-inlay-egypt','Inlaid octagon table','Living',500,'everyday',0.86,0.86,true,['living','veranda'],[]),style:'nile'}),
 Object.freeze({...item('home-vase-egypt','Lotus ceramic vase','Decor',250,'everyday',0.56,0.56,true,all,[]),style:'nile'}),
 Object.freeze({...item('home-beanbag-cozy','Cloud beanbag','Living',400,'everyday',0.95,0.95,true,['living','bedroom'],["sit"]),style:'cozy'}),
 Object.freeze({...item('home-bear-cozy','Teddy reading nook','Decor',350,'everyday',0.7,0.76,true,['living','bedroom'],[]),style:'cozy'}),
 Object.freeze({...item('home-cabinet-cozy','Toy display chest','Bedroom',450,'everyday',1.0,0.55,true,['living','bedroom'],[]),style:'cozy'}),
 Object.freeze({...item('home-herbs-outdoor','Herb planter','Garden',350,'everyday',0.95,0.55,true,['veranda','garden'],[]),style:'garden'}),
 Object.freeze({...item('home-bistro-outdoor','Bistro stool','Garden',300,'everyday',0.65,0.65,true,['veranda','garden'],["sit"]),style:'garden'}),
 Object.freeze({...item('home-reef','Coral reef aquarium','Decor',1800,'luxury',1.44,0.6,true,['living','bedroom'],['toggle']),style:'modern',studio:true}),
 Object.freeze({...item('home-orbit','Orbit arcade light','Decor',1250,'upgrade',0.88,0.9,true,['living','bedroom'],['toggle']),style:'modern',studio:true}),
 Object.freeze({...item('home-keys','Jade upright piano','Decor',1500,'luxury',1.66,0.72,true,['living','bedroom'],[]),style:'vintage',studio:true}),
 Object.freeze({...item('home-pendulum','Moon dial clock','Decor',850,'upgrade',0.82,0.55,true,['living','bedroom'],[]),style:'vintage',studio:true}),
 Object.freeze({...item('home-felucca','Golden felucca','Decor',750,'upgrade',1.62,0.54,true,all,[]),style:'nile',studio:true}),
 Object.freeze({...item('home-hearth','Ember mosaic hearth','Bedroom',1300,'upgrade',1.7,0.7,true,['living','bedroom'],['toggle']),style:'cozy',studio:true}),
 Object.freeze({...item('home-camp','Candy stripe tent','Bedroom',650,'upgrade',1.52,1.34,true,all,[]),style:'cozy',studio:true}),
 Object.freeze({...item('home-cascade','Lotus courtyard fountain','Garden',2200,'luxury',1.46,1.46,true,['veranda','garden'],[]),style:'garden',studio:true}),
 ];
 window.NileHomeCatalog=Object.freeze(Object.fromEntries(entries.map(x=>[x.id,x])));
})();
