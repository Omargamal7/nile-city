from playwright.sync_api import sync_playwright
from pathlib import Path
import json,os,shutil
# Build first: python3 midterm/pilot_small.py
# Optional screenshot directory: PICS=/tmp/whenwhere python3 midterm/qa/whenwheretest.py
root=Path(__file__).resolve().parents[2]
out=Path(os.environ['PICS']) if os.environ.get('PICS') else None
if out: out.mkdir(parents=True,exist_ok=True)
ids=['ar06-time','ar06-place','ar06-winter'];right=[1,4,4];wrong=[4,5,3]
setup="""()=>{window.qaLog=[];let frame=document.createElement('iframe');frame.setAttribute('sandbox','allow-scripts');frame.style.cssText='position:fixed;inset:52px 0 0;width:100%;height:calc(100dvh - 52px);border:0;z-index:99999;background:#333';document.body.append(frame);clubOpen(frame,'tryouts',{start:'mine',saved:shelf().qaMine||null,on:{progress:value=>{shelf().qaMine=value;saveClub()},done:()=>qaLog.push('done')}});window.addEventListener('message',e=>{if(e.data?.event==='answer')qaLog.push([e.data.id,e.data.right])})}"""
def openGame(p,restore=False):
 p.evaluate(setup);p.wait_for_timeout(450);return p.frames[-1]
def state(f):return json.loads(f.evaluate('clubStore.getItem()'))
def sizeCheck(f):
 return f.evaluate("""()=>{const wall=document.querySelector('.wwWall'),q=document.querySelector('.wwJob .q'),bar=document.querySelector('#clubBar').getBoundingClientRect().bottom,h=innerHeight,w=innerWidth;const bs=[...wall.querySelectorAll('button')],seen=(r)=>Math.max(0,Math.min(r.bottom,h)-Math.max(r.top,bar))/Math.max(1,r.height);return {width:document.documentElement.scrollWidth-w,buttons:bs.map(b=>{let r=b.getBoundingClientRect();return [r.width,r.height,seen(r),document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)===b]}),q:seen(q.getBoundingClientRect()),wall:seen(wall.getBoundingClientRect())}}""")
def neutral(f,i):
 assert f.evaluate('club.probe.id')==ids[i]
 assert f.locator('.wwWall .gem,.wwWall .action,.wwResult').count()==0
 expected=['أنتَ','حين','تقِف','حائرًا','أمام','محَلِّ','الزهور'] if i<2 else ['يُسافِرُ','السُّياحُ','إلى','أُسوانَ','شِتاءً.']
 assert f.locator('.wwWall .blk').all_text_contents()==expected
 dims=sizeCheck(f)
 assert dims['width']<=1 and dims['q']>=.95 and dims['wall']>=.95, dims
 assert all(min(r[:2])>=43.5 and r[2]>=.95 and r[3] for r in dims['buttons']),dims
 print('layout',ids[i],dims['width'],len(dims['buttons']),min(x[0] for x in dims['buttons']),min(x[1] for x in dims['buttons']),flush=True)
