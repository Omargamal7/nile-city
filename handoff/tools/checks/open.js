// Opens the built game in a real browser at phone size, then switches the network off.
// Needs the local server, see ../README.md. Another address: NILE_URL. Another browser: CHROMIUM.
//   const { openPage, openGame, look } = require('./open')
//   const p = await openPage({ url: 'Nile-City-Two-Lessons.html', w: 390, h: 664, reduced: true })
//   const g = await openGame('kit')                     g.page = the whole page, g.game = the place where the game runs
//   const l = await openGame('kit', { lesson: true })   stops at the lesson page in front of the game
//   console.log(await look(g))                          the words and buttons he can see, with their places
//   await g.page.screenshot({ path: '...' }); await g.close()
const { existsSync } = require('fs')
const { chromium } = require('playwright')
const BROWSER = [process.env.CHROMIUM, '/opt/pw-browsers/chromium'].find(p => p && existsSync(p))     // none of these: Playwright uses its own
const ROOT = (process.env.NILE_URL || 'http://127.0.0.1:3000/').replace(/\/*$/, '/')
const GAMES = ['penalty-shootout', 'film', 'plural-crafting', 'kit', 'spot-the-foul', 'mine', 'match-weather-report', 'pilot',
  'egypt', 'egypt-treasure-map', 'glitch', 'era-draft-league', 'cafe', 'build-a-baller', 'team-doctor']
const IN_THE_PAGE = ['film', 'cafe', 'pilot']            // Film Studio, Nile Diner and Rescue Egypt. The other twelve run in a frame

async function openPage(o = {}) {
  const browser = await chromium.launch(BROWSER ? { executablePath: BROWSER } : {})
  const ctx = await browser.newContext({ viewport: { width: o.w || 390, height: o.h || 664 }, hasTouch: true, isMobile: !!o.mobile,
    reducedMotion: o.reduced ? 'reduce' : 'no-preference', deviceScaleFactor: 1 })
  const page = await ctx.newPage()
  page.setDefaultTimeout(6000)
  const errs = [], outside = []                          // outside = requests to any other address. It must stay empty
  page.on('pageerror', e => errs.push(String(e).slice(0, 200)))
  page.on('request', r => { if (r.url().startsWith('http') && !r.url().startsWith(ROOT)) outside.push(r.url().slice(0, 90)) })
  await page.goto(ROOT + (o.url || 'index.html'), { timeout: 90000 })
  await ctx.setOffline(true)
  await page.evaluate('document.fonts.ready.then(() => 1)')
  return { page, errs, outside, close: () => browser.close() }
}

async function openGame(id, o = {}) {
  const p = await openPage({ mobile: true, ...o })
  await p.page.evaluate(id => { originalCity(); openStory(id) }, id)
  await p.page.waitForTimeout(500)
  let game = p.page.mainFrame()
  if (!IN_THE_PAGE.includes(id) && !o.lesson) {
    await p.page.evaluate(() => playClub())
    for (let i = 0; i < 30 && p.page.frames().length < 2; i++) await p.page.waitForTimeout(100)
    await p.page.waitForTimeout(700)
    game = p.page.frames().find(f => f !== p.page.mainFrame()) || game
  }
  return { ...p, game }
}

function look(g) {
  return g.game.evaluate(() => {
    const seen = e => { const r = e.getBoundingClientRect(), s = getComputedStyle(e); return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.opacity !== '0' }
    const root = [...document.querySelectorAll('#tutor,main,#root,body')].find(e => !e.hidden && seen(e) && e.innerText.trim()) || document.body
    const button = e => { const r = e.getBoundingClientRect()
      return `${(e.innerText || e.getAttribute('aria-label') || e.type || '').replace(/\s+/g, ' ').slice(0, 60)} @ ${Math.round(r.x)},${Math.round(r.y)} ${Math.round(r.width)}×${Math.round(r.height)}` }
    return { text: root.innerText.replace(/\n{2,}/g, '\n').slice(0, 2500), buttons: [...document.querySelectorAll('button,[role=button],input')].filter(seen).map(button),
      pageHeight: document.documentElement.scrollHeight, moving: document.getAnimations().filter(a => a.playState === 'running').length }
  })
}

module.exports = { openPage, openGame, look, GAMES }
