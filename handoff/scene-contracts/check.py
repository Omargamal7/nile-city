"""Checks the Science and Maths lessons against the approved explanations and against the scene contracts, and writes the readable lists again.

  python3 handoff/scene-contracts/check.py              every check
  python3 handoff/scene-contracts/check.py write        the same, then writes scenes.md, lessons.md, new-words.md, status.md and briefs/
  python3 handoff/scene-contracts/check.py built sc31 sc32   are these lessons in the build? Without names: what is in it, and what each other lesson waits for
  python3 handoff/scene-contracts/check.py files seeds origin/scenes/seeds   did this branch change only the scene files of its package? (after git fetch)
  python3 handoff/scene-contracts/check.py scene bean   an animator's own check: does midterm/scenes/bean.js keep its contract? (needs node)

registry.json is the source for scenes, lesson.json for lessons. These .md files are made from them: never edit those by hand.
"""
import json,re,subprocess,sys
from pathlib import Path
here=Path(__file__).resolve().parent;root=here.parents[1]
REG=json.loads((here/'registry.json').read_text());SC=REG['scenes']
LES={p.parent.name.split('-')[0]:(p.parent,json.loads(p.read_text())) for p in sorted((root/'midterm/packs/g5t1/lessons').glob('*/lesson.json'))}
PILOT=('sc91','ma07')                      # Written and shown before the contracts. Their words were split by hand.
bad=[]
def need(ok,*what):
    if not ok:bad.append(' '.join(map(str,what)))

# ---------- The approved explanations
def explanations():
    out={}
    for f in ('science','maths'):
        for b in re.split(r'\n### ',(root/f'handoff/explanations/{f}-grade-5-term-1.md').read_text())[1:]:
            head,body=re.split(r'\n## ',b)[0].split('\n',1);i,title=head.split(' · ',1);e={'title':title.strip(),'go':[]}
            for m in re.finditer(r'^- \*\*(.+?):\*\* ?(.*(?:\n  \d\. .*)*)',body,re.M):
                if m[1]!='Go on':e[m[1]]=m[2].strip();continue
                for g in re.findall(r'^  \d\. (.*)$',m[2],re.M):
                    picture,say=g.rsplit('→ “',1);say,after=say.rsplit('”',1);e['go'].append({'picture':picture.strip(),'say':say,'after':after.strip()})
            out[i]=e
    return out
EX=explanations()
text=lambda o:re.match(r'Text (\S+) in',o['source'])[1]
bare=lambda s:s[1:-1] if s[:1]=='“' else s
def words(i,o):
    """Every approved sentence stands in the lesson, in its order and letter by letter."""
    e=EX[text(o)];st={s['name']:s for s in o['steps']};w=lambda ok,what:need(ok,i,'words:',what,'differs from the approved text')
    w(o['title']==e['title'],'title');w(o['listen']==e['Idea'],'idea');w(e['Source'] in o['source'],'source')
    w(st['guess']['ask']==bare(e['Guess']),'guess')
    w(' '.join(s['say'] for s in o['steps'] if s['name'].startswith('show'))==bare(e['Say']),'say')
    w([st[n]['say'] for n in st if n.startswith('go')]==[g['say'] for g in e['go']],'go on')
    for name,field in (('use','Try'),('fresh','Fresh')):
        if '→' not in e[field]:w(name not in st,field+' (nothing is marked here)');continue
        ask,answer=e[field].rsplit(' → ',1);w(st[name]['ask']==ask and st[name]['then']['say']==answer,field)
    if '→' in e['Another day']:
        ask,answer=e['Another day'].rsplit(' → ',1);w(o['later']['ask']==ask and ' '.join(a for a,_ in o['later']['answer'])==answer,'another day')
    else:w('later' not in o,'another day (nothing is asked here)')
def new_words(o):
    """What he reads or hears that the approved text does not have: buttons, choices, hints."""
    e=EX[text(o)];known=' '.join([bare(e[k]) for k in ('Guess','Say','Try','Fresh','Another day')]+[g['say'] for g in e['go']]);out=[]
    for s in o['steps']:
        if 'tap' in s:out.append((s['name'],'tap',s['tap']['ask']))
        for k,v in s.get('choices',{}).items():
            if v not in known:out.append((s['name'],'right' if k==s.get('right') else 'choice' if s.get('free') else 'wrong choice',v))
        if 'wrong' in s and s['wrong'] not in known:out.append((s['name'],'hint',s['wrong']))
    return out

# ---------- The contracts
def uses():
    out={n:[] for n in SC}
    for i,(_,o) in LES.items():
        for s in o['steps']:
            n=s.get('scene',o['scene'])
            if n not in SC:need(False,i,s['name'],'asks for the unknown scene',n);continue
            out[n].append((i,s,{**o.get('set',{}).get(n,{}),**s.get('set',{})}))
    return out
