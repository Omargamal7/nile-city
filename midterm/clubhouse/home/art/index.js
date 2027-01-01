(function (global) {
  'use strict';
  const SEAT_Y = 0.44, BED_Y = 0.48, WALL_T = 0.18, STUB_H = 0.16;
  const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
  const mix = (a, b, t) => a + (b - a) * t;
  const SPECS = {
    'home-sofa': [2.0, 0.9], 'home-bed': [1.7, 2.1], 'home-table': [1.1, 0.65],
    'home-chair': [0.85, 0.85], 'home-bench': [1.6, 0.65], 'home-plant': [0.65, 0.65],
    'home-lamp': [0.45, 0.45], 'home-shelf': [1.2, 0.45], 'home-rug': [2.1, 1.5], 'home-swing':[1.65,1.65], 'home-flowers':[.74,.74],'home-pool':[3.6,2.55],'home-jacuzzi':[2.1,2.1]
  };
  const PAL = {
    walnut: 0x5c3c24, darkWood: 0x3f2918, brass: 0xc99f4c, plaster: 0xefe5d3,
    plasterStub: 0xdccbb2, stone: 0xd7c7ad, veranda: 0xcab698, basalt: 0x3c342e,
    linen: 0xebe3d3, cream: 0xf4ede0, ochre: 0xc98b3a, terracotta: 0xb25438,
    indigo: 0x2a4e63, sage: 0x627c63, leafA: 0x3d6d43, leafB: 0x4f8452,
    soil: 0x4a3525, glass: 0x9ec7d8, tea: 0x8f2914, shade: 0xfff0d4
  };
  function makeTracker() {
    const g = new Set(), m = new Set(), t = new Set();
    return {
      g: x => (g.add(x), x), m: x => (m.add(x), x), t: x => (t.add(x), x),
      dispose(root) {
        g.forEach(x => x.dispose()); m.forEach(x => x.dispose()); t.forEach(x => x.dispose());
        g.clear(); m.clear(); t.clear();
        if (root) while (root.children.length) root.remove(root.children[0]);
      }
    };
  }
  function mkMat(T, tr, c, r, me, extra) {
    return tr.m(new T.MeshStandardMaterial(Object.assign({ color: c, roughness: r, metalness: me || 0 }, extra)));
  }
  function bevel(T, tr, w, h, d, rad, q) {
    if (q === 'low' || Math.min(w,h,d)<(q==='high'?.04:.065)) return tr.g(new T.BoxGeometry(w, h, d));
    const b = Math.min(rad || 0.02, w * 0.22, h * 0.22, d * 0.22);
    const sw = Math.max(0.004, w - b * 2), sh = Math.max(0.004, h - b * 2), sd = Math.max(0.004, d - b * 2);
    const s = new T.Shape();
    s.moveTo(-sw / 2, -sh / 2); s.lineTo(sw / 2, -sh / 2); s.lineTo(sw / 2, sh / 2); s.lineTo(-sw / 2, sh / 2); s.closePath();
    const geo = new T.ExtrudeGeometry(s, { depth: sd, bevelEnabled: true, bevelThickness: b, bevelSize: b, bevelSegments: q === 'high' ? 2 : 1 });
    geo.translate(0, 0, -sd / 2);
    return tr.g(geo);
  }
  function upholstery(T,tr,w,h,d,q){
    const g=new T.SphereGeometry(1,q==='high'?14:8,q==='high'?9:5),p=g.attributes.position;
    const puff=a=>Math.sign(a)*Math.pow(Math.abs(a),.54);
    for(let i=0;i<p.count;i++)p.setXYZ(i,puff(p.getX(i))*w/2,puff(p.getY(i))*h/2,puff(p.getZ(i))*d/2);
    p.needsUpdate=true;g.computeVertexNormals();return tr.g(g);
  }
  function addMesh(T, parent, geo, mat, x, y, z, rx, ry, rz, cast, recv) {
    const m = new T.Mesh(geo, mat);
    m.position.set(x || 0, y || 0, z || 0);
    if (rx || ry || rz) m.rotation.set(rx || 0, ry || 0, rz || 0);
    m.castShadow = !!cast; m.receiveShadow = !!recv;
    parent.add(m); return m;
  }
  function mkTex(T, tr, kind, w, h, repX, repY) {
    if (typeof document === 'undefined') return null;
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    const ctx = c.getContext('2d'); if (!ctx) return null;
    if (kind === 'travertine') {
      ctx.fillStyle = '#dfd1b8'; ctx.fillRect(0, 0, w, h);
      for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) {
        ctx.fillStyle = (x + y) % 2 ? '#d4c2a4' : '#e2d4bc'; ctx.fillRect(x * 64 + 1, y * 64 + 1, 62, 62);
      }
      ctx.strokeStyle = 'rgba(128,100,66,0.14)';
      for (let i = 0; i < 36; i++) { ctx.beginPath(); ctx.moveTo(0, (i * 7) % h); ctx.lineTo(w, (i * 7 + 14) % h); ctx.stroke(); }
    } else if (kind === 'wood') {
      ctx.fillStyle = '#b98d60'; ctx.fillRect(0, 0, w, h);
      for (let y = 0; y < 8; y++) {
        ctx.fillStyle = y % 2 ? '#aa7e52' : '#be9366'; ctx.fillRect(0, y * 32, w, 31);
        ctx.fillStyle = 'rgba(68,44,22,0.22)'; ctx.fillRect(0, y * 32 + 31, w, 1); ctx.fillRect(((y % 3) * 85 + 22) % w, y * 32, 1, 31);
      }
    } else if (kind === 'plaster') {
      ctx.fillStyle = '#efe6d5'; ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 200; i++) {
        ctx.fillStyle = i % 2 ? 'rgba(196,174,142,0.08)' : 'rgba(255,250,238,0.08)';
        ctx.fillRect((i * 73) % w, (i * 41) % h, 20, 12);
      }
    }else if(kind==='water'){
      const g=ctx.createLinearGradient(0,0,w,h);g.addColorStop(0,'#addccc');g.addColorStop(.45,'#5aaab7');g.addColorStop(1,'#317d9b');
      ctx.fillStyle=g;ctx.fillRect(0,0,w,h);ctx.strokeStyle='rgba(238,255,231,.23)';ctx.lineWidth=2;
      for(let i=0;i<13;i++){const y=(i+.5)*h/13;ctx.beginPath();for(let j=0;j<=12;j++){const x=j*w/12,yy=y+Math.sin(j*.9+i)*4; if(j===0)ctx.moveTo(x,yy);else ctx.lineTo(x,yy)}ctx.stroke()}
    }else if(kind==='tile-blue'){
      ctx.fillStyle='#d9e2d2';ctx.fillRect(0,0,w,h);
      for(let j=0;j<6;j++)for(let i=0;i<6;i++){const tw=w/6,th=h/6;ctx.fillStyle=(i+j)%3===0?'#4891a4':(i+j)%3===1?'#7eb9bd':'#3f8093';ctx.fillRect(i*tw+1,j*th+1,tw-2,th-2)}
    } else if(kind==='hair'){
      // Neutral strand highlights multiply the chosen hair colour.
      ctx.fillStyle='#e3ded5';ctx.fillRect(0,0,w,h);
      for(let i=-8;i<Math.ceil(w/3)+8;i++){const x=i*3,shade=i%5;ctx.strokeStyle=shade===0?'rgba(255,253,246,.50)':shade===2?'rgba(47,39,30,.22)':'rgba(90,76,57,.11)';ctx.lineWidth=shade===0?1.8:1;ctx.beginPath();ctx.moveTo(x,0);ctx.bezierCurveTo(x+7,h*.27,x-3,h*.62,x+4,h);ctx.stroke()}
    } else if(kind==='fabric'||kind==='velvet'||kind==='quilt'){
      const velvet=kind==='velvet',quilt=kind==='quilt',g=ctx.createLinearGradient(0,0,w,h);
      g.addColorStop(0,velvet?'#ededde':'#f1eee5');g.addColorStop(.46,velvet?'#d6d8d1':'#dcd8cc');g.addColorStop(1,'#e9e7df');ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
      for(let y=0;y<h;y+=3){ctx.fillStyle=velvet?'rgba(60,48,32,.095)':'rgba(60,48,32,.13)';ctx.fillRect(0,y,w,1)}
      for(let x=0;x<w;x+=4){ctx.fillStyle='rgba(255,255,255,.20)';ctx.fillRect(x,0,1,h)}
      for(let i=0;i<90;i++){const px=(i*37)%w,py=(i*17)%h;ctx.fillStyle=i%2?'rgba(255,255,255,.12)':'rgba(52,53,45,.08)';ctx.fillRect(px,py,1,2)}
      if(quilt){ctx.strokeStyle='rgba(82,55,40,.17)';ctx.lineWidth=1.1;ctx.setLineDash([2,2]);for(let k=-h;k<w+h;k+=24){ctx.beginPath();ctx.moveTo(k,0);ctx.lineTo(k+h,h);ctx.stroke();ctx.beginPath();ctx.moveTo(k,0);ctx.lineTo(k-h,h);ctx.stroke()}ctx.setLineDash([])}
    } else if(kind==='rug'){
      const base='#a35a46',ivory='#e7cfaa',blue='#356777',gold='#c59962';
      ctx.fillStyle=base;ctx.fillRect(0,0,w,h);
      ctx.fillStyle=ivory;ctx.fillRect(9,9,w-18,h-18);
      ctx.fillStyle=blue;ctx.fillRect(15,15,w-30,h-30);
      ctx.fillStyle=base;ctx.fillRect(29,29,w-58,h-58);
      // Hand-drawn repeated geometric border and a central rosette.
      for(let i=0;i<12;i++){
        const xx=26+i*(w-52)/11;
        for(const yy of [22,h-22]){ctx.fillStyle=i%2?gold:ivory;ctx.beginPath();ctx.moveTo(xx,yy-5);ctx.lineTo(xx+9,yy);ctx.lineTo(xx,yy+5);ctx.lineTo(xx-9,yy);ctx.closePath();ctx.fill()}
      }
      for(let i=0;i<6;i++){const yy=38+i*(h-76)/5;for(const xx of [22,w-22]){ctx.fillStyle=gold;ctx.beginPath();ctx.moveTo(xx-5,yy);ctx.lineTo(xx,yy-7);ctx.lineTo(xx+5,yy);ctx.lineTo(xx,yy+7);ctx.closePath();ctx.fill()}}
      for(const cx of [w*.24,w*.76]){
        ctx.save();ctx.translate(cx,h/2);ctx.rotate(Math.PI/4);
        ctx.fillStyle=ivory;ctx.fillRect(-28,-28,56,56);ctx.fillStyle=blue;ctx.fillRect(-20,-20,40,40);ctx.fillStyle=gold;ctx.fillRect(-9,-9,18,18);ctx.restore();
      }
      ctx.save();ctx.translate(w/2,h/2);
      for(let i=0;i<8;i++){ctx.rotate(Math.PI/4);ctx.fillStyle=i%2?ivory:gold;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(-23,-20);ctx.lineTo(0,-55);ctx.lineTo(23,-20);ctx.closePath();ctx.fill()}
      ctx.fillStyle=blue;ctx.beginPath();ctx.arc(0,0,24,0,7);ctx.fill();ctx.fillStyle=gold;ctx.beginPath();ctx.arc(0,0,11,0,7);ctx.fill();ctx.restore();
      for(let y=0;y<h;y+=3){ctx.fillStyle='rgba(50,35,25,.052)';ctx.fillRect(0,y,w,1)}
    } else if (kind === 'contact') {
      // Broad contact under the sofa plinth, anchored to the item through moves.
      ctx.filter='blur(7px)';
      ctx.fillStyle='rgba(43,20,16,.56)';
      ctx.fillRect(15,15,w-30,h-30);
      ctx.clearRect(0,0,w,1);ctx.clearRect(0,h-1,w,1);
      ctx.clearRect(0,0,1,h);ctx.clearRect(w-1,0,1,h);
    } else if (kind === 'shadow') {
      const gr = ctx.createRadialGradient(w / 2, h / 2, 4, w / 2, h / 2, w / 2);
      gr.addColorStop(0,'rgba(34,22,10,.66)');gr.addColorStop(.34,'rgba(34,22,10,.44)');gr.addColorStop(.69,'rgba(34,22,10,.12)');gr.addColorStop(1,'rgba(34,22,10,0)');
      ctx.fillStyle = gr; ctx.fillRect(0, 0, w, h);
    }
    const tx = new T.CanvasTexture(c);
    if (T.SRGBColorSpace && kind !== 'shadow' && kind !== 'contact') tx.colorSpace = T.SRGBColorSpace;
    if (repX || repY) { tx.wrapS = tx.wrapT = T.RepeatWrapping; tx.repeat.set(repX || 1, repY || 1); }
    return tr.t(tx);
  }
  function addShadow(T, tr, parent, w, d, op, kind='shadow') {
    const tex = mkTex(T, tr, kind, 128, 128);
    const geo = tex ? tr.g(new T.PlaneGeometry(w, d)) : tr.g(new T.CircleGeometry(0.5, 14));
    const m = tr.m(new T.MeshBasicMaterial({ map: tex || null, color: tex ? 0xffffff : 0x261a0e, transparent: true, opacity: tex ? (op || 0.85) : (op || 0.85) * 0.28, depthWrite: false }));
    const mesh=addMesh(T,parent,geo,m,0,.018,0,-Math.PI/2,0,0,false,false);
    if(!tex)mesh.scale.set(w,d,1);
    if(tex){
      const soft=tr.m(new T.MeshBasicMaterial({map:kind==='contact'?(mkTex(T,tr,'shadow',128,128)||tex):tex,transparent:true,opacity:.27,depthWrite:false}));
      const shadow=addMesh(T,parent,tr.g(new T.PlaneGeometry(w*1.28,d*1.65)),soft,w*.15,.017,-d*.18,-Math.PI/2,0,0,false,false);
      mesh.raycast=shadow.raycast=()=>{};
    }
  }
  // Coordinator: batch only static opaque siblings of the same material and visibility group.
  // Dynamic steam, book, avatar limbs, lights, transparent glazing and cutaway groups stay independent.
  function batchStatic(T,tr,parent,recurse=false) {
    if (recurse) [...parent.children].forEach(c=>{if(c.isGroup)batchStatic(T,tr,c,true)});
    const groups=new Map();
    for(const m of [...parent.children]){
      if(!m.isMesh || m.userData.noBatch || Array.isArray(m.material) || !m.material || m.material.transparent || !m.geometry?.attributes?.position || !m.geometry.attributes.normal || !m.geometry.attributes.uv)continue;
      const key=m.material.uuid+':'+m.castShadow+':'+m.receiveShadow;
      if(!groups.has(key)) groups.set(key,[]);
      groups.get(key).push(m);
    }
    for(const members of groups.values()){
      if(members.length<2)continue;
      let count=0;const parts=[];
      for(const m of members){
        m.updateMatrix();
        let g=m.geometry.index?m.geometry.toNonIndexed():m.geometry.clone();
        g.applyMatrix4(m.matrix);parts.push(g);count+=g.attributes.position.count;
      }
      const pos=new Float32Array(count*3),norm=new Float32Array(count*3),uv=new Float32Array(count*2);
      let i=0;for(const g of parts){let n=g.attributes.position.count;pos.set(g.attributes.position.array,i*3);norm.set(g.attributes.normal.array,i*3);uv.set(g.attributes.uv.array,i*2);i+=n;g.dispose();}
      const merged=tr.g(new T.BufferGeometry());merged.setAttribute('position',new T.BufferAttribute(pos,3));merged.setAttribute('normal',new T.BufferAttribute(norm,3));merged.setAttribute('uv',new T.BufferAttribute(uv,2));merged.computeBoundingSphere();
      const first=members[0],mesh=new T.Mesh(merged,first.material);mesh.castShadow=first.castShadow;mesh.receiveShadow=first.receiveShadow;
      parent.remove(...members);parent.add(mesh);
    }
  }
  function createWorld(THREE, layout, quality, finishes={}) {
    const q = (typeof quality === 'string' ? quality : quality && quality.level) || 'medium', sh = q !== 'low' && !(quality && quality.shadows === false), tr = makeTracker(), root = new THREE.Group();
    const zones = (layout && layout.zones) || [], walls = (layout && layout.walls) || [];
    const expandedWorld=!!(layout.rearUnlocked||layout.leftUnlocked);
    let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
    const grow = (x, z) => { minX = Math.min(minX, x); maxX = Math.max(maxX, x); minZ = Math.min(minZ, z); maxZ = Math.max(maxZ, z); };
    zones.forEach(z => { grow(z.xMin, z.zMin); grow(z.xMax, z.zMax); });
    walls.forEach(w => { grow(w.a.x, w.a.z); grow(w.b.x, w.b.z); });
    if (!isFinite(minX)) { minX = -6; maxX = 6; minZ = -4; maxZ = 5.5; }
    const spanX = maxX - minX, spanZ = maxZ - minZ, midX = (minX + maxX) / 2, midZ = (minZ + maxZ) / 2;
    const mPlaster = mkMat(THREE, tr, 0xffffff, 0.86, 0, { map: mkTex(THREE, tr, 'plaster', 256, 256, 2, 1) });
    const mStub = mkMat(THREE, tr, PAL.plasterStub, 0.88), mBase = mkMat(THREE, tr, PAL.walnut, 0.56);
    const mTrim = mkMat(THREE, tr, PAL.darkWood, 0.48), mBrass = mkMat(THREE, tr, PAL.brass, 0.28, 0.85);
    const mSill = mkMat(THREE, tr, PAL.stone, 0.62), mWainscot=mkMat(THREE,tr,0x658f85,.84), mRail=mkMat(THREE,tr,0xa68859,.68), mGlass = mkMat(THREE, tr, PAL.glass, 0.08, 0.1, { transparent: true, opacity: 0.34, depthWrite: false });
    homeGardenBackdrop(THREE,tr,root,layout,{minX,maxX,minZ,maxZ});
    const plinthMat=mkMat(THREE,tr,0x705344,.77),lipMat=mkMat(THREE,tr,0xd8c4a2,.68);
    if(layout.rearUnlocked||layout.leftUnlocked){
      // Geometric union, not the bounding rectangle: the garden-side strip
      // outside the left wing stays normal terrain, never raised pseudo-floor.
      const floorZones=zones.filter(z=>z.surface!==false),left=floorZones.find(z=>z.id==='left');
      const main=floorZones.filter(z=>z!==left);
      const x0=Math.min(...main.map(z=>z.xMin)),x1=Math.max(...main.map(z=>z.xMax));
      const z0=Math.min(...main.map(z=>z.zMin)),z1=Math.max(...main.map(z=>z.zMax));
      const plinth=(mat,y,h,edge)=>{
        const parts=[{x0:x0-edge,x1:x1+edge,z0:z0-edge,z1:z1+edge}];
        if(left)parts.push({x0:left.xMin-edge,x1:x0-edge,z0:left.zMin-edge,z1:left.zMax+edge});
        parts.forEach(p=>{const mesh=addMesh(THREE,root,tr.g(new THREE.BoxGeometry(p.x1-p.x0,h,p.z1-p.z0)),mat,(p.x0+p.x1)/2,y,(p.z0+p.z1)/2,0,0,0,false,sh);mesh.userData.homeFoundation=true;mesh.raycast=()=>{};});
      };
      homeStageShadow(THREE,tr,root,x1-x0,z1-z0,(x0+x1)/2,(z0+z1)/2);
      plinth(plinthMat,-.23,.22,.24);plinth(lipMat,-.10,.12,.20);
    }else{
      // Keep the unexpanded original artwork byte-for-byte in geometry.
      homeStageShadow(THREE,tr,root,spanX,spanZ,midX,midZ);
      addMesh(THREE,root,bevel(THREE,tr,spanX+.48,.22,spanZ+.48,.045,q),plinthMat,midX,-.23,midZ,0,0,0,false,sh);
      addMesh(THREE,root,bevel(THREE,tr,spanX+.40,.12,spanZ+.40,.024,q),lipMat,midX,-.10,midZ,0,0,0,false,sh);
    }
    zones.filter(z=>z.surface!==false).forEach(z=>{
      const zw = z.xMax - z.xMin, zd = z.zMax - z.zMin, cx = (z.xMin + z.xMax) / 2, cz = (z.zMin + z.zMax) / 2, id = String(z.id || '');
      const isOut = /veranda|terrace|balcony|patio|outdoor/i.test(id), isBed = /bed/i.test(id);
      const tex=homeZoneSurface(THREE,tr,z,walls,zones,finishes.floor);
      const fm=mkMat(THREE,tr,tex?0xffffff:isOut?0x72988e:isBed?0xad8256:0xe4d0ac,isOut?.88:isBed?.72:.8,0,{map:tex});
      addMesh(THREE,root,tr.g(new THREE.PlaneGeometry(zw,zd)),fm,cx,0,cz,-Math.PI/2,0,0,false,sh);
    });
    // Garden is an actual connected zone, not a picture of greenery.
    const garden=zones.find(z=>z.id==='garden');
    if(garden){
      const z=garden,w=z.xMax-z.xMin,d=z.zMax-z.zMin,cx=(z.xMin+z.xMax)/2,cz=(z.zMin+z.zMax)/2;
      const masonry=mkMat(THREE,tr,0xc5ac87,.83),leaf=mkMat(THREE,tr,0x3e7b40,.94),leafLight=mkMat(THREE,tr,0x659b4d,.91);
      // Low surrounds beyond the walkable boundary maintain honest collision.
      for(const xx of [z.xMin-.055,z.xMax+.055])addMesh(THREE,root,tr.g(new THREE.BoxGeometry(.105,.15,d+.14)),masonry,xx,.075,cz,0,0,0,sh,sh);
      addMesh(THREE,root,tr.g(new THREE.BoxGeometry(w+.20,.15,.105)),masonry,cx,.075,z.zMax+.055,0,0,0,sh,sh);
      // A continuous low, layered hedge outside the walkable boundary.
      // Smooth low-poly lobes replace detached "green beads"; no item IDs,
      // collision surfaces, tall occluders, or plantable slots are introduced.
      const hedges=new THREE.Group();root.add(hedges);
      const deep=mkMat(THREE,tr,0x365f38,.96);
      const count=Math.max(4,Math.ceil(w/.80)),step=w/count;
      for(let i=0;i<count;i++){
        const xx=z.xMin+(i+.5)*step, h=.24+(i%5)*.013;
        const canopy=tr.g(new THREE.SphereGeometry(1,expandedWorld?5:6,expandedWorld?3:4));canopy.scale(step*.60,h,.145);
        // Every lobe's minimum z is outside zMax, preserving the full garden.
        addMesh(THREE,hedges,canopy,i%3===0?leaf:deep,xx,h*.78,z.zMax+.16,0,0,0,false,false);
        if(i%3===0){
          const crown=tr.g(new THREE.SphereGeometry(1,5,3));crown.scale(step*.41,.13,.095);
          addMesh(THREE,hedges,crown,leafLight,xx+.03,h*1.46,z.zMax+.17,0,0,0,false,false);
        }
      }
    }
    // Coordinator: local scenic glazing backing behind the true recessed opening, not a wall decal.
    let windowViewMat=null;
    if(typeof document!=='undefined'){
      const c=document.createElement('canvas');c.width=256;c.height=192;const ctx=c.getContext('2d');
      if(ctx){let g=ctx.createLinearGradient(0,0,0,192);g.addColorStop(0,'#72b2d2');g.addColorStop(.61,'#c7e0dc');g.addColorStop(1,'#dbca99');ctx.fillStyle=g;ctx.fillRect(0,0,256,192);
        ctx.fillStyle='#f6dfa1';ctx.beginPath();ctx.arc(201,46,19,0,Math.PI*2);ctx.fill();
        ctx.fillStyle='#c0af83';ctx.beginPath();ctx.moveTo(0,127);ctx.lineTo(65,82);ctx.lineTo(115,128);ctx.lineTo(164,103);ctx.lineTo(256,131);ctx.lineTo(256,192);ctx.lineTo(0,192);ctx.fill();
        const water=ctx.createLinearGradient(0,126,0,192);water.addColorStop(0,'#87b5ae');water.addColorStop(1,'#4a8e94');ctx.fillStyle=water;ctx.fillRect(0,128,256,64);
        ctx.fillStyle='#a8c6be';for(let i=0;i<9;i++)ctx.fillRect(18+(i*41)%210,136+i*5,22+(i%3)*10,1);
        for(let [x,y] of [[26,154],[226,160]]){ctx.strokeStyle='#79694a';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x+3,y-40,x+9,y-65);ctx.stroke();ctx.strokeStyle='#557d50';ctx.lineWidth=3;for(let a=0;a<7;a++){const ang=a*.95;ctx.beginPath();ctx.moveTo(x+9,y-65);ctx.quadraticCurveTo(x+9+Math.cos(ang)*20,y-80,x+9+Math.cos(ang)*29,y-65+Math.sin(ang)*11);ctx.stroke()}}
        const t=tr.t(new THREE.CanvasTexture(c));t.colorSpace=THREE.SRGBColorSpace;windowViewMat=tr.m(new THREE.MeshBasicMaterial({map:t,side:THREE.DoubleSide}));
      }
    }
    const thinBrass=mBrass;
    if(expandedWorld){thinBrass.side=THREE.DoubleSide;mGlass.side=THREE.DoubleSide;}
    const cutables = [];
    const hasEdge = (ax, az, bx, bz) => {
      const mx = (ax + bx) / 2, mz = (az + bz) / 2, el = Math.hypot(bx - ax, bz - az) || 1;
      for (let i = 0; i < zones.length; i++) {
        const z = zones[i], inX = mx > z.xMin + 0.05 && mx < z.xMax - 0.05, inZ = mz > z.zMin + 0.05 && mz < z.zMax - 0.05;
        if ((Math.abs(az - bz) < 0.05 && (Math.abs(mz - z.zMin) < 0.1 || Math.abs(mz - z.zMax) < 0.1) && inX) ||
            (Math.abs(ax - bx) < 0.05 && (Math.abs(mx - z.xMin) < 0.1 || Math.abs(mx - z.xMax) < 0.1) && inZ)) {
          if (Math.hypot((z.xMin + z.xMax) / 2 - mx, (z.zMin + z.zMax) / 2 - mz) > 0.2) {
            const s = (Math.abs(az - bz) < 0.05) ? (Math.abs(mz - z.zMin) < 0.1 ? z.zMin : z.zMax) : (Math.abs(mx - z.xMin) < 0.1 ? z.xMin : z.xMax);
            const ok = Math.abs(az - bz) < 0.05 ? mz === s : mx === s;
            if (ok && zones.filter(o => o !== z && ((Math.abs(az - bz) < 0.05 && inX && (Math.abs(o.zMin - mz) < 0.1 || Math.abs(o.zMax - mz) < 0.1)) || (Math.abs(ax - bx) < 0.05 && inZ && (Math.abs(o.xMin - mx) < 0.1 || Math.abs(o.xMax - mx) < 0.1)))).length) return true;
          }
        }
      }
      return walls.some(w => {
        const wdx = w.b.x - w.a.x, wdz = w.b.z - w.a.z, wl = Math.hypot(wdx, wdz) || 1;
        if (Math.abs((wdx * (bz - az) - wdz * (bx - ax)) / (wl * el)) > 0.15) return false;
        return Math.abs(((mx - w.a.x) * -wdz + (mz - w.a.z) * wdx) / wl) < 0.22 && (mx - Math.min(w.a.x, w.b.x) > -0.2 && mx - Math.max(w.a.x, w.b.x) < 0.2) && (mz - Math.min(w.a.z, w.b.z) > -0.2 && mz - Math.max(w.a.z, w.b.z) < 0.2);
      });
    };
    const mkWallBox = (grp, x0, x1, y0, y1, mat, thick) => {
      const bw = x1 - x0, bh = y1 - y0;
      if (bw < 0.005 || bh < 0.005) return;
      let g;
      if(expandedWorld&&(mat===mGlass||mat===mBrass&&thick>0&&thick<.05)){
        g=new THREE.PlaneGeometry(bw,bh);if(mat===mBrass)mat=thinBrass;
      }else{
        g=new THREE.BoxGeometry(bw,bh,thick||WALL_T);
        // All rooms are viewed from above. Remove concealed undersides of
        // the expanded architectural boxes, but retain true side thickness.
        if(expandedWorld){
          const old=Array.from(g.index.array);g.clearGroups();g.setIndex([...old.slice(0,18),...old.slice(24)]);
        }
      }
      addMesh(THREE, grp, tr.g(g), mat, (x0 + x1) / 2, (y0 + y1) / 2, 0, 0, 0, 0, sh, sh);
    };
    walls.forEach(w => {
      const dx = w.b.x - w.a.x, dz = w.b.z - w.a.z, len = Math.hypot(dx, dz), H = w.height || 2.8;
      if (len < 1e-3) return;
      const wg = new THREE.Group(), upper = new THREE.Group(), stub = new THREE.Group();
      wg.position.set(w.a.x, 0, w.a.z); wg.rotation.y = Math.atan2(-dz, dx);
      wg.add(upper, stub); root.add(wg);
      const nx0=-dz/len,nz0=dx/len,mx0=(w.a.x+w.b.x)/2,mz0=(w.a.z+w.b.z)/2;
      const inside=side=>[.2,.4,.6,.8].some(t=>{
        const xx=w.a.x+t*dx+side*nx0*.35,zz=w.a.z+t*dz+side*nz0*.35;
        return zones.some(z=>xx>z.xMin&&xx<z.xMax&&zz>z.zMin&&zz<z.zMax);
      });
      const innerSide=inside(1)?1:-1, outerSide=-innerSide;
      const internal=inside(1)&&inside(-1);
      const lounge=zones.find(z=>z.id==='living'&&z.xMin===w.a.x&&z.zMin===w.a.z);
      const finishLength=w.relocatedLivingFinish?len:lounge?(dx?lounge.xMax-lounge.xMin:lounge.zMax-lounge.zMin):0;
      const stubH=internal?.46:STUB_H;
      const wallVeneer=(width,height,thick,mat,x,y,depth)=>{
        const g=expandedWorld?new THREE.PlaneGeometry(width,height):new THREE.BoxGeometry(width,height,thick);
        addMesh(THREE,upper,tr.g(g),mat,x,y,innerSide*depth,0,expandedWorld&&innerSide<0?Math.PI:0,0,false,sh);
      };
      const panel=(x0,x1,y0,y1)=>{
        if(internal||x1-x0<.04)return;
        if(expandedWorld){
          wallVeneer(x1-x0,y1-y0,.014,mWainscot,(x0+x1)/2,(y0+y1)/2,WALL_T/2+.014);
          wallVeneer(x1-x0,.026,.031,mRail,(x0+x1)/2,y1,WALL_T/2+.031);
        }else{
          addMesh(THREE,upper,tr.g(new THREE.BoxGeometry(x1-x0,y1-y0,.014)),mWainscot,(x0+x1)/2,(y0+y1)/2,innerSide*(WALL_T/2+.007));
          addMesh(THREE,upper,tr.g(new THREE.BoxGeometry(x1-x0,.026,.031)),mRail,(x0+x1)/2,y1,innerSide*(WALL_T/2+.015));
        }
      };
      const ops = (w.openings || []).map(o => ({
        s: clamp(o.offset || 0, 0, len), e: clamp((o.offset || 0) + (o.width || 0), 0, len),
        b: clamp(o.bottom || 0, 0, H), t: clamp((o.bottom || 0) + (o.height || 0), 0, H)
      })).filter(o => o.e - o.s > 0.02 && o.t - o.b > 0.02).sort((a, b) => a.s - b.s);
      const solid = (x0, x1) => {
        if (x1 - x0 < 0.005) return;
        mkWallBox(upper,x0,x1,stubH,H,mPlaster,WALL_T);
        mkWallBox(stub,x0,x1,0,stubH,mStub,WALL_T);
        if(internal)mkWallBox(stub,x0,x1,stubH,stubH+.035,mBase,WALL_T+.026);
        panel(x0,x1,stubH,.88);
        mkWallBox(stub, x0, x1, 0, 0.1, mBase, WALL_T + 0.022);
        mkWallBox(upper,x0,x1,H-.06,H,mSill,WALL_T+.03);
        if(!internal&&!w.wingWall){
          if(expandedWorld)wallVeneer(x1-x0,.06,.027,mRail,(x0+x1)/2,H-.18,WALL_T/2+.027);
          else addMesh(THREE,upper,tr.g(new THREE.BoxGeometry(x1-x0,.06,.027)),mRail,(x0+x1)/2,H-.18,innerSide*(WALL_T/2+.012));
        }
      };
      let cur = 0;
      ops.forEach(o => {
        const s = Math.max(cur, o.s); if (o.e <= s) return;
        solid(cur, s);
        const isDoor = o.b <= 0.05, ft = 0.028, fd = WALL_T + 0.022;
        mkWallBox(upper, s, o.e, o.t, H, mPlaster, WALL_T);
        mkWallBox(upper, s, o.e, H - 0.06, H, mSill, WALL_T + 0.03);
        if (!isDoor) {
          const sb = Math.min(stubH, o.b);
          mkWallBox(stub, s, o.e, 0, sb, mStub, WALL_T);
          mkWallBox(stub, s, o.e, 0, Math.min(0.1, sb), mBase, WALL_T + 0.022);
          if(o.b>stubH)mkWallBox(upper,s,o.e,stubH,o.b,mPlaster,WALL_T);
          panel(s,o.e,stubH,Math.min(.88,o.b-.02));
          mkWallBox(upper, s - 0.02, o.e + 0.02, o.b - 0.022, o.b + 0.012, mSill, WALL_T + 0.075);
          if(windowViewMat&&!((layout.rearUnlocked||layout.leftUnlocked)&&internal))addMesh(THREE,upper,tr.g(new THREE.PlaneGeometry(o.e-s-2*ft,o.t-o.b-2*ft)),windowViewMat,(s+o.e)/2,(o.b+o.t)/2,-innerSide*.070,0,innerSide<0?Math.PI:0,0,false,false);
          mkWallBox(upper,s+ft,o.e-ft,o.b+ft,o.t-ft,mGlass,.016);
          if(!w.wingWall||w.relocatedLivingFinish)homeCurtains(THREE,tr,upper,o,innerSide,finishes.curtains&&o.e<=finishLength);
          if(finishes.windows&&o.e<=finishLength){
            mkWallBox(upper,s-.09,o.e+.09,o.b-.07,o.b,mBase,WALL_T+.105);
            mkWallBox(upper,s-.06,o.e+.06,o.t,o.t+.07,mBase,WALL_T+.09);
            for(const edge of [s,o.e])mkWallBox(upper,edge-.034,edge+.034,o.b,o.t,mBase,WALL_T+.06);
          }
          mkWallBox(upper, (s + o.e) / 2 - 0.012, (s + o.e) / 2 + 0.012, o.b + ft, o.t - ft, mBrass, 0.028);
          mkWallBox(upper, s + ft, o.e - ft, (o.b + o.t) / 2 - 0.012, (o.b + o.t) / 2 + 0.012, mBrass, 0.026);
        } else {
          mkWallBox(stub, s, o.e, 0, 0.009, w.livingPortalSide&&finishes.windows?mBase:mBrass, WALL_T + 0.01);
        }
        mkWallBox(upper, s, s + ft, o.b, o.t, mTrim, fd);
        mkWallBox(upper, o.e - ft, o.e, o.b, o.t, mTrim, fd);
        mkWallBox(upper, s, o.e, o.t - ft, o.t, mTrim, fd);
        cur = o.e;
      });
      solid(cur, len);

      const nx = -dz / len, nz = dx / len, mx = (w.a.x + w.b.x) / 2, mz = (w.a.z + w.b.z) / 2;
      const isOuter = (layout.rearUnlocked||layout.leftUnlocked)?!internal&&(inside(1)||inside(-1)):(Math.abs(nx) > 0.7 && (Math.abs(mx - minX) < 0.25 || Math.abs(mx - maxX) < 0.25)) || (Math.abs(nz) > 0.7 && (Math.abs(mz - minZ) < 0.25 || Math.abs(mz - maxZ) < 0.25));
      if(isOuter && typeof document!=='undefined'){
        const mural=finishes.walls&&finishLength&&ops.length&&ops[0].b>0.05;
        if(mural)livingFinish(THREE,tr,upper,finishLength,H,ops[0],innerSide);
        if((!w.wingWall||w.relocatedLivingFinish)&&(!mural||finishLength<len))decorateHomeWall(THREE,tr,upper,len,H,ops,innerSide);
      }
      const portalSide=w.livingPortalSide||0,portalDecor=portalSide&&ops.length&&(finishes.walls||finishes.windows||finishes.curtains);
      if(portalDecor&&typeof document!=='undefined')livingPortalFinish(THREE,tr,upper,stub,len,H,stubH,ops[0],portalSide,finishes);
      upper.userData.homeCutaway={kind:'wall',outer:isOuter,nx:nx*outerSide,nz:nz*outerSide};
      if(portalDecor)upper.userData.homeLivingPortal={nx:nx*portalSide,nz:nz*portalSide};
      cutables.push({upper,mx,mz,nx:nx*outerSide,nz:nz*outerSide,isOuter,stub,portalDecor,portalNx:nx*portalSide,portalNz:nz*portalSide});
    });
    const postTrim=expandedWorld?tr.m(mTrim.clone()):mTrim,postBrass=expandedWorld?tr.m(mBrass.clone()):mBrass;
    if(expandedWorld){postTrim.side=THREE.DoubleSide;postBrass.side=THREE.DoubleSide;}
    zones.filter(z => /veranda|terrace|balcony|patio|outdoor/i.test(String(z.id || ''))).forEach(z => {
      [[z.xMin, z.zMin, z.xMax, z.zMin], [z.xMin, z.zMax, z.xMax, z.zMax], [z.xMin, z.zMin, z.xMin, z.zMax], [z.xMax, z.zMin, z.xMax, z.zMax]].forEach(e => {
        if (hasEdge(e[0], e[1], e[2], e[3])) return;
        const dx = e[2] - e[0], dz = e[3] - e[1], len = Math.hypot(dx, dz), rg = new THREE.Group(), upper = new THREE.Group();
        rg.position.set(e[0], 0, e[1]); rg.rotation.y = Math.atan2(-dz, dx); rg.add(upper); root.add(rg);
        addMesh(THREE, rg, tr.g(new THREE.BoxGeometry(len, 0.1, 0.12)), mSill, len / 2, 0.05, 0, 0, 0, 0, sh, sh);
        addMesh(THREE, upper, tr.g(new THREE.BoxGeometry(len, 0.045, 0.08)), mBrass, len / 2, 0.88, 0, 0, 0, 0, sh, sh);
        const cnt = Math.max(2, Math.floor(len / 0.28));
        for (let i = 0; i <= cnt; i++){
          const xx=(i/cnt)*len;
          if(expandedWorld){
            const mat=i%4?postTrim:postBrass;
            // Thin balusters at the fixed isometric quadrants: a slightly
            // wider double-sided face has the same projected silhouette.
            addMesh(THREE,upper,tr.g(new THREE.PlaneGeometry(.032,.76)),mat,xx,.48,0,0,0,0,false,false);
          }else addMesh(THREE,upper,tr.g(new THREE.BoxGeometry(.024,.76,.024)),i%4?mTrim:mBrass,xx,.48,0,0,0,0,sh,false);
        }
        const ex=(e[0]+e[2])/2,ez=(e[1]+e[3])/2, nx=-dz/len,nz=dx/len,sgn=(ex-(z.xMin+z.xMax)/2)*nx+(ez-(z.zMin+z.zMax)/2)*nz>0?1:-1;
        upper.userData.homeCutaway={kind:'rail',outer:true,nx:nx*sgn,nz:nz*sgn};
        cutables.push({upper,mx:ex,mz:ez,nx:nx*sgn,nz:nz*sgn,isOuter:true});
      });
    });
    if (quality && quality.artOwnLights) {
    const hemi = new THREE.HemisphereLight(0xfff1d8, 0x8a6846, 0.85); root.add(hemi);
    const key = new THREE.DirectionalLight(0xffdfb0, 1.35); key.position.set(midX - 7, 13, midZ + 9);
    key.target.position.set(midX, 0, midZ); root.add(key, key.target);
    if (sh) {
      key.castShadow = true; key.shadow.mapSize.set(q === 'high' ? 2048 : 1024, q === 'high' ? 2048 : 1024);
      const R = Math.max(spanX, spanZ) * 0.75;
      Object.assign(key.shadow.camera, { left: -R, right: R, top: R, bottom: -R, near: 1, far: 38 });
      key.shadow.bias = -0.0005;
    }
    const fill = new THREE.DirectionalLight(0x9fbcd6, 0.45); fill.position.set(midX + 9, 6, midZ - 6); root.add(fill);
    }
    batchStatic(THREE,tr,root,true);
    function setView(info) {
      if (!info) return;
      let vx = 0, vz = 1, ox = midX, oz = midZ;
      const p = info.cameraPosition || info.position || info.pos || (typeof info.x === 'number' ? info : null), tg = info.target || info.lookAt;
      if (tg && typeof tg.x === 'number') { ox = tg.x; oz = tg.z; }
      if (p && typeof p.x === 'number') { vx = p.x - ox; vz = p.z - oz; }
      else if (typeof info.getWorldDirection === 'function') { const d = new THREE.Vector3(); info.getWorldDirection(d); vx = -d.x; vz = -d.z; }
      else if (info.direction || info.dir) { const d = info.direction || info.dir; vx = -d.x; vz = -d.z; }
      const hl = Math.hypot(vx, vz); if (hl < 1e-4) return; vx /= hl; vz /= hl;
      cutables.forEach(w => {
        const dist = (w.mx - ox) * vx + (w.mz - oz) * vz, align = Math.abs(w.nx * vx + w.nz * vz);
        // A fixed outward normal makes cutaway independent of camera pan/zoom and prevents
        // a near exterior wall or railing suddenly obscuring the avatar.
        const livingFocus=(info.area==='follow'||info.area==='detail')&&zones.some(z=>z.id==='living'&&ox>z.xMin&&ox<z.xMax&&oz>z.zMin&&oz<z.zMax);
        // A real original living wall is only raised in close living-room
        // view from its room-facing side, where it sits behind the avatar.
        // In every overview its decorative low skirting remains visible.
        w.upper.visible = w.isOuter && (w.nx*vx+w.nz*vz < -0.15) || !!(livingFocus&&w.portalDecor&&(w.portalNx*vx+w.portalNz*vz>.25));
      });
    }
    return { root, setView, dispose: () => tr.dispose(root) };
  }
  // Folded panels and turned profiles share one vertex-colour mesh per item.
  // Lit insets stay separate so switching them never changes the surrounding case.
  function studioPiece(T,tr,root,id){
    const ink=0x263143, teal=0x148b91, mint=0x62e5db, gold=0xffbf54, ivory=0xffefd3,
      plum=0x642f57, rose=0xe85565, cedar=0x924632, walnut=0x502c2b, blue=0x35478c;
    const xyz=[],rgb=[],lights=[];
    function face(c,...points){
      const color=new T.Color(c);
      for(let i=2;i<points.length;i++)for(const p of [points[0],points[i-1],points[i]]){
        xyz.push(...p);rgb.push(color.r,color.g,color.b);
      }
    }
    function part(c,g,x,y,z,rx=0,ry=0,rz=0){
      g.rotateX(rx);g.rotateY(ry);g.rotateZ(rz);g.translate(x,y,z);
      const v=g.attributes.position;
      for(let i=0;i<(g.index||v).count;i+=3){
        face(c,...[i,i+1,i+2].map(k=>new T.Vector3().fromBufferAttribute(v,g.index?g.index.getX(k):k).toArray()));
      }
      g.dispose();
    }
    const box=(c,x,y,z,w,h,d,rx,ry,rz)=>part(c,new T.BoxGeometry(w,h,d),x,y,z,rx,ry,rz);
    const turn=(c,profile,n=12)=>part(c,new T.LatheGeometry(profile.map(p=>new T.Vector2(...p)),n),0,0,0);
    const bead=(c,x,y,z,r)=>part(c,new T.OctahedronGeometry(r),x,y,z);
    const sides=[-1,1];
    function inset(x,y,z,w,h,draw,lit=false,ry=0,rx=0){
      const canvas=document.createElement('canvas');canvas.width=256;canvas.height=160;
      const ctx=canvas.getContext('2d');
      const fill=(color,path)=>{ctx.fillStyle=color;ctx.fill(new Path2D(path))};
      const dot=(color,a,b,r)=>{ctx.fillStyle=color;ctx.beginPath();ctx.arc(a,b,r,0,7);ctx.fill()};
      draw(ctx,fill,dot);
      const tex=tr.t(new T.CanvasTexture(canvas));tex.colorSpace=T.SRGBColorSpace;
      const m=tr.m(new T.MeshBasicMaterial({map:tex}));
      if(lit)lights.push(m);
      addMesh(T,root,tr.g(new T.PlaneGeometry(w,h)),m,x,y,z,rx,ry,0,false,false);
    }
    if(id==='home-reef'){
      // Curved reef silhouettes and two schools of butterfly fish under a canopy.
      box(ink,0,.06,0,1.34,.12,.52);
      box(teal,0,.355,0,1.25,.49,.46);
      for(const s of sides){
        box(ink,s*.305,.36,.233,.56,.42,.02);
        box(gold,s*.08,.42,.25,.08,.019,.02);
      }
      box(gold,0,.62,0,1.36,.05,.55);
      box(ink,0,.99,0,1.3,.70,.51);
      box(mint,0,1.343,0,1.3,.035,.51);
      box(ink,0,1.4,0,1.4,.09,.56);
      const reef=(a,fill,dot)=>{
        const sea=a.createLinearGradient(0,0,0,160);
        sea.addColorStop(0,'#72f6ee');sea.addColorStop(.4,'#0988af');sea.addColorStop(1,'#17265b');
        a.fillStyle=sea;a.fillRect(0,0,256,160);
        for(let i=0;i<6;i++)fill('#ffffff20','M'+(i*48)+' 0l28 0 -70 140Z');
        for(let i=0;i<22;i++){
          const u=i*12,v=80+42*Math.sin(i*1.2);
          fill(i%2?'#125168':'#268479','M'+u+' 160Q'+(u-29)+' '+v+' '+u+' '+v+'q-5 28 16 96Z');
          dot('#9efbff',(31*i)%253,(19*i)%107,1+i%3);
        }
        for(const [u,v,s] of [[68,61,1],[120,91,.63],[177,44,-.8],[194,109,-.55]]){
          a.save();a.translate(u,v);a.scale(s,Math.abs(s));
          fill('#ffb333','M-19 0L-36 -12V12Z M-23 0Q0 -29 25 0Q1 27 -23 0');
          fill('#fff5d2','M-8 -12Q-14 0 -7 11L0 13Q-6 0 0 -13Z');
          dot('#241935',14,-2,3);a.restore();
        }
        for(let i=0;i<28;i++)dot(i%3?'#fb7861':'#ffce64',i*10,156-13*Math.sin(i),8);
      };
      inset(0,.99,.257,1.25,.65,reef,true);
      for(const s of sides)inset(.652*s,.99,0,.47,.65,reef,true,s*Math.PI/2);
    }else if(id==='home-orbit'){
      box(ink,0,.42,0,.74,.84,.68);
      box(plum,0,1.15,-.12,.76,.73,.44);
      box(ink,0,1.52,-.05,.84,.22,.67);
      box(teal,0,.86,.09,.84,.1,.65);
      box(rose,0,.8,.34,.76,.045,.06);
      box(plum,0,.47,.346,.27,.23,.018);
      for(const s of sides){
        box(gold,s*.061,.51,.359,.064,.085,.014);
        box(ink,s*.061,.51,.368,.013,.055,.007);
      }
      box(teal,0,.074,.343,.7,.035,.012);
      for(const s of sides){
        box(blue,s*.386,1.16,-.09,.045,.56,.53);
        box(mint,s*.392,1.18,.18,.045,.56,.024);
        face(rose,[s*.371,.12,-.3],[s*.371,.72,.28],[s*.371,.5,-.28]);
      }
      box(gold,-.17,.975,.29,.025,.13,.025);bead(rose,-.17,1.05,.29,.065);
      for(let i=0;i<3;i++)bead([gold,rose,mint][i],.05+i*.088,.91,.30,.04);
      inset(0,1.16,.104,.68,.48,(a,fill,dot)=>{
        a.fillStyle='#161441';a.fillRect(0,0,256,160);
        for(let i=0;i<50;i++)dot('#91fffe',i*71%256,i*41%160,i%3);
        dot('#ea548b',172,58,40);
        fill('#ffcb51','M103 87L245 26L203 52L127 84Z');
        fill('#80fbff','M34 128L77 58L87 131L66 111Z');
        fill('#ffa84b','M50 130L63 117L69 130L51 153Z');
      },true);
      inset(0,1.52,.287,.76,.16,a=>{
        a.fillStyle='#64388a';a.fillRect(0,0,256,160);a.scale(1,3);
        a.font='bold 40px sans-serif';a.fillStyle='#95ffff';a.fillText('O R B I T',28,42);
      },true);
    }else if(id==='home-keys'){
      box(ink,0,.62,-.14,1.53,1.2,.34);
      box(teal,0,.98,.04,1.46,.39,.05);
      box(gold,0,1.205,-.13,1.59,.04,.4);
      box(ink,0,1.255,-.13,1.62,.07,.44);
      box(ink,0,.70,.17,1.58,.12,.34);
      inset(0,.762,.195,1.39,.26,a=>{
        a.fillStyle='#fff2d9';a.fillRect(0,0,256,160);
        for(let i=0;i<28;i++){
          a.fillStyle='#544239';a.fillRect(i*256/28,0,1,160);
          if(![0,3].includes(i%7)){a.fillStyle='#111626';a.fillRect(i*256/28-3,0,6,94)}
        }
      },false,0,-Math.PI/2);
      for(const s of sides){
        box(ink,s*.74,.34,.24,.09,.68,.10);
        box(gold,s*.74,.065,.24,.11,.09,.12);
        box(ink,s*.74,.79,.18,.09,.12,.29);
        box(ivory,s*.142,.966,.109,.275,.29,.023,-.18,0,s*.045);
        for(let j=0;j<4;j++)box(cedar,s*.142,.91+j*.036,.135-j*.006,.18,.009,.006);
        box(gold,s*.065,.055,.11,.06,.035,.21);
      }
    }else if(id==='home-pendulum'){
      box(walnut,0,.12,0,.77,.24,.48);box(gold,0,.245,0,.71,.04,.45);
      box(cedar,0,1,0,.59,1.51,.37);box(ink,0,.76,.194,.42,.94,.02);
      box(gold,0,.86,.217,.032,.71,.02);
      for(const s of sides)box(gold,s*.246,.77,.20,.032,.96,.035);
      part(gold,new T.CylinderGeometry(.145,.145,.034,12),0,.55,.223,Math.PI/2);
      box(walnut,0,1.56,0,.72,.63,.48);
      box(gold,0,1.875,0,.79,.055,.5);
      for(const s of sides)box(cedar,s*.17,1.98,0,.43,.11,.46,0,0,-s*.46);
      bead(gold,0,2.15,0,.08);
      inset(0,1.56,.242,.6,.59,(a,fill,dot)=>{
        a.fillStyle='#502c2b';a.fillRect(0,0,256,160);a.scale(1.6,1);a.translate(80,80);
        dot('#eaa839',0,0,79);dot('#fff1d6',0,0,72);
        for(let i=0;i<12;i++){a.rotate(Math.PI/6);a.fillStyle='#4b2131';a.fillRect(-3,-68,6,15)}
        fill('#263143','M-4 4L-37 -24L2 -5L38 -43L5 6Z');dot('#ce6233',0,0,7);
      });
    }else if(id==='home-felucca'){
      box(walnut,0,.06,0,1.5,.12,.48);box(gold,0,.136,0,1.43,.04,.41);
      for(const s of sides){
        box(teal,s*.43,.23,0,.09,.18,.15);
        face(cedar,[-.78,.51,0],[-.5,.28,s*.08],[.5,.28,s*.08],[.78,.51,0],[0,.45,s*.19]);
        face(gold,[-.78,.51,0],[0,.45,s*.19],[.78,.51,0],[0,.49,s*.19]);
        box(teal,s*.435,.487,0,.65,.04,.04,0,-s*.23,s*.06);
      }
      box(cedar,0,.455,0,1.1,.03,.26);
      box(walnut,-.25,.995,0,.038,1.09,.038);
      box(gold,.01,1.127,0,.045,1.49,.045,0,0,.871);
      for(let i=0;i<8;i++){
        const sail=t=>[-.53+1.12*t,1.55-.99*t,.145*Math.sin(Math.PI*t)];
        face(i===0||i===7?teal:i===1?gold:ivory,sail(i/8),sail((i+1)/8),[-.36,.55,.04]);
      }
      face(rose,[-.55,1.63,0],[-.78,1.57,0],[-.55,1.51,0]);
    }else if(id==='home-hearth'){
      box(cedar,0,.51,0,1.45,1,.41);box(walnut,0,.085,.04,1.63,.17,.57);
      for(const s of sides){
        box(ivory,s*.615,.57,.205,.21,.84,.13);
        box(gold,s*.615,.86,.21,.24,.09,.15);
      }
      box(ivory,0,.98,0,1.56,.17,.5);box(walnut,0,1.105,0,1.66,.085,.55);
      for(let i=-3;i<=3;i++)box(i%2?teal:gold,i*.185,.98,.255,.099,.099,.015,0,0,.785);
      inset(0,.531,.207,1.01,.72,(a,fill,dot)=>{
        const g=a.createRadialGradient(128,135,12,128,135,136);g.addColorStop(0,'#ff8327');g.addColorStop(1,'#271528');
        a.fillStyle=g;a.fillRect(0,0,256,160);
        for(let i=0;i<5;i++){
          a.save();a.translate(43+i*42,139);a.scale(.8,i===2?1:.48+i%2*.29);
          fill('#ff5621','M-28 0Q-45 -32 8 -126Q0 -77 30 -49Q50 -20 24 0Z');
          fill('#ffe979','M-20 0Q-15 -45 7 -68Q2 -45 23 0Z');a.restore();
        }
        for(let i=0;i<8;i++)dot('#5c2734',20+32*i,153,18);
      },true);
    }else if(id==='home-camp'){
      box(plum,0,.055,0,1.41,.11,1.15);
      for(const s of sides){
        for(let i=0;i<6;i++){
          const y=.11+i*.228,a=s*(.71-i*.114),b=a-s*.114;
          face([teal,mint,ivory,ivory,rose,ivory][i],[a,y,-.55],[a,y,.55],[b,y+.228,.55],[b,y+.228,-.55]);
        }
        for(const z of [-.57,.57])box(cedar,s*.29,.94,z,.051,1.98,.05,0,0,s*.46365);
        face(rose,[0,1.53,.558],[s*.71,.11,.558],[s*.52,.11,.558]);
        part(s>0?gold:rose,upholstery(T,tr,.49,.21,.43,'low'),s*.26,.22,.08,0,0,s*.12);
      }
      face(plum,[0,1.53,-.54],[-.71,.11,-.54],[.71,.11,-.54]);
      box(gold,0,1.52,0,.07,.07,1.2);
      const cord=(i,dy)=>[i*.099,1.04+i*i*.010+dy,.599];
      for(let i=-3;i<3;i++)face(walnut,cord(i,0),cord(i+1,0),cord(i+1,.014),cord(i,.014));
      for(let i=-3;i<=3;i++)bead(i%2?gold:ivory,...cord(i,0),.055);
    }else if(id==='home-cascade'){
      turn(teal,[[.56,0],[.69,.20],[.7,.31],[.61,.31],[.57,.24],[0,.24]],14);
      turn(gold,[[.69,.20],[.704,.25]],14);
      turn(mint,[[0,.28],[.61,.28]],14);
      turn(ivory,[[.23,.28],[.105,.65],[.405,.85],[.42,.91],[.33,.91]],12);
      turn(teal,[[.42,.91],[.40,.96],[0,.96]],12);
      turn(gold,[[.14,.96],[.055,1.15],[.125,1.28],[0,1.38]],10);
      for(let i=0;i<8;i++){
        const a=i*Math.PI/4;
        const pt=(r,y,t)=>[r*Math.cos(a+t),y,r*Math.sin(a+t)];
        face(mint,pt(.39,.96,-.075),pt(.39,.96,.075),pt(.53,.28,.055),pt(.53,.28,-.055));
        const tip=pt(.28,1.44,0),base=pt(.065,1.24,0),fold=pt(.19,1.33,0);
        for(const s of sides){
          const edge=pt(.195,1.30,s*.41);
          face(s<0?rose:0xff9b93,base,edge,fold);
          face(s<0?0xff8075:0xffb4ab,fold,edge,tip);
        }
      }
    }else throw new Error('Unknown studio piece '+id);
    const g=tr.g(new T.BufferGeometry());
    g.setAttribute('position',new T.Float32BufferAttribute(xyz,3));
    g.setAttribute('color',new T.Float32BufferAttribute(rgb,3));g.computeVertexNormals();
    root.add(new T.Mesh(g,mkMat(T,tr,0xffffff,.69,0,{vertexColors:true,side:T.DoubleSide})));
    let on=true,last='';
    return st=>{
      if(st?.id!=='toggle')return;
      if(st.phase==='enter'&&last!=='enter'){
        on=!on;
        for(const m of lights)m.color.setScalar(on?1:.075);
      }
      last=st.phase;
    };
  }

  function createItem(THREE, typeId, itemSpec, quality) {
    const q = (typeof quality === 'string' ? quality : quality && quality.level) || 'medium', sh = q !== 'low' && !(quality && quality.shadows === false), tr = makeTracker(), root = new THREE.Group();
    const def = SPECS[typeId] || [0.8, 0.8], fp = (itemSpec && itemSpec.footprint) || {};
    const w = fp.w || def[0], d = fp.d || def[1];
    const mWal = mkMat(THREE, tr, PAL.walnut, 0.52), mBrass = mkMat(THREE, tr, PAL.brass, 0.26, 0.86);
    const softMap=(typeId==='home-bed'||typeId==='home-sofa')?mkTex(THREE,tr,'fabric',96,96,2,2):null;
    const mLin = mkMat(THREE, tr, PAL.linen, 0.88,0,{map:softMap}), mCream = mkMat(THREE, tr, PAL.cream, 0.9,0,{map:softMap});
    const mTerr = mkMat(THREE, tr, PAL.terracotta, 0.82,0,{map:softMap}), mInd = mkMat(THREE, tr, PAL.indigo, 0.84,0,{map:softMap});
    const mSage = mkMat(THREE, tr, PAL.sage, 0.84), mOchre = mkMat(THREE, tr, PAL.ochre, 0.82);
    const leg = (x, z, h, rt) => { addMesh(THREE, root, tr.g(new THREE.CylinderGeometry(rt || 0.024, (rt || 0.024) * 0.72, h, 8)), mWal, x, h / 2, z, 0, 0, 0, sh, sh); addMesh(THREE, root, tr.g(new THREE.CylinderGeometry((rt || 0.024) * 0.74, (rt || 0.024) * 0.72, 0.04, 8)), mBrass, x, 0.02, z, 0, 0, 0, false, false); };
    let interactions = [], stateFn = () => {}, ambientFn;
    if (typeId !== 'home-rug') addShadow(THREE,tr,root,w*1.34,d*1.4,.95,typeId==='home-sofa'?'contact':'shadow');
    if (typeId === 'home-sofa') {
      [[-w / 2 + 0.14, -d / 2 + 0.14], [w / 2 - 0.14, -d / 2 + 0.14], [-w / 2 + 0.14, d / 2 - 0.14], [w / 2 - 0.14, d / 2 - 0.14]].forEach(p => leg(p[0], p[1], 0.18, 0.03));
      addMesh(THREE, root, bevel(THREE, tr, w, 0.14, d, 0.02, q), mWal, 0, 0.24, 0, 0, 0, 0, sh, sh);
      const velvetMap=mkTex(THREE,tr,'velvet',96,96,2,2),sofaVelvet=mkMat(THREE,tr,0x41979c,.92,0,{map:velvetMap}),sofaPiping=mkMat(THREE,tr,0x88c4ba,.91,0,{map:velvetMap});
      for(const side of [-1,1]){
        addMesh(THREE,root,bevel(THREE,tr,(w-.27)/2-.018,.14,d-.2,.045,q),sofaVelvet,side*(w-.27)/4,SEAT_Y-.07,.09,0,0,0,sh,sh);
        addMesh(THREE,root,tr.g(new THREE.BoxGeometry((w-.27)/2-.06,.008,.014)),sofaPiping,side*(w-.27)/4,SEAT_Y-.004,d/2-.07,0,0,0,sh,false);
      }
      addMesh(THREE, root, bevel(THREE, tr, w - 0.04, 0.56, 0.18, 0.04, q), sofaVelvet, 0, 0.58, -d / 2 + 0.11, -0.08, 0, 0, sh, sh);
      [-1, 1].forEach(s => { addMesh(THREE, root, upholstery(THREE,tr,.19,.36,d-.04,q), sofaVelvet, s*(w/2-.095), 0.48, 0.02, 0, 0, 0, sh, sh); addMesh(THREE, root, upholstery(THREE,tr,.34,.31,.15,q), s < 0 ? mOchre : mTerr, s * (w / 2 - 0.34), 0.58, -d / 2 + 0.27, -0.25, s * 0.24, 0, sh, sh); });
      for(const side of [-1,1])addMesh(THREE,root,upholstery(THREE,tr,(w-.26)/2-.025,.34,.14,q),sofaPiping,side*(w-.26)/4,.68,-d/2+.22,-.08,0,0,sh,sh);
      const throwMat=mkMat(THREE,tr,0xc69562,.93,0,{map:mkTex(THREE,tr,'fabric',64,64,1,2)});
      addMesh(THREE,root,bevel(THREE,tr,.20,.035,d*.48,.008,q),throwMat,w/2-.11,.655,.05,0,0,0,sh,false);
      addMesh(THREE,root,bevel(THREE,tr,.035,.27,d*.48,.008,q),throwMat,w/2-.01,.52,.05,0,0,0,sh,false);
      interactions = [
        { id: 'sit', approach: { x: -w * 0.22, z: d / 2 + 0.30 }, pose: { x: -w * 0.22, y: SEAT_Y, z: 0.14, facing: 0 }, durationMs: 0, loop: true }
      ];
    } else if (typeId === 'home-bed') {
      [[-w / 2 + 0.1, -d / 2 + 0.1], [w / 2 - 0.1, -d / 2 + 0.1], [-w / 2 + 0.1, d / 2 - 0.1], [w / 2 - 0.1, d / 2 - 0.1]].forEach(p => leg(p[0], p[1], 0.18, 0.034));
      addMesh(THREE, root, bevel(THREE, tr, w, 0.14, d, 0.02, q), mWal, 0, 0.23, 0, 0, 0, 0, sh, sh);
      addMesh(THREE, root, bevel(THREE, tr, w - 0.08, 0.2, d - 0.12, 0.045, q), mCream, 0, BED_Y - 0.1, 0.04, 0, 0, 0, sh, sh);
      const quilt=mkMat(THREE,tr,0xb36b50,.94,0,{map:mkTex(THREE,tr,'quilt',96,96,2,2),side:THREE.DoubleSide});
      const pos=[],uv=[],idx=[],cols=10,rows=3;
      for(let j=0;j<=rows;j++)for(let i=0;i<=cols;i++){
        const u=i/cols,v=j/rows,x=(u-.5)*(w-.035),edge=Math.pow(Math.max(0,(Math.abs(u-.5)-.40)*10),2),fold=Math.sin(u*10*Math.PI)*.006;
        pos.push(x,BED_Y+.046-edge*.12+fold,v*d*.50-d*.03);uv.push(u,v);
      }
      for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){const k=j*(cols+1)+i;idx.push(k,k+cols+1,k+1,k+1,k+cols+1,k+cols+2)}
      const sheet=tr.g(new THREE.BufferGeometry());sheet.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));sheet.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));sheet.setIndex(idx);sheet.computeVertexNormals();addMesh(THREE,root,sheet,quilt,0,0,0,0,0,0,sh,sh);
      const mBedStripe=mkMat(THREE,tr,0xe8bb8a,.9);
      for(const v of [-.15,.14,.18])addMesh(THREE,root,tr.g(new THREE.BoxGeometry(w-.09,.006,.025)),mBedStripe,0,BED_Y+.048,d*(.27+v));
      addMesh(THREE,root,bevel(THREE,tr,w-.15,.045,.24,.018,q),mInd,0,BED_Y+.063,d*.39,0,0,0,sh,sh);
      addMesh(THREE, root, bevel(THREE, tr, w, 0.96, 0.09, 0.025, q), mWal, 0, 0.62, -d / 2 + 0.045, 0, 0, 0, sh, sh);
      addMesh(THREE, root, upholstery(THREE,tr,w-.24,.59,.075,q),mOchre, 0, 0.68, -d / 2 + 0.095, 0, 0, 0, sh, sh);
      [-1, 1].forEach(s => addMesh(THREE, root, upholstery(THREE,tr,w*.37,.16,.38,q), mLin, s * (w * 0.22), BED_Y + 0.06, -d / 2 + 0.31, 0.14, 0, 0, sh, sh));
      addMesh(THREE, root, upholstery(THREE,tr,w*.34,.12,.18,q), mSage, 0, BED_Y + 0.07, -d / 2 + 0.54, 0, 0, 0, sh, sh);
      interactions = [{ id: 'rest', approach: { x: w / 2 + 0.52, z: 0.1 }, pose: { x: 0, y: BED_Y, z: -0.02, facing: 0 }, durationMs: 0, loop: true }];
    } else if (typeId === 'home-table') {
      [[-w*.30,-d*.27],[w*.30,-d*.27],[-w*.30,d*.27],[w*.30,d*.27]].forEach(p=>leg(p[0],p[1],.41,.026));
      const top=tr.g(new THREE.CylinderGeometry(1,1,.055,20));top.scale(w/2,1,d/2);
      addMesh(THREE,root,top,mkMat(THREE,tr,0xe1d4b6,.42),0,.425,0,0,0,0,sh,sh);
      const shelf=tr.g(new THREE.CylinderGeometry(1,1,.024,16));shelf.scale((w-.22)/2,1,(d-.16)/2);addMesh(THREE,root,shelf,mWal,0,.16,0,0,0,0,sh,sh);
      addMesh(THREE, root, tr.g(new THREE.CylinderGeometry(0.19, 0.17, 0.014, 14)), mBrass, 0, 0.454, 0, 0, 0, 0, sh, sh);
      addMesh(THREE, root, tr.g(new THREE.LatheGeometry([new THREE.Vector2(0, 0), new THREE.Vector2(0.055, 0.008), new THREE.Vector2(0.068, 0.06), new THREE.Vector2(0.036, 0.12), new THREE.Vector2(0.046, 0.14), new THREE.Vector2(0, 0.17)], 10)), mBrass, -0.05, 0.46, 0, 0, 0, 0, sh, sh);
      const mTea = mkMat(THREE, tr, PAL.tea, 0.15, 0, { transparent: true, opacity: 0.88 });
      [[0.08, 0.05], [0.06, -0.07]].forEach(p => { addMesh(THREE, root, tr.g(new THREE.CylinderGeometry(0.028, 0.022, 0.06, 10)), mTea, p[0], 0.49, p[1], 0, 0, 0, sh, false); addMesh(THREE, root, tr.g(new THREE.CylinderGeometry(0.042, 0.036, 0.008, 10)), mBrass, p[0], 0.465, p[1], 0, 0, 0, false, false); });
      const steam = new THREE.Group(), sm = tr.m(new THREE.MeshBasicMaterial({ color: 0xfff8ee, transparent: true, opacity: 0.28, depthWrite: false }));
      for (let i = 0; i < 3; i++) addMesh(THREE, steam, tr.g(new THREE.SphereGeometry(0.024 + i * 0.006, 6, 5)), sm, -0.05, 0.65 + i * 0.06, 0, 0, 0, 0, false, false);
      steam.visible = false; root.add(steam); let tS = 0;
      stateFn = (st, dt) => {
        const on = st === true || st === 'tea' || (st && typeof st === 'object' && (st.active || st.state === 'tea' || (st.id==='tea' && (st.phase==='enter'||st.phase==='loop'))));
        steam.visible = !!on;
        if (on) { tS += dt || 0.016; steam.children.forEach((p, i) => { const f = (tS * 0.8 + i / 3) % 1; p.position.set(-0.05 + Math.sin(tS * 2 + i) * 0.02, 0.64 + f * 0.2, Math.cos(tS * 2 + i) * 0.015); p.scale.setScalar(0.6 + f * 0.9); }); }
      };
      interactions = [{ id: 'tea', approach: { x: 0, z: d / 2 + 0.52 }, pose: { x: 0, y: 0, z: d / 2 + 0.46, facing: Math.PI }, durationMs: 4200, loop: true }];
    } else if (typeId === 'home-chair') {
      [[-w / 2 + 0.12, -d / 2 + 0.12], [w / 2 - 0.12, -d / 2 + 0.12], [-w / 2 + 0.12, d / 2 - 0.12], [w / 2 - 0.12, d / 2 - 0.12]].forEach(p => leg(p[0], p[1], 0.34, 0.026));
      addMesh(THREE, root, bevel(THREE, tr, w - 0.1, 0.12, d - 0.12, 0.035, q), mOchre, 0, SEAT_Y - 0.06, 0.04, 0, 0, 0, sh, sh);
      addMesh(THREE, root, bevel(THREE, tr, w - 0.12, 0.44, 0.13, 0.035, q), mOchre, 0, 0.62, -d / 2 + 0.14, -0.14, 0, 0, sh, sh);
      [-1, 1].forEach(s => { addMesh(THREE, root, bevel(THREE, tr, 0.065, 0.05, d - 0.12, 0.015, q), mWal, s * (w / 2 - 0.04), 0.56, 0.02, 0, 0, 0, sh, sh); addMesh(THREE, root, tr.g(new THREE.BoxGeometry(0.045, 0.24, 0.045)), mWal, s * (w / 2 - 0.04), 0.42, d / 2 - 0.14, 0, 0, 0, sh, sh); });
      interactions = [{ id: 'sit', approach: { x: 0, z: d / 2 + 0.5 }, pose: { x: 0, y: SEAT_Y, z: 0.12, facing: 0 }, durationMs: 0, loop: true }];
    } else if (typeId === 'home-bench') {
      [[-w / 2 + 0.14, -d / 2 + 0.12], [w / 2 - 0.14, -d / 2 + 0.12], [-w / 2 + 0.14, d / 2 - 0.12], [w / 2 - 0.14, d / 2 - 0.12]].forEach(p => leg(p[0], p[1], 0.34, 0.026));
      addMesh(THREE, root, bevel(THREE, tr, w, 0.07, d, 0.015, q), mWal, 0, 0.335, 0, 0, 0, 0, sh, sh);
      addMesh(THREE, root, bevel(THREE, tr, w - 0.06, 0.09, d - 0.06, 0.03, q), mInd, 0, SEAT_Y - 0.045, 0, 0, 0, 0, sh, sh);
      [-1, 1].forEach(s => addMesh(THREE, root, tr.g(new THREE.CylinderGeometry(0.065, 0.065, d * 0.68, 10)), mOchre, s * (w / 2 - 0.12), SEAT_Y + 0.065, 0, Math.PI / 2, 0, 0, sh, sh));
      for(const x of [-w*.43,w*.43])addMesh(THREE,root,bevel(THREE,tr,.062,.43,.062,.012,q),mWal,x,.61,-d/2+.05,0,0,0,sh,sh);
      for(let k=0;k<3;k++)addMesh(THREE,root,bevel(THREE,tr,w-.08,.07,.048,.012,q),k===2?mWal:mOchre,0,.55+k*.10,-d/2+.06,0,0,0,sh,sh);
      interactions = [
        { id: 'sit', approach: { x: -w * 0.22, z: d / 2 + 0.48 }, pose: { x: -w * 0.22, y: SEAT_Y, z: 0.04, facing: 0 }, durationMs: 0, loop: true }
      ];
    } else if(typeId==='home-swing'){
      // The frame and moving seat are independent. A single authoritative swingAngle
      // from the engine drives both seat and avatar, so neither drifts or clips.
      const frameMat=mkMat(THREE,tr,0x926b42,.72),capMat=mkMat(THREE,tr,0x325f63,.72);
      const ropeMat=mkMat(THREE,tr,0xb8a07a,.9),cushionMat=mkMat(THREE,tr,0x3d8080,.88);
      const pivotY=1.92,seatY=.46,L=pivotY-seatY;
      const bar=(p,a,b,radius,mat,segments=10)=>{
        const av=new THREE.Vector3(...a),bv=new THREE.Vector3(...b),v=bv.clone().sub(av);
        const m=addMesh(THREE,p,tr.g(new THREE.CylinderGeometry(radius,radius,v.length(),segments)),mat,(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,0,0,0,sh,sh);
        m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),v.normalize());return m;
      };
      const half=w/2-.10,depth=d/2-.10;
      for(const sign of [-1,1]){
        for(const zz of [-depth,depth]){
          bar(root,[sign*half,.055,zz],[sign*half,pivotY,0],.048,frameMat);
          addMesh(THREE,root,bevel(THREE,tr,.14,.07,.14,.018,q),mWal,sign*half,.035,zz,0,0,0,sh,sh);
        }
        bar(root,[sign*half,.80,-.42],[sign*half,.80,.42],.029,frameMat);
        addMesh(THREE,root,tr.g(new THREE.SphereGeometry(.065,8,6)),capMat,sign*half,pivotY,0,0,0,0,false,false);
      }
      bar(root,[-half-.05,pivotY,0],[half+.05,pivotY,0],.055,frameMat);
      const pendulum=new THREE.Group();pendulum.position.y=pivotY;pendulum.userData.homeSwingPivot=true;root.add(pendulum);
      for(const x of [-.27,.27]){
        // Each suspension forks to the front and back of the seat.
        addMesh(THREE,root,tr.g(new THREE.TorusGeometry(.044,.010,6,12)),mBrass,x,pivotY-.025,0,0,Math.PI/2,0,false,false);
        bar(pendulum,[x,-.05,0],[x,-L+.025,.17],.014,ropeMat,7);
        bar(pendulum,[x,-.05,0],[x,-L+.025,-.17],.014,ropeMat,7);
      }
      addMesh(THREE,pendulum,bevel(THREE,tr,.69,.085,.40,.02,q),mWal,0,-L-.065,0,0,0,0,sh,sh);
      addMesh(THREE,pendulum,bevel(THREE,tr,.64,.065,.35,.025,q),cushionMat,0,-L-.032,0,0,0,0,sh,sh);
      for(const side of [-1,1]){
        addMesh(THREE,pendulum,bevel(THREE,tr,.032,.22,.032,.006,q),frameMat,side*.30,-L+.09,-.17,0,0,0,sh,sh);
        addMesh(THREE,pendulum,bevel(THREE,tr,.032,.18,.032,.006,q),frameMat,side*.30,-L+.07,.16,0,0,0,sh,sh);
        addMesh(THREE,pendulum,bevel(THREE,tr,.044,.035,.35,.008,q),mWal,side*.30,-L+.15,0,0,0,0,sh,sh);
      }
      addMesh(THREE,pendulum,bevel(THREE,tr,.62,.21,.055,.014,q),cushionMat,0,-L+.135,-.18,-.10,0,0,sh,sh);
      stateFn=st=>{pendulum.rotation.x=st&&st.id==='swing'&&Number.isFinite(st.swingAngle)?clamp(st.swingAngle,-.27,.27):0};
      interactions=[{id:'swing',approach:{x:0,z:1.30},pose:{x:0,y:seatY,z:0,facing:0},pendulum:{pivotY,length:L},durationMs:0,loop:true}];
      batchStatic(THREE,tr,pendulum,false);
    }else if(typeId==='home-pool'||typeId==='home-jacuzzi'){
      const pool=typeId==='home-pool',stone=mkMat(THREE,tr,0xd8c4a1,.64),dark=mkMat(THREE,tr,0xa78b68,.77);
      const tile=mkMat(THREE,tr,0xffffff,.64,0,{map:mkTex(THREE,tr,'tile-blue',128,128,2,1),side:THREE.DoubleSide});
      const waterMat=mkMat(THREE,tr,0xffffff,.26,.06,{map:mkTex(THREE,tr,'water',256,128),transparent:true,opacity:.74,depthWrite:false,side:THREE.DoubleSide});
      const metal=mkMat(THREE,tr,0xc5cfd2,.33,.55),waterY=pool?.30:.50;
      if(pool){
        // Above-ground plunge pool; broad coping stays inside the purchase footprint.
        addMesh(THREE,root,bevel(THREE,tr,w,.12,d,.025,q),dark,0,.06,0,0,0,0,sh,sh);
        addMesh(THREE,root,tr.g(new THREE.BoxGeometry(w-.27,.035,d-.27)),tile,0,.116,0,0,0,0,false,sh);
        const t=.15;
        for(const sx of [-1,1]){
          addMesh(THREE,root,tr.g(new THREE.BoxGeometry(t,.29,d)),tile,sx*(w/2-t/2),.22,0,0,0,0,sh,sh);
          addMesh(THREE,root,bevel(THREE,tr,t+.035,.065,d,.012,q),stone,sx*(w/2-t/2),.39,0,0,0,0,sh,sh);
        }
        for(const sz of [-1,1]){
          addMesh(THREE,root,tr.g(new THREE.BoxGeometry(w-.30,.29,t)),tile,0,.22,sz*(d/2-t/2),0,0,0,sh,sh);
          addMesh(THREE,root,bevel(THREE,tr,w-.30,.065,t+.035,.012,q),stone,0,.39,sz*(d/2-t/2),0,0,0,sh,sh);
        }
        addMesh(THREE,root,tr.g(new THREE.PlaneGeometry(w-.31,d-.31)),waterMat,0,waterY,0,-Math.PI/2,0,0,false,false);
        // Paired ladder handrails and three rungs mark the real entry.
        for(const x of [-.29,.29]){
          addMesh(THREE,root,tr.g(new THREE.CylinderGeometry(.021,.021,.66,8)),metal,x,.36,d/2-.09,0,0,0,false,false);
          addMesh(THREE,root,tr.g(new THREE.CylinderGeometry(.021,.021,.37,8)),metal,x,.515,d/2-.24,0,0,0,false,false);
          addMesh(THREE,root,tr.g(new THREE.CylinderGeometry(.021,.021,.16,8)),metal,x,.70,d/2-.165,Math.PI/2,0,0,false,false);
        }
        for(let i=0;i<3;i++)addMesh(THREE,root,tr.g(new THREE.CylinderGeometry(.020,.020,.58,8)),metal,0,.15+i*.17,d/2-.09,0,0,Math.PI/2,false,false);
        interactions=[{id:'swim',approach:{x:0,z:d/2+.48},pose:{x:0,y:waterY+.03,z:0,facing:0},swimMotion:{x:.48,z:.18},entryLift:.63,durationMs:0,loop:true}];
      }else{
        const R=w/2-.04;
        addMesh(THREE,root,tr.g(new THREE.CylinderGeometry(R,R*.95,.23,22)),dark,0,.115,0,0,0,0,sh,sh);
        addMesh(THREE,root,tr.g(new THREE.CylinderGeometry(R,R,.36,22,1,true)),tile,0,.37,0,0,0,0,sh,sh);
        addMesh(THREE,root,tr.g(new THREE.CylinderGeometry(R-.10,R-.10,.33,22,1,true)),tile,0,.355,0,0,0,0,false,sh);
        addMesh(THREE,root,tr.g(new THREE.TorusGeometry(R-.055,.068,6,24)),stone,0,.56,0,Math.PI/2,0,0,sh,sh);
        addMesh(THREE,root,tr.g(new THREE.CircleGeometry(R-.11,26)),waterMat,0,waterY,0,-Math.PI/2,0,0,false,false);
        addMesh(THREE,root,bevel(THREE,tr,1.20,.085,.46,.022,q),stone,0,.39,-.28,0,0,0,false,sh);
        // A small built-in step on the entrance side, inside the footprint.
        addMesh(THREE,root,bevel(THREE,tr,.55,.19,.22,.025,q),dark,0,.115,d/2-.17,0,0,0,sh,sh);
        interactions=[{id:'soak',approach:{x:0,z:d/2+.48},pose:{x:0,y:.43,z:-.22,facing:0},entryLift:.78,durationMs:0,loop:true}];
      }
      const ripples=new THREE.Group(),rings=[];ripples.visible=false;root.add(ripples);
      for(let i=0;i<3;i++){
        const rm=tr.m(new THREE.MeshBasicMaterial({color:0xe0f7ec,transparent:true,opacity:.35,depthWrite:false,side:THREE.DoubleSide}));
        rings.push(addMesh(THREE,ripples,tr.g(new THREE.RingGeometry(.14,.156,18)),rm,0,waterY+.008+i*.002,0,-Math.PI/2,0,0,false,false));
      }
      const bubbles=new THREE.Group();bubbles.visible=false;root.add(bubbles);
      if(!pool){const bm=tr.m(new THREE.MeshBasicMaterial({color:0xf1f8e8,transparent:true,opacity:.65,depthWrite:false}));for(let i=0;i<7;i++)addMesh(THREE,bubbles,tr.g(new THREE.SphereGeometry(.030,5,3)),bm,Math.cos(i*2.39)*.61,waterY,Math.sin(i*2.39)*.61,0,0,0,false,false)}
      let time=0;
      stateFn=(st,dt)=>{
        const active=!!(st&&st.id===(pool?'swim':'soak')&&['enter','loop'].includes(st.phase)),still=!!(quality&&quality.reducedMotion);
        ripples.visible=active;bubbles.visible=active&&!pool;
        if(!active){time=0;return}
        time+=still?0:(dt||0);
        for(let i=0;i<rings.length;i++){const f=(time*.73+i/3)%1;const m=rings[i];m.position.x=st.motionX||0;m.position.z=pool?(st.motionZ||0):-.15;m.scale.setScalar(1.2+f*2.5);m.material.opacity=.40*(1-f)}
        bubbles.children.forEach((m,i)=>{const f=(time*.9+i*.137)%1;m.position.y=waterY+.03+f*.12;m.scale.setScalar(.65+f*.65)});
      };
    } else if(typeId==='home-flowers'){
      const soil=mkMat(THREE,tr,0x67472e,.96),stemMat=mkMat(THREE,tr,0x437a3d,.85),petalA=mkMat(THREE,tr,0xe8b649,.88,0,{side:THREE.DoubleSide}),petalB=mkMat(THREE,tr,0xcd8055,.85,0,{side:THREE.DoubleSide}),center=mkMat(THREE,tr,0x80512e,.82);
      // Low loose-soil patch, not a raised planter: the whole legal footprint rests within the shared bed.
      addMesh(THREE,root,tr.g(new THREE.PlaneGeometry(w*.92,d*.92)),soil,0,.006,0,-Math.PI/2,0,0,false,sh);
      const plants=new THREE.Group();root.add(plants);
      const coords=[[-.19,-.19,.35],[.20,-.16,.30],[-.19,.17,.27],[.17,.17,.38]];
      for(let i=0;i<coords.length;i++){
        const [ux,uz,h]=coords[i], x=ux*w/.74,z=uz*d/.74, stem=tr.g(new THREE.CylinderGeometry(.015,.020,h,5));
        addMesh(THREE,plants,stem,stemMat,x,h/2+.006,z,0,0,0,sh,sh);
        for(const sign of [-1,1]){
          const g=tr.g(new THREE.SphereGeometry(.075,6,3));g.scale(1,.18,.5);
          addMesh(THREE,plants,g,stemMat,x+sign*.06,h*.52+.006,z,0,sign*.55,sign*.42,false,false);
        }
        const vs=[0,.018,0],inds=[];
        for(let k=0;k<12;k++){const a=k*Math.PI/6,r=k%2?.063:.132;vs.push(Math.cos(a)*r,0,Math.sin(a)*r);inds.push(0,k+1,(k+1)%12+1)}
        const g=tr.g(new THREE.BufferGeometry());g.setAttribute('position',new THREE.Float32BufferAttribute(vs,3));g.setIndex(inds);g.computeVertexNormals();
        addMesh(THREE,plants,g,i%2?petalA:petalB,x,h+.006,z,.30+(i%2)*.20,0,.10,false,false);
        const bud=addMesh(THREE,plants,tr.g(new THREE.SphereGeometry(.036,6,4)),center,x,h+.029,z,0,0,0,false,false);bud.scale.y=.70;
      }
      const drops=new THREE.Group(),droplet=mkMat(THREE,tr,0x62c7df,.40,0,{transparent:true,opacity:.8});root.add(drops);drops.visible=false;
      for(let i=0;i<4;i++)addMesh(THREE,drops,tr.g(new THREE.SphereGeometry(.029,6,3)),droplet,0,.68-i*.09,d*.45-i*.10,0,0,0,false,false);
      let tt=0;
      stateFn=(st,dt)=>{const on=st&&st.id==='water'&&['enter','loop'].includes(st.phase);drops.visible=!!on;if(!on){tt=0;plants.rotation.z=0;return}
        const still=quality&&quality.reducedMotion;tt+=still?0:(dt||0);for(let i=0;i<drops.children.length;i++){const f=(tt*1.5+i*.25)%1;drops.children[i].position.set(-.08+i*.06,.72-f*.58,d*.48-f*.55);drops.children[i].scale.setScalar(.85+f*.28)}
        plants.rotation.z=still?0:Math.sin(tt*3)*.025;
      };
      interactions=[{id:'water',approach:{x:0,z:d/2+.48},pose:{x:0,y:0,z:d/2+.43,facing:Math.PI},durationMs:3200,loop:false}];
      batchStatic(THREE,tr,plants,false);
    } else if(typeId==='home-sphynx'){
      // An optional companion with a cosy home base. All motion fits the reserved footprint.
      const skin=mkMat(THREE,tr,0xc69d8d,.76),inner=mkMat(THREE,tr,0xa36d63,.85),eye=mkMat(THREE,tr,0x8eb9a0,.42),pupil=mkMat(THREE,tr,0x304043,.56),nose=mkMat(THREE,tr,0x854f51,.72),bed=mkMat(THREE,tr,0x678f88,.92,0,{map:mkTex(THREE,tr,'fabric',64,64,2,2)});
      addMesh(THREE,root,bevel(THREE,tr,.98,.075,.78,.12,q),mWal,0,.0375,-.04,0,0,0,sh,sh);
      addMesh(THREE,root,upholstery(THREE,tr,.92,.12,.72,q),bed,0,.12,-.04,0,0,0,sh,sh);
      addMesh(THREE,root,tr.g(new THREE.CylinderGeometry(.115,.085,.055,8)),mWal,.43,.06,.31,0,0,0,false,false);
      const cat=new THREE.Group(),head=new THREE.Group(),tail=new THREE.Group(),legs=[];cat.name="SphynxCompanion";head.name="SphynxHead";tail.name="SphynxTail";root.add(cat);cat.add(head,tail);head.position.set(0,.38,.22);tail.position.set(0,.29,-.23);
      const ell=(g,mat,r,x,y,z,sx,sy,sz,rx=0,ry=0,rz=0)=>{const m=addMesh(THREE,g,tr.g(new THREE.SphereGeometry(r,r>=.12?9:6,r>=.12?6:4)),mat,x,y,z,rx,ry,rz,false,false);m.scale.set(sx,sy,sz);return m};
      ell(cat,skin,.22,0,.25,-.035,.61,.61,1.24);ell(cat,skin,.125,0,.31,.16,.72,1.0,.78);ell(head,skin,.151,0,.07,.01,.88,1.04,.83);
      for(const side of [-1,1]){
        const e=addMesh(THREE,head,tr.g(new THREE.ConeGeometry(.071,.22,5)),skin,side*.105,.185,-.008,0,0,-side*.33,false,false);e.scale.z=.65;
        const ie=addMesh(THREE,head,tr.g(new THREE.ConeGeometry(.050,.14,5)),inner,side*.11,.186,.025,0,0,-side*.33,false,false);ie.scale.z=.52;
        ell(head,eye,.035,side*.057,.091,.111,1,.68,.38);ell(head,pupil,.017,side*.057,.091,.123,.46,1,.4);
        ell(head,skin,.05,side*.034,.025,.117,1,.66,.63);
      }
      ell(head,nose,.025,0,.043,.145,1,.78,.48);ell(head,inner,.03,0,.008,.118,1,.38,.45);
      for(const side of [-1,1])for(const zz of [-.18,.13]){const leg=new THREE.Group();leg.position.set(side*.101,.22,zz);cat.add(leg);ell(leg,skin,.045,0,-.085,0,.83,2.0,.82);ell(leg,skin,.043,0,-.177,.014,.89,.5,1.22);legs.push(leg)}
      const curve=new THREE.CatmullRomCurve3([new THREE.Vector3(0,0,0),new THREE.Vector3(0,.07,-.16),new THREE.Vector3(.05,.23,-.21),new THREE.Vector3(.095,.29,-.14)]);
      addMesh(THREE,tail,tr.g(new THREE.TubeGeometry(curve,7,.025,5,false)),skin,0,0,0,0,0,0,false,false);
      batchStatic(THREE,tr,cat,true);cat.position.set(0,.14,-.08);
      let time=0,petting=false,travel={x:0,z:-.08,y:.14,heading:0,pose:'nap'};
      const applyCat=(active,dt)=>{const still=!!quality?.reducedMotion;if(dt&&!still)time+=dt;const t=still?0:time;
        if(travel&&!active){cat.position.set(travel.x,travel.y,travel.z);cat.rotation.y=travel.heading;cat.scale.y=travel.pose==='nap'?.73:travel.pose==='potty'?.84:1;head.rotation.x=travel.pose==='food'?-.53:travel.pose==='potty'?-.13:travel.pose==='observe'?-.08:Math.sin(t*1.3)*.05;tail.rotation.y=Math.sin(t*1.8)*.30;legs.forEach((l,i)=>{l.rotation.x=travel.pose==='walk'?Math.sin(t*7.4+(i%2)*Math.PI)*.33:0});return}
        cat.scale.y=1;cat.position.set(active?0:Math.sin(t*.65)*.12,.14,active?.13:-.08+Math.cos(t*.65)*.06);
        cat.rotation.y=active?0:Math.sin(t*.65)*.48;head.rotation.x=active?-.12+Math.sin(t*3.4)*.12:Math.sin(t*1.3)*.07;tail.rotation.y=Math.sin(t*(active?3.1:1.8))*.38;
        legs.forEach((l,i)=>{l.rotation.x=active?0:Math.sin(t*5.2+(i%2)*Math.PI)*.17});
      };
      applyCat(false,0);
      stateFn=(st,dt)=>{petting=!!(st&&st.id==='pet'&&['enter','loop'].includes(st.phase));if(petting)travel=null;else if(st?.phase==='idle')travel={x:0,z:-.08,y:.14,heading:0,pose:'nap'};applyCat(petting,dt||0)};
      root.userData.homePetTravel=(point,dt)=>{travel=point;applyCat(petting,dt||0)};
      ambientFn=dt=>{if(!petting&&!quality?.reducedMotion)applyCat(false,dt)};
      interactions=[{id:'pet',approach:{x:0,z:d/2+.475},pose:{x:0,y:0,z:d/2+.475,facing:Math.PI},durationMs:0,loop:true}];
    } else if(typeId==='home-kitchen'){
      const sage=mkMat(THREE,tr,0x58877c,.74),edge=mkMat(THREE,tr,0x39665e,.78),counter=mkMat(THREE,tr,0xd9c6a8,.55,0,{map:mkTex(THREE,tr,'plaster',128,64,2,1)}),steel=mkMat(THREE,tr,0x9daeb0,.31,.45),iron=mkMat(THREE,tr,0x34383a,.57),food=mkMat(THREE,tr,0xe8ad54,.79),green=mkMat(THREE,tr,0x7da359,.85),red=mkMat(THREE,tr,0xc96a47,.77);
      addMesh(THREE,root,bevel(THREE,tr,w-.03,.80,d-.04,.018,q),sage,0,.41,0,0,0,0,sh,sh);
      addMesh(THREE,root,bevel(THREE,tr,w,.11,d,.016,q),counter,0,.865,0,0,0,0,sh,sh);
      addMesh(THREE,root,tr.g(new THREE.BoxGeometry(w,.22,.06)),counter,0,1.01,-d/2+.03,0,0,0,sh,sh);
      for(let i=0;i<3;i++){const x=(i-1)*(w-.06)/3;addMesh(THREE,root,bevel(THREE,tr,(w-.20)/3,.68,.025,.012,q),edge,x,.42,d/2-.009,0,0,0,false,false);addMesh(THREE,root,tr.g(new THREE.BoxGeometry(.13,.025,.038)),mBrass,x,.65,d/2+.01,0,0,0,false,false)}
      // Flat inset hob (not a real fire), pan and a tiny sink with faucet.
      addMesh(THREE,root,bevel(THREE,tr,.85,.025,.58,.01,q),iron,-.42,.936,0,0,0,0,false,false);
      for(const x of [-.64,-.22])addMesh(THREE,root,tr.g(new THREE.TorusGeometry(.13,.014,4,12)),steel,x,.954,0,-Math.PI/2,0,0,false,false);
      addMesh(THREE,root,bevel(THREE,tr,.55,.035,.5,.015,q),steel,.61,.927,0,0,0,0,false,false);addMesh(THREE,root,tr.g(new THREE.BoxGeometry(.43,.018,.38)),edge,.61,.948,0,0,0,0,false,false);
      const tapCurve=new THREE.CatmullRomCurve3([new THREE.Vector3(0,0,0),new THREE.Vector3(0,.18,0),new THREE.Vector3(0,.21,.08),new THREE.Vector3(0,.16,.15)]);addMesh(THREE,root,tr.g(new THREE.TubeGeometry(tapCurve,8,.018,6,false)),steel,.61,.94,-.23,0,0,0,false,false);
      const pan=new THREE.Group();pan.name="CookingPan";pan.position.set(-.22,.97,0);root.add(pan);
      addMesh(THREE,pan,tr.g(new THREE.CylinderGeometry(.20,.17,.07,14)),iron,0,.035,0,0,0,0,false,false);addMesh(THREE,pan,tr.g(new THREE.CircleGeometry(.17,14)),food,0,.073,0,-Math.PI/2,0,0,false,false);
      addMesh(THREE,pan,tr.g(new THREE.BoxGeometry(.04,.035,.23)),iron,0,.049,.28,0,0,0,false,false);
      for(let i=0;i<6;i++){const a=i*2.399;addMesh(THREE,pan,tr.g(new THREE.BoxGeometry(.039,.025,.044)),i%2?green:red,Math.cos(a)*.105,.085,Math.sin(a)*.105,0,a,0,false,false)}
      const steam=new THREE.Group();steam.name="CookingSteam";steam.visible=false;root.add(steam);const mist=tr.m(new THREE.MeshBasicMaterial({color:0xe7dfc9,transparent:true,opacity:.4,depthWrite:false}));for(let i=0;i<4;i++)addMesh(THREE,steam,tr.g(new THREE.SphereGeometry(.053,6,4)),mist,-.22+(i%2)*.07,1.17+i*.115,-.04,0,0,0,false,false);
      let time=0;stateFn=(st,dt)=>{const active=!!(st&&st.id==='cook'&&['enter','loop'].includes(st.phase)),still=!!quality?.reducedMotion;if(active&&dt&&!still)time+=dt;steam.visible=active;pan.rotation.x=active&&!still?Math.sin(time*4.2)*.075:0;pan.rotation.z=active&&!still?Math.sin(time*4.2)*.058:0;steam.children.forEach((m,i)=>{m.position.y=1.12+i*.09+(still?0:(time*.18+i*.07)%.24);m.position.x=-.22+Math.sin(i*2.4+time)*.07})};
      batchStatic(THREE,tr,pan,false);
      interactions=[{id:'cook',approach:{x:-.22,z:d/2+.505},pose:{x:-.22,y:0,z:d/2+.505,facing:Math.PI},durationMs:0,loop:true}];
    } else if (typeId === 'home-plant') {
      for (let i = 0; i < 3; i++) { const a = (i * Math.PI * 2) / 3; addMesh(THREE, root, tr.g(new THREE.BoxGeometry(0.03, 0.28, 0.03)), mWal, Math.cos(a) * 0.16, 0.14, Math.sin(a) * 0.16, 0, -a, 0, sh, sh); }
      addMesh(THREE, root, tr.g(new THREE.LatheGeometry([new THREE.Vector2(0, 0), new THREE.Vector2(0.14, 0), new THREE.Vector2(0.21, 0.2), new THREE.Vector2(0.18, 0.36), new THREE.Vector2(0.2, 0.38)], 12)), mTerr, 0, 0.16, 0, 0, 0, 0, sh, sh);
      addMesh(THREE, root, tr.g(new THREE.CylinderGeometry(0.165, 0.16, 0.03, 10)), mkMat(THREE, tr, PAL.soil, 0.95), 0, 0.51, 0, 0, 0, 0, false, sh);
      const fol = new THREE.Group(); fol.position.y = 0.52; root.add(fol);
      const leaf = tr.g(new THREE.SphereGeometry(0.1, 6, 3)); leaf.scale(0.55, 0.14, 2.2);
      const mlA = mkMat(THREE, tr, PAL.leafA, 0.72), mlB = mkMat(THREE, tr, PAL.leafB, 0.68);
      for (let i = 0; i < 9; i++) {
        const a = (i / 9) * Math.PI * 2, h = 0.16 + (i % 3) * 0.14, tilt = 0.35 + (i % 3) * 0.25;
        const stem = new THREE.Group(); stem.rotation.set(0, a, 0);
        addMesh(THREE, stem, tr.g(new THREE.CylinderGeometry(0.008, 0.011, h, 5)), mlA, 0, h / 2, 0.06, 0.25, 0, 0, sh, false);
        addMesh(THREE, stem, leaf, i % 2 ? mlA : mlB, 0, h + 0.03, 0.19, tilt, 0, 0, sh, false); fol.add(stem);
      }
      // Bake the nine fixed stem rotations before batching. The canopy still sways as one.
      for(const stem of [...fol.children]){
        for(const mesh of [...stem.children])fol.attach(mesh);
        fol.remove(stem);
      }
      batchStatic(THREE,tr,fol);
      let pT = 0; stateFn = (_, dt) => { if (dt) { pT += dt; fol.rotation.z = Math.sin(pT * 1.1) * 0.03; } };
    } else if (typeId === 'home-lamp') {
      addMesh(THREE, root, tr.g(new THREE.CylinderGeometry(0.16, 0.18, 0.06, 12)), mkMat(THREE, tr, PAL.stone, 0.45), 0, 0.03, 0, 0, 0, 0, sh, sh);
      addMesh(THREE, root, tr.g(new THREE.CylinderGeometry(0.015, 0.02, 1.38, 8)), mBrass, 0, 0.75, 0, 0, 0, 0, sh, sh);
      const mShade = mkMat(THREE, tr, PAL.shade, 0.78, 0, { emissive: 0xffc66e, emissiveIntensity: 0.85, side: THREE.DoubleSide });
      const mBulb = mkMat(THREE, tr, 0xfff5dc, 0.2, 0, { emissive: 0xffd585, emissiveIntensity: 2.0 });
      addMesh(THREE, root, tr.g(new THREE.CylinderGeometry(0.13, 0.21, 0.34, 14, 1, true)), mShade, 0, 1.54, 0, 0, 0, 0, false, false);
      addMesh(THREE, root, tr.g(new THREE.SphereGeometry(0.045, 8, 6)), mBulb, 0, 1.48, 0, 0, 0, 0, false, false);
      const pt = new THREE.PointLight(0xffcb80, 1.5, 4.5, 2); pt.position.set(0, 1.48, 0); root.add(pt);
      let on = true, lastTogglePhase = '';
      const apply = () => { mShade.emissiveIntensity = on ? 0.85 : 0.02; mBulb.emissiveIntensity = on ? 2.0 : 0.0; pt.intensity = on ? 1.5 : 0; };
      stateFn = st => {
        if (st === undefined || st === null) return;
        if(typeof st==='object' && st.id==='toggle'){
          if(st.phase==='enter' && lastTogglePhase!=='enter')on=!on;
          lastTogglePhase=st.phase||'';apply();return;
        }
        if(typeof st==='boolean')on=st;else if(typeof st==='object' && 'on' in st)on=!!st.on;else if(typeof st==='string' && /^(on|off)$/i.test(st))on=st.toLowerCase()==='on';
        apply();
      };
      interactions = [{ id: 'toggle', approach: { x: 0, z: d / 2 + 0.48 }, pose: { x: 0, y: 0, z: d / 2 + 0.42, facing: Math.PI }, durationMs: 650, loop: false }];
    } else if (typeId === 'home-shelf') {
      const H = 1.82;
      addMesh(THREE, root, bevel(THREE, tr, w, 0.04, d, 0.01, q), mWal, 0, H - 0.02, 0, 0, 0, 0, sh, sh);
      addMesh(THREE, root, tr.g(new THREE.BoxGeometry(w - 0.06, H - 0.06, 0.02)), mkMat(THREE, tr, PAL.plasterStub, 0.9), 0, H / 2, -d / 2 + 0.02, 0, 0, 0, false, sh);
      [-1, 1].forEach(s => addMesh(THREE, root, tr.g(new THREE.BoxGeometry(0.045, H, d)), mWal, s * (w / 2 - 0.025), H / 2, 0, 0, 0, 0, sh, sh));
      const bCols = [mTerr, mInd, mSage, mOchre, mCream], books = [];
      for (let row = 0; row < 4; row++) {
        const sy = 0.14 + row * 0.42;
        addMesh(THREE, root, tr.g(new THREE.BoxGeometry(w - 0.05, 0.032, d - 0.02)), mWal, 0, sy, 0, 0, 0, 0, sh, sh);
        if (row < 3) for (let b = 0; b < 6; b++) {
          const bh = 0.2 + ((row + b) % 3) * 0.035, bx = -w * 0.36 + b * 0.11 + (row === 1 ? 0.14 : 0);
          books.push(addMesh(THREE, root, tr.g(new THREE.BoxGeometry(0.045, bh, 0.18)), bCols[(row * 2 + b) % 5], bx, sy + 0.016 + bh / 2, 0.02, 0, 0, b === 5 ? 0.14 : 0, sh, false));
        }
        if (row === 1 || row === 3) addMesh(THREE, root, tr.g(new THREE.CylinderGeometry(0.045, 0.06, 0.16, 10)), mBrass, w * 0.28, sy + 0.095, 0.02, 0, 0, 0, sh, false);
      }
      if(books[2])books[2].userData.noBatch=true; stateFn = st => { const a = !!(st && (st === true || st === 'read' || st.active || st.state === 'read' || (st.id==='read' && (st.phase==='enter'||st.phase==='loop')))); if (books[2]) books[2].position.z = a ? 0.11 : 0.02; };
      interactions = [{ id: 'read', approach: { x: 0, z: d / 2 + 0.52 }, pose: { x: 0, y: 0, z: d / 2 + 0.46, facing: Math.PI }, durationMs: 5000, loop: true }];
    } else if (typeId === 'home-rug') {
      const tex = mkTex(THREE, tr, 'rug', 512, 256);
      addMesh(THREE, root, tr.g(new THREE.BoxGeometry(w, 0.014, d)), mkMat(THREE, tr, tex?0xffffff:PAL.terracotta, 0.96, 0, { map: tex }), 0, 0.007, 0, 0, 0, 0, false, sh);
      if (!tex) { addMesh(THREE, root, tr.g(new THREE.BoxGeometry(w * 0.84, 0.004, d * 0.78)), mInd, 0, 0.015, 0, 0, 0, 0, false, false); addMesh(THREE, root, tr.g(new THREE.BoxGeometry(w * 0.3, 0.004, d * 0.42)), mOchre, 0, 0.017, 0, 0, 0, 0, false, false); }
      [-1, 1].forEach(s => { for (let i = -4; i <= 4; i++) addMesh(THREE, root, tr.g(new THREE.BoxGeometry(0.08, 0.006, 0.02)), mLin, s * (w / 2 + 0.035), 0.004, (i / 4.5) * (d / 2), 0, 0, 0, false, false); });
    } else if (itemSpec?.studio) {
      stateFn=studioPiece(THREE,tr,root,typeId);
      if(itemSpec.actions.includes('toggle'))interactions=[{id:'toggle',approach:{x:0,z:d/2+.48},pose:{x:0,y:0,z:d/2+.42,facing:Math.PI},durationMs:650,loop:false}];
    } else if (itemSpec?.style) {
      // New curated objects. All artwork is original, deterministic procedural geometry.
      // Keep each within its declared floor footprint; share materials and batch static meshes.
      const T=THREE, mat=(c,r=.75,me=0,extra={})=>mkMat(T,tr,c,r,me,extra),
        box=(m,x,y,z,a,b,c,rx=0,ry=0,rz=0)=>addMesh(T,root,tr.g(new T.BoxGeometry(a,b,c)),m,x,y,z,rx,ry,rz,sh,sh),
        cyl=(m,x,y,z,a,b,h,n=8,rx=0,ry=0,rz=0)=>addMesh(T,root,tr.g(new T.CylinderGeometry(a,b,h,n)),m,x,y,z,rx,ry,rz,sh,sh),
        ell=(m,x,y,z,a,b,c)=>{const max=Math.max(a,b,c),g=tr.g(max<.075?new T.OctahedronGeometry(1):new T.SphereGeometry(1,max<.20?6:8,max<.20?3:5));g.scale(a,b,c);return addMesh(T,root,g,m,x,y,z,0,0,0,sh,sh)},
        lathe=(m,pts,x=0,y=0,z=0,n=10)=>addMesh(T,root,tr.g(new T.LatheGeometry(pts.map(a=>new T.Vector2(...a)),n)),m,x,y,z,0,0,0,sh,sh),
        fabric=(c)=>mat(c,.9,0,{map:mkTex(T,tr,'fabric',64,64,2,2)}),
        dark=mat(0x273f45,.55), light=mat(0xf2e8d1), oak=mat(0xb08450,.72), red=mat(0xa2533d),
        jade=mat(0x267e74), leaf=mat(0x58863e), green=mat(0x85a45d), brass=mBrass;
      const seat=()=>[{id:'sit',approach:{x:0,z:d/2+.5},pose:{x:0,y:SEAT_Y,z:.06,facing:0},durationMs:0,loop:true}];
      const switchLight=(shade,x,y,z)=>{
        const glow=mat(0xffe3a0,.55,0,{emissive:0xffc96d,emissiveIntensity:.75});
        ell(glow,x,y,z,.095,.095,.095);let on=true,last='';
        stateFn=st=>{if(typeof st==='object'&&st?.id==='toggle'){if(st.phase==='enter'&&last!=='enter')on=!on;last=st.phase||''}else if(typeof st==='boolean')on=st;else if(st==='on'||st==='off')on=st==='on';else if(st&&typeof st==='object'&&'on'in st)on=!!st.on;glow.emissiveIntensity=on?.75:0;shade.emissiveIntensity=on?.35:0};
        interactions=[{id:'toggle',approach:{x:0,z:d/2+.48},pose:{x:0,y:0,z:d/2+.42,facing:Math.PI},durationMs:650,loop:false}];
      };
      if(typeId==='home-desk-modern'){
        box(light,0,.77,0,w,.08,d);
        for(const x of [-w*.42,w*.42]){box(dark,x,.37,0,.045,.73,.045);box(dark,x,.045,0,.05,.05,d*.85)}
        box(oak,w*.24,.56,0,w*.39,.33,d*.83);box(light,w*.24,.58,d*.42,w*.35,.09,.014);box(brass,w*.24,.58,d*.44,.1,.018,.025);
        box(dark,-.2,.83,-.035,.42,.025,.26);box(dark,-.2,1.02,-.17,.44,.28,.035);box(mat(0x8fcac4),-.2,1.02,-.147,.386,.23,.006);
        box(jade,.37,.84,.12,.19,.035,.22);box(light,.37,.86,.12,.16,.008,.19);
      }else if(typeId==='home-arc-modern'){
        cyl(dark,0,.04,-.23,.24,.26,.08,8);
        // Bent cantilever is three joined structural pieces, low triangle count.
        box(dark,0,.70,-.23,.045,1.32,.045);
        box(dark,0,1.43,-.13,.045,.33,.045,-.68);
        box(dark,0,1.56,.06,.045,.39,.045,-1.30);
        const shade=mat(0xc6ded7,.8,0,{emissive:0xe1f8d0,emissiveIntensity:.35,side:T.DoubleSide});
        cyl(shade,0,1.34,.22,.10,.22,.26,10);switchLight(shade,0,1.21,.22);
      }else if(typeId==='home-console-vintage'){
        for(const x of [-w*.36,w*.36])for(const z of [-d*.34,d*.34])cyl(oak,x,.16,z,.038,.025,.32,6,0,0,x>0?-.14:.14);
        box(mWal,0,.58,0,w,.55,d);box(oak,0,.58,d/2-.016,w*.90,.47,.04);
        box(dark,-.19,.60,d/2+.007,.40,.31,.012);
        for(let i=0;i<5;i++)box(brass,-.19,.49+i*.053,d/2+.016,.36,.012,.01);
        box(light,.23,.68,d/2+.012,.23,.10,.015);box(jade,.24,.68,d/2+.023,.12,.02,.01);
        for(const x of [.17,.29])cyl(brass,x,.47,d/2+.025,.05,.05,.028,8,Math.PI/2);
        box(mWal,0,.87,0,w*.98,.047,d*.98);
      }else if(typeId==='home-chaise-vintage'){
        const velvet=fabric(0x984b61), piping=fabric(0xc88a8b);
        for(const x of [-w*.4,w*.4])for(const z of [-d*.34,d*.34])cyl(mWal,x,.15,z,.044,.026,.30,6,0,0,x>0?-.12:.12);
        box(mWal,0,.32,0,w,.08,d);addMesh(T,root,upholstery(T,tr,w-.06,.13,d-.06,q),velvet,0,.375,0,0,0,0,sh,sh);
        ell(velvet,-w*.38,.53,0,.15,.24,d*.46);
        box(velvet,0,.60,-d*.40,w*.83,.38,.12);for(let i=0;i<4;i++)ell(piping,-w*.31+i*w*.205,.62,-d*.30,.025,.025,.019);
        ell(piping,-w*.25,.57,-d*.15,.17,.17,.09);
        interactions=seat();
      }else if(typeId==='home-lantern-egypt'){
        const honey=mat(0xd99a42,.65,0,{emissive:0xffae48,emissiveIntensity:.35});
        cyl(brass,0,.055,0,.18,.21,.11,6);cyl(brass,0,.61,0,.075,.19,.17,6);
        cyl(honey,0,.35,0,.168,.168,.42,6);
        for(let i=0;i<6;i++){const a=i*Math.PI/3;box(brass,Math.cos(a)*.17,.34,Math.sin(a)*.17,.022,.49,.022)}
        cyl(brass,0,.74,0,.04,.065,.11,6);switchLight(honey,0,.35,0);
      }else if(typeId==='home-inlay-egypt'){
        cyl(mWal,0,.08,0,.30,.36,.16,8);
        cyl(oak,0,.23,0,.22,.27,.34,8);cyl(mWal,0,.44,0,.41,.40,.085,8);
        cyl(light,0,.487,0,.352,.352,.009,8);
        for(let i=0;i<8;i++){const a=i*Math.PI/4;box(i%2?jade:brass,Math.cos(a)*.20,.497,Math.sin(a)*.20,.085,.008,.23,0,-a+Math.PI/2,0)}
        cyl(jade,0,.50,0,.09,.09,.012,8);
      }else if(typeId==='home-vase-egypt'){
        const blue=mat(0x276caa,.3,.15),cream=mat(0xe4d8ae,.55);
        lathe(blue,[[0,0],[.13,0],[.22,.12],[.24,.36],[.17,.60],[.105,.72],[.14,.75],[.105,.78]],0,0,0,12);
        cyl(cream,0,.15,0,.225,.215,.035,12);cyl(cream,0,.53,0,.184,.197,.033,12);
        for(let i=0;i<6;i++){const a=i*Math.PI/3;const x=Math.cos(a)*.246,z=Math.sin(a)*.246;box(cream,x,.35,z,.085,.085,.015,0,Math.PI/2-a,Math.PI/4)}
      }else if(typeId==='home-beanbag-cozy'){
        const blush=fabric(0xe99b83),cream=fabric(0xefdabe);
        ell(blush,0,.25,.045,.46,.25,.42);ell(blush,0,.43,-.22,.36,.36,.22);ell(cream,.16,.47,-.22,.15,.14,.13);
        interactions=seat();
      }else if(typeId==='home-bear-cozy'){
        const teddy=fabric(0xc99859),snout=fabric(0xf4dfb9);
        ell(teddy,0,.24,0,.25,.28,.23);ell(teddy,0,.60,0,.24,.23,.20);
        for(const x of [-.17,.17]){ell(teddy,x,.77,-.01,.10,.10,.07);ell(snout,x,.78,.044,.055,.055,.03);ell(teddy,x*1.42,.25,.015,.10,.17,.12);ell(teddy,x,.10,.20,.13,.10,.14);ell(dark,x*.52,.64,.177,.026,.032,.022)}
        ell(snout,0,.54,.18,.115,.084,.06);ell(dark,0,.57,.232,.039,.025,.02);
        box(jade,0,.35,.21,.23,.12,.045,-.25);
      }else if(typeId==='home-cabinet-cozy'){
        box(oak,0,.32,0,w,.54,d);box(light,0,.34,d/2-.02,w*.92,.48,.025);
        box(jade,-.23,.35,d/2,.43,.40,.015);box(red,.23,.35,d/2,.43,.40,.015);
        for(const x of [-.23,.23])ell(brass,x,.36,d/2+.013,.04,.04,.015);
        box(oak,0,.61,0,w,.05,d);
        box(jade,-.25,.72,.03,.17,.17,.17);box(red,-.08,.69,.04,.15,.12,.15);ell(brass,.20,.74,.02,.12,.11,.10);
        cyl(light,.34,.73,-.06,.08,.10,.18,6);
      }else if(typeId==='home-herbs-outdoor'){
        for(const x of [-.35,.35])for(const z of [-.18,.18])box(mWal,x,.17,z,.045,.34,.045);
        box(red,0,.36,0,w,.30,d);box(oak,0,.52,0,w,.045,d);
        box(mat(0x59402d),0,.55,0,w*.88,.016,d*.80);
        const blades=[mat(0x58863e,.8,0,{side:T.DoubleSide}),mat(0x85a45d,.8,0,{side:T.DoubleSide})];
        for(let i=0;i<3;i++){const x=(i-1)*.27;for(let j=0;j<4;j++){
          const a=j*Math.PI/2+i*.35,L=.15+(j%2)*.055,H=.14+(j%2)*.055,cos=Math.cos(a),sin=Math.sin(a);
          const bend=(r,side,y)=>[x+r*cos-side*sin,y,r*sin+side*cos];
          const verts=[...bend(.005,0,.55),...bend(L*.55,.047,.55+H*.75),...bend(L,0,.55+H),...bend(L*.55,-.047,.55+H*.75),...bend(L*.60,0,.55+H*.58)];
          const g=tr.g(new T.BufferGeometry());g.setAttribute('position',new T.Float32BufferAttribute(verts,3));g.setIndex([0,1,4,1,2,4,2,3,4,3,0,4]);g.setAttribute('uv',new T.Float32BufferAttribute([.5,0,1,.55,.5,1,0,.55,.5,.60],2));g.computeVertexNormals();
          addMesh(T,root,g,blades[(i+j)%2],0,0,0,0,0,0,sh,sh);
        }}
      }else if(typeId==='home-bistro-outdoor'){
        for(const x of [-.21,.21])for(const z of [-.21,.21])cyl(dark,x,.20,z,.026,.023,.4,6,0,0,x>0?-.10:.10);
        cyl(oak,0,.41,0,.285,.285,.06,10);
        for(let i=-2;i<=2;i++)box(jade,i*.08,.448,0,.052,.015,.36);
        interactions=seat();
      }else throw new Error('Missing home artwork for '+typeId);
    } else {
      addMesh(THREE, root, bevel(THREE, tr, w, 0.5, d, 0.02, q), mWal, 0, 0.25, 0, 0, 0, 0, sh, sh);
    }
    batchStatic(THREE,tr,root,false);
    return { root, interactions, setState: stateFn, ...(ambientFn?{ambient:ambientFn}:{}), dispose: () => tr.dispose(root) };
  }
  function createAvatar(THREE, look, quality) {
    const q = (typeof quality === 'string' ? quality : quality && quality.level) || 'medium', sh = q !== 'low' && !(quality && quality.shadows === false), tr = makeTracker(), root = new THREE.Group();
    const mSkin=mkMat(THREE,tr,0xc8926d,.65),mSkinInner=mkMat(THREE,tr,0xa37452,.77);
    const hairMap=mkTex(THREE,tr,'hair',128,128,2,1),clothMap=mkTex(THREE,tr,'fabric',96,96,1,1);
    const mHair=mkMat(THREE,tr,0x261a14,.63,0,{map:hairMap}),mShirt=mkMat(THREE,tr,0x2f5f73,.86,0,{map:clothMap});
    const mPants=mkMat(THREE,tr,0x49576a,.91,0,{map:clothMap}),mShoe=mkMat(THREE,tr,0x30414b,.61),mEye=mkMat(THREE,tr,0x1a1512,.4);
    const skinPalette=[0xb87e4e,0xd49d6d,0x8a5739,0xe1bd95],hairPalette=[0x3d2b22,0x5a3c26,0x23252a,0x8b5930];
    let hairStyle=0,hairQuiff=null,hairCurls=null,faceTexture=null,faceCtx=null,faceKey='';
    let chosenLook={},appearanceRefs=null,overrideOutfit=null;
    if(typeof document!=='undefined'){
      const c=document.createElement('canvas');c.width=512;c.height=256;faceCtx=c.getContext('2d',{willReadFrequently:true});
      if(faceCtx){faceTexture=tr.t(new THREE.CanvasTexture(c));if(THREE.SRGBColorSpace)faceTexture.colorSpace=THREE.SRGBColorSpace;faceTexture.anisotropy=2;}
    }
    const mFace=faceTexture?mkMat(THREE,tr,0xffffff,.69,0,{map:faceTexture}):mSkin;
    const paintFace=()=>{
      if(!faceCtx)return;
      const skin='#'+mSkin.color.getHexString(),hair='#'+mHair.color.getHexString(),key=skin+hair;if(faceKey===key)return;
      const x=faceCtx,W=x.canvas.width,H=x.canvas.height,cx=W*.25,eyeY=H*.485,lipY=H*.63;
      x.save();x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.globalCompositeOperation='source-over';x.lineCap='round';x.lineJoin='round';x.lineWidth=1;x.fillStyle=skin;x.fillRect(0,0,W,H);
      // +Z is the front of Three's sphere (U=.25). Facial details follow
      // the curved surface rather than projecting as little spheres/blocks.
      const blush=(px,py,r,inner)=>{const g=x.createRadialGradient(px,py,0,px,py,r);g.addColorStop(0,inner);g.addColorStop(1,'rgba(255,170,130,0)');x.fillStyle=g;x.fillRect(px-r,py-r,2*r,2*r)};
      blush(cx-30,H*.535,21,'rgba(230,137,104,.15)');blush(cx+30,H*.535,21,'rgba(230,137,104,.15)');
      for(const side of [-1,1]){
        const px=cx+side*W*.056,ew=W*.040,eh=H*.032;
        x.save();x.beginPath();x.moveTo(px-ew,eyeY);x.bezierCurveTo(px-ew*.66,eyeY-eh*1.38,px+ew*.62,eyeY-eh*1.38,px+ew,eyeY);x.bezierCurveTo(px+ew*.54,eyeY+eh,px-ew*.53,eyeY+eh,px-ew,eyeY);x.closePath();
        x.fillStyle='#fbf0db';x.fill();x.clip();
        const irisX=px+side*.5;const iris=x.createRadialGradient(irisX+1,eyeY+3,1,irisX,eyeY,9.8);iris.addColorStop(0,'#8b5d36');iris.addColorStop(.55,'#5d3b2b');iris.addColorStop(1,'#241913');
        x.fillStyle=iris;x.beginPath();x.ellipse(irisX,eyeY,9.1,10.0,0,0,Math.PI*2);x.fill();x.fillStyle='#201b18';x.beginPath();x.ellipse(irisX,eyeY,5.0,6.1,0,0,Math.PI*2);x.fill();x.fillStyle='#fff9e9';x.beginPath();x.ellipse(irisX-3.2,eyeY-4,2.45,2.6,0,0,Math.PI*2);x.fill();x.restore();
        x.lineCap='round';x.lineWidth=1.9;x.strokeStyle='#413027';x.beginPath();x.moveTo(px-ew,eyeY);x.bezierCurveTo(px-ew*.66,eyeY-eh*1.38,px+ew*.62,eyeY-eh*1.38,px+ew,eyeY);x.stroke();
        x.lineWidth=3.9;x.strokeStyle=hair;x.beginPath();x.moveTo(px-ew*.80,eyeY-13);x.quadraticCurveTo(px,eyeY-19,px+ew*.79,eyeY-13.6);x.stroke();
      }
      x.strokeStyle='rgba(105,61,42,.36)';x.lineWidth=1.7;x.lineCap='round';x.beginPath();x.moveTo(cx-4,H*.555);x.quadraticCurveTo(cx,H*.566,cx+4,H*.555);x.stroke();
      x.strokeStyle='#80503f';x.lineWidth=3.4;x.beginPath();x.moveTo(cx-13,lipY-2.2);x.quadraticCurveTo(cx,lipY+5,cx+13,lipY-2.2);x.stroke();x.strokeStyle='rgba(255,205,170,.48)';x.lineWidth=1.2;x.beginPath();x.moveTo(cx-4,lipY+3.5);x.quadraticCurveTo(cx,lipY+4.2,cx+4,lipY+3.5);x.stroke();
      x.restore();faceKey=key;faceTexture.needsUpdate=true;
    };
    const applyOutfit=()=>{
      if(!appearanceRefs)return;const id=overrideOutfit??(Number.isInteger(chosenLook.outfit)?chosenLook.outfit:0);
      const shirt=[0x318a91,0xc15f57,0x466f99,0xdeb65a];
      const palettes=[null,[0x198c57,0x162c48,0xf7e8bb,0xe6d8a8],[0x9b7750,0x52683f,0x524235,0xdfbe87],[0x324eaa,0x26346e,0xe4ad38,0xe4ad38],[0x20b8c9,0x336497,0x237b88,0xeaf7db],[0x9b72c9,0x63598e,0xbba6e5,0xffdba2]];
      const p=palettes[id]||[shirt[chosenLook.shirt]??chosenLook.shirt??shirt[0],0x49576a,0x30414b,0xe9d3a8];
      mShirt.color.set(p[0]);mPants.color.set(p[1]);mShoe.color.set(p[2]);appearanceRefs.collar.color.set(p[3]);
      mShirt.map=appearanceRefs.fabrics[id]||clothMap;mPants.map=id===5?(appearanceRefs.fabrics[5]||clothMap):clothMap;mShirt.needsUpdate=true;mPants.needsUpdate=true;
      for(const arm of appearanceRefs.arms)for(const mesh of arm.sleeves)mesh.material=id===5||id===3?mShirt:mSkin;
      appearanceRefs.patch.visible=id!==4&&id!==5;appearanceRefs.patch.material.map=id===3?appearanceRefs.heroMap:appearanceRefs.patchMap;appearanceRefs.patch.material.needsUpdate=true;
      root.userData.homeOutfit=id;
    };
    const setLook = l => {
      if (!l) {paintFace();return;}
      chosenLook={...l};
      const color = (v,palette) => Number.isInteger(v) && v >= 0 && v < palette.length ? palette[v] : v;
      if (l.skin !== undefined){mSkin.color.set(color(l.skin,skinPalette));mSkinInner.color.copy(mSkin.color).multiplyScalar(.68);}
      if (l.hair !== undefined) {
        mHair.color.set(color(l.hair,hairPalette));
        if(Number.isInteger(l.hair)&&l.hair>=0&&l.hair<4)hairStyle=l.hair;
        if(hairQuiff){hairQuiff.visible=hairStyle===0||hairStyle===2;hairQuiff.rotation.z=hairStyle===2?.27:0;}
        if(hairCurls)hairCurls.visible=hairStyle===1;
      }
      if (l.shirt !== undefined) mShirt.color.set(color(l.shirt,[0x318a91,0xc15f57,0x466f99,0xdeb65a]));
      paintFace();applyOutfit();
    };
    setLook(look);
    const body = new THREE.Group(), hips = new THREE.Group(), torso = new THREE.Group(), head = new THREE.Group();body.name="HomeAvatarBody";hips.name="HomeAvatarHips";torso.name="HomeAvatarTorso";head.name="HomeAvatarHead";
    const footShadow=new THREE.Group();root.add(footShadow);addShadow(THREE,tr,footShadow,.8,.65,.8);
    const mSole=mkMat(THREE,tr,0xe8e0ca,.9),mWhite=mkMat(THREE,tr,0xfff5e5,.48);
    const collarMat=mkMat(THREE,tr,0xe9d3a8,.91,0,{map:clothMap});
    hips.position.y = 0.6688; torso.position.y = 0.08; head.position.y=.37;torso.scale.set(1.14,.96,1.08);head.scale.set(2.05,1.86,1.74);
    body.add(hips); hips.add(torso); torso.add(head); root.add(body);
    const waist=addMesh(THREE,hips,tr.g(new THREE.SphereGeometry(.14,14,9)),mPants,0,.025,0,0,0,0,sh,sh);waist.scale.set(1,.57,.77);
    addMesh(THREE, torso, tr.g(new THREE.LatheGeometry([new THREE.Vector2(.11,0),new THREE.Vector2(.137,.02),new THREE.Vector2(.145,.13),new THREE.Vector2(.17,.30),new THREE.Vector2(.125,.37),new THREE.Vector2(.064,.39),new THREE.Vector2(0,.39)],16)).scale(1,1,.62), mShirt,0,0,0,0,0,0,sh,sh);
    addMesh(THREE,torso,tr.g(new THREE.TorusGeometry(.068,.012,5,14)),collarMat,0,.369,.016,Math.PI/2,0,0,false,false);
    // A tiny original Nile-inspired woven sun-and-river patch on the shirt.
    // It is a clothing detail, not a tradeable reward or external artwork.
    let patchMap=clothMap;if(typeof document!=='undefined'){const c=document.createElement('canvas');c.width=48;c.height=56;const x=c.getContext('2d');if(x){
      x.fillStyle='#e3d3ac';x.fillRect(0,0,48,56);x.strokeStyle='#b7955d';x.lineWidth=3;x.strokeRect(2,2,44,52);
      x.fillStyle='#b86e3e';x.beginPath();x.arc(24,19,8,0,Math.PI*2);x.fill();x.strokeStyle='#3b6870';x.lineWidth=4;x.beginPath();x.moveTo(6,35);x.quadraticCurveTo(15,29,24,35);x.quadraticCurveTo(33,41,42,35);x.stroke();x.beginPath();x.moveTo(6,44);x.quadraticCurveTo(15,38,24,44);x.quadraticCurveTo(33,50,42,44);x.stroke();patchMap=tr.t(new THREE.CanvasTexture(c));if(THREE.SRGBColorSpace)patchMap.colorSpace=THREE.SRGBColorSpace;
    }}
    const pocketMat=mkMat(THREE,tr,0xffffff,.94,0,{map:patchMap});
    const patch=addMesh(THREE,torso,tr.g(new THREE.BoxGeometry(.057,.064,.009)),pocketMat,-.070,.24,.097,0,-.18,0,false,false);
    let heroMap=patchMap;if(typeof document!=='undefined'){const c=document.createElement('canvas');c.width=48;c.height=56;const x=c.getContext('2d');if(x){x.fillStyle='#24428c';x.fillRect(0,0,48,56);x.fillStyle='#ffd24b';x.beginPath();x.moveTo(28,3);x.lineTo(10,31);x.lineTo(22,31);x.lineTo(16,53);x.lineTo(40,22);x.lineTo(26,22);x.closePath();x.fill();heroMap=tr.t(new THREE.CanvasTexture(c));if(THREE.SRGBColorSpace)heroMap.colorSpace=THREE.SRGBColorSpace;}}
    addMesh(THREE, head, tr.g(new THREE.CylinderGeometry(0.052, 0.06, 0.1, 8)), mSkin, 0, 0.03, 0, 0, 0, 0, sh, sh);
    const skullGeo=tr.g(new THREE.SphereGeometry(.118,18,12));
    for(let i=0,p=skullGeo.attributes.position;i<p.count;i++){const xx=p.getX(i),yy=p.getY(i),zz=p.getZ(i),jaw=Math.max(0,-yy/.118);p.setXYZ(i,xx*(1-.15*jaw),yy,zz+(zz>0?.003*jaw:0))}skullGeo.attributes.position.needsUpdate=true;skullGeo.computeVertexNormals();
    const skull=addMesh(THREE,head,skullGeo,mFace,0,.16,0,0,0,0,sh,sh);skull.name='HomeAvatarFace';skull.scale.set(1.0,1.05,.98);
    const capGeo=tr.g(new THREE.SphereGeometry(.125,16,8,0,Math.PI*2,0,Math.PI*.44));
    for(let i=0,p=capGeo.attributes.position;i<p.count;i++){const xx=p.getX(i),yy=p.getY(i),zz=p.getZ(i),rim=clamp((.076-yy)/.06,0,1);p.setXYZ(i,xx,yy+rim*(zz>.04?.011:-.008*Math.abs(xx)/.125),zz)}capGeo.attributes.position.needsUpdate=true;capGeo.computeVertexNormals();
    const cap=addMesh(THREE,head,capGeo,mHair,0,.16,-.008,0,0,0,sh,false);cap.name='HomeAvatarHairCap';cap.scale.set(.98,1.08,1.0);
    const backHair=addMesh(THREE,head,tr.g(new THREE.SphereGeometry(.114,10,6)),mHair,0,.157,-.045,0,0,0,sh,false);backHair.scale.set(.96,.88,.73);
    for(const side of [-1,1]){
      const ear=addMesh(THREE,head,tr.g(new THREE.SphereGeometry(.030,8,5)),mSkin,side*.120,.151,-.003,0,0,0,sh,false);ear.scale.set(.56,1,.68);
      const earInset=addMesh(THREE,head,tr.g(new THREE.SphereGeometry(.017,6,4)),mSkinInner,side*.130,.151,.007,0,0,0,false,false);earInset.scale.set(.37,.82,.45);
    }
    const quiffGeo=tr.g(new THREE.SphereGeometry(.094,14,8));for(let i=0,p=quiffGeo.attributes.position;i<p.count;i++){const xx=p.getX(i),yy=p.getY(i),zz=p.getZ(i),top=clamp(yy/.094,0,1);p.setXYZ(i,xx+.009*top,yy+.008*top*Math.sin(xx/.094*5.0+zz/.094*2.0),zz+.004*top*Math.cos(xx/.094*6.0))}quiffGeo.attributes.position.needsUpdate=true;quiffGeo.computeVertexNormals();
    hairQuiff=addMesh(THREE,head,quiffGeo,mHair,-.015,.257,.033,-.18,0,-.20,false,false);hairQuiff.name='HomeAvatarQuiff';hairQuiff.scale.set(1.15,.66,.84);
    hairCurls=new THREE.Group();hairCurls.name='HomeAvatarCurls';head.add(hairCurls);for(let i=0;i<5;i++){const curl=addMesh(THREE,hairCurls,tr.g(new THREE.SphereGeometry(.038,7,5)),mHair,-.076+i*.038,.257+(i%2)*.014,.068,0,0,(i-2)*.13,false,false);curl.scale.set(1+(i%2)*.05,1+(i%3)*.10,.85+(i%2)*.09);}
    batchStatic(THREE,tr,hairCurls,false);setLook(look);
    const nose=addMesh(THREE,head,tr.g(new THREE.SphereGeometry(.015,8,6)),mSkin,0,.145,.115,0,0,0,false,false);nose.scale.set(.76,1.10,.80);
    if(!faceTexture){
      [-1,1].forEach(s=>{const eye=addMesh(THREE,head,tr.g(new THREE.SphereGeometry(.017,9,6)),mWhite,s*.042,.172,.103,0,0,0,false,false);eye.scale.set(1,.78,.37);
       const iris=addMesh(THREE,head,tr.g(new THREE.SphereGeometry(.010,9,6)),mEye,s*.042,.172,.109,0,0,0,false,false);iris.scale.set(.82,1,.42);
       addMesh(THREE,head,tr.g(new THREE.SphereGeometry(.003,6,4)),mWhite,s*.042-.003,.176,.113,0,0,0,false,false);});
      for(const s of [-1,1])addMesh(THREE,head,tr.g(new THREE.BoxGeometry(.027,.006,.009)),mHair,s*.045,.197,.112,0,0,s*.08,false,false);
      const smileMat=mkMat(THREE,tr,0x7b4432,.7);addMesh(THREE,head,tr.g(new THREE.BoxGeometry(.036,.006,.007)),smileMat,0,.112,.115,0,0,0,false,false);
    }
    const mkLeg = side => {
      const th = new THREE.Group(), kn = new THREE.Group();
      th.name=(side<0?"HomeAvatarLeft":"HomeAvatarRight")+"Thigh";kn.name=(side<0?"HomeAvatarLeft":"HomeAvatarRight")+"Shin";th.position.set(side * 0.092, 0, 0);th.scale.set(1.06,.76,1); kn.position.y = -0.38; hips.add(th); th.add(kn);
      addMesh(THREE, th, tr.g(new THREE.CylinderGeometry(.089,.071,.38,12)), mPants, 0, -0.19, 0, 0, 0, 0, sh, sh);
      addMesh(THREE, kn, tr.g(new THREE.CylinderGeometry(.068,.049,.41,12)), mPants, 0, -0.205, 0, 0, 0, 0, sh, sh);
      const sneaker=addMesh(THREE,kn,tr.g(new THREE.SphereGeometry(.085,12,8)),mShoe,0,-.447,.045,0,0,0,sh,sh);sneaker.scale.set(.72,.49,1.25);
      for(const z of [.055,.078])addMesh(THREE,kn,tr.g(new THREE.BoxGeometry(.057,.010,.010)),mSole,0,-.407,z,0,0,0,false,false);
      const sole=addMesh(THREE,kn,bevel(THREE,tr,.115,.025,.213,.008,q),mSole,0,-.496,.044,0,0,0,sh,sh);sole.name=(side<0?"HomeAvatarLeft":"HomeAvatarRight")+"Sole";
      return { th, kn };
    };
    const mkArm = side => {
      const ar = new THREE.Group(), fo = new THREE.Group();
      ar.name=(side<0?"HomeAvatarLeft":"HomeAvatarRight")+"UpperArm";fo.name=(side<0?"HomeAvatarLeft":"HomeAvatarRight")+"Forearm";ar.position.set(side*.159,.323,0);ar.scale.y=.92; fo.position.y = -0.25; torso.add(ar); ar.add(fo);
      const shoulder=addMesh(THREE,ar,tr.g(new THREE.SphereGeometry(.056,12,8)),mShirt,0,-.017,0,0,0,0,sh,sh);shoulder.scale.set(.98,1.2,1);
      addMesh(THREE,ar,tr.g(new THREE.CylinderGeometry(.054,.048,.158,12)),mShirt,0,-.090,0,0,0,0,sh,sh);
      addMesh(THREE,ar,tr.g(new THREE.CylinderGeometry(.049,.047,.014,10)),collarMat,0,-.161,0,0,0,0,false,false);
      const lower=addMesh(THREE,ar,tr.g(new THREE.CylinderGeometry(.045,.041,.091,10)),mSkin,0,-.204,0,0,0,0,sh,sh);
      const fore=addMesh(THREE, fo, tr.g(new THREE.CylinderGeometry(0.047, 0.038, 0.23, 12)), mSkin, 0, -0.115, 0, 0, 0, 0, sh, sh);
      const hand=addMesh(THREE,fo,tr.g(new THREE.SphereGeometry(.041,10,7)),mSkin,0,-.24,.007,0,0,0,false,false);hand.name=(side<0?"HomeAvatarLeft":"HomeAvatarRight")+"Hand";hand.scale.set(.80,1.12,.78);
      return { ar, fo, sleeves:[lower,fore] };
    };
    const L = mkLeg(-1), R = mkLeg(1), aL = mkArm(-1), aR = mkArm(1);
    // Small original grayscale fabric maps tint with the selected garment palette.
    // Distinct uniforms, rashguard and sleepwear without an extra mesh/draw call.
    const fabrics=[];
    if(typeof document!=='undefined')for(let id=1;id<=5;id++){
      const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');if(!x)continue;
      x.fillStyle='#fff';x.fillRect(0,0,64,64);x.fillStyle=id===5?'#b4b4b4':'#cfcfcf';
      if(id===1){x.fillRect(0,0,7,64);x.fillRect(57,0,7,64);x.fillRect(0,8,64,4)}
      else if(id===2){x.fillRect(14,0,4,64);x.fillRect(47,0,4,64);x.strokeStyle='#b0b0b0';x.strokeRect(20,26,24,24)}
      else if(id===3){x.beginPath();x.moveTo(0,40);x.lineTo(32,56);x.lineTo(64,40);x.lineTo(64,51);x.lineTo(32,64);x.lineTo(0,51);x.fill()}
      else if(id===4){for(let i=0;i<64;i+=16)x.fillRect(i,0,4,64);x.fillRect(0,5,64,8)}
      else for(let i=0;i<64;i+=16)x.fillRect(i,0,6,64);
      const tex=tr.t(new THREE.CanvasTexture(c));if(THREE.SRGBColorSpace)tex.colorSpace=THREE.SRGBColorSpace;fabrics[id]=tex;
    }
    appearanceRefs={arms:[aL,aR],collar:collarMat,patch,patchMap,heroMap,fabrics};applyOutfit();
    const cup = addMesh(THREE, aR.fo, tr.g(new THREE.CylinderGeometry(0.025, 0.02, 0.055, 8)), mkMat(THREE, tr, PAL.tea, 0.2), 0, -0.25, 0.04, 1.4, 0, 0, false, false);
    const book = new THREE.Group(); book.position.set(-0.08, -0.23, 0.1);
    addMesh(THREE, book, tr.g(new THREE.BoxGeometry(0.18, 0.024, 0.22)), mkMat(THREE, tr, PAL.terracotta, 0.8), 0, 0, 0, 0.35, 0, 0, sh, false);
    addMesh(THREE, book, tr.g(new THREE.BoxGeometry(0.16, 0.016, 0.2)), mkMat(THREE, tr, PAL.cream, 0.9), 0, 0.012, 0, 0.35, 0, 0, false, false);
    aR.fo.add(book);cup.visible=false;book.visible=false;
    const can=new THREE.Group();can.position.set(0,-.245,.085);aR.fo.add(can);can.visible=false;
    const canMat=mkMat(THREE,tr,0x569297,.65),canDark=mkMat(THREE,tr,0x355d60,.65);
    addMesh(THREE,can,tr.g(new THREE.CylinderGeometry(.052,.065,.09,10)),canMat,0,.025,0,.25,0,0,false,false);
    addMesh(THREE,can,tr.g(new THREE.TorusGeometry(.043,.007,6,10,Math.PI*1.65)),canDark,0,.068,-.028,0,Math.PI/2,0,false,false);
    addMesh(THREE,can,tr.g(new THREE.CylinderGeometry(.012,.017,.12,7)),canMat,0,.047,.084,Math.PI*.36,0,0,false,false);

    let prevKey = '', pTime = 0;
    const damp = (obj, prop, target, a) => { obj[prop] = mix(obj[prop], target, a); };
    function animate(st, dt) {
      const s = st || {}, pose = s.pose || 'idle', phase = s.phase || 'loop', spd = s.speed === undefined ? 1 : s.speed, t = s.time || 0;
      const desired=pose==='swim'||pose==='soak'?4:pose==='rest'?5:null;
      if(overrideOutfit!==desired){overrideOutfit=desired;applyOutfit()}
      const key = pose + '|' + phase;
      if (key !== prevKey) { prevKey = key; pTime = 0; }
      pTime += Math.max(0, dt || 0);
      const inWater=pose==='swim'||pose==='soak';
      const pw=phase==='enter'?(dt>0?Math.min(1,pTime/.35):(inWater?0:.72)):phase==='exit'?(dt>0?Math.max(0,1-pTime/.35):(inWater?1:.28)):1;
      const a = dt > 0 ? Math.min(1, dt * 12) : 1;
      const br = Math.sin(t * 2.1) * 0.014, wp = t * (4.2 + spd * 2.8), sw = clamp(spd, 0.35, 1.8) * 0.45;
      let by = 0, bz = 0, brx = 0, trx = br, trY = 0, hrx = 0;
      let ltx = 0, lkx = 0, rtx = 0, rkx = 0, lax = 0, lfx = -0.1, rax = 0, rfx = -0.1,laz=0,raz=0;
      if (pose === 'walk') {
        by = Math.abs(Math.sin(wp)) * 0.032; ltx = Math.sin(wp) * sw; rtx = -ltx;
        lkx = Math.max(0, -Math.cos(wp)) * 0.55; rkx = Math.max(0, Math.cos(wp)) * 0.55;
        lax = -ltx * 0.8; rax = ltx * 0.8; lfx = -0.35; rfx = -0.35;laz=-.025;raz=.025; trY = Math.sin(wp) * 0.08;
      } else if(pose==='sit'){
        // Hip remains on the exact seat pose. Slight torso lean, bent elbows
        // and inward shoulders let both hands rest on the thighs, not hover.
        by=-.5938*pw;trx=.045*pw;hrx=-.035*pw;
        ltx=-1.55*pw;rtx=-1.57*pw;lkx=1.57*pw;rkx=1.60*pw;
        lax=-.045*pw;rax=-.060*pw;lfx=-1.05*pw;rfx=-1.03*pw;laz=.14*pw;raz=-.14*pw;
      } else if (pose==='swing'||pose==='soak') {
        by = -0.5988 * pw; trx = -0.08 * pw;
        ltx = -1.55 * pw; rtx = -1.55 * pw; lkx = 1.55 * pw; rkx = 1.55 * pw;
        lax = -0.5 * pw; rax = -0.5 * pw; lfx = -0.8 * pw; rfx = -0.8 * pw;
      }else if(pose==='swim'){
        const stroke=(quality&&quality.reducedMotion)?0:Math.sin(t*4.8);
        by=-.10*pw;bz=-.78*pw;brx=1.39*pw;hrx=-.48*pw;
        ltx=.19*stroke*pw;rtx=-ltx;lkx=(.20+Math.max(0,stroke)*.34)*pw;rkx=(.20+Math.max(0,-stroke)*.34)*pw;
        lax=(-.85+stroke*.57)*pw;rax=(-.85-stroke*.57)*pw;lfx=-.73*pw;rfx=-.73*pw;
      } else if (pose === 'rest') {
        by = 0.125 * pw; bz = 0.78 * pw; brx = (-Math.PI / 2) * pw;
        lax = -0.25 * pw; rax = -0.15 * pw; lfx = -0.3 * pw; rfx = -0.5 * pw; trx = br * 0.6;
      } else if (pose === 'read') {
        hrx = 0.32 * pw; lax = -0.75 * pw; rax = -0.75 * pw; lfx = -1.05 * pw; rfx = -1.05 * pw;
      } else if (pose === 'tea') {
        const sip = (Math.sin(t * 1.4) * 0.5 + 0.5) * pw;
        trx = 0.06 * pw; rax = -(0.65 + sip * 0.45) * pw; rfx = -(1.1 + sip * 0.65) * pw; lax = -0.25 * pw; lfx = -0.5 * pw;
      }else if(pose==='cook'){
        const stir=(quality&&quality.reducedMotion)?0:Math.sin(t*4.2);trx=.17*pw;hrx=.25*pw;rax=(-.74+stir*.15)*pw;rfx=-.86*pw;lax=-.53*pw;lfx=-.92*pw;
      }else if(pose==='pet'){
        const p=(quality&&quality.reducedMotion)?0:Math.sin(t*3.4);by=-.46*pw;trx=.47*pw;hrx=.22*pw;ltx=-.91*pw;rtx=-.91*pw;lkx=1.58*pw;rkx=1.58*pw;rax=(-.72+p*.18)*pw;rfx=-.34*pw;lax=-.35*pw;lfx=-.78*pw;
      }else if(pose==='water'){
        trx=.13*pw;rax=-.82*pw;rfx=-.65*pw;lax=-.30*pw;lfx=-.35*pw;
        can.rotation.x=-.45+((quality&&quality.reducedMotion)?0:Math.sin(t*2.0)*.08);
      } else if (pose === 'interact') {
        trx = 0.1 * pw; rax = -1.2 * pw; rfx = -0.35 * pw;
      } else { lax=-.045+br*2;rax=.045-br*2;lfx=-.20;rfx=-.14;laz=-.035;raz=.035;trx=.025+br;hrx=-.035; }
      cup.visible=pose==='tea';book.visible=pose==='read';can.visible=pose==='water';footShadow.visible=pose!=='sit'&&pose!=='rest'&&pose!=='swing'&&pose!=='swim'&&pose!=='soak';
      damp(body.position, 'y', by, a); damp(body.position, 'z', bz, a); damp(body.rotation, 'x', brx, a);
      damp(torso.rotation, 'x', trx, a); damp(torso.rotation, 'y', trY, a); damp(head.rotation, 'x', hrx, a);
      damp(L.th.rotation, 'x', ltx, a); damp(L.kn.rotation, 'x', lkx, a); damp(R.th.rotation, 'x', rtx, a); damp(R.kn.rotation, 'x', rkx, a);
      damp(aL.ar.rotation, 'x', lax, a); damp(aL.ar.rotation,'z',laz,a); damp(aL.fo.rotation, 'x', lfx, a); damp(aR.ar.rotation, 'x', rax, a); damp(aR.ar.rotation,'z',raz,a); damp(aR.fo.rotation, 'x', rfx, a);
    }
    return { root, setLook, animate, dispose: () => tr.dispose(root) };
  }
  global.NileHomeArt = { createWorld, createItem, createAvatar };
})(typeof window !== 'undefined' ? window : globalThis);
