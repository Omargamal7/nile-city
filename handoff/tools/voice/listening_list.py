"""Makes one page on which an adult checks new Arabic recordings before the child hears them.
  python3 handoff/tools/voice/listening_list.py out.html ss03b ar01      every Arabic line of these lesson folders
  python3 handoff/tools/voice/listening_list.py out.html sunny ss03b     single lines of midterm/pilot/arabic.txt too
"""
import base64,html,sys
from pathlib import Path
root=Path(__file__).resolve().parents[3];mid=root/'midterm'
def pairs(p):return [l.split('|',1) for l in p.read_text().splitlines() if '|' in l and not l.startswith('#')]
shared=dict(pairs(mid/'pilot/arabic.txt'));out,*ids=sys.argv[1:];body='';n=0
for i in ids:
 folder=next(iter(mid.glob(f'lessons/{i}-*')),None)
 rows=pairs(folder/'ar.txt') if folder else [(i,shared[i])]
 title=folder.name.split('-',1)[1].replace('-',' ') if folder else 'One recording from an older game, now used in a lesson'
 body+=f'<h2>{html.escape(title)}</h2>'
 for k,text in rows:
  n+=1;clip=base64.b64encode((mid/f'audio/ar-pilot-{k}.mp3').read_bytes()).decode()
  body+=f'<section><p class="ar" lang="ar" dir="rtl">{html.escape(text)}</p><p>{n}</p><audio controls preload="metadata" src="data:audio/mpeg;base64,{clip}"></audio><div><button data-v="good">Good</button><button data-v="WRONG">Wrong</button></div></section>'
Path(out).write_text('''<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Listening list</title><style>
body{font:17px/1.45 system-ui,sans-serif;max-width:640px;margin:0 auto;padding:16px;color:#1b2b4b;background:#fff}h1{font-size:24px}h2{font-size:19px;margin:28px 0 8px}section{border:1px solid #c9d1e0;border-radius:12px;padding:12px;margin:10px 0}.ar{font-size:28px;line-height:1.9;margin:0}p{margin:6px 0}audio{width:100%;margin:8px 0}button{font:inherit;min-height:46px;padding:0 20px;margin-right:8px;border:2px solid #1b2b4b;border-radius:10px;background:#fff;color:#1b2b4b}button.on{background:#1b2b4b;color:#fff}textarea{width:100%;box-sizing:border-box;font:inherit;height:110px}</style>
<h1>Listening list</h1><p>For an adult. Please finish it before the child opens these lessons. Play each recording and compare it with the Arabic above it. The voice is made by a computer.</p>'''+body+'''<h2>Your result</h2><p>Copy this and send it back in the chat.</p><textarea readonly id="r"></textarea><script>
const all=[...document.querySelectorAll('section')],seen={};function show(){const w=all.map((s,i)=>i+1).filter(i=>seen[i]==='WRONG'),l=all.map((s,i)=>i+1).filter(i=>!seen[i]);r.value='Wrong: '+(w.join(', ')||'none')+'. Not checked yet: '+(l.join(', ')||'none')+'.'}
all.forEach((s,i)=>s.querySelectorAll('button').forEach(b=>b.onclick=()=>{seen[i+1]=b.dataset.v;s.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));show()}));show()</script></html>''')
print(out,n,'recordings')
