/* ---------- Helpers ---------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const num = n => (Number.isFinite(+n) ? String(+n) : '0');
const AR = (t, tag = 'span', cls = '') => `<${tag} class="ar ${cls}" lang="ar" dir="rtl">${esc(t)}</${tag}>`;
const GBY = Object.fromEntries(GAMES.map(g => [g.id, g]));
const ENGINES = {};
const RATE = { yes: 'Yes, again!', maybe: 'Maybe', no: 'No' };
const HELP = { hints: 'The hints', pics: 'The pictures', knew: 'I just knew it', guess: 'I guessed' };
const FLAG = { easy: 'Too easy', hard: 'Too hard', long: 'Too long', look: 'Boring look', confusing: 'Confusing' };

function seeded(key) {
  let h = 2166136261;
  for (const ch of key) { h ^= ch.codePointAt(0); h = Math.imul(h, 16777619); }
  return () => { h += 0x6D2B79F5; let t = h; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
function mix(arr, key) {
  const r = seeded(key), a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
function dstr(ts) { try { return new Date(ts).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' }); } catch (e) { return ''; } }
const strip = h => String(h).replace(/<[^>]+>/g, '');
/* Escape text and wrap each run of Arabic in its own span, so mixed English/Arabic lines read in the right order. */
const T = s => esc(s).replace(/([\u0600-\u06FF](?:[\u0600-\u06FF\s«»]*[\u0600-\u06FF»])?)/g, '<span lang="ar">$1</span>');

/* ---------- State ---------- */
const KEY = 'g5-tryouts-v1';
const fresh = () => ({ v: 1, view: 'home', cur: '', runs: {}, games: {}, picks: { social: '', arabic: '', at: 0 } });
let S = fresh();
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* storage may be blocked */ } }
function loadLocal() {
  try { const o = JSON.parse(localStorage.getItem(KEY) || 'null'); if (o && o.v === 1) return o; } catch (e) { }
  return null;
}

/* ---------- Saved with the page (db), when the viewer can use it ---------- */
let db = null, dbState = 'wait';
const withTimeout = (p, ms) => Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms))]);
function cleanRecord(r) {
  if (!r || !GBY[r.game]) return null;
  const arr = a => (Array.isArray(a) ? a.filter(x => typeof x === 'string').slice(0, 40) : []);
  const ms = {};
  for (const m of MS[r.game]) ms[m.id] = r.ms && r.ms[m.id] === 'got' ? 'got' : 'prac';
  return { game: r.game, done: !!r.done, first: +r.first || 0, total: +r.total || 0, ms, miss: arr(r.miss), flags: arr(r.flags),
    rating: RATE[r.rating] ? r.rating : '', helped: HELP[r.helped] ? r.helped : '', at: +r.at || 0, plays: +r.plays || 0 };
}
async function initDb() {
  try { db = window.claude && window.claude.use ? await window.claude.use('db') : null; } catch (e) { db = null; }
  dbState = db ? 'ok' : 'off';
  if (S.view === 'parent') renderParent();
  if (!db) return;
  try {
    let changed = false;
    const snap = await withTimeout(db.collection('plays').get(), 10000);
    for (const d of snap.docs) {
      const r = cleanRecord(d.data());
      if (!r) continue;
      const loc = S.games[r.game];
      if (!loc || r.at > (loc.at || 0)) { S.games[r.game] = r; changed = true; }
    }
    const p = await withTimeout(db.doc('picks/final').get(), 10000);
    if (p.exists) {
      const d = p.data() || {};
      if ((+d.at || 0) > (S.picks.at || 0)) {
        S.picks = { social: GBY[d.social] ? d.social : '', arabic: GBY[d.arabic] ? d.arabic : '', at: +d.at || 0 };
        changed = true;
      }
    }
    if (changed) {
      save();
      if (S.view === 'home') renderHome();
      if (S.view === 'picks') renderPicks();
      if (S.view === 'parent') renderParent();
    }
  } catch (e) { /* keep what this browser has */ }
}
let dbBusy = Promise.resolve();
function putDb(path, obj) {
  if (!db) return;
  dbBusy = dbBusy.then(() => withTimeout(db.doc(path).set(JSON.parse(JSON.stringify(obj))), 10000)).catch(() => { });
}

