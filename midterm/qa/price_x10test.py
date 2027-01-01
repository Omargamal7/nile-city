BASELINE = {'grass': 50, 'earth': 50, 'sand': 50, 'water': 50, 'stone': 100, 'wood': 100, 'mud-brick': 100, 'glass': 100, 'lamp': 200, 'fence': 200, 'limestone': 200, 'gold-block': 200, 'papyrus': 150, 'lotus': 150, 'sunflower': 150, 'tomato-plant': 150, 'clover': 150, 'palm-tree': 400, 'mango-tree': 400, 'cotton-plant': 400, 'wheat': 400, 'chicken': 600, 'duck': 600, 'pigeon': 600, 'rabbit': 600, 'cat': 1200, 'goat': 1200, 'donkey': 1200, 'turtle': 1200, 'camel': 2500, 'ibis': 2500, 'buffalo': 2500, 'horse': 2500, 'match-ball': 500, 'boots-shelf': 500, 'corner-flag': 500, 'scoreboard': 500, 'locker-bench': 500, 'trophy-cabinet': 1500, 'tactics-board': 1500, 'clay-pot': 500, 'papyrus-scroll': 500, 'stone-tools': 500, 'model-boat': 500, 'model-pyramid': 1500, 'lighthouse-model': 1500, 'juice-stand': 500, 'menu-board': 500, 'table-and-chairs': 500, 'bread-oven': 500, 'neon-sign': 1500, 'delivery-bike': 1500, 'first-aid-box': 500, 'weighing-scale': 500, 'skeleton-model': 500, 'water-cooler': 500, 'x-ray-screen': 1500, 'exercise-bike': 1500, 'red-kit': 800, 'blue-kit': 800, 'goalkeeper-kit': 800, 'doctor-coat': 800, 'chef-hat': 800, 'explorer-hat': 800, 'golden-boots': 2000, 'captain-armband': 2000, 'table-football': 1500, 'framed-shirt': 500, 'winged-scarab': 1500, 'senet-game': 500, 'koshary-cart': 500, 'jukebox': 1500, 'microscope-bench': 500, 'dna-model': 1500, 'lotus-jacket': 2000, 'pharaoh-headdress': 2000, 'trail-boots': 800, 'fennec-fox': 2500, 'space-helmet': 2000, 'home-sofa': 700, 'home-bed': 650, 'home-table': 300, 'home-chair': 350, 'home-bench': 350, 'home-swing': 1200, 'home-flowers': 250, 'home-pool': 6500, 'home-jacuzzi': 9000, 'home-sphynx': 15000, 'home-kitchen': 1800, 'home-plant': 200, 'home-lamp': 250, 'home-shelf': 450, 'home-rug': 200, 'home-desk-modern': 550, 'home-arc-modern': 400, 'home-console-vintage': 550, 'home-chaise-vintage': 800, 'home-lantern-egypt': 300, 'home-inlay-egypt': 500, 'home-vase-egypt': 250, 'home-beanbag-cozy': 400, 'home-bear-cozy': 350, 'home-cabinet-cozy': 450, 'home-herbs-outdoor': 350, 'home-bistro-outdoor': 300, 'home-reef': 1800, 'home-orbit': 1250, 'home-keys': 1500, 'home-pendulum': 850, 'home-felucca': 750, 'home-hearth': 1300, 'home-camp': 650, 'home-cascade': 2200, 'finish-walls': 800, 'finish-floor': 650, 'finish-windows': 450, 'finish-curtains': 350}
# Synthetic guest contexts only. Verify actual grade entry builds against pinned pre-change catalogue.
import os
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or None,args=['--no-sandbox','--enable-unsafe-swiftshader','--use-angle=swiftshader','--disable-dev-shm-usage'])
 for grade in (5,6):
  html=Path(os.getenv(f'NILE_HOME_G{grade}_HTML',str(root/'site'/('index.html' if grade==5 else 'g6t1/index.html')))).resolve()
  c=b.new_context(service_workers='block');page=c.new_page()
  url='https://nilecity.pages.dev'+('/' if grade==5 else '/g6t1/')
  c.route('**/*',lambda r:r.fulfill(status=200,content_type='text/html',body=html.read_bytes()) if r.request.url==url else r.abort())
  page.goto(url,wait_until='domcontentloaded')
  actual=page.evaluate("Object.fromEntries([...clubThings,...Object.values(NileHomeCatalog),...NileHomeFinishes].map(x=>[x.id,x.price]))")
  assert actual=={k:v*10 for k,v in BASELINE.items()},(grade,actual)
  page.evaluate("()=>{const h=shelf().house??={};h.coins=137;h.own={'match-ball':1,'chicken':1,'grass':4};h.put={'pitch:1':'match-ball'};h.wear={};h.q={};h.m={};h.day={};saveClub()}")
  page.reload(wait_until='domcontentloaded')
  assert page.evaluate("clubBank.coins===137 && clubBank.own['match-ball']===1 && clubBank.put['pitch:1']==='match-ball'")
  out=page.evaluate("""()=>{
   const rows=[...clubThings,...Object.values(NileHomeCatalog),...NileHomeFinishes],h=clubBank.homeHost();h.snapshot();
   const results=[];
   for(const r of rows){
    const b=shelf().house;
    if(r.id.startsWith('finish-')){
      delete b.own[r.id];delete b.put['finish:'+r.slot];
      b.coins=r.price-1;if(h.setDecor(r.id,true)||b.coins!==r.price-1)throw Error('finish refusal '+r.id);
      b.coins=r.price;if(!h.setDecor(r.id,true)||b.coins!==0)throw Error('finish debit '+r.id);
      if(!h.setDecor(r.id,false)||!h.setDecor(r.id,true)||b.coins!==0)throw Error('finish reuse '+r.id);
    }else{
      delete b.own[r.id];b.coins=r.price-1;
      if(clubBank.buy(r.id)||b.coins!==r.price-1)throw Error('refusal '+r.id);
      b.coins=r.price;if(!clubBank.buy(r.id)||b.coins!==0||b.own[r.id]!== (r.many||1))throw Error('debit '+r.id);
    }
    results.push(r.id);
   }
   return results;
  }""")
  assert len(out)==118
  page.evaluate("()=>{shelf().house.coins=119999;saveClub()}")
  assert not page.evaluate('clubBank.homeHost().expandGarden()')
  assert page.evaluate('clubBank.coins')==119999
  page.evaluate('shelf().house.coins=120000;saveClub()')
  assert page.evaluate('clubBank.homeHost().expandGarden()')
  assert page.evaluate('clubBank.coins')==0
  assert not page.evaluate('clubBank.homeHost().expandGarden()')
  page.reload(wait_until='domcontentloaded')
  assert page.evaluate('clubBank.homeHost().gardenOffer().unlocked && clubBank.coins===0')
  print(f'PASS Grade {grade}: exact 118 prices, refusal and exact debit of each, free finish reuse, old save and garden reload',flush=True)
  c.close()
 b.close()
