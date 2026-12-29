"""Actual built-page native touch: dated grade-specific exam links and canonical rewards.
Default uses the ordinary midterm/site build; EXAM_G5_HTML/EXAM_G6_HTML may point
at an audio-light build of those exact pages for isolated QA.
"""
from pathlib import Path
from datetime import datetime,timezone
import json,os
from playwright.sync_api import sync_playwright
R=Path(os.getenv('EXAM_SOURCE_ROOT',str(Path(__file__).resolve().parents[2])))
DAY=datetime(2026,12,29,12,tzinfo=timezone.utc)
SIZES=[(360,640),(800,1280)]
def data(grade,paper,start):
 pack=R/'midterm/packs'/f'g{grade}t1'
 banks={k:{q['id']:q for q in json.loads((pack/'games'/f'{k}.json').read_text())['items']} for k in ('english-evidence','english-workshop')}
 result={}
 for n in range(start,start+15):
  f=next((pack/'lessons').glob(('e' if grade==5 else 'E')+str(n)+'-*/lesson.json'))
  o=json.loads(f.read_text());g=o['games'][0]
  assert all(banks[g['game']][i]['paper']==paper for i in g['items'])
  result[n]=(f.parent.name.split('-')[0],o['title'],g)
 return result
def tap_probe(f):
 e=f.evaluate_handle('club.probe.right[0]').as_element();assert e;e.tap(timeout=6000);e.dispose()
def get_frame(p):
 frame=p.locator('iframe').last.element_handle().content_frame();frame.wait_for_function('typeof club==="object"&&!!club.probe.id');return frame
def answer(f):
 for _ in range(12):
  if f.evaluate('!!club.probe.said'):return
  tap_probe(f)
 raise AssertionError('Question did not score')
def lesson_snapshot(p):return p.evaluate('JSON.stringify(courseShelf().pilots)')
def bank_snapshot(p):return p.evaluate('JSON.stringify(shelf().house)')
def open_menu(p,paper):
 button=p.locator('.pExamShortcut');assert button.is_visible() and button.get_attribute('data-aexam-paper')==str(paper)
 assert button.bounding_box()['height']>=44
 button.tap();assert p.locator('.pExamPage h1').inner_text()==f'English Paper {paper}'
 assert p.locator('.pExamRound').count()==15
def exam_round(p,n,g):
 row=p.locator(f'[data-aexam-order="{n}"]');box=row.bounding_box();assert box['height']>=44 and box['width']>=44
 row.tap();f=get_frame(p);assert f.evaluate('club.part.items')==g['items'];assert f.evaluate('round.map(q=>q.id)')==g['items']
 assert f.evaluate('club.part.examPractice') and f.evaluate('clubStart')==g['game']
 assert f.locator('[data-cb=back]').get_attribute('aria-label')=='Back to exam practice'
 return f
