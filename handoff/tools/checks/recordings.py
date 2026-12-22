"""Decodes every recording inside the built full game and checks that each one contains sound. Needs ffmpeg. About half a minute.
    python3 recordings.py
"""
import array, base64, concurrent.futures as cf, mmap, re, subprocess
from pathlib import Path

PAGE = Path(__file__).resolve().parents[3] / 'midterm/build/index.html'

def one(clip):
    name, start, end = clip
    run = subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', 'pipe:0', '-f', 's16le', '-ar', '8000', '-ac', '1', '-'],
                         input=base64.b64decode(page[start:end]), capture_output=True)
    sound = array.array('h', run.stdout)
    return name, len(sound) / 8000, max(map(abs, sound)) if sound else 0, run.stderr[:60]

with open(PAGE, 'rb') as f:
    page = mmap.mmap(f.fileno(), 0, access=mmap.ACCESS_READ)
    clips = [(m[1].decode(), m.start(2), m.end(2)) for m in
             re.finditer(rb'"([\w.-]+)":\s*\{(?:"text":"(?:[^"\\]|\\.)*",)?"audio":"([A-Za-z0-9+/=]{200,})"', page)]
    with cf.ThreadPoolExecutor(6) as pool:
        results = list(pool.map(one, clips))
bad = [r for r in results if r[1] < .3 or r[2] < 300 or r[3]]     # shorter than 0.3 seconds, silent, or damaged
print('recordings', len(results), '| different names', len({r[0] for r in results}), '| bad', len(bad), bad[:5], '| minutes', round(sum(r[1] for r in results) / 60, 1))
