// Draws one Arabic word with a coloured ending as shapes instead of letters, so that Safari cannot pull the letters apart or lose the word.
// This is the second repair, for when the invisible joining letter (see thanks-scene.html) is not enough on his phone. Needs pdftocairo (poppler-utils).
//   node word-outline.js "اللَّاعِبَ" "انِ" "#ff8f9e" /var/tmp/word.svg
// The letters are white, for the dark sentence strip. There is no text left in the picture, so give it an aria-label with the word.
const fs = require('fs'), os = require('os'), path = require('path'), { execFileSync } = require('child_process')
const { chromium } = require('playwright')
const [word, ending, colour, out] = process.argv.slice(2)
if (!out) { console.log('Say the word, its ending, the colour and the file. See the top of this script.'); process.exit(1) }
const font = fs.readFileSync(path.join(__dirname, '../../../nile/shell.html'), 'utf8').match(/@font-face\{font-family:"Noto Arabic"[^}]*\}/)[0]
const browser = [process.env.CHROMIUM, '/opt/pw-browsers/chromium'].find(p => p && fs.existsSync(p))
;(async () => {
  const b = await chromium.launch(browser ? { executablePath: browser } : {}), page = await b.newPage()
  await page.setContent(`<style>${font}@page{size:400px 160px;margin:0}body{margin:0}b{position:absolute;right:20px;top:10px;font:700 70px/1.8 "Noto Arabic";direction:rtl;color:#fff}i{font-style:normal;color:${colour}}</style><b>${word}<i>${ending}</i></b>`)
  await page.evaluate(() => document.fonts.ready.then(() => 1))
  const pdf = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'word-')), 'word.pdf')
  await page.pdf({ path: pdf, width: '400px', height: '160px', printBackground: true })
  await b.close()
  execFileSync('pdftocairo', ['-svg', pdf, out])
  const svg = fs.readFileSync(out, 'utf8')
  console.log(out, svg.length, 'bytes | letters left as text:', /<text/.test(svg), '| shapes used', (svg.match(/<use/g) || []).length)
})().catch(e => { console.log('FAIL', e); process.exit(1) })