/* ---------- Screens ---------- */
function show(id) {
  $$('.scr').forEach(s => s.classList.toggle('on', s.id === id));
  S.view = id;
  save();
  window.scrollTo(0, 0);
}

/* ---------- Card art ---------- */
function shirt(kind, sport, mark) {
  const body = kind === 'home' ? '#d7263d' : kind === 'away' ? '#ffffff' : '#d5d9de';
  const trim = kind === 'home' ? '#8f1424' : kind === 'away' ? '#1e5bb8' : '#9aa1a9';
  const ink = kind === 'home' ? '#ffffff' : '#163a73';
  const d = sport === 'bask'
    ? 'M32 8 Q50 30 68 8 L78 12 Q73 32 80 42 L80 94 L20 94 L20 42 Q27 32 22 12 Z'
    : 'M31 8 L43 4 Q50 13 57 4 L69 8 L95 27 L84 43 L74 37 L74 94 L26 94 L26 37 L16 43 L5 27 Z';
  return `<svg viewBox="0 0 100 100" aria-hidden="true"><path d="${d}" fill="${body}" stroke="${trim}" stroke-width="4" stroke-linejoin="round"/>` +
    (mark ? `<text x="50" y="72" text-anchor="middle" font-size="36" font-weight="700" font-family="Noto Naskh Arabic, Geeza Pro, serif" fill="${ink}">${esc(mark)}</text>` : '') + '</svg>';
}
const ART = {
  egypt: () => `<div class="mini">${EG.map.map(row => [...row].map(ch => `<i class="c-${ch}"></i>`).join('')).join('')}</div>
    <svg class="pick-ic" viewBox="0 0 64 64"><path d="M14 52 L40 26" stroke="#6b4423" stroke-width="7" stroke-linecap="round"/><path d="M22 14 Q42 8 56 24 Q46 20 36 24 Q30 18 22 14Z" fill="#9aa3ad" stroke="#2b2b2b" stroke-width="3"/></svg>`,
  glitch: () => `<svg viewBox="0 0 320 156" preserveAspectRatio="xMidYMid slice"><rect width="320" height="156" fill="#2251a3"/>
    <g stroke="#d9a92e" stroke-width="6">
    <path d="M40 150 V84 Q40 46 78 46 Q116 46 116 84 V150" fill="#3c6dc4"/>
    <path d="M204 150 V84 Q204 46 242 46 Q280 46 280 84 V150" fill="#3c6dc4"/>
    <path d="M122 150 V70 Q122 28 160 28 Q198 28 198 70 V150" fill="#efe6d3"/></g>
    <rect x="125" y="62" width="70" height="9" fill="#c2412d"/><rect x="131" y="88" width="64" height="9" fill="#2251a3"/><rect x="125" y="112" width="58" height="9" fill="#c2412d"/><rect x="140" y="132" width="52" height="7" fill="#2251a3"/>
    <text x="78" y="118" text-anchor="middle" font-size="26" fill="#fff" font-family="Baloo 2, sans-serif" font-weight="800">BC</text>
    <text x="242" y="118" text-anchor="middle" font-size="26" fill="#fff" font-family="Baloo 2, sans-serif" font-weight="800">?</text></svg>`,
  kit: () => `<svg viewBox="0 0 320 156" preserveAspectRatio="xMidYMid slice"><rect width="320" height="156" fill="#2f8a4e"/>
    <g fill="none" stroke="rgba(255,255,255,.55)" stroke-width="3"><line x1="160" y1="0" x2="160" y2="156"/><circle cx="160" cy="78" r="34"/><rect x="-2" y="38" width="40" height="80"/><rect x="282" y="38" width="40" height="80"/></g></svg>
    <div class="kits">${shirt('home', 'foot', 'ا')}${shirt('away', 'foot', 'ي')}</div>`,
  mine: () => `<div class="miniwall" lang="ar" dir="rtl"><i>كتب</i><i class="g">الطالبان</i><i>رسالتين</i><i>قرأ</i><i class="g2">المعلمون</i><i>بعناية</i></div>`
};

