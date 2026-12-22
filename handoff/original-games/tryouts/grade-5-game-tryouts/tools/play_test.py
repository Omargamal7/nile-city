"""Play every game through in a real browser, with some wrong answers, and save screenshots."""
import json, sys, os, pathlib
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
URL = (ROOT / 'index.html').as_uri()
SHOTS = str(ROOT / 'shots')
errors = []

def T(page, expr):
    return page.evaluate(f'() => {expr}')

def click_next(page):
    page.locator('.next').last.click()

def shot(page, name):
    page.screenshot(path=f'{SHOTS}/{name}.png', full_page=False)

def play_egypt(page, wrong_first=True):
    page.click('#cards .play[data-g="egypt"]')
    shot(page, 'egypt-intro')
    click_next(page)
    missions = T(page, 'window.__T.EG.missions')
    rows = T(page, 'window.__T.EG.map')
    for n, m in enumerate(missions):
        # map step
        if wrong_first:
            wrong = 'E' if m['reg'] != 'E' else 'W'
            idx = next(r * 24 + c for r, row in enumerate(rows) for c, ch in enumerate(row) if ch == wrong)
            page.locator('#emap .cell').nth(idx).click()
            assert 'Hint' in page.inner_text('.fb'), 'egypt map hint missing'
            if n == 0: shot(page, 'egypt-map-hint')
        r, c = m['cell']
        page.locator('#emap .cell').nth(r * 24 + c).click()
        assert 'Pin placed' in page.inner_text('.fb'), 'egypt pin text missing'
        click_next(page)
        # mine step
        for _ in range(3):
            page.click('.mblock')
        assert 'You mined' in page.inner_text('.fb')
        click_next(page)
        # craft step
        page.locator('.opt', has_text=m['craft']['ok'][0]).first.click()
        click_next(page)
    # power: five nights
    shot(page, 'egypt-power')
    for night in range(5):
        page.locator('.ecard:not([disabled])').first.click()
        if night == 2:
            assert 'Out of fuel' in page.inner_text('.fb')
        click_next(page)
    # sort: one wrong placement first
    energy = T(page, 'window.__T.EG.energy')
    ren = {e['id']: e['ren'] for e in energy}
    first = True
    guard = 0
    while page.locator('.ecards .ecard').count():
        guard += 1
        assert guard < 15, 'sort loop stuck: ' + page.inner_text('#stage')[:300]
        b = page.locator('.ecards .ecard').first
        eid = b.get_attribute('data-id')
        b.click()
        want = '1' if ren[eid] else '0'
        if first:
            page.click(f'.bin[data-b="{"0" if want == "1" else "1"}"]')
            assert 'Hint' in page.inner_text('.fb')
            first = False
        page.click(f'.bin[data-b="{want}"]')
    shot(page, 'egypt-sort-done')
    click_next(page)
    # why
    why = T(page, 'window.__T.EG.why')
    page.locator('.opt', has_text=why['ok']).click()
    click_next(page)
    for rc in T(page, 'window.__T.EG.recall'):
        page.locator('.opt', has_text=rc['ok']).click()
        click_next(page)
    assert 'Game complete' in page.inner_text('#stage')
    shot(page, 'egypt-end')
    page.locator('.chips[data-k="rating"] .chip[data-v="yes"]').click()
    page.locator('.chips[data-k="flags"] .chip[data-v="easy"]').click()
    page.locator('.chips[data-k="helped"] .chip[data-v="hints"]').click()
    page.click('#end-done')

def play_glitch(page):
    page.click('#cards .play[data-g="glitch"]')
    shot(page, 'glitch-intro')
    click_next(page)
    facts = T(page, 'window.__T.TG.facts')
    for i, f in enumerate(facts):
        is_g = bool(f.get('bad'))
        if i == 0:  # wrong judgement first
            page.click('.jb.c')
            assert 'Hint' in page.inner_text('.fb')
            shot(page, 'glitch-hint')
        page.click('.jb.g' if is_g else '.jb.c')
        if is_g:
            if i == 2:  # wrong fix first
                wrong = [t for t in f['alt']][0]
                page.locator('.opt', has_text=wrong).click()
                assert 'Hint' in page.inner_text('.fb')
            page.locator(f'.opt[data-t="{f["fix"]}"]').click()
        click_next(page)
    # timeline: one wrong tap, then in order
    page.click('.ev[data-i="3"]')
    assert 'Hint' in page.inner_text('.fb')
    for i in range(6):
        page.click(f'.ev[data-i="{i}"]')
    shot(page, 'glitch-timeline')
    click_next(page)
    assert 'Game complete' in page.inner_text('#stage')
    page.locator('.chips[data-k="rating"] .chip[data-v="maybe"]').click()
    page.click('#end-done')

