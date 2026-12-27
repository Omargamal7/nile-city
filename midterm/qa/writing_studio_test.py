import json, os, sys
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(sys.argv[1]).resolve() if len(sys.argv)>1 else Path(__file__).resolve().parents[2]
P={'html':(root/'midterm/writing/studio.html').read_text(),'host':(root/'midterm/writing/host.js').read_text()}
host='<!doctype html><meta name="viewport" content="width=device-width,initial-scale=1"><style>body{margin:0}</style><div id="mount"></div><script>let profile=null,gen=0,visits=0;window.NileAccount={gen:()=>gen,getProfile:()=>profile};</script><script>'+P["host"]+'</script><script>const studioHtml='+json.dumps(P["html"]).replace('<','\\u003c')+';function openStudio(g,p=null){profile=p;gen++;window.mounted=NileWritingStudio.mount({host:document.querySelector("#mount"),grade:g,html:studioHtml,onClose:()=>{visits++;document.querySelector("#mount").replaceChildren()}})}</script>'
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM') or None,args=['--no-sandbox','--disable-dev-shm-usage','--disable-features=IsolateSandboxedIframes','--single-process','--no-zygote','--disable-gpu'])
 c=b.new_context(viewport={'width':360,'height':640},has_touch=True,reduced_motion='reduce');p=c.new_page()
 p.route('**/*',lambda r:r.fulfill(status=200,body=host,content_type='text/html'))
 errors=[];p.on('pageerror',lambda e: errors.append(str(e)))
 p.goto('http://test.invalid/')
 def open(g,profile=None):
  p.evaluate('([g,p])=>openStudio(g,p)',[g,profile]);f=p.frames[-1];f.locator('#working').wait_for(state='visible');return f
 a={'id':'profile-A','grade':5}; bb={'id':'profile-B','grade':5};cc={'id':'profile-C','grade':6}
 f=open(5,a);assert f.locator('#promptSelect option').count()==7
 f.locator('#plan-hook').fill('A <script>never run</script> hook')
 f.locator('#plan-setting').fill('a quiet island')
 f.locator('#toDraft').tap()
 f.locator('#draftTitle').fill('The Island')
 f.locator('#draft-0').fill('We visited a quiet island.')
 f.locator('#draft-1').fill('A cave was dark.')
 assert '9 body words' in f.locator('#wordCount').inner_text()
 f.locator('#toReview').tap();f.locator('#checks input').first.check()
 assert 'The Island' in f.locator('#exportText').input_value()
 f.locator('#saveStatus').wait_for(state='visible');p.wait_for_timeout(50)
 keys=p.evaluate('Object.keys(localStorage)');assert keys==['nilecity:writing-studio:v1:g5:profile:profile-A'],keys
 raw=p.evaluate('localStorage.getItem(Object.keys(localStorage)[0])');assert '<script>never run</script>' in raw
 f=open(5,bb);assert f.locator('#plan-hook').input_value()==''
 f.locator('#plan-hook').fill('B hook')
 f=open(6,cc);assert f.locator('#promptSelect option').count()==3
 assert f.locator('#plan-general').input_value()==''
 f.locator('#promptSelect').select_option('sports');f.locator('#plan-proReason').fill('Teamwork');f.locator('#plan-conReason').fill('Time to study')
 f.locator('#toDraft').tap();assert f.locator('#titleField').is_hidden()
 f.locator('#draft-0').fill('Sports have advantages and disadvantages.')
 f.locator('#toReview').tap();assert 'Sports have advantages' in f.locator('#exportText').input_value()
 f=open(5,a);assert f.locator('#plan-hook').input_value()=='A <script>never run</script> hook'
 f.locator('#toDraft').tap();assert f.locator('#draft-0').input_value()=='We visited a quiet island.'
 assert f.locator('#draftTitle').input_value()=='The Island'
 f.locator('#toReview').tap();assert f.locator('#checks input').first.is_checked()
 # Prompt isolation and reset current only.
 f.locator('#promptSelect').select_option('park');assert f.locator('#plan-hook').input_value()=='';f.locator('#plan-hook').fill('park note')
 f.locator('#reset').tap();f.locator('#cancelReset').tap();assert f.locator('#plan-hook').input_value()=='park note'
 f.locator('#reset').tap();f.locator('#confirmReset').tap();assert f.locator('#plan-hook').input_value()==''
 f.locator('#promptSelect').select_option('island');assert f.locator('#plan-hook').input_value().startswith('A <script>')
 # Mismatched grade never writes to any profile slot.
 before=p.evaluate('JSON.stringify(localStorage)')
 f=open(6,a);f.locator('#plan-general').fill('Mismatch not persisted');p.wait_for_timeout(50)
 assert p.evaluate('JSON.stringify(localStorage)')==before
 # Actual viewport matrix on both grade profiles and stages.
 checks=0
 for g,pr in [(5,a),(6,cc)]:
  f=open(g,pr)
  for w,h in [(360,640),(390,664),(800,1280),(1024,768),(1366,768)]:
   p.set_viewport_size({'width':w,'height':h})
   for stage in ['plan','draft','review']:
    f.locator('[data-stage="'+stage+'"]').tap()
    report=f.evaluate("""()=>{let bad=[];for(let e of document.querySelectorAll('button,select,textarea,input')){if(!e.getClientRects().length||e.type==='checkbox')continue;const r=e.getBoundingClientRect();if(r.height<44||r.left<-.5||r.right>innerWidth+.5)bad.push([e.id||e.textContent,r.width,r.height,r.left,r.right]);}return {bad,wide:document.documentElement.scrollWidth-innerWidth}}""")
    assert not report['bad'] and report['wide']<=1,(g,w,h,stage,report)
    checks+=1
 f.locator('#leave').tap();assert p.evaluate('visits')==1
 assert not errors,errors
 # Guest standalone is separately stored; switching grade must not mix work.
 p.unroute('**/*');p.route('**/*',lambda r:r.fulfill(status=200,body=P['html'],content_type='text/html'))
 p.goto('http://standalone.invalid/');p.locator('[data-grade="5"]').tap();p.locator('#plan-hook').fill('standalone grade five note');p.locator('#switchGrade').tap();p.locator('[data-grade="6"]').tap();assert p.locator('#plan-general').input_value()=='';p.locator('#plan-general').fill('standalone grade six note');p.locator('#switchGrade').tap();p.locator('[data-grade="5"]').tap();assert p.locator('#plan-hook').input_value()=='standalone grade five note';p.reload();p.locator('[data-grade="5"]').tap();assert p.locator('#plan-hook').input_value()=='standalone grade five note';assert not errors,errors
 print('PASS',checks,'grade/stage/viewport cases; drafts, prompt reset, profile isolation, mismatch blocked, no page errors')
 b.close()
