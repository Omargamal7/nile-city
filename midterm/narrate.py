from pathlib import Path
import sys,json,time,os
root=Path(__file__).resolve().parent
lang=sys.argv[1];run=sys.argv[2] if len(sys.argv)>2 else 'all'
base=root.parent/'speech'
src=(base/'render.py').read_text()
exec(src[:src.index('folder=')].replace('Path(__file__).resolve().parent','base'))
sample=False;folder=root/'audio'
code=src[src.index('for k,words in scripts.items():'):].replace('digest=base/','digest=folder/').replace("assert length>.5 and np.max(np.abs(np.frombuffer(wav,dtype='int16')))>1000,(lang,k)","if length<.4 or np.max(np.abs(np.frombuffer(wav,dtype='int16')))<1000: print('silent', k);continue").replace("'48k'","'40k'").replace("length_scale=1.2","length_scale=1.27")
for turn in range(150):
 scripts={}
 for f in sorted((root/'bank').glob('*.json')):
  try:g=json.loads(f.read_text())
  except: continue
  id=f.stem
  if lang=='en':scripts[id]=g['hook']+' '+g['teach']
  else:
   scripts[id]=g['arabic']
   for n,w in enumerate(g['words']):scripts[id+'-w'+str(n)]=w[0].strip().rstrip('.؟')+'.'
 exec(code)
 if len(list((root/'bank').glob('*.json')))==39 or run=='once':break
 time.sleep(4)
