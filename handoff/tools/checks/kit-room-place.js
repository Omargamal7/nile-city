// Kit Room: does he come back to the same player after leaving in the middle? The Arabic lesson's door leads here.
// Also prints the page that stands in front of Kit Room and Match Weather today, and where its "Play game" button is.
//   node kit-room-place.js
const { openGame, look } = require('./open')
;(async () => {
  for (const id of ['kit', 'match-weather-report']) {
    const g = await openGame(id, { lesson: true }), l = await look(g)
    console.log(`\n== ${id}: the page before the game, ${l.pageHeight}px high\n${l.buttons.slice(0, 14).join('\n')}\n${l.text.slice(0, 500).replace(/\n/g, ' / ')}`)
    await g.close()
  }
  const g = await openGame('kit')
  const frame = () => g.page.frames().find(x => x !== g.page.mainFrame()) || g.page.mainFrame()
  const words = async () => (await frame().evaluate(() => document.body.innerText)).replace(/\s+/g, ' ')
  const player = async () => ((await words()).match(/Player \d of \d/) || ['none'])[0]
  const tap = async (selector, name) => {
    const done = await frame().evaluate(([selector, name]) => {
      const b = [...document.querySelectorAll(selector)].find(e => !e.disabled && new RegExp(name).test(e.innerText + ' ' + (e.dataset.v || '') + ' ' + (e.dataset.s || '')))
      if (!b) return false
      b.click(); return true
    }, [selector, name])
    await g.page.waitForTimeout(250)
    return done
  }
  console.log('\nFootball', await tap('.sport', 'Football'), '| Start scouting', await tap('button', 'Start scouting'))
  for (const [selector, name] of [['.tile', 'الطَّالِبَانِ'], ['.shirtb', 'رفع'], ['.shirtb', 'الألف'], ['button', 'Next|Continue'], ['.tile', 'رِسَالَتَيْنِ'], ['.shirtb', 'نصب'], ['.shirtb', 'الياء'], ['button', 'Next|Continue']])
    console.log(name, await tap(selector, name), '|', await player())
  const before = await player()
  await g.page.evaluate(() => originalCity()); await g.page.waitForTimeout(400)
  await g.page.evaluate(() => openStory('kit')); await g.page.waitForTimeout(400)
  await g.page.evaluate(() => playClub()); await g.page.waitForTimeout(1500)
  const after = await player()
  console.log(`left at "${before}", came back to "${after}":`, before === after && after !== 'none' ? 'he keeps his place' : 'HE LOSES HIS PLACE', '| errors', g.errs.length)
  await g.close()
})().catch(e => { console.log('FAIL', e); process.exit(1) })
