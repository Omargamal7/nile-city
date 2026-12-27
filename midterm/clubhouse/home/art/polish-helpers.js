function decorateHomeWall(THREE, tr, upper, len, H, ops, side) {
  if (!upper || len < 1.3 || H < 1.8 || (upper.userData && upper.userData._hDec)) return 0;
  (upper.userData || (upper.userData = {}))._hDec = 1;
  const sgn = side < 0 ? -1 : 1, rotY = sgn < 0 ? Math.PI : 0, cache = (tr && (tr._hc || (tr._hc = {}))) || {};
  const rg = x => (tr && tr.g && tr.g(x)) || x, rm = x => (tr && tr.m && tr.m(x)) || x, rt = x => (tr && tr.t && tr.t(x)) || x;
  const mkTex = (k, w, h, rep, draw) => {
    if (cache[k]) return cache[k];
    const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
    const t = rt(new THREE.CanvasTexture(c)); if (THREE.SRGBColorSpace) t.colorSpace = THREE.SRGBColorSpace;
    if (rep) t.wrapS = THREE.RepeatWrapping; return (cache[k] = t); };
  let x0 = -len / 2, x1 = len / 2, mn = Infinity, mx = -Infinity;
  for (const c of upper.children) if (c.isMesh && c.geometry) {
    const bb = c.geometry.boundingBox || (c.geometry.computeBoundingBox(), c.geometry.boundingBox);
    if (bb) { mn = Math.min(mn, c.position.x + bb.min.x); mx = Math.max(mx, c.position.x + bb.max.x); } }
  if (mn < mx && mx - mn > 0.2) { x0 = mn; x1 = mx; }
  const raw = Array.isArray(ops) ? ops : [], sh = x0 < -0.05 && raw.some(o => o.e > x1 + 0.2) ? -len / 2 : x0 >= -0.05 && raw.some(o => o.s < -0.05) ? len / 2 : 0;
  let spans = [[x0 + 0.28, x1 - 0.28]];
  for (const o of raw) {
    if (!o || o.e <= o.s || (o.t != null && o.b != null && o.t <= o.b)) continue;
    const a = o.s + sh - 0.24, b = o.e + sh + 0.24;
    spans = spans.flatMap(([u, v]) => b <= u || a >= v ? [[u, v]] : [...(a > u ? [[u, a]] : []), ...(b < v ? [[b, v]] : [])]); }
  spans = spans.filter(([u, v]) => v - u >= 0.95).sort((a, b) => (b[1] - b[0]) - (a[1] - a[0]));
  if (!spans.length) return 0;
  const artMat = v => cache['am' + v] || (cache['am' + v] = rm(new THREE.MeshStandardMaterial({ roughness: 0.88, metalness: 0, map: mkTex('a' + v, 384, 256, 0, (x, w, h) => {
    x.fillStyle = v ? '#e8dcc8' : '#efe3ce'; x.fillRect(0, 0, w, h); x.fillStyle = '#d3bea0'; x.fillRect(10, 10, w - 20, h - 20);
    const sg = x.createLinearGradient(0, 10, 0, h - 10); sg.addColorStop(0, 'rgba(92,66,42,.26)'); sg.addColorStop(0.2, 'rgba(92,66,42,0)'); sg.addColorStop(1, 'rgba(255,250,240,.22)');
    x.fillStyle = sg; x.fillRect(10, 10, w - 20, h - 20); x.save();
    if (v) { x.beginPath(); x.moveTo(72, 228); x.lineTo(72, 142); x.arc(192, 142, 120, Math.PI, 0); x.lineTo(312, 228); x.closePath(); x.strokeStyle = '#316f7c'; x.lineWidth = 5; x.stroke(); x.clip(); }
    else { x.strokeStyle = '#c59952'; x.lineWidth = 4; x.strokeRect(20, 20, w - 40, h - 40); for (let i = 28; i < w - 28; i += 20) { x.fillStyle = (i / 20 | 0) % 2 ? '#2f6f7e' : '#c98856'; x.fillRect(i, 12, 10, 6); x.fillRect(i, h - 18, 10, 6); } x.beginPath(); x.rect(28, 28, w - 56, h - 56); x.clip(); }
    const sky = x.createLinearGradient(0, 22, 0, 152); sky.addColorStop(0, v ? '#87bfd0' : '#96c4d4'); sky.addColorStop(1, '#fae5bf');
    x.fillStyle = sky; x.fillRect(0, 0, w, 156); x.fillStyle = '#fff1c9'; x.beginPath(); x.arc(v ? 192 : 112, v ? 116 : 82, v ? 28 : 24, 0, 7); x.fill();
    if (!v) { x.fillStyle = '#d7b27f'; x.beginPath(); x.moveTo(64, 152); x.lineTo(132, 92); x.lineTo(192, 152); x.fill(); x.fillStyle = '#bc9465'; x.beginPath(); x.moveTo(132, 92); x.lineTo(192, 152); x.lineTo(146, 152); x.fill(); x.fillStyle = '#d2ae7c'; x.beginPath(); x.moveTo(166, 152); x.lineTo(208, 114); x.lineTo(248, 152); x.fill(); }
    x.fillStyle = '#d6b689'; x.beginPath(); x.moveTo(0, 150); x.quadraticCurveTo(192, 136, w, 152); x.lineTo(w, h); x.lineTo(0, h); x.fill();
    const wt = x.createLinearGradient(0, 150, 0, h); wt.addColorStop(0, '#448b99'); wt.addColorStop(1, '#265867'); x.fillStyle = wt; x.fillRect(0, 150, w, h - 150);
    x.fillStyle = 'rgba(255,238,194,.38)'; for (let i = 0; i < 8; i++) x.fillRect(78 + ((i * 37) % 210), 160 + i * 7, 26 + (i % 3) * 12, 2);
    if (!v) {
      x.fillStyle = '#b99364'; x.beginPath(); x.ellipse(298, 174, 56, 18, 0, 0, 7); x.fill();
      x.fillStyle = '#5c3c26'; x.beginPath(); x.moveTo(138, 178); x.quadraticCurveTo(164, 192, 198, 177); x.lineTo(188, 169); x.lineTo(144, 170); x.fill();
      x.fillStyle = '#fbf4e6'; x.beginPath(); x.moveTo(162, 171); x.lineTo(166, 102); x.quadraticCurveTo(188, 132, 194, 166); x.closePath(); x.fill();
      x.strokeStyle = '#6f4e34'; x.lineWidth = 2; x.beginPath(); x.moveTo(164, 171); x.lineTo(166, 102); x.stroke();
      x.strokeStyle = '#6f5136'; x.lineWidth = 5; x.beginPath(); x.moveTo(278, 168); x.quadraticCurveTo(286, 128, 300, 96); x.stroke(); x.strokeStyle = '#4f734e'; x.lineWidth = 4;
      for (let a = -2.2; a <= 0.7; a += 0.7) { x.beginPath(); x.moveTo(300, 96); x.quadraticCurveTo(300 + Math.cos(a) * 28, 86, 300 + Math.cos(a) * 44, 108); x.stroke(); }
    } else for (const px of [126, 258]) {
      x.fillStyle = '#61825a'; x.beginPath(); x.ellipse(px, 204, 18, 5, 0, 0, 7); x.fill();
      x.strokeStyle = '#5f7e58'; x.lineWidth = 4; x.beginPath(); x.moveTo(px, 228); x.quadraticCurveTo(px + (px < 192 ? 12 : -12), 178, px, 150); x.stroke();
      x.fillStyle = '#f8ecd4'; x.beginPath(); x.arc(px, 148, 10, Math.PI, 0); x.fill(); x.fillStyle = '#dca443'; x.beginPath(); x.arc(px, 148, 4, 0, 7); x.fill(); }
    x.restore(); if (v) { x.fillStyle = '#e7d8c0'; x.fillRect(62, 228, 260, 12); x.fillStyle = 'rgba(72,48,28,.22)'; x.fillRect(62, 240, 260, 6); } }) })));
  const fMat = cache.fm || (cache.fm = rm(new THREE.MeshStandardMaterial({ color: '#9c7853', roughness: 0.8, metalness: 0 })));
  const zMat = cache.zm || (cache.zm = rm(new THREE.MeshStandardMaterial({ roughness: 0.9, metalness: 0, map: mkTex('fz', 256, 48, 1, (x, w, h) => {
    x.fillStyle = '#f0e5d1'; x.fillRect(0, 0, w, h); x.fillStyle = '#be8254'; x.fillRect(0, 3, w, 4); x.fillRect(0, h - 7, w, 4);
    for (let i = 0; i < 8; i++) { const cx = i * 32 + 16; x.fillStyle = i % 2 ? '#367583' : '#d2a253'; x.beginPath(); x.moveTo(cx, 12); x.lineTo(cx + 8, 24); x.lineTo(cx, 36); x.lineTo(cx - 8, 24); x.fill(); x.fillStyle = '#8fa486'; x.fillRect(cx - 2, 22, 4, 4); } }) })));
  const putArt = (u, v, vi) => {
    const sw = v - u, pw = Math.min(1.42, Math.max(0.58, sw < 1.8 ? sw - 0.34 : sw * 0.44)), ph = Math.min(1.02, Math.max(0.56, Math.min(H * 0.34, pw * 0.72))), w = Math.min(pw, ph * 1.65);
    const cy = Math.min(Math.max(1.45, H * 0.56), H - ph / 2 - 0.32), cx = (u + v) / 2;
    const fr = new THREE.Mesh(rg(new THREE.BoxGeometry(w + 0.08, ph + 0.08, 0.022)), fMat), ar = new THREE.Mesh(rg(new THREE.PlaneGeometry(w, ph)), artMat(vi & 1));
    fr.position.set(cx, cy, sgn * 0.101); ar.position.set(cx, cy, sgn * 0.118); ar.rotation.y = rotY; upper.add(fr, ar); return { top: cy + ph / 2, n: 2 }; };
  const seed = ((len * 13 + Math.abs(x0) * 7) | 0) & 1, r0 = putArt(spans[0][0], spans[0][1], seed); let added = r0.n;
  if (spans[1] && spans[1][1] - spans[1][0] >= 1.15) added += putArt(spans[1][0], spans[1][1], seed ^ 1).n;
  else if (spans[0][1] - spans[0][0] >= 2.0 && r0.top <= H - 0.36) {
    const fw = spans[0][1] - spans[0][0] - 0.16, fg = rg(new THREE.PlaneGeometry(fw, 0.14)), uv = fg.attributes.uv, rep = Math.max(1, Math.round(fw / 0.9));
    for (let i = 0; i < uv.count; i++) uv.setX(i, uv.getX(i) * rep); uv.needsUpdate = true;
    const fz = new THREE.Mesh(fg, zMat); fz.position.set((spans[0][0] + spans[0][1]) / 2, H - 0.2, sgn * 0.099); fz.rotation.y = rotY; upper.add(fz); added += 1; }
  return added; }

