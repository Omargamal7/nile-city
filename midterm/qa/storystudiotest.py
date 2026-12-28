"""Actual Story Studio touch game, source IDs, shared reward namespace.
Run SIZE=360,640 MOTION=reduce CHROMIUM=/path/to/chrome python midterm/qa/storystudiotest.py.
Also use 800,1280 and 960,600, both motion preferences. Set QUEST_PICS=1 for screenshots.
Fixtures exercise the production frame, club, door, bank and exact Grade5 items.
"""
from pathlib import Path
import json,os,sys
from playwright.sync_api import sync_playwright
r=Path(__file__).resolve().parents[1]
d=json.loads((r/'packs/g5t1/games/english-workshop.json').read_text())
g=[q for q in d['items'] if 'e512-' in q['id']]
assert len(g)==4
def js(x):return json.dumps(x,ensure_ascii=False).replace('<','\\u003c')
raw=(r/'games/english-workshop.html').read_text()
bundle=raw.replace('</head>','<style>'+(r/'games/club.css').read_text()+'</style><script>const clubQuestions='+js(d)+';\n'+(r/'games/sound.js').read_text()+'\n'+(r/'games/club.js').read_text()+'</script></head>')
# Real frame contract, actual bank and door.
op=dict(first=True,id='g5t1',games=['english-workshop'],name='Grade 5',subjects={'en':dict(name='English')},about={'english-workshop':dict(topic='Workshop',title='Workshop')})
html='<!doctype html><html><head><meta name="viewport" content="width=device-width,initial-scale=1"><style>body{margin:0}#top{height:52px;background:#fffdf7}iframe{border:0;width:100%;height:calc(100dvh - 52px);display:block}</style></head><body><div id="top"></div><iframe sandbox="allow-scripts"></iframe><script>const bundles='+js({'english-workshop':bundle})+';const openPack='+js(op)+';\n'+(r/'course.js').read_text()+'\nconst store={},shelf=()=>store,saveClub=()=>{},today=()=>"2026-01-01",lessons={},pilotSmall=true,log=[];\n'+(r/'clubhouse/bank.js').read_text()+(r/'door.js').read_text()+'''
function go(part){log.length=0;clubOpen(document.querySelector('iframe'),clubPack('english-workshop'),{start:'english-workshop',part,on:{school:()=>log.push(['school']),return:()=>log.push(['return']),done:()=>log.push(['done'])}})}
addEventListener('message',e=>{if(e.data?.event==='answer')log.push(['answer',e.data.id,e.data.right])})
</script></body></html>'''
size=tuple(map(int,os.getenv('SIZE','360,640').split(',')));motion=os.getenv('MOTION','reduce')
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or None,args=['--no-sandbox','--disable-dev-shm-usage','--disable-features=IsolateSandboxedIframes'])
 c=b.new_context(viewport={'width':size[0],'height':size[1]},is_mobile=True,device_scale_factor=1,has_touch=True,reduced_motion=motion)
 p=c.new_page();errors=[];p.on('pageerror',lambda e:errors.append(str(e)));p.on('console',lambda m:m.type=='error' and 'focus-without-user-activation' not in m.text and errors.append(m.text));p.set_content(html);p.evaluate('go(null)')
 def frame():
  f=p.frames[1];f.wait_for_function('typeof club==="object"');return f
 def tap_probe(f,wrong=False):
  f.wait_for_function("club.probe.right?.length")
  d=f.evaluate("""()=>({w:innerWidth,h:innerHeight,wide:document.documentElement.scrollWidth,ds:club.probe.right.concat(club.probe.wrong).map(b=>{const r=b.getBoundingClientRect();return [r.width,r.height,r.top,r.bottom]})})""")
  assert d['w']==size[0] and d['wide']<=d['w']+1 and all(a[0]>=44 and a[1]>=44 and a[2]>=48 and a[3]<=d['h']+1 for a in d['ds']),d
  xy=f.evaluate("w=>{const r=(w?club.probe.wrong:club.probe.right)[0].getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]}",wrong)
  p.touchscreen.tap(xy[0],xy[1]+52)
 def run(f,want,wrong=False,tag=''):
  for j,q in enumerate(want):
   f.wait_for_function("id=>club.probe.id===id",arg=q['id'])
   assert not f.locator('#storyMountain').is_visible()
   assert not f.locator('#why').is_visible()
   assert f.locator('#choices button').count()==len(q['options'])
   if os.getenv('QUEST_PICS'):p.screenshot(path=f'/tmp/story-{size[0]}-{motion}-{tag}-{j}-before.png')
   eventwrong=wrong and j==0;stagewrong=wrong and j==1
   tap_probe(f,eventwrong);assert not f.evaluate('club.probe.said')
   assert f.locator('#storyMountain .plot-node').count()==5
   filled=f.locator('#storyMountain .filed').count()
   assert (filled==0 if j==0 else filled>=j)
   if os.getenv('QUEST_PICS'):p.screenshot(path=f'/tmp/story-{size[0]}-{motion}-{tag}-{j}-place.png')
   tap_probe(f,stagewrong);f.wait_for_function('club.probe.said&&!!club.probe.next')
   assert q['hint'] in f.locator('#why').inner_text()
   assert q['options'][q['answer']] in f.locator('#storySelected').inner_text()
   assert [x for x in p.evaluate('log') if x[0]=='answer'][-1]==['answer',q['id'],not(eventwrong or stagewrong)]
   assert f.locator('#storyMountain .arrival').count()==1
   if stagewrong:assert f.locator('#storyMountain .wrong-place').count()==1
   if eventwrong:assert f.locator('#result .try').count()==1
   if os.getenv('QUEST_PICS'):p.screenshot(path=f'/tmp/story-{size[0]}-{motion}-{tag}-{j}-after.png')
   f.locator('#next').tap()
  f.wait_for_function('club.probe.over')
  assert len([x for x in p.evaluate('log') if x[0]=='answer'])==len(want)
  assert f.locator('#storyCompleted .story-finale').count()==len(want)+(1 if any(q['id']==g[0]['id'] for q in want) else 0)
  if os.getenv('QUEST_PICS'):p.screenshot(path=f'/tmp/story-{size[0]}-{motion}-{tag}-summary.png')
 f=frame();f.locator('#storyEntry').tap();run(f,g,True,'standalone')
 p.evaluate('go({items:'+js([q['id'] for q in g])+',label:"Plot mountain"})');f=frame()
 assert f.locator('#storyToggle').is_visible();assert not f.locator('#questToggle').is_visible();assert f.locator('#scene[data-mode=story]').is_visible()
 run(f,g,False,'lesson')
 f.locator('.cbSchool').tap();p.wait_for_timeout(100);assert ['school'] in p.evaluate('log')
 p.evaluate('go({items:'+js([g[0]['id']])+',label:"Plot mountain"})');f=frame()
 assert f.locator('#storyToggle').is_visible() and f.locator('#scene[data-mode=story]').is_visible()
 f.locator('#storyToggle').tap();assert not f.locator('#scene[data-mode=story]').is_visible()
 f.wait_for_timeout(1250);tap_probe(f);f.wait_for_function('club.probe.said');p.wait_for_timeout(100)
 key='english-workshop/'+g[0]['id'];assert p.evaluate('(k)=>!!store.house.q[k].right',key)
 balance=p.evaluate('clubBank.coins')
 p.evaluate('go({items:'+js([g[0]['id']])+',label:"Plot mountain"})');f=frame();assert f.locator('#scene[data-mode=story]').is_visible()
 f.wait_for_timeout(1250);tap_probe(f);tap_probe(f);f.wait_for_function('club.probe.said');p.wait_for_timeout(100)
 assert p.evaluate('clubBank.coins')==balance
 assert p.evaluate('(k)=>Object.keys(store.house.q).filter(x=>x.endsWith(k)).length',g[0]['id'])==1
 assert not errors,errors
 print(size,motion,'PASS 4 standalone + 4 lesson + classic and reward replay; 19 native actions',flush=True)
 b.close()
