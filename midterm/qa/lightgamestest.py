"""Native touch test for the shared, offline Light Games route on both grade artifacts."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright
SOLUTIONS=[
 [(0,3),(0,4),(1,3),(1,4),(0,1),(2,1),(2,4),(2,1),(2,3)],
 [(0,4),(0,5),(1,4),(0,1),(2,0),(2,4),(1,2),(1,5),(0,1),(3,5),(3,1),(2,3)],
 [(0,5),(1,6),(3,5),(0,3),(2,0),(2,5),(0,2),(0,1),(4,6),(1,4),(1,6),(4,1),(2,4),(2,5)],
 [(0,6),(0,7),(1,0),(1,6),(5,6),(4,5),(4,6),(4,7),(2,4),(2,7),(2,1),(3,2),(3,1),(0,3),(0,7),(5,2),(4,5)]
]
def tap(p,a,attrs=''):
 p.locator(f'.lg-root [data-action="{a}"]{attrs}').tap()
def dims(p):
 v=p.evaluate("""()=>({over:document.documentElement.scrollWidth-innerWidth,small:[...document.querySelectorAll('.lg-root button')].filter(b=>{const r=b.getBoundingClientRect();return r.width<43.5||r.height<43.5}).map(b=>[b.textContent,b.getBoundingClientRect().width,b.getBoundingClientRect().height])})""")
 assert v['over']<=1 and not v['small'],v
with sync_playwright() as pw:
 for g,(w,h,motion) in [(5,(360,640,'reduce')),(6,(962,601,'no-preference'))]:
  browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or None,args=['--no-sandbox','--single-process','--no-zygote','--disable-dev-shm-usage'])
  ctx=browser.new_context(viewport={'width':w,'height':h},has_touch=True,reduced_motion=motion,service_workers='block')
  page=ctx.new_page();errors=[];outside=[];page.on('pageerror',lambda e:errors.append(str(e)))
  if not os.getenv('NILE_LIGHT_TEST_G'+str(g)):
   artifact=Path(__file__).resolve().parents[1]/'site'/('index.html' if g==5 else 'g6t1/index.html')
  else:artifact=Path(os.environ['NILE_LIGHT_TEST_G'+str(g)])
  url='https://nile.example/'+('' if g==5 else 'g6t1/')+'index.html'
  html=artifact.read_bytes()
  def route(r):
   if r.request.url==url:r.fulfill(body=html,content_type='text/html')
   else:outside.append(r.request.url);r.abort()
  page.route('**/*',route);page.goto(url,wait_until='domcontentloaded')
  # Real playable artifact; offline after load, no mock game internals.
  ctx.set_offline(True)
  before=page.evaluate('clubBank.homeHost().snapshot()')
  balance=page.evaluate('clubBank.coins')
  page.locator('.pHouse').tap();page.get_by_role('button',name='Light Games',exact=False).tap()
  dims(page);tap(page,'water')
  for level,sol in enumerate(SOLUTIONS):
   dims(page)
   if level==0:
    # Wrong target does not move the water; selecting an empty tube gives guidance.
    initial=page.locator('.lg-bottle').evaluate_all("(bs)=>bs.map(b=>b.getAttribute('aria-label'))")
    tap(page,'tube','[data-i="0"]');tap(page,'tube','[data-i="2"]')
    assert 'does not fit' in page.locator('.lg-status').inner_text()
    assert page.locator('.lg-bottle').evaluate_all("(bs)=>bs.map(b=>b.getAttribute('aria-label'))")==initial
    tap(page,'restart')
   for ix,(i,j) in enumerate(sol):
    tap(page,'tube',f'[data-i="{i}"]');tap(page,'tube',f'[data-i="{j}"]')
    if motion=='no-preference':
     if level==0 and ix==0:assert page.locator('.lg-stream').count()==1
     page.wait_for_timeout(485)
    if level==0 and ix==0:
     tap(page,'undo');tap(page,'tube',f'[data-i="{i}"]');tap(page,'tube',f'[data-i="{j}"]')
     if motion=='no-preference':page.wait_for_timeout(485)
   assert 'Every color has a home' in page.locator('.lg-status').inner_text(),(g,level,page.locator('.lg-status').inner_text())
   if level<3:tap(page,'next')
  tap(page,'back');assert '4 / 4 puzzles cleared' in page.locator('.lg-card[data-action="water"]').inner_text();tap(page,'block')
  for level in range(4):
   dims(page)
   rows=page.evaluate(f'NileLightGames._core.blockRows()[{level}]')
   pieces=page.evaluate(f'NileLightGames._core.pieces({level})')
   for piece in pieces:
    pid=piece['id'];cell=[(x,y) for y,row in enumerate(rows) for x,v in enumerate(row) if v==pid]
    x=min(c[0] for c in cell);y=min(c[1] for c in cell)
    tap(page,'piece',f'[data-id="{pid}"]')
    # Rotate to known valid orientation, then use the real highlighted anchor.
    for _ in range((-piece['initial'])%4):tap(page,'rotate')
    if level==0 and pid=='A':
     tap(page,'cell',f'[data-x="{len(rows)-1}"][data-y="{len(rows)-1}"]')
     assert 'Not enough room' in page.locator('.lg-status').inner_text()
    anchor=page.locator(f'.lg-cell[data-x="{x}"][data-y="{y}"]')
    assert 'lg-valid' in anchor.get_attribute('class')
    anchor.tap()
    if level==0 and pid=='A':
     tap(page,'undo');assert '0 /' in page.locator('.lg-meter').inner_text()
     page.locator(f'.lg-cell[data-x="{x}"][data-y="{y}"]').tap()
   assert 'Every square is filled' in page.locator('.lg-status').inner_text(),(g,level)
   if level<3:tap(page,'next')
  # Leaving the game and returning retains the current session only.
  tap(page,'back');assert '4 / 4 puzzles cleared' in page.locator('.lg-card[data-action="block"]').inner_text()
  tap(page,'back')
  for name in ['Pitch','Museum','Diner','Clinic']:
   page.get_by_role('button',name=name,exact=False).last.tap()
   assert page.locator('.hRoomRow').count()==0
   page.evaluate("houseOpen('home')")
  page.get_by_role('button',name='Light Games',exact=False).tap()
  assert page.locator('.lg-card').count()==3
  assert {card.get_attribute('data-action') for card in page.locator('.lg-card').all()}=={'water','block','zoo'}
  assert page.evaluate('clubBank.homeHost().snapshot()')==before
  assert page.evaluate('clubBank.coins')==balance and not errors,errors
  print('PASS',g,(w,h),'offline,',motion,'all 8 exact native-touch solutions, invalid placement, undo, exit, legacy rooms, no balance/save writes',flush=True)
  browser.close()
