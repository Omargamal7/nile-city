"""Real built Grade 5/6 explanation rewards, legacy dual lesson and isolated mock profiles.
Run build.py + midterm/web_build.py first. No production API or credentials.
"""
import os,json,time
from pathlib import Path
from playwright.sync_api import sync_playwright
from accounttest import MockBackend,route_app,ui_auth,wait_for,CANONICAL
ROOT=Path(__file__).resolve().parents[2]
SITE=ROOT/'midterm/site'
def val(p,expr):return p.evaluate(expr)
def ready(p,expr,timeout=35):
 until=time.monotonic()+timeout
 while time.monotonic()<until:
  p.evaluate('pairNoSound=true;pairRate=99')
  if val(p,expr):return
  p.wait_for_timeout(40)
 raise AssertionError((expr,val(p,'pairNow.k'),val(p,'pairNow.data().at')))
def native(p,selector):
 x=p.locator(selector).first;x.wait_for(timeout=20000);x.tap(timeout=20000)
def targeted(p,wrong=False):
 rect=p.evaluate("""wrong=>{let q=lessonPath[0],e=wrong&&!q.right.classList.contains('pkLit')?q.wrong.find(x=>!x.disabled):null;e=e||q.right;e.scrollIntoView({block:'nearest'});let b=e.getBoundingClientRect();return [b.x+b.width/2,b.y+b.height/2]}""",wrong)
 p.touchscreen.tap(*rect)
def start(p,id,at=None):
 p.evaluate("([id,at])=>{pairRate=99;lessonStart(id,at||undefined);pairNoSound=true}",[id,at])
def finish_route(p,id,base,wrong=False,stop_half=False,expect=True):
 seen=[];half=False;half_pic=False;finish_pic=False
 for _ in range(250):
  p.evaluate('pairNoSound=true;pairRate=99');p.wait_for_timeout(35)
  at=p.evaluate('(id)=>lessonData(id).at',id)
  if not seen or at!=seen[-1]:seen.append(at)
  coins=val(p,'clubBank.coins')
  if expect:
   assert coins in [base,base+100,base+300],(id,at,coins,base)
   if coins==base+100:
    half=True
    assert p.locator('.pkReward').count()==1 and 'Finish' in p.locator('.pkReward').inner_text(),id
    if os.getenv('REWARD_PICS') and not half_pic:
     p.screenshot(path=str(Path(os.environ['REWARD_PICS'])/f'{id}-half.png'));half_pic=True
    if stop_half:return seen
   if coins==base+300:
    assert '+200 coins' in p.locator('.pkReward').inner_text(),id
    if os.getenv('REWARD_PICS') and not finish_pic:
     p.screenshot(path=str(Path(os.environ['REWARD_PICS'])/f'{id}-finish.png'));finish_pic=True
  else:assert coins==base,(id,at,coins,base)
  if at in ('door','menu','q1'):break
  if val(p,'lessonPath.length'):targeted(p,wrong)
  elif p.locator('.pair .pkGo').count():native(p,'.pair .pkGo')
 else:raise AssertionError((id,seen))
 assert at in ('door','menu','q1'),(id,seen)
 assert val(p,'clubBank.coins')==base+(300 if expect else 0),(id,seen,val(p,'clubBank.coins'))
 return seen
def ledger(p,key,expected):
 assert p.evaluate("k=>shelf().house?.lessonAwards?.[k]||{}",key)==expected,(key,p.evaluate("shelf().house"))
