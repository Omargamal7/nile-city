from pathlib import Path
import json, os, re
from packs import P,load,missions,questions,r
def get(path):
 table={}
 for x in path.read_text().splitlines():
  if not x.strip():continue
  k,v=x.split('|',1)
  assert re.fullmatch('[A-Za-z0-9]+',k) and k not in table,(str(path),k)
  table[k]=v
 return table
def text(x):return json.dumps(x,ensure_ascii=False).replace('<','\\u003c')
def bundles(pack=None):
 # The framed games. Their source is midterm/games/<name>.html; sound.js, club.js and club.css are shared and go into the head of each.
 # The questions come from the pack: packs/<id>/games/<name>.json. A game without questions is not in the page.
 c=load(pack);out={}
 for p in sorted((r/'games').glob('*.html')):
  own=p.stem=='tryouts'
  if not (set(c['games'])&{'kit','mine','egypt','glitch'} if own else p.stem in c['games']):continue
  game=p.read_text()
  assert game.count('<head>')==1 and game.count('</head>')==1,p.name
  assert not re.search(r'https?://(?!www\.w3\.org)|\bfetch\(|\beval\(|<script src',game),(p.name,'no network, no eval')
  out[p.stem]=game.replace('</head>','<style>'+(r/'games'/'club.css').read_text()+'</style>\n<script>'+('' if own else 'const clubQuestions='+text(questions(c['id'],p.stem))+';\n')+(r/'games'/'sound.js').read_text()+(r/'games'/'club.js').read_text()+'</script></head>')
 return out
def lesson_folders():
 # Every folder in the pack's lessons/ is one lesson. A folder whose name starts with _ is left out, except with LESSON_EXAMPLE=1.
 # A lesson is lesson.js (words and pictures together, the older way) or lesson.json (only words; its pictures are scenes).
 out=[]
 for p in sorted((P/'lessons').iterdir()):
  if not p.is_dir() or p.name[0]=='_' and not os.getenv('LESSON_EXAMPLE'):continue
  if (p/'lesson.js').exists():out.append(p)
  elif (p/'lesson.json').exists() and all((SCENES/(s+'.js')).exists() for s in lesson_scenes(p)):out.append(p)
 return out
SCENES=r/'scenes'
def content(p):return json.loads((p/'lesson.json').read_text())
def lesson_scenes(p):
 o=content(p);return sorted({s.get('scene',o.get('scene')) for s in o['steps']+[o.get('cover',{})]})
def waiting():
 # What a lesson asks of the scenes that nobody has drawn yet.
 out={}
 for p in sorted((P/'lessons').iterdir()) if (P/'lessons').exists() else []:
  if not (p/'lesson.json').exists():continue
  o=content(p);scene_lesson(p)   # Checks the words now, long before the pictures are there.
  for s in o['steps']:
   n=s.get('scene',o.get('scene'))
   if (SCENES/(n+'.js')).exists():continue
   w=out.setdefault(n,{'lessons':set(),'set':set(),'states':set(),'moves':set(),'things':set()});w['lessons'].add(lesson_id(p))
   w['set']|=set(s.get('set',{}))|set(o.get('set',{}).get(n,{}));w['states']|={s.get('at')};w['things']|={s.get('tap',{}).get('thing')}
   w['moves']|={s.get('do'),s.get('then',{}).get('do'),*s.get('oops',{}).values()}
 return {n:{k:sorted(v-{None}) for k,v in w.items()} for n,w in out.items()}
def scene_lesson(p):
 # The words of lesson.json become the lesson: each spoken text gets the key of its recording, made from the lesson and the step.
 o=content(p);i=lesson_id(p);lines={}
 assert not {'id'}&set(o),(p.name,'the id is the name of the folder')
 def key(name,text):
  k=i+name;assert re.fullmatch('[A-Za-z0-9]+',k) and k not in lines and '|' not in text and text.strip(),(p.name,'step names have only letters and digits, and stand once',k)
  lines[k]=text;return 'en-'+k
 names=[s['name'] for s in o['steps']];assert len(set(names))==len(names),(p.name,'two steps have the same name')
 for s in o['steps']:
  assert set(s)<=set('name scene set at do say next tap choices right free ask wrong oops then look'.split()),(p.name,s['name'],'unknown field',set(s))
  N=s['name'][0].upper()+s['name'][1:]
  for f in ('say','ask'):
   if f in s:s[f]=key(N,s[f])
  if isinstance(s.get('wrong'),str):s['wrong']=key(N+'No',s['wrong'])
  elif 'wrong' in s:s['wrong']={k:key(N+'No'+k[0].upper()+k[1:],v) for k,v in s['wrong'].items()}
  for f in ('tap','then'):
   if f in s:
    t='ask' if f=='tap' else 'say';s[f][t]=key(N+f.capitalize(),s[f][t])
 if 'later' in o:
  if 'choices' in o['later']:
   opt=o['later']['choices'];assert isinstance(opt,dict) and 2<=len(opt)<=5 and o['later'].get('right') in opt and len(set(opt.values()))==len(opt),(p.name,'invalid later MCQ')
  o['later']['say']=key('Later',o['later'].get('say',o['later']['ask']))
  o['later']['answer']=[{'text':t,'part':part,'key':key('Later'+'ABCDEF'[n],t)} for n,(t,part) in enumerate(o['later']['answer'])]
 return "sceneLesson({id:'"+i+"',..."+text(o)+'})',lines
