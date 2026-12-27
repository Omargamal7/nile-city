"""Makes the website from the finished game: the same page, with the recordings beside it.

The one-file game carries 2,600 recordings inside the page (about 110 MB). The website page is about
11 MB, plays the recordings from the folder a/ and keeps all of it on the device (web/sw.js).
Run build.py first. Result: midterm/site/, with the start pack at the top and every other ready pack in a folder with its name.
The packs link to each other on the home screen. They share the player, the coins and the clubhouse, because it is one website.
"""
import base64, hashlib, json, os, re, shutil
from pathlib import Path
from packs import START, every, load, out_dir
r = Path(__file__).resolve().parent
SITE = Path(os.getenv('SITE') or r / 'site')   # the test of two packs builds its website somewhere else
if SITE.exists():
    shutil.rmtree(SITE)

def scope_guest(page, c, lite=False):
    """Canonical-only grade-scoped guest keys; both downloadable and hosted fallback stay compatible."""
    def sub(old, new):
        nonlocal page
        assert page.count(old) == 1, (old, page.count(old))
        page = page.replace(old, new)
    guest = (r / 'web' / 'guest-grade.js').read_text()
    for marker, value in {'@GRADE@': c['grade'], '@PACK@': c['id'], '@FIRST@': c['first'], '@GAMES@': c['games']}.items():
        guest = guest.replace(marker, json.dumps(value))
    prefix = 'nilePilot.' if lite else 'nileClub.extra.'
    sub("localStorage.getItem('" + prefix + "'+p)", "gradeGuestRead('" + prefix + "',p)")
    sub("localStorage.setItem('" + prefix + "'+player,", "localStorage.setItem(gradeGuestKey('" + prefix + "',player),")
    if lite:
        sub("const getClubData=", guest + "\nconst getClubData=")
    else:
        sub("localStorage.getItem(key(p))", "gradeGuestRead('nileClub.v1.',p)")
        sub("const key=p=>'nileClub.v1.'+p", guest + "\nconst key=p=>gradeGuestKey('nileClub.v1.',p)")
    return page

def make(pack):
    site = SITE if pack == START else SITE / pack
    (site / 'a').mkdir(parents=True)
    page = (out_dir(pack) / 'index.html').read_text()

    def sub(old, new, times=1):
        nonlocal page
        assert page.count(old) == times, (old[:60], page.count(old))
        page = page.replace(old, new)

    names, size = {}, 0
    def out(m):
        nonlocal size
        raw = base64.b64decode(m[2])
        name = hashlib.sha256(raw).hexdigest()[:12]
        if name not in names:
            names[name] = '-pilot-' in m[1]
            (site / 'a' / (name + '.mp3')).write_bytes(raw)
            size += len(raw)
        elif '-pilot-' in m[1]:
            names[name] = True
        return m[1] + 'a/' + name + '.mp3"'
    page, n = re.subn(r'("[^"]{1,80}":\{(?:"text":"(?:[^"\\]|\\.)*",)?"audio":")([A-Za-z0-9+/=]{1000,})"', out, page)
    left = re.search(r'"audio":"[A-Za-z0-9+/=]{1000,}', page)
    assert not left, 'a recording is still inside the page'
    sub("playerAudio.src='data:audio/mpeg;base64,'+", 'playerAudio.src=', 2)
    sub("media-src data:;", "connect-src 'self' https://g5a.pages.dev https://g6f.pages.dev; media-src 'self' data:; worker-src 'self'; manifest-src 'self';")
    sub('<meta charset="utf-8">', '<meta charset="utf-8"><meta name="nile-version" content="@VERSION@"><link rel="manifest" href="manifest.webmanifest"><link rel="icon" href="icon-192.png"><link rel="apple-touch-icon" href="icon-192.png">')
    sub("img-src data:;", "img-src 'self' data:;")
    sub('\nhome()\n</script>', '\n' + (r / 'web' / 'offline.js').read_text().replace('@MB@', str(round(size / 1e6))) + '\nhome()\n</script>')
    page = scope_guest(page, load(pack))
    others = [{'name': load(i)['name'], 'href': ('' if pack == START else '../') + ('./' if i == START else i + '/')} for i in every() if i != pack]
    sub('const courseOthers=[]', 'const courseOthers=' + json.dumps(others))
    # Every pack has its own store on the device. The first one keeps the names it always had, so nothing is downloaded again.
    own = 'nile-' if load(pack)['first'] else 'nile-' + pack + '-'
    worker = (r / 'web' / 'sw.js').read_text().replace('@OWN@', own)
    # The recordings of the lessons come first.
    order = sorted(names, key=lambda k: (not names[k], k))
    version = hashlib.sha256((page + worker + ' '.join(order)).encode()).hexdigest()[:12]
    (site / 'index.html').write_text(page.replace('@VERSION@', version))
    (site / 'sw.js').write_text(worker.replace('@VERSION@', version).replace('@SOUNDS@', ' '.join(order)))
    for f in ('icon-192.png', 'icon-512.png'):
        shutil.copyfile(r / 'web' / f, site / f)
    manifest=json.loads((r/'web'/'manifest.webmanifest').read_text())
    manifest['description']='Lessons, games and revision for Grade '+str(load(pack)['grade'])
    if pack != START:
        manifest['name']='Nile City · Grade '+str(load(pack)['grade'])
        manifest['short_name']='Nile City G'+str(load(pack)['grade'])
    (site/'manifest.webmanifest').write_text(json.dumps(manifest,separators=(',',':')))
    for f in ('Nile-City-Two-Lessons.html', 'Read-me.txt', 'Coverage.csv'):
        if (out_dir(pack) / f).exists():
            if f == 'Nile-City-Two-Lessons.html':
                (site / f).write_text(scope_guest((out_dir(pack) / f).read_text(), load(pack), lite=True))
            else:
                shutil.copyfile(out_dir(pack) / f, site / f)
    print('website', pack, version, (site / 'index.html').stat().st_size, 'bytes;', n, 'recordings,', len(order), 'files,', size, 'bytes')

for pack in every():
    make(pack)
