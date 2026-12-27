const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const { layout, catalog, starterState, actionState } = require('./fixtures.cjs');
const { makeRuntime } = require('./runtime.cjs');
const StubArt = require('./stub-art.js');

const source = fs.readFileSync(path.join(__dirname, '..', 'core.js'), 'utf8');
const context = { window: {} };
vm.createContext(context);
vm.runInContext(source, context, { filename: 'core.js' });
const Core = context.window.NileHomeEngine._core;

function world(state = starterState(), available = { 'home-chair': 1, 'home-lamp': 1, 'home-shelf': 1 }) {
  return { layout, catalog, state, available, avatarRadius: Core.DEFAULT_RADIUS };
}
function test(name, fn) {
  try { fn(); console.log('PASS ' + name); }
  catch (error) { console.error('FAIL ' + name + '\n' + error.stack); process.exitCode = 1; }
}

// Pure navigation, swept collision and placement contracts.
test('A* routes through the actual doorway instead of crossing the divider', () => {
  const route = Core.findPath({ x: -2, z: 1.75 }, { x: 2, z: 1.75 }, world(), { cellSize: 0.2 });
  assert.ok(route && route.length > 0, 'route should exist');
  assert.ok(route.some(point => point.z < 0.7), 'route should descend into the doorway gap');
  let previous = { x: -2, z: 1.75 };
  for (const point of route) {
    assert.equal(Core.segmentClear(previous, point, world()), true, 'smoothed segment must clear walls and furniture');
    previous = point;
  }
});

test('A* does not diagonally cut the solid corner of the divider', () => {
  const route = Core.findPath({ x: -1.2, z: 1.1 }, { x: 1.2, z: 1.1 }, world(), { cellSize: 0.2 });
  assert.ok(route && route.length > 0);
  let previous = { x: -1.2, z: 1.1 };
  for (const point of route) {
    assert.equal(Core.segmentClear(previous, point, world()), true);
    previous = point;
  }
  assert.equal(Core.segmentClear({ x: -0.45, z: 1.0 }, { x: 0.45, z: 1.0 }, world()), false);
});

test('swept circle collision prevents high-speed tunnelling through a wall', () => {
  const result = Core.sweptMove({ x: -1, z: 2.15 }, 2, 0, world(), { radius: 0.23 });
  assert.ok(result.x < -0.12, 'avatar must remain on the near side of the divider');
  assert.equal(Core.canOccupy(result.x, result.z, world()), true);
});

test('footprints rotate by quarter-turn and furniture overlap is rejected', () => {
  assert.equal(JSON.stringify(Core.footprint('home-bed', 1, catalog)), JSON.stringify({ w: 2.1, d: 1.7 }));
  const result = Core.canPlace({ typeId: 'home-chair', x: -4, z: -3, r: 0 }, world());
  assert.equal(result.ok, false);
  assert.equal(result.reason, 'furniture-overlap');
});

test('rugs are non-solid for placement overlap and avatar navigation', () => {
  const rugRequest = Core.canPlace({ typeId: 'home-rug', x: -4, z: -3, r: 0 }, world(starterState(), { 'home-rug': 1 }));
  assert.equal(rugRequest.ok, true, 'rug may sit beneath the sofa');
  const underAvatar = Core.canPlace({ typeId: 'home-rug', x: -2, z: 1.75, r: 0 }, world(starterState(), { 'home-rug': 1 }));
  assert.equal(underAvatar.ok, true, 'non-solid rug may be placed under the avatar');
  const rugOnly = { ...world(), state: { ...starterState(), items: [{ instanceId: 'h1', typeId: 'home-rug', x: -4, z: -3, r: 0 }] } };
  assert.equal(Core.canOccupy(-4, -3, rugOnly), true, 'rug must not block avatar movement');
});

test('placement enforces avatar clearance, room permissions and ownership', () => {
  const avatar = Core.canPlace({ typeId: 'home-chair', x: -2, z: 1.75, r: 0 }, world());
  assert.equal(avatar.reason, 'avatar-clearance');
  const wrongRoom = Core.canPlace({ typeId: 'home-bed', x: -3, z: 0, r: 0 }, world(starterState(), { 'home-bed': 1 }));
  assert.equal(wrongRoom.reason, 'outside-allowed-zone');
  const notOwned = Core.canPlace({ typeId: 'home-chair', x: -5, z: 1, r: 0 }, world(starterState(), {}));
  assert.equal(notOwned.reason, 'not-owned');
  assert.ok(notOwned.placement, 'invalid previews retain geometry for red feedback');
});

