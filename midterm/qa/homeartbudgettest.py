"""15-item fully visible renderer budget regression from a real built game."""
import os
from playwright.sync_api import sync_playwright
from pathlib import Path
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.getenv('CHROMIUM') or None,args=['--no-sandbox','--single-process','--no-zygote','--enable-unsafe-swiftshader','--use-angle=swiftshader','--disable-dev-shm-usage'])
 page=b.new_page();page.goto(os.getenv('NILE_HOME_TEST_URL',(Path(__file__).resolve().parents[2]/'midterm/build/g6t1/index.html').as_uri()),wait_until='domcontentloaded')
 data=page.evaluate("""()=>{
 const T=NileHomeThree,A=NileHomeArt,Q={dpr:1,level:'balanced',shadows:false,reducedMotion:true},c=document.createElement('canvas'),r=new T.WebGLRenderer({canvas:c,antialias:true}),s=new T.Scene(),camera=new T.OrthographicCamera(-15,15,15,-15,.1,100);
 r.setSize(960,640);s.add(new T.HemisphereLight(0xfff2de,0x5a6e84,1),new T.DirectionalLight(0xffe9cc,2.35));
 const world=A.createWorld(T,NileHomeLayout,Q),avatar=A.createAvatar(T,{skin:1,hair:1,shirt:2},Q);s.add(world.root,avatar.root);
 const ids=[...Object.keys(NileHomeCatalog),'home-sofa','home-bed','home-table','home-chair','home-bench','home-plant'].slice(0,15);
 const items=ids.map((id,i)=>{const m=A.createItem(T,id,NileHomeCatalog[id],Q);m.root.position.set(-4.8+(i%5)*2.4,0,-2.8+Math.floor(i/5)*3.1);s.add(m.root);return m});
 s.traverse(x=>{if(x.isMesh)x.frustumCulled=false});const result=[];
 for(let q=0;q<4;q++){const a=Math.PI/4+q*Math.PI/2;camera.position.set(Math.sin(a)*16,10.9,Math.cos(a)*16);camera.lookAt(0,.7,0);world.setView({cameraPosition:camera.position,target:{x:0,y:.7,z:0}});r.render(s,camera);result.push({...r.info.render})}
 for(const m of items)m.dispose();avatar.dispose();world.dispose();r.dispose();return result
 }""")
 print(data)
 assert all(x['triangles']<=15000 and x['calls']<=250 for x in data),data
 b.close()