USES=uses()
def contracts():
    owners=REG['packages']
    for n,c in SC.items():
        need(c['package'] in owners,n,'has no package');need(re.fullmatch(r'[a-z]+(-[a-z]+)*',n),n,'is not a plain name')
        for m,v in c['moves'].items():need(v['from'] in c['states'] and v['to'] in c['states'],n,m,'goes from or to an unknown state')
        seen={'states':set(),'moves':set(),'things':set(),'set':set()}
        for i,s,st in USES[n]:
            where=f'{i} {s["name"]}: {n}'
            for m in filter(None,(s.get('do'),s.get('then',{}).get('do'),*s.get('oops',{}).values())):
                need(m in c['moves'],where,'has no movement',m);seen['moves'].add(m)
                if m in c['moves']:seen['states']|={c['moves'][m]['from'],c['moves'][m]['to']}
            if 'at' in s:need(s['at'] in c['states'],where,'has no state',s['at']);seen['states'].add(s['at'])
            t=s.get('then',{}).get('do')
            if t in c['moves']:need(c['moves'][t]['from']==s['at'],where,'the question stands at',s['at'],'but',t,'starts at',c['moves'][t]['from'])
            if 'tap' in s:need(s['tap']['thing'] in c['things'],where,'has no thing',s['tap']['thing']);seen['things'].add(s['tap']['thing'])
            for k in st:need(k in c['set'],where,'has no setting',k);seen['set'].add(k)
        if c['package']=='pilot':continue
        for k in seen:need(not set(c[k])-seen[k] or k=='set',n,'nobody uses',k,sorted(set(c[k])-seen[k]))
        need(USES[n],n,'is used by no lesson')

def reviewers(n):
    q=REG['packages'][SC[n]['package']]
    # Preserve the actual two-review gate for the three already-merged #55 scenes only.
    if SC[n]['status']=='done' and n in HISTORICAL_CONTINUATION:
        return HISTORICAL_CONTINUATION[n]
    return q['reviewers']['first' if q['first']==n else 'rest']
def reviewed(n):
    """Who has not passed this scene yet."""
    return [r for r in reviewers(n) if not REG['reviews'].get(n,{}).get(r)]
def base(p):
    """A package starts from the common base, and goes on from main after its first scene was merged."""
    return REG['packages'][p].get('base',REG['base'])
def on(p):
    """Its first scene is merged, so the rest is drawn in batches."""
    return SC[REG['packages'][p]['first']]['status']=='done'
ACTIVE_REVIEWERS={'Dot','Gemini','Helium','GPT-6.2'}
# Only these already-merged pilots can use their historical Claude/Duet gates.
HISTORICAL_FIRST={
    'bars':{'Claude','Dot'},'water-cycle':{'Claude','Duet'},
    'seed-cups':{'Claude','Dot'},'columns-minus':{'Claude','Duet'},
    'area-cut':{'Claude','Duet'},'arm-muscles':{'Claude','Dot'},
}
# Exact immutable historical continuation gates: PR #55 merged 2373d05e,
# before the coordinator's independent reviewer substitution for PR #95.
# Do not extend this set to new scenes or unmerged work.
HISTORICAL_CONTINUATION={
    'area-divide':('Gemini','GPT-6.2'),
    'factor-tree':('Gemini','GPT-6.2'),
    'number-lists':('Gemini','GPT-6.2'),
}
TWO_REVIEWER_BATCHES={'seeds','life','numbers','areas','lines'}
def historical(n):
    return HISTORICAL_FIRST.get(n,set()) if SC[n]['status']=='done' else set()
def allocation():
    """Who draws what, and who reviews it: framework.md, "The rules that nobody skips"."""
    given=[p for a in REG['animators'].values() for p in a['packages']];need(sorted(given)==sorted(p for p in REG['packages'] if p!='pilot'),'animators must hold each package once')
    for a,v in REG['animators'].items():
        for p in v['packages']:need(REG['packages'][p]['owner']==a,p,'has another owner than',a)
    for n,got in REG['reviews'].items():
        need(n in SC and SC[n]['package']!='pilot','a review of the unknown scene',n)
        if n not in SC:continue
        for r,link in got.items():
            need(r in ACTIVE_REVIEWERS or r in historical(n),n,'is reviewed by somebody who is no active or historical reviewer:',r);need(r!=REG['packages'][SC[n]['package']]['owner'],n,'is approved by its own animator')
            need(re.match(r'https://github\.com/Omargamal7/nile-city/pull/\d+#',link,re.I),n,'the review of',r,'must be the link to it on the pull request')
        need(len(set(got.values()))==len(got),n,'two reviews are the same link')
    for p,q in REG['packages'].items():
        if p=='pilot':continue
        mine={n:c for n,c in SC.items() if c['package']==p};begun=[n for n,c in mine.items() if c['status']!='ready'];v=q['reviewers']
        need(q.get('first') in mine,p,'has no first scene of its own')
        need(re.fullmatch('scenes/'+p+r'(-[a-z]+)?',q['branch']),p,'has another branch name')
        first=q['first'];old=historical(first) if first in SC else set()
        need(q['owner'] in ACTIVE_REVIEWERS,p,'must have an active owner')
        need(len(v['first'])==len(set(v['first']))==2,p,'first scene needs two distinct reviewers')
        if old:need(set(v['first'])==old,p,'must preserve historical first-scene reviewers')
        else:need(set(v['first'])<=ACTIVE_REVIEWERS,p,'first-scene reviewers must be active')
        nrest=2 if p in TWO_REVIEWER_BATCHES else 1
        need(len(v['rest'])==len(set(v['rest']))==nrest,p,'needs',nrest,'distinct continuation reviewers')
        need(set(v['rest'])<=ACTIVE_REVIEWERS,p,'continuation reviewers must be active')
        need(q['owner'] not in v['first']+v['rest'],p,'is reviewed by its own animator')
        for n,c in mine.items():
            need(c['status'] in ('ready','drawing','review','done'),n,'has the unknown status',c['status'])
            if c['status']=='done':need(not reviewed(n),n,'is done without the review of',' and '.join(reviewed(n)))
        if begun:need(re.fullmatch('[0-9a-f]{40}',base(p)),p,'needs a full commit as its base before it begins')
        if on(p):need(sorted(sum(q.get('batches',[]),[]))==sorted(set(mine)-{q['first']}),p,'must have each of its other scenes in one batch');need(all(2<=len(b)<=4 for b in q.get('batches',[])),p,'needs batches of two to four scenes');need('base' in q,p,'needs a base of its own')
        rest=sorted(set(begun)-{q['first']})
        if rest:need(on(p) and not reviewed(q['first']),p,'may not go on: its first scene',q['first'],'must pass both reviews and be merged before these begin:',rest)