test('camera-relative joystick basis rotates with camera quadrant', () => {
  const right = Core.screenToWorld(1, 0, Math.PI / 4);
  assert.ok(Math.abs(right.x - Math.SQRT1_2) < 1e-8);
  assert.ok(Math.abs(right.z + Math.SQRT1_2) < 1e-8);
  const up = Core.screenToWorld(0, -1, Math.PI / 4);
  assert.ok(up.x < 0 && up.z < 0);
  const rotatedRight = Core.screenToWorld(1, 0, Math.PI * 3 / 4);
  assert.ok(rotatedRight.x < 0 && rotatedRight.z < 0);
});

test('local +z item fronts rotate through all four quarter-turns', () => {
  const expected = [{x:0,z:1},{x:1,z:0},{x:0,z:-1},{x:-1,z:0}];
  for (let r=0;r<4;r++) assert.equal(JSON.stringify(Core.rotateLocal(0,1,r)), JSON.stringify(expected[r]));
  assert.equal(JSON.stringify(Core.itemLocalToWorld({ x: 2, z: 3, r: 1 }, { x: 0, z: 1 })), JSON.stringify({ x: 3, z: 3 }));
});

// Engine/host integration tests using neutral stub art and a mock renderer.
test('host rejection rolls placement back without serial, stock or coin changes', () => {
  const rt = makeRuntime(starterState(), { 'home-chair': 1 });
  const c = rt.controller;
  c.setMode('furnish');
  const request = { typeId: 'home-chair', x: -5, z: 1, r: 0 };
  assert.equal(c.preview(request).ok, true);
  rt.host.setFailNext();
  const rejected = c.place(request);
  assert.equal(rejected.ok, false);
  let snapshot = rt.host.inspect();
  assert.equal(snapshot.state.items.length, 6);
  assert.equal(snapshot.state.serial, 6);
  assert.equal(snapshot.available['home-chair'], 1);
  assert.equal(snapshot.coins, 0);
  assert.equal(c.snapshot().items.length, 6);
  c.dispose();
});

test('place increments serial once; move, rotate and store each affect one item atomically', () => {
  const rt = makeRuntime(starterState(), { 'home-chair': 1 });
  const c = rt.controller;
  c.setMode('furnish');
  const request = { typeId: 'home-chair', x: -5, z: 1, r: 0 };
  assert.equal(c.place(request).ok, true);
  let saved = rt.host.inspect();
  assert.equal(saved.state.serial, 7);
  assert.equal(saved.state.items.at(-1).instanceId, 'h7');
  assert.equal(saved.available['home-chair'], 0);
  assert.equal(saved.coins, 0);

  const moved = { typeId: 'home-chair', instanceId: 'h7', x: -4.7, z: 1.2, r: 0 };
  rt.host.setFailNext();
  assert.equal(c.place(moved).ok, false, 'failed move is rejected');
  assert.deepEqual(rt.host.inspect().state.items.at(-1), saved.state.items.at(-1), 'failed move leaves accepted item unchanged');
  assert.equal(c.place(moved).ok, true);
  assert.equal(rt.host.inspect().commits.at(-1).kind, 'move');
  assert.equal(c.place({ ...moved, r: 1 }).ok, true);
  assert.equal(rt.host.inspect().commits.at(-1).kind, 'rotate');
  assert.equal(c.store('h7').ok, true);
  saved = rt.host.inspect();
  assert.equal(saved.state.items.length, 6);
  assert.equal(saved.state.serial, 7, 'serial is monotonic and not decremented on store');
  assert.equal(saved.available['home-chair'], 1);
  assert.equal(saved.coins, 0, 'engine never debits or credits');
  assert.deepEqual(saved.commits.map(x => x.kind), ['place', 'move', 'move', 'rotate', 'store']);
  c.dispose();
});

