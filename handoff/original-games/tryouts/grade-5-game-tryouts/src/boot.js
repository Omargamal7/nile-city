/* ---------- Start ---------- */
function start(data) {
  const d = data && data.v === 1 ? data : loadLocal();
  if (d) S = Object.assign(fresh(), d);
  for (const k of Object.keys(S.runs)) if (!ENGINES[k]) delete S.runs[k];
  $('#g-back').onclick = openHome;
  $('#p-back').onclick = openHome;
  $('#r-back').onclick = openHome;
  $('#go-picks').onclick = openPicks;
  $('#go-parent').onclick = openParent;
  $('#r-copy').onclick = copyResults;
  if (S.view === 'game' && S.cur && ENGINES[S.cur] && S.runs[S.cur]) startGame(S.cur);
  else if (S.view === 'picks') openPicks();
  else if (S.view === 'parent') openParent();
  else openHome();
  initDb();
}
if (window.claude && window.claude.hot && window.claude.hot.snapshot) window.claude.hot.snapshot(() => S);
if (window.__TEST__) window.__T = { get S() { return S; }, ENGINES, EG, TG, KIT, MINE, MS };
if (window.claude && window.claude.hot && window.claude.hot.ready) window.claude.hot.ready(start);
else start((window.claude && window.claude.hot && window.claude.hot.data) || {});
