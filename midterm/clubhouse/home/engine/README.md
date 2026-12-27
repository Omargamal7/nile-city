# Nile Home Engine

Production spatial/navigation engine for My Home. This package owns engine orchestration only. Neon owns production art; Dot owns catalog, host transactions, UI and save integration. The reference pilot remains read-only.

## Package files

- core.js — DOM-free geometry, room bounds, avatar-radius occupancy, swept collision, A*, route smoothing and camera-relative direction math.
- index.js — window.NileHomeEngine.mount(...) controller, renderer orchestration, host transactions, furniture preview/place/move/rotate/store, avatar look commits, interaction state machine, camera controls, picking, resize and disposal.
- test/ — neutral stub art, synchronous mock host, mock THREE surface, offline browser harness and Node tests.

Load core.js before index.js. The production caller injects the pinned THREE build, the exact home layout/catalog, Neon art and Dot's synchronous host adapter. There is no CDN runtime, runtime fetch, localStorage, independent economy, Node dependency or bundled THREE copy.

## Mount and controller

The public namespace is window.NileHomeEngine. Mount it with:

    const home = window.NileHomeEngine.mount({
      THREE, canvas,
      layout: window.NileHomeLayout,
      catalog: window.NileHomeCatalog,
      art: window.NileHomeArt,
      host,
      quality: { level: 'balanced' },
      emit(event) { /* forward neutral events to the UI */ }
    });

The returned controller implements the pinned signatures:

- snapshot()
- setMode(mode)
- steer(dx, dy), stopSteer()
- walkTo({ x, z })
- use(instanceId, actionId), cancelAction()
- cameraRotate(quarterTurns), cameraZoom(delta), cameraPan(dx, dy)
- preview({ typeId, instanceId?, x, z, r }), place(preview)
- store(instanceId), changeLook(look)
- pick(clientX, clientY), resize(), dispose()

snapshot() returns a deeply immutable copy of the last host-accepted v1 state. During uncommitted walking it intentionally remains the last accepted state; movement is committed on joystick release, tap-route completion or cancellation.

## Input conventions

- World axes: x-right, z-forward, y-up. Item local +z is its front.
- Rotation r is an integer 0–3; each step is a clockwise quarter-turn around y. Footprints and interaction anchors rotate with the item.
- steer(dx,dy) is continuous screen-relative analog input in [-1,1]. Positive dy means down on screen. The engine rotates it by camera yaw each frame. The UI owns the right-thumb joystick and must call stopSteer on pointer up, cancel, lost capture and disabled input.
- cameraRotate(+1) rotates one quarter-turn; cameraZoom uses positive values to zoom in; cameraPan accepts screen-relative world-unit deltas.
- pick returns an item with instanceId and floor coordinates, a floor point, or kind none.
- Preview/place are accepted only in furnish mode; walking/steering only in explore mode. Store and look changes remain explicit host-validated actions. Placement is never committed in explore mode.

## Spatial guarantees

- Furniture dimensions come only from the injected catalog footprint. Room union bounds, doors, wall obstacles and wall geometry come from the injected layout.
- Solid furniture footprints cannot overlap each other, wall obstacles or the avatar. Rugs (solid:false) can sit beneath furniture and the avatar but must fit an allowed room and clear walls.
- Avatar movement uses a swept circular footprint, connected-room bounds, layout obstacles and solid furniture. A* uses 8-way movement with no diagonal corner cutting; smoothed segments are checked with the full avatar radius. Continuous steering uses swept substeps and axis sliding, not point teleportation.
- Interaction approaches and pose anchors are item-local and rotated by r. The engine paths to a safe approach, validates a separate pose anchor, enters/loops/exits the action and routes back to the approach when reachable. If a queued command follows an action, it continues from the validated walkable action anchor. It never teleports through furniture.
- Camera cutaway receives the same layout obstacles and solid-furniture occluders used by navigation, so art does not need a second collision map.
- Avatar pose names are idle, walk, sit, rest, read, tea, interact, swing, swim, soak and pet. Non-avatar item actions such as toggle map to interact.
- art.createItem receives catalog dimensions/actions with host-only price removed.

## Host transactions and save ownership

The host is the only authority for state, inventory and persistence. On first creation, Dot's host adapter must seed the frozen layout.starterItems as free starter placements and choose a legal spawn; the engine does not seed inventory. Before returning state, the host must back up malformed saved data. The engine structurally and spatially validates every item, room footprint, solid overlap and avatar spawn, then refuses malformed snapshots without deleting ownership records.

host.snapshot() returns { state, coins, available }. host.commit(kind, nextState, details) is synchronous and returns { ok, reason, state }. The engine always replaces its accepted state with the host-returned state; rejected or malformed responses restore the accepted visual/simulation state.

- New item: kind place, serial increments exactly once and instanceId is h followed by the new serial.
- Existing item: one move or rotate commit. A combined position and rotation change is one move transaction with rotationChanged true.
- Removal: store.
- Avatar-only changes: avatar, look and action.
- The engine never reads prices for spending, changes coins, decrements availability locally, writes storage or creates a second save key.

## Tests and neutral harness

From the repository root:

    node midterm/clubhouse/home/engine/test/run.cjs

Open midterm/clubhouse/home/engine/test/harness.html directly in a modern browser for an offline diagnostic room. It includes all nine catalog items, starter placements, furniture place/move/rotate/store, actions, camera rotation/zoom and the right-thumb joystick. The mock renderer is deliberately a small 2D diagnostic surface with neutral stub art, not the production 3D art or real THREE renderer. It proves controller wiring and host semantics; it is not a visual-quality, WebGL, performance or tablet-FPS claim.

The tests cover doorway A*, diagonal corner clearance, high-speed swept collision, rotated footprints, furniture overlap, rug exceptions, avatar clearance, room permissions, camera-relative joystick vectors, four camera quadrants and shared occluders, transformed interaction anchors, enter/loop/exit and cancellation, action-exit routing, store/move/place transactions, serial/availability invariants, host rejection rollback, immutable snapshots, visibility cancellation, camera controls and disposal.

The production package expects a browser WebGL renderer and the coordinator's pinned THREE 0.178.0. If WebGL initialization fails, the caller must preserve the existing clubhouse fallback rather than leave a blank home screen.