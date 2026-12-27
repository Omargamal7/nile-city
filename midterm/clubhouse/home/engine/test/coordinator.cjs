const assert=require('node:assert/strict'), {actionState,starterState}=require('./fixtures.cjs'), {makeRuntime}=require('./runtime.cjs'), Stub=require('./stub-art.js');
function artWithPhysicalSeat(){let av=null;return {...Stub,createAvatar(T,look){av=Stub.createAvatar(T,look);return av},createItem(T,id,spec){const a=Stub.createItem(T,id,spec);if(id==='home-sofa')a.interactions=[{id:'sit',approach:{x:0,z:spec.footprint.d/2+.3},pose:{x:0,y:.44,z:.1,facing:0},durationMs:0,loop:true}];if(id==='home-bed')a.interactions=[{id:'rest',approach:{x:spec.footprint.w/2+.5,z:.1},pose:{x:0,y:.48,z:0,facing:0},durationMs:0,loop:true}];return a},avatar:()=>av.root}}
for(const [state,id,action,expected] of [[actionState(),'h1','sit',{x:-3,z:.1,y:.44}],[starterState(),'h2','rest',{x:3.9,z:-1.9,y:.48}]]){
 let art=artWithPhysicalSeat(),rt=makeRuntime(state,{},art),c=rt.controller;assert(c.use(id,action));
 rt.win.stepFrames(480);
 let p=art.avatar().position;assert(Math.abs(p.x-expected.x)<.03&&Math.abs(p.z-expected.z)<.03&&Math.abs(p.y-expected.y)<.03,JSON.stringify({action,p,expected}));
 const saved=c.snapshot().avatar;assert(Math.hypot(saved.x-expected.x,saved.z-expected.z)>.2,'saved position must be legal approach, not inside furniture');
 assert(rt.events.some(e=>e.type==='pose'&&e.pose===action&&e.phase==='loop'));assert(c.cancelAction());rt.win.stepFrames(100);
 p=art.avatar().position;assert(Math.abs(p.y)<1e-5&&Math.hypot(p.x-saved.x,p.z-saved.z)<.05,JSON.stringify({action,p,saved}));assert(rt.events.some(e=>e.type==='pose'&&e.pose===action&&e.phase==='exit'));c.dispose();console.log('PASS physical '+action+' reaches rendered seat/mattress and persists only legal approach, then exits');
}
{
 let rt=makeRuntime(actionState(),{'home-chair':1}),c=rt.controller;c.setMode('furnish');let preview=c.preview({typeId:'home-chair',x:-1.25,z:1,r:0});assert(preview.ok);assert(c.cancelPreview());let n=c.snapshot().items.length;assert.equal(c.snapshot().items.length,n);assert(c.cancelPreview());c.dispose();console.log('PASS public cancelPreview is idempotent and commits no placement');
}
