# How to write a lesson folder

One folder is one lesson. The build finds it by itself, puts its tile on Learn Mode, its link on the exam page and its record in the adult's notes. You never edit a file outside your folder. The paths here are those of Grade 5, Term 1; another term has the same folders under its own name (`midterm/packs/README.md`).

```
midterm/packs/g5t1/lessons/ss01-location/
  lesson.js      the lesson: lesson({id:'ss01', …})
  art.js         its pictures, as SVG strings (optional)
  lesson.css     only if the shared look is not enough (every rule starts with .L-ss01)
  en.txt         every spoken English line:  ss01Why|Why is it hot here?
  ar.txt         every spoken Arabic line, same form
  notes.md       the plan, the source of every fact and Arabic word, the sheet tasks it covers, and your doubts
```

The id is the folder name up to the first dash. Every voice key starts with the id. **The model to copy is `ss03b-daynight/`.** It is complete and it passes every check. Read all of it first.

**Every new lesson keeps its words apart from its pictures** (owner, 25 December 2026): `lesson.json` holds the words, a scene in `midterm/scenes/` the pictures. Read `midterm/scenes/README.md` first. The rest of this file describes the 38 Arabic and Social Studies lessons, where both stand together in `lesson.js` (the map lesson `ss12` was added to them on 25 December).

**Science or Maths?** They are taught in English and have no school question or exam page. Read “Science and Maths: English only” below. Where it differs from the rest of this file, it wins for these two subjects.

## The method (Arabic and Social Studies)
1. **Pure explanation,** never a new game. At most three screens, about two minutes, one idea. If a lesson needs two ideas, make two folders (`ss07a-…`, `ss07b-…`).
2. **Puzzle, change, use.** Screen 1: a small real situation and his own guess, not marked. Screen 2: he does something (turns, steps back, moves, adds) and sees why. Screen 3: a new case, where a wrong idea leads to a visible wrong result.
3. **One wrong tap on screen 3 means one fresh task,** then the lesson goes on. Never a third task. He must never get stuck.
4. **Every movement teaches.** The voice says short plain English, two sentences at most. He is about ten, thinks in English and is weak in school Arabic. Football and building examples help.
5. **The Arabic comes in small steps and leads to him writing the school answer** on paper: the sheet's own question, then the answer in one to three strips.
6. **Another day:** one new question without choices.
7. No coins, shop, characters or rooms. No score. Nothing is graded except the taps on screen 3.

## The words
- A school question is copied from the sheet, letter by letter (`midterm/packs/g5t1/Social-Studies.pdf`, `midterm/packs/g5t1/Arabic.pdf`).
- A school answer for Social Studies is copied from the printed key, `midterm/packs/g5t1/Social-Studies-Key.pdf`, same page number. `midterm/packs/g5t1/bank/ss*.json` sometimes words it differently: **the key wins**, unless the key itself is wrong and exactly one answer is certainly right. Then use the right one and say why in `notes.md` (owner, 25 December). Look at the page as a picture (`pdftoppm -r 100 -f 5 -l 5 -png …`), because text taken out of these PDFs can be broken.
- Facts come from the Ministry book. If the book, the sheet and the key disagree and no answer is certain, do not choose: mark nothing, and write it in `notes.md` under “Doubts”. Nothing waits for a teacher.
- **Never invent Arabic.** Every Arabic word on the screen or in `ar.txt` stands in the sheet, the key or the book, and `notes.md` says where (file and page). Leave vowel marks out if the source has none. Claude adds them before recording, and an adult listens. In Social Studies the owner said that vowel marks matter little: never hold a lesson back over them.
- Weather is a short time (a day, a week, a month). Climate is a long time (a season, a year). Never write “many years”.

## What lesson.js gives you
`lesson({id, order, subject, title, label, page, cover, asks, names, listen, screens, school, later})`

| Field | What it is |
|---|---|
| `subject` | a subject key from the pack's `pack.json`: `'ar'`, `'ss'`, and also `'ma'` or `'sc'` once that subject is listed there |
| `title`, `label`, `cover` | English title, Arabic name from the book (Science and Maths: a short English name), and a function that returns one SVG (560 by 300) |
| `page` | the exam page it belongs to, such as `'ss5'`. Leave it out if there is none |
| `steps` | how many steps the lesson has, for the dots at the top. Leave it out for three |
| `screens` | the screens by name. The first one opens the lesson. Each is `async name(L){…}` |
| `school` | the school questions, `{page, lines, hear, mean, intro, strips:[[Arabic, English, 'ar-key'],…], names, source}`. The first goes strip by strip. In the next ones he writes first. Leave it out if the lesson has no school question |
| `later` | one question for another day, same fields. It comes from the day after he finished |
| `asks`, `names`, `listen` | plain words for the adult's notes |

Inside a screen, `L` has:

