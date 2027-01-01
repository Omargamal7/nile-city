"""The 12 items of the second shop collection, through the clubhouse button on the start page.
python3 midterm/qa/collection2test.py [g5|g6] [360x640|962x601]
Opens the built page from the disk, so the network is never needed.
OLD_SAVES: a JSON file {"g5": code, "g6": code} written by the version before this collection.
C2_PICS: folder for pictures. C2_JSON: folder for the machine-readable result."""
import hashlib, json, os, sys, time
from pathlib import Path
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[2]
pages = {'g5': root/'midterm/build/index.html', 'g6': root/'midterm/build/g6t1/index.html'}
NEW = {'table-football': 15000, 'framed-shirt': 5000, 'winged-scarab': 15000, 'senet-game': 5000,
       'koshary-cart': 5000, 'jukebox': 15000, 'microscope-bench': 5000, 'dna-model': 15000,
       'lotus-jacket': 20000, 'pharaoh-headdress': 20000, 'trail-boots': 8000, 'fennec-fox': 25000}
TAB = {'place': 'Rooms', 'wear': 'Outfits', 'animal': 'Animals'}
SLOT = {'lotus-jacket': 'kit', 'pharaoh-headdress': 'hat', 'trail-boots': 'boots'}
ROOM = {'pitch': 'Pitch', 'museum': 'Museum', 'cafe': 'Diner', 'clinic': 'Clinic'}
old_saves = json.loads(Path(os.environ['OLD_SAVES']).read_text()) if os.getenv('OLD_SAVES') else {}
pics = Path(os.environ['C2_PICS']) if os.getenv('C2_PICS') else None


