"""Garden art regression: visible crop-sized bed furrows and low hedge outside every walkable point."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

URL=os.getenv('NILE_HOME_TEST_URL',(Path(__file__).resolve().parents[2]/'midterm/build/g6t1/index.html').as_uri())
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or None,args=[
        '--no-sandbox','--enable-unsafe-swiftshader','--use-angle=swiftshader','--disable-dev-shm-usage'])
    ctx=browser.new_context(offline=True)
    page=ctx.new_page()
    errors=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.goto(URL,wait_until='domcontentloaded',timeout=60000)
    data=page.evaluate("""()=>{
        const T=NileHomeThree,A=NileHomeArt,layout=NileHomeLayout;
        const before=JSON.stringify(layout),z=layout.zones.find(z=>z.id==='garden'),soil=layout.zones.find(z=>z.id==='planting');
        const w=z.xMax-z.xMin,d=z.zMax-z.zMin,world=A.createWorld(T,layout,{level:'balanced',shadows:false,reducedMotion:true});
        world.root.updateMatrixWorld(true);
        try{
            const boxes=world.root.children.filter(o=>o.isGroup).map(o=>new T.Box3().setFromObject(o));
            // The continuous outer hedge is the broad, low group; it must not
            // intrude into the walkable garden or block the view of the avatar.
            const hedge=boxes.find(b=>b.max.x-b.min.x>w*.9&&b.min.z>=z.zMax-.001&&b.max.y-b.min.y<.65);
            let floor;
            world.root.traverse(o=>{
                if(o.isMesh&&o.geometry.type==='PlaneGeometry'&&
                    Math.abs(o.geometry.parameters.width-w)<.001&&Math.abs(o.geometry.parameters.height-d)<.001&&
                    Math.abs(o.position.y)<.001)floor=o;
            });
            if(!floor||!soil||!hedge)return {error:'garden ground or continuous outside hedge missing'};
            const canvas=floor.material.map.image,ct=canvas.getContext('2d'),sc=canvas.width/w,sy=canvas.height/d;
            const bx=(soil.xMin-z.xMin)*sc,bw=(soil.xMax-soil.xMin)*sc;
            const by=(soil.zMin-z.zMin)*sy,bh=(soil.zMax-soil.zMin)*sy;
            const luma=(x,y)=>{const [r,g,b]=ct.getImageData(Math.round(x),Math.round(y),1,1).data;return .2126*r+.7152*g+.0722*b};
            // Stable across minor texturing changes: each of the crop-sized visible
            // ridges must be appreciably brighter than its neighboring valley.
            const contrasts=[];
            const rows=Math.floor((soil.xMax-soil.xMin)/NileHomeCatalog['home-flowers'].footprint.w);
            for(let i=0;i<rows;i++){
                const a=bx+bw*i/rows,fw=bw/rows;
                let total=0;
                for(const t of [.3,.4,.5,.6,.7])total+=luma(a+fw*.44,by+bh*t)-luma(a+fw*.04,by+bh*t);
                contrasts.push(total/5);
            }
            return {contrasts,rows,hedge:{minZ:hedge.min.z,maxY:hedge.max.y,minX:hedge.min.x,maxX:hedge.max.x},garden:z,layoutUnchanged:before===JSON.stringify(layout)};
        }finally{world.dispose()}
    }""")
    assert 'error' not in data,data
    assert data['layoutUnchanged'] and not errors,(data,errors)
    assert min(data['contrasts'])>15 and data['rows']==3,data
    assert data['garden']['zMax']==9.6,data
    h,z=data['hedge'],data['garden']
    assert h['minZ']>=z['zMax']-.001 and h['maxY']<=.6 and h['minX']>=z['xMin']-.15 and h['maxX']<=z['xMax']+.15,data
    print('PASS baked soil contrast and continuous non-occluding outside hedge:',data,flush=True)
    browser.close()