| Call | What it does |
|---|---|
| `L.screen(n, stage, work)` | draws step n (1 to 3, or up to `steps`): a picture of 560 by 300, and what stands under it |
| `L.full(svg)`, `L.piece(id, svg, [x,y,w,h], {shown:false})` | the background, and a piece that can move. x is its middle |
| `L.play('en-key', {before, move, cues, lead, tail})` | plays a line and shows its words. `move` gives `[element, frames, from ms, to ms]`. `cues` gives `[ms, function]`. A move ends where a cue puts it |
| `L.run(async()=>{…})` | a step that “Again” and “Slower” repeat. Set the start position in `before` |
| Shared pictures | `ruleKit` (rules, `midterm/ruleKit.js`) and `textKit` (the 12 texts, `midterm/textKit.js`). `textKit.course` builds a whole text lesson from its words: see any `tx` folder |
| Long sentences | `.pkLine` never breaks. Add the class `ruText` for a long Arabic sentence. The button kinds `'one'` and `'three'` put one or three choices in a row |
| **Careful** | What stands after `await L.run(…)` is lost when he taps Again. Put it inside the `run`, or use `ask` with several lines. After `await L.choose(…)` a plain `await L.play(…)` is fine |
| `L.next(label, go, small, goSmall)` | the big button, and a small one. `L.next()` takes them away |
| `L.buttons({name:html})`, `await L.choose(name, buttons, right, {ask, wrong, free})` | choices in a new order every time. `ask` is one line, or several in a row: `[['ar-key',{say:'Listen.'}],'en-key']`. After two wrong taps the right one lights up. `oops:k=>{…}` changes the picture so that he sees what a wrong answer means. `free:true` is his own guess, unmarked |
| `L.show(id,on)`, `L.put(id,x)`, `L.slide(id,from,to,a,b)`, `L.lines(html)`, `L.ar(text)`, `L.say(text)`, `L.wait(ms)`, `L.still()` | small helpers. `L.still()` is true when he asked his device for less movement: show the end state without moving |
| `L.to(name)`, `L.finish()` | the next screen, and the end (the school question opens) |

A line without a recording runs in silence for about as long as it takes to say. So a lesson can be built and checked before Claude records it.

## Science and Maths: English only
A Learn Mode lesson in English, with no exam page, no school question and no Arabic. **The models to copy are `sc02-goal` and `sc03-out` in `midterm/packs/sample/lessons/`:** two lessons, one scene. The test plays both. The text of every lesson is in `handoff/explanations/`: take it from there, and check it with the page in **Source**.

**What is different**
| | Arabic and Social Studies | Science and Maths |
|---|---|---|
| Length | at most three screens, about two minutes | as long as the idea needs, one change in each step. `steps` says how many |
| Language | English that leads to a school answer in Arabic | English only. No `en.txt` or `ar.txt`: the words stand once, in `lesson.json`. `label` is English |
| `page` and `school` | yes | leave both out, until the school gives a real question and its answer |
| Ends with | the school question on paper | his own use of the idea, then the menu |

**The steps, from the entry in `handoff/explanations/`**
1. **Guess:** a question with `free: true`. Nothing is marked.
2. **Show and Say,** then each step of **Go on** as its own screen. He moves or changes one thing in each. Steps marked “Extra” may be left out.
3. **Try:** a new case, marked. Its answer or its numbers may not stand in any step before.
4. **Fresh:** the step called `fresh`. It comes only after a wrong tap. One other case, then the lesson goes on. Never a third.
5. **Another day:** the field `later`. The app offers it from the day after he finished, once. He writes his answer without choices, then sees ours.

**Rules that stay:** no coins, no score, nothing marked except Try and Fresh, “Again” and “Slower” on every step, and he never gets stuck.

**Switched on in `g5t1`** (`sc` from 310, `ma` from 401): a heading shows up with its first lesson. In another pack add the subject to `pack.json` with its `groups`; `pages` may be `[]`. Pictures are scenes: `midterm/scenes/README.md`.

**Cloud numbers (Science S8-1): no marked question.** The books disagree, so no single answer is certain. This is settled and waits for nobody: see the table at the end of `handoff/games-plan/grade-5-science-explanation-plan.md`. The lesson may explain the rule of page 81, with rain and snow before any count.

**Who does what:** Claude writes each `lesson.json` from the approved texts. Other tools draw the scenes, each its own package, after the owner's go: `handoff/scene-contracts/README.md`. The reference is pull request 26 (owner, 25 December, 15:24 Cairo).

## Build and check
```sh
python3 midterm/pilot_small.py && cp Nile-City-Two-Lessons.html midterm/build/
python3 -m http.server 3000 --bind 127.0.0.1 --directory midterm/build     # in a second terminal
python3 midterm/qa/lessontest.py ss01 pictures
```
Needs Python Playwright and a Chromium (`CHROMIUM=/path/to/chrome`). It plays the lesson right and wrong on five screen sizes, checks the size of every button and text, and saves a picture of every step in `midterm/qa/pictures/`. **Look at the pictures.** The check cannot see an ugly or a wrong drawing.

Never commit `Nile-City-Two-Lessons.html`, `MANIFEST.csv`, `midterm/build/` or recordings. Before each commit look at `git status`, then add only your own folder by its name: `git add midterm/packs/g5t1/lessons/ss01-location`. Never `git add -A` or `git commit -a`, and never throw away a change that you did not make yourself.
