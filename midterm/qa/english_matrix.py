"""Focused test for English games in the production framing contract.
Usage: CHROMIUM=/tmp/chromium python3 qa_english_games.py /path/to/nile-city
Optionally set ENGLISH_BANK_DIR to a pack games dir, then test those actual banks.
Synthetic samples below are not school curriculum or part of a shipped bank.
"""
import json, os, re, sys
from pathlib import Path
from playwright.sync_api import sync_playwright
r=Path(__file__).resolve().parent.parent
here=r/'games'
SIZES=[(360,640),(390,664),(800,1280),(1024,768),(1366,768)]
if 'SIZE' in os.environ:SIZES=[SIZES[int(os.environ['SIZE'])]]
def item(i,p,t,m,context,prompt,opts,a,hint,**v):
 return dict(id='synthetic-'+i,paper=p,tier=t,prompt=prompt,options=opts,answer=a,hint=hint,sourceLabel='Synthetic QA only',visual=dict(mode=m,context=context,**v))
reading=[
 item('e1',1,1,'evidence','The club is trying to become more welcoming.','Which line shows that visitors can borrow equipment?',['A small garden grows outside.','The club lends visitors a ball and a racket.','The hall was painted last year.'],1,'The word lends shows visitors can borrow those items.'),
 item('e2',1,2,'comprehend','Asha noticed the clock was slow. The room was empty, but the lights were on. She waited by the door rather than leaving.','Why might Asha decide to wait?',['She thinks someone may return.','She cannot see the room.','She already knows no one will return.'],0,'The lights are on, so someone may come back.',evidence='the lights were on'),
 item('e3',1,3,'vocab','After several attempts, the kite finally soared above the park.','What does soared mean here?',['Became heavier','Moved high in the air','Lost its colour'],1,'The kite rises and flies high.'),
 item('e4',2,1,'evidence','Someone in the story appears worried.','Which line gives the strongest evidence?',['She smiled and waved to her neighbour.','She carefully packed a folded note in her bag.','She paced back and forth, biting her lip.','The evening sky was a pale orange.'],2,'Pacing and biting her lip suggests that she is worried.'),
 item('e5',2,2,'comprehend','The train stopped in the middle of a field. Our guide pointed to a trail of stones beside the fence, then asked us to keep quiet until we reached the end of the path.','What did the guide ask the group to do?',['Follow the path and stay quiet until they reach its far end.','Leave the group to search around the field alone.','Stop beside the fence, then immediately return to the train.'],0,'The guide told the group to keep quiet until the end of the path.',evidence='keep quiet until we reached the end of the path'),
 item('e6',2,3,'vocab','The hidden tunnel was narrow and dim.','Which phrase best matches dim?',['Not brightly lit','Extremely noisy','Wide and open','Very hot'],0,'Dim refers to a small amount of light.')
]
writing=[
 item('w1',1,1,'edit','','Choose the verb that agrees with the subject.',['are','is','am'],1,'The subject is a singular noun.',prefix='The bird ',suffix=' in its nest.'),
 item('w2',1,2,'argument','Claim: Our school needs a shaded reading area.','Which line supports the claim with a reason?',['The benches can be blue.','Shade lets children read comfortably on hot days.','The library is next to the office.'],1,'The reason explains why shade would be useful.'),
 item('w3',1,3,'edit','If you ___ water with flour, you ___ dough.','Which pair completes a general fact?',['mix / get','mixed / got','will mix / get'],0,'For this zero conditional, use present simple in both parts.'),
 item('w4',2,1,'sequence','Lina stepped off the bus and realised her bag was missing.','Choose the next event that fits the established problem.',['She checked the bus seats and asked the driver for help.','She baked bread before getting on the bus yesterday.','A mountain appeared from nowhere.'],0,'Checking the bus seats follows naturally from discovering the missing bag.'),
 item('w5',2,2,'vocab','','Choose a precise verb for the action.',['strolled','raced','floated'],1,'Raced matches running quickly to catch a bus.',prefix='He ',suffix=' towards the bus before it pulled away.'),
 item('w6',2,3,'edit','When they reached the dock, they ___ the boat.','Choose the past-tense verb.',['boarded','board','boarding','boards'],0,'Reached places the action in the past.')
]
BANKS={}
for slug,items in [('english-evidence',reading),('english-workshop',writing)]:
 BANKS[slug]=dict(subject='en',topic=slug,title=slug,items=items)
 if os.getenv('ENGLISH_BANK_DIR'):
  p=Path(os.environ['ENGLISH_BANK_DIR'])/(slug+'.json')
  if p.exists():BANKS[slug]=json.loads(p.read_text())
