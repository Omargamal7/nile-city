"""Verified new Arabic narration coverage, exact published/embedded bytes and real browser playback.
Run after full build.py + web_build.py. Synthetic local file/site only; no real accounts.
NILE_ARABIC_SITE / NILE_ARABIC_OFFLINE may point to source-derived isolated candidate fixtures.
"""
from pathlib import Path
import os,sys,json,hashlib,base64,threading,http.server,socketserver,functools
from decimal import Decimal, ROUND_HALF_UP
from playwright.sync_api import sync_playwright
ROOT=Path(os.getenv('NILE_ARABIC_ROOT') or Path(__file__).resolve().parents[2]).resolve()
SITE=Path(os.getenv('NILE_ARABIC_SITE') or ROOT/'midterm/site/index.html').resolve()
OFFLINE=Path(os.getenv('NILE_ARABIC_OFFLINE') or ROOT/'midterm/build/index.html').resolve()
manifest=Path(os.getenv('NILE_ARABIC_MANIFEST') or ROOT/'handoff/g5-arabic-parsing-narration-manifest.json')
audio=Path(os.getenv('NILE_ARABIC_AUDIO') or ROOT/'midterm/packs/g5t1/audio')
D=json.loads(manifest.read_text());rows=D['entries'];assert len(rows)==34 and len({r['key'] for r in rows})==34
assert sum(r['kind']=='ar' for r in rows)==2 and sum(r['kind']=='mixed' for r in rows)==18
sha=lambda b:hashlib.sha256(b).hexdigest()
sys.path.insert(0,str(ROOT/'midterm'));from pilot_build import scene_lesson
words={}
for p in sorted((ROOT/'midterm/packs/g5t1/lessons').glob('ar1[12]-*')):
 _,x=scene_lesson(p);words.update({'en-pilot-'+k:v for k,v in x.items()})
assert words=={r['key']:r['source_text'] for r in rows}
def parse(page,k):
 s=page.read_text();i=s.index(k)+len(k);return json.JSONDecoder().raw_decode(s[i:])[0]
host= parse(SITE,'const tracks=');offline=parse(OFFLINE,'const tracks=')
htimes=parse(SITE,'pairTimes=');otimes=parse(OFFLINE,'pairTimes=')
for r in rows:
 k=r['key'];assert sha(words[k].encode())==r['source_sha256']
 f=audio/(k+'.mp3');assert sha(f.read_bytes())==r['sha256'];assert r['peak_dbfs']<0 and -35<r['rms_dbfs']<-8
 hk=host['mid-'+k]['audio'];assert hk=='a/'+r['sha256'][:12]+'.mp3'
 assert sha((SITE.parent/hk).read_bytes())==r['sha256'];assert sha(base64.b64decode(offline['mid-'+k]['audio']))==r['sha256']
 tk=k.replace('-pilot-','-')
 expected=int((Decimal(str(r['duration_sec']))*1000).quantize(Decimal('1'),rounding=ROUND_HALF_UP))
 assert r['duration_ms']==expected and htimes[tk]==otimes[tk]==expected,(tk,r['duration_sec'],r['duration_ms'],htimes[tk],otimes[tk],expected)
 if not os.getenv('NILE_ARABIC_SITE'):assert r['sha256'][:12] in (SITE.parent/'sw.js').read_text()
print('PASS 34 exact source texts, recorded SHA256, measured timings, web/embedded bytes (full build also SW hashes)',flush=True)
class Handler(http.server.SimpleHTTPRequestHandler):
 def log_message(self,*args):pass