def home_ready():
 h=r/'clubhouse'/'home'
 return all((h/f).is_file() for f in ('vendor/three.min.js','catalog/items.js','catalog/layout.js','adapter/host.js','engine/index.js','art/index.js','ui/index.js','ui/home.css'))
def home_sources():
 if not home_ready():return []
 h=r/'clubhouse'/'home'
 # Engine and art expose private global namespaces via their self-contained index.js.
 # Additional dependencies must be listed explicitly in package files.json, in order.
 def package(name):
  d=h/name
  manifest=d/'files.json'
  files=json.loads(manifest.read_text()) if manifest.exists() else ['index.js']
  assert isinstance(files,list) and files and 'index.js' in files and len(set(files))==len(files),name
  for f in files:assert isinstance(f,str) and f.endswith('.js') and not f.startswith('/') and '..' not in Path(f).parts and (d/f).is_file(),(name,f)
  return [(d/f).read_text() for f in files]
 return ['/*\n'+(h/'vendor/THREE-LICENSE.txt').read_text()+'\n*/']+[(h/f).read_text() for f in ('vendor/three.min.js','catalog/items.js','catalog/layout.js','adapter/host.js')]+package('engine')+package('art')+[(h/'ui/index.js').read_text()]
def lesson_css():
 out=(r/'rule.css').read_text()+(r/'arabicPractice.css').read_text()+((r/'clubhouse'/'house.css').read_text() if (r/'clubhouse'/'house.css').exists() else '')
 if home_ready():out+='\n'+(r/'clubhouse'/'home'/'ui'/'home.css').read_text()
 out+='\n'+(r/'clubhouse'/'lightgames'/'style.css').read_text()+'\n'+(r/'clubhouse'/'zoo'/'style.css').read_text()
 for p in lesson_folders():
  if (p/'lesson.js').exists() and (p/'lesson.css').exists():
   css=(p/'lesson.css').read_text();mine='.L-'+lesson_id(p)
   for rule in re.findall(r'([^{}]+)\{',re.sub(r'/\*.*?\*/','',css,flags=re.S)):
    rule=rule.strip()
    if rule[0]!='@' and not re.fullmatch(r'from|to|[\d.%, ]+',rule):assert all(x.strip().startswith(mine) for x in rule.split(',')),(p.name,'every rule starts with '+mine,rule)
   out+=css
 for n in used_scenes():
  if (SCENES/(n+'.css')).exists():
   css=(SCENES/(n+'.css')).read_text()
   for rule in re.findall(r'([^{}]+)\{',re.sub(r'/\*.*?\*/','',css,flags=re.S)):
    rule=rule.strip()
    if rule[0]!='@' and not re.fullmatch(r'from|to|[\d.%, ]+',rule):assert all(x.strip().startswith('.S-'+n) for x in rule.split(',')),(n+'.css','every rule starts with .S-'+n,rule)
   out+=css
 return out
def used_scenes():
 # Only the scenes that a lesson of this pack uses are in the page.
 return sorted({n for p in lesson_folders() if (p/'lesson.json').exists() and not (p/'lesson.js').exists() for n in lesson_scenes(p)})
def course_source():
 # The pack that is open, for the screens (course.js). Where a file came from stays out of it.
 c=load();c={k:v for k,v in c.items() if k not in ('ready','scripts','sources')}
 c['subjects']={s:{k:v for k,v in o.items() if k not in ('source','answers')} for s,o in c['subjects'].items()}
 return 'const openPack='+text(c)+';\n'+(r/'course.js').read_text()
