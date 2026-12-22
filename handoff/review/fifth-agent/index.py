# Numbers every criticism from the four saved reviews, so the fifth agent must decide on each one.
import json,pathlib,sys
R=pathlib.Path('/home/user/repo/handoff/review/reviewers'); W=pathlib.Path('/tmp/claude-0/s/708339097026/scratchpad/wf1')
get=lambda f:json.loads((R/f).read_text(encoding='utf-8')) if (R/f).exists() else None
rows=[]
def add(pre,items,fn):
    for i,x in enumerate(items or [],1): rows.append((f'{pre}{i}',)+fn(x))
c,a,t,g=(get(f) for f in ('1-child-view.json','2-arabic-teacher.json','3-primary-teacher.json','4-game-animator.json'))
if c:
    add('C-problem-',c['top_problems'],lambda x:(x['where'],x['problem'],x['fix'])); add('C-cut-',c['cuts'],lambda x:(x['what'],x['why'],'cut it'))
if a:
    add('A-problem-',a['findings'],lambda x:(x['where'],x['problem'],x['fix']))
    add('A-claim-',[x for x in a['grammar_claims'] if x['verdict']!='correct'],lambda x:(x['where'],x['claim']+' → '+x['verdict']+'. '+x['evidence'],x['fix']))
    add('A-word-',[x for x in a['rows'] if x['status'] in('uncertain','wrong')],lambda x:(f"phrase {x['no']}: {x['phrase']}",x['status']+'. '+x['vowel_marks'],x['note'])); add('A-cut-',a['cuts'],lambda x:(x['what'],x['why'],'cut it'))
if t:
    add('T-problem-',t['findings'],lambda x:(x['where'],x['problem'],x['fix'])); add('T-cut-',t['cuts'],lambda x:(x['what'],x['why'],'cut it'))
if g:
    add('G-problem-',g['findings'],lambda x:(x['where'],x['problem'],x['fix'])); add('G-move-',[x for x in g['movements'] if x['verdict']!='keep'],lambda x:(x['screen'],x['movement']+' → '+x['verdict']+'. Teaches: '+x['what_it_teaches'],x['change'])); add('G-cut-',g['cuts'],lambda x:(x['what'],x['why'],'cut it'))
cell=lambda v:str(v).replace('|','\\|').replace('\n',' ')
(W/'criticisms-list.md').write_text('# Every criticism, numbered\n\nC child view, A Arabic teacher, T primary teacher, G game animator.\n\n| ID | Where or what | Problem | Suggested fix |\n|---|---|---|---|\n'+'\n'.join('| '+' | '.join(map(cell,r))+' |' for r in rows)+'\n',encoding='utf-8')
(W/'criticism-ids.json').write_text(json.dumps([r[0] for r in rows]))
from collections import Counter
print(len(rows),Counter(r[0].rsplit('-',1)[0] for r in rows))
