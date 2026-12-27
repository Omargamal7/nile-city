"""Grade 6 science actual touchscreen and mobile readability regression.
Serve the Grade 6 lite HTML and set NILE_URL and CHROMIUM as usual.
No accounts or production writes. Exercises all question states and real tap
targets on 360x640 and 390x844, including the formerly blocked kidney."""
from playwright.sync_api import sync_playwright
from pathlib import Path
import json,os,shutil
paths=sorted((Path(__file__).resolve().parents[1]/'packs/g6t1/lessons').glob('g6sc*/lesson.json'));assert len(paths)>=22
issues=[];checks=[]
measure='''()=>{const stage=document.querySelector('.pkStage'),prompt=document.querySelector('.pkSay'),els=lessonPath[0]?[lessonPath[0].right,...lessonPath[0].wrong]:[];function vis(e){let r=e.getBoundingClientRect(),x=Math.min(innerWidth,r.right)-Math.max(0,r.left),y=Math.min(innerHeight,r.bottom)-Math.max(0,r.top);return {x:r.x,y:r.y,w:r.width,h:r.height,f:Math.max(0,x)*Math.max(0,y)/(r.width*r.height||1)}};let labels=[...stage.querySelectorAll('text')].filter(e=>{let r=e.getBoundingClientRect();if(!r.width||!r.height)return false;for(let a=e;a&&a!==stage;a=a.parentElement){let s=getComputedStyle(a);if(s.display==='none'||s.visibility==='hidden'||parseFloat(s.opacity)<.15)return false;}return true}).map(e=>{let s=getComputedStyle(e),m=e.getScreenCTM();return {label:e.textContent,stroke:s.stroke,size:Math.round(parseFloat(s.fontSize)*(m?.a||1)*10)/10}});return {stage:vis(stage),prompt:vis(prompt),targets:els.map(e=>({id:e.id,tag:e.tagName,disabled:e.disabled,rect:vis(e),hit:document.elementFromPoint(e.getBoundingClientRect().x+e.getBoundingClientRect().width/2,e.getBoundingClientRect().y+e.getBoundingClientRect().height/2)?.closest('button')===e})),labels,promptText:prompt.textContent}}'''
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or shutil.which('chromium'),args=['--no-sandbox'])
 for w,h in [(360,640),(390,844)]:
  p=b.new_page(viewport={'width':w,'height':h},has_touch=True,reduced_motion='reduce');errors=[];p.on('pageerror',lambda e:errors.append(str(e)));p.goto(os.getenv('NILE_URL','http://127.0.0.1:3000/').rstrip('/')+'/Nile-City-Two-Lessons.html',timeout=90000);p.context.set_offline(True)
  for path in paths:
   id=path.parent.name.split('-')[0];j=json.loads(path.read_text());steps=[s for s in j['steps'] if s.get('tap') or s.get('choices')]
   for s in steps:
    step=s['name'];p.evaluate(f"pairStop();lessonStart('{id}','{step}')");p.wait_for_function('()=>lessonPath.length>0',timeout=15000);d=p.evaluate(measure)
    bad=[t for t in d['labels'] if t['stroke']!='none'];tiny=[t for t in d['labels'] if t['size']<7.5]
    if bad:issues.append((w,id,step,'stroked',bad))
    if tiny:issues.append((w,id,step,'tiny',tiny))
    if d['stage']['f']<.60 or d['prompt']['f']<.95:issues.append((w,id,step,'picture/prompt',d['stage']['f'],d['prompt']['f']))
    if any(t['rect']['w']<43.5 or t['rect']['h']<43.5 or t['rect']['f']<.95 or not t['hit'] for t in d['targets']):issues.append((w,id,step,'targets',d['targets']))
    if s.get('tap'):
     t=d['targets'][0];r=t['rect'];assert t['tag']=='BUTTON' and not t['disabled'] and t['hit'],(w,id,step,t)
     # Reproduce exact visible left kidney location specifically, plus normal tap-target center everywhere else.
     if id=='g6sc10':
      x=d['stage']['x']+140*d['stage']['w']/560;y=d['stage']['y']+108*d['stage']['h']/300
      hit=p.evaluate('([x,y])=>document.elementFromPoint(x,y)?.closest("button")?.id',[x,y]);assert hit=='kidney',(w,hit)
     else:x=r['x']+r['w']/2;y=r['y']+r['h']/2
     p.touchscreen.tap(x,y);p.wait_for_function('()=>lessonPath.length===0',timeout=10000);checks.append((w,id,step,'actual touch advanced'))
    else:checks.append((w,id,step,'question target checked'))
  assert not errors,errors;p.close()
 print('TOTAL',len(checks),'TAP',sum(c[-1]=='actual touch advanced' for c in checks),'QUESTION',sum(c[-1]=='question target checked' for c in checks));print('ISSUES',json.dumps(issues,ensure_ascii=False));print('KIDNEY', [c for c in checks if c[1]=='g6sc10' and c[-1]=='actual touch advanced']);b.close();assert not issues,issues
