"""Builds the games of every ready pack. The pack in midterm/packs/start.txt goes to midterm/build, every other one to midterm/build/<pack>/.
  python3 build.py            every ready pack
  python3 build.py g6t1       one pack, also while it is not ready yet
  WITH=g6t1 python3 build.py  every ready pack and this one (the same for midterm/web_build.py)
--verify-17 only fits the untouched Checkpoint 17 (see README.md)."""
import hashlib, json, os, shutil, subprocess, sys
from pathlib import Path
root = Path(__file__).resolve().parent
src = root / 'midterm'
sys.path.insert(0, str(src)); sys.dont_write_bytecode = True
from packs import START, every, lite_page, out_dir
for pack in [a for a in sys.argv[1:] if a[0] != '-'] or every():
    print('---', pack)
    for script in ('pilot_small.py', 'build_game.py'):
        subprocess.run([sys.executable, '-B', str(src / script)], check=True, cwd=root, env={**os.environ, 'PACK': pack})
    if pack == START:
        shutil.copyfile(lite_page(pack), out_dir(pack) / lite_page(pack).name)
if '--verify-17' in sys.argv:
    out = src / 'build'
    expected = json.loads((root / 'checkpoint17.json').read_text())
    for name, digest in expected.items():
        path = (src / 'packs' / 'g5t1' if name.endswith('.pdf') else out) / name
        if hashlib.sha256(path.read_bytes()).hexdigest() != digest:
            raise SystemExit('Checkpoint 17 mismatch in ' + name)
        print('Verified', name)
