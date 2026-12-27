"""Focused Grade 6 next-day regression: all 46 Science/Maths lessons.
Run after python3 build.py g6t1, using CHROMIUM or Playwright Chromium.
Seeds yesterday completion, then opens the real due path; checks first-right
and wrong-then-right handling, exact question/choices, persistence and close.
No live account APIs or user data.
"""
from pathlib import Path
import os,json,re
from playwright.sync_api import sync_playwright

ROOT=Path(__file__).resolve().parents[2]
PACK=ROOT/'midterm/packs/g6t1'
data={p.parent.name.split('-')[0]:json.loads(p.read_text()) for p in (PACK/'lessons').glob('*/lesson.json') if p.parent.name.startswith(('g6sc','m6'))}
games=[json.loads(p.read_text()) for p in (PACK/'games').glob('*.json') if not p.stem.startswith('english-')]
norm=lambda s:re.sub(r'[^a-z0-9]+',' ',str(s).lower()).strip()
pool={norm(q['prompt']) for g in games for q in g['items']}
assert len(data)==46 and len(games)==12
assert len({norm(d['later']['ask']) for d in data.values()})==46
assert all(norm(d['later']['ask']) not in pool for d in data.values())
assert all(d['later']['choices'][d['later']['right']]==d['later']['answer'][0][0] for d in data.values())
SIZES=((360,640),(390,664),(800,1280),(1024,768),(1366,768))
if os.getenv('PHONE_ONLY'):SIZES=SIZES[:1]
def activate(btn):
 assert btn.is_visible() and btn.is_enabled()
 if os.getenv('DOM_CLICK'):btn.evaluate('(b)=>b.click()')
 else:btn.tap(timeout=3000)
args=['--no-sandbox','--disable-dev-shm-usage','--disable-features=IsolateSandboxedIframes']
if os.getenv('SINGLE_PROCESS'):args+=['--single-process','--no-zygote','--disable-gpu']
with sync_playwright() as pw:
 browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or None,args=args)
 p=browser.new_page(viewport={'width':360,'height':640},has_touch=True,reduced_motion='reduce')
 errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
 p.add_init_script("Object.defineProperty(window,'speechSynthesis',{value:undefined})")
 p.goto((ROOT/'midterm/build/g6t1/index.html').as_uri(),timeout=30000)
 p.wait_for_function('typeof lessons==="object" && Object.keys(lessons).length>=46')
 for w,h in SIZES:
  p.set_viewport_size({'width':w,'height':h})
  if os.getenv('DOM_CLICK'):
   # The fast matrix invokes the same visible buttons and exact public lesson routes.
   # Keep assertions inside the browser to avoid thousands of protocol round trips.
   count=p.evaluate("""data=>{
    const assert=(ok,where)=>{if(!ok)throw Error(where)};
    clearRoom();home();let count=0;
    const click=b=>{const r=b?.getBoundingClientRect();assert(b&&r.width>0&&r.height>0&&!b.disabled,'missing or disabled action');b.click()};
    for(const [k,d] of Object.entries(data)){
     const q=d.later;
     for(const wrongFirst of [false,true]){
      const state=lessonData(k);state.finished='2000-01-01';delete state.day;state.at='menu';
      assert(lessonDue(k),k+' not due');lessonStart(k);
      assert(lessonData(k).at==='day',k+' not on recall');
      assert(document.querySelector('.pkLines h2')?.textContent.trim()===q.ask,k+' question mismatch');
      const all=[...document.querySelectorAll('.lsPicks button')];
      assert(all.length===Object.keys(q.choices).length,k+' choice count');
      assert(all.every(b=>b.textContent===q.choices[b.dataset.name]),k+' choice mismatch');
      assert(lessonPath[0]?.right.dataset.name===q.right,k+' wrong probe');
      assert(document.documentElement.scrollWidth<=innerWidth+1,k+' overflow');
      let wrong;
      if(wrongFirst){const b=lessonPath[0].wrong[0];wrong=b.dataset.name;click(b);assert(b.disabled,k+' wrong button still enabled');assert(lessonData(k).day.first===wrong&&!lessonData(k).day.date,k+' wrong answer persistence')}
      click(lessonPath[0].right);
      assert(lessonData(k).day.date&&!lessonDue(k),k+' did not finish');
      assert(lessonData(k).day.first===(wrongFirst?wrong:'right'),k+' incorrect first-answer mark');
      assert(document.querySelector('.pkLines p')?.textContent.trim()===q.answer[0][0],k+' incorrect answer reveal');
      assert(!document.querySelector('.lsPicks button'),k+' choices still present');
      click(document.querySelector('.pkGo'));assert(lessonData(k).at==='menu',k+' did not close');count++;
     }
    }return count
   }""",data)
   assert count==92 and not errors,(w,h,count,errors)
   print(f'PASS {w}x{h}: {count} actual visible-button due routes, wrong/right persistence and menu',flush=True)
   continue
  for k,d in sorted(data.items()):
   q=d['later']
   for wrong_first in (False,True):
    p.evaluate('''k=>{clearRoom();home();const d=lessonData(k);d.finished="2000-01-01";delete d.day;d.at="menu";if(!lessonDue(k))throw Error("not due "+k);lessonStart(k)}''',k)
    p.wait_for_function('lessonPath.length===1 && !!document.querySelector(".lsPicks")',timeout=3000)
    assert p.evaluate('(k)=>lessonData(k).at',k)=='day',(w,h,k)
    assert p.locator('.pkLines h2').inner_text().strip()==q['ask'],(w,h,k)
    buttons=p.locator('.lsPicks button')
    assert buttons.count()==len(q['choices'])
    assert set(buttons.all_text_contents())==set(q['choices'].values()),(w,h,k)
    assert p.evaluate('lessonPath[0].right.dataset.name')==q['right']
    assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),(w,h,k)
    if wrong_first:
     wrong=p.evaluate('lessonPath[0].wrong[0].dataset.name')
     activate(p.locator('.lsPicks button[data-name="'+wrong+'"]'))
     assert p.evaluate('(k)=>lessonData(k).day.first',k)==wrong,(w,h,k)
     assert not p.evaluate('(k)=>!!lessonData(k).day.date',k),(w,h,k)
     assert p.locator('.lsPicks button[data-name="'+wrong+'"]').is_disabled()
    activate(p.locator('.lsPicks button[data-name="'+q['right']+'"]'))
    assert p.evaluate('(k)=>!!lessonData(k).day.date',k),(w,h,k)
    assert p.evaluate('(k)=>lessonDue(k)',k) is False,(w,h,k)
    assert p.locator('.pkLines p').inner_text().strip()==q['answer'][0][0],(w,h,k)
    # Successful completion removes the choice controls, preventing a second answer.
    assert p.locator('.lsPicks button').count()==0
    assert p.evaluate('(k)=>lessonData(k).day.first',k)==(wrong if wrong_first else 'right'),(w,h,k)
    activate(p.locator('.pkGo'))
    assert p.evaluate('(k)=>lessonData(k).at',k)=='menu',(w,h,k)
    assert not errors,(w,h,k,errors)
  print(f'PASS {w}x{h}: all 46 due routes, 46 first-right + 46 wrong-then-right, saved and closed',flush=True)
 browser.close()
