"""Comprehensive mock-API browser tests for Nile City cloud accounts (frontend only).

Uses synthetic accounts and synthetic credentials ONLY. Never touches production APIs.
Tests both full build (midterm/build/index.html) and small build (midterm/build/Nile-City-Two-Lessons.html)
plus service worker API exclusion and responsive phone/tablet layouts.

Usage:
  python3 midterm/qa/accounttest.py
"""
import hashlib, json, os, re, secrets, sys, threading, time
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import parse_qs, urlparse
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent.parent
BUILD = ROOT / 'midterm' / 'build'
SITE = ROOT / 'midterm' / 'site'
CANONICAL = 'https://nilecity.pages.dev'
API_G5 = 'https://g5a.pages.dev/api/family/nile/'
API_G6 = 'https://g6f.pages.dev/api/family/nile/'

failures = []
def check(name, cond, detail=''):
    if cond:
        print('ok  ', name, flush=True)
    else:
        failures.append(f'{name}: {detail}')
        print('BAD ', name, detail, flush=True)

def pbkdf2_hex(pw, salt_hex, iters=600000):
    return hashlib.pbkdf2_hmac('sha256', pw.encode('utf-8'), bytes.fromhex(salt_hex), iters, dklen=32).hex()

def valid_event(ev):
    if not isinstance(ev, dict):
        return False
    if not re.fullmatch(r'[A-Za-z0-9_-]{8,96}', str(ev.get('id', ''))):
        return False
    if ev.get('kind') not in ('lesson', 'game', 'clubhouse'):
        return False
    if not re.fullmatch(r'[a-z0-9][a-z0-9_-]{0,47}', str(ev.get('action', ''))):
        return False
    if not re.fullmatch(r'[A-Za-z0-9._:/-]{1,120}', str(ev.get('code', ''))):
        return False
    label = ev.get('label')
    if not isinstance(label, str) or not (1 <= len(label.strip()) <= 120):
        return False
    if 'correct' in ev or 'total' in ev:
        c, t = ev.get('correct'), ev.get('total')
        if not (type(c) is int and type(t) is int and 0 <= c <= t <= 10000):
            return False
    return True

