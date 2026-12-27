"""A pack is one term of one grade: its lessons, exam pages, recordings, papers and game questions, all in midterm/packs/<id>/.
The engine (the games, the clubhouse, the screens) lives outside and never names a pack. How to add one: midterm/packs/README.md.

PACK=<id> chooses the pack for every script. Without it, the pack named in midterm/packs/start.txt is used.
"""
from pathlib import Path
import json, os, re
r = Path(__file__).resolve().parent
START = (r / 'packs' / 'start.txt').read_text().strip()
FIXED = ('film', 'cafe', 'pilot', 'kit', 'mine', 'egypt', 'glitch')      # games whose questions are part of the game itself
def every(ready=True):
    """All packs, the start pack first. A pack with "ready": false is left out, unless it is asked for: WITH=g6t1 python3 build.py"""
    out = [p.parent.name for p in sorted((r / 'packs').glob('*/pack.json'))]
    out = [i for i in out if not ready or i in os.getenv('WITH', '').split() or json.loads((r / 'packs' / i / 'pack.json').read_text())['ready']]
    assert START in out, 'packs/start.txt names no ready pack: ' + START
    return sorted(out, key=lambda i: i != START)
ID = os.getenv('PACK') or START
P = r / 'packs' / ID
def out_dir(i):
    """The start pack is built into midterm/build, every other one into a folder with its own name."""
    d = r / 'build' if i == START else r / 'build' / i
    d.mkdir(parents=True, exist_ok=True)
    return d
def lite_page(i):
    return r.parent / 'Nile-City-Two-Lessons.html' if i == START else out_dir(i) / 'Nile-City-Two-Lessons.html'
def load(i=None):
    i = i or ID; p = r / 'packs' / i
    assert (p / 'pack.json').exists(), 'No pack called ' + i
    c = json.loads((p / 'pack.json').read_text())
    def need(ok, what): assert ok, 'packs/' + i + '/pack.json: ' + what
    need(re.fullmatch(r'g\d{1,2}t[12]|sample', i), 'the folder name is g, the grade, t and the term, such as g5t2 or g6t1')
    for k in ('grade', 'term', 'subjects', 'ready'): need(k in c, k + ' is missing')
    for s, v in c['subjects'].items():
        need(re.fullmatch('[a-z]{2}', s), 'a subject key has two small letters: ' + s)
        need(v.get('name') and v.get('sheet') and v.get('groups') is not None, 'name, sheet or groups is missing in ' + s)
        need([g[0] for g in v['groups']] == sorted(g[0] for g in v['groups']), 'the groups of ' + s + ' stand in the order of their numbers')
    games = sorted(f.stem for f in (p / 'games').glob('*.json')) if (p / 'games').exists() else []
    for g in games: need((r / 'games' / (g + '.html')).exists(), 'games/' + g + '.json has no game of that name')
    need(set(c.get('games', [])) <= set(FIXED), 'games lists only ' + ', '.join(FIXED))
    looks = [v.get('look', s) for s, v in c['subjects'].items()]
    need(set(looks) <= {'ar', 'ma', 'ss', 'sc', 'en'} and len(set(looks)) == len(looks), 'a subject is ar, ma, ss, sc or en, or borrows one of these looks with "look". No look twice')
    c['about'] = {}
    for g in games:
        q = json.loads((p / 'games' / (g + '.json')).read_text())
        if c.get('stories') and q.get('subject') != 'en': continue
        assert q.get('subject') in c['subjects'] and q.get('topic'), f'packs/{i}/games/{g}.json: "subject" (from pack.json) and "topic" are missing'
        c['about'][g] = {'subject': q['subject'], 'topic': q['topic'], 'title': q.get('title', q['topic'])}
    c['id'] = i; c['name'] = f"Grade {c['grade']} · Term {c['term']}"
    c['games'] = games + c.get('games', [])
    c.setdefault('first', False); c.setdefault('pair', False); c.setdefault('stories', False); c.setdefault('scripts', []); c.setdefault('sources', [])
    return c
def questions(i, game):
    """The questions of one game. A mistake is named here, before anybody plays."""
    q = json.loads((r / 'packs' / i / 'games' / (game + '.json')).read_text()); ids = set()
    first = json.loads((r / 'packs' / i / 'pack.json').read_text()).get('first')
    assert first or game not in ('era-draft-league', 'build-a-baller'), game + ' only works with the questions of Grade 5 Term 1: its pictures are tied to them'
    for x in q['items']:
        where = f"packs/{i}/games/{game}.json, question {x.get('id')}: "
        assert re.fullmatch(r'[\w-]{1,40}', str(x.get('id', ''))), where + 'id is missing or has other signs than letters, digits and -'
        assert x['id'] not in ids, where + 'the id is used twice'
        ids.add(x['id'])
        # The first pack's pictures belong to its ids. The prefix makes sure that no new question gets an old picture.
        assert first or x['id'].startswith(i + '-'), where + 'the id starts with ' + i + '-'
        if game == 'egypt-treasure-map': continue
        assert x.get('tier') in (1, 2, 3), where + 'tier is 1, 2 or 3'
        assert x.get('prompt') and x.get('hint'), where + 'prompt or hint is missing'
        if isinstance(x.get('answer'), int) and 'options' in x:
            assert 0 <= x['answer'] < len(x['options']) and len(set(x['options'])) == len(x['options']) > 1, where + 'answer is the place of the right option, counted from 0, and no option stands twice'
    return q
def missions(c):
    """The missions of the clubhouse that can be done with the games of this pack, then the pack's own."""
    every = json.loads((r / 'clubhouse' / 'missions.json').read_text()); here = set(c['games']); names = {m['id'] for m in every}
    out = [m for m in every if (m['game'] == '*' and (m['kind'] != 'games' or m['n'] <= len(here))) or m['game'] in here]
    own = r / 'packs' / c['id'] / 'missions.json'
    for m in json.loads(own.read_text()) if own.exists() else []:
        assert c['first'] or m['id'].startswith(c['id'] + '-'), 'mission ' + m['id'] + ': the id starts with ' + c['id'] + '-'
        assert m['id'] not in names, 'mission ' + m['id'] + ' exists already'
        assert m['game'] in here, 'mission ' + m['id'] + ' is for a game that this pack does not have'
        known = {x['id'] for x in questions(c['id'], m['game'])['items']} if m['game'] not in FIXED else None
        assert known is None or set(m.get('items', [])) <= known, 'mission ' + m['id'] + ' names an unknown question'
        names.add(m['id']); out.append(m)
    return out
