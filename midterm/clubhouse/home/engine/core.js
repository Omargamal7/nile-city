/* Nile Home Engine — pure spatial/navigation core. No DOM, renderer, persistence or economy. */
;(() => {
  'use strict';

  const SQRT2 = Math.SQRT2;
  const EPS = 1e-5;
  const DEFAULT_RADIUS = 0.23;

  function finite(n) { return typeof n === 'number' && Number.isFinite(n); }
  function clamp(n, lo, hi) { return Math.max(lo, Math.min(hi, n)); }
  function clone(value) { return value == null ? value : JSON.parse(JSON.stringify(value)); }
  function validRotation(r) { return Number.isInteger(r) && r >= 0 && r <= 3; }

  function footprint(typeId, r, catalog) {
    const spec = catalog && catalog[typeId];
    if (!spec || !spec.footprint) return null;
    const w = Number(spec.footprint.w), d = Number(spec.footprint.d);
    if (!(w > 0) || !(d > 0)) return null;
    return (r & 1) ? { w: d, d: w } : { w, d };
  }

  function rectFor(typeId, x, z, r, catalog) {
    const fp = footprint(typeId, r, catalog);
    if (!fp || !finite(x) || !finite(z)) return null;
    return { minX: x - fp.w / 2, maxX: x + fp.w / 2, minZ: z - fp.d / 2, maxZ: z + fp.d / 2, x, z, w: fp.w, d: fp.d };
  }

  function obstacleRect(o) {
    if (!o || !finite(o.x) || !finite(o.z) || !(o.w > 0) || !(o.d > 0)) return null;
    const swap = ((Number(o.r) || 0) & 1) === 1;
    const w = swap ? o.d : o.w, d = swap ? o.w : o.d;
    return { minX: o.x - w / 2, maxX: o.x + w / 2, minZ: o.z - d / 2, maxZ: o.z + d / 2, x: o.x, z: o.z, w, d };
  }

  function rectsOverlap(a, b, clearance = 0) {
    return !!a && !!b && a.minX < b.maxX + clearance - EPS && a.maxX > b.minX - clearance + EPS &&
      a.minZ < b.maxZ + clearance - EPS && a.maxZ > b.minZ - clearance + EPS;
  }

  function circleRectOverlap(x, z, radius, rect) {
    const cx = clamp(x, rect.minX, rect.maxX);
    const cz = clamp(z, rect.minZ, rect.maxZ);
    const dx = x - cx, dz = z - cz;
    return dx * dx + dz * dz < radius * radius - EPS;
  }

  function pointInZone(x, z, zone, margin = 0) {
    return x >= zone.xMin + margin - EPS && x <= zone.xMax - margin + EPS &&
      z >= zone.zMin + margin - EPS && z <= zone.zMax - margin + EPS;
  }

  function pointInUnion(x, z, zones) {
    return zones.some(zone => pointInZone(x, z, zone, 0));
  }

  function circleInsideUnion(x, z, radius, zones) {
    if (!pointInUnion(x, z, zones)) return false;
    if (radius <= 0) return true;
    // Sampling the full circumference keeps the capsule inside the union of connected rooms.
    for (let i = 0; i < 16; i++) {
      const a = i * Math.PI / 8;
      if (!pointInUnion(x + Math.cos(a) * radius, z + Math.sin(a) * radius, zones)) return false;
    }
    return true;
  }

  function canOccupy(x, z, world, options = {}) {
    const radius = options.radius == null ? DEFAULT_RADIUS : options.radius;
    const ignoreInstanceId = options.ignoreInstanceId || null;
    const zones = world.layout.zones || [];
    if (!circleInsideUnion(x, z, radius, zones)) return false;

    for (const obstacle of (world.layout.obstacles || [])) {
      const rect = obstacleRect(obstacle);
      if (rect && circleRectOverlap(x, z, radius, rect)) return false;
    }

    const items = world.state && Array.isArray(world.state.items) ? world.state.items : [];
    for (const item of items) {
      if (item.instanceId === ignoreInstanceId) continue;
      const spec = world.catalog[item.typeId];
      if (!spec || spec.solid === false) continue;
      const rect = rectFor(item.typeId, item.x, item.z, item.r, world.catalog);
      if (rect && circleRectOverlap(x, z, radius, rect)) return false;
    }
    return true;
  }

  function rectInsideZone(rect, zone) {
    return rect.minX >= zone.xMin - EPS && rect.maxX <= zone.xMax + EPS &&
      rect.minZ >= zone.zMin - EPS && rect.maxZ <= zone.zMax + EPS;
  }

  function findAllowedZone(rect, allowedZones, layout) {
    const names = Array.isArray(allowedZones) ? allowedZones : [];
    for (const zone of (layout.zones || [])) {
      if (names.includes(zone.id) && rectInsideZone(rect, zone)) return zone.id;
    }
    return null;
  }

  function availableCount(available, typeId) {
    if (!available) return 0;
    const value = available instanceof Map ? available.get(typeId) : available[typeId];
    const n = Number(value);
    return Number.isFinite(n) ? Math.max(0, Math.floor(n)) : 0;
  }

  function canPlace(request, world) {
    const result = { ok: false, reason: 'invalid-placement', placement: null };
    if (!request || typeof request !== 'object') return result;
    const typeId = request.typeId;
    const spec = world.catalog && world.catalog[typeId];
    if (!spec) return { ...result, reason: 'unknown-item' };
    const r = request.r;
    if (!validRotation(r)) return { ...result, reason: 'invalid-rotation' };
    if (!finite(request.x) || !finite(request.z)) return { ...result, reason: 'invalid-position' };

    const existing = request.instanceId ? (world.state.items || []).find(item => item.instanceId === request.instanceId) : null;
    if (request.instanceId && !existing) return { ...result, reason: 'missing-instance' };
    if (existing && existing.typeId !== typeId) return { ...result, reason: 'type-mismatch' };

    const rect = rectFor(typeId, request.x, request.z, r, world.catalog);
    if (!rect) return { ...result, reason: 'invalid-footprint' };
    const zone = findAllowedZone(rect, spec.allowedZones, world.layout);
    const placement = {
      typeId,
      instanceId: existing ? existing.instanceId : undefined,
      x: request.x,
      z: request.z,
      r,
      zone,
      footprint: { w: rect.w, d: rect.d },
      solid: spec.solid !== false
    };
    if (!existing && availableCount(world.available, typeId) < 1) return { ...result, reason: 'not-owned', placement };
    if (!zone) return { ...result, reason: 'outside-allowed-zone', placement };

    for (const obstacle of (world.layout.obstacles || [])) {
      const other = obstacleRect(obstacle);
      if (other && rectsOverlap(rect, other, 0.025)) return { ...result, reason: 'wall-clearance', placement };
    }

    if (spec.solid !== false) {
      for (const item of (world.state.items || [])) {
        if (existing && item.instanceId === existing.instanceId) continue;
        const otherSpec = world.catalog[item.typeId];
        if (!otherSpec || otherSpec.solid === false) continue;
        const other = rectFor(item.typeId, item.x, item.z, item.r, world.catalog);
        if (other && rectsOverlap(rect, other, 0.035)) return { ...result, reason: 'furniture-overlap', placement };
      }

      if (!world.skipAvatarClearance) {
        const avatar = world.state.avatar || {};
        const avatarRadius = world.avatarRadius == null ? DEFAULT_RADIUS : world.avatarRadius;
        if (finite(avatar.x) && finite(avatar.z) && circleRectOverlap(avatar.x, avatar.z, avatarRadius + 0.035, rect)) {
          return { ...result, reason: 'avatar-clearance', placement };
        }
      }
    }

    // Leisure seating reserves an entry corridor, not just a decoration footprint.
    // Existing saves are validated structurally; the placement UI prevents new blockages.
    if(!world.skipAvatarClearance){
      const oldItems=world.state.items||[],id=existing?existing.instanceId:'__placement_preview__';
      const items=[...oldItems.filter(i=>i.instanceId!==id),{instanceId:id,typeId,x:request.x,z:request.z,r}];
      const trial={...world,state:{...world.state,items}};
      for(const i of items){
        const access=world.catalog[i.typeId]?.access;
        if(!access)continue;
        const stand=itemLocalToWorld(i,access),seat=itemLocalToWorld(i,{x:0,z:0});
        if(!canOccupy(stand.x,stand.z,trial,{radius:DEFAULT_RADIUS})||
           !segmentClear(stand,seat,trial,{radius:DEFAULT_RADIUS,ignoreInstanceId:i.instanceId}))
          return {...result,reason:'seat-access',placement};
      }
    }
    return { ok: true, reason: null, placement };
  }

  function worldBounds(layout) {
    const zones = layout.zones || [];
    if (!zones.length) return { minX: -1, maxX: 1, minZ: -1, maxZ: 1 };
    return {
      minX: Math.min(...zones.map(z => z.xMin)),
      maxX: Math.max(...zones.map(z => z.xMax)),
      minZ: Math.min(...zones.map(z => z.zMin)),
      maxZ: Math.max(...zones.map(z => z.zMax))
    };
  }

  function makeGrid(layout, cellSize = 0.2) {
    const bounds = worldBounds(layout);
    const nx = Math.max(1, Math.ceil((bounds.maxX - bounds.minX) / cellSize));
    const nz = Math.max(1, Math.ceil((bounds.maxZ - bounds.minZ) / cellSize));
    return {
      ...bounds, cellSize, nx, nz,
      cellAt(x, z) {
        return [clamp(Math.floor((x - bounds.minX) / cellSize), 0, nx - 1), clamp(Math.floor((z - bounds.minZ) / cellSize), 0, nz - 1)];
      },
      pointAt(ix, iz) {
        return { x: bounds.minX + (ix + 0.5) * cellSize, z: bounds.minZ + (iz + 0.5) * cellSize };
      }
    };
  }

  function nearestWalkable(point, world, grid, options = {}) {
    const radius = options.radius == null ? DEFAULT_RADIUS : options.radius;
    const ignoreInstanceId = options.ignoreInstanceId || null;
    const [cx, cz] = grid.cellAt(point.x, point.z);
    const maxRing = options.maxRing == null ? Math.ceil(1.1 / grid.cellSize) : options.maxRing;
    let best = null;
    for (let ring = 0; ring <= maxRing; ring++) {
      for (let dz = -ring; dz <= ring; dz++) {
        for (let dx = -ring; dx <= ring; dx++) {
          if (Math.max(Math.abs(dx), Math.abs(dz)) !== ring) continue;
          const ix = cx + dx, iz = cz + dz;
          if (ix < 0 || iz < 0 || ix >= grid.nx || iz >= grid.nz) continue;
          const p = grid.pointAt(ix, iz);
          if (!canOccupy(p.x, p.z, world, { radius, ignoreInstanceId })) continue;
          const distance = (p.x - point.x) ** 2 + (p.z - point.z) ** 2;
          if (!best || distance < best.distance) best = { point: p, distance, ix, iz };
        }
      }
      if (best && ring * grid.cellSize > Math.sqrt(best.distance) + grid.cellSize) break;
    }
    return best;
  }

  function segmentClear(a, b, world, options = {}) {
    const radius = options.radius == null ? DEFAULT_RADIUS : options.radius;
    const ignoreInstanceId = options.ignoreInstanceId || null;
    const dx = b.x - a.x, dz = b.z - a.z;
    const length = Math.hypot(dx, dz);
    const step = Math.max(0.025, Math.min(0.055, radius * 0.22));
    const count = Math.max(1, Math.ceil(length / step));
    for (let i = 1; i <= count; i++) {
      const t = i / count;
      if (!canOccupy(a.x + dx * t, a.z + dz * t, world, { radius, ignoreInstanceId })) return false;
    }
    return true;
  }

  class MinHeap {
    constructor() { this.data = []; }
    push(entry) {
      const a = this.data; a.push(entry);
      let i = a.length - 1;
      while (i > 0) {
        const p = (i - 1) >> 1;
        if (a[p].f <= entry.f) break;
        a[i] = a[p]; i = p;
      }
      a[i] = entry;
    }
    pop() {
      const a = this.data;
      if (!a.length) return null;
      const first = a[0], last = a.pop();
      if (a.length) {
        let i = 0;
        while (true) {
          let c = i * 2 + 1;
          if (c >= a.length) break;
          if (c + 1 < a.length && a[c + 1].f < a[c].f) c++;
          if (a[c].f >= last.f) break;
          a[i] = a[c]; i = c;
        }
        a[i] = last;
      }
      return first;
    }
    get size() { return this.data.length; }
  }

  function octile(dx, dz) {
    dx = Math.abs(dx); dz = Math.abs(dz);
    return dx > dz ? dx + (SQRT2 - 1) * dz : dz + (SQRT2 - 1) * dx;
  }

  function findPath(from, to, world, options = {}) {
    const cellSize = options.cellSize || 0.2;
    const radius = options.radius == null ? DEFAULT_RADIUS : options.radius;
    const ignoreInstanceId = options.ignoreInstanceId || null;
    const grid = makeGrid(world.layout, cellSize);
    if (!finite(from.x) || !finite(from.z) || !finite(to.x) || !finite(to.z)) return null;
    const start = nearestWalkable(from, world, grid, { radius, ignoreInstanceId, maxRing: 6 });
    const goal = nearestWalkable(to, world, grid, { radius, ignoreInstanceId, maxRing: Math.ceil((options.goalSnapDistance || 0.75) / cellSize) });
    if (!start || !goal) return null;

    const exactGoal = { x: to.x, z: to.z };
    const startPoint = { x: from.x, z: from.z };
    if (Math.hypot(exactGoal.x - startPoint.x, exactGoal.z - startPoint.z) < 0.035) return [];
    if (start.ix === goal.ix && start.iz === goal.iz) {
      if (canOccupy(exactGoal.x, exactGoal.z, world, { radius, ignoreInstanceId }) && segmentClear(startPoint, exactGoal, world, { radius, ignoreInstanceId })) return [exactGoal];
      if (segmentClear(startPoint, goal.point, world, { radius, ignoreInstanceId })) return [goal.point];
      return null;
    }

    const total = grid.nx * grid.nz;
    const startId = start.iz * grid.nx + start.ix;
    const goalId = goal.iz * grid.nx + goal.ix;
    const g = new Float64Array(total); g.fill(Infinity);
    const parent = new Int32Array(total); parent.fill(-1);
    const closed = new Uint8Array(total);
    const open = new MinHeap();
    const dirs = [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]];
    const walkable = (ix, iz) => {
      if (ix < 0 || iz < 0 || ix >= grid.nx || iz >= grid.nz) return false;
      const p = grid.pointAt(ix, iz);
      return canOccupy(p.x, p.z, world, { radius, ignoreInstanceId });
    };

    g[startId] = 0;
    open.push({ id: startId, f: octile(goal.ix - start.ix, goal.iz - start.iz), g: 0 });
    while (open.size) {
      const current = open.pop();
      if (closed[current.id] || current.g > g[current.id] + EPS) continue;
      if (current.id === goalId) break;
      closed[current.id] = 1;
      const ix = current.id % grid.nx, iz = Math.floor(current.id / grid.nx);
      for (const [dx, dz] of dirs) {
        const nx = ix + dx, nz = iz + dz;
        if (!walkable(nx, nz)) continue;
        if (dx && dz && (!walkable(ix + dx, iz) || !walkable(ix, iz + dz))) continue;
        const nextId = nz * grid.nx + nx;
        if (closed[nextId]) continue;
        const nextG = current.g + (dx && dz ? SQRT2 : 1);
        if (nextG + EPS >= g[nextId]) continue;
        g[nextId] = nextG; parent[nextId] = current.id;
        open.push({ id: nextId, g: nextG, f: nextG + octile(goal.ix - nx, goal.iz - nz) });
      }
    }
    if (goalId !== startId && parent[goalId] < 0) return null;

    const raw = [];
    for (let id = goalId; id !== startId; id = parent[id]) {
      if (id < 0) return null;
      raw.push(grid.pointAt(id % grid.nx, Math.floor(id / grid.nx)));
    }
    raw.reverse();

    // Greedy line-of-sight smoothing. Every segment is checked with the full avatar radius.
    const smooth = [];
    let anchor = startPoint, index = 0;
    while (index < raw.length) {
      let farthest = index;
      for (let j = raw.length - 1; j >= index; j--) {
        if (segmentClear(anchor, raw[j], world, { radius, ignoreInstanceId })) { farthest = j; break; }
      }
      smooth.push(raw[farthest]); anchor = raw[farthest]; index = farthest + 1;
    }
    const snappedGoal = goal.point;
    if (canOccupy(exactGoal.x, exactGoal.z, world, { radius, ignoreInstanceId }) && segmentClear(anchor, exactGoal, world, { radius, ignoreInstanceId })) {
      if (!smooth.length || Math.hypot(anchor.x - exactGoal.x, anchor.z - exactGoal.z) > 0.04) smooth.push(exactGoal);
    } else if (!smooth.length || Math.hypot(anchor.x - snappedGoal.x, anchor.z - snappedGoal.z) > 0.04) {
      if (segmentClear(anchor, snappedGoal, world, { radius, ignoreInstanceId })) smooth.push(snappedGoal);
    }
    return smooth;
  }

  function sweptMove(from, dx, dz, world, options = {}) {
    const target = { x: from.x + dx, z: from.z + dz };
    if (segmentClear(from, target, world, options)) return { x: target.x, z: target.z, moved: Math.hypot(dx, dz) > EPS, blocked: false };

    // Slide along the unobstructed axis; test each candidate as a swept circle too.
    const axes = Math.abs(dx) >= Math.abs(dz) ? [[dx, 0], [0, dz]] : [[0, dz], [dx, 0]];
    let x = from.x, z = from.z, moved = false;
    for (const [sx, sz] of axes) {
      const candidate = { x: x + sx, z: z + sz };
      if (segmentClear({ x, z }, candidate, world, options)) {
        x = candidate.x; z = candidate.z; moved = moved || Math.hypot(sx, sz) > EPS;
      }
    }
    return { x, z, moved, blocked: true };
  }

  function screenToWorld(dx, dy, angle) {
    const c = Math.cos(angle), s = Math.sin(angle);
    return { x: c * dx + s * dy, z: -s * dx + c * dy };
  }

  function rotateLocal(x, z, r) {
    const turn = ((r % 4) + 4) % 4;
    const clean = value => Object.is(value, -0) ? 0 : value;
    if (turn === 0) return { x: clean(x), z: clean(z) };
    if (turn === 1) return { x: clean(z), z: clean(-x) };
    if (turn === 2) return { x: clean(-x), z: clean(-z) };
    return { x: clean(-z), z: clean(x) };
  }

  function itemLocalToWorld(item, local) {
    const p = rotateLocal(Number(local.x) || 0, Number(local.z) || 0, item.r || 0);
    return { x: item.x + p.x, z: item.z + p.z };
  }

  const api = Object.freeze({
    DEFAULT_RADIUS, clone, finite, clamp, validRotation, footprint, rectFor, obstacleRect,
    rectsOverlap, circleRectOverlap, pointInZone, pointInUnion, circleInsideUnion,
    canOccupy, canPlace, makeGrid, nearestWalkable, segmentClear, findPath, sweptMove,
    screenToWorld, rotateLocal, itemLocalToWorld, worldBounds, availableCount
  });
  if (typeof window !== 'undefined') {
    const namespace = window.NileHomeEngine || (window.NileHomeEngine = {});
    Object.defineProperty(namespace, '_core', { value: api, enumerable: false, configurable: false, writable: false });
  }
})();