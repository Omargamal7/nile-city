import sys
if 'lite' in sys.argv:
 from small import *
else:
 from load import *
import re
def verify():
 assert not errors, errors[:3]
 assert ev('document.body.scrollWidth<=innerWidth'),ev('[innerWidth,document.body.scrollWidth,pm,ps]')
 assert ev("""[...document.querySelectorAll('main [onclick*="reading("],dialog [onclick*="reading("]')].every(b=>!!tracks[b.getAttribute('onclick').split("'")[1]])""")
print(ev("""async()=>{let ctx=new AudioContext(),bad=[],n=0;for(let [k,v] of Object.entries(tracks)){if(!k.includes('-pilot-'))continue;try{let b=await ctx.decodeAudioData(Uint8Array.from(atob(v.audio),c=>c.charCodeAt(0)).buffer);if(!b.getChannelData(0).some(x=>Math.abs(x)>.015))bad.push(k);n++}catch{bad.push(k)}}return [n,bad.length,bad.slice(0,3)]}"""))
for w in (360,390,820,1280):
 page.set_viewport_size(dict(width=w,height=844))
 ev('home()');verify()
 for k in 'aw':
  for i in range(10):
   ev(f"pilotStart('{k}',{i})");verify()
   if i in (1,2):ev('pilotCompare()');verify();ev('modal.close()')
   elif i==5:ev('pilotModel()');verify()
   if i==(2 if k=='a' else 3):
    ev("pilotField();pilotFieldPick(0);pilotFieldPick(1)");verify()
    if w==390: shot(k+'field')
print('4 widths, all lessons, models, charts OK',errors[:2])
ev('delete shelf().pilots;home()')
for k in 'aw':
 cl('[data-pilot="'+k+'"]')
 for i in range(8):
  assert ev('ps')==i
  if i in (0,3,4,6,7):
   if i==6:cl('text=In English');cl('text=Explain the school words');cl('dialog .primary')
   if i==4:cl('.pHint')
   if i==0:
    cl('.pAsk button');wait(350);assert ev('!playerAudio.paused && playerAudio.currentTime>0')
   if i==1:pass
   right=ev('pilotQs[pm+pilotSteps[ps]][2]')
   choices=page.locator('.pOpt')
   for j in range(choices.count()):
    if j!=right and i!=7:
     choices.nth(j).click()
     assert ev("!!document.querySelector('.pRetry .pSound')")
   choices.nth(right).click();verify()
   assert ev("!!document.querySelector('.pGood .pSound')")
  if i==2:cl('text=Compare');cl('dialog .pSound');wait(350);assert ev('playerAudio.currentTime>0');cl('dialog .x')
  if i==5:cl('text=Hear an example')
  cl('.pNext')
  if i==(2 if k=='a' else 3):
   assert ev("!!document.querySelector('.pOpt,.pBar')")
   page.locator('.pOpt,.pBar').nth(0).click()
   page.locator('.pOpt,.pBar').nth(1).click()
   cl('.pNext')
 assert ev("!!document.querySelector('.pWrap')")
 cl('.pWrap .primary')
 assert ev("!pilotDue('"+k+"')")
verify()
print('lesson runs ok',ev("JSON.stringify(shelf().pilots).length"))
cl('.user');page.locator('dialog .choice').nth(1).click();assert ev("player===1&&!pilotData('a').finished")
ev("pilotStart('a',3);home()");cl('[data-pilot="a"]');assert ev('ps===3')
page.context.set_offline(False);page.reload(timeout=30000);page.context.set_offline(True)
assert ev("pilotData('a').finished===today() && pilotData('w').finished===today()")
ev("""()=>{const Real=Date;window.Date=class extends Real{constructor(...args){super(...(args.length?args:[Real.now()+86400000]))}};home()}""")
for k in 'aw':
 assert ev("!!pilotDue('"+k+"')")
 cl('[data-pilot="'+k+'"]')
 for i in [8,9]:
  assert ev("ps")==i
  ev("pilotCheck(1-pilotQs[pm+pilotSteps[ps]][2])");verify()
  assert ev("!!document.querySelector('.pRetry .pSound')")
  ev("pilotCheck(pilotQs[pm+pilotSteps[ps]][2])");verify()
  assert ev("!!document.querySelector('.pGood .pSound')")
  cl('.pNext')
 cl('.pWrap .primary')
 assert not ev("!!pilotDue('"+k+"')")
cl('.navtools button:last-child');assert 'After retry' in page.inner_text('dialog');cl('.x')
print('return checks, notes, profiles and reload OK',errors[:3])
if not ev('pilotSmall'):
 cl('text=Exam Mode');cl('.midports .port');cl('[data-rid="ar18"]');cl('.revFoot .primary');verify()
 ev("midLesson('ss6');beginPlay(10)");verify()
 ev("home();originalCity()");verify()
 print('Exam and original games entry ok')
print('errors',errors[:2],requests[:5])
browser.close()
