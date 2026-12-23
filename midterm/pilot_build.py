from pathlib import Path
import json
r=Path(__file__).parent
def get(file):
 return dict(x.split('|') for x in (r/'pilot'/file).read_text().splitlines())
def kit_room():
 # Kit Room as it is in the frozen game. pair.js opens it at the pair, and needs these two places exactly once.
 base=(r.parent/'Nile-City-Club-Grade-5.html').read_text()
 mark='},bundles={'
 assert base.count(mark)==1
 game=json.JSONDecoder().raw_decode(base[base.index(mark)+len(mark)-1:])[0]['tryouts']
 for place in ('if (clubStart) { startGame(clubStart); return; }',"'Referee time'"):assert game.count(place)==1,place
 return game
def pilot_sources(audio,small=False):
 en,ar=get('lines.txt'),get('arabic.txt')
 for lang,table in [('en',en),('ar',ar)]:
  for k in table:assert 'mid-'+lang+'-pilot-'+k in audio,k
 return 'const pilotSmall='+json.dumps(small)+',pilotEn='+json.dumps(en,ensure_ascii=False)+',pilotAr='+json.dumps(ar,ensure_ascii=False)+',pairTimes='+(r/'pilot'/'pair_times.json').read_text().replace('\n','')+';\n'+'\n'.join((r/f).read_text() for f in ('pairArt.js','weatherArt.js','pilot.js','pair.js'))
