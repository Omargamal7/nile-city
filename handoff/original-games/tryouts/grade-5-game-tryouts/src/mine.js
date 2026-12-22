/* ---------- Word Mine ---------- */
ENGINES.mine = (() => {
  const short = ['Find فاعل', 'Find مفعول به', 'Why-word', 'Pair or plural'];
  const steps = [{ k: 'intro', items: [] }];
  MINE.levels.forEach((L, li) => L.jobs.forEach((j, ji) => steps.push({ k: 'job', li, ji, items: [{ id: `job-${li}-${ji}`, ms: j.ms }] })));
  const gemOf = irab => (irab.startsWith('فاعل') ? 'gem-f' : irab.startsWith('مفعول لأجله') ? 'gem-w' : 'gem-m');
  const ROLE = { 'gem-f': 'فاعل', 'gem-m': 'مفعول به', 'gem-w': 'مفعول لأجله' };
  const legend = `<div class="legend"><span><i style="background:#c7354b"></i>Ruby: <span lang="ar">فاعل</span></span><span><i style="background:#2f6fd6"></i>Sapphire: <span lang="ar">مفعول به</span></span><span><i style="background:#c98a12"></i>Topaz: <span lang="ar">مفعول لأجله</span></span></div>`;
  const clean = t => t.replace(/[.،؛:]$/, '');

  function job(st, host, run) {
    const L = MINE.levels[st.li], j = L.jobs[st.ji], id = `job-${st.li}-${st.ji}`;
    const mined = run.x.mined || (run.x.mined = {});
    const sub = run.x.sub || (run.x.sub = { w: 0, hit: run.items[id] ? -1 : null });
    const glow = sub.w >= 2 && !run.items[id];
    host.innerHTML = `<div class="job"><p class="lab">Level ${st.li + 1}: ${esc(L.name)} · Job ${st.ji + 1} of ${L.jobs.length}</p><p class="q">${j.q}</p><div class="fb" role="status" aria-live="polite"></div></div>
      <div class="wall" lang="ar">${L.words.map((t, k) => {
        const g = mined[`${st.li}:${k}`];
        return `<button class="blk${g ? ' gem ' + g : ''}${glow && j.ok.includes(k) ? ' glow' : ''}" type="button" data-k="${k}" ${g ? 'aria-disabled="true"' : ''}>${esc(t)}</button>`;
      }).join('')}</div>
      ${meanBtn(L.en)}${legend}
      <div class="panel"><h3 style="font-size:20px">Your gems</h3><div class="gems">${Object.entries(mined).map(([key, g]) => {
        const [li, k] = key.split(':').map(Number);
        return `<span class="gemc"><i class="${g}"></i><span>${esc(clean(MINE.levels[li].words[k]))}</span>${ROLE[g] ? `<small lang="ar">${ROLE[g]}</small>` : ''}</span>`;
      }).join('') || '<small>Your gems will show here.</small>'}</div></div>`;
    wireMean(host);
    const fb = $('.fb', host), panel = $('.job', host);
    const say = (cls, html) => { fb.className = 'fb ' + cls; fb.innerHTML = html; };
    const won = (k, cheer) => {
      const first = run.items[id] ? run.items[id].first : sub.w === 0;
      say(first ? 'good' : 'why', `${first && cheer ? `<b>${praise()}</b> ` : '<b>Mined!</b> '}<span class="ar" lang="ar" dir="rtl">${esc(clean(L.words[k]))}: ${esc(j.irab)}</span>`);
      addNext(panel, null, st.ji < L.jobs.length - 1 ? 'Next job' : st.li < MINE.levels.length - 1 ? 'Next level' : 'Finish');
    };
    if (run.items[id]) {
      const k = j.ok.find(x => mined[`${st.li}:${x}`] !== undefined);
      won(k === undefined ? j.ok[0] : k, false);
      return;
    }
    $$('.blk', host).forEach(b => {
      b.onclick = () => {
        const k = +b.dataset.k;
        if (mined[`${st.li}:${k}`]) { say('hint', 'That block is already mined. Pick another.'); return; }
        if (j.ok.includes(k)) {
          mined[`${st.li}:${k}`] = gemOf(j.irab);
          mark(id, j.ms, sub.w === 0, `${L.name}: ${strip(j.q)}`);
          save();
          job(st, host, run);
          won(k, run.items[id].first);
          return;
        }
        sub.w++; save();
        b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake', 'no');
        const trap = j.traps && j.traps[k];
        if (sub.w === 1) say('hint', `<b>Not this block.</b> ${T(trap || j.hint)}`);
        else { job(st, host, run); const f = $('.fb', host); f.className = 'fb why'; f.innerHTML = `${trap ? T(trap) + ' ' : ''}Tap the glowing block to mine it.`; }
      };
    });
  }

  function render(st, host, run) {
    if (st.k === 'intro') {
      host.innerHTML = `<div class="job"><p class="lab">How to play</p><h3 style="font-size:26px;margin:4px 0">Welcome to the Word Mine</h3>
        <p style="margin:6px 0">Each word of the paragraph is a block in the rock wall. Read the job card, then dig out exactly the word it asks for.</p>
        <p style="margin:6px 0">Every gem you dig shows its <span lang="ar">إعراب</span>, the way the exam wants it written.</p>
        <p style="margin:6px 0">The paragraphs come from your school’s Arabic revision.</p></div>${legend}`;
      addNext($('.job', host), null, 'Start digging');
      return;
    }
    job(st, host, run);
  }
  return { steps, short, render };
})();
