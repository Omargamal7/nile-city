from playwright.sync_api import sync_playwright
import os
import shutil
os.chdir(os.path.dirname(os.path.abspath(__file__)))
pw=sync_playwright().start()
browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or shutil.which('chromium'),args=['--no-sandbox'])
page=browser.new_page(viewport={'width':390,'height':844},reduced_motion=os.getenv('MOTION','reduce'))
page.set_default_timeout(3900)
errors=[];requests=[]
page.on('request',lambda r: requests.append(r.url[:80]) if r.url.startswith('http') else None)
page.on('pageerror',lambda e: errors.append((str(e)+' '+(e.stack or ''))[:160]))
page.on('console',lambda m:errors.append(m.text[:140]) if m.type=='error' else None)
page.add_init_script("Object.defineProperty(window,'speechSynthesis',{value:undefined})")
url=os.getenv("NILE_URL","http://127.0.0.1:3000/").rstrip("/")+"/Nile-City-Two-Lessons.html"
page.goto(url,timeout=30000)
page.context.set_offline(True)
ev=page.evaluate
cl=page.click
wait=page.wait_for_timeout
def shot(s):page.screenshot(path=s+'.png',full_page=True)
print('load',page.title(),page.inner_text('body')[:210],errors[:3],flush=True)
assert not errors,errors
ev('document.fonts.ready')
