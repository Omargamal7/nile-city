// In seven games a picture reacts to the answer. How much of it is on the screen when the last answer button is in view?
//   node reacting-picture.js 390 664
const { openPage } = require('./open')
const LIST = [['penalty-shootout', '#pitchStage,.pitch-stage', '.option-btn,.word-token'], ['plural-crafting', '#craftOutSlot', '.opt-btn'], ['match-weather-report', '#tropicLine', '.option-btn'],
  ['spot-the-foul', '#ballGroup', '.opt-btn'], ['era-draft-league', '#playerCard', '.option-btn'], ['build-a-baller', '.zone-group', '.opt-btn'], ['team-doctor', '.zone-group', '.opt-btn,.zone-group']]
;(async () => {
  const [w, h] = [+process.argv[2] || 390, +process.argv[3] || 664], p = await openPage({ w, h }), out = []
  for (const [id, picture, answers] of LIST) {
    await p.page.evaluate(id => { originalCity(); openStory(id); playClub() }, id)
    await p.page.waitForTimeout(500)
    const frame = p.page.frames().find(f => f !== p.page.mainFrame())
    out.push(id + ' ' + await frame.evaluate(([picture, answers]) => {
      const e = document.querySelector(picture), svg = e?.closest('svg') || e, last = [...document.querySelectorAll(answers)].filter(e => e.getClientRects().length).at(-1)
      if (!svg || !last) return 'n/a'
      last.scrollIntoView({ block: 'end' })
      const r = svg.getBoundingClientRect()
      return Math.round(100 * Math.max(0, Math.min(innerHeight, r.bottom) - Math.max(0, r.top)) / r.height) + '%'
    }, [picture, answers]))
  }
  console.log(`${w}×${h} | ${out.join(' | ')}`)
  await p.close()
})().catch(e => { console.log('FAIL', e); process.exit(1) })
