/* ---------- Kit Room ---------- */
ENGINES.kit = (() => {
  const short = ['Scout', 'Home or away', 'Signs', 'Referee'];
  const ROLE_Q = {
    'فاعل': 'the player who <b>does</b> the action',
    'مفعول به': 'the one the action <b>happens to</b>',
    'مفعول لأجله': 'the word that answers <span lang="ar">لماذا؟</span> (why?)'
  };
  const ROLE_HINT = { 'فاعل': 'Ask: who did it?', 'مفعول به': 'Ask: what (or who) did the action happen to?', 'مفعول لأجله': 'Ask لماذا؟: why?' };
  const ROLE_EN = { 'فاعل': 'is the doer', 'مفعول به': 'is what the action happens to', 'مفعول لأجله': 'answers why' };
  const TYPE_EN = { 'مفرد': 'just one thing', 'مثنى': 'a pair (two)', 'جمع مذكر سالم': 'a plural ending in ـون/ـين', 'جمع مؤنث سالم': 'a plural ending in ـات' };
  const TYPE_HINT = {
    'مفرد': 'It’s just one thing, so it wears the normal kit.',
    'مثنى': 'It’s a pair (two). Check the pair row in the kit guide.',
    'جمع مذكر سالم': 'It ends in ـون or ـين. Check that row in the kit guide.',
    'جمع مؤنث سالم': 'It ends in ـات. That’s the odd row in the kit guide!'
  };
  const SIGNS = { 'رفع': ['الضمة', 'الألف', 'الواو', 'الياء'], 'نصب': ['الفتحة', 'الياء', 'الكسرة', 'الألف'] };
  const steps = [{ k: 'intro', items: [] }];
  KIT.cards.forEach((c, i) => steps.push({ k: 'card', c, i, items: [{ id: 'sc-' + i, ms: 'm1' }, { id: 'kt-' + i, ms: 'm2' }, { id: 'sg-' + i, ms: 'm3' }] }));
  KIT.ref.forEach((r, i) => steps.push({ k: 'ref', r, i, items: [{ id: 'ref-' + i, ms: 'm4' }] }));

  const sport = run => run.x.sport || 'foot';
  const word = c => c.s[c.t].replace(/[.،؛:]$/, '');
  function irab(c) {
    const st = c.kase === 'رفع' ? 'مرفوع' : 'منصوب', w = c.kase === 'رفع' ? 'رفعه' : 'نصبه';
    let line = `${c.role} ${st}، وعلامة ${w} ${c.sign}`;
    const why = { 'مثنى': 'لأنه مثنى', 'جمع مذكر سالم': 'لأنه جمع مذكر سالم', 'جمع مؤنث سالم': 'لأنه جمع مؤنث سالم' }[c.type];
    if (why && !(c.type === 'جمع مؤنث سالم' && c.kase === 'رفع')) line += `؛ ${why}`;
    return line + '.';
  }
  const guideTable = () => `<table class="guide"><thead><tr><th>Player type</th><th>Home kit <span lang="ar">مرفوع</span></th><th>Away kit <span lang="ar">منصوب</span></th></tr></thead><tbody>${KIT.guide.map(g => `<tr${g.odd ? ' class="odd"' : ''}><td><span class="ar" lang="ar">${esc(g.t)}</span><br><small>${esc(g.en)}</small></td><td><span class="sg">${esc(KIT.signs[g.home])}</span> <span lang="ar">${esc(g.home)}</span></td><td><span class="sg">${esc(KIT.signs[g.away])}</span> <span lang="ar">${esc(g.away)}</span>${g.odd ? '<br><small>the odd one!</small>' : ''}</td></tr>`).join('')}</tbody></table>`;
  const lineup = run => {
    const L = run.x.lineup || [];
    if (!L.length) return '';
    return `<div><h3 style="font-size:18px;margin-top:14px">Your lineup</h3><div class="lineup">${L.map(p => `<div class="pl">${shirt(p.kit, sport(run), KIT.signs[p.sign])}<span lang="ar">${esc(p.w)}</span></div>`).join('')}</div></div>`;
  };

  function intro(host, run) {
    const sp = run.x.sport;
    host.innerHTML = `<div class="panel"><h3>Pick your sport</h3><p>Every word in a sentence is a player. You’re the coach.</p>
      <div class="sports">
        <button class="sport" type="button" data-s="foot" aria-pressed="${sp === 'foot'}"><svg viewBox="0 0 200 70" aria-hidden="true"><rect width="200" height="70" rx="8" fill="#2f8a4e"/><g fill="none" stroke="#fff" stroke-width="2.5"><line x1="100" y1="0" x2="100" y2="70"/><circle cx="100" cy="35" r="16"/><rect x="0" y="18" width="22" height="34"/><rect x="178" y="18" width="22" height="34"/></g></svg>Football</button>
        <button class="sport" type="button" data-s="bask" aria-pressed="${sp === 'bask'}"><svg viewBox="0 0 200 70" aria-hidden="true"><rect width="200" height="70" rx="8" fill="#c98d4f"/><g fill="none" stroke="#fff" stroke-width="2.5"><line x1="100" y1="0" x2="100" y2="70"/><circle cx="100" cy="35" r="12"/><path d="M0 12 H30 Q48 35 30 58 H0"/><path d="M200 12 H170 Q152 35 170 58 H200"/></g></svg>Basketball</button>
      </div></div>
      <div class="panel"><h3>How it works</h3>
      <p><b>1. Scout</b> the player the coach asks for: <span lang="ar">فاعل</span> (the doer), <span lang="ar">مفعول به</span> (what the action happens to) or <span lang="ar">مفعول لأجله</span> (the why-word).</p>
      <p><b>2. Kit:</b> the doer plays at home (<span lang="ar">مرفوع</span>). The others in this game play away (<span lang="ar">منصوب</span>).</p>
      <p><b>3. Sign:</b> each type of player has its own kit design. This is your kit guide:</p>${guideTable()}</div>`;
    $$('.sport', host).forEach(b => {
      b.onclick = () => { run.x.sport = b.dataset.s; save(); setTheme(); intro(host, run); };
    });
    if (run.x.sport) addNext($$('.panel', host)[1], null, 'Start scouting');
    else $$('.panel', host)[0].insertAdjacentHTML('beforeend', '<p style="margin-top:10px"><b>Tap one to start.</b></p>');
  }

  function card(st, host, run) {
    const c = st.c, i = st.i, w = word(c);
    const sub = run.x.sub || (run.x.sub = {
      ph: run.items['sg-' + i] ? 'done' : run.items['kt-' + i] ? 'sign' : run.items['sc-' + i] ? 'kit' : 'scout', ws: 0, wk: 0, wg: 0 });
    const scouted = sub.ph !== 'scout';
    host.innerHTML = `<div class="panel"><p class="howto">Player ${i + 1} of ${KIT.cards.length}</p>
        <p class="q">Scout the <b lang="ar" style="font-size:22px">${esc(c.role)}</b>: ${ROLE_Q[c.role]}.</p>
        <div class="sheet" lang="ar">${c.s.map((t, k) => `<button class="tile${scouted && k === c.t ? ' target' : ''}" type="button" data-k="${k}" ${scouted ? 'disabled' : ''}>${esc(t)}</button>`).join('')}</div>
        ${meanBtn(c.en)}
        <div class="act"></div>
        <div class="fb" role="status" aria-live="polite"></div>
        <details style="margin-top:10px"><summary style="cursor:pointer;font-weight:700;min-height:40px">Kit guide</summary>${guideTable()}</details>
      </div>${lineup(run)}`;
    wireMean(host);
    const panel = $('.panel', host), act = $('.act', host), fb = $('.fb', host);
    const say = (cls, html) => { fb.className = 'fb ' + cls; fb.innerHTML = html; };
    const go = (ph, note) => { sub.ph = ph; save(); card(st, host, run); if (note) { const f = $('.fb', host); f.className = 'fb ' + note[0]; f.innerHTML = note[1]; } };

    if (sub.ph === 'scout') {
      $$('.tile', host).forEach(b => {
        b.onclick = () => {
          const k = +b.dataset.k;
          if (k === c.t) { mark('sc-' + i, 'm1', sub.ws === 0, `Scout the ${c.role} in «${c.s.join(' ')}»`); go('kit', ['good', `${sub.ws === 0 ? '<b>Scouted!</b> ' : ''}«<span lang="ar">${esc(w)}</span>» ${ROLE_EN[c.role]}.`]); return; }
          sub.ws++; save();
          b.classList.add('no', 'shake'); b.disabled = true;
          if (sub.ws === 1) say('hint', '<b>Hint:</b> ' + T((c.traps && c.traps[k]) || ROLE_HINT[c.role]));
          else { mark('sc-' + i, 'm1', false, `Scout the ${c.role} in «${c.s.join(' ')}»`); go('kit', ['why', `The <span lang="ar">${esc(c.role)}</span> here is «<span lang="ar">${esc(w)}</span>»: it ${ROLE_EN[c.role]}.`]); }
        };
      });
      return;
    }
    if (sub.ph === 'kit') {
      act.innerHTML = `<p class="q" style="margin:12px 0 4px">Home or away? Which kit does «<span lang="ar">${esc(w)}</span>» wear?</p>
        <div class="shirts"><button class="shirtb" type="button" data-v="رفع">${shirt('home', sport(run))}Home kit<span class="ar" lang="ar">مرفوع</span></button>
        <button class="shirtb" type="button" data-v="نصب">${shirt('away', sport(run))}Away kit<span class="ar" lang="ar">منصوب</span></button></div>`;
      $$('.shirtb', act).forEach(b => {
        b.onclick = () => {
          const kitWord = c.kase === 'رفع' ? 'home (مرفوع)' : 'away (منصوب)';
          if (b.dataset.v === c.kase) { mark('kt-' + i, 'm2', sub.wk === 0, `Home or away for «${w}»`); go('sign', ['good', `${sub.wk === 0 ? '<b>Right kit!</b> ' : ''}«<span lang="ar">${esc(w)}</span>» plays ${kitWord}.`]); return; }
          sub.wk++; save();
          b.classList.add('no', 'shake'); b.disabled = true;
          mark('kt-' + i, 'm2', false, `Home or away for «${w}»`);
          go('sign', ['why', c.role === 'فاعل' ? 'The doer always plays at home: <span lang="ar">مرفوع</span>.' : `This player isn’t the doer, so it plays away: <span lang="ar">منصوب</span>.`]);
        };
      });
      return;
    }
    if (sub.ph === 'sign') {
      const kind = c.kase === 'رفع' ? 'home' : 'away';
      const opts = mix(SIGNS[c.kase], 'sg-' + i);
      act.innerHTML = `<p class="q" style="margin:12px 0 4px">What’s printed on the kit? «<span lang="ar">${esc(w)}</span>» is ${T(TYPE_EN[c.type])}.</p>
        <div class="shirts">${opts.map(s => `<button class="shirtb" type="button" data-v="${esc(s)}">${shirt(kind, sport(run), KIT.signs[s])}<span class="ar" lang="ar">${esc(s)}</span></button>`).join('')}</div>`;
      $$('.shirtb', act).forEach(b => {
        b.onclick = () => {
          if (b.dataset.v === c.sign) { mark('sg-' + i, 'm3', sub.wg === 0, `Sign for «${w}» (${TYPE_EN[c.type]})`); go('done'); return; }
          sub.wg++; save();
          b.classList.add('no', 'shake'); b.disabled = true;
          if (sub.wg === 1) say('hint', '<b>Hint:</b> ' + T(TYPE_HINT[c.type]));
          else { mark('sg-' + i, 'm3', false, `Sign for «${w}» (${TYPE_EN[c.type]})`); go('done'); }
        };
      });
      return;
    }
    // done: sign the player
    const L = run.x.lineup || (run.x.lineup = []);
    if (!L.some(p => p.i === i)) { L.push({ i, w, kit: c.kase === 'رفع' ? 'home' : 'away', sign: c.sign }); save(); }
    const allFirst = ['sc-', 'kt-', 'sg-'].every(p => run.items[p + i] && run.items[p + i].first);
    act.innerHTML = `<div style="display:flex;gap:12px;align-items:center;margin-top:12px;flex-wrap:wrap">
        <div style="width:96px;flex:none">${shirt(c.kase === 'رفع' ? 'home' : 'away', sport(run), KIT.signs[c.sign])}</div>
        <div style="flex:1;min-width:220px"><p class="irab" lang="ar" dir="rtl" style="margin:0">${esc(w)}: ${esc(irab(c))}</p>
        <p style="margin:4px 0 0">«<span lang="ar">${esc(w)}</span>» ${ROLE_EN[c.role]}, so it plays ${c.kase === 'رفع' ? 'at home (<span lang="ar">مرفوع</span>)' : 'away (<span lang="ar">منصوب</span>)'}. It’s ${T(TYPE_EN[c.type])}, so its sign is <span lang="ar">${esc(c.sign)}</span>.</p></div></div>`;
    say(allFirst ? 'good' : 'why', (allFirst ? '<b>Player signed, perfect card!</b>' : '<b>Player signed!</b>') + ' The Arabic line above is the <span lang="ar">إعراب</span>, written the way the exam asks for it.');
    addNext(panel, null, i < KIT.cards.length - 1 ? 'Next player' : 'Referee time');
  }

  function render(st, host, run) {
    if (st.k === 'intro') { intro(host, run); return; }
    if (st.k === 'card') { card(st, host, run); return; }
    if (st.k === 'ref') {
      const r = st.r;
      host.innerHTML = `<p class="howto">Referee check ${st.i + 1} of ${KIT.ref.length}</p>${lineup(run)}`;
      const opts = mix([{ h: esc(r.ok), ok: true, ar: true }, ...r.no.map(t => ({ h: esc(t), ok: false, ar: true }))], 'ref-' + st.i);
      ask(host, { q: 'Whistle! This line has a wrong kit. Which line is right?', pre: `<p class="refline" lang="ar" dir="rtl">${esc(r.bad)}</p>`, en: r.en,
        opts, hint: T(r.hint), why: T(r.why) + ` <small>(${esc(r.src)})</small>`,
        item: 'ref-' + st.i, ms: 'm4', label: `Referee: «${r.bad}» → «${r.ok}»`, nextText: st.i < KIT.ref.length - 1 ? 'Next check' : 'Finish' });
    }
  }
  return { steps, short, render };
})();
