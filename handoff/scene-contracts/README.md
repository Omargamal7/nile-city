# Scene contracts for Science and Maths

The owner (25 December 2026, 15:24 Cairo) chose **Dot v2, pull request 26**, as the reference for the animations: its quality, how its movements teach, and how its scenes can be used again. Scenes may have different art styles. This folder says what every scene must do, so that several animators can draw at the same time.

**Nothing here is drawn yet.** Drawing starts when the owner says so.

| File | What it is for |
|---|---|
| [status.md](status.md) | **Start here:** the work packages, what each lesson waits for, and which scenes open the most lessons |
| [scenes.md](scenes.md) | the contract of every scene: settings, states, movements, what he taps, facts, mistakes to avoid |
| [lessons.md](lessons.md) | every step of the 64 lessons: the picture that the text asks for, scene, settings, tap, start, end and movement |
| [new-words.md](new-words.md) | the short texts that the explanations did not have (buttons, wrong choices, tap lines). **They wait for the owner's yes** |
| `registry.json` | the source of the contracts, with owner and status |
| `check.py` | all checks, and it makes the four lists above again |

The words of the lessons stand in `midterm/packs/g5t1/lessons/<id>-<name>/lesson.json`. Doubts stand beside them in `notes.md`.

## For an animator
1. **Take a whole package,** never single scenes of somebody else's. The owner, or Claude for him, writes your name into `registry.json`, with a reviewer who is somebody else. No scene belongs to two packages.
2. **Your files are only** `midterm/scenes/<scene>.js` and, if you need it, `<scene>.css`, for the scenes of your package. Nothing else: no lesson, no `registry.json`, no engine file.
3. **Leave `scienceKit.js` and `mathsKit.js` alone.** All pilots changed them, so two animators would collide there. Helpers and pictures of your own go into the scene's own file. The build puts each scene file in its own space, so names cannot clash between files.
4. **Your own branch,** `scenes/<package>`, from the commit that `base` in `registry.json` names, with a pull request into `main`. Don't merge it yourself.
5. **Keep the names of the contract:** every setting, state, movement and thing. You may add more. If something would explain better in another way, say it in the pull request, and the lesson will follow.
6. The general rules are in [`midterm/scenes/README.md`](../../midterm/scenes/README.md). Pull request 26 is the example.

**One movement for one piece.** If a piece does several things in one movement, put them into one list of frames with `offset`, over the whole time, as `puddle` in pull request 26 does. A second movement on the same piece shows its end too early in the engine on `main`. Where an end must hold before the movement is over, set it with a cue, as `columns` does. Then no scene needs the engine repair in pull request 20.

**More rules that keep scenes apart**
- Every `id` inside an SVG (gradients, masks) begins with the scene's name, and the cover uses other ids than the scene. Many covers stand on one home screen.
- What he taps is at least 80 by 80 of the 560 by 300 picture. On a small phone that is the size of a finger.
- The texts and numbers in the settings are part of the picture. A sentence is not: sentences stay in the lesson.
- In a question the picture shows only the state named in the contract, and nothing of the answer.
- **Nothing disappears.** If ten pieces become one, or a part moves away, the picture shows where every piece goes, also those that stay behind.
- With reduced motion the first and the last picture alone must still show the idea.

**Check your scene**
```sh
python3 handoff/scene-contracts/check.py scene bean          # does it keep its contract, with every setting the lessons use?
python3 midterm/pilot_small.py && cp Nile-City-Two-Lessons.html midterm/build/
python3 -m http.server 3000 --bind 127.0.0.1 --directory midterm/build     # in a second terminal
python3 midterm/qa/lessontest.py sc31 pictures               # plays a lesson, when all its scenes are there
```
**With the pull request** send a short recording without sound at normal speed, or pictures of start, middle and end, and list the lessons that you expect in the build beside those that are in it. A green build is not enough: a lesson whose scenes are missing stays out without an error (the build prints what it waits for). Try the unusual settings too: zero, equal amounts, the longest number.

Don't commit `Nile-City-Two-Lessons.html`, `MANIFEST.csv`, `midterm/build/` or the pictures.

## What depends on what
| What | Waits for |
|---|---|
| All 78 new scenes | nothing in the code. They work with the engine that is on `main` |
| `ma08` in the game | `columns` from pull request 26, because its last step adds back |
| `ma07` and `ma08`: a true picture of carrying | **a fix in `columns`** when pull request 26 is joined. Its tray always draws just ten pieces. 8 + 7 hundredths must show all 15, move ten and leave 5. The sum itself is right |
| `sc93` in the game | `puddle` from pull request 26, because it shows the vapor close up |
| The new short texts | the owner's yes to `new-words.md` |
| Recordings | the words above, then one round at the end. About 150 lines have signs or short units (×, ÷, =, kg), so they need a spoken form first. Until then a line runs in silence |
| A lesson from two or three packages | all of them. `status.md` lists it. That holds nobody up: each scene is checked by itself |

## Compared with the owner's production framework
The owner's “parallel animation production framework” (25 December) is a proposal. It fits these contracts, with the same 64 lessons. Taken from it: one starting commit for everybody, a reviewer for each package, expected lessons beside built ones, unusual settings, the silent recording, and the fix in `columns`.

Two things differ, on purpose:
- **Packages are made of scenes, not of lessons.** The framework groups lessons (S-A to S-D, M-A to M-E). 28 scenes serve more than one lesson, and some of them would then have two animators: `place-chart` serves `ma02` (M-A) and `ma24` (M-E), `area-cut` serves `ma17` (M-D) and `ma25` (M-E). Here every scene has one owner. The framework asks for that too, before files are handed out.
- **No scene waits for another package or for a new engine.** Shared charts and number lines are whole scenes that lessons call, so nobody needs a helper from somebody else, and pull request 20 is not needed first.

## Decisions in the contracts
- **`sc81` has no marked question.** The books disagree on the cloud numbers, so no single answer is certain. This is settled and waits for nobody.
- **Repeated scenes are merged.** 64 lessons need 80 scenes, 78 new ones and two of the pilots. 28 scenes serve more than one lesson.
- **Two pairs stay apart:** `hundred-squares` adds two amounts, `tenth-square` crosses them. `columns` adds, `columns-minus` takes away.
- **Steps marked “Extra”** in the explanations are all in the lessons.
- **Where the picture and the words of an explanation come in a different order,** the words lead. `notes.md` of that lesson says so.

## Checked
The approved texts include the 17 steps that the owner added to 11 maths lessons on 25 December.

`check.py` compares every title, question, sentence and answer with `handoff/explanations/` letter by letter, and every step with its contract. All 66 lessons were also played with empty test scenes and the five pilots, on five screen sizes, with right answers, with wrong answers first and with the question for another day. Those test scenes are not in the repository.
