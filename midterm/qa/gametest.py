# Plays one framed game in Chrome, without building the big page. Nothing else is needed than midterm/games, door.js and clubhouse/bank.js.
#   python midterm/qa/gametest.py <game> [pictures-folder]      for example: python midterm/qa/gametest.py plural-crafting /tmp/pics
# kit, mine, egypt and glitch are the four games inside tryouts.html.
# The game tells the test what is on the screen through club.ask, club.step, club.ready and club.end (see midterm/games/README.md).
# Checked at five screen sizes: every question of every level can be answered; the answers and the question are on the screen together with
# most of the picture; the button for the next question can be seen; the answer is reported to the page; words in drawings do not touch;
# nothing is wider than the screen; no errors; no request leaves the page; the round of a lesson has only its own questions and ends at the school question.
import json,os,re,subprocess,sys
from pathlib import Path
from playwright.sync_api import sync_playwright
r=Path(__file__).resolve().parent.parent;sys.path.insert(0,str(r))
from pilot_build import bundles,course_source
game=sys.argv[1];pack='tryouts' if game in ('kit','mine','egypt','glitch') else game;pics=Path(sys.argv[2]) if len(sys.argv)>2 else None
if pics:pics.mkdir(parents=True,exist_ok=True)
SIZES=[(360,640),(390,664),(800,1280),(1024,768),(1366,768)]
if 'SIZE' not in os.environ:                              # all sizes at the same time, about half a minute
 jobs=[subprocess.Popen([sys.executable,'-B',__file__,*sys.argv[1:]],env={**os.environ,'SIZE':str(i)}) for i in range(len(SIZES))]
 sys.exit(max([j.wait() for j in jobs]))
SIZES=[SIZES[int(os.environ['SIZE'])]]
page_html='''<!DOCTYPE html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>body{margin:0}#top{height:52px;background:#fffdf7}iframe{border:0;width:100%;height:calc(100dvh - 52px);display:block}</style></head><body><div id="top"></div><iframe sandbox="allow-scripts"></iframe><script>
const bundles='''+json.dumps({pack:bundles()[pack]},ensure_ascii=False).replace('<','\\u003c')+''';
'''+course_source()+'''
const store={},shelf=()=>store,saveClub=()=>{},today=()=>'2026-01-01',lessons={},pilotSmall=true,log=[],tracks={};
'''+(r/'clubhouse'/'bank.js').read_text()+(r/'arabicPractice.js').read_text()+(r/'door.js').read_text()+'''
function go(part){log.length=0;clubOpen(document.querySelector('iframe'),clubPack('''+json.dumps(game)+'''),{start:'''+json.dumps(game)+''',part,on:{school:()=>log.push(['school']),return:()=>log.push(['return']),done:()=>log.push(['done'])}})}
addEventListener('message',e=>{if(e.data?.event==='answer')log.push(['answer',e.data.id,e.data.right])})
</script></body></html>'''
LOOK='''()=>{const p=club.probe,h=innerHeight,w=innerWidth,bar=document.querySelector('#clubBar')?.getBoundingClientRect().bottom||0
 const part=e=>{const b=e.getBoundingClientRect();return b.width&&b.height?Math.max(0,Math.min(b.bottom,h)-Math.max(b.top,bar))/Math.min(b.height,h-bar):0}
 const seen=(p.see||[]).map(part),answers=[...(p.right||[]),...(p.wrong||[])].map(part)
 const words=[...document.querySelectorAll('svg text')].filter(t=>t.textContent.trim()&&!t.closest('[aria-hidden="true"] symbol')&&t.checkVisibility({opacityProperty:true,visibilityProperty:true})).map(t=>[t.textContent.trim(),t.getBoundingClientRect()]).filter(x=>x[1].width>2)
 const touch=[];for(let i=0;i<words.length;i++)for(let j=i+1;j<words.length;j++){const [a,A]=words[i],[b,B]=words[j],x=Math.min(A.right,B.right)-Math.max(A.left,B.left),y=Math.min(A.bottom,B.bottom)-Math.max(A.top,B.top);if(x>2&&y>Math.min(A.height,B.height)*.3)touch.push(a+' / '+b)}
 return {id:p.id||null,right:p.right?.length||0,wrong:p.wrong?.length||0,said:!!p.said,over:!!p.over,next:p.next?part(p.next):null,why:p.why?part(p.why):null,seen,answers,touch,wide:document.documentElement.scrollWidth-w}}'''
