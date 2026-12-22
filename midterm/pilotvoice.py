from pathlib import Path
import sys,json,time,os,re
root=Path(__file__).resolve().parent
exec((root/'narrate.py').read_text().split('for turn in range')[0])
path=root/'pilot'/('lines.txt' if lang=='en' else 'arabic.txt')
scripts={'pilot-'+k:v for k,v in (line.split('|') for line in path.read_text().splitlines())}
exec(code)
