"""Arabic parsing explanations through the built Grade 5 entry, with real touchscreen taps.
Build first (python3 build.py && python3 midterm/web_build.py), then run this script.
No real profile or API access; use an isolated browser and turn network off after load.
"""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright

ROOT=Path(__file__).resolve().parents[2]
SITE=Path(os.getenv('NILE_ARABIC_SITE') or ROOT/'midterm/site/index.html').resolve()
SIZES=[(360,640),(390,664),(800,1280),(1024,768),(1366,768)]
def contained(p):
 assert p.evaluate("""()=>{let b=document.querySelector('.track-board')?.getBoundingClientRect();if(!b)return false;return [...document.querySelectorAll('.track-token,.track-token small,.track-token span')].filter(e=>e.getBoundingClientRect().width).every(e=>{let r=e.getBoundingClientRect();return r.top>=b.top-1&&r.bottom<=b.bottom+1&&r.left>=b.left-1&&r.right<=b.right+1})}""")
def tactile(p,wrong=False):
 target=p.evaluate("""wrong=>{let q=lessonPath[0],e=wrong&&!q.right.classList.contains('pkLit')?q.wrong.find(x=>!x.disabled):null;e=e||q.right;e.scrollIntoView({block:'nearest'});let b=e.getBoundingClientRect();return [b.x+b.width/2,b.y+b.height/2,b.width,b.height]}""",wrong)
 assert min(target[2:])>=43.5,target
 p.touchscreen.tap(*target[:2])
def game(p,id,wrong):
 p.evaluate("(id)=>{pairRate=99;lessonStart(id,'again');pairNoSound=true}",id)
 seen=[]
 for _ in range(160):
  p.wait_for_timeout(50)
  at=p.evaluate('(id)=>lessonData(id).at',id)
  if at=='menu':break
  if at not in seen:seen.append(at)
  if p.evaluate('lessonPath.length'):
   if p.evaluate('lessonPath[0].right.id==="sentenceAction"'):
    # Two real instructional interaction paths: token itself and large labeled fallback.
    b=p.locator('.track-fallback' if wrong else '#sentenceAction')
    bounds=b.bounding_box();assert min(bounds['width'],bounds['height'])>=43.5
    b.tap()
   else:tactile(p,wrong)
  elif p.locator('.pair .pkGo').count():
   if p.locator('.track-result:not([hidden])').count():contained(p)
   p.locator('.pair .pkGo').tap()
 else:raise AssertionError((id,wrong,seen))
 assert {'show','show2','use'}<=set(seen) and ('fresh' in seen)==wrong,(id,wrong,seen)
 assert p.evaluate('(id)=>!!lessonData(id).finished',id)
 assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
 return seen
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or None,args=['--no-sandbox','--disable-dev-shm-usage','--disable-features=IsolateSandboxedIframes'])
 p=b.new_page(viewport={'width':360,'height':640},has_touch=True,reduced_motion='reduce');errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.goto(SITE.as_uri(),timeout=60000);p.context.set_offline(True)
 for id in ('ar11','ar12'):
  assert p.evaluate('(id)=>!!lessons[id]',id),id
  for w,h in SIZES:
   p.set_viewport_size({'width':w,'height':h})
   for wrong in (False,True):print(id,w,h,wrong,game(p,id,wrong),flush=True)
  p.set_viewport_size({'width':360,'height':640})
  p.evaluate("(id)=>{lessonData(id).finished='2020-01-01';lessonStart(id,'day')}",id)
  p.locator('.lsPicks button').first.wait_for();tactile(p)
  p.wait_for_timeout(400);assert p.evaluate('(id)=>!!lessonData(id).day?.date',id)
  p.emulate_media(reduced_motion='no-preference')
  p.evaluate("(id)=>{pairRate=1;lessonStart(id,'show');pairNoSound=true}",id);p.locator('#sentenceAction').tap()
  p.locator('.track-result:not([hidden])').wait_for()
  assert p.evaluate("Array.from(document.querySelectorAll('.track-result .track-token')).some(e=>e.getAnimations().length>0)")
  p.locator('.pair .pkGo').wait_for(timeout=35000);contained(p)
  p.emulate_media(reduced_motion='reduce')
  for page in ([4,5,6] if id=='ar11' else [23,24,25,26]):
   p.evaluate("id=>lessonStart(id,'menu')",id)
   p.get_by_role('button',name='Practice exam page '+str(page),exact=True).tap()
   p.locator('.quiz .qText').first.wait_for()
   assert p.evaluate("rid")==f'ar{page}' and p.locator('.apPractice').count()==1
 assert not errors,errors
 b.close()
print('PASS both Arabic parsing lessons: native touch, wrong/right, replay, recall, movement and stage fit')