bad={}
def note(size,where,*x):bad.setdefault((size,' '.join(map(str,x))),[]).append(str(where))
def play(frame,page,size,label,limit=60):
 n=0;ids=[];name='%dx%d'%size;skips=0
 while n<limit:
  page.wait_for_timeout(30);a=frame.evaluate(LOOK)
  if a['over']:return ids
  if a['next'] is not None and (a['said'] or not a['id']) and skips<60:      # a screen without a question
   skips+=1
   if a['next']<.95:note(name,label+' after '+(ids[-1] if ids else 'the start'),'the button that leads on is not on the screen')
   if pics and skips<12:page.screenshot(path=str(pics/f'{game}-{name}-{label}-way{skips}.png'))
   frame.evaluate('()=>club.probe.next.click()');continue
  if not a['id'] or a['said']:note(name,label+' after '+(ids[-1] if ids else 'the start'),'no question reported');return ids
  ids.append(a['id']);n+=1
  if a['answers'] and min(a['answers'])<.95:note(name,a['id'],'an answer is off the screen')
  if a['seen'] and a['seen'][0]<.6:note(name,a['id'],'less than 60% of the picture can be seen with the answers')
  for v in a['seen'][1:]:
   if v<.95:note(name,a['id'],'the question is not fully on the screen')
  for t in a['touch']:note(name,a['id'],'words touch:',t)
  if a['wide']>1:note(name,a['id'],'wider than the screen')
  if not a['right']:note(name,a['id'],'club.ask names no right answer');return ids
  if pics and n<4:page.screenshot(path=str(pics/f'{game}-{name}-{label}-{n}.png'))
  wrong=n%3==0 and a['wrong']>0;tries=0
  while True:
   frame.evaluate("([w])=>{const p=club.probe,b=(w?p.wrong:p.right)[0];p.right=w?p.right:p.right.slice(1);b.dispatchEvent(new MouseEvent('click',{bubbles:true}))}",[wrong])
   page.wait_for_timeout(20);b=frame.evaluate(LOOK);tries+=1
   if b['said'] or b['id']!=a['id'] or tries>16:break
   if not b['right']:
    page.wait_for_timeout(900);b=frame.evaluate(LOOK)
    if b['said'] or b['id']!=a['id'] or b['over']:break
    if not b['right']:break
   wrong=False
   if b['answers'] and min(b['answers'])<.95:note(name,a['id'],'a later step is off the screen')
  got=[x for x in page.evaluate('log') if x[0]=='answer']
  if not got or got[-1][1]!=a['id']:note(name,a['id'],'the answer was not reported');return ids
  if (n%3==0 and a['wrong']>0)==got[-1][2]:note(name,a['id'],'the answer was reported the wrong way round')
  for _ in range(60):
   b=frame.evaluate(LOOK)
   if b['next'] is not None or b['over'] or (b['id']!=a['id'] and not b['said']):break
   page.wait_for_timeout(50)
  if b['next'] is not None:
   if pics and n<4:page.screenshot(path=str(pics/f'{game}-{name}-{label}-{n}-after.png'))
   if b['next']<.95:note(name,a['id'],'the button for the next question is not on the screen')
   if b['why'] is not None and b['why']<.7:
    page.wait_for_timeout(120);b=frame.evaluate(LOOK)
    if (b['why'] or 0)<.7:note(name,a['id'],'the explanation is not on the screen')
   frame.evaluate("()=>club.probe.next.click()")
 note(name,label,'did not end after',limit);return ids
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or None,args=['--no-sandbox','--disable-features=IsolateSandboxedIframes'])
 for size in SIZES:
  c=b.new_context(viewport={'width':size[0],'height':size[1]},has_touch=True,reduced_motion='reduce');page=c.new_page();name='%dx%d'%size
  page.on('pageerror',lambda e:note(name,'error',str(e)[:200]));page.on('console',lambda m:m.type=='error' and note(name,'console',m.text[:200]))
  page.on('request',lambda q:q.url.startswith('http') and note(name,'request',q.url[:80]))
  page.set_content(page_html);page.evaluate('go(null)')
  page.wait_for_timeout(500);frame=page.frames[1];levels=frame.locator('.cbPanel .tier-btn').count() or 1;every=[]
  for l in range(levels):
   if l:frame.evaluate('l=>document.querySelectorAll(".cbPanel .tier-btn")[l].click()',l)
   ids=play(frame,page,size,'level%d'%(l+1));every+=ids
   if pics and l==0:page.screenshot(path=str(pics/f'{game}-{name}-end.png'))
   if ['done'] not in page.evaluate('log'):note(name,'level %d'%(l+1),'club.end was not called')
  want=every[:3] if game=='kit' else every[1:4]
  page.evaluate('items=>go({items,label:"درس"})',want);page.wait_for_timeout(500);frame=page.frames[1]
  ids=play(frame,page,size,'lesson')
  if (sorted(ids)!=sorted(want) if game in('kit','mine') else ids!=want):note(name,'lesson','the round asked',ids,'and not',want)
  if frame.locator('.cbSchool').count():frame.locator('.cbSchool').click();page.wait_for_timeout(100)
  if ['school'] not in page.evaluate('log'):note(name,'lesson','no way on to the school question')
  print(name,len(every),'questions in',levels,'levels',flush=True);c.close()
 b.close()
for (size,what),where in bad.items():print('BAD',size,what,'·',len(where),'times:',', '.join(dict.fromkeys(where[:4])),flush=True)
print(game,name,'problems:',len(bad),flush=True);sys.exit(bool(bad))
