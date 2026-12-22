# Nile City · editable Checkpoint 17

**To play the two pilots**, extract this ZIP and open `Nile-City-Two-Lessons.html` in a browser. Narration is built in. This is the existing illustrated version. The next refinements are described in [ROADMAP.md](ROADMAP.md).

**To continue development**, use this whole extracted folder. Start with [CLAUDE.md](CLAUDE.md) and the roadmap. No previous ZIP, account, online service or speech engine is needed to build or play. The adult should keep a separate copy of the original ZIP before editing.

## Build

From this directory on Linux or macOS with Python 3.10+ and a UTF-8 locale, run

```sh
python3 build.py --verify-17
```

This rebuilds both games. The optional flag compares all seven release files with the SHA-256 values from Checkpoint 17. After an intentional edit, omit the flag. Open `midterm/build/index.html` for the full game. The smaller standalone file is regenerated at the root and copied to the same build folder. The full game includes Exam Mode, 15 original games, three listening passages and both pilots. The small game has separate local progress.

To iterate on the two lessons only, run `python3 midterm/pilot_small.py` and open the root HTML. To make a new numbered player release after testing both builds, update `midterm/build/Read-me.txt`, run `python3 build.py`, then run `python3 midterm/pilot_zip.py 18` using an unused number. This creates a player ZIP. Keep the editable source separately.

## File guide

| Path | Purpose |
|---|---|
| `midterm/pilot.js`, `pilot.css` | Lesson steps, choices, next-day checks, notes and layout |
| `midterm/pairArt.js`, `weatherArt.js` | Illustrated scenes for the two pilots |
| `midterm/pilot/lines.txt`, `arabic.txt` | English and Arabic spoken scripts, keyed by line ID |
| `midterm/pilot_build.py`, `pilot_small.py`, `build_game.py` | Shared lesson assembly, small game and full game |
| `midterm/bank/`, `routes/`, `coach.txt`, `cues.txt`, `arabic_cues.py`, `help.py` | 39 revision pages, 543 activities, help links and teaching examples |
| `midterm/revision.*`, `labAR.*`, `labSS.*` | Revision screens and practice activities |
| `midterm/*.pdf`, `paper/`, `sources.json`, `build/Coverage.csv` | Distributed worksheets, key, sheet images, provenance and task counts |
| `midterm/audio/`, `listen1.json` to `listen3.json` | 1,442 revision and pilot clips, including 97 pilot clips, plus three bilingual listening texts |
| `nile/`, `comparison/club.js` | Small game's shell, fonts, licences, shared code and profile helpers |
| `Nile-City-Club-Grade-5.html` | Frozen base for full assembly with the 15 older games and their media |
| `MANIFEST.csv` | Relative paths, bytes and SHA-256 of each supplied file except the manifest itself |

The pilot sources and lesson content are unchanged. The handoff uses a trimmed shell for the small build, explicit media ordering, portable test paths and a build that reads the MP3s without synthesis cache files. The complete HTML is generated on demand to avoid duplicating the assets. The older club is provided as its assembled base. No original development repository is needed.

## Browser tests

Install Python Playwright and its Chromium browser if needed. An installed Chromium can be selected through the CHROMIUM environment variable. Start a local server in one terminal.

```sh
python3 -m http.server 3000 --bind 127.0.0.1 --directory midterm/build
```

In a second terminal in this directory, run

```sh
python3 midterm/qa/pilottest.py lite
python3 midterm/qa/pilottest.py
python3 midterm/qa/check11.py
```

For another port, set NILE_URL to the local server root including its port. The first two tests exercise the two pilots at four widths, playback without browser voices, local profiles, reload and a simulated next day. The last checks the full audio inventory and every revision task at three widths. Look for zero bad clips, zero overflow and empty error lists. The tests write screenshots under `midterm/qa/`. They verify behaviour. Understanding still needs to be observed with the child.

## Changing narration

Reuse the current clips unless the text changes. The key in each script maps to `midterm/audio/en-pilot-KEY.mp3` or `ar-pilot-KEY.mp3`. Supply a matching replacement for any changed line. A successful build alone cannot tell whether a recording says the right words.

Optional local regeneration uses the supplied Python helpers, FFmpeg, piper-tts 1.9.2, numpy and onnxruntime. Obtain the appropriate licensed Piper models separately. Place `en_US-lessac-medium.onnx`, `ar_JO-kareem-medium.onnx` and their matching .onnx.json files in `speech/`. Run `python3 midterm/pilotvoice.py en` or `python3 midterm/pilotvoice.py ar` in a working copy, then rebuild. Without cached signatures this will regenerate all the selected language's pilot clips. Check pronunciation against the printed Arabic. The helper scripts reuse parts of `speech/render.py`, which is not a standalone build command for this handoff. Model weights, package libraries and synthesis caches are excluded.
