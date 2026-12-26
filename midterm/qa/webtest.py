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
update_losses = {}
page_losses = 0
update_failures = {'/a/newrecording.mp3': 3, '/a/edge-retry.mp3': 4, '/a/edge-fresh-a.mp3': 1}
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
    def end_headers(self):
        # Only the tiny regression fixture needs deterministic networking
        # for the default page request; the full website uses normal caching.
        if Path(self.directory).name.startswith('edge-') and self.path=='/':
            self.send_header('Cache-Control','no-store')
        super().end_headers()
    def do_GET(self):
        global page_losses
        if self.path=='/' and Path(self.directory).name=='edge-two' and not page_losses and self.headers.get('Sec-Fetch-Mode')!='navigate':
            # HTTP headers succeed, but the page body is interrupted. The
            # default rightPage attempt must fall back to a real reload.
            page_losses += 1
            data=(Path(self.directory)/'index.html').read_bytes()
            self.send_response(200)
            self.send_header('Content-Type','text/html')
            self.send_header('Content-Length',str(len(data)))
            self.end_headers()
            self.wfile.write(data[:100])
            self.close_connection=True
            return
        if update_losses.get(self.path, 0) < update_failures.get(self.path, 0):
            update_losses[self.path] = update_losses.get(self.path, 0) + 1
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
    # First rollout: the old deployed client's controllerchange only asks
    # whether to reload. It cannot refill after a failed install.
    g.evaluate("navigator.serviceWorker.removeEventListener('controllerchange',webChanged);navigator.serviceWorker.addEventListener('controllerchange',webNewer)")
    # Drive Chromium's actual update check now, rather than relying on its background schedule.
    g.evaluate("navigator.serviceWorker.getRegistration().then(r=>r.update())")
    until("navigator.serviceWorker.getRegistration().then(async r=>!r.installing&&r.active?.state==='activated'&&(await caches.keys()).includes('nile-page-secondversion')&&!!await caches.match(location.origin+'/a/newrecording.mp3'))", timeout=90000)
    assert update_losses.get('/a/newrecording.mp3') == 3, 'update losses were not exercised'
    assert version() == first
    assert g.evaluate("u=>caches.match(u).then(r=>!!r)", url + old_name), 'old audio was removed during play'
    sound(pilot[0])
    print('ok  recovered first-rollout update after three transient audio failures while old client stayed open')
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

    # Small deterministic fixture for the two failure edges, using the same
    # worker/client templates and genuine MP3s, without re-copying the full site.
    web_source = site.parent / 'web'
    names = [p.stem for p in sorted((site/'a').glob('*.mp3'))[:3]]
    def edge(folder, ver, files):
        folder.mkdir()
        (folder/'a').mkdir()
        for name, source in zip(files, names):
            shutil.copyfile(site/'a'/(source+'.mp3'), folder/'a'/(name+'.mp3'))
        for f in ('manifest.webmanifest','icon-192.png','icon-512.png'):
            shutil.copyfile(site/f, folder/f)
        client = (web_source/'offline.js').read_text().replace('@MB@','1')
        (folder/'index.html').write_text(f'<!doctype html><meta name="nile-version" content="{ver}"><p class="offlineLine"></p><script>'+client+'</script>')
        worker = (web_source/'sw.js').read_text().replace('@OWN@','nile-').replace('@VERSION@',ver).replace('@SOUNDS@',' '.join(files))
        (folder/'sw.js').write_text(worker)
        # Distinct Last-Modified values even if two tiny fixtures are built
        # within a second on a fast runner.
        stamp = time.time()-30+5*('edge-one','edge-two','edge-three').index(ver)
        for f in ('index.html','sw.js'): os.utime(folder/f,(stamp,stamp))
    e1,e2,e3 = [Path(tmp)/n for n in ('edge-one','edge-two','edge-three')]
    edge(e1,'edge-one',names)
    c.close()
    c = p.chromium.launch_persistent_context(tmp+'/edge-user', executable_path=os.environ.get('CHROMIUM') or None,
        viewport={'width':412,'height':915}, has_touch=True, is_mobile=True)
    s = serve(e1)
    g=tab();g.goto(url)
    until("web.left===0",20000)
    g.evaluate("localStorage.setItem('webtest','kept');web.touched=true")
    stop(s)
    edge(e2,'edge-two',['edge-retry',names[1],names[2]])
    s=serve(e2)
    # The old client cannot resume an active new worker. Four failed requests
    # must leave v1 active and complete, never advertise incomplete v2 as saved.
    g.evaluate("navigator.serviceWorker.removeEventListener('controllerchange',webChanged);navigator.serviceWorker.addEventListener('controllerchange',webNewer)")
    g.evaluate("navigator.serviceWorker.getRegistration().then(r=>r.update()).catch(()=>{})")
    end=time.time()+20000/1000
    while update_losses.get('/a/edge-retry.mp3',0)<4 and time.time()<end: time.sleep(.1)
    assert page_losses==1, 'page-body interruption was not exercised'
    assert update_losses.get('/a/edge-retry.mp3')==4
    until("navigator.serviceWorker.getRegistration().then(async r=>!r.installing&&!r.waiting&&(await caches.keys()).includes('nile-page-edge-one')&&!(await caches.keys()).includes('nile-page-edge-two'))",20000)
    assert version()=='edge-one'
    assert g.evaluate("u=>caches.match(u).then(Boolean)",url+'a/'+names[0]+'.mp3')
    stop(s);g.goto(url)
    assert version()=='edge-one'
    until("web.left===0",20000)
    assert g.evaluate("localStorage.getItem('webtest')")=='kept'
    s=serve(e2)
    g.evaluate("web.touched=true")
    g.evaluate("navigator.serviceWorker.getRegistration().then(r=>r.update())")
    until("navigator.serviceWorker.getRegistration().then(async r=>!r.installing&&r.active?.state==='activated'&&(await caches.keys()).includes('nile-page-edge-two')&&!!await caches.match(location.origin+'/a/edge-retry.mp3'))",20000)
    assert version()=='edge-one'
    g.close();g=tab();g.goto(url)
    until("webVersion==='edge-two'&&web.left===0",20000)
    stop(s);g.goto(url)
    assert version()=='edge-two'
    print('ok  interrupted page body retried; failed small audio update kept old offline version; later update recovered')
    # Two thirds of the sounds are new, so install doesn't prefetch them.
    # The fixed old page must refill under the new worker without reloading.
    edge(e3,'edge-three',['edge-fresh-a','edge-fresh-b',names[2]])
    s=serve(e3);g.evaluate("web.touched=true")
    g.evaluate("navigator.serviceWorker.getRegistration().then(r=>r.update())")
    until("navigator.serviceWorker.getRegistration().then(async r=>!r.installing&&r.active?.state==='activated'&&(await caches.keys()).includes('nile-page-edge-three')&&!!await caches.match(location.origin+'/a/edge-fresh-a.mp3')&&!!await caches.match(location.origin+'/a/edge-fresh-b.mp3'))",20000)
    assert update_losses.get('/a/edge-fresh-a.mp3')==1
    assert version()=='edge-two'
    assert g.evaluate("u=>caches.match(u).then(Boolean)",url+'a/edge-retry.mp3')
    g.close();g=tab();g.goto(url)
    until("webVersion==='edge-three'&&web.left===0",20000)
    stop(s);g.goto(url)
    assert version()=='edge-three'
    assert g.evaluate("localStorage.getItem('webtest')")=='kept'
    assert not g.evaluate("u=>caches.match(u).then(Boolean)",url+'a/edge-retry.mp3')
    print('ok  touched current client refilled a large update and reopened offline')
    c.close()
for e in errors: print('NOT OK ', e)
sys.exit(1 if errors else 0)
