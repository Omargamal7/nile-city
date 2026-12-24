"""The pair lesson, from the announcement to another day. Run it in two or three parts at once:
  python3 midterm/qa/pairtest.py [lite] paths | phones | tablets | laptops | sound
MOTION=no-preference plays it with the moving pictures. Without it the checks use the still version.
"""
import sys
if 'lite' in sys.argv:
 from small import *
else:
 from load import *
FAST=9
def until(js):
 # The page allows no eval, so ask again and again instead of page.wait_for_function.
 for _ in range(600):
  if ev(js):return
  wait(50)
 raise AssertionError('never: '+js)
def idle():until('!pairTape')
def d(js):return ev("(()=>{const d=pairData();return "+js+"})()")
def go(n=1):
 for _ in range(n):idle();cl('.pair .pkGo')
def letters(word,row=''):
 for c in word:cl(f'.pair {row} [data-letter="{c}"]:not(:disabled)')
def fresh():ev("pairNoSound=false;pairRate=%s;delete shelf().pilots;home()"%FAST);cl('[data-pilot="a"]')
def healthy(where):
 # Kit Room moves the focus to its next button. In a frame Chrome may refuse that and only says so.
 errors[:]=[e for e in errors if 'focus-without-user-activation' not in e]
 assert not errors,(where,errors[:3])
 assert not [r for r in requests if not r.startswith(url.rsplit('/',1)[0])],requests
 bad=ev("""()=>{const w=innerWidth,out=[];if(document.documentElement.scrollWidth>w)out.push('page wider than the screen '+document.documentElement.scrollWidth)
  for(const e of document.querySelectorAll('.pair button,.pair label')){const r=e.getBoundingClientRect();if(!r.width)continue;if(r.width<43.5||r.height<43.5)out.push('small '+(e.innerText||e.id||e.ariaLabel)+' '+Math.round(r.width)+'x'+Math.round(r.height));if(!e.closest('.pkStage')&&(r.left<-1||r.right>w+1))out.push('outside '+e.innerText)}
  for(const e of document.querySelectorAll('.pair .pkLine,.pair .pkTag,.pair .pkSheet p'))if(e.scrollWidth>e.clientWidth+1)out.push('Arabic too wide '+e.innerText)
  return out}""")
 assert not bad,(where,bad)
def screen12():
 idle();page.click('.pair [data-who=players]');idle();cl('.pair .pkGo')
 cl('.pair .pkGo');idle();cl('.pair .pkGo');page.wait_for_selector('.pkParts');healthy('parts')
 page.click('.pkParts [data-i="1"]');page.click('.pkParts [data-i="2"]');go()
def sentence(wrong_tap=False,wrong_build=0):
 k=d("d.run.order.find(x=>!d.run.built.includes(x))");idle()
 right='books' if k=='arrive' else 'me';other='school' if k=='arrive' else 'books'
 if wrong_tap:
  cl('#'+other);idle();cl('#'+other);idle()
  assert ev(f"document.querySelector('#{right}').classList.contains('pkLit') && document.querySelector('#{other}').disabled")
 cl('#'+right);idle()
 end='ان' if k=='arrive' else 'ين';bad='ين' if k=='arrive' else 'ان'
 for _ in range(wrong_build):
  letters(bad);cl('.pair .pkGo');until("document.querySelector('.pkSay').innerText.match(/again|light/)");idle()
 if wrong_build>1:assert ev("document.querySelectorAll('.pkLit').length")==1
 letters(end);cl('.pair .pkGo');idle();healthy('sentence');cl('.pair .pkGo')
def task(answers):
 idle()
 for k,(who,end) in answers.items():
  row=f'[data-k={k}]';cl(f'.pair {row} [data-who={who}]');letters(end,row)
 cl('.pair .pkGo');idle();healthy('task')
GOODP={'pensCame':('pens','ان'),'pensSeen':('me','ين')};GOODL={'arrive':('books','ان'),'buy':('me','ين')}
def door():
 assert d('d.at')=='door';assert not ev("!!document.querySelector('.pkOpen')")
 cl('[data-kit=home]');cl('[data-kit=away]');assert ev("!!document.querySelector('.pkOpen')");healthy('door')

