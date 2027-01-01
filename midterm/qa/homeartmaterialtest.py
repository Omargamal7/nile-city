"""Procedural Home materials, actual bundled art. Verify daylight is tied to openings,
not arbitrary painted rectangles; no extra geometry/hit surfaces are required.
"""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[2]
URL=os.getenv('NILE_HOME_TEST_URL',(ROOT/'midterm/build/g6t1/index.html').as_uri())
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or None,args=['--no-sandbox','--single-process','--no-zygote','--enable-unsafe-swiftshader','--use-angle=swiftshader','--disable-dev-shm-usage'])
    page=b.new_page();page.goto(URL,wait_until='domcontentloaded')
    evidence=page.evaluate("""()=>{
      const T=NileHomeThree,L=NileHomeLayout,Q={level:'balanced',shadows:false,reducedMotion:true},tracker={t:t=>t};
      const zones=L.zones.filter(z=>z.surface!==false),walls=L.walls,checks=[];
      const diff=(a,b)=>{const W=a.width,H=a.height,aa=a.getContext('2d').getImageData(0,0,W,H).data,bb=b.getContext('2d').getImageData(0,0,W,H).data;let n=0,xx=0,yy=0,brightness=0;
        for(let y=0;y<H;y+=2)for(let x=0;x<W;x+=2){const i=(y*W+x)*4,da=aa[i]+aa[i+1]+aa[i+2]-bb[i]-bb[i+1]-bb[i+2];if(Math.abs(da)>12){n++;xx+=x;yy+=y;brightness+=da/3}}
        return {ratio:n/Math.ceil(W/2)/Math.ceil(H/2),center:n?[xx/n/W,yy/n/H]:null,brightness:n?brightness/n:0}};
      for(const z of zones){const blank=homeZoneSurface(T,tracker,z,[]),full=homeZoneSurface(T,tracker,z,walls);let q=diff(full.image,blank.image),used=[];
        for(const wall of walls)for(const o of wall.openings||[]){if(o.bottom<=.1)continue;const one=homeZoneSurface(T,tracker,z,[{...wall,openings:[o]}]),d=diff(one.image,blank.image);if(d.ratio>.005)used.push(d);one.dispose()}
        blank.dispose();full.dispose();checks.push({zone:z.id,...q,used})}
      const world=NileHomeArt.createWorld(T,L,Q),curtain=[];world.root.traverse(m=>{const i=m.material?.map?.image;if(i?.width===64&&i?.height===128)curtain.push({uv:m.geometry.attributes.uv?.count||0,positions:m.geometry.attributes.position.count})});world.dispose();
      const items=[];for(const type of ['home-sofa','home-bed']){const item=NileHomeArt.createItem(T,type,NileHomeCatalog[type],Q),maps=new Set(),alpha=[],colors=[];
       item.root.traverse(m=>{const i=m.material?.map?.image;if(m.material?.color)colors.push(m.material.color.getHex());if(i?.width===96&&i?.height===96)maps.add(i);if(i?.width===128&&i?.height===128&&m.material.transparent){const x=i.getContext('2d');alpha.push([x.getImageData(64,64,1,1).data[3],x.getImageData(0,0,1,1).data[3]])}});
       items.push({type,maps:maps.size,alpha,colors});item.dispose()}
      const rug=NileHomeArt.createItem(T,'home-rug',NileHomeCatalog['home-rug'],Q),rugColors=[];
      rug.root.traverse(m=>{const i=m.material?.map?.image;if(i?.width===512&&i?.height===256)rugColors.push(m.material.color.getHex())});rug.dispose();
      return {checks,curtain,items,rugColors};
    }""")
    for row in evidence['checks']:
        if row['zone'] in ('living','bedroom'):
            assert row['ratio']>.025 and row['brightness']>3 and len(row['used'])==2,row
            assert all(c['ratio']>.01 and c['brightness']>3 and all(.02<v<.98 for v in c['center']) for c in row['used']),row
        else:assert row['ratio']==0 and not row['used'],row
    assert len(evidence['curtain'])>=4 and all(m['uv']==m['positions']>0 for m in evidence['curtain']),evidence['curtain']
    for item in evidence['items']:
        assert item['maps']>=2 and item['alpha'] and all(center>135 and edge==0 for center,edge in item['alpha']),item
    sofa=next(item for item in evidence['items'] if item['type']=='home-sofa')
    assert {0x41979c,0x88c4ba}.issubset(sofa['colors']),sofa
    assert len(sofa['alpha'])==2 and sofa['alpha'][0][0]<sofa['alpha'][1][0],sofa
    assert evidence['rugColors']==[0xffffff],evidence['rugColors']
    print('PASS real opening-aligned baked daylight and original shaded materials:',evidence,flush=True)
    b.close()
