"""Integrated Grade 6 lessons, linked rounds, recall and profile isolation.
Run after build.py g6t1 and web_build.py. PARTIAL=1 permits development checks.
All cloud calls use synthetic accounts on intercepted URLs, never live APIs.
"""
from pathlib import Path
import os,sys,json,time,re,functools,http.server,threading
from playwright.sync_api import sync_playwright,Error
from accounttest import MockBackend, route_app, ui_auth, wait_for, CANONICAL
ROOT=Path(__file__).resolve().parents[2]
PACK=ROOT/'midterm/packs/g6t1'
HTML=ROOT/'midterm/build/g6t1/index.html'
SIZES=[(360,640),(390,664),(800,1280),(1024,768),(1366,768)]
all_data={p.parent.name.split('-')[0]:json.loads(p.read_text()) for p in PACK.glob('lessons/*/lesson.json')}
all_games={p.stem:json.loads(p.read_text()) for p in PACK.glob('games/*.json')}
# Keep the full original Science and Maths gate; English has its own full round and paper-isolation suite.
data={k:v for k,v in all_data.items() if v['subject'] in ('sc','ma')}
games={k:v for k,v in all_games.items() if v['subject'] in ('sc','ma')}
if not os.getenv('PARTIAL'):assert len(data)==46 and len(games)==12,(len(data),len(games))
for k,v in data.items():
 assert v['later']['right'] in v['later']['choices'],k
 for g in v['games']:
  assert set(g['items'])<={i['id'] for i in games[g['game']]['items']},(k,g)
def until(page,expr,seconds=8):
 end=time.monotonic()+seconds
 while time.monotonic()<end:
  try:
   if page.evaluate(expr):return
  except Error as e:
   if 'Execution context was destroyed' not in str(e):raise
  page.wait_for_timeout(25)
 raise AssertionError(expr)
def probe(page):
 page.wait_for_selector('iframe',state='attached')
 f=page.locator('iframe').last.element_handle().content_frame()
 until(f,"typeof club==='object'&&!!club.probe?.id")
 return f
def health(page,errors,where):
 assert not errors,(where,errors[:4])
 assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),where
