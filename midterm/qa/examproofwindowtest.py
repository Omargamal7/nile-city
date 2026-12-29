from pathlib import Path
from datetime import datetime,timezone
from playwright.sync_api import sync_playwright
import json,time,os,re
ROOT=Path(os.environ.get('EXAM_SOURCE_ROOT',str(Path(__file__).resolve().parents[2])))
HTML=Path(os.environ.get('EXAM_PROOF_HTML',str(ROOT/'midterm/site/g6t1/index.html')))
disabled=False
fixture,count=re.subn(r'const examProofVersion = (?:null|"v1-[0-9a-f]{64}")','const examProofVersion = '+('null' if disabled else '"v1-24f1c4c9e287de14a9235dd7a0c606a21ccd7213314847266c59d935cdac6f86"'),HTML.read_text());assert count==1
url='https://nilecity.pages.dev/g6t1/'
VER='v1-24f1c4c9e287de14a9235dd7a0c606a21ccd7213314847266c59d935cdac6f86'
CAP=1798667999;GRACE=1798927199
def tap(p,x):e=p.evaluate_handle(x).as_element();assert e;e.tap();e.dispose()
def rows(p,id):return p.evaluate('prefix=>Object.keys(localStorage).filter(k=>k.startsWith(prefix)).map(k=>JSON.parse(localStorage[k]).body)','nileExamProof.v1.g6.'+id+'.')
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM') or None,args=['--no-sandbox'])
 for expired in (False,True):
  profile={'id':'mock_window_'+str(expired),'grade':6,'name':'Synthetic learner','role':'child'}
  start=1798545600 if expired else CAP-10;expires=start+60 if expired else 1800000000
  session={'token':'a'*64,'expires':expires,'profile':profile};key='nileAccount.v1.session.g6'
  c=b.new_context(viewport={'width':360,'height':640},has_touch=True,reduced_motion='reduce',offline=False,timezone_id='Africa/Cairo')
  p=c.new_page();errs=[];p.on('pageerror',lambda e:errs.append(str(e)));p.clock.set_fixed_time(datetime.fromtimestamp(start,timezone.utc))
  p.add_init_script("if(location.origin==='https://nilecity.pages.dev'){sessionStorage.setItem("+json.dumps(key)+","+json.dumps(json.dumps(session))+")}");sent=[];server=[start]
  def route(r):
   u=r.request.url
   if r.request.is_navigation_request and u.split('#')[0]==url:r.fulfill(body=fixture,content_type='text/html');return
   if '/api/family/nile/' not in u:r.abort();return
   path=u.split('/api/family/nile/')[-1]
   if path.startswith('exam/enrollment?'):obj={'available':True,'profile':profile['id'],'grade':6,'exam':'en-2026-12-30-g6-p1','version':VER,'captureUntil':CAP,'acceptUntil':GRACE,'captureAllowed':server[0]<=CAP}
   elif path=='exam/answer':sent.append(r.request.post_data_json);obj={'ok':True,'solved':True}
   elif path=='me':obj={'profile':profile,'expires':expires}
   elif path.startswith('save?'):obj={'revision':0,'data':None,'updatedAt':0}
   elif path.startswith('rewards?'):obj={'available':False}
   else:obj={'ok':True,'revision':1,'updatedAt':0}
   r.fulfill(json=obj,headers={'Access-Control-Allow-Origin':'https://nilecity.pages.dev'})
  p.route('**/*',route);p.goto(url);p.locator('.pHome').wait_for();p.wait_for_function('()=>NileAccount.examProofEnabled()');c.set_offline(True)
  # One actual game answer before cutoff, then a normal lesson starts.
  p.goto(url+'#exam-E601');p.locator('.pExamRound').tap();f=p.frames[-1];f.wait_for_function('()=>!!club.probe.id')
  for _ in range(12):
   if f.evaluate('!!club.probe.said'):break
   tap(f,'club.probe.right[0]')
  p.wait_for_timeout(80);prior=rows(p,profile['id']);assert len(prior)==1
  f.locator('[data-cb=back]').tap();p.locator('nav .brand').tap();p.evaluate("pairRate=120;lessonStart('E601','again');pairNoSound=true")
  end=time.monotonic()+60;crossed=False
  while time.monotonic()<end:
   at=p.evaluate("lessonData('E601').at")
   if at=='door':break
   if at=='fresh' and not crossed:
    t=expires+1 if expired else CAP+1;server[0]=t;p.clock.set_fixed_time(datetime.fromtimestamp(t,timezone.utc));crossed=True
    assert not p.evaluate('NileAccount.examProofEnabled()')
   if p.evaluate('lessonPath.length>0'):tap(p,'lessonPath[0].right')
   elif p.evaluate("!!document.querySelector('.pair .pkGo')"):tap(p,"document.querySelector('.pair .pkGo')")
   p.wait_for_timeout(30)
  assert crossed and at=='door' and rows(p,profile['id'])==prior and not sent
  status=p.evaluate('NileAccount.examProofStatus()');assert ('Sign in again' in status if expired else 'cutoff passed' in status),status
  if not expired:
   # Prior durable answer can be uploaded inside grace, but no new evidence.
   c.set_offline(False);p.wait_for_function('(prefix)=>Object.keys(localStorage).filter(k=>k.startsWith(prefix)).length===0',arg='nileExamProof.v1.g6.'+profile['id']+'.',timeout=20000)
   assert sent==prior and not p.evaluate('NileAccount.examProofEnabled()')
  assert not errs,errs
  print('PASS actual midlesson '+('expired bearer' if expired else 'capture cutoff with grace replay')+' preserves ordinary completion, no false new evidence',flush=True)
  c.close()
 b.close()
