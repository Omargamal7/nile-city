"""Synthetic authenticated browser 429 timer, signout, guest and immutable attempts."""
from pathlib import Path
from datetime import datetime,timezone
from playwright.sync_api import sync_playwright
import json,os,re
ROOT=Path(os.environ.get('EXAM_SOURCE_ROOT',str(Path(__file__).resolve().parents[2])))
HTML=Path(os.environ.get('EXAM_PROOF_HTML',str(ROOT/'midterm/site/g6t1/index.html')))
disabled=False
fixture,count=re.subn(r'const examProofVersion = (?:null|"v1-[0-9a-f]{64}")','const examProofVersion = '+('null' if disabled else '"v1-24f1c4c9e287de14a9235dd7a0c606a21ccd7213314847266c59d935cdac6f86"'),HTML.read_text());assert count==1
url='https://nilecity.pages.dev/g6t1/'
profile={'id':'mock_backoff','grade':6,'name':'Synthetic learner','role':'child'}
session={'token':'a'*64,'expires':1800000000,'profile':profile}
key='nileAccount.v1.session.g6';prefix='nileExamProof.v1.g6.'+profile['id']+'.'
def rows(p):return p.evaluate('prefix=>Object.keys(localStorage).filter(k=>k.startsWith(prefix)).map(k=>JSON.parse(localStorage[k]).body)',prefix)
def play_first(p,n):
 p.goto(url+f'#exam-E{n}');p.locator('.pExamRound').tap();f=p.frames[-1];f.wait_for_function('()=>!!club.probe.id')
 for _ in range(12):
  if f.evaluate('!!club.probe.said'):break
  e=f.evaluate_handle('club.probe.right[0]').as_element();e.tap();e.dispose()
 f.wait_for_function('()=>!!club.probe.said');return f
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM') or None,args=['--no-sandbox'])
 c=b.new_context(viewport={'width':360,'height':640},has_touch=True,reduced_motion='reduce',offline=False,timezone_id='Africa/Cairo')
 p=c.new_page();errs=[];p.on('pageerror',lambda e:errs.append(str(e)));p.clock.install(time=datetime(2026,12,29,12,tzinfo=timezone.utc))
 p.add_init_script("if(location.origin==='https://nilecity.pages.dev'){sessionStorage.setItem("+json.dumps(key)+","+json.dumps(json.dumps(session))+")}")
 sent=[];rev=[0];saved=[None];throttle=[True]
 def route(r):
  u=r.request.url
  if r.request.is_navigation_request and u.split('#')[0]==url:r.fulfill(body=fixture,content_type='text/html');return
  if '/api/family/nile/' not in u:r.abort();return
  path=u.split('/api/family/nile/')[-1];status=200;headers={'Access-Control-Allow-Origin':'https://nilecity.pages.dev'}
  if path.startswith('exam/enrollment?'):obj={'available':True,'profile':profile['id'],'grade':6,'exam':'en-2026-12-30-g6-p1','version':'v1-24f1c4c9e287de14a9235dd7a0c606a21ccd7213314847266c59d935cdac6f86','captureUntil':1798667999,'acceptUntil':1798927199,'captureAllowed':True}
  elif path=='exam/answer':
   x=r.request.post_data_json;sent.append(x);assert x['profile']==profile['id']
   if throttle[0]:status=429;obj={'error':'Too many requests'};headers['Retry-After']='65'
   else:obj={'ok':True,'solved':True}
  elif path=='me':obj={'profile':profile,'expires':session['expires']}
  elif path.startswith('save?'):obj={'revision':rev[0],'data':saved[0],'updatedAt':0}
  elif path=='save':rev[0]+=1;saved[0]=r.request.post_data_json['data'];obj={'ok':True,'revision':rev[0],'updatedAt':0}
  elif path.startswith('rewards?'):obj={'available':False,'receipt':None}
  else:obj={'ok':True}
  r.fulfill(status=status,json=obj,headers=headers)
 p.route('**/*',route);p.goto(url);p.locator('.pHome').wait_for();p.wait_for_function('()=>NileAccount.examProofEnabled()');c.set_offline(True)
 f=play_first(p,601);p.wait_for_timeout(100);assert len(rows(p))==1
 c.set_offline(False);p.wait_for_timeout(2000);assert len(sent)==1 and len(rows(p))==1
 p.evaluate('NileAccount.syncNow()');p.wait_for_timeout(1000);assert len(sent)==1
 throttle[0]=False;p.clock.fast_forward(66000);p.wait_for_timeout(500)
 assert len(sent)==2 and sent[0]==sent[1] and not rows(p),(sent,rows(p))
 # New request gets 429. Real account sign-out cancels delayed retry; the guest
 # can still play, but no old or new attempt is sent or attributed.
 f.locator('[data-cb=back]').tap();throttle[0]=True;f=play_first(p,602);p.wait_for_timeout(1000)
 assert len(sent)==3 and len(rows(p))==1
 queued=rows(p);p.evaluate('NileAccount.signOut()');p.locator('.pExamPage').wait_for();assert not p.evaluate('NileAccount.getProfile()')
 throttle[0]=False;p.clock.fast_forward(66000);p.wait_for_timeout(500);assert len(sent)==3 and rows(p)==queued
 f=play_first(p,603);p.wait_for_timeout(500);assert len(sent)==3 and rows(p)==queued
 assert not errs,errs
 print('PASS real native choices 429 bounded retry same UUID, signout cancels, guest isolated, queue preserved',flush=True)
 b.close()
