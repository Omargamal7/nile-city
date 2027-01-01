"""Synthetic canonical-origin tests for server-authoritative My Home garden purchases.
No live API/real profile calls. Run after web build or provide NILE_HOME_G5_HTML/G6_HTML.
"""
from pathlib import Path
import os, json, re, time
from urllib.parse import urlparse,parse_qs
from playwright.sync_api import sync_playwright
from accounttest import MockBackend, route_app, wait_for, CANONICAL, API_G5, API_G6
BUILD_SITE=Path(__file__).resolve().parents[1]/'site'
class HouseMockBackend(MockBackend):
    def handle(self,route):
        req=route.request
        area=req.url.split('/')[-1].split('-')[0]
        if area not in ('rear','left') or req.method!='POST':return super().handle(route)
        price=150000 if area=='rear' else 75000; key='home'+area.title()+'Expansion'
        grade=5 if req.url.startswith(API_G5) else 6
        headers={k.lower():v for k,v in req.headers.items()};body=json.loads(req.post_data or '{}');p=self.auth(headers,grade)
        self.requests.append({'method':req.method,'url':req.url,'grade':grade,'sub':area+'-expand','headers':headers,'body':body})
        def reply(data,status=200):
            route.fulfill(status=status,headers={'Access-Control-Allow-Origin':CANONICAL,'Access-Control-Allow-Headers':'Authorization, Content-Type, Accept','Access-Control-Allow-Methods':'GET, POST, OPTIONS','Content-Type':'application/json'},body=json.dumps(data))
        if not p:return reply({'error':'Sign in expired'},401)
        if set(body or {})!={'profile','baseRevision','mutationId','expectedPrice'} or body['profile']!=p['id'] or body['expectedPrice']!=price:return reply({'error':'Profile mismatch'},400)
        rec=self.saves.get((grade,p['id']))
        if not rec:return reply({'error':'Sync required','code':area.upper()+'_SYNC_REQUIRED'},409)
        prev=rec.get(area+'Revision')
        if body['baseRevision']!=rec['revision'] and body['mutationId']!=rec.get(area+'Id'):return reply({'error':'Conflict','revision':rec['revision'],'updatedAt':rec['updatedAt']},409)
        if prev:return reply({'ok':True,'revision':rec['revision'],'data':rec['data'],'updatedAt':rec['updatedAt'],area+'Expanded':True,'charged':0,'alreadyPurchased':True,'purchaseRevision':prev})
        h=rec['data']['all']['house']
        if h['coins']<price:return reply({'error':'Insufficient','code':area.upper()+'_INSUFFICIENT_FUNDS'},409)
        h['coins']-=price;h[key]=True;rec['revision']+=1;rec[area+'Revision']=rec['revision'];rec[area+'Id']=body['mutationId'];rec['updatedAt']=int(time.time())
        if getattr(self,'lose_house_ack',False): self.lose_house_ack=False;return route.abort('connectionreset')
        return reply({'ok':True,'revision':rec['revision'],'data':rec['data'],'updatedAt':rec['updatedAt'],area+'Expanded':True,'charged':price,'alreadyPurchased':False,'purchaseRevision':rec['revision']})
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or None,args=['--no-sandbox','--enable-unsafe-swiftshader','--use-angle=swiftshader','--disable-dev-shm-usage'])
 for grade,lost,area in [(5,False,'rear'),(6,False,'left'),(5,True,'left'),(6,True,'rear')]:
  price=150000 if area=='rear' else 75000
  backend=HouseMockBackend();leaks=[];profile=backend.by_id[f'child-{grade}'];token,exp=backend.make_token(profile);pid=profile['id'];key=(grade,pid)
  backend.saves[key]={'revision':1,'data':{'version':1,'core':None,'all':{'house':{'coins':price}}},'updatedAt':int(time.time()),'mutations':{}}
  html=[re.sub(r'data:image/[^;]+;base64,[A-Za-z0-9+/=]{1000,}', 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+qX2cAAAAASUVORK5CYII=',(Path(os.environ[f'NILE_HOME_G{g}_HTML']) if f'NILE_HOME_G{g}_HTML' in os.environ else BUILD_SITE/('index.html' if g==5 else 'g6t1/index.html')).read_text()).encode() for g in (5,6)]
  ctx=b.new_context(viewport={'width':360 if grade==5 else 962,'height':640 if grade==5 else 601},has_touch=True,service_workers='block')
  route_app(ctx,backend,html[0],leaks,html[1]);session={'token':token,'expires':exp,'profile':backend.public(profile)};k='nileAccount.v1.session'+('.g6' if grade==6 else '')
  ctx.add_init_script(script=f"if(!sessionStorage.getItem({json.dumps(k)}))sessionStorage.setItem({json.dumps(k)},{json.dumps(json.dumps(session))});")
  q=ctx.new_page();errors=[];q.on('pageerror',lambda e:errors.append(str(e)));q.goto(CANONICAL+('/g6t1/' if grade==6 else '/'),wait_until='domcontentloaded');wait_for(q,"NileAccount.isSignedIn()&&NileAccount.getState().state==='synced'",45000)
  assert q.evaluate('clubBank.coins')==price;assert q.evaluate(f'clubBank.homeHost().expandHouse({json.dumps(area)})') is False
  q.evaluate('NileAccount.syncNow()');wait_for(q,"NileAccount.getState().state==='synced'",45000)
  ctx.set_offline(True);r=q.evaluate(f'NileAccount.expandHouse({json.dumps(area)})');assert not r['ok'] and q.evaluate('clubBank.coins')==price;ctx.set_offline(False)
  wait_for(q,"NileAccount.getState().state==='synced'",45000)
  backend.lose_house_ack=lost
  r=q.evaluate(f'NileAccount.expandHouse({json.dumps(area)})');print(grade,'purchase',r,q.evaluate('NileAccount.getState()'),flush=True);
  if lost:
   assert not r['ok'];wait_for(q,f"clubBank.homeHost().expansionOffer({json.dumps(area)}).unlocked&&NileAccount.getState().state==='synced'",45000)
  else:assert r['ok']
  assert q.evaluate('clubBank.coins')==0;assert q.evaluate(f'clubBank.homeHost().expansionOffer({json.dumps(area)}).unlocked');assert backend.saves[key]['data']['all']['house']['coins']==0
  r=q.evaluate(f'NileAccount.expandHouse({json.dumps(area)})');assert r['ok'] and r['alreadyPurchased'];assert q.evaluate('clubBank.coins')==0
  n=len([r for r in backend.requests if r['sub']==area+'-expand' and r['method']=='POST']);assert n==1,n
  q.reload(wait_until='domcontentloaded');wait_for(q,"NileAccount.isSignedIn()&&NileAccount.getState().state==='synced'",45000);assert q.evaluate(f'clubBank.homeHost().expansionOffer({json.dumps(area)}).unlocked');assert q.evaluate('clubBank.coins')==0
  assert not errors,errors;print('PASS',grade,'lostACK',lost,'offline no debit, named server-only, exact balance, one request, repeated no debit, reload',flush=True);ctx.close()
  # A fresh browser context has no local account cache or token from the first device.
  ctx2=b.new_context(service_workers='block');route_app(ctx2,backend,html[0],leaks,html[1]);tok2,exp2=backend.make_token(profile);sess2={'token':tok2,'expires':exp2,'profile':backend.public(profile)};ctx2.add_init_script(script=f"sessionStorage.setItem({json.dumps(k)},{json.dumps(json.dumps(sess2))})");q2=ctx2.new_page();q2.goto(CANONICAL+('/g6t1/' if grade==6 else '/'),wait_until='domcontentloaded');wait_for(q2,"NileAccount.isSignedIn()&&NileAccount.getState().state==='synced'",45000);assert q2.evaluate(f'clubBank.homeHost().expansionOffer({json.dumps(area)}).unlocked') and q2.evaluate('clubBank.coins')==0;assert q2.evaluate(f'NileAccount.expandHouse({json.dumps(area)})')['alreadyPurchased'];ctx2.close();print('PASS SECOND DEVICE',grade,flush=True)
 b.close()