def js(x):return json.dumps(x,ensure_ascii=False).replace('<','\\u003c')
def bundle(slug):
 raw=(here/(slug+'.html')).read_text()
 assert raw.count('<head>')==1 and raw.count('</head>')==1
 assert not re.search(r'https?://(?!www\.w3\.org)|\bfetch\(|\beval\(|<script src',raw)
 return raw.replace('</head>','<style>'+(r/'games/club.css').read_text()+'</style><script>const clubQuestions='+js(BANKS[slug])+';\n'+(r/'games/sound.js').read_text()+'\n'+(r/'games/club.js').read_text()+'</script></head>')
def page_source():
 op=dict(first=False,id='g6t1',games=list(BANKS),name='Grade 6 test',subjects={'en':dict(name='English')},about={s:dict(topic=s,title=s) for s in BANKS})
 return '<!DOCTYPE html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>body{margin:0}#top{height:52px;background:#fffdf7}iframe{border:0;width:100%;height:calc(100dvh - 52px);display:block}</style></head><body><div id="top"></div><iframe sandbox="allow-scripts"></iframe><script>const bundles='+js({s:bundle(s) for s in BANKS})+';const openPack='+js(op)+';\n'+(r/'course.js').read_text()+'\nconst store={},shelf=()=>store,saveClub=()=>{},today=()=>"2026-01-01",lessons={},pilotSmall=true,log=[];\n'+(r/'clubhouse/bank.js').read_text()+(r/'door.js').read_text()+'''
function go(slug,part){log.length=0;clubOpen(document.querySelector('iframe'),clubPack(slug),{start:slug,part,on:{school:()=>log.push(['school']),return:()=>log.push(['return']),done:()=>log.push(['done'])}})}
addEventListener('message',e=>{if(e.data?.event==='answer')log.push(['answer',e.data.id,e.data.right])})
</script></body></html>'''
def evaluate_layout(fr,q,where):
 dims=fr.evaluate("""()=>{const p=club.probe,h=innerHeight,w=innerWidth,bar=document.querySelector('#clubBar').getBoundingClientRect().bottom;
 const rect=e=>{const b=e.getBoundingClientRect();return {w:b.width,h:b.height,visible:b.width&&b.height?Math.max(0,Math.min(b.bottom,h)-Math.max(b.top,bar))/Math.min(b.height,h-bar):0}};
 return {answers:p.right.concat(p.wrong).map(rect),see:p.see.map(rect),wide:document.documentElement.scrollWidth-w,filled:document.querySelector('.blank.filled'),best:document.querySelector('.best'),marked:document.querySelector('mark')};}""")
 assert dims['wide']<=1,(where,'overflow',dims)
 assert all(x['w']>=44 and x['h']>=43 for x in dims['answers']),(where,'touch',dims)
 assert min(x['visible'] for x in dims['answers'])>=.95,(where,'answer visibility',dims)
 assert dims['see'][0]['visible']>=.60 and dims['see'][1]['visible']>=.95,(where,'prompt visibility',dims)
 assert not dims['filled'] and not dims['best'] and (not dims['marked'] or fr.locator('#context .clue-found').count()==1 and fr.locator('#scene[data-mode=clue]').count()==0),(where,'early key')
 if q['visual']['mode']=='evidence':assert fr.locator('#in-paper .choice').count()==len(q['options'])
 if q['visual']['mode']=='edit' and len(re.findall(r'_{2,}|\[blank\]',q['visual']['context'],re.I))==2:assert fr.locator('.blank').count()==0
 return dims