def play(f,p,w,restore=None,doWrong=True):
 for i,k in enumerate(right):
  neutral(f,i)
  if w==360 and out:p.screenshot(path=str(out/f'phone-{i}-neutral.png'))
  if doWrong:
   before=p.evaluate('clubBank.coins');f.locator(f'.wwWall .blk[data-k="{wrong[i]}"]').tap();assert p.evaluate('clubBank.coins')==before
   assert f.locator(f'.wwWall .blk[data-k="{wrong[i]}"]').is_disabled()
   assert f.locator('.wwJob .fb').inner_text() and f.locator('.wwResult').count()==0
   if i==0 and restore:
    # Reopen complete app, preserved wrong-first status; no extra coin or answer is sent.
    f=restore();assert f.locator(f'.wwWall .blk[data-k="{wrong[i]}"]').is_disabled();assert f.locator('.wwResult').count()==0
   if i==1:
    f.locator('.wwWall .blk[data-k="6"]').tap()
    assert f.locator('.wwWall .blk[data-k="6"]').is_disabled()
    assert f.locator('.wwResult').count()==0
  p.wait_for_timeout(1100)
  f.locator(f'.wwWall .blk[data-k="{k}"]').tap()
  assert f.locator('.wwWall .gem').count()==1 and f.locator('.wwWall .action').count()==1
  assert 'وعلامة نصبه الفتحة' in f.locator('.wwResult .irab').inner_text()
  assert state(f)['runs']['mine']['items'][ids[i]]['first']==(not doWrong)
  if w==360 and out:p.wait_for_timeout(450);p.screenshot(path=str(out/f'phone-{i}-feedback.png'))
  if i==1 and restore:
   before=p.evaluate('clubBank.coins');f=restore()
   assert f.locator('.wwResult').count()==1 and p.evaluate('clubBank.coins')==before
   assert state(f)['runs']['mine']['items'][ids[i]]['first']==(not doWrong)
  f.locator('.wwJob .next').tap();p.wait_for_timeout(150)
 assert f.locator('.end').count()==1
 assert state(f)['games']['mineWhenWhere']['total']==3 
 assert state(f)['games']['mineWhenWhere']['first']==(0 if doWrong else 3)
 return f
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM') or shutil.which('chromium'),args=['--no-sandbox','--disable-features=IsolateSandboxedIframes'])
 url=(root/'Nile-City-Two-Lessons.html').as_uri()
 for w,h in [(360,640),(412,915),(601,962),(962,601),(1366,700)]:
  c=b.new_context(viewport={'width':w,'height':h},has_touch=True,reduced_motion='no-preference' if w==360 else 'reduce');c.set_offline(True);p=c.new_page();errs=[];net=[]
  p.on('pageerror',lambda e:errs.append(str(e)));p.on('request',lambda r:net.append(r.url) if r.url.startswith('http') else None)
  p.goto(url,timeout=30000);p.evaluate('()=>document.fonts.ready');f=openGame(p);f.locator('.wwMode').tap();f.wait_for_selector('.wwJob')
  def restore():
   p.reload(timeout=30000);return openGame(p,True)
  f=play(f,p,w,restore if w==360 else None)
  assert not errs and not net,(errs,net)
  print(w,h,'standalone wrong-first x3, no reveal before correct, persisted game result',state(f)['games']['mineWhenWhere'],flush=True)
  if w==360:
   f.locator('#end-again').tap();f.wait_for_selector('.wwMode');f.locator('.wwMode').tap();f=play(f,p,w,None,False)
   assert p.evaluate('clubBank.coins')>=180
   print('Replay first correct, bank',p.evaluate('clubBank.coins'),flush=True)
  c.close()
 # Route only in browser memory, not committed; test shared lesson door after future integration.
 c=b.new_context(viewport={'width':360,'height':640},has_touch=True,reduced_motion='reduce');c.set_offline(True);p=c.new_page();errs=[];net=[]
 p.on('pageerror',lambda e:errs.append(str(e)));p.on('request',lambda r:net.append(r.url) if r.url.startswith('http') else None);p.goto(url,timeout=30000)
 p.evaluate("""ids=>{lessons.ar06.games=[{game:'mine',items:ids,label:'When? Where?'}];lessonStart('ar06','door')}""",ids)
 p.locator('.pkMenu button').filter(has_text='Word Mine').tap();p.wait_for_selector('.pkRoom iframe');p.wait_for_timeout(350);f=p.frames[-1]
 assert f.evaluate('club.part.items')==ids
 f=play(f,p,360,None,False);f.locator('.cbSchool').tap();p.wait_for_timeout(200)
 assert p.evaluate("()=>lessonData('ar06').at")=='q1'
 assert p.evaluate("()=>!!lessonData('ar06').played[0]") 
 print('Actual AR06 door runtime route fixture -> right-first 3 -> school q1; coin bank',p.evaluate('clubBank.coins'),flush=True);assert not errs and not net,(errs,net)
 c.close();b.close()
