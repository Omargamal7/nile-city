// Cloud account & progress sync frontend for Nile City.
// Only canonical https://nilecity.pages.dev authenticates. GitHub Pages, file://, and localhost stay guest/local.
// Uses the exact Study Hub PBKDF2-SHA256 600,000-iteration derivation from Begoodboy; raw passwords never leave memory.
// Session tokens live strictly in sessionStorage, never in localStorage, Cache API, URLs, backups, logs, or iframes.
;(() => {
 'use strict'

 const CANONICAL_ORIGIN = 'https://nilecity.pages.dev'
 const API_BASES = Object.freeze({
  5: 'https://g5a.pages.dev/api/family/nile/',
  6: 'https://g6f.pages.dev/api/family/nile/'
 })
 const SESSION_KEY = 'nileAccount.v1.session'
 const CACHE_PREFIX = 'nileAccount.v1.cache.'
 const LOCK_PREFIX = 'nileAccount.v1.lock.'
 const MAX_DATA_BYTES = 512 * 1024
 const MAX_BODY_BYTES = 516 * 1024
 const MAX_EVENTS_BATCH = 20
 const MAX_EVENTS_QUEUE = 100
 const MAX_SENT_EVENT_IDS = 200
 const MAX_AUTO_RETRIES = 2
 const LEASE_MS = 15000
 const PBKDF2_ITERS = 600000
 const enc = new TextEncoder()

 const clone = x => x === undefined ? undefined : JSON.parse(JSON.stringify(x))
 const nowSec = () => Math.floor(Date.now() / 1000)
 const utf8Bytes = s => enc.encode(s).byteLength
 const isObj = x => !!x && typeof x === 'object' && !Array.isArray(x)
 const hexToBytes = h => new Uint8Array(h.match(/../g).map(x => parseInt(x, 16)))
 const bytesToHex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('')
 const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]))
 const hasFullCore = () => typeof users !== 'undefined' && typeof verified === 'function' && typeof blank === 'function'
 const isLite = () => typeof saveLite === 'function' ? saveLite() : (typeof pilotSmall !== 'undefined' && !!pilotSmall)
 const authAllowed = () => location.origin === CANONICAL_ORIGIN
 const apiBase = g => API_BASES[g] || null
 const badKey = k => ['__proto__', 'constructor', 'prototype'].includes(k)
 const makeId = () => {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') return crypto.randomUUID()
  const b = new Uint8Array(16)
  crypto.getRandomValues(b)
  b[6] = (b[6] & 0x0f) | 0x40
  b[8] = (b[8] & 0x3f) | 0x80
  const h = bytesToHex(b)
  return `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20)}`
 }
 const tabId = makeId()

 const safeGet = (store, k) => { try { return store.getItem(k) } catch { return null } }
 const safeSet = (store, k, v) => { try { store.setItem(k, v); return true } catch { return false } }
 const safeDel = (store, k) => { try { store.removeItem(k); return true } catch { return false } }
 const parseJson = (s, fb = null) => { if (typeof s !== 'string' || !s) return fb; try { return JSON.parse(s) } catch { return fb } }

 const validToken = t => typeof t === 'string' && /^[a-f0-9]{64}$/.test(t)
 const validId = id => typeof id === 'string' && /^[A-Za-z0-9_-]{2,64}$/.test(id) && !badKey(id)
 const validMutationId = id => typeof id === 'string' && /^[A-Za-z0-9_-]{8,96}$/.test(id)
 const validGrade = g => g === 5 || g === 6
 const validProfile = (p, expectGrade) => isObj(p)
  && validId(p.id)
  && validGrade(p.grade)
  && (expectGrade === undefined || p.grade === expectGrade)
  && (p.role === 'child' || p.role === 'friend')
  && typeof p.name === 'string'
  && p.name.trim().length >= 1
  && p.name.length <= 80

 // Exact Study Hub username/password validation matching Begoodboy.
 function normalizeName(name) {
  return typeof name === 'string' ? name.normalize('NFKC').trim().replace(/\s+/g, ' ').toLocaleLowerCase('en-US') : ''
 }
 function validateUsername(name) {
  const n = normalizeName(name)
  if (n.length < 2 || n.length > 40 || !/^\p{L}[\p{L}\p{N}\p{M} '\-]*$/u.test(n)) {
   throw Error('Enter a name of 2–40 letters or numbers.')
  }
  return String(name).trim()
 }
 function validatePassword(pw, confirm) {
  if (typeof pw !== 'string' || [...pw].length < 2 || pw.length > 128) {
   throw Error('Use 2–128 characters.')
  }
  if (confirm !== undefined && pw !== confirm) {
   throw Error('Passwords do not match.')
  }
 }

 // Exact core validator matching nile/app.js so small builds can validate & preserve cloud core intact.
 function validCore(d) {
  if (hasFullCore()) return !!verified(d)
  const validDate = s => typeof s === 'string' && /^\d{4}-\d\d-\d\d$/.test(s) && !isNaN(Date.parse(s)) && new Date(s).toISOString().slice(0, 10) === s && s <= today()
  const ok = (n, max) => Number.isInteger(n) && n >= 0 && n < max
  return isObj(d) && ok(d.shop, 3) && Array.isArray(d.log) && Array.isArray(d.plays)
   && d.log.every(a => Array.isArray(a) && a.length === 5 && validDate(a[0]) && ok(a[1], 3) && ok(a[2], 9) && ok(a[3], 4) && ok(a[4], 4) && (a[3] === 2 ? a[4] > 0 : a[4] === 0))
   && d.plays.every(a => Array.isArray(a) && a.length === 3 && validDate(a[0]) && ok(a[1], 3) && ok(a[2], 4))
 }
 const blankCore = () => hasFullCore() ? blank() : { log: [], plays: [], shop: 0 }
 function validEnvelope(env) {
  if (!isObj(env) || env.version !== 1) return false
  if (env.core !== null && env.core !== undefined && !validCore(env.core)) return false
  if (!isObj(env.all)) return false
  return typeof saveSound === 'function' ? !!saveSound(env.all) : true
 }
 const cleanCore = c => c == null ? null : { log: clone(c.log), plays: clone(c.plays), shop: c.shop }
 const makeEnvelope = (core, all) => ({ version: 1, core: core == null ? null : cleanCore(core), all: clone(all || {}) })

 function cleanEvent(ev) {
  if (!isObj(ev)) return null
  const id = typeof ev.id === 'string' ? ev.id : makeId()
  if (!validMutationId(id)) return null
  if (!['lesson', 'game', 'clubhouse'].includes(ev.kind)) return null
  if (typeof ev.action !== 'string' || !/^[a-z0-9][a-z0-9_-]{0,47}$/.test(ev.action)) return null
  if (typeof ev.code !== 'string' || !/^[A-Za-z0-9._:/-]{1,120}$/.test(ev.code)) return null
  const label = String(ev.label ?? '').replace(/[\u0000-\u001f\u007f]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 120)
  if (!label) return null
  const out = { id, kind: ev.kind, action: ev.action, code: ev.code, label }
  if (ev.correct !== undefined && ev.total !== undefined && ev.correct !== null && ev.total !== null) {
   const c = Number(ev.correct), t = Number(ev.total)
   if (Number.isInteger(c) && Number.isInteger(t) && c >= 0 && c <= t && t <= 10000) {
    out.correct = c
    out.total = t
   }
  }
  return out
 }

 const cacheKey = (grade, id) => CACHE_PREFIX + 'g' + grade + '.' + id
 const lockKey = (grade, id) => LOCK_PREFIX + 'g' + grade + '.' + id
 const legacyCoreKey = p => typeof key === 'function' ? key(p) : 'nileClub.v1.' + p
 const legacyAllKey = p => isLite() ? 'nilePilot.' + p : 'nileClub.extra.' + p

 const countLessons = all => {
  if (!isObj(all)) return 0
  return [all, ...Object.values(all.packs || {})]
   .filter(isObj)
   .flatMap(v => Object.values(v.pilots || {}))
   .filter(d => isObj(d) && (d.finished || d.first)).length
 }
 const countCoins = all => (isObj(all) && isObj(all.house) && Number.isInteger(all.house.coins)) ? all.house.coins : 0
 const fmtTime = sec => {
  if (!Number.isInteger(sec) || sec <= 0) return 'none yet'
  try { return new Date(sec * 1000).toLocaleString() } catch { return String(sec) }
 }

 // Save original globals before wrapping.
 const origSave = typeof save === 'function' ? save : null
 const origSaveClub = typeof saveClub === 'function' ? saveClub : null
 const origProfiles = typeof profiles === 'function' ? profiles : null
 const origSwitchPlayer = typeof switchPlayer === 'function' ? switchPlayer : null
 const origNav = typeof nav === 'function' ? nav : null
 const origTransfer = typeof transfer === 'function' ? transfer : null
 const origHome = typeof home === 'function' ? home : null
 const origPilotNotes = typeof pilotNotes === 'function' ? pilotNotes : null
 const origMidReport = typeof midReport === 'function' ? midReport : null

 // Mutable account state.
 let accountGen = 0
 let active = null          // { profile, token, expires, grade }
 let cache = null           // per-profile persisted cache object
 let syncState = 'guest'    // guest | local | syncing | synced | offline | pending | conflict | tab-conflict | expired | too-large | throttled | error
 let syncDetail = ''
 let lastWrittenStamp = 0
 let inflightSave = null    // { gen, profileId, grade, mutationId, baseRevision, seq }
 let inflightEvents = false
 let syncTimer = 0
 let retryTimer = 0
 let autoRetries = 0
 let throttleUntil = 0
 let needsInitialPull = false
 let guestCache = null      // fallback snapshot of guest slots if localStorage fails
 let tabConflictRemote = null
 let dialogEl = null
 let dialogMode = 'auth'    // auth | panel | conflict | tab-conflict | backup | signout | guest-import
 let dialogAuthTab = 'login'
 let dialogGrade = 5
 let dialogMsg = ''
 let dialogMsgKind = ''     // '' | ok | err | warn
 let dialogRestoreChecked = ''
 let dialogBusy = false
 let pendingReauthProfile = null

 // Guest storage snapshots.
 function captureGuestFromMemory() {
  guestCache = {
   users: hasFullCore() ? [clone(users[0]), clone(users[1])] : null,
   shelves: [clone(shelves[0]), clone(shelves[1])],
   player,
   lost
  }
 }
 function readGuestSlot(p) {
  let core = null, all = {}, bad = false
  if (!isLite()) {
   const rawCore = safeGet(localStorage, legacyCoreKey(p))
   if (rawCore) {
    const parsed = parseJson(rawCore, null)
    if (validCore(parsed)) core = parsed
    else { bad = true; core = blankCore() }
   } else core = blankCore()
  }
  const rawAll = safeGet(localStorage, legacyAllKey(p))
  if (rawAll) {
   const parsed = parseJson(rawAll, null)
   if (isObj(parsed)) all = parsed
   else bad = true
  }
  return { core, all, bad }
 }
 function restoreGuestSlots() {
  let bad = false
  for (const p of [0, 1]) {
   const slot = readGuestSlot(p)
   if (slot.bad) bad = true
   if (hasFullCore()) users[p] = slot.core || blankCore()
   shelves[p] = slot.all || {}
  }
  player = guestCache ? (guestCache.player === 1 ? 1 : 0) : 0
  lost = bad
 }

 // Session storage (token lives ONLY here).
 function readSession() {
  if (!authAllowed()) return null
  const raw = safeGet(sessionStorage, SESSION_KEY)
  if (!raw) return null
  const s = parseJson(raw, null)
  if (!isObj(s) || !validToken(s.token) || !Number.isInteger(s.expires) || !validProfile(s.profile)) {
   safeDel(sessionStorage, SESSION_KEY)
   return null
  }
  if (s.expires <= nowSec()) {
   safeDel(sessionStorage, SESSION_KEY)
   return null
  }
  return s
 }
 function writeSession(token, expires, profile) {
  if (!authAllowed() || !validToken(token) || !Number.isInteger(expires) || !validProfile(profile)) return false
  return safeSet(sessionStorage, SESSION_KEY, JSON.stringify({ token, expires, profile: { id: profile.id, grade: profile.grade, name: profile.name, role: profile.role } }))
 }
 function clearSession() {
  safeDel(sessionStorage, SESSION_KEY)
 }

 // Per-profile cache storage (never contains token or password).
 function blankProfileCache(profile) {
  return {
   v: 1,
   profile: { id: profile.id, grade: profile.grade, name: profile.name, role: profile.role },
   revision: 0,
   updatedAt: null,
   seq: 0,
   dirty: false,
   envelope: makeEnvelope(isLite() ? null : blankCore(), {}),
   pending: null,      // { mutationId, baseRevision, seq, data, attempted, createdAt }
   conflict: null,     // { revision, updatedAt, remoteData, detectedAt }
   backupSafety: null, // last replaced local snapshot (kept locally for safety)
   events: [],
   sentEventIds: [],
   writer: tabId,
   writtenAt: 0
  }
 }
 function readCache(grade, id) {
  const raw = safeGet(localStorage, cacheKey(grade, id))
  if (!raw) return null
  const c = parseJson(raw, null)
  if (!isObj(c) || c.v !== 1 || !validProfile(c.profile, grade) || c.profile.id !== id) return null
  if (!Number.isInteger(c.revision) || c.revision < 0 || !Number.isInteger(c.seq) || c.seq < 0) return null
  if (!validEnvelope(c.envelope)) return null
  if (c.pending !== null && c.pending !== undefined) {
   if (!isObj(c.pending) || !validMutationId(c.pending.mutationId) || !Number.isInteger(c.pending.baseRevision) || c.pending.baseRevision < 0 || !Number.isInteger(c.pending.seq) || !validEnvelope(c.pending.data)) {
    c.pending = null
   }
  } else c.pending = null
  if (!isObj(c.conflict)) c.conflict = null
  if (!Array.isArray(c.events)) c.events = []
  if (!Array.isArray(c.sentEventIds)) c.sentEventIds = []
  return c
 }
 function writeCacheRaw(grade, id, obj) {
  const stamp = Math.max(Date.now(), lastWrittenStamp + 1)
  obj.writer = tabId
  obj.writtenAt = stamp
  const ok = safeSet(localStorage, cacheKey(grade, id), JSON.stringify(obj))
  if (ok) lastWrittenStamp = stamp
  else lost = true
  return ok
 }
 function checkOtherTabClobber(grade, id) {
  const raw = safeGet(localStorage, cacheKey(grade, id))
  if (!raw) return false
  const stored = parseJson(raw, null)
  if (!isObj(stored) || stored.v !== 1) return false
  if (stored.writer === tabId) return false
  if ((stored.revision || 0) > (cache?.revision || 0) || (stored.seq || 0) > (cache?.seq || 0) || (stored.writtenAt || 0) > lastWrittenStamp) {
   if (cache && validEnvelope(stored.envelope)) {
    tabConflictRemote = stored
    syncState = 'tab-conflict'
    syncDetail = 'Progress changed in another open tab.'
    cancelTimers()
    renderStatusOnly()
    return true
   }
  }
  return false
 }

 // Short lease lock so two open tabs don't race POST save simultaneously.
 function acquireLease(grade, id) {
  const k = lockKey(grade, id), now = Date.now()
  const cur = parseJson(safeGet(localStorage, k), null)
  if (isObj(cur) && cur.tabId !== tabId && typeof cur.until === 'number' && cur.until > now) return false
  const ok = safeSet(localStorage, k, JSON.stringify({ tabId, until: now + LEASE_MS }))
  if (!ok) return true
  const verify = parseJson(safeGet(localStorage, k), null)
  return isObj(verify) && verify.tabId === tabId
 }
 function releaseLease(grade, id) {
  const k = lockKey(grade, id)
  const cur = parseJson(safeGet(localStorage, k), null)
  if (isObj(cur) && cur.tabId === tabId) safeDel(localStorage, k)
 }

 // API client (always credentials:'omit', cache:'no-store', Authorization Bearer on protected routes).
 async function apiCall(grade, route, { method = 'GET', body, token, timeoutMs = 15000 } = {}) {
  if (!authAllowed()) throw Object.assign(Error('Cloud accounts work only on https://nilecity.pages.dev.'), { status: 403, local: true })
  const base = apiBase(grade)
  if (!base) throw Object.assign(Error('Choose Grade 5 or Grade 6.'), { status: 400, local: true })
  const headers = { Accept: 'application/json' }
  if (token) {
   if (!validToken(token)) throw Object.assign(Error('Sign in again to continue.'), { status: 401, local: true })
   headers.Authorization = 'Bearer ' + token
  }
  const init = { method, credentials: 'omit', cache: 'no-store', headers }
  if (body !== undefined) {
   const encoded = JSON.stringify(body)
   if (utf8Bytes(encoded) > MAX_BODY_BYTES) {
    throw Object.assign(Error('This save is too large for cloud sync (limit 516 KiB). Export a backup to keep it safe.'), { status: 413, local: true })
   }
   headers['Content-Type'] = 'application/json'
   init.body = encoded
  }
  let ctrl = null, timer = 0
  if (typeof AbortController === 'function') {
   ctrl = new AbortController()
   init.signal = ctrl.signal
   timer = setTimeout(() => ctrl.abort(), timeoutMs)
  }
  let res
  try {
   res = await fetch(base + route, init)
  } catch (e) {
   throw Object.assign(Error('Could not reach cloud sync right now. Your progress stays saved on this device.'), { status: 0, network: true })
  } finally {
   if (timer) clearTimeout(timer)
  }
  let json = null
  try { json = await res.json() } catch { json = null }
  if (!res.ok) {
   const retryAfter = Number(res.headers?.get?.('Retry-After') || 0)
   const msg = isObj(json) && typeof json.error === 'string' && json.error.trim()
    ? json.error.trim().slice(0, 220)
    : res.status === 401 ? 'Your session expired. Sign in again to keep syncing.'
    : res.status === 403 ? 'Cloud sync is only allowed on nilecity.pages.dev.'
    : res.status === 409 ? 'This account has newer progress on another device.'
    : res.status === 413 ? 'This save is too large for cloud sync. Export a backup to keep it safe.'
    : res.status === 429 ? 'Too many requests right now. Wait a moment and try again.'
    : 'Cloud sync is temporarily unavailable.'
   throw Object.assign(Error(msg), { status: res.status, data: json, retryAfter: Number.isFinite(retryAfter) && retryAfter > 0 ? retryAfter : 0 })
  }
  return json
 }

 // Exact Begoodboy PBKDF2-SHA256 600,000-iteration credential derivation.
 async function deriveCredential(password, username, grade, gen) {
  validatePassword(password)
  if (typeof crypto === 'undefined' || !crypto.subtle) {
   throw Error('Secure sign-in needs an HTTPS browser.')
  }
  const ch = await apiCall(grade, 'challenge?name=' + encodeURIComponent(username))
  if (gen !== undefined && gen !== accountGen) throw Object.assign(Error('Cancelled.'), { stale: true })
  if (!isObj(ch) || ch.version !== 1 || ch.iterations !== PBKDF2_ITERS || typeof ch.salt !== 'string' || !/^[a-f0-9]{32}$/.test(ch.salt)) {
   throw Error('Secure sign-in is unavailable right now.')
  }
  const keyMat = await crypto.subtle.importKey('raw', enc.encode(password), 'PBKDF2', false, ['deriveBits'])
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', iterations: ch.iterations, salt: hexToBytes(ch.salt) }, keyMat, 256)
  if (gen !== undefined && gen !== accountGen) throw Object.assign(Error('Cancelled.'), { stale: true })
  return bytesToHex(bits)
 }

 // Teardown active scene, voice, timers, My Home, garden, framed games, and callbacks.
 function cancelTimers() {
  if (syncTimer) { clearTimeout(syncTimer); syncTimer = 0 }
  if (retryTimer) { clearTimeout(retryTimer); retryTimer = 0 }
 }
 function teardownActiveView(closeAnyModal = true) {
  accountGen++
  cancelTimers()
  try { if (typeof stopVoice === 'function') stopVoice() } catch {}
  try { if (typeof pairStop === 'function') pairStop() } catch {}
  try { if (typeof lessonPath !== 'undefined' && Array.isArray(lessonPath)) lessonPath.length = 0 } catch {}
  try { if (typeof corePart !== 'undefined') corePart = null } catch {}
  try { if (typeof houseDestroy === 'function') houseDestroy() } catch {}
  try { if (typeof clearRoom === 'function') clearRoom() } catch {}
  try { if (typeof game !== 'undefined') game = -1 } catch {}
  if (closeAnyModal) {
   try { if (typeof modal !== 'undefined' && modal?.open) modal.close() } catch {}
  }
  inflightSave = null
  inflightEvents = false
 }

 // Hydrate active in-memory slots from an envelope atomically with rollback.
 let applyingEnvelope = false
 function applyEnvelope(env, { render = false } = {}) {
  if (!validEnvelope(env)) throw Error('This progress data is damaged.')
  const lite = isLite()
  const oldUsers = hasFullCore() ? [clone(users[0]), clone(users[1])] : null
  const oldShelves = [clone(shelves[0]), clone(shelves[1])]
  const oldPlayer = player
  const oldLost = lost
  applyingEnvelope = true
  try {
   player = 0
   if (hasFullCore()) {
    users[0] = env.core == null ? blankCore() : cleanCore(env.core)
    users[1] = blankCore()
   }
   shelves[0] = clone(env.all || {})
   shelves[1] = {}
   if (render) {
    if (typeof clubBank !== 'undefined') clubBank.missions()
    if (!lite && typeof games !== 'undefined' && typeof report === 'function') games.forEach((_, i) => report(i))
    if (!lite && typeof examHome === 'function') examHome()
    if (!lite && typeof originalCity === 'function') originalCity()
    if (typeof houseOpen === 'function') { houseOpen('garden'); houseOpen('home') }
    if (typeof houseDestroy === 'function') houseDestroy()
    if (origHome) origHome()
   }
   lost = false
  } catch (e) {
   if (hasFullCore() && oldUsers) { users[0] = oldUsers[0]; users[1] = oldUsers[1] }
   shelves[0] = oldShelves[0]; shelves[1] = oldShelves[1]
   player = oldPlayer; lost = oldLost
   throw e
  } finally {
   applyingEnvelope = false
  }
 }

 function snapshotCurrentEnvelope() {
  const core = hasFullCore() ? cleanCore(data()) : (cache?.envelope?.core == null ? null : cleanCore(cache.envelope.core))
  return makeEnvelope(core, shelf())
 }

 // Synchronous local write on every mutation while signed into a cloud account.
 function persistAccountLocal() {
  if (!active || !cache || applyingEnvelope) return
  if (checkOtherTabClobber(active.grade, active.profile.id)) return
  const env = snapshotCurrentEnvelope()
  cache.envelope = env
  cache.seq = (cache.seq || 0) + 1
  cache.dirty = true
  // Preserve pending payload & mutationId if a request is already in-flight or was already attempted
  // so idempotent retries never mutate the payload associated with an existing mutationId.
  const canUpdatePending = cache.pending && !cache.pending.attempted && !(inflightSave && inflightSave.mutationId === cache.pending.mutationId)
  if (!cache.pending && !cache.conflict && !needsInitialPull) {
   cache.pending = {
    mutationId: makeId(),
    baseRevision: cache.revision,
    seq: cache.seq,
    data: clone(env),
    attempted: false,
    createdAt: nowSec()
   }
  } else if (canUpdatePending && !cache.conflict) {
   cache.pending.data = clone(env)
   cache.pending.seq = cache.seq
  }
  const ok = writeCacheRaw(active.grade, active.profile.id, cache)
  if (!ok) {
   syncState = 'error'
   syncDetail = 'Browser storage is full. Export a backup before closing this tab.'
   renderStatusOnly()
   return
  }
  if (syncState !== 'conflict' && syncState !== 'tab-conflict' && syncState !== 'expired' && syncState !== 'too-large') {
   syncState = navigator.onLine === false ? 'offline' : (syncState === 'syncing' ? 'syncing' : 'pending')
   syncDetail = navigator.onLine === false ? 'Offline · Changes saved on this device.' : 'Saved on this device · Waiting to sync…'
   renderStatusOnly()
  }
  if (syncState === 'pending' && !needsInitialPull) scheduleSync(900)
 }

 function scheduleSync(delayMs = 900) {
  if (!active || !cache || syncTimer || syncState === 'conflict' || syncState === 'tab-conflict' || syncState === 'expired' || syncState === 'too-large' || syncState === 'throttled' || needsInitialPull) return
  if (Date.now() < throttleUntil) return
  const gen = accountGen
  syncTimer = setTimeout(() => {
   syncTimer = 0
   if (gen !== accountGen || !active) return
   flushAll(gen)
  }, delayMs)
 }

 function scheduleRetry(delayMs) {
  if (!active || !cache || retryTimer) return
  const gen = accountGen
  retryTimer = setTimeout(() => {
   retryTimer = 0
   if (gen !== accountGen || !active || navigator.onLine === false) return
   if (['conflict', 'tab-conflict', 'expired', 'too-large', 'error'].includes(syncState)) return
   flushAll(gen)
  }, delayMs)
 }

 function ensurePendingFromCurrent() {
  if (!cache || !cache.dirty || cache.pending || cache.conflict || needsInitialPull) return
  cache.pending = {
   mutationId: makeId(),
   baseRevision: cache.revision,
   seq: cache.seq,
   data: clone(cache.envelope),
   attempted: false,
   createdAt: nowSec()
  }
  writeCacheRaw(active.grade, active.profile.id, cache)
 }

 async function fetchRemoteConflictPreview(gen, grade, id, token) {
  try {
   const remote = await apiCall(grade, 'save?profile=' + encodeURIComponent(id), { token })
   if (gen !== accountGen || !active || active.profile.id !== id || active.grade !== grade || !cache?.conflict) return
   if (isObj(remote) && Number.isInteger(remote.revision)) {
    cache.conflict.revision = remote.revision
    cache.conflict.updatedAt = remote.updatedAt ?? cache.conflict.updatedAt
    cache.conflict.remoteData = remote.data && validEnvelope(remote.data) ? remote.data : null
    writeCacheRaw(grade, id, cache)
    if (dialogEl?.open && dialogMode === 'conflict') renderDialog()
   }
  } catch {}
 }

 async function flushSave(gen = accountGen, { manual = false } = {}) {
  if (gen !== accountGen || !active || !cache || inflightSave || needsInitialPull) return
  if (cache.conflict) { syncState = 'conflict'; syncDetail = 'Different progress is saved on another device.'; renderStatusOnly(); return }
  if (syncState === 'tab-conflict' || syncState === 'expired' || (!manual && syncState === 'too-large')) return
  if (Date.now() < throttleUntil) { syncState = 'throttled'; renderStatusOnly(); return }
  if (navigator.onLine === false) { syncState = 'offline'; syncDetail = 'Offline · Changes saved on this device.'; renderStatusOnly(); return }
  if (checkOtherTabClobber(active.grade, active.profile.id)) return
  ensurePendingFromCurrent()
  if (!cache.pending) {
   syncState = cache.dirty ? 'pending' : (cache.revision > 0 ? 'synced' : 'local')
   syncDetail = cache.dirty ? 'Saved on this device.' : (cache.revision > 0 ? 'Synced to your cloud account.' : 'Ready · Saved on this device.')
   renderStatusOnly()
   return
  }

  // Immutable capture for the in-flight request.
  const snapProfile = { id: active.profile.id, grade: active.grade }
  const snapToken = active.token
  const pending = cache.pending
  const dataJson = JSON.stringify(pending.data)
  if (utf8Bytes(dataJson) > MAX_DATA_BYTES) {
   syncState = 'too-large'
   syncDetail = 'This save is larger than 512 KiB and was not uploaded. Export a backup to keep it safe.'
   renderStatusOnly()
   return
  }
  const reqBody = {
   profile: snapProfile.id,
   baseRevision: pending.baseRevision,
   mutationId: pending.mutationId,
   data: JSON.parse(dataJson)
  }
  if (utf8Bytes(JSON.stringify(reqBody)) > MAX_BODY_BYTES) {
   syncState = 'too-large'
   syncDetail = 'This save is larger than 516 KiB and was not uploaded. Export a backup to keep it safe.'
   renderStatusOnly()
   return
  }
  if (!acquireLease(snapProfile.grade, snapProfile.id)) {
   syncDetail = 'Syncing in another tab…'
   renderStatusOnly()
   return
  }

  // Persist attempted flag BEFORE network call so interrupted retries reuse the exact same payload + mutationId.
  pending.attempted = true
  writeCacheRaw(snapProfile.grade, snapProfile.id, cache)

  const reqRef = { gen, profileId: snapProfile.id, grade: snapProfile.grade, mutationId: pending.mutationId, baseRevision: pending.baseRevision, seq: pending.seq }
  inflightSave = reqRef
  syncState = 'syncing'
  syncDetail = 'Syncing to your cloud account…'
  renderStatusOnly()

  try {
   const ack = await apiCall(snapProfile.grade, 'save', { method: 'POST', body: reqBody, token: snapToken })
   if (gen !== accountGen || !active || active.profile.id !== snapProfile.id || active.grade !== snapProfile.grade) return
   if (!isObj(ack) || ack.ok !== true || !Number.isInteger(ack.revision) || ack.revision < 0) {
    throw Object.assign(Error('Unexpected cloud reply. Your progress stays saved on this device.'), { status: 0, network: true })
   }
   autoRetries = 0
   cache.revision = ack.revision
   cache.updatedAt = Number.isInteger(ack.updatedAt) ? ack.updatedAt : nowSec()
   if (cache.seq === reqRef.seq) {
    cache.pending = null
    cache.dirty = false
    syncState = 'synced'
    syncDetail = 'Synced to your cloud account.'
   } else {
    // New mutations happened while POST save was in-flight: queue next immutable snapshot on top of ack.revision.
    cache.pending = {
     mutationId: makeId(),
     baseRevision: ack.revision,
     seq: cache.seq,
     data: clone(cache.envelope),
     attempted: false,
     createdAt: nowSec()
    }
    cache.dirty = true
    syncState = 'pending'
    syncDetail = 'Saving newer changes…'
   }
   writeCacheRaw(snapProfile.grade, snapProfile.id, cache)
   renderStatusOnly()
   if (dialogEl?.open && dialogMode === 'panel') renderDialog()
  } catch (err) {
   if (gen !== accountGen || !active || active.profile.id !== snapProfile.id || active.grade !== snapProfile.grade) return
   handleSyncError(err, gen, snapProfile, snapToken)
  } finally {
   if (inflightSave === reqRef) inflightSave = null
   releaseLease(snapProfile.grade, snapProfile.id)
   if (gen === accountGen && active && cache?.pending && !cache.pending.attempted && !cache.conflict && syncState === 'pending') {
    scheduleSync(250)
   }
  }
 }

 function handleSyncError(err, gen, snapProfile, snapToken) {
  const status = err?.status || 0
  if (status === 401) {
   handleExpiredSession(err.message)
   return
  }
  if (status === 409) {
   const rev = Number.isInteger(err.data?.revision) ? err.data.revision : cache.revision
   const upd = Number.isInteger(err.data?.updatedAt) ? err.data.updatedAt : null
   cache.conflict = { revision: rev, updatedAt: upd, remoteData: null, detectedAt: nowSec() }
   writeCacheRaw(snapProfile.grade, snapProfile.id, cache)
   syncState = 'conflict'
   syncDetail = 'Another device saved newer progress. Both versions are kept safe.'
   cancelTimers()
   renderStatusOnly()
   fetchRemoteConflictPreview(gen, snapProfile.grade, snapProfile.id, snapToken)
   if (dialogEl?.open && dialogMode === 'panel') { dialogMode = 'conflict'; renderDialog() }
   return
  }
  if (status === 413) {
   syncState = 'too-large'
   syncDetail = err.message || 'This save is too large for cloud sync. Export a backup.'
   cancelTimers()
   renderStatusOnly()
   return
  }
  if (status === 429) {
   const waitSec = Math.min(120, Math.max(10, err.retryAfter || 30))
   throttleUntil = Date.now() + waitSec * 1000
   syncState = 'throttled'
   syncDetail = `Too many sync tries. Saved on device — try again in ${waitSec}s.`
   cancelTimers()
   renderStatusOnly()
   return
  }
  if (status === 403 || status === 400) {
   syncState = 'error'
   syncDetail = err.message || 'Could not sync right now. Saved on this device.'
   cancelTimers()
   renderStatusOnly()
   return
  }
  // Network / 5xx: keep outbox intact and perform bounded backoff (no endless retry loop).
  if (autoRetries < MAX_AUTO_RETRIES) {
   const wait = 2000 * (3 ** autoRetries)
   autoRetries++
   syncState = navigator.onLine === false ? 'offline' : 'pending'
   syncDetail = navigator.onLine === false ? 'Offline · Changes saved on this device.' : 'Connection hiccup · Retrying shortly.'
   renderStatusOnly()
   if (navigator.onLine !== false) scheduleRetry(wait)
  } else {
   syncState = navigator.onLine === false ? 'offline' : 'error'
   syncDetail = 'Saved on this device. Tap Sync now when connected.'
   renderStatusOnly()
  }
 }

 function handleExpiredSession(message) {
  if (!active) return
  pendingReauthProfile = { ...active.profile }
  clearSession()
  cancelTimers()
  active.token = ''
  active.expires = 0
  syncState = 'expired'
  syncDetail = message || 'Your session expired. Sign in again to keep syncing.'
  renderStatusOnly()
  if (dialogEl?.open && ['panel', 'conflict'].includes(dialogMode)) {
   dialogMsg = syncDetail
   dialogMsgKind = 'warn'
   renderDialog()
  }
 }

 // Telemetry (family child accounts ONLY; friends NEVER queue or transmit events).
 function recordEvent(rawEv) {
  if (!active || !cache || active.profile.role !== 'child') return false
  const ev = cleanEvent(rawEv)
  if (!ev) return false
  if (cache.sentEventIds.includes(ev.id) || cache.events.some(x => x.id === ev.id)) return false
  cache.events.push(ev)
  if (cache.events.length > MAX_EVENTS_QUEUE) cache.events = cache.events.slice(-MAX_EVENTS_QUEUE)
  writeCacheRaw(active.grade, active.profile.id, cache)
  if (active.token && navigator.onLine !== false && syncState !== 'expired' && syncState !== 'tab-conflict') {
   scheduleSync(900)
  }
  return true
 }

 async function flushEvents(gen = accountGen) {
  if (gen !== accountGen || !active || !cache || inflightEvents) return
  if (active.profile.role !== 'child') {
   if (cache.events.length) { cache.events = []; writeCacheRaw(active.grade, active.profile.id, cache) }
   return
  }
  if (!cache.events.length || !active.token || navigator.onLine === false) return
  if (Date.now() < throttleUntil || ['expired', 'tab-conflict'].includes(syncState)) return
  const snapProfile = { id: active.profile.id, grade: active.grade }
  const snapToken = active.token
  const batch = cache.events.slice(0, MAX_EVENTS_BATCH).map(clone)
  const sentIds = new Set(batch.map(e => e.id))
  inflightEvents = true
  try {
   const res = await apiCall(snapProfile.grade, 'events', {
    method: 'POST',
    token: snapToken,
    body: { profile: snapProfile.id, events: batch }
   })
   if (gen !== accountGen || !active || active.profile.id !== snapProfile.id || active.grade !== snapProfile.grade) return
   if (isObj(res) && res.ok === true) {
    cache.events = cache.events.filter(e => !sentIds.has(e.id))
    for (const id of sentIds) {
     if (!cache.sentEventIds.includes(id)) cache.sentEventIds.push(id)
    }
    if (cache.sentEventIds.length > MAX_SENT_EVENT_IDS) cache.sentEventIds = cache.sentEventIds.slice(-MAX_SENT_EVENT_IDS)
    writeCacheRaw(snapProfile.grade, snapProfile.id, cache)
   }
  } catch (err) {
   if (gen !== accountGen || !active || active.profile.id !== snapProfile.id || active.grade !== snapProfile.grade) return
   if (err.status === 401) handleExpiredSession(err.message)
   else if (err.status === 429) {
    const waitSec = Math.min(120, Math.max(10, err.retryAfter || 30))
    throttleUntil = Date.now() + waitSec * 1000
   } else if (err.status === 400) {
    // Drop malformed batch rather than looping forever on validation failure.
    cache.events = cache.events.filter(e => !sentIds.has(e.id))
    writeCacheRaw(snapProfile.grade, snapProfile.id, cache)
   }
  } finally {
   inflightEvents = false
  }
 }

 async function flushAll(gen = accountGen, opts = {}) {
  if (gen !== accountGen || !active) return
  if (needsInitialPull) {
   await reconcileWithCloud(gen)
   return
  }
  await flushSave(gen, opts)
  if (gen === accountGen && active && active.profile.role === 'child') await flushEvents(gen)
 }

 // Compare local cache against cloud revision safely (never silently overwrite cloud revision).
 async function reconcileWithCloud(gen = accountGen) {
  if (gen !== accountGen || !active || !active.token || !cache) return
  const snapProfile = { id: active.profile.id, grade: active.grade }
  const snapToken = active.token
  if (navigator.onLine === false) {
   syncState = 'offline'
   syncDetail = 'Offline · Using saved progress on this device.'
   renderStatusOnly()
   return
  }
  syncState = 'syncing'
  syncDetail = 'Checking cloud progress…'
  renderStatusOnly()
  let remote
  try {
   remote = await apiCall(snapProfile.grade, 'save?profile=' + encodeURIComponent(snapProfile.id), { token: snapToken })
  } catch (err) {
   if (gen !== accountGen || !active || active.profile.id !== snapProfile.id || active.grade !== snapProfile.grade) return
   if (err.status === 401) handleExpiredSession(err.message)
   else if (err.status === 429) {
    const waitSec = Math.min(120, Math.max(10, err.retryAfter || 30))
    throttleUntil = Date.now() + waitSec * 1000
    syncState = 'throttled'
    syncDetail = `Too many requests. Try again in ${waitSec}s.`
    renderStatusOnly()
   } else {
    syncState = navigator.onLine === false ? 'offline' : 'error'
    syncDetail = err.message || 'Could not check cloud progress. Using this device copy.'
    renderStatusOnly()
   }
   return
  }
  if (gen !== accountGen || !active || active.profile.id !== snapProfile.id || active.grade !== snapProfile.grade) return
  if (!isObj(remote) || !Number.isInteger(remote.revision) || remote.revision < 0) {
   syncState = 'error'
   syncDetail = 'Unexpected cloud save reply. Progress stays safe on this device.'
   renderStatusOnly()
   return
  }
  if (remote.revision > 0 && remote.data !== null && !validEnvelope(remote.data)) {
   syncState = 'error'
   syncDetail = 'Cloud save format could not be verified. Nothing was changed.'
   renderStatusOnly()
   return
  }

  const localHasUnsent = !!(cache.dirty || cache.pending)
  if (cache.conflict) {
   cache.conflict.revision = remote.revision
   cache.conflict.updatedAt = remote.updatedAt ?? null
   cache.conflict.remoteData = remote.data ?? null
   writeCacheRaw(snapProfile.grade, snapProfile.id, cache)
   syncState = 'conflict'
   syncDetail = 'Different progress is saved on another device.'
   renderStatusOnly()
   return
  }

  if (localHasUnsent) {
   const baseRev = cache.pending ? cache.pending.baseRevision : cache.revision
   if (remote.revision === baseRev || cache.pending?.attempted) {
    needsInitialPull = false
    await flushSave(gen)
    if (gen === accountGen && active && active.profile.role === 'child') await flushEvents(gen)
   } else {
    needsInitialPull = false
    cache.conflict = { revision: remote.revision, updatedAt: remote.updatedAt ?? null, remoteData: remote.data ?? null, detectedAt: nowSec() }
    writeCacheRaw(snapProfile.grade, snapProfile.id, cache)
    syncState = 'conflict'
    syncDetail = 'Another device saved newer progress. Both versions are kept safe.'
    renderStatusOnly()
    if (dialogEl?.open && dialogMode === 'panel') { dialogMode = 'conflict'; renderDialog() }
   }
   return
  }

  needsInitialPull = false
  if (remote.revision === 0 || remote.data === null) {
   if (cache.revision > 0) {
    cache.conflict = { revision: 0, updatedAt: null, remoteData: null, detectedAt: nowSec() }
    writeCacheRaw(snapProfile.grade, snapProfile.id, cache)
    syncState = 'conflict'
    syncDetail = 'Cloud save is empty while this device has earlier synced progress.'
    renderStatusOnly()
    return
   }
   cache.revision = 0
   cache.updatedAt = null
   syncState = 'local'
   syncDetail = 'Ready · Saved on this device.'
   writeCacheRaw(snapProfile.grade, snapProfile.id, cache)
   renderStatusOnly()
   return
  }

  if (remote.revision < cache.revision) {
   cache.conflict = { revision: remote.revision, updatedAt: remote.updatedAt ?? null, remoteData: remote.data, detectedAt: nowSec() }
   writeCacheRaw(snapProfile.grade, snapProfile.id, cache)
   syncState = 'conflict'
   syncDetail = 'Cloud revision is older than this device cache.'
   renderStatusOnly()
   return
  }

  // Safe hydration of newer/matching cloud snapshot.
  try {
   applyEnvelope(remote.data, { render: true })
   cache.envelope = makeEnvelope(remote.data.core, remote.data.all)
   cache.revision = remote.revision
   cache.updatedAt = Number.isInteger(remote.updatedAt) ? remote.updatedAt : null
   cache.dirty = false
   cache.pending = null
   cache.conflict = null
   writeCacheRaw(snapProfile.grade, snapProfile.id, cache)
   syncState = 'synced'
   syncDetail = 'Synced to your cloud account.'
   renderStatusOnly()
   if (active.profile.role === 'child') await flushEvents(gen)
  } catch {
   syncState = 'error'
   syncDetail = 'Could not load cloud save safely. Local copy was kept.'
   renderStatusOnly()
  }
 }

 async function resumeOnlineCheck(gen = accountGen) {
  if (gen !== accountGen || !active || !active.token || navigator.onLine === false) return
  const snapProfile = { id: active.profile.id, grade: active.grade }
  const snapToken = active.token
  try {
   const me = await apiCall(snapProfile.grade, 'me', { token: snapToken })
   if (gen !== accountGen || !active || active.profile.id !== snapProfile.id || active.grade !== snapProfile.grade) return
   if (!isObj(me) || !validProfile(me.profile, snapProfile.grade) || me.profile.id !== snapProfile.id || !Number.isInteger(me.expires) || me.expires <= nowSec()) {
    handleExpiredSession('Your session could not be verified. Sign in again.')
    return
   }
   active.profile = { id: me.profile.id, grade: me.profile.grade, name: me.profile.name, role: me.profile.role }
   active.expires = me.expires
   writeSession(snapToken, me.expires, active.profile)
   cache.profile = { ...active.profile }
   writeCacheRaw(snapProfile.grade, snapProfile.id, cache)
   await reconcileWithCloud(gen)
  } catch (err) {
   if (gen !== accountGen || !active || active.profile.id !== snapProfile.id || active.grade !== snapProfile.grade) return
   if (err.status === 401) handleExpiredSession(err.message)
   else {
    syncState = navigator.onLine === false ? 'offline' : 'pending'
    syncDetail = navigator.onLine === false ? 'Offline · Using saved progress on this device.' : 'Could not reach cloud right now. Saved on this device.'
    renderStatusOnly()
   }
  }
 }

 // Activate an authenticated profile (from session resume or login/register).
 function activateProfile(profile, token, expires, { render = true } = {}) {
  if (!guestCache) captureGuestFromMemory()
  active = { profile: { id: profile.id, grade: profile.grade, name: profile.name, role: profile.role }, token, expires, grade: profile.grade }
  pendingReauthProfile = null
  tabConflictRemote = null
  autoRetries = 0
  throttleUntil = 0
  const existing = readCache(profile.grade, profile.id)
  if (existing) {
   cache = existing
   cache.profile = { ...active.profile }
   needsInitialPull = false
   lastWrittenStamp = Math.max(lastWrittenStamp, existing.writtenAt || 0)
   if (active.profile.role !== 'child' && cache.events.length) {
    cache.events = []
    writeCacheRaw(profile.grade, profile.id, cache)
   }
  } else {
   cache = blankProfileCache(active.profile)
   needsInitialPull = true
  }
  applyEnvelope(cache.envelope, { render })
  syncState = cache.conflict ? 'conflict'
   : navigator.onLine === false ? 'offline'
   : (cache.dirty || cache.pending) ? 'pending'
   : cache.revision > 0 ? 'synced' : 'local'
  syncDetail = cache.conflict ? 'Different progress is saved on another device.'
   : navigator.onLine === false ? 'Offline · Using saved progress on this device.'
   : (cache.dirty || cache.pending) ? 'Saved on this device · Ready to sync.'
   : cache.revision > 0 ? 'Synced to your cloud account.' : 'Ready · Saved on this device.'
  renderStatusOnly()
 }

 // Login / register / re-auth handler.
 async function submitAuth(mode, grade, rawName, password, confirm) {
  if (!authAllowed()) throw Error('Cloud accounts work only on https://nilecity.pages.dev.')
  const name = validateUsername(rawName)
  validatePassword(password, mode === 'register' ? confirm : undefined)
  const gen = accountGen
  const credential = await deriveCredential(password, name, grade, gen)
  if (gen !== accountGen) throw Object.assign(Error('Cancelled.'), { stale: true })
  const body = { name, credential }
  const res = await apiCall(grade, mode === 'register' ? 'register' : 'login', { method: 'POST', body })
  if (gen !== accountGen) throw Object.assign(Error('Cancelled.'), { stale: true })
  if (!isObj(res) || !validProfile(res.profile, grade) || !validToken(res.token) || !Number.isInteger(res.expires) || res.expires <= nowSec()) {
   throw Error('Sign-in reply could not be verified.')
  }
  // If re-authenticating inside an expired same-profile session, preserve in-memory state cleanly.
  const sameExpired = active && active.profile.id === res.profile.id && active.grade === res.profile.grade && syncState === 'expired'
  if (!writeSession(res.token, res.expires, res.profile)) {
   throw Error('This browser could not keep your sign-in session.')
  }
  if (sameExpired) {
   active.token = res.token
   active.expires = res.expires
   active.profile = { ...res.profile }
   pendingReauthProfile = null
   syncState = 'pending'
   syncDetail = 'Signed in · Checking cloud progress…'
   renderStatusOnly()
   const nextGen = ++accountGen
   await reconcileWithCloud(nextGen)
   return res.profile
  }
  teardownActiveView(true)
  const nextGen = accountGen
  activateProfile(res.profile, res.token, res.expires, { isResume: false, render: true })
  await reconcileWithCloud(nextGen)
  return res.profile
 }

 async function signOutToGuest() {
  const prev = active ? { id: active.profile.id, grade: active.grade, token: active.token } : null
  teardownActiveView(true)
  clearSession()
  active = null
  cache = null
  pendingReauthProfile = null
  tabConflictRemote = null
  needsInitialPull = false
  autoRetries = 0
  throttleUntil = 0
  syncState = 'guest'
  syncDetail = ''
  restoreGuestSlots()
  if (origHome) origHome()
  // Best-effort remote session revoke (never blocks guest switch, uses captured immutable snapshot).
  if (prev && validToken(prev.token) && authAllowed() && navigator.onLine !== false) {
   apiCall(prev.grade, 'logout', { method: 'POST', token: prev.token, body: { profile: prev.id }, timeoutMs: 6000 }).catch(() => {})
  }
 }

 // Conflict resolution actions (explicit confirmation required, never merges coins).
 function saveSafetyBackup(env) {
  if (!cache) return
  cache.backupSafety = { at: nowSec(), revision: cache.revision, envelope: clone(env) }
 }
 function resolveKeepCloud() {
  if (!active || !cache?.conflict || !validEnvelope(cache.conflict.remoteData)) return
  const remoteEnv = clone(cache.conflict.remoteData)
  const remoteRev = cache.conflict.revision
  const remoteUpd = cache.conflict.updatedAt
  const prevLocal = clone(cache.envelope)
  saveSafetyBackup(prevLocal)
  applyEnvelope(remoteEnv, { render: true })
  cache.envelope = remoteEnv
  cache.revision = remoteRev
  cache.updatedAt = remoteUpd
  cache.seq = (cache.seq || 0) + 1
  cache.dirty = false
  cache.pending = null
  cache.conflict = null
  writeCacheRaw(active.grade, active.profile.id, cache)
  syncState = 'synced'
  syncDetail = 'Loaded cloud progress. Your earlier device copy was kept in browser safety backup.'
  renderStatusOnly()
 }
 async function resolveReplaceCloud() {
  if (!active || !cache?.conflict) return
  const remoteRev = cache.conflict.revision
  if (cache.conflict.remoteData) saveSafetyBackup(cache.conflict.remoteData)
  cache.conflict = null
  cache.pending = {
   mutationId: makeId(),
   baseRevision: remoteRev,
   seq: cache.seq,
   data: clone(cache.envelope),
   attempted: false,
   createdAt: nowSec()
  }
  cache.dirty = true
  writeCacheRaw(active.grade, active.profile.id, cache)
  syncState = 'pending'
  syncDetail = 'Replacing cloud progress with this device…'
  renderStatusOnly()
  await flushSave(accountGen)
 }
 function resolveTabUseOther() {
  if (!active || !tabConflictRemote || !validEnvelope(tabConflictRemote.envelope)) return
  const prev = clone(cache?.envelope)
  cache = clone(tabConflictRemote)
  if (prev) saveSafetyBackup(prev)
  tabConflictRemote = null
  applyEnvelope(cache.envelope, { render: true })
  lastWrittenStamp = Math.max(lastWrittenStamp, cache.writtenAt || 0)
  syncState = cache.conflict ? 'conflict' : (cache.dirty || cache.pending) ? 'pending' : (cache.revision > 0 ? 'synced' : 'local')
  syncDetail = 'Loaded the latest progress from your other tab.'
  renderStatusOnly()
 }
 function resolveTabKeepMine() {
  if (!active || !cache) return
  const otherSeq = tabConflictRemote?.seq || 0
  const otherRev = tabConflictRemote?.revision || 0
  tabConflictRemote = null
  cache.revision = Math.max(cache.revision, otherRev)
  cache.seq = Math.max(cache.seq, otherSeq) + 1
  cache.pending = {
   mutationId: makeId(),
   baseRevision: cache.revision,
   seq: cache.seq,
   data: clone(cache.envelope),
   attempted: false,
   createdAt: nowSec()
  }
  cache.dirty = true
  writeCacheRaw(active.grade, active.profile.id, cache)
  syncState = 'pending'
  syncDetail = 'Keeping this tab’s progress…'
  renderStatusOnly()
  scheduleSync(200)
 }

 // NC1 / NC2 / NC3 Backup & explicit migration (never includes tokens or passwords).
 function buildAccountBackupCode() {
  if (!active || !cache) return ''
  const env = snapshotCurrentEnvelope()
  const payload = {
   version: 1,
   profile: { id: active.profile.id, grade: active.grade, name: active.profile.name },
   core: env.core,
   all: env.all
  }
  return `NC3-g${active.grade}-${active.profile.id} ${JSON.stringify(payload)}`
 }
 function buildAccountBackupText() {
  const lines = [`Nile City · ${active.profile.name} (Grade ${active.grade} account) · ${today()}`]
  if (!isLite() && typeof games !== 'undefined' && typeof report === 'function') {
   lines.push(games.map((_, i) => report(i).join('\n')).join('\n\n'))
  }
  lines.push(buildAccountBackupCode())
  return lines.join('\n')
 }
 function parseImportCode(text) {
  if (!active) throw Error('Sign in first.')
  const raw = String(text ?? '').trim().split('\n').at(-1).trim()
  const m3 = raw.match(/^NC3-g([56])-([A-Za-z0-9_-]{2,64}) (\{.*\})$/)
  if (m3) {
   const grade = +m3[1], id = m3[2]
   if (grade !== active.grade || id !== active.profile.id) {
    throw Error(`This backup belongs to another account (Grade ${grade}). Switch account first.`)
   }
   let parsed
   try { parsed = JSON.parse(m3[3]) } catch { throw Error('A part of the backup is missing. Copy the whole text again.') }
   if (!isObj(parsed) || parsed.version !== 1 || !isObj(parsed.profile) || parsed.profile.id !== id || parsed.profile.grade !== grade) {
    throw Error('This account backup is damaged.')
   }
   const env = makeEnvelope(parsed.core == null ? null : parsed.core, parsed.all)
   if (!validEnvelope(env)) throw Error('This backup is damaged.')
   return { kind: 'NC3', sourceLabel: `${active.profile.name} (Grade ${grade} backup)`, env }
  }
  const m12 = raw.match(/^NC([12])-([01]) (\{.*\})$/)
  if (m12) {
   let parsed
   try { parsed = JSON.parse(m12[3]) } catch { throw Error('A part of the backup is missing. Copy the whole text again.') }
   const ver = m12[1], slot = +m12[2] + 1
   const core = ver === '1' ? parsed : parsed.core
   const all = ver === '1' ? null : parsed.all
   if (ver === '1' && isLite()) throw Error('This older backup has only games that are not on this page.')
   if (core == null ? ver === '1' : !validCore(core)) throw Error('This backup is damaged.')
   if (ver === '2' && (typeof saveSound === 'function' ? !saveSound(all) : !isObj(all))) throw Error('This backup is damaged.')
   const env = makeEnvelope(core == null ? (isLite() ? cache.envelope.core : blankCore()) : core, ver === '2' ? all : {})
   if (!validEnvelope(env)) throw Error('This backup is damaged.')
   return { kind: 'NC' + ver, sourceLabel: `Guest Player ${slot} backup`, env }
  }
  throw Error('This is not a Nile City backup, or a part of it is missing.')
 }
 function applyImportedEnvelope(env) {
  if (!active || !cache) throw Error('Not signed in.')
  const prev = clone(cache.envelope)
  // On the small build, keep existing cloud core intact if backup had core:null.
  const nextEnv = makeEnvelope(env.core == null && isLite() ? cache.envelope.core : env.core, env.all)
  if (!validEnvelope(nextEnv)) throw Error('This backup is damaged.')
  saveSafetyBackup(prev)
  applyEnvelope(nextEnv, { render: true })
  cache.envelope = nextEnv
  cache.seq = (cache.seq || 0) + 1
  cache.dirty = true
  if (!cache.conflict && !needsInitialPull) {
   if (!cache.pending || cache.pending.attempted || inflightSave) {
    // Wait for current attempted/in-flight mutation before switching mutationId if in-flight.
    if (!inflightSave && cache.pending?.attempted) {
     cache.pending = {
      mutationId: makeId(),
      baseRevision: cache.revision,
      seq: cache.seq,
      data: clone(nextEnv),
      attempted: false,
      createdAt: nowSec()
     }
    }
   } else {
    cache.pending.data = clone(nextEnv)
    cache.pending.seq = cache.seq
   }
  }
  writeCacheRaw(active.grade, active.profile.id, cache)
  if (!cache.conflict && syncState !== 'expired' && syncState !== 'tab-conflict') {
   syncState = navigator.onLine === false ? 'offline' : 'pending'
   syncDetail = 'Imported · Saved on this device.'
   renderStatusOnly()
   scheduleSync(300)
  }
 }
 function downloadTextFile(filename, text) {
  const blob = new Blob([text], { type: 'text/plain' })
  const a = document.createElement('a')
  a.href = URL.createObjectURL(blob)
  a.download = filename
  a.click()
  setTimeout(() => URL.revokeObjectURL(a.href), 4000)
 }

 // UI helpers (native <dialog> + MWG accessible forms).
 function statusSummary() {
  if (!active) {
   return {
    state: 'guest',
    text: authAllowed() ? 'Guest mode · Saved on this device only.' : 'Guest mode · Local progress & backup available here.',
    btn: authAllowed() ? 'Sign in' : 'Accounts'
   }
  }
  const gTag = `Grade ${active.grade}`
  const packNote = active.grade === 6 ? ' · Grade 5 pack' : ''
  const who = `${active.profile.name} (${gTag}${packNote})`
  const map = {
   synced: { text: `${who} · Synced`, btn: 'Account' },
   local: { text: `${who} · Saved on device`, btn: 'Account' },
   syncing: { text: `${who} · Syncing…`, btn: 'Account' },
   pending: { text: `${who} · Waiting to sync`, btn: 'Account' },
   offline: { text: `${who} · Offline · Saved on device`, btn: 'Account' },
   conflict: { text: `${who} · Conflict · Choose which to keep`, btn: 'Resolve' },
   'tab-conflict': { text: `${who} · Changed in another tab`, btn: 'Review' },
   expired: { text: `${who} · Session expired`, btn: 'Sign in again' },
   'too-large': { text: `${who} · Save too large for cloud`, btn: 'Account' },
   throttled: { text: `${who} · Sync paused briefly`, btn: 'Account' },
   error: { text: `${who} · Saved on device (sync paused)`, btn: 'Account' }
  }
  return { state: syncState, ...(map[syncState] || map.local) }
 }
 function statusBar() {
  const s = statusSummary()
  return `<div class="na-status-wrap"><div class="na-status" data-state="${esc(s.state)}" role="status" aria-live="polite"><span class="na-status-text"><i class="na-dot" aria-hidden="true"></i><span>${esc(s.text)}</span></span><button type="button" class="pill tiny na-status-btn" id="naStatusBtn" onclick="NileAccount.openDialog()">${esc(s.btn)}</button></div></div>`
 }
 function renderStatusOnly() {
  const el = document.querySelector('.na-status')
  if (el) {
   const s = statusSummary()
   el.dataset.state = s.state
   const txt = el.querySelector('.na-status-text span')
   if (txt) txt.textContent = s.text
   const btn = el.querySelector('#naStatusBtn')
   if (btn) btn.textContent = s.btn
  }
  updateNavButton()
 }
 function updateNavButton() {
  const b = document.querySelector('nav .user')
  if (!b || !active) return
  const safe = esc(active.profile.name)
  b.innerHTML = `<span class="profile">${typeof face === 'function' ? face(0) : ''}</span><span>${safe}</span> <small>G${active.grade}</small><svg width="13" height="12" aria-hidden="true"><path d="M2 3L6.5 8L11 3" fill="none" stroke="${typeof ink === 'string' ? ink : '#172e4d'}" stroke-width="2.3" stroke-linecap="round"/></svg>`
 }

 function ensureDialog() {
  if (dialogEl && dialogEl.isConnected) return dialogEl
  dialogEl = document.createElement('dialog')
  dialogEl.id = 'nileAcctDialog'
  dialogEl.setAttribute('aria-labelledby', 'naDialogTitle')
  dialogEl.addEventListener('close', () => {
   dialogEl.returnValue = ''
   dialogMsg = ''
   dialogMsgKind = ''
   dialogRestoreChecked = ''
   // Ensure no password stays in DOM after close.
   dialogEl.querySelectorAll('input[type="password"]').forEach(i => { i.value = '' })
  })
  document.body.append(dialogEl)
  return dialogEl
 }

 function setMsg(text, kind = '') {
  dialogMsg = text
  dialogMsgKind = kind
  const live = dialogEl?.querySelector('#naLive')
  if (!live) return
  live.textContent = text
  live.className = 'na-live' + (kind === 'err' ? ' na-err' : kind === 'warn' ? ' na-warn' : kind === 'ok' ? ' na-ok' : text ? ' na-note' : '')
 }

 function el(tag, attrs = {}, ...kids) {
  const n = document.createElement(tag)
  for (const [k, v] of Object.entries(attrs)) {
   if (v === undefined || v === null || v === false) continue
   if (k === 'className') n.className = v
   else if (k === 'textContent') n.textContent = v
   else if (k === 'checked' || k === 'required' || k === 'disabled' || k === 'autofocus' || k === 'readOnly') n[k] = !!v
   else n.setAttribute(k, v === true ? '' : String(v))
  }
  for (const kid of kids) {
   if (kid !== undefined && kid !== null && kid !== false) n.append(kid)
  }
  return n
 }

 function gradeFieldset(onChange) {
  const fs = el('fieldset', { className: 'na-fieldset' }, el('legend', { textContent: 'Account grade' }))
  const grid = el('div', { className: 'na-grade-grid' })
  for (const g of [5, 6]) {
   const inp = el('input', { type: 'radio', name: 'naGrade', id: 'naGrade' + g, value: String(g), checked: dialogGrade === g })
   inp.addEventListener('change', () => {
    if (inp.checked) { dialogGrade = g; onChange?.(g) }
   })
   grid.append(el('label', { className: 'na-grade-opt', for: 'naGrade' + g }, inp, `Grade ${g} account`))
  }
  fs.append(grid)
  const note = el('p', { className: 'na-hint', id: 'naGradeNote', textContent: dialogGrade === 6
   ? 'Grade 6 accounts use the current Grade 5 learning pack. Grade 6 lessons are not included here yet.'
   : 'Grade 5 accounts sync the Grade 5 learning pack, games, coins, and clubhouse.' })
  fs.append(note)
  return fs
 }

 function pwField(id, labelText, autoComplete, hintText, enterHint = 'done') {
  const inp = el('input', {
   type: 'password', id, name: id, className: 'na-input',
   autocomplete: autoComplete, required: true, enterkeyhint: enterHint,
   'aria-describedby': hintText ? id + 'Hint ' + id + 'Err' : id + 'Err'
  })
  const toggle = el('button', { type: 'button', className: 'na-pw-toggle', 'aria-pressed': 'false', 'aria-label': 'Show password', textContent: 'Show' })
  toggle.addEventListener('click', () => {
   const show = inp.type === 'password'
   inp.type = show ? 'text' : 'password'
   toggle.setAttribute('aria-pressed', String(show))
   toggle.setAttribute('aria-label', show ? 'Hide password' : 'Show password')
   toggle.textContent = show ? 'Hide' : 'Show'
  })
  const errEl = el('div', { id: id + 'Err', className: 'na-field-err' })
  const wrap = el('div', { className: 'na-field' },
   el('label', { for: id, textContent: labelText }),
   el('div', { className: 'na-pw-row' }, inp, toggle),
   hintText ? el('span', { id: id + 'Hint', className: 'na-hint', textContent: hintText }) : null,
   errEl
  )
  return { wrap, inp, errEl }
 }

 function nameField(defaultVal = '', readOnly = false) {
  const inp = el('input', {
   type: 'text', id: 'naUsername', name: 'username', className: 'na-input',
   autocomplete: 'username', autocorrect: 'off', autocapitalize: 'none', spellcheck: 'false',
   enterkeyhint: 'next', required: true, readOnly, value: defaultVal,
   'aria-describedby': 'naUserHint naUserErr'
  })
  const errEl = el('div', { id: 'naUserErr', className: 'na-field-err' })
  const wrap = el('div', { className: 'na-field' },
   el('label', { for: 'naUsername', textContent: 'Username' }),
   inp,
   el('span', { id: 'naUserHint', className: 'na-hint', textContent: readOnly ? 'Re-enter your password to continue syncing this account.' : '2–40 letters or numbers. Friends: use a nickname, not your full name.' }),
   errEl
  )
  return { wrap, inp, errEl }
 }

 function attachFieldValidation(inp, errEl, checkFn) {
  let touched = false
  inp.addEventListener('blur', () => {
   if (!inp.value) return
   touched = true
   try { checkFn(inp.value); inp.removeAttribute('aria-invalid'); errEl.textContent = '' }
   catch (e) { inp.setAttribute('aria-invalid', 'true'); errEl.textContent = e.message }
  })
  inp.addEventListener('input', () => {
   if (!touched && !inp.getAttribute('aria-invalid')) return
   try { checkFn(inp.value); inp.removeAttribute('aria-invalid'); errEl.textContent = '' }
   catch {}
  })
 }

 function buildHeader(title) {
  const closeBtn = el('button', { type: 'button', className: 'na-close', 'aria-label': 'Close', textContent: '×' })
  closeBtn.addEventListener('click', () => dialogEl.close())
  return el('header', { className: 'na-head' }, el('h1', { id: 'naDialogTitle', textContent: title }), closeBtn)
 }

 function renderAuthView(body) {
  const allowed = authAllowed()
  const live = el('p', { id: 'naLive', role: 'status', 'aria-live': 'polite', className: 'na-live' + (dialogMsgKind ? ' na-' + dialogMsgKind : dialogMsg ? ' na-note' : ''), textContent: dialogMsg })
  if (!allowed) {
   body.append(
    el('p', { className: 'na-note', textContent: 'Cloud accounts work only on https://nilecity.pages.dev. On this address, Nile City stays in Guest mode with progress saved on this device.' }),
    el('p', { textContent: 'You can still switch between Guest Player 1 and Player 2 and save or restore NC1/NC2 backup files from Notes.' }),
    el('div', { className: 'na-actions' },
     el('button', { type: 'button', className: 'na-btn na-btn-primary', textContent: 'Continue as Guest' })
    ),
    live
   )
   body.querySelector('button').addEventListener('click', () => dialogEl.close())
   return
  }

  const reauth = !!(active && syncState === 'expired' && pendingReauthProfile)
  if (reauth) dialogGrade = pendingReauthProfile.grade

  if (!reauth) {
   const gradeFs = gradeFieldset(g => {
    const n = body.querySelector('#naGradeNote')
    if (n) n.textContent = g === 6
     ? 'Grade 6 accounts use the current Grade 5 learning pack. Grade 6 lessons are not included here yet.'
     : 'Grade 5 accounts sync the Grade 5 learning pack, games, coins, and clubhouse.'
   })
   body.append(gradeFs)

   const tabs = el('div', { className: 'na-tabs', role: 'group', 'aria-label': 'Account options' })
   const mkTab = (id, label, extra = '') => {
    const b = el('button', { type: 'button', className: 'na-tab ' + extra, 'aria-pressed': String(dialogAuthTab === id), textContent: label })
    b.addEventListener('click', () => {
     if (id === 'guest') { dialogEl.close(); return }
     dialogAuthTab = id
     dialogMsg = ''
     dialogMsgKind = ''
     renderDialog()
    })
    return b
   }
   tabs.append(mkTab('login', 'Log in'), mkTab('register', 'Create account'), mkTab('guest', 'Guest', 'na-tab-guest'))
   body.append(tabs)
  } else {
   body.append(el('p', { className: 'na-warn', textContent: `Your session for ${pendingReauthProfile.name} (Grade ${pendingReauthProfile.grade}) expired. Unsent changes are still safe on this device. Sign in again to sync them.` }))
  }

  const isReg = !reauth && dialogAuthTab === 'register'
  const formEl = el('form', { className: 'na-form', method: 'post', novalidate: true, 'aria-labelledby': 'naDialogTitle' })
  const nf = nameField(reauth ? pendingReauthProfile.name : '', reauth)
  const pf = pwField('naPassword', isReg ? 'Choose password' : 'Password', isReg ? 'new-password' : 'current-password', isReg ? '2–128 characters. A longer password is safer.' : '', isReg ? 'next' : 'done')
  let cf = null
  if (isReg) cf = pwField('naConfirm', 'Confirm password', 'new-password', '', 'done')

  attachFieldValidation(nf.inp, nf.errEl, v => validateUsername(v))
  attachFieldValidation(pf.inp, pf.errEl, v => validatePassword(v))
  if (cf) attachFieldValidation(cf.inp, cf.errEl, v => validatePassword(pf.inp.value, v))

  formEl.append(nf.wrap, pf.wrap)
  if (cf) formEl.append(cf.wrap)

  const submitBtn = el('button', { type: 'submit', className: 'na-btn na-btn-primary', textContent: reauth ? 'Sign in again' : isReg ? 'Create account' : 'Log in' })
  formEl.append(submitBtn)

  if (isReg) {
   formEl.append(el('p', { className: 'na-hint', textContent: 'No email is collected. Friend accounts keep progress private and are not shown in the family dashboard.' }))
  } else {
   formEl.append(el('p', { className: 'na-hint', textContent: 'Your password never leaves this browser. Only a derived key is sent.' }))
  }

  formEl.addEventListener('submit', async e => {
   e.preventDefault()
   if (dialogBusy) return
   let firstBad = null
   try { validateUsername(nf.inp.value); nf.inp.removeAttribute('aria-invalid'); nf.errEl.textContent = '' }
   catch (err) { nf.inp.setAttribute('aria-invalid', 'true'); nf.errEl.textContent = err.message; firstBad ??= nf.inp }
   try { validatePassword(pf.inp.value); pf.inp.removeAttribute('aria-invalid'); pf.errEl.textContent = '' }
   catch (err) { pf.inp.setAttribute('aria-invalid', 'true'); pf.errEl.textContent = err.message; firstBad ??= pf.inp }
   if (cf) {
    try { validatePassword(pf.inp.value, cf.inp.value); cf.inp.removeAttribute('aria-invalid'); cf.errEl.textContent = '' }
    catch (err) { cf.inp.setAttribute('aria-invalid', 'true'); cf.errEl.textContent = err.message; firstBad ??= cf.inp }
   }
   if (firstBad) { firstBad.focus(); return }

   const u = nf.inp.value.trim(), pw = pf.inp.value, cfv = cf ? cf.inp.value : undefined
   // Clear password inputs immediately after reading so plaintext does not linger in the DOM.
   pf.inp.value = ''
   if (cf) cf.inp.value = ''
   dialogBusy = true
   submitBtn.disabled = true
   setMsg(isReg ? 'Creating your account…' : 'Signing in…', '')
   try {
    await submitAuth(isReg ? 'register' : 'login', dialogGrade, u, pw, cfv)
    dialogBusy = false
    dialogMode = cache?.conflict ? 'conflict' : 'panel'
    dialogMsg = cache?.conflict ? 'Another device saved newer progress.' : (isReg ? 'Account created and ready.' : 'Signed in.')
    dialogMsgKind = cache?.conflict ? 'warn' : 'ok'
    renderDialog()
   } catch (err) {
    dialogBusy = false
    submitBtn.disabled = false
    if (!err?.stale) setMsg(err.message || 'Could not sign in. Try again.', 'err')
   }
  })

  body.append(formEl, live)
  if (reauth) {
   const row = el('div', { className: 'na-actions' })
   const exp = el('button', { type: 'button', className: 'na-btn', textContent: 'Export local backup' })
   exp.addEventListener('click', () => { dialogMode = 'backup'; renderDialog() })
   const out = el('button', { type: 'button', className: 'na-btn na-btn-danger', textContent: 'Switch to Guest' })
   out.addEventListener('click', () => { dialogMode = 'signout'; renderDialog() })
   row.append(exp, out)
   body.append(row)
  }
  setTimeout(() => { (reauth ? pf.inp : nf.inp).focus({ preventScroll: true }) }, 0)
 }

 function renderPanelView(body) {
  if (!active || !cache) { dialogMode = 'auth'; renderAuthView(body); return }
  const live = el('p', { id: 'naLive', role: 'status', 'aria-live': 'polite', className: 'na-live' + (dialogMsgKind ? ' na-' + dialogMsgKind : dialogMsg ? ' na-note' : ''), textContent: dialogMsg })
  const card = el('section', { className: 'na-card' })
  const meta = el('div', { className: 'na-meta' },
   el('span', { className: 'na-pill', textContent: `Grade ${active.grade} account` }),
   el('span', { className: 'na-pill', textContent: active.profile.role === 'child' ? 'Family account' : 'Friend account' }),
   el('span', { className: 'na-pill', textContent: `Rev ${cache.revision}` })
  )
  card.append(el('strong', { textContent: active.profile.name }), meta)
  if (active.grade === 6) {
   card.append(el('p', { className: 'na-hint', textContent: 'Playing the current Grade 5 learning pack. Grade 6 lessons are not included here yet.' }))
  }
  if (active.profile.role === 'friend') {
   card.append(el('p', { className: 'na-hint', textContent: 'Your progress syncs privately. Friend activity is not sent to the family dashboard.' }))
  }
  card.append(el('p', { textContent: `${syncDetail || 'Saved on this device.'} · ${countLessons(cache.envelope.all)} finished lessons · ${countCoins(cache.envelope.all)} coins.` }))
  if (cache.updatedAt) card.append(el('small', { className: 'na-hint', textContent: 'Last cloud save: ' + fmtTime(cache.updatedAt) }))
  body.append(card)

  if (syncState === 'expired') {
   const b = el('button', { type: 'button', className: 'na-btn na-btn-warn', textContent: 'Sign in again to sync' })
   b.addEventListener('click', () => { dialogMode = 'auth'; renderDialog() })
   body.append(b)
  }
  if (syncState === 'conflict') {
   const b = el('button', { type: 'button', className: 'na-btn na-btn-warn', textContent: 'Resolve sync conflict' })
   b.addEventListener('click', () => { dialogMode = 'conflict'; renderDialog() })
   body.append(b)
  }
  if (syncState === 'tab-conflict') {
   const b = el('button', { type: 'button', className: 'na-btn na-btn-warn', textContent: 'Review other tab changes' })
   b.addEventListener('click', () => { dialogMode = 'tab-conflict'; renderDialog() })
   body.append(b)
  }

  const actions = el('div', { className: 'na-actions' })
  if (syncState !== 'expired' && syncState !== 'conflict' && syncState !== 'tab-conflict') {
   const syncBtn = el('button', { type: 'button', className: 'na-btn na-btn-primary', textContent: 'Sync now' })
   syncBtn.addEventListener('click', async () => {
    autoRetries = 0
    syncBtn.disabled = true
    await flushAll(accountGen, { manual: true })
    syncBtn.disabled = false
    setMsg(syncDetail, syncState === 'synced' ? 'ok' : ['error', 'too-large', 'conflict'].includes(syncState) ? 'warn' : '')
   })
   actions.append(syncBtn)
  }
  const bkBtn = el('button', { type: 'button', className: 'na-btn', textContent: 'Back up / Restore' })
  bkBtn.addEventListener('click', () => { dialogMode = 'backup'; renderDialog() })
  const impGuestBtn = el('button', { type: 'button', className: 'na-btn', textContent: 'Import guest slot' })
  impGuestBtn.addEventListener('click', () => { dialogMode = 'guest-import'; renderDialog() })
  const outBtn = el('button', { type: 'button', className: 'na-btn na-btn-danger', textContent: 'Sign out' })
  outBtn.addEventListener('click', () => {
   if (cache.dirty || cache.pending || cache.conflict) { dialogMode = 'signout'; renderDialog() }
   else signOutToGuest().then(() => dialogEl.close())
  })
  actions.append(bkBtn, impGuestBtn, outBtn)
  body.append(actions, live)
 }

 function renderConflictView(body) {
  if (!active || !cache?.conflict) { dialogMode = 'panel'; renderPanelView(body); return }
  const c = cache.conflict
  const live = el('p', { id: 'naLive', role: 'status', 'aria-live': 'polite', className: 'na-live' + (dialogMsgKind ? ' na-' + dialogMsgKind : dialogMsg ? ' na-note' : ''), textContent: dialogMsg })
  body.append(
   el('p', { className: 'na-warn', textContent: 'This account has different progress on this device and in the cloud. Neither version has been deleted, and coins are never merged.' }),
   el('div', { className: 'na-compare' },
    el('div', {},
     el('strong', { textContent: 'This device' }),
     el('span', { textContent: `${countCoins(cache.envelope.all)} coins` }),
     el('span', { textContent: `${countLessons(cache.envelope.all)} finished lessons` }),
     el('small', { className: 'na-hint', textContent: `Based on rev ${cache.pending?.baseRevision ?? cache.revision}` })
    ),
    el('div', {},
     el('strong', { textContent: 'Cloud' }),
     el('span', { textContent: c.remoteData ? `${countCoins(c.remoteData.all)} coins` : 'Loading details…' }),
     el('span', { textContent: c.remoteData ? `${countLessons(c.remoteData.all)} finished lessons` : `Revision ${c.revision}` }),
     el('small', { className: 'na-hint', textContent: c.updatedAt ? fmtTime(c.updatedAt) : `Revision ${c.revision}` })
    )
   )
  )
  const expBtn = el('button', { type: 'button', className: 'na-btn', textContent: '1. Export local backup first' })
  expBtn.addEventListener('click', () => {
   downloadTextFile(`nile-city-g${active.grade}-${active.profile.id}-conflict-${today()}.txt`, buildAccountBackupText())
   setMsg('Backup file saved. Both versions are still here.', 'ok')
  })
  const confirmBox = el('div', { className: 'na-section' })
  const askConfirm = (label, warnText, onYes) => {
   const yes = el('button', { type: 'button', className: 'na-btn na-btn-warn', textContent: label })
   const cancel = el('button', { type: 'button', className: 'na-btn', autofocus: true, textContent: 'Cancel' })
   cancel.addEventListener('click', () => confirmBox.replaceChildren())
   yes.addEventListener('click', async () => {
    yes.disabled = true
    await onYes()
    dialogMode = cache?.conflict ? 'conflict' : 'panel'
    dialogMsg = syncDetail
    dialogMsgKind = cache?.conflict ? 'warn' : 'ok'
    renderDialog()
   })
   confirmBox.replaceChildren(el('p', { className: 'na-warn', textContent: warnText }), el('div', { className: 'na-actions' }, cancel, yes))
  }
  const keepCloud = el('button', { type: 'button', className: 'na-btn na-btn-primary', disabled: !c.remoteData, textContent: '2. Keep cloud progress' })
  keepCloud.addEventListener('click', () => askConfirm('Yes, keep cloud', 'Replace what is on this device with cloud progress? A safety copy stays in this browser.', resolveKeepCloud))
  const replaceCloud = el('button', { type: 'button', className: 'na-btn na-btn-danger', textContent: '3. Replace cloud with this device' })
  replaceCloud.addEventListener('click', () => askConfirm('Yes, replace cloud', `Replace cloud revision ${c.revision} with this device’s progress?`, resolveReplaceCloud))
  body.append(el('div', { className: 'na-actions' }, expBtn, keepCloud, replaceCloud), confirmBox, live)
 }

 function renderTabConflictView(body) {
  const live = el('p', { id: 'naLive', role: 'status', 'aria-live': 'polite', className: 'na-live' })
  body.append(
   el('p', { className: 'na-warn', textContent: 'This account changed in another open tab. To keep both copies safe, syncing paused here.' }),
   el('div', { className: 'na-actions' },
    (() => {
     const b = el('button', { type: 'button', className: 'na-btn', textContent: 'Export this tab backup' })
     b.addEventListener('click', () => {
      downloadTextFile(`nile-city-g${active.grade}-${active.profile.id}-tab-${today()}.txt`, buildAccountBackupText())
      setMsg('Backup file saved.', 'ok')
     })
     return b
    })(),
    (() => {
     const b = el('button', { type: 'button', className: 'na-btn na-btn-primary', textContent: 'Load other tab’s progress' })
     b.addEventListener('click', () => { resolveTabUseOther(); dialogMode = 'panel'; dialogMsg = syncDetail; dialogMsgKind = 'ok'; renderDialog() })
     return b
    })(),
    (() => {
     const b = el('button', { type: 'button', className: 'na-btn na-btn-danger', textContent: 'Keep this tab’s progress' })
     b.addEventListener('click', () => { resolveTabKeepMine(); dialogMode = 'panel'; dialogMsg = syncDetail; dialogMsgKind = 'ok'; renderDialog() })
     return b
    })()
   ),
   live
  )
 }

 function renderBackupView(body) {
  if (!active || !cache) { dialogMode = 'auth'; renderAuthView(body); return }
  const back = el('button', { type: 'button', className: 'na-btn', textContent: '← Back to account' })
  back.addEventListener('click', () => { dialogMode = 'panel'; dialogMsg = ''; dialogMsgKind = ''; renderDialog() })
  const expText = buildAccountBackupText()
  const expArea = el('textarea', { className: 'na-backup-box', readOnly: true, 'aria-label': 'Account backup text', spellcheck: 'false' })
  expArea.value = expText
  const copyBtn = el('button', { type: 'button', className: 'na-btn', textContent: 'Copy text' })
  copyBtn.addEventListener('click', async () => {
   expArea.select()
   try { await navigator.clipboard.writeText(expText); setMsg('Copied.', 'ok') }
   catch { setMsg('Use your device Copy command on the highlighted text.', '') }
  })
  const dlBtn = el('button', { type: 'button', className: 'na-btn na-btn-primary', textContent: 'Save as a file' })
  dlBtn.addEventListener('click', () => {
   downloadTextFile(`nile-city-g${active.grade}-${active.profile.id}-${today()}.txt`, expText)
   setMsg('Backup file saved.', 'ok')
  })

  const impArea = el('textarea', { id: 'naImportBox', className: 'na-backup-box', spellcheck: 'false', 'aria-label': 'Paste backup text to restore or import', placeholder: 'Paste NC3 account backup or NC1/NC2 guest backup…' })
  const fileInp = el('input', { type: 'file', accept: '.txt,text/plain' })
  const fileLbl = el('label', { className: 'na-btn na-file-label' }, 'Choose file', fileInp)
  const checkBtn = el('button', { type: 'button', className: 'na-btn na-btn-primary', textContent: 'Preview import' })
  const live = el('p', { id: 'naLive', role: 'status', 'aria-live': 'polite', className: 'na-live' + (dialogMsgKind ? ' na-' + dialogMsgKind : dialogMsg ? ' na-note' : ''), textContent: dialogMsg })
  const resetImp = () => { dialogRestoreChecked = ''; checkBtn.textContent = 'Preview import' }
  impArea.addEventListener('input', resetImp)
  fileInp.addEventListener('change', async () => {
   const f = fileInp.files?.[0]
   if (!f) return
   resetImp()
   impArea.value = await f.text()
   checkBtn.click()
  })
  checkBtn.addEventListener('click', () => {
   try {
    const parsed = parseImportCode(impArea.value)
    if (dialogRestoreChecked !== impArea.value) {
     dialogRestoreChecked = impArea.value
     setMsg(`Preview (${parsed.sourceLabel}): ${countLessons(parsed.env.all)} finished lessons and ${countCoins(parsed.env.all)} coins. Replace progress in ${active.profile.name} (Grade ${active.grade})? Original backup stays unchanged.`, 'warn')
     checkBtn.textContent = `Yes, import into ${active.profile.name}`
     return
    }
    applyImportedEnvelope(parsed.env)
    dialogRestoreChecked = ''
    checkBtn.textContent = 'Preview import'
    setMsg('Imported. A safety copy of the previous progress stays in this browser.', 'ok')
   } catch (e) {
    resetImp()
    setMsg(e.message + ' Nothing was changed.', 'err')
   }
  })

  body.append(
   el('div', { className: 'na-actions' }, back),
   el('section', { className: 'na-section' },
    el('h2', { textContent: 'Back up this account' }),
    el('p', { className: 'na-hint', textContent: `Linked to ${active.profile.name} (Grade ${active.grade}). No password or sign-in token is included.` }),
    expArea,
    el('div', { className: 'na-actions' }, copyBtn, dlBtn)
   ),
   el('section', { className: 'na-section' },
    el('h2', { textContent: 'Restore or import a backup' }),
    el('p', { className: 'na-hint', textContent: 'Accepts this account’s NC3 backup, or an NC1/NC2 guest backup with preview first.' }),
    el('div', { className: 'na-actions' }, fileLbl),
    impArea,
    el('div', { className: 'na-actions' }, checkBtn)
   ),
   live
  )
 }

 function renderGuestImportView(body) {
  if (!active || !cache) { dialogMode = 'auth'; renderAuthView(body); return }
  const back = el('button', { type: 'button', className: 'na-btn', textContent: '← Back to account' })
  back.addEventListener('click', () => { dialogMode = 'panel'; dialogMsg = ''; dialogMsgKind = ''; renderDialog() })
  const live = el('p', { id: 'naLive', role: 'status', 'aria-live': 'polite', className: 'na-live' })
  const confirmBox = el('div', { className: 'na-section' })
  body.append(
   el('div', { className: 'na-actions' }, back),
   el('p', { className: 'na-note', textContent: 'Guest slots on this device are never uploaded automatically. Preview a slot before copying it into your cloud account. The original guest slot stays untouched.' })
  )
  for (const p of [0, 1]) {
   const slot = readGuestSlot(p)
   const card = el('div', { className: 'na-card' },
    el('strong', { textContent: `Guest Player ${p + 1}` }),
    el('span', { textContent: `${countLessons(slot.all)} finished lessons · ${countCoins(slot.all)} coins` })
   )
   const btn = el('button', { type: 'button', className: 'na-btn', textContent: `Preview Player ${p + 1}` })
   btn.addEventListener('click', () => {
    const env = makeEnvelope(slot.core == null ? (isLite() ? cache.envelope.core : blankCore()) : slot.core, slot.all)
    if (!validEnvelope(env)) { setMsg(`Guest Player ${p + 1} data could not be verified.`, 'err'); return }
    const cancel = el('button', { type: 'button', className: 'na-btn', autofocus: true, textContent: 'Cancel' })
    const yes = el('button', { type: 'button', className: 'na-btn na-btn-warn', textContent: `Yes, copy into ${active.profile.name}` })
    cancel.addEventListener('click', () => confirmBox.replaceChildren())
    yes.addEventListener('click', () => {
     try {
      applyImportedEnvelope(env)
      confirmBox.replaceChildren()
      setMsg(`Copied Guest Player ${p + 1} into ${active.profile.name}. Guest Player ${p + 1} was kept untouched.`, 'ok')
     } catch (e) {
      setMsg(e.message + ' Nothing was changed.', 'err')
     }
    })
    confirmBox.replaceChildren(
     el('p', { className: 'na-warn', textContent: `Copy Guest Player ${p + 1} (${countLessons(env.all)} finished lessons, ${countCoins(env.all)} coins) into ${active.profile.name} (Grade ${active.grade})? This replaces this account’s current progress on this device; a safety copy is kept locally.` }),
     el('div', { className: 'na-actions' }, cancel, yes)
    )
   })
   card.append(btn)
   body.append(card)
  }
  body.append(confirmBox, live)
 }

 function renderSignoutView(body) {
  body.append(
   el('p', { className: 'na-warn', textContent: 'You have changes saved on this device that have not finished syncing yet. They stay saved locally for this account when you sign back in.' }),
   el('div', { className: 'na-actions' },
    (() => {
     const b = el('button', { type: 'button', className: 'na-btn', autofocus: true, textContent: 'Stay signed in' })
     b.addEventListener('click', () => { dialogMode = 'panel'; renderDialog() })
     return b
    })(),
    (() => {
     const b = el('button', { type: 'button', className: 'na-btn na-btn-primary', textContent: 'Export backup first' })
     b.addEventListener('click', () => {
      downloadTextFile(`nile-city-g${active.grade}-${active.profile.id}-${today()}.txt`, buildAccountBackupText())
      dialogMsg = 'Backup file saved.'
      dialogMsgKind = 'ok'
      renderDialog()
     })
     return b
    })(),
    (() => {
     const b = el('button', { type: 'button', className: 'na-btn na-btn-danger', textContent: 'Sign out to Guest' })
     b.addEventListener('click', async () => {
      await signOutToGuest()
      dialogEl.close()
     })
     return b
    })()
   )
  )
 }

 function renderDialog() {
  const dlg = ensureDialog()
  const titles = {
   auth: active && syncState === 'expired' ? 'Sign in again' : 'Nile City account',
   panel: 'Your account',
   conflict: 'Sync conflict',
   'tab-conflict': 'Open in another tab',
   backup: 'Backup & import',
   'guest-import': 'Import guest slot',
   signout: 'Unsent changes'
  }
  const body = el('div', { className: 'na-body' })
  if (dialogMode === 'panel') renderPanelView(body)
  else if (dialogMode === 'conflict') renderConflictView(body)
  else if (dialogMode === 'tab-conflict') renderTabConflictView(body)
  else if (dialogMode === 'backup') renderBackupView(body)
  else if (dialogMode === 'guest-import') renderGuestImportView(body)
  else if (dialogMode === 'signout') renderSignoutView(body)
  else renderAuthView(body)
  dlg.replaceChildren(buildHeader(titles[dialogMode] || 'Account'), body)
 }

 function openDialog(mode) {
  dialogMsg = ''
  dialogMsgKind = ''
  dialogRestoreChecked = ''
  if (mode) dialogMode = mode
  else if (active) dialogMode = syncState === 'expired' ? 'auth' : syncState === 'conflict' ? 'conflict' : syncState === 'tab-conflict' ? 'tab-conflict' : 'panel'
  else dialogMode = 'auth'
  const dlg = ensureDialog()
  renderDialog()
  if (!dlg.open) dlg.showModal()
 }

 // Wrap existing host functions (guest mode stays identical to before).
 if (origSave) {
  save = function () {
   if (active) { persistAccountLocal(); return }
   origSave()
   captureGuestFromMemory()
  }
 }
 if (origSaveClub) {
  saveClub = function () {
   if (active) { persistAccountLocal(); return }
   origSaveClub()
   captureGuestFromMemory()
  }
 }
 if (origNav) {
  nav = function () {
   origNav()
   updateNavButton()
  }
 }
 if (origSwitchPlayer) {
  switchPlayer = function (p) {
   if (active) { openDialog('panel'); return }
   origSwitchPlayer(p)
  }
 }
 if (origProfiles) {
  profiles = function () {
   if (active) { openDialog(); return }
   origProfiles()
   // Keep Player 1 and Player 2 as the first two dialog .choice buttons for guest compatibility.
   const pop = typeof modal !== 'undefined' ? modal.querySelector('.popbody') : null
   if (!pop) return
   const foot = el('div', { className: 'na-guest-acct' },
    el('p', { className: 'na-hint', textContent: authAllowed()
     ? 'Use a Grade 5 or Grade 6 Study Hub account to sync privately across devices.'
     : 'Cloud accounts work on https://nilecity.pages.dev. Guest players stay saved on this device.' })
   )
   const b = el('button', { type: 'button', className: 'na-btn na-btn-primary', textContent: authAllowed() ? 'Sign in or create account' : 'About cloud accounts' })
   b.addEventListener('click', () => { modal.close(); openDialog('auth') })
   foot.append(b)
   pop.append(foot)
  }
 }
 if (origTransfer) {
  transfer = function (restore) {
   if (active) { openDialog('backup'); return }
   return origTransfer(restore)
  }
 }
 if (origPilotNotes) {
  pilotNotes = function () {
   origPilotNotes()
   if (active && typeof modal !== 'undefined') {
    const h = modal.querySelector('#ptitle')
    if (h) h.textContent = `${active.profile.name} · Learn Mode`
   }
  }
 }
 if (origMidReport) {
  midReport = function () {
   origMidReport()
   if (active && typeof modal !== 'undefined') {
    const h = modal.querySelector('#ptitle')
    if (h) h.textContent = `${active.profile.name} · Revision`
   }
  }
 }

 // Cross-tab storage listener.
 window.addEventListener('storage', e => {
  if (!active || !cache || e.key !== cacheKey(active.grade, active.profile.id)) return
  const remote = parseJson(e.newValue, null)
  if (!isObj(remote) || remote.v !== 1 || remote.writer === tabId || !validEnvelope(remote.envelope)) return
  if (cache.dirty) {
   tabConflictRemote = remote
   syncState = 'tab-conflict'
   syncDetail = 'Progress changed in another open tab.'
   cancelTimers()
   renderStatusOnly()
   if (dialogEl?.open && dialogMode === 'panel') { dialogMode = 'tab-conflict'; renderDialog() }
   return
  }
  if ((remote.revision || 0) >= cache.revision && (remote.seq || 0) >= cache.seq) {
   cache = remote
   lastWrittenStamp = Math.max(lastWrittenStamp, remote.writtenAt || 0)
   try { applyEnvelope(cache.envelope, { render: typeof rView !== 'undefined' && rView === 'learn' }) } catch {}
   syncState = cache.conflict ? 'conflict' : (cache.dirty || cache.pending) ? 'pending' : (cache.revision > 0 ? 'synced' : 'local')
   syncDetail = 'Updated from another tab.'
   renderStatusOnly()
  }
 })

 window.addEventListener('online', () => {
  if (!active || !active.token) return
  autoRetries = 0
  if (syncState === 'offline' || syncState === 'error' || syncState === 'pending') {
   if (needsInitialPull) resumeOnlineCheck(accountGen)
   else flushAll(accountGen)
  }
 })
 window.addEventListener('offline', () => {
  if (!active) return
  if (!['conflict', 'tab-conflict', 'expired', 'too-large'].includes(syncState)) {
   syncState = 'offline'
   syncDetail = 'Offline · Changes saved on this device.'
   renderStatusOnly()
  }
 })

 // Capture initial guest state, then resume ONLY a valid non-expired session on canonical origin.
 captureGuestFromMemory()
 const existingSession = readSession()
 if (existingSession) {
  activateProfile(existingSession.profile, existingSession.token, existingSession.expires, { isResume: true, render: false })
  if (navigator.onLine !== false) {
   const gen = accountGen
   setTimeout(() => { if (gen === accountGen) resumeOnlineCheck(gen) }, 0)
  }
 }

 window.NileAccount = Object.freeze({
  gen: () => accountGen,
  isSignedIn: () => !!active,
  getProfile: () => active ? { ...active.profile } : null,
  getState: () => ({
   state: syncState,
   detail: syncDetail,
   revision: cache?.revision ?? 0,
   updatedAt: cache?.updatedAt ?? null,
   dirty: !!cache?.dirty,
   hasConflict: !!cache?.conflict,
   pendingEvents: cache?.events?.length ?? 0,
   authAllowed: authAllowed()
  }),
  statusBar,
  openDialog,
  recordEvent,
  syncNow: () => flushAll(accountGen, { manual: true }),
  signOut: signOutToGuest,
  deriveCredential,
  validateUsername,
  validatePassword,
  buildAccountBackupCode,
  parseImportCode,
  CANONICAL_ORIGIN,
  API_BASES
 })
})()
