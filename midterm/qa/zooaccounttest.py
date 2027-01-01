"""Native touch on exact Grade5/6 source-built entries; synthetic API only."""
from pathlib import Path
import os,json,time,copy,re
from playwright.sync_api import sync_playwright
from accounttest import MockBackend,route_app,wait_for,CANONICAL,API_G5
class ZooBackend(MockBackend):
 def __init__(self):
  super().__init__();self.zoo={};self.lose_ack=False
 def handle(self,route):
  req=route.request
  if '/zoo/' not in req.url:return super().handle(route)
  grade=5 if req.url.startswith(API_G5) else 6
  headers={k.lower():v for k,v in req.headers.items()};p=self.auth(headers,grade);act=req.url.split('/zoo/')[1].split('?')[0];body=json.loads(req.post_data or '{}')
  self.requests.append({'method':req.method,'sub':'zoo/'+act,'grade':grade,'body':body})
  def reply(data,status=200):route.fulfill(status=status,headers={'Access-Control-Allow-Origin':CANONICAL,'Access-Control-Allow-Headers':'Authorization, Content-Type, Accept','Access-Control-Allow-Methods':'GET, POST, OPTIONS','Content-Type':'application/json'},body=json.dumps(data))
  if not p:return reply({'error':'Sign in expired'},401)
  key=grade,p['id'];rec=self.saves[key];h=rec['data']['all']['house']
  r=self.zoo.setdefault(key,dict(available=True,day='2027-01-02',runsUsed=0,run=0,version=0,level=0,checkpoint=0,state='ready',pending=0,pendingItems=[],awarded=0,awardedItems=[],history=[],gallery=[],total=0))
  if act=='status':return reply({**r,'walletRevision':rec['revision']})
  if body['day']!=r['day']:return reply({'error':'Day changed','code':'ZOO_DAY_CHANGED'},409)
  if act=='start':
   assert body['run']<=2
   if body['run']==r['run']:return reply(r)
   if body['run']!=r['runsUsed']+1 or r['state']=='active':return reply({'error':'Round changed','code':'ZOO_ROUND_CHANGED'},409)
   r.update(runsUsed=body['run'],run=body['run'],version=0,level=0,checkpoint=0,state='active',pending=0,pendingItems=[],awarded=0,awardedItems=[],history=[]);return reply(r)
  if body['run']!=r['run'] or body['version']!=r['version'] or r['state']!='active':return reply({'error':'Round changed','code':'ZOO_ROUND_CHANGED'},409)
  if act=='open':
   d=body['door'];assert 0<=d<5
   # Controlled fixture: run 1 safe, run 2 keeper; grade6 run1 grand through door1.
   if d==4:
    r.update(state='keeper',pending=0,pendingItems=[]);r['history'].append({'door':d,'kind':'keeper'});r['version']+=1;return reply(r)
   if r['level']<9:
    r['level']+=1;r['version']+=1;r['pending']+=50;r['history'].append({'door':d,'kind':'coins','coins':50})
    if r['level'] not in (3,6,9):return reply(r)
    r['checkpoint']=r['level'];delta=r['pending'];r['awarded']+=delta
   else:
    r['level']=10;r['state']='grand';delta=r['pending']+1000;r['awarded']+=delta;r['awardedItems']=r['awardedItems']+r['pendingItems']+['golden-star'];r['history'].append({'door':d,'kind':'grand','coins':1000,'item':'golden-star'});r['version']+=1
  elif act=='collect':
   assert r['level']>=1;r['state']='banked';delta=r['pending'];r['awarded']+=delta;r['awardedItems']=r['awardedItems']+r['pendingItems'];r['version']+=1
  else:return reply({'error':'unknown'},400)
  assert body['baseRevision']==rec['revision']
  r['pending']=0;r['pendingItems']=[];r['total']+=delta;r['gallery']=sorted(set(r['gallery']+r['awardedItems']))
  h['coins']+=delta;h['zooRewardTotal']=r['total'];rec['revision']+=1
  if self.lose_ack:self.lose_ack=False;return route.abort('connectionreset')
  return reply({**r,'revision':rec['revision'],'data':rec['data'],'updatedAt':rec['updatedAt'],'credited':delta})