server=socketserver.TCPServer(('127.0.0.1',0),functools.partial(Handler,directory=str(SITE.parent)))
threading.Thread(target=server.serve_forever,daemon=True).start()
url='http://127.0.0.1:'+str(server.server_address[1])+'/'+SITE.name
KEYS=[{'key':'mid-'+r['key'],'duration':r['duration_sec']} for r in rows]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or None,args=['--no-sandbox','--disable-dev-shm-usage','--autoplay-policy=no-user-gesture-required'])
 try:
  for mode,uri in [('hosted',url),('offline',OFFLINE.as_uri())]:
   c=b.new_context(viewport={'width':390,'height':664},has_touch=True,reduced_motion='reduce',service_workers='block')
   p=c.new_page();errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
   p.goto(uri,timeout=60000)
   if mode=='offline':c.set_offline(True)
   # Decode/play all 34 real recordings in sequence, not fake play()/canPlayType().
   results=p.evaluate("""async rows=>{let out=[];for(const r of rows){let a=new Audio(),raw=tracks[r.key].audio;a.src=raw.startsWith('a/')?raw:'data:audio/mpeg;base64,'+raw;a.playbackRate=4;await Promise.race([a.play(),new Promise((_,bad)=>setTimeout(()=>bad(Error(r.key+' play timeout')),6000))]);let end=performance.now()+3000;while(a.currentTime<.06&&performance.now()<end)await new Promise(ok=>setTimeout(ok,30));out.push([r.key,a.duration,a.currentTime]);a.pause();a.removeAttribute('src');a.load()}return out}""",KEYS)
   for (key,d,t),r in zip(results,rows):
    assert key=='mid-'+r['key'] and abs(d-r['duration_sec'])<.15 and t>=.06,(mode,key,d,t,r['duration_sec'])
   # Observe actual lesson and recall read UI media, not only direct clip decode.
   p.evaluate("""()=>{window.readEvents=[];const orig=HTMLMediaElement.prototype.play;HTMLMediaElement.prototype.play=function(...args){const a=this;a.addEventListener('playing',()=>readEvents.push(a.currentSrc||a.src),{once:true});return orig.apply(a,args)}}""")
   for ident in ['ar11','ar12']:
    p.evaluate("id=>{lessonStart(id,'show');pairNoSound=false;pairRate=3}",ident)
    p.locator('#sentenceAction').wait_for();p.locator('#sentenceAction').tap()
    expected=next(r['key'] for r in rows if r['key']=='en-pilot-'+ident+'Show')
    p.wait_for_function("key=>{const a=tracks['mid-'+key].audio;return readEvents.some(s=>s.endsWith(a))}",arg=expected,timeout=25000)
    p.locator('.pair .pkGo').wait_for(timeout=35000)
    p.evaluate("id=>{lessonData(id).finished='2020-01-01';lessonStart(id,'day')}",ident)
    p.locator('.lsPicks button').first.wait_for()
    p.locator('[data-ap="read"]').tap()
    p.wait_for_function("id=>{const a=tracks['mid-en-pilot-'+id+'Later'].audio;return readEvents.some(s=>s.endsWith(a))}",arg=ident,timeout=20000)
    before=p.evaluate("id=>({day:lessonData(id).day||{},coins:clubBank.coins})",ident)
    p.evaluate("()=>arabicPractice.stop()")
    n=p.evaluate("readEvents.length")
    labels=p.locator('.lsPicks button').all_inner_texts()
    p.locator('[data-ap="choices"]').tap()
    # If no device Arabic voice, all choices are uniformly unavailable rather
    # than just the wrong answers. CI has no installed browser voices.
    if not p.evaluate("speechSynthesis?.getVoices().some(v=>v.localService&&/^ar(?:[-_]|$)/i.test(v.lang))"):
     p.wait_for_function("()=>document.querySelector('.apStatus').textContent.includes('Unavailable:')")
     msg=p.locator('.apStatus').inner_text()
     assert all('Choice '+str(i+1) in msg for i in range(len(labels))),(labels,msg)
     assert p.evaluate("readEvents.length")==n,'A recorded choice leaked the answer'
    else:
     # A local native voice is allowed, but no partial pre-recorded choices.
     assert p.evaluate("readEvents.length")==n
    assert p.evaluate("id=>({day:lessonData(id).day||{},coins:clubBank.coins})",ident)==before
    right=p.evaluate("""()=>{const e=lessonPath[0].right;e.scrollIntoView({block:'nearest'});const b=e.getBoundingClientRect();return [b.x+b.width/2,b.y+b.height/2]}""")
    p.touchscreen.tap(*right);assert p.evaluate("id=>!!lessonData(id).day?.date",ident)
    p.locator('.pair .pkGo').wait_for(timeout=12000)
    p.locator('.pair .pkGo').tap()
   assert not errors,errors;c.close();print('PASS',mode,'34 actual recordings start, lesson tap narrates, recall question playback, uniform visible choices, no score from reading',flush=True)
 finally:b.close();server.shutdown();server.server_close()
