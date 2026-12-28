"""Native, offline tests for Essay Architect; source QA plus linked and standalone routes."""
from pathlib import Path
from hashlib import sha256
import copy
src=Path(__file__).with_name('grammarrepairtest.py').read_text().split('counts=0\nwith sync_playwright()')[0]
exec(compile(src,'grammarrepairtest.py','exec'))
R=Path(__file__).resolve().parents[1]
base=R/'packs/g6t1'
bank=json.loads((base/'games/english-workshop.json').read_text())
if os.getenv('ESSAY_BASE_BANK'):
 original=json.loads(Path(os.environ['ESSAY_BASE_BANK']).read_text())
 restored=copy.deepcopy(bank)
 for q in restored['items']:q['visual'].pop('essayBuild',None)
 assert restored==original,'Canonical content changed'
items={q['id']:q for q in bank['items']}
essay_ids=[q['id'] for q in bank['items'] if q['visual'].get('essayBuild')]
assert len(essay_ids)==8 and all(items[id]['paper']==1 for id in essay_ids)
links=[json.loads(next((base/'lessons').glob(f'E{x}*/lesson.json')).read_text())['games'][0]['items'] for x in (613,614,615)]
assert all(any(id in essay_ids for id in group) for group in links)
def tap_probe(fr,right=True):
 handle=fr.evaluate_handle('club.probe.right[0]' if right else 'club.probe.wrong[0]')
 e=handle.as_element();assert e;e.tap(timeout=6000);e.dispose()
def play(fr,page,ids,classic=False,all_wrong=False):
 for n,id in enumerate(ids):
  fr.wait_for_function('(id)=>club.probe.id===id',arg=id)
  q=items[id];m=q['visual'].get('essayBuild')
  assert fr.locator('#scene').get_attribute('data-mode')=='essay' if m and not classic else fr.locator('#scene').get_attribute('data-mode')!='essay'
  layout(fr,(id,'initial'))
  if m and not classic:
   # Canonical prompt and options shown unchanged.
   assert fr.locator('#prompt').inner_text()==q.get('promptEn',q['prompt'])
   assert fr.locator('#choices button').all_inner_texts()==q['options']
   card_wrong=all_wrong or n%3==1
   place_wrong=all_wrong or n%3==2
   tap_probe(fr,not card_wrong);assert not fr.evaluate('club.probe.said');assert page.evaluate('log.filter(e=>e[0]==="answer").length')==n
   assert fr.locator('#essayBench .essay-carry').is_visible()
   assert fr.locator('#essayBench .essay-carry-text').inner_text()==q['options'][q['answer']]
   assert fr.locator('#essayBench .essay-original-choice').is_visible()==card_wrong
   assert ('corrected card' in fr.locator('#prompt').inner_text())==card_wrong
   if card_wrong:
    rejected=fr.locator('#essayBench .essay-original-choice').inner_text()
    assert 'not the answer' in rejected and any(q['options'][i] in rejected for i in range(len(q['options'])) if i!=q['answer'])
    assert 'Correct card to file' in fr.locator('#essayBench .essay-carry').inner_text()
   assert not fr.locator('#choices').is_visible()
   layout(fr,(id,'placement'))
   if os.getenv('ESSAY_PICS') and page.viewport_size['width']==360 and id in ('g6t1-en-p1-e613-extra5','g6t1-en-p1-e614-extra6'):page.screenshot(path=str(Path(os.environ['ESSAY_PICS'])/id)+'-placement.png')
   tap_probe(fr,not place_wrong)
   wait_answer(page,id,not (card_wrong or place_wrong),n)
   assert fr.locator('#essayBench .essay-target').get_attribute('data-essay-slot')==m['target']
   assert q['options'][q['answer']] in fr.locator('#essayBench .essay-target .essay-card-in-slot').inner_text()
   assert m['why'] in fr.locator('#why').inner_text() and q['hint'] in fr.locator('#why').inner_text()
   if os.getenv('ESSAY_PICS') and page.viewport_size['width']==360 and id in ('g6t1-en-p1-e613-extra5','g6t1-en-p1-e614-extra6'):page.screenshot(path=str(Path(os.environ['ESSAY_PICS'])/id)+'-feedback.png')
   if place_wrong:assert fr.locator('#essayBench .essay-missed').count()==1
  else:
   tap_probe(fr,not all_wrong);wait_answer(page,id,not all_wrong,n)
  feedback(fr,id)
  fr.locator('#next').tap()
 assert fr.evaluate('club.probe.over')
 assert page.evaluate('log.filter(e=>e[0]==="answer").map(e=>e[1])')==ids
 if not classic:assert fr.locator('#essayCompleted .essay-summary-card').count()==sum(id in essay_ids for id in ids)

