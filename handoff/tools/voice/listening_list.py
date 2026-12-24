"""Makes one page on which an adult checks new Arabic recordings before the child hears them.
  python3 handoff/tools/voice/listening_list.py out.html ss03b ar01      every Arabic line of these lesson folders
  python3 handoff/tools/voice/listening_list.py out.html sunny ss03b     single lines of midterm/pilot/arabic.txt too
  python3 handoff/tools/voice/listening_list.py out.html "Exam pages.txt"  any recordings: one audio file name, a bar and its words on each line
"""
import base64,html,sys
from pathlib import Path
root=Path(__file__).resolve().parents[3];mid=root/'midterm/packs/g5t1'
def pairs(p):return [l.split('|',1) for l in p.read_text().splitlines() if '|' in l and not l.startswith('#')]
shared=dict(pairs(mid/'pilot/arabic.txt'));out,*ids=sys.argv[1:];body='';n=0
for i in ids:
 file=Path(i) if i.endswith('.txt') else None
 folder=None if file else next(iter(mid.glob(f'lessons/{i}-*')),None)
 rows=pairs(file) if file else pairs(folder/'ar.txt') if folder else [(i,shared[i])]
 title=file.stem if file else folder.name.split('-',1)[1].replace('-',' ') if folder else 'One recording from an older game, now used in a lesson'
 body+=f'<h2>{html.escape(title)}</h2><p><button class="run">Play them all</button><button class="ok">The rest are good</button></p>'
 for k,text in rows:
  n+=1;clip=base64.b64encode((mid/f'audio/{k if file else "ar-pilot-"+k}.mp3').read_bytes()).decode()
  body+=f'<section><p class="ar" lang="ar" dir="rtl">{html.escape(text)}</p><p>{n}</p><audio controls preload="metadata" src="data:audio/mpeg;base64,{clip}"></audio><div><button data-v="good">Good</button><button data-v="WRONG">Wrong</button></div></section>'
Path(out).write_text('''<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Listening list</title><style>
body{font:17px/1.45 system-ui,sans-serif;max-width:640px;margin:0 auto;padding:16px;color:#1b2b4b;background:#fff}h1{font-size:24px}h2{font-size:19px;margin:28px 0 8px}section{border:1px solid #c9d1e0;border-radius:12px;padding:12px;margin:10px 0}.now{outline:4px solid #f0940f}.bar{position:sticky;top:0;background:#fff;padding:10px 0;border-bottom:1px solid #c9d1e0;font-weight:600}.ar{font-size:28px;line-height:1.9;margin:0}p{margin:6px 0}audio{width:100%;margin:8px 0}button{font:inherit;min-height:46px;padding:0 20px;margin-right:8px;border:2px solid #1b2b4b;border-radius:10px;background:#fff;color:#1b2b4b}button.on{background:#1b2b4b;color:#fff}textarea{width:100%;box-sizing:border-box;font:inherit;height:110px}</style>
<h1>Listening list</h1><p>For an adult. Please finish it before the child opens these lessons. Play each recording and compare it with the Arabic above it. The voice is made by a computer.</p><p>Quick way: tap “Play them all”, read along, and tap WRONG when one is wrong. Then tap “The rest are good”. This browser remembers where you stopped.</p><p class="bar" id="left"></p>'''+body+'''<h2>Your result</h2><p>Copy this and send it back in the chat.</p><textarea readonly id="r"></textarea><script>
const all=[...document.querySelectorAll('section')],key='listening '+all.length+' '+all.map(s=>s.querySelector('.ar').textContent).join('').length;let seen={};try{seen=JSON.parse(localStorage[key]||'{}')}catch{}
const runs=a=>{const o=[];for(const n of a){const l=o.at(-1);if(l&&l[1]===n-1)l[1]=n;else o.push([n,n])}return o.map(([a,b])=>a===b?a:a+' to '+b).join(', ')||'none'}
function show(){const w=[],l=[];all.forEach((s,i)=>{const v=seen[i+1];if(v==='WRONG')w.push(i+1);if(!v)l.push(i+1);s.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.v===v))});r.value='Wrong: '+runs(w)+'. Not checked yet: '+runs(l)+'.';left.textContent=(all.length-l.length)+' of '+all.length+' done'+(w.length?', '+w.length+' wrong':'');try{localStorage[key]=JSON.stringify(seen)}catch{}}
const sound=s=>s.querySelector('audio');let queue=[]
const stop=()=>{queue=[];all.forEach(s=>{s.classList.remove('now');sound(s).pause()});document.querySelectorAll('.run').forEach(b=>b.textContent='Play them all')}
function next(){const s=queue.shift();all.forEach(x=>x.classList.toggle('now',x===s));if(!s){stop();return}s.scrollIntoView({block:'center'});sound(s).currentTime=0;sound(s).play().catch(stop)}
all.forEach((s,i)=>{s.querySelectorAll('button').forEach(b=>b.onclick=()=>{seen[i+1]=b.dataset.v;show()});sound(s).onended=()=>{if(s.classList.contains('now'))setTimeout(()=>s.classList.contains('now')&&next(),900)}})
document.querySelectorAll('h2+p').forEach(p=>{const mine=[];for(let e=p.nextElementSibling;e&&e.tagName==='SECTION';e=e.nextElementSibling)mine.push(e);const run=p.querySelector('.run'),ok=p.querySelector('.ok');if(!run)return
 run.onclick=()=>{const on=run.textContent==='Stop';stop();if(!on){queue=[...mine];run.textContent='Stop';next()}}
 ok.onclick=()=>{mine.forEach(s=>{seen[all.indexOf(s)+1]??='good'});show()}})
show()</script></html>''')
print(out,n,'recordings')
