"""Actual grade entry fixtures: mocked canonical API, no real users or network mutations."""
from pathlib import Path
import os,json,time
from playwright.sync_api import sync_playwright
from accounttest import MockBackend,route_app,wait_for,CANONICAL,API_G5
class BlockMock(MockBackend):
 def handle(self,route):
  req=route.request
  if req.method!='POST' or not req.url.endswith('/blockgarden-expand'):return super().handle(route)
  grade=5 if req.url.startswith(API_G5) else 6
  headers={k.lower():v for k,v in req.headers.items()};body=json.loads(req.post_data or '{}');p=self.auth(headers,grade)
  self.requests.append({'method':req.method,'sub':'blockgarden-expand','body':body,'grade':grade})
  def reply(data,status=200):route.fulfill(status=status,headers={'Access-Control-Allow-Origin':CANONICAL,'Access-Control-Allow-Headers':'Authorization, Content-Type, Accept','Access-Control-Allow-Methods':'GET, POST, OPTIONS','Content-Type':'application/json'},body=json.dumps(data))
  if not p:return reply({'error':'Sign in expired'},401)
  rec=self.saves.get((grade,p['id']));level=body['level'];price=[0,5000,8000,12000][level]
  assert body['expectedPrice']==price
  h=rec['data']['all']['house'];tier=h.get('blockGardenLevel',0)
  if body['baseRevision']!=rec['revision'] or level!=tier+1:return reply({'error':'Conflict','code':'BLOCKGARDEN_SAVE_CONFLICT'},409)
  if h['coins']<price:return reply({'error':'Insufficient','code':'BLOCKGARDEN_INSUFFICIENT_FUNDS'},409)
  h.update(coins=h['coins']-price,blockGardenLevel=level);rec['revision']+=1;rec['updatedAt']=int(time.time())
  if getattr(self,'lose_ack',False):self.lose_ack=False;return route.abort('connectionreset')
  return reply({'ok':True,'revision':rec['revision'],'data':rec['data'],'updatedAt':rec['updatedAt'],'blockGardenLevel':level,'charged':price,'alreadyPurchased':False})
def fixture(g):
 p=Path(os.environ.get(f'NILE_HOME_G{g}_HTML',Path(__file__).resolve().parents[1]/'site'/('index.html' if g==5 else 'g6t1/index.html')))
 return p.read_bytes()
