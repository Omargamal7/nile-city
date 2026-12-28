"""Exact real Workshop framing, both actual grade banks, native touches, canonical bank events."""
from pathlib import Path
import json,os,sys,shutil
from playwright.sync_api import sync_playwright
R=Path(__file__).resolve().parents[1];P=Path(os.getenv('REPAIR_PICS','/tmp/nile-grammar-repair'));P.mkdir(parents=True,exist_ok=True)
SIZES=[(360,640),(390,664),(800,1280),(1024,768),(1366,768)]
GRADE=os.getenv('GRADE');SIZE=os.getenv('SIZE')
if SIZE is not None:SIZES=[SIZES[int(SIZE)]]
GRADES=[GRADE] if GRADE else ['g5t1','g6t1']
def js(x):return json.dumps(x,ensure_ascii=False).replace('<','\\u003c')
def page_source(grade,bank):
 raw=(R/'games/english-workshop.html').read_text()
 body=raw.replace('</head>','<style>'+(R/'games/club.css').read_text()+'</style><script>const clubQuestions='+js(bank)+';\n'+(R/'games/sound.js').read_text()+'\n'+(R/'games/club.js').read_text()+'</script></head>')
 pack={'first':grade=='g5t1','id':grade,'games':['english-workshop'],'name':'Grade '+grade[1],'subjects':{'en':{'name':'English'}},'about':{'english-workshop':{'topic':'Writer’s Workshop','title':'Writer’s Workshop','subject':'en'}}}
 return '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>body{margin:0}#top{height:52px;background:#fffdf7}iframe{border:0;width:100%;height:calc(100dvh - 52px);display:block}</style></head><body><div id="top"></div><iframe sandbox="allow-scripts"></iframe><script>const bundles='+js({'english-workshop':body})+';const openPack='+js(pack)+';const store={sound:false},shelf=()=>store,saveClub=()=>{},today=()=>"2026-01-01",lessons={},pilotSmall=true,log=[],bankLog=[];\n'+(R/'clubhouse/bank.js').read_text()+(R/'door.js').read_text()+'''
clubBank.on(e=>bankLog.push(e));
function go(part){log.length=0;bankLog.length=0;clubOpen(document.querySelector('iframe'),'english-workshop',{start:'english-workshop',part,on:{school:()=>log.push(['school']),return:()=>log.push(['return']),done:()=>log.push(['done'])}})}
addEventListener('message',e=>{if(e.data?.event==='answer')log.push(['answer',e.data.id,e.data.right])})
</script></body></html>'''
def layout(frame,where):
 a=frame.evaluate("""()=>{const p=club.probe,h=innerHeight,w=innerWidth,bar=document.querySelector('#clubBar').getBoundingClientRect().bottom;const rect=e=>{const b=e.getBoundingClientRect();return {w:b.width,h:b.height,visible:b.width&&b.height?Math.max(0,Math.min(b.bottom,h)-Math.max(b.top,bar))/Math.min(b.height,h-bar):0}};return {answers:[...(p.right||[]),...(p.wrong||[])].map(rect),see:(p.see||[]).map(rect),wide:document.documentElement.scrollWidth-w}}""")
 assert a['wide']<=1,(where,'horizontal overflow',a)
 assert a['answers'] and all(q['w']>=43.5 and q['h']>=43.5 and q['visible']>=.95 for q in a['answers']),(where,'touch/visible',a)
 assert a['see'] and a['see'][0]['visible']>=.6 and all(q['visible']>=.95 for q in a['see'][1:]),(where,'stage/prompt',a)
def tap(e):e.tap(timeout=6000)
def wait_answer(page,id,good,base):
 page.wait_for_function('([n])=>log.filter(e=>e[0]==="answer").length===n',arg=[base+1],timeout=3000)
 logs=page.evaluate('log.filter(e=>e[0]==="answer")')
 assert logs[-1]==['answer',id,good] and len(logs)==base+1,(id,logs[-2:])
 bl=page.evaluate('bankLog.filter(e=>e.event==="answer")')
 assert bl[-1]['game']=='english-workshop' and bl[-1]['id']==id and bl[-1]['right']==good and len(bl)==base+1,(id,bl[-2:])
 if not good:assert bl[-1]['coins']==0
