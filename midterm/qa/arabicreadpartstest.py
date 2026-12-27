"""Real full browser, displayed-order question/choice reading. Synthetic local voices verify routing only, never audible pronunciation."""
from pathlib import Path
import os,time,json,unicodedata
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[2];URL=(ROOT/'midterm/build/index.html').as_uri()
VOICE="""(()=>{window.qaLanguages=['ar','en'];window.qaSpeech=[];window.qaCancel=0;window.qaReads=[];window.qaDelay=35;window.qaAudio=[];let timer=0;const A=Audio;window.Audio=function(...a){const o=new A(...a);o.addEventListener('playing',()=>qaAudio.push(o.src.startsWith('data:audio/mpeg;base64,')||o.src.includes('/a/')),{once:true});return o};Audio.prototype=A.prototype;Object.defineProperty(window,'speechSynthesis',{value:{getVoices:()=>qaLanguages.map(lang=>({lang:lang==='ar'?'ar-EG':'en-GB',localService:true})).concat([{lang:'ar-SA',localService:false}]),speak:u=>{qaSpeech.push({text:u.text,lang:u.lang,local:u.voice.localService});timer=setTimeout(()=>u.onend?.(),qaDelay)},cancel:()=>{qaCancel++;clearTimeout(timer)}}});window.SpeechSynthesisUtterance=function(text){this.text=text};window.addEventListener('message',e=>{if(e.data?.event==='arabic-read')qaReads.push(e.data)})})()"""
def wait(p,expr,ms=20000):
 end=time.monotonic()+ms/1000
 while time.monotonic()<end:
  if p.evaluate(expr):return
  p.wait_for_timeout(80)
 raise AssertionError(expr)
def btn(p,name):return p.get_by_role('button',name=name,exact=True)
def read(p,name):btn(p,name).tap()
def frame_read(p,f,name):
 n=p.evaluate('qaReads.length');btn(f,name).tap();wait(p,f'qaReads.length>{n}')
def actual(f,selector):return f.evaluate("s=>[...document.querySelectorAll(s)].filter(e=>e.getClientRects().length&&!e.closest('[hidden]')).map(e=>(e.innerText||e.textContent||'').trim()).filter(Boolean)",selector)
def norm(t):return ' '.join(unicodedata.normalize('NFC',t).split())
def dims(loc):
 r=loc.bounding_box();assert r and r['width']>=43.5 and r['height']>=43.5,r