/* ---------- Home ---------- */
function renderHome() {
  $('#cards').innerHTML = GAMES.map(g => {
    const r = S.games[g.id], run = S.runs[g.id];
    const tried = r && r.done;
    const going = run && !run.fin && Object.keys(run.items || {}).length > 0;
    const label = going ? 'Keep playing' : tried ? 'Play again' : 'Play';
    const rate = tried && r.rating ? ` · ${esc(RATE[r.rating] || '')}` : '';
    return `<article class="card cd-${g.id}"><div class="art" aria-hidden="true">${ART[g.id]()}</div>
      <div class="body"><div class="tagrow"><span class="tag">${g.subject}</span><span class="tag">About ${g.mins} min</span>${tried ? `<span class="tag tried">Tried${rate}</span>` : ''}</div>
      <h2>${g.title}</h2><p>${g.blurb}</p>
      <button class="play" type="button" data-g="${g.id}">${label}</button></div></article>`;
  }).join('');
  $$('#cards .play').forEach(b => { b.onclick = () => startGame(b.dataset.g); });
  const n = GAMES.filter(g => S.games[g.id] && S.games[g.id].done).length;
  const pk = [S.picks.social, S.picks.arabic].filter(Boolean).map(id => GBY[id].title);
  $('#pickmsg').textContent = pk.length === 2 ? `Your picks: ${pk.join(' and ')}.` : n === 4 ? 'You tried all four. Time to choose!' : `Tried ${n} of 4. Try them all, then choose your favourites.`;
}

/* ---------- Game shell ---------- */
function startGame(id) {
  let run = S.runs[id];
  if (!run || run.fin) run = S.runs[id] = { i: 0, x: {}, items: {}, fin: false };
  S.cur = id;
  show('game');
  setTheme();
  $('#g-title').textContent = GBY[id].title;
  renderStep();
}
function setTheme() {
  const run = S.runs[S.cur];
  $('#game').className = 'scr on th-' + S.cur + (S.cur === 'kit' && run && run.x.sport === 'bask' ? ' court' : '');
}
function itemsOf(id) {
  const out = [];
  for (const st of ENGINES[id].steps) for (const it of (st.items || [])) out.push(it);
  return out;
}
function msStats(id) {
  const run = S.runs[id] || { items: {} }, all = itemsOf(id);
  return MS[id].map((m, k) => {
    const mine = all.filter(it => it.ms === m.id);
    const done = mine.map(it => run.items[it.id]).filter(Boolean);
    const first = done.filter(x => x.first).length;
    const state = done.length === 0 ? 'new' : done.length < mine.length ? 'doing' : first === mine.length ? 'got' : 'prac';
    return { ...m, s: ENGINES[id].short[k], n: mine.length, a: done.length, f: first, state };
  });
}
function updateBar() {
  const id = S.cur, all = itemsOf(id), run = S.runs[id];
  const a = all.filter(it => run.items[it.id]).length;
  $('#g-prog').textContent = `${a} / ${all.length}`;
  const word = { new: 'not started', doing: 'in progress', got: 'got it', prac: 'practising' };
  $('#g-ms').innerHTML = msStats(id).map(m => `<span class="msc ${m.state}" title="${esc(strip(m.t))}"><i></i>${m.s}<span class="sr" style="position:absolute;left:-9999px">: ${word[m.state]}</span></span>`).join('');
}
function renderStep() {
  const id = S.cur, run = S.runs[id], st = ENGINES[id].steps;
  updateBar();
  const host = $('#stage');
  host.innerHTML = '';
  if (run.i >= st.length) { renderEnd(host); return; }
  ENGINES[id].render(st[run.i], host, run);
  save();
}
function nextStep() {
  const run = S.runs[S.cur];
  run.i++;
  run.x.sub = null;
  save();
  renderStep();
  window.scrollTo(0, 0);
}
function mark(itemId, ms, first, label) {
  const run = S.runs[S.cur];
  if (run.items[itemId]) return;
  run.items[itemId] = { ms, first: !!first, label: label || '' };
  save();
  updateBar();
}
const PRAISE = ['First try!', 'Spot on, first try!', 'Got it first time!', 'Nailed it first try!'];
let praiseN = 0;
const praise = () => PRAISE[praiseN++ % PRAISE.length];

