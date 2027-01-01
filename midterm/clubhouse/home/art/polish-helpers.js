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

// Local, deterministic surface artwork. Each floor is one textured quad, not hundreds of tile meshes.
// Texture coordinates cover the whole zone, so metres retain the same pattern scale in every room.
function homeZoneSurface(T,tr,z,walls=[],zones=[],oak=false) {
  if(typeof document==='undefined')return null;
  const w=z.xMax-z.xMin,d=z.zMax-z.zMin, isBed=z.id==='bedroom',out=z.id==='veranda',garden=z.id==='garden';
  const c=document.createElement('canvas');c.width=768;c.height=Math.max(128,Math.round(768*d/w));const x=c.getContext('2d');if(!x)return null;
  const W=c.width,H=c.height,sc=W/w, sy=H/d;
  let seed=3181+(isBed?97:out?314:garden?906:0);
  const R=()=>((seed=Math.imul(1664525,seed)+1013904223)|0)>>>0;
  const u=()=>R()/4294967296;
  const color=(c,n)=>'rgb('+c.map(v=>Math.max(0,Math.min(255,Math.round(v+n)))).join(',')+')';
  const drawTile=(a,b,tw,th,base,grain=false)=>{
    const n=(u()-.5)*19, gr=x.createLinearGradient(a,b,a+tw,b+th);
    gr.addColorStop(0,color(base,n+5));gr.addColorStop(1,color(base,n-6));x.fillStyle=gr;x.fillRect(a+.8,b+.8,tw-1.6,th-1.6);
    x.save();x.beginPath();x.rect(a+1,b+1,tw-2,th-2);x.clip();
    if(grain){
      for(let i=0;i<14;i++){let gy=b+u()*th;x.strokeStyle=i%4?'rgba(79,42,21,.12)':'rgba(255,233,194,.18)';x.lineWidth=.5+u();x.beginPath();x.moveTo(a,gy);x.bezierCurveTo(a+tw*.3,gy+(u()-.5)*5,a+tw*.6,gy+(u()-.5)*7,a+tw,gy);x.stroke();}
    }else{
      for(let i=0;i<6;i++){let gy=b+u()*th;x.strokeStyle='rgba(117,92,65,.07)';x.lineWidth=1+u()*2;x.beginPath();x.moveTo(a,gy);x.bezierCurveTo(a+tw*.35,gy+(u()-.5)*18,a+tw*.65,gy+(u()-.5)*15,a+tw,gy+(u()-.5)*8);x.stroke();}
    }
    x.restore();x.strokeStyle='rgba(255,248,230,.3)';x.strokeRect(a+1,b+1,tw-2,th-2);
  };
  if(garden){
    // A real playable lawn with earthy planting beds and generous open leisure area.
    // The visual borders are only floor surfaces; children can freely place rewards anywhere in the zone.
    // One baked garden surface: broad turf variation, hand-cut stone pavers,
    // and genuine-looking soil furrows stay visible even at the overview scale.
    const grass=x.createLinearGradient(0,0,W,H);grass.addColorStop(0,'#8fa86b');grass.addColorStop(.63,'#78985c');grass.addColorStop(1,'#678c50');
    x.fillStyle=grass;x.fillRect(0,0,W,H);
    for(let i=0;i<16;i++){
      const px=(i+.5)*W/16, g=x.createLinearGradient(px-W/32,0,px+W/32,0);
      g.addColorStop(0,'rgba(213,226,154,0)');g.addColorStop(.5,i%2?'rgba(229,232,173,.125)':'rgba(44,77,39,.095)');g.addColorStop(1,'rgba(213,226,154,0)');
      x.fillStyle=g;x.fillRect(px-W/32,0,W/16,H);
    }
    for(let i=0;i<2700;i++){const px=u()*W,py=u()*H; x.strokeStyle=i%3?'rgba(42,83,42,.19)':'rgba(246,241,181,.22)';x.lineWidth=.8;x.beginPath();x.moveTo(px,py);x.lineTo(px+(u()-.5)*3,py-1-u()*4);x.stroke()}
    // Edge contact shading suggests the low stone surround and hedge without
    // adding raycast geometry, fake rewards or obstacles in the playable lawn.
    for(const [x0,y0,x1,y1,left,top,ww,hh] of [[0,0,0,18,0,0,W,18],[0,H,0,H-30,0,H-30,W,30],[0,0,14,0,0,0,14,H],[W,0,W-14,0,W-14,0,14,H]]){
      const g=x.createLinearGradient(x0,y0,x1,y1);g.addColorStop(0,'rgba(38,59,30,.24)');g.addColorStop(1,'rgba(38,59,30,0)');x.fillStyle=g;x.fillRect(left,top,ww,hh);
    }
    // Weathered limestone, individual shapes, subtly raised by baked occlusion.
    const stones=Array.from({length:Math.floor((d-.15)/.65)},(_,i)=>[[ -.15,.10,.12,-.14,-.08,.10][i%6],.38+i*.65]);
    for(let i=0;i<stones.length;i++){
      const [dx,dz]=stones[i], a=(w*.5+dx)*sc,b=dz*sy,tw=.94*sc,th=.44*sy;
      x.save();x.translate(a,b);x.rotate((i%3-1)*.08);
      x.fillStyle='rgba(39,64,34,.29)';x.beginPath();x.roundRect(-tw/2+1,-th/2+3,tw+2,th+2,8);x.fill();
      const g=x.createLinearGradient(-tw/2,-th/2,tw/2,th/2);g.addColorStop(0,i%2?'#dfcfaa':'#d2c09c');g.addColorStop(1,'#a89472');x.fillStyle=g;
      x.beginPath();x.roundRect(-tw/2,-th/2,tw,th,7+i%3);x.fill();
      x.save();x.clip();for(let j=0;j<24;j++){x.fillStyle=j%2?'rgba(115,94,68,.18)':'rgba(255,242,210,.23)';x.fillRect(-tw/2+u()*tw,-th/2+u()*th,1+u()*4,.6+u()*1.5)}x.restore();
      x.strokeStyle='rgba(246,231,193,.62)';x.lineWidth=1.4;x.beginPath();x.moveTo(-tw/2+8,-th/2+1);x.lineTo(tw/2-8,-th/2+1);x.stroke();x.restore();
    }
    // Planting bounds are the actual legal region; decorative edging is outside it.
    // Three broad furrows fit the 0.74m flower footprint, rather than five misleading narrow ones.
    const soil=zones.find(o=>o.id==='planting');
    if(soil){
      const bx=(soil.xMin-z.xMin)*sc,by=(soil.zMin-z.zMin)*sy,bw=(soil.xMax-soil.xMin)*sc,bh=(soil.zMax-soil.zMin)*sy;
      const ex=.08*sc,ey=.08*sy;
      x.fillStyle='rgba(37,70,32,.25)';x.fillRect(bx-ex-2,by-ey+1,bw+2*ex+5,bh+2*ey+5);
      const edging=x.createLinearGradient(bx-ex,by-ey,bx+bw+ex,by+bh+ey);
      edging.addColorStop(0,'#dfc6a1');edging.addColorStop(1,'#b09a75');x.fillStyle=edging;
      x.fillRect(bx-ex,by-ey,bw+2*ex,bh+2*ey);
      x.save();x.beginPath();x.rect(bx,by,bw,bh);x.clip();
      x.fillStyle='#77543a';x.fillRect(bx,by,bw,bh);
      const plantWidth=(typeof NileHomeCatalog!=='undefined'&&NileHomeCatalog['home-flowers']?.footprint.w)||.74;
      const rows=Math.max(1,Math.floor((soil.xMax-soil.xMin)/plantWidth));
      for(let i=0;i<rows;i++){
        const fx=bx+i*bw/rows,fw=bw/rows,g=x.createLinearGradient(fx,0,fx+fw,0);
        g.addColorStop(0,'#5f422e');g.addColorStop(.24,'#876043');g.addColorStop(.44,'#a37b53');g.addColorStop(.70,'#896044');g.addColorStop(1,'#654832');
        x.fillStyle=g;x.fillRect(fx,by,fw,bh);
      }
      for(let i=0;i<Math.round(650*bh/(3.2*sy));i++){const xx=bx+u()*bw,yy=by+u()*bh;x.fillStyle=i%2?'rgba(198,159,104,.20)':'rgba(40,27,18,.20)';x.beginPath();x.ellipse(xx,yy,.6+u()*2.1,.4+u()*1.1,u()*.7,0,Math.PI*2);x.fill()}
      const shade=x.createLinearGradient(0,by,0,by+bh);shade.addColorStop(0,'rgba(56,35,21,.27)');shade.addColorStop(.12,'rgba(56,35,21,0)');shade.addColorStop(.89,'rgba(56,35,21,0)');shade.addColorStop(1,'rgba(56,35,21,.28)');x.fillStyle=shade;x.fillRect(bx,by,bw,bh);x.restore();
    }
    // Warm running-bond sandstone terrace with an inlaid terracotta rim.
    const px=(w-4.65)*sc,py=.40*sy,pw=4.22*sc,ph=(d-.8)*sy; x.fillStyle='rgba(53,71,43,.24)';x.fillRect(px-2,py,pw+7,ph+5);
    x.fillStyle='#ab9572';x.fillRect(px-3,py-3,pw+6,ph+6);
    x.save();x.beginPath();x.rect(px,py,pw,ph);x.clip();
    const nn=6,mm=Math.max(5,Math.round((d-.8)/.66)),tw=pw/nn,th=ph/mm;
    for(let j=0;j<mm;j++)for(let i=-1;i<nn;i++)drawTile(px+(i+j%2*.5)*tw,py+j*th,tw,th,[216,203,169]);
    x.restore();x.strokeStyle='#ba956c';x.lineWidth=3;x.strokeRect(px+4,py+4,pw-8,ph-8);
    x.strokeStyle='rgba(247,229,187,.63)';x.lineWidth=1;x.strokeRect(px+7,py+7,pw-14,ph-14);
    x.strokeStyle='#d2b88b';x.lineWidth=.10*sc;x.strokeRect(.07*sc,.07*sy,W-.14*sc,H-.14*sy);
  }else if(isBed){
    x.fillStyle='#7b5236';x.fillRect(0,0,W,H);
    let dh=.32*sy,tw=1.48*sc;
    for(let j=0;j<Math.ceil(H/dh);j++)for(let i=-1;i<Math.ceil(W/tw);i++)drawTile((i+(j%3)/3)*tw,j*dh,tw,dh,[177,128,77],true);
    // Inlaid border around parquet.
    x.strokeStyle='#8a5636';x.lineWidth=.045*sc;x.strokeRect(.18*sc,.18*sy,W-.36*sc,H-.36*sy);
    x.strokeStyle='#dfba7f';x.lineWidth=.018*sc;x.strokeRect(.23*sc,.23*sy,W-.46*sc,H-.46*sy);
  }else if(out){
    x.fillStyle='#c2b7a1';x.fillRect(0,0,W,H);
    const n=Math.max(1,Math.round(w/.65)),m=Math.max(1,Math.round(d/.65)),tw=W/n,th=H/m;
    for(let j=0;j<m;j++)for(let i=0;i<n;i++){
      const a=i*tw,b=j*th;drawTile(a,b,tw,th,[225,218,191]);
      const dx=tw*.28,dy=th*.28,cx=a+tw/2,cy=b+th/2;
      x.fillStyle=(i+j)%2?'#2d737b':'#6c9c91';
      x.beginPath();x.moveTo(cx,b+2);x.lineTo(a+tw-2,cy);x.lineTo(cx,b+th-2);x.lineTo(a+2,cy);x.closePath();x.fill();
      x.fillStyle='#e6c384';x.beginPath();x.moveTo(cx,cy-dy);x.lineTo(cx+dx,cy);x.lineTo(cx,cy+dy);x.lineTo(cx-dx,cy);x.closePath();x.fill();
      x.fillStyle='#a85b3a';x.beginPath();x.arc(cx,cy,Math.min(tw,th)*.10,0,7);x.fill();
    }
    x.strokeStyle='#235b60';x.lineWidth=.065*sc;x.strokeRect(.10*sc,.10*sy,W-.20*sc,H-.20*sy);
    x.strokeStyle='#ecd29d';x.lineWidth=.025*sc;x.strokeRect(.19*sc,.19*sy,W-.38*sc,H-.38*sy);
  }else if(oak&&z.id==='living'){
    // Quarter-turn blocks of honey oak, with grain along each stave.
    x.fillStyle='#895538';x.fillRect(0,0,W,H);
    const block=.75*sc;
    for(let j=0;j*block<H;j++)for(let i=0;i*block<W;i++){
      x.save();x.translate((i+.5)*block,(j+.5)*block);
      if((i+j)%2)x.rotate(Math.PI/2);
      for(let k=0;k<3;k++)drawTile(-block/2,(k/3-.5)*block,block,block/3,[202,147,100],true);
      x.restore();
    }
    for(const [edge,ink,width] of [[.16,'#885436',.09],[.22,'#efc990',.022]]){
      x.strokeStyle=ink;x.lineWidth=width*sc;
      x.strokeRect(edge*sc,edge*sy,W-2*edge*sc,H-2*edge*sy);
    }
  }else{
    x.fillStyle='#b3a384';x.fillRect(0,0,W,H);
    const n=Math.max(1,Math.round(w/.75)),m=Math.max(1,Math.round(d/.75)),tw=W/n,th=H/m;
    for(let j=0;j<m;j++)for(let i=0;i<n;i++){drawTile(i*tw,j*th,tw,th,[221,203,169]);if((i+j)%2===0){x.fillStyle='#b3a28b';x.fillRect(i*tw+tw-2,j*th+th-2,4,4)}}
    x.strokeStyle='#80664a';x.lineWidth=.025*sc;x.strokeRect(.19*sc,.19*sy,W-.38*sc,H-.38*sy);
    x.strokeStyle='#ae8153';x.lineWidth=.025*sc;x.strokeRect(.25*sc,.25*sy,W-.50*sc,H-.50*sy);
  }
  // Soft baked occlusion along room edges adds depth without expensive real-time shadow passes.
  if(!out&&!garden){
    const edges=[[0,0,0,H*.085,0,0,W,H*.085],[0,H,0,H*.94,0,H*.94,W,H*.06],[0,0,W*.055,0,0,0,W*.055,H],[W,0,W*.945,0,W*.945,0,W*.055,H]];
    for(const [a,b,e,f,l,t,ww,hh] of edges){let g=x.createLinearGradient(a,b,e,f);g.addColorStop(0,'rgba(63,40,23,.24)');g.addColorStop(1,'rgba(63,40,23,0)');x.fillStyle=g;x.fillRect(l,t,ww,hh);}
    // Baked daylight: project each real opening into its adjacent interior zone.
    // Four softly edged panes respect the window's actual width and mullions;
    // no added meshes, shadow passes, hit surfaces or collision changes.
    const cx=(z.xMin+z.xMax)/2,cz=(z.zMin+z.zMax)/2;
    const inside=(px,pz)=>px>z.xMin+.025&&px<z.xMax-.025&&pz>z.zMin+.025&&pz<z.zMax-.025;
    for(const wall of walls){
      const dx=wall.b.x-wall.a.x,dz=wall.b.z-wall.a.z,L=Math.hypot(dx,dz);if(!L)continue;
      const tx=dx/L,tz=dz/L,mx=(wall.a.x+wall.b.x)/2,mz=(wall.a.z+wall.b.z)/2;
      const sign=((cx-mx)*-tz+(cz-mz)*tx)>=0?1:-1,nx=-tz*sign,nz=tx*sign;
      for(const o of wall.openings||[]){
        if(o.bottom<=.10||o.width<.2||o.height<.2)continue;
        const wx=wall.a.x+tx*(o.offset+o.width/2),wz=wall.a.z+tz*(o.offset+o.width/2);
        if(!inside(wx+nx*.20,wz+nz*.20)||inside(wx-nx*.20,wz-nz*.20))continue;
        const direct=nx>.6,depth0=o.bottom*1.08,depth1=(o.bottom+o.height)*1.30,skew=tx*.34+tz*.19;
        const point=(u,v)=>[(wx+tx*((u-.5)*o.width+v*skew)+nx*v-z.xMin)*sc,(wz+tz*((u-.5)*o.width+v*skew)+nz*v-z.zMin)*sy];
        const patch=(u0,u1,v0,v1)=>{const p=[point(u0,v0),point(u1,v0),point(u1,v1),point(u0,v1)];x.beginPath();x.moveTo(...p[0]);for(const xy of p.slice(1))x.lineTo(...xy);x.closePath();x.fill()};
        const a=point(.5,depth0),b=point(.5,depth1);
        x.save();x.filter='blur(5px)';x.fillStyle=direct?'rgba(250,221,155,.24)':'rgba(250,228,174,.18)';patch(-.045,1.045,depth0-.10,depth1+.14);x.restore();
        const ray=x.createLinearGradient(...a,...b);ray.addColorStop(0,direct?'rgba(255,246,198,.88)':'rgba(255,242,190,.75)');ray.addColorStop(.68,direct?'rgba(255,243,184,.65)':'rgba(255,240,185,.52)');ray.addColorStop(1,'rgba(255,239,192,.16)');
        x.save();x.filter='blur(1.8px)';x.fillStyle=ray;
        for(const [u0,u1] of [[.035,.483],[.517,.965]])for(const [v0,v1] of [[depth0,depth0+(depth1-depth0)*.48],[depth0+(depth1-depth0)*.52,depth1]])patch(u0,u1,v0,v1);
        x.restore();
      }
    }

  }
  const t=tr.t(new T.CanvasTexture(c));if(T.SRGBColorSpace)t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t;
}

