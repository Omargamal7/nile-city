# Tests the clubhouse, missions, garden, rooms, shop, outfit picker, houseStrip, and houseToast at five screen sizes.
#   python3 midterm/qa/housetest.py [pictures-folder]
# Builds midterm/build/clubhouse.html via midterm/clubhouse/dev.py first if needed.
import json, os, subprocess, sys
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
BUILD = ROOT / 'build' / 'clubhouse.html'
THINGS = json.loads((ROOT / 'clubhouse' / 'things.json').read_text(encoding='utf-8'))
SIZES = [(360, 640), (390, 664), (800, 1280), (1024, 716), (1366, 716)]
pics = Path(sys.argv[1]) if len(sys.argv) > 1 else None
if pics:
  pics.mkdir(parents=True, exist_ok=True)

subprocess.run([sys.executable, str(ROOT / 'clubhouse' / 'dev.py')], check=True)
assert BUILD.exists(), 'clubhouse.html missing'
url = BUILD.resolve().as_uri()
bad = []

def note(size, msg):
  bad.append(f'{size}: {msg}')
  print('BAD', size, msg, flush=True)

def check_layout(page, size_name, view):
  info = page.evaluate("""() => {
    const wide = document.documentElement.scrollWidth - innerWidth;
    const smallBtns = [...document.querySelectorAll('.house button')].filter(b => {
      const r = b.getBoundingClientRect();
      return r.width > 0 && r.height > 0 && r.height < 43.5;
    }).map(b => (b.innerText || b.getAttribute('aria-label') || '').trim().slice(0, 30) + ':' + Math.round(b.getBoundingClientRect().height));
    return { wide, smallBtns };
  }""")
  if info['wide'] > 1:
    note(size_name, f'{view} wider than screen by {info["wide"]}px')
  if info['smallBtns']:
    note(size_name, f'{view} buttons <44px: {info["smallBtns"][:4]}')

