/* Neutral fixture art for engine tests and the offline harness. Not production art. */
;(() => {
  'use strict';
  function createWorld(THREE, layout) {
    const root = new THREE.Group();
    root.userData.homeKind = 'world';
    root.userData.layout = layout;
    let currentView = null;
    return { root, setView(info) { currentView = info; root.userData.view = currentView; }, dispose() { root.userData.disposed = true; } };
  }
  function createItem(THREE, typeId, spec) {
    const root = new THREE.Group();
    root.userData.homeType = typeId;
    root.userData.homeSpec = spec;
    let currentState = { id: null, phase: 'idle' };
    const actions = Array.isArray(spec.actions) ? spec.actions : [];
    const footprint = spec.footprint || { w: 0.8, d: 0.8 };
    const interactions = actions.map(id => ({
      id,
      approach: { x: 0, z: footprint.d / 2 + 0.47 },
      pose: { x: 0, y: 0, z: footprint.d / 2 + 0.47, facing: Math.PI },
      durationMs: 900,
      loop: ['sit', 'rest', 'read', 'tea'].includes(id)
    }));
    return { root, interactions, setState(state) { currentState = state; root.userData.action = currentState; }, dispose() { root.userData.disposed = true; } };
  }
  function createAvatar(THREE, look) {
    const root = new THREE.Group();
    root.userData.homeAvatar = true;
    root.userData.look = look;
    return {
      root,
      setLook(next) { root.userData.look = next; },
      animate(state, dt) { root.userData.pose = state.pose; root.userData.phase = state.phase; root.userData.animationDt = dt; },
      dispose() { root.userData.disposed = true; }
    };
  }
  if(typeof window!=='undefined')window.NileHomeStubArt={createWorld,createItem,createAvatar};
  else if(typeof module!=='undefined')module.exports={createWorld,createItem,createAvatar};
})();