function polishedFloorTexture(T, tr, kind, w, h, repX, repY) {
  const isW = /wood|oak|plank|timber|parq/i.test(String(kind || ''));
  const cw = Math.max(128, Math.min(512, Math.round(w >= 32 ? w : 256))), ch = Math.max(128, Math.min(512, Math.round(h >= 32 ? h : 256)));
  const c = document.createElement('canvas'); c.width = cw; c.height = ch; const x = c.getContext('2d');
  let sd = (isW ? 0x51a3 : 0x2c7d) ^ ((cw * 31) | 0) ^ ((ch * 17) | 0);
  const R = () => { let t = (sd += 0x6D2B79F5); t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  if (isW) {
    const rows = 4, rh = ch / rows;
    for (let r = 0; r < rows; r++) {
      const cut = ((r % 2 ? 0.34 : 0.68) + (R() - 0.5) * 0.08) * cw;
      for (const [a, b] of [[0, cut], [cut, cw]]) {
        const d = Math.round((R() - 0.5) * 18), ry = r * rh, pw = b - a;
        x.fillStyle = `rgb(${201 + d},${169 + Math.round(d * 0.85)},${132 + Math.round(d * 0.7)})`; x.fillRect(a, ry, pw, rh);
        x.save(); x.beginPath(); x.rect(a, ry, pw, rh); x.clip();
        for (let g = 0; g < 16; g++) { const gy = ry + R() * rh; x.strokeStyle = g % 4 ? `rgba(128,94,58,${0.05 + R() * 0.07})` : `rgba(244,231,208,${0.06 + R() * 0.05})`; x.lineWidth = 1 + R() * 1.4; x.beginPath(); x.moveTo(a, gy); x.bezierCurveTo(a + pw * 0.33, gy + (R() - 0.5) * 5, a + pw * 0.66, gy + (R() - 0.5) * 5, b, gy + (R() - 0.5) * 3); x.stroke(); }
        if (R() < 0.38) { const kx = a + 20 + R() * Math.max(10, pw - 40), ky = ry + 12 + R() * (rh - 24); for (let k = 1; k <= 3; k++) { x.strokeStyle = `rgba(104,76,46,${0.18 - k * 0.04})`; x.lineWidth = 1.2; x.beginPath(); x.ellipse(kx, ky, k * 4.5, k * 2.1, 0, 0, 7); x.stroke(); } }
        x.restore(); x.strokeStyle = 'rgba(138,108,74,.34)'; x.lineWidth = 1.5; x.strokeRect(a + 0.5, ry + 0.5, pw - 1, rh - 1); } } }
  else {
    const n = 2, tw = cw / n, th = ch / n;
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
      const d = Math.round((R() - 0.5) * 14), tx = i * tw, ty = j * th;
      x.fillStyle = `rgb(${229 + d},${216 + Math.round(d * 0.92)},${196 + Math.round(d * 0.8)})`; x.fillRect(tx, ty, tw, th); x.save(); x.beginPath(); x.rect(tx, ty, tw, th); x.clip();
      for (let s = 0; s < 14; s++) { const sy = ty + R() * th; x.strokeStyle = s % 3 ? `rgba(176,156,128,${0.06 + R() * 0.07})` : `rgba(255,250,240,${0.14 + R() * 0.1})`; x.lineWidth = 2 + R() * 5; x.beginPath(); x.moveTo(tx, sy); x.bezierCurveTo(tx + tw * 0.35, sy + (R() - 0.5) * 12, tx + tw * 0.65, sy + (R() - 0.5) * 12, tx + tw, sy + (R() - 0.5) * 8); x.stroke(); }
      for (let v = 0; v < 2; v++) { const vy = ty + R() * th; x.strokeStyle = 'rgba(154,134,108,.18)'; x.lineWidth = 1.1; x.beginPath(); x.moveTo(tx, vy); x.bezierCurveTo(tx + tw * 0.3, vy + (R() - 0.5) * 26, tx + tw * 0.7, vy + (R() - 0.5) * 26, tx + tw, vy + (R() - 0.5) * 18); x.stroke(); }
      for (let p = 0; p < 55; p++) { x.fillStyle = `rgba(148,128,100,${0.05 + R() * 0.09})`; x.fillRect(tx + R() * tw, ty + R() * th, 1 + R() * 3, 1 + R() * 1.4); }
      x.restore(); x.strokeStyle = 'rgba(196,180,154,.65)'; x.lineWidth = 2; x.strokeRect(tx + 1, ty + 1, tw - 2, th - 2); x.strokeStyle = 'rgba(255,252,244,.35)'; x.lineWidth = 1; x.strokeRect(tx + 2.5, ty + 2.5, tw - 5, th - 5); } }
  const rawTex = new T.CanvasTexture(c), tex = (tr && tr.t && tr.t(rawTex)) || rawTex;
  if (T.SRGBColorSpace) tex.colorSpace = T.SRGBColorSpace; tex.wrapS = tex.wrapT = T.RepeatWrapping; tex.anisotropy = 4;
  tex.repeat.set(repX > 0 ? repX : w && w < 32 ? Math.max(1, w / 2.2) : 1, repY > 0 ? repY : h && h < 32 ? Math.max(1, h / 2.2) : 1);
  return tex; }