if 'paths' in sys.argv:
 fresh();screen12();sentence();sentence();go();door();assert d("d.first.result")=='alone' and not d("d.run.fresh");print('alone ok',d("d.first.part"))
 cl('.pair .pkGo');wait(900)
 kit=[f for f in page.frames if f!=page.main_frame][0];asked=set()
 for _ in range(200):
  x=kit.evaluate("()=>{const p=club.probe,r={id:p.id,over:!!p.over};if(r.over){document.querySelector('.cbSchool').click();return r}if(p.next&&(p.said||!p.id)){p.next.click();return r}if(!p.said&&p.right?.length){const x=p.right[0];p.right=p.right.slice(1);x.dispatchEvent(new MouseEvent('click',{bubbles:true}))}return r}")
  if x['id']:asked.add(x['id'])
  if x['over']:break
  wait(30)
 wait(300);assert len(asked)==6,asked
 assert d("d.at")=='q1' and d("!!d.played")
 assert ev("!shelf().tryouts"),'the game in the menu keeps its own record'
 print('Kit Room at the pair ok');healthy('q1')
 go(3)
 for _ in range(9):cl('.pair .pkGo')
 page.check('[data-tick=job]');page.check('[data-tick=why]');healthy('compare');go(4)
 cl('.pkStrip >> nth=1');idle();cl('.pair .pkGo');assert d("d.finished===today() && d.school[2].strips.join()")=='1'
 cl('.pair .pkMore');go();cl('.pair .pkMore');healthy('line 3');cl('.pair .pkGo');cl('.pair .pkGo');assert d("d.at")=='menu' and d("d.school[3].earlier")
 assert d("d.school[1].ticks.job && d.school[1].ticks.why && !d.school[1].ticks.kit")
 if not ev('pilotSmall'):
  cl('text=Open exam page 17');assert ev("rid")=='ar17';cl('.pairLink button');assert d("d.at")=='menu'
  ev("midLesson('ar13')");assert ev("!!document.querySelector('.pairLink')");ev("midLesson('ar18')");assert ev("[...document.querySelectorAll('.pairLink button')].map(b=>b.getAttribute('onclick')).join()")=="pilotStart('ar10')"
 ev("home()");assert 'Play again' in page.inner_text('[data-pilot="a"]') and not ev("pairDue()")
 ev("""()=>{const Real=Date;window.Date=class extends Real{constructor(...a){super(...(a.length?a:[Real.now()+86400000]))}};home()}""")
 assert 'New challenge' in page.inner_text('[data-pilot="a"]');cl('[data-pilot="a"]')
 go(2);healthy('day');go(2);cl('.pair .pkMore');idle();healthy('gifts');cl('.pair .pkGo');idle();healthy('gifts why');cl('.pair .pkGo');assert d("d.at")=='menu' and d("!!d.day.date") and not ev("pairDue()")
 cl('.navtools button:last-child');assert 'Alone' in page.inner_text('dialog') and 'job, why' in page.inner_text('dialog');cl('.x')
 print('school question, another day and notes ok')
 fresh();screen12();sentence(True);sentence();go();assert d('d.at')=='pens';task(GOODP);cl('.pair .pkGo');door();assert d("d.first.result+d.first.fresh+!!d.first.shown")=='help1false';print('one fresh task ok')
 fresh();screen12();sentence(False,2);sentence();go();task({**GOODP,'pensCame':('me','ان')});assert ev("document.querySelectorAll('.pkTask .pkEn.on').length")==1;cl('.pair .pkGo');task(GOODL);cl('.pair .pkGo');door();assert d("d.first.result+d.first.fresh+!!d.first.shown")=='help2false';print('two fresh tasks ok')
 fresh();screen12();sentence(True);sentence(True);go();idle()
 for t in 'pens','last':
  row='.pair .pkTask >> nth=0';idle();page.click('.pair .pkTask [data-who] >> nth=0')
  for _ in range(3):
   for c in 'يا':page.click(f'.pair .pkTask >> nth=0 >> [data-letter="{c}"]:not(:disabled)')
   wait(720)
  idle();healthy('three slips');cl('.pair .pkGo')
 assert d("d.at")=='show';go(2);door();assert d("d.first.result+d.first.fresh+!!d.first.shown")=='help2true';print('the shown answer ok, never a third task')
 cl('.user');page.locator('dialog .choice').nth(1).click();assert ev("player===1&&!pairData().first");print('two players keep two records')