def fixture(g):
 p=Path(os.environ.get(f'NILE_HOME_G{g}_HTML',Path(__file__).resolve().parents[1]/'site'/('index.html' if g==5 else 'g6t1/index.html')))
 return p.read_bytes()
html=[fixture(5),fixture(6)]
def enter(q):
 q.evaluate("houseOpen('lightgames')")
 q.locator('[data-action="zoo"]').tap();q.locator('#zoo-title').wait_for()
def show_start(q):
 q.locator('[data-zoo="start"]').wait_for(state='visible')
 q.locator('[data-zoo="start"]').tap()
 q.locator('[data-zoo="door"]').first.wait_for()
 assert q.locator('[data-zoo="door"]').count()==5
def choose(q,index=0):
 door=q.locator('[data-zoo="door"]').nth(index)
 assert door.bounding_box()['width']>=44
 door.tap()
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or None,args=['--no-sandbox','--disable-dev-shm-usage'])
 for grade,w,h in [(5,360,640),(6,962,601)]:
  backend=ZooBackend();profile=backend.by_id[f'child-{grade}'];token,expires=backend.make_token(profile);pid=profile['id'];key=grade,pid
  backend.saves[key]={'revision':1,'data':{'version':1,'core':None,'all':{'house':{'coins':650,'put':{'garden:1,1,0':'grass'},'own':{'grass':4}}}},'updatedAt':int(time.time()),'mutations':{}}
  ctx=b.new_context(viewport={'width':w,'height':h},has_touch=True,service_workers='block');leaks=[];route_app(ctx,backend,html[0],leaks,html[1]);k='nileAccount.v1.session'+('.g6' if grade==6 else '')
  session={'token':token,'expires':expires,'profile':backend.public(profile)}
  ctx.add_init_script(script=f"if(!sessionStorage.getItem({json.dumps(k)}))sessionStorage.setItem({json.dumps(k)},{json.dumps(json.dumps(session))});")
  q=ctx.new_page();errors=[];q.on('pageerror',lambda e:errors.append(str(e)));q.goto(CANONICAL+('/g6t1/' if grade==6 else '/'),wait_until='domcontentloaded');wait_for(q,"NileAccount.isSignedIn()&&NileAccount.getState().state==='synced'",45000)
  if grade==6:
   device=b.new_context(viewport={'width':360,'height':640},has_touch=True,service_workers='block');route_app(device,backend,html[0],[],html[1]);device.add_init_script(script=f"sessionStorage.setItem({json.dumps(k)},{json.dumps(json.dumps(session))});")
   other=device.new_page();other.goto(CANONICAL+'/g6t1/',wait_until='domcontentloaded');wait_for(other,"NileAccount.isSignedIn()&&NileAccount.getState().state==='synced'",45000);assert other.evaluate('clubBank.coins')==650
  enter(q);show_start(q)
  ctx.set_offline(True);choose(q);q.locator('.zoo-note').get_by_text('Connect and sign in',exact=False).wait_for();assert q.evaluate('clubBank.coins')==650;assert backend.zoo[key]['level']==0
  ctx.set_offline(False);wait_for(q,"NileAccount.getState().state==='synced'",45000);q.locator('[data-zoo="refresh"]').first.tap();q.locator('[data-zoo="door"]').first.wait_for()
  choose(q);q.locator('[data-zoo="collect"]').wait_for();assert '50 coins' in q.locator('.zoo-pending').inner_text();assert q.evaluate('clubBank.coins')==650
  # Reload while active; pending server progress remains and decision resumes.
  q.reload(wait_until='domcontentloaded');wait_for(q,"NileAccount.isSignedIn()&&NileAccount.getState().state==='synced'",45000);enter(q);q.locator('[data-zoo="collect"]').wait_for();assert '50 coins' in q.locator('.zoo-pending').inner_text()
  if grade==5:
   q.locator('[data-zoo="continue"]').tap();choose(q);q.locator('[data-zoo="collect"]').wait_for()
   backend.lose_ack=True;q.locator('[data-zoo="continue"]').tap();choose(q)
   wait_for(q,'clubBank.coins===800&&NileAccount.getState().state==="synced"',45000)
   q.locator('[data-zoo="refresh"]').first.tap();q.locator('[data-zoo="collect"]').wait_for()
   assert 'Safe loot: 150 coins' in q.locator('.zoo-safe').inner_text();assert 'At risk: 0 coins' in q.locator('.zoo-pending').inner_text()
   q.locator('[data-zoo="continue"]').tap();choose(q);q.locator('[data-zoo="collect"]').wait_for()
   q.locator('[data-zoo="collect"]').tap();q.locator('.zoo-banked').get_by_text('Collected: 200 coins',exact=False).wait_for();expected=850
  else:
   for i in range(2,11):
    q.locator('[data-zoo="continue"]').tap();choose(q)
    if i<10:
     q.locator('[data-zoo="collect"]').wait_for()
     if i in (3,6,9):
      assert q.evaluate('clubBank.coins')==650+i*50
      assert 'At risk: 0 coins' in q.locator('.zoo-pending').inner_text()
      if i==3:
       enter(other);other.locator('[data-zoo="collect"]').wait_for();wait_for(other,'clubBank.coins===800&&NileAccount.getState().state==="synced"',45000)
       assert 'Safe loot: 150 coins' in other.locator('.zoo-safe').inner_text()
       print('PASS separate device status reconciles a newer checkpoint wallet safely',flush=True);device.close()
   q.locator('.zoo-banked').get_by_text('Collected: 1,450 coins',exact=False).wait_for();assert 'Golden Zoo Star' in q.locator('.zoo-gallery').inner_text();expected=2100
  assert q.evaluate('clubBank.coins')==expected
  q.locator('[data-zoo="start"]').tap();q.locator('[data-zoo="door"]').first.wait_for()
  if grade==6:
   for i in range(1,5):
    choose(q);q.locator('[data-zoo="collect"]').wait_for();q.locator('[data-zoo="continue"]').tap()
   expected+=150
  choose(q,4);q.locator('.zoo-result').get_by_text('friendly zoo keeper',exact=False).wait_for();assert q.evaluate('clubBank.coins')==expected
  if grade==6:assert 'Safe loot: 150 coins' in q.locator('.zoo-safe').inner_text()
  assert q.locator('[data-zoo="start"]').count()==0
  assert 'Both free runs' in q.locator('.zoo-rest').inner_text()
  assert q.evaluate("clubBank.put['garden:1,1,0']")=='grass';assert not errors,errors
  q.reload(wait_until='domcontentloaded');wait_for(q,"NileAccount.isSignedIn()&&NileAccount.getState().state==='synced'",45000);enter(q);q.locator('.zoo-rest').wait_for();assert q.evaluate('clubBank.coins')==expected
  print('PASS Grade',grade,'native five-door choice, offline refusal, reload resume, bank/grand, keeper no debit, two-run cap',flush=True)
  if grade==6:
   # Same browser sign-out must dispose the private Zoo state and restore guest.
   q.evaluate('NileAccount.signOut()');wait_for(q,'!NileAccount.isSignedIn()',10000)
   guestCoins=q.evaluate('clubBank.coins');assert guestCoins!=expected
   beforeZoo=sum(1 for r in backend.requests if r.get('sub','').startswith('zoo/'))
   enter(q);assert 'Guest preview only' in q.locator('.zoo-preview').inner_text()
   assert 'Golden Zoo Star · not collected' in q.locator('.zoo-gallery').inner_text()
   show_start(q);choose(q);assert q.evaluate('clubBank.coins')==guestCoins
   assert sum(1 for r in backend.requests if r.get('sub','').startswith('zoo/'))==beforeZoo
   print('PASS same-browser sign-out disposes private Zoo gallery and wallet',flush=True)
  ctx.close()
 # Guest preview runs with no API call or save mutation.
 guest=b.new_context(viewport={'width':360,'height':640},has_touch=True,service_workers='block');backend=ZooBackend();route_app(guest,backend,html[0],[],html[1]);q=guest.new_page();q.goto(CANONICAL+'/',wait_until='domcontentloaded');before=q.evaluate('clubBank.coins');enter(q);show_start(q);choose(q);assert q.evaluate('clubBank.coins')==before
 assert not any(r.get('sub','').startswith('zoo/') for r in backend.requests);assert 'Guest preview only' in q.locator('.zoo-preview').inner_text();print('PASS guest preview no API or economic reward',flush=True);guest.close();b.close()
