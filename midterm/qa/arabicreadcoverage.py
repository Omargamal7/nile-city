"""Every live Arabic framed question/step exposes its complete visible option set to neutral read-choices.
The scoring probe is used only by QA to independently compare actual DOM membership, never by audio code.
"""
from pathlib import Path
import os,json
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[2];URL=(ROOT/'midterm/build/index.html').as_uri()
CHECK="""()=>{const p=club.probe||{},visible=e=>!!e?.getClientRects().length&&!e.closest('[hidden]'),expected=[...(p.right||[]),...(p.wrong||[])].filter(visible),read=Array.from(p.readChoices||[]).filter(visible);return {id:p.id,said:!!p.said,over:!!p.over,next:!!p.next,right:(p.right||[]).length,missing:expected.filter(e=>!read.includes(e)).map(e=>e.textContent),count:read.length,button:!!document.querySelector('[data-cb="ar-choices"]:not([hidden])'),order:read.every((e,i)=>!i||!!(read[i-1].compareDocumentPosition(e)&Node.DOCUMENT_POSITION_FOLLOWING))}}"""
ACT="""()=>{const p=club.probe||{};if(p.over)return 'over';if(p.next&&(p.said||!p.id)){p.next.click();return 'next'}if(!p.said&&p.right?.length){const x=p.right[0];p.right=p.right.slice(1);x.dispatchEvent(new MouseEvent('click',{bubbles:true}));return 'right'}return 'idle'}"""
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or None,args=['--no-sandbox','--single-process','--no-zygote','--disable-dev-shm-usage','--disable-features=IsolateSandboxedIframes']);c=b.new_context(viewport={'width':360,'height':640},has_touch=True,reduced_motion='reduce');p=c.new_page();p.goto(URL,wait_until='domcontentloaded',timeout=120000);c.set_offline(True);errors=[];p.on('pageerror',lambda e:errors.append(str(e)));total=0;routes=0
 def play(f,route):
  global total,routes
  idle=0;seen=0
  for n in range(750):
   a=f.evaluate(CHECK)
   if a['over']:routes+=1;print('PASS',route,seen,flush=True);return
   if a['id'] and not a['said'] and a['right']:
    assert not a['missing'] and a['count'] and a['button'] and a['order'],(route,a);total+=1;seen+=1
   v=f.evaluate(ACT);idle=idle+1 if v=='idle' else 0
   if idle>20:raise AssertionError((route,a))
   f.wait_for_timeout(25 if v!='idle' else 100)
  raise AssertionError(('limit',route))
 links=p.evaluate("Object.values(lessons).filter(o=>o.subject==='ar').flatMap(o=>(o.games||[]).map(g=>({lesson:o.id,game:g.game,items:g.items})))")
 for game in ['penalty-shootout','plural-crafting','spot-the-foul','kit','mine']:
  p.evaluate("g=>{clearRoom();houseGo(g)}",game);f=p.frames[-1];f.wait_for_selector('#clubBar');f.wait_for_timeout(200);levels=f.locator('.cbPanel .tier-btn').count() or 1
  for l in range(levels):
   if l:f.evaluate("i=>document.querySelectorAll('.cbPanel .tier-btn')[i].click()",l)
   play(f,game+'/level'+str(l+1))
 for idx,g in enumerate(links):
  if g['game'] not in ('kit','mine','penalty-shootout','plural-crafting','spot-the-foul') or not g['items']:continue
  p.evaluate("g=>{clearRoom();houseGo(g.game);clubOpen(document.querySelector('iframe'),clubPack(g.game),{start:g.game,part:{items:g.items,label:'Practice'},saved:null,on:{}})}",g);f=p.frames[-1];f.wait_for_selector('#clubBar');f.wait_for_timeout(200);play(f,g['game']+'/'+g['lesson']+'/'+str(idx))
 assert routes==11+sum(g['game'] in ('kit','mine','penalty-shootout','plural-crafting','spot-the-foul') and bool(g['items']) for g in links) and total>=400 and not errors,(routes,total,errors);print('PASS all framed coverage',routes,'rounds',total,'active choice steps',flush=True);b.close()
