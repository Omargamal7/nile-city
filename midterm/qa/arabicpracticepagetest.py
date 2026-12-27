"""Real lesson menu and school revision route for source-specified practice pages."""
from pathlib import Path
import os,sys
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[2]
URL=os.getenv('NILE_PRACTICE_URL',(ROOT/'midterm/build/index.html').as_uri())
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or None,args=['--no-sandbox','--single-process','--no-zygote','--disable-dev-shm-usage']);c=b.new_context(viewport={'width':360,'height':640},has_touch=True,reduced_motion='reduce');p=c.new_page();p.set_default_timeout(15000);errors=[];p.on('pageerror',lambda e:errors.append(str(e)));p.goto(URL,wait_until='domcontentloaded',timeout=120000);c.set_offline(True)
 plans=p.evaluate("""Object.values(lessons).filter(o=>o.subject==='ar'&&Array.isArray(o.practicePages)).map(o=>({id:o.id,raw:[o.page,...o.practicePages],expected:[...new Set([o.page,...o.practicePages])].filter(k=>typeof k==='string'&&/^ar\\d+$/.test(k)&&revBank[k]?.items?.length)}))""")
 if not plans:
  print('No source practicePages data present; optional menu unchanged.',flush=True);b.close();sys.exit(0)
 assert len(plans)==21,(len(plans),plans)
 total=0
 for plan in plans:
  expected=plan['expected'];assert expected,(plan['id'],plan)
  for k in expected:
   p.evaluate("id=>lessonStart(id,'menu')",plan['id']);buttons=p.locator('.pkMenu button').filter(has_text='Practice exam page');assert buttons.count()==len(expected),(plan,buttons.all_text_contents())
   assert buttons.all_text_contents()==['Practice exam page '+x[2:] for x in expected],(plan,buttons.all_text_contents())
   btn=p.get_by_role('button',name='Practice exam page '+k[2:],exact=True);r=btn.bounding_box();assert r and r['height']>=43.5,r
   btn.tap();assert p.evaluate("[rs,rid,rView,rIndex]")==['ar',k,'play',0],(plan,k,p.evaluate("[rs,rid,rView,rIndex]"))
   assert p.locator('.qText').count()==1 and p.locator('.apPractice').count()==1,(plan,k)
   total+=1
  print('PASS',plan['id'],','.join(expected),flush=True)
 assert not errors,errors
 print(f'PASS 21 Arabic lesson menus, {total} unique actual revision-practice routes (phone/offline)',flush=True);b.close()
