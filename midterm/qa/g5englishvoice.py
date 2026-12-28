"""Check the Grade 5 English recordings against the source and both builds."""
import base64
import hashlib
import json
import os
from pathlib import Path
import sys

os.environ['PACK'] = 'g5t1'
root = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(root / 'midterm'))
from pilot_build import lesson_folders, lesson_id, scene_lesson

def sha(data):
    return hashlib.sha256(data).hexdigest()

pack = root / 'midterm/packs/g5t1'
site = root / 'midterm/site'
manifest = json.loads((root / 'handoff/g5-english-voice.json').read_text())
scripts = {}
for folder in lesson_folders():
    if lesson_id(folder).startswith('e5'):
        _, lines = scene_lesson(folder)
        assert scripts.keys().isdisjoint(lines)
        scripts.update(lines)
assert scripts.keys() == manifest['clips'].keys() and len(scripts) == 685
times = json.loads((pack / 'pilot/pair_times.json').read_text())
seen = {}
for key, text in scripts.items():
    source, digest = manifest['clips'][key]
    assert source == sha(text.encode()), key
    assert sha((pack / 'audio' / f'en-pilot-{key}.mp3').read_bytes()) == digest, key
    ms = times['en-' + key]
    assert 250 < ms < 180000 and seen.setdefault(text, (digest, ms)) == (digest, ms), key
assert len(seen) == len({d for d, _ in seen.values()}) == 502
worker = (site / 'sw.js').read_text()
for page in (site / 'index.html', root / 'midterm/build/index.html'):
    html = page.read_text()
    tracks = json.JSONDecoder().raw_decode(html.split('const tracks=', 1)[1])[0]
    assert json.JSONDecoder().raw_decode(html.split('pairTimes=', 1)[1])[0] == times
    for key, (_, digest) in manifest['clips'].items():
        audio = tracks['mid-en-pilot-' + key]['audio']
        if page.parent == site:
            assert audio == 'a/' + digest[:12] + '.mp3' and digest[:12] in worker
            assert sha((site / audio).read_bytes()) == digest
        else:
            assert sha(base64.b64decode(audio)) == digest
print('PASS: 685 Grade 5 English cues, 502 recordings, hosted and standalone')
