// Opens each game and prints the time, the first words and buttons, and any errors. Three at a time, about 20 seconds for all.
//   node open-games.js              all 15
//   node open-games.js kit mine     only these
const { openGame, look, GAMES } = require('./open')
const list = process.argv.length > 2 ? process.argv.slice(2) : GAMES
const one = async id => {
  const start = Date.now(), g = await openGame(id), l = await look(g)
  await g.close()
  return `== ${id}  ${Date.now() - start} ms  buttons ${l.buttons.length}  page ${l.pageHeight}px  moving ${l.moving}  errors ${g.errs.length}  outside requests ${g.outside.length}\n`
    + '   ' + l.text.replace(/\n/g, ' / ').slice(0, 260) + '\n   ' + l.buttons.slice(0, 6).join(' | ')
}
;(async () => {
  for (let i = 0; i < list.length; i += 3) console.log((await Promise.all(list.slice(i, i + 3).map(one))).join('\n'))
})().catch(e => { console.log('FAIL', e); process.exit(1) })