// Gentle shadow under the floating architectural model; self-contained and never pickable.
function homeStageShadow(T,tr,root,spanX,spanZ,midX,midZ){
  if(typeof document==='undefined')return;
  const c=document.createElement('canvas');c.width=c.height=256;const ctx=c.getContext('2d');if(!ctx)return;
  const grad=ctx.createRadialGradient(128,128,42,128,128,126);grad.addColorStop(0,'rgba(38,47,39,.34)');grad.addColorStop(.55,'rgba(38,47,39,.25)');grad.addColorStop(1,'rgba(38,47,39,0)');ctx.fillStyle=grad;ctx.fillRect(0,0,256,256);
  const mat=tr.m(new T.MeshBasicMaterial({map:tr.t(new T.CanvasTexture(c)),transparent:true,depthWrite:false}));
  const m=new T.Mesh(tr.g(new T.PlaneGeometry(spanX*1.7,spanZ*1.65)),mat);m.rotation.x=-Math.PI/2;m.position.set(midX,-.40,midZ);m.raycast=()=>{};root.add(m);
}

// Soft linen curtains are genuine curved geometry and live in the wall's visibility group.
function homeCurtains(T,tr,group,op,side,living){
  const sgn=side<0?-1:1,span=op.e-op.s, height=op.t-op.b;
  if(span<.65||height<.5||typeof document==='undefined')return;
  const rod=tr.m(new T.MeshStandardMaterial({color:0x8e653c,roughness:.48,metalness:.35}));
  // Shared tiny linen map for each existing curtain: soft pleat highlights,
  // a woven vertical thread pattern and an embroidered warm hem.
  const cache=tr._hc||(tr._hc={});
  if(!cache.curtainMap){const c=document.createElement('canvas');c.width=64;c.height=128;const x=c.getContext('2d');if(x){
    const g=x.createLinearGradient(0,0,64,0);for(let i=0;i<=14;i++)g.addColorStop(i/14,i%2?'#c9b08a':'#f4e0bc');x.fillStyle=g;x.fillRect(0,0,64,128);
    for(let v=0;v<128;v+=3){x.fillStyle='rgba(119,96,62,.09)';x.fillRect(0,v,64,1)}for(let u=0;u<64;u+=4){x.fillStyle='rgba(255,247,224,.16)';x.fillRect(u,0,1,128)}
    x.fillStyle='#b49b72';x.fillRect(0,118,64,2);x.fillStyle='#f7e7c6';x.fillRect(0,121,64,2);
    const t=tr.t(new T.CanvasTexture(c));if(T.SRGBColorSpace)t.colorSpace=T.SRGBColorSpace;t.anisotropy=2;cache.curtainMap=t;
  }}
  const linen=tr.m(new T.MeshStandardMaterial({color:living?0xffba75:cache.curtainMap?0xffffff:0xf0dbc0,map:cache.curtainMap||null,roughness:.97,side:T.DoubleSide}));
  const beam=new T.Mesh(tr.g(new T.CylinderGeometry(.018,.018,span+.31,8)),rod);beam.rotation.z=Math.PI/2;beam.position.set((op.s+op.e)/2,op.t+.07,sgn*.17);group.add(beam);
  for(const direction of [-1,1]){
    const width=living?Math.min(.43,span*.25):Math.min(.30,span*.21),ax=direction<0?op.s-.13:op.e+.13-width;
    const pos=[],uv=[],idx=[],cols=8,rows=2;
    for(let j=0;j<=rows;j++)for(let i=0;i<=cols;i++){
      const u=i/cols,v=j/rows,fold=Math.sin(u*Math.PI*7)*.024;
      const taper=Math.sin(v*Math.PI)*(living?.12:.045);
      pos.push(ax+u*width+direction*taper,op.t+.035-v*(height+(living?.54:.23)),sgn*((living?.18:.145)+fold));uv.push(u,1-v);
    }
    for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){const k=j*(cols+1)+i;idx.push(k,k+1,k+cols+1,k+1,k+cols+2,k+cols+1)}
    const geo=tr.g(new T.BufferGeometry());geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(idx);geo.computeVertexNormals();
    const curtain=new T.Mesh(geo,linen);curtain.raycast=()=>{};group.add(curtain);
  }
}

