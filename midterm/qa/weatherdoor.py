"""The weather lesson's door into Match Weather: its five weather questions in order, then the way to the school question.
  python3 midterm/qa/weatherdoor.py        (small file on port 3000, see README.md)
"""
import sys
from small import *
out=sys.argv[1] if len(sys.argv)>1 else ''
def inside():
 page.wait_for_selector('.pkRoom iframe');f=page.query_selector('.pkRoom iframe').content_frame();f.wait_for_selector('.option-btn');return f
def healthy(f,where):
 assert not errors,(where,errors[:3])
 wide=f.evaluate('document.documentElement.scrollWidth-innerWidth');assert wide<=1,(where,'too wide by',wide)
def round_(f):
 seen=[]
 for n in range(5):
  seen.append(f.evaluate("state.queue[state.qIndex].item.id") if f.evaluate("typeof state!=='undefined'") else f.inner_text('#promptAr'))
  assert f.evaluate("getComputedStyle(document.querySelector('.tier-nav')).display")=='none'
  healthy(f,n)
  # The first button, right or wrong. The game marks the right one itself.
  f.evaluate("document.querySelector('.option-btn').click()");wait(60)
  assert f.evaluate("document.querySelectorAll('.option-btn.is-correct').length")==1
  assert f.evaluate("!document.querySelector('#nextBtn').hidden")
  f.evaluate("document.querySelector('#nextBtn').click()");wait(60)
 return seen
for name,(w,h) in {'phone':(412,915),'small':(360,640),'tablet':(962,601),'laptop':(1366,700)}.items():
 page.set_viewport_size({'width':w,'height':h});ev("pairNoSound=false;pairRate=9;delete shelf().pilots;home()")
 ev("lessonStart('ss03','door')");page.wait_for_selector('.pair .pkGo');before=ev("JSON.stringify(Object.keys(shelf()))")
 cl('.pair .pkGo');f=inside();seen=round_(f);healthy(f,'end')
 assert len(set(seen))==5,seen
 assert f.is_visible('#schoolBtn') and not f.is_visible('#nextTierBtn')
 if out:page.screenshot(path=f'{out}-{name}.png')
 if f.is_visible('#rematchBtn'):
  f.click('#rematchBtn');f.wait_for_selector('.option-btn')
  while f.is_visible('.option-btn'):
   f.evaluate("document.querySelector('.option-btn').click()");wait(40);f.evaluate("document.querySelector('#nextBtn').click()");wait(40)
  assert f.is_visible('#schoolBtn')
 f.click('#schoolBtn');wait(300);assert ev("lessonData('ss03').at")=='q1' and ev("!!lessonData('ss03').played&&!!lessonData('ss03').game")
 # Back to the lesson from inside the game.
 ev("lessonStart('ss03','door')");page.wait_for_selector('.pair .pkGo');cl('.pair .pkGo');f=inside();f.click('.back-link');wait(300)
 assert ev("lessonData('ss03').at")=='door' and page.is_visible('.pair .pkGo')
 assert ev("JSON.stringify(Object.keys(shelf()))")==before,'the menu games got a record'
 print(name,'the same five questions in this order:',seen)
assert not errors,errors
print('Match Weather opens at its weather part and comes back')
