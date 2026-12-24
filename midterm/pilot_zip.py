from pathlib import Path
import zipfile,sys
r=Path(__file__).parent
files=[r/'build'/n for n in ['index.html','Read-me.txt','Coverage.csv']]+[r/'packs'/'g5t1'/n for n in ['Arabic.pdf','Social-Studies.pdf','Social-Studies-Key.pdf']]+[r.parent/'Nile-City-Two-Lessons.html']
out=r.parent/('Nile-City-Midterm-'+sys.argv[1]+'.zip')
with zipfile.ZipFile(out,'x',zipfile.ZIP_DEFLATED,compresslevel=2) as z:
 for f in files:z.write(f,f.name)
with zipfile.ZipFile(out) as z:
 assert not z.testzip() and all(z.read(f.name)==f.read_bytes() for f in files)
 print(out.stat().st_size,z.namelist())