def files(p,ref='HEAD'):
    """Did this branch start from the base of its package and change only the scene files of its package?"""
    assert p!='pilot' and p in REG['packages'],'No package '+p
    git=lambda *a:subprocess.run(['git','-C',str(root),*a],capture_output=True,text=True)
    def out(*a):r=git(*a);assert not r.returncode,r.stderr;return r.stdout.split()
    need(not git('merge-base','--is-ancestor',base(p),ref).returncode,ref,'does not contain the base of its package',base(p))
    first=REG['packages'][p]['first'];ok={f'midterm/scenes/{n}.{e}' for n,c in SC.items() if c['package']==p for e in ('js','css')}
    changed=out('diff','--name-only','--no-renames',out('merge-base','origin/main',ref)[0],ref)
    for f in changed:
        need(f in ok,f,'is not a file of',p)
        if f in ok and (not on(p) or reviewed(first)):need(Path(f).stem==first,f,'is too early: only',first,'until both reviewers pass and the pilot is merged')
    print(len(changed),'files changed on',ref+':',', '.join(changed[:30]) or 'none')
def built(want):
    sys.path.insert(0,str(root/'midterm'));from pilot_build import lesson_folders,lesson_id,SCENES
    have={lesson_id(p) for p in lesson_folders()};todo={i:[n for n in live(i) if not (SCENES/(n+'.js')).exists()] for i in LES}
    for i in want:need(i in LES,i,'is no lesson here');need(i in have,i,'is not in the build. It waits for:',', '.join(todo.get(i,[])))
    print('In the build:',', '.join(i for i in LES if i in have),f'({sum(i in have for i in LES)} of {len(LES)})')
    if not want:print('\n'.join(f'{i} waits for {", ".join(n)}' for i,n in todo.items() if n))

# ---------- One finished scene against its contract
NODE=r"""
const fs=require('fs'),vm=require('vm'),[dir,name]=process.argv.slice(1);let got
const any=new Proxy(function(){},{get:(t,k)=>k===Symbol.toPrimitive?()=>'':any,apply:()=>any})
const pairKit=new Proxy({},{get:(t,k)=>k==='box'?(v,b)=>'<svg viewBox="'+v+'">'+b+'</svg>':any})
const box={scene:(n,o)=>{if(n===name)got=o},pairKit,weatherKit:any,icon:()=>'',document:any,window:any,console,Math}
vm.createContext(box);for(const f of ['scienceKit.js','mathsKit.js',name+'.js'])vm.runInContext(fs.readFileSync(dir+'/'+f,'utf8'),box)
const out={set:Object.keys(got.set||{}),things:got.things||[],states:Object.keys(got.states||{}),moves:Object.fromEntries(Object.entries(got.moves||{}).map(([k,m])=>[k,[m.from,m.to,m.ms]])),draws:[]}
const L={full:s=>s,piece:(id,s,b,o)=>'<button id="'+id+'">'+s+'</button>'}
for(const s of JSON.parse(fs.readFileSync(0,'utf8'))){const set={...got.set,...s};for(const f of [()=>got.draw(L,set),()=>got.cover(set)])try{const t=String(f());if(!t.trim())out.draws.push('draws nothing with '+JSON.stringify(s))}catch(e){out.draws.push(e.message+' with '+JSON.stringify(s))}}
console.log(JSON.stringify(out))
"""
def finished(n):
    f=root/'midterm/scenes'/(n+'.js');assert n in SC,'No contract for '+n;assert f.exists(),str(f)+' is not there yet'
    sets=[st for _,_,st in USES[n]]
    r=subprocess.run(['node','-e',NODE,str(f.parent),n],input=json.dumps(sets),capture_output=True,text=True);assert not r.returncode,r.stderr[-900:]
    g=json.loads(r.stdout);c=SC[n]
    for k in ('set','things','states','moves'):
        need(not set(c[k])-set(g[k]),n,'misses',k,sorted(set(c[k])-set(g[k])))
    for m,(a,b,ms) in g['moves'].items():
        if m in c['moves']:need((a,b)==(c['moves'][m]['from'],c['moves'][m]['to']),n,m,'goes from',a,'to',b);need(isinstance(ms,(int,float)) and ms>0,n,m,'has no ms')
    for d in g['draws']:need(False,n,d)
    code=f.read_text();need(not re.search(r'https?://(?!www\.w3\.org)|\bfetch\(|\beval\(',code),n,'uses the network or eval')
    print(n,'keeps its contract. Next: the lesson test, see README.md' if not bad else 'does not keep its contract yet')

# ---------- The readable lists
j=lambda x:json.dumps(x,ensure_ascii=False)
cell=lambda s:str(s).replace('|','\\|')
def live(i):
    """The scenes of a lesson that no file in this branch has yet."""
    o=LES[i][1];return sorted({s.get('scene',o['scene']) for s in o['steps']})
