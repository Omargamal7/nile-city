# Tools for the next agent

Saved on 23 December 2026 from the review, so that nobody has to make them again. Nothing here is part of the game and nothing here changes it. Every script was run once from this folder before it was saved.

**None of this has been tried on a real phone or tablet, or with the child.** The results below are from before the pair lesson was rebuilt, unless a line says so.

## Before you start

From the project's main folder:

```sh
LC_ALL=C.UTF-8 python3 build.py                       # makes the two playable pages
python3 -m http.server 3000 --bind 127.0.0.1 --directory midterm/build     # leave it running
```

- The browser checks need Node and Playwright with Chromium. In a cloud session both are already there. Don't install another version. If the browser is somewhere else, put its path in `CHROMIUM`. For another address, set `NILE_URL`.
- Some checks need `ffmpeg`.
- Versions they ran on: Node 22.24, Playwright 1.62.1, Python 3.13, ffmpeg 6.1, Ubuntu 24.04.
- Three or four checks can run at the same time. Most take under 20 seconds.

## readable-game: the game without its sound

> **A picture of the past.** These copies were last made on 23 December, before the 15 games were repaired. Since then twelve games stand as readable source files in `midterm/games/`: read those first.

The built page is mostly recordings and far too big to read. These are the same files with every recording, font and picture file replaced by `[media]`.

| File | What it is |
|---|---|
| `main-page.html` | The whole main page. The three games that live in the page itself (Film Studio, Nile Diner, Rescue Egypt) are lines 1269 to 1768 |
| `games/*.html` | The nine files behind the other twelve games. `tryouts.html` holds four: Kit Room, Word Mine, Egypt Craft and Time Glitch |
| `stories.json` | The lesson page in front of each of those twelve games: title, reason, steps, words |
| `make_readable.py` | Makes all of them again. Run it after the game changes: `python3 handoff/tools/readable-game/make_readable.py` |

- **They are for reading only.** Make changes in the source files that the main `README.md` names, never here.
- Two lines of `main-page.html` are huge (1769 and 2217), and so are a few lines in the games. Cut long lines when you search: `grep -n word main-page.html | cut -c1-200`.

## checks: does it still work?

Run them from any folder. `node handoff/tools/checks/NAME.js` or `python3 handoff/tools/checks/NAME.py`.

| File | The question it answers | Result on 23 December 2026 |
|---|---|---|
| `open.js` | Not a check. The helper the others use. `openGame('kit')` opens any of the 15 games, and `look(g)` lists the words and buttons he can see. Start here if you want to play a game | |
| `open-games.js` | Do all 15 games open? | Yes. No errors, nothing asked from the internet |
| `recordings.py` | Does every recording in the game contain sound? | 1,725 recordings, 196 minutes, none bad. After the pair lesson: 1,716, 193 minutes, none bad |
| `exam-tasks.js 390` | Do all revision tasks of Exam Mode fit the screen and have their recordings? | 543 tasks. All fit at 390 and at 320 wide |
| `kit-room-place.js` | Does Kit Room keep his place? What stands in front of Kit Room and Match Weather? | It keeps his place. A lesson page stands in front, with “Play game” at the top |
| `match-weather-first.js` | Which question comes first in Match Weather? | Any of the 11 questions of round 1. It is mixed every time |
| `round-one.js` | Which questions are in round 1 of a game? | Match Weather: 34 questions, 11 in round 1 |
| `reacting-picture.js 390 664` | Can he see the picture react when he answers? | On a phone: Penalty Shootout 62%, Build a Baller 30%, Spot the Foul 22%, the other four 0% |
| `known-faults.js` | Are the faults from the review still there? | Four faults, one line OK. After the pair lesson: three faults, one OK, because the pair's own line went away with the old lesson. After the weather lesson: the same, without the line about the old weather lesson. A line turns to OK when its fault is repaired |
| `guessing.py` | How far does guessing get him in the new storyboards? | The same as the table in `handoff/review/final-storyboards.md` |
| `storyboards.py` | Do the storyboards, the voice lines and the Arabic list still agree? Give it words that must not appear | 170 of 170 points decided. 83 voice lines, 52 new recordings (5 Arabic). 85 Arabic phrases, 14 need a person |

