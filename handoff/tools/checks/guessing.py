"""How far does guessing get him on screen 3 of the two new storyboards? Exact sums first, then 200,000 pretend runs. Opens nothing.
    python3 guessing.py
The rule: everyone does the first task. A wrong tap brings fresh task 1, a second wrong one brings fresh task 2.
After that the answer is shown with its reason, the door opens, and it is saved as "with help".
The table "How far guessing gets him" in handoff/review/final-storyboards.md comes from here. Change both together.
"""
import random
from fractions import Fraction as F

HALF, THIRD, RUNS = F(1, 2), F(1, 3), 200_000

def exact(first, fresh1, fresh2):
    """Chance of: right at once, right at fresh task 1, right at fresh task 2, answer shown."""
    ends = first, (1 - first) * fresh1, (1 - first) * (1 - fresh1) * fresh2, (1 - first) * (1 - fresh1) * (1 - fresh2)
    assert sum(ends) == 1
    return ends

# Arabic: two sentences. In each he picks who did it (1 of 2) and then an ending (1 of 2).
arabic = (HALF * HALF) ** 2
# Weather, first task: the picture to trust (1 of 3), what to build (1 of 2), two labels on three pictures (1 of 3).
# Weather, a fresh task: the picture (1 of 3), its label (1 of 2), what to build (1 of 2).
weather, weather_fresh = THIRD * HALF * THIRD, THIRD * HALF * HALF

def arabic_task():
    return all(random.choice(('pair', 'other')) == who and random.choice(('an', 'ayn')) == end for who, end in (('pair', 'an'), ('other', 'ayn')))

def weather_task():
    pictures = random.sample(['today', 'week', 'season'], 3)             # mixed places every time
    short, long = random.sample(pictures, 2)
    return random.choice(pictures) == 'season' and random.choice(('sprinkler', 'drain')) == 'drain' and short != 'season' and long == 'season'

def weather_fresh_task(right):
    pictures = random.sample(['today', 'week', 'season'], 3)
    return random.choice(pictures) == 'season' and random.choice(('short', 'long')) == 'long' and random.choice(('sprinkler', 'drain')) == right

def pretend(first, fresh1, fresh2):
    count = [0, 0, 0, 0]
    for _ in range(RUNS):
        count[0 if first() else 1 if fresh1() else 2 if fresh2() else 3] += 1
    return count

random.seed(7)
for name, sums, runs in (
        ('Arabic ', exact(arabic, arabic, arabic), pretend(arabic_task, arabic_task, arabic_task)),
        ('Weather', exact(weather, weather_fresh, weather_fresh), pretend(weather_task, lambda: weather_fresh_task('sprinkler'), lambda: weather_fresh_task('drain')))):
    out = lambda v: f'alone {v[0]:5.1f} | by luck in a fresh task {v[1] + v[2]:5.1f} | answer shown {v[3]:5.1f}   (in 100)'
    print(name, 'taps anything, exact sums :', out([float(x) * 100 for x in sums]), '| alone is 1 in', 1 / sums[0])
    print(name, 'taps anything, pretend runs:', out([x / RUNS * 100 for x in runs]))
print('Arabic : the same ending both times is never right, because every task needs both endings')
print('Weather: always the drain is wrong in fresh task 1, always the sprinkler is wrong in the first task and in fresh task 2')
print('Weather: always the drain, picture and labels blind: first task 1 in', 1 / (THIRD * THIRD), '| fresh task 2: 1 in', 1 / (THIRD * HALF))