SIZES={'phones':[(360,640),(390,664),(412,915)],'tablets':[(601,962),(962,601),(820,1180)],'laptops':[(1280,800),(1440,900)]}
for kind in SIZES:
 for w,h in SIZES[kind] if kind in sys.argv else []:
  page.set_viewport_size(dict(width=w,height=h));low=[]
  def look(name):
   healthy((w,h,name))
   if ev("document.documentElement.scrollHeight>innerHeight+1"):low.append(name)
  fresh();idle();look('hear');page.click('[data-who=coach]');idle();look('hear picked');cl('.pair .pkGo');look('turn');cl('.pair .pkGo');idle();look('give');cl('.pair .pkGo');page.wait_for_selector('.pkParts');look('parts');page.click('.pkParts [data-i="0"]');look('parts 2');page.click('.pkParts [data-i="2"]');idle();look('why')
  for order in ("['arrive','buy']","['buy','arrive']"):
   ev(f"pairKeep(d=>{{d.run={{order:{order},built:[]}}}});pairTo('build')");look('build');sentence(True,1);look('next');sentence();idle();look('both')
  ev("pairTo('pens')");idle();look('pens');task({'pensCame':('me','ين'),'pensSeen':('pens','ان')});look('pens wrong');cl('.pair .pkGo');task({'arrive':('school','ين'),'buy':('books','ان')});look('last wrong');cl('.pair .pkGo');idle();look('show')
  ev("pairTo('door')");cl('[data-kit=home]');cl('[data-kit=away]');idle();look('door')
  for at in 'q1','q2','q3','day','menu':
   ev(f"pairTo('{at}')")
   for i in range(12):
    look(at+str(i))
    if at=='menu' or not ev("!!document.querySelector('.pkGo')") or d('d.at')!=at:break
    idle();cl('.pair .pkGo')
  print(w,h,'ok. Needs a scroll:',', '.join(low) or 'nothing')
if 'sound' in sys.argv:
 # Refused once: Carry on, then the same sentence again. Refused twice: the lesson goes on in silence with its words.
 ev("playerAudio.play=()=>Promise.reject(new DOMException('no','NotAllowedError'));0");fresh()
 page.wait_for_selector('#pairCarry');healthy('refused');cl('#pairCarry');screen12();sentence();sentence();go();door();assert ev('pairNoSound');print('no sound at all: the whole lesson runs')
 ev("delete playerAudio.play");fresh();ev('pairRate=1');until('playerAudio.currentTime>.3');ev('playerAudio.pause()');page.wait_for_selector('#pairCarry');at=ev('pairTape.at');cl('#pairCarry');until('playerAudio.currentTime>.3');print('stopped by the phone: carries on from the start of the sentence, was at',round(at))
 ev("pilotNotes()");page.wait_for_selector('#pairCarry',state='attached');cl('.x');cl('#pairCarry');until('playerAudio.currentTime>.3');print('notes opened in the middle ok')
 ev("pairSlower()");wait(900);assert ev('playerAudio.playbackRate')==0.7 and d("d.run.slower");ev("home()");wait(300);assert ev("playerAudio.paused&&!document.querySelector('#pairCarry')");print('slower ok, leaving stops the voice')
 ev("pilotStart('a')");wait(900);ev("originalCity?.()") if not ev('pilotSmall') else None;healthy('leave')
print('errors',errors[:2])
browser.close()
