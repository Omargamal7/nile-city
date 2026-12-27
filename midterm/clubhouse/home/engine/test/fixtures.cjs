const layout = {
  zones: [
    { id: 'living', xMin: -6, xMax: 0, zMin: -4, zMax: 3.5 },
    { id: 'bedroom', xMin: 0, xMax: 6, zMin: -4, zMax: 3.5 },
    { id: 'veranda', xMin: -6, xMax: 6, zMin: 3.5, zMax: 5.5 }
  ],
  obstacles: [
    { x: 0, z: -2.375, w: 0.18, d: 3.25, r: 0 },
    { x: 0, z: 2.175, w: 0.18, d: 2.65, r: 0 }
  ],
  spawn: { x: -2, z: 1.75 },
  walls: [
    { a: { x: -6, z: -4 }, b: { x: 6, z: -4 }, height: 2.75, openings: [{ offset: 2, width: 1.8, bottom: 1.05, height: 1.35 }, { offset: 8.1, width: 1.8, bottom: 1.05, height: 1.35 }] },
    { a: { x: -6, z: -4 }, b: { x: -6, z: 3.5 }, height: 2.75, openings: [{ offset: 2.6, width: 1.8, bottom: 1.05, height: 1.35 }] },
    { a: { x: 6, z: -4 }, b: { x: 6, z: 3.5 }, height: 2.75, openings: [{ offset: 2.6, width: 1.8, bottom: 1.05, height: 1.35 }] },
    { a: { x: 0, z: -4 }, b: { x: 0, z: 3.5 }, height: 2.75, openings: [{ offset: 3.25, width: 1.6, bottom: 0, height: 2.15 }] }
  ],
  starterItems: [
    { typeId: 'home-sofa', x: -4, z: -3, r: 0 },
    { typeId: 'home-bed', x: 3.9, z: -1.9, r: 0 },
    { typeId: 'home-table', x: -4, z: -1.6, r: 0 },
    { typeId: 'home-bench', x: 2.9, z: 4.6, r: 2 },
    { typeId: 'home-plant', x: -5.35, z: 4.6, r: 0 },
    { typeId: 'home-rug', x: -4, z: -1.4, r: 0 }
  ]
};
const item = (id, label, category, price, rarity, w, d, solid, allowedZones, actions) => ({ id, label, category, price, rarity, footprint: { w, d }, solid, allowedZones, actions });
const all = ['living', 'bedroom', 'veranda'];
const catalog = {
  'home-sofa': item('home-sofa', 'Velvet sofa', 'Living', 70, 'everyday', 2, .9, true, ['living'], ['sit']),
  'home-bed': item('home-bed', 'Cozy bed', 'Bedroom', 65, 'everyday', 1.7, 2.1, true, ['bedroom'], ['rest']),
  'home-table': item('home-table', 'Tea table', 'Living', 30, 'everyday', 1.1, .65, true, ['living', 'veranda'], ['tea']),
  'home-chair': item('home-chair', 'Armchair', 'Living', 35, 'everyday', .85, .85, true, all, ['sit']),
  'home-bench': item('home-bench', 'Garden bench', 'Garden', 35, 'everyday', 1.6, .65, true, ['veranda'], ['sit']),
  'home-plant': item('home-plant', 'Potted palm', 'Decor', 20, 'everyday', .65, .65, true, all, []),
  'home-lamp': item('home-lamp', 'Brass lamp', 'Decor', 25, 'everyday', .45, .45, true, all, ['toggle']),
  'home-shelf': item('home-shelf', 'Bookshelf', 'Living', 45, 'everyday', 1.2, .45, true, ['living', 'bedroom'], ['read']),
  'home-rug': item('home-rug', 'Woven carpet', 'Decor', 20, 'everyday', 2.1, 1.5, false, all, [])
};
function starterState() {
  return {
    v: 1,
    items: [
      { instanceId: 'h1', typeId: 'home-sofa', x: -4, z: -3, r: 0 },
      { instanceId: 'h2', typeId: 'home-bed', x: 3.9, z: -1.9, r: 0 },
      { instanceId: 'h3', typeId: 'home-table', x: -4, z: -1.6, r: 0 },
      { instanceId: 'h4', typeId: 'home-bench', x: 2.9, z: 4.6, r: 2 },
      { instanceId: 'h5', typeId: 'home-plant', x: -5.35, z: 4.6, r: 0 },
      { instanceId: 'h6', typeId: 'home-rug', x: -4, z: -1.4, r: 0 }
    ],
    avatar: { x: -2, z: 1.75, heading: 0, look: { skin: 0, hair: 0, shirt: 0 } },
    serial: 6
  };
}
function actionState() {
  return {
    v: 1,
    items: [{ instanceId: 'h1', typeId: 'home-sofa', x: -3, z: 0, r: 0 }],
    avatar: { x: -3, z: 1.5, heading: Math.PI, look: { skin: 0, hair: 0, shirt: 0 } },
    serial: 1
  };
}
module.exports = { layout, catalog, starterState, actionState };