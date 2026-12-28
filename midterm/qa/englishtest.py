"""Both A-Level paper tracks: real built game, linked lessons, standalone papers.
No live account or service access; all tests exercise isolated offline data.
"""
from pathlib import Path
import os,json,time
from playwright.sync_api import sync_playwright,Error
from visualgate import VisualAudit
visual=VisualAudit()

def native_tap(page,expr):
 e=page.evaluate_handle(expr).as_element()
 assert e is not None,expr
 e.tap(timeout=5000)
 e.dispose()

ROOT=Path(__file__).resolve().parents[2]
SIZES=[(360,640),(390,664),(800,1280),(1024,768),(1366,768)]
SLUGS=['english-evidence','english-workshop']
def until(p,expr,seconds=12):
 end=time.monotonic()+seconds
 while time.monotonic()<end:
  try:
   if p.evaluate(expr): return
  except Error as e:
   if 'Execution context was destroyed' not in str(e):raise
  p.wait_for_timeout(30)
 raise AssertionError(expr)
def frame(p):
 p.wait_for_selector('iframe',state='attached')
 f=p.locator('iframe').last.element_handle().content_frame()
 until(f,'typeof club==="object"')
 return f
def health(p,errors,where):
 assert not errors,(where,errors[:4])
 assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),where
def answer_question(f,item,wrong=False):
 # Recheck each active stage, including the second-stage options after finding a clue.
 check_taps(f,item)
 dims=f.evaluate('[innerWidth,innerHeight]');where=f'English {item} {dims[0]}x{dims[1]}'
 visual.check(f,where+' ready')
 clue=f.locator('.clue-chip').count()>0
 if clue:
  assert not f.evaluate('club.probe.said') and f.locator('#context mark').count()==0
  native_tap(f,'club.probe.wrong[0]' if wrong else 'club.probe.right[0]')
  until(f,'!club.probe.said && !!club.probe.right?.length')
  assert f.locator('.clue-chip').count()==0 and f.locator('#context .clue-found').count()==1
  assert f.locator('#context .clue-missed').count()==int(wrong)
  check_taps(f,item+' answer')
  visual.check(f,where+' clue→answer')
  native_tap(f,'club.probe.right[0]')
 else:
  # Illustrated and repair routes require 2+ genuine taps; repair inspection
  # targets have no wrong choice. Exercise errors when the first scored choice exists.
  tried_wrong=False
  for step in range(12):
   if f.evaluate('!!club.probe.said'):break
   until(f,'!!club.probe.right?.length')
   check_taps(f,item+' stage '+str(step))
   visual.check(f,where+' stage '+str(step))
   may_miss=wrong and not tried_wrong and f.evaluate('!!club.probe.wrong?.length')
   native_tap(f,'club.probe.wrong[0]' if may_miss else 'club.probe.right[0]')
   tried_wrong=tried_wrong or may_miss
  else:raise AssertionError((item,'practice did not finish'))
 until(f,'club.probe.said && !!club.probe.next || !!club.probe.over')
 visual.check(f,where+' feedback')
 if f.evaluate('!!club.probe.next'):native_tap(f,'club.probe.next')
def play_questions(f,want,wrong=False):
 for n,item in enumerate(want):
  until(f,'club.probe.id==='+json.dumps(item))
  answer_question(f,item,wrong=wrong and n==0)
 until(f,'!!club.probe.over')
def lesson_play(p,k,wrong):
 p.evaluate("(k)=>{pairRate=12;lessonStart(k,'again')}",k)
 end=time.monotonic()+60;states=[];checked=set()
 while time.monotonic()<end:
  at=p.evaluate('(k)=>lessonData(k).at',k)
  if not states or states[-1]!=at:states.append(at)
  if at in ('door','menu'):break
  has_choice=p.evaluate('lessonPath.length>0');has_next=p.evaluate("!!document.querySelector('.pair .pkGo')")
  if has_choice or has_next:
   state=(at,has_choice)
   if state not in checked:
    visual.check(p,f'English {k} {p.viewport_size} {at} '+('ready' if has_choice else 'feedback'));checked.add(state)
  if has_choice:
   native_tap(p,"(()=>{const q=lessonPath[0],w=q.wrong.filter(x=>!x.disabled);return "+str(wrong).lower()+"&&w.length&&!q.right.classList.contains('pkLit')?w[0]:q.right})()")
  elif has_next:native_tap(p,"document.querySelector('.pair .pkGo')")
  p.wait_for_timeout(45)
 assert at=='door',(k,states)
 assert p.evaluate('(k)=>!!lessonData(k).finished',k),k
 return states
def check_taps(f,where):
 dims=f.evaluate('club.probe.right.concat(club.probe.wrong).map(b=>[b.getBoundingClientRect().width,b.getBoundingClientRect().height])')
 assert dims and all(min(d)>=43 for d in dims),(where,dims)
 assert f.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),where
