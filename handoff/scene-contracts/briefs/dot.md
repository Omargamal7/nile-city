# Brief for Dot

You draw the moving scenes of Digits, places and pieces (`numbers`), Factors, areas and long ways (`areas`) and Number lines and written maths (`lines`) for Nile City: 28 scenes. Nile City is a learning game for a child of ten. It works offline in Chrome on phones, tablets and laptops. Make the scenes beautiful, and make each idea clear by movement alone. Style and technique are yours. Work in your cloud workspace, not on the owner's laptop.

| | |
|---|---|
| Repository | https://github.com/Omargamal7/nile-city |
| Start every branch from | `92aafb6ce6b3f9738e97ba48848eed2f75b04fab` |
| Branch for `numbers` | `scenes/numbers` |
| Branch for `areas` | `scenes/areas-dot` |
| Branch for `lines` | `scenes/lines` |
| **Drawn, in review** | **`columns-minus`** |
| Reviewed by | Claude and Duet. Both must pass it |

## Now: `columns-minus`

Taking away on paper: two decimals with the points in line.

**Why this one first:** Breaking a bigger piece into ten: the same place where the first version of columns lost pieces.

**Lessons that use it:** ma08. Each of them still waits for another scene, so play yours with a small lesson of your own, and don't commit that lesson.

**Must be right:**
- The brother of the pilot scene `columns`, which only adds. Same look if possible.
- a is never smaller than b.
- Numbers are texts, such as "0.875" or "2,207", so nothing is lost by rounding.

Open a pull request from `scenes/numbers` into `main` with a short plan, a silent recording at normal speed and what you tested in Chrome. Then stop until Claude and Duet have both passed it.

