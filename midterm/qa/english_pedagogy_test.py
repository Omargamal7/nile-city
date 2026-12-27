"""Actual source-backed English explanation teaching-state, native touch, practice and readability gate.
Run PACK=g6t1 python3 midterm/pilot_small.py then CHROMIUM=/path/to/chrome python3 midterm/qa/english_pedagogy_test.py. Optional lesson ids and PEDAGOGY_PICS directory.
"""
from pathlib import Path
import os,shutil
from playwright.sync_api import sync_playwright
import json,sys
R=Path(__file__).resolve().parents[2];P=Path(os.environ.get('PEDAGOGY_PICS','/tmp/nile-english-pedagogy'));P.mkdir(parents=True,exist_ok=True);pack=os.environ.get('PEDAGOGY_PACK','g6t1');default_page=(R/'Nile-City-Two-Lessons.html') if pack=='g5t1' else (R/'midterm/build/g6t1/Nile-City-Two-Lessons.html');url=os.environ.get('PEDAGOGY_URL',default_page.as_uri())
SIZES=[(360,640),(390,664),(800,1280),(1024,768),(1366,768)]
ids=sys.argv[1:] or (['e501','e502','e503','e504','e505'] if pack=='g5t1' else ['E601','E605'])
data={k:json.load(open(next((R/'midterm/packs'/pack/'lessons').glob(k+'-*'))/'lesson.json')) for k in ids}
bad=[];counts={'states':0,'taps':0,'wrong_first':0,'right':0};minfont={}
def check(p,k,n,size,phase):
 a=p.evaluate("""()=>{const st=document.querySelector('.pkStage'),B=st?.getBoundingClientRect();let t=[...st.querySelectorAll('svg text')].filter(t=>t.textContent.trim()&&t.checkVisibility({opacityProperty:true,visibilityProperty:true})).map(e=>({text:e.textContent,fs:parseFloat(getComputedStyle(e).fontSize)*(e.getScreenCTM()?.a||0),box:e.getBoundingClientRect().toJSON(),stroke:getComputedStyle(e).stroke}));let issues=[];for(let e of t){let r=e.box;if(r.width<1)continue;if(r.left<B.left-1||r.right>B.right+1||r.top<B.top-1||r.bottom>B.bottom+1)issues.push('clipped '+e.text);if(e.stroke!=='none'&&e.stroke!=='rgba(0, 0, 0, 0)')issues.push('stroked '+e.text)}for(let i=0;i<t.length;i++)for(let j=i+1;j<t.length;j++){let A=t[i].box,C=t[j].box;let x=Math.min(A.right,C.right)-Math.max(A.left,C.left),y=Math.min(A.bottom,C.bottom)-Math.max(A.top,C.top);if(x>3&&y>Math.min(A.height,C.height)*.32)issues.push('overlap '+t[i].text+' | '+t[j].text)}return {t,issues,wide:document.documentElement.scrollWidth>innerWidth+1} }""")
 counts['states']+=1
 step=next(x for x in data[k]['steps'] if x['name']==n);ss=step['set'];visible=' '.join(x['text'] for x in a['t'])
 expected=[]
 if pack=='g5t1' and k in ('e551','e552','e553','e554'):
  if ss.get('kind')=='document':expected.extend(ss.get('body',[]))
  if ss.get('title'):expected.append(ss['title'])
 if data[k].get('scene')=='english-poetry-lines':
  practice=ss.get('variant')=='practice';on=phase in ('after','revealed')
  if ss.get('title'):expected.append(ss['title'])
  if ss.get('kind')=='rhyme' and (not practice or on):expected.extend(' '.join(r) for r in ss['rows'])
  if ss.get('kind')=='scheme':expected.extend(ss['ends'])
  if ss.get('kind')=='image':
   if on or not practice:expected.extend(ss.get('labels',[]))
   elif ss.get('line'):expected.append(ss['line'])
  if ss.get('kind')=='stress':expected.append(ss['line'])
  if practice and phase=='neutral':
   for label in ss.get('labels',[]):
    if label and label in visible and label not in ss.get('line',''):bad.append((k,n,size,phase,'premature image answer',label))
 if step.get('scene')=='english-vocab-world':
  if phase in ('after','revealed'):expected.extend([ss['title'],ss['tag']])
  if phase=='neutral' and (ss['tag'] in visible or ss.get('title') in visible):bad.append((k,n,size,phase,'premature vocabulary outcome',ss['tag']))
 if data[k].get('scene')=='english-sentence-repair':
  if ss.get('before'):expected.append(' '.join(ss['before']))
  if phase in ('after','revealed') and ss.get('after'):expected.append(' '.join(ss['after']))
  if phase=='neutral' and ss.get('after') and ' '.join(ss['after']) in visible:bad.append((k,n,size,phase,'premature edited answer',ss['after']))
  if ss.get('kind')=='time' and phase in ('after','revealed'):
   expected.extend([t for t in ss.get('events',[]) if t and (ss.get('mode')!='point' or t==ss.get('events',[])[-1])])
 if ss.get('kind')=='clue':expected.extend(ss.get('context',[]))
 elif ss.get('kind') in ('structure','soundwords'):expected.extend(ss.get('events',[]))
 elif ss.get('kind') in ('device','features'):expected.extend(ss.get('labels',[]))
 elif ss.get('kind')=='compare':
  for pg in ss.get('pages',[]):expected.extend(pg.get('body',[]))
 elif ss.get('kind') in ('plot','process'):
  expected.extend(ss.get('labels',[]))
  chosen=ss['events'][ss.get('selected',0)]
  if phase in ('after','revealed'):expected.append(chosen)
  if phase=='neutral' and chosen in visible:bad.append((k,n,size,phase,'premature plot outcome',chosen))
 elif ss.get('kind')=='edit' and data[k].get('scene')!='english-sentence-repair':
  expected.append(ss['beforeText'])
  if phase in ('after','revealed'):expected.append(ss['afterText'])
  if phase=='neutral' and ss['afterText'] in visible:bad.append((k,n,size,phase,'premature edited answer',ss['afterText']))
 for t in expected:
  if t not in visible:bad.append((k,n,size,phase,'truncated/missing evidence',t,visible))
 if ss.get('tag') and phase in ('after','revealed') and ss['tag'] not in visible:bad.append((k,n,size,phase,'missing teaching reveal',ss['tag']))
 if phase=='neutral' and ss.get('tag') and ss['tag'] in visible:bad.append((k,n,size,phase,'premature answer reveal',ss['tag']))
 for t in a['t']:
  minfont[k]=min(minfont.get(k,999),t['fs'])
  if t['fs']<17-0.05:bad.append((k,n,size,phase,'text too small',round(t['fs'],1),t['text']))
 for i in a['issues']:bad.append((k,n,size,phase,i))
 if a['wide']:bad.append((k,n,size,phase,'page horizontal overflow'))
