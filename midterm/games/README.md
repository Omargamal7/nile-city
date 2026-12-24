# The framed games

One HTML file for each game. The questions of eight games are not in it: they are in `midterm/packs/<pack>/games/<game>.json`, and the build puts them in as `clubQuestions`. Which games take which questions: `midterm/packs/README.md`. This is the source now; the frozen `Nile-City-Club-Grade-5.html` is no longer read for them. `tryouts.html` holds four games (Kit Room, Word Mine, Egypt Craft, Time Glitch).

The build puts `club.css` and `club.js` into the head of every game. **`penalty-shootout.html` was the first finished example. Copy how it does things.** `git log -p -- midterm/games/penalty-shootout.html` shows every change.

## What a game must do
| Where | Call |
|---|---|
| Start, before the first question | `club.bar({levels:'.tier-bar', tools:'.toolbar', rules:'.rules-drawer', gone:['.topbar','.scoreboard']})`. One slim bar takes the place of the headers. The game's own level buttons (class `tier-btn`), switches and rule cards move into panels. |
| Where the round's questions are chosen | `club.pick(ALL_ITEMS, theUsualRound)`. In a lesson this gives only the lesson's questions, **in that order: do not shuffle the questions when `club.part` is set** (shuffling the answers is fine). A rematch keeps its own list. |
| A question is drawn | `club.ask(item.id, {right:[button], wrong:[buttons], see:[picture, questionText]})`. More steps for one question: `club.step({right:[button]})` for each next step. |
| The first full answer | `club.answer(true)` or `club.answer(false)`, once for each question. |
| The explanation and the next button appear | `club.ready(nextButton, explanationBox)`. The button stays at the bottom of the screen by itself. |
| After the answer, on a phone | `club.answer` puts the class `said` on the body and `club.ask` takes it away. Use it in CSS (`body.club.said …`) to hide what he no longer needs, so that the picture that shows why stays on the screen. |
| Score or progress changes | `club.status({level, n, total, score, marks})`. `n` counts from 0. `marks` has `'yes'`, `'no'` or `null` for every question. |
| End of a round | `club.end(summaryElement, {right, total})`. Hide “next level” when `club.part` is set. |
| Sound | `let soundOn = club.sound;` and `function ensureAudio(){return club.audio(soundOn)}`. Sound is on at the start. Set the look of `#soundToggle` to match. More sounds: `club.sfx('right'\|'wrong'\|'kick'\|'dig'\|'craft'\|'whistle'\|'power'\|'win')`. |
| Movement | `await club.fly(fromElement, toElement, '⚽')`. With reduced motion it only marks the target. Every movement of your own needs a still picture for `prefers-reduced-motion`. |

A game without levels (Kit Room, Word Mine, Egypt Craft, Time Glitch) calls `club.bar({name:'Kit Room', …})`. The sounds themselves are in `sound.js`; the main page uses the same file. Film Studio, Nile Diner and Rescue Egypt are not frames: `midterm/coreGames.js` gives them the same things.

**The picture that shows why** is chosen by the question's id, in a table (`WHY` in `match-weather-report.html`), never by searching for words in its text. That way no picture can say something the question does not say.

## From a lesson
A line in the lesson's own file opens the game at its questions: `games:[{game:'penalty-shootout',items:['g1-t1-01',…],label:'المفعول به'}]`. At most eight questions a round, the ones he does not know yet first (`lessonRound` in `midterm/door.js`). `python3 midterm/qa/doortest.py [lesson …]` plays every door, and `coretest.py` the clubhouse, the backup and the three games in the main page.

## Test
`python3 midterm/qa/gametest.py <game> [folder for pictures]` plays every question at five screen sizes, all at once, in under a minute. It needs only Python, Playwright and Chrome, not the big build. If Chrome is not found, set `CHROMIUM=/path/to/chrome`. Done means `problems: 0` five times, **and** you looked at the pictures.

## Rules that never bend
- Never change an Arabic word, a question, a right answer or a source line. Never add new Arabic. If something looks wrong, write it in your report.
- Nothing may show the answer before he has answered: no label, colour, picture or tip.
- A wrong answer costs nothing and says why. No timer unless he turns it on.
- Offline: no network, no library, no `eval`, no web fonts, no new media files. Drawings are inline SVG.
- Chrome on Android and Linux only. Touch and mouse. Buttons at least 44 pixels high.
- English text for a ten-year-old: short, plain, warm. No sound may be the only way to know something.
