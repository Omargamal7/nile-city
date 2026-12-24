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
 return [p for p in sorted((P/'lessons').iterdir()) if p.is_dir() and (p/'lesson.js').exists() and (p.name[0]!='_' or os.getenv('LESSON_EXAMPLE'))]
def lesson_css():
 out=(r/'rule.css').read_text()+((r/'clubhouse'/'house.css').read_text() if (r/'clubhouse'/'house.css').exists() else '')
 for p in lesson_folders():
  if (p/'lesson.css').exists():
   css=(p/'lesson.css').read_text();mine='.L-'+lesson_id(p)
   for rule in re.findall(r'([^{}]+)\{',re.sub(r'/\*.*?\*/','',css,flags=re.S)):
    rule=rule.strip()
    if rule[0]!='@' and not re.fullmatch(r'from|to|[\d.%, ]+',rule):assert all(x.strip().startswith(mine) for x in rule.split(',')),(p.name,'every rule starts with '+mine,rule)
   out+=css
 return out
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
 js=[(r/f).read_text() for f in ('pairArt.js','weatherArt.js','pilot.js','pair.js','clubhouse/bank.js','games/sound.js','lesson.js','door.js','ruleKit.js','textKit.js','scienceKit.js','mathsKit.js')]
 # The clubhouse: things and missions are data, the rest is drawn by houseArt.js, garden.js and house.js.
 js.insert(0,'const clubThings='+json.dumps(json.loads((r/'clubhouse'/'things.json').read_text()),ensure_ascii=False)+',clubMissions='+json.dumps(missions(c),ensure_ascii=False)+';')
 js+=[(r/'clubhouse'/f).read_text() for f in ('houseArt.js','garden.js','house.js') if (r/'clubhouse'/f).exists()]
 silent=[]
 for p in lesson_folders():
  i=lesson_id(p);code=''.join((p/f).read_text()+'\n' for f in ('art.js','lesson.js') if (p/f).exists())
  assert re.search(r"\bid:'"+i+"'",code),(p.name,"lesson({id:'"+i+"' … is missing")
  assert not re.search(r'https?://(?!www\.w3\.org)|\bfetch\(|\beval\(|<script src',code),(p.name,'no network, no eval')
  for lang,table in [('en',en),('ar',ar)]:
   if not (p/(lang+'.txt')).exists():continue
   for k,v in get(p/(lang+'.txt')).items():
    assert k.startswith(i) and k not in table,(p.name,'a voice key starts with '+i+' and is used once',k)
    table[k]=v
    if 'mid-'+lang+'-pilot-'+k not in audio:silent.append(lang+'-'+k)
  for lang,k in re.findall(r"'(en|ar)-([A-Za-z0-9]+)'",code):assert k in (en if lang=='en' else ar),(p.name,'no such line',lang+'-'+k)
  js.append(";(()=>{'use strict'\n"+code+'})();')
 if silent:print(len(silent),'lines have no recording yet:',', '.join(silent[:6]),'…')
 return 'const pilotSmall='+json.dumps(small)+',pilotEn='+json.dumps(en,ensure_ascii=False)+',pilotAr='+json.dumps(ar,ensure_ascii=False)+',pairTimes='+((P/'pilot'/'pair_times.json').read_text().replace('\n','') if (P/'pilot'/'pair_times.json').exists() else '{}')+';\n'+'\n'.join(js)
