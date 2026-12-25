# Go on: Dot

`columns-minus` and `area-cut` have passed both reviews and are in `main`. Now draw the rest of Digits, places and pieces (`numbers`) and Factors, areas and long ways (`areas`): 16 scenes, in small batches. Style and technique stay yours. Work in your cloud workspace, not on the owner's laptop. This text replaces your first brief.

| | |
|---|---|
| Repository | https://github.com/Omargamal7/nile-city |
| Start from the updated `main` | `8494ed8301f46ce90664dd0ceb2fe66e246d3470` |
| Branch for `numbers` | `scenes/numbers`, begun again from that commit |
| Branch for `areas` | `scenes/areas-dot`, begun again from that commit |
| **Draw now** | **`place-chart` and `tenth-bars`** (`numbers`)<br>**`area-divide`, `factor-tree` and `number-lists`** (`areas`) |
| Reviewed by | Claude and Duet. Every scene must pass both |

Your old branch is merged. Begin the same name again:
```sh
git fetch origin
git checkout -B scenes/numbers 8494ed8301f46ce90664dd0ceb2fe66e246d3470
git checkout -B scenes/areas-dot 8494ed8301f46ce90664dd0ceb2fe66e246d3470
```

Take `numbers` first. While its batch is in review, draw the batch of `areas`. Each package keeps its own branch and its own pull request.

## Now, `numbers`: `place-chart` and `tenth-bars`

### [`place-chart`](https://github.com/Omargamal7/nile-city/blob/8494ed8301f46ce90664dd0ceb2fe66e246d3470/handoff/scene-contracts/scenes.md#place-chart)

A place chart with a fixed decimal point and one digit in each column. 5 states, 3 movements, 15 different settings in the lessons.

**Lessons:** ma01, ma02, ma24. With this batch `ma02` comes into the game, so play it for real.

**Must be right:**
- The decimal point stands still. The digits move.
- For × 0.1, × 0.01 and × 0.001 the same steps are used: -1, -2, -3.
- Numbers are texts, such as "0.875" or "2,207", so nothing is lost by rounding.

### [`tenth-bars`](https://github.com/Omargamal7/nile-city/blob/8494ed8301f46ce90664dd0ceb2fe66e246d3470/handoff/scene-contracts/scenes.md#tenth-bars)

Whole blocks, tenth bars and small pieces on a table. 3 states, 3 movements, 7 different settings in the lessons.

**Lessons:** ma03, ma08. With this batch `ma08` comes into the game, so play it for real.

**Must be right:**
- True sizes. Breaking changes no area.

## Now, `areas`: `area-divide`, `factor-tree` and `number-lists`

### [`area-divide`](https://github.com/Omargamal7/nile-city/blob/8494ed8301f46ce90664dd0ceb2fe66e246d3470/handoff/scene-contracts/scenes.md#area-divide)

A long rectangle: its area and one side are known, the other side is looked for. 5 states, 4 movements, 7 different settings in the lessons.

**Lessons:** ma20. With this batch `ma20` comes into the game, so play it for real.

**Must be right:**
- `whole` must not show a first piece.
- Numbers are texts, such as "0.875" or "2,207", so nothing is lost by rounding.

### [`factor-tree`](https://github.com/Omargamal7/nile-city/blob/8494ed8301f46ce90664dd0ceb2fe66e246d3470/handoff/scene-contracts/scenes.md#factor-tree)

One or two factor trees made of blocks. 5 states, 4 movements, 9 different settings in the lessons.

**Lessons:** ma13, ma14. They still wait for other scenes, so play yours with a small lesson of your own, and don't commit that lesson.

**Must be right:**
- The scene splits by itself after the first pair, into primes only.
- 1 is never a block.

### [`number-lists`](https://github.com/Omargamal7/nile-city/blob/8494ed8301f46ce90664dd0ceb2fe66e246d3470/handoff/scene-contracts/scenes.md#number-lists)

Two rows of numbers. 2 states, 1 movement, 3 different settings in the lessons.

**Lessons:** ma14, ma15. They still wait for other scenes, so play yours with a small lesson of your own, and don't commit that lesson.

**Must be right:**
- Bus: the lit numbers are hours at which both buses are there.

## Then
- `numbers`: `point-places`, `zoom-blocks` and `number-parts`; then `compare-columns` and `pencil-scale`.
- `areas`: `long-division`, `written-times` and `tenth-square`; then `tile-rectangles`, `factors-multiples` and `tile-arms`.

## How a batch goes
1. Draw the scenes of the batch and test each one with every setting of its contract, and with odd ones: zero, equal amounts, the longest number, the opposite condition.
2. Open one pull request into `main` for the batch, with a short plan, a silent recording of each scene at normal speed and what you tested in Chrome.
3. Stop there. Claude and Duet review the exact commit. A new commit needs a new look.
4. The owner of the project approves the merge. Then begin the branch again from the newest `main` and draw the next batch. No new brief is needed.