test('action approaches a usable anchor, enters, loops and exits on cancellation', () => {
  const rt = makeRuntime(actionState(), {});
  const c = rt.controller;
  assert.equal(c.use('h1', 'sit'), true);
  rt.win.stepFrames(80);
  assert.ok(rt.host.inspect().commits.some(commit => commit.kind === 'action'), 'action commit should occur only after reaching the approach');
  assert.ok(rt.events.some(event => event.type === 'pose' && event.pose === 'sit' && event.phase === 'enter'));
  assert.ok(rt.events.some(event => event.type === 'pose' && event.pose === 'sit' && event.phase === 'loop'));
  assert.equal(c.cancelAction('test-cancel'), true);
  rt.win.stepFrames(40);
  assert.ok(rt.events.some(event => event.type === 'pose' && event.pose === 'sit' && event.phase === 'exit'));
  assert.ok(rt.events.some(event => event.type === 'pose' && event.pose === 'idle'));
  c.dispose();
});

test('joystick input cancels an active action, waits for exit, then moves continuously', () => {
  const rt = makeRuntime(actionState(), {});
  const c = rt.controller;
  c.use('h1', 'sit');
  rt.win.stepFrames(80);
  const before = c.snapshot().avatar;
  assert.equal(c.steer(0.9, 0), true);
  rt.win.stepFrames(55);
  assert.ok(rt.events.some(event => event.type === 'pose' && event.phase === 'exit'));
  assert.equal(c.stopSteer(), true);
  const after = c.snapshot().avatar;
  assert.ok(Math.hypot(after.x - before.x, after.z - before.z) > 0.15, 'joystick should resume after the exit phase');
  assert.ok(rt.host.inspect().commits.some(commit => commit.kind === 'avatar'));
  c.dispose();
});

test('rejected avatar commit rolls simulation back to host-accepted pose', () => {
  const rt = makeRuntime(actionState(), {});
  const c = rt.controller;
  const before = c.snapshot().avatar;
  c.steer(0.8, 0);
  rt.win.stepFrames(30);
  rt.host.setFailNext();
  assert.equal(c.stopSteer(), false);
  const after = c.snapshot().avatar;
  assert.ok(Math.abs(after.x - before.x) < 1e-6 && Math.abs(after.z - before.z) < 1e-6);
  assert.equal(rt.host.inspect().state.avatar.x, before.x);
  c.dispose();
});

test('visibility cancellation stops motion and disposal releases listeners/resources', () => {
  const rt = makeRuntime(actionState(), {});
  const c = rt.controller;
  c.use('h1', 'sit');
  rt.win.stepFrames(80);
  assert.ok(rt.host.inspect().commits.some(commit => commit.kind === 'action'));
  const rendersBeforeHide = rt.FakeThree.WebGLRenderer.lastRenderer.info.render.calls;
  rt.doc.hidden = true;
  rt.doc.fire('visibilitychange');
  assert.equal(c.steer(1, 0), false, 'hidden engine rejects joystick input');
  rt.win.stepFrames(10);
  assert.equal(rt.FakeThree.WebGLRenderer.lastRenderer.info.render.calls, rendersBeforeHide, 'hidden engine does not render');
  c.dispose(); c.dispose();
  assert.equal(rt.canvas.listenerCount(), 0);
  assert.equal(rt.FakeThree.WebGLRenderer.lastRenderer.disposed, true);
});

test('snapshot is immutable and camera/lifecycle controls are operational', () => {
  const rt = makeRuntime(actionState(), {});
  const c = rt.controller;
  const snap = c.snapshot();
  assert.equal(Object.isFrozen(snap), true);
  assert.equal(Object.isFrozen(snap.avatar), true);
  assert.equal(c.cameraRotate(1), true);
  assert.equal(c.cameraZoom(0.4), true);
  assert.equal(c.cameraPan(0.1, -0.1), true);
  c.resize();
  rt.win.stepFrames(2);
  c.dispose();
  assert.equal(rt.canvas.listenerCount(), 0);
});


test('store of a currently used item waits for a clean action exit', () => {
  const rt = makeRuntime(actionState(), {});
  const c = rt.controller;
  c.use('h1', 'sit');
  rt.win.stepFrames(80);
  const queued = c.store('h1');
  assert.equal(queued.ok, true);
  assert.equal(queued.pending, true);
  assert.equal(rt.host.inspect().state.items.length, 1, 'item remains until exit completes');
  rt.win.stepFrames(40);
  assert.equal(rt.host.inspect().state.items.length, 0);
  assert.equal(rt.host.inspect().available['home-sofa'], 1);
  assert.equal(rt.host.inspect().commits.at(-1).kind, 'store');
  c.dispose();
});