def tap(p,e):
 e.scroll_into_view_if_needed();r=e.bounding_box();assert r and min(r['width'],r['height'])>=43.5,(r,e.get_attribute('aria-label'))
 p.touchscreen.tap(r['x']+r['width']/2,r['y']+r['height']/2)
def until(p,js,timeout=8000):
 for _ in range(timeout//40):
  if p.evaluate(js):return
  p.wait_for_timeout(40)
 raise AssertionError(('timeout',js,p.locator('.pair').inner_text()[:500]))
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM') or shutil.which('chromium'),args=['--no-sandbox'])
 for size in SIZES:
  p=b.new_page(viewport={'width':size[0],'height':size[1]},has_touch=True,reduced_motion='reduce')
  p.add_init_script("Object.defineProperty(window,'speechSynthesis',{value:undefined})")
  errors=[];p.on('pageerror',lambda e:errors.append(str(e)));p.goto(url);p.context.set_offline(True);until(p,'!!lessons['+json.dumps(ids[0])+']')
  for k,d in data.items():
   for s in d['steps']:
    n=s['name'];p.evaluate("([k,n])=>{pairRate=12;lessonStart(k,n)}",[k,n])
    if 'tap' in s:
     until(p,"!!document.querySelector('.pkPiece.pkLit')");check(p,k,n,size,'before')
     # Native picture rather than accessibility fallback.
     tap(p,p.locator('.pkPiece.pkLit'));counts['taps']+=1
     until(p,"!!document.querySelector('.pair .pkGo')",timeout=8000);check(p,k,n,size,'after')
    elif 'ask' in s and not s.get('free'):
     until(p,"!!lessonPath[0]?.right");check(p,k,n,size,'neutral')
     wrong=p.evaluate_handle("lessonPath[0].wrong.find(x=>!x.disabled)").as_element();tap(p,wrong);counts['wrong_first']+=1
     p.wait_for_timeout(100);until(p,"!!lessonPath[0]?.right");right=p.evaluate_handle("lessonPath[0].right").as_element();tap(p,right);counts['right']+=1
     until(p,"!!document.querySelector('.pair .pkGo')",timeout=8000);check(p,k,n,size,'revealed')
    elif 'do' in s:
     until(p,"!!document.querySelector('.pair .pkGo')",timeout=8000);check(p,k,n,size,'after')
    else:
     until(p,"!!lessonPath[0]");check(p,k,n,size,'guess')
    if os.environ.get('PEDAGOGY_PICS') and size==(360,640) and (n in ['show2','show3','show4','show5','use','fresh']):
     p.screenshot(path=str(P/(k+'-'+n+'-phone.png')),full_page=True)
   print('PASS route',k,size,'states',counts['states'],'issues',len(bad),flush=True)
  if errors:bad.append(('page errors',size,errors))
  p.close()
 print('COUNTS',counts,'MIN actual fonts',minfont,'ISSUE count',len(bad),flush=True)
 (P/'qa-results.json').write_text(json.dumps(dict(counts=counts,minfont=minfont,issues=bad),indent=2)+'\n')
 for x in bad[:60]:print(x)
 b.close()
raise SystemExit(bool(bad))
