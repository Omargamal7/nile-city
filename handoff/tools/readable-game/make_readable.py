"""Makes the readable copies of the built game: no sound, no pictures, no fonts, only the code and the words.

Run `python3 build.py` in the project root first. Then:
    python3 handoff/tools/readable-game/make_readable.py [OUTPUT_FOLDER]
Without a folder it writes over the copies next to this file.
"""
import json, re, sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
PAGE = HERE.parents[2] / 'midterm/build/index.html'
OUT = Path(sys.argv[1]) if len(sys.argv) > 1 else HERE

def strip(text):
    """Every recording, picture and font becomes [media]. Lines keep their numbers."""
    text = re.sub(r'(data:[\w/+.-]+(?:;[\w=-]+)*;base64,)[A-Za-z0-9+/=]{40,}', r'\1[media]', text)
    return re.sub(r'[A-Za-z0-9+/]{400,}={0,2}', '[media]', text)

if not PAGE.exists():
    sys.exit(f'{PAGE} is missing. Run python3 build.py first.')
page = strip(PAGE.read_text(encoding='utf-8'))

# One line of the page holds the opening stories and nine whole games. Each gets its own file.
line = next(l for l in page.split('\n') if l.startswith('const stories='))
spots = {m[1]: m.end() for m in re.finditer(r'(?:const |,)(stories|bundles)=(?=\{)', line)}
read = json.JSONDecoder().raw_decode
stories, stories_end = read(line, spots['stories'])
games, games_end = read(line, spots['bundles'])
short = (line[:spots['stories']] + '{/* in stories.json */}' + line[stories_end:spots['bundles']]
         + '{/* in games/, one file each */}' + line[games_end:])

(OUT / 'games').mkdir(parents=True, exist_ok=True)
(OUT / 'main-page.html').write_text(page.replace(line, short), encoding='utf-8')
(OUT / 'stories.json').write_text(json.dumps(stories, ensure_ascii=False, indent=1), encoding='utf-8')
for name, html in games.items():
    (OUT / 'games' / f'{name}.html').write_text(html, encoding='utf-8')
print(f'main-page.html, stories.json ({len(stories)} games) and {len(games)} files in games/ written to {OUT}')