def legacy_pair(p):
 def go(n=1):
  for _ in range(n):ready(p,'!pairTape&&!!document.querySelector(".pair .pkGo")');native(p,'.pair .pkGo')
 def tap(sel):native(p,sel)
 p.evaluate("pairRate=99;pairStart();pairNoSound=true")
 ready(p,'!pairTape');tap('.pair [data-who=players]');go();go();go()
 ready(p,'!!document.querySelector(".pkParts")')
 tap('.pkParts [data-i="1"]');tap('.pkParts [data-i="2"]');go()
 assert val(p,'clubBank.coins')==100 and val(p,'pairData().rewardTrail.done')==2
 for _ in range(2):
  ready(p,'!pairTape')
  k=val(p,"pairData().run.order.find(x=>!pairData().run.built.includes(x))")
  tap('#books' if k=='arrive' else '#me');ready(p,'!pairTape')
  for c in ('ان' if k=='arrive' else 'ين'):tap(f'.pair [data-letter="{c}"]:not(:disabled)')
  go();go()
 go()
 assert val(p,"pairData().at==='door'&&clubBank.coins===300"),val(p,'pairData()')
 ledger(p,'g5t1/pair',{'half':True,'finish':True})
 print('PASS old dual lesson native halfway + finish',flush=True)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or None,args=['--no-sandbox','--disable-dev-shm-usage','--disable-features=IsolateSandboxedIframes'])
 # Exact built file for each guest route; no network.
 for grade,id in ([] if os.getenv('REWARD_ACCOUNT_ONLY') else [(5,'ar05'),(6,'m615')]):
  url=(SITE/('' if grade==5 else 'g6t1')/'index.html').resolve().as_uri()
  c=b.new_context(viewport={'width':360,'height':640},has_touch=True,reduced_motion='reduce');p=c.new_page();errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
  p.goto(url,timeout=60000);c.set_offline(True)
  assert val(p,'clubBank.coins')==0
  # Deep link to last instructional step is not earned, even after answering.
  last=p.evaluate("(id)=>Object.keys(lessons[id].screens).filter(k=>k!=='fresh').at(-1)",id)
  start(p,id,last);finish_route(p,id,0,expect=False);ledger(p,f'g{grade}t1/{id}',{})
  # A new genuine pass earns halfway and can resume after an offline reload.
  start(p,id,'again');finish_route(p,id,0,stop_half=True)
  ledger(p,f'g{grade}t1/{id}',{'half':True})
  p.reload(timeout=60000);assert val(p,'clubBank.coins')==100
  start(p,id);finish_route(p,id,0,wrong=True);ledger(p,f'g{grade}t1/{id}',{'half':True,'finish':True})
  assert val(p,'saveSound(shelf())')
  start(p,id,'again');finish_route(p,id,300,expect=False)
  p.evaluate('switchPlayer(1)');assert val(p,'clubBank.coins')==0;ledger(p,f'g{grade}t1/{id}',{})
  if grade==5:legacy_pair(p)
  p.evaluate('switchPlayer(0)');assert val(p,'clubBank.coins')==300
  # A legacy completed record without new reward metadata must not pay on replay.
  oldid='ar07' if grade==5 else 'm616'
  p.evaluate("(id)=>{let d=lessonData(id);d.first={result:'alone',date:today()};d.finished=today();saveClub()}",oldid)
  assert val(p,'saveSound(shelf())')
  start(p,oldid,'again');finish_route(p,oldid,300,expect=False)
  ledger(p,f'g{grade}t1/{oldid}',{})
  # Explanation milestones are independent of the daily game-answer cap.
  assert val(p,'shelf().house.day.coins')==0
  assert val(p,"clubBank.answer({game:'qa',id:'qa-reward',right:true,ms:3000})")==100
  assert val(p,'clubBank.coins===400&&shelf().house.day.coins===100')
  assert not errors,errors;c.close()
  print('PASS guest Grade',grade,'deep link, real half, reload, wrong answer, repeat, other guest',flush=True)
 if os.getenv('REWARD_GUEST_ONLY'):
  b.close();print('PASS guest explanation reward integration');raise SystemExit(0)
 # Real account frontend with isolated synthetic child profiles and mock API.
 backend=MockBackend();backend.seed_child(5,'child-5-other','synth-other','Synth Other','pass-other-test');leaks=[];errors=[]
 html5=(SITE/'index.html').read_bytes();html6=(SITE/'g6t1/index.html').read_bytes()
 c=b.new_context(viewport={'width':390,'height':664},has_touch=True,reduced_motion='reduce',service_workers='block')
 route_app(c,backend,html5,leaks,html6);p=c.new_page();p.on('pageerror',lambda e:errors.append(str(e)))
 for grade,id,name,pw,pid in [(5,'ma01','synth-g5','pass-g5-test','child-5'),(6,'g6sc01','synth-g6','pass-g6-test','child-6')]:
  p.goto(CANONICAL+('/' if grade==5 else '/g6t1/'),wait_until='domcontentloaded',timeout=60000)
  ui_auth(p,'login',grade,name,pw);wait_for(p,f"NileAccount.isSignedIn()&&NileAccount.getProfile()?.id==='{pid}'&&!NileAccount.getState().dirty")
  if p.locator('#nileAcctDialog').is_visible():p.locator('#nileAcctDialog .na-close').click()
  assert val(p,'clubBank.coins')==0
  start(p,id);finish_route(p,id,0,stop_half=True)
  wait_for(p,'!NileAccount.getState().dirty',timeout=30000)
  partial=backend.saves[(grade,pid)]['data']['all']
  assert partial['house']['coins']==100 and partial['house']['lessonAwards'][f'g{grade}t1/{id}']=={'half':True}
  p.reload(wait_until='domcontentloaded',timeout=60000)
  wait_for(p,f"NileAccount.isSignedIn()&&NileAccount.getProfile()?.id==='{pid}'")
  assert val(p,'clubBank.coins')==100
  start(p,id);finish_route(p,id,0,wrong=grade==6)
  wait_for(p,'!NileAccount.getState().dirty',timeout=30000)
  saved=backend.saves[(grade,pid)]['data']['all'];assert saved['house']['coins']==300
  assert saved['house']['lessonAwards'][f'g{grade}t1/{id}']=={'half':True,'finish':True}
  assert val(p,'saveSound(shelf())')
  p.reload(wait_until='domcontentloaded',timeout=60000)
  wait_for(p,f"NileAccount.isSignedIn()&&NileAccount.getProfile()?.id==='{pid}'")
  assert val(p,'clubBank.coins')==300
  start(p,id,'again');finish_route(p,id,300,expect=False)
  print('PASS cloud Grade',grade,'stable profile reward persisted and replay refused after reload',flush=True)
  if grade==5:
   p.evaluate('NileAccount.signOut()');wait_for(p,'!NileAccount.isSignedIn()')
   ui_auth(p,'login',5,'synth-other','pass-other-test')
   wait_for(p,"NileAccount.isSignedIn()&&NileAccount.getProfile()?.id==='child-5-other'")
   if p.locator('#nileAcctDialog').is_visible():p.locator('#nileAcctDialog .na-close').click()
   assert val(p,'clubBank.coins')==0;ledger(p,'g5t1/'+id,{})
   p.evaluate('NileAccount.signOut()');wait_for(p,'!NileAccount.isSignedIn()')
 assert backend.saves[(5,'child-5')]['data']['all']['house']['coins']==300
 assert backend.saves[(6,'child-6')]['data']['all']['house']['coins']==300
 assert not errors and not leaks,(errors,leaks)
 b.close()
print('PASS explanation reward integration')