def go_on(a):
    """The brief for an animator whose first scene is merged: the rest of the package in batches."""
    v=REG['animators'][a];P=REG['packages'];ps=[p for p in v['packages'] if on(p)];later=[p for p in v['packages'] if not on(p)]
    raw='https://github.com/Omargamal7/nile-city/blob/main/';here=raw+'handoff/scene-contracts/'
    also=lambda x:', '.join(x[:-1])+' and '+x[-1] if len(x)>1 else (x[0] if x else 'none')
    code=lambda x:also(['`'+n+'`' for n in x]);ls=lambda n:sorted({i for i,_,_ in USES[n]})
    todo=lambda p:[t for t in ([n for n in t if SC[n]['status']!='done'] for t in P[p]['batches']) if t];ps=[p for p in ps if todo(p)]
    if not ps:return pilot_brief(a,later) if later else f"# {v['tool']} — all packages merged\n\nDo not draw again.\n"+'\n'.join(also_review(a))+'\n'
    missing=lambda i:{s for s in SC if i in ls(s) and SC[s]['status']!='done'}
    who=lambda p:also(P[p]['reviewers']['rest']);links=lambda n:also([f'[{r}]({u})' for r,u in REG['reviews'][n].items()])
    out=[f"# Go on: {v['tool']}"+(f' ({a})' if a not in v['tool'] else ''),'',
    f"{code([P[p]['first'] for p in ps])} {'have' if len(ps)>1 else 'has'} passed both reviews and {'are' if len(ps)>1 else 'is'} in `main`. The outstanding scenes of {also([P[p]['name']+' (`'+p+'`)' for p in ps])}: {sum(len(t) for p in ps for t in todo(p))} scenes, in small batches when assigned. Style and technique stay yours. Work in your cloud workspace, not on the owner's laptop. This text replaces your first brief.",'',
    '| Package | Branch | Minimum main base | Current/next batch | Reviewers |','|---|---|---|---|---|']
    out+=[f"| {p} | `{P[p]['branch']}` | `{base(p)}` | {code(todo(p)[0])} | {who(p)} |" for p in ps]
    out+=['',"Only start the package and batch that Dot explicitly assigns. Keep each package on its own branch and in its own conversation or workspace. Existing work continues; do not restart or duplicate it.",
          "Inspect git status, the remote branch and any open PR. An in-progress branch may keep its recorded base. Start a new batch only after the preceding PR is merged; fetch the newest main that contains that package's base. Reuse the branch safely (fast-forward when possible); preserve unmerged work and never force-push or use a destructive reset."]
    for p in ps:
        out+=['',f"## Assigned/current next batch, `{p}`: {code(todo(p)[0])}",f"Every scene must pass {who(p)}; continue only after Dot's go."]
        for n in todo(p)[0]:
            c=SC[n];rest={i:sorted(missing(i)-{n}) for i in ls(n)};opens=[i for i in ls(n) if not missing(i)-set(todo(p)[0])]
            tries=[];[tries.append(st) for _,_,st in USES[n] if st not in tries]
            out+=['',f"### [`{n}`]({here}scenes.md#{n})",'',f"{c['shows']} {len(c['states'])} states, {len(c['moves'])} movement{'s' if len(c['moves'])>1 else ''}, {len(tries)} {'different settings' if len(tries)>1 else 'setting'} in the lessons.",'',
            f"**Lessons:** {', '.join(ls(n))}. "+(f"With this batch {also(['`'+i+'`' for i in opens])} {'come' if len(opens)>1 else 'comes'} into the game, so play {'them' if len(opens)>1 else 'it'} for real." if opens else "They still wait for other scenes, so play yours with a small lesson of your own, and don't commit that lesson.")]+(['','**Must be right:**']+['- '+f for f in c['facts']] if c['facts'] else [])
    out+=['','## Then']+[f"- `{p}`: "+'; then '.join(code(t) for t in todo(p)[1:])+'.' for p in ps if todo(p)[1:]]
    out+=['','## How a batch goes',f"1. Draw the scenes of the batch and test each one with every setting of its contract, and with odd ones: zero, equal amounts, the longest number, the opposite condition." if any(P[p]['subject']=='ma' for p in ps) else "1. Draw the scenes of the batch and test each one with every setting of its contract, and with the opposite condition where there is one.",
    "2. Open one pull request into `main` for the batch, with a short plan, a silent recording of each scene at normal speed and what you tested in Chrome.",
    "3. Stop there. Every reviewer named for that package independently reviews the exact commit. A new commit needs a new look.",
    "4. Dot as integration coordinator can merge independently passed, conflict-free animation/registry batches with green checks under the owner's standing roadmap approval and verifies main after the merge. Animators never merge their own PRs. Start the next batch from newest main only on Dot's go.",'',
    '## What the first reviews showed',"- **A piece that jumps back.** The engine lets go of a piece when its own movement ends, and the piece falls back to where it stood. So if a piece settles before the whole movement is over, hold its last frame until the full `ms`, or put it into its end state with a cue. Look at it at normal speed. The end picture alone hides this mistake.",
    "- **The last moment of a movement and the end state are the same picture.** With movement switched off, he sees only the first and the last one.",
    "- **The engine eases every list of frames once more,** over its whole time. A list with its own slow start and end runs through its middle much faster than planned: one swing of 2.6 s was over in 0.9 s. Measure what he really sees.",
    "- **Look at the middle of a movement too.** Nothing may leave the picture on the way, with every setting."]
    out+=[f"- `{P[p]['first']}`: {t}" for p in ps for t in P[p]['learnt']]
    out+=['',f"These are lessons for the next scenes. Leave {code([P[p]['first'] for p in ps])} as {'they are' if len(ps)>1 else 'it is'}, unless the owner asks for a change. Reviews: "+'; '.join(f"`{P[p]['first']}` by {links(P[p]['first'])}" for p in ps)+'.']
    if a=='Gemini':out+=['',"**If you cannot run a real browser,** say so plainly and leave out the recording and the test results. Never describe a test that did not run. The designated reviewer then tests it in Chrome before it can pass. **If you cannot push to GitHub,** give the complete `.js` and `.css` files in the chat. The integration owner puts them on your branch unchanged."]
    out+=['','## Read first',f"- [scenes.md]({here}scenes.md): the contract of each scene: settings, states, movements, what the child taps, facts, mistakes to avoid",f"- [lessons.md]({here}lessons.md): how the lessons use each scene, step by step. Only to read",f"- [scenes/README.md]({raw}midterm/scenes/README.md): how a scene file works",f"- [framework.md]({here}framework.md): quality, the acceptance checklist and the commands",'','Read current main for allocation and contracts; an active branch may contain an older registry snapshot. Preserve the branch work and recorded base.','','## Your files, and no others','For each scene of the batch one `.js` file and, if you need it, one `.css` file: `midterm/scenes/<scene>.js` and `midterm/scenes/<scene>.css`.','',NOT_YOURS,'','## What the game needs',*NEEDS]
    if later:
        out+=['','## Separate first-scene assignments',"These packages still need their own pilot. Start only if Dot gives the go; never skip two independent passes and its merge."]
        out+=[f"- `{p}`: `{P[p]['branch']}`, minimum base `{base(p)}`; first scene `{P[p]['first']}`, reviewers {also(P[p]['reviewers']['first'])}. Continuations: {who(p)}." for p in later]
    return '\n'.join(out+also_review(a)+['',"Do not push to main, merge your own PR, or start unassigned work. Dot coordinates validated merges; only Dot as integration coordinator can authorize separate, validated lesson wording, narration or game changes under the 05:09 Cairo delegation. Keep animation branches scene-only. Never claim audio was verified unless it was.",''])
