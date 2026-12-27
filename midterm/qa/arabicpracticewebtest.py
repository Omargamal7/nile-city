"""Real canonical website build media path; server confined to loopback."""
import os,threading,time
from functools import partial
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[2];server=ThreadingHTTPServer(('127.0.0.1',0),partial(SimpleHTTPRequestHandler,directory=str(ROOT/'midterm/site')));threading.Thread(target=server.serve_forever,daemon=True).start();url=f'http://127.0.0.1:{server.server_port}/'
try:
 with sync_playwright() as pw:
  b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or None,args=['--no-sandbox','--single-process','--no-zygote']);c=b.new_context(service_workers='block',viewport={'width':390,'height':664},has_touch=True);p=c.new_page();p.add_init_script("""(()=>{window.qaAudio=[];const A=Audio;window.Audio=function(...a){const o=new A(...a);o.addEventListener('playing',()=>qaAudio.push(o.src));return o};window.Audio.prototype=A.prototype})()""");requests=[];p.on('request',lambda r:requests.append(r.url));p.goto(url,wait_until='domcontentloaded');p.evaluate("midLesson('ar10');beginPlay(0)");p.get_by_role('button',name='Read aloud',exact=True).tap();end=time.monotonic()+20
  while time.monotonic()<end and not p.evaluate('qaAudio.length'):p.wait_for_timeout(100)
  media=p.evaluate('qaAudio');assert len(media)==1 and media[0].startswith(url+'a/') and media[0].endswith('.mp3'),media
  assert all(r.startswith(url) or r.startswith('data:') for r in requests),requests
  print('PASS real built website local hashed MP3 plays (no external requests)',flush=True);b.close()
finally:server.shutdown()
