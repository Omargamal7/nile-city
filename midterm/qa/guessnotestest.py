"""Actual Grade 6 lesson Notes regression. Serve the Grade 6 lite page and set NILE_URL."""
from small import *

ID='g6sc10'
def data():
    return ev(f"lessonData('{ID}')")
def notes():
    return ev("""()=>{const root=document.createElement('div');root.innerHTML=lessonNotes(lessons.g6sc10);return [...root.querySelectorAll('section>div')].map(d=>[d.querySelector('b')?.textContent,d.querySelector('span')?.textContent])}""")
def tap(choice):
    page.locator(f'.lsPicks [data-name="{choice}"]').click(timeout=20000)
    wait(50)
def guessrow():
    return next(v for k,v in notes() if v.startswith('Unmarked guess'))
ev("delete courseShelf().pilots;lessonStart('g6sc10','again')")
tap('bladder')
d=data()
assert d['run']['guesses']['guess']['choice']=='bladder',d
assert not d['run'].get('wrong') and 'guess' not in d['run'].get('first',{}),d
assert 'bladder' in guessrow().lower(),notes()
assert not any(v=='right first time' for _,v in notes()),notes()
# The scored Try remains graded, and first wrong choice survives correction.
ev("lessonStart('g6sc10','try')")
tap('c');tap('b')
d=data();assert d['run']['first']['try']=='c' and d['run']['wrong'],d
ev("lessons.g6sc10.L.record()")
assert data()['first']['first']['try']=='c',data()
# Replay can have a different guess and a correct Try; it does not overwrite first-run evidence.
ev("lessonStart('g6sc10','again')");tap('kidneys')
ev("lessonStart('g6sc10','try')");tap('b')
ev("lessons.g6sc10.L.record()")
d=data()
assert d['first']['first']['try']=='c' and d['latest']['first']['try']=='right',d
assert d['latest']['guesses']['guess']['choice']=='kidneys' and d['latest']['result']=='alone',d
# Old saved default "right" means only that a free guess was made, not correctness.
ev("lessonData('g6sc10').latest={first:{guess:'right',try:'right'}}")
assert guessrow()=='Unmarked guess (choice not retained)',notes()
assert sum(v=='right first time' for _,v in notes())==1,notes()
assert not errors,errors
print('PASS: free guesses ungraded; graded first answer/replay kept; legacy notes honest')
browser.close()