def also_review(a):
    P=REG['packages'];code=lambda x:(', '.join(x[:-1])+' and '+x[-1] if len(x)>1 else x[0]);r=[p for p,q in P.items() if p!='pilot' and a in q['reviewers']['first'] and not on(p)];every=[p for p,q in P.items() if p!='pilot' and a in q['reviewers']['rest']]
    if not r+every:return []
    return ['','## You also review',"Never your own scenes. Only take reviews that Dot assigns."+(f" You are one of the two independent reviewers of these first scenes: {', '.join('`'+P[p]['first']+'` ('+P[p]['owner']+')' for p in r)}." if r else '')+(f" In {code(['`'+p+'`' for p in every])} you review every scene, also in the batches after the first one." if every else '')+" Look at the scene itself in Chrome, at the exact commit, and post your verdict for each of the eight gates in framework.md (pass, fail or not checked, and what you saw) in its pull request. Push nothing to that branch."]
NOT_YOURS="**Not yours:** every `lesson.json`, the short texts, narration and sounds, `scienceKit.js`, `mathsKit.js`, the engine, `registry.json`, built pages, `MANIFEST.csv` and all other scenes. Put helpers into your own scene file. If something there must change, write it in the pull request; the integration owner does it."
NEEDS=["- Keep every name in the contract: settings, states, movements and things. You may add more.","- A scene has no sentence in it and never knows the right answer. The picture of a question gives nothing away.","- Nothing disappears: show where every piece goes.","- One piece gets one list of frames in one movement. A second list on the same piece shows its end too early.","- It works offline, by touch and by mouse, with every setting in the contract and with reduced motion.","- If a fact is not in the contract or the lesson, ask in the pull request. Don't guess."]
def brief(a):
    """The text that the owner of the project sends to one animator. Read the authoritative contracts from current main."""
    if any(on(p) for p in REG['animators'][a]['packages']):return go_on(a)
    return pilot_brief(a,REG['animators'][a]['packages'])
