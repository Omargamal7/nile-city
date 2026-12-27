"""Native Grade 6 teaching interactions. Run after build.py g6t1.
Tests actual touchscreen taps, not element.click(), in all 46 Science/Maths
lesson routes. No real account, no network, no sound required.
"""
from pathlib import Path
import os,json,time
from playwright.sync_api import sync_playwright
from visualgate import VisualAudit
visual=VisualAudit()

ROOT=Path(__file__).resolve().parents[2]
PACK=ROOT/'midterm/packs/g6t1'
data={p.parent.name.split('-')[0]:json.loads(p.read_text()) for p in (PACK/'lessons').glob('*/lesson.json') if p.parent.name.startswith(('g6sc','m6'))}
assert len(data)==46
SIZES=[(360,640),(390,664),(800,1280),(1024,768)]
if os.getenv('G6_TOUCH_SIZE'):
 SIZES=[tuple(map(int,os.environ['G6_TOUCH_SIZE'].split('x')))]
ARGS=['--no-sandbox','--disable-dev-shm-usage','--disable-features=IsolateSandboxedIframes']
if os.getenv('SINGLE_PROCESS'):ARGS+=['--single-process','--no-zygote','--disable-gpu']
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or None,args=ARGS)
 errors=[]
 def open_page(w,h):
  q=b.new_page(viewport={'width':w,'height':h},has_touch=True,reduced_motion='no-preference' if w==1024 else 'reduce')
  q.on('pageerror',lambda e:errors.append(str(e)))
  q.add_init_script("Object.defineProperty(window,'speechSynthesis',{value:undefined})")
  q.goto((ROOT/'midterm/build/g6t1/index.html').as_uri(),timeout=30000)
  q.wait_for_function('()=>typeof lessons==="object"&&Object.keys(lessons).length>=46')
  return q
 p=None
 def tap(expr,where):
  r=p.evaluate('''()=>{const b=('''+expr+''');if(!b||b.disabled||b.getAttribute('aria-disabled')==='true')throw Error('missing action');
    b.scrollIntoView({block:'center',inline:'center'});const r=b.getBoundingClientRect(),x=r.x+r.width/2,y=r.y+r.height/2,e=document.elementFromPoint(x,y);
    return {x,y,w:r.width,h:r.height,hit:!!e&&b.contains(e),tag:b.tagName,id:b.id,cls:b.className}}''')
  assert r['hit'] and r['w']>=43 and r['h']>=43,(where,r)
  p.touchscreen.tap(r['x'],r['y'])
 def wait_ready():
  p.wait_for_function("""()=>lessonPath.length>0||!!document.querySelector('.pair .pkGo')||!!document.querySelector('.pair .pkMenu')""",timeout=20000)
 for w,h in SIZES:
  stage_count=fallback_count=replays=marked=0
  for index,(k,d) in enumerate(sorted(data.items())):
   # Bound renderer memory across long offline lesson batches. All actions and
   # persistence assertions for an individual full route still run in one page;
   # separate existing tests cover reload/account continuity.
   if index%12==0:
    if p:p.close()
    p=open_page(w,h)
   if os.getenv('G6_TOUCH_PROGRESS'):print('Route',w,h,k,flush=True)
   p.evaluate('k=>{clearRoom();home();pairRate=80;lessonStart(k,"again");pairNoSound=true}',k)
   expected={s['name']:s for s in d['steps']}
   started=set();used_wrong=False;replayed=False;seen=[]
   for i in range(100):
    wait_ready()
    at=p.evaluate('(k)=>lessonData(k).at',k)
    if at=='door':break
    assert at in expected,(w,h,k,at)
    s=expected[at]
    if at not in seen:seen.append(at)
    probe=p.evaluate('lessonPath.length?{scene:!!lessonPath[0].sceneAction,wrong:lessonPath[0].wrong.length}:null')
    assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),(w,h,k,at)
    assert not errors,(w,h,k,at,errors)
    where=f'{w}x{h} {k} {at}'
    visual.check(p,where+' '+('ready' if probe else 'feedback'))
    if s.get('scene')=='g6sc-focused-body' and s.get('do') and not probe:
     p.evaluate('window.scrollTo(0,0)')
     fit=p.evaluate("()=>[...document.querySelectorAll('.pkGo,.pkMore')].map(b=>b.getBoundingClientRect().bottom<=innerHeight+2)")
     assert len(fit)==2 and all(fit),(where,'focused Next/Replay must fit initial viewport',fit)
    if probe and probe['scene']:
     assert s.get('do') and not s.get('choices') and at not in started,where
     assert p.evaluate('document.querySelector(".pkStage").dataset.sceneAction')=='ready'
     assert p.evaluate('document.querySelector(".g6SceneStart").getBoundingClientRect().height')>=54
     assert p.evaluate('getComputedStyle(document.querySelector(".pkSay")).fontSize')!='0px'
     before=p.evaluate('(k)=>JSON.stringify(lessonData(k).run)',k)
     # Every demo uses native stage on two widths, and native fallback on two.
     native=w in (360,800)
     tap('lessonPath[0].right' if native else 'lessonPath[0].fallback',where)
     if native:stage_count+=1
     else:fallback_count+=1
     started.add(at)
     p.wait_for_function('()=>!lessonPath.length&&!!document.querySelector(".pkMore")',timeout=20000)
     assert p.evaluate('(k)=>JSON.stringify(lessonData(k).run)',k)==before,(where,'ungraded move changed grade')
     assert p.evaluate('document.querySelector(".pkStage").dataset.sceneAction')=='replay',where
     if not replayed:
      # Replay once in every lesson using the other native control. It must not mark
      # an answer or change lesson position and must restore its next/replay buttons.
      tap('document.querySelector(".pkMore")' if native else 'document.querySelector(".pkSceneHit")',where+' replay')
      p.wait_for_function('()=>!lessonPath.length&&!!document.querySelector(".pkMore")',timeout=20000)
      assert p.evaluate('(k)=>JSON.stringify(lessonData(k).run)',k)==before
      assert p.evaluate('(k)=>lessonData(k).at',k)==at
      replayed=True;replays+=1
    elif probe:
     assert s.get('choices'),(where,'unexpected answer probe')
     assert not p.evaluate('!!document.querySelector(".pkStage .pkSceneHit")'),(where,'choice screen looks like a picture action')
     assert p.evaluate('document.querySelector(".pkStage").dataset.sceneAction')=='static'
     if at in ('use','try') and probe['wrong'] and not used_wrong:
      tap('lessonPath[0].wrong.find(b=>!b.disabled)',where+' wrong');used_wrong=True
     else:
      tap('lessonPath[0].right',where+' answer');marked+=not s.get('free')
    else:
     tap('document.querySelector(".pair .pkGo")',where+' next')
   else:raise AssertionError((w,h,k,'stuck',seen))
   expect={s['name'] for s in d['steps'] if s.get('do') and not s.get('choices')}
   assert started==expect,(w,h,k,expect-started,started-expect)
   if 'fresh' in expected and any(s['name'] in ('use','try') and len(s.get('choices',{}))>1 and not s.get('free') for s in d['steps']):
    assert used_wrong and 'fresh' in seen,(w,h,k,'wrong→fresh route missing',seen)
   assert p.evaluate('(k)=>!!lessonData(k).finished',k),(w,h,k)
   assert not errors,(w,h,k,errors)
  print(f'PASS {w}x{h}: 46 complete lesson routes, native stage={stage_count}, native fallback={fallback_count}, replays={replays}, marked correct={marked}',flush=True)
 b.close()
visual.finish()
