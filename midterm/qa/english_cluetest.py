"""Real Reading Detective clue hunt: bank-data and production frame regressions.
Run CHROMIUM=/path/to/chromium python3 midterm/qa/english_cluetest.py.
Uses actual school pack questions; no API, user records or live requests.
"""
import json, os, sys
from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT=Path(sys.argv[1]).resolve() if len(sys.argv)>1 else Path(__file__).resolve().parents[2]
R=ROOT/'midterm'
SIZES=[(360,640),(390,664),(800,1280),(1024,768),(1366,768)]
def js(v):return json.dumps(v,ensure_ascii=False).replace('<','\\u003c')
def fixture(bank,raw,src):
    bundle=raw.replace('</head>','<style>'+src['games/club.css']+'</style><script>const clubQuestions='+js(bank)+';\n'+src['games/sound.js']+'\n'+src['games/club.js']+'</script></head>')
    op={'first':False,'id':'g6t1','games':['english-evidence'],'name':'English test','subjects':{'en':{'name':'English'}},'about':{'english-evidence':{'topic':'Reading','title':'Reading Detective'}}}
    return '<!doctype html><meta charset="utf-8"><style>body{margin:0}#top{height:52px}iframe{border:0;width:100%;height:calc(100dvh - 52px);display:block}</style><div id="top"></div><iframe sandbox="allow-scripts"></iframe><script>const bundles='+js({'english-evidence':bundle})+';const openPack='+js(op)+';\n'+src['course.js']+'\nconst store={},shelf=()=>store,saveClub=()=>{},today=()=>"2026-01-01",lessons={},pilotSmall=true,log=[];\n'+src['clubhouse/bank.js']+'\n'+src['door.js']+'''
function go(ids){log.length=0;clubOpen(document.querySelector('iframe'),'english-evidence',{part:ids?{items:ids,label:'Linked lesson',after:'Back to lesson'}:null,on:{school:()=>log.push(['school']),done:()=>log.push(['done']),return:()=>log.push(['return'])}})}
addEventListener('message',e=>{if(e.data?.event==='answer')log.push(['answer',e.data.id,e.data.right])})
</script>'''
MATRIX=r"""async ([items,label])=>{
 const problems=[],expected=[];
 const rect=e=>{const b=e.getBoundingClientRect(),bar=document.querySelector('#clubBar').getBoundingClientRect().bottom,h=innerHeight;return {w:b.width,h:b.height,v:b.width&&b.height?Math.max(0,Math.min(b.bottom,h)-Math.max(b.top,bar))/Math.min(b.height,h-bar):0}};
 const layout=(q,phase)=>{const p=club.probe,answers=[...(p.right||[]),...(p.wrong||[])].map(rect),seen=(p.see||[]).map(rect);if(document.documentElement.scrollWidth>innerWidth+1||answers.some(x=>x.w<44||x.h<43||x.v<.95)||seen[0]?.v<.60||seen[1]?.v<.95)problems.push({label,id:q.id,phase,answers,seen,wide:document.documentElement.scrollWidth-innerWidth})};
 for(let i=0;i<items.length;i++){
  const q=items[i],c=q.visual.clue;paper=q.paper;level=q.tier;round=[q];n=score=0;marks=[];show();
  if(!c){if(document.querySelector('.clue-chip'))problems.push({label,id:q.id,phase:'unexpected clue'});continue}
  const clueGood=i%3!==1,answerGood=i%3!==2;
  layout(q,'clue');
  if(document.querySelector('mark,.best')||document.querySelectorAll('#context .clue-chip').length!==c.options.length)problems.push({label,id:q.id,phase:'early key or missing chips'});
  if(club.probe.right[0].textContent!==c.options[c.answer])problems.push({label,id:q.id,phase:'wrong clue link'});
  let clueBtn=clueGood?club.probe.right[0]:club.probe.wrong[0],wrongText=clueBtn.textContent;clueBtn.click();
  if(club.probe.said||club.probe.id!==q.id||document.querySelectorAll('#context .clue-chip').length!==0)problems.push({label,id:q.id,phase:'early score / incorrect transition'});
  if(document.querySelector('#context .clue-found')?.textContent!==c.options[c.answer])problems.push({label,id:q.id,phase:'wrong highlighted clue'});
  if(!clueGood&&document.querySelector('#context .clue-missed')?.textContent!==wrongText)problems.push({label,id:q.id,phase:'missing wrong clue'});
  if(clueGood&&document.querySelector('#context .clue-missed'))problems.push({label,id:q.id,phase:'unexpected wrong clue'});
  layout(q,'answer');
  if(club.probe.right[0].querySelector('.text')?.textContent!==q.options[q.answer]||document.querySelector('.best'))problems.push({label,id:q.id,phase:'original answer changed or premature solution'});
  (answerGood?club.probe.right[0]:club.probe.wrong[0]).click();
  if(!club.probe.said||!club.probe.next||!document.getElementById('why').textContent.includes(q.hint)||!document.getElementById('why').textContent.includes(c.why))problems.push({label,id:q.id,phase:'answer feedback'});
  await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
  const next=club.probe.next.getBoundingClientRect(),why=club.probe.why.getBoundingClientRect(),vis=Math.max(0,Math.min(why.bottom,next.top)-Math.max(why.top,48))/Math.min(why.height,next.top-48);
  if(document.documentElement.scrollWidth>innerWidth+1||next.bottom>innerHeight+1||next.top<48||vis<.70)problems.push({label,id:q.id,phase:'feedback layout',vis,next:next.bottom,height:innerHeight});
  expected.push(['answer',q.id,clueGood&&answerGood]);
 }
 return {problems,expected}
}"""
def run(raw,banks,src):
 problems=[];checked=0
 with sync_playwright() as pw:
  b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or None,args=['--no-sandbox','--disable-dev-shm-usage','--disable-features=IsolateSandboxedIframes','--single-process','--no-zygote','--disable-gpu'])
  c=b.new_context(viewport={'width':360,'height':640},has_touch=True,reduced_motion='reduce',offline=True)
  page=c.new_page();errors=[];requests=[]
  page.on('pageerror',lambda e:errors.append(str(e)));page.on('request',lambda q:requests.append(q.url) if q.url.startswith('http') else None)
  for grade,bank in banks.items():
   items=bank['items'];clues=[q for q in items if q.get('visual',{}).get('clue')]
   assert clues and {q['paper'] for q in clues}=={1,2}
   for q in clues:
    clue=q['visual']['clue'];ctx=q['visual']['context'];assert all(ctx.count(x)==1 for x in clue['options']);assert q['visual']['evidence']==clue['options'][clue['answer']]
    spans=sorted((ctx.index(x),ctx.index(x)+len(x)) for x in clue['options']);assert all(a[1]<=b[0] for a,b in zip(spans,spans[1:]))
   page.goto('about:blank');page.set_content(fixture(bank,raw,src));page.evaluate('store.sound=false;go(null)')
   fr=page.frames[-1];fr.locator('[data-paper="1"]').wait_for();fr.locator('[data-paper="1"]').tap()
   for w,h in SIZES:
    page.set_viewport_size({'width':w,'height':h});page.evaluate('log.length=0')
    out=fr.evaluate(MATRIX,[items,f'{grade}-{w}x{h}']);page.wait_for_timeout(30)
    expected=out['expected'];got=page.evaluate('log.filter(x=>x[0]==="answer")')
    assert got==expected,(grade,w,h,got[:3],expected[:3],len(got),len(expected))
    problems+=out['problems'];checked+=len(expected)
    print('MATRIX',grade,w,h,len(expected),'clue+answer rounds, findings',len(out['problems']),flush=True)
   # Actual touch navigation via paper menu and linked lesson's ordered two-stage round.
   page.set_viewport_size({'width':360,'height':640})
   selected=[next(q for q in clues if q['paper']==p) for p in (1,2)]
   page.evaluate('(ids)=>go(ids)',[q['id'] for q in selected]);fr=page.frames[-1]
   for j,q in enumerate(selected):
    fr.locator('.clue-chip').first.wait_for()
    if j==0:fr.locator('.clue-chip').filter(has_text=q['visual']['clue']['options'][q['visual']['clue']['answer']]).tap()
    else:fr.locator('.clue-chip').filter(has_text=q['visual']['clue']['options'][(q['visual']['clue']['answer']+1)%len(q['visual']['clue']['options'])]).tap()
    fr.locator('#choices .choice').nth(q['answer']).tap()
    fr.locator('#next').tap()
   page.wait_for_timeout(40)
   assert page.evaluate('log.filter(x=>x[0]==="answer")')==[['answer',selected[0]['id'],True],['answer',selected[1]['id'],False]]
   assert fr.evaluate('club.probe.over')
   fr.locator('.cbSchool').tap();page.wait_for_timeout(30);assert ['school'] in page.evaluate('log')
  b.close()
 assert not errors and not requests,(errors,requests)
 print('TOTAL',checked,'clue rounds; issues',len(problems))
 for p in problems[:25]:print(json.dumps(p))
 assert not problems
def main():
 raw=(R/'games/english-evidence.html').read_text()
 banks={g:json.loads((R/'packs'/g/'games/english-evidence.json').read_text()) for g in ['g5t1','g6t1']}
 src={p:(R/p).read_text() for p in ['games/club.css','games/club.js','games/sound.js','course.js','door.js','clubhouse/bank.js']}
 run(raw,banks,src)
if __name__=='__main__':main()
