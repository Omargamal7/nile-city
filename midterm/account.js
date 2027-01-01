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
 const LEGACY_SESSION_KEY = 'nileAccount.v1.session'
 const PACK_GRADE = typeof openPack !== 'undefined' ? Number(openPack.grade) : 5
 // Separate grade route sessions avoid silently using a sibling's account.
 // Preserve existing Grade 5 sessions and allow a matching legacy Grade 6 session to carry over.
 const SESSION_KEY = PACK_GRADE === 6 ? LEGACY_SESSION_KEY + '.g6' : LEGACY_SESSION_KEY
 const CACHE_PREFIX = 'nileAccount.v1.cache.'
 const LOCK_PREFIX = 'nileAccount.v1.lock.'
 const TAB_JOURNAL_PREFIX = 'nileAccount.v1.tab.'
 const SAFETY_ARCHIVE_PREFIX = 'nileAccount.v1.safety.'
 const MAX_SAFETY_ARCHIVES = 6
 const MAX_DATA_BYTES = 512 * 1024
 const MAX_BODY_BYTES = 516 * 1024
 const MAX_EVENTS_BATCH = 20
 const MAX_EVENTS_QUEUE = 100
 const MAX_SENT_EVENT_IDS = 200
 const MAX_AUTO_RETRIES = 2
 const validStudyReceipt = r => isObj(r) && Object.keys(r).length===4 && validId(r.profile) && validGrade(r.grade) && Number.isSafeInteger(r.total) && r.total>=0 && r.total<1e9 && /^[a-f0-9]{64}$/.test(r.proof)
 const studyTotal = env => env?.all?.house?.studyCredits?.total ?? 0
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

 const safeGet = (store, k) => { try { return window[store].getItem(k) } catch { return null } }
 const safeSet = (store, k, v) => { try { window[store].setItem(k, v); return true } catch { return false } }
 const safeDel = (store, k) => { try { window[store].removeItem(k); return true } catch { return false } }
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
 function validPilotsBox(p) {
  if (p === undefined) return true
  if (!isObj(p)) return false
  for (const [k, d] of Object.entries(p)) {
   if (badKey(k) || !isObj(d)) return false
   if (k === 'pair' && (typeof d.at !== 'string' || !d.at || d.at.length >= 200 || !isObj(d.run) || !isObj(d.school))) return false
   if (d.at !== undefined && (typeof d.at !== 'string' || !isObj(d.run) || !isObj(d.school))) return false
   if (d.run !== undefined && !isObj(d.run)) return false
   if (d.school !== undefined && !isObj(d.school)) return false
  }
  return true
 }
 function validMidBox(m) {
  if (m === undefined) return true
  if (!isObj(m)) return false
  return ['marks', 'later', 'notes', 'pages'].every(k => isObj(m[k]))
   && (m.peek === undefined || isObj(m.peek))
 }
 function validEnvelope(env) {
  if (!isObj(env) || env.version !== 1) return false
  if (env.core !== null && env.core !== undefined && !validCore(env.core)) return false
  if (!isObj(env.all)) return false
  if (env.all.house?.zooRewardTotal!==undefined&&(!Number.isSafeInteger(env.all.house.zooRewardTotal)||env.all.house.zooRewardTotal<0))return false
  if (env.all.house?.blockGardenLevel!==undefined&&(!Number.isInteger(env.all.house.blockGardenLevel)||env.all.house.blockGardenLevel<0||env.all.house.blockGardenLevel>3))return false
  if (env.all.house?.studyCredits !== undefined && !validStudyReceipt(env.all.house.studyCredits)) return false
  if (!validMidBox(env.all.mid)) return false
  if (!validPilotsBox(env.all.pilots)) return false
  if (env.all.packs !== undefined) {
   if (!isObj(env.all.packs)) return false
   for (const [pk, pv] of Object.entries(env.all.packs)) {
    if (badKey(pk) || !isObj(pv) || !validMidBox(pv.mid) || !validPilotsBox(pv.pilots)) return false
   }
  }
  return typeof saveSound === 'function' ? !!saveSound(env.all) : true
 }
 const cleanCore = c => c == null ? null : { log: clone(c.log), plays: clone(c.plays), shop: c.shop }
 const makeEnvelope = (core, all) => ({ version: 1, core: core == null ? null : cleanCore(core), all: clone(all || {}) })

 function cleanEvent(ev) {
  if (!isObj(ev)) return null
  const id = typeof ev.id === 'string' ? ev.id : makeId()
  if (!validMutationId(id)) return null
  if (!['lesson', 'game', 'clubhouse'].includes(ev.kind)) return null
  if (typeof ev.action !== 'string') return null
  const action = ev.action.trim().toLowerCase().replace(/_/g, '-')
  if (!/^[a-z][a-z0-9-]{0,47}$/.test(action)) return null
  if (typeof ev.code !== 'string' || !/^[A-Za-z0-9][A-Za-z0-9._:/-]{0,119}$/.test(ev.code)) return null
  const label = String(ev.label ?? '').replace(/[\u0000-\u001f\u007f]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 120).trim()
  if (!label || label.length > 120 || /[\u0000-\u001f\u007f]/.test(label)) return null
  const out = { id, kind: ev.kind, action, code: ev.code, label }
  const hasC = ev.correct !== undefined && ev.correct !== null
  const hasT = ev.total !== undefined && ev.total !== null
  if (hasC || hasT) {
   if (!hasC || !hasT) return null
   const c = Number(ev.correct), t = Number(ev.total)
   if (!Number.isInteger(c) || !Number.isInteger(t) || c < 0 || c > t || t > 10000) return null
   out.correct = c
   out.total = t
  }
  return out
 }

 const cacheKey = (grade, id) => CACHE_PREFIX + 'g' + grade + '.' + id
 const lockKey = (grade, id) => LOCK_PREFIX + 'g' + grade + '.' + id
 const tabJournalKey = (grade, id) => TAB_JOURNAL_PREFIX + tabId + '.g' + grade + '.' + id
 const legacyCoreKey = p => typeof key === 'function' ? key(p) : 'nileClub.v1.' + p
 const legacyAllKey = p => typeof gradeGuestKey === 'function' ? gradeGuestKey(isLite() ? 'nilePilot.' : 'nileClub.extra.', p) : (isLite() ? 'nilePilot.' + p : 'nileClub.extra.' + p)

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
 let authGen = 0
 let authExpired = false
 let activePwRefs = []
 let active = null          // { profile, token, expires, grade }
 const hasValidBearer = () => !!(active && !authExpired && validToken(active.token) && Number.isInteger(active.expires) && active.expires > nowSec())
 let cache = null           // per-profile persisted cache object
 let syncState = 'guest'    // guest | local | syncing | synced | offline | pending | conflict | tab-conflict | expired | too-large | throttled | error
 let syncDetail = ''
 let lastWrittenStamp = 0
 let localWriteFailed = false
 let gardenPurchase = null
 let inflightSave = null    // { gen, profileId, grade, mutationId, baseRevision, seq }
 let inflightEvents = null  // { gen, profileId, grade, sentIds }
 let rewardCheck = null
 let rewardCheckedGen = -1
 let rewardCheckedAt = 0
 let syncTimer = 0
 let retryTimer = 0
 let autoRetries = 0
 let throttleUntil = 0
 let needsInitialPull = false
 let guestCache = null      // fallback snapshot of guest slots if localStorage fails
 let guestStorageFailed = false
 let tabConflictRemote = null
 let dialogEl = null
 let dialogMode = 'auth'    // auth | panel | conflict | tab-conflict | backup | signout | guest-import
 let dialogAuthTab = 'login'
 let dialogGrade = PACK_GRADE === 6 ? 6 : 5
 let dialogMsg = ''
 let dialogMsgKind = ''     // '' | ok | err | warn
 let dialogRestoreChecked = ''
 let dialogBusy = false
 let pendingReauthProfile = null

 // Guest storage snapshots.
 function captureGuestFromMemory(writeFailed = false) {
  if (writeFailed) guestStorageFailed = true
  guestCache = {
   users: hasFullCore() ? [clone(users[0]), clone(users[1])] : null,
   shelves: [clone(shelves[0]), clone(shelves[1])],
   player,
   lost: lost || guestStorageFailed,
   storageFailed: guestStorageFailed
  }
 }
 function readGuestSlot(p) {
  let core = null, all = {}, bad = false
  if (!isLite()) {
   const rawCore = safeGet('localStorage', legacyCoreKey(p))
   if (rawCore) {
    const parsed = parseJson(rawCore, null)
    if (validCore(parsed)) core = parsed
    else { bad = true; core = blankCore() }
   } else core = blankCore()
  }
  const rawAll = safeGet('localStorage', legacyAllKey(p))
  if (rawAll) {
   const parsed = parseJson(rawAll, null)
   if (isObj(parsed)) all = parsed
   else bad = true
  }
  return { core, all, bad }
 }
 function restoreGuestSlots() {
  let bad = !!guestCache?.storageFailed
  for (const p of [0, 1]) {
   const slot = readGuestSlot(p)
   if (guestCache?.storageFailed) {
    if (hasFullCore()) users[p] = guestCache.users?.[p] ? clone(guestCache.users[p]) : (slot.core || blankCore())
    shelves[p] = guestCache.shelves?.[p] ? clone(guestCache.shelves[p]) : (slot.all || {})
   } else {
    if (slot.bad) bad = true
    if (hasFullCore()) users[p] = slot.bad && guestCache?.users?.[p] ? clone(guestCache.users[p]) : (slot.core || blankCore())
    shelves[p] = slot.bad && guestCache?.shelves?.[p] ? clone(guestCache.shelves[p]) : (slot.all || {})
   }
  }
  player = guestCache ? (guestCache.player === 1 ? 1 : 0) : 0
  lost = bad
 }

 // Session storage (token lives ONLY here).
 function readSession() {
  if (!authAllowed()) return null
  const raw = safeGet('sessionStorage', SESSION_KEY)
  // An older G5 route accepted G6 sessions. Move that token to its correct
  // namespace before rejecting it here; never overwrite an existing valid G6 session.
  if (raw && PACK_GRADE === 5) {
   const old = parseJson(raw, null)
   if (isObj(old) && validToken(old.token) && Number.isInteger(old.expires) && old.expires > nowSec() && validProfile(old.profile, 6)) {
    const g6key = LEGACY_SESSION_KEY + '.g6'
    const current = parseJson(safeGet('sessionStorage', g6key), null)
    if ((isObj(current) && validToken(current.token) && Number.isInteger(current.expires) && current.expires > nowSec() && validProfile(current.profile,6)) ||
        safeSet('sessionStorage', g6key, raw)) safeDel('sessionStorage', SESSION_KEY)
    return null
   }
  }
  if (!raw && PACK_GRADE === 6) {
   const legacy = parseJson(safeGet('sessionStorage', LEGACY_SESSION_KEY), null)
   if (isObj(legacy) && validToken(legacy.token) && Number.isInteger(legacy.expires) && legacy.expires > nowSec() && validProfile(legacy.profile, 6)) {
    if (writeSession(legacy.token, legacy.expires, legacy.profile)) { safeDel('sessionStorage', LEGACY_SESSION_KEY); return legacy }
   }
  }
  if (!raw) return null
  const s = parseJson(raw, null)
  if (!isObj(s) || !validToken(s.token) || !Number.isInteger(s.expires) || !validProfile(s.profile, PACK_GRADE)) {
   safeDel('sessionStorage', SESSION_KEY)
   return null
  }
  if (s.expires <= nowSec()) {
   safeDel('sessionStorage', SESSION_KEY)
   return null
  }
  return s
 }
 function writeSession(token, expires, profile) {
  if (!authAllowed() || !validToken(token) || !Number.isInteger(expires) || !validProfile(profile, PACK_GRADE)) return false
  return safeSet('sessionStorage', SESSION_KEY, JSON.stringify({ token, expires, profile: { id: profile.id, grade: profile.grade, name: profile.name, role: profile.role } }))
 }
 function clearSession() {
  safeDel('sessionStorage', SESSION_KEY)
 }

 // Per-profile cache storage (never contains token or password).
 function blankProfileCache(profile) {
  return {
   v: 1,
   profile: { id: profile.id, grade: profile.grade, name: profile.name, role: profile.role },
   revision: 0,
   highestServerRev: 0,
   updatedAt: null,
   seq: 0,
   dirty: false,
   envelope: makeEnvelope(isLite() ? null : blankCore(), {}),
   pending: null,      // { mutationId, baseRevision, seq, data, attempted, rejected413?, createdAt }
   conflict: null,     // { revision, updatedAt, remoteData, remoteDataRevision, localExported?, detectedAt }
   backupSafety: null, // last replaced local snapshot (kept locally for safety)
   events: [],
   sentEventIds: [],
   writer: tabId,
   writtenAt: 0
  }
 }
 function readCache(grade, id) {
  return normalizeCache(parseJson(safeGet('localStorage', cacheKey(grade, id)), null), grade, id)
 }
 function normalizeCache(c, grade, id) {
  if (!isObj(c) || c.v !== 1 || !validProfile(c.profile, grade) || c.profile.id !== id) return null
  if (!Number.isInteger(c.revision) || c.revision < 0 || !Number.isInteger(c.seq) || c.seq < 0) return null
  if (!validEnvelope(c.envelope)) return null
  c.highestServerRev = Number.isInteger(c.highestServerRev) && c.highestServerRev >= c.revision ? c.highestServerRev : c.revision
  if (c.pending !== null && c.pending !== undefined) {
   if (!isObj(c.pending) || !validMutationId(c.pending.mutationId) || !Number.isInteger(c.pending.baseRevision) || c.pending.baseRevision < 0 || !Number.isInteger(c.pending.seq) || !validEnvelope(c.pending.data)) {
    c.pending = null
   } else if (c.pending.rejected413 !== undefined) {
    c.pending.rejected413 = !!c.pending.rejected413
   }
  } else c.pending = null
  if (!isObj(c.conflict)) {
   c.conflict = null
  } else {
   if (c.conflict.remoteData && !validEnvelope(c.conflict.remoteData)) {
    c.conflict.remoteData = null
    c.conflict.remoteDataRevision = null
   } else {
    c.conflict.remoteDataRevision = Number.isInteger(c.conflict.remoteDataRevision) ? c.conflict.remoteDataRevision : null
   }
   c.conflict.remoteExportedRevision = Number.isInteger(c.conflict.remoteExportedRevision) ? c.conflict.remoteExportedRevision : null
   c.conflict.localExported = !!c.conflict.localExported
  }
  if (c.backupSafety && (!isObj(c.backupSafety) || !validEnvelope(c.backupSafety.envelope))) {
   c.backupSafety = null
  }
  if (!Array.isArray(c.events)) c.events = []
  if (!Array.isArray(c.sentEventIds)) c.sentEventIds = []
  return c
 }
 function writeCacheRaw(grade, id, obj) {
  const stamp = Math.max(Date.now(), lastWrittenStamp + 1)
  obj.writer = tabId
  obj.writtenAt = stamp
  const ok = safeSet('localStorage', cacheKey(grade, id), JSON.stringify(obj))
  if (ok) {
   lastWrittenStamp = stamp
   localWriteFailed = false
  } else {
   localWriteFailed = true
   lost = true
  }
  return ok
 }
 function writeTabJournal(grade, id, env, extra = {}) {
  const entry = {
   v: 1,
   tabId,
   profile: active ? { id: active.profile.id, grade: active.grade, name: active.profile.name, role: active.profile.role } : { id, grade },
   revision: cache?.revision ?? 0,
   highestServerRev: cache?.highestServerRev ?? (cache?.revision ?? 0),
   seq: cache?.seq ?? 0,
   envelope: clone(env),
   events: active?.profile?.role === 'child' ? clone(cache?.events || []) : [],
   sentEventIds: active?.profile?.role === 'child' ? clone(cache?.sentEventIds || []) : [],
   pending: cache?.pending ? clone(cache.pending) : null,
   conflict: cache?.conflict ? clone(cache.conflict) : null,
   backupSafety: cache?.backupSafety ? clone(cache.backupSafety) : null,
   dirty: !!cache?.dirty,
   at: nowSec(),
   writtenAt: Date.now(),
   ...extra
  }
  const ok = safeSet('localStorage', tabJournalKey(grade, id), JSON.stringify(entry))
  if (!ok) { localWriteFailed = true; lost = true }
  return ok
 }
 function clearTabJournal(grade, id) {
  safeDel('localStorage', tabJournalKey(grade, id))
 }
 function listTabJournals(grade, id) {
  const suffix = '.g' + grade + '.' + id
  const out = []
  try {
   for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i)
    if (!k || !k.startsWith(TAB_JOURNAL_PREFIX) || !k.endsWith(suffix)) continue
    const entry = parseJson(safeGet('localStorage', k), null)
    if (!isObj(entry) || entry.v !== 1 || !isObj(entry.profile) || entry.profile.id !== id || entry.profile.grade !== grade) continue
    if (!validEnvelope(entry.envelope)) continue
    out.push({ key: k, entry })
   }
  } catch { return [] }
  out.sort((a, b) => ((b.entry.writtenAt || 0) - (a.entry.writtenAt || 0)) || ((b.entry.at || 0) - (a.entry.at || 0)) || ((b.entry.seq || 0) - (a.entry.seq || 0)))
  return out
 }
 function journalDiffersFromCache(entry, baseCache) {
  if (!isObj(entry) || !isObj(baseCache)) return false
  if (JSON.stringify(entry.envelope) !== JSON.stringify(baseCache.envelope)) return true
  if (baseCache.profile?.role === 'child' && Array.isArray(entry.events) && entry.events.length) {
   const known = new Set([...(baseCache.sentEventIds || []), ...(baseCache.events || []).map(e => e?.id).filter(Boolean)])
   if (entry.events.some(e => e?.id && !known.has(e.id))) return true
  }
  return false
 }
 function discoverTabJournal(grade, id, targetCache) {
  const items = listTabJournals(grade, id)
  for (const item of items) {
   if (journalDiffersFromCache(item.entry, targetCache)) return item
   safeDel('localStorage', item.key)
  }
  return null
 }
 function checkOtherTabClobber(grade, id) {
  if (tabConflictRemote && syncState === 'tab-conflict') return true
  const raw = safeGet('localStorage', cacheKey(grade, id))
  if (!raw) return false
  const stored = parseJson(raw, null)
  if (!isObj(stored) || stored.v !== 1) return false
  if (stored.writer === tabId) return false
  if ((stored.revision || 0) > (cache?.revision || 0) || (stored.seq || 0) > (cache?.seq || 0) || (stored.writtenAt || 0) > lastWrittenStamp) {
   if (cache && validEnvelope(stored.envelope)) {
    tabConflictRemote = stored
    cache.highestServerRev = Math.max(cache.highestServerRev || 0, stored.highestServerRev || 0, stored.revision || 0)
    if (!authExpired) {
     syncState = 'tab-conflict'
     syncDetail = 'Progress changed in another open tab. Both copies are kept safe.'
    }
    cancelTimers()
    renderStatusOnly()
    if (dialogEl?.open && dialogMode === 'panel' && !authExpired) { dialogMode = 'tab-conflict'; renderDialog() }
    return true
   }
  }
  return false
 }

 // Short lease lock so two open tabs don't race POST save simultaneously.
 function acquireLease(grade, id) {
  const k = lockKey(grade, id), now = Date.now()
  const cur = parseJson(safeGet('localStorage', k), null)
  if (isObj(cur) && cur.tabId !== tabId && typeof cur.until === 'number' && cur.until > now) return false
  const ok = safeSet('localStorage', k, JSON.stringify({ tabId, until: now + LEASE_MS }))
  if (!ok) return true
  const verify = parseJson(safeGet('localStorage', k), null)
  return isObj(verify) && verify.tabId === tabId
 }
 function releaseLease(grade, id) {
  const k = lockKey(grade, id)
  const cur = parseJson(safeGet('localStorage', k), null)
  if (isObj(cur) && cur.tabId === tabId) safeDel('localStorage', k)
 }

 // API client (always credentials:'omit', cache:'no-store', Authorization Bearer on protected routes).
 async function apiCall(grade, route, { method = 'GET', body, token, timeoutMs = 15000 } = {}) {
  if (!authAllowed()) throw Object.assign(Error('Cloud accounts work only on https://nilecity.pages.dev.'), { status: 403, local: true })
  if (grade !== PACK_GRADE) throw Object.assign(Error(`Use a Grade ${PACK_GRADE} account here.`), { status: 400, local: true })
  const base = apiBase(grade)
  if (!base) throw Object.assign(Error('Choose Grade 5 or Grade 6.'), { status: 400, local: true })
  const isLogout = route === 'logout'
  const isProtected = isLogout || route === 'me' || route === 'events' || route.startsWith('zoo/') || route === 'blockgarden-expand' || route === 'garden-expand' || route === 'rear-expand' || route === 'left-expand' || route === 'save' || route.startsWith('save?') || route.startsWith('rewards?') || route==='rewards/validate' || route==='exam/answer' || route.startsWith('exam/enrollment?')
  const headers = { Accept: 'application/json' }
  if (isProtected || token) {
   if (!validToken(token)) throw Object.assign(Error('Sign in again to continue.'), { status: 401, local: true })
   if (isProtected && !isLogout && (!active || authExpired || active.token !== token || !Number.isInteger(active.expires) || active.expires <= nowSec())) {
    throw Object.assign(Error('Your session expired. Sign in again to keep syncing.'), { status: 401, local: true })
   }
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
 async function deriveCredential(password, username, grade, gen, myAuthGen) {
  validatePassword(password)
  if (typeof crypto === 'undefined' || !crypto.subtle) {
   throw Error('Secure sign-in needs an HTTPS browser.')
  }
  const ch = await apiCall(grade, 'challenge?name=' + encodeURIComponent(username))
  if ((gen !== undefined && gen !== accountGen) || (myAuthGen !== undefined && myAuthGen !== authGen)) {
   throw Object.assign(Error('Cancelled.'), { stale: true })
  }
  if (!isObj(ch) || ch.version !== 1 || ch.iterations !== PBKDF2_ITERS || typeof ch.salt !== 'string' || !/^[a-f0-9]{32}$/.test(ch.salt)) {
   throw Error('Secure sign-in is unavailable right now.')
  }
  const keyMat = await crypto.subtle.importKey('raw', enc.encode(password), 'PBKDF2', false, ['deriveBits'])
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', iterations: ch.iterations, salt: hexToBytes(ch.salt) }, keyMat, 256)
  if ((gen !== undefined && gen !== accountGen) || (myAuthGen !== undefined && myAuthGen !== authGen)) {
   throw Object.assign(Error('Cancelled.'), { stale: true })
  }
  return bytesToHex(bits)
 }

 // Teardown active scene, voice, timers, My Home, garden, framed games, and callbacks.
 function cancelTimers() {
  if (syncTimer) { clearTimeout(syncTimer); syncTimer = 0 }
  if (retryTimer) { clearTimeout(retryTimer); retryTimer = 0 }
 }
 function teardownActiveView(closeAnyModal = true) {
  accountGen++
  clearExamProofBackoff();examProofFlight=null;examProofAgain=false;clearExamEnrollment()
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
  inflightEvents = null
  authExpired = false
  localWriteFailed = false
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
  const env = snapshotCurrentEnvelope()
  cache.envelope = env
  cache.seq = (cache.seq || 0) + 1
  cache.dirty = true
  // Check other-tab clobber AFTER capturing live env so the already-applied mutation is preserved!
  if (checkOtherTabClobber(active.grade, active.profile.id)) {
   const jOk = writeTabJournal(active.grade, active.profile.id, env)
   if (!jOk) syncDetail = 'Changed in another tab and browser storage is full. Export a backup now.'
   renderStatusOnly()
   return
  }
  // Preserve pending payload & mutationId if a request is already in-flight or was already attempted
  // with an unknown outcome (network/timeout), so idempotent retries never mutate its payload.
  // Definitive 413 sets rejected413=true and attempted=false so shrinking updates mint a fresh mutationId.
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
   if (cache.pending.rejected413) {
    cache.pending.mutationId = makeId()
    cache.pending.rejected413 = false
   }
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
  if (syncState !== 'conflict' && syncState !== 'tab-conflict' && !authExpired && syncState !== 'expired' && syncState !== 'too-large') {
   syncState = navigator.onLine === false ? 'offline' : (syncState === 'syncing' ? 'syncing' : 'pending')
   syncDetail = navigator.onLine === false ? 'Offline · Changes saved on this device.' : 'Saved on this device · Waiting to sync…'
   renderStatusOnly()
  } else if (syncState === 'too-large' && !authExpired) {
   syncDetail = 'Changes saved on this device. Tap Sync now once ready to retry upload.'
   renderStatusOnly()
  }
  if (!authExpired && syncState === 'pending' && !needsInitialPull) scheduleSync(900)
 }

 function scheduleSync(delayMs = 900) {
  if (!active || !cache || syncTimer || authExpired || syncState === 'conflict' || syncState === 'tab-conflict' || syncState === 'expired' || syncState === 'too-large' || syncState === 'throttled' || needsInitialPull) return
  if (Date.now() < throttleUntil) return
  const gen = accountGen
  syncTimer = setTimeout(() => {
   syncTimer = 0
   if (gen !== accountGen || !active || authExpired) return
   flushAll(gen)
  }, delayMs)
 }

 function scheduleRetry(delayMs) {
  if (!active || !cache || retryTimer || authExpired) return
  const gen = accountGen
  retryTimer = setTimeout(() => {
   retryTimer = 0
   if (gen !== accountGen || !active || authExpired || navigator.onLine === false) return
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
  if (gen !== accountGen || !active || active.profile.id !== id || active.grade !== grade || !hasValidBearer()) return
  try {
   const remote = await apiCall(grade, 'save?profile=' + encodeURIComponent(id), { token })
   if (gen !== accountGen || !active || active.profile.id !== id || active.grade !== grade || !cache?.conflict) return
   if (isObj(remote) && Number.isInteger(remote.revision) && remote.revision >= 0) {
    cache.highestServerRev = Math.max(cache.highestServerRev || 0, remote.revision)
    const prevRev = cache.conflict.revision
    const validRemote = remote.data && validEnvelope(remote.data) ? remote.data : null
    cache.conflict.revision = remote.revision
    if (remote.revision !== prevRev) cache.conflict.remoteExportedRevision = null
    cache.conflict.updatedAt = remote.updatedAt ?? cache.conflict.updatedAt
    cache.conflict.remoteData = validRemote
    cache.conflict.remoteDataRevision = validRemote ? remote.revision : null
    if (checkOtherTabClobber(grade, id)) {
     writeTabJournal(grade, id, snapshotCurrentEnvelope())
     return
    }
    writeCacheRaw(grade, id, cache)
    if (dialogEl?.open && dialogMode === 'conflict') renderDialog()
   }
  } catch (err) {
   if (gen !== accountGen || !active || active.profile.id !== id || active.grade !== grade) return
   if (err?.status === 401) handleExpiredSession(err.message)
  }
 }

 async function flushSave(gen = accountGen, { manual = false } = {}) {
  if (gen !== accountGen || !active || !cache || inflightSave || gardenPurchase || needsInitialPull) return
  if (authExpired || syncState === 'expired') return
  if (!hasValidBearer()) { handleExpiredSession(); return }
  if (cache.conflict) { syncState = 'conflict'; syncDetail = 'Different progress is saved on another device.'; renderStatusOnly(); return }
  if (syncState === 'tab-conflict' || (!manual && syncState === 'too-large')) return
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
  // Client-side size check: if manual retry after too-large and live envelope is now smaller, refresh pending payload with a new mutationId using unchanged baseRevision.
  const pending = cache.pending
  if (manual && pending.rejected413) {
   const liveEnv = snapshotCurrentEnvelope()
   pending.mutationId = makeId()
   pending.data = clone(liveEnv)
   pending.seq = cache.seq
   pending.attempted = false
   pending.rejected413 = false
   cache.envelope = liveEnv
  }
  const dataJson = JSON.stringify(pending.data)
  if (utf8Bytes(dataJson) > MAX_DATA_BYTES) {
   pending.rejected413 = true
   pending.attempted = false
   if (!checkOtherTabClobber(snapProfile.grade, snapProfile.id)) writeCacheRaw(snapProfile.grade, snapProfile.id, cache)
   else writeTabJournal(snapProfile.grade, snapProfile.id, snapshotCurrentEnvelope())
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
   pending.rejected413 = true
   pending.attempted = false
   if (!checkOtherTabClobber(snapProfile.grade, snapProfile.id)) writeCacheRaw(snapProfile.grade, snapProfile.id, cache)
   else writeTabJournal(snapProfile.grade, snapProfile.id, snapshotCurrentEnvelope())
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

  // Persist attempted flag BEFORE network call so interrupted retries (unknown outcome) reuse exact payload + mutationId.
  // Fail closed if browser storage cannot record the attempted mutation before sending.
  const prevAttempted = !!pending.attempted
  pending.attempted = true
  if (!writeCacheRaw(snapProfile.grade, snapProfile.id, cache)) {
   pending.attempted = prevAttempted
   releaseLease(snapProfile.grade, snapProfile.id)
   if (!authExpired) {
    syncState = 'error'
    syncDetail = 'Browser storage is full, so cloud sync paused before sending. Export a backup first.'
   }
   renderStatusOnly()
   return
  }

  const reqRef = { gen, profileId: snapProfile.id, grade: snapProfile.grade, mutationId: pending.mutationId, baseRevision: pending.baseRevision, seq: pending.seq }
  inflightSave = reqRef
  syncState = 'syncing'
  syncDetail = 'Syncing to your cloud account…'
  renderStatusOnly()
  let needsReconcile = false

  try {
   const ack = await apiCall(snapProfile.grade, 'save', { method: 'POST', body: reqBody, token: snapToken })
   if (gen !== accountGen || !active || authExpired || active.profile.id !== snapProfile.id || active.grade !== snapProfile.grade) return
   if (!isObj(ack) || ack.ok !== true || !Number.isInteger(ack.revision) || ack.revision < 0) {
    throw Object.assign(Error('Unexpected cloud reply. Your progress stays saved on this device.'), { status: 0, network: true })
   }
   autoRetries = 0
   cache.highestServerRev = Math.max(cache.highestServerRev || 0, ack.revision)
   const isHistoricalAck = ack.revision < cache.highestServerRev
   cache.revision = ack.revision
   cache.updatedAt = Number.isInteger(ack.updatedAt) ? ack.updatedAt : nowSec()
   if (cache.seq === reqRef.seq) {
    cache.pending = null
    cache.dirty = false
    if (isHistoricalAck) {
     needsInitialPull = true
     needsReconcile = true
     syncState = 'pending'
     syncDetail = `Server has newer progress (rev ${cache.highestServerRev}). Checking…`
    } else {
     syncState = 'synced'
     syncDetail = 'Synced to your cloud account.'
    }
   } else {
    // New mutations happened while POST save was in-flight: queue next immutable snapshot on top of ack.revision.
    cache.pending = {
     mutationId: makeId(),
     baseRevision: ack.revision,
     seq: cache.seq,
     data: clone(snapshotCurrentEnvelope()),
     attempted: false,
     createdAt: nowSec()
    }
    cache.envelope = clone(cache.pending.data)
    cache.dirty = true
    if (isHistoricalAck) {
     needsInitialPull = true
     needsReconcile = true
     syncState = 'pending'
     syncDetail = 'Checking newer cloud revision before syncing…'
    } else {
     syncState = 'pending'
     syncDetail = 'Saving newer changes…'
    }
   }
   // Defuse race if another tab wrote to the shared cache while our POST save was in-flight.
   if (checkOtherTabClobber(snapProfile.grade, snapProfile.id)) {
    needsReconcile = false
    writeTabJournal(snapProfile.grade, snapProfile.id, snapshotCurrentEnvelope())
    renderStatusOnly()
    if (dialogEl?.open && dialogMode === 'panel' && !authExpired) { dialogMode = 'tab-conflict'; renderDialog() }
    return
   }
   const wOk = writeCacheRaw(snapProfile.grade, snapProfile.id, cache)
   if (!wOk) {
    needsReconcile = false
    syncState = 'error'
    syncDetail = cache.dirty
     ? 'Newer changes are only in this tab (storage full). Keep this tab open and export a backup.'
     : 'Synced to cloud, but browser storage is full so the local copy was not updated.'
   }
   renderStatusOnly()
   if (dialogEl?.open && dialogMode === 'panel') renderDialog()
  } catch (err) {
   if (gen !== accountGen || !active || active.profile.id !== snapProfile.id || active.grade !== snapProfile.grade) return
   handleSyncError(err, gen, snapProfile, snapToken, reqRef)
  } finally {
   if (inflightSave === reqRef) inflightSave = null
   releaseLease(snapProfile.grade, snapProfile.id)
   if (needsReconcile && gen === accountGen && active && !authExpired && !localWriteFailed && syncState !== 'tab-conflict') {
    reconcileWithCloud(gen)
   } else if (gen === accountGen && active && !authExpired && cache?.pending && !cache.pending.attempted && !cache.conflict && !needsInitialPull && syncState === 'pending' && !localWriteFailed) {
    scheduleSync(250)
   }
  }
 }

 function handleSyncError(err, gen, snapProfile, snapToken, reqRef) {
  const status = err?.status || 0
  if (status === 401) {
   handleExpiredSession(err.message)
   return
  }
  if (status === 409) {
   const rev = Number.isInteger(err.data?.revision) ? err.data.revision : cache.revision
   const upd = Number.isInteger(err.data?.updatedAt) ? err.data.updatedAt : null
   cache.highestServerRev = Math.max(cache.highestServerRev || 0, rev)
   cache.conflict = { revision: rev, updatedAt: upd, remoteData: null, remoteDataRevision: null, remoteExportedRevision: null, localExported: false, detectedAt: nowSec() }
   if (checkOtherTabClobber(snapProfile.grade, snapProfile.id)) {
    writeTabJournal(snapProfile.grade, snapProfile.id, snapshotCurrentEnvelope())
    return
   }
   const wOk = writeCacheRaw(snapProfile.grade, snapProfile.id, cache)
   if (!authExpired) {
    syncState = 'conflict'
    syncDetail = wOk
     ? 'Another device saved newer progress. Both versions are kept safe.'
     : 'Sync conflict and browser storage is full. Export a backup before closing this tab.'
   }
   cancelTimers()
   renderStatusOnly()
   fetchRemoteConflictPreview(gen, snapProfile.grade, snapProfile.id, snapToken)
   if (dialogEl?.open && dialogMode === 'panel' && !authExpired) { dialogMode = 'conflict'; renderDialog() }
   return
  }
  if (status === 413) {
   // Definitive server 413 rejection (NOT an unknown network outcome): recreate a fresh unattempted
   // mutationId from the latest snapshot keeping the unchanged acknowledged baseRevision.
   const liveEnv = snapshotCurrentEnvelope()
   cache.envelope = liveEnv
   cache.pending = {
    mutationId: makeId(),
    baseRevision: reqRef ? reqRef.baseRevision : (cache.pending?.baseRevision ?? cache.revision),
    seq: cache.seq,
    data: clone(liveEnv),
    attempted: false,
    rejected413: true,
    createdAt: nowSec()
   }
   cache.dirty = true
   if (checkOtherTabClobber(snapProfile.grade, snapProfile.id)) {
    writeTabJournal(snapProfile.grade, snapProfile.id, liveEnv)
    return
   }
   const wOk = writeCacheRaw(snapProfile.grade, snapProfile.id, cache)
   if (!authExpired) {
    syncState = 'too-large'
    syncDetail = wOk
     ? (err.message || 'This save is too large for cloud sync. Reduce data or export a backup.')
     : 'Save too large for cloud sync and browser storage is full. Export a backup now.'
   }
   cancelTimers()
   renderStatusOnly()
   return
  }
  if (status === 429) {
   const waitSec = Math.min(120, Math.max(10, err.retryAfter || 30))
   throttleUntil = Date.now() + waitSec * 1000
   if (!authExpired) {
    syncState = 'throttled'
    syncDetail = `Too many sync tries. Saved on device — try again in ${waitSec}s.`
   }
   cancelTimers()
   renderStatusOnly()
   return
  }
  if (status === 403 || status === 400) {
   if (!authExpired) {
    syncState = 'error'
    syncDetail = err.message || 'Could not sync right now. Saved on this device.'
   }
   cancelTimers()
   renderStatusOnly()
   return
  }
  // Network / 5xx (unknown outcome): keep pending.attempted=true and exact mutationId intact for idempotent retry.
  if (authExpired) return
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
  authExpired = true
  clearExamEnrollment();clearExamProofBackoff();examProofFlight=null;examProofAgain=false
  pendingReauthProfile = { ...active.profile }
  clearSession()
  cancelTimers()
  active.token = ''
  active.expires = 0
  syncState = 'expired'
  syncDetail = message || 'Your session expired. Sign in again to keep syncing.'
  renderStatusOnly();renderExamProofStatus()
  if (dialogEl?.open && ['panel', 'conflict'].includes(dialogMode)) {
   dialogMsg = syncDetail
   dialogMsgKind = 'warn'
   renderDialog()
  }
 }

 // Exam-proof prototype. Never activate without the reviewed server catalogue,
 // release version, consent to live enrollment, and end-to-end tests.
 const examProofVersion = "v1-24f1c4c9e287de14a9235dd7a0c606a21ccd7213314847266c59d935cdac6f86" // pinned compatibility; server enrollment alone enables capture
 const examProofPrefix = (grade,id)=>'nileExamProof.v1.g'+grade+'.'+id+'.'
 const examProofId = grade=>grade===5?'en-2026-12-30-g5-p2':'en-2026-12-30-g6-p1'
 let examProofFlight=null,examProofAgain=false,examProofSerial=0,examProofBackoff=null,examProofTimer=0
 function clearExamProofBackoff(){if(examProofTimer)clearTimeout(examProofTimer);examProofTimer=0;examProofBackoff=null}
 function examProofQueue(grade,id){
  const prefix=examProofPrefix(grade,id),found=[]
  try{for(let n=0;n<localStorage.length;n++){
   const key=localStorage.key(n);if(!key?.startsWith(prefix))continue
   const raw=localStorage.getItem(key),v=parseJson(raw)
   if(v?.body?.profile===id&&v.body.exam===examProofId(grade)&&v.body.version===examProofVersion&&key===prefix+v.body.attemptId&&validMutationId(v.body.attemptId)&&Number.isSafeInteger(v.at)&&validMutationId(v.tab)&&Number.isSafeInteger(v.serial))found.push({key,raw,...v})
  }}catch{}
  return found.sort((a,b)=>a.at-b.at||a.tab.localeCompare(b.tab)||a.serial-b.serial||a.key.localeCompare(b.key))
 }
 let examEnrollment=null,examEnrollmentFlight=null,examEnrollmentChecked=0,examProofNotice=''
 function clearExamEnrollment(){examEnrollment=null;examEnrollmentFlight=null;examEnrollmentChecked=0;examProofNotice=''}
 const examProofAccount=()=>!!examProofVersion&&!!active&&authAllowed()&&!authExpired&&hasValidBearer()&&active.profile.role==='child'
 const examEnrollmentMatches=()=>examProofAccount()&&examEnrollment?.gen===accountGen&&examEnrollment.profile===active.profile.id&&examEnrollment.grade===active.grade&&examEnrollment.token===active.token&&examEnrollment.version===examProofVersion
 const examProofEnabled=()=>examEnrollmentMatches()&&examEnrollment.captureAllowed===true&&nowSec()<=examEnrollment.captureUntil
 const examProofCanReplay=()=>examEnrollmentMatches()&&nowSec()<=examEnrollment.acceptUntil
 function examProofStatus(){
  if(!examProofVersion)return ''
  if(!active)return 'Sign in to check eligibility for the exam completion bonus.'
  if(active.profile.role!=='child')return 'The exam completion bonus is not enabled for this account.'
  const pending=examProofQueue(active.grade,active.profile.id).length
  const kept=pending?' '+pending+' saved answer attempt'+(pending===1?'':'s')+' awaiting upload.':''
  if(!hasValidBearer()||authExpired)return 'Sign in again before new exam completion evidence can be saved.'+kept
  if(examProofNotice)return examProofNotice+kept
  if(examProofEnabled())return navigator.onLine===false?'Exam eligibility confirmed for this session; offline answers are kept locally.'+kept:'Exam eligibility confirmed. Finish the lesson and answer its game questions.'+kept
  if(examEnrollmentMatches())return nowSec()>examEnrollment.acceptUntil?'Exam evidence upload grace period has ended. Saved attempts are kept for review.':'Exam capture window closed; saved attempts can sync through the server grace window.'+kept
  if(navigator.onLine===false)return 'Connect to verify exam eligibility before saving new completion evidence.'+kept
  return (examEnrollmentFlight||!examEnrollmentChecked?'Checking exam completion eligibility…':'The exam completion bonus is not enabled for this account.')+kept
 }
 function renderExamProofStatus(){for(const e of document.querySelectorAll('[data-exam-proof-status]'))e.textContent=examProofStatus()}
 function noteExamProofProblem(){if(examProofVersion&&active){examProofNotice=examEnrollmentMatches()&&nowSec()>examEnrollment.captureUntil?'Exam capture cutoff passed. New completion evidence was not recorded; ordinary lesson progress remains unchanged.':'New exam evidence was not recorded. Check eligibility or reconnect; ordinary lessons and coins remain unchanged.';renderExamProofStatus()}}
 async function refreshExamEnrollment(force=false){
  if(!examProofAccount()||navigator.onLine===false)return false
  const {grade,id}=active.profile,gen=accountGen,token=active.token
  const same=()=>gen===accountGen&&active?.profile.id===id&&active?.grade===grade&&active?.token===token&&examProofAccount()
  if(examEnrollmentFlight)return false
  if(!force&&examEnrollmentChecked&&Date.now()-examEnrollmentChecked<30000)return examProofCanReplay()
  const ref={gen,id};examEnrollmentFlight=ref;examEnrollmentChecked=Date.now()
  try{
   const r=await apiCall(grade,'exam/enrollment?profile='+encodeURIComponent(id),{token})
   if(!same())return false
   examProofNotice=''
   if(r?.available===true&&r.profile===id&&r.grade===grade&&r.exam===examProofId(grade)&&r.version===examProofVersion&&Number.isSafeInteger(r.captureUntil)&&Number.isSafeInteger(r.acceptUntil)&&r.captureUntil<=r.acceptUntil&&typeof r.captureAllowed==='boolean'&&nowSec()<=r.acceptUntil)examEnrollment={gen,profile:id,grade,token,version:r.version,captureUntil:r.captureUntil,acceptUntil:r.acceptUntil,captureAllowed:r.captureAllowed}
   else examEnrollment=null
   if(examProofCanReplay())flushExamProof()
   return examProofCanReplay()
  }catch(e){
   if(!same())return false
   if(e.status===401){handleExpiredSession(e.message);return false}
   if(e.status!==0)examEnrollment=null
   if(!examProofCanReplay())examProofNotice='Could not verify exam eligibility. New evidence is not being captured; reconnect or sync again.'
   return false
  }finally{if(examEnrollmentFlight===ref){examEnrollmentFlight=null;renderExamProofStatus()}}
 }
 function recordExamChoice(task,choice){
  if(!examProofEnabled()){noteExamProofProblem();return false}
  if(typeof task!=='string'||!/^((lesson:E[56][0-9]{2}:(use|fresh))|(game:E[56][0-9]{2}:english-(evidence|workshop):g[56]t1-en-p[12]-[a-z0-9-]+))$/.test(task)||!Number.isInteger(choice)||choice<0||choice>31)return false
  const {grade,id}=active.profile
  if(task.split(':')[1][1]!==String(grade)||examProofQueue(grade,id).length>=1000)return false
  const attemptId=makeId(),body={profile:id,exam:examProofId(grade),version:examProofVersion,task,attemptId,choice}
  if(!safeSet('localStorage',examProofPrefix(grade,id)+attemptId,JSON.stringify({at:Date.now(),tab:tabId,serial:++examProofSerial,body}))){examProofNotice='Exam evidence could not be saved: device storage is unavailable. Ordinary progress was not reset.';renderExamProofStatus();return false}
  renderExamProofStatus()
  // Independent immutable entries avoid overwriting another tab's queue.
  flushExamProof()
  return true
 }
 async function flushExamProof(retry=false){
  if(!examProofCanReplay()||navigator.onLine===false)return
  if(examProofFlight){examProofAgain=true;return}
  const {grade,id}=active.profile,gen=accountGen,token=active.token
  if(examProofBackoff&&(examProofBackoff.gen!==gen||examProofBackoff.id!==id))clearExamProofBackoff()
  if(examProofBackoff&&Date.now()<examProofBackoff.until)return
  const same=()=>gen===accountGen&&active?.profile.id===id&&active?.grade===grade&&active?.token===token
  const ref={id,grade,gen};examProofFlight=ref
  let accepted=false,blocked=false
  try{
   // A pending game may predate the lesson. Defer only the server's exact
   // prerequisite conflict; allow real use/fresh attempts further in the queue.
   for(const row of examProofQueue(grade,id).slice(0,1000)){
    if(!same()||!examProofCanReplay()||navigator.onLine===false)break
    try{
     const res=await apiCall(grade,'exam/answer',{method:'POST',token,body:row.body})
     if(!same())break
     if(res?.ok!==true||typeof res.solved!=='boolean'){blocked=true;break}
     if(safeGet('localStorage',row.key)===row.raw)safeDel('localStorage',row.key)
     accepted=true
    }catch(e){
     if(e.status===409&&e.data?.code==='EXAM_PREREQUISITE')continue
     if(e.status===401&&same()){handleExpiredSession(e.message);return}
     if((e.status===403||e.status===503)&&same()){examEnrollment=null;examProofNotice='Exam evidence is saved locally, but the server has not accepted it. Sync again when available.'}
     if(e.status===429&&same()){
      // One bounded retry on the next rate window. A failed timed retry waits
      // for a new action/visibility/manual/reconnect, never a tight loop.
      const delay=Math.min(120000,Math.max(65000,(Number(e.retryAfter)||0)*1000))
      clearExamProofBackoff();examProofBackoff={gen,id,until:Date.now()+delay}
      if(!retry)examProofTimer=setTimeout(()=>{examProofTimer=0;if(same()&&navigator.onLine!==false)flushExamProof(true)},delay)
     }
     blocked=true;break // keep wrong-version, transport, throttled and revoked requests
    }
   }
  }finally{
   if(examProofFlight!==ref)return
   examProofFlight=null
   const again=examProofAgain;examProofAgain=false;renderExamProofStatus()
   // No retry loop for transport errors, version mismatch or all-deferred queue.
   // New action / manual sync / session restore / visibility / reconnect retries.
   if(!blocked&&(again||accepted)&&same()&&examProofQueue(grade,id).length)setTimeout(flushExamProof,0)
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
  if (checkOtherTabClobber(active.grade, active.profile.id)) {
   writeTabJournal(active.grade, active.profile.id, snapshotCurrentEnvelope())
   return true
  }
  const wOk = writeCacheRaw(active.grade, active.profile.id, cache)
  if (!wOk) {
   if (!authExpired) {
    syncState = 'error'
    syncDetail = 'Browser storage is full. Activity is only kept in this tab.'
   }
   renderStatusOnly()
   return true
  }
  if (!authExpired && hasValidBearer() && navigator.onLine !== false && syncState !== 'tab-conflict') {
   scheduleSync(900)
  }
  return true
 }

 async function flushEvents(gen = accountGen) {
  if (gen !== accountGen || !active || !cache || inflightEvents) return
  if (active.profile.role !== 'child') {
   if (cache.events.length) {
    cache.events = []
    if (!checkOtherTabClobber(active.grade, active.profile.id)) writeCacheRaw(active.grade, active.profile.id, cache)
   }
   return
  }
  if (!cache.events.length || navigator.onLine === false) return
  if (authExpired || syncState === 'expired') return
  if (!hasValidBearer()) { handleExpiredSession(); return }
  if (Date.now() < throttleUntil || syncState === 'tab-conflict') return
  const snapProfile = { id: active.profile.id, grade: active.grade }
  const snapToken = active.token
  const evReqRef = { gen, profileId: snapProfile.id, grade: snapProfile.grade, sentIds: new Set() }
  inflightEvents = evReqRef
  const MAX_BATCHES = 5
  const persistEventQueue = () => {
   if (checkOtherTabClobber(snapProfile.grade, snapProfile.id)) {
    writeTabJournal(snapProfile.grade, snapProfile.id, snapshotCurrentEnvelope())
    return false
   }
   if (!writeCacheRaw(snapProfile.grade, snapProfile.id, cache)) {
    if (!authExpired) {
     syncState = 'error'
     syncDetail = 'Activity synced, but browser storage is full so the local copy was not updated.'
    }
    renderStatusOnly()
    return false
   }
   return true
  }
  try {
   for (let bIdx = 0; bIdx < MAX_BATCHES; bIdx++) {
    if (gen !== accountGen || !active || authExpired || active.profile.id !== snapProfile.id || active.grade !== snapProfile.grade) break
    if (!cache.events.length || !hasValidBearer() || navigator.onLine === false || Date.now() < throttleUntil || syncState === 'tab-conflict') break
    const batch = cache.events.slice(0, MAX_EVENTS_BATCH).map(clone)
    const sentIds = new Set(batch.map(e => e.id))
    evReqRef.sentIds = sentIds
    try {
     const res = await apiCall(snapProfile.grade, 'events', {
      method: 'POST',
      token: snapToken,
      body: { profile: snapProfile.id, events: batch }
     })
     if (gen !== accountGen || !active || authExpired || active.profile.id !== snapProfile.id || active.grade !== snapProfile.grade) break
     if (!isObj(res) || res.ok !== true) break
     cache.events = cache.events.filter(e => !sentIds.has(e.id))
     for (const id of sentIds) {
      if (!cache.sentEventIds.includes(id)) cache.sentEventIds.push(id)
     }
     if (cache.sentEventIds.length > MAX_SENT_EVENT_IDS) cache.sentEventIds = cache.sentEventIds.slice(-MAX_SENT_EVENT_IDS)
     if (!persistEventQueue()) break
    } catch (err) {
     if (gen !== accountGen || !active || authExpired || active.profile.id !== snapProfile.id || active.grade !== snapProfile.grade) break
     if (err.status === 401) { handleExpiredSession(err.message); break }
     if (err.status === 429) {
      const waitSec = Math.min(120, Math.max(10, err.retryAfter || 30))
      throttleUntil = Date.now() + waitSec * 1000
      break
     }
     if (err.status === 400) {
      if (batch.length === 1) {
       cache.events = cache.events.filter(e => !sentIds.has(e.id))
       persistEventQueue()
      } else {
       // Isolate malformed event(s) so legitimate events in the same batch are still delivered.
       for (const single of batch) {
        if (gen !== accountGen || !active || authExpired || active.profile.id !== snapProfile.id || active.grade !== snapProfile.grade) break
        if (!hasValidBearer() || syncState === 'tab-conflict') break
        try {
         const sr = await apiCall(snapProfile.grade, 'events', {
          method: 'POST',
          token: snapToken,
          body: { profile: snapProfile.id, events: [single] }
         })
         if (gen !== accountGen || !active || authExpired || active.profile.id !== snapProfile.id || active.grade !== snapProfile.grade) break
         if (isObj(sr) && sr.ok === true) {
          cache.events = cache.events.filter(e => e.id !== single.id)
          if (!cache.sentEventIds.includes(single.id)) cache.sentEventIds.push(single.id)
         } else {
          break
         }
        } catch (serr) {
         if (gen !== accountGen || !active || authExpired || active.profile.id !== snapProfile.id || active.grade !== snapProfile.grade) break
         if (serr.status === 401) { handleExpiredSession(serr.message); break }
         if (serr.status === 429) {
          const waitSec = Math.min(120, Math.max(10, serr.retryAfter || 30))
          throttleUntil = Date.now() + waitSec * 1000
          break
         }
         if (serr.status === 400) {
          cache.events = cache.events.filter(e => e.id !== single.id)
         } else {
          break
         }
        }
       }
       if (cache.sentEventIds.length > MAX_SENT_EVENT_IDS) cache.sentEventIds = cache.sentEventIds.slice(-MAX_SENT_EVENT_IDS)
       persistEventQueue()
      }
      break
     }
     break
    }
   }
  } finally {
   if (inflightEvents === evReqRef) inflightEvents = null
  }
 }

 // Study Hub grants are a separate signed cumulative total, applied only on the
 // active account's existing save. The bank mutation and receipt are stored together.
 async function refreshStudyRewards(gen=accountGen,{force=false}={}) {
  if(gen!==accountGen||!active||!cache||!hasValidBearer()||needsInitialPull||cache.conflict||tabConflictRemote||['tab-conflict','too-large','error'].includes(syncState)||navigator.onLine===false||inflightSave||gardenPurchase)return false
  if(rewardCheck?.gen===gen)return false
  if(!force&&rewardCheckedGen===gen&&Date.now()-rewardCheckedAt<60000)return false
  const {grade,profile,token}=active,ref={gen};rewardCheck=ref
  try{
   const res=await apiCall(grade,'rewards?profile='+encodeURIComponent(profile.id),{token})
   if(gen!==accountGen||!active||!cache||authExpired||active.profile.id!==profile.id||active.grade!==grade||active.token!==token||needsInitialPull||cache.conflict||tabConflictRemote||inflightSave||gardenPurchase||checkOtherTabClobber(grade,profile.id))return false
   rewardCheckedGen=gen;rewardCheckedAt=Date.now()
   const r=res?.receipt
   if(!res?.available||!validStudyReceipt(r)||r.profile!==profile.id||r.grade!==grade)return false
   if(typeof clubBank==='undefined'||typeof clubBank.studyCredit!=='function')return false
   const n=clubBank.studyCredit(r)
   return n>0
  }catch(e){if(gen===accountGen&&active?.profile.id===profile.id&&active.token===token&&e?.status===401)handleExpiredSession(e.message);return false}
  finally{if(rewardCheck===ref)rewardCheck=null}
 }
 // Garden purchase is authoritative for named accounts: no guest debit or optimistic marker.
 const expansionKeys=['homeGardenExpansion','homeRearExpansion','homeLeftExpansion'];
 const ownedExpansion=(env,area)=>env?.all?.house?.[area==='rear'?'homeRearExpansion':'homeLeftExpansion']===true;
 const blockGardenLevel=env=>env?.all?.house?.blockGardenLevel??0;
 const zooRewardTotal=env=>env?.all?.house?.zooRewardTotal??0;
 const expansionSame=(a,b)=>zooRewardTotal(a)===zooRewardTotal(b)&&blockGardenLevel(a)===blockGardenLevel(b)&&expansionKeys.every(key=>(a?.all?.house?.[key]===true)===(b?.all?.house?.[key]===true));
 const losesExpansion=(a,b)=>zooRewardTotal(a)>zooRewardTotal(b)||blockGardenLevel(a)>blockGardenLevel(b)||expansionKeys.some(key=>a?.all?.house?.[key]===true&&b?.all?.house?.[key]!==true);
 const gardenOwned=env=>env?.all?.house?.homeGardenExpansion===true;
 async function expandGarden(){
  const unavailable=message=>({ok:false,message});
  if(!active||!cache||!hasValidBearer()||navigator.onLine===false)return unavailable('Connect and sign in before expanding your garden.');
  if(gardenPurchase||inflightSave||cache.conflict||tabConflictRemote||localWriteFailed||authExpired||syncState==='tab-conflict')return unavailable('Finish syncing your progress first, then try again.');
  const gen=accountGen,{grade,profile,token}=active,id=profile.id;
  await flushAll(gen,{manual:true});
  const current=()=>gen===accountGen&&active?.profile.id===id&&active.grade===grade&&active.token===token&&!authExpired;
  if(!current()||!cache||cache.pending||cache.dirty||cache.conflict||needsInitialPull||inflightSave||gardenPurchase||localWriteFailed||syncState!=='synced')return unavailable('Your account must finish syncing before expanding.');
  if(gardenOwned(cache.envelope))return {ok:true,alreadyPurchased:true};
  if(checkOtherTabClobber(grade,id)||!acquireLease(grade,id))return unavailable('Another tab is syncing. Try again shortly.');
  const ref={gen,id,grade,seq:cache.seq,baseRevision:cache.revision,mutationId:makeId()};gardenPurchase=ref;
  try{
   const ack=await apiCall(grade,'garden-expand',{method:'POST',token,body:{profile:id,baseRevision:ref.baseRevision,mutationId:ref.mutationId,expectedPrice:NileHomeLayout.gardenExpansionPrice}});
   if(!current())return unavailable('Account changed. Check the garden after signing in again.');
   if(ack?.ok!==true||ack.gardenExpanded!==true||!Number.isSafeInteger(ack.revision)||ack.revision<ref.baseRevision||!validEnvelope(ack.data)||!gardenOwned(ack.data))throw Error('Unexpected garden confirmation.');
   if(cache.seq!==ref.seq||cache.dirty||cache.pending||checkOtherTabClobber(grade,id)){
    needsInitialPull=true;return unavailable('Your purchase was confirmed; reconcile the newer cloud save before continuing.');
   }
   applyEnvelope(ack.data,{render:false});cache.envelope=clone(ack.data);cache.revision=ack.revision;cache.highestServerRev=Math.max(cache.highestServerRev||0,ack.revision);cache.updatedAt=ack.updatedAt;cache.pending=null;cache.dirty=false;cache.seq++;
   if(!writeCacheRaw(grade,id,cache)){localWriteFailed=true;needsInitialPull=true;return unavailable('Garden purchased in the cloud. Reconnect to load it safely.');}
   syncState='synced';syncDetail='Garden unlocked and saved to your cloud account.';renderStatusOnly();return {ok:true,alreadyPurchased:ack.alreadyPurchased===true};
  }catch(e){
   if(current()){if(e?.status===401)handleExpiredSession(e.message);else{needsInitialPull=true;syncDetail='Checking the cloud for your garden purchase.';renderStatusOnly()}}
   return unavailable(({GARDEN_PRICE_CHANGED:'Garden price changed. Reload Nile City before purchasing.',GARDEN_INSUFFICIENT_FUNDS:'Not enough coins in the synced account.',GARDEN_SYNC_REQUIRED:'Sync your progress first, then try expanding again.',GARDEN_SAVE_TOO_LARGE:'The cloud save is too large. Export a backup before trying again.',GARDEN_UNAVAILABLE:'Garden expansion is temporarily unavailable for cloud accounts.'})[e?.data?.code]||'Could not confirm the purchase. Your cloud save will be checked before you try again.');
  }finally{
   if(gardenPurchase===ref)gardenPurchase=null;releaseLease(grade,id);if(current()&&needsInitialPull)scheduleRetry(200);
  }
 }
 async function expandHouse(area,level){
  const block=area==='blockgarden';
  if(block&&(!Number.isInteger(level)||level<1||level>3))return {ok:false,message:'Invalid Garden level.'};
  if(!['rear','left','blockgarden'].includes(area))return {ok:false,message:'Unknown house expansion.'};
  const unavailable=message=>({ok:false,message});
  if(!active||!cache||!hasValidBearer()||navigator.onLine===false)return unavailable('Connect and sign in before expanding your room.');
  if(gardenPurchase||inflightSave||cache.conflict||tabConflictRemote||localWriteFailed||authExpired||syncState==='tab-conflict')return unavailable('Finish syncing your progress first, then try again.');
  const gen=accountGen,{grade,profile,token}=active,id=profile.id;
  await flushAll(gen,{manual:true});
  const current=()=>gen===accountGen&&active?.profile.id===id&&active.grade===grade&&active.token===token&&!authExpired;
  if(!current()||!cache||cache.pending||cache.dirty||cache.conflict||needsInitialPull||inflightSave||gardenPurchase||localWriteFailed||syncState!=='synced')return unavailable('Your account must finish syncing before expanding.');
  if(block?blockGardenLevel(cache.envelope)>=level:ownedExpansion(cache.envelope,area))return {ok:true,alreadyPurchased:true};
  if(block&&blockGardenLevel(cache.envelope)+1!==level)return unavailable('Unlock the earlier Garden expansion first.');
  if(checkOtherTabClobber(grade,id)||!acquireLease(grade,id))return unavailable('Another tab is syncing. Try again shortly.');
  const ref={gen,id,grade,seq:cache.seq,baseRevision:cache.revision,mutationId:makeId()};gardenPurchase=ref;
  try{
   const ack=await apiCall(grade,area+'-expand',{method:'POST',token,body:{profile:id,baseRevision:ref.baseRevision,mutationId:ref.mutationId,...(block?{level,expectedPrice:houseGarden.prices[level]}:{expectedPrice:NileHomeLayout[area+'ExpansionPrice']})}});
   if(!current())return unavailable('Account changed. Check the room after signing in again.');
   if(ack?.ok!==true||(block?ack.blockGardenLevel<level:ack[area+'Expanded']!==true)||!Number.isSafeInteger(ack.revision)||ack.revision<ref.baseRevision||!validEnvelope(ack.data)||(block?blockGardenLevel(ack.data)<level||ack.blockGardenLevel!==blockGardenLevel(ack.data):!ownedExpansion(ack.data,area)))throw Error('Unexpected garden confirmation.');
   if(cache.seq!==ref.seq||cache.dirty||cache.pending||checkOtherTabClobber(grade,id)){
    needsInitialPull=true;return unavailable('Your purchase was confirmed; reconcile the newer cloud save before continuing.');
   }
   applyEnvelope(ack.data,{render:false});cache.envelope=clone(ack.data);cache.revision=ack.revision;cache.highestServerRev=Math.max(cache.highestServerRev||0,ack.revision);cache.updatedAt=ack.updatedAt;cache.pending=null;cache.dirty=false;cache.seq++;
   if(!writeCacheRaw(grade,id,cache)){localWriteFailed=true;needsInitialPull=true;return unavailable('Room purchased in the cloud. Reconnect to load it safely.');}
   syncState='synced';syncDetail='Expansion unlocked and saved to your cloud account.';renderStatusOnly();return {ok:true,alreadyPurchased:ack.alreadyPurchased===true};
  }catch(e){
   if(current()){if(e?.status===401)handleExpiredSession(e.message);else{needsInitialPull=true;syncDetail='Checking the cloud for your room purchase.';renderStatusOnly()}}
   return unavailable(({[area.toUpperCase()+'_PRICE_CHANGED']:'Expansion price changed. Reload before buying.',[area.toUpperCase()+'_INSUFFICIENT_FUNDS']:'Not enough coins in the synced account.',[area.toUpperCase()+'_SYNC_REQUIRED']:'Sync your progress first, then try expanding again.',[area.toUpperCase()+'_SAVE_TOO_LARGE']:'The cloud save is too large. Export a backup before trying again.',[area.toUpperCase()+'_UNAVAILABLE']:'Room expansion is temporarily unavailable for cloud accounts.'})[e?.data?.code]||'Could not confirm the purchase. Your cloud save will be checked before you try again.');
  }finally{
   if(gardenPurchase===ref)gardenPurchase=null;releaseLease(grade,id);if(current()&&needsInitialPull)scheduleRetry(200);
  }
 }
 const expandBlockGarden=level=>expandHouse('blockgarden',level);
 // Zoo outcomes are server-only. Reuse the account's existing save lease
 // around each action, including auto-claim at level 10 and early collect.
 async function zooRequest(action,payload={}){
  const fail=message=>({ok:false,message});
  if(!['status','start','open','collect'].includes(action))return fail('Unknown Zoo action.');
  if(!active||!cache||!hasValidBearer()||navigator.onLine===false)return fail('Connect and sign in to play your daily Zoo runs.');
  const gen=accountGen,{grade,profile,token}=active,id=profile.id;
  const current=()=>gen===accountGen&&active?.profile.id===id&&active.grade===grade&&active.token===token&&!authExpired;
  if(action==='status'){
   try{
    const data=await apiCall(grade,'zoo/status?profile='+encodeURIComponent(id),{token});
    if(!current())return fail('Account changed.');
    // Another device may have banked a checkpoint (even a zero-coin badge).
    // Refresh the accepted wallet before the next action; dirty reconciliation
    // still uses the existing conflict/journal path, never silently overwrites.
    if(Number.isSafeInteger(data?.walletRevision)&&data.walletRevision>cache.revision){
     needsInitialPull=true;
     if(syncState!=='syncing'&&!gardenPurchase)await flushAll(gen,{manual:true});
    }
    if(!current())return fail('Account changed.');
    return {ok:true,round:data}
   }
   catch(e){if(current()&&e?.status===401)handleExpiredSession(e.message);return fail(e.message||'Zoo is unavailable right now.')}
  }
  if(gardenPurchase||inflightSave||cache.conflict||tabConflictRemote||localWriteFailed||authExpired||syncState==='tab-conflict')return fail('Finish syncing your progress, then try again.');
  await flushAll(gen,{manual:true});
  if(!current()||!cache||cache.pending||cache.dirty||cache.conflict||needsInitialPull||inflightSave||gardenPurchase||localWriteFailed||syncState!=='synced')return fail('Sync your account before playing Zoo.');
  if(checkOtherTabClobber(grade,id)||!acquireLease(grade,id))return fail('Another tab is syncing. Try again shortly.');
  const ref={gen,id,grade,seq:cache.seq,baseRevision:cache.revision};gardenPurchase=ref;
  try{
   const body={profile:id,day:payload.day,run:payload.run,...(action==='start'?{}:{version:payload.version,baseRevision:ref.baseRevision}),...(action==='open'?{door:payload.door}:{})};
   const ack=await apiCall(grade,'zoo/'+action,{method:'POST',token,body});
   if(!current())return fail('Account changed. Check Zoo after signing in again.');
   if(!ack||ack.available!==true)throw Error('Unexpected Zoo response.');
   const {data,revision,updatedAt,credited,...round}=ack;
   if(data!==undefined){
    if(!Number.isSafeInteger(revision)||revision<ref.baseRevision||!validEnvelope(data)||zooRewardTotal(data)!==round.total||zooRewardTotal(data)<zooRewardTotal(cache.envelope))throw Error('Unexpected Zoo reward confirmation.');
    if(cache.seq!==ref.seq||cache.dirty||cache.pending||checkOtherTabClobber(grade,id)){needsInitialPull=true;return fail('Zoo reward was confirmed. Reconcile your newer cloud save before continuing.')}
    applyEnvelope(data,{render:false});cache.envelope=clone(data);cache.revision=revision;cache.highestServerRev=Math.max(cache.highestServerRev||0,revision);cache.updatedAt=updatedAt;cache.pending=null;cache.dirty=false;cache.seq++;
    if(!writeCacheRaw(grade,id,cache)){localWriteFailed=true;needsInitialPull=true;return fail('Zoo reward saved in the cloud. Reconnect to load it safely.')}
    syncState='synced';syncDetail='Zoo rewards collected and saved.';renderStatusOnly();
   }
   return {ok:true,round};
  }catch(e){
   if(current()){if(e?.status===401)handleExpiredSession(e.message);else{needsInitialPull=true;syncDetail='Checking your cloud Zoo progress.';renderStatusOnly()}}
   return fail(e?.data?.code==='ZOO_DAY_CHANGED'?'A new Cairo day has started. Refresh Zoo.':e?.data?.code==='ZOO_ROUND_CHANGED'?'The Zoo changed in another tab. Refresh to continue.':e?.data?.code==='ZOO_SAVE_CONFLICT'?'Sync your coins and refresh Zoo before continuing.':'Could not confirm Zoo progress. Refresh safely before retrying.');
  }finally{if(gardenPurchase===ref)gardenPurchase=null;releaseLease(grade,id);if(current()&&needsInitialPull)scheduleRetry(200)}
 }
 async function flushAll(gen = accountGen, opts = {}) {
  if (gen !== accountGen || !active || authExpired || gardenPurchase) return
  refreshExamEnrollment(!!opts.manual);flushExamProof()
  if (needsInitialPull) {
   await reconcileWithCloud(gen)
   return
  }
  const force=!!(opts.manual||opts.forceRewards)
  await refreshStudyRewards(gen,{force})
  await flushSave(gen, opts)
  // A reconnect can follow an offline spend or immutable lost-ACK retry.
  // Check again after the earlier save settles, not only before it.
  if(force&&gen===accountGen&&syncState==='synced'&&await refreshStudyRewards(gen,{force:true}))await flushSave(gen,opts)
  if (gen === accountGen && active && !authExpired && active.profile.role === 'child') await flushEvents(gen)
 }

 // Compare local cache against cloud revision safely (never silently overwrite cloud revision).
 async function reconcileWithCloud(gen = accountGen) {
  if(gen===accountGen){refreshExamEnrollment(true);flushExamProof()}
  await reconcileSaveWithCloud(gen)
  if(await refreshStudyRewards(gen,{force:true}))await flushSave(gen)
 }
 async function reconcileSaveWithCloud(gen = accountGen) {
  if (gen !== accountGen || !active || !cache || authExpired || gardenPurchase || syncState === 'tab-conflict' || tabConflictRemote) return
  if (!hasValidBearer()) { handleExpiredSession(); return }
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
   else if (authExpired) return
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
  if (gen !== accountGen || !active || authExpired || active.profile.id !== snapProfile.id || active.grade !== snapProfile.grade) return
  if (!isObj(remote) || !Number.isInteger(remote.revision) || remote.revision < 0) {
   syncState = 'error'
   syncDetail = 'Unexpected cloud save reply. Progress stays safe on this device.'
   renderStatusOnly()
   return
  }
  cache.highestServerRev = Math.max(cache.highestServerRev || 0, remote.revision)
  if (remote.revision > 0 && remote.data !== null && !validEnvelope(remote.data)) {
   syncState = 'error'
   syncDetail = 'Cloud save format could not be verified. Nothing was changed.'
   renderStatusOnly()
   return
  }
  const remoteEnvValid = remote.data && validEnvelope(remote.data) ? remote.data : null
  const remoteDataRev = remoteEnvValid ? remote.revision : null

  const persistReconcile = () => {
   if (checkOtherTabClobber(snapProfile.grade, snapProfile.id)) {
    writeTabJournal(snapProfile.grade, snapProfile.id, snapshotCurrentEnvelope())
    return false
   }
   return writeCacheRaw(snapProfile.grade, snapProfile.id, cache)
  }

  const localHasUnsent = !!(cache.dirty || cache.pending)
  if (cache.conflict) {
   if (remote.revision !== cache.conflict.revision) cache.conflict.remoteExportedRevision = null
   cache.conflict.revision = remote.revision
   cache.conflict.updatedAt = remote.updatedAt ?? null
   cache.conflict.remoteData = remoteEnvValid
   cache.conflict.remoteDataRevision = remoteDataRev
   if (!persistReconcile()) return
   syncState = 'conflict'
   syncDetail = 'Different progress is saved on another device.'
   renderStatusOnly()
   return
  }

  if (localHasUnsent) {
   const baseRev = cache.pending ? cache.pending.baseRevision : cache.revision
   if (cache.pending?.rejected413) {
    needsInitialPull = false
    syncState = 'too-large'
    syncDetail = 'This save is too large for cloud sync. Reduce data or export a backup before retrying.'
    renderStatusOnly()
    return
   }
   if (remote.revision === baseRev || cache.pending?.attempted) {
    needsInitialPull = false
    await flushSave(gen)
    if (gen === accountGen && active && !authExpired && active.profile.role === 'child') await flushEvents(gen)
   } else {
    needsInitialPull = false
    cache.conflict = { revision: remote.revision, updatedAt: remote.updatedAt ?? null, remoteData: remoteEnvValid, remoteDataRevision: remoteDataRev, remoteExportedRevision: null, localExported: false, detectedAt: nowSec() }
    const wOk = persistReconcile()
    if (syncState === 'tab-conflict') return
    syncState = 'conflict'
    syncDetail = wOk
     ? 'Another device saved newer progress. Both versions are kept safe.'
     : 'Sync conflict and browser storage is full. Export a backup before closing this tab.'
    renderStatusOnly()
    if (dialogEl?.open && dialogMode === 'panel') { dialogMode = 'conflict'; renderDialog() }
   }
   return
  }

  needsInitialPull = false
  if (remote.revision === 0 || remote.data === null) {
   if (cache.revision > 0) {
    cache.conflict = { revision: 0, updatedAt: null, remoteData: null, remoteDataRevision: null, remoteExportedRevision: null, localExported: false, detectedAt: nowSec() }
    const wOk = persistReconcile()
    if (syncState === 'tab-conflict') return
    syncState = 'conflict'
    syncDetail = wOk
     ? 'Cloud save is empty while this device has earlier synced progress.'
     : 'Cloud save is empty and browser storage is full. Export a backup before closing this tab.'
    renderStatusOnly()
    return
   }
   cache.revision = 0
   cache.updatedAt = null
   const wOk = persistReconcile()
   if (syncState === 'tab-conflict') return
   syncState = wOk ? 'local' : 'error'
   syncDetail = wOk ? 'Ready · Saved on this device.' : 'Browser storage is full. Export a backup before closing this tab.'
   renderStatusOnly()
   return
  }

  if (remote.revision < cache.revision) {
   cache.conflict = { revision: remote.revision, updatedAt: remote.updatedAt ?? null, remoteData: remoteEnvValid, remoteDataRevision: remoteDataRev, remoteExportedRevision: null, localExported: false, detectedAt: nowSec() }
   const wOk = persistReconcile()
   if (syncState === 'tab-conflict') return
   syncState = 'conflict'
   syncDetail = wOk
    ? 'Cloud revision is older than this device cache.'
    : 'Cloud revision mismatch and browser storage is full. Export a backup now.'
   renderStatusOnly()
   return
  }

  if (checkOtherTabClobber(snapProfile.grade, snapProfile.id)) {
   writeTabJournal(snapProfile.grade, snapProfile.id, snapshotCurrentEnvelope())
   return
  }
  // Safe hydration of newer/matching cloud snapshot. A lost Zoo ACK can
  // reconcile coins while the current Light Games view remains open, rather than
  // unexpectedly taking the child out of the game. No dirty path reaches here.
  try {
   applyEnvelope(remote.data, { render: !document.getElementById('hLightGamesMount') })
   cache.envelope = makeEnvelope(remote.data.core, remote.data.all)
   cache.revision = remote.revision
   cache.updatedAt = Number.isInteger(remote.updatedAt) ? remote.updatedAt : null
   cache.dirty = false
   cache.pending = null
   cache.conflict = null
   const wOk = persistReconcile()
   if (syncState === 'tab-conflict') return
   syncState = wOk ? 'synced' : 'error'
   syncDetail = wOk ? 'Synced to your cloud account.' : 'Loaded cloud progress, but browser storage is full so the local copy was not updated.'
   renderStatusOnly()
   if (wOk && active.profile.role === 'child') await flushEvents(gen)
  } catch {
   syncState = 'error'
   syncDetail = 'Could not load cloud save safely. Local copy was kept.'
   renderStatusOnly()
  }
 }

 async function resumeOnlineCheck(gen = accountGen) {
  if (gen !== accountGen || !active || authExpired || syncState === 'tab-conflict' || tabConflictRemote || navigator.onLine === false) return
  if (!hasValidBearer()) { handleExpiredSession(); return }
  const snapProfile = { id: active.profile.id, grade: active.grade }
  const snapToken = active.token
  try {
   const me = await apiCall(snapProfile.grade, 'me', { token: snapToken })
   if (gen !== accountGen || !active || authExpired || syncState === 'tab-conflict' || tabConflictRemote || active.profile.id !== snapProfile.id || active.grade !== snapProfile.grade) return
   if (!isObj(me) || !validProfile(me.profile, snapProfile.grade) || me.profile.id !== snapProfile.id || !Number.isInteger(me.expires) || me.expires <= nowSec()) {
    handleExpiredSession('Your session could not be verified. Sign in again.')
    return
   }
   active.profile = { id: me.profile.id, grade: me.profile.grade, name: me.profile.name, role: me.profile.role }
   active.expires = me.expires
   writeSession(snapToken, me.expires, active.profile)
   cache.profile = { ...active.profile }
   if (checkOtherTabClobber(snapProfile.grade, snapProfile.id)) {
    writeTabJournal(snapProfile.grade, snapProfile.id, snapshotCurrentEnvelope())
    return
   }
   writeCacheRaw(snapProfile.grade, snapProfile.id, cache)
   await reconcileWithCloud(gen)
  } catch (err) {
   if (gen !== accountGen || !active || active.profile.id !== snapProfile.id || active.grade !== snapProfile.grade) return
   if (err.status === 401) handleExpiredSession(err.message)
   else if (!authExpired) {
    syncState = navigator.onLine === false ? 'offline' : 'pending'
    syncDetail = navigator.onLine === false ? 'Offline · Using saved progress on this device.' : 'Could not reach cloud right now. Saved on this device.'
    renderStatusOnly()
   }
  }
 }

 // Transactional activation of an authenticated profile: apply/render BEFORE committing identity or session.
 function activateProfile(profile, token, expires, { render = true, rejectCorruptCache = false } = {}) {
  if (!validProfile(profile, PACK_GRADE)) throw Error(`Use a Grade ${PACK_GRADE} account here.`)
  const prev = { active, cache, syncState, syncDetail, needsInitialPull, authExpired, lost, localWriteFailed, pendingReauthProfile, tabConflictRemote, autoRetries, throttleUntil, lastWrittenStamp }
  const hadGuestCache = !!guestCache
  if (!guestCache) captureGuestFromMemory()
  const rawStored = safeGet('localStorage', cacheKey(profile.grade, profile.id))
  const existing = readCache(profile.grade, profile.id)
  if (rawStored && !existing && rejectCorruptCache) {
   throw Error('Saved progress for this account could not be verified.')
  }
  const nextActive = { profile: { id: profile.id, grade: profile.grade, name: profile.name, role: profile.role }, token, expires, grade: profile.grade }
  const nextCache = existing ? clone(existing) : blankProfileCache(nextActive.profile)
  if (existing) nextCache.profile = { ...nextActive.profile }
  const nextNeedsPull = !existing
  const nextLastStamp = existing ? Math.max(lastWrittenStamp, existing.writtenAt || 0) : lastWrittenStamp
  try {
   applyEnvelope(nextCache.envelope, { render })
   active = nextActive
   cache = nextCache
   needsInitialPull = nextNeedsPull
   lastWrittenStamp = nextLastStamp
   authExpired = false
   pendingReauthProfile = null
   tabConflictRemote = null
   autoRetries = 0
   throttleUntil = 0
   if (active.profile.role !== 'child' && cache.events.length) {
    cache.events = []
    writeCacheRaw(profile.grade, profile.id, cache)
   }
   // Recover any divergent journal left by an earlier tab strictly for this exact (grade, profile.id).
   const recovered = discoverTabJournal(profile.grade, profile.id, cache)
   if (recovered) {
    tabConflictRemote = { ...clone(recovered.entry), _journalKey: recovered.key, _fromJournal: true }
    cache.highestServerRev = Math.max(cache.highestServerRev || 0, recovered.entry.highestServerRev || 0, recovered.entry.revision || 0)
    syncState = 'tab-conflict'
    syncDetail = 'Saved progress from an earlier tab was found. Both copies are kept safe.'
   } else {
    syncState = cache.conflict ? 'conflict'
     : navigator.onLine === false ? 'offline'
     : (cache.dirty || cache.pending) ? 'pending'
     : cache.revision > 0 ? 'synced' : 'local'
    syncDetail = cache.conflict ? 'Different progress is saved on another device.'
     : navigator.onLine === false ? 'Offline · Using saved progress on this device.'
     : (cache.dirty || cache.pending) ? 'Saved on this device · Ready to sync.'
     : cache.revision > 0 ? 'Synced to your cloud account.' : 'Ready · Saved on this device.'
   }
   renderStatusOnly()
  } catch (err) {
   active = prev.active
   cache = prev.cache
   syncState = prev.syncState
   syncDetail = prev.syncDetail
   needsInitialPull = prev.needsInitialPull
   authExpired = prev.authExpired
   lost = prev.lost
   localWriteFailed = prev.localWriteFailed
   pendingReauthProfile = prev.pendingReauthProfile
   tabConflictRemote = prev.tabConflictRemote
   autoRetries = prev.autoRetries
   throttleUntil = prev.throttleUntil
   lastWrittenStamp = prev.lastWrittenStamp
   if (!active) restoreGuestSlots()
   if (!hadGuestCache && !active) captureGuestFromMemory(!!guestStorageFailed)
   renderStatusOnly()
   throw err
  }
 }

 // Login / register / re-auth handler.
 async function submitAuth(mode, grade, rawName, password, confirm, myAuthGen) {
  if (!authAllowed()) throw Error('Cloud accounts work only on https://nilecity.pages.dev.')
  if (grade !== PACK_GRADE) throw Error(`Use a Grade ${PACK_GRADE} Study Hub account here.`)
  const name = validateUsername(rawName)
  validatePassword(password, mode === 'register' ? confirm : undefined)
  const gen = accountGen
  const checkStale = () => {
   if (gen !== accountGen || (myAuthGen !== undefined && myAuthGen !== authGen)) {
    throw Object.assign(Error('Cancelled.'), { stale: true })
   }
  }
  const credential = await deriveCredential(password, name, grade, gen, myAuthGen)
  checkStale()
  const body = { name, credential }
  const res = await apiCall(grade, mode === 'register' ? 'register' : 'login', { method: 'POST', body })
  checkStale()
  if (!isObj(res) || !validProfile(res.profile, grade) || !validToken(res.token) || !Number.isInteger(res.expires) || res.expires <= nowSec()) {
   throw Error('Sign-in reply could not be verified.')
  }
  // If re-authenticating inside an expired same-profile session, preserve in-memory state cleanly.
  const sameExpired = active && active.profile.id === res.profile.id && active.grade === res.profile.grade && (authExpired || syncState === 'expired')
  if (sameExpired) {
   checkStale()
   if (!writeSession(res.token, res.expires, res.profile)) {
    throw Error('This browser could not keep your sign-in session.')
   }
   active.token = res.token
   active.expires = res.expires
   active.profile = { ...res.profile }
   authExpired = false
   pendingReauthProfile = null
   syncState = tabConflictRemote ? 'tab-conflict' : 'pending'
   syncDetail = tabConflictRemote ? 'Progress changed in another open tab. Both copies are kept safe.' : 'Signed in · Checking cloud progress…'
   renderStatusOnly()
   if (!tabConflictRemote) {
    const nextGen = ++accountGen
    await reconcileWithCloud(nextGen)
   }
   return res.profile
  }
  checkStale()
  const prevActive = active
  const prevCache = cache
  const prevSyncState = syncState
  const prevSyncDetail = syncDetail
  const prevNeedsPull = needsInitialPull
  const prevAuthExpired = authExpired
  teardownActiveView(true)
  const nextGen = accountGen
  try {
   activateProfile(res.profile, res.token, res.expires, { render: true })
   if (!writeSession(res.token, res.expires, res.profile)) {
    throw Error('This browser could not keep your sign-in session.')
   }
  } catch (err) {
   clearSession()
   if (prevActive && prevCache) {
    active = prevActive
    cache = prevCache
    syncState = prevSyncState
    syncDetail = prevSyncDetail
    needsInitialPull = prevNeedsPull
    authExpired = prevAuthExpired
    try { applyEnvelope(prevCache.envelope, { render: true }) } catch {}
   } else {
    active = null
    cache = null
    syncState = 'guest'
    syncDetail = ''
    needsInitialPull = false
    authExpired = false
    restoreGuestSlots()
    try { if (origHome) origHome() } catch {}
   }
   renderStatusOnly()
   throw err
  }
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
 // A resolution may discover more than one divergent tab. Preserve every earlier
 // safety copy before replacing the latest one. Never silently evict archived data.
 function listSafetyArchives() {
  if (!active) return []
  const prefix = SAFETY_ARCHIVE_PREFIX + 'g' + active.grade + '.' + active.profile.id + '.'
  const out = []
  try {
   for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i)
    if (!k || !k.startsWith(prefix)) continue
    const x = parseJson(safeGet('localStorage', k), null)
    if (x?.v === 1 && x.grade === active.grade && x.profile === active.profile.id && validEnvelope(x.backup?.envelope)) out.push({ key: k, backup: x.backup })
   }
  } catch { return [] }
  return out.sort((a,b) => (b.backup.at || 0) - (a.backup.at || 0))
 }
 function archivePriorSafety(next, candidates) {
  if (!active) return false
  const archives = listSafetyArchives()
  const seen = new Set(archives.map(x => JSON.stringify(x.backup.envelope)))
  const nextJson = JSON.stringify(next)
  for (const prior of candidates) {
   if (!validEnvelope(prior?.envelope)) continue
   const sig = JSON.stringify(prior.envelope)
   if (sig === nextJson || seen.has(sig)) continue
   if (seen.size >= MAX_SAFETY_ARCHIVES || !safeSet('localStorage',
     SAFETY_ARCHIVE_PREFIX + 'g' + active.grade + '.' + active.profile.id + '.' + makeId(),
     JSON.stringify({v:1, grade:active.grade, profile:active.profile.id, backup:clone(prior)}))) {
    syncDetail = 'Earlier safety copies cannot be archived yet. Export an earlier backup and remove its saved copy, then retry. No progress was replaced.'
    renderStatusOnly()
    return false
   }
   seen.add(sig)
  }
  return true
 }
 function saveSafetyBackup(env) {
  if (!cache || !archivePriorSafety(env, [cache.backupSafety])) return false
  cache.backupSafety = { at: nowSec(), revision: cache.revision, envelope: clone(env) }
  return true
 }
 function resolveKeepCloud() {
  const c = cache?.conflict
  if (!active || !c || !validEnvelope(c.remoteData) || c.remoteDataRevision !== c.revision) return
  const remoteEnv = clone(c.remoteData)
  const remoteRev = c.revision
  const remoteUpd = c.updatedAt
  const prevLocal = clone(cache.envelope)
  if (checkOtherTabClobber(active.grade, active.profile.id)) {
   writeTabJournal(active.grade, active.profile.id, snapshotCurrentEnvelope())
   return
  }
  if (!archivePriorSafety(prevLocal, [cache.backupSafety])) return
  try {
   applyEnvelope(remoteEnv, { render: true })
  } catch {
   if (!authExpired) {
    syncState = 'conflict'
    syncDetail = 'Could not load cloud progress safely. Local copy was kept.'
   }
   renderStatusOnly()
   return
  }
  cache.backupSafety = { at: nowSec(), revision: cache.revision, envelope: clone(prevLocal) }
  cache.envelope = remoteEnv
  cache.revision = remoteRev
  cache.highestServerRev = Math.max(cache.highestServerRev || 0, remoteRev)
  cache.updatedAt = remoteUpd
  cache.seq = (cache.seq || 0) + 1
  cache.dirty = false
  cache.pending = null
  cache.conflict = null
  const wOk = writeCacheRaw(active.grade, active.profile.id, cache)
  if (!authExpired) {
   syncState = wOk ? 'synced' : 'error'
   syncDetail = wOk
    ? 'Loaded cloud progress. Your earlier device copy was kept in browser safety backup.'
    : 'Loaded cloud progress in this tab, but browser storage is full. Export a backup now.'
  }
  renderStatusOnly()
  const gen=accountGen;refreshStudyRewards(gen,{force:true}).then(changed=>{if(changed)flushSave(gen)})
 }
 async function resolveReplaceCloud() {
  const c = cache?.conflict
  if (!active || !c) return
  const remoteMatched = !!(c.remoteData && validEnvelope(c.remoteData) && c.remoteDataRevision === c.revision)
  if (!remoteMatched) {
   syncDetail = 'Reload the cloud preview before replacing cloud progress.'
   renderStatusOnly()
   return
  }
  if(!expansionSame(c.remoteData,cache.envelope)){syncDetail='Keep the cloud copy to protect your purchased expansion. Your local copy remains available to export.';renderStatusOnly();return}
  if(studyTotal(c.remoteData)>studyTotal(cache.envelope)){
   syncDetail='The cloud copy includes Study Hub coins not in this device copy. Keep the cloud copy to protect those coins and purchases; your local copy stays in safety backup.';renderStatusOnly();if(dialogEl?.open)setMsg(syncDetail,'warn');return
  }
  const remoteExported = c.remoteExportedRevision === c.revision
  if (localWriteFailed && !remoteExported) {
   syncDetail = `Browser storage is full — export the cloud copy of rev ${c.revision} first before replacing cloud.`
   renderStatusOnly()
   return
  }
  if (authExpired || !hasValidBearer()) { handleExpiredSession(); return }
  if (checkOtherTabClobber(active.grade, active.profile.id)) {
   writeTabJournal(active.grade, active.profile.id, snapshotCurrentEnvelope())
   return
  }
  const remoteRev = c.revision
  const prevSafety = cache.backupSafety
  const prevDirty = cache.dirty
  if (!saveSafetyBackup(c.remoteData)) return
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
  const wOk = writeCacheRaw(active.grade, active.profile.id, cache)
  if (!wOk && !remoteExported) {
   cache.conflict = c
   cache.backupSafety = prevSafety
   cache.pending = null
   cache.dirty = prevDirty
   syncState = 'conflict'
   syncDetail = `Could not save a safety copy of cloud rev ${remoteRev} (storage full). Export the cloud copy first.`
   renderStatusOnly()
   return
  }
  syncState = 'pending'
  syncDetail = 'Replacing cloud progress with this device…'
  renderStatusOnly()
  await flushSave(accountGen)
 }
 function mergeEventsUnique(a, b, sentIdsA, sentIdsB) {
  if (active?.profile?.role !== 'child') return { events: [], sentEventIds: [] }
  const sent = [...new Set([...(sentIdsA || []), ...(sentIdsB || [])])].slice(-MAX_SENT_EVENT_IDS)
  const sentSet = new Set(sent)
  const seen = new Set()
  const merged = []
  for (const ev of [...(a || []), ...(b || [])]) {
   const c = cleanEvent(ev)
   if (!c || sentSet.has(c.id) || seen.has(c.id)) continue
   seen.add(c.id)
   merged.push(c)
  }
  return { events: merged.slice(-MAX_EVENTS_QUEUE), sentEventIds: sent }
 }
 function resolveTabUseOther() {
  if (!active || !tabConflictRemote || !validEnvelope(tabConflictRemote.envelope)) return
  const liveLocal = snapshotCurrentEnvelope()
  if(losesExpansion(liveLocal,tabConflictRemote.envelope)){syncDetail='This older tab copy would remove your purchased expansion.';renderStatusOnly();return}
  const localEvents = cache?.events || []
  const localSent = cache?.sentEventIds || []
  const localHighRev = cache?.highestServerRev || 0
  const resolvedKey = tabConflictRemote._journalKey || null
  const fromJournal = !!tabConflictRemote._fromJournal
  const other = clone(tabConflictRemote)
  delete other._journalKey
  delete other._fromJournal
  delete other.tabId
  delete other.at
  other.v = 1
  other.profile = { ...active.profile }
  other.revision = Number.isInteger(other.revision) ? other.revision : (cache?.revision ?? 0)
  other.seq = Math.max(cache?.seq ?? 0, other.seq ?? 0) + 1
  if (fromJournal) {
   other.dirty = true
   other.pending = other.pending || {
    mutationId: makeId(),
    baseRevision: other.revision,
    seq: other.seq,
    data: clone(other.envelope),
    attempted: false,
    createdAt: nowSec()
   }
  } else {
   other.dirty = !!other.dirty
  }
  other.conflict = other.conflict || null
  const union = mergeEventsUnique(other.events, localEvents, other.sentEventIds, localSent)
  other.events = union.events
  other.sentEventIds = union.sentEventIds
  other.highestServerRev = Math.max(localHighRev, other.highestServerRev || 0, other.revision || 0)
  if (!archivePriorSafety(liveLocal, [cache?.backupSafety, other.backupSafety])) return
  other.backupSafety = { at: nowSec(), revision: cache?.revision ?? 0, envelope: clone(liveLocal) }
  // Apply other tab's snapshot into memory with rollback if invalid/fails.
  applyEnvelope(other.envelope, { render: true })
  cache = other
  const wOk = writeCacheRaw(active.grade, active.profile.id, cache)
  if (!wOk) {
   if (!authExpired) {
    syncState = 'error'
    syncDetail = 'Loaded the other tab’s progress, but browser storage is full. Export a backup now.'
   } else {
    syncState = 'expired'
   }
   renderStatusOnly()
   return
  }
  if (resolvedKey) safeDel('localStorage', resolvedKey)
  clearTabJournal(active.grade, active.profile.id)
  const nextJournal = discoverTabJournal(active.grade, active.profile.id, cache)
  if (nextJournal) {
   tabConflictRemote = { ...clone(nextJournal.entry), _journalKey: nextJournal.key, _fromJournal: true }
   if (!authExpired) {
    syncState = 'tab-conflict'
    syncDetail = 'Loaded that copy, and found another saved tab copy to review.'
   } else syncState = 'expired'
   renderStatusOnly()
   return
  }
  tabConflictRemote = null
  if (!authExpired) {
   syncState = cache.conflict ? 'conflict' : (cache.dirty || cache.pending) ? 'pending' : (cache.revision > 0 ? 'synced' : 'local')
   syncDetail = 'Loaded the other tab’s progress. This tab’s earlier copy was saved as a safety backup.'
   if (syncState === 'pending') scheduleSync(200)
  } else {
   syncState = 'expired'
  }
  renderStatusOnly()
 }
 function resolveTabKeepMine() {
  if (!active || !cache) return
  const liveLocal = snapshotCurrentEnvelope()
  const resolvedKey = tabConflictRemote?._journalKey || null
  const fromJournal = !!tabConflictRemote?._fromJournal
  const rawStored = parseJson(safeGet('localStorage', cacheKey(active.grade, active.profile.id)), null)
  const other = fromJournal
   ? tabConflictRemote
   : (isObj(rawStored) && rawStored.v === 1 && rawStored.writer !== tabId && validEnvelope(rawStored.envelope))
    ? rawStored
    : tabConflictRemote
  if(losesExpansion(other?.envelope,liveLocal)){syncDetail='Keep the other tab copy to retain your purchased expansion.';renderStatusOnly();return}
  const otherSeq = other?.seq || 0
  const otherRev = other?.revision || 0
  // Safety-backup the other tab's snapshot before replacing shared cache.
  if (other?.envelope && validEnvelope(other.envelope)) {
   if (!archivePriorSafety(other.envelope, [cache.backupSafety, other.backupSafety])) return
   cache.backupSafety = { at: nowSec(), revision: otherRev, envelope: clone(other.envelope) }
   cache.highestServerRev = Math.max(cache.highestServerRev || 0, other.highestServerRev || 0, otherRev)
   const union = mergeEventsUnique(cache.events, other.events, cache.sentEventIds, other.sentEventIds)
   cache.events = union.events
   cache.sentEventIds = union.sentEventIds
  }
  cache.envelope = liveLocal
  cache.revision = Math.max(cache.revision, otherRev)
  cache.seq = Math.max(cache.seq, otherSeq) + 1
  cache.pending = {
   mutationId: makeId(),
   baseRevision: cache.revision,
   seq: cache.seq,
   data: clone(liveLocal),
   attempted: false,
   createdAt: nowSec()
  }
  cache.dirty = true
  const wOk = writeCacheRaw(active.grade, active.profile.id, cache)
  if (!wOk) {
   // Keep conflict reference and journal if storage write failed so nothing is silently dropped.
   if (!authExpired) {
    syncState = 'error'
    syncDetail = 'Browser storage is full. Kept this tab’s copy in memory — export a backup now.'
   }
   writeTabJournal(active.grade, active.profile.id, liveLocal)
   renderStatusOnly()
   return
  }
  if (resolvedKey) safeDel('localStorage', resolvedKey)
  clearTabJournal(active.grade, active.profile.id)
  const nextJournal = discoverTabJournal(active.grade, active.profile.id, cache)
  if (nextJournal) {
   tabConflictRemote = { ...clone(nextJournal.entry), _journalKey: nextJournal.key, _fromJournal: true }
   if (!authExpired) {
    syncState = 'tab-conflict'
    syncDetail = 'Kept this tab’s progress, and found another saved tab copy to review.'
   } else syncState = 'expired'
   renderStatusOnly()
   return
  }
  tabConflictRemote = null
  if (!authExpired) {
   syncState = navigator.onLine === false ? 'offline' : 'pending'
   syncDetail = 'Keeping this tab’s progress. The other tab’s copy was saved as a safety backup.'
   renderStatusOnly()
   if (syncState === 'pending') scheduleSync(200)
  } else {
   syncState = 'expired'
   renderStatusOnly()
  }
 }

 // NC1 / NC2 / NC3 Backup & explicit migration (never includes tokens or passwords).
 function buildEnvelopeBackupText(env, label = 'snapshot') {
  if (!active) return ''
  const safeEnv = makeEnvelope(env?.core ?? null, env?.all || {})
  const payload = {
   version: 1,
   profile: { id: active.profile.id, grade: active.grade, name: active.profile.name },
   core: safeEnv.core,
   all: safeEnv.all
  }
  return `Nile City · ${active.profile.name} (Grade ${active.grade} account · ${label}) · ${today()}\nNC3-g${active.grade}-${active.profile.id} ${JSON.stringify(payload)}`
 }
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
  const m12grade = raw.match(/^NC([12])-g([56])-([01]) (\{.*\})$/)
  if (m12grade && Number(m12grade[2]) !== PACK_GRADE) throw Error('This guest backup belongs to another grade.')
  // Old unscoped guest files may contain both grades and a shared economy.
  // Do not silently import them into a named profile.
  const m12old = raw.match(/^NC([12])-([01]) (\{.*\})$/)
  if (m12old) throw Error('This older guest backup has no grade identity. Keep the original file for a reviewed import.')
  const m12 = m12grade && [m12grade[0], m12grade[1], m12grade[3], m12grade[4]]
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
   if(zooRewardTotal(env)>0)throw Error('Collected Zoo rewards belong to the original account. Use that account’s NC3 backup.')
   if((env.all.house?.blockGardenLevel??0)>0)throw Error('Paid block Garden belongs to its original account. Use that account’s NC3 backup.')
   if(env.all.house?.studyCredits!==undefined)throw Error('Study Hub coins belong to their original cloud account. Use that account’s NC3 backup.')
   return { kind: 'NC' + ver, sourceLabel: `Guest Player ${slot} backup`, env }
  }
  throw Error('This is not a Nile City backup, or a part of it is missing.')
 }
 async function applyImportedEnvelope(env) {
  if (!active || !cache) throw Error('Not signed in.')
  const prev = clone(cache.envelope)
  // On the small build, keep existing cloud core intact if backup had core:null.
  const nextEnv = makeEnvelope(env.core == null && isLite() ? cache.envelope.core : env.core, env.all)
  if (!validEnvelope(nextEnv)) throw Error('This backup is damaged.')
  if(!expansionSame(prev,nextEnv))throw Error('Purchased expansion belongs to its original cloud account and cannot be changed by restoring a backup. Keep your current cloud save.');
  const marker=nextEnv.all.house?.studyCredits
  if(marker&&(marker.profile!==active.profile.id||marker.grade!==active.grade))throw Error('Study Hub coins belong to a different account.')
  if(studyTotal(nextEnv)<studyTotal(prev))throw Error('This backup predates your Study Hub coin history. Restoring it could lose spent coins or duplicate grants; keep your current cloud save.')
  if(marker){
   if(!hasValidBearer()||navigator.onLine===false)throw Error('Connect and sign in to verify this Study Hub coin receipt before restoring.')
   const gen=accountGen,cur=cache,seq=cache.seq,checked=dialogRestoreChecked,{grade,profile,token}=active
   const verified=await apiCall(grade,'rewards/validate',{method:'POST',body:{profile:profile.id,receipt:marker},token})
   if(gen!==accountGen||cache!==cur||cache.seq!==seq||!active||active.profile.id!==profile.id||active.grade!==grade||active.token!==token||authExpired||!dialogEl?.open||dialogMode!=='backup'||dialogRestoreChecked!==checked||checkOtherTabClobber(grade,profile.id))throw Error('Your progress, account or backup preview changed during verification. Preview it again.')
   if(verified?.ok!==true||verified.total!==marker.total)throw Error('The Study Hub coin receipt could not be verified.')
  }
  if (!archivePriorSafety(prev, [cache.backupSafety])) throw Error(syncDetail)
  applyEnvelope(nextEnv, { render: true })
  cache.backupSafety = { at: nowSec(), revision: cache.revision, envelope: clone(prev) }
  cache.envelope = nextEnv
  cache.seq = (cache.seq || 0) + 1
  cache.dirty = true
  if (checkOtherTabClobber(active.grade, active.profile.id)) {
   writeTabJournal(active.grade, active.profile.id, nextEnv)
   return { ok: false, tabConflict: true }
  }
  if (!cache.conflict && !needsInitialPull) {
   const canUpdatePending = cache.pending && !cache.pending.attempted && !(inflightSave && inflightSave.mutationId === cache.pending.mutationId)
   if (!cache.pending) {
    cache.pending = {
     mutationId: makeId(),
     baseRevision: cache.revision,
     seq: cache.seq,
     data: clone(nextEnv),
     attempted: false,
     createdAt: nowSec()
    }
   } else if (canUpdatePending) {
    if (cache.pending.rejected413) {
     cache.pending.mutationId = makeId()
     cache.pending.rejected413 = false
    }
    cache.pending.data = clone(nextEnv)
    cache.pending.seq = cache.seq
   }
   // If cache.pending.attempted is true (in-flight or unknown outcome), preserve its exact mutationId & payload until ack/conflict.
  }
  const wOk = writeCacheRaw(active.grade, active.profile.id, cache)
  if (!wOk) {
   if (!authExpired) {
    syncState = 'error'
    syncDetail = 'Imported in this tab only (browser storage is full). Export a backup now.'
   }
   renderStatusOnly()
   return { ok: false, storageFailed: true }
  }
  if (!cache.conflict && !authExpired && syncState !== 'expired' && syncState !== 'tab-conflict') {
   syncState = navigator.onLine === false ? 'offline' : 'pending'
   syncDetail = 'Imported · Saved on this device.'
   renderStatusOnly()
   if (syncState === 'pending' && cache.pending && !cache.pending.attempted && !inflightSave) scheduleSync(300)
  }
  return { ok: true }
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
  const packNote = active.grade === PACK_GRADE ? '' : ` · Grade ${PACK_GRADE} pack`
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

 function clearAuthInputs() {
  for (const ref of activePwRefs) {
   try { ref.value = '' } catch {}
  }
  activePwRefs = []
 }
 function cancelPendingAuth() {
  authGen++
  dialogBusy = false
  clearAuthInputs()
 }
 function ensureDialog() {
  if (dialogEl && dialogEl.isConnected) return dialogEl
  dialogEl = document.createElement('dialog')
  dialogEl.id = 'nileAcctDialog'
  dialogEl.setAttribute('aria-labelledby', 'naDialogTitle')
  dialogEl.addEventListener('close', () => {
   cancelPendingAuth()
   dialogEl.returnValue = ''
   dialogMsg = ''
   dialogMsgKind = ''
   dialogRestoreChecked = ''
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

 function gradeNote(g) {
  return g === PACK_GRADE ? `Grade ${g} account · Grade ${PACK_GRADE} lessons and games. Your progress and clubhouse sync privately.`
   : `This is the Grade ${PACK_GRADE} learning pack, not Grade ${g}. Switch to your matching grade from the home screen for its lessons and games. Your account progress stays separate.`
 }

 function gradeFieldset(onChange) {
  const fs = el('fieldset', { className: 'na-fieldset' }, el('legend', { textContent: 'Account grade' }))
  const grid = el('div', { className: 'na-grade-grid' })
  for (const g of [PACK_GRADE]) {
   const inp = el('input', { type: 'radio', name: 'naGrade', id: 'naGrade' + g, value: String(g), checked: dialogGrade === g })
   inp.addEventListener('change', () => {
    if (inp.checked) {
     authGen++
     dialogBusy = false
     dialogGrade = g
     onChange?.(g)
    }
   })
   grid.append(el('label', { className: 'na-grade-opt', for: 'naGrade' + g }, inp, `Grade ${g} account`))
  }
  fs.append(grid)
  const note = el('p', { className: 'na-hint', id: 'naGradeNote', textContent: gradeNote(dialogGrade) })
  fs.append(note)
  return fs
 }

 function pwField(id, labelText, autoComplete, hintText, enterHint = 'done') {
  const inp = el('input', {
   type: 'password', id, name: id, className: 'na-input',
   autocomplete: autoComplete, required: true, enterkeyhint: enterHint,
   'aria-describedby': hintText ? id + 'Hint ' + id + 'Err' : id + 'Err'
  })
  activePwRefs.push(inp)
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
  closeBtn.addEventListener('click', () => { cancelPendingAuth(); dialogEl.close() })
  return el('header', { className: 'na-head' }, el('h1', { id: 'naDialogTitle', textContent: title }), closeBtn)
 }

 function renderAuthView(body) {
  clearAuthInputs()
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

  const reauth = !!(active && authExpired && pendingReauthProfile)
  if (reauth) dialogGrade = pendingReauthProfile.grade

  if (!reauth) {
   const gradeFs = gradeFieldset(g => {
    const n = body.querySelector('#naGradeNote')
    if (n) n.textContent = gradeNote(g)
   })
   body.append(gradeFs)

   const tabs = el('div', { className: 'na-tabs', role: 'group', 'aria-label': 'Account options' })
   const mkTab = (id, label, extra = '') => {
    const b = el('button', { type: 'button', className: 'na-tab ' + extra, 'aria-pressed': String(dialogAuthTab === id), textContent: label })
    b.addEventListener('click', () => {
     if (id === 'guest') { cancelPendingAuth(); dialogEl.close(); return }
     authGen++
     dialogBusy = false
     clearAuthInputs()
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
   // Clear password/confirm inputs by direct element reference even if Show password switched type='text'.
   pf.inp.value = ''
   if (cf) cf.inp.value = ''
   clearAuthInputs()
   const myAuthGen = ++authGen
   dialogBusy = true
   submitBtn.disabled = true
   setMsg(isReg ? 'Creating your account…' : 'Signing in…', '')
   try {
    await submitAuth(isReg ? 'register' : 'login', dialogGrade, u, pw, cfv, myAuthGen)
    if (myAuthGen !== authGen || !dialogEl?.open) return
    dialogBusy = false
    dialogMode = cache?.conflict ? 'conflict' : 'panel'
    dialogMsg = cache?.conflict ? 'Another device saved newer progress.' : (isReg ? 'Account created and ready.' : 'Signed in.')
    dialogMsgKind = cache?.conflict ? 'warn' : 'ok'
    renderDialog()
   } catch (err) {
    if (myAuthGen !== authGen) return
    dialogBusy = false
    submitBtn.disabled = false
    if (!err?.stale) setMsg(err.message || 'Could not sign in. Try again.', 'err')
   }
  })

  body.append(formEl, live)
  if (reauth) {
   const row = el('div', { className: 'na-actions' })
   const exp = el('button', { type: 'button', className: 'na-btn', textContent: 'Export local backup' })
   exp.addEventListener('click', () => { cancelPendingAuth(); dialogMode = 'backup'; renderDialog() })
   const out = el('button', { type: 'button', className: 'na-btn na-btn-danger', textContent: 'Switch to Guest' })
   out.addEventListener('click', () => { cancelPendingAuth(); dialogMode = 'signout'; renderDialog() })
   row.append(exp, out)
   body.append(row)
  }
  setTimeout(() => { if (dialogEl?.open) (reauth ? pf.inp : nf.inp).focus({ preventScroll: true }) }, 0)
 }

 function renderSafetyArchive(body) {
  if (!active) return
  const entries = listSafetyArchives()
  if (!entries.length) return
  const section = el('div', { className: 'na-section' }, el('strong', { textContent: 'Earlier safety backups' }),
   el('p', { className: 'na-hint', textContent: 'Each copy stays here until you export it and explicitly remove it. Import a saved NC3 file to recover its progress.' }))
  for (const entry of entries) {
   const b = entry.backup
   const remove = el('button', { type: 'button', className: 'na-btn', disabled: true, textContent: 'Remove exported copy' })
   const exp = el('button', { type: 'button', className: 'na-btn', textContent: `Export earlier backup (${countCoins(b.envelope.all)} coins)` })
   exp.addEventListener('click', () => {
    downloadTextFile(`nile-city-g${active.grade}-${active.profile.id}-safety-${entry.key.split('.').at(-1)}.txt`, buildEnvelopeBackupText(b.envelope, 'earlier safety copy'))
    remove.disabled = false
    setMsg('Backup export requested. Verify your saved file before removing the browser copy.', 'warn')
   })
   remove.addEventListener('click', () => {
    if (remove.disabled || !active || !listSafetyArchives().some(x => x.key === entry.key)) return
    if (!safeDel('localStorage', entry.key)) { setMsg('Could not remove this browser copy.', 'warn'); return }
    renderDialog()
    setMsg('Exported browser copy removed.', 'ok')
   })
   section.append(el('div', { className: 'na-card' }, el('span', { textContent: `${countCoins(b.envelope.all)} coins · ${countLessons(b.envelope.all)} finished lessons · ${fmtTime(b.at)}` }), el('div', { className:'na-actions' }, exp, remove)))
  }
  body.append(section)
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
  if (active.grade !== PACK_GRADE) {
   card.append(el('p', { className: 'na-hint', textContent: gradeNote(active.grade) }))
  }
  if (active.profile.role === 'friend') {
   card.append(el('p', { className: 'na-hint', textContent: 'Your progress syncs privately. Friend activity is not sent to the family dashboard.' }))
  }
  card.append(el('p', { textContent: `${syncDetail || 'Saved on this device.'} · ${countLessons(cache.envelope.all)} finished lessons · ${countCoins(cache.envelope.all)} coins.` }))
  if(studyTotal(cache.envelope)>0)card.append(el('p',{className:'na-hint',textContent:`${studyTotal(cache.envelope)} coins earned from Study Hub practice (lifetime, includes spent coins).`}))
  if (cache.updatedAt) card.append(el('small', { className: 'na-hint', textContent: 'Last cloud save: ' + fmtTime(cache.updatedAt) }))
  body.append(card)

  if (authExpired || syncState === 'expired') {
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
  if (!authExpired && syncState !== 'expired' && syncState !== 'conflict' && syncState !== 'tab-conflict') {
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
  if (cache.backupSafety?.envelope) {
   const safBtn = el('button', { type: 'button', className: 'na-btn', textContent: 'Export safety backup' })
   safBtn.addEventListener('click', () => {
    downloadTextFile(`nile-city-g${active.grade}-${active.profile.id}-safety-${today()}.txt`, buildEnvelopeBackupText(cache.backupSafety.envelope, 'safety copy'))
    setMsg('Safety backup exported.', 'ok')
   })
   actions.append(safBtn)
  }
  const impGuestBtn = el('button', { type: 'button', className: 'na-btn', textContent: 'Import guest slot' })
  impGuestBtn.addEventListener('click', () => { dialogMode = 'guest-import'; renderDialog() })
  const outBtn = el('button', { type: 'button', className: 'na-btn na-btn-danger', textContent: 'Sign out' })
  outBtn.addEventListener('click', () => {
   if (localWriteFailed || lost || cache.dirty || cache.pending || cache.conflict || syncState === 'tab-conflict') { dialogMode = 'signout'; renderDialog() }
   else signOutToGuest().then(() => dialogEl.close())
  })
  actions.append(bkBtn, impGuestBtn, outBtn)
  body.append(actions, live)
  renderSafetyArchive(body)
 }

 function renderConflictView(body) {
  if (!active || !cache?.conflict) { dialogMode = 'panel'; renderPanelView(body); return }
  const c = cache.conflict
  const remoteMatched = !!(c.remoteData && validEnvelope(c.remoteData) && c.remoteDataRevision === c.revision)
  const remoteExported = c.remoteExportedRevision === c.revision
  const canReplace = remoteMatched && expansionSame(cache.envelope,c.remoteData) && (!localWriteFailed || remoteExported)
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
     el('span', { textContent: remoteMatched ? `${countCoins(c.remoteData.all)} coins` : 'Preview unavailable' }),
     el('span', { textContent: remoteMatched ? `${countLessons(c.remoteData.all)} finished lessons` : `Revision ${c.revision}` }),
     el('small', { className: 'na-hint', textContent: c.updatedAt ? fmtTime(c.updatedAt) : `Revision ${c.revision}` })
    )
   )
  )
  const expBtn = el('button', { type: 'button', className: 'na-btn', textContent: '1. Export local backup first' })
  expBtn.addEventListener('click', () => {
   downloadTextFile(`nile-city-g${active.grade}-${active.profile.id}-conflict-${today()}.txt`, buildAccountBackupText())
   c.localExported = true
   if (!checkOtherTabClobber(active.grade, active.profile.id)) writeCacheRaw(active.grade, active.profile.id, cache)
   renderDialog()
   setMsg(localWriteFailed ? 'Local backup downloaded. Browser storage is full, so also export the cloud copy before replacing cloud.' : 'Backup file saved. Both versions are still here.', localWriteFailed ? 'warn' : 'ok')
  })
  const confirmBox = el('div', { className: 'na-section' })
  const askConfirm = (label, warnText, onYes) => {
   const yes = el('button', { type: 'button', className: 'na-btn na-btn-warn', textContent: label })
   const cancel = el('button', { type: 'button', className: 'na-btn', autofocus: true, textContent: 'Cancel' })
   cancel.addEventListener('click', () => confirmBox.replaceChildren())
   yes.addEventListener('click', async () => {
    yes.disabled = true
    await onYes()
    dialogMode = authExpired ? 'auth' : syncState === 'tab-conflict' ? 'tab-conflict' : cache?.conflict ? 'conflict' : 'panel'
    dialogMsg = syncDetail
    dialogMsgKind = authExpired || cache?.conflict || localWriteFailed || syncState === 'tab-conflict' ? 'warn' : 'ok'
    renderDialog()
   })
   confirmBox.replaceChildren(el('p', { className: 'na-warn', textContent: warnText }), el('div', { className: 'na-actions' }, cancel, yes))
  }
  const keepCloud = el('button', { type: 'button', className: 'na-btn na-btn-primary', disabled: !remoteMatched, textContent: '2. Keep cloud progress' })
  keepCloud.addEventListener('click', () => askConfirm('Yes, keep cloud', 'Replace what is on this device with cloud progress? A safety copy stays in this browser.', resolveKeepCloud))
  const replaceCloud = el('button', { type: 'button', className: 'na-btn na-btn-danger', disabled: !canReplace, textContent: '3. Replace cloud with this device' })
  replaceCloud.addEventListener('click', () => askConfirm('Yes, replace cloud', `Replace cloud revision ${c.revision} with this device’s progress?`, resolveReplaceCloud))
  const btns = [expBtn]
  if (remoteMatched) {
   const expCloud = el('button', { type: 'button', className: 'na-btn', textContent: 'Export cloud copy' })
   expCloud.addEventListener('click', () => {
    downloadTextFile(`nile-city-g${active.grade}-${active.profile.id}-cloud-rev${c.revision}-${today()}.txt`, buildEnvelopeBackupText(c.remoteData, `cloud rev ${c.revision}`))
    c.remoteExportedRevision = c.revision
    if (!checkOtherTabClobber(active.grade, active.profile.id)) writeCacheRaw(active.grade, active.profile.id, cache)
    renderDialog()
    setMsg(`Cloud copy of rev ${c.revision} exported.`, 'ok')
   })
   btns.push(expCloud)
  } else {
   const retryPrev = el('button', { type: 'button', className: 'na-btn', textContent: 'Reload cloud preview' })
   retryPrev.addEventListener('click', async () => {
    retryPrev.disabled = true
    await fetchRemoteConflictPreview(accountGen, active.grade, active.profile.id, active.token)
    renderDialog()
   })
   btns.push(retryPrev)
  }
  btns.push(keepCloud, replaceCloud)
  if (!remoteMatched) body.append(el('p', { className: 'na-hint', textContent: 'Cloud preview must load and match revision ' + c.revision + ' before replacing cloud progress.' }))
  else if(!expansionSame(cache.envelope,c.remoteData))body.append(el('p',{className:'na-hint',textContent:'Keep the cloud copy to retain the purchased garden. Export your local progress first.'}))
  else if (localWriteFailed && !remoteExported) body.append(el('p', { className: 'na-hint', textContent: `Storage is full on this device — export the cloud copy of rev ${c.revision} first before replacing cloud.` }))
  body.append(el('div', { className: 'na-actions' }, ...btns), confirmBox, live)
  renderSafetyArchive(body)
 }

 function renderTabConflictView(body) {
  const live = el('p', { id: 'naLive', role: 'status', 'aria-live': 'polite', className: 'na-live' })
  const mineEnv = snapshotCurrentEnvelope()
  const otherEnv = tabConflictRemote?.envelope || null
  const fromJournal = !!tabConflictRemote?._fromJournal
  const confirmBox = el('div', { className: 'na-section' })
  const askTabConfirm = (label, warnText, onYes) => {
   const yes = el('button', { type: 'button', className: 'na-btn na-btn-warn', textContent: label })
   const cancel = el('button', { type: 'button', className: 'na-btn', autofocus: true, textContent: 'Cancel' })
   cancel.addEventListener('click', () => confirmBox.replaceChildren())
   yes.addEventListener('click', () => {
    yes.disabled = true
    onYes()
    dialogMode = authExpired ? 'auth' : syncState === 'tab-conflict' ? 'tab-conflict' : 'panel'
    dialogMsg = syncDetail
    dialogMsgKind = authExpired || localWriteFailed || syncState === 'tab-conflict' ? 'warn' : 'ok'
    renderDialog()
   })
   confirmBox.replaceChildren(el('p', { className: 'na-warn', textContent: warnText }), el('div', { className: 'na-actions' }, cancel, yes))
  }
  body.append(
   el('p', { className: 'na-warn', textContent: fromJournal ? 'Saved progress from an earlier tab was found. Neither copy has been overwritten, and syncing is paused here.' : 'This account changed in another open tab. Both copies are kept safe and syncing paused here.' }),
   el('div', { className: 'na-compare' },
    el('div', {},
     el('strong', { textContent: fromJournal ? 'This device copy' : 'This tab' }),
     el('span', { textContent: `${countCoins(mineEnv.all)} coins` }),
     el('span', { textContent: `${countLessons(mineEnv.all)} finished lessons` })
    ),
    el('div', {},
     el('strong', { textContent: fromJournal ? 'Earlier tab copy' : 'Other tab' }),
     el('span', { textContent: otherEnv ? `${countCoins(otherEnv.all)} coins` : 'Unavailable' }),
     el('span', { textContent: otherEnv ? `${countLessons(otherEnv.all)} finished lessons` : '—' })
    )
   ),
   el('div', { className: 'na-actions' },
    (() => {
     const b = el('button', { type: 'button', className: 'na-btn', textContent: 'Export this tab backup' })
     b.addEventListener('click', () => {
      downloadTextFile(`nile-city-g${active.grade}-${active.profile.id}-tab-${today()}.txt`, buildAccountBackupText())
      setMsg('Backup file saved.', 'ok')
     })
     return b
    })(),
    otherEnv ? (() => {
     const b = el('button', { type: 'button', className: 'na-btn', textContent: 'Export other tab backup' })
     b.addEventListener('click', () => {
      downloadTextFile(`nile-city-g${active.grade}-${active.profile.id}-other-tab-${today()}.txt`, buildEnvelopeBackupText(otherEnv, 'other tab copy'))
      setMsg('Other tab backup file saved.', 'ok')
     })
     return b
    })() : null,
    (() => {
     const b = el('button', { type: 'button', className: 'na-btn na-btn-primary', disabled: !otherEnv||(losesExpansion(mineEnv,otherEnv)), textContent: 'Load other tab’s progress' })
     b.addEventListener('click', () => askTabConfirm('Yes, load other tab', 'Replace this tab with the other tab’s progress? This tab’s copy is kept in safety backup.', resolveTabUseOther))
     return b
    })(),
    (() => {
     const b = el('button', { type: 'button', className: 'na-btn na-btn-danger', disabled:losesExpansion(otherEnv,mineEnv),textContent: 'Keep this tab’s progress' })
     b.addEventListener('click', () => askTabConfirm('Yes, keep this tab', 'Replace the other tab’s saved copy with this tab’s progress? The other copy is kept in safety backup.', resolveTabKeepMine))
     return b
    })()
   ),
   confirmBox,
   live
  )
  renderSafetyArchive(body)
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
  checkBtn.addEventListener('click', async () => {
   try {
    const parsed = parseImportCode(impArea.value)
    if (dialogRestoreChecked !== impArea.value) {
     dialogRestoreChecked = impArea.value
     setMsg(`Preview (${parsed.sourceLabel}): ${countLessons(parsed.env.all)} finished lessons and ${countCoins(parsed.env.all)} coins. Replace progress in ${active.profile.name} (Grade ${active.grade})? Original backup stays unchanged.`, 'warn')
     checkBtn.textContent = `Yes, import into ${active.profile.name}`
     return
    }
    checkBtn.disabled=true
    const r = await applyImportedEnvelope(parsed.env)
    dialogRestoreChecked = ''
    checkBtn.textContent = 'Preview import'
    if (r?.tabConflict) setMsg('Imported in this tab only because another open tab changed. Review the other tab changes before syncing.', 'warn')
    else if (r?.storageFailed) setMsg('Imported in this tab only because browser storage is full. Export a backup before closing.', 'warn')
    else setMsg('Imported. A safety copy of the previous progress stays in this browser.', 'ok')
   } catch (e) {
    resetImp()
    setMsg(e.message + ' Nothing was changed.', 'err')
   } finally { checkBtn.disabled=false }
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
    el('p', { className: 'na-hint', textContent: 'Accepts this account’s NC3 backup, or a same-grade guest backup with preview first.' }),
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
    if (!validEnvelope(env)||env.all.house?.studyCredits!==undefined||(env.all.house?.blockGardenLevel??0)>0||zooRewardTotal(env)>0) { setMsg(`Guest Player ${p + 1} data could not be verified or contains account-bound Study Hub coins.`, 'err'); return }
    const cancel = el('button', { type: 'button', className: 'na-btn', autofocus: true, textContent: 'Cancel' })
    const yes = el('button', { type: 'button', className: 'na-btn na-btn-warn', textContent: `Yes, copy into ${active.profile.name}` })
    cancel.addEventListener('click', () => confirmBox.replaceChildren())
    yes.addEventListener('click', async () => {
     try {
      yes.disabled=true
      const r = await applyImportedEnvelope(env)
      confirmBox.replaceChildren()
      if (r?.tabConflict) setMsg(`Copied Guest Player ${p + 1} in this tab only because another tab changed. Review tab changes before syncing.`, 'warn')
      else if (r?.storageFailed) setMsg(`Copied Guest Player ${p + 1} in this tab only because browser storage is full. Export a backup now.`, 'warn')
      else setMsg(`Copied Guest Player ${p + 1} into ${active.profile.name}. Guest Player ${p + 1} was kept untouched.`, 'ok')
     } catch (e) {
      setMsg(e.message + ' Nothing was changed.', 'err')
     } finally {yes.disabled=false}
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
  const live = el('p', { id: 'naLive', role: 'status', 'aria-live': 'polite', className: 'na-live' + (dialogMsgKind ? ' na-' + dialogMsgKind : dialogMsg ? ' na-note' : ''), textContent: dialogMsg })
  const warnText = (localWriteFailed || lost)
   ? 'This browser could not save your latest changes (storage may be full). If you sign out without exporting a backup first, unsaved changes in this tab may be lost.'
   : 'You have changes saved on this device that have not finished syncing yet. They stay saved locally for this account when you sign back in.'
  body.append(
   el('p', { className: 'na-warn', textContent: warnText }),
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
     const b = el('button', { type: 'button', className: 'na-btn na-btn-danger', textContent: (localWriteFailed || lost) ? 'Discard unsaved & sign out' : 'Sign out to Guest' })
     b.addEventListener('click', async () => {
      await signOutToGuest()
      dialogEl.close()
     })
     return b
    })()
   ),
   live
  )
 }

 function renderDialog() {
  const dlg = ensureDialog()
  const titles = {
   auth: active && (authExpired || syncState === 'expired') ? 'Sign in again' : 'Nile City account',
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
  else if (active) dialogMode = (authExpired || syncState === 'expired') ? 'auth' : syncState === 'conflict' ? 'conflict' : syncState === 'tab-conflict' ? 'tab-conflict' : 'panel'
  else dialogMode = 'auth'
  const dlg = ensureDialog()
  renderDialog()
  if (!dlg.open) dlg.showModal()
 }

 // Wrap existing host functions (guest mode stays identical to before).
 if (origSave) {
  save = function () {
   if (active) { persistAccountLocal(); return }
   const beforeLost = lost
   origSave()
   const persisted = safeGet('localStorage', legacyCoreKey(player))
   const failed = (lost && !beforeLost) || (persisted !== JSON.stringify(data()))
   captureGuestFromMemory(failed)
  }
 }
 if (origSaveClub) {
  saveClub = function () {
   if (active) { persistAccountLocal(); return }
   const beforeLost = lost
   origSaveClub()
   const persisted = safeGet('localStorage', legacyAllKey(player))
   const failed = (lost && !beforeLost) || (persisted !== JSON.stringify(shelf()))
   captureGuestFromMemory(failed)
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
     ? `Use a Grade ${PACK_GRADE} Study Hub account to sync privately across devices.`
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

 // Cross-tab storage listener. Never adopt an unvalidated cache or discard a local
 // queue, conflict, safety snapshot, or newer observed server revision.
 window.addEventListener('storage', e => {
  if (!active || !cache || e.key !== cacheKey(active.grade, active.profile.id)) return
  const grade = active.grade, id = active.profile.id
  const remote = normalizeCache(parseJson(e.newValue, null), grade, id)
  if (!remote || remote.writer === tabId) return
  const conflict = () => {
   tabConflictRemote = remote
   cache.highestServerRev = Math.max(cache.highestServerRev || 0, remote.highestServerRev || 0, remote.revision || 0)
   const ok = writeTabJournal(grade, id, snapshotCurrentEnvelope())
   if (!authExpired) {
    syncState = 'tab-conflict'
    syncDetail = ok ? 'Progress changed in another open tab. Both copies are kept safe.' : 'Another tab changed and storage is full. Export this tab before closing.'
   }
   cancelTimers()
   renderStatusOnly()
   if (dialogEl?.open && dialogMode === 'panel' && !authExpired) { dialogMode = 'tab-conflict'; renderDialog() }
  }
  const remoteKnown = new Set([...(remote.sentEventIds || []), ...(remote.events || []).map(ev => ev?.id).filter(Boolean)])
  const hasUnsent = active.profile.role === 'child' && cache.events.some(ev => !remoteKnown.has(ev?.id))
  if (cache.dirty || cache.pending || cache.conflict || syncState === 'tab-conflict' || localWriteFailed || inflightSave || inflightEvents || hasUnsent) {
   conflict(); return
  }
  if ((remote.revision || 0) < cache.revision || (remote.seq || 0) < cache.seq) return
  const old = cache
  const next = remote
  next.profile = { ...active.profile }
  next.highestServerRev = Math.max(old.highestServerRev || 0, next.highestServerRev || 0, next.revision || 0)
  const union = mergeEventsUnique(next.events, old.events, next.sentEventIds, old.sentEventIds)
  next.events = union.events
  next.sentEventIds = union.sentEventIds
  if (old.backupSafety?.envelope) {
   if (!next.backupSafety?.envelope) next.backupSafety = clone(old.backupSafety)
   else if (!archivePriorSafety(next.backupSafety.envelope, [old.backupSafety])) { conflict(); return }
  }
  const blockGardenChanged=blockGardenLevel(old.envelope)!==blockGardenLevel(next.envelope);
  try {
   applyEnvelope(next.envelope, { render: typeof rView !== 'undefined' && rView === 'learn' })
  } catch {
   conflict(); return
  }
  // Metadata only needs a shared write when it differs; don't overwrite a still newer
  // write that arrived while this storage event was being handled.
  const needsMetaWrite = JSON.stringify(next) !== e.newValue
  cache = next
  // Only an adopted clean envelope refreshes an open block Garden. A dirty
  // tab returns via conflict() above and retains its own unsynced board.
  if(blockGardenChanged&&typeof houseRefreshBlockGarden==='function')houseRefreshBlockGarden();
  lastWrittenStamp = Math.max(lastWrittenStamp, remote.writtenAt || 0)
  if (needsMetaWrite) {
   const newestRaw = safeGet('localStorage', e.key)
   if (newestRaw !== e.newValue) {
    const newest = normalizeCache(parseJson(newestRaw, null), grade, id)
    if (newest) {
     tabConflictRemote = newest
     cache.highestServerRev = Math.max(cache.highestServerRev || 0, newest.highestServerRev || 0, newest.revision || 0)
     writeTabJournal(grade, id, snapshotCurrentEnvelope())
     if (!authExpired) { syncState = 'tab-conflict'; syncDetail = 'Another tab saved newer progress. Both copies are kept safe.' }
     cancelTimers()
     renderStatusOnly()
     return
    }
   }
   if (newestRaw !== e.newValue || !writeCacheRaw(grade, id, cache)) {
    writeTabJournal(grade, id, snapshotCurrentEnvelope())
    if (!authExpired) { syncState = 'error'; syncDetail = 'Updated in this tab, but browser storage could not safely save it. Export a backup.' }
    renderStatusOnly()
    return
   }
  }
  if (!authExpired) {
   syncState = cache.conflict ? 'conflict' : (cache.dirty || cache.pending) ? 'pending' : (cache.revision > 0 ? 'synced' : 'local')
   syncDetail = 'Updated from another tab.'
  }
  renderStatusOnly()
 })

 window.addEventListener('online', () => {
  refreshExamEnrollment(true);flushExamProof()
  if (!active || !hasValidBearer()) return
  autoRetries = 0
  if (syncState === 'offline' || syncState === 'error' || syncState === 'pending') {
   if (needsInitialPull) resumeOnlineCheck(accountGen)
   else flushAll(accountGen,{forceRewards:true})
  } else {const gen=accountGen;refreshStudyRewards(gen,{force:true}).then(changed=>{if(changed)flushSave(gen)})}
 })
 document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&active&&hasValidBearer()){refreshExamEnrollment(true);flushExamProof();const gen=accountGen;refreshStudyRewards(gen,{force:true}).then(changed=>{if(changed)flushSave(gen)})}})
 window.addEventListener('offline', () => {
  renderExamProofStatus()
  if (!active) return
  if (!authExpired && !['conflict', 'tab-conflict', 'expired', 'too-large'].includes(syncState)) {
   syncState = 'offline'
   syncDetail = 'Offline · Changes saved on this device.'
   renderStatusOnly()
  }
 })

 // Capture initial guest state, then resume ONLY a valid non-expired session on canonical origin.
 captureGuestFromMemory()
 const existingSession = readSession()
 if (existingSession) {
  try {
   activateProfile(existingSession.profile, existingSession.token, existingSession.expires, { render: false, rejectCorruptCache: true })
   if (navigator.onLine !== false) {
    const gen = accountGen
    setTimeout(() => { if (gen === accountGen) resumeOnlineCheck(gen) }, 0)
   }
  } catch {
   // Quarantined malformed cache: clear session and stay strictly in Guest mode.
   clearSession()
   restoreGuestSlots()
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
   highestServerRev: cache?.highestServerRev ?? 0,
   updatedAt: cache?.updatedAt ?? null,
   dirty: !!cache?.dirty,
   authExpired,
   hasConflict: !!cache?.conflict,
   hasTabConflict: syncState === 'tab-conflict',
   localWriteFailed,
   pendingEvents: cache?.events?.length ?? 0,
   authAllowed: authAllowed()
  }),
  statusBar,
  openDialog,
  recordEvent,
  examProofEnabled,
  examProofStatus,
  noteExamProofProblem,
  recordExamChoice,
  expandGarden,expandHouse,expandBlockGarden,zooRequest,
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
