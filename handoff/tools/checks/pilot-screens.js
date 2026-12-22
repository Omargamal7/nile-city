// Measures every screen of one explanation as it is today: words, answers, listen buttons, picture, small buttons, and what each answer changes.
// It knows today's right answers. After the rebuild, update KEY and the order of the screens.
//   node pilot-screens.js a 390 664      a = the pair, w = weather and climate
const { openPage } = require('./open')
const KEY = { a: { 0: 1, 3: 1, 4: 1, 6: 2, 7: 0, t: 0, u: 1, field: 1 }, w: { 0: 0, 3: 0, 4: 1, 6: 1, 7: 0, t: 1, u: 1, field: 1 } }
const ORDER = { a: ['0', '1', '2', 'field', '3', '4', '5', '6', '7', 't', 'u'], w: ['0', '1', '2', '3', 'field', '4', '5', '6', '7', 't', 'u'] }
;(async () => {
  const k = process.argv[2] === 'w' ? 'w' : 'a', w = +process.argv[3] || 390, h = +process.argv[4] || 664
  const p = await openPage({ url: 'Nile-City-Two-Lessons.html', w, h }), page = p.page
  const open = async s => {
    await page.evaluate(([k, s]) => { if (s === 'field') { pilotStart(k, k === 'a' ? 2 : 3); pilotField() } else pilotStart(k, pilotSteps.indexOf(s)) }, [k, s])
    await page.waitForTimeout(60)
  }
  const measure = () => page.evaluate(() => {
    const seen = e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 }
    const art = document.querySelector('.pGame .pArt'), r = art && art.getBoundingClientRect(), box = s => document.querySelector(s)?.getBoundingClientRect()
    return { title: document.querySelector('.pGame h1')?.textContent, top: document.querySelector('.pNav strong')?.textContent, answers: document.querySelectorAll('.pOpt,.pBar').length,
      listen: [...document.querySelectorAll('.pGame .pSound')].filter(seen).length, words: (document.querySelector('.pGame .pContent').innerText.match(/[\p{L}\p{M}\d’'-]+/gu) || []).length,
      moving: document.getAnimations().filter(a => a.playState === 'running').length, picture: art?.querySelector('svg')?.getAttribute('aria-label') || 'none',
      onScreen: r ? `${Math.round(Math.max(0, Math.min(r.bottom, innerHeight) - Math.max(r.top, 0)))} of ${Math.round(r.height)} px` : 'no picture',
      next: Math.round(box('.pNext')?.bottom || 0), end: Math.round(box('.pBottom').bottom + scrollY), width: Math.round(box('.pGame').width),
      small: [...document.querySelectorAll('.pGame button')].filter(seen).filter(e => e.getBoundingClientRect().height < 44).map(e => e.textContent.trim() + ' ' + Math.round(e.getBoundingClientRect().height)),
      voice: typeof playerAudio !== 'undefined' && !playerAudio.paused }
  })
  for (const s of ORDER[k]) {
    await open(s)
    const a = await measure(), right = KEY[k][s]
    console.log(`${k}${s} | "${a.title}" ${a.top} | answers ${a.answers} | listen ${a.listen} | words ${a.words} | moving ${a.moving} | speaks by itself ${a.voice} | picture: ${a.picture.slice(0, 52)} | next button ends at ${a.next}, page at ${a.end}, screen ${h} | column ${a.width} | under 44 px: ${a.small.join(', ')}`)
    if (right === undefined) continue
    for (const i of [...Array(a.answers).keys()].filter(i => i !== right).concat(right)) {
      await open(s); await page.locator('.pOpt,.pBar').nth(i).tap(); await page.waitForTimeout(120)
      const z = await measure()
      console.log(`     tap ${i + 1} ${i === right ? 'RIGHT' : 'wrong'} | picture: ${z.picture === a.picture ? 'same' : z.picture.slice(0, 60)} | on screen ${z.onScreen} | listen ${z.listen} | moving ${z.moving}`)
    }
  }
  console.log('errors', p.errs.length, '| outside requests', p.outside.length)
  await p.close()
})().catch(e => { console.log('FAIL', e); process.exit(1) })