// One baked finish per living wall. Cut the UVs around the real recess so
// the glass, view, sill and moving camera keep their original depth.
function livingFinish(T,tr,upper,length,H,op,side){
  const c=document.createElement('canvas');
  c.width=Math.round(length*96);c.height=Math.round(H*96);
  const x=c.getContext('2d');if(!x)return;
  x.scale(c.width/length,c.height/H);
  const gradient=(a,b,colors)=>{
    const g=x.createLinearGradient(0,a,0,b);
    colors.forEach((ink,i)=>g.addColorStop(i/(colors.length-1),ink));
    return g;
  };
  const rect=(ink,u,v,w,h)=>{x.fillStyle=ink;x.fillRect(u,v,w,h)};
  const disc=(ink,u,v,r)=>{x.fillStyle=ink;x.beginPath();x.arc(u,v,r,0,Math.PI*2);x.fill()};
  const rail=H-.88;
  rect(gradient(0,rail,['#c99272','#ffdbad','#e69468']),0,0,length,rail);
  // Wrap a sunset panorama around the sofa corner.
  const sun=side>0?1.02:5.98;
  disc('#fff4bd',sun,.91,.45);
  for(const [layer,ink] of ['#da7959','#aa5150','#375e66'].entries()){
    const y=1.12+layer*.23;
    x.beginPath();x.moveTo(0,rail);
    for(let i=0;i<=80;i++){
      const u=i*length/80;
      x.lineTo(u,y+.13*Math.sin(u*3+layer*2)+.06*Math.cos(u*5));
    }
    x.lineTo(length,rail);x.fillStyle=ink;x.fill();
  }
  // Date palms in silhouette, with overlapping, tapered leaflets.
  function palm(u,v,size,lean){
    x.save();x.translate(u,v);x.scale(size*lean,size);
    x.fillStyle='#174853';
    x.fill(new Path2D('M0 0 Q-.24 .43 -.17 1.5 L-.31 1.5 Q-.32 .44 0 0'));
    for(let i=0;i<8;i++){
      x.save();x.rotate(-2.48+i*.54);
      x.scale(.78+.18*Math.cos(i*3),.8);
      x.fill(new Path2D('M0 0 Q.45 -.35 .8 .17 L.63 .05 L.64 .12 L.48 -.01 L.5 .06 L.33 -.03 L.35 .02 Q.16 -.04 0 0'));
      x.restore();
    }
    x.restore();
  }
  palm(.48,.73,.94,1);
  if(side<0)palm(length-.52,.83,1.08,-1);
  if(side<0)palm(length-1.18,1.22,.7,1);
  x.strokeStyle='#803f36';x.lineWidth=.023;x.lineCap='round';
  for(const [u,v] of [[sun+.23,.44],[sun+.48,.53],[sun+.55,.34]]){
    x.beginPath();x.moveTo(u-.1,v);x.quadraticCurveTo(u-.04,v,u,v+.05);
    x.quadraticCurveTo(u+.04,v-.02,u+.11,v-.02);x.stroke();
  }
  // Reeded oak below the brass rail. Bake ambient shade into the grooves.
  rect(gradient(rail,H,['#66392c','#b97648','#865039']),0,rail,length,H-rail);
  for(let u=0;u<length;u+=.09){
    rect('#40242799',u,rail,.023,H-rail);
    rect('#ffd18966',u+.025,rail,.012,H-rail);
  }
  for(const u of [0,length,op.s,op.e]){
    const shade=x.createLinearGradient(u-.32,0,u+.32,0);
    shade.addColorStop(0,'#401c2200');shade.addColorStop(.5,'#401c2266');shade.addColorStop(1,'#401c2200');
    rect(shade,u-.32,0,.64,H);
  }
  // Let the original shared-wall picture meet plain plaster at the divider.
  if(side>0){
    const fade=x.createLinearGradient(length-1.55,0,length-.75,0);
    fade.addColorStop(0,'#ead6b600');fade.addColorStop(1,'#ead6b6');
    rect(fade,length-1.55,0,1.55,rail);
  }else rect('#47253940',0,0,length,H);
  const map=tr.t(new T.CanvasTexture(c));map.colorSpace=T.SRGBColorSpace;
  const mat=tr.m(new T.MeshBasicMaterial({map}));
  function strip(a,b,lo,hi){
    const geo=tr.g(new T.PlaneGeometry(b-a,hi-lo)),uv=geo.attributes.uv;
    for(let i=0;i<uv.count;i++){
      const t=side>0?uv.getX(i):1-uv.getX(i);
      uv.setXY(i,(a+t*(b-a))/length,(lo+uv.getY(i)*(hi-lo))/H);
    }
    const mesh=new T.Mesh(geo,mat);
    mesh.position.set((a+b)/2,(lo+hi)/2,side*.106);
    if(side<0)mesh.rotation.y=Math.PI;
    upper.add(mesh);
  }
  strip(0,op.s,.16,H-.06);strip(op.e,length,.16,H-.06);
  strip(op.s,op.e,.16,op.b);strip(op.s,op.e,op.t,H-.06);
}

