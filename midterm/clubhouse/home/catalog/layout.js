// One connected floor. All units metres; x/z horizontal, y up. Front veranda +z.
;(() => {
 const z=(id,xMin,xMax,zMin,zMax)=>({id,xMin,xMax,zMin,zMax});
 const o=(x,z,w,d,r=0)=>({x,z,w,d,r});
 const wall=(ax,az,bx,bz,openings=[])=>({a:{x:ax,z:az},b:{x:bx,z:bz},height:2.75,openings});
 // Divider x=0 has a doorway from z=-0.75 to z=0.85. The south edge is open to the veranda.
 // Outer boundaries implicit: outside union of zones is not walkable.
 const layout={
 zones:[z('living',-6,0,-4,3.5),z('bedroom',0,6,-4,3.5),z('veranda',-6,6,3.5,5.5),z('garden',-6,6,5.5,9.6),{...z('planting',-5.60,-3.05,5.95,9.15),surface:false}],
 obstacles:[o(0,-2.375,.18,3.25),o(0,2.175,.18,2.65)],
 spawn:{x:-2,z:1.75},
 walls:[
 wall(-6,-4,6,-4,[{offset:2,width:1.8,bottom:1.05,height:1.35},{offset:8.1,width:1.8,bottom:1.05,height:1.35}]),
 wall(-6,-4,-6,3.5,[{offset:2.6,width:1.8,bottom:1.05,height:1.35}]),
 wall(6,-4,6,3.5,[{offset:2.6,width:1.8,bottom:1.05,height:1.35}]),
 wall(0,-4,0,3.5,[{offset:3.25,width:1.6,bottom:0,height:2.15}])
 ],
 starterItems:[
 {typeId:'home-sofa',x:-4,z:-3,r:0},
 {typeId:'home-bed',x:3.9,z:-1.9,r:0},
 {typeId:'home-table',x:-4,z:-1.6,r:0},
 {typeId:'home-bench',x:2.9,z:4.6,r:2},
 {typeId:'home-plant',x:-5.35,z:4.6,r:0},
 {typeId:'home-rug',x:-4,z:-1.4,r:0}
 ]};
 // One-time virtual-coin expansion; old coordinates and free starter yard are unchanged.
 const expanded={...layout,zones:layout.zones.map(zone=>zone.id==='garden'?{...zone,zMax:13.1}:zone.id==='planting'?{...zone,zMax:12.65}:zone),gardenUnlocked:true};
 window.NileHomeLayout=Object.freeze({...layout,gardenExpansionPrice:120000,expanded:Object.freeze(expanded)});
})();