class MockBackend:
    """In-memory Study Hub Nile API mock strictly mirroring the specified contract."""
    def __init__(self):
        self.profiles = {}   # (grade, canonical_name) -> dict
        self.by_id = {}      # id -> profile
        self.salts = {}      # (grade, canonical_name) -> 32-hex
        self.sessions = {}   # token -> {profile_id, grade, expires}
        self.saves = {}      # (grade, profile_id) -> {revision, data, updatedAt, mutations:{mid:{body_hash,resp}}}
        self.events = []     # list of (grade, profile_id, ev)
        self.requests = []   # audit log of {method, url, headers, body}
        self.force_save_error = None  # None | ('status', code, payload) | ('commit_then_abort', )
        self.hold_next_save = False
        self.held_saves = []  # list of callable fulfill functions
        self.save_attempts = 0
        self.seed_child(5, 'child-5', 'synth-g5', 'Synth G5', 'pass-g5-test')
        self.seed_child(6, 'child-6', 'synth-g6', 'Synth G6', 'pass-g6-test')

    def release_held(self):
        fns = list(self.held_saves)
        self.held_saves.clear()
        for fn in fns:
            fn()

    def salt_for(self, grade, name):
        k = (grade, name.strip().lower())
        if k not in self.salts:
            self.salts[k] = hashlib.sha256(f'mock-salt:{grade}:{k[1]}'.encode()).hexdigest()[:32]
        return self.salts[k]

    def seed_child(self, grade, pid, username, display, password):
        salt = self.salt_for(grade, username)
        cred = pbkdf2_hex(password, salt)
        p = {'id': pid, 'grade': grade, 'username': username.lower(), 'name': display, 'role': 'child', 'cred': cred}
        self.profiles[(grade, username.lower())] = p
        self.by_id[pid] = p

    def public(self, p):
        return {'id': p['id'], 'grade': p['grade'], 'name': p['name'], 'role': p['role']}

    def make_token(self, p, ttl=3600):
        tok = secrets.token_hex(32)
        exp = int(time.time()) + ttl
        self.sessions[tok] = {'profile_id': p['id'], 'grade': p['grade'], 'expires': exp}
        return tok, exp

    def auth(self, headers, grade):
        ah = headers.get('authorization', '')
        if not ah.startswith('Bearer '):
            return None
        tok = ah[7:]
        s = self.sessions.get(tok)
        if not s or s['grade'] != grade or s['expires'] <= time.time():
            return None
        return self.by_id.get(s['profile_id'])

    def handle(self, route):
        req = route.request
        url = req.url
        parsed = urlparse(url)
        grade = 5 if url.startswith(API_G5) else 6 if url.startswith(API_G6) else 0
        sub = url[len(API_G5 if grade == 5 else API_G6):].split('?', 1)[0].strip('/')
        qs = parse_qs(parsed.query)
        headers = {k.lower(): v for k, v in req.headers.items()}
        body_raw = req.post_data or ''
        body = json.loads(body_raw) if body_raw else None
        self.requests.append({'method': req.method, 'url': url, 'grade': grade, 'sub': sub, 'headers': headers, 'body': body, 'body_len': len(body_raw.encode('utf-8'))})

        def reply(data, status=200, extra=None):
            h = {
                'Access-Control-Allow-Origin': CANONICAL,
                'Access-Control-Allow-Headers': 'Authorization, Content-Type, Accept',
                'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
                'Access-Control-Expose-Headers': 'Retry-After',
                'Cache-Control': 'private, no-store',
                'Content-Type': 'application/json; charset=utf-8',
            }
            if extra:
                h.update(extra)
            route.fulfill(status=status, headers=h, body=json.dumps(data))

        if req.method == 'OPTIONS':
            return reply({}, 204)

        if headers.get('origin') and headers.get('origin') != CANONICAL:
            return reply({'error': 'Forbidden origin'}, 403)

        if req.method == 'GET' and sub == 'challenge':
            name = (qs.get('name') or [''])[0]
            return reply({'salt': self.salt_for(grade, name), 'iterations': 600000, 'version': 1})

        if req.method == 'POST' and sub == 'login':
            name = str((body or {}).get('name', '')).strip().lower()
            cred = (body or {}).get('credential', '')
            p = self.profiles.get((grade, name))
            if not p or not re.fullmatch(r'[a-f0-9]{64}', str(cred)) or p['cred'] != cred:
                return reply({'error': 'Name or password is incorrect.'}, 401)
            tok, exp = self.make_token(p)
            return reply({'profile': self.public(p), 'token': tok, 'expires': exp})

        if req.method == 'POST' and sub == 'register':
            raw = str((body or {}).get('name', '')).strip()
            name = raw.lower()
            cred = (body or {}).get('credential', '')
            if not re.fullmatch(r'[a-f0-9]{64}', str(cred)):
                return reply({'error': 'Invalid credential.'}, 400)
            if (grade, name) in self.profiles:
                return reply({'error': 'Name already taken.'}, 409)
            pid = secrets.token_hex(16)
            p = {'id': pid, 'grade': grade, 'username': name, 'name': raw, 'role': 'friend', 'cred': cred}
            self.profiles[(grade, name)] = p
            self.by_id[pid] = p
            tok, exp = self.make_token(p)
            return reply({'profile': self.public(p), 'token': tok, 'expires': exp})

        p = self.auth(headers, grade)
        if not p:
            return reply({'error': 'Sign in expired.'}, 401)

        if req.method == 'GET' and sub == 'me':
            s = self.sessions[headers['authorization'][7:]]
            return reply({'profile': self.public(p), 'expires': s['expires']})

        if req.method == 'POST' and sub == 'logout':
            self.sessions.pop(headers['authorization'][7:], None)
            return reply({'ok': True})

        if req.method == 'GET' and sub == 'save':
            if (qs.get('profile') or [''])[0] != p['id']:
                return reply({'error': 'Profile mismatch.'}, 409)
            rec = self.saves.get((grade, p['id']))
            if not rec:
                return reply({'revision': 0, 'data': None, 'updatedAt': None})
            return reply({'revision': rec['revision'], 'data': rec['data'], 'updatedAt': rec['updatedAt']})

        if req.method == 'POST' and sub == 'save':
            self.save_attempts += 1
            def finalize_save():
                fault = self.force_save_error
                if fault and fault[0] == 'status':
                    self.force_save_error = None
                    extra = {'Retry-After': '15'} if fault[1] == 429 else None
                    return reply(fault[2], fault[1], extra)
                if not body or body.get('profile') != p['id']:
                    return reply({'error': 'Profile mismatch.'}, 400)
                mid = body.get('mutationId', '')
                if not re.fullmatch(r'[A-Za-z0-9_-]{8,96}', str(mid)):
                    return reply({'error': 'Invalid mutationId.'}, 400)
                data = body.get('data')
                data_bytes = len(json.dumps(data).encode('utf-8'))
                body_bytes = len(body_raw.encode('utf-8'))
                if data_bytes > 512 * 1024 or body_bytes > 516 * 1024:
                    return reply({'error': 'Save too large.'}, 413)
                rec = self.saves.setdefault((grade, p['id']), {'revision': 0, 'data': None, 'updatedAt': None, 'mutations': {}})
                if mid in rec['mutations']:
                    return reply(rec['mutations'][mid])
                if body.get('baseRevision') != rec['revision']:
                    return reply({'error': 'Conflict', 'revision': rec['revision'], 'updatedAt': rec['updatedAt']}, 409)
                rec['revision'] += 1
                rec['data'] = data
                rec['updatedAt'] = int(time.time())
                resp = {'ok': True, 'revision': rec['revision'], 'updatedAt': rec['updatedAt']}
                rec['mutations'][mid] = resp
                if fault and fault[0] == 'commit_then_abort':
                    self.force_save_error = None
                    return route.abort('connectionreset')
                return reply(resp)
            if self.hold_next_save:
                self.hold_next_save = False
                self.held_saves.append(finalize_save)
                return
            return finalize_save()

        if req.method == 'POST' and sub == 'events':
            if not body or body.get('profile') != p['id'] or not isinstance(body.get('events'), list) or len(body['events']) > 20:
                return reply({'error': 'Invalid events batch.'}, 400)
            if not all(valid_event(e) for e in body['events']):
                return reply({'error': 'Invalid event item.'}, 400)
            tracked = p['role'] == 'child'
            if tracked:
                for e in body['events']:
                    self.events.append((grade, p['id'], e))
            return reply({'ok': True, 'accepted': len(body['events']), 'tracked': tracked})

        return reply({'error': 'Not found.'}, 404)