**The project's own tests** are in `midterm/qa/`. They need Playwright for Python: `python3 -m venv venv && venv/bin/pip install playwright==1.66.1`, and `CHROMIUM=/opt/pw-browsers/chromium` in a cloud session. All of them passed after the pair lesson was built.

## voice: recording new lines

| File | What it is |
|---|---|
| `say.py` | Records new lines with the game's two voices and the same settings as the pilots |
| `listening_list.py` | Makes the page on which an adult checks new Arabic recordings |
| `loudness.py` | Shows when each word starts in a recording, so that a picture can move with it |
| `voice-lines-measured.json` | The 83 voice lines of the final storyboards, each with its length in seconds (`s`). The new ones were recorded once, only to measure them |

Set it up once. The voices are 67 MB each and stay out of the repo:

```sh
cd handoff/tools/voice
python3 -m venv venv && venv/bin/pip install piper-tts==1.9.2 numpy
mkdir models
for v in en_US-lessac-medium ar_JO-kareem-medium; do
  curl -L https://github.com/k2-fsa/sherpa-onnx/releases/download/tts-models/vits-piper-$v.tar.bz2 | tar -xj -C models
done
printf 'hello|Pack the kit.\n' | venv/bin/python say.py en
```

- For a new English line, count about 2.6 words a second.
- The voice comes out a little different each time, by up to about a tenth of a second.
- **What this voice reads wrong, and `say.py` now corrects by itself:** a shadda typed after its vowel (the vowel is lost: الصَّيْفَ, اللَّيْلِ), a joining alif (اشْرَحِ, الِاخْتِلَاف, and between words: يَا ابْنَ), al- after bi- (بِالْمَاءِ), الله and رَأْيِكَ. The text files stay as they are. `spoken.py` does it, for `say.py` and for `speech/render.py` (exam pages, coach, word list).
- Write Arabic with all its vowel marks. A computer voice can still say it wrong, so a person must listen before the child does.
- The settings are at the top of `say.py`. To record all the pilots again, use the project's own way in the main `README.md`, “Changing narration”.
- The recordings that already exist, with their words and lengths, are listed in `handoff/review/fifth-agent/clip-seconds.md`. Stop at “New lines already measured”: from there on it is an old draft.

## safari-check: a browser engine like Safari's

> Not needed any more. On 23 December 2026 the owner said: Android and Linux only, no Safari.

It opens a page in WebKitGTK, which is built on the same engine as Safari, and takes pictures. It found the broken Arabic letters. **It is a useful warning light, not a replacement for a real iPhone or iPad.**

| File | What it is |
|---|---|
| `setup.sh` | Installs an engine into its own folder outside the project. Two were used: 2.44.0 (older) and 2.52.6 (newer) |
| `run.sh` | Runs a command with that engine |
| `screen.py` | Opens a page, taps through it and saves a picture after each step |

The exact commands are at the top of each file. It needs Ubuntu 24.04 and root, and `apt-get install -y xvfb imagemagick` first.

## samples: code worth taking over

| File | What it is |
|---|---|
| `thanks-scene.html` | A small playable scene with the code that was tested: the picture follows the voice, he never gets stuck when the sound stops, and coloured endings stay joined. **Not for the child:** its words and times are from a draft. The final storyboard wins |
| `word-outline.js` | Draws a word with a coloured ending as shapes, in case the letters still come apart on his phone |

## What is not here, and why

- **A shared style page.** There never was one. The rules both lessons share are in `handoff/review/final-storyboards.md`, under “The method on one page” and “For the builder”.
- **Pictures of the printed pages.** All 47 take under ten seconds: `pdftoppm -r 100 -png midterm/packs/g5t1/Arabic.pdf FOLDER/arabic`, and the same for `midterm/packs/g5t1/Social-Studies.pdf` and `midterm/packs/g5t1/Social-Studies-Key.pdf`. Cut-outs used by the game are in `midterm/packs/g5t1/paper/`.
- **Voices, installed packages and browser engines.** Too big, and the commands above bring them back.
- **Older scenes and drafts.** They show rules that were replaced.
- **Old temporary paths.** Some finished reports and scripts in `handoff/review/` still name `/tmp/...` folders: the reviewers' reports, `fifth-agent/` and `test-scenes/repair/`. Those folders are gone. The files are history and nobody needs to run them.
