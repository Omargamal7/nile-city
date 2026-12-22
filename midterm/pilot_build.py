from pathlib import Path
import json
r=Path(__file__).parent
def get(file):
 return dict(x.split('|') for x in (r/'pilot'/file).read_text().splitlines())
def pilot_sources(audio,small=False):
 en,ar=get('lines.txt'),get('arabic.txt')
 for lang,table in [('en',en),('ar',ar)]:
  for k in table:assert 'mid-'+lang+'-pilot-'+k in audio,k
 return 'const pilotSmall='+json.dumps(small)+',pilotEn='+json.dumps(en,ensure_ascii=False)+',pilotAr='+json.dumps(ar,ensure_ascii=False)+';\n'+'\n'.join((r/f).read_text() for f in ('pairArt.js','weatherArt.js','pilot.js'))
