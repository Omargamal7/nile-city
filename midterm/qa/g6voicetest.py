"""Grade 6 Science/Maths and English narration provenance and optional built-format checks.
Run: python3 midterm/qa/g6voicetest.py [SITE] (build.py g6t1 first for SITE).
These checks verify files and scripts, not human pronunciation.
"""
from pathlib import Path
import os, sys, json, hashlib, base64
os.environ['PACK']='g6t1'
ROOT=Path(__file__).resolve().parents[2]
sys.path.insert(0,str(ROOT/'midterm'))
from pilot_build import lesson_folders,lesson_id,scene_lesson
sha=lambda b:hashlib.sha256(b).hexdigest()
manifest=json.loads((ROOT/'handoff/g6-scimath-narration-manifest.json').read_text())
rows=manifest['clips'];by={r['key']:r for r in rows}
assert len(rows)==len(by)==manifest['clip_count']==563
assert sum(r['reuse_original_bytes'] for r in rows)==manifest['original_master_bytes_retained']==549
actual={};files=set();digests=set();audio=ROOT/'midterm/packs/g6t1/audio'
lessons=[p for p in lesson_folders() if lesson_id(p).startswith(('g6sc','m6'))]
assert len(lessons)==46
for p in lessons:
 _,en=scene_lesson(p);source=p/'lesson.json'
 for key,text in en.items():
  r=by[key];assert key not in actual;actual[key]=text
  assert str(source.relative_to(ROOT))==r['source']
  assert sha(source.read_bytes())==r['source_sha256'],('source provenance',key)
  assert sha(text.encode())==r['display_text_sha256'],('display text',key)
  assert sha(r['spoken_text'].encode())==r['spoken_text_sha256'],('recording script',key)
  assert r['clip_filename']==f'en-pilot-{key}.mp3'
  f=audio/r['clip_filename'];b=f.read_bytes();files.add(f.name);digests.add(sha(b))
  assert len(b)==r['bytes'] and sha(b)==r['mp3_sha256'],('audio bytes',key)
  assert r['codec']=='mp3' and r['sample_rate']==22050 and r['channels']==1
  assert .25<r['duration_s']<180 and r['peak_dbfs']<0 and len(b)<25*1024*1024
assert set(actual)==set(by)
english=json.loads((ROOT/'handoff/g6-english-voice.json').read_text())
assert english['model_sha256']==manifest['model_sha256']
scripts={}
for folder in lesson_folders():
 if lesson_id(folder).startswith('E6'):
  _,lines=scene_lesson(folder)
  assert scripts.keys().isdisjoint(lines)
  scripts.update(lines)
assert scripts.keys()==english['clips'].keys() and len(scripts)==920 and len(set(scripts.values()))==595
times=json.loads((audio.parent/'pilot/pair_times.json').read_text())
assert set(times)=={'en-'+key for key in scripts}
seen={}
for key,text in scripts.items():
 display,digest=english['clips'][key]
 assert display==sha(text.encode()),key
 f=audio/f'en-pilot-{key}.mp3'
 assert sha(f.read_bytes())==digest,key
 files.add(f.name)
 ms=times['en-'+key]
 assert 250<ms<180000 and seen.setdefault(text,(digest,ms))==(digest,ms),key
 by[key]={'mp3_sha256':digest}
assert len({d for d,_ in seen.values()})==595
assert set(f.name for f in audio.glob('en-pilot-*.mp3'))==files
print('PASS: 23 English lessons, 920 matched cues and 595 distinct recordings')
assert len(digests)==manifest['unique_audio_blobs']==506
print('PASS: 46 lessons, 563 source/voice keys, 506 exact unique MP3 hashes, 549 original unchanged')
def tracks(p):
 src=p.read_text();pos=src.index('const tracks=')+len('const tracks=');return json.JSONDecoder().raw_decode(src[pos:])[0]
if len(sys.argv)>1:
 site=Path(sys.argv[1]).resolve()/'g6t1';standalone=ROOT/'midterm/build/g6t1/index.html'
 host=tracks(site/'index.html');offline=tracks(standalone)
 for page in (site/'index.html',standalone):
  assert json.JSONDecoder().raw_decode(page.read_text().split('pairTimes=',1)[1])[0]==times
 for key,r in by.items():
  k='mid-en-pilot-'+key;relative=host[k]['audio'];assert relative=='a/'+r['mp3_sha256'][:12]+'.mp3'
  assert sha((site/relative).read_bytes())==r['mp3_sha256']
  assert sha(base64.b64decode(offline[k]['audio']))==r['mp3_sha256']
 worker=(site/'sw.js').read_text();assert all(r['mp3_sha256'][:12] in worker for r in by.values())
 assert all(f.stat().st_size<=25*1024*1024 for f in site.rglob('*') if f.is_file() and f.name!='Nile-City-Two-Lessons.html')
 print('PASS: all 1483 hosted/standalone hashes; hashed files in offline worker; all served assets ≤25MiB excluding standalone GitHub download')
