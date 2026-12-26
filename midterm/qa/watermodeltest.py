# Run after changes to Egypt Treasure Map: CHROMIUM=... python midterm/qa/watermodeltest.py
# Uses the actual packaged game, door and bank without the 113 MB full page.
# --full requires a built midterm/build/index.html and tests one model per size.
import json, os, sys, tempfile
from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parent.parent
sys.path.insert(0,str(ROOT))
from pilot_build import bundles,course_source

IDS=['m1-3','m1-4','m1-5','m2-6','m3-1','m4-2','m5-6','m5-2','b01-damietta']
SIZES=[(360,640),(412,915),(601,962),(962,601),(1366,700)]
FULL='--full' in sys.argv
with tempfile.TemporaryDirectory() as tmp, sync_playwright() as pw:
    if FULL:
        url=(ROOT/'build/index.html').as_uri()
    else:
        page=Path(tmp)/'map.html'
        page.write_text('''<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>body{margin:0}#top{height:52px}iframe{border:0;width:100%;height:calc(100dvh - 52px);display:block}</style><div id="top">Nile City</div><iframe sandbox="allow-scripts"></iframe><script>const bundles='''+json.dumps({'egypt-treasure-map':bundles()['egypt-treasure-map']},ensure_ascii=False).replace('<','\\u003c')+';\n'+course_source()+'''
        const store={},shelf=()=>store,saveClub=()=>{},today=()=>'2026-12-26',lessons={},pilotSmall=true,testLog=[];
        '''+(ROOT/'clubhouse/bank.js').read_text()+(ROOT/'door.js').read_text()+'''
        function go(ids){clubOpen(document.querySelector('iframe'),'egypt-treasure-map',{start:'egypt-treasure-map',part:{items:ids,label:'Water resources'},on:{}})}
        window.addEventListener('message',e=>{if(e.data?.event==='answer')testLog.push({id:e.data.id,right:e.data.right})})
        </script>''',encoding='utf-8')
        url=page.as_uri()
    browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or None,args=['--no-sandbox','--disable-features=IsolateSandboxedIframes'])
    for n,(w,h) in enumerate(SIZES):
        ids=[['m1-3','m1-4','m5-2','m5-6','m3-1'][n]] if FULL else IDS
        ctx=browser.new_context(viewport={'width':w,'height':h},offline=True,has_touch=True,reduced_motion='reduce' if n in (1,3) else 'no-preference')
        p=ctx.new_page();errors=[];outside=[]
        p.on('pageerror',lambda e:errors.append(str(e)))
        p.on('request',lambda r:outside.append(r.url) if r.url.startswith(('http:','https:')) else None)
        p.goto(url,timeout=90000)
        if FULL:
            p.evaluate("""ids=>{window.testLog=[];window.addEventListener('message',e=>{if(e.data?.event==='answer')testLog.push({id:e.data.id,right:e.data.right})});houseGo('egypt-treasure-map');clubOpen(document.querySelector('iframe'),'egypt-treasure-map',{start:'egypt-treasure-map',part:{items:ids,label:'Water resources'},saved:null,on:{progress:(_,v)=>{courseShelf()['egypt-treasure-map']=v;saveClub()}}})}""",ids)
        else:
            p.evaluate('ids=>go(ids)',ids)
        p.wait_for_timeout(400);frame=p.frames[-1]
        for i,item in enumerate(ids):
            for _ in range(100):
                if frame.evaluate('club.probe.id')==item:break
                p.wait_for_timeout(50)
            assert frame.evaluate('club.probe.id')==item
            assert frame.locator('.wm-open').count()==0 and not frame.locator('#waterModel').evaluate('el=>el.open')
            p.wait_for_timeout(1250)
            wrong=(n==0) if FULL else (i%2==0)
            selector=frame.evaluate("""wrong=>{const el=(wrong?club.probe.wrong:club.probe.right)[0];return el.hasAttribute('data-choice-idx')?'[data-choice-idx="'+el.getAttribute('data-choice-idx')+'"]':'[data-quick-pin="'+el.getAttribute('data-quick-pin')+'"]'}""",wrong)
            frame.locator(selector).tap();p.wait_for_timeout(100)
            assert p.evaluate('testLog.at(-1)')=={'id':item,'right':not wrong}
            snapshot='({coins:clubBank.coins,events:testLog.length,bank:JSON.stringify(shelf().house)})'
            before=p.evaluate(snapshot)
            frame.locator('.wm-open').tap()
            check=frame.locator('#waterModel').evaluate("""el=>{const r=el.getBoundingClientRect();return el.open&&r.left>=0&&r.right<=innerWidth&&r.top>=0&&r.bottom<=innerHeight&&el.scrollWidth<=el.clientWidth+1&&[...el.querySelectorAll('button')].every(b=>{const v=b.getBoundingClientRect();return v.width>=44&&v.height>=44})}""")
            assert check,(w,h,item)
            assert frame.locator('#wmActions .wm-choice').count()==2
            for choice in (0,1):
                button=frame.locator('#wmActions .wm-choice').nth(choice);button.tap()
                assert button.get_attribute('aria-pressed')=='true'
                assert frame.locator('#wmResult').inner_text()!='Choose a route or action to see what changes.'
                assert frame.locator('.wm-stage').count()==1
            assert p.evaluate(snapshot)==before,'Unscored model changed bank or answer count'
            frame.locator('.wm-close').tap();assert not frame.locator('#waterModel').evaluate('el=>el.open')
            frame.locator('#nextBtn').tap()
        assert frame.evaluate('club.probe.over') and p.evaluate('testLog.length')==len(ids)
        assert not errors and not outside,(errors,outside)
        if FULL and n==0:
            p.wait_for_timeout(200);snap=p.evaluate('JSON.stringify([data(),shelf()])')
            p.evaluate('save();saveClub()');p.reload(timeout=90000)
            assert p.evaluate('JSON.stringify([data(),shelf()])')==snap
            # The restore routine opens these views to initialize normal defaults.
            p.evaluate("examHome();originalCity();houseOpen('garden');houseOpen('home');home();save();saveClub()")
            snap=p.evaluate('JSON.stringify([data(),shelf()])');code=p.evaluate('saveCode()')
            p.evaluate('transfer(true)');p.locator('#backup').fill(code);p.locator('#commit').click();p.locator('#commit').click()
            assert 'Everything is back' in p.locator('dialog[open]').inner_text()
            assert p.evaluate('JSON.stringify([data(),shelf()])')==snap
        print(w,h,len(ids),'questions, both water-model actions, exact first answer, no extra rewards, no outside requests or errors',flush=True)
        ctx.close()
    browser.close()