def wait_for(page, expr, timeout=15000):
    end = time.monotonic() + timeout / 1000
    while time.monotonic() < end:
        if page.evaluate(expr):
            return
        page.wait_for_timeout(100)
    diag = page.evaluate("() => ({ acct: NileAccount?.getState?.(), live: document.querySelector('#naLive')?.textContent, errs: [...document.querySelectorAll('.na-field-err')].map(e=>e.textContent).filter(Boolean) })")
    raise AssertionError(f'Timed out waiting for: {expr} | diag={diag}')

def route_app(context, backend, html_bytes, extra_leaks):
    def handler(route):
        u = route.request.url
        if u.startswith(API_G5) or u.startswith(API_G6):
            if getattr(backend, 'offline', False):
                return route.abort('internetdisconnected')
            return backend.handle(route)
        if u == CANONICAL + '/' or u == CANONICAL + '/index.html':
            return route.fulfill(status=200, content_type='text/html; charset=utf-8', body=html_bytes)
        if u.startswith(CANONICAL + '/'):
            # Don't register SW inside unit mock-API contexts (real SW tested in webtest.py).
            return route.abort()
        if u.startswith('https://omargamal7.github.io/'):
            return route.fulfill(status=200, content_type='text/html; charset=utf-8', body=html_bytes)
        if u.startswith('http://') or u.startswith('https://'):
            extra_leaks.append(u)
            return route.abort()
        return route.continue_()
    context.route('**/*', handler)

def ui_auth(page, mode, grade, username, password):
    page.locator('#naStatusBtn').click()
    page.locator('#nileAcctDialog').wait_for(state='visible')
    page.locator(f'label[for="naGrade{grade}"]').click()
    if mode == 'register':
        page.locator('.na-tabs').get_by_role('button', name='Create account', exact=True).click()
    else:
        page.locator('.na-tabs').get_by_role('button', name='Log in', exact=True).click()
    page.fill('#naUsername', username)
    page.fill('#naPassword', password)
    if mode == 'register':
        page.fill('#naConfirm', password)
    page.locator('#nileAcctDialog button[type="submit"]').click()