def feedback(fr,where):
 fr.locator('#next').wait_for()
 # Continue is fixed below, and the text feedback is scrolled into view by club.ready.
 fr.wait_for_timeout(120)
 a=fr.evaluate("""()=>{const r=club.probe.next.getBoundingClientRect(),w=club.probe.why.getBoundingClientRect();return {next:r.bottom<=innerHeight+1&&r.top>=48,why:Math.max(0,Math.min(w.bottom,r.top)-Math.max(w.top,48))/Math.min(w.height,r.top-48),wide:document.documentElement.scrollWidth-innerWidth}}""")
 assert a['next'] and a['why']>=.7 and a['wide']<=1,(where,'feedback reachability',a)
def play_repair(fr,page,q,wrong,where):
 r=q['visual']['repair'];assert fr.evaluate('club.probe.id')==q['id'],where
 assert fr.locator('#repairBench').is_visible() and not fr.locator('#choices').is_visible()
 assert fr.locator('#repairText').text_content()==''.join(r['before']),(where,fr.locator('#repairText').text_content(),r['before'])
 assert fr.locator('#repairText .repair-change').count()==0
 base=page.evaluate('log.filter(e=>e[0]==="answer").length')
 layout(fr,where+' target')
 if os.getenv('PICS') and q['id'] in ('g6t1-en-p1-e609-3','g5t1-en-p1-e561-4'):page.screenshot(path=str(P/(q['id']+'-target.png')))
 targets=fr.locator('.repair-target');assert targets.count()==len(r['targets'])
 for j,t in enumerate(r['targets']):
  assert targets.nth(j).get_attribute('data-repair-target')==str(t)
  tap(targets.nth(j));assert page.evaluate('log.filter(e=>e[0]==="answer").length')==base,(where,'premature answer')
  if j+1<len(r['targets']):assert not fr.locator('#choices').is_visible() and fr.locator('.repair-target.selected').count()==j+1
 fr.locator('#choices').wait_for();layout(fr,where+' replacement');
 if os.getenv('PICS') and q['id'] in ('g6t1-en-p1-e609-3','g5t1-en-p1-e561-4'):page.screenshot(path=str(P/(q['id']+'-choices.png')))
 assert [e.text_content() for e in fr.locator('.repair-option .text').all()]==q['options']
 # This is still the same canonical item ID.
 assert fr.evaluate('club.probe.id')==q['id']
 a=(q['answer']+1)%len(q['options']) if wrong else q['answer']
 tap(fr.locator('.repair-option').nth(a));wait_answer(page,q['id'],not wrong,base)
 assert fr.locator('#repairText').text_content()==''.join(r['after']),(where,fr.locator('#repairText').text_content(),r['after'])
 assert [x.text_content() for x in fr.locator('#repairText .repair-change').all()]==[r['after'][i] for i in r['changed']]
 assert q['hint'] in fr.locator('#why').inner_text()
 if wrong:
  assert fr.locator('#result').is_visible()
  want=''.join(r['attempts'][a]) if 'attempts' in r else q['options'][a]
  assert want in fr.locator('#result').text_content(),(where,'wrong attempt',want,fr.locator('#result').text_content())
 feedback(fr,where)
 if os.getenv('PICS') and q['id'] in ('g6t1-en-p1-e609-3','g5t1-en-p1-e561-4'):page.screenshot(path=str(P/(q['id']+'-repaired.png')))
 tap(fr.locator('#next'))
def play_normal(fr,page,q,wrong,where):
 assert fr.evaluate('club.probe.id')==q['id'];assert not fr.locator('#repairBench').is_visible()
 layout(fr,where+' standard')
 base=page.evaluate('log.filter(e=>e[0]==="answer").length');a=(q['answer']+1)%len(q['options']) if wrong else q['answer'];tap(fr.locator('.choice').nth(a));wait_answer(page,q['id'],not wrong,base);feedback(fr,where);tap(fr.locator('#next'))
