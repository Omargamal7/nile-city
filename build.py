"""Rebuild both games locally. Use --verify-17 only before editing."""
import hashlib, json, shutil, subprocess, sys
from pathlib import Path
root = Path(__file__).resolve().parent
src = root / 'midterm'
out = src / 'build'
out.mkdir(exist_ok=True)
for script in ('pilot_small.py', 'build_game.py'):
    subprocess.run([sys.executable, '-B', str(src / script)], check=True, cwd=root)
lite = root / 'Nile-City-Two-Lessons.html'
shutil.copyfile(lite, out / lite.name)
if '--verify-17' in sys.argv:
    expected = json.loads((root / 'checkpoint17.json').read_text())
    for name, digest in expected.items():
        path = (src if name.endswith('.pdf') else out) / name
        if hashlib.sha256(path.read_bytes()).hexdigest() != digest:
            raise SystemExit('Checkpoint 17 mismatch in ' + name)
        print('Verified', name)
