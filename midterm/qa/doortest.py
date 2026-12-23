# From every lesson into each of its games and on to the school question. Plays each round in the lessons page (Film Studio and Rescue Egypt: coretest.py).
#   python midterm/qa/doortest.py [lesson …]     needs the lessons page on port 3000
import os,sys
from playwright.sync_api import sync_playwright
URL=os.getenv('NILE_URL','http://127.0.0.1:3000/')+'Nile-City-Two-Lessons.html';bad=0
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or None,args=['--no-sandbox','--disable-features=IsolateSandboxedIframes'])
 p=b.new_context(viewport={'width':390,'height':664},has_touch=True,reduced_motion='reduce').new_page();p.set_default_timeout(5000)
 p.on('pageerror',lambda e:print('ERROR',str(e)[:300]));p.goto(URL,timeout=30000)
 todo=p.evaluate("Object.keys(lessons).flatMap(id=>lessonGames(lessons[id]).map((g,i)=>[id,i,g.game,lessonRound(g)]))")
 for id,i,game,items in todo:
  if sys.argv[1:] and id not in sys.argv[1:]:continue
  try:
   p.evaluate("id=>{lessonStart(id,'door')}",id);p.wait_for_selector('.pkMenu button');p.click(f'.pkMenu button >> nth={i}');p.wait_for_selector('iframe');p.wait_for_timeout(350);f=p.frames[-1];asked=[]
   for n in range(260):
    a=f.evaluate("()=>{const p=club.probe,r={id:p.id,said:!!p.said,over:!!p.over};if(r.over){document.querySelector('.cbSchool').click();return r}if(p.next&&(p.said||!p.id)){p.next.click();return r}if(!p.said&&p.right?.length){const x=p.right[0];p.right=p.right.slice(1);x.dispatchEvent(new MouseEvent('click',{bubbles:true}))}return r}")
    if a['id'] and a['id'] not in asked:asked.append(a['id'])
    if a['over']:break
    p.wait_for_timeout(25)
   p.wait_for_timeout(200);want=[x for x in items if x!='power'];at=p.evaluate("id=>[lessons[id].L.data.at,Object.keys(lessons[id].L.data.played||{})]",id)
   ok=sorted(asked)==sorted(want) and at[0].startswith('q') and str(i) in at[1]
   print('ok ' if ok else 'BAD',id,game,len(asked),'' if ok else (asked,want,at),flush=True);bad+=not ok
  except Exception as e:print('BAD',id,game,str(e)[:160].replace('\n',' '),flush=True);bad+=1
 print('doors with problems:',bad);b.close();sys.exit(bool(bad))
