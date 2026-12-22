from pathlib import Path
import sys,json,time,os,re
root=Path(__file__).resolve().parent
exec((root/'narrate.py').read_text().split('for turn in range')[0])
scripts={}
for line in (root/'coach.txt').read_text().splitlines():
 k,tag,title,en,ar,gloss=line.split('|')
 scripts['coach-'+k]=en if lang=='en' else tag+'. '+ar
if lang=="ar":
 for line in (root/"dict.txt").read_text().splitlines():
  key,phrase=line.split(" ",1);scripts["dict-"+key]=phrase
exec(code)
