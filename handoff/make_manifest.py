"""Writes MANIFEST.csv again: every file git knows, with its size and SHA-256. Run it from the main folder before a checkpoint ZIP."""
import csv, hashlib, subprocess
from pathlib import Path
names = subprocess.check_output(['git', '-c', 'core.quotepath=off', 'ls-files', '-z']).decode().split('\0')
with open('MANIFEST.csv', 'w', newline='') as f:
    w = csv.writer(f, lineterminator='\n')
    w.writerow(['Relative path', 'Bytes', 'SHA-256'])
    for n in sorted(x for x in names if x and x != 'MANIFEST.csv' and Path(x).is_file()):
        b = Path(n).read_bytes()
        w.writerow([n, len(b), hashlib.sha256(b).hexdigest()])