// Original room's purchased finish stays on the actual converted portal.
// No glazing, no painted fake window, no geometry enters the door aperture.
function livingPortalFinish(T,tr,upper,stub,len,H,stubH,op,side,finish){
  const c=document.createElement('canvas');c.width=Math.max(256,Math.round(len*96));c.height=Math.round(H*96);
  const x=c.getContext('2d');if(!x)return;
  x.scale(c.width/len,c.height/H);
  const rect=(fill,a,b,w,h)=>{x.fillStyle=fill;x.fillRect(a,b,w,h)};
  const sunset=(top,height)=>{
    x.save();x.beginPath();x.rect(0,top,len,height);x.clip();x.translate(0,top);x.scale(1,height);
    const sky=x.createLinearGradient(0,0,0,1);sky.addColorStop(0,'#e5af81');sky.addColorStop(.48,'#ffe0a7');sky.addColorStop(1,'#d97b65');rect(sky,0,0,len,1);
    x.fillStyle='#fff3bd';x.beginPath();x.ellipse(Math.min(1.25,len*.22),.30,.33,.22,0,0,Math.PI*2);x.fill();
    for(const [i,col] of ['#d07957','#a95755','#355f66'].entries()){
      x.fillStyle=col;x.beginPath();x.moveTo(0,1);for(let j=0;j<=72;j++)x.lineTo(len*j/72,.57+i*.12+.065*Math.sin(j*.25+i));x.lineTo(len,1);x.closePath();x.fill();
    }
    for(const u of [.58,len-.65]){
      x.strokeStyle='#164a51';x.lineWidth=.065;x.beginPath();x.moveTo(u+.05,1);x.quadraticCurveTo(u-.1,.64,u,.37);x.stroke();
      x.fillStyle='#164a51';for(let i=0;i<7;i++){x.save();x.translate(u,.37);x.rotate(-1.5+i*.50);x.beginPath();x.moveTo(0,0);x.quadraticCurveTo(.30,-.10,.60,.12);x.quadraticCurveTo(.26,.02,0,0);x.fill();x.restore();}
    }
    x.restore();
  };
  if(finish.walls){
    sunset(0,H-.72);
    rect('#86543b',0,H-.72,len,.72);
    for(let u=0;u<len;u+=.09){rect('#613d2e',u,H-.72,.018,.72);rect('#b57e4f',u+.024,H-.72,.012,.72);}
    // Low cutaway panorama keeps the selected sunset/palm motif visible.
    sunset(H-stubH+.055,stubH-.075);
  }
  const left=op.s,right=op.e,top=H-op.t;
  if(finish.windows){
    // Walnut casing hugs the two solid jambs and the genuine lintel.
    rect('#6c452e',Math.max(0,left-.12),top,.12,H-top);
    rect('#6c452e',right,top,.12,H-top);
    rect('#6c452e',Math.max(0,left-.12),Math.max(0,top-.13),right-left+.24,.13);
    rect('#be925e',Math.max(0,left-.10),top,.025,H-top);
    rect('#be925e',right+.03,top,.025,H-top);
  }
  if(finish.curtains){
    // Gathered amber textile mounted flat on solid wall beside the door;
    // all folds are beside, never across, the traversable opening.
    for(const a of [Math.max(0,left-.48),right+.12]){
      const w=Math.min(.36,len-a);if(w<=.02)continue;
      x.save();x.beginPath();x.moveTo(a,top+.04);x.lineTo(a+w,top+.04);x.quadraticCurveTo(a+w*.66,H*.62,a+w,H-.03);x.lineTo(a,H-.03);x.quadraticCurveTo(a+w*.22,H*.61,a,top+.04);x.closePath();x.clip();
      const cloth=x.createLinearGradient(a,0,a+w,0);for(let i=0;i<=10;i++)cloth.addColorStop(i/10,i%2?'#a15d31':'#efbd78');rect(cloth,a,top,w,H-top);
      rect('#d4a35f',a,H*.62,w,.05);rect('#b58649',a,H-.075,w,.04);x.restore();
    }
  }
  const texture=tr.t(new T.CanvasTexture(c));texture.colorSpace=T.SRGBColorSpace;
  const mat=tr.m(new T.MeshBasicMaterial({map:texture,transparent:!finish.walls,depthWrite:!!finish.walls,side:T.DoubleSide}));
  function add(group,spans,part){
    const positions=[],uv=[],indices=[];
    for(const [a,b,lo,hi] of spans){if(b-a<.005||hi-lo<.005)continue;const i=positions.length/3;
      for(const [px,py] of [[a,lo],[b,lo],[b,hi],[a,hi]]){positions.push(px,py,side*.112);uv.push(px/len,py/H);}
      indices.push(i,i+1,i+2,i,i+2,i+3);}
    if(!indices.length)return;
    const geo=tr.g(new T.BufferGeometry());geo.setAttribute('position',new T.Float32BufferAttribute(positions,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(indices);geo.computeVertexNormals();
    const mesh=new T.Mesh(geo,mat);mesh.userData.homeOriginalFinish={part,walls:!!finish.walls,windows:!!finish.windows,curtains:!!finish.curtains};mesh.userData.noBatch=true;mesh.raycast=()=>{};group.add(mesh);
  }
  add(stub,[[0,left,.11,stubH-.015],[right,len,.11,stubH-.015]],'skirting');
  add(upper,[[0,left,stubH,H-.045],[right,len,stubH,H-.045],[left,right,op.t,H-.045]],'wall');
}

function homeGardenBackdrop(T,tr,root,layout,b){
  if(typeof document==='undefined')return;
  const c=document.createElement('canvas');c.width=c.height=768;const x=c.getContext('2d');if(!x)return;
  const W=768,loX=b.minX-7,hiX=b.maxX+7,loZ=b.minZ-7,hiZ=Math.max(b.maxZ,13.1)+7;
  const sx=W/(hiX-loX),sz=W/(hiZ-loZ),X=v=>(v-loX)*sx,Z=v=>(v-loZ)*sz;
  x.fillStyle='#9caf83';x.fillRect(0,0,W,W);
  let seed=6453;const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  for(let i=0;i<900;i++){const a=rnd()*W,d=rnd()*W;x.fillStyle=i%3?'rgba(74,111,68,.10)':'rgba(238,227,165,.15)';x.fillRect(a,d,2+rnd()*8,1+rnd()*6)}
  // Curving path and far bank of the Nile, separate from the actual playable yard.
  x.strokeStyle='#d3bf9a';x.lineWidth=1.1*sx;x.beginPath();x.moveTo(X(-8),0);x.lineTo(X(-8),Z(15));x.quadraticCurveTo(X(0),Z(18),X(8),Z(15));x.lineTo(X(8),0);x.stroke();
  x.fillStyle='#669ba7';x.beginPath();x.moveTo(0,Z(18));x.bezierCurveTo(W*.27,Z(16.7),W*.7,Z(20),W,Z(17.5));x.lineTo(W,W);x.lineTo(0,W);x.closePath();x.fill();
  for(let i=0;i<65;i++){x.fillStyle='rgba(202,227,218,.19)';x.fillRect(rnd()*W,Z(19)+rnd()*(W-Z(19)),6+rnd()*20,1)}
  // Visually communicate unpurchased land without adding a collision surface.
  if(!layout.gardenUnlocked){
    x.fillStyle='#bcad80';x.fillRect(X(-6),Z(9.6),12*sx,3.5*sz);
    x.strokeStyle='rgba(92,77,48,.35)';x.lineWidth=1.3;x.setLineDash([5,5]);x.strokeRect(X(-6)+2,Z(9.6)+2,12*sx-4,3.5*sz-4);x.setLineDash([]);
  }
  // Top-down orchard texture: flat context, not interactive plants.
  for(let i=0;i<24;i++){const side=i%2?1:-1,a=X(side*(9.5+rnd()*2)),d=Z(-5+rnd()*18),r=5+rnd()*5;x.fillStyle='rgba(50,81,48,.23)';x.beginPath();x.ellipse(a+3,d+4,r*1.1,r*.8,0,0,Math.PI*2);x.fill();x.fillStyle=['#67885a','#779765','#557b50'][i%3];x.beginPath();x.arc(a,d,r,0,Math.PI*2);x.fill()}
  const tex=tr.t(new T.CanvasTexture(c));tex.colorSpace=T.SRGBColorSpace;
  const mat=tr.m(new T.MeshBasicMaterial({map:tex}));
  const mesh=new T.Mesh(tr.g(new T.PlaneGeometry(hiX-loX,hiZ-loZ)),mat);mesh.position.set((loX+hiX)/2,-.42,(loZ+hiZ)/2);mesh.rotation.x=-Math.PI/2;mesh.raycast=()=>{};root.add(mesh);
}