def play(fr,page,items,where,first_wrong=False):
 actual=[]
 for j,q in enumerate(items):
  assert fr.evaluate('club.probe.id')==q['id'],(where,q['id'],fr.evaluate('club.probe.id'))
  evaluate_layout(fr,q,where+' '+q['id'])
  wrong=(j==0 and first_wrong) or j%2==1
  clue=q['visual'].get('clue')
  if clue:
   assert not fr.evaluate('club.probe.said')
   chosen=(clue['answer']+1)%len(clue['options']) if wrong else clue['answer']
   fr.locator('.clue-chip').filter(has_text=clue['options'][chosen]).tap()
   assert not fr.evaluate('club.probe.said') and fr.locator('#context .clue-found').inner_text()==clue['options'][clue['answer']]
   assert fr.locator('#context .clue-missed').count()==int(wrong)
   evaluate_layout(fr,q,where+' '+q['id']+' answer')
  btn=fr.locator('.choice').nth((q['answer']+1)%len(q['options']) if wrong else q['answer'])
  btn.click(timeout=5000) if os.getenv('FAST') else btn.tap(timeout=5000)
  page.wait_for_timeout(10 if os.getenv('FAST') else 40)
  report=[x for x in page.evaluate('log') if x[0]=='answer']
  assert report[-1]==['answer',q['id'],not wrong],(where,report[-1])
  assert fr.evaluate('club.probe.said') and fr.locator('#why').is_visible()
  assert q['hint'] in fr.locator('#why').inner_text()
  if q['visual']['mode']=='evidence':
   assert 'evidence line' in fr.locator('#result').inner_text().lower()
   assert q['options'][q['answer']] in fr.locator('#result').inner_text()
  if q['visual']['mode']=='edit' and len(re.findall(r'_{2,}|\[blank\]',q['visual']['context'],re.I))==2:
   assert fr.locator('.blank').count()==0
   assert q['options'][q['answer']] in fr.locator('#result').inner_text()
  if fr.locator('#manuscript').is_visible():
   assert q['options'][(q['answer']+1)%len(q['options']) if wrong else q['answer']] in fr.locator('#manuscript').inner_text()
   if wrong:assert q['options'][q['answer']] in fr.locator('#result').inner_text()
  # No clipping; fixed continuation and visible feedback even after automatic scrolling.
  page.wait_for_timeout(40 if os.getenv('FAST') else 500 if os.getenv('NORMAL_MOTION') else 100)
  dims=fr.evaluate("""()=>{const r=club.probe.next.getBoundingClientRect(),w=club.probe.why.getBoundingClientRect();return {next:r.bottom<=innerHeight+1&&r.top>=48,why:Math.max(0,Math.min(w.bottom,r.top)-Math.max(w.top,48))/Math.min(w.height,r.top-48),wide:document.documentElement.scrollWidth-innerWidth}}""")
  assert dims['wide']<=1 and dims['next'] and dims['why']>=.7,(where,'feedback layout',q['id'],dims)
  if os.getenv('PICS') and j==0 and where.endswith('p2-l2'):
   page.screenshot(path=str(here/(where.replace(' ','-')+'.png')))
  fr.locator('#next').click(timeout=5000) if os.getenv('FAST') else fr.locator('#next').tap(timeout=5000)
  actual.append(q['id'])
 assert fr.evaluate('club.probe.over') and ['done'] in page.evaluate('log'),(where,page.evaluate('log'))
 return actual