function meanBtn(en) {
  return `<button class="mean" type="button" aria-expanded="false">Show meaning</button><p class="en" hidden>${esc(en)}</p>`;
}
function wireMean(root) {
  $$('.mean', root).forEach(b => {
    b.onclick = () => {
      const p = b.nextElementSibling, open = p.hidden;
      p.hidden = !open;
      b.setAttribute('aria-expanded', String(open));
      b.textContent = open ? 'Hide meaning' : 'Show meaning';
    };
  });
}
function addNext(box, fn, text) {
  if ($('.next', box)) return;
  const b = document.createElement('button');
  b.className = 'next';
  b.type = 'button';
  b.textContent = text || 'Next';
  b.onclick = () => (fn ? fn() : nextStep());
  box.appendChild(b);
  try { b.focus({ preventScroll: true }); } catch (e) { }
}

/* A multiple-choice question: hint after the first miss, the answer and the reason after the second. */
function ask(host, o) {
  const run = S.runs[S.cur];
  const box = document.createElement('div');
  box.className = 'ask';
  box.innerHTML = `<p class="q">${o.q}</p>${o.qa ? `<p class="qa ar" lang="ar" dir="rtl">${esc(o.qa)}</p>` : ''}${o.pre || ''}${o.en ? meanBtn(o.en) : ''}
    <div class="opts">${o.opts.map((p, k) => `<button class="opt" type="button" data-k="${k}"${p.ar ? ' lang="ar" dir="rtl"' : ''}>${p.h}</button>`).join('')}</div>
    <div class="fb" role="status" aria-live="polite"></div>`;
  host.appendChild(box);
  wireMean(box);
  const fb = $('.fb', box);
  const okBtn = () => $$('.opt', box).find(x => o.opts[+x.dataset.k].ok);
  let wrong = 0;
  const finish = (first, showPraise) => {
    $$('.opt', box).forEach(b => { b.disabled = true; });
    okBtn().classList.add('ok');
    mark(o.item, o.ms, first, o.label);
    if (o.onRight) o.onRight();
    fb.className = 'fb ' + (first ? 'good' : 'why');
    fb.innerHTML = (first && showPraise ? `<b>${praise()}</b> ` : '') + o.why;
    addNext(box, o.onDone, o.nextText);
  };
  const prev = run.items[o.item];
  if (prev) { finish(prev.first, false); return box; }
  $$('.opt', box).forEach(b => {
    b.onclick = () => {
      if (o.opts[+b.dataset.k].ok) { finish(wrong === 0, true); return; }
      wrong++;
      b.classList.add('no', 'shake');
      b.disabled = true;
      if (wrong === 1) { fb.className = 'fb hint'; fb.innerHTML = '<b>Hint:</b> ' + o.hint; }
      else finish(false, false);
    };
  });
  return box;
}

