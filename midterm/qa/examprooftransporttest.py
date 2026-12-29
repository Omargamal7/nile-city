from pathlib import Path
from datetime import datetime,timezone
import json,sys,time,re,os
from playwright.sync_api import sync_playwright,Error
ROOT=Path(os.environ.get('EXAM_SOURCE_ROOT',str(Path(__file__).resolve().parents[2])));R=ROOT/'midterm/packs'
g=int(os.environ['EXAM_GRADE'])
HTML=Path(os.environ.get('EXAM_PROOF_HTML',str(ROOT/'midterm/site'/('' if g==5 else 'g6t1')/'index.html')))
source=HTML.read_text()
def fixture(enabled):
 out,count=re.subn(r'const examProofVersion = (?:null|"v1-[0-9a-f]{64}")','const examProofVersion = '+('"v1-24f1c4c9e287de14a9235dd7a0c606a21ccd7213314847266c59d935cdac6f86"' if enabled else 'null'),source)
 assert count==1
 return out
url='https://nilecity.pages.dev/'+('g6t1/' if g==6 else '')
key='nileAccount.v1.session'+('.g6' if g==6 else '')
profile={'id':'mock_proof_'+str(g),'grade':g,'name':'Test learner','role':'child'}
session={'token':'a'*64,'expires':1800000000,'profile':profile}
prefix='nileExamProof.v1.g'+str(g)+'.'+profile['id']+'.'
plan={};bank={}
for file in (R/f'g{g}t1'/'lessons').glob('*/lesson.json'):
 d=json.loads(file.read_text());n=d.get('order',0)
 if n in range(g*100+1,g*100+16):
  lid=file.parent.name.split('-')[0];plan[n]=(lid,d)
  for step in d['steps']:
   if step.get('right') and not step.get('free'):bank[f'lesson:E{n}:{step["name"]}']=list(step['choices']).index(step['right'])
for k in ('english-evidence','english-workshop'):
 for q in json.loads((R/f'g{g}t1'/'games'/f'{k}.json').read_text())['items']:
  for n,(lid,d) in plan.items():
   if q['id'] in d['games'][0]['items']:bank[f'game:E{n}:{k}:{q["id"]}']=q['answer']
assert len(bank)==(95 if g==5 else 99)
def tap(p,expr):
 e=p.evaluate_handle(expr).as_element();assert e,expr;e.tap(timeout=5000);e.dispose()
