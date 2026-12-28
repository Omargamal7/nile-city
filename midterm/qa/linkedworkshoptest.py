"""Exact linked Workshop rounds: default modes, canonical IDs, and real native taps."""
from pathlib import Path
from collections import Counter
src=Path(__file__).with_name('grammarrepairtest.py').read_text().split('counts=0\nwith sync_playwright()')[0]
exec(compile(src,'grammarrepairtest.py','exec'))
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or shutil.which('chromium'),args=['--no-sandbox','--disable-dev-shm-usage','--disable-features=IsolateSandboxedIframes'])
 for size in SIZES:
  c=b.new_context(viewport={'width':size[0],'height':size[1]},has_touch=True,reduced_motion='reduce',offline=True)
  p=c.new_page();errors=[];requests=[];p.on('pageerror',lambda e:errors.append(str(e)));p.on('request',lambda q:requests.append(q.url) if q.url.startswith('http') else None)
  modes=Counter()
  for grade in GRADES:
   print('Testing',grade,size,flush=True);p.goto('about:blank');bank=json.loads((R/f'packs/{grade}/games/english-workshop.json').read_text());p.set_content(page_source(grade,bank))
   for lesson in sorted((R/f'packs/{grade}/lessons').glob('*/lesson.json')):
    data=json.loads(lesson.read_text())
    for game in data.get('games',[]):
     if game['game']!='english-workshop':continue
     ids=game['items'][:8];assert ids
     p.evaluate('(ids)=>go({items:ids,label:"Linked practice"})',ids);fr=p.frames[-1];fr.wait_for_function('(ids)=>typeof club!=="undefined"&&club.part?.items?.join(",")===ids.join(",")&&!!club.probe.id',arg=ids,timeout=10000)
     assert fr.evaluate('round.map(q=>q.id)')==ids,(lesson,ids)
     expect=fr.evaluate("round.every(q=>questScenes[q.id])?'quest':round.every(q=>Object.hasOwn(storyTarget,q.id))?'story':round.some(repairMeta)?'repair':round.some(essayMeta)?'essay':'quiz'")
     assert fr.evaluate("questMode?'quest':storyMode?'story':repairMode?'repair':essayMode?'essay':'quiz'")==expect,(lesson,expect)
     modes[expect]+=1;print(lesson.parent.name,expect,flush=True)
     if expect!='quiz':
      switch=fr.locator({'quest':'#questToggle','story':'#storyToggle','repair':'#repairToggle','essay':'#essayToggle'}[expect]);assert switch.is_visible()
      switch.tap();assert fr.evaluate('!questMode&&!storyMode&&!repairMode&&!essayMode')
      switch.tap();assert fr.evaluate("questMode||storyMode||repairMode||essayMode")
     for n,id in enumerate(ids):
      fr.wait_for_function('(id)=>club.probe.id===id',arg=id)
      miss=n%2==1;missed=False
      for step in range(12):
       if fr.evaluate('!!club.probe.said'):break
       layout(fr,(grade,lesson.parent.name,size,id,step))
       wrong=miss and not missed and fr.evaluate('!!club.probe.wrong.length')
       e=fr.evaluate_handle('club.probe.wrong[0]' if wrong else 'club.probe.right[0]').as_element();assert e;e.tap(timeout=5000);e.dispose()
       missed=missed or wrong
      else:raise AssertionError((id,'did not finish'))
      wait_answer(p,id,not missed,n);feedback(fr,(grade,size,id))
      fr.locator('#next').tap()
     assert fr.evaluate('club.probe.over')
     assert fr.evaluate('round.map(q=>q.id)')==ids
     assert p.evaluate('log.filter(x=>x[0]==="answer").map(x=>x[1])')==ids
   assert not errors and not requests,(errors,requests)
  print('PASS',size,dict(modes),flush=True);c.close()
 b.close()
