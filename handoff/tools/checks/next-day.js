// Finishes the old weather explanation, moves its finish date back, and opens it again: does the next-day check come, and can he still replay the lesson?
// The pair lesson was rebuilt on 23 December 2026. Its other day is tested in midterm/qa/pairtest.py.
//   node next-day.js
const { openPage } = require('./open')
;(async () => {
  const p = await openPage({ url: 'Nile-City-Two-Lessons.html' }), page = p.page
  const see = () => page.evaluate(() => JSON.stringify({ step: ps, title: document.querySelector('.pGame h1')?.textContent,
    buttons: [...document.querySelectorAll('button')].filter(x => x.offsetParent).map(x => x.textContent.trim()).join(' | ') }))
  for (const [k, name] of [['w', 'weather and climate']]) {
    await page.tap(`[data-pilot="${k}"]`)
    for (let i = 0; i < 14 && !await page.locator('.pWrap').count(); i++) {
      const answers = page.locator('.pOpt,.pBar'), n = await answers.count()
      for (let j = 0; j < n && !await page.locator('.pReply.pGood').count(); j++) await answers.nth(j).tap()
      await page.locator('.pNext').last().tap()
    }
    console.log(`${name}: finished ${await page.evaluate(() => pilotData(pm).finished)}`)
    await page.evaluate(() => { pilotData(pm).finished = '2020-01-01'; home() })
    console.log('   the tile now says', (await page.locator(`[data-pilot="${k}"] .pGo`).textContent()).trim())
    await page.tap(`[data-pilot="${k}"]`)
    console.log('   opened again:', await see())
    const again = page.locator('button', { hasText: 'Start over' })
    if (await again.count()) { await again.first().tap(); console.log('   after Start over:', await see()) }
    await page.evaluate(() => home())
  }
  console.log('errors', p.errs.length)
  await p.close()
})().catch(e => { console.log('FAIL', e); process.exit(1) })
