from arabic_cues import cue
from pathlib import Path
def add_help(bank,r):
 cards={}
 for line in (r/'coach.txt').read_text().splitlines():
  k,*data=line.split('|')
  assert len(data)==5 and k not in cards
  cards[k]=data
 for k,g in bank.items():
  path=r/'routes'/k
  assert path.exists(),k
  route=path.read_text().split()
  assert len(route)==len(g['items']),(k,len(route),len(g['items']))
  assert all(t in cards for t in route),k
  g['help']=route
  if k.startswith("ar"):g["cue"]=[cue(int(k[2:]),j,t,g["items"][j][0]) for j,t in enumerate(route)]
  if k.startswith('ss'):
   g['cue']=(r/'cues.txt').read_text().splitlines()[int(k[2:])-1].split('|')
   assert len(g['cue'])==len(route),k
 return cards
