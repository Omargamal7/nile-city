"""Checks the two final storyboards against their own lists. Run it again after changing a word in them. Reads only.
    python3 storyboards.py                      build the game first
    python3 storyboards.py word "two words"     also looks for words that must not be there, such as a name
"""
import collections, json, mmap, re, sys, unicodedata
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
REVIEW = ROOT / 'handoff/review'
read = lambda p: p.read_text(encoding='utf-8')
story = read(REVIEW / 'final-storyboards.md')
lines = json.loads(read(REVIEW / 'final-voice-lines.json'))
arabic = json.loads(read(REVIEW / 'final-arabic-list.json'))
seconds = json.loads(read(ROOT / 'handoff/tools/voice/voice-lines-measured.json'))

# 1. Did every point of the four reviewers get a decision?
decisions, points = read(REVIEW / 'fifth-agent/output/criticisms.md'), json.loads(read(REVIEW / 'fifth-agent/criticism-ids.json'))
def decided(point):
    kind, n = re.escape(point.rsplit('-', 1)[0]), int(point.rsplit('-', 1)[1])
    return (re.search(re.escape(point) + r'(?!\d)', decisions)
            or any(int(m[1]) <= n <= int(m[2]) for m in re.finditer(kind + r'-(\d+)\s*(?:to|–|-|…)\s*(?:' + kind + r'-)?(\d+)', decisions))
            or any(str(n) in re.findall(r'\d+', m[1]) for m in re.finditer(kind + r'-(\d+(?:\s*(?:,|and|&)\s*\d+)+)', decisions)))
missing = [p for p in points if not decided(p)]
print(f'1. Reviewers: {len(points) - len(missing)} of {len(points)} points have a decision. Missing: {missing}')

# 2. Does every line that uses an old recording have the same words as that recording?
game = {}
for lang, file in (('en', 'lines.txt'), ('ar', 'arabic.txt')):
    for row in read(ROOT / 'midterm/packs/g5t1/pilot' / file).splitlines():
        if '|' in row:
            name, text = row.split('|', 1)
            game[f'{lang}-pilot-{name}'] = text
with open(ROOT / 'midterm/build/index.html', 'rb') as f:
    page = mmap.mmap(f.fileno(), 0, access=mmap.ACCESS_READ)
    for m in re.finditer(rb'"(ar-match-weather-report-\d)":\{"text":"([^"]+)"', page):
        game[m[1].decode()] = m[2].decode()
same = lambda t: re.sub(r'[\s.]+', ' ', unicodedata.normalize('NFC', t)).strip()     # Arabic marks can be stored in two orders
new, look, by_ear = [], [], []
for x in lines:
    name = re.search(r'(?:en|ar)-(?:pilot|match-weather-report)-\w+', x['recording'])
    if name and name[0] in game:
        if same(game[name[0]]) != same(x['text']): look.append((name[0], x['text'], game[name[0]]))
    elif 'new' in x['recording'].lower(): new.append(x)
    elif (ROOT / 'midterm/packs/g5t1/audio' / (x['recording'].split()[0] + '.mp3')).exists(): by_ear.append(x['recording'])     # its words are not written down
    else: look.append((x['recording'], x['text']))
print(f'2. Voice: {len(lines)} lines. New ones: {len(new)} lines, {len({x["text"] for x in new})} different recordings, {len({x["text"] for x in new if x["language"] == "ar"})} of them Arabic. Different words: {look}. Compare by ear: {by_ear}')

# 3. How long does the voice take?
if [{k: v for k, v in x.items() if k != 's'} for x in seconds] != lines: print('3. voice-lines-measured.json no longer has the same lines. Measure the changed ones with voice/say.py.')
total = collections.defaultdict(float)
for x in seconds: total[x['lesson'], x['path'], x['screen']] += x['s']
print('3. Seconds of voice (every line once, so these are sums of lists, not of one path through the lesson):')
for (lesson, path, screen), s in total.items(): print(f'   {lesson} | {path} | {screen} | {s:.1f}')

# 4. Is every Arabic phrase of the storyboards in the Arabic list?
marks = re.compile('[\u064b-\u0652\u0670\u0640]')
plain = lambda t: re.sub(r'\s+', ' ', marks.sub('', t)).strip(' .،:؛!؟«»()')
known = [plain(x['text']) for x in arabic if len(plain(x['text'])) > 2]
phrases = re.findall(r'[\u0600-\u06FF\u25a2][\u0600-\u06FF\u25a2\u0640 .،:؛()▒▢]*[\u0600-\u06FF\u25a2.▢]', story)
unknown = sorted({p.strip(' .،:؛()') for p in phrases if len(re.sub('[^\u0621-\u064a]', '', p)) > 2 and not any(plain(p) in k or k in plain(p) for k in known)})
print(f'4. Arabic: {len(arabic)} phrases in the list, {sum(x["needs_a_person"] for x in arabic)} need a person to listen or read. In the storyboards but not in the list: {unknown}')

# 5. The book's rule for weather and climate, and your own words
rows = story.split('\n')
for i, row in enumerate(rows[:next(i for i, r in enumerate(rows) if r.startswith('## Time and guessing'))], 1):
    if re.search(r'(?i)many years|thirty|30 years|average', row): print('5. Climate is a season or a year in his book (page 22). Look at line', i, row[:160])
for word in sys.argv[1:]:
    where = [n for n, t in (('storyboards', story), ('voice lines', json.dumps(lines, ensure_ascii=False)), ('Arabic list', json.dumps(arabic, ensure_ascii=False))) if word.lower() in t.lower()]
    if where: print(f'5. Found word number {sys.argv.index(word)} in', where)
print('5. Done')
