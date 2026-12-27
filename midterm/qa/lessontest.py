"""Plays one lesson folder from start to end, by itself, with moving and still pictures and on five screen sizes.
  python3 midterm/qa/lessontest.py ss01            every check on the small file (needs a server on port 3000, see README.md)
  python3 midterm/qa/lessontest.py ss01 phone laptop   only these sizes (phone, small, tablet, upright, laptop); "later" tests only another day
  python3 midterm/qa/lessontest.py ss01 pictures   also saves a picture of every step in midterm/qa/pictures/
It plays once with every answer right, and once with every answer wrong first.
"""
import os,sys
from pathlib import Path
pics=Path(__file__).resolve().parent/'pictures'
from small import *
ID=[a for a in sys.argv[1:] if a not in ("pictures","later")][0];save='pictures' in sys.argv
if save:pics.mkdir(exist_ok=True)
SIZES={'phone':(412,915),'small':(360,640),'tablet':(962,601),'upright':(601,962),'laptop':(1366,700)}
def until(js):
 for _ in range(800):
  if ev(js):return
  wait(40)
 raise AssertionError('never: '+js+' at '+ev(f"lessonData('{ID}').at"))
def healthy(where):
 assert not errors,(where,errors[:3])
 assert not [r for r in requests if not r.startswith(url.rsplit('/',1)[0])],requests
 bad=ev("""()=>{const w=innerWidth,out=[];if(document.documentElement.scrollWidth>w)out.push('page wider than the screen '+document.documentElement.scrollWidth)
  for(const e of document.querySelectorAll('.pair button,.pair label')){const r=e.getBoundingClientRect();if(!r.width)continue;if(r.width<43.5||r.height<43.5)out.push('small button '+(e.innerText||e.id||e.ariaLabel)+' '+Math.round(r.width)+'x'+Math.round(r.height));if(!e.closest('.pkStage')&&(r.left<-1||r.right>w+1))out.push('outside '+e.innerText)}
  for(const e of document.querySelectorAll('.pair .pkLine,.pair .pkTag,.pair .pkSheet p,.pair .lsPicks button'))if(e.scrollWidth>e.clientWidth+4)out.push('too wide '+e.innerText+' '+e.scrollWidth+' in '+e.clientWidth)
  return out}""")
 assert not bad,(where,bad)
def play(name,wrong,at='',again=False):
 ev(f"pairNoSound=false;pairRate=9;{'' if at else 'delete courseShelf().pilots;'}home()");healthy(name+' home')
 if at:ev(f"lessonStart('{ID}','{at}')")
 else:cl(f'[data-pilot="{ID}"]')
 seen=[];n=0
 for _ in range(90):
  if again:wait(25);ev("document.querySelector('.pair [aria-label=Again]')?.click()")
  until('!pairTape||lessonPath.length||document.querySelector(".pair .pkGo")')
  where=ev(f"lessonData('{ID}').at");seen+=[where] if where not in seen else []
  if where=='menu':break
  wait(60);healthy(name+' '+where);n+=1
  if save:page.screenshot(path=str(pics/f'{ID}-{name}-{n:02d}-{where}.png'),full_page=True)
  if where=='door' and ev("!!document.querySelector('.pkMenu button,.pkRoom iframe')"):   # the games behind the door: doortest.py
   ev(f"lessonStart('{ID}',lessons['{ID}'].school?.length?'q1':'menu')");continue
  if ev('lessonPath.length'):
   assert ev('!!lessonPath[0].right?.isConnected'),'The right button is not on the screen at '+where
   ev("""wrong=>{const p=lessonPath[0],w=p.wrong.filter(b=>!b.disabled);(wrong&&w.length&&p.right&&!p.right.classList.contains('pkLit')?w[0]:p.right).click()}""",wrong);wait(60);continue
  if ev("!!document.querySelector('.pair .pkGo')"):ev("document.querySelector('.pair .pkGo').click()");wait(30);continue
  wait(100)
 else:raise AssertionError('stuck at '+where)
 healthy(name+' menu');ev("pilotNotes()");healthy('notes');ev("modal.close()")
 return seen
assert ev(f"!!lessons['{ID}']"),'No lesson with this id in the small file. Build it first.'
print(ID,ev(f"lessons['{ID}'].title"))
only=[a for a in sys.argv[2:] if a in SIZES]
for name,(w,h) in ({} if "later" in sys.argv else {k:v for k,v in SIZES.items() if not only or k in only}).items():
 page.set_viewport_size({'width':w,'height':h})
 print(name,'all right:',play(name,False),ev(f"lessonData('{ID}').first.result"))
 print(name,'wrong first:',play(name+'-wrong',True),ev(f"lessonData('{ID}').first.result"))
if only:print('Only',only);sys.exit()
page.set_viewport_size({'width':412,'height':915})
if ev(f"!!lessons['{ID}'].later"):
 ev(f"lessonData('{ID}').finished='2020-01-01';home()");assert ev(f"lessonDue('{ID}')")
 print('another day:',play('later',False,'day'));assert ev(f"!!lessonData('{ID}').day.date&&!lessonDue('{ID}')")
print('taps Again all the time:',play('again',True,again=True))
page.emulate_media(reduced_motion='no-preference');print('moving pictures:',play('moving',True))
# On a small phone the picture, the words and the buttons fit without scrolling much.
page.set_viewport_size({'width':360,'height':640})
for at in ev(f"Object.keys(lessons['{ID}'].screens)"):
 ev(f"pairRate=9;lessonStart('{ID}','{at}')");wait(700);tall=ev("document.querySelector('.pair').scrollHeight");print('  height of',at,'on 360 by 640:',tall,'(more than one screen)' if tall>900 else '')
print('All checks of',ID,'passed')
