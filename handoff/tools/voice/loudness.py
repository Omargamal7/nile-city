"""Prints how loud a recording is, every 0.06 seconds, from 00 to 99. It shows when each word starts, so a picture can move with it.
    voice/venv/bin/python voice/loudness.py ../../midterm/packs/g5t1/audio/ar-pilot-thank.mp3
"""
import subprocess, sys
import numpy as np

for file in sys.argv[1:]:
    raw = subprocess.check_output(['ffmpeg', '-loglevel', 'error', '-i', file, '-f', 's16le', '-ar', '16000', '-ac', '1', '-'])
    sound = np.frombuffer(raw, dtype='int16').astype(float)
    loud = np.sqrt(np.convolve(sound ** 2, np.ones(320) / 320, 'same'))[::320]
    print(file.split('/')[-1], round(len(sound) / 16000, 2), 's')
    print(' '.join(f'{i * .02:.2f}:{int(v * 99):02d}' for i, v in enumerate(loud / loud.max()) if i % 3 == 0))
