"""All exact native exam lesson and game rows; synthetic offline account, no real API."""
from pathlib import Path
from datetime import datetime,timezone
import json,sys,time,os,re
from playwright.sync_api import sync_playwright
ROOT=Path(os.environ.get('EXAM_SOURCE_ROOT',str(Path(__file__).resolve().parents[2])));R=ROOT/'midterm/packs'
g=int(os.environ['EXAM_GRADE']);mode=os.environ.get('EXAM_PROOF_MODE','enrolled');disabled=mode=='disabled';unenrolled=mode in ('unenrolled','missing','old-version','malformed','offline-first')
HTML=Path(os.environ.get('EXAM_PROOF_HTML',str(ROOT/'midterm/site'/('' if g==5 else 'g6t1')/'index.html')))
fixture,count=re.subn(r'const examProofVersion = (?:null|"v1-[0-9a-f]{64}")','const examProofVersion = '+('null' if disabled else '"v1-24f1c4c9e287de14a9235dd7a0c606a21ccd7213314847266c59d935cdac6f86"'),HTML.read_text());assert count==1
url='https://nilecity.pages.dev/'+('g6t1/' if g==6 else '')
key='nileAccount.v1.session'+('.g6' if g==6 else '')
profile={'id':'mock_all_'+str(g),'grade':g,'name':'Test learner','role':'child'}
session={'token':'a'*64,'expires':1800000000,'profile':profile}
prefix='nileExamProof.v1.g'+str(g)+'.'+profile['id']+'.'
plan={};expected={}
for file in (R/f'g{g}t1'/'lessons').glob('*/lesson.json'):
 d=json.loads(file.read_text());n=d.get('order',0)
 if n in range(g*100+1,g*100+16):
  lid=file.parent.name.split('-')[0];plan[n]=(lid,d)
  for step in d['steps']:
   if step.get('right') and not step.get('free'):expected[f'lesson:E{n}:{step["name"]}']=list(step['choices']).index(step['right'])
for k in ('english-evidence','english-workshop'):
 for q in json.loads((R/f'g{g}t1'/'games'/f'{k}.json').read_text())['items']:
  for n,(lid,d) in plan.items():
   if q['id'] in d['games'][0]['items']:expected[f'game:E{n}:{k}:{q["id"]}']=q['answer']
assert len(expected)==(95 if g==5 else 99)
def tap(p,expr):
 e=p.evaluate_handle(expr).as_element();assert e,expr;e.tap(timeout=5000);e.dispose()
