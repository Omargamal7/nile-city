"""Actual Vocabulary Quest touch game, source IDs, shared reward namespace.
Run SIZE=360,640 MOTION=reduce CHROMIUM=/path/to/chrome python midterm/qa/vocabularyquesttest.py.
Also use 800,1280 and 960,600, both motion preferences. Set QUEST_PICS=1 for screenshots.
Fixtures exercise the production frame, club, door, bank and exact Grade5 items.
"""
from pathlib import Path
import json,os,sys
from playwright.sync_api import sync_playwright
r=Path(__file__).resolve().parents[1]
d=json.loads((r/'packs/g5t1/games/english-workshop.json').read_text())
g=[q for q in d['items'] if any(f'e{i}-' in q['id'] for i in range(506,512))]
assert len(g)==30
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
 def run(f,want,wrongfirst=False,prefix=''):
  for j,q in enumerate(want):
   f.wait_for_function("id=>club.probe.id===id",arg=q['id'])
   assert f.locator('#questPhotoGrid .quest-photo').count()==3
   assert not f.locator('#questPinned').is_visible() and f.locator('#manuscript .blank').inner_text()=='…'
   assert not f.locator('#why').is_visible()
   if j==0 and prefix and os.getenv('QUEST_PICS'):p.screenshot(path=f'/tmp/quest-{size[0]}-{motion}-{prefix}-before.png')
   wrong=wrongfirst and j==0;wordwrong=wrongfirst and j==1;tap_probe(f,wrong)
   assert not f.evaluate('club.probe.said')
   assert f.locator('#questPinned').is_visible() and f.locator('#questPhotoGrid').is_hidden()
   if j==0 and prefix and os.getenv('QUEST_PICS'):p.screenshot(path=f'/tmp/quest-{size[0]}-{motion}-{prefix}-cloze.png')
   tap_probe(f,wordwrong)
   f.wait_for_function('club.probe.said&&!!club.probe.next')
   assert f.locator('#why').is_visible() and q['hint'] in f.locator('#why').inner_text()
   if wordwrong:assert q['options'][q['answer']] in f.locator('#result').inner_text()
   assert [x for x in p.evaluate('log') if x[0]=='answer'][-1]==['answer',q['id'],not (wrong or wordwrong)]
   if j==0 and prefix and os.getenv('QUEST_PICS'):p.screenshot(path=f'/tmp/quest-{size[0]}-{motion}-{prefix}-after.png')
   f.locator('#next').tap()
  f.wait_for_function('club.probe.over')
  assert f.locator('#questAlbum .quest-album-card').count()==len(want)
  assert len([x for x in p.evaluate('log') if x[0]=='answer'])==len(want)
 f=frame()
 for i in range(6):
  if i:p.evaluate('go(null)');f=frame()
  f.locator('#questEntry').tap();f.locator('#questSelect button').nth(i).tap()
  run(f,g[i*5:(i+1)*5],True,prefix=f'group{i+1}')
 p.evaluate('go({items:'+js([q['id'] for q in g[:3]])+',label:"Vocabulary"})');f=frame()
 assert f.locator('#questToggle').is_visible();assert f.locator('#questPhotoGrid').is_visible()
 run(f,g[:3],False,prefix='lesson')
 f.locator('.cbSchool').tap();p.wait_for_timeout(100);assert ['school'] in p.evaluate('log')
 # Existing workshop route still available: exact same bank namespace and IDs.
 p.evaluate('go({items:'+js([g[0]['id']])+',label:"Vocabulary"})');f=frame()
 assert f.locator('#questToggle').is_visible() and f.locator('#questPhotoGrid').is_visible()
 f.locator('#questToggle').tap();assert not f.locator('#questPhotoGrid').is_visible()
 assert f.locator('#choices button').count()==3
 f.wait_for_timeout(1250);tap_probe(f);f.wait_for_function('club.probe.said')
 assert [x for x in p.evaluate('log') if x[0]=='answer']==[['answer',g[0]['id'],True]]
 # Both paths emit the same canonical game/id; replay earns no duplicate reward.
 key='english-workshop/'+g[0]['id'];p.wait_for_timeout(100)
 assert p.evaluate('(k)=>!!store.house.q[k].right',key)
 balance=p.evaluate('clubBank.coins')
 p.evaluate('go({items:'+js([g[0]['id']])+',label:"Vocabulary"})');f=frame();assert f.locator('#questPhotoGrid').is_visible()
 f.wait_for_timeout(1250);tap_probe(f);tap_probe(f);f.wait_for_function('club.probe.said');p.wait_for_timeout(100)
 assert p.evaluate('clubBank.coins')==balance
 assert p.evaluate('(k)=>Object.keys(store.house.q).filter(x=>x.endsWith(k)).length',g[0]['id'])==1
 assert not errors,errors
 print(size,motion,'PASS 30 standalone + 3 lesson + classic and all native targets',flush=True)
 b.close()
