"""Actual Grade5 offline practice routes. The device voice fixture is synthetic and never claims audible Arabic."""
from pathlib import Path
import os,time
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[2]
URL=(ROOT/'midterm/build/index.html').as_uri()
VOICE="""(()=>{window.qaSpeech=[];window.qaVoiceAvailable=false;window.qaCancel=0;window.qaAudio=[];const A=Audio;window.Audio=function(...a){const o=new A(...a);o.addEventListener('playing',()=>qaAudio.push({type:'playing',data:o.src.startsWith('data:audio/mpeg;base64,')}));o.addEventListener('pause',()=>qaAudio.push({type:'pause'}));return o};window.Audio.prototype=A.prototype;
 Object.defineProperty(window,'speechSynthesis',{value:{getVoices:()=>qaVoiceAvailable?[{lang:'ar-EG',localService:true}]:[],speak:u=>qaSpeech.push({text:u.text,lang:u.lang,voice:u.voice.localService}),cancel:()=>qaCancel++}});window.SpeechSynthesisUtterance=function(text){this.text=text};})()"""
def wait(p,expr,ms=15000):
 end=time.monotonic()+ms/1000
 while time.monotonic()<end:
  if p.evaluate(expr):return
  p.wait_for_timeout(100)
 raise AssertionError(expr)
def click(p,l):p.get_by_role('button',name=l,exact=True).tap()
def frame(p,slug):
 p.evaluate('(s)=>{clearRoom();houseGo(s)}',slug);p.locator('iframe').wait_for(timeout=15000);f=p.frames[-1];f.wait_for_selector('#clubBar',timeout=15000)
 if slug in ('kit','mine'):
  for _ in range(5):
   if f.evaluate('!!club.probe.id&&!club.probe.said'):break
   for sel in ('.sport','.next','.cbNext'):
    loc=f.locator(sel).first
    if loc.count() and loc.is_visible():loc.tap();break
   f.wait_for_timeout(250)
 return f
def switch(f,k,enabled):
 click(f,'Settings');click(f,('Read aloud' if k=='read' else 'Hints')+': '+('Off' if enabled else 'On'));click(f,'Close')
def visible44(loc):
 r=loc.bounding_box();assert r and r['width']>=43.5 and r['height']>=43.5,r
with sync_playwright() as pw:
 for w,h in [(360,640),(962,601)]:
  if os.getenv('ARABIC_SIZE') and str(w)!=os.getenv('ARABIC_SIZE'):continue
  b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or None,args=['--no-sandbox','--single-process','--no-zygote','--disable-dev-shm-usage','--disable-features=IsolateSandboxedIframes'])
  c=b.new_context(viewport={'width':w,'height':h},has_touch=True,reduced_motion='reduce');p=c.new_page();p.add_init_script(VOICE);errors=[];p.on('pageerror',lambda e:errors.append(str(e)));requests=[];p.on('request',lambda e:requests.append(e.url) if e.url.startswith(('https:','http:')) else None)
  p.goto(URL,wait_until='domcontentloaded',timeout=120000);c.set_offline(True);p.set_default_timeout(15000)
  f=frame(p,'penalty-shootout');assert p.evaluate('arabicPractice.settings()')=={'read':True,'hints':True};visible44(f.get_by_role('button',name='Read aloud',exact=True));visible44(f.get_by_role('button',name='Hint',exact=True));
  assert f.evaluate('document.documentElement.scrollWidth===innerWidth')
  click(f,'Read aloud');wait(f,"document.querySelector('.cbPracticeStatus').textContent.includes('No local Arabic voice')")
  p.evaluate('qaVoiceAvailable=true');click(f,'Read aloud');wait(p,'qaSpeech.length===1');assert p.evaluate("qaSpeech[0].voice&&qaSpeech[0].lang==='ar-EG'&&/[\\u0600-\\u06FF]/.test(qaSpeech[0].text)")
  before=p.evaluate('clubBank.coins');click(f,'Hint');assert p.evaluate('clubBank.coins')==before;assert f.locator('.cbPracticeStatus').inner_text().startswith('Read the sentence')
  switch(f,'read',False);wait(p,"!arabicPractice.settings().read");assert f.get_by_role('button',name='Read aloud',exact=True).count()==0 and f.get_by_role('button',name='Hint',exact=True).is_visible();assert p.evaluate('qaCancel')>0
  switch(f,'hints',False);wait(p,"!arabicPractice.settings().hints");assert f.get_by_role('button',name='Hint',exact=True).count()==0
  for slug in ('plural-crafting','spot-the-foul','kit','mine'):
   f=frame(p,slug);assert f.evaluate("document.body.classList.contains('cbHintsOff')") and f.get_by_role('button',name='Read aloud',exact=True).count()==0;print('OFF carried',w,slug,flush=True)
  f=frame(p,'plural-crafting');switch(f,'read',True);wait(p,'arabicPractice.settings().read');click(f,'Read aloud');wait(p,'qaSpeech.length===2');assert f.get_by_role('button',name='Hint',exact=True).count()==0
  p.evaluate("clearRoom();lessonStart('ar06','door')");p.locator('.pkMenu button').first.tap();f=p.frames[-1];f.wait_for_selector('#clubBar');assert f.get_by_role('button',name='Read aloud',exact=True).is_visible() and f.get_by_role('button',name='Hint',exact=True).count()==0
  # Exam mode exact bank question recording, and independent hints off.
  p.evaluate("clearRoom();midLesson('ar10');beginPlay(0)");assert p.locator('.apPractice').count()==1;p.evaluate('qaVoiceAvailable=false');click(p,'Read aloud');wait(p,"qaAudio.some(x=>x.type==='playing'&&x.data)",30000);assert p.locator('.coachAsk:visible').count()==0
  click(p,'Read aloud: On');assert p.evaluate('!arabicPractice.settings().read')
  # Existing explanation still contains original read buttons even when practice read is off.
  p.evaluate("midLesson('ar10')");assert p.locator('.apPractice').count()==0 and p.locator('.wordAudio').count()>0
  # Paper practice, Film Studio, guest isolation and reload.
  p.evaluate("lessonStart('ar06','q1')");assert p.locator('.apPractice').count()==1 and p.locator('.apPractice [data-ap=read]').is_hidden()
  p.evaluate("pairStart('q1')");assert p.locator('.apPractice').count()==1 and p.locator('.apPractice [data-ap=read]').is_hidden()
  p.evaluate('start(0)');assert p.locator('.apPractice').count()==1 and p.locator('.apPractice [data-ap=hint]').is_hidden()
  p.evaluate('switchPlayer(1)');assert p.evaluate('arabicPractice.settings()')=={'read':True,'hints':True}
  p.evaluate('switchPlayer(0)');assert p.evaluate('arabicPractice.settings()')=={'read':False,'hints':False}
  p.reload(wait_until='domcontentloaded',timeout=120000);assert p.evaluate('arabicPractice.settings()')=={'read':False,'hints':False};assert not errors,errors;assert not requests,requests
  print('PASS offline actual Grade5 Arabic practice',w,h,flush=True);b.close()