with sync_playwright() as pw:
  browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or None, args=['--no-sandbox'])
  for w, h in SIZES:
    size_name = f'{w}x{h}'
    ctx = browser.new_context(viewport={'width': w, 'height': h}, has_touch=True, reduced_motion='no-preference')
    page = ctx.new_page()
    page.on('pageerror', lambda e, s=size_name: note(s, f'pageerror: {e}'))
    page.on('console', lambda m, s=size_name: m.type == 'error' and note(s, f'console: {m.text}'))
    page.on('request', lambda q, s=size_name: q.url.startswith('http') and note(s, f'outside request: {q.url}'))
    page.goto(url)
    page.wait_for_timeout(200)

    # 1. Verify every catalog item has inline SVG art
    missing = page.evaluate("""(ids) => ids.filter(id => !(houseArt[id] && houseArt[id].includes('<svg')))""", [t['id'] for t in THINGS])
    if missing:
      note(size_name, f'missing houseArt: {missing}')

    # 2. Check houseStrip dimensions
    strip = page.evaluate("""() => {
      const d = document.createElement('div');
      d.style.cssText = 'position:fixed;top:0;left:0;z-index:999';
      d.innerHTML = houseStrip('penalty-shootout');
      document.body.append(d);
      const s = d.querySelector('.houseStrip');
      const r = s ? s.getBoundingClientRect() : { width: 0, height: 0 };
      d.remove();
      return { has: !!s, w: Math.round(r.width), h: Math.round(r.height) };
    }""")
    if not strip['has'] or strip['h'] > 40 or strip['w'] > 170:
      note(size_name, f'houseStrip size invalid: {strip}')

    # 3. Check houseToast non-blocking & auto-dismiss
    toast_check = page.evaluate("""() => {
      houseToast({ event: 'answer', coins: 100, row: 2 });
      const el = document.getElementById('houseToast');
      const cs = el ? getComputedStyle(el) : null;
      return { on: el?.classList.contains('on'), pe: cs?.pointerEvents, text: el?.textContent || '' };
    }""")
    if not toast_check['on'] or toast_check['pe'] != 'none':
      note(size_name, f'houseToast invalid: {toast_check}')
    page.wait_for_timeout(2250)
    still_on = page.evaluate("""() => document.getElementById('houseToast')?.classList.contains('on') || false""")
    if still_on:
      note(size_name, 'houseToast did not clear after 2s')

    # 4. Layout check on all views before buying
    for v in ('home', 'missions', 'garden', 'pitch', 'museum', 'cafe', 'clinic', 'shop', 'outfit'):
      page.evaluate(f"houseOpen('{v}')")
      page.wait_for_timeout(120)
      check_layout(page, size_name, v)

    # 5. Full economy, mission claim once, buy, stack, pick up, water check, room place, outfit wear, reload persistence
    if w in (360, 1024):
      page.evaluate("houseOpen('home')")
      res = page.evaluate("""() => {
        // Day 1 earnings (hits 3000 coin daily cap) + claim missions (pen-row-3 awards match-ball!)
        for (let i = 1; i <= 30; i++) clubBank.answer({ game: 'penalty-shootout', id: 'q' + i, right: true, ms: 2000 });
        const coinsDay1 = clubBank.coins;
        const c1 = clubBank.claim('any-row-2');
        const c2 = clubBank.claim('any-row-2');
        const c3 = clubBank.claim('pen-row-3');
        // Day 2 earnings to buy cat + red-kit cleanly through clubBank
        store.house.day.date = '2020-01-01';
        for (let i = 1; i <= 30; i++) clubBank.answer({ game: 'penalty-shootout', id: 'd2q' + i, right: true, ms: 2000 });
        const coinsDay2 = clubBank.coins;
        // Synthetic pre-existing wallet for expensive purchases, after verifying rewards.
        store.house.coins += 28000;
        const buyGrass = clubBank.buy('grass');
        const buyLotus = clubBank.buy('lotus');
        const buyDuck = clubBank.buy('duck');
        const buyCat = clubBank.buy('cat');
        const buyKit = clubBank.buy('red-kit');
        const buyBallAgain = clubBank.buy('match-ball'); // once:true, already owned via pen-row-3!
        const wearOk = clubBank.dress('kit', 'red-kit');
        const roomOk = clubBank.set('pitch:1', 'match-ball');
        return { coinsDay1, coinsDay2, c1, c2, c3, buyGrass, buyLotus, buyDuck, buyCat, buyKit, buyBallAgain, wearOk, roomOk };
      }""")
      if res['coinsDay1'] != 3000 or res['coinsDay2'] != 6500:
        note(size_name, f'scaled game and mission rewards wrong: {res}')
      if not (res['c1'] is True and res['c2'] is False and res['c3'] is True and res['buyBallAgain'] is False):
        note(size_name, f'mission claim / once check failed: {res}')
      if not all(res[k] for k in ('buyGrass', 'buyLotus', 'buyDuck', 'buyCat', 'buyKit', 'wearOk', 'roomOk')):
        note(size_name, f'buy/wear/room failed: {res}')

      # Test garden stacking, picking up, lotus/duck on water, petting cat
      page.evaluate("houseOpen('garden')")
      page.wait_for_timeout(150)
      g_res = page.evaluate("""() => {
        houseGarden.select('grass');
        const p1 = houseGarden.tapCell(2, 2);
        const p2 = houseGarden.tapCell(2, 2); // stack at z=1
        const badLotus = (() => { houseGarden.select('lotus'); return houseGarden.tapCell(3, 3); })();
        const okLotus = houseGarden.tapCell(7, 7); // starter pond water
        const okDuck = (() => { houseGarden.select('duck'); return houseGarden.tapCell(8, 8); })();
        const okCat = (() => { houseGarden.select('cat'); return houseGarden.tapCell(1, 2); })();
        houseGarden.select('pickup');
        const up = houseGarden.tapCell(2, 2); // remove z=1 grass
        houseGarden.select(null);
        const pet = houseGarden.tapCell(1, 2); // pet cat
        return { p1, p2, badLotus, okLotus, okDuck, okCat, up, pet, put: clubBank.put };
      }""")
      if not (g_res['p1']['z'] == 0 and g_res['p2']['z'] == 1):
        note(size_name, f'garden stack failed: {g_res}')
      if g_res['badLotus']['ok'] is not False or g_res['okLotus']['ok'] is not True:
        note(size_name, f'lotus water rule failed: {g_res}')
      if g_res['okDuck']['ok'] is not True or g_res['up']['z'] != 1 or g_res['pet'].get('action') != 'pet':
        note(size_name, f'duck/pickup/pet failed: {g_res}')
      if 'garden:2,2,1' in g_res['put'] or g_res['put'].get('garden:2,2,0') != 'grass':
        note(size_name, f'pickup left wrong stack state: {g_res["put"]}')

      if pics:
        page.wait_for_timeout(200)
        page.screenshot(path=str(pics / f'house-{size_name}-garden.png'))
        for v in ('home', 'missions', 'pitch', 'shop'):
          page.evaluate(f"houseOpen('{v}')")
          page.wait_for_timeout(150)
          page.screenshot(path=str(pics / f'house-{size_name}-{v}.png'))

      # 6. Reload persistence check
      before = page.evaluate("() => ({ coins: clubBank.coins, own: clubBank.own, put: clubBank.put, wear: clubBank.wear })")
      page.reload()
      page.wait_for_timeout(200)
      after = page.evaluate("() => ({ coins: clubBank.coins, own: clubBank.own, put: clubBank.put, wear: clubBank.wear })")
      if before != after:
        note(size_name, f'reload lost data: before={before} after={after}')

    # 7. Clubhouse bench (an existing room slot was never backed by a furnishing).
    # A synthetic pre-bench save has the match ball in the Bench slot and keeps all other progress.
    # Nothing is granted to a new player, and every change below goes through real shop/room controls.
    page.evaluate("""() => {
      store.house = {coins: 0, own: {chicken:1, sunflower:1, grass:4}, put:{}, wear:{}, q:{}, m:{}, day:{}};
      saveClub();
    }""")
    page.reload()
    page.get_by_role('button', name='Shop', exact=True).click()
    page.get_by_role('button', name='Rooms', exact=True).click()
    bench = page.locator('.hTile').filter(has_text='Locker bench')
    if bench.count() != 1 or bench.locator('.hPic svg').count() != 1 or not bench.get_by_text('5000 more coins', exact=True).is_visible():
      note(size_name, 'fresh bench is missing its art / insufficient coins message')
    if page.evaluate("() => clubBank.buy('locker-bench') || clubBank.coins !== 0 || !!clubBank.own['locker-bench']"):
      note(size_name, 'fresh player can buy bench with no coins')
    check_layout(page, size_name, 'fresh bench shop')

    legacy = {'coins': 120, 'own': {'match-ball': 1, 'red-kit': 1, 'chicken':1, 'sunflower':1, 'grass':4},
              'put': {'pitch:6':'match-ball', 'garden:2,2,0':'grass'}, 'wear': {'kit':'red-kit'}}
    page.evaluate("""(s) => { store.house = {...s, q:{}, m:{}, day:{}}; saveClub(); }""", legacy)
    page.reload()
    snapshot = lambda: page.evaluate("() => ({ coins: clubBank.coins, own: clubBank.own, put: clubBank.put, wear: clubBank.wear })")
    if snapshot() != legacy:
      note(size_name, 'existing player save changed before a bench purchase')
    page.get_by_role('button', name='Shop', exact=True).click()
    page.get_by_role('button', name='Rooms', exact=True).click()
    # Preserve the historical 120-coin save; earn the difference through the real bank.
    page.evaluate("for(let i=0;i<4;i++)clubBank.answer({game:'kit',id:'price-bench-fixture-'+i,right:true,ms:3000})")
    assert snapshot()['coins']==520
    page.evaluate('shelf().house.coins+=4500;saveClub()')
    page.evaluate("houseOpen('shop')")
    bench.get_by_role('button', name='Get · 5000', exact=True).click()
    after_buy = {**legacy, 'coins': 20, 'own': {**legacy['own'], 'locker-bench':1}}
    if snapshot() != after_buy or not bench.get_by_text('Owned', exact=True).is_visible():
      note(size_name, 'bench purchase failed, deducted wrong coins, or changed existing progress')
    if page.evaluate("() => clubBank.buy('locker-bench')") or snapshot() != after_buy:
      note(size_name, 'bench should be a one-time furnishing')

    page.get_by_role('button', name='House', exact=True).click()
    page.locator('.hRoomRow .hRoomBtn').filter(has_text='Pitch').click()
    page.get_by_role('button', name='Bench: Match ball', exact=True).click()
    page.locator('.hPicker').get_by_role('button', name='Locker bench', exact=True).click()
    filled = page.get_by_role('button', name='Bench: Locker bench', exact=True)
    if not filled.is_visible() or filled.locator('svg').count() != 1:
      note(size_name, 'purchased bench is not visibly drawn in the Bench slot')
    if page.evaluate("() => clubBank.put['pitch:6'] !== 'locker-bench' || clubBank.left('match-ball') !== 1"):
      note(size_name, 'replacing old item with bench failed to return old item to inventory')
    check_layout(page, size_name, 'bench room')
    filled.click()
    page.get_by_role('button', name='Pick up', exact=True).click()
    page.get_by_role('button', name='Shelf left, empty', exact=True).click()
    page.locator('.hPicker').get_by_role('button', name='Locker bench', exact=True).click()
    if not page.get_by_role('button', name='Shelf left: Locker bench', exact=True).is_visible():
      note(size_name, 'moving bench to another slot failed')
    page.get_by_role('button', name='Shelf left: Locker bench', exact=True).click()
    page.get_by_role('button', name='Pick up', exact=True).click()
    page.get_by_role('button', name='Bench, empty', exact=True).click()
    page.locator('.hPicker').get_by_role('button', name='Locker bench', exact=True).click()
    final = {**after_buy, 'put': {**legacy['put'], 'pitch:6':'locker-bench'}}
    if snapshot() != final:
      note(size_name, 'bench movement changed other progress or another room')
    page.reload()
    if snapshot() != final:
      note(size_name, 'bench / prior progress lost after reload')
    page.locator('.hRoomRow .hRoomBtn').filter(has_text='Pitch').click()
    if not page.get_by_role('button', name='Bench: Locker bench', exact=True).is_visible():
      note(size_name, 'bench not visible after reload')
    check_layout(page, size_name, 'bench after reload')
    print(size_name, 'locker bench fresh / legacy / buy / move / reload checked', flush=True)

    print(size_name, 'checked', flush=True)
    ctx.close()
  browser.close()

print(f'housetest problems: {len(bad)}')
sys.exit(bool(bad))
