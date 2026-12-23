# The framed games

One HTML file for each game. This is the source now; the frozen `Nile-City-Club-Grade-5.html` is no longer read for them. `tryouts.html` holds four games (Kit Room, Word Mine, Egypt Craft, Time Glitch).

The build puts `club.css` and `club.js` into the head of every game. **`penalty-shootout.html` is the finished example. Copy how it does things.** `git log -p -- midterm/games/penalty-shootout.html` shows every change.

## What a game must do
| Where | Call |
|---|---|
| Start, before the first question | `club.bar({levels:'.tier-bar', tools:'.toolbar', rules:'.rules-drawer', gone:['.topbar','.scoreboard']})`. One slim bar takes the place of the headers. The game's own level buttons (class `tier-btn`), switches and rule cards move into panels. |
| Where the round's questions are chosen | `club.pick(ALL_ITEMS, theUsualRound)`. In a lesson this gives only the lesson's questions, **in that order: do not shuffle the questions when `club.part` is set** (shuffling the answers is fine). A rematch keeps its own list. |
| A question is drawn | `club.ask(item.id, {right:[button], wrong:[buttons], see:[picture, questionText]})`. More steps for one question: `club.step({right:[button]})` for each next step. |
| The first full answer | `club.answer(true)` or `club.answer(false)`, once for each question. |
| The explanation and the next button appear | `club.ready(nextButton, explanationBox)`. The button stays at the bottom of the screen by itself. |
| Score or progress changes | `club.status({level, n, total, score, marks})`. `n` counts from 0. `marks` has `'yes'`, `'no'` or `null` for every question. |
| End of a round | `club.end(summaryElement, {right, total})`. Hide “next level” when `club.part` is set. |
| Sound | `let soundOn = club.sound;` and `function ensureAudio(){return club.audio(soundOn)}`. Sound is on at the start. Set the look of `#soundToggle` to match. More sounds: `club.sfx('right'\|'wrong'\|'kick'\|'dig'\|'craft'\|'whistle'\|'power'\|'win')`. |
| Movement | `await club.fly(fromElement, toElement, '⚽')`. With reduced motion it only marks the target. Every movement of your own needs a still picture for `prefers-reduced-motion`. |

## Test
`python3 midterm/qa/gametest.py <game> [folder for pictures]` plays every question at five screen sizes, all at once, in under a minute. It needs only Python, Playwright and Chrome, not the big build. If Chrome is not found, set `CHROMIUM=/path/to/chrome`. Done means `problems: 0` five times, **and** you looked at the pictures.

## Rules that never bend
- Never change an Arabic word, a question, a right answer or a source line. Never add new Arabic. If something looks wrong, write it in your report.
- Nothing may show the answer before he has answered: no label, colour, picture or tip.
- A wrong answer costs nothing and says why. No timer unless he turns it on.
- Offline: no network, no library, no `eval`, no web fonts, no new media files. Drawings are inline SVG.
- Chrome on Android and Linux only. Touch and mouse. Buttons at least 44 pixels high.
- English text for a ten-year-old: short, plain, warm. No sound may be the only way to know something.
