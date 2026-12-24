"""Makes the website from the finished game: the same page, with the recordings beside it.

The one-file game carries 2,600 recordings inside the page (about 110 MB). The website page is about
11 MB, plays the recordings from the folder a/ and keeps all of it on the device (web/sw.js).
Run build.py first. Result: midterm/site/.
"""
import base64, hashlib, re, shutil
from pathlib import Path
r = Path(__file__).resolve().parent
site = r / 'site'
if site.exists():
    shutil.rmtree(site)
(site / 'a').mkdir(parents=True)
page = (r / 'build' / 'index.html').read_text()

def sub(old, new, times=1):
    global page
    assert page.count(old) == times, (old[:60], page.count(old))
    page = page.replace(old, new)

names, size = {}, 0
def out(m):
    global size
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
sub("media-src data:;", "media-src 'self' data:; worker-src 'self'; manifest-src 'self';")
sub('<meta charset="utf-8">', '<meta charset="utf-8"><meta name="nile-version" content="@VERSION@"><link rel="manifest" href="manifest.webmanifest"><link rel="icon" href="icon-192.png"><link rel="apple-touch-icon" href="icon-192.png">')
sub("img-src data:;", "img-src 'self' data:;")
sub('\nhome()\n</script>', '\n' + (r / 'web' / 'offline.js').read_text().replace('@MB@', str(round(size / 1e6))) + '\nhome()\n</script>')
worker = (r / 'web' / 'sw.js').read_text()
# The recordings of the lessons come first.
order = sorted(names, key=lambda k: (not names[k], k))
version = hashlib.sha256((page + worker + ' '.join(order)).encode()).hexdigest()[:12]
(site / 'index.html').write_text(page.replace('@VERSION@', version))
(site / 'sw.js').write_text(worker.replace('@VERSION@', version).replace('@SOUNDS@', ' '.join(order)))
for f in ('manifest.webmanifest', 'icon-192.png', 'icon-512.png'):
    shutil.copyfile(r / 'web' / f, site / f)
for f in ('Nile-City-Two-Lessons.html', 'Read-me.txt', 'Coverage.csv'):
    shutil.copyfile(r / 'build' / f, site / f)
print('website', version, (site / 'index.html').stat().st_size, 'bytes;', n, 'recordings,', len(order), 'files,', size, 'bytes')