def qrows(p):return p.evaluate('prefix=>Object.keys(localStorage).filter(k=>k.startsWith(prefix)).map(k=>JSON.parse(localStorage[k]).body)',prefix)
def until(p,expr):p.wait_for_function('()=>('+expr+')',timeout=20000)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM') or None,args=['--no-sandbox','--disable-dev-shm-usage','--disable-features=IsolateSandboxedIframes'])
 c=b.new_context(viewport={'width':360,'height':640},has_touch=True,reduced_motion='reduce',offline=disabled or mode=='offline-first',timezone_id='Africa/Cairo')
 p=c.new_page();errs=[];p.on('pageerror',lambda e:errs.append(str(e)))
 p.add_init_script("if(location.origin==='https://nilecity.pages.dev'){sessionStorage.setItem("+json.dumps(key)+","+json.dumps(json.dumps(session))+")} if(window===window.top){window.spoken=[];window.activeU=null;Object.defineProperty(window,'speechSynthesis',{value:{getVoices:()=>[{lang:'en-US',localService:true}],speak:u=>{spoken.push(u.text);activeU=u},cancel:()=>{activeU=null}}});window.SpeechSynthesisUtterance=function(t){this.text=t}}")
 p.clock.set_fixed_time(datetime(2026,12,29,12,tzinfo=timezone.utc))
 def route(r):
  if r.request.is_navigation_request and r.request.url.split('#')[0]==url:r.fulfill(body=fixture,content_type='text/html');return
  u=r.request.url
  if '/api/family/nile/' not in u:r.abort();return
  path=u.split('/api/family/nile/')[-1]
  old=0
  if path.startswith('exam/enrollment?'):
   if mode=='missing':r.fulfill(status=404,json={'error':'Not found'},headers={'Access-Control-Allow-Origin':'https://nilecity.pages.dev'});return
   obj={'available':False} if mode=='unenrolled' else {'available':True,'profile':profile['id'],'grade':g,'exam':f'en-2026-12-30-g{g}-p{2 if g==5 else 1}','version':'v1-24f1c4c9e287de14a9235dd7a0c606a21ccd7213314847266c59d935cdac6f86','captureUntil':1798667999,'acceptUntil':1798927199,'captureAllowed':True}
   if mode=='old-version':obj['version']='v1-'+'a'*64
   if mode=='malformed':obj.pop('captureAllowed',None)
  elif path=='me':obj={'profile':profile,'expires':session['expires']}
  elif path.startswith('save?'):obj={'revision':0,'data':None,'updatedAt':0}
  elif path.startswith('rewards?'):obj={'available':False}
  else:obj={'ok':True,'revision':1,'updatedAt':0}
  r.fulfill(json=obj,headers={'Access-Control-Allow-Origin':'https://nilecity.pages.dev'})
 p.route('**/*',route);p.goto(url);p.locator('.pExamShortcut').wait_for()
 assert p.evaluate('NileAccount.getProfile()')==profile and not qrows(p)
 if not (disabled or unenrolled):p.wait_for_function('()=>NileAccount.examProofEnabled()')
 elif mode=='missing':p.wait_for_function("()=>NileAccount.examProofStatus().includes('Could not verify')")
 elif mode=='offline-first':assert not p.evaluate('NileAccount.examProofEnabled()') and 'Connect to verify' in p.evaluate('NileAccount.examProofStatus()')
 elif unenrolled:p.wait_for_function("()=>NileAccount.examProofStatus().includes('not enabled')")
 c.set_offline(True)
 # Prior historical information remains intact and does not confer a proof.
 oldlid=plan[g*100+1][0]
 p.evaluate("""k=>{let d=lessonData(k);d.at='menu';d.opened='2026-12-28';d.finished='2026-12-29';shelf().house??={};shelf().house.coins=1234;saveClub()}""",oldlid)
 assert not qrows(p)
 # Wrong-grade link shall not open a focused selection or add evidence.
 p.goto(url+('#exam-E601' if g==5 else '#exam-E501'));p.locator('.pHome').wait_for();assert p.locator('iframe').count()==0 and not qrows(p)
 p.goto(url+f'#exam-E{g*100+1}');p.locator('.pExamRound').wait_for();assert p.evaluate('clubBank.coins')==1234 and not qrows(p)
 p.locator('nav .brand').tap();p.locator('.pHome').wait_for()
 seen=set()
 for n,(lid,d) in sorted(plan.items()):
  # Actual home tile and replay or restart as needed; no fake completion.
  p.locator(f'[data-pilot="{lid}"]').tap()
  if p.evaluate('(k)=>lessonData(k).at',lid)=='menu':
   # Existing completion: replay using actual existing UI.
   p.locator('button',has_text='Play the lesson again').first.tap()
  p.evaluate('()=>{pairRate=120;pairNoSound=true}')
  end=time.monotonic()+90;states=[];before=len(qrows(p))
  while time.monotonic()<end:
   at=p.evaluate('(k)=>lessonData(k).at',lid)
   if not states or states[-1]!=at:states.append(at)
   if at in ('door','menu'):break
   assert len(qrows(p))==before,(g,n,at,'unfinished evidence leaked')
   if p.evaluate('lessonPath.length>0'):tap(p,'lessonPath[0].right')
   elif p.locator('#pairCarry').count():p.locator('#pairCarry').tap();p.evaluate('pairNoSound=true')
   elif p.evaluate("!!document.querySelector('.pair .pkGo')"):tap(p,"document.querySelector('.pair .pkGo')")
   p.wait_for_timeout(20)
  assert at=='door',(g,n,states)
  if disabled or unenrolled:
   assert not qrows(p) and 'fresh' not in states,(g,n,states)
   assert p.evaluate('(k)=>lessonData(k).latest.result',lid)=='alone'
   assert not errs,errs
   # Explicitly play one real question in the unconfirmed session, no proof.
   p.goto(url+f'#exam-E{n}');p.locator('.pExamRound').tap();f=p.frames[-1];until(f,'!!club.probe.id')
   for _ in range(12):
    if f.evaluate('!!club.probe.said'):break
    tap(f,'club.probe.right[0]')
   until(f,'!!club.probe.said');p.wait_for_timeout(80)
   assert not qrows(p) and not p.evaluate('NileAccount.examProofEnabled()')
   print('PASS ordinary correct-first lesson and native game unchanged, no fresh or proof',g,n,mode,flush=True)
   c.close();b.close();sys.exit(0)
  rows=qrows(p);fresh=[r for r in rows if r['task'] not in seen]
  assert len(rows)==before+2 and len(fresh)==2,(g,n,rows[-8:])
  for r in fresh:
   assert r['task'] in expected and r['choice']==expected[r['task']],(g,n,r)
   seen.add(r['task'])
  assert p.evaluate('(k)=>!!lessonData(k).finished',lid)
  # Enter exact game (9-item E604 inclusive; normal lesson round may only show 8).
  p.goto(url+f'#exam-E{n}');p.locator('.pExamRound').wait_for()
  assert len(qrows(p))==before+2
  p.locator('.pExamRound').tap();f=p.frames[-1];until(f,'!!club.probe.id')
  game=d['games'][0]['game'];items=d['games'][0]['items'];assert f.evaluate('club.part.items')==items
  # Read current question via actual speaker: no canonical proof or score.
  read=f.locator('[data-cb=en-read]');assert read.is_enabled() and min(read.bounding_box()['height'],read.bounding_box()['width'])>=44
  oldcoins=p.evaluate('clubBank.coins');read.tap();p.wait_for_function('()=>!!activeU');assert len(qrows(p))==before+2 and p.evaluate('clubBank.coins')==oldcoins
  read.tap();p.wait_for_function('()=>!activeU')
  for item in items:
   until(f,'club.probe.id==='+json.dumps(item))
   prev=len(qrows(p))
   for _ in range(12):
    if f.evaluate('!!club.probe.said'):break
    tap(f,'club.probe.right[0]')
   until(f,'!!club.probe.said');p.wait_for_timeout(30)
   task=f'game:E{n}:{game}:{item}';rr=[r for r in qrows(p) if r['task']==task]
   assert len(rr)==1 and rr[0]['choice']==expected[task] and len(qrows(p))==prev+1,(g,n,item,rr)
   seen.add(task)
   assert read.is_disabled()
   tap(f,'club.probe.next')
  until(f,'!!club.probe.over');f.locator('[data-cb=back]').tap();p.locator('.pExamPage').wait_for();p.locator('nav .brand').tap();p.locator('.pHome').wait_for()
  assert not errs,errs
  print('PASS all exact lesson + game native',g,n,len(items),'cumulative',len(seen),flush=True)
 assert seen==set(expected)
 rows=qrows(p);assert len(rows)==len(expected) and len({r['attemptId'] for r in rows})==len(rows) and all(r['profile']==profile['id'] for r in rows)
 oldcoins=p.evaluate('clubBank.coins')
 # New actual duplicate attempt preserves original queue and one new UUID; it does not itself award the bonus.
 n=g*100+1;p.goto(url+f'#exam-E{n}');p.locator('.pExamRound').tap();f=p.frames[-1];until(f,'!!club.probe.id')
 for _ in range(12):
  if f.evaluate('!!club.probe.said'):break
  tap(f,'club.probe.right[0]')
 p.wait_for_timeout(80);assert len(qrows(p))==len(rows)+1
 assert p.evaluate('clubBank.coins')<oldcoins+2000
 newer=qrows(p);nowcoins=p.evaluate('clubBank.coins')
 f.locator('[data-cb=back]').tap();p.locator('nav .brand').tap();p.reload();p.locator('.pHome').wait_for()
 assert qrows(p)==newer and p.evaluate('clubBank.coins')==nowcoins and p.evaluate('NileAccount.getProfile()')==profile
 assert not p.evaluate('NileAccount.examProofEnabled()') and 'Connect to verify' in p.evaluate('NileAccount.examProofStatus()')
 # Offline reload without server confirmation cannot create new evidence.
 p.goto(url+f'#exam-E{n}');p.locator('.pExamRound').tap();f=p.frames[-1];until(f,'!!club.probe.id')
 for _ in range(12):
  if f.evaluate('!!club.probe.said'):break
  tap(f,'club.probe.right[0]')
 p.wait_for_timeout(80);assert qrows(p)==newer
 assert not errs,errs
 print('PASS all',g,len(expected),'exact canonical proof entries, offline reload no enrollment/no new proof, existing save, wrong grade, no bonus on replay',flush=True)
 c.close();b.close()
