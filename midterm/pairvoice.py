"""Makes the two pair-lesson recordings that are cut or mixed from older ones, and writes the length of every recording the lesson uses.
The other new lines were recorded with handoff/tools/voice/say.py. Needs FFmpeg and numpy:  python3 midterm/pairvoice.py
"""
import json, re, subprocess, sys
from pathlib import Path
import numpy as np
from packs import P as root, r as engine                # PACK=<id> for another pack
audio = root / 'audio'
RATE = 22050
def read(name):
    raw = subprocess.check_output(['ffmpeg', '-loglevel', 'error', '-i', str(audio / (name + '.mp3')), '-f', 's16le', '-ar', str(RATE), '-ac', '1', '-'])
    return np.frombuffer(raw, dtype='int16').astype(float) / 32768
def write(name, sound):
    raw = (np.clip(sound, -.93, .93) * 32767).astype('int16').tobytes()
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 's16le', '-ar', str(RATE), '-ac', '1', '-i', '-', '-b:a', '40k', str(audio / (name + '.mp3'))], input=raw, check=True)
def ramp(n, points):                                   # points are (second, level)
    return np.interp(np.arange(n) / RATE, *zip(*points))

if '--times' not in sys.argv:                          # only the first pack has the pair lesson
    # 1. The first sentence of the page 18 recording: كتب الطالبان رسالتين.
    cut = read('ar-ar18')[:int(3.6 * RATE)]
    write('ar-pilot-pairSentence', cut * ramp(len(cut), [(0, 1), (3.35, 1), (3.55, 0)]))
    # 2. The noisy announcement. The crowd is many of the game's own voices, backwards and on top of each other. It covers only the middle word.
    clean = read('ar-pilot-thank')
    rng = np.random.default_rng(17)
    crowd = np.zeros(len(clean))
    for name in ['ar-ar18', 'ar-pilot-aq1', 'ar-pilot-aq2', 'ar-pilot-pens', 'en-pilot-skyPack', 'en-pilot-skyTrust', 'en-pilot-skyOwn', 'en-pilot-skyLast']:
        voice = read(name)[::-1]
        for _ in range(4):
            speed = rng.uniform(.8, 1.35)
            v = np.interp(np.arange(0, len(voice) - 1, speed), np.arange(len(voice)), voice)
            crowd += np.roll(np.resize(v, len(clean)), rng.integers(len(clean))) * rng.uniform(.6, 1)
    crowd *= .3 / np.sqrt(np.mean(crowd ** 2))
    n = len(clean)
    level = ramp(n, [(0, .06), (.85, .08), (1.08, 1), (1.66, 1), (1.82, .05), (2.7, .02), (n / RATE, 0)])
    voice = ramp(n, [(0, 1), (1.05, 1), (1.12, .1), (1.64, .1), (1.72, 1), (n / RATE, 1)])
    write('ar-pilot-pairNoisy', clean * voice + crowd * level)

# How long each recording is, in milliseconds. If a phone plays no sound at all, the lesson runs on these times.
used = set()
for code in [engine / 'pair.js', *(root / 'lessons').glob('*/lesson.js')]:
    used |= set(re.findall(r"'((?:en|ar)-[A-Za-z0-9]+)'", code.read_text()))
times = {k: round(len(read(k.replace('-', '-pilot-', 1))) / RATE * 1000) for k in sorted(used) if (audio / (k.replace('-', '-pilot-', 1) + '.mp3')).exists()}
(root / 'pilot' / 'pair_times.json').write_text(json.dumps(times, indent=0) + '\n')
print(len(times), 'lengths written')
