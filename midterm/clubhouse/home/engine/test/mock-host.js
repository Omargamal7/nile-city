/* Atomic, synchronous mock host. It owns availability and accepted state; it never charges coins. */
;(() => {
  'use strict';
  function makeMockHost(initialState, initialAvailable = {}) {
    let state = JSON.parse(JSON.stringify(initialState));
    let available = { ...initialAvailable };
    let coins = 0;
    const commits = [];
    let failNext = false;
    function snapshot() { return { state: JSON.parse(JSON.stringify(state)), coins, available: { ...available } }; }
    function commit(kind, nextState, details = {}) {
      commits.push({ kind, nextState: JSON.parse(JSON.stringify(nextState)), details: JSON.parse(JSON.stringify(details)) });
      if (failNext) { failNext = false; return { ok: false, reason: 'fixture-rejected', state: snapshot().state }; }
      if (!nextState || nextState.v !== 1 || !Array.isArray(nextState.items)) return { ok: false, reason: 'invalid-state', state: snapshot().state };
      const beforeIds = new Map(state.items.map(item => [item.instanceId, item]));
      const afterIds = new Map(nextState.items.map(item => [item.instanceId, item]));
      if (kind === 'place') {
        if (afterIds.size !== beforeIds.size + 1 || nextState.serial !== state.serial + 1) return { ok: false, reason: 'not-one-new-item', state: snapshot().state };
        const added = nextState.items.find(item => !beforeIds.has(item.instanceId));
        if (!added || added.instanceId !== 'h' + nextState.serial || (available[added.typeId] || 0) < 1) return { ok: false, reason: 'not-owned-or-bad-id', state: snapshot().state };
        available[added.typeId]--;
      } else if (kind === 'store') {
        if (beforeIds.size !== afterIds.size + 1 || nextState.serial !== state.serial) return { ok: false, reason: 'not-one-stored-item', state: snapshot().state };
        const removed = state.items.find(item => !afterIds.has(item.instanceId));
        if (!removed || details.instanceId !== removed.instanceId) return { ok: false, reason: 'wrong-stored-item', state: snapshot().state };
        available[removed.typeId] = (available[removed.typeId] || 0) + 1;
      } else if (kind === 'move' || kind === 'rotate') {
        if (beforeIds.size !== afterIds.size || nextState.serial !== state.serial) return { ok: false, reason: 'bad-spatial-count', state: snapshot().state };
        const changed = state.items.filter(item => JSON.stringify(item) !== JSON.stringify(afterIds.get(item.instanceId)));
        if (changed.length !== 1 || !details.instanceId || !afterIds.has(details.instanceId)) return { ok: false, reason: 'not-one-moved-item', state: snapshot().state };
      } else if (['avatar','look','action'].includes(kind)) {
        if (beforeIds.size !== afterIds.size || nextState.serial !== state.serial) return { ok: false, reason: 'avatar-commit-mutated-items', state: snapshot().state };
        for (const id of beforeIds.keys()) if (!afterIds.has(id)) return { ok: false, reason: 'avatar-commit-removed-item', state: snapshot().state };
      } else return { ok: false, reason: 'unknown-kind', state: snapshot().state };
      if (coins !== 0) throw new Error('fixture coins changed unexpectedly');
      state = JSON.parse(JSON.stringify(nextState));
      return { ok: true, state: snapshot().state };
    }
    return {
      snapshot, commit, commits,
      setFailNext(value = true) { failNext = value; },
      setAvailable(typeId, count) { available[typeId] = count; },
      inspect() { return { state: JSON.parse(JSON.stringify(state)), available: { ...available }, coins, commits: JSON.parse(JSON.stringify(commits)) }; }
    };
  }
  if(typeof window!=='undefined')window.NileHomeMockHost={makeMockHost};
  else if(typeof module!=='undefined')module.exports={makeMockHost};
})();