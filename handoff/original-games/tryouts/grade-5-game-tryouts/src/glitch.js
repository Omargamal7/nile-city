/* ---------- Time Glitch ---------- */
ENGINES.glitch = (() => {
  const short = ['Nicknames', 'Kings', 'Stone Ages', 'Order'];
  const LABEL = [
    'Old vs New Stone Age: who came down to the Nile',
    'New Stone Age: farming and mud-brick houses',
    'Menes united Egypt',
    'Old Kingdom = age of the pyramid builders',
    'Middle Kingdom = age of economic prosperity',
    'Ahmose drove out the Hyksos',
    'Alexander the Great planned Alexandria',
    'Actium (31 BC): Egypt became a Roman province'
  ];
  const steps = [{ k: 'intro', items: [] }];
  TG.facts.forEach((f, i) => steps.push({ k: 'fact', f, i, items: [{ id: 'fact-' + i, ms: f.ms }] }));
  steps.push({ k: 'line', items: [{ id: 'timeline', ms: 'm4' }] });

  function portals(host, run, cur) {
    const doneEra = TG.eras.map((e, k) => TG.facts.every((f, i) => f.era !== k || run.items['fact-' + i]));
    host.insertAdjacentHTML('beforeend', `<div class="portals" aria-label="Eras">${TG.eras.map((e, k) => {
      const cls = doneEra[k] ? 'stable' : 'glitchy';
      return `<div class="portal ${cls}${k === cur ? ' cur' : ''}"><div class="arch"><b>${doneEra[k] ? '✓' : '?'}</b></div><small>${e.en}<span lang="ar">${esc(e.ar)}</span></small></div>`;
    }).join('')}</div>`);
    const c = $$('.portal', host)[cur];
    if (c) { try { c.scrollIntoView({ block: 'nearest', inline: 'center' }); window.scrollTo(0, 0); } catch (e) { } }
  }

  function fact(st, host, run) {
    const f = st.f, id = 'fact-' + st.i;
    const sub = run.x.sub || (run.x.sub = { ph: run.items[id] ? 'done' : 'judge', w: 0, wj: 0, wf: 0 });
    portals(host, run, f.era);
    const box = document.createElement('div');
    box.className = 'console';
    host.appendChild(box);
    const finish = () => { sub.ph = 'done'; mark(id, f.ms, sub.w === 0, LABEL[st.i]); save(); draw(); };
    function draw(note) {
      let text = esc(f.ar);
      if (f.bad && sub.ph === 'fix') text = text.replace(esc(f.bad), `<mark>${esc(f.bad)}</mark>`);
      if (f.bad && sub.ph === 'done') text = text.replace(esc(f.bad), `<mark style="background:#d3efdd;color:#145c32">${esc(f.fix)}</mark>`);
      box.innerHTML = `<p class="lab">Time-machine report · ${TG.eras[f.era].en}</p>
        <p class="stmt ar" lang="ar" dir="rtl">${text}</p>${meanBtn(f.en)}<div class="act"></div><div class="fb" role="status" aria-live="polite"></div>`;
      wireMean(box);
      const act = $('.act', box), fb = $('.fb', box);
      if (note) { fb.className = 'fb ' + note[0]; fb.innerHTML = note[1]; }
      if (sub.ph === 'judge') {
        act.innerHTML = `<p class="q" style="margin:10px 0 0">Is this report right, or is it a glitch?</p>
          <div class="judge"><button class="jb c" type="button" data-v="c">Correct</button><button class="jb g" type="button" data-v="g">Glitch</button></div>`;
        $$('.jb', act).forEach(b => {
          b.onclick = () => {
            const isGlitch = !!f.bad;
            if ((b.dataset.v === 'g') === isGlitch) {
              if (isGlitch) { sub.ph = 'fix'; save(); draw(['good', 'Glitch found! The scrambled words are highlighted. Now fix them.']); }
              else finish();
              return;
            }
            sub.w++; sub.wj++; save();
            b.disabled = true; b.classList.add('shake');
            if (sub.wj === 1) { fb.className = 'fb hint'; fb.innerHTML = '<b>Hint:</b> ' + T(f.jh); }
            else if (isGlitch) { sub.ph = 'fix'; save(); draw(['why', 'It’s a glitch: the highlighted words are wrong. Now fix them.']); }
            else finish();
          };
        });
      } else if (sub.ph === 'fix') {
        const opts = mix([f.fix, ...f.alt], 'fix-' + st.i);
        act.innerHTML = `<p class="q" style="margin:10px 0 6px">Which words should go where the highlight is?</p>
          <div class="opts">${opts.map(t => `<button class="opt" type="button" lang="ar" dir="rtl" data-t="${esc(t)}">${esc(t)}</button>`).join('')}</div>`;
        $$('.opt', act).forEach(b => {
          b.onclick = () => {
            if (b.dataset.t === f.fix) { finish(); return; }
            sub.w++; sub.wf++; save();
            b.classList.add('no', 'shake'); b.disabled = true;
            if (sub.wf === 1) { fb.className = 'fb hint'; fb.innerHTML = '<b>Hint:</b> ' + T(f.fh); }
            else finish();
          };
        });
      } else {
        const first = run.items[id] && run.items[id].first;
        fb.className = 'fb ' + (first ? 'good' : 'why');
        fb.innerHTML = (first ? '<b>Era fixed, first try!</b> ' : (f.bad ? '<b>Fixed.</b> ' : '')) + T(f.why) + ` <small>(${esc(f.src)})</small>`;
        addNext(box, null, st.i < TG.facts.length - 1 ? 'Next era' : 'Repair the timeline');
      }
    }
    draw();
  }

  function line(host, run) {
    const id = 'timeline';
    const sub = run.x.sub || (run.x.sub = { placed: run.items[id] ? TG.timeline.map((e, i) => i) : [], w: 0 });
    portals(host, run, -1);
    const order = mix(TG.timeline.map((e, i) => i), 'tl');
    const all = sub.placed.length === TG.timeline.length;
    host.insertAdjacentHTML('beforeend', `<div class="console"><p class="lab">Last job</p><h3 style="font-size:24px;margin:2px 0 4px">Repair the timeline</h3>
      <p class="q">Tap the events in the order they happened, oldest first.</p>
      <div class="slots6">${TG.timeline.map((e, i) => {
        const p = sub.placed[i];
        return p === undefined ? `<div class="tslot"><span class="n">${i + 1}</span></div>`
          : `<div class="tslot full"><span class="n">${i + 1}</span><b lang="ar">${esc(TG.timeline[p].ar)}</b><small>${esc(TG.timeline[p].en)}</small>${all ? `<span class="when">${esc(TG.timeline[p].when)}</span>` : ''}</div>`;
      }).join('')}</div>
      <div class="evs">${order.filter(i => !sub.placed.includes(i)).map(i => `<button class="ev" type="button" data-i="${i}"><b lang="ar">${esc(TG.timeline[i].ar)}</b><small>${esc(TG.timeline[i].en)}</small></button>`).join('')}</div>
      <div class="fb" role="status" aria-live="polite"></div></div>`);
    const box = $('.console:last-of-type', host), fb = $('.fb', box);
    if (all) {
      mark(id, 'm4', sub.w === 0, 'Putting the big events in order');
      const first = run.items[id].first;
      fb.className = 'fb ' + (first ? 'good' : 'why');
      fb.innerHTML = (first ? `<b>${praise()}</b> ` : '<b>Timeline repaired!</b> ') + 'From Menes uniting Egypt in 3200 BC to the Romans after Actium in 31 BC. <small>(Social Studies book p.49–61)</small>';
      addNext(box, null, 'Finish');
      return;
    }
    $$('.ev', box).forEach(b => {
      b.onclick = () => {
        const i = +b.dataset.i;
        if (i === sub.placed.length) { sub.placed.push(i); save(); host.innerHTML = ''; line(host, run); return; }
        sub.w++; save();
        b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake');
        fb.className = 'fb hint';
        fb.innerHTML = sub.w === 1 ? '<b>Hint:</b> Uniting Egypt came first of all, and the Romans came last.'
          : sub.placed.length === 0 ? 'The first event is the king who united Egypt: Menes.'
          : `Not yet. What happened right after “${esc(TG.timeline[sub.placed.length - 1].en)}”?`;
      };
    });
  }

  function render(st, host, run) {
    if (st.k === 'intro') {
      portals(host, run, 0);
      host.insertAdjacentHTML('beforeend', `<div class="console"><p class="lab">Warning</p><h3 style="font-size:26px;margin:2px 0 6px">The time machine glitched!</h3>
        <p>Some facts about ancient Egypt got scrambled. Visit each era, read the report, and decide: is it right, or is it a glitch?</p>
        <p>If it’s a glitch, fix it. When every era is stable, repair the timeline.</p></div>`);
      addNext($('.console', host), null, 'Go to the first era');
      return;
    }
    if (st.k === 'fact') { fact(st, host, run); return; }
    if (st.k === 'line') { line(host, run); }
  }
  return { steps, short, render };
})();