test('releasing joystick during action exit cancels the queued movement', () => {
  const rt = makeRuntime(actionState(), {});
  const c = rt.controller;
  c.use('h1', 'sit');
  rt.win.stepFrames(80);
  const before = c.snapshot().avatar;
  c.steer(1, 0);
  c.stopSteer();
  rt.win.stepFrames(40);
  const after = c.snapshot().avatar;
  assert.ok(Math.abs(after.x - before.x) < 1e-6 && Math.abs(after.z - before.z) < 1e-6);
  c.dispose();
});

test('look changes are avatar-only host commits', () => {
  const rt = makeRuntime(actionState(), {});
  const c = rt.controller;
  const before = c.snapshot();
  c.setMode('avatar');
  assert.equal(c.changeLook({ shirt: 2, hair: 1 }).ok, true);
  const after = c.snapshot();
  assert.equal(after.avatar.look.shirt, 2);
  assert.equal(after.avatar.look.hair, 1);
  assert.equal(after.items.length, before.items.length);
  assert.equal(rt.host.inspect().commits.at(-1).kind, 'look');
  c.dispose();
});


test('switching out of explore immediately exits an active action and disables steering', () => {
  const rt = makeRuntime(actionState(), {});
  const c = rt.controller;
  c.use('h1', 'sit');
  rt.win.stepFrames(80);
  assert.equal(c.setMode('furnish'), true);
  assert.ok(rt.events.some(event => event.type === 'pose' && event.phase === 'exit'));
  assert.equal(c.steer(1, 0), false);
  rt.win.stepFrames(10);
  c.dispose();
});


test('placement APIs refuse explore mode and do not touch host inventory', () => {
  const rt = makeRuntime(starterState(), { 'home-chair': 1 });
  const c = rt.controller;
  const request = { typeId: 'home-chair', x: -5, z: 1, r: 0 };
  assert.equal(c.preview(request).reason, 'wrong-mode');
  assert.equal(c.place(request).reason, 'wrong-mode');
  assert.equal(rt.host.inspect().commits.length, 0);
  assert.equal(rt.host.inspect().available['home-chair'], 1);
  c.dispose();
});

test('rejected action commit restores accepted avatar pose and never leaves a stuck action', () => {
  const rt = makeRuntime(actionState(), {});
  const c = rt.controller;
  const before = c.snapshot().avatar;
  rt.host.setFailNext();
  assert.equal(c.use('h1', 'sit'), true);
  rt.win.stepFrames(80);
  const after = c.snapshot().avatar;
  assert.ok(Math.abs(after.x - before.x) < 1e-6 && Math.abs(after.z - before.z) < 1e-6);
  assert.equal(c.cancelAction(), false);
  assert.ok(rt.events.some(event => event.type === 'status' && event.code === 'commit-rejected' && event.kind === 'action'));
  c.dispose();
});


test('non-avatar item actions map to the contract interact pose', () => {
  const state = {
    v: 1,
    items: [{ instanceId: 'h1', typeId: 'home-lamp', x: -3, z: 0, r: 0 }],
    avatar: { x: -3, z: 1.5, heading: Math.PI, look: { skin: 0, hair: 0, shirt: 0 } },
    serial: 1
  };
  const rt = makeRuntime(state, {});
  const c = rt.controller;
  assert.equal(c.use('h1', 'toggle'), true);
  rt.win.stepFrames(80);
  assert.ok(rt.events.some(event => event.type === 'pose' && event.pose === 'interact' && event.phase === 'enter'));
  assert.equal(rt.events.some(event => event.type === 'pose' && event.pose === 'toggle'), false);
  c.dispose();
});


test('action exit walks back to the art-provided approach without teleporting', () => {
  const art = {
    createWorld: StubArt.createWorld,
    createAvatar: StubArt.createAvatar,
    createItem(THREE, typeId, spec) {
      const visual = StubArt.createItem(THREE, typeId, spec);
      visual.interactions = visual.interactions.map(interaction => ({
        ...interaction,
        pose: { x: 0.5, z: interaction.approach.z, y: 0, facing: Math.PI }
      }));
      return visual;
    }
  };
  const rt = makeRuntime(actionState(), {}, art);
  const c = rt.controller;
  c.use('h1', 'sit');
  rt.win.stepFrames(90);
  const actionPosition = c.snapshot().avatar;
  assert.ok(actionPosition.x > -2.8, 'avatar reached the separate action pose anchor');
  assert.equal(c.cancelAction('test-exit'), true);
  rt.win.stepFrames(55);
  const returned = c.snapshot().avatar;
  assert.ok(Math.abs(returned.x - (-3)) < 0.05, 'avatar returned to the approach point');
  assert.ok(Math.abs(returned.z - 0.92) < 0.05);
  c.dispose();
});