def lesson_id(p):return p.name.strip('_').split('-')[0]
def pilot_sources(audio,small=False):
 c=load();en,ar=[get(P/'pilot'/f) if (P/'pilot'/f).exists() else {} for f in ('lines.txt','arabic.txt')]
 for lang,table in [('en',en),('ar',ar)]:
  for k in table:assert 'mid-'+lang+'-pilot-'+k in audio,k
 practice_map=json.loads((P/'practice-audio-map.json').read_text()) if (P/'practice-audio-map.json').exists() else {}
 js=['const arabicPracticeAudioMap='+text(practice_map)+';']+[(r/f).read_text() for f in ('pairArt.js','weatherArt.js','pilot.js','pair.js','clubhouse/bank.js','games/sound.js','lesson.js','arabicPractice.js','door.js','ruleKit.js','textKit.js','scene.js')]
 # The unscored writing studio only ships with a supported full English pack.
 # Its offline HTML is JSON-escaped (including closing script tags) and its
 # parent adapter keeps draft text outside the synced competitive save envelope.
 studio=not small and 'en' in c['subjects'] and int(c['grade']) in (5,6)
 js+=['const writingStudioHTML='+text((r/'writing'/'studio.html').read_text() if studio else None)+';']
 if studio:js.append((r/'writing'/'host.js').read_text())
 if used_scenes():js+=[(SCENES/f).read_text() for f in ('scienceKit.js','mathsKit.js')]
 for n in used_scenes():
  code=(SCENES/(n+'.js')).read_text()
  assert re.search(r"\bscene\('"+n+"'",code),(n+'.js',"scene('"+n+"', … is missing")
  assert not re.search(r'https?://(?!www\.w3\.org)|\bfetch\(|\beval\(|<script src',code),(n+'.js','no network, no eval')
  js.append(";(()=>{'use strict'\n"+code+'})();')
 for n,w in waiting().items():print('waits for the scene',n+':','; '.join(k+' '+', '.join(v) for k,v in w.items() if v))
 # The clubhouse: things and missions are data, the rest is drawn by houseArt.js, garden.js and house.js.
 js.insert(0,'const clubThings='+json.dumps(json.loads((r/'clubhouse'/'things.json').read_text()),ensure_ascii=False)+',clubMissions='+json.dumps(missions(c),ensure_ascii=False)+';')
 js+=home_sources()
 js.append((r/'clubhouse'/'zoo'/'index.js').read_text())
 js.append((r/'clubhouse'/'lightgames'/'index.js').read_text())
 js+=[(r/'clubhouse'/f).read_text() for f in ('houseArt.js','garden.js','house.js') if (r/'clubhouse'/f).exists()]
 silent=[]
 for p in lesson_folders():
  i=lesson_id(p);own={}
  if (p/'lesson.js').exists():code=''.join((p/f).read_text()+'\n' for f in ('art.js','lesson.js') if (p/f).exists())
  else:code,own=scene_lesson(p)
  assert re.search(r"\bid:'"+i+"'",code),(p.name,"lesson({id:'"+i+"' … is missing")
  assert not re.search(r'https?://(?!www\.w3\.org)|\bfetch\(|\beval\(|<script src',code),(p.name,'no network, no eval')
  for lang,table in [('en',en),('ar',ar)]:
   for k,v in (get(p/(lang+'.txt')) if (p/(lang+'.txt')).exists() else own if lang=='en' else {}).items():
    assert k.startswith(i) and k not in table,(p.name,'a voice key starts with '+i+' and is used once',k)
    table[k]=v
    if 'mid-'+lang+'-pilot-'+k not in audio:silent.append(lang+'-'+k)
  for lang,k in re.findall(r"'(en|ar)-([A-Za-z0-9]+)'",code):assert k in (en if lang=='en' else ar),(p.name,'no such line',lang+'-'+k)
  js.append(";(()=>{'use strict'\n"+code+'})();')
 if silent:print(len(silent),'lines have no recording yet:',', '.join(silent[:6]),'…')
 return 'const pilotSmall='+json.dumps(small)+',pilotEn='+json.dumps(en,ensure_ascii=False)+',pilotAr='+json.dumps(ar,ensure_ascii=False)+',pairTimes='+((P/'pilot'/'pair_times.json').read_text().replace('\n','') if (P/'pilot'/'pair_times.json').exists() else '{}')+';\n'+'\n'.join(js)
