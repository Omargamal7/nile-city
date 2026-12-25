# Packs: how to put in a new term or a new grade

A pack is one term of one grade: its lessons, exam pages, questions, recordings and missions. Everything else (the screens, the games, the clubhouse, coins and garden) is the engine. It stands outside this folder and is the same for every pack.

| Folder | What it is |
|---|---|
| `g5t1/` | Grade 5, Term 1. The finished pack, and the example of every kind of file |
| `sample/` | A tiny pack about football rules, with three lessons: one with a school question, and two in English only that share one scene, the model for Science and Maths. It shows the smallest set of files that works, and the test `midterm/qa/packtest.py` plays it. It is never published |
| `start.txt` | The pack that opens first on the website |
| `LESSONS.md` | How to write one lesson folder |

## A new pack in six steps
1. Copy `sample/` to a folder named g, the grade, t and the term: `g5t2`, `g6t1`. Change `pack.json`.
2. Put the school's sheet and its answers into the folder. **Nothing is written before they are here.** No question, answer or Arabic word is invented.
3. Write the exam pages (`bank/`), the lessons (`lessons/`), the questions of the games (`games/`) and the missions of the pack (`missions.json`).
4. Build and look: `python3 build.py g6t1`, then open `midterm/build/g6t1/index.html`. The build stops and names the file when something is missing or used twice.
5. Record the voice (`handoff/tools/README.md`, “voice”). An adult listens before the child does.
6. Set `"ready": true` in `pack.json`. From then on the website has the pack too, and its home screen has a link from one pack to the other. To open it first, write its name into `start.txt`. Then the older pack moves to a folder of its own on the website, and nothing the child did is lost.

`WITH=g6t1 python3 build.py` and `WITH=g6t1 python3 midterm/web_build.py` make the whole website with a pack that is not ready yet.

## The files of a pack
Only `pack.json` is needed. The rest may come one by one.

| File | What it holds |
|---|---|
| `pack.json` | see below |
| `lessons/<id>-<name>/` | one lesson each, as `LESSONS.md` says |
| `bank/<subject><page>.json` | one exam page: `title`, `topic`, `hook`, `teach`, `arabic` (the key sentence, in the language of the subject), `meaning`, `words`, and `items`. An item is the question, the answer, the hint, and the wrong choices if it has choices |
| `games/<game>.json` | the questions of one game, one on each line |
| `missions.json` | missions that name questions of this pack. The general ones are in `midterm/clubhouse/missions.json` |
| `audio/`, `pilot/`, `paper/` | recordings, and pictures cut from the sheet |
| `coach.txt`, `cues.txt`, `arabic_cues.py`, `dict.txt`, `routes/`, `listen1.json` … | extra help on the exam pages, as in `g5t1/` |
| `exam.js` and other scripts | maps, texts and special exercises that only this pack has. Named in `scripts` |

## pack.json
| Field | What it means |
|---|---|
| `grade`, `term` | make the name on the screen |
| `ready` | `false`: only built by name, never published |
| `subjects` | two letters for each: `ar`, `ma` (maths), `ss`, `sc` (science). Each has `name`, `sheet` (its name in the lessons), `groups` (number and heading of the lesson groups on the home screen) and `pages` (first page, last page, heading on the exam menu). Another subject borrows the colours of one of the four with `"look": "sc"` |
| `games` | games whose questions still stand in the game itself. See below |
| `scripts` | the pack's own scripts, in their order |
| `first`, `pair`, `stories` | only for `g5t1`: it was there before the packs, so its records keep their old place, and it has the pair lesson and the games' story pages |

## Which games take new questions
| Game | In a new pack |
|---|---|
| Penalty Shootout | **any subject**, English or Arabic: choices, or true and false |
| Plural Crafting | Arabic plurals and other words that are built from parts |
| Spot the Foul | sentences with a mistake to find |
| Egypt Treasure Map | places on the map of Egypt |
| Match Weather | weather and climate |
| Team Doctor | the body and health |
| Era Draft League, Build-a-Baller | not yet: their pictures are tied to the questions of Grade 5, Term 1. The build says so |
| Film Studio, Nile Diner, Rescue Egypt, Kit Room, Word Mine, Egypt Craft, Time Glitch | not yet: their questions of Grade 5, Term 1 stand inside the game. Do not list them in another pack |

Copy the form of a question from `g5t1/games/<game>.json`. In a new pack the file also names its `subject` and `topic`, and every question id starts with the name of the pack (`g6t1-…`), so it can never get a picture or a record of another question. The six games take new questions of their kind, but a picture that was drawn for one old question does not come along. Play the game and look: `PACK=g6t1 python3 midterm/qa/gametest.py penalty-shootout pictures`.

## What the child keeps
One player, one purse, one clubhouse and one garden for all packs. Lessons done, exam marks and answered questions are kept for each pack, and the backup code holds all of them.

## Tests
`midterm/qa/packtest.py` plays the sample pack and a website with two packs. `midterm/qa/before_publish.sh` runs it with all the others. The lesson and door tests play `g5t1`; when a second pack is ready, add its lessons there.
