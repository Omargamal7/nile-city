// Lists the questions of a game's first round, and how many each round has. Reads a readable copy, opens nothing.
//   node round-one.js match-weather-report     also: penalty-shootout, spot-the-foul and the other games that keep a list called ITEMS
const fs = require('fs'), path = require('path'), vm = require('vm')
const file = path.join(__dirname, '../readable-game/games', `${process.argv[2] || 'match-weather-report'}.html`)
const s = fs.readFileSync(file, 'utf8'), at = s.indexOf('const ITEMS = [')
if (at < 0) { console.log('This game has no list called ITEMS.'); process.exit(1) }
let depth = 0, start = s.indexOf('[', at), end = start, quote = null
for (; end < s.length; end++) {
  const c = s[end]
  if (quote) { if (c === '\\') { end++; continue } if (c === quote) quote = null; continue }
  if (c === '"' || c === "'" || c === '`') { quote = c; continue }
  if (c === '[') depth++
  if (c === ']' && !--depth) break
}
const items = vm.runInNewContext('(' + s.slice(start, end + 1) + ')', {}), rounds = {}
items.forEach(x => rounds[x.tier] = (rounds[x.tier] || 0) + 1)
console.log('questions', items.length, '| in each round', JSON.stringify(rounds), '| fields', Object.keys(items[0]).join(', '))
items.filter(x => x.tier === 1).forEach(x => console.log(x.id, '|', x.presenterTag || '', '|',
  JSON.stringify(x.prompt || x.q || x.stem || x.questionAr || x.question || Object.values(x).filter(v => typeof v === 'string').slice(3, 6)).slice(0, 330)))