## What the first reviews showed
- **A piece that jumps back.** The engine lets go of a piece when its own movement ends, and the piece falls back to where it stood. So if a piece settles before the whole movement is over, hold its last frame until the full `ms`, or put it into its end state with a cue. Look at it at normal speed. The end picture alone hides this mistake.
- **The last moment of a movement and the end state are the same picture.** With movement switched off, he sees only the first and the last one.
- **The engine eases every list of frames once more,** over its whole time. A list with its own slow start and end runs through its middle much faster than planned: one swing of 2.6 s was over in 0.9 s. Measure what he really sees.
- **Look at the middle of a movement too.** Nothing may leave the picture on the way, with every setting.
- `columns-minus`: Let the time of a movement grow with the number of steps in the sum. A fixed 12 seconds is calm for 1.4 − 0.56 and too fast for 1000 − 1.
- `columns-minus`: A label stays as long as the thing that it counts. For a moment, “10” stood over an empty tray.
- `columns-minus`: Marks and frames need air between them at 360 pixels.
- `area-cut`: Where two parts join and become a sum, show the way there: 3 and 4 travel, meet and become 7. Let the new number come in while the old ones go, so the place is never empty.
- `area-cut`: Try the longest numbers at 360 pixels. With six parts, the cards became small and an equals sign touched a zero.
- `area-cut`: If the lesson writes 0.3 × 6, the picture writes it in the same order.

These are lessons for the next scenes. Leave `columns-minus` and `area-cut` as they are, unless the owner asks for a change. Reviews: `columns-minus` by [Claude](https://github.com/Omargamal7/nile-city/pull/31#issuecomment-8075275303) and [Duet](https://github.com/Omargamal7/nile-city/pull/31#issuecomment-8075790954); `area-cut` by [Claude](https://github.com/Omargamal7/nile-city/pull/35#issuecomment-8075275524) and [Duet](https://github.com/Omargamal7/nile-city/pull/35#issuecomment-8075791134).

## Read first
- [scenes.md](https://github.com/Omargamal7/nile-city/blob/8494ed8301f46ce90664dd0ceb2fe66e246d3470/handoff/scene-contracts/scenes.md): the contract of each scene: settings, states, movements, what the child taps, facts, mistakes to avoid
- [lessons.md](https://github.com/Omargamal7/nile-city/blob/8494ed8301f46ce90664dd0ceb2fe66e246d3470/handoff/scene-contracts/lessons.md): how the lessons use each scene, step by step. Only to read
- [scenes/README.md](https://github.com/Omargamal7/nile-city/blob/8494ed8301f46ce90664dd0ceb2fe66e246d3470/midterm/scenes/README.md): how a scene file works
- [framework.md](https://github.com/Omargamal7/nile-city/blob/8494ed8301f46ce90664dd0ceb2fe66e246d3470/handoff/scene-contracts/framework.md): quality, the acceptance checklist and the commands

The same files are in your branch. Where they speak of status or of a start that waits, this text is newer and right.

## Your files, and no others
For each scene of the batch one `.js` file and, if you need it, one `.css` file: `midterm/scenes/<scene>.js` and `midterm/scenes/<scene>.css`.

**Not yours:** every `lesson.json`, the short texts, narration and sounds, `scienceKit.js`, `mathsKit.js`, the engine, `registry.json`, built pages, `MANIFEST.csv` and all other scenes. Put helpers into your own scene file. If something there must change, write it in the pull request; Claude does it.

## What the game needs
- Keep every name in the contract: settings, states, movements and things. You may add more.
- A scene has no sentence in it and never knows the right answer. The picture of a question gives nothing away.
- Nothing disappears: show where every piece goes.
- One piece gets one list of frames in one movement. A second list on the same piece shows its end too early.
- It works offline, by touch and by mouse, with every setting in the contract and with reduced motion.
- If a fact is not in the contract or the lesson, ask in the pull request. Don't guess.

## Not yet
`lines`: wait until the owner sends you the start for it. It begins with its own first scene, alone (`estimate`).

## You also review
Never your own scenes. You are the second reviewer, beside Claude, of these first scenes: `arm-muscles` (GPT-6.2), `seed-cups` (Duet), `life-line` (Duet). In `seeds` and `life` you review every scene, also in the batches after the first one. Look at the scene itself in Chrome, at the exact commit, and post your verdict for each of the eight gates in framework.md (pass, fail or not checked, and what you saw) in its pull request. Push nothing to that branch.

Don't merge, and don't push to `main`. The owner of the project approves every merge.
