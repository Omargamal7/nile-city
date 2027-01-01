# The whole page (midterm/build/index.html): Film Studio, Nile Diner and Rescue Egypt report answers and pay coins, a framed game opens and saves
# through door.js, a round from a lesson leads to its school question, and one backup brings everything back in an empty browser.
#   python midterm/qa/coretest.py [pictures-folder]     needs the full build and a server on port 3000 for midterm/build
import os,sys,json
from pathlib import Path
from playwright.sync_api import sync_playwright
def until(q,test):
 # The page allows no eval, so ask again and again instead of page.wait_for_function.
 for _ in range(100):
  if q.evaluate(test):return
  q.wait_for_timeout(100)
 raise SystemExit('waited too long: '+test)
pics=Path(sys.argv[1]) if len(sys.argv)>1 else None
if pics:pics.mkdir(parents=True,exist_ok=True)
URL=os.getenv('NILE_URL','http://127.0.0.1:3000/')+'index.html'
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or None,args=['--no-sandbox','--disable-features=IsolateSandboxedIframes'])
 def fresh(w=390,h=664):
  p=b.new_context(viewport={'width':w,'height':h},has_touch=True).new_page();p.set_default_timeout(8000)
  p.on('pageerror',lambda e:print('ERROR',e));p.on('console',lambda m:m.type=='error' and print('CONSOLE',m.text[:200]));p.goto(URL,timeout=60000);return p
 p=fresh();ev=p.evaluate;shot=lambda n:pics and p.screenshot(path=str(pics/(n+'.png')))
 coins=lambda:ev('clubBank.coins')
 # Film Studio: a wrong pick, then the right one; the second scene right at once
 ev('start(0)');p.wait_for_timeout(1300);ev("[...document.querySelectorAll('#takes button')].find(b=>b.getAttribute('onclick').startsWith('take(2')).click()");p.wait_for_timeout(500);shot('film-wrong')
 assert p.locator('.asks').count()==1
 ev("[...document.querySelectorAll('#takes button')].find(b=>b.getAttribute('onclick').startsWith('take(0')).click()");p.wait_for_timeout(900);shot('film-right');assert coins()==0,coins()
 p.click('#next');p.wait_for_timeout(1300);ev("[...document.querySelectorAll('#takes button')].find(b=>b.getAttribute('onclick').startsWith('take(0')).click()");assert coins()==100,coins()
 # Rescue Egypt: a miss, then the crossing
 ev('start(2)');p.wait_for_timeout(1300);ev("local.n=local.target[0]===28?27:28;local.e=local.target[1]===30?29:30;updateMap()");p.click('#fly');p.wait_for_timeout(900);shot('pilot-miss')
 ev("local.n=local.target[0];local.e=local.target[1];updateMap()");p.click('#fly');p.wait_for_timeout(2000);shot('pilot-hit');assert p.locator('.crate').count()==1 and coins()==100
 # Nile Diner: a whole order without a mistake
 ev('start(1)');p.wait_for_timeout(1300);meal=ev("Array.from({length:64},(_,j)=>[0,1,2,3,4,5].filter(k=>j&(1<<k))).filter(a=>!orderCheck(id,a))[0]")
 for k in meal:p.click(f'[data-dish="{k}"]');p.wait_for_timeout(120)
 shot('cafe-fly');p.wait_for_timeout(500);p.click('#ring');p.click(f"[data-amount=\"{ev('local.bill')}\"]");p.click(f"[data-amount=\"{ev('local.o[1]-local.bill')}\"]");p.wait_for_timeout(500);shot('cafe-served');assert coins()==200,coins()
 # From a lesson
 ev("()=>{window.gone=0;clubCore({game:'pilot',back:()=>gone='back'},()=>gone='school')}");shot('pilot-lesson');assert ev('seq.length')==5
 for _ in range(5):
  ev("local.n=local.target[0];local.e=local.target[1];updateMap()");p.click('#fly');p.wait_for_selector('#next');p.click('#next')
 p.click('#coreSchool');assert ev('gone')=='school' and ev('corePart')is None
 ev("clubCore({game:'film',back:()=>gone='back'},()=>0)");p.click('.scene .intop .link');assert ev('gone')=='back'
 # A framed game: from its story screen, with its own record
 beforeKit=coins();ev("houseGo('kit')");p.wait_for_timeout(700);f=[x for x in p.frames if x!=p.main_frame][-1];f.click('.sport');f.click('.next');f.wait_for_timeout(1300);f.evaluate("club.probe.right[0].click()");p.wait_for_timeout(300);shot('kit')
 assert coins()==beforeKit+100 and ev("Object.keys(shelf().tryouts.runs.kit.items).length")==1,coins()
 p.click('.matchbar .link');assert p.locator('.clubGrid').count()==1
 # The clubhouse: from the home page, a chicken into the garden, a mission's Play button into its game, the strip and the toast there
 ev('home()');p.click('.pHouse');shot('house');assert ev("clubBank.left('chicken')")==1 and ev("clubBank.set('garden:4,4','chicken')")
 p.click('.hNav .hTab:nth-child(3)');p.wait_for_timeout(400);shot('garden');p.click('.hNav .hTab:nth-child(2)');shot('missions');n=p.locator('.hMCard').count();assert 3<n<20,n
 ev("houseSetMFilter('kit')");p.locator('.hMCard button',has_text='Play').first.click();p.wait_for_timeout(700);assert p.locator('.matchbar .houseStrip').count()==1;shot('strip')
 assert ev("(()=>{const r=document.querySelector('.matchbar').getBoundingClientRect(),s=document.querySelector('.houseStrip').getBoundingClientRect();return r.height<=64&&s.right<=innerWidth&&s.left>=0})()"),'strip'
 # Coins that arrive in a game opened from Missions must not bring the Missions screen back, in a framed game and in one of the page itself.
 ev("clubBank.answer({game:'kit',id:'zz',right:true,ms:5000})");assert p.locator('.matchbar').is_visible() and p.locator('iframe').count()==1 and not p.locator('.house').is_visible()
 ev("houseOpen('missions')");ev("houseGo('cafe')");ev("clubBank.answer({game:'cafe',id:'zz',right:true,ms:5000})");assert p.locator('.scene .intop').count()==1 and p.locator('.house').count()==0
 # The end of a game in the page leads back to the 15 games
 ev('ending(true)');p.click('text=Switch game');assert p.locator('.clubports').count()==1
 # A guess in under 1.2 seconds pays nothing and does not count for a row
 row=ev('clubBank.answer({game:"kit",id:"y1",right:true,ms:5000}),shelf().house.day.run');coins0=coins();assert ev('clubBank.answer({game:"kit",id:"y2",right:true,ms:300}),shelf().house.day.run')==row and coins()==coins0
 ev('home()')
 # Notes have the backup in Learn Mode and in Exam Mode
 ev('notebook()');assert p.locator('#modal,dialog[open]').locator('text=Back up everything').count()==1;ev('modal.close()');ev('examHome()');ev('notebook()');assert p.locator('dialog[open]').locator('text=Back up everything').count()==1;ev('modal.close()');ev('home()')
 # Subject browser: School sheet must open the original first page, not a malformed inline handler.
 p.get_by_role('button',name='Exam Mode',exact=True).click()
 for subject,code in [('Arabic','ar'),('Social Studies','ss')]:
  p.locator('.port').filter(has_text=subject).click()
  p.get_by_role('button',name='School sheet',exact=True).click()
  assert p.locator('dialog[open] img').count()==1,(subject,'school sheet did not open')
  until(p,"document.querySelector('dialog[open] img')?.complete && document.querySelector('dialog[open] img').naturalWidth>0")
  assert ev("document.querySelector('dialog[open] img').src===revSheets['"+code+"1']"),subject
  ev('modal.close()')
  p.locator('.pageTile').first.click()
  p.get_by_role('button',name='Sheet',exact=False).first.click()
  assert p.locator('dialog[open] img').count()==1,(subject,'existing page sheet did not open')
  until(p,"document.querySelector('dialog[open] img')?.complete && document.querySelector('dialog[open] img').naturalWidth>0")
  assert ev("document.querySelector('dialog[open] img').src===revSheets[rid]"),subject
  ev('modal.close()');p.locator('.learnnav button').first.click();p.get_by_role('button',name='Exam Mode',exact=True).click()
 p.get_by_role('button',name='Learn Mode',exact=True).click()
 print('school sheets: Arabic and Social Studies subject and per-page routes ok')
 # Full game: the catalog contains the actual locker bench, and its saved placement travels in NC2.
 ev("""() => { for(let i=0;clubBank.coins<500 && i<20;i++) clubBank.answer({game:'kit',id:'bench-test-'+i,right:true,ms:2000}) }""")
 assert coins()>=500,'bench test earnings'
 ev('shelf().house.coins+=4500;saveClub()')
 beforeBench=coins();ev('home()');p.click('.pHouse')
 p.get_by_role('button',name='Shop',exact=True).click()
 p.get_by_role('button',name='Rooms',exact=True).click()
 bench=p.locator('.hTile').filter(has_text='Locker bench')
 bench.get_by_role('button',name='Get · 5000',exact=True).click()
 assert coins()==beforeBench-5000 and ev("clubBank.own['locker-bench']")==1
 p.get_by_role('button',name='House',exact=True).click()
 p.locator('.hRoomRow .hRoomBtn').filter(has_text='Pitch').click()
 p.get_by_role('button',name='Bench, empty',exact=True).click()
 p.locator('.hPicker').get_by_role('button',name='Locker bench',exact=True).click()
 assert p.get_by_role('button',name='Bench: Locker bench',exact=True).locator('svg').is_visible()
 assert ev("clubBank.put['pitch:6']")=='locker-bench'
 ev('home()')
 print('Full game: locker bench purchase and placement ok')
 # One backup for everything
 ev('notebook()');ev('transfer(false)');text=p.input_value('#backup');shot('backup');assert text.splitlines()[-1].startswith('NC2-0 ')
 with p.expect_download() as d:p.click('#commit')
 assert Path(d.value.path()).read_text()==text
 old='NC1-0 '+json.dumps(ev('data()'));Path('/tmp/nile-backup.txt').write_text(text)
 same="()=>JSON.stringify([data(),shelf()])";expected=ev(same);p.context.close()
 q=fresh(1024,768);q.evaluate('transfer(true)');q.fill('#backup',text[:-9]);q.click('#commit');assert 'Nothing was changed' in q.inner_text('#cpmsg'),q.inner_text('#cpmsg')
 q.set_input_files('#backupFile','/tmp/nile-backup.txt');until(q,"document.querySelector('#commit').textContent.startsWith('Yes')");print(q.inner_text('#cpmsg'))
 good=json.loads(text.splitlines()[-1][6:])
 def broken(path,v):
  x=json.loads(json.dumps(good));y=x
  for k in path[:-1]:y=y.setdefault(k,{})
  y[path[-1]]=v;return 'NC2-0 '+json.dumps(x)
 before=q.evaluate('JSON.stringify([data(),shelf(),{...localStorage}])')
 for path,v in [(['all','house'],'text'),(['all','house','coins'],'9'),(['all','house','own'],[1]),(['all','house','m'],{'a':3}),(['all','house','m','mwr-seasons-6'],{}),(['all','house','m','any-row-2','n'],'bad'),(['all','house','day','q','x'],[]),(['all','mid'],7),(['all','mid','marks'],'x'),(['all','pilots'],{'a':1}),(['all','pilots','pair'],{'at':'nowhere','run':5}),(['core','log'],'x'),(['all','kit'],'x')]:
  q.evaluate('transfer(true)');q.fill('#backup',broken(path,v));q.click('#commit')
  if q.inner_text('#commit').startswith('Yes'):q.click('#commit')
  assert 'Nothing was changed' in q.inner_text('#cpmsg'),(path,q.inner_text('#cpmsg'));assert q.evaluate('JSON.stringify([data(),shelf(),{...localStorage}])')==before,path
 # A current-day record must contain each field the next answer relies on.
 for field in ('q','games','coins','run'):
  value=json.loads(json.dumps(good));del value['all']['house']['day'][field]
  q.evaluate('transfer(true)');q.fill('#backup','NC2-0 '+json.dumps(value));q.click('#commit')
  assert 'Nothing was changed' in q.inner_text('#cpmsg') and q.evaluate('JSON.stringify([data(),shelf(),{...localStorage}])')==before,field
 # Quota/storage failure on the second key must not leave half of a restored profile.
 for absent in (False,True):
  q.evaluate("""absent=>{save();saveClub();if(absent)localStorage.removeItem(key(player))}""",absent)
  before=q.evaluate('JSON.stringify([data(),shelf(),{...localStorage}])')
  q.evaluate('transfer(true)');q.fill('#backup','NC2-0 '+json.dumps(good));q.click('#commit')
  q.evaluate("""()=>{window.originalSetItem=Storage.prototype.setItem;
   Storage.prototype.setItem=function(k,v){if(k==='nileClub.extra.'+player)throw new DOMException('Test quota error','QuotaExceededError');return originalSetItem.call(this,k,v)}}""")
  try:q.click('#commit')
  finally:q.evaluate('()=>{Storage.prototype.setItem=window.originalSetItem}')
  assert 'Nothing was changed' in q.inner_text('#cpmsg'),q.inner_text('#cpmsg')
  assert q.evaluate('JSON.stringify([data(),shelf(),{...localStorage}])')==before
 q.evaluate('transfer(true)');q.set_input_files('#backupFile','/tmp/nile-backup.txt');until(q,"document.querySelector('#commit').textContent.startsWith('Yes')");q.click('#commit')
 assert q.evaluate(same)==expected;q.reload(timeout=60000);assert q.evaluate(same)==expected
 assert q.evaluate("clubBank.put['pitch:6']")== 'locker-bench' and q.evaluate("clubBank.own['locker-bench']")==1
 print('Full game backup: locker bench restored and persisted')
 q.evaluate('transfer(true)');q.fill('#backup',old);q.click('#commit');q.click('#commit');assert q.evaluate('clubBank.coins')==json.loads(text.splitlines()[-1][6:])['all']['house']['coins']
 q.context.close()
 # Standalone Learn Mode shares the backup format, but uses its own persistence key.
 lite=b.new_context(viewport={'width':360,'height':640},has_touch=True).new_page();lite.goto(URL.replace('index.html','Nile-City-Two-Lessons.html'),timeout=60000)
 lite.evaluate('saveClub()');lite_before=lite.evaluate('JSON.stringify([shelf(),{...localStorage}])')
 lite_good=json.loads(lite.evaluate('saveCode()').split(' ',1)[1])
 for field in ('q','games','coins','run'):
  value=json.loads(json.dumps(lite_good));del value['all']['house']['day'][field]
  lite.evaluate('transfer(true)');lite.fill('#backup','NC2-0 '+json.dumps(value));lite.click('#commit')
  assert 'Nothing was changed' in lite.inner_text('#cpmsg') and lite.evaluate('JSON.stringify([shelf(),{...localStorage}])')==lite_before,field
 value=json.loads(json.dumps(lite_good));value['all']['house']['m']['mwr-seasons-6']={}
 lite.evaluate('transfer(true)');lite.fill('#backup','NC2-0 '+json.dumps(value));lite.click('#commit')
 assert 'Nothing was changed' in lite.inner_text('#cpmsg') and lite.evaluate('JSON.stringify([shelf(),{...localStorage}])')==lite_before
 print('core games, framed game, lesson round and full/lite backup: ok')
 b.close()