/* ---------- End of a game ---------- */
let endTimer = 0;
function storeRecord(id) {
  save();
  clearTimeout(endTimer);
  endTimer = setTimeout(() => putDb('plays/' + id, S.games[id]), 600);
}
function renderEnd(host) {
  const id = S.cur, run = S.runs[id];
  const all = itemsOf(id), stats = msStats(id);
  const vals = all.map(it => run.items[it.id]).filter(Boolean);
  const first = vals.filter(v => v.first).length;
  const miss = vals.filter(v => !v.first).map(v => v.label).filter(Boolean);
  if (!run.fin) {
    run.fin = true;
    const old = S.games[id] || {};
    S.games[id] = { game: id, done: true, first, total: all.length, ms: Object.fromEntries(stats.map(s => [s.id, s.state === 'got' ? 'got' : 'prac'])),
      miss, flags: [], rating: '', helped: '', at: Date.now(), plays: (old.plays || 0) + 1 };
    storeRecord(id);
  }
  const rec = S.games[id];
  const revisit = miss.length ? esc(miss[0]) : 'Nothing: every answer was right first time.';
  host.innerHTML = `<div class="panel end">
      <h3>Game complete!</h3>
      <p class="score">${first} / ${all.length}</p><p>right first time</p>
      <h3 style="margin-top:14px">Your milestones</h3>
      <ul class="mslist">${stats.map(s => `<li><span>${s.t}</span><span class="badge ${s.state === 'got' ? 'got' : 'prac'}">${s.state === 'got' ? 'Got it' : 'Practising'}</span></li>`).join('')}</ul>
      <p><b>One thing to revisit:</b> ${revisit}</p>
    </div>
    <div class="panel">
      <h3>Quick questions</h3>
      <p><b>What helped you work things out?</b></p>
      <div class="chips" data-k="helped">${Object.entries(HELP).map(([k, t]) => `<button class="chip" type="button" data-v="${k}" aria-pressed="${rec.helped === k}">${t}</button>`).join('')}</div>
      <p><b>Would you play this game again?</b></p>
      <div class="chips" data-k="rating">${Object.entries(RATE).map(([k, t]) => `<button class="chip" type="button" data-v="${k}" aria-pressed="${rec.rating === k}">${t}</button>`).join('')}</div>
      <p><b>Anything you’d change?</b> Pick any.</p>
      <div class="chips" data-k="flags" data-multi="1">${Object.entries(FLAG).map(([k, t]) => `<button class="chip" type="button" data-v="${k}" aria-pressed="${(rec.flags || []).includes(k)}">${t}</button>`).join('')}</div>
      <button class="next" type="button" id="end-done">Back to the games</button>
    </div>`;
  $$('.chips', host).forEach(grp => {
    const k = grp.dataset.k, multi = !!grp.dataset.multi;
    $$('.chip', grp).forEach(b => {
      b.onclick = () => {
        const v = b.dataset.v;
        if (multi) {
          const set = new Set(rec.flags || []);
          set.has(v) ? set.delete(v) : set.add(v);
          rec.flags = [...set];
          b.setAttribute('aria-pressed', String(set.has(v)));
        } else {
          rec[k] = rec[k] === v ? '' : v;
          $$('.chip', grp).forEach(x => x.setAttribute('aria-pressed', String(x.dataset.v === rec[k])));
        }
        storeRecord(id);
      };
    });
  });
  $('#end-done').onclick = () => { storeRecord(id); openHome(); };
}

/* ---------- Picks ---------- */
function renderPicks() {
  for (const sub of ['social', 'arabic']) {
    $('#pick-' + sub).innerHTML = GAMES.filter(g => g.sub === sub).map(g => {
      const r = S.games[g.id];
      const info = r && r.done ? `Tried · ${num(r.first)}/${num(r.total)} first try${r.rating ? ' · ' + RATE[r.rating] : ''}` : 'Not tried yet';
      return `<button class="pbtn" type="button" data-sub="${sub}" data-g="${g.id}" aria-pressed="${S.picks[sub] === g.id}"><b>${g.title}</b><span>${esc(info)}</span></button>`;
    }).join('');
  }
  $$('.pbtn').forEach(b => {
    b.onclick = () => {
      S.picks[b.dataset.sub] = b.dataset.g;
      S.picks.at = Date.now();
      save();
      putDb('picks/final', S.picks);
      renderPicks();
    };
  });
  const s = S.picks.social, a = S.picks.arabic;
  const untried = GAMES.filter(g => !(S.games[g.id] && S.games[g.id].done)).length;
  $('#pick-note').textContent = s && a ? `Saved! Social Studies: ${GBY[s].title}. Arabic: ${GBY[a].title}.`
    : s ? 'Now pick one for Arabic.' : a ? 'Now pick one for Social Studies.'
    : untried ? `You haven’t tried ${untried === 1 ? 'one game' : untried + ' games'} yet. You can still pick, or try them first.` : '';
}

