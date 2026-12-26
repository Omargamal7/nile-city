# Nile City · editable Checkpoint 26

**To play the lessons**, open `Nile-City-Lessons.html` or `Nile-City-Full-Game.html` in a browser. They are sent beside the ZIP parts. In this folder `python3 build.py` makes the same two pages: `Nile-City-Two-Lessons.html` and `midterm/build/index.html`. They are not kept in Git because of their size. Narration is built in. All 37 lessons of both revision sheets are there, the 15 games, and the clubhouse with its garden, shop and 88 missions. The next steps are in [handoff/RESUME.md](handoff/RESUME.md) and [ROADMAP.md](ROADMAP.md).

**To continue development**, use this whole extracted folder. Start with [CLAUDE.md](CLAUDE.md) and the roadmap. No previous ZIP, account, online service or speech engine is needed to build or play. The adult should keep a separate copy of the original ZIP before editing.

## Build

From this directory on Linux or macOS with Python 3.10+ and a UTF-8 locale, run

```sh
python3 build.py
```

This rebuilds both games. The flag `--verify-17` compares the release files with Checkpoint 17. It only fits that old version (commit `1e6aeac`). Open `midterm/build/index.html` for the full game. The smaller standalone file is regenerated at the root and copied to the same build folder. The full game includes Exam Mode, the 15 games, the clubhouse, three listening passages and all the lessons. The small game has separate local progress. It also holds the games that the lessons open, except Film Studio and Rescue Egypt, which need the full game.

To work on lessons only, run `python3 midterm/pilot_small.py` and open the root HTML. Despite its name, `Nile-City-Two-Lessons.html` holds every lesson that is ready. A Science or Maths lesson is ready when all its scenes are drawn; until then the build prints `waits for the scene …` and leaves it out without an error. To make a new numbered player release after testing both builds, update `midterm/build/Read-me.txt`, run `python3 build.py`, then run `python3 midterm/pilot_zip.py NUMBER` with the next number that `handoff/CHECKPOINTS.md` does not list. This creates a player ZIP. Keep the editable source separately.

## File guide

| Path | Purpose |
|---|---|
| `midterm/pair.js`, `pair.css` | The whole pair lesson: its clock, screens, door, school question and another day |
| `midterm/pairvoice.py`, `packs/g5t1/pilot/pair_times.json` | The two recordings that are cut or mixed, and the length of every recording in the lesson |
| `midterm/packs/g5t1/lessons/` | Every other lesson, one folder each. How to write one: `midterm/packs/LESSONS.md`. Its check: `midterm/qa/lessontest.py` |
| `midterm/ruleKit.js`, `rule.css`, `textKit.js` | Pictures and layout shared by several lesson folders: the Arabic rules, and the 12 texts |
| `midterm/scene.js`, `midterm/scenes/` | The newer way, for Science and Maths: a lesson is only words (`lesson.json`), its pictures are scenes that any lesson can use. How: `midterm/scenes/README.md` |
| `midterm/lesson.js` | What every lesson folder gets: its record, choices, the school question, another day, the adult's notes |
| `midterm/pilot.js`, `pilot.css` | The home tiles in their groups, notes and layout |
| `midterm/pairArt.js`, `weatherArt.js` | Illustrated scenes for the two pilots |
| `midterm/games/` | The games as readable files, each played in its own frame. `club.js` is their shared base (bar, sound, coins, saving). How one is made: `midterm/games/README.md` |
| `midterm/coreGames.*` | The games that live in the page itself (Film Studio, Rescue Egypt): sound, coins and pictures added to them |
| `midterm/clubhouse/` | The clubhouse, garden and shop, `missions.json` (88 missions) and `bank.js` (the coins and their rules) |
| `midterm/door.js` | Opens a lesson's own questions in its games, and leads back to the school question |
| `midterm/saveCode.js` | One backup code for lessons, games, coins and clubhouse |
| **`midterm/packs/`** | **All lessons, exam pages, questions and recordings, one folder for each term of each grade. How to add one: `midterm/packs/README.md`** |
| `midterm/packs.py`, `course.js`, `packGames.js` | Read and check a pack, and tell the screens about it |
| `midterm/packs/g5t1/pilot/lines.txt`, `arabic.txt` | English and Arabic spoken scripts, keyed by line ID |
| `midterm/pilot_build.py`, `pilot_small.py`, `build_game.py` | Shared lesson assembly, small game and full game |
| `midterm/packs/g5t1/bank/`, `routes/`, `coach.txt`, `cues.txt`, `arabic_cues.py`, `help.py` | 39 revision pages, 543 activities, help links and teaching examples |
| `midterm/revision.*` | Revision screens. The special exercises of Grade 5, Term 1 are `labAR.*`, `labSS.*` and `exam.js` in its pack |
| `midterm/packs/g5t1/*.pdf`, `paper/`, `pack.json`, `midterm/build/Coverage.csv` | Distributed worksheets, key, sheet images, provenance and task counts |
| `midterm/packs/g5t1/audio/`, `listen1.json` to `listen3.json` | 2,425 clips, of which 1,080 belong to the lessons, plus three bilingual listening texts |
| `nile/`, `comparison/club.js` | Small game's shell, fonts, licences, shared code and profile helpers |
| `Nile-City-Club-Grade-5.html` | Frozen base for full assembly with the 15 older games and their media |
| `MANIFEST.csv` | Relative paths, bytes and SHA-256 of each supplied file except the manifest itself. `python3 handoff/make_manifest.py` writes it again |