with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or shutil.which('chromium'),args=['--no-sandbox','--disable-dev-shm-usage','--disable-features=IsolateSandboxedIframes'])
 for size in SIZES:
  c=b.new_context(viewport={'width':size[0],'height':size[1]},has_touch=True,reduced_motion='reduce',offline=True)
  p=c.new_page();errors=[];requests=[];p.on('pageerror',lambda e:errors.append(str(e)));p.on('request',lambda q:requests.append(q.url) if q.url.startswith('http') else None)
  p.set_content(page_source('g6t1',bank))
  def open_part(ids):
   p.evaluate('(ids)=>go({items:ids,label:"Paper 1 Essay Architect"})',ids);fr=p.frames[-1];fr.wait_for_function('(ids)=>typeof club!=="undefined"&&club.part?.items?.join(",")===ids.join(",")&&!!club.probe.id',arg=ids);return fr
  for ids in links:
   fr=open_part(ids);assert fr.evaluate('essayMode');assert fr.evaluate('round.map(q=>q.id)')==ids
   if os.getenv('ESSAY_PICS') and size==(360,640):p.screenshot(path=str(Path(os.environ['ESSAY_PICS'])/(ids[0]+'.png')))
   play(fr,p,ids)
  fr=open_part([essay_ids[0]]);assert fr.locator('#essayToggle').is_visible();fr.locator('#essayToggle').tap();assert not fr.evaluate('essayMode');play(fr,p,[essay_ids[0]],classic=True)
  # Every corrected-first card: the rejected option stays comparison-only, the active
  # card is exactly the original answer, and a correct filing never changes the wrong score.
  for id in essay_ids:
   q=items[id];m=q['visual']['essayBuild']
   alternatives=[i for i in range(len(q['options'])) if i!=q['answer']]
   if size!=(360,640) or id not in ('g6t1-en-p1-e614-2','g6t1-en-p1-e613-extra5'):alternatives=alternatives[:1]
   for j in alternatives:
    fr=open_part([id]);before=p.evaluate('store.house.coins')
    fr.locator('#choices button').nth(j).tap()
    assert fr.locator('#essayBench .essay-carry-text').inner_text()==q['options'][q['answer']]
    assert q['options'][j] in fr.locator('#essayBench .essay-original-choice').inner_text()
    assert fr.locator('#prompt').inner_text().startswith('File the corrected card')
    assert fr.locator('#essayBench .essay-carry.essay-corrected').is_visible()
    layout(fr,(id,'corrected placement',j))
    if os.getenv('ESSAY_PICS') and size==(360,640) and id in ('g6t1-en-p1-e614-2','g6t1-en-p1-e613-extra5'):
     p.screenshot(path=str(Path(os.environ['ESSAY_PICS'])/(id+'-wrong-'+str(j)+'-corrected-placement.png')))
    tap_probe(fr);wait_answer(p,id,False,0)
    assert p.evaluate('store.house.coins')==before
    assert q['options'][q['answer']] in fr.locator('#essayBench .essay-target .essay-card-in-slot').inner_text()
    assert fr.locator('#essayBench .essay-missed').count()==0
    feedback(fr,(id,'corrected feedback'));fr.locator('#next').tap()
    assert fr.evaluate('club.probe.over')
  # Both stages wrong emits only one failed event. Classic fallback, replay and canonical bank namespace.
  fr=open_part([essay_ids[0]]);play(fr,p,[essay_ids[0]],all_wrong=True)
  key='g6t1.english-workshop/'+essay_ids[0];assert p.evaluate('k=>Object.keys(store.house.q).filter(x=>x===k).length===1',key)
  # Standalone picker contains only supported Paper 1 items, no leaked grade/paper.
  p.evaluate('go(null)');fr=p.frames[-1];fr.locator('#essayEntry').tap();assert fr.evaluate('essayMode && paper===1')
  assert fr.evaluate('round.map(q=>q.id)')==essay_ids
  play(fr,p,essay_ids)
  # On a fresh fixture, a slow correct answer earns the canonical first award once;
  # the same exact question in classic mode on that day cannot earn a second award.
  p.goto('about:blank');p.set_content(page_source('g6t1',bank))
  fr=open_part([essay_ids[0]]);p.wait_for_timeout(1300);play(fr,p,[essay_ids[0]])
  assert p.evaluate('store.house.coins===100 && Object.keys(store.house.q).length===1')
  fr=open_part([essay_ids[0]]);fr.locator('#essayToggle').tap();p.wait_for_timeout(1300);play(fr,p,[essay_ids[0]],classic=True)
  assert p.evaluate('store.house.coins===100 && Object.keys(store.house.q).length===1')
  # Grade 5 (unmodified data) must never expose the new entry point.
  g5=json.loads((R/'packs/g5t1/games/english-workshop.json').read_text())
  p.goto('about:blank');p.set_content(page_source('g5t1',g5));p.evaluate('go(null)');fr=p.frames[-1]
  fr.wait_for_function('typeof club!=="undefined"');assert not fr.locator('#essayEntry').is_visible() and not fr.evaluate('essayMode')
  assert not errors and not requests,(errors,requests);print('PASS',size,'3 linked routes, 15 canonical questions, 8 filing items, fallback, wrong feedback, no duplicate event, standalone Paper 1 isolation',flush=True);c.close()
 b.close()
