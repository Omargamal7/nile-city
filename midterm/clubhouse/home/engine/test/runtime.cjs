const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const FakeThree = require('./fake-three.js');
const StubArt = require('./stub-art.js');
const { makeMockHost } = require('./mock-host.js');

function makeRuntime(initialState, available = {}, art = StubArt) {
  let now = 0, nextId = 1;
  const callbacks = new Map();
  const listeners = new Map();
  const winListeners = new Map();
  const win = {
    devicePixelRatio: 2,
    matchMedia: () => ({ matches: false }),
    requestAnimationFrame(fn) { const id = nextId++; callbacks.set(id, fn); return id; },
    cancelAnimationFrame(id) { callbacks.delete(id); },
    addEventListener(type, fn) { if (!winListeners.has(type)) winListeners.set(type, new Set()); winListeners.get(type).add(fn); },
    removeEventListener(type, fn) { winListeners.get(type)?.delete(fn); },
    step(ms = 16) {
      now += ms;
      const batch = [...callbacks.entries()]; callbacks.clear();
      for (const [, fn] of batch) fn(now);
    },
    stepFrames(count, ms = 16) { for (let i = 0; i < count; i++) this.step(ms); },
    pendingFrames() { return callbacks.size; },
    fire(type) { for (const fn of [...(winListeners.get(type) || [])]) fn({ type }); }
  };
  class ResizeObserver {
    constructor(callback) { this.callback = callback; this.disconnected = false; }
    observe() { this.observed = true; }
    disconnect() { this.disconnected = true; }
  }
  win.ResizeObserver = ResizeObserver;
  const doc = {
    hidden: false,
    defaultView: win,
    addEventListener(type, fn) { if (!listeners.has(type)) listeners.set(type, new Set()); listeners.get(type).add(fn); },
    removeEventListener(type, fn) { listeners.get(type)?.delete(fn); },
    fire(type) { for (const fn of [...(listeners.get(type) || [])]) fn({ type }); }
  };
  const canvasListeners = new Map();
  const canvas = {
    ownerDocument: doc,
    clientWidth: 800, clientHeight: 600,
    getBoundingClientRect() { return { left: 0, top: 0, width: 800, height: 600 }; },
    getContext() { return null; },
    addEventListener(type, fn) { if (!canvasListeners.has(type)) canvasListeners.set(type, new Set()); canvasListeners.get(type).add(fn); },
    removeEventListener(type, fn) { canvasListeners.get(type)?.delete(fn); },
    listenerCount() { return [...canvasListeners.values()].reduce((n, set) => n + set.size, 0); }
  };
  const windowObject = win;
  const context = { window: windowObject, document: doc, console, setTimeout, clearTimeout, Map, Set, Math, Number, Object, Array, JSON, Promise, Date, Error, TypeError };
  vm.createContext(context);
  const root = path.resolve(__dirname, '..');
  vm.runInContext(fs.readFileSync(path.join(root, 'core.js'), 'utf8'), context, { filename: 'core.js' });
  vm.runInContext(fs.readFileSync(path.join(root, 'index.js'), 'utf8'), context, { filename: 'index.js' });
  const host = makeMockHost(initialState, available);
  const events = [];
  const controller = context.window.NileHomeEngine.mount({
    THREE: FakeThree, canvas, layout: require('./fixtures.cjs').layout,
    catalog: require('./fixtures.cjs').catalog, art, host, quality: { level: 'balanced' },
    emit(event) { events.push(event); }
  });
  return { controller, host, events, win, doc, canvas, FakeThree, context };
}
module.exports = { makeRuntime };