def qrows(p):return p.evaluate('prefix=>Object.keys(localStorage).filter(k=>k.startsWith(prefix)).map(k=>JSON.parse(localStorage[k]).body)',prefix)
def until(p,expr):
 end=time.monotonic()+20
 while time.monotonic()<end:
  try:
   if p.evaluate(expr):return
  except Error as e:
   if not any(x in str(e) for x in ("Execution context was destroyed","club is not defined")):raise
  p.wait_for_timeout(50)
 raise AssertionError(expr)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM') or None,args=['--no-sandbox','--disable-dev-shm-usage','--disable-features=IsolateSandboxedIframes'])
 for enabled in [False,True]:
  html=fixture(enabled)
  c=b.new_context(viewport={'width':360,'height':640},has_touch=True,reduced_motion='reduce',offline=not enabled,timezone_id='Africa/Cairo')
  p=c.new_page();errs=[];p.on('pageerror',lambda e:errs.append(str(e)))
  p.add_init_script("if(location.origin==='https://nilecity.pages.dev'){sessionStorage.setItem("+json.dumps(key)+","+json.dumps(json.dumps(session))+")} Object.defineProperty(window,'speechSynthesis',{value:undefined});")
  p.clock.set_fixed_time(datetime(2026,12,29,12,tzinfo=timezone.utc))
  sent=[];accepted={};attempts={};lost=[True];rev=[0];saved=[None]
  def route(r):
   req=r.request;u=req.url
   if req.is_navigation_request and u.split('#')[0]==url:r.fulfill(body=html,content_type='text/html');return
   if '/api/family/nile/' not in u:r.abort();return
   path=u.split('/api/family/nile/')[-1];status=200
   if path.startswith('exam/enrollment?'):obj={'available':True,'profile':profile['id'],'grade':g,'exam':f'en-2026-12-30-g{g}-p{2 if g==5 else 1}','version':'v1-24f1c4c9e287de14a9235dd7a0c606a21ccd7213314847266c59d935cdac6f86','captureUntil':1798667999,'acceptUntil':1798927199,'captureAllowed':True}
   elif path.startswith('exam/answer'):
    row=req.post_data_json;sent.append(row)
    assert req.headers['authorization']=='Bearer '+session['token']
    assert row['profile']==profile['id'] and row['version']=='v1-24f1c4c9e287de14a9235dd7a0c606a21ccd7213314847266c59d935cdac6f86'
    task=row['task'];assert task in bank and type(row['choice']) is int
    lesson=task.split(':')[1];pre=[f'lesson:{lesson}:use'] if task.endswith(':fresh') else [f'lesson:{lesson}:use',f'lesson:{lesson}:fresh'] if task.startswith('game:') else []
    if any(not accepted.get(k) for k in pre):status=409;obj={'error':'Complete required lesson choices first','code':'EXAM_PREREQUISITE'}
    else:
     correct=bank[task]==row['choice'];aid=row['attemptId']
     if aid in attempts:assert attempts[aid]==row
     else:attempts[aid]=row
     accepted[task]=accepted.get(task,False) or correct;obj={'ok':True,'solved':accepted[task]}
     if lost[0]:lost[0]=False;r.abort();return
   elif path=='me':obj={'profile':profile,'expires':session['expires']}
   elif path.startswith('save?'):obj={'revision':rev[0],'data':saved[0],'updatedAt':0}
   elif path=='save':rev[0]+=1;saved[0]=req.post_data_json['data'];obj={'ok':True,'revision':rev[0],'updatedAt':0}
   elif path.startswith('rewards?'):obj={'available':False,'receipt':None}
   elif path=='events':obj={'ok':True}
   else:obj={}
   r.fulfill(status=status,json=obj,headers={'Access-Control-Allow-Origin':'https://nilecity.pages.dev'})
  p.route('**/*',route);n=g*100+1
  p.goto(url+f'#exam-E{n}');p.locator('.pExamRound').wait_for()
  assert p.evaluate('NileAccount.getProfile()')==profile and not qrows(p)
  if enabled:until(p,'NileAccount.examProofEnabled()');c.set_offline(True)
  p.locator('.pExamRound').tap();f=p.frames[-1];until(f,'!!club.probe.id');assert not qrows(p)
  item=f.evaluate('club.probe.id');game=f.evaluate('clubStart');task=f'game:E{n}:{game}:{item}'
  # Correct canonical answer after actual interactive stage(s); no opening credit.
  for _ in range(10):
   if f.evaluate('!!club.probe.said'):break
   tap(f,'club.probe.right[0]')
  until(f,'!!club.probe.said');p.wait_for_timeout(100)
  rows=qrows(p)
  assert (len(rows)==1 if enabled else not rows),(g,enabled,rows)
  if enabled:assert rows[0]['task']==task and rows[0]['choice']==bank[task]
  f.locator('[data-cb=back]').tap()
  if not enabled:
   print('PASS default disabled native route',g,flush=True);c.close();continue
  p.reload();p.locator('.pExamShortcut').wait_for();assert qrows(p)==rows and not p.evaluate('NileAccount.examProofEnabled()')
  c.set_offline(False);until(p,'NileAccount.examProofEnabled()');c.set_offline(True)
  # Actually traverse normal lesson, making one wrong then right choice at use.
  lid,d=plan[n];p.evaluate('(k)=>{pairRate=12;lessonStart(k,"again");pairNoSound=true}',lid)
  wrongDone=False;prev=None;end=time.monotonic()+120
  while time.monotonic()<end:
   at=p.evaluate('(k)=>lessonData(k).at',lid)
   if at!=prev:print('lesson screen',g,at,flush=True);prev=at
   if at in ('door','menu'):break
   assert len(qrows(p))==1,('unfinished proof leak',g,at,qrows(p))
   if p.evaluate('lessonPath.length>0'):
    if at=='use' and not wrongDone and p.evaluate('lessonPath[0].wrong.some(x=>!x.disabled)'):
     tap(p,'lessonPath[0].wrong.find(x=>!x.disabled)');wrongDone=True
    else:tap(p,'lessonPath[0].right')
   elif p.evaluate("!!document.querySelector('.pair .pkGo')"):tap(p,"document.querySelector('.pair .pkGo')")
   p.wait_for_timeout(50)
  assert at=='door' and wrongDone,(g,lid,at)
  rows=qrows(p);print('queued',g,[(r['task'],r['choice']) for r in rows],flush=True)
  assert len(rows)==4,(g,rows)
  assert sum(r['task']==f'lesson:E{n}:use' and r['choice']!=bank[r['task']] for r in rows)==1
  assert sum(r['task']==f'lesson:E{n}:use' and r['choice']==bank[r['task']] for r in rows)==1
  assert sum(r['task']==f'lesson:E{n}:fresh' and r['choice']==bank[r['task']] for r in rows)==1
  assert not attempts
  # Offline queue survives reload. Lost acknowledgement retains same immutable ID;
  # next manual sync retries and deferred game is sent after lesson prerequisites.
  p.reload();p.locator('.pExamShortcut').wait_for();assert qrows(p)==rows and not p.evaluate('NileAccount.examProofEnabled()')
  c.set_offline(False);p.wait_for_timeout(2500)
  assert sent and qrows(p),(g,sent,qrows(p))
  p.evaluate('NileAccount.syncNow()');p.wait_for_timeout(3500)
  until(p,'Object.keys(localStorage).filter(k=>k.startsWith('+json.dumps(prefix)+')).length===0')
  assert all(accepted.get(t) for t in [task,f'lesson:E{n}:use',f'lesson:E{n}:fresh'])
  assert len(attempts)==4 and len(sent)>4 and len(set(r['attemptId'] for r in sent))==4
  assert not errs,errs
  print('PASS actual native game + full lesson wrong/right, replay-safe retry, deferred prerequisite and exact identity',g,'attempts',len(attempts),'requests',len(sent),flush=True)
  c.close()
 b.close()
