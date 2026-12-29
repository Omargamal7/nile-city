"""Exact public exam fragments, on canonical URL with offline built-page fixture."""
from pathlib import Path
from datetime import datetime,timezone
import json,os
from playwright.sync_api import sync_playwright
R=Path(os.getenv('EXAM_SOURCE_ROOT',str(Path(__file__).resolve().parents[2])))
DAY=datetime(2026,12,29,12,tzinfo=timezone.utc)
SIZES=[(360,640),(800,1280)]
FOCUS='section[aria-label="Linked English exam practice"]'
def data(grade,paper,start):
 pack=R/'midterm/packs'/f'g{grade}t1'
 banks={k:{q['id']:q for q in json.loads((pack/'games'/f'{k}.json').read_text())['items']} for k in ('english-evidence','english-workshop')}
 expected={}
 for n in range(start,start+15):
  f=next((pack/'lessons').glob(('e' if grade==5 else 'E')+str(n)+'-*/lesson.json'));o=json.loads(f.read_text());g=o['games'][0]
  assert all(banks[g['game']][i]['paper']==paper for i in g['items'])
  expected[n]=(f.parent.name.split('-')[0],o['title'],g)
 return expected
def night(p):
 assert p.locator('body').evaluate('e=>getComputedStyle(e).backgroundColor')=='rgb(16, 25, 43)'
 assert p.locator('nav').evaluate('e=>getComputedStyle(e).backgroundColor')=='rgb(25, 39, 64)'
def fresh(p,url):
 p.goto('about:blank');p.goto(url,timeout=40000)
def frame(p,g,paper):
 f=p.locator('iframe').last.element_handle().content_frame()
 f.wait_for_function('typeof club==="object"&&!!club.probe.id')
 assert f.evaluate('club.part.examPractice') and f.evaluate('clubStart')==g['game']
 assert f.evaluate('club.part.items')==g['items'] and f.evaluate('round.map(q=>q.id)')==g['items']
 assert f.evaluate('round.every(q=>q.paper==='+str(paper)+')')
 return f
def answer(f):
 for _ in range(12):
  if f.evaluate('!!club.probe.said'):return
  e=f.evaluate_handle('club.probe.right[0]').as_element();assert e;e.tap(timeout=5000);e.dispose()
 raise AssertionError('Question did not score')