def pilot_brief(a,ps):
    v=REG['animators'][a];P=REG['packages'];of=lambda p:[n for n in SC if SC[n]['package']==p]
    raw='https://github.com/Omargamal7/nile-city/blob/main/';here=raw+'handoff/scene-contracts/'
    ls=lambda n:sorted({i for i,_,_ in USES[n]});first=P[ps[0]]['first'];first_reviewers=' and '.join(P[ps[0]]['reviewers']['first'])
    seen=lambda n:SC[n]['status']=='review'
    also=lambda x:', '.join(x[:-1])+' and '+x[-1] if len(x)>1 else (x[0] if x else 'none')
    waits=lambda i,n:sorted(s for s in SC if i in ls(s) and SC[s]['status']!='done' and s!=n)
    def play(n):
        alone=[i for i in ls(n) if not waits(i,n)]
        return f"`{alone[0]}` needs no other new scene, so you can play it for real." if alone else "Each of them still waits for another scene, so play yours with a small lesson of your own, and don't commit that lesson."
    out=[f"# Brief for {v['tool']}"+(f' ({a})' if a not in v['tool'] else ''),'',
    f"You draw the moving scenes of {also([P[p]['name']+' (`'+p+'`)' for p in ps])} for Nile City: {sum(len(of(p)) for p in ps)} scenes. Nile City is a learning game for a child of ten. It works offline in Chrome on phones, tablets and laptops. Make the scenes beautiful, and make each idea clear by movement alone. Style and technique are yours. Work in your cloud workspace, not on the owner's laptop.",'',
    '| | |','|---|---|','| Repository | https://github.com/Omargamal7/nile-city |',"| **Only begin work after Dot explicitly assigns this pilot** | |"]
    out+=[f"| Branch for `{p}` | `{P[p]['branch']}`, minimum base `{base(p)}` |" for p in ps]
    out+=[f"| **{'Pilot alone, when assigned' if not seen(first) else 'Drawn, in review' if reviewed(first) else 'Passed by both reviewers, waits for the merge'}** | **`{first}`** |",f"| Reviewed by | {first_reviewers}. Both must pass it |",'',f"## Now: `{first}`",'',SC[first]['shows'],'',f"**Why this one first:** {P[ps[0]]['why_first']}",'',f"**Lessons that use it:** {', '.join(ls(first))}. {play(first)}",'','**Must be right:**']+['- '+f for f in SC[first]['facts']]
    out+=['',f"Open a pull request from `{P[ps[0]]['branch']}` into `main` with a short plan, a silent recording at normal speed and what you tested in Chrome. Then stop until {first_reviewers} have both passed it."]
    if a=='Gemini':out+=['',"**If you cannot run a real browser,** say so plainly and leave out the recording and the test results. Never describe a test that did not run. The designated reviewers then test it in Chrome before it can pass. **If you cannot push to GitHub,** give the complete `.js` and `.css` files in the chat. The integration owner puts them on your branch unchanged."]
    out+=['','## Read first',f"- [scenes.md]({here}scenes.md): the contract of each scene: settings, states, movements, what the child taps, facts, mistakes to avoid",f"- [lessons.md]({here}lessons.md): how the lessons use each scene, step by step. Only to read",f"- [scenes/README.md]({raw}midterm/scenes/README.md): how a scene file works. [columns.js]({raw}midterm/scenes/columns.js) and [beakers.js]({raw}midterm/scenes/beakers.js) are examples" if (root/'midterm/scenes/beakers.js').exists() else f"- [scenes/README.md]({raw}midterm/scenes/README.md): how a scene file works. [columns.js]({raw}midterm/scenes/columns.js) is an example",f"- [framework.md]({here}framework.md): quality, the acceptance checklist and the commands",'','Read current main for the authoritative contracts and registry. Preserve existing branch work; never reset or force-push unmerged work.','','## Your files, and no others','Each scene has one `.js` file and, if you need it, one `.css` file.']
    for p in ps:
        n1=P[p]['first'];out+=['',f"`{P[p]['branch']}`, {len(of(p))} scenes:",'```']+[f"midterm/scenes/{n}.js   midterm/scenes/{n}.css" for n in [n1]+[n for n in of(p) if n!=n1]]+['```']
    out+=['',f"In each package only the two files of its first scene, until that scene has passed both reviews.",'',
    NOT_YOURS,'','## What the game needs',*NEEDS,'','## After it has passed']
    more=lambda p:', '.join(f"`{n}`"+(f" ({len(ls(n))} lessons)" if len(ls(n))>1 else '') for n in sorted((n for n in of(p) if n!=P[p]['first']),key=lambda n:-len(ls(n))))
    who=lambda p:' and '.join(P[p]['reviewers']['rest'])
    out+=[f"{'1. ' if len(ps)>1 else ''}The rest of `{ps[0]}`, in batches of two to four, with the same evidence: {more(ps[0])}. {who(ps[0])} must pass each scene."]
    for i,p in enumerate(ps[1:],2):out+=[f"{i}. `{p}` on its own branch, with its own first scene alone: **`{P[p]['first']}`**. {P[p]['why_first']} Lessons: {', '.join(ls(P[p]['first']))}. {play(P[p]['first'])} {' and '.join(P[p]['reviewers']['first'])} must both pass it. {'' if not seen(P[p]['first']) else 'It is already drawn and in review: stay on that branch, fix what comes back, and draw nothing else of this package before both have passed it. ' if reviewed(P[p]['first']) else 'Both have passed it. Draw nothing else of this package before it is merged and Dot gives the next assignment. '}Then: {more(p)}." +f" {who(p)} must pass each scene."]
    return '\n'.join(out+also_review(a)+['',"Do not push to main, merge your own PR, or start unassigned work. Dot coordinates validated merges; only Dot as integration coordinator can authorize separate, validated lesson wording, narration or game changes under the 05:09 Cairo delegation. Keep animation branches scene-only. Never claim audio was verified unless it was.",''])