/* ---------- Parents ---------- */
function resultsText() {
  const lines = ['Grade 5 game tryouts: results', ''];
  for (const g of GAMES) {
    const r = S.games[g.id];
    if (!r || !r.done) { lines.push(`${g.title} (${g.subject}): not played yet`, ''); continue; }
    lines.push(`${g.title} (${g.subject}): ${num(r.first)}/${num(r.total)} right first time, played ${num(r.plays)} time(s)${r.at ? ', last on ' + dstr(r.at) : ''}`);
    lines.push(`  Play again: ${RATE[r.rating] || 'no answer'} · What helped: ${HELP[r.helped] || 'no answer'} · Would change: ${(r.flags || []).map(f => FLAG[f]).filter(Boolean).join(', ') || 'nothing picked'}`);
    lines.push('  Milestones: ' + MS[g.id].map(m => `${strip(m.t)} (${r.ms && r.ms[m.id] === 'got' ? 'got it' : 'practising'})`).join('; '));
    if (r.miss && r.miss.length) lines.push('  Missed first time: ' + r.miss.join(' | '));
    lines.push('');
  }
  const s = S.picks.social, a = S.picks.arabic;
  lines.push(`Picks: Social Studies → ${s ? GBY[s].title : 'not picked'}; Arabic → ${a ? GBY[a].title : 'not picked'}`);
  return lines.join('\n');
}
const SOURCES = [
  ['Egypt Craft', 'Social Studies book p.15–16 (the four land regions and the map key colours), p.70 (where each mineral is mined and what it’s used for), p.72–73 (energy sources). The school’s Social Studies revision answers (why renewable energy matters). The map is simplified into blocks.'],
  ['Time Glitch', 'Social Studies book p.47–61 (Stone Ages to the Romans) and the book’s own true/false term review on p.93, where most of the glitches come from.'],
  ['Kit Room', 'Arabic first-term revision (week 7 paragraph), the feminine plural worksheet (29 Oct), the dual subject and object worksheet, the purpose-object answer sheet, and the Arabic book’s purpose-object lesson.'],
  ['Word Mine', 'Two paragraphs from the school’s Arabic first-term revision (week 7 and the term review) and the questions the revision asks about them.']
];
function renderParent() {
  $('#r-save').textContent = dbState === 'ok'
    ? 'Results are saved with this page, so they show up wherever you open it.'
    : dbState === 'off' ? 'Results are saved in this browser only.' : '';
  $('#r-games').innerHTML = GAMES.map(g => {
    const r = S.games[g.id];
    if (!r || !r.done) return `<div class="rcard"><h3>${g.title}</h3><p>${g.subject} · not played yet.</p></div>`;
    return `<div class="rcard"><h3>${g.title}</h3>
      <p>${g.subject} · <b>${num(r.first)}/${num(r.total)}</b> right first time · played ${num(r.plays)}×${r.at ? ' · ' + esc(dstr(r.at)) : ''}</p>
      <p>Play again? <b>${esc(RATE[r.rating] || 'no answer')}</b> · What helped: <b>${esc(HELP[r.helped] || 'no answer')}</b></p>
      ${(r.flags || []).length ? `<p>Would change: <b>${esc(r.flags.map(f => FLAG[f] || '').filter(Boolean).join(', '))}</b></p>` : ''}
      <ul>${MS[g.id].map(m => `<li>${m.t}: <b>${r.ms && r.ms[m.id] === 'got' ? 'got it' : 'practising'}</b></li>`).join('')}</ul>
      ${(r.miss || []).length ? `<p style="margin-top:8px">Missed first time:</p><ul>${r.miss.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}</div>`;
  }).join('');
  const s = S.picks.social, a = S.picks.arabic;
  $('#r-picks').textContent = `Social Studies: ${s ? GBY[s].title : 'not picked yet'}. Arabic: ${a ? GBY[a].title : 'not picked yet'}.`;
  $('#r-srcs').innerHTML = SOURCES.map(([t, d]) => `<li><b>${t}:</b> ${esc(d)}</li>`).join('');
  $('#r-text').value = resultsText();
}
async function copyResults() {
  const t = resultsText(), box = $('#r-text');
  box.value = t;
  try { await navigator.clipboard.writeText(t); $('#r-copied').textContent = 'Copied.'; box.hidden = true; }
  catch (e) { box.hidden = false; box.focus(); box.select(); $('#r-copied').textContent = 'Select the text below and copy it.'; }
}

function openHome() { show('home'); renderHome(); }
function openPicks() { show('picks'); renderPicks(); }
function openParent() { show('parent'); renderParent(); }
