"""Real My Home visual/camera regression; no live API or modified game state.

Run: python3 build.py g6t1
     CHROMIUM=/path/to/chrome python3 midterm/qa/homequalitytest.py
Optional NILE_HOME_TEST_URL and HOME_SHOTS for an existing artifact and screenshots.
"""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT = Path(__file__).resolve().parents[2]
URL = os.getenv('NILE_HOME_TEST_URL', (ROOT/'midterm/build/g6t1/index.html').as_uri())
OUT = os.getenv('HOME_SHOTS')
SIZES = [(360,640),(601,962),(962,601),(1366,700)]
PROBE = """() => {
 const original=NileHomeEngine.mount;
 window.NileHomeEngine={...NileHomeEngine,mount(opts){
   const T=opts.THREE;let avatar,world;
   const art={...opts.art,createAvatar(...args){avatar=opts.art.createAvatar(...args);return avatar;},
     createWorld(...args){world=opts.art.createWorld(...args);let set=world.setView;
       world.setView=i=>{set(i);window.viewInfo=i;};return world;}};
   const R=class extends T.WebGLRenderer{constructor(...args){super(...args);const render=this.render.bind(this);
     this.render=(scene,camera)=>{render(scene,camera);
       const b=opts.canvas.getBoundingClientRect(),project=y=>{const p=new T.Vector3(0,y,0).applyMatrix4(avatar.root.matrixWorld).project(camera);return{x:b.left+(p.x+1)*b.width*.5,y:b.top+(1-p.y)*b.height*.5}};
       const groups=[];world.root.traverse(o=>{if(o.userData.homeCutaway)groups.push({...o.userData.homeCutaway,visible:o.visible})});
       window.visualProbe={...this.info.render,head:project(1.78),feet:project(0),groups};
     };
   }};
   window.testHome=original({...opts,art,THREE:{...T,WebGLRenderer:R}});return window.testHome;
 }};
}"""
def shot(page,name):
    if OUT:
        p=Path(OUT);p.mkdir(parents=True,exist_ok=True);page.screenshot(path=str(p/(name+'.png')))
def settle(page, previous=0):
    page.wait_for_function('(f)=>window.visualProbe?.frame>f',arg=previous,timeout=20000)
    return page.evaluate('visualProbe')
def valid_view(page,probe):
    assert probe['calls']<=250 and probe['triangles']<=15000,probe
    v=page.evaluate('viewInfo')
    dx=v['cameraPosition']['x']-v['target']['x'];dz=v['cameraPosition']['z']-v['target']['z']
    n=(dx*dx+dz*dz)**.5
    for g in probe['groups']:
        expected=g['outer'] and (g['nx']*dx+g['nz']*dz)/n<-.15
        assert g['visible']==expected,(v,g)
    assert sum(g['kind']=='wall' and g['outer'] for g in probe['groups'])==3,probe
    assert sum(g['kind']=='wall' and not g['outer'] for g in probe['groups'])==1,probe
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or None,args=['--no-sandbox','--enable-unsafe-swiftshader','--use-angle=swiftshader','--disable-dev-shm-usage'])
    ctx=browser.new_context(viewport={'width':360,'height':640},has_touch=True,reduced_motion='reduce')
    page=ctx.new_page();errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
    page.goto(URL,wait_until='domcontentloaded',timeout=60000)
    page.evaluate(PROBE)
    page.locator('.pHouse').click()
    page.get_by_role('button',name='My Home',exact=False).click()
    page.locator('.nh-root').wait_for(timeout=20000)
    r=settle(page)
    for w,h in SIZES:
        page.set_viewport_size({'width':w,'height':h})
        page.wait_for_timeout(250)
        r=page.evaluate('visualProbe');valid_view(page,r)
        shot(page,f'home-{w}x{h}')
        # Restore camera orientation and framing after viewing avatar from another side.
        initial=page.evaluate('viewInfo')
        height=abs(r['head']['y']-r['feet']['y'])
        page.get_by_role('button',name='Avatar',exact=True).click()
        portrait=settle(page,r['frame'])
        assert abs(portrait['head']['y']-portrait['feet']['y'])>height*2,(w,h,portrait,height)
        assert portrait['head']['y']>page.locator('.nh-camera').bounding_box()['y']+page.locator('.nh-camera').bounding_box()['height']-20 or w>600,(w,h,portrait)
        assert portrait['feet']['y']<h-60,(w,h,portrait)
        shot(page,f'avatar-{w}x{h}')
        page.get_by_role('button',name='↷',exact=True).click()
        portrait=settle(page,portrait['frame'])
        page.get_by_role('button',name='Explore',exact=True).click()
        r=settle(page,portrait['frame']);restored=page.evaluate('viewInfo')
        assert abs(initial['angle']-restored['angle'])<1e-7 and initial['zoom']==restored['zoom'] and initial['target']==restored['target'],(initial,restored)
        for q in range(4):
            valid_view(page,r)
            if w==962:shot(page,f'tablet-quadrant-{q}')
            page.get_by_role('button',name='↷',exact=True).click();r=settle(page,r['frame'])
        # Zoom and pan; cutaway still depends on viewing direction, not target position.
        page.evaluate('testHome.cameraPan(3,-2);testHome.cameraZoom(1)');r=settle(page,r['frame']);valid_view(page,r)
        page.get_by_role('button',name='Reset camera').click();r=settle(page,r['frame']);valid_view(page,r)
        assert page.evaluate('viewInfo.zoom')==1
        print(f'PASS {w}x{h} camera, avatar portrait/restore and four cutaway quadrants: {r["calls"]} calls / {r["triangles"]} triangles',flush=True)
    page.get_by_role('button',name='Furnish',exact=True).click()
    assert page.locator('.nh-thumbnail').count()==15
    assert page.get_by_role('button',name='Armchair 35 coins').count()==1
    shot(page,'catalog')
    assert not errors,errors
    print('PASS all thirteen local illustrated shop cards; no page errors',flush=True)
    browser.close()
