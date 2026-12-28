"""Actual #203 door/coin bank: same canonical IDs across repair and existing Workshop; Paper2 mode regression."""
from pathlib import Path
src=Path(__file__).with_name('grammarrepairtest.py').read_text().split('counts=0\nwith sync_playwright()')[0]
exec(compile(src,'grammarrepairtest.py','exec'))
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or shutil.which('chromium'),args=['--no-sandbox','--disable-gpu','--disable-software-rasterizer','--renderer-process-limit=1','--disable-features=IsolateSandboxedIframes'])
 for grade in ([os.environ['GRADE']] if os.getenv('GRADE') else ['g5t1','g6t1']):
  p=b.new_page(viewport={'width':360,'height':640},has_touch=True,reduced_motion='no-preference',offline=True);errors=[];requests=[];p.on('pageerror',lambda e:errors.append(str(e)));p.on('request',lambda r:requests.append(r.url) if r.url.startswith('http') else None)
  bank=json.loads((R/f'packs/{grade}/games/english-workshop.json').read_text());q=next(q for q in bank['items'] if q.get('visual',{}).get('repair'));qid=q['id']
  p.set_content(page_source(grade,bank))
  def open_link(repair):
   p.evaluate('(id)=>go({items:[id],label:"Single repair",after:"Back to lesson"})',qid);fr=p.frames[-1];fr.locator('#repairToggle').wait_for()
   assert fr.evaluate('repairMode')
   if not repair:tap(fr.locator('#repairToggle'))
   assert fr.evaluate('repairMode')==repair
   return fr
  def answer_one(repair,wrong,key=False):
   fr=open_link(repair)
   if repair:
    ts=fr.locator('.repair-target');before=p.evaluate('log.length')
    for t in ts.all():
     if key:t.focus();t.press('Enter')
     else:tap(t)
    assert p.evaluate('log.length')==before,'target step awarded score'
   p.wait_for_timeout(1300)
   j=(q['answer']+1)%len(q['options']) if wrong else q['answer']
   loc=fr.locator('#choices .choice').nth(j)
   if key:loc.focus();loc.press('Enter')
   else:tap(loc)
   wait_answer(p,qid,not wrong,0)
   if repair:
    assert fr.locator('#repairText').text_content()==''.join(q['visual']['repair']['after'])
    if not wrong:
     assert fr.evaluate("()=>!!document.querySelector('#repairBench').getAnimations().length"),'normal-motion repair stamp missing'
   ev=p.evaluate('bankLog.filter(x=>x.event==="answer")[0]');tap(fr.locator('#next'));assert fr.evaluate('club.probe.over');return ev
  ev=answer_one(True,True);assert ev['coins']==0 and ev['id']==qid and ev['game']=='english-workshop',ev
  ev=answer_one(True,False,key=True);assert ev['coins']==60 and ev['why']=='fixed',ev
  ev=answer_one(False,False);assert ev['coins']==0,ev
  key=('' if grade=='g5t1' else grade+'.')+'english-workshop/'+qid
  assert p.evaluate('k=>Object.keys(store.house.q).length===1&&Object.hasOwn(store.house.q,k)',key)
  assert p.evaluate('()=>store.house.coins===60')
  # Enter normal Paper2 after repair: no leftover grammar mode, exact canonical Paper2 IDs.
  p.evaluate('go(null)');fr=p.frames[-1];fr.locator('#paperPicker').wait_for();tap(fr.locator('[data-paper="2"]'));assert fr.evaluate('round.every(q=>q.paper===2) && !repairMode');assert not fr.locator('#repairBench').is_visible()
  print('BANK+KEYBOARD+PAPER ISOLATION PASS',grade,key,flush=True)
  if grade=='g5t1':
   # Exact #203 modes still reachable and report same canonical IDs.
   p.evaluate('go(null)');fr=p.frames[-1];fr.locator('#questEntry').wait_for();tap(fr.locator('#questEntry'));tap(fr.locator('#questSelect button').first)
   qid=fr.evaluate('club.probe.id');bidx=fr.evaluate("()=>[...document.querySelectorAll('.quest-photo')].indexOf(club.probe.right[0])");tap(fr.locator('.quest-photo').nth(bidx))
   idx=fr.evaluate("()=>[...document.querySelectorAll('#choices .choice')].indexOf(club.probe.right[0])");tap(fr.locator('#choices .choice').nth(idx));wait_answer(p,qid,True,0);assert fr.locator('#questPinned').is_visible()
   p.evaluate('go(null)');fr=p.frames[-1];fr.locator('#storyEntry').wait_for();tap(fr.locator('#storyEntry'));qid=fr.evaluate('club.probe.id');idx=fr.evaluate("()=>[...document.querySelectorAll('#choices .choice')].indexOf(club.probe.right[0])");tap(fr.locator('#choices .choice').nth(idx))
   pos=fr.evaluate("()=>[...document.querySelectorAll('.plot-node')].indexOf(club.probe.right[0])");tap(fr.locator('.plot-node').nth(pos));wait_answer(p,qid,True,0);assert fr.locator('#storyMountain').is_visible()
   print('PAPER2 QUEST+STORY REGRESSION PASS',flush=True)
  assert not errors,errors
  assert not requests,requests
  p.close()
 b.close()
