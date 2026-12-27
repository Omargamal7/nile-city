"""Canonical grade navigation, guest migration and explicit backup/account boundaries."""
import json, os, re
from pathlib import Path
from playwright.sync_api import sync_playwright
from accounttest import MockBackend,route_app,ui_auth,wait_for,CANONICAL,API_G5,API_G6
ROOT=Path(__file__).resolve().parents[2]
SITE=ROOT/'midterm'/'site'
def compact(path):
 # Retain full JS/HTML/CSS. Embedded bitmap payloads are irrelevant to the
 # account/navigation matrix and consume excessive CDP memory in CI.
 pixel='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+qX2cAAAAASUVORK5CYII='
 html=re.sub(r'data:image/[^;]+;base64,[A-Za-z0-9+/=]{1000,}',pixel,path.read_text())
 # Hosted lite pages still embed the recordings; CDP routing a complete audio
 # archive can time out. Audio playback is covered by the existing web/voice tests.
 return re.sub(r'"audio":"[A-Za-z0-9+/=]{1000,}"', '"audio":""', html).encode()
G5=compact(SITE/'index.html')
G6=compact(SITE/'g6t1'/'index.html')
G5L=compact(SITE/'Nile-City-Two-Lessons.html')
G6L=compact(SITE/'g6t1'/'Nile-City-Two-Lessons.html')
BASE=CANONICAL
GH='https://omargamal7.github.io/nile-city/'
legacy={'pilots':{'ma08':{'finished':'2026-12-01'}},'house':{'coins':71,'own':{'chicken':1}},'packs':{'g6t1':{'pilots':{'M601':{'finished':'2026-12-02'}}}},'sound':False}
legacy_text=json.dumps(legacy)
def check(x,msg):
 assert x,msg
 print('PASS',msg,flush=True)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or None,args=['--no-sandbox'])
 for w,h in [(360,640),(800,1280),(1024,716)]:
  if os.getenv('TEST_WIDTH') and w != int(os.getenv('TEST_WIDTH')): continue
  c=b.new_context(viewport={'width':w,'height':h},has_touch=True,service_workers='block',accept_downloads=True)
  backend=MockBackend();leaks=[];errs=[]
  route_app(c,backend,G5,leaks,G6)
  p=c.new_page();p.on('pageerror',lambda e:errs.append(str(e)))
  p.add_init_script("if(!localStorage.getItem('migration-fixture')){localStorage.setItem('migration-fixture','1');localStorage.setItem('nileClub.extra.0',"+json.dumps(legacy_text)+");localStorage.setItem('nileClub.v1.0',JSON.stringify({log:[],plays:[],shop:2}));}")
  p.goto(BASE+'/');p.wait_for_selector('.coursePick')
  check(p.locator('.coursePick').inner_text()=='Grade 5\nStudy Hub' and p.locator('.coursePick a').get_attribute('href')=='https://g5a.pages.dev/',f'{w}x{h} G5 grade-only Study Hub return')
  check(p.evaluate("clubBank.coins===0 && !!shelf().pilots.ma08 && !shelf().packs?.g6t1 && data().shop===0"),'G5 only identified curriculum; ambiguous economy/core not copied')
  check(p.evaluate("gradeGuestLegacyBackup(0)") is not None and p.evaluate("localStorage.getItem('nileClub.extra.0')")==legacy_text,'raw legacy data remains recoverable')
  p.evaluate("clubBank.answer({game:'kit',id:'g5-fresh',right:true,ms:3000})")
  saved5=p.evaluate("saveCode()")
  check(saved5.startswith('NC2-g5-0 ') and p.evaluate("clubBank.coins===100"),'G5 earns own coins and grade-tagged guest backup')
  p.evaluate("pilotNotes()")
  check(p.get_by_role('button',name='Download earlier guest data').count()==1,'earlier data export discoverable')
  with p.expect_download() as dl: p.get_by_role('button',name='Download earlier guest data').click()
  old=json.loads(Path(dl.value.path()).read_text())
  check(old['all']==legacy_text and old['core'] is not None,'downloaded legacy backup contains exact raw original')
  p.goto(BASE+'/g6t1/');p.wait_for_selector('.coursePick')
  check(p.locator('.coursePick').inner_text()=='Grade 6\nStudy Hub' and p.locator('.coursePick a').get_attribute('href')=='https://g6f.pages.dev/',f'{w}x{h} G6 grade-only Study Hub return')
  check(p.evaluate("clubBank.coins===0 && !!courseShelf().pilots.M601 && !shelf().pilots?.ma08"),'G6 only identified curriculum; no G5 coins or lessons')
  check(p.evaluate("v=>{try{readCode(v);return false}catch(e){return e.message.includes('another grade')}}",saved5),'guest restore refuses other grade')
  check(p.evaluate("()=>{try{readCode('NC2-0 {\"core\":null,\"all\":{}}');return false}catch(e){return e.message.includes('no grade identity')}}"),'guest restore rejects unscoped ambiguous old archive')
  p.evaluate("clubBank.answer({game:'cargo-kingdom',id:'g6-fresh',right:true,ms:3000})")
  saved6=p.evaluate("saveCode()")
  check(saved6.startswith('NC2-g6-0 ') and p.evaluate("clubBank.coins===100"),'G6 independent own coins and backup')
  p.reload();check(p.evaluate("clubBank.coins===100"),'G6 survives reload')
  p.goto(BASE+'/');check(p.evaluate("clubBank.coins===100 && !!shelf().pilots.ma08 && !shelf().packs?.g6t1"),'G5 restored exact independent guest balance')
  check(p.evaluate("localStorage.getItem('nileClub.extra.0')")==legacy_text,'no old storage mutation after both routes')
  p.locator('#naStatusBtn').click()
  check(p.locator('#naGrade5').count()==1 and p.locator('#naGrade6').count()==0,'G5 only matching account selector')
  p.screenshot(path='/tmp/grade-separated-login-g5-'+str(w)+'.png');p.locator('#nileAcctDialog .na-close').click()
  # A Grade6 legacy bearer in the old shared G5 slot must never activate as G5.
  old=backend.profiles[(6,'synth-g6')];tok,exp=backend.make_token(old)
  p.evaluate("v=>sessionStorage.setItem('nileAccount.v1.session',JSON.stringify(v))",{'token':tok,'expires':exp,'profile':backend.public(old)})
  p.reload();check(p.evaluate("!NileAccount.isSignedIn() && !!sessionStorage.getItem('nileAccount.v1.session.g6') && !sessionStorage.getItem('nileAccount.v1.session')"),'G5 preserves but never activates old G6 bearer')
  check(not backend.requests,'G5 never sends cross-grade legacy token')
  p.goto(BASE+'/g6t1/');wait_for(p,"NileAccount.isSignedIn() && NileAccount.getProfile()?.grade===6")
  check(all(r['url'].startswith(API_G6) for r in backend.requests),'G6 resumes only the matching backend')
  check(p.evaluate("v=>{try{NileAccount.parseImportCode(v);return false}catch(e){return e.message.includes('another grade')}}",saved5),'named G6 rejects G5 guest restore')
  check(p.evaluate("v=>{try{NileAccount.parseImportCode(v);return true}catch(e){return false}}",saved6),'named G6 accepts same-grade guest restore preview')
  check(p.evaluate("()=>{try{NileAccount.parseImportCode('NC3-g5-child-5 {\"version\":1,\"profile\":{\"id\":\"child-5\",\"grade\":5},\"core\":null,\"all\":{}}');return false}catch(e){return e.message.includes('another account')}}"),'named G6 rejects G5 NC3 account backup')
  p.evaluate("NileAccount.signOut()");wait_for(p,"!NileAccount.isSignedIn()")
  p.locator('#naStatusBtn').click();check(p.locator('#naGrade6').count()==1 and p.locator('#naGrade5').count()==0,'G6 only matching account selector');p.screenshot(path='/tmp/grade-separated-login-g6-'+str(w)+'.png');p.locator('#nileAcctDialog .na-close').click()
  p.goto(BASE+'/');ui_auth(p,'login',5,'synth-g5','pass-g5-test');wait_for(p,"NileAccount.isSignedIn() && NileAccount.getProfile()?.grade===5")
  check(p.evaluate("v=>{try{NileAccount.parseImportCode(v);return false}catch(e){return e.message.includes('another grade')}}",saved6),'named G5 rejects G6 guest restore')
  check(not errs and not leaks,(errs,leaks));p.screenshot(path='/tmp/grade-separated-g5-'+str(w)+'.png')
  c.close()
 # Noncanonical fallback explicitly retains route selection and old storage.
 c=b.new_context(viewport={'width':800,'height':1280},has_touch=True,service_workers='block');backend=MockBackend();leaks=[]
 route_app(c,backend,G5,leaks,G6)
 p=c.new_page();p.goto(GH);check(p.locator('.coursePick a').count()==1 and 'Grade 6' in p.locator('.coursePick').inner_text(),'GitHub fallback retains cross-grade navigation')
 p.evaluate("clubBank.answer({game:'kit',id:'fallback-q',right:true,ms:3000})")
 check(p.evaluate("!!localStorage.getItem('nileClub.extra.0') && !localStorage.getItem('nileClub.extra.g5.0') && saveCode().startsWith('NC2-0 ') && !NileAccount.getState().authAllowed"),'GitHub fallback keeps existing legacy key/backup/local guest mode')
 c.close()
 # Hosted lite route also scopes canonical storage, old download files unchanged.
 for grade,html in [(5,G5L),(6,G6L)]:
  c=b.new_context(viewport={'width':360,'height':640},has_touch=True,service_workers='block')
  c.route('**/*',lambda r:r.fulfill(status=200,content_type='text/html',body=html) if r.request.is_navigation_request() else r.abort())
  p=c.new_page();p.goto(BASE+('/' if grade==5 else '/g6t1/')+'Nile-City-Two-Lessons.html', wait_until='domcontentloaded')
  check(p.evaluate("gradeGuestHost&&gradeGuestGrade==="+str(grade)+"&&localStorage.getItem('nilePilot.g"+str(grade)+".0')!==null&&saveCode().startsWith('NC2-g"+str(grade)+"-0 ')"),'hosted lite G'+str(grade)+' scopes guest storage')
  c.close()
 b.close()
print('Grade isolation matrix complete')
