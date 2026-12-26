# Scene contracts for Science and Maths

The owner (25 December 2026, 15:24 Cairo) chose **Dot v2, pull request 26**, as the reference for the animations: its quality, how its movements teach, and how its scenes can be used again. Scenes may have different art styles. This folder says what every scene must do, so that several animators can draw at the same time.

**The nine packages use the updated owners and reviewers in the registry, authorized 26 December (05:07 Cairo).** Six first scenes are merged: `columns-minus`, `area-cut`, `bars`, `water-cycle`, `seed-cups` and `arm-muscles`. Their packages go on in batches ([status.md](status.md), “The next batches”). Every other package still begins with its own first scene. An animator starts when Dot assigns the brief under the approved roadmap.

| File | What it is for |
|---|---|
| [framework.md](framework.md) | **Start here:** how the animators work side by side, the first scene and its review, and the acceptance checklist |
| [review-checklist.md](review-checklist.md) | the form for the distinct independent reviewers named per package in the registry |
| [briefs/](briefs/) | the text for each animator, with branches and exact files |
| [status.md](status.md) | the work packages, what each lesson waits for, and which scenes open the most lessons |
| [scenes.md](scenes.md) | the contract of every scene: settings, states, movements, what he taps, facts, mistakes to avoid |
| [lessons.md](lessons.md) | every step of the 64 lessons: the picture that the text asks for, scene, settings, tap, start, end and movement |
| [new-words.md](new-words.md) | the short texts that the explanations did not have (buttons, wrong choices, tap lines). The owner approved them on 26 December |
| `registry.json` | the source of the contracts, and the only allocation: owner, branch, first scene, reviews, base and status |
| `check.py` | all checks, also of the allocation, and it makes the four lists above and the briefs again |

The words of the lessons stand in `midterm/packs/g5t1/lessons/<id>-<name>/lesson.json`. Doubts stand beside them in `notes.md`.

## For an animator
**First the hardest scene of your package, alone.** `status.md` names it. Send it for review and stop. The rest begins when the two named reviewers have both passed it, it is merged and Dot assigns the next batch ([framework.md](framework.md)).

1. **Take a whole package,** never single scenes of somebody else's. `registry.json` names the owner of each package. Only Dot as integration coordinator changes it under the owner's approved roadmap; historical passes stay intact. No scene belongs to two packages.
2. **Your files are only** `midterm/scenes/<scene>.js` and, if you need it, `<scene>.css`, for the scenes of your package. Nothing else: no lesson, no `registry.json`, no engine file.
3. **Leave `scienceKit.js` and `mathsKit.js` alone.** All pilots changed them, so two animators would collide there. Helpers and pictures of your own go into the scene's own file. The build puts each scene file in its own space, so names cannot clash between files.
4. **Your own branch,** `scenes/<package>`, from the newest main containing the minimum commit that its `base` in `registry.json` names, with a pull request into `main`. Packages may have different recorded bases. Do not reset or force-push unmerged work; continue the assigned branch. Dot integrates only independently passed, conflict-free animation/registry batches with green checks and verifies the post-merge build. Don't merge your own PR or touch lessons, narration or games in an animation branch. Under the owner's 05:09 Cairo delegation, Dot alone as coordinator can authorize separate, validated content, narration or game changes without routine owner approval, with relevant tests and honest audio-verification limits.
5. **Keep the names of the contract:** every setting, state, movement and thing. You may add more. If something would explain better in another way, say it in the pull request, and the lesson will follow.
6. The general rules are in [`midterm/scenes/README.md`](../../midterm/scenes/README.md). Pull request 26 is the example.

**Hold it to the end.** The engine lets go of a piece when its own movement ends, and the piece falls back to where it stood. If it settles earlier than the whole movement, hold its last frame until the full `ms`, or set its end with a cue. This happened in two first scenes, and the end picture alone hides it.

**One movement for one piece.** If a piece does several things in one movement, put them into one list of frames with `offset`, over the whole time, as `puddle` does. A second movement on the same piece shows its end too early in the engine on `main`. Where an end must hold before the movement is over, set it with a cue, as `columns` does. Then no scene needs a change in the engine.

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
**With the pull request** send what the acceptance checklist in [framework.md](framework.md) asks for: a silent recording at normal speed, the lessons you expect beside those that are in the build (`check.py built sc31`), and the unusual settings that you tried: zero, equal amounts, the longest number.

Don't commit `Nile-City-Two-Lessons.html`, `MANIFEST.csv`, `midterm/build/` or the pictures.

## What depends on what
| What | Waits for |
|---|---|
| All new scenes, 78 in the beginning | nothing in the code. They work with the engine that is on `main` |
| `ma08` in the game | `tenth-bars`, in the package numbers. `columns` and `columns-minus` are there |
| `sc93` in the game | `egypt-map`, in the package weather. `puddle` and `water-cycle` are there |
| Recordings | the words are approved. One round at the end. Only sentences are spoken, never the words on buttons. A tap line is recorded after its scene is finished and its words fit what he really taps. About 150 lines have signs or short units (×, ÷, =, kg), so they need a spoken form first. Until then a line runs in silence |
| A lesson from two or three packages | all of them. `status.md` lists it. That holds nobody up: each scene is checked by itself |

## Why packages are made of scenes
The owner decided it on 25 December (18:11 Cairo): the packages and `registry.json` here are the only allocation. 28 scenes serve more than one lesson, so with packages made of lessons some scenes would have two animators: `place-chart` serves `ma02` and `ma24`, `area-cut` serves `ma17` and `ma25`. Here every scene has one owner. Shared charts and number lines are whole scenes that lessons call, so no package waits for another one, and no engine change is needed first.

## Decisions in the contracts
- **`sc81` has no marked question.** The books disagree on the cloud numbers, so no single answer is certain. This is settled and waits for nobody.
- **Repeated scenes are merged.** 64 lessons need 80 scenes, 78 new ones and two of the pilots. 28 scenes serve more than one lesson.
- **Two pairs stay apart:** `hundred-squares` adds two amounts, `tenth-square` crosses them. `columns` adds, `columns-minus` takes away.
- **Steps marked “Extra”** in the explanations are all in the lessons.
- **Where the picture and the words of an explanation come in a different order,** the words lead. `notes.md` of that lesson says so.

## Checked
The approved texts include the 17 steps that the owner added to 11 maths lessons on 25 December.

`check.py` compares every title, question, sentence and answer with `handoff/explanations/` letter by letter, and every step with its contract. All 66 lessons were also played with empty test scenes and the five pilots, on five screen sizes, with right answers, with wrong answers first and with the question for another day. Those test scenes are not in the repository.