html=[fixture(5),fixture(6)]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or None,args=['--no-sandbox','--disable-dev-shm-usage'])
 for g,w,h in [(5,360,640),(6,962,601)]:
  backend=BlockMock();profile=backend.by_id[f'child-{g}'];token,expires=backend.make_token(profile);pid=profile['id'];key=(g,pid)
  old={'garden:0,0,0':'grass','garden:9,9,0':'grass','garden:5,5,0':'chicken','garden:7,7,0':'lotus'}
  house={'coins':25000,'put':old.copy(),'own':{'grass':8,'chicken':1,'lotus':1}}
  backend.saves[key]={'revision':1,'data':{'version':1,'core':None,'all':{'house':house}},'updatedAt':int(time.time()),'mutations':{}}
  ctx=b.new_context(viewport={'width':w,'height':h},has_touch=True,service_workers='block')
  leaks=[];route_app(ctx,backend,html[0],leaks,html[1]);k='nileAccount.v1.session'+('.g6' if g==6 else '');session={'token':token,'expires':expires,'profile':backend.public(profile)}
  ctx.add_init_script(script=f"if(!sessionStorage.getItem({json.dumps(k)}))sessionStorage.setItem({json.dumps(k)},{json.dumps(json.dumps(session))});")
  q=ctx.new_page();errors=[];q.on('pageerror',lambda e:errors.append(str(e)));q.on('dialog',lambda d:d.accept())
  q.goto(CANONICAL+('/g6t1/' if g==6 else '/'),wait_until='domcontentloaded');wait_for(q,"NileAccount.isSignedIn()&&NileAccount.getState().state==='synced'",45000)
  q.evaluate("houseOpen('garden')");assert q.locator('canvas[aria-label="10 by 10 block garden"]').count()==1
  assert q.evaluate('clubBank.put')==old;assert not q.evaluate("clubBank.set('garden:10,10,0','grass')")
  ctx.set_offline(True);r=q.evaluate('NileAccount.expandBlockGarden(1)');assert not r['ok'] and q.evaluate('clubBank.coins')==25000;ctx.set_offline(False)
  wait_for(q,"NileAccount.getState().state==='synced'",45000)
  remaining=25000
  for tier,price in [(1,5000),(2,8000),(3,12000)]:
   q.evaluate("houseOpen('garden')");assert str(f'{price:,}') in q.locator('.hGardenExpand').inner_text()
   if tier==1 and g==5:
    # Actual same-profile second tab buys while first tab is zoomed in Garden.
    q.locator('#hGardenZoom').tap()
    q.evaluate("houseGarden.select('grass'); const el=document.getElementById('hGardenMount');el.scrollLeft=110;el.scrollTop=90")
    q2=ctx.new_page();q2.goto(CANONICAL+'/',wait_until='domcontentloaded');wait_for(q2,"NileAccount.isSignedIn()&&NileAccount.getState().state==='synced'",45000)
    assert q2.evaluate('NileAccount.expandBlockGarden(1)')['ok']
    wait_for(q,"clubBank.blockGardenLevel===1&&document.querySelector('canvas[aria-label=\"12 by 12 block garden\"]')",45000)
    assert q.evaluate('houseGarden.zoomed&&houseGarden.tool==="grass"')
    assert q.evaluate("document.getElementById('hGardenMount').scrollTop")>=80
    assert q.evaluate("document.getElementById('hGardenMount').scrollLeft")>=100
    assert '8,000' in q.locator('.hGardenExpand').inner_text()
    q2.close();q.locator('#hGardenZoom').tap()
    print('PASS clean second tab adopts tier, remounts canvas, preserves zoom/scroll/tool and updates quote',flush=True)
   elif tier==2:
    backend.lose_ack=True
    r=q.evaluate('NileAccount.expandBlockGarden(2)');assert not r['ok']
    wait_for(q,'clubBank.blockGardenLevel===2&&NileAccount.getState().state==="synced"',45000)
   else:
    q.locator('#hGardenExpand').tap()
    wait_for(q,f'clubBank.blockGardenLevel==={tier}',45000)
   remaining-=price;assert q.evaluate('clubBank.coins')==remaining
   assert q.evaluate('clubBank.put')==old
   q.evaluate("houseOpen('garden')")
   size=10+tier*2
   assert q.locator(f'canvas[aria-label="{size} by {size} block garden"]').count()==1
   assert q.evaluate(f'NileAccount.expandBlockGarden({tier})')['alreadyPurchased']
  assert len([r for r in backend.requests if r['sub']=='blockgarden-expand' and r['method']=='POST'])==3
  # Native zoom makes a tile 90 by 45 CSS pixels, and taps on the newly
  # purchased boundary work. Scroll to the coordinate without placing.
  q.locator('#hGardenZoom').tap()
  q.evaluate("houseGarden.select('grass'); const el=document.getElementById('hGardenMount');el.scrollLeft=(el.scrollWidth-el.clientWidth)/2;el.scrollTop=el.scrollHeight;")
  q.locator('.hGardenBox').scroll_into_view_if_needed()
  q.wait_for_timeout(100)
  point=q.evaluate('houseGarden.cellClientPoint(15,15)')
  q.touchscreen.tap(point['x'],point['y'])
  assert q.evaluate("clubBank.put['garden:15,15,0']")=='grass', (g,point,q.evaluate('clubBank.put'))
  assert not q.evaluate("clubBank.set('garden:16,16,0','grass')")
  q.evaluate('NileAccount.syncNow()');wait_for(q,"NileAccount.getState().state==='synced'",45000)
  saved=q.evaluate('clubBank.put');assert all(saved.get(k)==v for k,v in old.items())
  q.reload(wait_until='domcontentloaded');wait_for(q,"NileAccount.isSignedIn()&&NileAccount.getState().state==='synced'",45000);assert q.evaluate('clubBank.put')==saved and q.evaluate('clubBank.blockGardenLevel')==3 and q.evaluate('clubBank.coins')==0
  assert not errors,errors;print('PASS Grade',g,'exact three-tier purchase, offline/ACK retry, no duplicates, existing coordinates, native zoom and far tile, reload',flush=True);ctx.close()
 # Dirty tab cannot accept a newer purchased tier without explicit conflict resolution.
 backend=BlockMock();profile=backend.by_id['child-5'];token,expires=backend.make_token(profile);pid=profile['id']
 backend.saves[(5,pid)]={'revision':1,'data':{'version':1,'core':None,'all':{'house':{'coins':25000,'put':{},'own':{'grass':8}}}},'updatedAt':int(time.time()),'mutations':{}}
 ctx=b.new_context(viewport={'width':360,'height':640},has_touch=True,service_workers='block');route_app(ctx,backend,html[0],[],html[1])
 sess={'token':token,'expires':expires,'profile':backend.public(profile)}
 ctx.add_init_script(script=f"sessionStorage.setItem('nileAccount.v1.session',{json.dumps(json.dumps(sess))});")
 q=ctx.new_page();q.goto(CANONICAL+'/',wait_until='domcontentloaded');wait_for(q,"NileAccount.isSignedIn()&&NileAccount.getState().state==='synced'",45000)
 q.evaluate("houseOpen('garden')")
 # Reproduce overlapping shared write vs unsynced local placement in one turn:
 # capture original cache, mutate local board, publish competing accepted tier,
 # dispatch storage event before any debounce/normal network synchronization.
 q.evaluate("""() => {
  const k='nileAccount.v1.cache.g5.child-5',c=JSON.parse(localStorage.getItem(k));
  clubBank.set('garden:4,4,0','grass');
  c.writer='other-tab-realistic';c.seq++;c.revision++;c.highestServerRev=c.revision;c.writtenAt=Date.now()+2000;c.envelope.all.house.blockGardenLevel=1;c.envelope.all.house.coins=20000;
  const v=JSON.stringify(c);localStorage.setItem(k,v);window.dispatchEvent(new StorageEvent('storage',{key:k,newValue:v,storageArea:localStorage}));
 }""")
 assert q.evaluate("NileAccount.getState().state==='tab-conflict'&&clubBank.blockGardenLevel===0&&clubBank.put['garden:4,4,0']==='grass'")
 assert q.locator('canvas[aria-label="10 by 10 block garden"]').count()==1
 assert q.evaluate("Object.keys(localStorage).some(k=>k.startsWith('nileAccount.v1.tab.')&&JSON.parse(localStorage.getItem(k)).envelope.all.house.put['garden:4,4,0']==='grass')")
 assert q.evaluate("JSON.parse(localStorage.getItem('nileAccount.v1.cache.g5.child-5')).envelope.all.house.blockGardenLevel===1")
 assert not q.evaluate('NileAccount.expandBlockGarden(1)')['ok']
 print('PASS dirty incoming tier becomes conflict; local placement, old canvas and separate remote tier both preserved',flush=True);ctx.close()
 b.close()