dirs=[r/'packs'/p/'games' for p in ('g5t1','g6t1')]
problems=[];checks=0
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or None,args=['--no-sandbox','--disable-dev-shm-usage','--disable-features=IsolateSandboxedIframes','--single-process','--no-zygote','--disable-gpu'])
 c=b.new_context(viewport={'width':360,'height':640},has_touch=True,reduced_motion='reduce',offline=True)
 page=c.new_page();errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 for pack in dirs:
  BANKS={s:json.loads((pack/(s+'.json')).read_text()) for s in ('english-evidence','english-workshop')}
  page.goto('about:blank');page.set_content(page_source());page.evaluate('store.sound=false')
  for slug,bank in BANKS.items():
   page.evaluate('(s)=>go(s,null)',slug)
   fr=page.frames[-1];fr.locator('#paperPicker').wait_for()
   fr.locator('[data-paper="1"]').tap()
   # Each item visibly drawn and answered through the production engine's show/choose/club.* hooks.
   for w,h in SIZES:
    page.set_viewport_size({'width':w,'height':h})
    page.evaluate('log.length=0')
    report=fr.evaluate("""async ([items,label])=>{
     const problems=[], counts={correct:0,wrong:0};
     const rect=e=>{const b=e.getBoundingClientRect(),bar=48,h=innerHeight;return {w:b.width,h:b.height,v:b.width&&b.height?Math.max(0,Math.min(b.bottom,h)-Math.max(b.top,bar))/Math.min(b.height,h-bar):0}};
     for(let i=0;i<items.length;i++){
      const q=items[i];paper=q.paper;level=q.tier;round=[q];n=score=0;marks=[];show();
      const assess=phase=>{const p=club.probe,answers=p.right.concat(p.wrong).map(rect),seen=p.see.map(rect);if(document.documentElement.scrollWidth>innerWidth+1||answers.some(x=>x.w<44||x.h<43||x.v<.95)||seen[0].v<.6||seen[1].v<.95)problems.push({label,id:q.id,phase,answers,seen,wide:document.documentElement.scrollWidth-innerWidth})};
      assess('before');
      if(document.querySelector('mark,.blank.filled,.best'))problems.push({label,id:q.id,phase:'early key'});
      const v=fields(q);if((q.visual.context.match(/_{2,}|\\[blank\\]/gi)||[]).length>1&&v.cloze)problems.push({label,id:q.id,phase:'double blank'});
      const right=i%2===0,c=q.visual.clue;
      if(c){
       // A clue is an unscored first step. Deliberately vary wrong clue vs wrong answer.
       const clueRight=right||i%4===3;
       if(club.probe.said||club.probe.right[0].textContent!==c.options[c.answer]||document.querySelectorAll('.clue-chip').length!==c.options.length)problems.push({label,id:q.id,phase:'clue wiring'});
       (clueRight?club.probe.right[0]:club.probe.wrong[0]).click();
       if(club.probe.said||club.probe.id!==q.id||document.querySelector('.clue-chip')||document.querySelector('#context .clue-found')?.textContent!==c.options[c.answer]||!!document.querySelector('.clue-missed')!==!clueRight||document.querySelector('.best'))problems.push({label,id:q.id,phase:'clue transition or early key'});
       assess('answer stage');
       if(club.probe.right[0].querySelector('.text')?.textContent!==q.options[q.answer])problems.push({label,id:q.id,phase:'answer key drift'});
       (right||!clueRight?club.probe.right[0]:club.probe.wrong[0]).click();
       if(!document.getElementById('why').textContent.includes(c.why))problems.push({label,id:q.id,phase:'missing clue explanation'});
      }else (right?club.probe.right[0]:club.probe.wrong[0]).click();
      if(!club.probe.said||!club.probe.next||!document.getElementById('why').textContent.includes(q.hint))problems.push({label,id:q.id,phase:'answer wiring'});
      if(q.visual.mode==='evidence'&&!document.getElementById('result').textContent.includes(q.options[q.answer]))problems.push({label,id:q.id,phase:'evidence feedback'});
      if(document.documentElement.scrollWidth>innerWidth+1)problems.push({label,id:q.id,phase:'after overflow'});
      counts[right?'correct':'wrong']++;
     }
     return {counts,problems};
    }""",[bank['items'],f'{pack.name}-{slug}-{w}x{h}'])
    problems+=report['problems'];checks+=sum(report['counts'].values())
    print('MATRIX',pack.name,slug,w,h,report['counts'],'issues',len(report['problems']),flush=True)
    page.wait_for_timeout(80)
    # Every source ID appears exactly once, with the combined clue/answer result.
    events=page.evaluate('log.filter(x=>x[0]==="answer")')
    expected=[['answer',q['id'],i%2==0] for i,q in enumerate(bank['items'])]
    assert events==expected,(slug,w,h,len(events),len(expected),events[:3],expected[:3])
   assert not errors,errors
 b.close()
print('TOTAL',checks,'interactions',len(problems),'issues')
for p in problems[:30]:print(json.dumps(p))
sys.exit(bool(problems))
