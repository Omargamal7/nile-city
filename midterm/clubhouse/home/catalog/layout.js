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
 // Rear and left wings are independent from the garden and each other.
 const rearPrice=150000,leftPrice=75000;
 const door=(offset,width)=>({offset,width,bottom:0,height:2.15});
 const win=(offset,width)=>({offset,width,bottom:1.05,height:1.35});
 function resolve(garden=false,rear=false,left=false){
   const base=garden?expanded:layout;
   if(!rear&&!left)return base;
   const zones=[...base.zones],obstacles=[...base.obstacles];
   const walls=base.walls.filter((_,i)=>(i!==0||!rear)&&(i!==1||!left));
   if(rear){
     zones.push(z('rear',-6,6,-9,-4));
     // Collision thickness lies wholly in the new wing. The existing
     // boundary and every legal pre-expansion placement stay unchanged.
     obstacles.push(o(-4.1,-4.12,3.8,.18),o(2.8,-4.12,6.4,.18));
     walls.push({...wall(-6,-4.12,0,-4.12,[door(3.8,1.8)]),livingPortalSide:1},
       {...wall(0,-4.12,6,-4.12,[win(2.1,1.8)]),wingWall:true},
       {...wall(-6,-9,6,-9,[win(2,2.1),win(7.9,2.1)]),wingWall:true},
       {...wall(-6,-9,-6,-4,[win(1.5,2)]),relocatedLivingFinish:true,wingWall:true},{...wall(6,-9,6,-4),wingWall:true});
   }
   if(left){
     zones.push(z('left',-9,-6,-4,3.5));
     obstacles.push(o(-6.12,-2.7,.18,2.6),o(-6.12,1.95,.18,3.1));
     walls.push({...wall(-6.12,-4,-6.12,3.5,[door(2.6,1.8)]),livingPortalSide:-1},
       {...wall(-9,-4,-6,-4),wingWall:true},
       {...wall(-9,-4,-9,3.5,[win(2.6,1.8)]),relocatedLivingFinish:true,wingWall:true},{...wall(-9,3.5,-6,3.5),wingWall:true});
   }
   return {...base,zones,obstacles,walls,rearUnlocked:rear,leftUnlocked:left};
 }
 const variants=Array.from({length:8},(_,i)=>Object.freeze(resolve(!!(i&1),!!(i&2),!!(i&4))));
 window.NileHomeLayout=Object.freeze({...layout,gardenExpansionPrice:120000,expanded:Object.freeze(expanded),rearExpansionPrice:rearPrice,leftExpansionPrice:leftPrice,
   forEntitlements:(g,r,l)=>variants[(g?1:0)|(r?2:0)|(l?4:0)]});
})();
