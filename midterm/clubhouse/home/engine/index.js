/* Nile Home Engine — renderer/controller orchestration. The host owns every saved state and transaction. */
;(() => {
  'use strict';

  const Core = typeof window !== 'undefined' && window.NileHomeEngine ? window.NileHomeEngine._core : null;
  if (!Core) throw new Error('NileHomeEngineCore must be loaded before NileHomeEngine');

  const TAU = Math.PI * 2;
  const ENTER_MS = 420;
  const EXIT_MS = 360;
  const DEFAULT_WALK_SPEED = 2.25;
  const DEFAULT_STEER_SPEED = 2.55;
  const AVATAR_RADIUS = Core.DEFAULT_RADIUS;

  function clone(value) { return Core.clone(value); }
  function clamp(n, lo, hi) { return Core.clamp(n, lo, hi); }
  function normalizeAngle(a) {
    while (a <= -Math.PI) a += TAU;
    while (a > Math.PI) a -= TAU;
    return a;
  }
  function poseForAction(actionId) {
    return ['sit', 'rest', 'read', 'tea', 'interact', 'swing', 'swim', 'soak', 'pet', 'water', 'cook'].includes(actionId) ? actionId : 'interact';
  }
  function deepFreeze(value) {
    if (!value || typeof value !== 'object' || Object.isFrozen(value)) return value;
    Object.freeze(value);
    for (const key of Object.keys(value)) deepFreeze(value[key]);
    return value;
  }
  function safeCall(fn, ...args) {
    try { return typeof fn === 'function' ? fn(...args) : undefined; }
    catch (_) { return undefined; }
  }
  function validState(state) {
    if (!state || state.v !== 1 || !Array.isArray(state.items) || !state.avatar ||
        !Number.isFinite(state.avatar.x) || !Number.isFinite(state.avatar.z) ||
        (state.avatar.heading != null && !Number.isFinite(state.avatar.heading)) ||
        Number.isInteger(state.serial) !== true || state.serial < 0) return false;
    const ids = new Set();
    for (const item of state.items) {
      if (!item || typeof item.instanceId !== 'string' || !/^[A-Za-z0-9_-]+$/.test(item.instanceId) ||
          ids.has(item.instanceId) || typeof item.typeId !== 'string' ||
          !Number.isFinite(item.x) || !Number.isFinite(item.z) || !Core.validRotation(item.r)) return false;
      ids.add(item.instanceId);
    }
    return true;
  }
  function validateSpatialState(state, layout, catalog, available = {}) {
    const world = { layout, catalog, state, available, avatarRadius: AVATAR_RADIUS, skipAvatarClearance: true };
    for (const item of state.items) {
      const result = Core.canPlace({ typeId: item.typeId, instanceId: item.instanceId, x: item.x, z: item.z, r: item.r }, world);
      if (!result.ok) return { reason: result.reason, instanceId: item.instanceId };
    }
    if (!Core.canOccupy(state.avatar.x, state.avatar.z, world, { radius: AVATAR_RADIUS })) return { reason: 'avatar-not-walkable' };
    return null;
  }
  function stateSignature(state) {
    try { return JSON.stringify(state); } catch (_) { return ''; }
  }
  function getDevicePixelRatio(win) {
    return win && Number.isFinite(win.devicePixelRatio) ? win.devicePixelRatio : 1;
  }
  function qualitySettings(quality, win) {
    const q = typeof quality === 'string' ? quality : (quality && quality.level) || 'balanced';
    const explicit = quality && typeof quality === 'object' ? quality : {};
    const defaults = q === 'low' ? { dpr: 0.75, shadows: false } : q === 'high' ? { dpr: 1, shadows: true } : { dpr: 1, shadows: false };
    return {
      ...defaults,
      ...explicit,
      level: q,
      dpr: clamp(Number(explicit.dpr || defaults.dpr || 1), 0.5, 1.25),
      deviceDpr: getDevicePixelRatio(win),
      reducedMotion: !!(explicit.reducedMotion || (win && win.matchMedia && safeCall(() => win.matchMedia('(prefers-reduced-motion: reduce)').matches)))
    };
  }

  function mount(options) {
    const { THREE, canvas, layout, catalog, art, host } = options || {};
    const qualityInput = options && options.quality;
    const emitInput = options && options.emit;
    if (!THREE || !canvas || !layout || !catalog || !art || !host ||
        typeof host.snapshot !== 'function' || typeof host.commit !== 'function') {
      throw new TypeError('mount requires THREE, canvas, layout, catalog, art, and a synchronous host');
    }
    const win = canvas.ownerDocument && canvas.ownerDocument.defaultView || (typeof window !== 'undefined' ? window : null);
    const doc = canvas.ownerDocument || (typeof document !== 'undefined' ? document : null);
    const quality = qualitySettings(qualityInput, win);
    const emit = event => safeCall(emitInput, event);
    const raf = win && win.requestAnimationFrame ? win.requestAnimationFrame.bind(win) : (fn => setTimeout(() => fn(Date.now()), 16));
    const caf = win && win.cancelAnimationFrame ? win.cancelAnimationFrame.bind(win) : clearTimeout;
    const ResizeObserverCtor = win && win.ResizeObserver || (typeof ResizeObserver !== 'undefined' ? ResizeObserver : null);

    let initial;
    try { initial = host.snapshot(); }
    catch (error) { throw new Error('host.snapshot failed: ' + error.message); }
    if (!initial || !validState(initial.state)) throw new TypeError('host.snapshot must return a structurally valid v1 state');
    const initialIssue = validateSpatialState(initial.state, layout, catalog, initial.available || {});
    if (initialIssue) throw new TypeError('host.snapshot contains malformed spatial state: ' + initialIssue.reason);

    let acceptedState = clone(initial.state);
    let acceptedSignature = stateSignature(acceptedState);
    let latestHostSnapshot = { ...initial, state: clone(initial.state) };
    let disposed = false;
    let hidden = !!(doc && doc.hidden);
    let mode = 'explore';
    let cameraAngle = Math.PI / 4;
    let zoom = 1, viewBeforeAvatar=null;
    const homeBounds=Core.worldBounds(layout),hasGarden=layout.zones.some(z=>z.id==='garden');
    const areas={all:homeBounds,home:Core.worldBounds({zones:layout.zones.filter(z=>z.id!=='garden'&&z.surface!==false)}),garden:Core.worldBounds({zones:layout.zones.filter(z=>z.id==='garden')})};
    let cameraAreaMode=hasGarden?'home':'all',initialBounds=areas[cameraAreaMode];
    let cameraTarget={x:(initialBounds.minX+initialBounds.maxX)/2,y:.7,z:(initialBounds.minZ+initialBounds.maxZ)/2};
    let renderer,scene,camera,world,avatarVisual,renderDpr=Math.min(quality.deviceDpr,quality.dpr,1.25),slowFrames=0;
    let avatarRoot = null;
    let avatarPose = 'idle';
    let avatarPhase = 'loop';
    let avatarTime = 0;
    let walkClock = 0;
    let lastFrameTime = 0;
    let frameHandle = 0;
    let dirty = true;
    let manual = { x: 0, y: 0, active: false };
    let path = [];
    let pathGoal = null;
    let pathKind = 'walk';
    let pathAction = null;
    let activeAction = null;
    let petTimer=null,petRoam=null,petUsePending=null,petCursor=0;
    let pendingAfterExit = null;
    let previewState = null;
    let previewVisual = null;
    let pointerState = new Map();
    let pinchDistance = 0;
    let pinchZoom = 1;
    const itemVisuals = new Map();
    const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
    const raycaster = new THREE.Raycaster();
    const ndc = new THREE.Vector2();
    const groundPoint = new THREE.Vector3();

    try {
      // The actual scene canvas is the only WebGL context we allocate. A failed
      // renderer is distinct from a later art/state error (the UI explains each).
      try {
        renderer = new THREE.WebGLRenderer({ canvas, antialias: quality.level !== 'low', alpha: true, powerPreference: 'low-power' });
      } catch (error) {
        const failure = new Error('My Home renderer could not start WebGL 2');
        failure.code = 'webgl-unavailable';
        throw failure;
      }
      renderer.setPixelRatio(renderDpr);
      if (THREE.SRGBColorSpace && 'outputColorSpace' in renderer) renderer.outputColorSpace = THREE.SRGBColorSpace;
      if (THREE.ACESFilmicToneMapping != null && 'toneMapping' in renderer) renderer.toneMapping = THREE.ACESFilmicToneMapping;
      if ('toneMappingExposure' in renderer) renderer.toneMappingExposure = 1.0;
      if ('shadowMap' in renderer) renderer.shadowMap.enabled = false;
      scene = new THREE.Scene();
      scene.background=null;renderer.setClearColor?.(0x000000,0);
      camera = new THREE.OrthographicCamera(-7, 7, 7, -7, 0.1, 80);
      scene.add(new THREE.HemisphereLight(0xfff2de,0x63788a,.88));
      const sun = new THREE.DirectionalLight(0xffe9cd,2.5);
      sun.position.set(-6, 10, 7);
      scene.add(sun);
      const fill = new THREE.DirectionalLight(0xb9dbe8,.50);
      fill.position.set(7, 5, -8);
      scene.add(fill);
      world = art.createWorld(THREE, layout, quality, decorFlags());
      if (!world || !world.root) throw new TypeError('art.createWorld must return {root,setView,dispose}');
      scene.add(world.root);
      buildAvatar(acceptedState.avatar);
      syncItemVisuals(acceptedState);
      updateCamera();
      resize();
    } catch (error) {
      // Initialization is not a normal close: do not commit a partial avatar or
      // touch saved state. Release anything already allocated before retry.
      clearPetTimer();disposed = true;
      if (frameHandle) { caf(frameHandle); frameHandle = 0; }
      for (const record of itemVisuals.values()) disposeItemVisual(record);
      itemVisuals.clear();
      if (avatarVisual && typeof avatarVisual.dispose === 'function') safeCall(avatarVisual.dispose.bind(avatarVisual));
      if (world && typeof world.dispose === 'function') safeCall(world.dispose.bind(world));
      if (renderer && renderer.dispose) safeCall(renderer.dispose.bind(renderer));
      if (renderer && renderer.forceContextLoss) safeCall(renderer.forceContextLoss.bind(renderer));
      if (error?.code === 'webgl-unavailable') throw error;
      throw new Error('NileHomeEngine could not initialise WebGL/art: ' + (error?.message || String(error)));
    }

    function emitStatus(code, extra = {}) {
      emit({ type: 'status', code, ...extra });
    }

    function makeWorld(state = acceptedState, available = latestHostSnapshot.available || {}) {
      return { layout, catalog, state, available, avatarRadius: AVATAR_RADIUS };
    }

    function getHostSnapshot() {
      let snap;
      try { snap = host.snapshot(); }
      catch (error) { emitStatus('host-snapshot-failed', { message: error.message }); return null; }
      if (!snap || !validState(snap.state)) {
        emitStatus('host-state-invalid');
        return null;
      }
      const spatialIssue = validateSpatialState(snap.state, layout, catalog, snap.available || {});
      if (spatialIssue) {
        emitStatus('host-spatial-state-invalid', spatialIssue);
        return null;
      }
      latestHostSnapshot = { ...snap, state: clone(snap.state) };
      if (stateSignature(snap.state) !== acceptedSignature) applyAcceptedState(snap.state, 'external');
      return latestHostSnapshot;
    }

    function refreshHost() { return getHostSnapshot(); }

    function commit(kind, nextState, details = {}) {
      let response;
      try {
        response = host.commit(kind, clone(nextState), clone(details));
      } catch (error) {
        emitStatus('host-commit-threw', { kind, message: error.message });
        applyAcceptedState(acceptedState, 'rollback');
        return { ok: false, reason: 'host-error' };
      }
      if (response && typeof response.then === 'function') {
        emitStatus('host-must-be-synchronous', { kind });
        applyAcceptedState(acceptedState, 'rollback');
        return { ok: false, reason: 'async-host-not-supported' };
      }
      if (!response || response.ok !== true) {
        const reason = response && response.reason || 'rejected';
        if (response && validState(response.state)) applyAcceptedState(response.state, 'host-reject');
        else applyAcceptedState(acceptedState, 'rollback');
        emitStatus('commit-rejected', { kind, reason });
        return { ok: false, reason };
      }
      if (!validState(response.state)) {
        applyAcceptedState(acceptedState, 'rollback');
        emitStatus('host-accepted-invalid-state', { kind });
        return { ok: false, reason: 'invalid-host-state' };
      }
      const spatialIssue = validateSpatialState(response.state, layout, catalog, latestHostSnapshot.available || {});
      if (spatialIssue) {
        applyAcceptedState(acceptedState, 'rollback');
        emitStatus('host-accepted-spatial-state-invalid', { kind, ...spatialIssue });
        return { ok: false, reason: 'invalid-host-state' };
      }
      applyAcceptedState(response.state, 'commit');
      emit({ type: 'change', kind, state: clone(acceptedState), details: clone(details) });
      return { ok: true, state: clone(acceptedState) };
    }

    function applyAcceptedState(nextState, source) {
      if (!validState(nextState)) {
        emitStatus('state-invalid', { source });
        return false;
      }
      const spatialIssue = validateSpatialState(nextState, layout, catalog, latestHostSnapshot.available || {});
      if (spatialIssue) {
        emitStatus('spatial-state-invalid', { source, ...spatialIssue });
        return false;
      }
      acceptedState = clone(nextState);
      acceptedSignature = stateSignature(acceptedState);
      if (previewState) clearPreview();
      syncItemVisuals(acceptedState);
      syncAvatarVisual(acceptedState.avatar);
      updateCamera();
      if (activeAction) {
        const activeItem = acceptedState.items.find(item => item.instanceId === activeAction.instanceId);
        const activeSpec = activeItem && catalog[activeItem.typeId];
        if (!activeItem || !activeSpec || !Array.isArray(activeSpec.actions) || !activeSpec.actions.includes(activeAction.actionId)) {
          forceFinishAction('item-removed');
        }
      }
      dirty = true;
      requestFrame();
      return true;
    }

    function buildAvatar(avatarState) {
      const look = avatarState && avatarState.look || {};
      avatarVisual = art.createAvatar(THREE, clone(look), quality);
      if (!avatarVisual || !avatarVisual.root) throw new TypeError('art.createAvatar must return {root,setLook,animate,dispose}');
      avatarRoot = avatarVisual.root;
      scene.add(avatarRoot);
      syncAvatarVisual(avatarState);
    }

    function syncAvatarVisual(avatarState) {
      if (!avatarRoot || !avatarState) return;
      if (Number.isFinite(avatarState.x) && Number.isFinite(avatarState.z)) {
        avatarRoot.position.set(avatarState.x, 0, avatarState.z);
      }
      if (Number.isFinite(avatarState.heading)) avatarRoot.rotation.y = avatarState.heading;
      if (avatarVisual && typeof avatarVisual.setLook === 'function' && avatarState.look) {
        const signature = stateSignature(avatarState.look);
        if (signature !== syncAvatarVisual.lastLook) {
          safeCall(avatarVisual.setLook.bind(avatarVisual), clone(avatarState.look));
          syncAvatarVisual.lastLook = signature;
        }
      }
    }

    function disposeItemVisual(record) {
      if (!record) return;
      if (record.root && record.root.parent) record.root.parent.remove(record.root);
      safeCall(record.dispose);
    }

    function artItemSpec(spec) {
      const { price: _hostOnlyPrice, ...visualSpec } = spec;
      return clone(visualSpec);
    }

    function createItemVisual(item) {
      const spec = catalog[item.typeId];
      if (!spec) {
        emitStatus('unknown-item-type', { instanceId: item.instanceId, typeId: item.typeId });
        return null;
      }
      const visual = art.createItem(THREE, item.typeId, artItemSpec(spec), quality);
      if (!visual || !visual.root) {
        emitStatus('item-art-unavailable', { instanceId: item.instanceId, typeId: item.typeId });
        return null;
      }
      const root = visual.root;
      root.userData = root.userData || {};
      root.userData.homeInstanceId = item.instanceId;
      root.position.set(item.x, 0, item.z);
      root.rotation.y = item.r * Math.PI / 2;
      scene.add(root);
      return { root, visual, dispose: typeof visual.dispose === 'function' ? visual.dispose.bind(visual) : null, typeId: item.typeId };
    }

    function syncItemVisuals(state) {
      const incoming = new Map((state.items || []).map(item => [item.instanceId, item]));
      for (const [id, record] of itemVisuals) {
        const item = incoming.get(id);
        if (!item || item.typeId !== record.typeId) {
          disposeItemVisual(record);
          itemVisuals.delete(id);
        }
      }
      for (const item of (state.items || [])) {
        let record = itemVisuals.get(item.instanceId);
        if (!record) {
          record = createItemVisual(item);
          if (record) itemVisuals.set(item.instanceId, record);
        }
        if (record) {
          record.root.position.set(item.x, 0, item.z);
          record.root.rotation.y = item.r * Math.PI / 2;
          record.root.visible = true;
        }
      }
      if(petRoam){const it=petItem(petRoam.id);if(!it||petRoam.station!==[it.x,it.z,it.r].join(','))resetPet()}
      schedulePet();
    }

    // Local, non-authoritative companion routine. Only a placed owned cat can
    // roam. One companion is awake at once; the engine sleeps between routes.
    const PET_RADIUS=.42;
    function petRecord(id){return itemVisuals.get(id)}
    function petItem(id){return acceptedState.items.find(i=>i.instanceId===id&&i.typeId==='home-sphynx')}
    function petHome(item){return Core.itemLocalToWorld(item,{x:0,z:-.08})}
    function petVisual(pose,dt=0){
      if(!petRoam)return;const it=petItem(petRoam.id),rec=petRecord(petRoam.id);if(!it||!rec)return;
      const local=Core.rotateLocal(petRoam.point.x-it.x,petRoam.point.z-it.z,-it.r);
      const y=.14*Math.max(0,1-Math.max(Math.abs(local.x)-.28,Math.abs(local.z)-.22,0)/.25);
      const travel={...local,y,heading:normalizeAngle(petRoam.heading-it.r*Math.PI/2),pose};
      rec.root.userData.homePetState={...petRoam.point,pose,activity:petRoam.activity};
      safeCall(rec.root.userData.homePetTravel,travel,dt);dirty=true;
    }
    function clearPetTimer(){if(petTimer!==null){clearTimeout(petTimer);petTimer=null}}
    function resetPet(){
      clearPetTimer();petUsePending=null;
      if(petRoam){const rec=petRecord(petRoam.id),it=petItem(petRoam.id);if(rec&&it){petRoam.point=petHome(it);petRoam.heading=it.r*Math.PI/2;petRoam.activity='nap';petVisual('nap')}petRoam=null}
    }
    function schedulePet(delay=4200){
      if(petTimer!==null||petRoam?.route.length||petUsePending||disposed||hidden||mode!=='explore'||quality.reducedMotion)return;
      if(![...itemVisuals.values()].some(r=>typeof r.root.userData?.homePetTravel==='function'))return;
      petTimer=setTimeout(()=>{petTimer=null;if(disposed||hidden||mode!=='explore')return;
        if(activeAction?.actionId==='pet'||pathAction?.actionId==='pet'){schedulePet();return}
        if(!petRoam){
          const cats=acceptedState.items.filter(i=>typeof petRecord(i.instanceId)?.root.userData?.homePetTravel==='function');
          if(!cats.length)return;const it=cats[petCursor++%cats.length];
          petRoam={id:it.instanceId,station:[it.x,it.z,it.r].join(','),point:petHome(it),heading:it.r*Math.PI/2,route:[],step:0,activity:'nap'};
        }
        planPet();
      },delay);
    }
    function petRoute(goal){
      const it=petRoam&&petItem(petRoam.id);if(!it)return null;
      const opts={radius:PET_RADIUS,ignoreInstanceId:it.instanceId,cellSize:.30,goalSnapDistance:.45},worldModel=makeWorld();
      if(!Core.canOccupy(goal.x,goal.z,worldModel,opts))return null;
      const route=Core.findPath(petRoam.point,goal,worldModel,opts);if(!route)return null;
      let prev=petRoam.point;for(const step of route){if(!Core.segmentClear(prev,step,worldModel,opts))return null;prev=step}
      if(Math.hypot(prev.x-goal.x,prev.z-goal.z)>.18)return null;
      return route;
    }
    function planPet(){
      if(!petRoam)return;const it=petItem(petRoam.id);if(!it){resetPet();schedulePet();return}
      const local=(x,z)=>Core.itemLocalToWorld(it,{x,z});
      const pool=layout.zones.find(z=>z.id==='garden'),reef=acceptedState.items.find(i=>i.typeId==='home-reef');
      const targets=[
        ['wander',[local(0,1.5),local(-1.5,0),local(1.5,0),local(0,-1.5)]],
        ['observe',reef?[Core.itemLocalToWorld(reef,{x:0,z:1}),Core.itemLocalToWorld(reef,{x:1.25,z:0})]:[]],
        ['potty',pool?[{x:pool.xMax-.85,z:pool.zMax-.85},{x:pool.xMax-.85,z:pool.zMin+.85}]:[]],
        ['food',[local(.1,.30)]],['nap',[petHome(it)]]
      ];
      // Try only a single destination category per wake; missing/blocked props
      // skip until next wake rather than spending CPU repeatedly planning.
      const [activity,points]=targets[petRoam.step++%targets.length];
      for(const point of points){const route=petRoute(point);if(!route)continue;petRoam.route=route;petRoam.activity=activity;
        if(route.length){requestFrame();return}arrivePet();return}
      schedulePet();
    }
    function arrivePet(){
      if(!petRoam)return;const activity=petRoam.activity;
      const it=petItem(petRoam.id),reef=acceptedState.items.find(i=>i.typeId==='home-reef');
      if(activity==='food'&&it){const bowl=Core.itemLocalToWorld(it,{x:.43,z:.31});petRoam.heading=Math.atan2(bowl.x-petRoam.point.x,bowl.z-petRoam.point.z)}
      else if(activity==='observe'&&reef)petRoam.heading=Math.atan2(reef.x-petRoam.point.x,reef.z-petRoam.point.z);
      else if(activity==='nap'&&it)petRoam.heading=it.r*Math.PI/2;
      petVisual(activity==='wander'?'idle':activity);
      emit({type:'pet-roam',instanceId:petRoam.id,activity,x:petRoam.point.x,z:petRoam.point.z});
      if(petUsePending===petRoam.id){const id=petUsePending;petUsePending=null;petRoam=null;use(id,'pet');return}
      if(activity==='nap'){petRoam=null;schedulePet(8000)}else schedulePet(activity==='potty'?1800:4200);
    }
    function recallPet(id){
      if(!petRoam||petRoam.id!==id)return false;
      const it=petItem(id);if(!it)return false;
      const home=petHome(it);if(Math.hypot(home.x-petRoam.point.x,home.z-petRoam.point.z)<.10){resetPet();return false}
      clearPetTimer();const route=petRoute(home);
      if(!route){resetPet();return false} // external item movement: recover at the owned safe bed
      petUsePending=id;petRoam.activity='nap';petRoam.route=route;requestFrame();return true;
    }
    function tickPet(dt){
      if(!petRoam?.route.length)return false;
      const it=petItem(petRoam.id);if(!it){resetPet();schedulePet();return false}
      const t=petRoam.route[0],p=petRoam.point,dx=t.x-p.x,dz=t.z-p.z,d=Math.hypot(dx,dz);
      const step=Math.min(d,dt*1.35),next=d<.015?t:{x:p.x+dx/d*step,z:p.z+dz/d*step};
      const opts={radius:PET_RADIUS,ignoreInstanceId:it.instanceId};
      if(!Core.segmentClear(p,next,makeWorld(),opts)){resetPet();schedulePet();return false}
      const a=currentAvatar(),near=Math.hypot(next.x-a.x,next.z-a.z),oldDistance=Math.hypot(p.x-a.x,p.z-a.z);
      if(near<.55&&near<oldDistance-.005){
        petRoam.route=[];petVisual('idle');
        if(petUsePending){petUsePending=null;emitStatus('pet-needs-room',{instanceId:it.instanceId,message:'Give your cat a little room, then try Pet cat again.'})}
        schedulePet();return false
      }
      if(d>.015)petRoam.heading=Math.atan2(dx,dz);
      petRoam.point=next;if(d<=step+.015)petRoam.route.shift();
      petVisual('walk',dt);
      if(!petRoam.route.length)arrivePet();
      return true;
    }
    function updateCamera() {
      const rect = canvas.getBoundingClientRect ? canvas.getBoundingClientRect() : { width: 1, height: 1 };
      const aspect = Math.max(0.3, (rect.width || 1) / Math.max(1, rect.height || 1));
      // Coordinator correction: fit the full rotated footprint in portrait and landscape.
      const focusBounds=areas[cameraAreaMode]||homeBounds;
      const sw=focusBounds.maxX-focusBounds.minX,sd=focusBounds.maxZ-focusBounds.minZ;
      const sx = Math.abs(Math.sin(cameraAngle)), cz = Math.abs(Math.cos(cameraAngle));
      const projectedWidth = (sw * cz + sd * sx + 0.7) * 1.10;
      const projectedDepth = sw * sx + sd * cz;
      const wallHeight=cameraAreaMode==='garden'?2.1:Math.max(2.75,...(layout.walls||[]).map(w=>w.height||0));
      const projectedHeight = (projectedDepth * 0.55 + wallHeight * 0.84 + 0.7) * 1.10;
      // Avatar customization is a portrait camera, not a tiny figure inside the whole floor plan.
      // Compose towards the unobstructed right half; the left panel holds clothing choices.
      let target=cameraTarget;
      if(mode==='avatar'&&avatarRoot){
        const offset=Core.screenToWorld(-.55,0,cameraAngle);
        target={x:avatarRoot.position.x+offset.x,y:aspect<1?1.12:.85,z:avatarRoot.position.z+offset.z};
      }
      if(mode!=='avatar'&&cameraAreaMode==='follow'&&avatarRoot)target={x:avatarRoot.position.x,y:.72,z:avatarRoot.position.z};
      const detail=cameraAreaMode==='follow'||cameraAreaMode==='detail';
      const visibleHeight=(mode==='avatar'?Math.max(3.4,2.1/aspect):detail?Math.max(6.0,4.6/aspect):Math.max(cameraAreaMode==='garden'?7.5:12.8,projectedHeight,projectedWidth/aspect))/zoom;
      const halfH = visibleHeight / 2, halfW = halfH * aspect;
      camera.left = -halfW; camera.right = halfW; camera.top = halfH; camera.bottom = -halfH;
      const distance = 15.5;
      const cameraPosition = {
        x: target.x + Math.sin(cameraAngle) * distance,
        y: target.y + (mode==='avatar'?7.0:10.2),
        z: target.z + Math.cos(cameraAngle) * distance
      };
      camera.position.set(cameraPosition.x, cameraPosition.y, cameraPosition.z);
      camera.lookAt(target.x,target.y,target.z);
      camera.updateProjectionMatrix();
      camera.updateMatrixWorld();
      const quadrant = ((Math.round(cameraAngle / (Math.PI / 2)) % 4) + 4) % 4;
      const occluders = (layout.obstacles || []).map(o => ({ ...o, kind: 'wall' }));
      for (const item of (acceptedState.items || [])) {
        const spec = catalog[item.typeId];
        if (spec && spec.solid !== false) occluders.push({ ...Core.rectFor(item.typeId, item.x, item.z, item.r, catalog), kind: 'furniture', instanceId: item.instanceId });
      }
      if (world && typeof world.setView === 'function') {
        safeCall(world.setView.bind(world), {
          angle: cameraAngle, quadrant, cameraPosition, position: cameraPosition, target:{...target},zoom,area:cameraAreaMode,
          obstacles: clone(layout.obstacles || []), occluders
        });
      }
      dirty = true;
    }

    function resize() {
      if (disposed) return;
      const rect = canvas.getBoundingClientRect ? canvas.getBoundingClientRect() : { width: 1, height: 1 };
      const width = Math.max(1, Math.round(rect.width || canvas.clientWidth || 1));
      const height = Math.max(1, Math.round(rect.height || canvas.clientHeight || 1));
      renderer.setSize(width, height, false);
      updateCamera();
      requestFrame();
    }

    function requestFrame() {
      if (disposed || hidden || frameHandle) return;
      frameHandle = raf(frame);
    }

    function render() {
      if (!renderer || disposed || hidden) return;
      renderer.render(scene, camera);
      dirty = false;
    }

    function setAvatarPose(pose, phase = 'loop', speed = 0) {
      if (avatarPose !== pose || avatarPhase !== phase) {
        avatarPose = pose; avatarPhase = phase;
        emit({ type: 'pose', pose, phase, speed, heading: avatarRoot.rotation.y });
      }
      if (avatarVisual && typeof avatarVisual.animate === 'function') {
        safeCall(avatarVisual.animate.bind(avatarVisual), { pose, phase, speed, heading: avatarRoot.rotation.y, time: avatarTime }, 0);
      }
    }

    function animateAvatar(dt, speed) {
      avatarTime += dt;
      if (avatarVisual && typeof avatarVisual.animate === 'function') {
        safeCall(avatarVisual.animate.bind(avatarVisual), {
          pose: avatarPose, phase: avatarPhase, speed,
          heading: avatarRoot.rotation.y, time: avatarTime
        }, dt);
      }
    }

    function setHeading(dx, dz, dt) {
      if (Math.hypot(dx, dz) < 1e-5) return;
      const wanted = Math.atan2(dx, dz);
      const current = avatarRoot.rotation.y;
      const delta = normalizeAngle(wanted - current);
      avatarRoot.rotation.y = normalizeAngle(current + delta * Math.min(1, dt * 13));
    }

    function currentAvatar() {
      return { x: avatarRoot.position.x, z: avatarRoot.position.z, heading: avatarRoot.rotation.y };
    }

    function commitAvatar(reason) {
      const current = currentAvatar();
      const before = acceptedState.avatar || {};
      const moved = Math.hypot((before.x || 0) - current.x, (before.z || 0) - current.z) > 0.012;
      const turned = Math.abs(normalizeAngle((before.heading || 0) - current.heading)) > 0.015;
      if (!moved && !turned) return { ok: true, unchanged: true };
      const next = clone(acceptedState);
      next.avatar = { ...next.avatar, x: current.x, z: current.z, heading: current.heading, look: clone(next.avatar.look || {}) };
      const result = commit('avatar', next, { reason, pose: avatarPose });
      if (!result.ok) {
        path = []; pathGoal = null; pathAction = null;
        manual = { x: 0, y: 0, active: false };
      }
      return result;
    }

    function clearPath() {
      path = []; pathGoal = null; pathAction = null;
    }

    function disposePreviewVisual() {
      if (!previewVisual) return;
      if (previewVisual.root && previewVisual.root.parent) previewVisual.root.parent.remove(previewVisual.root);
      for (const material of (previewVisual.materials || [])) safeCall(material && material.dispose && material.dispose.bind(material));
      safeCall(previewVisual.dispose);
      previewVisual = null;
    }

    function clearPreview() {
      disposePreviewVisual();
      previewVisual = null;
      if (previewState && previewState.instanceId) {
        const original = itemVisuals.get(previewState.instanceId);
        if (original) original.root.visible = true;
      }
      previewState = null;
      dirty = true;
    }

    function setPreviewVisual(placement, ok) {
      disposePreviewVisual();
      if (placement && catalog[placement.typeId]) {
        const visual = art.createItem(THREE, placement.typeId, artItemSpec(catalog[placement.typeId]), quality);
        if (visual && visual.root) {
          const root = visual.root;
          const previewMaterials = [];
          root.position.set(placement.x, 0.018, placement.z);
          root.rotation.y = placement.r * Math.PI / 2;
          root.userData = root.userData || {};
          root.userData.homePreview = true;
          if (typeof root.traverse === 'function') root.traverse(object => {
            if (!object.material) return;
            const original = Array.isArray(object.material) ? object.material : [object.material];
            const copies = original.map(material => {
              if (!material) return material;
              const copy = material.clone ? material.clone() : material;
              if (copy !== material) previewMaterials.push(copy);
              copy.transparent = true;
              copy.opacity = 0.48;
              copy.depthWrite = false;
              if (copy.emissive && copy.emissive.setHex) copy.emissive.setHex(ok ? 0x174b2b : 0x541818);
              return copy;
            });
            object.material = Array.isArray(object.material) ? copies : copies[0];
          });
          scene.add(root);
          previewVisual = { root, materials: previewMaterials, dispose: typeof visual.dispose === 'function' ? visual.dispose.bind(visual) : null };
        }
      }
      if (previewVisual && previewState && previewState.instanceId) {
        const original = itemVisuals.get(previewState.instanceId);
        if (original) original.root.visible = false;
      }
      dirty = true;
    }

    function makePlacementRequest(input) {
      if (!input) return null;
      if (input.placement) return { ...input.placement };
      return { typeId: input.typeId, instanceId: input.instanceId, x: input.x, z: input.z, r: input.r };
    }

    function preview(input) {
      if (disposed) return { ok: false, reason: 'disposed', placement: null };
      if (mode !== 'furnish') return { ok: false, reason: 'wrong-mode', placement: null };
      const snap = refreshHost();
      if (!snap) return { ok: false, reason: 'host-unavailable', placement: null };
      const request = makePlacementRequest(input);
      if (!request) return { ok: false, reason: 'invalid-placement', placement: null };
      if (activeAction && request.instanceId === activeAction.instanceId) {
        return { ok: false, reason: 'action-active', placement: null };
      }
      clearPreview();
      const result = Core.canPlace(request, makeWorld(acceptedState, snap.available || {}));
      if (result.placement) {
        previewState = clone(result.placement);
        setPreviewVisual(result.placement, result.ok);
      }
      emit({ type: 'selection', kind: 'placement', ok: result.ok, reason: result.reason, placement: clone(result.placement) });
      requestFrame();
      return result;
    }

    function place(input) {
      if (disposed) return { ok: false, reason: 'disposed' };
      if (mode !== 'furnish') return { ok: false, reason: 'wrong-mode' };
      const request = makePlacementRequest(input);
      if (!request) return { ok: false, reason: 'invalid-placement' };
      if (pathAction && request.instanceId === pathAction.instanceId) {
        clearPath(); pathAction = null; setAvatarPose('idle', 'loop', 0); commitAvatar('action-approach-cancel');
      }
      if (activeAction && request.instanceId === activeAction.instanceId) {
        pendingAfterExit = { type: 'place', request: clone(request) };
        cancelAction('placement');
        return { ok: true, pending: true };
      }
      const result = preview(request);
      if (!result.ok) return { ok: false, reason: result.reason };
      const placement = result.placement;
      const next = clone(acceptedState);
      let kind, details;
      if (placement.instanceId) {
        const existing = next.items.find(item => item.instanceId === placement.instanceId);
        if (!existing) { clearPreview(); return { ok: false, reason: 'missing-instance' }; }
        const from = { x: existing.x, z: existing.z, r: existing.r };
        const moved = Math.abs(existing.x - placement.x) > 1e-4 || Math.abs(existing.z - placement.z) > 1e-4;
        const rotated = existing.r !== placement.r;
        if (!moved && !rotated) { clearPreview(); return { ok: true, unchanged: true }; }
        existing.x = placement.x; existing.z = placement.z; existing.r = placement.r;
        kind = moved ? 'move' : 'rotate';
        details = { instanceId: existing.instanceId, typeId: existing.typeId, from, to: { x: existing.x, z: existing.z, r: existing.r }, rotationChanged: rotated };
      } else {
        const nextSerial = Number(next.serial) + 1;
        const instanceId = 'h' + nextSerial;
        if (next.items.some(item => item.instanceId === instanceId)) {
          clearPreview(); emitStatus('serial-collision', { instanceId });
          return { ok: false, reason: 'serial-collision' };
        }
        next.serial = nextSerial;
        next.items.push({ instanceId, typeId: placement.typeId, x: placement.x, z: placement.z, r: placement.r });
        kind = 'place';
        details = { instanceId, typeId: placement.typeId, x: placement.x, z: placement.z, r: placement.r };
      }
      const resultCommit = commit(kind, next, details);
      clearPreview();
      requestFrame();
      return resultCommit.ok ? { ok: true, state: clone(acceptedState), details } : { ok: false, reason: resultCommit.reason };
    }

    function store(instanceId) {
      if (disposed) return { ok: false, reason: 'disposed' };
      const snap = refreshHost();
      if (!snap) return { ok: false, reason: 'host-unavailable' };
      const existing = acceptedState.items.find(item => item.instanceId === instanceId);
      if (!existing) return { ok: false, reason: 'missing-instance' };
      if (previewState && previewState.instanceId === instanceId) clearPreview();
      if (activeAction && activeAction.instanceId === instanceId) {
        pendingAfterExit = { type: 'store', instanceId };
        cancelAction('store');
        return { ok: true, pending: true };
      }
      if (pathAction && pathAction.instanceId === instanceId) {
        clearPath(); pathAction = null; setAvatarPose('idle', 'loop', 0); commitAvatar('action-approach-cancel');
      }
      const next = clone(acceptedState);
      next.items = next.items.filter(item => item.instanceId !== instanceId);
      const result = commit('store', next, { instanceId, typeId: existing.typeId });
      return result.ok ? { ok: true, state: clone(acceptedState) } : { ok: false, reason: result.reason };
    }

    function changeLook(look) {
      if (disposed) return { ok: false, reason: 'disposed' };
      const snap = refreshHost();
      if (!snap) return { ok: false, reason: 'host-unavailable' };
      if (!look || typeof look !== 'object' || Array.isArray(look)) return { ok: false, reason: 'invalid-look' };
      const next = clone(acceptedState);
      next.avatar.look = { ...(next.avatar.look || {}), ...clone(look) };
      const result = commit('look', next, { look: clone(next.avatar.look) });
      return result.ok ? { ok: true, state: clone(acceptedState) } : { ok: false, reason: result.reason };
    }

    function stopSteer() {
      if (disposed) return false;
      if (pendingAfterExit && pendingAfterExit.type === 'steer') pendingAfterExit = null;
      const wasActive = manual.active;
      manual = { x: 0, y: 0, active: false };
      if (wasActive) {
        if (!activeAction) setAvatarPose(path.length ? 'walk' : 'idle', 'loop', 0);
        const result = commitAvatar('steer-stop');
        dirty = true; requestFrame();
        return result.ok;
      }
      return true;
    }

    function beginManual(dx, dy) {
      manual = { x: dx, y: dy, active: true };
      clearPath();
      pathAction = null;
      setAvatarPose('walk', 'loop', 1);
      dirty = true;
      requestFrame();
    }

    function steer(dx, dy) {
      if (disposed || hidden || mode !== 'explore') return false;
      petUsePending=null;
      if (!Number.isFinite(dx) || !Number.isFinite(dy)) return false;
      if (!refreshHost()) return false;
      const length = Math.hypot(dx, dy);
      if (length < 0.08) return stopSteer();
      if (previewState) return false;
      if (length > 1) { dx /= length; dy /= length; }
      if (activeAction) {
        pendingAfterExit = { type: 'steer', x: dx, y: dy };
        cancelAction('joystick');
        return true;
      }
      if (pathAction) { clearPath(); pathAction = null; }
      beginManual(dx, dy);
      return true;
    }

    function walkTo(target) {
      if (disposed || hidden || mode !== 'explore' || !target || !Number.isFinite(target.x) || !Number.isFinite(target.z)) return false;
      if (previewState) return false;
      petUsePending=null;
      if (!refreshHost()) return false;
      if (activeAction) {
        pendingAfterExit = { type: 'walk', target: { x: target.x, z: target.z } };
        cancelAction('walk');
        return true;
      }
      manual = { x: 0, y: 0, active: false };
      const hadPath = path.length > 0;
      clearPath();
      if (hadPath) setAvatarPose('idle', 'loop', 0);
      const worldModel = makeWorld(acceptedState, latestHostSnapshot.available || {});
      const route = Core.findPath(currentAvatar(), target, worldModel, { radius: AVATAR_RADIUS, cellSize: 0.2, goalSnapDistance: 0.7 });
      if (!route) {
        if (hadPath) commitAvatar('walk-replaced-unreachable');
        setAvatarPose('idle', 'loop', 0);
        emitStatus('destination-unreachable', { x: target.x, z: target.z });
        return false;
      }
      path = route;
      pathGoal = { x: target.x, z: target.z };
      pathKind = 'walk';
      pathAction = null;
      if (!path.length) {
        setAvatarPose('idle', 'loop', 0);
        if (hadPath) commitAvatar('walk-replaced-complete');
        return true;
      }
      setAvatarPose('walk', 'loop', 1);
      dirty = true; requestFrame();
      return true;
    }

    function interactionFor(item, actionId) {
      const record = itemVisuals.get(item.instanceId);
      const interactions = record && record.visual && Array.isArray(record.visual.interactions) ? record.visual.interactions : [];
      return interactions.find(interaction => interaction.id === actionId) || null;
    }

    function interactionCandidates(item, interaction) {
      const spec = catalog[item.typeId];
      const fp = Core.footprint(item.typeId, item.r, catalog);
      if (!fp) return [];
      const halfW = fp.w / 2, halfD = fp.d / 2;
      const radius = AVATAR_RADIUS + 0.24;
      const local = interaction && interaction.approach ? interaction.approach : { x: 0, z: halfD + radius };
      const first = Core.itemLocalToWorld(item, local);
      const candidates = [first];
      // The art-authored access point is mandatory for physical seating/rest:
      // never choose a shorter route behind the backrest or through a bed headboard.
      if (interaction && interaction.pose && interaction.pose.y > 0.1) return candidates;
      const localCandidates = [
        { x: 0, z: halfD + radius }, { x: 0, z: -halfD - radius },
        { x: -halfW - radius, z: 0 }, { x: halfW + radius, z: 0 },
        { x: -halfW - radius, z: halfD + radius }, { x: halfW + radius, z: halfD + radius },
        { x: -halfW - radius, z: -halfD - radius }, { x: halfW + radius, z: -halfD - radius }
      ];
      for (const point of localCandidates) candidates.push(Core.itemLocalToWorld(item, point));
      const unique = new Map();
      for (const p of candidates) unique.set(p.x.toFixed(3) + ':' + p.z.toFixed(3), p);
      return [...unique.values()];
    }

    function startActionAtStand(item, actionId, interaction, standPoint) {
      const poseAnchor = interaction && interaction.pose && Number.isFinite(interaction.pose.x) && Number.isFinite(interaction.pose.z)
        ? Core.itemLocalToWorld(item, interaction.pose) : standPoint;
      const worldModel = makeWorld(acceptedState, latestHostSnapshot.available || {});
      const poseIsSafe = Core.canOccupy(poseAnchor.x, poseAnchor.z, worldModel, { radius: AVATAR_RADIUS, ignoreInstanceId: null });
      // An authored seat/mattress is intentionally inside its own solid footprint.
      // Keep the host's saved avatar at the legal approach. Only the avatar render
      // root transitions to/from the pose anchor; never ignore any other object.
      const physicalPose = interaction && interaction.pose && interaction.pose.y > 0.1;
      const fromStand = currentAvatar();
      const insideItemPose = !!(physicalPose && !poseIsSafe);
      if (insideItemPose && (!Core.canOccupy(fromStand.x, fromStand.z, worldModel, {radius: AVATAR_RADIUS}) ||
          !Core.canOccupy(poseAnchor.x, poseAnchor.z, worldModel, {radius: AVATAR_RADIUS, ignoreInstanceId: item.instanceId}) ||
          !Core.segmentClear(fromStand, poseAnchor, worldModel, {radius: AVATAR_RADIUS, ignoreInstanceId: item.instanceId}))) {
        emitStatus('action-pose-unreachable', {instanceId: item.instanceId, actionId});
        return false;
      }
      const finalPoint = insideItemPose ? {x:fromStand.x,z:fromStand.z} : poseIsSafe ? poseAnchor : standPoint;
      const from = currentAvatar();
      if (Math.hypot(finalPoint.x - from.x, finalPoint.z - from.z) > 0.035) {
        const secondLeg = Core.findPath(from, finalPoint, worldModel, { radius: AVATAR_RADIUS, cellSize: 0.2, goalSnapDistance: 0.4 });
        if (!secondLeg) {
          emitStatus('action-pose-unreachable', { instanceId: item.instanceId, actionId });
          return false;
        }
        if (secondLeg.length) {
          path = secondLeg;
          pathGoal = finalPoint;
          pathKind = 'action-pose';
          pathAction = { type: 'pose', instanceId: item.instanceId, actionId, interaction, standPoint, finalPoint };
          setAvatarPose('walk', 'loop', 1);
          requestFrame();
          return true;
        }
      }
      avatarRoot.position.x = finalPoint.x;
      avatarRoot.position.z = finalPoint.z;
      const facing = interaction && interaction.pose && Number.isFinite(interaction.pose.facing)
        ? normalizeAngle(interaction.pose.facing + item.r * Math.PI / 2)
        : Math.atan2(item.x - finalPoint.x, item.z - finalPoint.z);
      avatarRoot.rotation.y = facing;
      const next = clone(acceptedState);
      next.avatar = { ...next.avatar, x: finalPoint.x, z: finalPoint.z, heading: facing, look: clone(next.avatar.look || {}) };
      const result = commit('action', next, { instanceId: item.instanceId, actionId, phase: 'enter' });
      if (!result.ok) return false;
      activeAction = {
        instanceId: item.instanceId, actionId, poseName: poseForAction(actionId), interaction,
        phase: 'enter', phaseElapsed: 0, elapsed: 0,
        durationMs: Number(interaction && interaction.durationMs) > 0 ? Number(interaction.durationMs) : 1800,
        loop: interaction ? interaction.loop !== false : ['sit', 'rest', 'read', 'tea'].includes(actionId),
        standPoint: { x: finalPoint.x, z: finalPoint.z },
        approachPoint: { x: standPoint.x, z: standPoint.z },
        poseY: interaction && interaction.pose && Number.isFinite(interaction.pose.y) ? interaction.pose.y : 0,
        seatPoint: insideItemPose ? {x:poseAnchor.x,z:poseAnchor.z} : null,
        seatApproach: insideItemPose ? {x:finalPoint.x,z:finalPoint.z} : null
      };
      if (insideItemPose) activeAction.approachPoint = {...activeAction.seatApproach};
      avatarRoot.position.y = insideItemPose ? 0 : activeAction.poseY;
      setAvatarPose(activeAction.poseName, 'enter', 0);
      const visual = itemVisuals.get(item.instanceId);
      if (visual && visual.visual && typeof visual.visual.setState === 'function') safeCall(visual.visual.setState.bind(visual.visual), { id: actionId, phase: 'enter' }, 0);
      emit({ type: 'selection', kind: 'action', instanceId: item.instanceId, actionId });
      requestFrame();
      return true;
    }

    function beginAction(item, actionId, interaction, standPoint) {
      const started = startActionAtStand(item, actionId, interaction, standPoint);
      if (!started) setAvatarPose('idle', 'loop', 0);
      return started;
    }

    function use(instanceId, actionId) {
      if (disposed || hidden) return false;
      const snap = refreshHost();
      if (!snap) return false;
      const item = acceptedState.items.find(entry => entry.instanceId === instanceId);
      if (!item) { emitStatus('missing-instance', { instanceId }); return false; }
      const spec = catalog[item.typeId];
      const actions = spec && Array.isArray(spec.actions) ? spec.actions : [];
      const selectedAction = actionId || actions[0];
      if (!selectedAction || !actions.includes(selectedAction)) {
        emitStatus('action-unavailable', { instanceId, actionId: selectedAction });
        return false;
      }
      if(selectedAction!=='pet')petUsePending=null;
      if (activeAction) {
        pendingAfterExit = { type: 'use', instanceId, actionId: selectedAction };
        cancelAction('replace-action');
        return true;
      }
      manual = { x: 0, y: 0, active: false };
      clearPath();
      if(selectedAction==='pet'&&recallPet(instanceId)){emitStatus('pet-returning',{instanceId,message:'Your cat is coming back to its bed.'});return true}
      if(selectedAction==='pet')clearPetTimer();
      const interaction = interactionFor(item, selectedAction);
      const candidates = interactionCandidates(item, interaction);
      const worldModel = makeWorld(acceptedState, snap.available || {});
      let best = null;
      for (const candidate of candidates) {
        const route = Core.findPath(currentAvatar(), candidate, worldModel, { radius: AVATAR_RADIUS, cellSize: 0.2, goalSnapDistance: 0.55 });
        if (!route) continue;
        const cost = route.reduce((sum, p, i) => sum + Math.hypot(p.x - (i ? route[i - 1].x : currentAvatar().x), p.z - (i ? route[i - 1].z : currentAvatar().z)), 0);
        if (!best || cost < best.cost) best = { candidate, route, cost };
      }
      if (!best) {
        setAvatarPose('idle', 'loop', 0);
        commitAvatar('action-no-approach');
        emitStatus('no-accessible-approach', { instanceId, actionId: selectedAction });
        return false;
      }
      const standPoint = best.route.length ? best.route[best.route.length - 1] : currentAvatar();
      const pending = { type: 'approach', instanceId, actionId: selectedAction, interaction, standPoint };
      if (!best.route.length) return beginAction(item, selectedAction, interaction, standPoint);
      path = best.route;
      pathGoal = best.candidate;
      pathKind = 'action-approach';
      pathAction = pending;
      setAvatarPose('walk', 'loop', 1);
      requestFrame();
      return true;
    }

    function finishActionCommit(reason) {
      if (!activeAction) return { ok: true, pending: false };
      const action = activeAction;
      const visual = itemVisuals.get(action.instanceId);
      setAvatarPose(action.poseName, 'exit', 0);
      if (visual && visual.visual && typeof visual.visual.setState === 'function') {
        safeCall(visual.visual.setState.bind(visual.visual), { id: action.actionId, phase: 'exit' }, EXIT_MS / 1000);
        safeCall(visual.visual.setState.bind(visual.visual), { id: action.actionId, phase: 'idle' }, 0);
      }
      avatarRoot.position.y = 0;
      if (action.seatApproach) {
        avatarRoot.position.x = action.seatApproach.x;
        avatarRoot.position.z = action.seatApproach.z;
      }
      activeAction = null;
      // Even when the legal saved approach did not change, publish the final
      // rendered pose (including restored ordinary wardrobe and grounded feet).
      dirty = true;
      schedulePet();

      // If the user has already queued another command, the current action anchor is
      // a validated walkable exit point. Otherwise return to the art-provided approach.
      if (!pendingAfterExit) {
        const current = currentAvatar();
        const approach = action.approachPoint;
        const route = Core.findPath(current, approach, makeWorld(), { radius: AVATAR_RADIUS, cellSize: 0.2, goalSnapDistance: 0.45 });
        if (route && route.length) {
          path = route;
          pathGoal = { x: approach.x, z: approach.z };
          pathKind = 'action-exit';
          pathAction = { type: 'exit', instanceId: action.instanceId, actionId: action.actionId, approachPoint: { x: approach.x, z: approach.z } };
          setAvatarPose('walk', 'loop', 1);
          requestFrame();
          return { ok: true, pending: true };
        }
        if (route && !route.length) {
          avatarRoot.position.x = approach.x;
          avatarRoot.position.z = approach.z;
        } else {
          emitStatus('action-exit-approach-unreachable', { instanceId: action.instanceId, actionId: action.actionId });
        }
      }
      setAvatarPose('idle', 'loop', 0);
      const result = commitAvatar(reason || 'action-exit');
      return { ok: result.ok, pending: false };
    }

    function runPendingAfterExit() {
      const pending = pendingAfterExit;
      pendingAfterExit = null;
      if (!pending || disposed) return;
      if (pending.type === 'steer') beginManual(pending.x, pending.y);
      else if (pending.type === 'walk') walkTo(pending.target);
      else if (pending.type === 'store') store(pending.instanceId);
      else if (pending.type === 'place') place(pending.request);
      else if (pending.type === 'use') use(pending.instanceId, pending.actionId);
    }

    function cancelAction(reason = 'cancel') {
      if (disposed) return false;
      if(petUsePending){petUsePending=null;return true;}
      if (pathAction) {
        clearPath();
        pathAction = null;
        setAvatarPose('idle', 'loop', 0);
        commitAvatar('action-approach-cancel');
        return true;
      }
      if (!activeAction) return false;
      if (activeAction.phase !== 'exit') {
        if(activeAction.seatPoint)activeAction.exitFrom={x:avatarRoot.position.x,y:avatarRoot.position.y,z:avatarRoot.position.z};
        activeAction.swingExitAngle=activeAction.swingAngle||0;
        activeAction.phase = 'exit';
        activeAction.phaseElapsed = 0;
        activeAction.exitReason = reason;
        setAvatarPose(activeAction.poseName, 'exit', 0);
        const visual = itemVisuals.get(activeAction.instanceId);
        if (visual && visual.visual && typeof visual.visual.setState === 'function') safeCall(visual.visual.setState.bind(visual.visual), { id: activeAction.actionId, phase: 'exit' }, 0);
        requestFrame();
      }
      return true;
    }

    function forceFinishAction(reason) {
      if (!activeAction) return;
      const action = activeAction;
      const visual = itemVisuals.get(action.instanceId);
      setAvatarPose(action.poseName, 'exit', 0);
      if (visual && visual.visual && typeof visual.visual.setState === 'function') {
        safeCall(visual.visual.setState.bind(visual.visual), { id: action.actionId, phase: 'exit' }, EXIT_MS / 1000);
        safeCall(visual.visual.setState.bind(visual.visual), { id: action.actionId, phase: 'idle' }, 0);
      }
      avatarRoot.position.y = 0;
      if (reason === 'item-removed') {
        avatarRoot.position.x = acceptedState.avatar.x;
        avatarRoot.position.z = acceptedState.avatar.z;
        if (Number.isFinite(acceptedState.avatar.heading)) avatarRoot.rotation.y = acceptedState.avatar.heading;
      } else if (action.seatApproach) {
        avatarRoot.position.x = action.seatApproach.x;
        avatarRoot.position.z = action.seatApproach.z;
      } else {
        const current = currentAvatar();
        const approach = action.approachPoint;
        if (Core.segmentClear(current, approach, makeWorld(), { radius: AVATAR_RADIUS })) {
          avatarRoot.position.x = approach.x;
          avatarRoot.position.z = approach.z;
        }
      }
      activeAction = null;
      schedulePet();
      setAvatarPose('idle', 'loop', 0);
      if (reason === 'item-removed') pendingAfterExit = null;
      else commitAvatar('action-force-exit');
      runPendingAfterExit();
    }

    function setMode(nextMode) {
      if (disposed || !['explore', 'furnish', 'avatar'].includes(nextMode)) return false;
      if (nextMode !== mode) {
        resetPet();
        pendingAfterExit = null;
        if (activeAction) forceFinishAction('mode-change');
        manual = { x: 0, y: 0, active: false };
        clearPath();
        pathAction = null;
        clearPreview();
        if (nextMode !== 'explore') commitAvatar('mode-change');
        if(nextMode==='avatar'&&mode!=='avatar'){viewBeforeAvatar={zoom,target:{...cameraTarget},angle:cameraAngle,area:cameraAreaMode};zoom=1;cameraAngle=avatarRoot.rotation.y+Math.PI/4;}
        else if(mode==='avatar'&&nextMode!=='avatar'&&viewBeforeAvatar){zoom=viewBeforeAvatar.zoom;cameraTarget=viewBeforeAvatar.target;cameraAngle=viewBeforeAvatar.angle;cameraAreaMode=viewBeforeAvatar.area;viewBeforeAvatar=null;}
        mode=nextMode;updateCamera();if(mode==='explore')schedulePet();else clearPetTimer();
        if (nextMode !== 'explore') setAvatarPose('idle', 'loop', 0);
      }
      dirty = true; requestFrame();
      return true;
    }

    function decorFlags(){
      return Object.fromEntries((host.roomDecor?.()||[]).map(row=>[row.slot,row.active]));
    }
    let decorCamera=null;
    function showDecor(row,keep=false){
      if(disposed)return;
      if(row){
        decorCamera={zoom,target:{...cameraTarget},angle:cameraAngle,area:cameraAreaMode};
        cameraAreaMode='detail';cameraAngle=Math.PI/4;
        const floor=row.slot==='floor',walls=row.slot==='walls';
        cameraTarget=floor?{x:-3,y:.25,z:-.2}:walls?{x:-4.4,y:1.2,z:-2.25}:{x:-3,y:1.3,z:-3};
        zoom=floor?.83:walls?1:1.36;
      }else if(decorCamera){
        zoom=decorCamera.zoom;cameraTarget=decorCamera.target;cameraAngle=decorCamera.angle;cameraAreaMode=decorCamera.area;
        decorCamera=null;
      }else return;
      if(!keep){
        const flags=decorFlags();
        if(row)flags[row.slot]=!row.active;
        const next=art.createWorld(THREE,layout,quality,flags);
        scene.remove(world.root);world.dispose();world=next;scene.add(world.root);
      }
      updateCamera();requestFrame();emit({type:'camera-area',area:cameraAreaMode});
    }

    function cameraRotate(quarterTurns) {
      if (disposed || !Number.isFinite(quarterTurns)) return false;
      cameraAngle = normalizeAngle(cameraAngle + quarterTurns * Math.PI / 2);
      updateCamera(); requestFrame(); return true;
    }

    function cameraZoom(delta) {
      if (disposed || !Number.isFinite(delta)) return false;
      // delta is signed: positive zooms in, negative zooms out.
      zoom = clamp(zoom * Math.exp(clamp(delta, -2, 2) * 0.12), 0.68, mode==='avatar'?1.8:2.6);
      updateCamera(); requestFrame(); return true;
    }

    function cameraArea(region){
      if(disposed||!['all','home','garden','follow'].includes(region)||(region==='garden'&&!hasGarden))return false;
      cameraAreaMode=region;zoom=1;
      const b=areas[region]||homeBounds;
      cameraTarget=region==='follow'&&avatarRoot?{x:avatarRoot.position.x,y:.72,z:avatarRoot.position.z}:{x:(b.minX+b.maxX)/2,y:.7,z:(b.minZ+b.maxZ)/2};
      updateCamera();emit({type:'camera-area',area:cameraAreaMode});requestFrame();return true;
    }
    function cameraOverview(){
      if(mode==='avatar'){zoom=1;updateCamera();requestFrame();return true;}
      return cameraArea('all');
    }

    function cameraPan(dx, dy) {
      if (disposed || !Number.isFinite(dx) || !Number.isFinite(dy)) return false;
      if(cameraAreaMode==='follow'){
        cameraAreaMode='detail';cameraTarget={x:avatarRoot.position.x,y:.72,z:avatarRoot.position.z};emit({type:'camera-area',area:'detail'});
      }
      const worldDelta = Core.screenToWorld(dx, dy, cameraAngle);
      const bounds = Core.worldBounds(layout);
      cameraTarget.x = clamp(cameraTarget.x + worldDelta.x, bounds.minX - 3, bounds.maxX + 3);
      cameraTarget.z = clamp(cameraTarget.z + worldDelta.z, bounds.minZ - 3, bounds.maxZ + 3);
      updateCamera(); requestFrame(); return true;
    }

    function pick(clientX, clientY) {
      if (disposed || !Number.isFinite(clientX) || !Number.isFinite(clientY)) return { kind: 'none' };
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return { kind: 'none' };
      ndc.set(((clientX - rect.left) / rect.width) * 2 - 1, -((clientY - rect.top) / rect.height) * 2 + 1);
      raycaster.setFromCamera(ndc, camera);
      let floor = null;
      if (raycaster.ray && typeof raycaster.ray.intersectPlane === 'function') floor = raycaster.ray.intersectPlane(plane, groundPoint);
      const roots = [...itemVisuals.values()].filter(record => record.root.visible).map(record => record.root);
      let hits = [];
      if (roots.length && typeof raycaster.intersectObjects === 'function') hits = raycaster.intersectObjects(roots, true) || [];
      if (hits.length) {
        let object = hits[0].object;
        while (object && !(object.userData && object.userData.homeInstanceId)) object = object.parent;
        if (object && object.userData.homeInstanceId) {
          return { kind: 'item', instanceId: object.userData.homeInstanceId, x: floor ? groundPoint.x : object.position.x, z: floor ? groundPoint.z : object.position.z };
        }
      }
      if (floor && Core.pointInUnion(groundPoint.x, groundPoint.z, layout.zones || [])) return { kind: 'floor', x: groundPoint.x, z: groundPoint.z };
      return { kind: 'none' };
    }

    function tickManual(dt) {
      if (!manual.active || activeAction || mode !== 'explore') return false;
      const vector = Core.screenToWorld(manual.x, manual.y, cameraAngle);
      const magnitude = Math.min(1, Math.hypot(vector.x, vector.z));
      if (magnitude < 0.05) return false;
      const distance = DEFAULT_STEER_SPEED * magnitude * dt;
      const moved = Core.sweptMove(currentAvatar(), vector.x / Math.max(1e-6, Math.hypot(vector.x, vector.z)) * distance,
        vector.z / Math.max(1e-6, Math.hypot(vector.x, vector.z)) * distance, makeWorld(), { radius: AVATAR_RADIUS });
      const dx = moved.x - avatarRoot.position.x, dz = moved.z - avatarRoot.position.z;
      if (moved.moved) {
        avatarRoot.position.x = moved.x; avatarRoot.position.z = moved.z;
        setHeading(dx, dz, dt);
        walkClock += dt * 10.5;
        setAvatarPose('walk', 'loop', magnitude);
        animateAvatar(dt, magnitude);
        dirty = true;
        return true;
      }
      setAvatarPose('idle', 'loop', 0);
      animateAvatar(dt, 0);
      return false;
    }

    function replanPath() {
      if (!pathGoal) return false;
      const next = Core.findPath(currentAvatar(), pathGoal, makeWorld(), { radius: AVATAR_RADIUS, cellSize: 0.2, goalSnapDistance: 0.55 });
      if (!next) return false;
      path = next;
      return true;
    }

    function completePath(completedAction) {
      pathGoal = null;
      pathAction = null;
      if (completedAction && completedAction.type === 'exit') {
        setAvatarPose('idle', 'loop', 0);
        const result = commitAvatar('action-exit-approach');
        if (result.ok) runPendingAfterExit();
        else pendingAfterExit = null;
        return;
      }
      if (completedAction) {
        const item = acceptedState.items.find(entry => entry.instanceId === completedAction.instanceId);
        if (item) beginAction(item, completedAction.actionId, completedAction.interaction, completedAction.standPoint);
        else { setAvatarPose('idle', 'loop', 0); commitAvatar('action-item-missing'); }
      } else {
        setAvatarPose('idle', 'loop', 0);
        commitAvatar(pathKind === 'action-pose' ? 'action-position' : pathKind === 'action-exit' ? 'action-exit' : 'walk-complete');
      }
    }

    function tickPath(dt) {
      if (!path.length || manual.active) return false;
      const target = path[0];
      const current = currentAvatar();
      const dx = target.x - current.x, dz = target.z - current.z;
      const distance = Math.hypot(dx, dz);
      if (distance < 0.025) {
        avatarRoot.position.x = target.x; avatarRoot.position.z = target.z;
        path.shift(); dirty = true;
      } else {
        const step = Math.min(distance, DEFAULT_WALK_SPEED * dt);
        const moved = Core.sweptMove(current, dx / distance * step, dz / distance * step, makeWorld(), { radius: AVATAR_RADIUS });
        if (!moved.moved || Math.hypot(moved.x - current.x, moved.z - current.z) + 0.002 < step * 0.45) {
          if (!replanPath()) {
            clearPath();
            setAvatarPose('idle', 'loop', 0);
            commitAvatar('path-blocked');
            emitStatus('path-blocked');
            return false;
          }
          if (!path.length) completePath(pathAction);
          return true;
        }
        avatarRoot.position.x = moved.x; avatarRoot.position.z = moved.z;
        setHeading(moved.x - current.x, moved.z - current.z, dt);
        walkClock += dt * 10;
        setAvatarPose('walk', 'loop', 1);
        animateAvatar(dt, 1);
        dirty = true;
        if (Math.hypot(target.x - avatarRoot.position.x, target.z - avatarRoot.position.z) < 0.035) path.shift();
      }
      if (!path.length) completePath(pathAction);
      return true;
    }

    function tickAction(dt) {
      if (!activeAction) return false;
      const action = activeAction;
      action.phaseElapsed += dt * 1000;
      if (action.seatPoint) {
        const smooth = t => { t=clamp(t,0,1); return t*t*(3-2*t); };
        const a = action.seatApproach, b = action.seatPoint;
        if (action.phase === 'enter') {
          const t=smooth(action.phaseElapsed/ENTER_MS);
          avatarRoot.position.set(a.x+(b.x-a.x)*t,action.poseY*t+(action.interaction?.entryLift||0)*Math.sin(Math.PI*t),a.z+(b.z-a.z)*t);
        } else if(action.phase==='loop'){
          const pendulum=action.interaction?.pendulum,item=acceptedState.items.find(i=>i.instanceId===action.instanceId);
          if(action.actionId==='swing'&&pendulum&&item){
            const t=(action.elapsed+dt*1000)/1000,amplitude=quality.reducedMotion?0:.25*Math.min(1,t*.8);
            const angle=amplitude*Math.sin(t*TAU/2.5);action.swingAngle=angle;
            const pos=Core.itemLocalToWorld(item,{x:0,z:-pendulum.length*Math.sin(angle)});
            avatarRoot.position.set(pos.x,pendulum.pivotY-pendulum.length*Math.cos(angle),pos.z);
          }else if(action.actionId==='swim'&&action.interaction?.swimMotion&&item&&!quality.reducedMotion){
            const p=(action.elapsed+dt*1000)/1000*TAU/4.8,mm=action.interaction.swimMotion;
            const x=mm.x*Math.sin(p),z=mm.z*Math.sin(p*2);action.motionX=x;action.motionZ=z;
            const v=Core.itemLocalToWorld(item,{x,z});avatarRoot.position.set(v.x,action.poseY,v.z);
            const tangent=Core.rotateLocal(mm.x*Math.cos(p),2*mm.z*Math.cos(2*p),item.r);
            setHeading(tangent.x,tangent.z,dt);
          }else avatarRoot.position.set(b.x,action.poseY,b.z);
        } else if(action.phase==='exit'){
          const f=action.exitFrom||{x:b.x,y:action.poseY,z:b.z},t=smooth(action.phaseElapsed/EXIT_MS);
          action.swingAngle=(action.swingExitAngle||0)*(1-t);
          avatarRoot.position.set(f.x+(a.x-f.x)*t,f.y*(1-t)+(action.interaction?.entryLift||0)*Math.sin(Math.PI*t),f.z+(a.z-f.z)*t);
        }
      }
      if (action.phase === 'enter' && action.phaseElapsed >= ENTER_MS) {
        action.phase = 'loop'; action.phaseElapsed = 0;
        setAvatarPose(action.poseName, 'loop', 0);
        const visual = itemVisuals.get(action.instanceId);
        if (visual && visual.visual && typeof visual.visual.setState === 'function') safeCall(visual.visual.setState.bind(visual.visual), { id: action.actionId, phase: 'loop' }, dt);
      } else if (action.phase === 'loop') {
        action.elapsed += dt * 1000;
        if (!action.loop && action.elapsed >= action.durationMs) cancelAction('completed');
      } else if (action.phase === 'exit' && action.phaseElapsed >= EXIT_MS) {
        const result = finishActionCommit(action.exitReason || 'action-exit');
        if (!result.pending) {
          if (result.ok) runPendingAfterExit();
          else pendingAfterExit = null;
        }
        return !!result.pending;
      }
      const visual = itemVisuals.get(action.instanceId);
      if (visual && visual.visual && typeof visual.visual.setState === 'function') safeCall(visual.visual.setState.bind(visual.visual), {id:action.actionId,phase:action.phase,swingAngle:action.swingAngle||0,motionX:action.motionX||0,motionZ:action.motionZ||0},dt);
      animateAvatar(dt, 0);
      dirty = true;
      return true;
    }

    function frame(now) {
      frameHandle = 0;
      if (disposed || hidden) return;
      const elapsed=lastFrameTime?Math.max(0,(now-lastFrameTime)/1000):1/60;
      // Preserve reasonably continuous movement on older tablets: swept-circle collision
      // safely subdivides larger physics steps, and the GPU pixel budget falls once
      // only if several active frames are consistently slow.
      const dt=clamp(elapsed,0,.16);
      if(manual.active||path.length||activeAction){
        slowFrames=elapsed>.11?slowFrames+1:Math.max(0,slowFrames-1);
        if(slowFrames>=7&&renderDpr>.80){renderDpr=.80;renderer.setPixelRatio(renderDpr);dirty=true;slowFrames=0;}
      }
      lastFrameTime=now;
      let active = false;
      if (manual.active) active = tickManual(dt) || active;
      if (path.length) active = tickPath(dt) || active;
      if (activeAction) active = tickAction(dt) || active;
      if(petRoam?.route.length)active=tickPet(dt)||active;
      if(active&&!quality.reducedMotion)for(const record of itemVisuals.values()){if(record!==petRecord(petRoam?.id)&&record.visual?.ambient&&record.root.visible)safeCall(record.visual.ambient.bind(record.visual),dt);}
      if(cameraAreaMode==='follow'&&(manual.active||path.length))updateCamera();
      if (dirty) render();
      if(manual.active||path.length||activeAction||petRoam?.route.length||dirty)requestFrame();else lastFrameTime=0;
    }

    function onVisibilityChange() {
      hidden = !!(doc && doc.hidden);
      if (hidden) {
        resetPet();
        manual = { x: 0, y: 0, active: false };
        pointerState.clear(); pinchDistance = 0;
        clearPath();
        pendingAfterExit = null;
        if (activeAction) forceFinishAction('hidden');
        commitAvatar('hidden');
        if (frameHandle) { caf(frameHandle); frameHandle = 0; }
        lastFrameTime = 0;
      } else {
        lastFrameTime = 0;
        dirty = true;
        resize();
        schedulePet();requestFrame();
      }
    }

    function onBlur() {
      if (manual.active) stopSteer();
      pointerState.clear(); pinchDistance = 0;
    }

    const onCanvasPointerDown = event => {
      if (disposed) return;
      pointerState.set(event.pointerId, { x: event.clientX, y: event.clientY });
      if (pointerState.size === 2) {
        const [a, b] = [...pointerState.values()];
        pinchDistance = Math.hypot(a.x - b.x, a.y - b.y);
        pinchZoom = zoom;
      }
    };
    const onCanvasPointerMove = event => {
      if (!pointerState.has(event.pointerId)) return;
      const point = pointerState.get(event.pointerId);
      point.x = event.clientX; point.y = event.clientY;
      if (pointerState.size === 2) {
        const [a, b] = [...pointerState.values()];
        const distance = Math.hypot(a.x - b.x, a.y - b.y);
        if (pinchDistance > 0) {
          zoom = clamp(pinchZoom * distance / pinchDistance, 0.68, mode==='avatar'?1.8:2.6);
          updateCamera(); requestFrame();
        }
      }
    };
    const onCanvasPointerUp = event => {
      pointerState.delete(event.pointerId);
      if (pointerState.size < 2) pinchDistance = 0;
    };
    const onWheel = event => {
      if (disposed) return;
      if (event.preventDefault) event.preventDefault();
      cameraZoom(-Number(event.deltaY || 0) * 0.001);
    };

    if (ResizeObserverCtor) {
      const observer = new ResizeObserverCtor(resize);
      observer.observe(canvas);
      resize._observer = observer;
    } else if (win && win.addEventListener) {
      win.addEventListener('resize', resize);
      resize._windowListener = true;
    }
    if (doc && doc.addEventListener) doc.addEventListener('visibilitychange', onVisibilityChange);
    if (win && win.addEventListener) win.addEventListener('blur', onBlur);
    if (canvas.addEventListener) {
      canvas.addEventListener('pointerdown', onCanvasPointerDown);
      canvas.addEventListener('pointermove', onCanvasPointerMove);
      canvas.addEventListener('pointerup', onCanvasPointerUp);
      canvas.addEventListener('pointercancel', onCanvasPointerUp);
      canvas.addEventListener('lostpointercapture', onCanvasPointerUp);
      canvas.addEventListener('wheel', onWheel, { passive: false });
    }

    function snapshot() {
      if (disposed) return deepFreeze(clone(acceptedState));
      refreshHost();
      return deepFreeze(clone(acceptedState));
    }

    function dispose() {
      if (disposed) return;
      resetPet();
      pendingAfterExit = null;
      if (manual.active) stopSteer();
      if (activeAction) forceFinishAction('dispose');
      clearPath();
      commitAvatar('dispose');
      clearPreview();
      clearPetTimer();disposed = true;
      if (frameHandle) { caf(frameHandle); frameHandle = 0; }
      if (resize._observer) resize._observer.disconnect();
      if (resize._windowListener && win) win.removeEventListener('resize', resize);
      if (doc && doc.removeEventListener) doc.removeEventListener('visibilitychange', onVisibilityChange);
      if (win && win.removeEventListener) win.removeEventListener('blur', onBlur);
      if (canvas.removeEventListener) {
        canvas.removeEventListener('pointerdown', onCanvasPointerDown);
        canvas.removeEventListener('pointermove', onCanvasPointerMove);
        canvas.removeEventListener('pointerup', onCanvasPointerUp);
        canvas.removeEventListener('pointercancel', onCanvasPointerUp);
        canvas.removeEventListener('lostpointercapture', onCanvasPointerUp);
        canvas.removeEventListener('wheel', onWheel);
      }
      pointerState.clear();
      for (const record of itemVisuals.values()) disposeItemVisual(record);
      itemVisuals.clear();
      if (avatarRoot && avatarRoot.parent) avatarRoot.parent.remove(avatarRoot);
      if (avatarVisual && typeof avatarVisual.dispose === 'function') safeCall(avatarVisual.dispose.bind(avatarVisual));
      if (world && world.root && world.root.parent) world.root.parent.remove(world.root);
      if (world && typeof world.dispose === 'function') safeCall(world.dispose.bind(world));
      if (renderer && typeof renderer.dispose === 'function') safeCall(renderer.dispose.bind(renderer));
      if (renderer && typeof renderer.forceContextLoss === 'function') safeCall(renderer.forceContextLoss.bind(renderer));
    }

    // Initial frame is deliberately rendered once; subsequent frames are demand-driven.
    dirty = true;
    requestFrame();

    return Object.freeze({
      snapshot,
      setMode,
      steer,
      stopSteer,
      walkTo,
      use,
      cancelAction,
      cameraRotate,
      cameraZoom,
      cameraPan,
      showDecor,
      cameraOverview,
      cameraArea,
      preview,
      cancelPreview(){ if(disposed) return false; clearPreview(); requestFrame(); return true; },
      place,
      store,
      changeLook,
      pick,
      resize,
      dispose
    });
  }

  const namespace = window.NileHomeEngine || {};
  namespace.mount = mount;
  window.NileHomeEngine = Object.freeze(namespace);
})();