def close_round(p,f):f.locator('[data-cb=back]').tap();p.locator('.pExamPage').wait_for()
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM') or None,args=['--no-sandbox','--disable-dev-shm-usage','--disable-features=IsolateSandboxedIframes'])
 for grade,paper,start in [(5,2,501),(6,1,601)]:
  if os.environ.get('EXAM_GRADE') and os.environ['EXAM_GRADE']!=str(grade):continue
  expected=data(grade,paper,start)
  html=Path(os.environ.get(f'EXAM_G{grade}_HTML',str(R/'midterm/site'/('' if grade==5 else 'g6t1')/'index.html')))
  for width,height in SIZES:
   c=b.new_context(viewport={'width':width,'height':height},has_touch=True,reduced_motion='reduce',offline=True,timezone_id='Africa/Cairo')
   p=c.new_page();p.set_default_timeout(8000);errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
   p.clock.install(time=DAY);p.goto(html.as_uri(),timeout=40000)
   p.wait_for_function('typeof pilotExamPlan==="function"&&!!document.querySelector(".pExamShortcut")')
   assert p.evaluate('openPack.grade')==grade
   # Existing saved lesson/menu and ordinary earlier practice; use the original
   # path to earn the existing canonical reward before the rapid exam route.
   lid,title,g=expected[start]
   p.evaluate("id=>{let d=lessonData(id);d.at='menu';d.opened='2026-12-28';d.finished='2026-12-29';saveClub()}",lid)
   print('Testing',grade,paper,(width,height),'original lesson and reload',flush=True)
   p.locator(f'[data-pilot="{lid}"]').tap()
   name=p.evaluate('key=>clubNames[key]',g['game'])
   p.locator('.pkMenu button').filter(has_text=name).first.tap();f=get_frame(p)
   assert f.evaluate('club.part.items')==g['items']
   assert f.locator('[data-cb=back]').get_attribute('aria-label')=='Back to the lesson'
   before_coins=p.evaluate('clubBank.coins')
   p.wait_for_timeout(1350);answer(f);f.wait_for_function('!!club.probe.said')
   p.wait_for_function('([game,id,coins])=>clubBank.knows(game,id)&&clubBank.coins>coins',arg=[g['game'],g['items'][0],before_coins])
   coins=p.evaluate('clubBank.coins');f.locator('[data-cb=back]').tap()
   p.locator('nav .brand').tap();old_lesson=lesson_snapshot(p);old_bank=bank_snapshot(p)
   # On reload, both the stored lesson and earned reward remain. Direct exam
   # entry never changes either before any answer.
   p.reload(timeout=40000);p.locator('.pExamShortcut').wait_for()
   assert lesson_snapshot(p)==old_lesson and bank_snapshot(p)==old_bank
   open_menu(p,paper);assert lesson_snapshot(p)==old_lesson
   assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
   if os.environ.get('EXAM_PICS'):p.screenshot(path=str(Path(os.environ['EXAM_PICS'])/f'g{grade}-{width}-menu.png'))
   visible=p.locator('.pExamRound').evaluate_all('(es)=>es.map(e=>Number(e.dataset.aexamOrder))');assert visible==list(expected)
   # Group jump chips reach the heading; each exact lesson opens the real frame.
   for j in range(3):
    p.locator('.pExamJumps button').nth(j).tap()
    assert p.locator(f'#aExamGroup-{j} h2').is_visible()
   print('testing exact routes',grade,(width,height),flush=True)
   for n,(lid,title,g) in expected.items():
    row=p.locator(f'[data-aexam-order="{n}"]');assert row.locator('strong').inner_text()==title
    f=exam_round(p,n,g)
    assert lesson_snapshot(p)==old_lesson and bank_snapshot(p)==old_bank,(grade,n,'state changed on open')
    assert f.evaluate('round.every(q=>q.paper==='+str(paper)+')')
    close_round(p,f)
    assert lesson_snapshot(p)==old_lesson and bank_snapshot(p)==old_bank
   # Replay the same already-earned item. Legitimate old reward is not doubled.
   f=exam_round(p,start,expected[start][2])
   p.wait_for_timeout(1350);answer(f);f.wait_for_function('!!club.probe.said')
   p.wait_for_timeout(150);assert p.evaluate('clubBank.coins')==coins
   close_round(p,f);assert lesson_snapshot(p)==old_lesson
   # Complete a representative game from the direct shortcut. In Grade 6
   # E604 all nine existing items are visible and scored (including ninth).
   target=512 if grade==5 else 604;g=expected[target][2]
   f=exam_round(p,target,g)
   for qid in g['items']:
    f.wait_for_function('(id)=>club.probe.id===id',arg=qid)
    answer(f);f.locator('#next').tap()
   f.wait_for_function('club.probe.over')
   assert f.locator('.cbSchool').inner_text()=='Back to exam practice'
   f.locator('.cbSchool').tap();p.locator('.pExamPage').wait_for();assert lesson_snapshot(p)==old_lesson
   p.locator('.pExamBack').tap()
   # Date is inclusive on exam day and absent before/after the window.
   for day,want in [(30,True),(31,False),(28,False)]:
    p.clock.set_fixed_time(datetime(2026,12,day,12,tzinfo=timezone.utc));p.evaluate('home()')
    assert p.locator('.pExamShortcut').count()==int(want),(grade,day)
   assert p.locator('[data-pilot]').count()>15
   assert not errors,errors
   print('PASS',grade,paper,(width,height),'15 exact native routes,',sum(len(g['items']) for _,_,g in expected.values()),'bank IDs; original saved practice and coin replay; completion; date gate',flush=True)
   c.close()
 b.close()
