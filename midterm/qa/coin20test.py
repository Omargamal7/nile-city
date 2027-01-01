"""Actual built browser: 20x new rewards, legacy caps/balances and signed cumulative receipts.
Run build.py and midterm/web_build.py first; mock API only, no real accounts.
"""
import json,os,re
from pathlib import Path
from urllib.parse import urlparse,parse_qs
from playwright.sync_api import sync_playwright
from accounttest import MockBackend,route_app,ui_auth,wait_for,CANONICAL,API_G5,API_G6
R=Path(__file__).resolve().parents[2]/'midterm/site'
def compact(p):
    pixel='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+qX2cAAAAASUVORK5CYII='
    return re.sub(r'data:image/[^;]+;base64,[A-Za-z0-9+/=]{1000,}',pixel,p.read_text()).encode()
class Rewards(MockBackend):
    def __init__(self):
        super().__init__();self.totals={5:7,6:7}
    def handle(self,route):
        req=route.request;u=req.url;grade=5 if u.startswith(API_G5) else 6
        if req.method=='GET' and urlparse(u).path.endswith('/rewards'):
            p=self.auth({k.lower():v for k,v in req.headers.items()},grade)
            assert p and parse_qs(urlparse(u).query)['profile']==[p['id']]
            t=self.totals[grade]
            route.fulfill(status=200,headers={'Access-Control-Allow-Origin':CANONICAL,'Content-Type':'application/json','Cache-Control':'no-store'},body=json.dumps({'available':True,'receipt':{'profile':p['id'],'grade':grade,'total':t,'proof':'a'*64}}));return
        return super().handle(route)
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or None,args=['--no-sandbox'])
    c=b.new_context(viewport={'width':390,'height':664},has_touch=True,service_workers='block',reduced_motion='reduce')
    backend=Rewards();leaks=[];errors=[];route_app(c,backend,compact(R/'index.html'),leaks,compact(R/'g6t1/index.html'));p=c.new_page();p.on('pageerror',lambda e:errors.append(str(e)))
    for grade,game,id in [(5,'kit','ar05'),(6,'cargo-kingdom','m615')]:
        url=CANONICAL+('/' if grade==5 else '/g6t1/');p.goto(url)
        assert p.evaluate('gradeGuestHost&&clubBank.coins===0')
        p.evaluate("""([game,id])=>{let h=shelf().house;h.coins=137;h.day={date:today(),coins:149,q:{},games:{},run:0};h.q[clubBank.key(game,'historic')]={right:today()};h.day.q[clubBank.key(game,'historic')]=1;h.lessonAwards={[openPack.id+'/'+id]:{half:true}};h.m['any-daily-row-4']={n:4,ready:true,got:today(),date:today()};saveClub()}""",[game,id])
        assert p.evaluate('clubBank.coins===137&&shelf().house.day.coins===149')
        p.evaluate('saveClub()');p.reload();assert p.evaluate('clubBank.coins===137&&shelf().house.day.coins===149&&saveSound(shelf())')
        assert not p.evaluate("clubBank.claim('any-daily-row-4')")
        p.evaluate("houseOpen('missions');houseSetMFilter('*')")
        taken=p.locator('.hMCard.hDone').filter(has_text='Four Straight')
        assert taken.locator('.hGive').inner_text()=='Reward taken' and p.evaluate('clubBank.coins')==137
        assert p.evaluate("g=>clubBank.answer({game:g,id:'historic',right:true,ms:3000})",game)==0
        assert p.evaluate("g=>clubBank.answer({game:g,id:'last',right:true,ms:3000})",game)==20
        assert p.evaluate("g=>clubBank.answer({game:g,id:'cap',right:true,ms:3000})",game)==0
        assert p.evaluate('clubBank.coins===157&&shelf().house.day.coins===150')
        assert p.evaluate("id=>clubBank.lessonAward(id,'half')",id)==0
        assert p.evaluate("id=>clubBank.lessonAward(id,'finish')",id)==200
        assert p.evaluate("id=>clubBank.lessonAward(id,'finish')",id)==0
        p.evaluate("saveClub();shelf().house.day.date='2020-01-01'")
        assert p.evaluate("g=>clubBank.answer({game:g,id:'new',right:true,ms:3000})",game)==100
        # A still-open old offline build adds legacy units and legacy wallet cash;
        # its envelope remains fully compatible with the new cap accounting.
        before=p.evaluate('clubBank.coins')
        p.evaluate("""g=>{let h=shelf().house,k=clubBank.key(g,'old-client');h.day.coins+=3;h.coins+=3;h.day.q[k]=1;h.q[k]={right:today()};saveClub()}""",game)
        p.reload();assert p.evaluate('clubBank.coins')==before+3 and p.evaluate('shelf().house.day.coins')==8
        assert p.evaluate("g=>clubBank.answer({game:g,id:'old-client',right:true,ms:3000})",game)==0
        assert p.evaluate("g=>clubBank.answer({game:g,id:'miss',right:false,ms:3000})",game)==0
        assert p.evaluate("g=>clubBank.answer({game:g,id:'miss',right:true,ms:3000})",game)==60
        assert p.evaluate("g=>clubBank.answer({game:g,id:'quick',right:true,ms:50})",game)==0
        assert p.evaluate("g=>clubBank.answer({game:g,id:'help',right:true,help:true,ms:3000})",game)==0
        assert p.evaluate("g=>clubBank.answer({game:g,id:'new',right:true,ms:3000})",game)==0
        p.evaluate("g=>{shelf().house.q[clubBank.key(g,'recall')]={right:'2020-01-01'}}",game)
        assert p.evaluate("g=>clubBank.answer({game:g,id:'recall',right:true,ms:3000})",game)==200
        assert p.evaluate("g=>clubBank.answer({game:g,id:'row2',right:true,ms:3000})",game)==100
        # Mission amounts remain based on exact source entries; claimed once.
        m=p.evaluate("()=>clubBank.missions().find(m=>m.id==='any-row-2')")
        assert m['give']['coins']==200 and m['ready']
        p.evaluate("houseOpen('missions')");assert '200 coins' in p.locator('.house').inner_text()
        before=p.evaluate('clubBank.coins');assert p.evaluate("clubBank.claim('any-row-2')") and not p.evaluate("clubBank.claim('any-row-2')")
        assert p.evaluate('clubBank.coins')==before+200
        assert p.evaluate("clubThings.find(t=>t.id==='locker-bench').price")==5000
        p.evaluate('shelf().house.coins+=4500;saveClub()');before=p.evaluate('clubBank.coins');assert p.evaluate("clubBank.buy('locker-bench')")
        assert p.evaluate('clubBank.coins')==before-5000
        # A new day has exactly 30 first-answer rewards, no extra at #31.
        p.evaluate("shelf().house.day.date='2020-01-01'")
        earned=p.evaluate("g=>Array.from({length:31},(_,i)=>clubBank.answer({game:g,id:'fresh-'+i,right:true,ms:3000}))",game)
        assert earned==[100]*30+[0] and p.evaluate('shelf().house.day.coins')==150
        assert p.evaluate('saveSound(shelf())')
        print('PASS Grade',grade,'legacy wallet and cap units unchanged/reload, old marker, all local payouts and mission/purchase guards',flush=True)
        # Account receipt is cumulative and already scaled server-side. Never multiply it.
        p.evaluate('home()');p.locator('#naStatusBtn').wait_for()
        ui_auth(p,'login',grade,'synth-g'+str(grade),'pass-g'+str(grade)+'-test')
        wait_for(p,"NileAccount.isSignedIn()&&!NileAccount.getState().dirty",timeout=30000)
        if p.locator('#nileAcctDialog').is_visible():p.locator('#nileAcctDialog .na-close').click()
        p.evaluate('NileAccount.syncNow()');wait_for(p,'clubBank.coins===7&&!NileAccount.getState().dirty',timeout=30000)
        backend.totals[grade]=107;p.evaluate('NileAccount.syncNow()');wait_for(p,'clubBank.coins===107&&!NileAccount.getState().dirty',timeout=30000)
        assert p.evaluate("g=>clubBank.answer({game:g,id:'account-earn',right:true,ms:3000})",game)==100
        backend.totals[grade]=167;p.evaluate('NileAccount.syncNow()');wait_for(p,'clubBank.coins===267&&!NileAccount.getState().dirty',timeout=30000)
        p.reload();wait_for(p,'NileAccount.isSignedIn()&&clubBank.coins===267',timeout=30000)
        p.evaluate('NileAccount.syncNow()');wait_for(p,'!NileAccount.getState().dirty');assert p.evaluate('clubBank.coins')==267
        assert p.evaluate("g=>clubBank.studyCredit({profile:'foreign',grade:g,total:900,proof:'b'.repeat(64)})",grade)==0
        assert backend.saves[(grade,'child-'+str(grade))]['data']['all']['house']['studyCredits']['total']==167
        assert backend.saves[(grade,'child-'+str(grade))]['data']['all']['house']['coins']==267
        p.evaluate('NileAccount.signOut()');wait_for(p,'!NileAccount.isSignedIn()')
        assert p.evaluate('clubBank.coins')!=267
        print('PASS Grade',grade,'old receipt7, +100 then +60 signed delta, mixed local game +100, reload/retry, profile boundary',flush=True)
    assert not leaks and not errors,(leaks,errors);b.close()
print('20x reward matrix complete')