def run(browser, grade, width, height):
    done, errors, outside = [], [], []
    touch = width < 700

    def ok(name, value):
        assert value, f'{grade} {width}x{height}: {name}'
        done.append(name)

    def fresh():
        c = browser.new_context(viewport=dict(width=width, height=height), has_touch=touch, is_mobile=touch,
                                reduced_motion='reduce' if touch else 'no-preference', device_scale_factor=2 if pics else 1)
        c.on('request', lambda r: outside.append(r.url[:90]) if not r.url.startswith(('file:', 'data:', 'blob:', 'about:')) else None)
        p = c.new_page()
        p.set_default_timeout(15000)
        p.on('pageerror', lambda e: errors.append(str(e)))
        p.on('console', lambda m: errors.append(m.text[:200]) if m.type == 'error' else None)
        p.goto(pages[grade].as_uri(), timeout=90000)
        return p

    p = fresh()
    ev = p.evaluate
    coins = lambda: ev('clubBank.coins')

    def press(target):
        """A finger on the phone, the keyboard on the wide screen."""
        if touch:
            target.tap()
        else:
            target.focus()
            p.keyboard.press('Enter')
    button = lambda name: p.get_by_role('button', name=name, exact=True)
    tile = lambda t: p.locator('.hTile').filter(has=p.get_by_text(t['name'], exact=True))

    def shop(kind):
        press(p.locator('.hNav').get_by_role('button', name='Shop', exact=True))
        press(p.locator('.hFilter').get_by_role('button', name=TAB[kind], exact=True))

    def shot(name, target=None):
        if pics:
            pics.mkdir(parents=True, exist_ok=True)
            (target or p).screenshot(path=str(pics/f'{grade}-{width}-{name}.png'))

    def fits():
        return ev("""() => document.documentElement.scrollWidth<=innerWidth+1 && [...document.querySelectorAll('.house button')]
          .filter(b=>b.offsetParent).every(b=>{const r=b.getBoundingClientRect();return r.height>=43.5&&r.width>=43.5})""")

    def enter():
        press(p.locator('.pHouse'))
        p.locator('.house').wait_for()

    # What a save of the version before holds must come back letter for letter.
    enter()
    ok('free starter items unchanged', ev('clubBank.own') == {'chicken': 1, 'sunflower': 1, 'grass': 4})
    ok('a new player has no new item', not any(ev('clubBank.own').get(i) for i in NEW))
    if grade in old_saves:
        o = fresh()
        o.evaluate('transfer(true)')
        o.fill('#backup', old_saves[grade])
        o.click('#commit')
        o.click('#commit')
        o.reload()
        ok('old save restored and reloaded letter for letter', o.evaluate('saveCode()') == old_saves[grade])
        o.locator('.pHouse').click()
        ok('opening the clubhouse leaves the old save alone', o.evaluate('saveCode()') == old_saves[grade])
        before = o.evaluate('JSON.stringify([clubBank.coins,clubBank.own,clubBank.put,clubBank.wear])')
        o.evaluate("""() => {const h=shelf().house;h.coins+=15000;saveClub();houseOpen('shop');houseSetSCat('room')}""")
        o.locator('.hTile').filter(has_text='Jukebox').get_by_role('button', name='Get · 15000').click()
        after = o.evaluate("""() => {const own={...clubBank.own};if(own.jukebox!==1)return 'not bought';delete own.jukebox
          return JSON.stringify([clubBank.coins,own,clubBank.put,clubBank.wear])}""")
        ok('buying a new item from an old save changes only coins and that item', before == after)
        o.context.close()

    things = {t['id']: t for t in ev('clubThings')}
    ok('all 12 in the catalogue with the exact price', {i: things[i]['price'] for i in NEW} == NEW)
    ok('79 items, no id or name twice', len(ev('clubThings')) == 79 == len(things) == len({t['name'] for t in things.values()}))
    ev("clubBank.answer({game:'kit',id:'c2-start',right:true,ms:3000})")   # a real mission stays in progress all the time
    quiet = ev('() => JSON.stringify([shelf().house.q,shelf().house.m,data()])')
    seed = lambda n: ev('n=>{shelf().house.coins=n;saveClub()}', n)

    placed = {}
    for nr, (i, price) in enumerate(NEW.items()):
        t = things[i]
        # One coin short: shown, not for sale, and the bank itself says no.
        seed(price-1)
        shop(t['kind'])
        card = tile(t)
        card.scroll_into_view_if_needed()
        ok(f'{i}: one card with its own picture', card.count() == 1 and card.locator('.hPic svg').is_visible())
        ok(f'{i}: one coin short, no buy button', card.get_by_text('1 more coins', exact=True).is_visible() and card.get_by_role('button').count() == 0)
        full = ev('() => JSON.stringify(shelf().house)')
        ok(f'{i}: one coin short, the bank refuses and takes nothing', not ev('i=>clubBank.buy(i)', i) and ev('() => JSON.stringify(shelf().house)') == full)
        # The exact price, once.
        seed(price)
        shop(t['kind'])
        ok(f'{i}: page fits, buttons large enough', fits())
        if nr in (0, 4, 8, 11):
            card.scroll_into_view_if_needed()
            shot('shop-'+t['kind']+'-'+i)
        press(card.get_by_role('button', name=f'Get · {price}', exact=True))
        ok(f'{i}: bought for exactly {price}', coins() == 0 and ev('clubBank.own')[i] == 1)
        seed(100000)
        shop(t['kind'])
        if t.get('once'):
            ok(f'{i}: owned, cannot be bought again', card.get_by_role('button', name='Get', exact=False).count() == 0)
            ev('i=>{houseBuy(i);houseBuy(i)}', i)
            ok(f'{i}: two more tries cost nothing', coins() == 100000 and ev('clubBank.own')[i] == 1)
        if t['kind'] == 'place':
            room, spot = t['room'], 6+nr % 2
            press(card.get_by_role('button', name='Place · '+ROOM[room], exact=True))
            press(p.locator(f'[data-spot="{spot}"]'))
            ok(f'{i}: placed', ev('clubBank.put').get(f'{room}:{spot}') == i and ev('i=>clubBank.left(i)', i) == 0
               and t['name'] in p.locator(f'[data-spot="{spot}"]').get_attribute('aria-label')
               and p.locator(f'[data-spot="{spot}"] svg').is_visible())
            press(p.locator(f'[data-spot="{spot}"]'))
            flat = p.locator(f'[data-spot="{spot}"]').inner_html()
            press(button('Turn'))
            ok(f'{i}: turns', p.locator(f'[data-spot="{spot}"]').inner_html() != flat)
            press(button('Turn')), press(button('Turn'))
            press(button('Move / swap'))
            press(p.locator('[data-spot="11"]'))
            ok(f'{i}: moved', ev('clubBank.put').get(room+':11') == i and f'{room}:{spot}' not in ev('clubBank.put'))
            press(p.locator('[data-spot="11"]'))
            press(button('Pick up'))
            ok(f'{i}: stored, still owned', room+':11' not in ev('clubBank.put') and ev('i=>clubBank.left(i)', i) == 1)
            press(p.locator('.hPickItem').filter(has_text=t['name']))
            press(p.locator(f'[data-spot="{spot}"]'))
            ok(f'{i}: placed again from storage', ev('clubBank.put').get(f'{room}:{spot}') == i and coins() == 100000)
            ok(f'{i}: room fits', fits())
            placed[f'{room}:{spot}'] = i
            if nr % 2:
                shot('room-'+room+'-edit')
                press(button('View'))
                shot('room-'+room, p.locator('.hRoomStage'))
        elif t['kind'] == 'wear':
            bare = ev('() => houseAvatar({},90,{}).replace(/hp\\d+/g,"")')
            press(card.get_by_role('button', name='Wear', exact=True))
            ok(f'{i}: worn in its slot', ev('clubBank.wear')[SLOT[i]] == i and card.get_by_role('button', name='Wearing').is_visible())
            ok(f'{i}: changes the player', ev('() => houseAvatar(clubBank.wear,90,{}).replace(/hp\\d+/g,"")') != bare)
            press(button('House'))
            press(p.locator('.hOutfitBtn'))
            press(tile(t).get_by_role('button', name='Take off'))
            ok(f'{i}: taken off', not ev('clubBank.wear').get(SLOT[i]) and ev('clubBank.own')[i] == 1)
            shot('wear-none', p.locator('.hOutfitStage'))
            press(tile(t).get_by_role('button', name='Wear'))
            ok(f'{i}: put on again on the outfit page', ev('clubBank.wear')[SLOT[i]] == i and coins() == 100000 and fits())
            # Alone on the player for the picture; then all pieces go on together below.
            shot('wear-'+i, p.locator('.hOutfitStage'))
            press(tile(t).get_by_role('button', name='Take off'))
        else:
            press(p.locator('.hNav').get_by_role('button', name='Garden', exact=True))
            press(button('Animals'))
            press(p.locator('[data-item="fennec-fox"]'))

            def cell(x, y):
                p.locator('.hGardenCv').scroll_into_view_if_needed()
                q = ev('([x,y])=>houseGarden.cellClientPoint(x,y)', [x, y])
                (p.touchscreen.tap if touch else p.mouse.click)(q['x'], q['y'])
            cell(4, 4)
            ok(f'{i}: stands in the garden', ev('clubBank.put').get('garden:4,4,0') == i and ev('i=>clubBank.left(i)', i) == 0)
            cell(7, 7)
            ok(f'{i}: does not stand in the pond', 'garden:7,7,0' not in ev('clubBank.put'))
            press(button('Pick up'))
            cell(4, 4)
            ok(f'{i}: picked up', 'garden:4,4,0' not in ev('clubBank.put') and ev('i=>clubBank.left(i)', i) == 1)
            press(p.locator('[data-item="fennec-fox"]'))
            cell(5, 5)
            press(button('Pet'))
            cell(5, 5)
            ok(f'{i}: answers a tap', 'Yip!' in p.locator('#hGardenNote').inner_text())
            placed['garden:5,5,0'] = i
            p.wait_for_timeout(900)
            shot('garden', p.locator('.hGardenBox'))
            # Like every animal it can be bought again. That is a second fox, at the same price.
            shop('animal')
            press(card.get_by_role('button', name='Get · 25000', exact=True))
            ok(f'{i}: a second one costs its price once', coins() == 75000 and ev('clubBank.own')[i] == 2)
    shop('wear')
    for i in SLOT:
        press(tile(things[i]).get_by_role('button', name='Wear', exact=True))
    wear = {v: k for k, v in SLOT.items()}
    ok('three new pieces worn together', ev('clubBank.wear') == wear)
    press(button('House'))
    shot('house')
    press(p.locator('.hOutfitBtn'))
    shot('outfit-all', p.locator('.hOutfitStage'))
    ok('missions, lessons and exam data untouched', ev('() => JSON.stringify([shelf().house.q,shelf().house.m,data()])') == quiet)

    ev('() => {examHome();saveClub()}')   # sets the exam defaults that a full restore opens too
    code = ev('saveCode()')
    p.reload()
    ok('the save is the same after a reload', ev('saveCode()') == code)
    ok('pieces, outfit and coins are there after a reload', ev('clubBank.put') == placed and ev('clubBank.wear') == wear and coins() == 75000)
    enter()
    for room, short in ROOM.items():
        press(p.locator('.hRoomBtn').filter(has_text=short))
        ok(room+': both pieces drawn after the reload', p.locator('.hSpot.filled svg').count() == 2)
        press(button('House'))
    p.context.close()
    q = fresh()
    q.evaluate('transfer(true)')
    q.fill('#backup', code)
    q.click('#commit')
    q.click('#commit')
    q.reload()
    ok('backup code carries the new items to another device', q.evaluate('saveCode()') == code and q.evaluate('clubBank.put') == placed)
    q.context.close()
    ok('no page error', not errors)
    ok('no request to a network', not outside)
    return dict(grade=grade, width=width, height=height, input='touch' if touch else 'keyboard, mouse in the garden',
                reduced_motion=touch, passed=len(done), checks=done)


grades = [a for a in sys.argv[1:] if a in pages] or list(pages)
sizes = [tuple(map(int, a.split('x'))) for a in sys.argv[1:] if 'x' in a] or [(360, 640), (962, 601)]
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or None, args=['--no-sandbox'])
    for grade in grades:
        for w, h in sizes:
            start = time.time()
            r = run(browser, grade, w, h)
            r.update(seconds=round(time.time()-start, 1), browser=browser.version, page=str(pages[grade].relative_to(root)),
                     page_sha256=hashlib.sha256(pages[grade].read_bytes()).hexdigest(), old_save_checked=grade in old_saves)
            if os.getenv('C2_JSON'):
                Path(os.environ['C2_JSON'], f'{grade}-{w}x{h}.json').write_text(json.dumps(r, indent=1, ensure_ascii=False))
            print(grade, w, h, r['passed'], 'checks passed', flush=True)
    browser.close()