def write():
    out=['# Scene contracts','','Made by `check.py write` from `registry.json`. Do not edit here. How to work with it: [README](README.md).','']
    for p,q in REG['packages'].items():
        names=[n for n in SC if SC[n]['package']==p];out+=[f"## Package {p}: {q['name']} ({len(names)} scenes)",'']
        for n in names:
            c=SC[n];ls=sorted({i for i,_,_ in USES[n]});src=sorted({LES[i][1]['source'].split('.md. ',1)[-1] for i in ls} if c['package']!='pilot' else {LES[i][1]['source'] for i in ls})
            out+=[f'### {n}','',c['shows'],'',f"**Status:** {c['status']} · **Lessons:** {', '.join(ls)}"+(f" · **Needs:** {'; '.join(c['needs'])}" if c['needs'] else ''),'']
            if c['set']:out+=['| Setting | Usual value | Means |','|---|---|---|']+[f"| `{k}` | `{cell(j(v['default']))}` | {cell(v['means'])} |" for k,v in c['set'].items()]+['']
            out+=['| State | The complete picture |','|---|---|']+[f'| `{k}` | {cell(v)} |' for k,v in c['states'].items()]+['']
            out+=['| Movement | From → to | About | What moves |','|---|---|---|---|']+[f"| `{k}` | `{v['from']}` → `{v['to']}` | {v['ms']/1000:g} s | {cell(v['shows'])} |" for k,v in c['moves'].items()]+['']
            if c['things']:out+=['**He taps:** '+', '.join(f'`{k}` ({v})' for k,v in c['things'].items()),'']
            if c['facts']:out+=['**Must be right:**']+['- '+f for f in c['facts']]+['']
            asks=[(i,s,st) for i,s,st in USES[n] if s.get('choices') and not s.get('free')]
            if asks:out+=['**The picture must not give these answers away:**']+[f"- `{s['at']}` with `{j(st)}` ({i} {s['name']}): {s['ask']} → {s['choices'][s['right']]}" for i,s,st in asks]+['']
            wrong=[(i,EX[text(LES[i][1])]['Not this']) for i in ls]
            out+=['**Mistakes to make look wrong, or at least never to suggest:**']+[f'- {i}: {t}' for i,t in wrong]+['']
            tries=[];[tries.append(st) for _,_,st in USES[n] if st not in tries]
            out+=['**Settings to try (all that the lessons use):**']+[f'- `{j(t)}`' for t in tries]+['','**Pages to look at first:** '+' / '.join(src),'']
    (here/'scenes.md').write_text('\n'.join(out))
    out=['# Lesson map','','Made by `check.py write` from the lesson files. Do not edit here.','','Every step of the 64 lessons: the picture that the approved text asks for, and the scene, settings, tap, states and movement that show it. The words themselves stand in `lesson.json`.','']
    for i,(d,o) in LES.items():
        if i in PILOT:continue
        e=EX[text(o)];pics={'guess':'(the situation of the question)','use':'(the new case)','fresh':'(one other case, only after a wrong answer)','talk':'(no question is marked)'}
        # words() checks the same ordered Go on list. Step names are stable narration keys, not guaranteed consecutive numbers (e.g. an inserted go0).
        go_by_name=dict(zip((s['name'] for s in o['steps'] if s['name'].startswith('go')),e['go']))
        out+=[f"## {i} · {o['title']}",'',f"Text {text(o)} · {o['source'].split('.md. ',1)[1]} · `{d.name}/lesson.json` · scenes: {', '.join('`'+n+'`' for n in live(i))}",'','**Show:** '+e['Show'],'','| Step | Picture | Scene and settings | Tap | Start → end | Movement |','|---|---|---|---|---|---|']
        for s in o['steps']:
            n=s.get('scene',o['scene']);st={**o.get('set',{}).get(n,{}),**s.get('set',{})};m=s.get('do') or s.get('then',{}).get('do');v=SC[n]['moves'].get(m)
            g=go_by_name.get(s['name'])
            if s['name'].startswith('go'):assert g is not None and g['say']==s['say'], (i,s['name'],'Go on picture must describe this step')
            pic=(g['picture']+(' '+g['after'] if g['after'] else '') or '(goes with the words)') if g else pics.get(s['name'],'see Show')
            out.append(f"| {s['name']} | {cell(pic)} | `{n}`"+(f' `{cell(j(st))}`' if st else '')+f" | {'`'+s['tap']['thing']+'`' if 'tap' in s else ''} | "+(f"`{v['from']}` → `{v['to']}`"+(' after the right answer' if s.get('right') else '') if v else f"`{s['at']}`")+f" | {'`'+m+'`' if m else ''} |")
        out.append('')
    (here/'lessons.md').write_text('\n'.join(out))
    out=['# Words that the approved text does not have','','Made by `check.py write`. A lesson needs buttons, wrong choices and tap lines, which the explanations do not contain. Everything else in the lessons is the approved text, letter by letter.','','The owner approved these texts on 26 December, with ten changes. New or changed text must be approved by Dot as coordinator in its own validated content PR under the 05:09 Cairo delegation; animators do not perform it. “right” is the right answer in a short form for a button; the approved answer is spoken in full after it.','']
    total=0
    for i,(d,o) in LES.items():
        if i in PILOT:continue
        w=new_words(o);total+=len(w);out+=[f"## {i} · {o['title']}",'','| Step | What | Words |','|---|---|---|']+[f'| {a} | {b} | {cell(t)} |' for a,b,t in w]+['']
    out.insert(3,f'{total} short texts in 64 lessons. Fixed buttons: “Let me see”, “Next” and “Use it”, as in the first two lessons.');out.insert(4,'')
    (here/'new-words.md').write_text('\n'.join(out))
    ready=[n for n in SC if SC[n]['status']!='done']
    out=['# What waits for what','','Made by `check.py write`. Do not edit here.','',f"**The common base for a first scene:** commit `{REG['base'] or 'not named yet'}` on `main`. Each package may have its own minimum base; a merged batch advances that package only (see “The next batches”).",'','**Integration coordinator:** Dot. Reviewers are named per package below; first scenes require two independent passes. Merged historical Claude/Duet reviews stay recorded, but neither is newly assigned. Nobody approves their own work.','','## Work packages','','| Package | Scenes | States | Movements | About how long they move | Lessons it needs nobody else for | Owner | Branch | First scene | Its reviewers | Other scenes | First scene passed by |','|---|---|---|---|---|---|---|---|---|---|---|---|']
    home={i:{SC[n]['package'] for n in live(i)} for i in LES}
    for p,q in REG['packages'].items():
        c=[SC[n] for n in SC if SC[n]['package']==p];own=[i for i in LES if home[i]=={p}]
        out.append(f"| **{p}**: {q['name']} | {len(c)} | {sum(len(x['states']) for x in c)} | {sum(len(x['moves']) for x in c)} | {sum(m['ms'] for x in c for m in x['moves'].values())/1000:.0f} s | {len(own)}: {', '.join(own)} | "+('merged | | | | | |' if p=='pilot' else f"{q['owner'] or 'free'} | `{q['branch']}` | `{q['first']}` | {', '.join(q['reviewers']['first'])} | {', '.join(q['reviewers']['rest'])} | {', '.join(REG['reviews'].get(q['first'],{})) or 'nobody yet'} |"))
    c=[SC[n] for n in ready];out+=['',f"Outstanding: {len(ready)} scenes ({sum(SC[n]['status']=='drawing' for n in ready)} drawing, {sum(SC[n]['status']=='review' for n in ready)} in review), {sum(len(x['states']) for x in c)} states, {sum(len(x['moves']) for x in c)} movements.",'','## Lessons','','A lesson appears in the game by itself as soon as all its scenes are in `main`.','','| Lesson | Title | Scenes to draw | Packages | Already there |','|---|---|---|---|---|']
    for i,(d,o) in LES.items():
        n=live(i);out.append(f"| {i} | {o['title']} | {', '.join('`'+x+'`' for x in n if SC[x]['status']!='done') or 'none'} | {', '.join(sorted(home[i]-{'pilot'})) or 'pilot'} | {', '.join('`'+x+'`' for x in n if SC[x]['status']=='done')} |")
    out+=['','## The next batches','','The first scenes of these packages are merged. The rest is drawn in this order, one batch and one pull request at a time.','','| Package | Goes on from | Batches |','|---|---|---|']+[f"| {p} | `{base(p)}` | {'<br>'.join(f'{k}. '+', '.join('`'+n+'`'+(' ('+SC[n]['status']+')' if SC[n]['status']!='ready' else '') for n in b) for k,b in enumerate(q['batches'],1))} |" for p,q in REG['packages'].items() if p!='pilot' and on(p)]
    out+=['','| Animator | Packages, in this order | Scenes | Starts with |','|---|---|---|---|']+[f"| {v['tool']}{'' if a in v['tool'] else ' ('+a+')'} | {', '.join(v['packages'])} | {sum(SC[n]['package'] in v['packages'] for n in SC)} | `{REG['packages'][v['packages'][0]]['first']}` |" for a,v in REG['animators'].items()]+['','A package that nobody has begun starts with its own first scene, only when Dot assigns it under the approved roadmap. The text for each animator is in `briefs/`.']
    out+=['','## The scenes of each package','','For each scene the owner may change exactly two files: `midterm/scenes/<scene>.js` and, if it needs one, `midterm/scenes/<scene>.css`. `check.py files <package> origin/scenes/<package>` compares a branch with this list.','','| Package | Scenes |','|---|---|']+[f"| {p} | {', '.join('`'+n+'`' for n in SC if SC[n]['package']==p)} |" for p in REG['packages'] if p!='pilot']
    out+=['','## The first scene of each package','','It is drawn, sent with a silent recording and reviewed before the package goes on ([framework.md](framework.md)).','','| Package | First scene | Why this one |','|---|---|---|']+[f"| {p} | `{q['first']}` ({SC[q['first']]['status']}) | {q['why_first']} |" for p,q in REG['packages'].items() if p!='pilot']
    many=sorted(((len({i for i,_,_ in USES[n]}),n) for n in SC),reverse=True)
    out+=['','## Scenes that several lessons share','','After the first scene, draw these early in their package: they open the most lessons.','','| Scene | Package | Lessons |','|---|---|---|']+[f"| `{n}` | {SC[n]['package']} | {', '.join(sorted({i for i,_,_ in USES[n]}))} |" for k,n in many if k>1]+['']
    (here/'status.md').write_text('\n'.join(out))
    (here/'briefs').mkdir(exist_ok=True)
    for f in (here/'briefs').glob('*.md'):f.unlink()
    for a,v in REG['animators'].items():(here/'briefs'/(re.sub('[^a-z0-9]+','-',v['tool'].lower())+'.md')).write_text(brief(a))
    print('written: scenes.md, lessons.md, new-words.md, status.md and the briefs')

if __name__=='__main__':
    if sys.argv[1:2]==['scene']:finished(sys.argv[2])
    elif sys.argv[1:2]==['files']:files(*sys.argv[2:4])
    elif sys.argv[1:2]==['built']:built(sys.argv[2:])
    else:
        for i,(d,o) in LES.items():
            if i not in PILOT:words(i,o)
        need(len(LES)==66 and len({text(o) for _,o in LES.values()})==66,'there must be one lesson for each of the 66 explanations, found',len(LES))
        contracts();allocation()
        if sys.argv[1:2]==['write'] and not bad:write()
        print(len(LES),'lessons,',len(SC),'scenes,',sum(map(len,USES.values())),'steps')
    if bad:print('\n'.join(bad));sys.exit(1)
    print('All checks passed')
