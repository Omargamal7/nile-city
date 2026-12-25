"""The scene "columns" with many sums: does every column that makes ten or more show all its pieces, move ten and leave the rest?
  python3 midterm/qa/columnstest.py     on the small file (needs a server on port 3000, see README.md, and ma07 in the build)
It stops the clock of the scene, so it looks at exact moments, also at the 1 that was carried in.
"""
import os
os.environ['MOTION']='no-preference'
from decimal import Decimal
from small import *
SUMS=['2.58 1.67','113.39 38.1','0.026 0.024','14.3 2.96','6.7 0.85','99.99 99.99','9.99 0.01','8 7','0.08 0.07','1.2 0.34','0 0','12.345678 87.654329']
ev("()=>{pairNoSound=true}")
def seen(name):return ev("n=>{let e=document.querySelector('[data-art=\"'+n+'\"]');if(!e)return 0;let o=1;while(e&&!e.classList.contains('scScene')){o*=+getComputedStyle(e).opacity;e=e.parentElement}return +o.toFixed(2)}",name)
def start(n,a,b):
 ev("""([i,a,b])=>{pilotEn[i+'S']='Test.';sceneLesson({id:i,order:900,subject:'ma',title:'T',label:'t',source:'s',listen:'l',asks:{},names:{},scene:'columns',steps:[{name:'s',set:{a,b},do:'add',say:'en-'+i+'S'}]});home();lessonStart(i,'s')}""",[f'zz{n}',a,b]);wait(60)
 ev("()=>cancelAnimationFrame(pairTick)")
def at(ms):ev("at=>{const t=pairTape;t.moves.forEach(m=>{m.currentTime=at});while(t.next<t.cues.length&&t.cues[t.next][0]<=at)t.cues[t.next++][1]()}",ms)
def columns(a,b):
 f=max(len((x.split('.')+[''])[1]) for x in (a,b));x,y=(str(int(Decimal(v).scaleb(f))) for v in (a,b));w=max(len(x),len(y));carry=0
 for i in range(w):
  n=int(x.zfill(w)[-1-i])+int(y.zfill(w)[-1-i])+carry;yield i-f,n,carry;carry=n//10
def result(a,b):
 return ev("()=>[...document.querySelectorAll('.scScene [data-art^=result]')].filter(e=>getComputedStyle(e).opacity==1).map(e=>[+e.dataset.art.slice(6),e.textContent]).sort((a,b)=>b[0]-a[0])")
for n,(a,b) in enumerate(s.split() for s in SUMS):
 start(n,a,b);end=ev('scenes.columns.moves.add.ms');carrying=[c for c in columns(a,b) if c[1]>9]
 track=ev("""([carrying,end,steps])=>{
  const t=pairTape,box=document.querySelector('.scScene'),op=n=>{let e=box.querySelector('[data-art="'+n+'"]'),o=e?1:0;while(e&&e!==box){o*=+getComputedStyle(e).opacity;e=e.parentElement}return o},out={}
  for(const [p] of carrying)out[p]=[]
  for(let s=0;s<=steps;s++){
   const at=end*s/steps;t.moves.forEach(m=>{m.currentTime=at});while(t.next<t.cues.length&&t.cues[t.next][0]<=at)t.cues[t.next++][1]()
   for(const [p,n] of carrying){const u=Array.from({length:n},(_,i)=>op('unit'+p+'-'+i)>.5),sum=a=>a.filter(Boolean).length
    out[p].push([sum(u.slice(0,10)),sum(u.slice(10)),op('bar'+p)>.5,op('carry'+(p+1))>.5,op('result'+p)>.5,op('all'+p)>.9,op('rest'+p)>.9])}}
  return out}""",[[c[:2] for c in carrying],end,240])
 for p,total,carried in carrying:
  t=track[str(p)];where=(a,b,'column',p)
  assert any(x[0]==10 and x[1]==total-10 for x in t),(*where,'never shows all',total)
  assert all(x[0]+x[1]==total for x in t if x[5]),(*where,'the number of all pieces stands there too early')
  assert any(x[2] and x[0]==0 and x[1]==total-10 for x in t),(*where,'ten do not leave, or the rest does not stay')
  assert all(x[1]==total-10 and (x[0]==10 or x[2] or x[3]) for x in t if x[6]),(*where,'pieces get lost')
  first=lambda i:next(k for k,x in enumerate(t) if x[i])
  assert first(2)<first(3)<=first(4),(*where,'the 1 or the digit comes too early')
  assert ev("n=>document.querySelector(`[data-art=\"${n}\"] rect:last-of-type`).getAttribute('fill')",f'unit{p}-{total-1}').count('carry')==carried,(*where,'the piece that was carried in')
 at(end+1);ev("()=>{pairTape.moves.forEach(m=>m.cancel());pairTape.cues.slice(pairTape.next).forEach(c=>c[1]());pairTape=null}")
 got=result(a,b);f=-min([p for p,_ in got]+[0]);digits=''.join(d for _,d in got);value=Decimal(int(digits)).scaleb(-f)
 assert value==Decimal(a)+Decimal(b),(a,b,'shows',value)
 for p,_,_ in carrying:assert not seen(f'regroup{p}') and not seen(f'bar{p}') and seen(f'carry{p+1}')==1
 print('ok',a,'+',b,'=',value,'carries:',len(carrying))
# With movement switched off, the last picture itself shows the ten and the rest.
page.emulate_media(reduced_motion='reduce');start(90,'2.58','1.67');at(99999)
assert seen('regroup-2')==1 and seen('ring-2')==1 and all(seen(f'unit-2-{i}')==1 for i in range(15)) and not seen('regroup-1'),'still picture'
assert not errors,errors
print('Columns: all checks passed')
