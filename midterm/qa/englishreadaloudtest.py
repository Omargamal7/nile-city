"""Offline native English read-aloud regression with a synthetic local English voice."""
from pathlib import Path
from datetime import datetime,timezone
import os,json
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[2]
g=int(os.environ['EXAM_GRADE']);
HTML=Path(os.environ.get('ENGLISH_READ_HTML',str(ROOT/'midterm/site'/('' if g==5 else 'g6t1')/'index.html')))
url='https://nilecity.pages.dev/'+('g6t1/' if g==6 else '')
MOCK="""if(window===window.top){window.utterances=[];window.cancelCount=0;window.voiceAvailable=true;window.activeU=null;window.readEvents=[];class U{constructor(text){this.text=text}};Object.defineProperty(window,'SpeechSynthesisUtterance',{value:U});Object.defineProperty(window,'speechSynthesis',{value:{getVoices:()=>window.voiceAvailable?[{lang:'en-US',localService:true,name:'Test English'}]:[],speak(u){window.utterances.push({text:u.text,lang:u.lang});window.activeU=u},cancel(){window.cancelCount++;window.activeU=null}}});window.addEventListener('message',e=>{if(e.data?.event==='english-read')window.readEvents.push(e.data)})}"""
def tap(f,expr):
 e=f.evaluate_handle(expr).as_element();assert e,expr;e.tap();e.dispose()
def finish(p):
 p.evaluate("()=>{for(let i=0;i<64&&activeU;i++){const u=activeU;activeU=null;u.onend?.()}}")
def check(f,p):
 b=f.locator('[data-cb=en-read]');assert b.is_visible() and b.is_enabled()
 assert min(b.bounding_box()['width'],b.bounding_box()['height'])>=44
 assert f.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
 prev=p.evaluate('utterances.length');b.tap();p.wait_for_function('()=>!!activeU')
 # Assert current DOM question/choices in rendered order, no hidden bank hints.
 expected=f.evaluate(r"""()=>{const v=e=>e&&e.getClientRects().length&&!e.closest('[hidden]')&&getComputedStyle(e).visibility!=='hidden';const text=e=>{let t=e.innerText;const blank=e.querySelector('.blank[aria-label="blank to fill"]');if(blank&&v(blank))t=t.replace(blank.innerText,' blank to fill ');return t.trim().replace(/\s+/g,' ')};const stem=['context','manuscript','questPinned','storySelected','repairInstruction','repairText','essayBench .essay-carry','prompt'].map(id=>document.querySelector('#'+id)).filter(v).map(text).filter(Boolean);const choices=Array.from(document.querySelectorAll('button')).filter(e=>v(e)&&!e.disabled&&[...club.probe.right,...club.probe.wrong].includes(e));return [...new Set(stem),...choices.map((e,i)=>'Option '+(i+1)+'. '+(e.getAttribute('aria-label')||text(e)).trim())]}""")
 actual=p.evaluate('readEvents.at(-1).parts')
 assert actual==expected,(actual,expected)
 assert f.locator('#why').is_hidden() and f.locator('#result').is_hidden()
 assert b.get_attribute('aria-pressed')=='true'
 finish(p);f.wait_for_function("()=>document.querySelector('.cbEnglishStatus').textContent==='Finished reading.'")
 spoken=p.evaluate(f'utterances.slice({prev})');assert [x['text'] for x in spoken]==expected,(spoken,expected)
 assert all(x['lang']=='en-US' for x in spoken)
 assert b.get_attribute('aria-pressed')=='false'
 return expected
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM') or None,args=['--no-sandbox','--disable-dev-shm-usage'])
 for w,h in [(360,640),(601,962)]:
  c=b.new_context(viewport={'width':w,'height':h},has_touch=True,reduced_motion='reduce',offline=True,timezone_id='Africa/Cairo')
  p=c.new_page();errs=[];p.on('pageerror',lambda e:errs.append(str(e)))
  p.add_init_script(MOCK);p.clock.set_fixed_time(datetime(2026,12,29,12,tzinfo=timezone.utc))
  def route(r):
   if r.request.is_navigation_request and r.request.url.split('#')[0]==url:r.fulfill(path=str(HTML),content_type='text/html')
   else:r.abort()
  p.route('**/*',route)
  # Arabic user's read toggle off must not disable English.
  for n in ([501,502,506,512] if g==5 else [601,602,605,613]):
   p.goto('about:blank');p.goto(url+f'#exam-E{n}');p.locator('.pExamRound').wait_for()
   p.evaluate("arabicPractice.change('read',false)")
   p.locator('.pExamRound').tap();f=p.frames[-1];f.wait_for_function('()=>typeof club==="object"&&!!club.probe.id')
   assert p.evaluate('utterances.length')==0
   check(f,p)
   if n==g*100+1 and os.environ.get('READ_PICS'):p.screenshot(path=str(Path(os.environ['READ_PICS'])/f'read-g{g}-{w}.png'))
   # A reading in progress must stop on the next real stage/answer.
   speaker=f.locator('[data-cb=en-read]');speaker.tap();p.wait_for_function('()=>!!activeU')
   cancelled=p.evaluate('cancelCount')
   tap(f,'club.probe.right[0]');p.wait_for_function(f'()=>cancelCount>{cancelled}')
   assert not p.evaluate('activeU')
   if not f.evaluate('!!club.probe.said'):check(f,p)
   # Complete remaining stages; the post-answer control must be disabled.
   for _ in range(12):
    if f.evaluate('!!club.probe.said'):break
    tap(f,'club.probe.right[0]')
   f.wait_for_function('()=>!!club.probe.said');assert speaker.is_disabled()
   tap(f,'club.probe.next');f.wait_for_function('()=>!!club.probe.id&&!club.probe.said');assert speaker.is_enabled()
   p.evaluate('voiceAvailable=false')
   before=p.evaluate('utterances.length');speaker.tap()
   f.wait_for_function("()=>document.querySelector('.cbEnglishStatus').textContent.includes('No local English')")
   assert p.evaluate('utterances.length')==before and speaker.get_attribute('aria-pressed')=='false'
   p.evaluate('voiceAvailable=true');speaker.tap();p.wait_for_function('()=>!!activeU')
   # Explicit stop and return both clear active speech.
   speaker.tap();p.wait_for_function('()=>!activeU');assert speaker.get_attribute('aria-pressed')=='false'
   speaker.tap();p.wait_for_function('()=>!!activeU');f.locator('[data-cb=back]').tap();p.locator('.pExamPage').wait_for();p.wait_for_function('()=>!activeU')
   assert not errs,errs
   print('PASS',g,w,h,n,'exact visible speech / ordered choices / native stage & answer cancel / missing voice / explicit Stop / Back',flush=True)
  c.close()
 b.close()
