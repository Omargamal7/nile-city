"""Coordinator UI contract test (neutral engine stub, not final renderer test)."""
import os, tempfile
from pathlib import Path
from playwright.sync_api import sync_playwright
home=Path(__file__).resolve().parents[1]
source='\n'.join((home/f).read_text() for f in ['catalog/items.js','catalog/layout.js','adapter/host.js','ui/index.js'])
stub="""
let state={v:1,items:[],avatar:{x:-2,z:1.75,heading:0,look:{skin:0,hair:0,shirt:0}},serial:0};
let money=7800,stock={},calls=[],ghost=null; const host={snapshot:()=>({state:JSON.parse(JSON.stringify(state)),coins:money,available:{...stock}}),buy(id){if(money<NileHomeCatalog[id].price)return false;money-=NileHomeCatalog[id].price;stock[id]=(stock[id]||0)+1;return true}};
const engine={mount({canvas,emit}){window.calls=calls;return {snapshot:()=>host.snapshot().state,setMode:m=>calls.push(['mode',m]),steer:(x,y)=>calls.push(['steer',x,y]),stopSteer:()=>calls.push(['stop']),resize(){},dispose(){},cameraRotate:n=>calls.push(['rotate',n]),cameraZoom:n=>calls.push(['zoom',n]),cameraPan:(x,y)=>calls.push(['pan',x,y]),walkTo:p=>{calls.push(['walk',p]);return true},pick:(x,y)=>({kind:'floor',x:-2,z:1}),use:(id,a)=>calls.push(['use',id,a]),cancelPreview(){ghost=null},preview:p=>({ok:true,placement:p}),place:p=>{state.serial++;state.items.push({instanceId:'h'+state.serial,...p.placement});stock[p.placement.typeId]--;emit({type:'change'});return true},store(id){state.items=state.items.filter(x=>x.instanceId!==id);return true},changeLook(look){state.avatar.look=look}}}};
window.ui=NileHomeUI.mount(document.querySelector('#app'),{THREE:{},layout:NileHomeLayout,catalog:NileHomeCatalog,art:{},engine,host,onBack(){}});
"""
with tempfile.TemporaryDirectory() as tmp:
 p=Path(tmp)/'index.html';p.write_text('<!doctype html><meta name="viewport" content="width=device-width,initial-scale=1"><style>body{margin:0}'+(home/'ui/home.css').read_text()+'</style><div id="app"></div><script>'+source+stub+'</script>')
 with sync_playwright() as pw:
  exe=os.environ.get('CHROMIUM')
  b=pw.chromium.launch(executable_path=exe,headless=True,args=['--no-sandbox'])
  for w,h in [(360,640),(412,915),(601,962),(962,601),(1366,700)]:
   page=b.new_page(viewport={'width':w,'height':h},has_touch=w<1100)
   errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
   page.goto(p.as_uri())
   joy=page.locator('.nh-joystick');j=joy.bounding_box();stage=page.locator('.nh-stage').bounding_box();assert j and stage
   assert j['x']+j['width']>=stage['x']+stage['width']-20,(w,h,j,stage)
   assert j['width']>=100 and j['height']>=100
   assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
   page.mouse.move(j['x']+j['width']/2,j['y']+j['height']/2);page.mouse.down();page.mouse.move(j['x']+j['width']*.8,j['y']+j['height']*.2);page.mouse.up()
   calls=page.evaluate('calls');assert any(c[0]=='steer' and c[1]>0 and c[2]<0 for c in calls);assert calls[-1][0]=='stop'
   page.get_by_role('button',name='Furnish',exact=True).click();assert joy.is_hidden()
   page.get_by_role('button',name='Velvet sofa 7000 coins').click()
   assert page.locator('.nh-coins').inner_text()=='◉ 800 coins'
   canvas=page.locator('.nh-canvas').bounding_box();page.mouse.click(canvas['x']+canvas['width']*.75,canvas['y']+canvas['height']*.55)
   page.get_by_role('button',name='Place',exact=True).click()
   assert page.evaluate('state.items.length')==1 and page.evaluate('money')==800
   page.get_by_role('button',name='Explore',exact=True).click();assert joy.is_visible()
   assert not errors,errors
   print(f'PASS {w}x{h}: right joystick, diagonal/release, catalog buy/place, mode isolation')
   page.close()
  b.close()