The build uses a trimmed shell for the small build, explicit media ordering, portable test paths and a build that reads the MP3s without synthesis cache files. The complete HTML is generated on demand to avoid duplicating the assets. The older club is provided as its assembled base. The build takes Kit Room from it and adds the lesson's door, without changing the base. No original development repository is needed.

## Browser tests

Install Python Playwright and its Chromium browser if needed. An installed Chromium can be selected through the CHROMIUM environment variable. Start a local server in one terminal.

```sh
python3 -m http.server 3000 --bind 127.0.0.1 --directory midterm/build
```

In a second terminal in this directory, run

```sh
python3 midterm/qa/pairtest.py lite paths
python3 midterm/qa/pairtest.py paths            # also: phones, tablets, laptops, sound
python3 midterm/qa/lessontest.py ss03            # any lesson folder, by its id
python3 midterm/qa/doortest.py                   # every lesson's door into its games and back
python3 midterm/qa/gametest.py team-doctor        # any game in midterm/games, every question, five sizes
python3 midterm/qa/coretest.py                   # the games inside the page, a lesson round, coins and the backup
python3 midterm/qa/housetest.py                  # clubhouse, garden, shop and missions
python3 midterm/web_build.py && python3 midterm/qa/webtest.py     # the website: saves itself, works offline, takes a new version
bash midterm/qa/before_publish.sh                # all of the important ones in one go, with its own server; GitHub runs it before publishing
python3 midterm/qa/packtest.py                   # a second pack beside the first (build it first: python3 build.py sample)
python3 midterm/qa/check11.py
```

For another port, set NILE_URL to the local server root including its port. `pairtest.py` plays the pair lesson: every path through it, wrong answers, the door, the school question, another day, interruptions and no sound. Its parts can run at the same time. With `MOTION=no-preference` it runs with the moving pictures. `lessontest.py` plays one lesson folder on five screen sizes, all right and wrong first, and on another day. The last checks the full audio inventory and every revision task at three widths. Look for zero bad clips, zero overflow and empty error lists. The tests write screenshots under `midterm/qa/`. They verify behaviour. Understanding still needs to be observed with the child.

## Changing narration

Reuse the current clips unless the text changes. The key in each script maps to `midterm/packs/g5t1/audio/en-pilot-KEY.mp3` or `ar-pilot-KEY.mp3`. Supply a matching replacement for any changed line. A successful build alone cannot tell whether a recording says the right words.

Optional local regeneration uses the supplied Python helpers, FFmpeg, piper-tts 1.9.2, numpy and onnxruntime. Obtain the appropriate licensed Piper models separately. Place `en_US-lessac-medium.onnx`, `ar_JO-kareem-medium.onnx` and their matching .onnx.json files in `speech/`. Run `python3 midterm/pilotvoice.py en` or `python3 midterm/pilotvoice.py ar` in a working copy, then rebuild. Without cached signatures this will regenerate all the selected language's pilot clips. Check pronunciation against the printed Arabic. The helper scripts reuse parts of `speech/render.py`, which is not a standalone build command for this handoff. Model weights, package libraries and synthesis caches are excluded.
