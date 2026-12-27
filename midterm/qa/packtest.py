# A second pack: the sample pack is played from its home screen to the backup, then the first pack is opened in the same browser.
#   python3 build.py sample && python3 midterm/qa/packtest.py [folder for pictures]     needs a server for midterm/build
import functools,http.server,os,subprocess,sys,tempfile,threading,time
from pathlib import Path
from playwright.sync_api import sync_playwright
U=os.getenv('NILE_URL','http://127.0.0.1:3000/');pics=sys.argv[1] if len(sys.argv)>1 else None;bad=0
def check(name,ok,more=''):
 global bad
 print('ok ' if ok else 'BAD',name,'' if ok else more,flush=True);bad+=not ok
def wait_for_probe(frame,ms=5000):
 # Sandboxed game frames disallow eval in their CSP. Poll direct CDP evaluation,
 # like coretest.py, rather than Playwright's string-evaluating wait_for_function.
 end=time.monotonic()+ms/1000
 while not frame.evaluate("typeof club !== 'undefined' && !!club.probe?.id"):
  if time.monotonic()>=end:raise AssertionError('waited too long for the game question')
  frame.wait_for_timeout(100)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or None,args=['--no-sandbox','--disable-features=IsolateSandboxedIframes'])
 p=b.new_context(viewport={'width':390,'height':844},reduced_motion='reduce').new_page();p.set_default_timeout(5000);errors=[];ev=p.evaluate
 p.on('pageerror',lambda x:errors.append(str(x)[:300]));p.on('console',lambda m:errors.append(m.text[:200]) if m.type=='error' else None)
 def look(name):
  check(name+': nothing is wider than the screen',ev('document.documentElement.scrollWidth<=innerWidth+1'))
  if pics:os.makedirs(pics,exist_ok=True);p.screenshot(path=f'{pics}/{name}.png')
 p.goto(U+'sample/',timeout=30000)
 check('home names the pack',p.title().endswith('Grade 6 · Term 1'),p.title())
 check('home shows only its own lessons',p.locator('.pTile').count()==3);look('home')
 for name,code in [('exam','examHome()'),('pages',"midMenu('sc')"),('page',"midLesson('sc1')"),('question','beginPlay(0)')]:ev(code);look(name)
 ev("[...document.querySelectorAll('.ans')].find(b=>b.textContent==='11').click()");check('exam answer is marked',ev("revData().marks['sc1-0']")==1)
 ev('originalCity()');check('one subject in the games menu',p.locator('.port').count()==1);look('games')
 ev('showClub(3)');check('the game stands under Science',p.locator('.clubCard').count()==1 and 'المفعول' not in p.inner_text('.clubPage'));look('subject')
 p.click('.goStory');p.wait_for_selector('iframe');f=p.frames[-1];wait_for_probe(f);p.wait_for_timeout(1400)
 check('the game asks a question of the pack',f.evaluate('club.probe.id').startswith('sample-'));look('game')
 f.evaluate('club.probe.right[0].click()');p.wait_for_timeout(200)
 check('the first answer pays 100 coins',ev('clubBank.coins')==100,ev('clubBank.coins'));look('answer')
 ev("clearRoom();lessonStart('sc01','door')");p.click('.pkMenu button');p.wait_for_selector('.pkRoom iframe');f=p.frames[-1];wait_for_probe(f)
 check('the lesson opens the game at its own questions',f.evaluate('club.part.items')==['sample-3','sample-1'] or f.evaluate('club.part.items')==['sample-1','sample-3'],f.evaluate('club.part.items'))
 for at in ('q1','day','menu'):ev(f"lessonStart('sc01','{at}')");look('lesson-'+at)
 # The English lesson without a school question: all its steps, one fresh case after a wrong tap, and the question for another day.
 def play(wrong,k='sc02'):
  ev("k=>{pairRate=9;lessonStart(k,'again')}",k);seen=[]
  for _ in range(200):
   at=ev("k=>lessonData(k).at",k);seen+=[] if at in seen else [at]
   if at=='menu':return seen
   if ev('lessonPath.length'):ev("w=>{const q=lessonPath[0],x=q.wrong.filter(b=>!b.disabled);(w&&x.length&&!q.right.classList.contains('pkLit')?x[0]:q.right).click()}",wrong)
   elif ev("!!document.querySelector('.pair .pkGo')"):
    if at in ('side','use'):look('learn-'+at)
    ev("document.querySelector('.pair .pkGo').click()")
   p.wait_for_timeout(60)
  return seen
 steps=['guess','part','whole','side','use'];said=play(False);check('the English lesson: five steps, then done',said==steps+['menu'],said)
 check('the first completed explanation earns 300 coins',ev('clubBank.coins')==400,ev('clubBank.coins'))
 check('it is finished without a school question, and nothing is due today',ev("!!lessonData('sc02').finished&&!lessonDue('sc02')"))
 said=play(True);check('a wrong tap brings one fresh case',said==steps+['fresh','menu'],said)
 check('repeating the explanation earns no duplicate coins',ev('clubBank.coins')==400,ev('clubBank.coins'))
 ev("lessonStart('sc02','part')");p.click('#ball');p.wait_for_selector('.pair .pkGo');ev("document.querySelector('.pair [aria-label=Again]').click()")
 check('Again brings the button back',bool(p.wait_for_selector('.pair .pkGo')))
 said=play(True,'sc03');check('another lesson on the same scene, with other words',said==['guess','roll','use','fresh','menu'],said)
 check('the second completed explanation earns 300 coins',ev('clubBank.coins')==700,ev('clubBank.coins'))
 ev("lessonData('sc02').finished='2020-01-01'");check('the question for another day is due',ev("lessonDue('sc02')"))
 ev("lessonStart('sc02')");p.wait_for_timeout(300);look('learn-day')
 for _ in range(12):
  if ev("lessonData('sc02').at")=='menu':break
  if ev("!!document.querySelector('.pkAnswer')"):check('the English answer reads from left to right',ev("document.querySelector('.pkAnswer p').dir")=='ltr');look('learn-answer')
  p.wait_for_selector('.pair .pkGo');ev("document.querySelector('.pair .pkGo').click()");p.wait_for_timeout(200)
 check('and it is done once',ev("!!lessonData('sc02').day.date&&!lessonDue('sc02')"))
 ev("houseOpen('missions')");check('only missions of its games',set(ev("clubBank.missions().map(m=>m.game)"))=={'*','penalty-shootout'});look('missions')
 check('the backup holds the pack',ev("Object.keys(readCode('x\\n'+saveCode()).all.packs).join()")=='sample')
 p.goto(U,timeout=30000);check('the first pack has the same coins',ev('clubBank.coins')==700,ev('clubBank.coins'))
 check('no lesson, exam or question of the sample there',ev("!shelf().pilots?.sc01&&!shelf().pilots?.sc02&&!revData().marks['sc1-0']&&!clubBank.knows('penalty-shootout','sample-1')&&Object.keys(shelf().packs).join()==='sample'"))
 check('no errors',not errors,errors);b.close()