## Read first
- [scenes.md](https://github.com/Omargamal7/nile-city/blob/92aafb6ce6b3f9738e97ba48848eed2f75b04fab/handoff/scene-contracts/scenes.md): the contract of each scene: settings, states, movements, what the child taps, facts, mistakes to avoid
- [lessons.md](https://github.com/Omargamal7/nile-city/blob/92aafb6ce6b3f9738e97ba48848eed2f75b04fab/handoff/scene-contracts/lessons.md): how the lessons use each scene, step by step. Only to read
- [scenes/README.md](https://github.com/Omargamal7/nile-city/blob/92aafb6ce6b3f9738e97ba48848eed2f75b04fab/midterm/scenes/README.md): how a scene file works. [columns.js](https://github.com/Omargamal7/nile-city/blob/92aafb6ce6b3f9738e97ba48848eed2f75b04fab/midterm/scenes/columns.js) and [beakers.js](https://github.com/Omargamal7/nile-city/blob/92aafb6ce6b3f9738e97ba48848eed2f75b04fab/midterm/scenes/beakers.js) are examples
- [framework.md](https://github.com/Omargamal7/nile-city/blob/92aafb6ce6b3f9738e97ba48848eed2f75b04fab/handoff/scene-contracts/framework.md): quality, the acceptance checklist and the commands

The same files are in your branch. Where they speak of owners, reviewers or a start that waits, this brief is newer and right.

## Your files, and no others
Each scene has one `.js` file and, if you need it, one `.css` file.

`scenes/numbers`, 8 scenes:
```
midterm/scenes/columns-minus.js   midterm/scenes/columns-minus.css
midterm/scenes/place-chart.js   midterm/scenes/place-chart.css
midterm/scenes/zoom-blocks.js   midterm/scenes/zoom-blocks.css
midterm/scenes/tenth-bars.js   midterm/scenes/tenth-bars.css
midterm/scenes/number-parts.js   midterm/scenes/number-parts.css
midterm/scenes/compare-columns.js   midterm/scenes/compare-columns.css
midterm/scenes/pencil-scale.js   midterm/scenes/pencil-scale.css
midterm/scenes/point-places.js   midterm/scenes/point-places.css
```

`scenes/areas-dot`, 10 scenes:
```
midterm/scenes/area-cut.js   midterm/scenes/area-cut.css
midterm/scenes/factor-tree.js   midterm/scenes/factor-tree.css
midterm/scenes/tile-rectangles.js   midterm/scenes/tile-rectangles.css
midterm/scenes/number-lists.js   midterm/scenes/number-lists.css
midterm/scenes/factors-multiples.js   midterm/scenes/factors-multiples.css
midterm/scenes/area-divide.js   midterm/scenes/area-divide.css
midterm/scenes/written-times.js   midterm/scenes/written-times.css
midterm/scenes/long-division.js   midterm/scenes/long-division.css
midterm/scenes/tenth-square.js   midterm/scenes/tenth-square.css
midterm/scenes/tile-arms.js   midterm/scenes/tile-arms.css
```

`scenes/lines`, 10 scenes:
```
midterm/scenes/estimate.js   midterm/scenes/estimate.css
midterm/scenes/number-line.js   midterm/scenes/number-line.css
midterm/scenes/jump-line.js   midterm/scenes/jump-line.css
midterm/scenes/sum-lines.js   midterm/scenes/sum-lines.css
midterm/scenes/fence.js   midterm/scenes/fence.css
midterm/scenes/word-blocks.js   midterm/scenes/word-blocks.css
midterm/scenes/equation-line.js   midterm/scenes/equation-line.css
midterm/scenes/checklist.js   midterm/scenes/checklist.css
midterm/scenes/sort-cards.js   midterm/scenes/sort-cards.css
midterm/scenes/rule-table.js   midterm/scenes/rule-table.css
```

In each package only the two files of its first scene, until that scene has passed both reviews.

**Not yours:** every `lesson.json`, the short texts, narration and sounds, `scienceKit.js`, `mathsKit.js`, the engine, `registry.json`, built pages, `MANIFEST.csv` and all other scenes. Put helpers into your own scene file. If something there must change, write it in the pull request; Claude does it.

## What the game needs
- Keep every name in the contract: settings, states, movements and things. You may add more.
- A scene has no sentence in it and never knows the right answer. The picture of a question gives nothing away.
- Nothing disappears: show where every piece goes.
- One piece gets one list of frames in one movement. A second list on the same piece shows its end too early.
- It works offline, by touch and by mouse, with every setting in the contract and with reduced motion.
- If a fact is not in the contract or the lesson, ask in the pull request. Don't guess.

## After it has passed
1. The rest of `numbers`, in batches of two to four, with the same evidence: `place-chart` (3 lessons), `tenth-bars` (2 lessons), `point-places` (2 lessons), `zoom-blocks`, `number-parts`, `compare-columns`, `pencil-scale`. Claude and Duet must pass each scene.
2. `areas` on its own branch, with its own first scene alone: **`area-cut`**. Four lessons, seven states and nine settings, with whole numbers and decimals. Every part must have its true size. Lessons: ma17, ma18, ma25, ma26b. `ma17` needs no other new scene, so you can play it for real. Claude and Duet must both pass it. It is already drawn and in review: stay on that branch, fix what comes back, and draw nothing else of this package before both have passed it. Then: `factor-tree` (2 lessons), `number-lists` (2 lessons), `long-division` (2 lessons), `tenth-square` (2 lessons), `tile-rectangles`, `factors-multiples`, `area-divide`, `written-times`, `tile-arms`. Claude and Duet must pass each scene.
3. `lines` on its own branch, with its own first scene alone: **`estimate`**. Six lessons and ten settings: numbers of any length, four signs, and the exact answer only at the end. Lessons: ma06, ma18, ma19, ma21, ma26b, ma27. Each of them still waits for another scene, so play yours with a small lesson of your own, and don't commit that lesson. Claude and Duet must both pass it. Then: `sum-lines` (10 lessons), `equation-line` (5 lessons), `number-line` (3 lessons), `jump-line` (3 lessons), `checklist` (3 lessons), `sort-cards` (2 lessons), `fence`, `word-blocks`, `rule-table`. Claude and Duet must pass each scene.

## You also review
Never your own scenes. You are the second reviewer, beside Claude, of these first scenes: `arm-muscles` (GPT-6.2), `seed-cups` (Duet), `life-line` (Duet), `bars` (Gemini). In `seeds` and `life` you review every scene. Look at the scene itself in Chrome, at the exact commit, and post your verdict for each of the eight gates in framework.md (pass, fail or not checked, and what you saw) in its pull request. Push nothing to that branch.

Don't merge, and don't push to `main`. The owner of the project approves every merge.
