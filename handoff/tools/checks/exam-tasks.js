// Opens every revision task of Exam Mode at one screen width. Looks for anything wider than the screen, missing recordings and errors.
//   node exam-tasks.js 390
const { openPage } = require('./open')
;(async () => {
  const w = +process.argv[2] || 390, p = await openPage({ w, h: 844 })
  const result = await p.page.evaluate(() => {
    let tasks = 0
    const wide = [], silent = []
    for (const subject of ['ar', 'ss']) for (const k of revIds(subject)) {
      midLesson(k)
      if (document.body.scrollWidth > innerWidth) wide.push(k)
      for (let i = 0; i < revBank[k].items.length; i++) {
        beginPlay(i); tasks++
        if (document.body.scrollWidth > innerWidth) wide.push(k + ':' + i)
        document.querySelectorAll('main [onclick*="reading("]').forEach(x => { if (!tracks[x.getAttribute('onclick').split("'")[1]]) silent.push(k + ':' + i) })
      }
    }
    return { tasks, 'wider than the screen': wide, 'missing recordings': silent }
  })
  console.log(w, 'px', JSON.stringify(result), '| errors', p.errs.length, '| outside requests', p.outside.length)
  await p.close()
})().catch(e => { console.log('FAIL', e); process.exit(1) })
