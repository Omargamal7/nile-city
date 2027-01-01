"""Touch regression for the full offline build. NILE_URL follows coretest.py."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

url = os.getenv('NILE_URL', 'http://127.0.0.1:3000/') + 'index.html'
sizes = [(360, 640), (390, 664), (800, 1280), (1024, 716), (1366, 716)]
pictures = os.getenv('ROOM_PICS')
if pictures:
    Path(pictures).mkdir(parents=True, exist_ok=True)


def run(browser, width, height):
    errors = []

    def fresh():
        page = browser.new_page(viewport=dict(width=width, height=height), has_touch=True,
                                reduced_motion='reduce' if width == 390 else 'no-preference')
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.set_default_timeout(8000)
        page.goto(url, timeout=60000)
        return page

    p = fresh()
    ev = p.evaluate

    def tap(name):
        p.get_by_role('button', name=name, exact=True).tap()

    def spot(i):
        p.locator(f'[data-spot="{i}"]').tap()

    def shot(name, selector):
        if pictures and width in (360, 800):
            p.locator(selector).screenshot(path=str(Path(pictures) / f'{name}-{width}.png'))

    def check():
        assert ev("""() => {
          const stage=document.querySelector('.hRoomStage').getBoundingClientRect()
          const boxes=[...document.querySelectorAll('.hSpot')].map(b=>b.getBoundingClientRect())
          return document.documentElement.scrollWidth<=innerWidth+1 && boxes.every((r,i)=>
            r.height>=43.5 && r.width>=43.5 && r.left>=stage.left && r.right<=stage.right &&
            r.top>=stage.top && r.bottom<=stage.bottom &&
            boxes.slice(i+1).every(b=>r.right<=b.left||b.right<=r.left||r.bottom<=b.top||b.bottom<=r.top))
        }""")

    p.locator('.pHouse').tap()
    tap('Shop')
    tap('Rooms')
    assert p.locator('.hTile button').count() == 0
    # Keep real mission progress and a legacy placement in an unrelated area.
    ev("""() => {
      clubBank.answer({game:'kit',id:'room-test',right:true,ms:3000})
      clubBank.set('garden:2,2,0','grass')
      shelf().house.coins=400000
      examHome() // initialise the exam defaults that the full restore also opens
      saveClub()
    }""")
    p.reload()
    p.locator('.pHouse').tap()
    tap('Shop')
    coins = 400000
    for category in ('Blocks', 'Plants', 'Animals', 'Outfits'):
        tap(category)
        tile = p.locator('.hTile').first
        price = int(tile.locator('button').inner_text().split()[-1])
        tile.locator('button').tap()
        coins -= price
        assert ev('clubBank.coins') == coins
    tap('Wear')
    keep = ev('() => JSON.stringify([clubBank.wear,shelf().house.q,shelf().house.m,data()])')
    rooms = ev("clubThings.filter(t=>t.kind==='place')")
    for room in ('pitch', 'museum', 'cafe', 'clinic'):
        items = [t for t in rooms if t['room'] == room]
        for i, item in enumerate(items):
            tap('Rooms')
            tile = p.locator('.hTile').filter(has_text=item['name'])
            tile.get_by_role('button', name='Get · '+str(item['price']), exact=True).tap()
            coins -= item['price']
            assert ev('clubBank.coins') == coins
            tile.locator('button').tap()
            spot(i+1)
            assert ev('clubBank.put')[f'{room}:{i+1}'] == item['id']
            assert p.locator('.hSpot.filled svg').count() == i+1
            if i+1 < len(items):
                tap('Shop')
        check()
        spot(1)
        tap('Move / swap')
        spot(2)
        put = ev('clubBank.put')
        assert [put[room+':1'], put[room+':2']] == [items[1]['id'], items[0]['id']]
        spot(2)
        tap('Turn')
        tap('Move / swap')
        spot(12)
        assert room+':2' not in ev('clubBank.put')
        spot(12)
        tap('Pick up')
        assert ev('id=>clubBank.left(id)', items[0]['id']) == 1
        tap(items[0]['name'])
        spot(10)
        assert ev('clubBank.put')[room+':10'] == items[0]['id']
        assert ev("clubThings.filter(t=>t.kind==='place'&&clubBank.own[t.id]).every(t=>clubBank.left(t.id)===0)")
        assert ev('clubBank.coins') == coins
        tap('Day ↻')
        if room == 'museum':
            tap('Sunset ↻')
        if room == 'clinic':
            tap('No rug ↻')
            tap('Sun rug ↻')
        shot(room+'-edit', '.house')
        tap('View')
        shot(room, '.hRoomStage')
        tap('Edit')
        tap('Shop')
    tap('House')
    p.locator('.hOutfitBtn').tap()
    tap('Waves ↻')
    tap('No glasses ↻')
    shot('player', '.hOutfitStage')
    assert ev('clubBank.coins') == coins
    assert ev('clubBank.put')["garden:2,2,0"] == "grass"
    assert keep == ev('() => JSON.stringify([clubBank.wear,shelf().house.q,shelf().house.m,data()])')
    state = ev('saveCode()')
    p.reload()
    assert ev('saveCode()') == state
    p.close()
    q = fresh()
    q.evaluate('transfer(true)')
    q.fill('#backup', state)
    q.click('#commit')
    q.click('#commit')
    q.reload()
    assert q.evaluate('saveCode()') == state
    q.locator('.pHouse').tap()
    q.locator('.hRoomBtn').first.tap()
    assert q.locator('.hSpot.filled svg').count() == sum(t['room'] == 'pitch' for t in rooms)
    assert not errors, errors
    q.close()
    print(width, height, len(rooms), 'pieces, swaps, storage, style, reload and NC2 passed', flush=True)


with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or None, args=['--no-sandbox'])
    for size in sizes:
        run(browser, *size)
    browser.close()
