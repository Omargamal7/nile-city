/* ---------- Egypt Craft ---------- */
ENGINES.egypt = (() => {
  const short = ['Map', 'Where mined', 'Uses', 'Energy'];
  const ORE = { iron: '#b5523b', gold: '#f2c230', phos: '#8796a8', mang: '#5a4a6b' };
  const CRAFT_HINT = {
    iron: 'It’s the base of modern industry. Think big and heavy.',
    gold: 'It’s rare and shiny.',
    phos: 'Farms need it to grow good crops.',
    mang: 'It goes into a strong metal, and into something you paint walls with.'
  };
  const ICON = {
    iron: '<svg viewBox="0 0 40 40" aria-hidden="true"><g stroke="#8a6a4a" stroke-width="3"><line x1="9" y1="9" x2="31" y2="9"/><line x1="8" y1="17" x2="32" y2="17"/><line x1="7" y1="25" x2="33" y2="25"/><line x1="6" y1="33" x2="34" y2="33"/></g><g stroke="#4a4f57" stroke-width="3.5"><line x1="13" y1="3" x2="9" y2="38"/><line x1="27" y1="3" x2="31" y2="38"/></g></svg>',
    gold: '<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="24" r="11" fill="none" stroke="#d9a400" stroke-width="5"/><path d="M14 9 L20 3 L26 9 L20 15 Z" fill="#5fc8e8" stroke="#2b6f88" stroke-width="2"/></svg>',
    phos: '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M10 12 Q20 6 30 12 L33 35 Q20 39 7 35 Z" fill="#d9c49a" stroke="#6b5a44" stroke-width="2.5"/><path d="M20 30 Q14 22 20 15 Q26 22 20 30Z" fill="#3f9a4a"/></svg>',
    mang: '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M5 8 H23 V12 H16 V28 H23 V32 H5 V28 H12 V12 H5 Z" fill="#6c7480"/><rect x="25" y="16" width="11" height="16" rx="2" fill="#c7354b"/><path d="M25 16 Q30 11 36 16" fill="none" stroke="#2b2b2b" stroke-width="2"/></svg>'
  };
  const steps = [{ k: 'intro', items: [] }];
  EG.missions.forEach((m, n) => {
    steps.push({ k: 'map', m, n, items: [{ id: 'map-' + m.id, ms: 'm1' }] });
    steps.push({ k: 'mine', m, n, items: [] });
    steps.push({ k: 'craft', m, n, items: [{ id: 'craft-' + m.id, ms: 'm3' }] });
  });
  steps.push({ k: 'power', items: [] });
  steps.push({ k: 'sort', items: [{ id: 'sort', ms: 'm4' }] });
  steps.push({ k: 'why', items: [{ id: 'why', ms: 'm4' }] });
  EG.recall.forEach((r, i) => steps.push({ k: 'recall', r, i, items: [{ id: 'recall-' + i, ms: 'm2' }] }));

  const mtag = m => `<span class="mtag" style="--ore:${ORE[m.id]}"><b></b><span lang="ar">${esc(m.ar)}</span></span>`;

  function board(run, pick, help) {
    const rev = ['N', ...new Set(run.x.rev || [])];
    const found = run.x.found || [];
    const cells = EG.map.map((row, r) => [...row].map((ch, c) =>
      `<div class="cell c-${ch}${'NWES'.includes(ch) ? ' land' : ''}" data-ch="${ch}"></div>`).join('')).join('');
    const labels = rev.map(k => {
      const R = EG.regions[k];
      return `<div class="lbl" style="grid-row:${R.at[0] + 1};grid-column:${R.at[1] + 1}"><span lang="ar">${esc(R.lab || R.ar)}</span></div>`;
    }).join('') + EG.seas.map(s => `<div class="lbl sea" style="grid-row:${s.at[0] + 1};grid-column:${s.at[1] + 1}"><span lang="ar">${esc(s.ar)}</span></div>`).join('');
    const pins = found.map(id => {
      const m = EG.missions.find(x => x.id === id);
      return `<div class="pin" style="grid-row:${m.cell[0] + 1};grid-column:${m.cell[1] + 1};--ore:${ORE[id]}"><b></b></div>`;
    }).join('');
    return `<div class="board"><div class="mapbox"><div class="map${pick ? ' pick' : ''}" id="emap" role="${pick ? 'group' : 'img'}" aria-label="Block map of Egypt">${cells}</div><div class="ov">${labels}${pins}</div></div>
      <p class="maphelp">${help || 'Region colours match the map key on page 15 of your book.'}</p></div>`;
  }
  function city(run) {
    const made = run.x.made || [], found = run.x.found || [];
    return `<div class="city"><h3>Your city</h3><div class="slots">${EG.missions.map(m => {
      const ok = made.includes(m.id);
      return `<div class="slot${ok ? ' made' : ''}">${ok ? ICON[m.id] : ''}<span>${ok ? esc(m.craft.ok[0]) : 'Needs ' + esc(m.en.toLowerCase())}</span></div>`;
    }).join('')}</div>${found.length ? `<p style="margin:10px 0 0;font-size:15px">Mines found: ${found.map(id => {
      const m = EG.missions.find(x => x.id === id);
      return `${mtag(m)} <span lang="ar" style="font-size:16px">${esc(m.site)}</span>`;
    }).join(' · ')}</p>` : ''}</div>`;
  }
  function layout(host, run, pick, help) {
    host.innerHTML = `<div class="eg"><div id="eside"></div><div class="eboard">${board(run, pick, help)}</div><div id="ecity">${city(run)}</div></div>`;
    return $('#eside', host);
  }
  function light(reg) { $$('#emap .cell').forEach(c => c.classList.toggle('lit', c.dataset.ch === reg)); }

  function render(st, host, run) {
    if (st.k === 'intro') {
      const side = layout(host, run, false);
      side.innerHTML = `<div class="panel"><h3>Egypt needs a new city</h3>
        <p>You have four missions. For each one: find the mine on the map, dig it out, and craft something the city needs.</p>
        <p>Then keep the city’s lights on for five nights.</p>
        <p>The map shows Egypt in blocks. The green strip is the Nile Valley and Delta. Find the other regions yourself.</p></div>`;
      addNext($('.panel', side), null, 'Start mission 1');
      return;
    }
    if (st.k === 'map') {
      const m = st.m;
      const side = layout(host, run, true, 'Tap anywhere inside the region.');
      side.innerHTML = `<div class="panel"><h3>Mission ${st.n + 1} of 4: ${mtag(m)} (${m.en})</h3>
        <p><span lang="ar" style="font-size:20px">${esc(m.ar)}</span> is mined at <b lang="ar" style="font-size:20px">${esc(m.site)}</b> (${m.siteEn}).</p>
        <p class="q">Which region of Egypt is ${m.siteEn} in? Tap it on the map.</p>
        <div class="fb" role="status" aria-live="polite"></div></div>`;
      const fb = $('.fb', side), panel = $('.panel', side);
      const done = (first, cheer) => {
        const R = EG.regions[m.reg], ov = $('.ov', host);
        if (!(run.x.rev || []).includes(m.reg)) ov.insertAdjacentHTML('beforeend', `<div class="lbl" style="grid-row:${R.at[0] + 1};grid-column:${R.at[1] + 1}"><span lang="ar">${esc(R.lab || R.ar)}</span></div>`);
        if (!(run.x.found || []).includes(m.id)) ov.insertAdjacentHTML('beforeend', `<div class="pin" style="grid-row:${m.cell[0] + 1};grid-column:${m.cell[1] + 1};--ore:${ORE[m.id]}"><b></b></div>`);
        run.x.rev = [...new Set([...(run.x.rev || []), m.reg])];
        run.x.found = [...new Set([...(run.x.found || []), m.id])];
        mark('map-' + m.id, 'm1', first, `Map: ${m.siteEn} (${m.en}) is in the ${R.en}`);
        $('#emap').classList.remove('pick');
        fb.className = 'fb ' + (first ? 'good' : 'why');
        fb.innerHTML = (first && cheer ? `<b>${praise()}</b> ` : '') + `<span lang="ar">${esc(m.site)}</span> is in the ${R.en} (<span lang="ar">${esc(R.ar)}</span>). Pin placed!`;
        light(m.reg);
        addNext(panel, null, 'Dig it');
        save();
      };
      if (run.items['map-' + m.id]) { done(run.items['map-' + m.id].first, false); return; }
      let wrong = 0;
      $('#emap').onclick = e => {
        const c = e.target.closest('.cell');
        if (!c || !$('#emap').classList.contains('pick')) return;
        const ch = c.dataset.ch;
        if (!'NWES'.includes(ch)) { fb.className = 'fb hint'; fb.textContent = 'That’s water or another country. Tap on Egypt’s land.'; return; }
        if (ch === m.reg) { done(wrong === 0, true); return; }
        wrong++;
        light(ch);
        if (wrong === 1) { fb.className = 'fb hint'; fb.innerHTML = `<b>Not that one.</b> Hint: ${T(m.hint)}`; }
        else { fb.className = 'fb why'; fb.innerHTML = T(m.miss) + ' Tap it on the map.'; light(m.reg); wrong = 99; }
      };
      return;
    }
    if (st.k === 'mine') {
      const m = st.m;
      const side = layout(host, run, false);
      const hits = run.x.hits || 0;
      side.innerHTML = `<div class="panel"><h3>Dig it out!</h3><p>Tap the block three times to mine ${mtag(m)} at <span lang="ar">${esc(m.site)}</span>.</p>
        <button class="mblock" type="button" style="--ore:${ORE[m.id]}" data-h="${hits}" aria-label="Mine the block, ${3 - hits} hits left">
        <svg viewBox="0 0 100 100" aria-hidden="true"><path class="k k1" d="M50 6 L45 30 L58 44 L43 62 L52 94" fill="none" stroke="#24272b" stroke-width="4"/><path class="k k2" d="M6 46 L30 50 L45 40 M58 44 L80 35 L95 44 M43 62 L22 75 M52 94 L66 70" fill="none" stroke="#24272b" stroke-width="3.5"/></svg></button>
        <div class="fb" role="status" aria-live="polite"></div></div>`;
      const b = $('.mblock', side), panel = $('.panel', side), fb = $('.fb', side);
      const got = () => {
        b.remove();
        fb.className = 'fb good';
        fb.innerHTML = `You mined ${mtag(m)} (${m.en})!`;
        addNext(panel, null, 'Craft with it');
      };
      if (hits >= 3) { got(); return; }
      b.onclick = () => {
        run.x.hits = (run.x.hits || 0) + 1;
        b.dataset.h = run.x.hits;
        b.setAttribute('aria-label', `Mine the block, ${Math.max(0, 3 - run.x.hits)} hits left`);
        b.classList.remove('hit'); void b.offsetWidth; b.classList.add('hit');
        save();
        if (run.x.hits >= 3) { run.x.hits = 0; run.x.mined = [...new Set([...(run.x.mined || []), m.id])]; save(); got(); }
      };
      return;
    }
    if (st.k === 'craft') {
      const m = st.m;
      const side = layout(host, run, false);
      const opts = mix([{ h: `${esc(m.craft.ok[0])}<small lang="ar">${esc(m.craft.ok[1])}</small>`, ok: true },
        ...m.craft.no.map(([e, a]) => ({ h: `${esc(e)}<small lang="ar">${esc(a)}</small>`, ok: false }))], 'craft-' + m.id);
      ask(side, { q: `What will the city make with ${mtag(m)} (${m.en})?`, opts, hint: T(CRAFT_HINT[m.id]), why: T(m.why),
        item: 'craft-' + m.id, ms: 'm3', label: `Uses: what ${m.en.toLowerCase()} is used for`,
        onRight: () => { run.x.made = [...new Set([...(run.x.made || []), m.id])]; save(); const c = $('#ecity'); if (c) c.innerHTML = city(run); },
        nextText: st.n < 3 ? `Start mission ${st.n + 2}` : 'Power the city' });
      return;
    }
    if (st.k === 'power') { power(host, run); return; }
    if (st.k === 'sort') { sort(host, run); return; }
    if (st.k === 'why') {
      host.innerHTML = '';
      const w = EG.why;
      ask(host, { q: w.q, opts: mix([{ h: esc(w.ok), ok: true }, ...w.no.map(t => ({ h: esc(t), ok: false }))], 'why'),
        hint: T(w.hint), why: T(w.why), item: 'why', ms: 'm4', label: 'Energy: why renewable energy matters' });
      return;
    }
    if (st.k === 'recall') {
      host.innerHTML = '<p class="howto">Last check: do you remember where the mines are?</p>';
      const r = st.r;
      ask(host, { q: r.q, opts: mix([{ h: esc(r.ok), ok: true, ar: true }, ...r.no.map(t => ({ h: esc(t), ok: false, ar: true }))], 'recall-' + st.i),
        hint: T(r.hint), why: T(r.why),
        item: 'recall-' + st.i, ms: 'm2', label: `Where mined: ${strip(r.q)}` });
      return;
    }
  }

  /* Five nights: the old plants burn fuel that runs out; the new ones keep going. */
  function power(host, run) {
    const x = run.x;
    if (!x.night) { x.night = 1; x.used = []; x.lit = false; }
    const ready = x.night > 3;
    const cards = EG.energy.map(e => {
      const used = !e.ren && x.used.includes(e.id);
      const lock = e.ren && !ready;
      const st = used ? 'Used up' : lock ? 'Not connected yet' : e.ren ? 'Still working' : 'Fuel ready';
      return `<button class="ecard${used ? ' used' : ''}${lock ? ' lock' : ''}" type="button" data-id="${e.id}" ${used || lock || x.lit ? 'disabled' : ''}>
        <b lang="ar">${esc(e.ar)}</b><small>${esc(e.en)}</small><span class="at" lang="ar">${esc(e.at)}</span><span class="st">${st}</span></button>`;
    }).join('');
    let msg = '';
    if (x.lit) {
      const e = EG.energy.find(q => q.id === x.lastId);
      msg = `Night ${x.night}: the city runs on <span lang="ar">${esc(e.ar)}</span> (${esc(e.en)}).` +
        (e.ren ? ' It will still be there tomorrow.' : ' That fuel is now used up.');
      if (x.night === 3) msg += '<br><b>Out of fuel!</b> Coal, oil and gas don’t come back: they’re <b>non-renewable</b> (<span lang="ar">غير متجددة</span>). Your city is now connected to the other stations too.';
    }
    host.innerHTML = `<div class="panel"><h3>Night ${x.night} of 5</h3>
      <p>${ready ? 'Choose any station to power the city tonight.' : 'For the first three nights, your city is only connected to fuel power plants. Choose one to power the city tonight.'}</p>
      <div class="sky${x.lit ? ' on' : ''}" aria-hidden="true"><div class="houses">${'<div class="house">' + '<i></i>'.repeat(6) + '</div>'}${('<div class="house">' + '<i></i>'.repeat(4) + '</div>').repeat(5)}</div></div>
      <div class="ecards">${cards}</div>
      <div class="fb ${x.lit ? 'good' : ''}" role="status" aria-live="polite">${msg}</div></div>
      <p style="font-size:15px">From pages 72–73 of your book: coal at <span lang="ar">جبل المغارة</span>, oil at <span lang="ar">خليج السويس</span>, gas at <span lang="ar">حقل ظُهر</span>, solar at <span lang="ar">بنبان</span>, wind at <span lang="ar">جبل الزيت</span>, falling water at <span lang="ar">السد العالي</span>.</p>`;
    const panel = $('.panel', host);
    $$('.ecard', host).forEach(b => {
      b.onclick = () => { x.lastId = b.dataset.id; if (!EG.energy.find(e => e.id === x.lastId).ren) x.used.push(x.lastId); x.lit = true; save(); power(host, run); };
    });
    if (x.lit) {
      if (x.night < 5) addNext(panel, () => { x.night++; x.lit = false; save(); power(host, run); window.scrollTo(0, 0); }, 'Next night');
      else addNext(panel, null, 'Sort the energy');
    }
  }

  /* Sort the six sources into renewable and non-renewable. */
  function sort(host, run) {
    const x = run.x.sub || (run.x.sub = { put: {}, w: 0, sel: '' });
    const order = mix(EG.energy.map(e => e.id), 'sort');
    const left = order.filter(id => !(id in x.put));
    const pill = id => { const e = EG.energy.find(q => q.id === id); return `<span>${esc(e.ar)}</span>`; };
    host.innerHTML = `<div class="panel"><h3>Sort the energy</h3><p class="q">Tap a card, then tap the box it belongs in.</p>
      <div class="ecards">${left.map(id => { const e = EG.energy.find(q => q.id === id); return `<button class="ecard${x.sel === id ? ' sel' : ''}" type="button" data-id="${id}" aria-pressed="${x.sel === id}"><b lang="ar">${esc(e.ar)}</b><small>${esc(e.en)}</small></button>`; }).join('')}</div>
      <div class="bins">
        <button class="bin ren" type="button" data-b="1"><span>Never runs out</span><span class="ar" lang="ar">متجددة</span><span class="in">${order.filter(id => x.put[id] === 1).map(pill).join('')}</span></button>
        <button class="bin non" type="button" data-b="0"><span>Gets used up</span><span class="ar" lang="ar">غير متجددة</span><span class="in">${order.filter(id => x.put[id] === 0).map(pill).join('')}</span></button>
      </div><div class="fb" role="status" aria-live="polite"></div></div>`;
    const fb = $('.fb', host), panel = $('.panel', host);
    const finish = () => {
      mark('sort', 'm4', x.w === 0, 'Energy: sorting renewable and non-renewable');
      const first = run.items.sort.first;
      fb.className = 'fb ' + (first ? 'good' : 'why');
      fb.innerHTML = (first ? `<b>${praise()}</b> ` : '') + 'Sun, wind and falling water keep coming back: they’re renewable (<span lang="ar">متجددة</span>). Coal, oil and gas get used up: non-renewable (<span lang="ar">غير متجددة</span>).';
      addNext(panel);
    };
    if (!left.length) { finish(); return; }
    $$('.ecard', host).forEach(b => { b.onclick = () => { x.sel = b.dataset.id; save(); sort(host, run); }; });
    $$('.bin', host).forEach(b => {
      b.onclick = () => {
        if (!x.sel) { fb.className = 'fb hint'; fb.textContent = 'First tap an energy card.'; return; }
        const e = EG.energy.find(q => q.id === x.sel), want = e.ren ? 1 : 0;
        if (+b.dataset.b === want) { x.put[x.sel] = want; x.sel = ''; save(); sort(host, run); return; }
        x.w++; save();
        b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake');
        fb.className = 'fb hint';
        fb.innerHTML = x.w === 1 ? '<b>Hint:</b> Remember the five nights. Which ones were “used up”?'
          : `<span lang="ar">${esc(e.ar)}</span> ${e.ren ? 'keeps coming back, so it never runs out.' : 'gets used up, so it’s non-renewable.'} Try that box.`;
      };
    });
  }

  return { steps, short, render };
})();