test('camera exposes all four cutaway quadrants and shared collision occluders', () => {
  const rt = makeRuntime(starterState(), { 'home-chair': 1 });
  const c = rt.controller;
  const renderer = rt.FakeThree.WebGLRenderer.lastRenderer;
  function worldRoot() {
    let found = null;
    renderer.lastScene.traverse(object => { if (object.userData && object.userData.homeKind === 'world') found = object; });
    return found;
  }
  rt.win.stepFrames(1);
  const quadrants = [worldRoot().userData.view.quadrant];
  for (let i = 0; i < 4; i++) { c.cameraRotate(1); rt.win.stepFrames(1); quadrants.push(worldRoot().userData.view.quadrant); }
  assert.deepEqual(quadrants, [1, 2, 3, 0, 1]);
  const occluders = worldRoot().userData.view.occluders;
  assert.ok(occluders.some(value => value.kind === 'wall'));
  assert.ok(occluders.some(value => value.kind === 'furniture'));
  c.dispose();
});


test('art receives dimensions and actions but never host-only catalog prices', () => {
  let sawArtSpec = null;
  const art = {
    createWorld: StubArt.createWorld,
    createAvatar: StubArt.createAvatar,
    createItem(THREE, typeId, spec) { sawArtSpec = spec; return StubArt.createItem(THREE, typeId, spec); }
  };
  const rt = makeRuntime(actionState(), {}, art);
  assert.equal(sawArtSpec.price, undefined);
  assert.ok(sawArtSpec.footprint.w > 0 && sawArtSpec.footprint.d > 0);
  assert.ok(Array.isArray(sawArtSpec.actions));
  rt.controller.dispose();
});

test('leisure seating reserves its real entry corridor and rejects another solid item blocking it', () => {
  const swing={id:'home-swing',footprint:{w:1.65,d:1.65},allowedZones:['veranda'],solid:true,actions:['swing'],access:{x:0,z:1.3}};
  const w={...world(starterState(),{'home-swing':1,'home-plant':1}),catalog:{...catalog,'home-swing':swing}};
  const request={typeId:'home-swing',x:-1.5,z:4.5,r:0};
  assert.equal(Core.canPlace(request,w).reason,'seat-access');
  assert.equal(Core.canPlace({...request,r:2},w).ok,true);
  w.state.items.push({...request,r:2,instanceId:'h7'});
  assert.equal(Core.canPlace({typeId:'home-plant',x:-1.5,z:3.12,r:0},w).reason,'seat-access');
});

test('production garden joins the veranda and only its planting strip accepts flowers', () => {
  for(const name of ['catalog/layout.js','catalog/items.js']){
    const contents=fs.readFileSync(path.join(__dirname,'..','..',name),'utf8');
    vm.runInContext(contents,context,{filename:name});
  }
  const layout=context.window.NileHomeLayout,catalog=context.window.NileHomeCatalog;
  const state={v:1,items:layout.starterItems.map((i,n)=>({...i,instanceId:'h'+(n+1)})),avatar:{...layout.spawn,heading:0,look:{}},serial:layout.starterItems.length};
  const w={layout,catalog,state,available:{'home-flowers':1},avatarRadius:Core.DEFAULT_RADIUS};
  const route=Core.findPath(layout.spawn,{x:.2,z:7.35},w,{cellSize:.2});
  assert.ok(route&&route.length>0);assert.ok(route[route.length-1].z>7.2);
  assert.equal(Core.canPlace({typeId:'home-flowers',x:3.3,z:7.6,r:0},w).reason,'outside-allowed-zone');
  assert.equal(Core.canPlace({typeId:'home-flowers',x:-4.3,z:7.3,r:0},w).ok,true);
});

if (process.exitCode) process.exit(process.exitCode);