def snapshot(p):return p.evaluate('''()=>JSON.stringify({pilots:courseShelf().pilots,bank:shelf().house,player,account:NileAccount.getProfile()})''')
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM') or None,args=['--no-sandbox','--disable-dev-shm-usage','--disable-features=IsolateSandboxedIframes'])
 for grade,paper,start,url in [(5,2,501,'https://nilecity.pages.dev/'),(6,1,601,'https://nilecity.pages.dev/g6t1/')]:
  if os.environ.get('EXAM_GRADE') and os.environ['EXAM_GRADE']!=str(grade):continue
  expected=data(grade,paper,start)
  html=Path(os.environ.get(f'EXAM_G{grade}_HTML',str(R/'midterm/site'/('' if grade==5 else 'g6t1')/'index.html')))
  # Exact built original page served under canonical URL without any live API.
  for width,height in SIZES:
   c=b.new_context(viewport={'width':width,'height':height},has_touch=True,reduced_motion='reduce',offline=True,timezone_id='Africa/Cairo')
   p=c.new_page();p.set_default_timeout(10000);errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
   def route(r):
    if r.request.is_navigation_request and r.request.url.split('#')[0]==url:r.fulfill(path=str(html),content_type='text/html')
    else:r.abort()
   p.route('**/*',route);p.clock.install(time=DAY)
   fresh(p,url);p.locator('.pExamShortcut').wait_for()
   lid,title,g=expected[start]
   p.evaluate("id=>{let d=lessonData(id);d.at='menu';d.opened='2026-12-28';d.finished='2026-12-29';saveClub()}",lid)
   p.locator('.pExamShortcut').tap();p.locator(f'[data-aexam-order="{start}"]').tap();f=frame(p,g,paper)
   before=p.evaluate('clubBank.coins');p.wait_for_timeout(1350);answer(f)
   p.wait_for_function('([game,id,coins])=>clubBank.knows(game,id)&&clubBank.coins>coins',arg=[g['game'],g['items'][0],before])
   coins=p.evaluate('clubBank.coins');f.locator('[data-cb=back]').tap();p.locator('.pExamPage').wait_for();saved=snapshot(p)
   print('Testing direct links',grade,(width,height),flush=True)
   # Every route starts on exact focused selection and waits for real Play.
   for n,(lid,title,g) in expected.items():
    if (n-start)%5==0:print('route',n,flush=True)
    link=url+f'#exam-E{n}';fresh(p,link)
    focus=p.locator(FOCUS);focus.wait_for();night(p)
    assert p.url==link and focus.locator('h1').inner_text()==f'English Paper {paper}'
    assert focus.locator('h2').inner_text()==title and focus.locator('.pExamRound').count()==1
    assert focus.locator('.na-status').is_visible() and p.locator('iframe').count()==0
    assert snapshot(p)==saved,(grade,n,'deep link mutated state')
    if n==start:
     p.reload(timeout=40000);focus.wait_for();assert snapshot(p)==saved and p.url==link
     # Account restoration/sign-in may rerender home; preserve this selection.
     p.evaluate('home()');focus.wait_for();assert snapshot(p)==saved and p.url==link and focus.locator('h2').inner_text()==title
    btn=focus.locator(f'[data-aexam-order="{n}"]');assert btn.bounding_box()['height']>=44 and btn.bounding_box()['width']>=44
    assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
    if os.environ.get('EXAM_PICS') and n==start:p.screenshot(path=str(Path(os.environ['EXAM_PICS'])/f'deep-g{grade}-{width}.png'))
    btn.tap();f=frame(p,g,paper);night(p);assert snapshot(p)==saved
    if n==start:
     # A reload during an unanswered linked game returns to exact safe selection.
     p.reload(timeout=40000);focus.wait_for();assert snapshot(p)==saved
     focus.locator('.pExamRound').tap();f=frame(p,g,paper)
    f.locator('[data-cb=back]').tap();p.locator('.pExamPage').wait_for()
    assert not p.evaluate('location.hash') and p.locator('.pExamRound').count()==15 and snapshot(p)==saved
   # Direct-link replay shares the canonical already-earned item and reward.
   fresh(p,url+f'#exam-E{start}');focus=p.locator(FOCUS);focus.locator('.pExamRound').tap()
   f=frame(p,expected[start][2],paper);p.wait_for_timeout(1350);answer(f);p.wait_for_timeout(180)
   assert p.evaluate('clubBank.coins')==coins
   assert p.evaluate('JSON.stringify(courseShelf().pilots)')==json.dumps(json.loads(saved)['pilots'],separators=(',',':'),ensure_ascii=False)
   f.locator('[data-cb=back]').tap();p.locator('.pExamPage').wait_for()
   # Wrong grade, out of range, malformed: ordinary home, no exam game.
   for h in [f'#exam-E{601 if grade==5 else 501}','#exam-E999',f'#exam-E{start}x']:
    fresh(p,url+h);p.locator('.pExamShortcut').wait_for();assert p.locator(FOCUS).count()==0 and p.locator('iframe').count()==0
   # An intentional same-page fragment change is handled; home clears it.
   fresh(p,url);p.locator('.pExamShortcut').wait_for()
   p.goto(url+f'#exam-E{start}');p.locator(FOCUS).wait_for()
   p.locator('nav .brand').tap();assert not p.evaluate('location.hash') and p.locator('.pExamShortcut').is_visible()
   assert p.locator('html').evaluate('e=>getComputedStyle(e).backgroundColor')!='rgb(16, 25, 43)'
   for day,want in [(30,True),(31,False),(28,False)]:
    p.clock.set_fixed_time(datetime(2026,12,day,12,tzinfo=timezone.utc));fresh(p,url+f'#exam-E{start}')
    if want:p.locator(FOCUS).wait_for()
    else:p.locator('.pHome').wait_for()
    assert p.locator(FOCUS).count()==int(want) and p.locator('iframe').count()==0,(grade,day)
   assert not errors,errors
   print('PASS',grade,paper,(width,height),'15 distinct canonical URLs, exact IDs, explicit Play, date/grade/reload/save+replay state, back and hashchange',flush=True);c.close()
 b.close()
