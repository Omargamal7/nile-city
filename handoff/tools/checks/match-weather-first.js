// Match Weather mixes its questions. Which one comes first in 12 starts of round 1? The weather lesson's door leads here.
//   node match-weather-first.js
const { openGame } = require('./open')
;(async () => {
  const g = await openGame('match-weather-report')
  console.log('First question in 12 starts of round 1:')
  for (let r = 0; r < 12; r++) {
    await g.game.evaluate(() => [...document.querySelectorAll('button')].find(e => /Warm-Up/.test(e.innerText))?.click())
    await g.page.waitForTimeout(120)
    const text = await g.game.evaluate(() => [...document.querySelectorAll('h1,h2,h3,p,div')].map(e => e.childElementCount === 0 ? e.innerText.trim() : '').find(x => /[؀-ۿ]/.test(x) && x.length > 18) || '')
    console.log('  ', text.slice(0, 110))
  }
  console.log('errors', g.errs.length)
  await g.close()
})().catch(e => { console.log('FAIL', e); process.exit(1) })
