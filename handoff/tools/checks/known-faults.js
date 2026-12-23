// Shows faults of today's game. Each line says FAULT until it is repaired, then OK.
// "Opening every model answer" was repaired before the review and says OK today. It stays here so that it does not come back.
//   node known-faults.js
const { openPage } = require('./open')
const say = (fault, what, seen) => console.log(`${fault ? 'FAULT' : 'OK   '} | ${what} | ${seen}`)
;(async () => {
  const p = await openPage(), page = p.page
  const first = await page.evaluate(() => { midLesson('ss6'); beginPlay(0); return document.querySelector('main').innerText.replace(/\s+/g, ' ') })
  say(!/طقس|مناخ/.test(first), 'The weather lesson of Exam Mode (page 6) should start with a weather question', first.slice(0, 170))
  await page.evaluate(() => { midLesson('ss6'); beginPlay(0); const n = revBank.ss6.items.length
    for (let i = 0; i < n; i++) { document.querySelector('.ansbox button')?.click(); if (i < n - 1) stepRev(1) } })
  const finish = page.locator('main button', { hasText: 'Finish' }).last()
  if (await finish.count()) await finish.tap()
  await page.waitForTimeout(200)
  const end = await page.evaluate(() => document.querySelector('main').innerText.replace(/\s+/g, ' '))
  say(/page complete/i.test(end), 'Opening every model answer should not count as finishing the page', end.slice(0, 170))
  await page.evaluate(() => { originalCity(); openStory('match-weather-report'); playClub() })
  await page.waitForTimeout(700)
  const hits = await page.frames().find(f => f !== page.mainFrame()).evaluate(() => {
    const t = [...document.querySelectorAll('svg text')].map(e => [e.textContent.trim(), e.getBoundingClientRect()]).filter(x => x[1].width), out = []
    for (let i = 0; i < t.length; i++) for (let j = i + 1; j < t.length; j++) {
      const a = t[i][1], b = t[j][1], w = Math.min(a.right, b.right) - Math.max(a.left, b.left), h = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top)
      if (w > 2 && h > 2) out.push(`${t[i][0]} × ${t[j][0]} ${Math.round(w)}×${Math.round(h)} px`)
    }
    return out
  })
  say(hits.length, 'Names on the Match Weather map should not lie on top of each other', hits.join(' ; ') || 'none')
  const errors = p.errs.length
  await p.close()
  const q = await openPage({ url: 'Nile-City-Two-Lessons.html' })
  // The pair lesson was rebuilt on 23 December 2026. Its own test is midterm/qa/pairtest.py.
  for (const [k, name] of [['w', 'weather and climate']]) {
    const tries = await q.page.evaluate(k => {
      const d = pilotData(k); Object.assign(d, { pos: 0, tries: {}, done: {}, support: {} }); delete d.finished; delete d.reviewed
      for (const i of [0, 3, 4, 6, 7, 8, 9]) { pilotStart(k, i); pilotCheck(1) }
      return Object.values(pilotData(k).tries).map(t => t.right)
    }, k)
    const right = tries.filter(Boolean).length
    say(right > tries.length / 3, `Always tapping answer 2 in "${name}" should not look like knowing it`, `${right} of ${tries.length} right at the first try`)
  }
  const start = await q.page.evaluate(() => { home(); return document.getAnimations().filter(a => a.playState === 'running').map(a => a.animationName) })
  console.log('INFO  | movements running on the home screen of the two lessons |', start.length, [...new Set(start)].join(', '))
  console.log('errors', errors + q.errs.length)
  await q.close()
})().catch(e => { console.log('FAIL', e); process.exit(1) })