# The website with two packs: a link leads from one to the other, each keeps its own files, and both open without internet.
class Quiet(http.server.SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
with sync_playwright() as pw,tempfile.TemporaryDirectory() as tmp:
 made=subprocess.run([sys.executable,str(Path(__file__).resolve().parent.parent/'web_build.py')],env={**os.environ,'WITH':'sample','SITE':tmp+'/site'},capture_output=True,text=True)
 assert not made.returncode,made.stderr
 s=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=tmp+'/site'));threading.Thread(target=s.serve_forever,daemon=True).start()
 # The same live context preserves both caches across navigation; a disk profile is not needed.
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or None,args=['--no-sandbox']);c=b.new_context();p=c.new_page();p.set_default_timeout(20000);U=f'http://127.0.0.1:{s.server_port}/'
 def until(test,ms=60000):
  end=time.time()+ms/1000
  while not p.evaluate(test):
   assert time.time()<end, ('waited too long: '+test, p.evaluate('async()=>({web, registrations:(await navigator.serviceWorker.getRegistrations()).map(r=>({scope:r.scope,state:r.active?.state,installing:r.installing?.state}))})'))
   time.sleep(.2)
 p.goto(U);until("web.left!==null");p.evaluate('web.wait=true')
 check('the link names the other pack',p.locator('.coursePick a[href="sample/"]').inner_text()=='Grade 6 · Term 1')
 p.click('.coursePick a[href="sample/"]');p.wait_for_url(U+'sample/');until('web.left===0')
 check('the way back is there',p.locator('.coursePick a[href=".././"]').inner_text()=='Grade 5 · Term 1')
 names=p.evaluate('caches.keys()');check('each pack has its own store',any(n.startswith('nile-page-') for n in names) and any(n.startswith('nile-sample-page-') for n in names),names)
 s.shutdown();s.server_close()
 p.goto(U+'sample/');check('the second pack opens without internet',p.title().endswith('Grade 6 · Term 1'))
 p.click('.coursePick a[href=".././"]');p.wait_for_url(U);check('and the first one',p.title().endswith('Grade 5') or 'Grade 6' not in p.title(),p.title());c.close();b.close()
print('problems:',bad);sys.exit(bool(bad))
