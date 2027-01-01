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
    if not re.fullmatch(r'[a-z][a-z0-9-]{0,47}', str(ev.get('action', ''))):
        return False
    if not re.fullmatch(r'[A-Za-z0-9][A-Za-z0-9._:/-]{0,119}', str(ev.get('code', ''))):
        return False
    label = ev.get('label')
    if not isinstance(label, str) or re.search(r'[\x00-\x1f\x7f]', label):
        return False
    trimmed = label.strip()
    utf16_len = len(trimmed.encode('utf-16-le')) // 2
    if not (1 <= utf16_len <= 120):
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
        self.fail_next_get_save = 0
        self.reject_event_ids = set()
        self.hold_next_save = False
        self.held_saves = []  # list of callable fulfill functions
        self.hold_next_events = False
        self.held_events = []
        self.hold_next_login = False
        self.held_logins = []
        self.save_attempts = 0
        self.seed_child(5, 'child-5', 'synth-g5', 'Synth G5', 'pass-g5-test')
        self.seed_child(6, 'child-6', 'synth-g6', 'Synth G6', 'pass-g6-test')
        self.seed_child(5, 'child-5b', 'synth-g5b', 'Synth G5B', 'pass-g5b-test')

    def release_held(self):
        fns = list(self.held_saves)
        self.held_saves.clear()
        for fn in fns:
            fn()

    def release_held_events(self):
        fns = list(self.held_events)
        self.held_events.clear()
        for fn in fns:
            fn()

    def release_held_logins(self):
        fns = list(self.held_logins)
        self.held_logins.clear()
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
            def finalize_login():
                name = str((body or {}).get('name', '')).strip().lower()
                cred = (body or {}).get('credential', '')
                p = self.profiles.get((grade, name))
                if not p or not re.fullmatch(r'[a-f0-9]{64}', str(cred)) or p['cred'] != cred:
                    return reply({'error': 'Name or password is incorrect.'}, 401)
                tok, exp = self.make_token(p)
                return reply({'profile': self.public(p), 'token': tok, 'expires': exp})
            if self.hold_next_login:
                self.hold_next_login = False
                self.held_logins.append(finalize_login)
                return
            return finalize_login()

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
            if self.fail_next_get_save:
                st = self.fail_next_get_save
                self.fail_next_get_save = 0
                return reply({'error': 'Preview unavailable.'}, st)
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
            def finalize_events():
                if not body or body.get('profile') != p['id'] or not isinstance(body.get('events'), list) or len(body['events']) > 20:
                    return reply({'error': 'Invalid events batch.'}, 400)
                if not all(valid_event(e) and e.get('id') not in self.reject_event_ids for e in body['events']):
                    return reply({'error': 'Invalid event item.'}, 400)
                tracked = p['role'] == 'child'
                if tracked:
                    for e in body['events']:
                        self.events.append((grade, p['id'], e))
                return reply({'ok': True, 'accepted': len(body['events']), 'tracked': tracked})
            if self.hold_next_events:
                self.hold_next_events = False
                self.held_events.append(finalize_events)
                return
            return finalize_events()

        return reply({'error': 'Not found.'}, 404)

def wait_for(page, expr, timeout=15000):
    end = time.monotonic() + timeout / 1000
    while time.monotonic() < end:
        if page.evaluate(expr):
            return
        page.wait_for_timeout(100)
    diag = page.evaluate("() => ({ acct: NileAccount?.getState?.(), live: document.querySelector('#naLive')?.textContent, errs: [...document.querySelectorAll('.na-field-err')].map(e=>e.textContent).filter(Boolean) })")
    raise AssertionError(f'Timed out waiting for: {expr} | diag={diag}')

