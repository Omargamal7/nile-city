"""The website: opens small, saves itself, then works with the server switched off, and takes a new version.

Run build.py and web_build.py first. Usage: python3 webtest.py [folder for pictures]
"""
import functools, http.server, os, shutil, sys, tempfile, threading, time
from pathlib import Path
from playwright.sync_api import sync_playwright
site = Path(__file__).resolve().parent.parent / 'site'
pics = Path(sys.argv[1]) if len(sys.argv) > 1 else None
port = int(os.environ.get('PORT2', 3178))

lost = set()
update_losses = 0
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
    def do_GET(self):
        global update_losses
        if self.path == '/a/newrecording.mp3' and update_losses < 3:
            update_losses += 1
            self.send_error(503, 'temporary loss during update')
            return
        # A weak Wi-Fi: during the first saving every 200th recording gets no answer the first time.
        if lossy and '/a/' in self.path and int(self.path[-8:-4], 16) % 200 == 0 and self.path not in lost:
            lost.add(self.path); self.close_connection = True; return
        super().do_GET()
class Server(http.server.ThreadingHTTPServer):
    def handle_error(self, *a): pass
def serve(folder):
    s = Server(('127.0.0.1', port), functools.partial(Quiet, directory=str(folder)))
    threading.Thread(target=s.serve_forever, daemon=True).start()
    return s
def stop(s):
    s.shutdown(); s.server_close()

errors = []; lossy = False
with sync_playwright() as p, tempfile.TemporaryDirectory() as tmp:
    c = p.chromium.launch_persistent_context(tmp + '/user', executable_path=os.environ.get('CHROMIUM') or None,
        viewport={'width': 412, 'height': 915}, has_touch=True, is_mobile=True, args=['--autoplay-policy=no-user-gesture-required'])
    def tab():
        t = c.new_page()
        t.on('pageerror', lambda e: errors.append(str(e)))
        t.on('console', lambda m: errors.append(m.text) if m.type == 'error' and 'ERR_' not in m.text else None)
        return t
    g = tab()
    url = f'http://127.0.0.1:{port}/'
    version = lambda: g.evaluate("document.querySelector('meta[name=nile-version]').content")
    def until(test, timeout):
        # Playwright's own wait needs eval, which the page forbids.
        end = time.time() + timeout / 1000
        while True:
            try:
                if g.evaluate(test): return
            except Exception as e:
                if 'navigation' not in str(e) and 'destroyed' not in str(e): raise
            if time.time() > end:
                print('state', g.evaluate("navigator.serviceWorker.getRegistration().then(async r=>[r.installing?.state,r.waiting?.state,r.active?.state,await caches.keys(),JSON.stringify(web)])"))
                raise SystemExit('waited too long: ' + test)
            time.sleep(.25)
    def sound(key, at=0):
        """Plays one recording and returns [seconds played from the start point, its length]."""
        return g.evaluate("""([k,at])=>new Promise((ok,no)=>{const a=new Audio(tracks[k].audio);a.currentTime=at
          a.onerror=()=>no(Error('cannot play '+k+' '+a.error.message));setTimeout(()=>no(Error('silent '+k)),8000)
          a.ontimeupdate=()=>{if(a.currentTime>at+.1){ok([a.currentTime-at,a.duration]);a.pause()}};a.play()})""", [key, at])
    s = serve(site)
    g.goto(url)
    first = version()
    keys = g.evaluate("Object.keys(tracks)")
    pilot = [k for k in keys if '-pilot-' in k]
    sound(pilot[0])                       # from the server, before anything is saved
    lossy = True
    until("document.querySelector('.offlineLine')?.textContent.startsWith('Saving')", timeout=60000)
    if pics: g.locator('.offlineLine').scroll_into_view_if_needed(); g.screenshot(path=pics / 'web-saving.png')
    until("document.querySelector('.offlineLine')?.textContent.startsWith('Saved')", timeout=240000)
    if pics: g.screenshot(path=pics / 'web-saved.png')
    g.evaluate("localStorage.setItem('webtest','kept')")
    lossy = False
    assert lost, 'no download was lost, so nothing was tested'
    print(f'ok  saved on the device, although {len(lost)} downloads were lost')

    stop(s)
    g.goto(url)
    assert version() == first
    until("document.querySelector('.offlineLine')?.textContent.startsWith('Saved')", timeout=20000)
    for k in [pilot[0], pilot[-1], next(k for k in keys if '-w' in k), next(k for k in keys if 'pass' in k), 'en-0-0-0' if 'en-0-0-0' in keys else keys[-1]]:
        sound(k)
    far = sound(pilot[3], 1)              # a jump into the middle, as the lessons do
    assert far[1] > 1, far
    g.evaluate("houseGo('spot-the-foul')")
    frame = g.frame_locator('iframe')
    frame.locator('button').first.wait_for(timeout=15000)
    g.goto(url + 'index.html?from=home')
    assert version() == first
    print('ok  works without internet')

    # A new version: another page, one new recording and one that is gone.
    new = Path(tmp) / 'new'
    shutil.copytree(site, new)
    old_name = g.evaluate("k=>tracks[k].audio", pilot[0])
    data = (new / old_name).read_bytes() + b'\0' * 64
    (new / 'a' / 'newrecording.mp3').write_bytes(data)
    (new / old_name).unlink()
    for f in ('index.html', 'sw.js'):
        t = (new / f).read_text().replace(first, 'secondversion')
        (new / f).write_text(t.replace(old_name[2:-4], 'newrecording'))
    s = serve(new)
    g.goto(url)
    g.evaluate("web.touched=true")        # he is already playing: nothing changes under his hands
    # Drive Chromium's actual update check now, rather than relying on its background schedule.
    g.evaluate("navigator.serviceWorker.getRegistration().then(r=>r.update())")
    until("navigator.serviceWorker.getRegistration().then(async r=>!r.installing&&r.active?.state==='activated'&&(await caches.keys()).includes('nile-page-secondversion')&&!!await caches.match(location.origin+'/a/newrecording.mp3'))", timeout=90000)
    assert update_losses == 3, 'update losses were not exercised'
    assert version() == first
    assert g.evaluate("u=>caches.match(u).then(r=>!!r)", url + old_name), 'old audio was removed during play'
    sound(pilot[0])
    print('ok  recovered update after three transient audio failures while old game stayed open')
    g.close(); g = tab()                  # he closes the game and opens it again
    g.goto(url)
    until("document.querySelector('meta[name=nile-version]').content==='secondversion'", timeout=60000)
    until("document.querySelector('.offlineLine')?.textContent.startsWith('Saved')", timeout=20000)
    stop(s)
    g.goto(url)
    assert version() == 'secondversion'
    assert g.evaluate("k=>tracks[k].audio", pilot[0]) == 'a/newrecording.mp3'
    sound(pilot[0])
    assert g.evaluate("localStorage.getItem('webtest')") == 'kept'
    assert not g.evaluate("u=>caches.match(u).then(r=>!!r)", url + old_name), 'the old recording is still kept'
    print('ok  takes a new version')
    c.close()
for e in errors: print('NOT OK ', e)
sys.exit(1 if errors else 0)