def play_kit(page):
    page.click('#cards .play[data-g="kit"]')
    page.click('.sport[data-s="foot"]')
    shot(page, 'kit-intro')
    click_next(page)
    cards = T(page, 'window.__T.KIT.cards')
    for i, c in enumerate(cards):
        if i == 0:
            wrong = 0 if c['t'] != 0 else 1
            page.click(f'.tile[data-k="{wrong}"]')
            assert 'Hint' in page.inner_text('.fb')
        page.click(f'.tile[data-k="{c["t"]}"]')
        page.click(f'.shirtb[data-v="{c["kase"]}"]')
        if i == 4:
            shot(page, 'kit-sign')
            wrong = [s for s in ('الفتحة', 'الياء', 'الكسرة', 'الألف') if s != c['sign']][0]
            page.click(f'.shirtb[data-v="{wrong}"]')
            assert 'Hint' in page.inner_text('.fb')
        page.click(f'.shirtb[data-v="{c["sign"]}"]')
        if i == 0: shot(page, 'kit-card-done')
        click_next(page)
    for r in T(page, 'window.__T.KIT.ref'):
        page.locator('.opt', has_text=r['ok']).click()
        click_next(page)
    assert 'Game complete' in page.inner_text('#stage')
    page.click('#end-done')

def play_mine(page):
    page.click('#cards .play[data-g="mine"]')
    shot(page, 'mine-intro')
    click_next(page)
    levels = T(page, 'window.__T.MINE.levels')
    for li, L in enumerate(levels):
        for ji, j in enumerate(L['jobs']):
            if li == 1 and ji == 0:  # two wrong taps then the glowing block
                traps = list(j['traps'].keys())
                page.click(f'.blk[data-k="{traps[0]}"]')
                assert 'Not this block' in page.inner_text('.fb')
                page.click(f'.blk[data-k="{traps[1]}"]')
                assert page.locator('.blk.glow').count() >= 1
                shot(page, 'mine-glow')
            page.click(f'.blk[data-k="{j["ok"][0]}"]')
            assert 'وعلامة' in page.inner_text('.fb'), 'irab line missing'
            if li == 0 and ji == 1: shot(page, 'mine-job')
            click_next(page)
    assert 'Game complete' in page.inner_text('#stage')
    page.click('#end-done')

def main(width, height, tag):
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path=os.environ.get('CHROME') or None, args=['--no-sandbox'])
        ctx = b.new_context(viewport={'width': width, 'height': height}, device_scale_factor=1)
        ctx.add_init_script('window.__TEST__ = true;')
        page = ctx.new_page()
        page.set_default_timeout(4000)
        page.on('pageerror', lambda e: errors.append(f'pageerror: {e}'))
        page.on('console', lambda m: errors.append(f'console {m.type}: {m.text}') if m.type == 'error' and 'fonts.g' not in m.text and 'ERR_' not in m.text else None)
        page.route('**/*', lambda r: r.abort() if 'fonts.g' in r.request.url else r.continue_())
        page.goto(URL, wait_until='domcontentloaded')
        page.wait_for_selector('#cards .play')
        shot(page, f'{tag}-home')
        for fn in (play_egypt, play_glitch, play_kit, play_mine):
            try:
                fn(page); print('OK', fn.__name__, flush=True)
            except Exception as e:
                print('FAIL', fn.__name__, repr(e)[:400], flush=True); shot(page, 'fail-' + fn.__name__)
                print('STAGE TEXT:', page.inner_text('#stage')[:600] if page.locator('#stage').count() else '', flush=True)
                print('ERRORS so far:', errors, flush=True)
                raise
        shot(page, f'{tag}-home-after')
        page.click('#go-picks')
        page.click('.pbtn[data-g="egypt"]')
        page.click('.pbtn[data-g="kit"]')
        note = page.inner_text('#pick-note')
        assert 'Egypt Craft' in note and 'Kit Room' in note, note
        page.click('#p-back')
        page.click('#go-parent')
        txt = page.input_value('#r-text')
        shot(page, f'{tag}-parent')
        # reload keeps everything
        page.reload(wait_until='domcontentloaded')
        page.wait_for_selector('#parent.on')
        s = T(page, 'window.__T.S')
        assert all(s['games'][g]['done'] for g in ('egypt', 'glitch', 'kit', 'mine')), 'games not saved'
        assert s['picks']['social'] == 'egypt' and s['picks']['arabic'] == 'kit'
        print(txt)
        b.close()

if __name__ == '__main__':
    import os
    os.makedirs(SHOTS, exist_ok=True)
    main(390, 844, 'phone')
    print('\nERRORS:', errors if errors else 'none')