for w,h in [(360,640),(962,601)]:
 if os.getenv('ARABIC_SIZE') and str(w)!=os.getenv('ARABIC_SIZE'):continue
 with sync_playwright() as pw:
  b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or None,args=['--no-sandbox','--single-process','--no-zygote','--disable-dev-shm-usage','--disable-features=IsolateSandboxedIframes']);c=b.new_context(viewport={'width':w,'height':h},has_touch=True,reduced_motion='reduce');p=c.new_page();p.add_init_script(VOICE);errors=[];p.on('pageerror',lambda e:errors.append(str(e)));requests=[];p.on('request',lambda e:requests.append(e.url) if e.url.startswith(('http:','https:')) else None);p.goto(URL,wait_until='domcontentloaded',timeout=120000);c.set_offline(True);p.set_default_timeout(18000)
  # No fake availability for unrecorded candidates, exact existing source match is retained.
  assert p.evaluate("arabicPractice.keyFor('أقبح')===null&&arabicPractice.keyFor('نهر النيل ليس بحاجة إلى مساعدتنا. صح أم خطأ؟')==='mid-ar-ar13-q1'")
  assert p.evaluate("()=>{const k=arabicPracticeAudioMap['أقبح'].future;tracks[k]={audio:'unreviewed'};const ok=arabicPractice.keyFor('أقبح')===null;delete tracks[k];return ok}")
  # Framed plural choices in real DOM order, no answer tags in bridge request.
  p.evaluate("houseGo('plural-crafting')");f=p.frames[-1];f.wait_for_selector('#clubBar');dims(btn(f,'Read aloud'));dims(btn(f,'Read choices'));assert f.evaluate('document.documentElement.scrollWidth===innerWidth')
  choices=actual(f,'#optionsGrid button');coins=p.evaluate('clubBank.coins');frame_read(p,f,'Read choices');wait(f,"document.querySelector('.cbPracticeStatus').textContent.includes('Finished reading')");assert p.evaluate('qaReads.at(-1).parts')==choices;assert p.evaluate('Object.keys(qaReads.at(-1)).sort()')==['event','id','mode','parts'];assert p.evaluate('qaReads.at(-1).mode')=='choices';assert p.evaluate('clubBank.coins')==coins
  speech=p.evaluate('qaSpeech.map(x=>x.text)');assert [norm(x) for x in speech]==[norm(x) for x in choices],(speech,choices);assert p.evaluate('qaSpeech.every(x=>x.local&&x.lang===\'ar-EG\')')
  # English-only Word Mine instruction with Arabic choices now really reads both in separate parts.
  p.evaluate("""()=>{clearRoom();houseGo('mine');const g=lessonGames(lessons.tx01)[0];clubOpen(document.querySelector('iframe'),'tryouts',{start:'mine',part:{items:g.items,label:'Practice'},on:{}})}""");f=p.frames[-1];f.wait_for_selector('.news-options .opt');p.evaluate('qaSpeech=[];qaLanguages=[\'ar\',\'en\']');frame_read(p,f,'Read aloud');wait(f,"document.querySelector('.cbPracticeStatus').textContent.includes('Finished reading')");q=actual(f,'.q');assert p.evaluate('qaReads.at(-1).parts')==q;assert p.evaluate('qaSpeech.some(v=>v.lang===\'en-GB\')');
  # All three displayed TX01 Arabic excerpts have exact existing source recordings, so no Arabic voice is needed.
  p.evaluate("qaSpeech=[];qaAudio=[];qaLanguages=['en']");choice=actual(f,'.news-options .opt');frame_read(p,f,'Read choices');wait(f,"document.querySelector('.cbPracticeStatus').textContent.includes('Finished reading')",60000);assert p.evaluate('qaReads.at(-1).parts')==choice;print('TX01 audio',p.evaluate('qaAudio'),p.evaluate('qaSpeech'),p.evaluate('qaReads.at(-1)'),flush=True);assert p.evaluate('qaAudio.length')==len(choice) and p.evaluate('qaAudio.every(Boolean)') and p.evaluate('qaSpeech.length')==0
  # A different Word Mine route has actual unrecorded Arabic word choices: absent voice must identify each unavailable choice.
  p.evaluate("""()=>{clearRoom();houseGo('mine');const g=lessonGames(lessons.ar06)[0];clubOpen(document.querySelector('iframe'),'tryouts',{start:'mine',part:{items:g.items,label:'Practice'},on:{}})}""");f=p.frames[-1];f.wait_for_selector('.wwWall .blk');p.evaluate("qaSpeech=[];qaLanguages=['en']");frame_read(p,f,'Read choices');wait(f,"document.querySelector('.cbPracticeStatus').textContent.includes('Unavailable:')");status=f.locator('.cbPracticeStatus').inner_text();assert 'Choice 1' in status and 'Arabic' in status and 'No local Arabic voice' in status,status;assert p.evaluate("qaSpeech.every(v=>v.lang!=='ar-SA')")
  p.evaluate("qaSpeech=[];qaLanguages=['ar','en']");choice=actual(f,'.wwWall .blk');frame_read(p,f,'Read choices');wait(f,"document.querySelector('.cbPracticeStatus').textContent.includes('Finished reading')");assert p.evaluate('qaReads.at(-1).parts')==choice;assert [norm(x) for x in p.evaluate('qaSpeech.map(x=>x.text)')]==[norm(x) for x in choice],(p.evaluate('qaSpeech'),choice)
  # Exam choices are read from shuffled displayed buttons, never the answer-first source array.
  p.evaluate("clearRoom();midLesson('ar10');beginPlay(0);qaSpeech=[]");dims(btn(p,'Read choices'));opts=actual(p,'.ansbox .ans');assert len(opts)>=2;read(p,'Read choices');wait(p,"document.querySelector('.apStatus').textContent.includes('Finished reading')");assert [norm(x) for x in p.evaluate('qaSpeech.map(x=>x.text)')]==[norm(x) for x in opts],(p.evaluate('qaSpeech'),opts)
  # A click on an answer cancels the remaining queue rather than creating score/answer events for reading.
  p.evaluate('qaSpeech=[];qaDelay=1200');before=p.evaluate('qaCancel');read(p,'Read choices');wait(p,'qaSpeech.length>=1');p.locator('.ansbox .ans').first.tap();p.wait_for_timeout(1400);assert p.evaluate('qaCancel')>before and p.evaluate('qaSpeech.length')<len(opts)
  read(p,'Read aloud: On');assert btn(p,'Read choices').count()==0 and btn(p,'Read aloud').count()==0;assert btn(p,'Hints: On').is_visible();p.evaluate("midLesson('ar10')");assert p.locator('.apPractice').count()==0 and p.locator('.wordAudio').count()>0
  assert not requests,requests;assert not errors,errors;print(f'PASS {w}x{h}: exact assets, DOM-order choices, English/Arabic Mine parts, missing voice, cancellation, no score/network',flush=True);b.close()
