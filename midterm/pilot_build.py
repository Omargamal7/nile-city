from pathlib import Path
import json, os, re
r=Path(__file__).parent
def get(path):
 table={}
 for x in path.read_text().splitlines():
  if not x.strip():continue
  k,v=x.split('|',1)
  assert re.fullmatch('[A-Za-z0-9]+',k) and k not in table,(str(path),k)
  table[k]=v
 return table
def kit_room():
 # Kit Room as it is in the frozen game. pair.js opens it at the pair, and needs these two places exactly once.
 game=bundle('tryouts')
 for place in ('if (clubStart) { startGame(clubStart); return; }',"'Referee time'"):assert game.count(place)==1,place
 return game
def match_weather():
 # The weather lesson opens Match Weather at its five weather questions, and needs these places as they are.
 game=bundle('match-weather-report')
 assert game.count('  renderSeasonsChips(null);\n  startTier(1);\n})();')==1
 assert re.findall(r'id: "(mwr-t1-0[1-5])"',game)==['mwr-t1-0'+str(i) for i in range(1,6)]
 return game
def bundle(name):
 base=(r.parent/'Nile-City-Club-Grade-5.html').read_text()
 mark='},bundles={'
 assert base.count(mark)==1
 return json.JSONDecoder().raw_decode(base[base.index(mark)+len(mark)-1:])[0][name]
def lesson_folders():
 # Every folder in midterm/lessons is one lesson. A folder whose name starts with _ is left out, except with LESSON_EXAMPLE=1.
 return [p for p in sorted((r/'lessons').iterdir()) if p.is_dir() and (p/'lesson.js').exists() and (p.name[0]!='_' or os.getenv('LESSON_EXAMPLE'))]
def lesson_css():
 out=(r/'rule.css').read_text()
 for p in lesson_folders():
  if (p/'lesson.css').exists():
   css=(p/'lesson.css').read_text();mine='.L-'+lesson_id(p)
   for rule in re.findall(r'([^{}]+)\{',re.sub(r'/\*.*?\*/','',css,flags=re.S)):
    rule=rule.strip()
    if rule[0]!='@' and not re.fullmatch(r'from|to|[\d.%, ]+',rule):assert all(x.strip().startswith(mine) for x in rule.split(',')),(p.name,'every rule starts with '+mine,rule)
   out+=css
 return out
def lesson_id(p):return p.name.strip('_').split('-')[0]
def pilot_sources(audio,small=False):
 en,ar=get(r/'pilot'/'lines.txt'),get(r/'pilot'/'arabic.txt')
 for lang,table in [('en',en),('ar',ar)]:
  for k in table:assert 'mid-'+lang+'-pilot-'+k in audio,k
 js=[(r/f).read_text() for f in ('pairArt.js','weatherArt.js','pilot.js','pair.js','lesson.js','ruleKit.js','textKit.js')]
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
  js.append("(()=>{'use strict'\n"+code+'})();')
 if silent:print(len(silent),'lines have no recording yet:',', '.join(silent[:6]),'…')
 return 'const pilotSmall='+json.dumps(small)+',pilotEn='+json.dumps(en,ensure_ascii=False)+',pilotAr='+json.dumps(ar,ensure_ascii=False)+',pairTimes='+(r/'pilot'/'pair_times.json').read_text().replace('\n','')+';\n'+'\n'.join(js)