def main():
    assert (SITE / 'index.html').exists(), 'Run python3 midterm/web_build.py first'
    assert (BUILD / 'Nile-City-Two-Lessons.html').exists(), 'Run python3 build.py first'
    # Use the actual website build (13.6 MB, already has connect-src CSP & sw.js).
    full_html_web = (SITE / 'index.html').read_text(encoding='utf-8').encode('utf-8')
    # Small build: keep exact JS/HTML/CSS/validators, replace huge base64 MP3 blobs with empty strings for fast CDP routing.
    lite_raw = (BUILD / 'Nile-City-Two-Lessons.html').read_text(encoding='utf-8')
    lite_raw = re.sub(r'"audio":"[A-Za-z0-9+/=]{1000,}"', '"audio":""', lite_raw)
    lite_html_web = lite_raw.replace(
        "media-src data:;",
        "connect-src 'self' https://g5a.pages.dev https://g6f.pages.dev; media-src 'self' data:;",
        1
    ).encode('utf-8')
    print(f'loaded fixtures: site={len(full_html_web)}B, lite={len(lite_html_web)}B', flush=True)

    backend = MockBackend()
    leaks = []
    errors = []

    with sync_playwright() as pw:
        browser = pw.chromium.launch(
            executable_path=os.getenv('CHROMIUM') or None,
            args=['--no-sandbox', '--disable-features=IsolateSandboxedIframes']
        )

        # 1. Non-canonical origin (GitHub Pages + file://) remains guest/local, zero network.
        ctx_gh = browser.new_context(viewport={'width': 390, 'height': 844}, has_touch=True)
        route_app(ctx_gh, backend, full_html_web, leaks)
        p_gh = ctx_gh.new_page()
        p_gh.on('pageerror', lambda e: errors.append('gh:' + str(e)))
        p_gh.goto('https://omargamal7.github.io/nile-city/', wait_until='domcontentloaded')
        check('non-canonical GitHub Pages disables auth', p_gh.evaluate('!NileAccount.getState().authAllowed'))
        check('zero API requests on GitHub Pages', len(backend.requests) == 0, backend.requests)
        p_gh.locator('.user').click()
        check('guest Player 1/2 still first two dialog .choice buttons', p_gh.locator('dialog .choice').count() == 2)
        p_gh.locator('dialog .choice').nth(1).click()
        check('guest switches to Player 2', p_gh.evaluate('player === 1'))
        p_gh.evaluate("clubBank.answer({game:'kit',id:'gh1',right:true,ms:3000})")
        check('guest writes legacy nileClub.extra.1 key', p_gh.evaluate("!!localStorage.getItem('nileClub.extra.1')"))
        ctx_gh.close()

        # file:// check
        ctx_file = browser.new_context(viewport={'width': 390, 'height': 844})
        p_file = ctx_file.new_page()
        p_file.goto((BUILD / 'index.html').resolve().as_uri(), wait_until='domcontentloaded')
        check('file:// origin disables auth', p_file.evaluate('!NileAccount.getState().authAllowed'))
        ctx_file.close()

        # 2. Canonical origin: Guest zero-network + PBKDF2 exact derivation + no raw password leak.
        ctx = browser.new_context(viewport={'width': 390, 'height': 844}, has_touch=True)
        route_app(ctx, backend, full_html_web, leaks)
        page = ctx.new_page()
        page.on('pageerror', lambda e: errors.append('p1:' + str(e)))
        page.goto(CANONICAL + '/', wait_until='domcontentloaded')
        page.wait_for_timeout(300)
        check('guest on canonical makes zero API calls on load', len(backend.requests) == 0, backend.requests)

        # Seed guest legacy slots 0 and 1 (must stay untouched by accounts!).
        page.evaluate("""() => {
            player = 0;
            clubBank.answer({game:'kit', id:'guest0-q1', right:true, ms:3000});
            game = 0; g = games[0]; id = 0; complete = false; record(0);
            player = 1;
            clubBank.answer({game:'kit', id:'guest1-q1', right:true, ms:3000});
            game = 0; g = games[0]; id = 0; complete = false; record(0);
            player = 0; game = -1;
        }""")
        guest_before = page.evaluate("""() => ({
            v0: localStorage.getItem('nileClub.v1.0'),
            e0: localStorage.getItem('nileClub.extra.0'),
            v1: localStorage.getItem('nileClub.v1.1'),
            e1: localStorage.getItem('nileClub.extra.1'),
        })""")
        check('guest slots populated', all(guest_before.values()), guest_before)

        # Verify exact PBKDF2-SHA256 600,000-iteration derivation against Python (including Unicode!).
        unicode_pw = 'pässword-🌟-2'
        expected_salt = backend.salt_for(5, 'uni_test')
        expected_cred = pbkdf2_hex(unicode_pw, expected_salt)
        got_cred = page.evaluate("([pw, name]) => NileAccount.deriveCredential(pw, name, 5)", [unicode_pw, 'uni_test'])
        check('PBKDF2-SHA256 600k matches Begoodboy byte-for-byte (UTF-8)', got_cred == expected_cred, (got_cred, expected_cred))

        # 3. Grade 6 UI copy does not imply Grade 6 curriculum exists.
        page.locator('#naStatusBtn').click()
        page.locator('label[for="naGrade6"]').click()
        note_g6 = page.locator('#naGradeNote').inner_text()
        check('Grade 6 note clarifies Grade 5 pack', 'Grade 5 learning pack' in note_g6 and 'not included' in note_g6, note_g6)
        page.locator('#nileAcctDialog .na-close').click()

        # 4. Login Grade 5 family child (synth-g5), check credentials:'omit' / token only in sessionStorage / no guest auto-upload.
        backend.requests.clear()
        ui_auth(page, 'login', 5, 'synth-g5', 'pass-g5-test')
        wait_for(page, "NileAccount.isSignedIn() && NileAccount.getProfile()?.id === 'child-5' && !NileAccount.getState().dirty")
        page.locator('#nileAcctDialog .na-close').click()

        login_req = next(r for r in backend.requests if r['sub'] == 'login')
        check('raw password never sent in login body', 'pass-g5-test' not in json.dumps(login_req['body']))
        check('login hits Grade 5 API base', login_req['url'].startswith(API_G5), login_req['url'])
        tok_check = page.evaluate("""() => ({
            inSession: !!sessionStorage.getItem('nileAccount.v1.session'),
            inLocal: Object.keys(localStorage).some(k => localStorage.getItem(k).includes(JSON.parse(sessionStorage.getItem('nileAccount.v1.session')).token)),
            rawPwInLocal: Object.keys(localStorage).some(k => localStorage.getItem(k).includes('pass-g5-test')),
            cacheScoped: !!localStorage.getItem('nileAccount.v1.cache.g5.child-5'),
            coins: clubBank.coins,
        })""")
        check('token strictly in sessionStorage only, not localStorage', tok_check['inSession'] and not tok_check['inLocal'] and not tok_check['rawPwInLocal'], tok_check)
        check('per-profile g5 cache created & guest not auto-uploaded', tok_check['cacheScoped'] and tok_check['coins'] == 0, tok_check)
        check('no POST save auto-uploaded guest data on login', not any(r['method'] == 'POST' and r['sub'] == 'save' for r in backend.requests))
        check('guest legacy keys completely untouched after login', page.evaluate("""() => ({
            v0: localStorage.getItem('nileClub.v1.0'),
            e0: localStorage.getItem('nileClub.extra.0'),
            v1: localStorage.getItem('nileClub.v1.1'),
            e1: localStorage.getItem('nileClub.extra.1'),
        })""") == guest_before)

        # 5. Mutate whole envelope (core + all + house + all.packs) and emit family telemetry.
        backend.events.clear()
        page.evaluate("""() => {
            shelf().packs = { sample: { pilots: { sc01: { finished: today(), run: {}, school: {} } } } };
            clubBank.answer({game:'kit', id:'a-q1', right:true, ms:3000});
            clubBank.answer({game:'kit', id:'a-q2', right:true, ms:3000});
            clubBank.set('garden:4,4', 'chicken');
            game = 0; g = games[0]; id = 0; complete = false; record(0);
            // Emit coarse telemetry hooks directly via real game/lesson/clubhouse paths:
            NileAccount.recordEvent({id:'ev-lesson-001', kind:'lesson', action:'completed', code:'lesson:ar01', label:'Test Lesson'});
            NileAccount.recordEvent({id:'ev-lesson-001', kind:'lesson', action:'completed', code:'lesson:ar01', label:'Duplicate Ignored'});
            NileAccount.recordEvent({id:'ev-game-0001', kind:'game', action:'round_complete', code:'game:kit', label:'Kit Room', correct:4, total:5});
            NileAccount.recordEvent({id:'ev-club-0001', kind:'clubhouse', action:'item_bought', code:'item:grass', label:'Grass block'});
        }""")
        page.evaluate('NileAccount.syncNow()')
        wait_for(page, "NileAccount.getState().state === 'synced' && NileAccount.getState().revision === 1")
        saved_g5 = backend.saves[(5, 'child-5')]
        check('whole envelope saved with core, all, house, all.packs once', saved_g5['data']['version'] == 1
              and saved_g5['data']['core']['log']
              and saved_g5['data']['all']['house']['coins'] == 10
              and saved_g5['data']['all']['house']['put'].get('garden:4,4') == 'chicken'
              and 'sample' in saved_g5['data']['all']['packs'], saved_g5['data'])
        check('family telemetry sent & deduplicated', len(backend.events) == 3 and [e[2]['id'] for e in backend.events] == ['ev-lesson-001', 'ev-game-0001', 'ev-club-0001'], backend.events)

        # Verify Authorization header on protected endpoints.
        save_req = next(r for r in reversed(backend.requests) if r['method'] == 'POST' and r['sub'] == 'save')
        check('Authorization Bearer header on POST save', save_req['headers'].get('authorization', '').startswith('Bearer '))

        # 6. Duplicate mutationId retry + concurrent mutation during in-flight save.
        backend.force_save_error = ('commit_then_abort',)
        page.evaluate("clubBank.answer({game:'kit', id:'a-retry1', right:true, ms:3000})")
        page.evaluate("NileAccount.syncNow()")
        page.wait_for_timeout(400)
        mid1_reqs = [r for r in backend.requests if r['method'] == 'POST' and r['sub'] == 'save' and r['body']['baseRevision'] == 1]
        assert mid1_reqs, 'expected first attempt for rev 1'
        first_mid = mid1_reqs[0]['body']['mutationId']
        # Retry should reuse exact same mutationId and get idempotent ack!
        page.evaluate("NileAccount.syncNow()")
        wait_for(page, "NileAccount.getState().state === 'synced' && NileAccount.getState().revision === 2")
        retry_reqs = [r for r in backend.requests if r['method'] == 'POST' and r['sub'] == 'save' and r['body']['baseRevision'] == 1]
        check('interrupted retry reuses identical mutationId with zero double coins', len(retry_reqs) >= 2 and all(r['body']['mutationId'] == first_mid for r in retry_reqs) and backend.saves[(5, 'child-5')]['data']['all']['house']['coins'] == 15)

        # Concurrent edit while POST save is in-flight.
        backend.hold_next_save = True
        page.evaluate("clubBank.answer({game:'kit', id:'a-conc1', right:true, ms:3000})")
        page.evaluate("NileAccount.syncNow(); void 0")
        page.wait_for_timeout(200)
        assert backend.held_saves, 'expected held in-flight save'
        # Edit while in-flight (+5 more coins -> 25 total)
        page.evaluate("clubBank.answer({game:'kit', id:'a-conc2', right:true, ms:3000})")
        backend.release_held()
        wait_for(page, "NileAccount.getState().state === 'synced' && NileAccount.getState().revision === 4", timeout=15000)
        check('concurrent edit during ack persists without losing mutation', backend.saves[(5, 'child-5')]['data']['all']['house']['coins'] == 25, backend.saves[(5, 'child-5')]['data']['all']['house']['coins'])

        # 7. Stale response after account switch + Grade 6 Friend account (no telemetry!) + zero leakage.
        backend.hold_next_save = True
        page.evaluate("clubBank.answer({game:'kit', id:'a-stale', right:true, ms:3000})")
        page.evaluate("NileAccount.syncNow(); void 0")
        page.wait_for_timeout(200)
        assert backend.held_saves, 'expected held stale save'
        # Open framed game before switching to confirm clearRoom teardown!
        page.evaluate("houseGo('spot-the-foul')")
        check('framed game open before switch', page.locator('iframe').count() == 1)
        # Open Account panel and sign out while Account A's save is still delayed in-flight!
        page.evaluate("NileAccount.openDialog()")
        page.get_by_role('button', name='Sign out', exact=True).click()
        page.get_by_role('button', name='Sign out to Guest', exact=True).click()
        wait_for(page, "!NileAccount.isSignedIn()")
        check('framed game destroyed on switch', page.locator('iframe').count() == 0)
        # Register & sign into Grade 6 friend (sam-friend) while Account A save is still delayed.
        ui_auth(page, 'register', 6, 'sam-friend', 'friend-pw-99')
        wait_for(page, "NileAccount.isSignedIn() && NileAccount.getProfile()?.grade === 6 && NileAccount.getProfile()?.role === 'friend'")
        page.locator('#nileAcctDialog .na-close').click()
        # Now release Account A's stale ack!
        backend.release_held()
        page.wait_for_timeout(300)
        check('no cross-account leakage from stale save ack', page.evaluate("NileAccount.getProfile().grade === 6 && clubBank.coins === 0 && !shelf().packs?.sample"))
        # Friend saves cloud progress, emits ZERO events.
        ev_count_before = len(backend.events)
        ev_reqs_before = len([r for r in backend.requests if r['sub'] == 'events' and r['grade'] == 6])
        page.evaluate("""() => {
            clubBank.answer({game:'kit', id:'f-q1', right:true, ms:3000});
            NileAccount.recordEvent({kind:'lesson', action:'completed', code:'lesson:ar01', label:'Should not send'});
        }""")
        page.evaluate('NileAccount.syncNow()')
        wait_for(page, "NileAccount.getState().state === 'synced' && NileAccount.getState().revision === 1")
        ev_reqs_after = len([r for r in backend.requests if r['sub'] == 'events' and r['grade'] == 6])
        check('friend cloud save works on g6 API', any(v['data']['all']['house']['coins'] == 5 for (g, _), v in backend.saves.items() if g == 6))
        check('friend sends ZERO dashboard telemetry events', ev_reqs_after == ev_reqs_before and len(backend.events) == ev_count_before)

        # 8. Cross-device reload (fresh context logs into Account A and pulls rev 5 = 30 coins since a-stale committed on server before switch!).
        ctx2 = browser.new_context(viewport={'width': 1024, 'height': 716}, has_touch=True)
        route_app(ctx2, backend, full_html_web, leaks)
        p2 = ctx2.new_page()
        p2.goto(CANONICAL + '/', wait_until='domcontentloaded')
        ui_auth(p2, 'login', 5, 'synth-g5', 'pass-g5-test')
        wait_for(p2, "NileAccount.isSignedIn() && NileAccount.getProfile()?.id === 'child-5' && NileAccount.getState().state === 'synced'")
        p2.locator('#nileAcctDialog .na-close').click()
        check('cross-device pulls exact coins, core, house, and packs', p2.evaluate("clubBank.coins === 30 && !!data().log.length && clubBank.put['garden:4,4'] === 'chicken' && !!shelf().packs?.sample"))

        # 9. CAS 409 conflict preserves both without coin double!
        # Device 1 (edit offline -> local coins 35)
        backend.offline = True
        p2.add_init_script("Object.defineProperty(navigator, 'onLine', { get: () => false, configurable: true });")
        p2.evaluate("Object.defineProperty(navigator, 'onLine', { get: () => false, configurable: true }); window.dispatchEvent(new Event('offline'))")
        p2.evaluate("clubBank.answer({game:'kit', id:'dev2-off', right:true, ms:3000})")
        check('offline mutation saved locally', p2.evaluate("NileAccount.getState().state === 'offline' && clubBank.coins === 35"))
        # Offline reload with valid prior session resumes exact cached profile!
        p2.reload(wait_until='domcontentloaded')
        check('offline reload with valid session resumes exact profile', p2.evaluate("NileAccount.isSignedIn() && NileAccount.getProfile().id === 'child-5' && clubBank.coins === 35"))

        # Simulate another device updating cloud to rev+1 with coins=50
        rec = backend.saves[(5, 'child-5')]
        rec['revision'] += 1
        rec['data'] = json.loads(json.dumps(rec['data']))
        rec['data']['all']['house']['coins'] = 50
        rec['updatedAt'] = int(time.time())

        backend.offline = False
        p2.evaluate("Object.defineProperty(navigator, 'onLine', { get: () => true, configurable: true }); window.dispatchEvent(new Event('online'))")
        p2.evaluate("NileAccount.syncNow()")
        wait_for(p2, "NileAccount.getState().state === 'conflict'")
        check('CAS 409 preserves local 35 and cloud 50 (no coin double)', p2.evaluate('clubBank.coins === 35') and backend.saves[(5, 'child-5')]['data']['all']['house']['coins'] == 50)
        p2.locator('#naStatusBtn').click()
        p2.get_by_role('button', name='2. Keep cloud progress').wait_for(state='visible')
        p2.get_by_role('button', name='2. Keep cloud progress').click()
        p2.get_by_role('button', name='Yes, keep cloud').click()
        wait_for(p2, "clubBank.coins === 50 && NileAccount.getState().state === 'synced'")
        p2.locator('#nileAcctDialog .na-close').click()
        check('conflict Keep cloud preserves safety copy of local 35', p2.evaluate("JSON.parse(localStorage.getItem('nileAccount.v1.cache.g5.child-5')).backupSafety.envelope.all.house.coins === 35"))

        # 10. 413, 429, 401 handling (no endless retry loops!).
        backend.force_save_error = ('status', 413, {'error': 'Too large'})
        p2.evaluate("clubBank.answer({game:'kit', id:'err-413', right:true, ms:3000}); NileAccount.syncNow()")
        wait_for(p2, "NileAccount.getState().state === 'too-large'")
        attempts_413 = backend.save_attempts
        p2.wait_for_timeout(1200)
        check('413 retains data and stops auto-retry loop', p2.evaluate('clubBank.coins === 55') and backend.save_attempts == attempts_413)

        backend.force_save_error = ('status', 429, {'error': 'Slow down'})
        p2.evaluate("NileAccount.syncNow()")
        wait_for(p2, "NileAccount.getState().state === 'throttled'")
        attempts_429 = backend.save_attempts
        p2.wait_for_timeout(1200)
        check('429 retains data and backs off without hammering', p2.evaluate('clubBank.coins === 55') and backend.save_attempts == attempts_429)

        # Force 401 expiry (wipe session server-side, clear throttleWait by reopening fresh session test on p3)
        for tok in list(backend.sessions):
            if backend.sessions[tok]['profile_id'] == 'child-5':
                del backend.sessions[tok]
        p2.evaluate("NileAccount.syncNow()")
        # Wait: throttleUntil blocks syncNow for 15s, so test 401 directly via fresh ctx!
        ctx3 = browser.new_context(viewport={'width': 390, 'height': 844}, has_touch=True)
        route_app(ctx3, backend, full_html_web, leaks)
        p3 = ctx3.new_page()
        p3.goto(CANONICAL + '/', wait_until='domcontentloaded')
        ui_auth(p3, 'login', 5, 'synth-g5', 'pass-g5-test')
        wait_for(p3, "NileAccount.isSignedIn() && NileAccount.getState().state === 'synced'")
        p3.locator('#nileAcctDialog .na-close').click()
        p3.evaluate("clubBank.answer({game:'kit', id:'err-401', right:true, ms:3000})")
        for tok in list(backend.sessions):
            if backend.sessions[tok]['profile_id'] == 'child-5':
                del backend.sessions[tok]
        p3.evaluate("NileAccount.syncNow()")
        wait_for(p3, "NileAccount.getState().state === 'expired'")
        check('401 clears sessionStorage token and keeps unsent local data', p3.evaluate("!sessionStorage.getItem('nileAccount.v1.session') && clubBank.coins === 55"))
        # Reload while expired opens in Guest mode — NEVER exposes cached profile!
        p3.reload(wait_until='domcontentloaded')
        check('expired reload opens Guest without exposing cache', p3.evaluate("!NileAccount.isSignedIn() && clubBank.coins === 0"))
        ctx3.close()

        # 11. NC3 account backup association & reject cross-account import.
        code_g5 = page.evaluate("NileAccount.buildAccountBackupCode()")
        check('NC3 backup associated with g6 friend and contains no token/password', code_g5.startswith('NC3-g6-') and 'friend-pw-99' not in code_g5 and json.loads(page.evaluate("sessionStorage.getItem('nileAccount.v1.session')"))['token'] not in code_g5)
        check('cross-account NC3 import rejected', page.evaluate("""() => { try { NileAccount.parseImportCode('NC3-g5-child-5 {"version":1,"profile":{"id":"child-5","grade":5,"name":"x"},"core":null,"all":{}}'); return false; } catch (e) { return e.message.includes('another account'); } }"""))

        # 12. Small build preserves full-build cloud core intact!
        ctx_lite = browser.new_context(viewport={'width': 390, 'height': 844}, has_touch=True)
        def lite_handler(route):
            u = route.request.url
            if u.startswith(API_G5) or u.startswith(API_G6):
                return backend.handle(route)
            if u == CANONICAL + '/' or u == CANONICAL + '/index.html':
                return route.fulfill(status=200, content_type='text/html; charset=utf-8', body=lite_html_web)
            return route.abort()
        ctx_lite.route('**/*', lite_handler)
        p_lite = ctx_lite.new_page()
        p_lite.goto(CANONICAL + '/', wait_until='domcontentloaded')
        ui_auth(p_lite, 'login', 5, 'synth-g5', 'pass-g5-test')
        wait_for(p_lite, "NileAccount.isSignedIn() && NileAccount.getState().state === 'synced'")
        p_lite.locator('#nileAcctDialog .na-close').click()
        p_lite.evaluate("shelf().likes = { kit: true }; saveClub(); NileAccount.syncNow()")
        wait_for(p_lite, "NileAccount.getState().state === 'synced'")
        check('small build preserves cloud core non-null', backend.saves[(5, 'child-5')]['data']['core'] is not None and len(backend.saves[(5, 'child-5')]['data']['core']['log']) > 0)
        ctx_lite.close()

        # 13. Responsive phone & tablet widths (zero overflow, >=44px touch targets).
        for w, h in [(360, 640), (390, 844), (800, 1280), (1024, 716)]:
            p2.set_viewport_size({'width': w, 'height': h})
            p2.wait_for_timeout(120)
            ov = p2.evaluate("document.documentElement.scrollWidth <= innerWidth + 1")
            check(f'{w}x{h} status bar fits viewport', ov)
            p2.locator('#naStatusBtn').click()
            p2.locator('#nileAcctDialog').wait_for(state='visible')
            dlg_ok = p2.evaluate("""() => {
                const d = document.getElementById('nileAcctDialog');
                const r = d.getBoundingClientRect();
                const small = [...d.querySelectorAll('button')].filter(b => b.offsetWidth && b.offsetHeight && b.getBoundingClientRect().height < 43.5);
                return r.left >= -1 && r.right <= innerWidth + 1 && small.length === 0;
            }""")
            check(f'{w}x{h} account dialog fits with >=44px buttons', dlg_ok)
            p2.locator('#nileAcctDialog .na-close').click()

        # 14. Service worker excludes API paths.
        sw_src = (ROOT / 'midterm' / 'web' / 'sw.js').read_text(encoding='utf-8')
        check('sw.js explicitly excludes cross-origin and /api/ paths', "u.origin!==self.location.origin" in sw_src and "u.pathname.startsWith('/api/')" in sw_src and "name.startsWith('api/')" in sw_src)
        check('no unexpected outbound network leaks', not leaks, leaks)
        check('no JS pageerrors', not errors, errors)

        # Verify guest slots still untouched at end of multi-account session!
        page.evaluate("NileAccount.signOut()")
        wait_for(page, "!NileAccount.isSignedIn()")
        check('guest legacy keys unchanged after sign-out from both accounts', page.evaluate("""() => ({
            v0: localStorage.getItem('nileClub.v1.0'),
            e0: localStorage.getItem('nileClub.extra.0'),
            v1: localStorage.getItem('nileClub.v1.1'),
            e1: localStorage.getItem('nileClub.extra.1'),
        })""") == guest_before)

        # 15. Multi-tab divergent edit conflict detection (duplicated tab shares sessionStorage).
        ctx_tab = browser.new_context(viewport={'width': 390, 'height': 844})
        route_app(ctx_tab, backend, full_html_web, leaks)
        t1 = ctx_tab.new_page()
        t1.goto(CANONICAL + '/', wait_until='domcontentloaded')
        ui_auth(t1, 'login', 5, 'synth-g5', 'pass-g5-test')
        wait_for(t1, "NileAccount.isSignedIn() && NileAccount.getState().state === 'synced'")
        t1.locator('#nileAcctDialog .na-close').click()
        sess_json = t1.evaluate("sessionStorage.getItem('nileAccount.v1.session')")
        t2 = ctx_tab.new_page()
        t2.add_init_script(f"sessionStorage.setItem('nileAccount.v1.session', {json.dumps(sess_json)});")
        t2.goto(CANONICAL + '/', wait_until='domcontentloaded')
        wait_for(t2, "NileAccount.isSignedIn() && NileAccount.getProfile()?.id === 'child-5'")
        # Put both tabs offline so both diverge locally before flushing
        ctx_tab.set_offline(True)
        t1.evaluate("window.dispatchEvent(new Event('offline'))")
        t2.evaluate("window.dispatchEvent(new Event('offline'))")
        t1.evaluate("clubBank.answer({game:'kit', id:'tab1-div', right:true, ms:3000})")
        t2.evaluate("clubBank.answer({game:'kit', id:'tab2-div', right:true, ms:3000})")
        t1.wait_for_timeout(200)
        check('duplicated tab divergence triggers tab-conflict without clobbering', t1.evaluate("NileAccount.getState().state === 'tab-conflict'"))
        # Verify Replace Cloud flow on t2? Also test explicit guest import preview on t2!
        t2.evaluate("""() => {
            localStorage.setItem('nileClub.extra.0', JSON.stringify({house:{coins:7,own:{chicken:1,sunflower:1,grass:4},put:{},wear:{},q:{},m:{},day:{date:today(),coins:0,q:{},games:{},run:0}}}));
        }""")
        t2.locator('#naStatusBtn').click()
        t2.get_by_role('button', name='Import guest slot').click()
        t2.get_by_role('button', name='Preview Player 1').click()
        check('guest import preview shows coins and confirmation before copying', '7 coins' in t2.locator('#nileAcctDialog').inner_text())
        t2.get_by_role('button', name='Cancel', exact=True).click()
        check('guest slot untouched after cancel', t2.evaluate("JSON.parse(localStorage.getItem('nileClub.extra.0')).house.coins === 7"))
        ctx_tab.close()

        # 16. Verify Replace cloud with this device option on CAS 409 (fresh ctx so no throttle).
        ctx_rep = browser.new_context(viewport={'width': 390, 'height': 844}, has_touch=True)
        route_app(ctx_rep, backend, full_html_web, leaks)
        pr = ctx_rep.new_page()
        pr.goto(CANONICAL + '/', wait_until='domcontentloaded')
        ui_auth(pr, 'login', 5, 'synth-g5', 'pass-g5-test')
        wait_for(pr, "NileAccount.isSignedIn() && NileAccount.getState().state === 'synced'")
        pr.locator('#nileAcctDialog .na-close').click()
        ctx_rep.set_offline(True)
        pr.evaluate("window.dispatchEvent(new Event('offline')); clubBank.answer({game:'kit', id:'rep-local', right:true, ms:3000})")
        local_coins = pr.evaluate('clubBank.coins')
        rec = backend.saves[(5, 'child-5')]
        rec['revision'] += 1
        rec['data'] = json.loads(json.dumps(rec['data']))
        rec['data']['all']['house']['coins'] = 88
        rec['updatedAt'] = int(time.time())
        ctx_rep.set_offline(False)
        pr.evaluate("NileAccount.syncNow()")
        wait_for(pr, "NileAccount.getState().state === 'conflict'")
        pr.locator('#naStatusBtn').click()
        pr.get_by_role('button', name='3. Replace cloud with this device').click()
        pr.get_by_role('button', name='Yes, replace cloud').click()
        wait_for(pr, "NileAccount.getState().state === 'synced'")
        check('Replace cloud writes local coins without merging 88', backend.saves[(5, 'child-5')]['data']['all']['house']['coins'] == local_coins)
        ctx_rep.close()

        ctx2.close()
        ctx.close()
        browser.close()

    print(f'\naccounttest finished: {len(failures)} failure(s)')
    if failures:
        for f in failures:
            print(' -', f)
        sys.exit(1)

if __name__ == '__main__':
    main()