with sync_playwright() as pw:
 args=['--no-sandbox','--disable-dev-shm-usage','--disable-features=IsolateSandboxedIframes']
 if os.getenv('SINGLE_PROCESS'):args+=['--single-process','--no-zygote','--disable-gpu']
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or None,args=args)
 c=b.new_context(viewport={'width':390,'height':664},has_touch=True,reduced_motion='reduce')
 p=c.new_page();errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.add_init_script("Object.defineProperty(window,'speechSynthesis',{value:undefined})")
 for grade in ([int(os.environ['ENGLISH_GRADE'])] if os.getenv('ENGLISH_GRADE') else (5,6)):
  pack=ROOT/'midterm/packs'/f'g{grade}t1'
  all_data={f.parent.name.split('-')[0]:json.loads(f.read_text()) for f in pack.glob('lessons/*/lesson.json')}
  data={k:v for k,v in all_data.items() if v['subject']=='en'}
  assert data,grade
  games={s:json.loads((pack/'games'/f'{s}.json').read_text()) for s in SLUGS}
  all_ids=set()
  for slug,g in games.items():
   assert g['subject']=='en' and {i['paper'] for i in g['items']}=={1,2},(grade,slug)
   for i in g['items']:
    assert i['id'] not in all_ids
    assert i['id'].startswith(f'g{grade}t1-en-'),i['id']
    assert 0<=i['answer']<len(i['options'])
    all_ids.add(i['id'])
  html=ROOT/'midterm/site'/('' if grade==5 else 'g6t1')/'index.html'
  p.goto(html.as_uri(),timeout=40000)
  until(p,"typeof lessons==='object'&&!!openPack.subjects.en")
  assert p.locator('#pS-en').count()==1
  assert {p.locator('#pEn-0').inner_text(),p.locator('#pEn-1').inner_text()}=={'Paper 1','Paper 2'}
  for k,v in sorted(data.items()):
   if os.getenv('ENGLISH_LESSONS') and k not in os.environ['ENGLISH_LESSONS'].split():continue
   assert v['later']['right'] in v['later']['choices']
   assert v.get('games'),k
   p.set_viewport_size({'width':390,'height':664})
   for wrong in (False,True):
    lesson_play(p,k,wrong)
    health(p,errors,k)
    for j,g in enumerate(v['games']):
     if j:p.evaluate("(k)=>lessonStart(k,'door')",k)
     want=p.evaluate('([k,j])=>lessonRound(lessons[k].games[j])',[k,j])
     assert len(want)==min(8,len(g['items'])) and set(want)<=set(g['items']),(k,want,g['items'])
     p.locator('.pkMenu button').nth(j).click();f=frame(p)
     until(f,'!!club.probe.id')
     assert f.evaluate('club.part.items')==want,k
     if g['game']=='english-workshop':
      expected=f.evaluate("round.every(q=>questScenes[q.id])?'quest':round.every(q=>Object.hasOwn(storyTarget,q.id))?'story':round.some(repairMeta)?'repair':round.some(essayMeta)?'essay':'quiz'")
      assert f.evaluate("questMode?'quest':storyMode?'story':repairMode?'repair':essayMode?'essay':'quiz'")==expected,(k,expected)
     check_taps(f,k);play_questions(f,want,wrong=wrong)
     f.locator('.cbSchool').click()
     until(p,'lessonData('+json.dumps(k)+').at==="menu"')
     assert p.evaluate('([k,j])=>!!lessonData(k).played?.[j]',[k,j])
   p.evaluate("(k)=>lessonStart(k,'day')",k);until(p,'lessonPath.length>0')
   native_tap(p,'lessonPath[0].right')
   assert p.evaluate('(k)=>!!lessonData(k).day.date',k)
   p.evaluate('clearRoom();home()');health(p,errors,k)
   print('PASS',grade,k,'right/wrong lesson, linked game, recall',flush=True)
  for w,h in SIZES:
   p.set_viewport_size({'width':w,'height':h})
   for slug,g in games.items():
    for paper in (1,2):
     p.evaluate("()=>{clearRoom();originalCity()}")
     p.locator('[data-club="4"]').click()
     p.locator('[data-story="'+slug+'"]').click()
     f=frame(p);f.locator(f'#paperPicker [data-paper="{paper}"]').click()
     until(f,'!!club.probe.id');check_taps(f,(grade,slug,paper,w,h))
     legal={i['id'] for i in g['items'] if i['paper']==paper}
     for i in range(50):
      if f.evaluate('!!club.probe.over'):break
      until(f,'!!club.probe.id && !club.probe.said')
      assert f.evaluate('club.probe.id') in legal,(grade,paper,f.evaluate('club.probe.id'))
      answer_question(f,f.evaluate('club.probe.id'),wrong=i==0)
     else:raise AssertionError('standalone game never ended')
     health(p,errors,(grade,slug,paper,w,h))
   print('PASS',grade,'both games both papers at',w,h,flush=True)
  # Every lesson at smallest phone, both tablet orientations and desktop;
  # avoid duplicating linked game banks already exercised above.
  for w,h in ((360,640),(800,1280),(1024,768),(1366,768)):
   p.set_viewport_size({'width':w,'height':h})
   for k in sorted(data):
    if os.getenv('ENGLISH_LESSONS') and k not in os.environ['ENGLISH_LESSONS'].split():continue
    p.evaluate('clearRoom();home()');lesson_play(p,k,False);health(p,errors,(grade,k,w,h))
   print('PASS English lesson native visual routes',grade,w,h,flush=True)
  print('PASS grade',grade,len(data),'English lessons',len(all_ids),'game questions',flush=True)
 b.close()
visual.finish()