def browser_args():
 args=['--no-sandbox','--disable-dev-shm-usage','--disable-features=IsolateSandboxedIframes']
 if os.getenv('SINGLE_PROCESS'):args+=['--single-process','--no-zygote','--disable-gpu']
 return args
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or None,args=browser_args())
 c=b.new_context(viewport={'width':390,'height':664},has_touch=True,reduced_motion='reduce')
 p=c.new_page();errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
 p.add_init_script("Object.defineProperty(window,'speechSynthesis',{value:undefined})")
 p.goto(HTML.as_uri(),timeout=30000);p.wait_for_timeout(300)
 ev=p.evaluate
 assert ev('Object.keys(lessons).length')==len(all_data),(ev('Object.keys(lessons)'),len(all_data))
 for k,v in ([] if os.getenv('ACCOUNTS_ONLY') or os.getenv('GAMES_ONLY') else sorted(data.items())):
  ev("(k)=>{pairRate=9;lessonStart(k,'again')}",k)
  seen=[];end=time.monotonic()+30
  while time.monotonic()<end:
   at=ev('(k)=>lessonData(k).at',k)
   if not seen or seen[-1]!=at:seen.append(at)
   if at in ('door','menu'):break
   if ev('lessonPath.length'):
    ev("()=>{const q=lessonPath[0];q.right.click()}")
   elif ev("!!document.querySelector('.pair .pkGo')"):
    ev("document.querySelector('.pair .pkGo').click()")
   p.wait_for_timeout(40)
  assert at=='door',(k,seen,errors)
  health(p,errors,k)
  assert ev('(k)=>!!lessonData(k).finished',k),k
  p.locator('.pkMenu button').first.click();f=probe(p)
  want=v['games'][0]['items']
  assert f.evaluate('club.part.items')==want,(k,want,f.evaluate('club.part.items'))
  for n,item in enumerate(want):
   until(f,f'club.probe.id==={json.dumps(item)}')
   f.evaluate('()=>club.probe.right[0].click()')
   until(f,'!!club.probe?.next || !!club.probe?.over')
   if f.evaluate('!!club.probe?.next'):f.evaluate('club.probe.next.click()')
  until(f,'!!club.probe?.over');f.locator('.cbSchool').click();until(p,f'lessonData({json.dumps(k)}).at==="menu"');assert ev('(k)=>!!lessonData(k).played?.[0]',k)
  ev("(k)=>lessonStart(k,'day')",k);until(p,'lessonPath.length>0')
  ev('lessonPath[0].wrong[0].click()');ev('lessonPath[0].right.click()')
  assert ev('(k)=>!!lessonData(k).day.date',k),k
  ev('clearRoom();home()');health(p,errors,k)
  print('PASS lesson, linked round, recall',k,flush=True)
 if not os.getenv('ACCOUNTS_ONLY'):
  for w,h in SIZES:
   p.set_viewport_size({'width':w,'height':h})
   for slug in games:
    print('Testing',slug,w,h,flush=True)
    ev("(g)=>{clearRoom();houseGo(g)}",slug);f=probe(p)
    # A tap can scroll the view; require real >=44px buttons and no horizontal overflow.
    assert f.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),(slug,w,h)
    dims=f.evaluate('club.probe.right.concat(club.probe.wrong).map(b=>[b.getBoundingClientRect().width,b.getBoundingClientRect().height])')
    assert all(min(d)>=43 for d in dims),(slug,w,h,dims)
    f.evaluate('()=>club.probe.wrong[0].click()')
    until(f,'!!club.probe.next || !!club.probe.right?.length')
    if not f.evaluate('!!club.probe.next'):f.evaluate('club.probe.right[0].click()')
    until(f,'club.probe.said && !!club.probe.next')
    f.evaluate('club.probe.next.click()');until(f,'!!club.probe.id&&!club.probe.said')
    f.evaluate('()=>club.probe.right[0].click()');until(f,'club.probe.said && !!club.probe.next')
    health(p,errors,slug)
   print('PASS all game wrong/right taps at',w,h,flush=True)
 print('PASS',len(data),'lessons and',len(games),'games',flush=True)
 # The real website should link to Grade 6 and cache the pack independently.
 if not (os.getenv('GAMES_ONLY') or os.getenv('ACCOUNTS_ONLY')):
  class Quiet(http.server.SimpleHTTPRequestHandler):
   def log_message(self,*a):pass
  server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(ROOT/'midterm/site')))
  threading.Thread(target=server.serve_forever,daemon=True).start()
  try:
   base=f'http://127.0.0.1:{server.server_port}/'
   p.goto(base,timeout=30000);p.locator('.coursePick a[href="g6t1/"]').click();p.wait_for_url(base+'g6t1/')
   until(p,'web.left===0',30)
   assert ev('caches.keys().then(x=>x.some(k=>k.startsWith("nile-g6t1-page-")))'), 'Grade 6 cache missing'
   c.set_offline(True);p.reload(wait_until='domcontentloaded');p.wait_for_selector('.pTile')
   assert p.locator('.pTile').count()==len(all_data)
   c.set_offline(False);print('PASS Grade 6 route and real service worker offline reload',flush=True)
  finally:
   c.set_offline(False);server.shutdown();server.server_close()
 # Same actual grade6 build via canonical intercepted route, mock test backend only.
 # Keep same context in single-process Chromium; fresh page for account test.
 if os.getenv('ACCOUNT_TEST','1')=='1':
  mock=MockBackend();leaks=[]
  site=ROOT/'midterm/site'
  pixel='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+qX2cAAAAASUVORK5CYII='
  def compact(path):return re.sub(r'data:image/[^;]+;base64,[A-Za-z0-9+/=]{1000,}',pixel,path.read_text()).encode()
  route_app(c,mock,compact(site/'index.html'),leaks,grade6_bytes=compact(site/'g6t1/index.html'))
  p.goto(CANONICAL+'/');until(p,'typeof NileAccount==="object" && !!document.querySelector("#naStatusBtn")')
  ui_auth(p,'login',5,'synth-g5','pass-g5-test')
  wait_for(p,"NileAccount.isSignedIn() && NileAccount.getProfile()?.id==='child-5'")
  g5=ev("sessionStorage.getItem('nileAccount.v1.session')")
  p.goto(CANONICAL+'/g6t1/');until(p,'typeof NileAccount==="object" && !!document.querySelector("#naStatusBtn")')
  assert not ev('NileAccount.isSignedIn()')
  p.locator('#naStatusBtn').click()
  assert p.locator('#naGrade6').count()==1 and p.locator('#naGrade5').count()==0
  p.locator('#naUsername').fill('synth-g6');p.locator('#naPassword').fill('pass-g6-test')
  p.locator('#nileAcctDialog button[type="submit"]').click()
  wait_for(p,"NileAccount.isSignedIn() && NileAccount.getProfile()?.id==='child-6'")
  assert ev("sessionStorage.getItem('nileAccount.v1.session')")==g5
  assert ev("!!sessionStorage.getItem('nileAccount.v1.session.g6')")
  p.locator('#nileAcctDialog .na-close').click()
  first=sorted(data)[0]
  ev("(k)=>{lessons[k].L.record();lessonStart(k,'door')}",first)
  p.locator('.pkMenu button').first.click();f=probe(p)
  for item in data[first]['games'][0]['items']:
   until(f,f'club.probe.id==={json.dumps(item)}')
   f.evaluate('club.probe.right[0].click()')
   until(f,'!!club.probe?.next || !!club.probe?.over')
   if f.evaluate('!!club.probe?.next'):f.evaluate('club.probe.next.click()')
  ev('NileAccount.syncNow()');wait_for(p,"NileAccount.getState().state==='synced' && NileAccount.getState().revision>0")
  assert ('g6t1' in mock.saves[(6,'child-6')]['data']['all']['packs'])
  assert (5,'child-5') not in mock.saves
  assert any(a==6 and ident=='child-6' and e.get('kind')=='lesson' for a,ident,e in mock.events),mock.events
  p.reload();wait_for(p,"NileAccount.isSignedIn() && NileAccount.getProfile()?.id==='child-6'")
  p.goto(CANONICAL+'/');wait_for(p,"NileAccount.isSignedIn() && NileAccount.getProfile()?.id==='child-5'")
  assert not leaks,leaks
  print('PASS Grade5/Grade6 profile separation, Grade6 progress and family event, session reload',flush=True)
 b.close()