def route_app(context, backend, html_bytes, extra_leaks, grade6_bytes=None):
    def handler(route):
        u = route.request.url
        if u.startswith(API_G5) or u.startswith(API_G6):
            if getattr(backend, 'offline', False):
                return route.abort('internetdisconnected')
            return backend.handle(route)
        if u == CANONICAL + '/' or u == CANONICAL + '/index.html':
            return route.fulfill(status=200, content_type='text/html; charset=utf-8', body=html_bytes)
        if grade6_bytes is not None and u in (CANONICAL + '/g6t1/', CANONICAL + '/g6t1/index.html'):
            return route.fulfill(status=200, content_type='text/html; charset=utf-8', body=grade6_bytes)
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
    # Use exact website JS/HTML/CSS/validators and CSP. This mock account suite
    # does not inspect embedded revision-paper bitmap contents; avoid sending >7MB
    # through each Playwright mocked navigation (real paper rendering is covered by
    # before_publish.sh, and the file:// navigation below still uses the full build).
    pixel = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+qX2cAAAAASUVORK5CYII='
    def compact_bitmaps(html):
        return re.sub(r'data:image/[^;]+;base64,[A-Za-z0-9+/=]{1000,}', pixel, html)
    full_html_web = compact_bitmaps((SITE / 'index.html').read_text(encoding='utf-8')).encode('utf-8')
    # Small build: keep exact JS/HTML/CSS/validators; trim large image and audio payloads for CDP routing.
    lite_raw = compact_bitmaps((SITE / 'Nile-City-Two-Lessons.html').read_text(encoding='utf-8'))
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
            v0: localStorage.getItem('nileClub.v1.g5.0'),
            e0: localStorage.getItem('nileClub.extra.g5.0'),
            v1: localStorage.getItem('nileClub.v1.g5.1'),
            e1: localStorage.getItem('nileClub.extra.g5.1'),
        })""")
        check('guest slots populated', all(guest_before.values()), guest_before)

        # Verify exact PBKDF2-SHA256 600,000-iteration derivation against Python (including Unicode!).
        unicode_pw = 'pässword-🌟-2'
        expected_salt = backend.salt_for(5, 'uni_test')
        expected_cred = pbkdf2_hex(unicode_pw, expected_salt)
        got_cred = page.evaluate("([pw, name]) => NileAccount.deriveCredential(pw, name, 5)", [unicode_pw, 'uni_test'])
        check('PBKDF2-SHA256 600k matches Begoodboy byte-for-byte (UTF-8)', got_cred == expected_cred, (got_cred, expected_cred))

        # 3. Account choices clearly identify the currently displayed pack.
        page.locator('#naStatusBtn').click()
        note_g5 = page.locator('#naGradeNote').inner_text()
        check('Grade 5 route exposes only Grade 5 account', page.locator('#naGrade5').count() == 1 and page.locator('#naGrade6').count() == 0 and 'Grade 5 lessons' in note_g5, note_g5)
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
            v0: localStorage.getItem('nileClub.v1.g5.0'),
            e0: localStorage.getItem('nileClub.extra.g5.0'),
            v1: localStorage.getItem('nileClub.v1.g5.1'),
            e1: localStorage.getItem('nileClub.extra.g5.1'),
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
              and saved_g5['data']['all']['house']['coins'] == 200
              and saved_g5['data']['all']['house']['put'].get('garden:4,4') == 'chicken'
              and 'sample' in saved_g5['data']['all']['packs'], saved_g5['data'])
        check('family telemetry sent, deduplicated, and normalized to hyphens', len(backend.events) == 3
              and [e[2]['id'] for e in backend.events] == ['ev-lesson-001', 'ev-game-0001', 'ev-club-0001']
              and [e[2]['action'] for e in backend.events] == ['completed', 'round-complete', 'item-bought'], backend.events)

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
        check('interrupted retry reuses identical mutationId with zero double coins', len(retry_reqs) >= 2 and all(r['body']['mutationId'] == first_mid for r in retry_reqs) and backend.saves[(5, 'child-5')]['data']['all']['house']['coins'] == 300)

        # Concurrent edit while POST save is in-flight.
        backend.hold_next_save = True
        page.evaluate("clubBank.answer({game:'kit', id:'a-conc1', right:true, ms:3000})")
        page.evaluate("NileAccount.syncNow(); void 0")
        page.wait_for_timeout(200)
        assert backend.held_saves, 'expected held in-flight save'
        # Edit while in-flight (+100 more coins -> 500 total)
        page.evaluate("clubBank.answer({game:'kit', id:'a-conc2', right:true, ms:3000})")
        backend.release_held()
        wait_for(page, "NileAccount.getState().state === 'synced' && NileAccount.getState().revision === 4", timeout=15000)
        check('concurrent edit during ack persists without losing mutation', backend.saves[(5, 'child-5')]['data']['all']['house']['coins'] == 500, backend.saves[(5, 'child-5')]['data']['all']['house']['coins'])

        # 7. Stale response after account switch + Grade 5 Friend account (no telemetry!) + zero leakage.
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
        # Register & sign into Grade 5 friend (sam-friend) while Account A save is still delayed.
        ui_auth(page, 'register', 5, 'sam-friend', 'friend-pw-99')
        wait_for(page, "NileAccount.isSignedIn() && NileAccount.getProfile()?.grade === 5 && NileAccount.getProfile()?.role === 'friend'")
        page.locator('#nileAcctDialog .na-close').click()
        # Now release Account A's stale ack!
        backend.release_held()
        page.wait_for_timeout(300)
        check('no cross-account leakage from stale save ack', page.evaluate("NileAccount.getProfile().grade === 5 && clubBank.coins === 0 && !shelf().packs?.sample"))
        # Friend saves cloud progress, emits ZERO events.
        ev_count_before = len(backend.events)
        ev_reqs_before = len([r for r in backend.requests if r['sub'] == 'events' and r['grade'] == 5])
        page.evaluate("""() => {
            clubBank.answer({game:'kit', id:'f-q1', right:true, ms:3000});
            NileAccount.recordEvent({kind:'lesson', action:'completed', code:'lesson:ar01', label:'Should not send'});
        }""")
        page.evaluate('NileAccount.syncNow()')
        wait_for(page, "NileAccount.getState().state === 'synced' && NileAccount.getState().revision === 1")
        ev_reqs_after = len([r for r in backend.requests if r['sub'] == 'events' and r['grade'] == 5])
        check('friend cloud save works on g5 API', any(v['data']['all']['house']['coins'] == 100 for (g, _), v in backend.saves.items() if g == 5 and _ != 'child-5'))
        check('friend sends ZERO dashboard telemetry events', ev_reqs_after == ev_reqs_before and len(backend.events) == ev_count_before)

        # 8. Cross-device reload (fresh context logs into Account A and pulls rev 5 = 600 coins since a-stale committed on server before switch!).
        ctx2 = browser.new_context(viewport={'width': 1024, 'height': 716}, has_touch=True)
        route_app(ctx2, backend, full_html_web, leaks)
        p2 = ctx2.new_page()
        p2.goto(CANONICAL + '/', wait_until='domcontentloaded')
        ui_auth(p2, 'login', 5, 'synth-g5', 'pass-g5-test')
        wait_for(p2, "NileAccount.isSignedIn() && NileAccount.getProfile()?.id === 'child-5' && NileAccount.getState().state === 'synced'")
        p2.locator('#nileAcctDialog .na-close').click()
        check('cross-device pulls exact coins, core, house, and packs', p2.evaluate("clubBank.coins === 600 && !!data().log.length && clubBank.put['garden:4,4'] === 'chicken' && !!shelf().packs?.sample"))

        # 9. CAS 409 conflict preserves both without coin double!
        # Device 1 (edit offline -> local coins 700)
        backend.offline = True
        p2.add_init_script("Object.defineProperty(navigator, 'onLine', { get: () => false, configurable: true });")
        p2.evaluate("Object.defineProperty(navigator, 'onLine', { get: () => false, configurable: true }); window.dispatchEvent(new Event('offline'))")
        p2.evaluate("clubBank.answer({game:'kit', id:'dev2-off', right:true, ms:3000})")
        check('offline mutation saved locally', p2.evaluate("NileAccount.getState().state === 'offline' && clubBank.coins === 700"))
        # Offline reload with valid prior session resumes exact cached profile!
        p2.reload(wait_until='domcontentloaded')
        check('offline reload with valid session resumes exact profile', p2.evaluate("NileAccount.isSignedIn() && NileAccount.getProfile().id === 'child-5' && clubBank.coins === 700"))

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
        check('CAS 409 preserves local 700 and cloud 50 (no coin double)', p2.evaluate('clubBank.coins === 700') and backend.saves[(5, 'child-5')]['data']['all']['house']['coins'] == 50)
        p2.locator('#naStatusBtn').click()
        p2.get_by_role('button', name='2. Keep cloud progress').wait_for(state='visible')
        p2.get_by_role('button', name='2. Keep cloud progress').click()
        p2.get_by_role('button', name='Yes, keep cloud').click()
        wait_for(p2, "clubBank.coins === 50 && NileAccount.getState().state === 'synced'")
        p2.locator('#nileAcctDialog .na-close').click()
        check('conflict Keep cloud preserves safety copy of local 700', p2.evaluate("JSON.parse(localStorage.getItem('nileAccount.v1.cache.g5.child-5')).backupSafety.envelope.all.house.coins === 700"))

        # 10. 413, 429, 401 handling (no endless retry loops!).
        backend.force_save_error = ('status', 413, {'error': 'Too large'})
        p2.evaluate("clubBank.answer({game:'kit', id:'err-413', right:true, ms:3000}); NileAccount.syncNow()")
        wait_for(p2, "NileAccount.getState().state === 'too-large'")
        attempts_413 = backend.save_attempts
        p2.wait_for_timeout(1200)
        check('413 retains data and stops auto-retry loop', p2.evaluate('clubBank.coins === 150') and backend.save_attempts == attempts_413)

        backend.force_save_error = ('status', 429, {'error': 'Slow down'})
        p2.evaluate("NileAccount.syncNow()")
        wait_for(p2, "NileAccount.getState().state === 'throttled'")
        attempts_429 = backend.save_attempts
        p2.wait_for_timeout(1200)
        check('429 retains data and backs off without hammering', p2.evaluate('clubBank.coins === 150') and backend.save_attempts == attempts_429)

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
        check('401 clears sessionStorage token and keeps unsent local data', p3.evaluate("!sessionStorage.getItem('nileAccount.v1.session') && clubBank.coins === 150"))
        # Reload while expired opens in Guest mode — NEVER exposes cached profile!
        p3.reload(wait_until='domcontentloaded')
        check('expired reload opens Guest without exposing cache', p3.evaluate("!NileAccount.isSignedIn() && clubBank.coins === 0"))
        ctx3.close()

        # 11. NC3 account backup association & reject cross-account import.
        code_g5 = page.evaluate("NileAccount.buildAccountBackupCode()")
        check('NC3 backup associated with g5 friend and contains no token/password', code_g5.startswith('NC3-g5-') and 'friend-pw-99' not in code_g5 and json.loads(page.evaluate("sessionStorage.getItem('nileAccount.v1.session')"))['token'] not in code_g5)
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
            v0: localStorage.getItem('nileClub.v1.g5.0'),
            e0: localStorage.getItem('nileClub.extra.g5.0'),
            v1: localStorage.getItem('nileClub.v1.g5.1'),
            e1: localStorage.getItem('nileClub.extra.g5.1'),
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
        t1_st = t1.evaluate("NileAccount.getState().state")
        t2_st = t2.evaluate("NileAccount.getState().state")
        check('duplicated tab divergence triggers tab-conflict without clobbering',
              'tab-conflict' in (t1_st, t2_st), (t1_st, t2_st))
        clean_tab = t1 if t2_st == 'tab-conflict' else t2
        clean_tab.evaluate("""() => {
            localStorage.setItem('nileClub.extra.g5.0', JSON.stringify({house:{coins:7,own:{chicken:1,sunflower:1,grass:4},put:{},wear:{},q:{},m:{},day:{date:today(),coins:0,q:{},games:{},run:0}}}));
        }""")
        clean_tab.locator('#naStatusBtn').click()
        clean_tab.get_by_role('button', name='Import guest slot').click()
        clean_tab.get_by_role('button', name='Preview Player 1').click()
        check('guest import preview shows coins and confirmation before copying', '7 coins' in clean_tab.locator('#nileAcctDialog').inner_text())
        clean_tab.get_by_role('button', name='Cancel', exact=True).click()
        check('guest slot untouched after cancel', clean_tab.evaluate("JSON.parse(localStorage.getItem('nileClub.extra.g5.0')).house.coins === 7"))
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
        wait_for(pr, "!!document.querySelector('button.na-btn-danger') && !document.querySelector('button.na-btn-danger').disabled")
        pr.get_by_role('button', name='3. Replace cloud with this device').click()
        pr.get_by_role('button', name='Yes, replace cloud').click()
        wait_for(pr, "NileAccount.getState().state === 'synced'")
        check('Replace cloud writes local coins without merging 88', backend.saves[(5, 'child-5')]['data']['all']['house']['coins'] == local_coins)
        ctx_rep.close()

        # 17. Coordinator review: overlapping tab mutation + recordEvent preserves live snapshot & journal without clobbering,
        #     and BOTH resolutions (Keep this tab + Load other tab) safety-backup opposite tab and union child events.
        ctx_ov = browser.new_context(viewport={'width': 390, 'height': 844}, has_touch=True)
        route_app(ctx_ov, backend, full_html_web, leaks)
        ov1 = ctx_ov.new_page()
        ov1.goto(CANONICAL + '/', wait_until='domcontentloaded')
        ui_auth(ov1, 'login', 5, 'synth-g5', 'pass-g5-test')
        wait_for(ov1, "NileAccount.isSignedIn() && NileAccount.getState().state === 'synced'")
        ov1.locator('#nileAcctDialog .na-close').click()
        sess_ov = ov1.evaluate("sessionStorage.getItem('nileAccount.v1.session')")
        ov2 = ctx_ov.new_page()
        ov2.add_init_script(f"sessionStorage.setItem('nileAccount.v1.session', {json.dumps(sess_ov)});")
        ov2.goto(CANONICAL + '/', wait_until='domcontentloaded')
        wait_for(ov2, "NileAccount.isSignedIn() && NileAccount.getProfile()?.id === 'child-5'")
        ctx_ov.set_offline(True)
        ov1.evaluate("window.dispatchEvent(new Event('offline'))")
        ov2.evaluate("window.dispatchEvent(new Event('offline'))")
        ov1_base = ov1.evaluate('clubBank.coins')
        # Simulate other tab writing +5 first to shared cache BEFORE ov1 sees its storage event (exact overlap race!)
        ov1.evaluate("""(base) => {
            const k = 'nileAccount.v1.cache.g5.child-5';
            const c = JSON.parse(localStorage.getItem(k));
            c.writer = 'other-tab-ov2';
            c.seq = (c.seq || 0) + 1;
            c.writtenAt = Date.now() + 1000;
            c.envelope.all.house.coins = base + 100;
            localStorage.setItem(k, JSON.stringify(c));
            clubBank.answer({game:'kit', id:'ov-tab1-a', right:true, ms:3000});
            clubBank.answer({game:'kit', id:'ov-tab1-b', right:true, ms:3000});
            NileAccount.recordEvent({id:'ev-tab1-keep1', kind:'lesson', action:'completed', code:'lesson:ar02', label:'Tab1 Lesson'});
        }""", ov1_base)
        check('tab-conflict preserves Tab 2 shared cache untouched', ov1.evaluate("NileAccount.getState().state === 'tab-conflict'") and ov1.evaluate("JSON.parse(localStorage.getItem('nileAccount.v1.cache.g5.child-5')).envelope.all.house.coins") == ov1_base + 100)
        check('tab-conflict writes live mutation and event to per-tab journal', ov1.evaluate("(() => { const k = Object.keys(localStorage).find(x => x.startsWith('nileAccount.v1.tab.')); if (!k) return false; const j = JSON.parse(localStorage.getItem(k)); return j.envelope.all.house.coins === " + str(ov1_base + 200) + " && j.events.some(e => e.id === 'ev-tab1-keep1'); })()"))
        # Resolve Keep this tab with explicit confirmation
        ov1.locator('#naStatusBtn').click()
        ov1.get_by_role('button', name='Keep this tab’s progress').click()
        ov1.get_by_role('button', name='Yes, keep this tab').click()
        wait_for(ov1, "NileAccount.getState().state !== 'tab-conflict'")
        ov1.locator('#nileAcctDialog .na-close').click()
        check('Keep this tab saves latest live coins, safety-backups other tab, unions event, clears journal', ov1.evaluate("""(base) => {
            const c = JSON.parse(localStorage.getItem('nileAccount.v1.cache.g5.child-5'));
            const j = Object.keys(localStorage).find(x => x.startsWith('nileAccount.v1.tab.'));
            return c.envelope.all.house.coins === base + 200
                && c.backupSafety?.envelope?.all?.house?.coins === base + 100
                && c.events.some(e => e.id === 'ev-tab1-keep1')
                && !j;
        }""", ov1_base))

        # Test opposite direction via real storage event race: ov1 is dirty, then ov2 diverges!
        ov1.evaluate("clubBank.answer({game:'kit', id:'ov-tab1-c', right:true, ms:3000}); NileAccount.recordEvent({id:'ev-tab1-other1', kind:'lesson', action:'completed', code:'lesson:ar04', label:'Tab1 Other Lesson'});")
        ov1_live = ov1.evaluate('clubBank.coins')
        ov2.evaluate("""() => {
            const k = 'nileAccount.v1.cache.g5.child-5';
            const c = JSON.parse(localStorage.getItem(k));
            c.writer = 'other-tab-ov2-b';
            c.seq = (c.seq || 0) + 2;
            c.writtenAt = Date.now() + 2000;
            c.envelope.all.house.coins = 91;
            localStorage.setItem(k, JSON.stringify(c));
        }""")
        ov2_coins = 91
        # Close the contender after its durable write. Otherwise it can generate a new
        # valid conflict while the test resolves the previous one.
        ov2.close()
        wait_for(ov1, "NileAccount.getState().state === 'tab-conflict'")
        ov1.locator('#naStatusBtn').click()
        ov1.get_by_role('button', name='Load other tab’s progress').click()
        ov1.get_by_role('button', name='Yes, load other tab').click()
        # Multiple genuinely divergent journals are now recovered one at a time.
        # First verify the requested choice before resolving any additional journal.
        check('Load other tab loads other coins, safety-backups live local snapshot, keeps event', ov1.evaluate("""([live, other]) => {
            const c = JSON.parse(localStorage.getItem('nileAccount.v1.cache.g5.child-5'));
            return clubBank.coins === other
                && c.backupSafety?.envelope?.all?.house?.coins === live
                && c.events.some(e => e.id === 'ev-tab1-other1');
        }""", [ov1_live, ov2_coins]))
        extra = ov1.evaluate("""() => Object.keys(localStorage).filter(k=>k.startsWith('nileAccount.v1.tab.') && k.endsWith('.g5.child-5')).map(k=>JSON.parse(localStorage.getItem(k)).envelope)""")
        # If the browser did not naturally retain a second journal, seed one
        # distinct candidate using the same serialized shape as the real journal.
        if not extra:
            ov1.evaluate("""() => { const c=JSON.parse(localStorage.getItem('nileAccount.v1.cache.g5.child-5')); const e=JSON.parse(JSON.stringify(c.envelope)); e.all.house.coins=42; localStorage.setItem('nileAccount.v1.tab.extra-test.g5.child-5',JSON.stringify({v:1,tabId:'extra-test',profile:c.profile,revision:c.revision,highestServerRev:c.highestServerRev,seq:c.seq+1,envelope:e,events:[],sentEventIds:[],pending:null,at:Math.floor(Date.now()/1000),writtenAt:Date.now()})); }""")
            extra=ov1.evaluate("""() => Object.keys(localStorage).filter(k=>k.startsWith('nileAccount.v1.tab.') && k.endsWith('.g5.child-5')).map(k=>JSON.parse(localStorage.getItem(k)).envelope)""")
            ov1.reload(wait_until='domcontentloaded')
            wait_for(ov1, "NileAccount.getState().state === 'tab-conflict'")
            ov1.locator('#naStatusBtn').click()
        prior=ov1.evaluate("JSON.parse(localStorage.getItem('nileAccount.v1.cache.g5.child-5')).backupSafety.envelope")
        for _ in range(len(extra)):
            if ov1.evaluate("NileAccount.getState().state") != 'tab-conflict': break
            ov1.get_by_role('button', name='Keep this tab’s progress').click()
            ov1.get_by_role('button', name='Yes, keep this tab').click()
        wait_for(ov1, "NileAccount.getState().state !== 'tab-conflict'")
        check('all distinct resolved safety snapshots remain recoverable', ov1.evaluate("""([prior,extra,other])=>{const c=JSON.parse(localStorage.getItem('nileAccount.v1.cache.g5.child-5')); const copies=[c.backupSafety?.envelope,...Object.keys(localStorage).filter(k=>k.startsWith('nileAccount.v1.safety.g5.child-5.')).map(k=>JSON.parse(localStorage.getItem(k)).backup.envelope)].map(x=>JSON.stringify(x)); return c.envelope.all.house.coins===other && [prior,...extra].every(x=>copies.includes(JSON.stringify(x)));}""", [prior,extra,ov2_coins]))
        prior_export = ov1.get_by_role('button', name=f'Export earlier backup ({prior["all"]["house"]["coins"]} coins)', exact=True).first
        with ov1.expect_download() as download_info:
            prior_export.click()
        exported = Path(download_info.value.path()).read_text(encoding='utf-8').strip().splitlines()[-1]
        check('earlier safety NC3 export contains exact preserved snapshot', exported.startswith('NC3-g5-child-5 ') and json.loads(exported.split(' ',1)[1])['all'] == prior['all'])
        ov1.locator('#nileAcctDialog .na-close').click()

        # Test save ack racing with another tab write (and verify after reload!)
        backend.hold_next_save = True
        ctx_ov.set_offline(False)
        ov1.evaluate("Object.defineProperty(navigator, 'onLine', { get: () => true, configurable: true }); window.dispatchEvent(new Event('online')); NileAccount.syncNow(); void 0")
        for _ in range(100):
            if backend.held_saves: break
            ov1.wait_for_timeout(100)
        assert backend.held_saves, 'expected held save for ack-race test'
        # Simulate another tab writing a newer version while ov1's POST save is in-flight!
        ov1.evaluate("""() => {
            const k = 'nileAccount.v1.cache.g5.child-5';
            const c = JSON.parse(localStorage.getItem(k));
            c.writer = 'other-tab-race';
            c.seq = (c.seq || 0) + 5;
            c.writtenAt = Date.now() + 5000;
            c.envelope.all.house.coins = 77;
            localStorage.setItem(k, JSON.stringify(c));
        }""")
        backend.release_held()
        wait_for(ov1, "NileAccount.getState().state === 'tab-conflict'")
        check('save ack race detects tab-conflict without clobbering newer other-tab cache', ov1.evaluate("JSON.parse(localStorage.getItem('nileAccount.v1.cache.g5.child-5')).envelope.all.house.coins === 77"))
        # Reload both tabs offline and verify 77 is still preserved!
        ctx_ov.set_offline(True)
        ov1.reload(wait_until='domcontentloaded')
        ov2 = ctx_ov.new_page()
        ov2.add_init_script(f"sessionStorage.setItem('nileAccount.v1.session', {json.dumps(sess_ov)});")
        ov2.goto(CANONICAL + '/', wait_until='domcontentloaded')
        check('after reload of both tabs, newer other-tab value 77 is preserved',
              ov1.evaluate("JSON.parse(localStorage.getItem('nileAccount.v1.cache.g5.child-5')).envelope.all.house.coins === 77")
              and ov2.evaluate("JSON.parse(localStorage.getItem('nileAccount.v1.cache.g5.child-5')).envelope.all.house.coins === 77"))
        ctx_ov.close()

        # 18. Definitive server 413: recreate fresh mutationId on shrink/manual retry using unchanged baseRevision (no auto-loop!).
        ctx_413 = browser.new_context(viewport={'width': 390, 'height': 844}, has_touch=True)
        route_app(ctx_413, backend, full_html_web, leaks)
        p413 = ctx_413.new_page()
        p413.goto(CANONICAL + '/', wait_until='domcontentloaded')
        ui_auth(p413, 'login', 5, 'synth-g5', 'pass-g5-test')
        wait_for(p413, "NileAccount.isSignedIn() && NileAccount.getState().state === 'synced'")
        p413.locator('#nileAcctDialog .na-close').click()
        rev_before_413 = backend.saves[(5, 'child-5')]['revision']
        backend.force_save_error = ('status', 413, {'error': 'Oversized payload'})
        p413.evaluate("revData().notes.big = 'x'.repeat(2000); saveClub(); NileAccount.syncNow()")
        wait_for(p413, "NileAccount.getState().state === 'too-large'")
        req_413 = [r for r in backend.requests if r['method'] == 'POST' and r['sub'] == 'save' and r['body']['baseRevision'] == rev_before_413][-1]
        mid_413 = req_413['body']['mutationId']
        attempts_before = backend.save_attempts
        # Shrink live payload -> must NOT auto-retry!
        p413.evaluate("delete shelf().mid.notes.big; saveClub()")
        p413.wait_for_timeout(1200)
        check('413 shrink does not auto-retry', backend.save_attempts == attempts_before)
        # Manual Sync Now sends changed shrunk payload with NEW mutationId and unchanged baseRevision!
        p413.evaluate("NileAccount.syncNow()")
        wait_for(p413, "NileAccount.getState().state === 'synced' && NileAccount.getState().revision === " + str(rev_before_413 + 1))
        req_after = [r for r in backend.requests if r['method'] == 'POST' and r['sub'] == 'save' and r['body']['baseRevision'] == rev_before_413][-1]
        check('413 manual retry after shrink uses NEW mutationId, changed payload, and unchanged baseRevision',
              req_after['body']['mutationId'] != mid_413
              and req_after['body']['baseRevision'] == rev_before_413
              and 'big' not in json.dumps(req_after['body']['data']))
        ctx_413.close()

        # 19. Storage-full on save ack surfaces error (not synced) and protects sign-out!
        ctx_sf = browser.new_context(viewport={'width': 390, 'height': 844}, has_touch=True)
        route_app(ctx_sf, backend, full_html_web, leaks)
        psf = ctx_sf.new_page()
        psf.goto(CANONICAL + '/', wait_until='domcontentloaded')
        ui_auth(psf, 'login', 5, 'synth-g5', 'pass-g5-test')
        wait_for(psf, "NileAccount.isSignedIn() && NileAccount.getState().state === 'synced'")
        psf.locator('#nileAcctDialog .na-close').click()
        backend.hold_next_save = True
        psf.evaluate("clubBank.answer({game:'kit', id:'sf-ack', right:true, ms:3000}); NileAccount.syncNow(); void 0")
        psf.wait_for_timeout(150)
        psf.evaluate("""() => {
            window._origSet = Storage.prototype.setItem;
            Storage.prototype.setItem = function(k, v) {
                if (k.startsWith('nileAccount.v1.cache.')) throw new DOMException('Full', 'QuotaExceededError');
                return window._origSet.call(this, k, v);
            };
        }""")
        backend.release_held()
        wait_for(psf, "NileAccount.getState().localWriteFailed === true && NileAccount.getState().state === 'error'")
        check('storage-full on save ack surfaces error instead of synced', psf.evaluate("NileAccount.getState().localWriteFailed && NileAccount.getState().state === 'error'"))
        psf.locator('#naStatusBtn').click()
        psf.get_by_role('button', name='Sign out', exact=True).click()
        check('sign-out warns before discarding storage-failed changes', 'Discard unsaved & sign out' in psf.locator('#nileAcctDialog').inner_text())
        psf.evaluate("() => { Storage.prototype.setItem = window._origSet; }")
        ctx_sf.close()

        # 20. Guest storage-full in-memory fallback survives login/logout without uploading guest data!
        ctx_gf = browser.new_context(viewport={'width': 390, 'height': 844}, has_touch=True)
        route_app(ctx_gf, backend, full_html_web, leaks)
        pgf = ctx_gf.new_page()
        pgf.goto(CANONICAL + '/', wait_until='domcontentloaded')
        pgf.evaluate("""() => {
            const orig = Storage.prototype.setItem;
            Storage.prototype.setItem = function(k, v) {
                if (k === 'nileClub.extra.g5.0') throw new DOMException('Full', 'QuotaExceededError');
                return orig.call(this, k, v);
            };
            clubBank.answer({game:'kit', id:'guest-mem-only', right:true, ms:3000});
            Storage.prototype.setItem = orig;
        }""")
        check('guest in-memory coin earned while localStorage failed', pgf.evaluate("clubBank.coins === 100 && lost === true"))
        ui_auth(pgf, 'login', 5, 'synth-g5', 'pass-g5-test')
        wait_for(pgf, "NileAccount.isSignedIn() && NileAccount.getState().state === 'synced'")
        pgf.locator('#nileAcctDialog .na-close').click()
        pgf.evaluate("NileAccount.signOut()")
        wait_for(pgf, "!NileAccount.isSignedIn()")
        check('guest failed-write in-memory progress preserved across login/logout', pgf.evaluate("clubBank.coins === 100 && lost === true"))
        ctx_gf.close()

        # 21. Stale inflightEvents finally does NOT clear new profile's inflightEvents ref!
        ctx_ev = browser.new_context(viewport={'width': 390, 'height': 844}, has_touch=True)
        route_app(ctx_ev, backend, full_html_web, leaks)
        pev = ctx_ev.new_page()
        pev.goto(CANONICAL + '/', wait_until='domcontentloaded')
        ui_auth(pev, 'login', 5, 'synth-g5', 'pass-g5-test')
        wait_for(pev, "NileAccount.isSignedIn() && NileAccount.getState().state === 'synced'")
        pev.locator('#nileAcctDialog .na-close').click()
        backend.hold_next_events = True
        pev.evaluate("NileAccount.recordEvent({id:'ev-g5-stale-fin', kind:'lesson', action:'completed', code:'lesson:ar05', label:'G5 Stale'}); NileAccount.syncNow(); void 0")
        pev.wait_for_timeout(150)
        assert backend.held_events, 'expected held g5 events'
        # Switch to child-5b!
        pev.evaluate("NileAccount.signOut()")
        wait_for(pev, "!NileAccount.isSignedIn()")
        ui_auth(pev, 'login', 5, 'synth-g5b', 'pass-g5b-test')
        wait_for(pev, "NileAccount.isSignedIn() && NileAccount.getProfile()?.id === 'child-5b'")
        pev.locator('#nileAcctDialog .na-close').click()
        backend.hold_next_events = True
        pev.evaluate("NileAccount.recordEvent({id:'ev-g6-active-fin', kind:'lesson', action:'completed', code:'lesson:ar06', label:'G6 Active'}); NileAccount.syncNow(); void 0")
        pev.wait_for_timeout(150)
        assert backend.held_events, 'expected held g6 events'
        # Now release child-5's stale events response!
        g6_ev_before = len([r for r in backend.requests if r['sub'] == 'events' and 'ev-g6-active-fin' in json.dumps(r['body'])])
        backend.held_events.pop(0)()
        pev.wait_for_timeout(150)
        # Try triggering another syncNow for child-5b while child-5b's event request is STILL in-flight!
        pev.evaluate("NileAccount.syncNow(); void 0")
        pev.wait_for_timeout(150)
        g6_ev_after = len([r for r in backend.requests if r['sub'] == 'events' and 'ev-g6-active-fin' in json.dumps(r['body'])])
        check('stale inflightEvents finally does not allow duplicate request for new profile', g6_ev_after == g6_ev_before == 1, (g6_ev_before, g6_ev_after))
        backend.release_held_events()
        ctx_ev.close()

        # 22. P0 transactional activation: malformed pair cache & render exception NEVER leak guest 77 coins into account.
        ctx_tx = browser.new_context(viewport={'width': 390, 'height': 844}, has_touch=True)
        route_app(ctx_tx, backend, full_html_web, leaks)
        ptx = ctx_tx.new_page()
        ptx.goto(CANONICAL + '/', wait_until='domcontentloaded')
        ptx.evaluate("""() => {
            player = 0;
            shelf().house = { coins: 77, own: {}, put: {}, wear: {}, q: {}, m: {}, day: { date: today(), coins: 0, q: {}, games: {}, run: 0 } };
            saveClub();
            const badCache = {
                v: 1,
                profile: { id: 'child-5', grade: 5, name: 'Synth G5', role: 'child' },
                revision: 2, highestServerRev: 2, updatedAt: 1700000000, seq: 1, dirty: false,
                envelope: { version: 1, core: null, all: { pilots: { pair: { at: 'hear' } } } },
                pending: null, conflict: null, backupSafety: null, events: [], sentEventIds: [], writer: 'old', writtenAt: 1
            };
            localStorage.setItem('nileAccount.v1.cache.g5.child-5', JSON.stringify(badCache));
            sessionStorage.setItem('nileAccount.v1.session', JSON.stringify({
                token: 'a'.repeat(64), expires: Math.floor(Date.now() / 1000) + 3600,
                profile: { id: 'child-5', grade: 5, name: 'Synth G5', role: 'child' }
            }));
        }""")
        req_before_tx = len(backend.requests)
        ptx.reload(wait_until='domcontentloaded')
        ptx.wait_for_timeout(200)
        check('malformed pair cache on boot clears session and stays in Guest with 77 coins',
              ptx.evaluate("!NileAccount.isSignedIn() && !sessionStorage.getItem('nileAccount.v1.session') && clubBank.coins === 77"))
        ptx.evaluate("clubBank.answer({game:'kit', id:'guest-tx-boot', right:true, ms:3000})")
        check('guest save after rejected boot cache makes ZERO account POSTs',
              not any(r['method'] == 'POST' for r in backend.requests[req_before_tx:]))
        # Fresh login where render throws inside applyEnvelope: rollback identity/session/guest, zero account POSTs!
        ptx.evaluate("""() => {
            localStorage.removeItem('nileAccount.v1.cache.g5.child-5');
            shelf().house.coins = 77;
            saveClub();
            window._origMissions = clubBank.missions;
            clubBank.missions = () => { throw new Error('boom-render'); };
        }""")
        req_before_tx2 = len(backend.requests)
        ui_auth(ptx, 'login', 5, 'synth-g5', 'pass-g5-test')
        wait_for(ptx, "document.querySelector('#naLive')?.textContent?.includes('boom-render')")
        check('failed activateProfile render rolls back active/session and preserves guest 77 coins',
              ptx.evaluate("!NileAccount.isSignedIn() && !sessionStorage.getItem('nileAccount.v1.session') && clubBank.coins === 77"))
        ptx.evaluate("clubBank.missions = window._origMissions; saveClub()")
        ptx.wait_for_timeout(200)
        check('subsequent guest save after failed login render makes ZERO account POSTs',
              not any(r['method'] == 'POST' and r['sub'] == 'save' for r in backend.requests[req_before_tx2:]))
        ctx_tx.close()

        # 23. P1 authGen cancellation + Show-password clearing even when input type='text'.
        ctx_ag = browser.new_context(viewport={'width': 390, 'height': 844}, has_touch=True)
        route_app(ctx_ag, backend, full_html_web, leaks)
        pag = ctx_ag.new_page()
        pag.goto(CANONICAL + '/', wait_until='domcontentloaded')
        pag.locator('#naStatusBtn').click()
        pag.locator('#naPassword').fill('pass-g5-test')
        pag.locator('.na-pw-toggle').click()
        check('Show password switched input type to text', pag.evaluate("document.getElementById('naPassword').type === 'text'"))
        pag.locator('#naUsername').fill('synth-g5')
        backend.hold_next_login = True
        pag.locator('#nileAcctDialog button[type="submit"]').click()
        check('password field cleared immediately even while type=text', pag.evaluate("!document.getElementById('naPassword').value"))
        for _ in range(100):
            if backend.held_logins: break
            pag.wait_for_timeout(100)
        assert backend.held_logins, 'expected held login response'
        # Close dialog via Guest tab before login resolves -> delayed response MUST NOT activate or save session!
        pag.locator('.na-tabs').get_by_role('button', name='Guest', exact=True).click()
        backend.release_held_logins()
        pag.wait_for_timeout(300)
        check('delayed login after Guest cancel does not activate or save sessionStorage',
              pag.evaluate("!NileAccount.isSignedIn() && !sessionStorage.getItem('nileAccount.v1.session')"))
        # Switching to Create account cancels in-flight login too; no other grade is selectable.
        pag.locator('#naStatusBtn').click()
        pag.fill('#naUsername', 'synth-g5')
        pag.fill('#naPassword', 'pass-g5-test')
        backend.hold_next_login = True
        pag.locator('#nileAcctDialog button[type="submit"]').click()
        for _ in range(100):
            if backend.held_logins: break
            pag.wait_for_timeout(100)
        assert backend.held_logins, 'expected second held login'
        pag.locator('.na-tabs').get_by_role('button', name='Create account', exact=True).click()
        backend.release_held_logins()
        pag.wait_for_timeout(300)
        check('delayed login after auth-mode switch does not activate or save sessionStorage',
              pag.evaluate("!NileAccount.isSignedIn() && !sessionStorage.getItem('nileAccount.v1.session')"))
        ctx_ag.close()

        # 24. P1 historical idempotent ack (rev 2 ack when highestServerRev is 3) + applyImportedEnvelope preserves attempted pending.
        ctx_ha = browser.new_context(viewport={'width': 390, 'height': 844}, has_touch=True)
        route_app(ctx_ha, backend, full_html_web, leaks)
        pha = ctx_ha.new_page()
        pha.goto(CANONICAL + '/', wait_until='domcontentloaded')
        ui_auth(pha, 'login', 5, 'synth-g5', 'pass-g5-test')
        wait_for(pha, "NileAccount.isSignedIn() && NileAccount.getState().state === 'synced'")
        pha.locator('#nileAcctDialog .na-close').click()
        rec_ha = backend.saves[(5, 'child-5')]
        base_rev_ha = rec_ha['revision']
        # First save commits rev+1 on server, aborting response so client keeps pending.attempted=true
        backend.force_save_error = ('commit_then_abort',)
        pha.evaluate("clubBank.answer({game:'kit', id:'ha-lost-ack', right:true, ms:3000}); NileAccount.syncNow()")
        # Wait for the simulated committed-but-lost ACK, then hold offline so the
        # automatic retry cannot settle it while the import dialog is exercised.
        for _ in range(100):
            if rec_ha['revision'] == base_rev_ha + 1 and backend.force_save_error is None: break
            pha.wait_for_timeout(50)
        assert rec_ha['revision'] == base_rev_ha + 1 and backend.force_save_error is None
        ctx_ha.set_offline(True)
        wait_for(pha, "JSON.parse(localStorage.getItem('nileAccount.v1.cache.g5.child-5')).pending?.attempted === true")
        lost_mid = pha.evaluate("JSON.parse(localStorage.getItem('nileAccount.v1.cache.g5.child-5')).pending.mutationId")
        lost_base = pha.evaluate("JSON.parse(localStorage.getItem('nileAccount.v1.cache.g5.child-5')).pending.baseRevision")
        assert lost_mid, 'expected attempted pending mutationId after lost ack'
        # Test NC3 backup import while pending.attempted=true & not inflight -> MUST preserve old pending mutationId!
        imp_code = pha.evaluate("""() => {
            const env = { version: 1, profile: { id: 'child-5', grade: 5, name: 'Synth G5' }, core: data(), all: JSON.parse(JSON.stringify(shelf())) };
            env.all.house.coins = 44;
            return 'NC3-g5-child-5 ' + JSON.stringify(env);
        }""")
        pha.locator('#naStatusBtn').click()
        pha.get_by_role('button', name='Back up / Restore').click()
        pha.fill('#naImportBox', imp_code)
        pha.get_by_role('button', name='Preview import').click()
        pha.get_by_role('button', name='Yes, import into Synth G5').click()
        pha.locator('#nileAcctDialog .na-close').click()
        check('applyImportedEnvelope preserves attempted pending mutationId/baseRevision',
              pha.evaluate("([m, b]) => { const c = JSON.parse(localStorage.getItem('nileAccount.v1.cache.g5.child-5')), p = c.pending; return !!p && p.attempted === true && p.mutationId === m && p.baseRevision === b && c.envelope.all.house.coins===44 && p.data.all.house.coins!==44; }", [lost_mid, lost_base]))
        # Now advance server to rev+2 (coins=66) and inform client via cache highestServerRev so next ack is historical!
        rec_ha['revision'] += 1
        rec_ha['data'] = json.loads(json.dumps(rec_ha['data']))
        rec_ha['data']['all']['house']['coins'] = 66
        rec_ha['updatedAt'] = int(time.time())
        target_high = rec_ha['revision']
        pha.evaluate("""(high) => {
            const k = 'nileAccount.v1.cache.g5.child-5';
            const c = JSON.parse(localStorage.getItem(k));
            c.highestServerRev = high;
            localStorage.setItem(k, JSON.stringify(c));
        }""", target_high)
        # Restore a clean pending-only state matching rev+1 idempotent ack (no newer local edit) on a fresh context reload with highestServerRev!
        pha.evaluate("""([high, mid, base]) => {
            const k = 'nileAccount.v1.cache.g5.child-5';
            const c = JSON.parse(localStorage.getItem(k));
            c.highestServerRev = high;
            c.revision = base;
            const data=c.pending.data; c.envelope=data;
            c.pending = { mutationId: mid, baseRevision: base, seq: c.seq, data, attempted: true, createdAt: Math.floor(Date.now()/1000) };
            c.dirty = true;
            localStorage.setItem(k, JSON.stringify(c));
        }""", [target_high, lost_mid, lost_base])
        ctx_ha2 = browser.new_context(viewport={'width': 390, 'height': 844}, has_touch=True)
        route_app(ctx_ha2, backend, full_html_web, leaks)
        pha2 = ctx_ha2.new_page()
        ha_sess = pha.evaluate("sessionStorage.getItem('nileAccount.v1.session')")
        ha_cache = pha.evaluate("localStorage.getItem('nileAccount.v1.cache.g5.child-5')")
        pha2.add_init_script(f"sessionStorage.setItem('nileAccount.v1.session', {json.dumps(ha_sess)}); localStorage.setItem('nileAccount.v1.cache.g5.child-5', {json.dumps(ha_cache)});")
        pha2.goto(CANONICAL + '/', wait_until='domcontentloaded')
        wait_for(pha2, f"NileAccount.getState().state === 'synced' && NileAccount.getState().revision === {target_high}")
        check('historical idempotent ack re-reconciles and loads newer server rev 66 coins',
              pha2.evaluate("clubBank.coins === 66 && NileAccount.getState().revision === " + str(target_high)))
        ctx_ha2.close()
        ctx_ha.close()

        # 25. P1 409 with failed remote preview GET disables Replace cloud & Keep cloud until matching preview loads.
        ctx_409 = browser.new_context(viewport={'width': 390, 'height': 844}, has_touch=True)
        route_app(ctx_409, backend, full_html_web, leaks)
        p409 = ctx_409.new_page()
        p409.goto(CANONICAL + '/', wait_until='domcontentloaded')
        ui_auth(p409, 'login', 5, 'synth-g5', 'pass-g5-test')
        wait_for(p409, "NileAccount.isSignedIn() && NileAccount.getState().state === 'synced'")
        p409.locator('#nileAcctDialog .na-close').click()
        backend.force_save_error = ('status', 409, {'error': 'Conflict', 'revision': backend.saves[(5, 'child-5')]['revision'] + 1, 'updatedAt': int(time.time())})
        backend.fail_next_get_save = 500
        p409.evaluate("clubBank.answer({game:'kit', id:'c409-noprev', right:true, ms:3000}); NileAccount.syncNow()")
        wait_for(p409, "NileAccount.getState().state === 'conflict'")
        p409.locator('#naStatusBtn').click()
        check('409 with failed preview disables Keep cloud and Replace cloud',
              p409.get_by_role('button', name='2. Keep cloud progress').is_disabled()
              and p409.get_by_role('button', name='3. Replace cloud with this device').is_disabled())
        # Advance server revision to match the 409 revision so Reload cloud preview fetches valid matching snapshot!
        rec_409 = backend.saves[(5, 'child-5')]
        rec_409['revision'] += 1
        rec_409['data'] = json.loads(json.dumps(rec_409['data']))
        rec_409['data']['all']['house']['coins'] = 92
        p409.get_by_role('button', name='Reload cloud preview').click()
        wait_for(p409, "!document.querySelector('button.na-btn-danger').disabled")
        check('matching preview enables Keep/Replace and offers Export cloud copy',
              p409.get_by_role('button', name='Export cloud copy').is_visible()
              and not p409.get_by_role('button', name='2. Keep cloud progress').is_disabled())
        p409.get_by_role('button', name='2. Keep cloud progress').click()
        p409.get_by_role('button', name='Yes, keep cloud').click()
        wait_for(p409, "NileAccount.getState().state === 'synced' && clubBank.coins === 92")
        check('Export safety backup button shown after conflict resolution',
              p409.get_by_role('button', name='Export safety backup').is_visible())
        ctx_409.close()

        # 26. P1 authExpired stays expired across storage events and blocks protected requests.
        ctx_exp = browser.new_context(viewport={'width': 390, 'height': 844}, has_touch=True)
        route_app(ctx_exp, backend, full_html_web, leaks)
        pexp = ctx_exp.new_page()
        pexp.goto(CANONICAL + '/', wait_until='domcontentloaded')
        ui_auth(pexp, 'login', 5, 'synth-g5', 'pass-g5-test')
        wait_for(pexp, "NileAccount.isSignedIn() && NileAccount.getState().state === 'synced'")
        pexp.locator('#nileAcctDialog .na-close').click()
        for tok in list(backend.sessions):
            if backend.sessions[tok]['profile_id'] == 'child-5':
                del backend.sessions[tok]
        pexp.evaluate("clubBank.answer({game:'kit', id:'exp-sep', right:true, ms:3000}); NileAccount.syncNow()")
        wait_for(pexp, "NileAccount.getState().authExpired === true && NileAccount.getState().state === 'expired'")
        # Dispatch synthetic storage event from another tab -> MUST NOT overwrite authExpired or state!
        pexp.evaluate("""() => {
            const k = 'nileAccount.v1.cache.g5.child-5';
            const c = JSON.parse(localStorage.getItem(k));
            c.writer = 'other-tab-exp';
            c.seq = (c.seq || 0) + 5;
            c.dirty = false; c.pending = null;
            c.writtenAt = Date.now() + 9000;
            window.dispatchEvent(new StorageEvent('storage', { key: k, newValue: JSON.stringify(c) }));
        }""")
        req_before_exp = len(backend.requests)
        pexp.evaluate("NileAccount.syncNow()")
        pexp.wait_for_timeout(200)
        check('authExpired survives storage event and blocks protected requests',
              pexp.evaluate("NileAccount.getState().authExpired === true && NileAccount.getState().state === 'expired'")
              and len(backend.requests) == req_before_exp)
        ctx_exp.close()

        # 27. P1 real clubhouse hooks + strict multi-batch event drain (>20) + 400 single-item isolation.
        ctx_mb = browser.new_context(viewport={'width': 390, 'height': 844}, has_touch=True)
        route_app(ctx_mb, backend, full_html_web, leaks)
        pmb = ctx_mb.new_page()
        pmb.goto(CANONICAL + '/', wait_until='domcontentloaded')
        ui_auth(pmb, 'login', 5, 'synth-g5', 'pass-g5-test')
        wait_for(pmb, "NileAccount.isSignedIn() && NileAccount.getState().state === 'synced'")
        pmb.locator('#nileAcctDialog .na-close').click()
        backend.events.clear()
        backend.reject_event_ids = {'ev-bad-iso-01'}
        hook_res = pmb.evaluate("""() => {
            shelf().house.coins = Math.max(shelf().house.coins || 0, 1000);
            const item = (typeof clubThings !== 'undefined' ? clubThings : []).find(t => t.price > 0 && t.price <= clubBank.coins && !(t.once && shelf().house.own?.[t.id]));
            const bought = item ? clubBank.buy(item.id) : false;
            const ms = clubBank.missions();
            let claimed = false;
            if (ms && ms.length) {
                const m = ms[0];
                shelf().house.m[m.id] = { n: m.n || 1, ready: true };
                claimed = clubBank.claim(m.id);
            }
            for (let i = 0; i < 23; i++) {
                NileAccount.recordEvent({ id: 'ev-batch-' + String(i).padStart(4, '0'), kind: 'lesson', action: 'completed', code: 'lesson:ar01', label: 'Batch ' + i });
            }
            NileAccount.recordEvent({ id: 'ev-bad-iso-01', kind: 'lesson', action: 'completed', code: 'lesson:bad', label: 'Rejected One' });
            return { bought, claimed, itemId: item?.id || null };
        }""")
        pmb.evaluate("NileAccount.syncNow()")
        wait_for(pmb, "NileAccount.getState().pendingEvents === 0", timeout=15000)
        got_ids = [e[2]['id'] for e in backend.events]
        got_actions = [e[2]['action'] for e in backend.events]
        check('real bank.js hooks accepted by strict validator',
              (not hook_res['bought'] or 'item-bought' in got_actions)
              and (not hook_res['claimed'] or 'mission-claimed' in got_actions), (hook_res, got_actions))
        check('multi-batch drain sends >20 events and 400 isolation preserves valid batch siblings',
              sum(1 for x in got_ids if x.startswith('ev-batch-')) == 23 and 'ev-bad-iso-01' not in got_ids, len(got_ids))
        backend.reject_event_ids.clear()
        ctx_mb.close()

        # 28. Confirm built source hooks in door.js / coreGames.js / bank.js use hyphenated actions only.
        for fp in ['door.js', 'coreGames.js', 'clubhouse/bank.js']:
            src_txt = (ROOT / 'midterm' / fp).read_text(encoding='utf-8')
            check(f'{fp} has no underscore event actions',
                  not re.search(r"action:\s*'[a-z]+_[a-z_]+'", src_txt))

        # 29. Coordinator Round 3: journal recovery across reload, cross-profile isolation, both resolution directions + export buttons.
        ctx_jr = browser.new_context(viewport={'width': 390, 'height': 844}, has_touch=True)
        route_app(ctx_jr, backend, full_html_web, leaks)
        pjr = ctx_jr.new_page()
        pjr.goto(CANONICAL + '/', wait_until='domcontentloaded')
        # Seed a divergent journal for g6/child-6 BEFORE logging into g5/child-5!
        pjr.evaluate("""() => {
            const j6 = {
                v: 1, tabId: 'other-g6-tab',
                profile: { id: 'child-6', grade: 6, name: 'Synth G6', role: 'child' },
                revision: 1, highestServerRev: 1, seq: 3,
                envelope: { version: 1, core: null, all: { house: { coins: 99, own: {}, put: {}, wear: {}, q: {}, m: {}, day: { date: today(), coins: 0, q: {}, games: {}, run: 0 } } } },
                events: [], sentEventIds: [], pending: null, at: Math.floor(Date.now()/1000), writtenAt: Date.now()
            };
            localStorage.setItem('nileAccount.v1.tab.old-g6.g6.child-6', JSON.stringify(j6));
        }""")
        ui_auth(pjr, 'login', 5, 'synth-g5', 'pass-g5-test')
        wait_for(pjr, "NileAccount.isSignedIn() && NileAccount.getState().state === 'synced'")
        pjr.locator('#nileAcctDialog .na-close').click()
        check('journal discovery strictly ignores other-profile journals', pjr.evaluate("NileAccount.getState().state === 'synced' && !!localStorage.getItem('nileAccount.v1.tab.old-g6.g6.child-6')"))
        ctx_jr.set_offline(True)
        pjr.evaluate("window.dispatchEvent(new Event('offline'))")
        jr_base = pjr.evaluate('clubBank.coins')
        # Create overlapping tab divergence -> shared cache gets jr_base+100, tab journal gets jr_base+200 + event.
        pjr.evaluate("""(base) => {
            const k = 'nileAccount.v1.cache.g5.child-5';
            const c = JSON.parse(localStorage.getItem(k));
            c.writer = 'jr-tab2';
            c.seq = (c.seq || 0) + 1;
            c.writtenAt = Date.now() + 1000;
            c.envelope.all.house.coins = base + 100;
            localStorage.setItem(k, JSON.stringify(c));
            clubBank.answer({game:'kit', id:'jr-keep-a', right:true, ms:3000});
            clubBank.answer({game:'kit', id:'jr-keep-b', right:true, ms:3000});
            NileAccount.recordEvent({id:'ev-jrec-keep', kind:'lesson', action:'completed', code:'lesson:ar03', label:'Journal Keep'});
        }""", jr_base)
        # Immediate reload: recovered journal MUST re-surface tab-conflict with shared cache untouched (jr_base+100)!
        pjr.reload(wait_until='domcontentloaded')
        wait_for(pjr, "NileAccount.isSignedIn() && NileAccount.getState().state === 'tab-conflict'")
        check('reload re-presents divergent journal conflict without overwriting shared cache',
              pjr.evaluate("clubBank.coins") == jr_base + 100
              and pjr.evaluate("JSON.parse(localStorage.getItem('nileAccount.v1.cache.g5.child-5')).envelope.all.house.coins") == jr_base + 100)
        pjr.locator('#naStatusBtn').click()
        check('recovered tab-conflict offers Export other tab backup button',
              pjr.get_by_role('button', name='Export other tab backup').is_visible())
        pjr.get_by_role('button', name='Keep this tab’s progress').click()
        pjr.get_by_role('button', name='Yes, keep this tab').click()
        wait_for(pjr, "NileAccount.getState().state !== 'tab-conflict'")
        pjr.locator('#nileAcctDialog .na-close').click()
        check('Keep after reload preserves shared cache coins, safety-backups journal coins, unions event, clears journal',
              pjr.evaluate("""(base) => {
                  const c = JSON.parse(localStorage.getItem('nileAccount.v1.cache.g5.child-5'));
                  const leftG5 = Object.keys(localStorage).some(x => x.startsWith('nileAccount.v1.tab.') && x.endsWith('.g5.child-5'));
                  return c.envelope.all.house.coins === base + 100
                      && c.backupSafety?.envelope?.all?.house?.coins === base + 200
                      && c.events.some(e => e.id === 'ev-jrec-keep')
                      && !leftG5;
              }""", jr_base))
        # Opposite direction after immediate reload: Load other tab's progress!
        pjr.evaluate("""(base) => {
            const k = 'nileAccount.v1.cache.g5.child-5';
            const c = JSON.parse(localStorage.getItem(k));
            const j = {
                v: 1, tabId: 'jr-load-tab',
                profile: { id: 'child-5', grade: 5, name: 'Synth G5', role: 'child' },
                revision: c.revision, highestServerRev: c.highestServerRev || c.revision, seq: (c.seq || 0) + 2,
                envelope: JSON.parse(JSON.stringify(c.envelope)),
                events: [{ id: 'ev-jrec-load', kind: 'lesson', action: 'completed', code: 'lesson:ar05', label: 'Journal Load' }],
                sentEventIds: [], pending: null, at: Math.floor(Date.now()/1000), writtenAt: Date.now() + 2000
            };
            j.envelope.all.house.coins = base + 300;
            localStorage.setItem('nileAccount.v1.tab.jr-load-tab.g5.child-5', JSON.stringify(j));
        }""", jr_base)
        pjr.reload(wait_until='domcontentloaded')
        wait_for(pjr, "NileAccount.isSignedIn() && NileAccount.getState().state === 'tab-conflict'")
        pjr.locator('#naStatusBtn').click()
        pjr.get_by_role('button', name='Load other tab’s progress').click()
        pjr.get_by_role('button', name='Yes, load other tab').click()
        wait_for(pjr, "NileAccount.getState().state !== 'tab-conflict'")
        pjr.locator('#nileAcctDialog .na-close').click()
        check('Load other after reload adopts journal coins, safety-backups shared cache, unions event, clears journal',
              pjr.evaluate("""(base) => {
                  const c = JSON.parse(localStorage.getItem('nileAccount.v1.cache.g5.child-5'));
                  const leftG5 = Object.keys(localStorage).some(x => x.startsWith('nileAccount.v1.tab.') && x.endsWith('.g5.child-5'));
                  return clubBank.coins === base + 300
                      && c.envelope.all.house.coins === base + 300
                      && c.backupSafety?.envelope?.all?.house?.coins === base + 100
                      && c.events.some(e => e.id === 'ev-jrec-load')
                      && !leftG5;
              }""", jr_base))
        ctx_jr.close()

        # 30. Coordinator Round 3: local-only export + storage full MUST block Replace cloud (no cloud POST!).
        ctx_rg = browser.new_context(viewport={'width': 390, 'height': 844}, has_touch=True)
        route_app(ctx_rg, backend, full_html_web, leaks)
        prg = ctx_rg.new_page()
        prg.goto(CANONICAL + '/', wait_until='domcontentloaded')
        ui_auth(prg, 'login', 5, 'synth-g5', 'pass-g5-test')
        wait_for(prg, "NileAccount.isSignedIn() && NileAccount.getState().state === 'synced'")
        prg.locator('#nileAcctDialog .na-close').click()
        rec_rg = backend.saves[(5, 'child-5')]
        rec_rg['revision'] += 1
        rec_rg['data'] = json.loads(json.dumps(rec_rg['data']))
        rec_rg['data']['all']['house']['coins'] = 88
        rec_rg['updatedAt'] = int(time.time())
        prg.evaluate("clubBank.answer({game:'kit', id:'rg-local', right:true, ms:3000}); NileAccount.syncNow()")
        wait_for(prg, "NileAccount.getState().state === 'conflict'")
        prg.locator('#naStatusBtn').click()
        wait_for(prg, "!!document.querySelector('button.na-btn-danger') && !document.querySelector('button.na-btn-danger').disabled")
        # Now simulate storage full before export -> local export MUST NOT unlock Replace cloud!
        prg.evaluate("""() => {
            window._origSetRg = Storage.prototype.setItem;
            Storage.prototype.setItem = function(k, v) {
                if (k.startsWith('nileAccount.v1.cache.')) throw new DOMException('Full', 'QuotaExceededError');
                return window._origSetRg.call(this, k, v);
            };
        }""")
        posts_before_rg = backend.save_attempts
        prg.get_by_role('button', name='1. Export local backup first').click()
        check('local-only export with storage full keeps Replace cloud disabled and sends ZERO POSTs',
              prg.get_by_role('button', name='3. Replace cloud with this device').is_disabled()
              and backend.save_attempts == posts_before_rg)
        prg.get_by_role('button', name='Export cloud copy').click()
        check('Export cloud copy explicitly records remoteExportedRevision for displayed revision',
              not prg.get_by_role('button', name='3. Replace cloud with this device').is_disabled()
              and backend.save_attempts == posts_before_rg)
        prg.evaluate("() => { Storage.prototype.setItem = window._origSetRg; }")
        ctx_rg.close()

        # 31. Coordinator Round 3: flushSave fails closed if persisting pending.attempted=true fails (ZERO POST save!).
        ctx_fa = browser.new_context(viewport={'width': 390, 'height': 844}, has_touch=True)
        route_app(ctx_fa, backend, full_html_web, leaks)
        pfa = ctx_fa.new_page()
        pfa.goto(CANONICAL + '/', wait_until='domcontentloaded')
        ui_auth(pfa, 'login', 5, 'synth-g5', 'pass-g5-test')
        wait_for(pfa, "NileAccount.isSignedIn() && NileAccount.getState().state === 'synced'")
        pfa.locator('#nileAcctDialog .na-close').click()
        pfa.evaluate("clubBank.answer({game:'kit', id:'fa-pend', right:true, ms:3000})")
        fa_coins = pfa.evaluate('clubBank.coins')
        pfa.evaluate("""() => {
            window._origSetFa = Storage.prototype.setItem;
            Storage.prototype.setItem = function(k, v) {
                if (k.startsWith('nileAccount.v1.cache.')) throw new DOMException('Full', 'QuotaExceededError');
                return window._origSetFa.call(this, k, v);
            };
        }""")
        attempts_before_fa = backend.save_attempts
        pfa.evaluate("NileAccount.syncNow()")
        pfa.wait_for_timeout(200)
        check('flushSave fails closed with ZERO POSTs when attempted write fails and retains in-memory snapshot',
              backend.save_attempts == attempts_before_fa
              and pfa.evaluate("NileAccount.getState().localWriteFailed === true && NileAccount.getState().state === 'error' && clubBank.coins === " + str(fa_coins)))
        pfa.evaluate("() => { Storage.prototype.setItem = window._origSetFa; }")
        ctx_fa.close()

        # 32. Neon review: a denied browser storage getter must not abort guest boot or saves.
        denied = browser.new_context(viewport={'width':390,'height':844})
        route_app(denied, backend, full_html_web, leaks)
        pd = denied.new_page()
        pd.add_init_script("""() => { for(const n of ['localStorage','sessionStorage']) Object.defineProperty(window,n,{configurable:true,get(){throw new DOMException('denied','SecurityError')}}); }""")
        requests_before=len(backend.requests)
        pd.goto(CANONICAL+'/',wait_until='domcontentloaded')
        check('denied storage getters keep guest boot available', pd.evaluate("!!window.NileAccount && !NileAccount.isSignedIn()"))
        pd.evaluate("clubBank.answer({game:'kit',id:'denied-storage',right:true,ms:3000})")
        check('denied storage guest action stays in memory without API calls', pd.evaluate('clubBank.coins===100') and len(backend.requests)==requests_before)
        denied.close()

        # 33. Neon review: clean-cache telemetry queue must survive a competing tab write.
        ce=browser.new_context(viewport={'width':390,'height':844})
        route_app(ce,backend,full_html_web,leaks)
        pe=ce.new_page();pe.goto(CANONICAL+'/',wait_until='domcontentloaded')
        ui_auth(pe,'login',5,'synth-g5','pass-g5-test');wait_for(pe,"NileAccount.isSignedIn() && NileAccount.getState().state==='synced'")
        pe.locator('#nileAcctDialog .na-close').click();ce.set_offline(True)
        pe.evaluate("""() => { window.dispatchEvent(new Event('offline')); NileAccount.recordEvent({id:'ev-storage-t1',kind:'lesson',action:'completed',code:'lesson:ar02',label:'Queued in clean tab'}); const k='nileAccount.v1.cache.g5.child-5',c=JSON.parse(localStorage.getItem(k)); c.writer='t2-storage-event'; c.seq++;c.writtenAt=Date.now()+2000;c.envelope.all.house.coins+=5;c.events=[];const v=JSON.stringify(c);localStorage.setItem(k,v);window.dispatchEvent(new StorageEvent('storage',{key:k,newValue:v,storageArea:localStorage})); }""")
        check('clean local telemetry is durably journaled before adopting competing progress', pe.evaluate("NileAccount.getState().state==='tab-conflict' && Object.keys(localStorage).some(k=>k.startsWith('nileAccount.v1.tab.') && JSON.parse(localStorage.getItem(k)).events.some(e=>e.id==='ev-storage-t1'))"))
        pe.locator('#naStatusBtn').click();pe.get_by_role('button',name='Load other tab’s progress').click();pe.get_by_role('button',name='Yes, load other tab').click()
        check('explicit conflict resolution retains queued telemetry union', pe.evaluate("JSON.parse(localStorage.getItem('nileAccount.v1.cache.g5.child-5')).events.some(e=>e.id==='ev-storage-t1')"))
        ce.close()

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
