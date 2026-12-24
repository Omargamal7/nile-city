import subprocess, zipfile, hashlib, sys, shutil
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor
S=Path(sys.argv[1]); out=S/'zip23'; shutil.rmtree(out,ignore_errors=True); out.mkdir()
names=[n for n in subprocess.check_output(['git','ls-files','-z']).decode().split('\0') if n]
audio=[n for n in names if n.startswith('midterm/packs/g5t1/audio/')]; base='Nile-City-Club-Grade-5.html'
pdfs=['midterm/packs/g5t1/Social-Studies.pdf','midterm/packs/g5t1/Social-Studies-Key.pdf']; big='midterm/packs/g5t1/Arabic.pdf'
rest=[n for n in names if n not in set(audio) and n not in [base,big]+pdfs]
audio=[big]+audio
parts=[[],[base]+pdfs,[],[],[],[]]
small=[]; 
parts[0]=rest
size=0; tot=sum(Path(n).stat().st_size for n in audio)
for n in audio:
    parts[2+min(3,int(size/(tot/4)))].append(n); size+=Path(n).stat().st_size
def go(i):
    p=out/f'Nile-City-Checkpoint-23-part-{i+1}-of-6.zip'
    with zipfile.ZipFile(p,'x',zipfile.ZIP_DEFLATED,compresslevel=9) as z:
        for n in parts[i]: z.write(n,'Nile-City-Checkpoint-23/'+n)
    with zipfile.ZipFile(p) as z: assert not z.testzip()
    b=p.read_bytes(); return p.name,len(b),len(parts[i]),hashlib.sha256(b).hexdigest()
with ThreadPoolExecutor(4) as e:
    for r in e.map(go,range(6)): print(*r)