counts=0
with sync_playwright() as pw:
 for si,size in enumerate(SIZES):
  b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or shutil.which('chromium'),args=['--no-sandbox','--disable-gpu','--disable-software-rasterizer','--renderer-process-limit=1','--disable-features=IsolateSandboxedIframes'])
  for grade in GRADES:
   p=b.new_page(viewport={'width':size[0],'height':size[1]},has_touch=True,reduced_motion='reduce',offline=True);errors=[];requests=[]
   p.on('pageerror',lambda e:errors.append(str(e)));p.on('request',lambda q:requests.append(q.url) if q.url.startswith('http') else None)
   bank=json.loads((R/f'packs/{grade}/games/english-workshop.json').read_text());items=[q for q in bank['items'] if q.get('visual',{}).get('repair')];groups=list(dict.fromkeys(q['visual']['repair']['group'] for q in items))
   assert len(items)=={'g5t1':45,'g6t1':20}[grade]
   for item in items:
    v=item['visual'];m=v['repair'];assert item['paper']==1 and v['mode']=='edit'
    assert m['targets'] and all(0<=i<len(m['before']) and m['before'][i].strip() for i in m['targets'])
    assert m['changed'] and all(0<=i<len(m['after']) for i in m['changed'])
    correct=item['options'][item['answer']]
    if 'attempts' in m:
     assert len(m['attempts'])==len(item['options']) and m['attempts'][item['answer']]==m['after']
     assert ' / '.join(m['after'][i] for i in m['changed'])==correct.strip()
    else:assert ''.join(m['after'])==correct

   p.set_content(page_source(grade,bank));p.evaluate('go(null)');fr=p.frames[-1];fr.locator('#repairEntry').wait_for();assert not fr.evaluate('club.probe.id')
   for gi,g in enumerate(groups):
    tap(fr.locator('#repairEntry'));tap(fr.locator('[data-repair-group="'+g+'"]'))
    want=[q for q in items if q['visual']['repair']['group']==g]
    assert fr.evaluate('round.map(x=>x.id)')==[q['id'] for q in want]
    p.evaluate('log.length=0;bankLog.length=0')
    for j,q in enumerate(want):
     wrong=(j+gi+si+(int(SIZE) if SIZE is not None else 0))%2==1
     play_repair(fr,p,q,wrong,f'{grade} {size} {q["id"]}');counts+=1
    assert fr.evaluate('club.probe.over') and fr.locator('#repairCompleted .repair-record').count()==len(want)
    assert p.evaluate('log.filter(x=>x[0]==="answer").map(x=>x[1])')==[q['id'] for q in want]
    tap(fr.locator('#changePaper'));assert fr.locator('#paperPicker').is_visible()
   # Linked lesson retains normal concept-only items rather than silently dropping them.
   if grade=='g6t1':want=[q for q in bank['items'] if q['id'].startswith('g6t1-en-p1-e605-')]
   else:want=[q for q in bank['items'] if q['id'].startswith('g5t1-en-p1-e557-')]
   p.evaluate('(ids)=>go({items:ids,label:"Linked lesson",after:"Back to lesson"})',[q['id'] for q in want]);fr=p.frames[-1];fr.locator('#repairToggle').wait_for();assert fr.evaluate('repairMode')
   assert fr.evaluate('round.map(x=>x.id)')==[q['id'] for q in want]
   for j,q in enumerate(want):
    if q.get('visual',{}).get('repair'):play_repair(fr,p,q,j%2==1,f'{grade} {size} linked {q["id"]}')
    else:play_normal(fr,p,q,j%2==1,f'{grade} {size} linked {q["id"]}')
    counts+=1
   assert fr.evaluate('club.probe.over');tap(fr.locator('.cbSchool'));p.wait_for_timeout(20);assert ['school'] in p.evaluate('log')
   print('PASS REPAIR',grade,size,len(items),'standalone repair IDs +',len(want),'linked native routes',counts,flush=True)
   assert not errors,errors
   assert not requests,requests
   p.close()
  b.close()
print('PASS total',counts,'native scored rounds; no premature or duplicate events')
