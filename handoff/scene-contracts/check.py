"""Checks the Science and Maths lessons against the approved explanations and against the scene contracts, and writes the readable lists again.

  python3 handoff/scene-contracts/check.py              every check
  python3 handoff/scene-contracts/check.py write        the same, then writes scenes.md, lessons.md, new-words.md and status.md
  python3 handoff/scene-contracts/check.py built sc31 sc32   are these lessons in the build? Without names: what is in it, and what each other lesson waits for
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

def allocation():
    """Who draws what: framework.md, "The rules that nobody skips"."""
    for p,q in REG['packages'].items():
        if p=='pilot':continue
        mine={n:c for n,c in SC.items() if c['package']==p};begun=[n for n,c in mine.items() if c['status']!='ready']
        need(q.get('first') in mine,p,'has no first scene of its own')
        need(q['branch']=='scenes/'+p,p,'has another branch name')
        for n,c in mine.items():need(c['status'] in ('ready','drawing','review','done'),n,'has the unknown status',c['status'])
        if q['owner'] or begun:
            need(q['owner'] and q['reviewer'],p,'is given out without an owner and a reviewer');need(q['owner'].strip().lower()!=q['reviewer'].strip().lower(),p,'is reviewed by its own owner')
            need(re.fullmatch('[0-9a-f]{40}',REG['base']),'base must be a full commit before a package is given out')
        if not q['first_review']:
            need(not set(begun)-{q['first']},p,'may not go on: its first scene',q['first'],'has no review yet, but these have begun:',sorted(set(begun)-{q['first']}))
            need(SC[q['first']]['status']!='done',q['first'],'is done without a review')
        else:need(q['first_review'].startswith('https://github.com/'),p,'first_review must be the link to the review')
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
        out+=[f"## {i} · {o['title']}",'',f"Text {text(o)} · {o['source'].split('.md. ',1)[1]} · `{d.name}/lesson.json` · scenes: {', '.join('`'+n+'`' for n in live(i))}",'','**Show:** '+e['Show'],'','| Step | Picture | Scene and settings | Tap | Start → end | Movement |','|---|---|---|---|---|---|']
        for s in o['steps']:
            n=s.get('scene',o['scene']);st={**o.get('set',{}).get(n,{}),**s.get('set',{})};m=s.get('do') or s.get('then',{}).get('do');v=SC[n]['moves'].get(m)
            g=e['go'][int(s['name'][2:])-1] if s['name'].startswith('go') else None
            pic=(g['picture']+(' '+g['after'] if g['after'] else '') or '(goes with the words)') if g else pics.get(s['name'],'see Show')
            out.append(f"| {s['name']} | {cell(pic)} | `{n}`"+(f' `{cell(j(st))}`' if st else '')+f" | {'`'+s['tap']['thing']+'`' if 'tap' in s else ''} | "+(f"`{v['from']}` → `{v['to']}`"+(' after the right answer' if s.get('right') else '') if v else f"`{s['at']}`")+f" | {'`'+m+'`' if m else ''} |")
        out.append('')
    (here/'lessons.md').write_text('\n'.join(out))
    out=['# Words that the approved text does not have','','Made by `check.py write`. A lesson needs buttons, wrong choices and tap lines, which the explanations do not contain. Everything else in the lessons is the approved text, letter by letter.','','**For the owner:** these are the only new words. Say which to change. “right” is the right answer in a short form for a button; the approved answer is spoken in full after it.','']
    total=0
    for i,(d,o) in LES.items():
        if i in PILOT:continue
        w=new_words(o);total+=len(w);out+=[f"## {i} · {o['title']}",'','| Step | What | Words |','|---|---|---|']+[f'| {a} | {b} | {cell(t)} |' for a,b,t in w]+['']
    out.insert(3,f'{total} short texts in 64 lessons. Fixed buttons: “Let me see”, “Next” and “Use it”, as in the first two lessons.');out.insert(4,'')
    (here/'new-words.md').write_text('\n'.join(out))
    ready=[n for n in SC if SC[n]['status']!='done']
    out=['# What waits for what','','Made by `check.py write`. Do not edit here.','',f"**The common base of all packages:** commit `{REG['base'] or 'not named yet'}` on `main`.",'','## Work packages','','| Package | Scenes | States | Movements | About how long they move | Lessons it needs nobody else for | Owner | Reviewer | First scene | First review |','|---|---|---|---|---|---|---|---|---|---|']
    home={i:{SC[n]['package'] for n in live(i)} for i in LES}
    for p,q in REG['packages'].items():
        c=[SC[n] for n in SC if SC[n]['package']==p];own=[i for i in LES if home[i]=={p}]
        out.append(f"| **{p}**: {q['name']} | {len(c)} | {sum(len(x['states']) for x in c)} | {sum(len(x['moves']) for x in c)} | {sum(m['ms'] for x in c for m in x['moves'].values())/1000:.0f} s | {len(own)}: {', '.join(own)} | "+('merged | the owner of the project |  |  |' if p=='pilot' else f"{q['owner'] or 'free'} | {q['reviewer'] or 'not named'} | `{q['first']}` | {'passed: '+q['first_review'] if q['first_review'] else 'not yet'} |"))
    c=[SC[n] for n in ready];out+=['',f"To draw: {len(ready)} scenes, {sum(len(x['states']) for x in c)} states, {sum(len(x['moves']) for x in c)} movements.",'','## Lessons','','A lesson appears in the game by itself as soon as all its scenes are in `main`.','','| Lesson | Title | Scenes to draw | Packages | Already there |','|---|---|---|---|---|']
    for i,(d,o) in LES.items():
        n=live(i);out.append(f"| {i} | {o['title']} | {', '.join('`'+x+'`' for x in n if SC[x]['status']!='done') or 'none'} | {', '.join(sorted(home[i]-{'pilot'})) or 'pilot'} | {', '.join('`'+x+'`' for x in n if SC[x]['status']=='done')} |")
    out+=['','## The first scene of each package','','It is drawn, sent with a silent recording and reviewed before the package goes on ([framework.md](framework.md)).','','| Package | First scene | Why this one |','|---|---|---|']+[f"| {p} | `{q['first']}` | {q['why_first']} |" for p,q in REG['packages'].items() if p!='pilot']
    many=sorted(((len({i for i,_,_ in USES[n]}),n) for n in SC),reverse=True)
    out+=['','## Scenes that several lessons share','','After the first scene, draw these early in their package: they open the most lessons.','','| Scene | Package | Lessons |','|---|---|---|']+[f"| `{n}` | {SC[n]['package']} | {', '.join(sorted({i for i,_,_ in USES[n]}))} |" for k,n in many if k>1]+['']
    (here/'status.md').write_text('\n'.join(out))
    print('written: scenes.md, lessons.md, new-words.md, status.md')

if __name__=='__main__':
    if sys.argv[1:2]==['scene']:finished(sys.argv[2])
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
