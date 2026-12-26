# Go on: Dot

`columns-minus`, `area-cut` and `estimate` have passed both reviews and are in `main`. The outstanding scenes of Digits, places and pieces (`numbers`), Factors, areas and long ways (`areas`) and Number lines and written maths (`lines`): 22 scenes, in small batches when assigned. Style and technique stay yours. Work in your cloud workspace, not on the owner's laptop. This text replaces your first brief.

| Package | Branch | Minimum main base | Current/next batch | Reviewers |
|---|---|---|---|---|
| numbers | `scenes/numbers` | `8494ed8301f46ce90664dd0ceb2fe66e246d3470` | `place-chart` and `tenth-bars` | Gemini and Helium |
| areas | `scenes/areas-dot` | `8494ed8301f46ce90664dd0ceb2fe66e246d3470` | `area-divide`, `factor-tree` and `number-lists` | Gemini and GPT-6.2 |
| lines | `scenes/lines` | `2e7d6539ff06e4dc9afdf199a11c6bc6b8fc7fbc` | `checklist`, `jump-line` and `word-blocks` | Gemini and Helium |

Only start the package and batch that Dot explicitly assigns. Keep each package on its own branch and in its own conversation or workspace. Existing work continues; do not restart or duplicate it.
Inspect git status, the remote branch and any open PR. An in-progress branch may keep its recorded base. Start a new batch only after the preceding PR is merged; fetch the newest main that contains that package's base. Reuse the branch safely (fast-forward when possible); preserve unmerged work and never force-push or use a destructive reset.

## Assigned/current next batch, `numbers`: `place-chart` and `tenth-bars`
Every scene must pass Gemini and Helium; continue only after Dot's go.

### [`place-chart`](https://github.com/Omargamal7/nile-city/blob/main/handoff/scene-contracts/scenes.md#place-chart)

A place chart with a fixed decimal point and one digit in each column. 5 states, 3 movements, 15 different settings in the lessons.

**Lessons:** ma01, ma02, ma24. With this batch `ma02` comes into the game, so play it for real.

**Must be right:**
- The decimal point stands still. The digits move.
- For × 0.1, × 0.01 and × 0.001 the same steps are used: -1, -2, -3.
- Numbers are texts, such as "0.875" or "2,207", so nothing is lost by rounding.

### [`tenth-bars`](https://github.com/Omargamal7/nile-city/blob/main/handoff/scene-contracts/scenes.md#tenth-bars)

Whole blocks, tenth bars and small pieces on a table. 3 states, 3 movements, 7 different settings in the lessons.

**Lessons:** ma03, ma08. With this batch `ma08` comes into the game, so play it for real.

**Must be right:**
- True sizes. Breaking changes no area.

## Assigned/current next batch, `areas`: `area-divide`, `factor-tree` and `number-lists`
Every scene must pass Gemini and GPT-6.2; continue only after Dot's go.

### [`area-divide`](https://github.com/Omargamal7/nile-city/blob/main/handoff/scene-contracts/scenes.md#area-divide)

A long rectangle: its area and one side are known, the other side is looked for. 5 states, 4 movements, 7 different settings in the lessons.

**Lessons:** ma20. With this batch `ma20` comes into the game, so play it for real.

**Must be right:**
- `whole` must not show a first piece.
- Numbers are texts, such as "0.875" or "2,207", so nothing is lost by rounding.

### [`factor-tree`](https://github.com/Omargamal7/nile-city/blob/main/handoff/scene-contracts/scenes.md#factor-tree)

One or two factor trees made of blocks. 5 states, 4 movements, 9 different settings in the lessons.

**Lessons:** ma13, ma14. With this batch `ma14` comes into the game, so play it for real.

**Must be right:**
- The scene splits by itself after the first pair, into primes only.
- 1 is never a block.

### [`number-lists`](https://github.com/Omargamal7/nile-city/blob/main/handoff/scene-contracts/scenes.md#number-lists)

Two rows of numbers. 2 states, 1 movement, 3 different settings in the lessons.

**Lessons:** ma14, ma15. With this batch `ma14` comes into the game, so play it for real.

**Must be right:**
- Bus: the lit numbers are hours at which both buses are there.

## Assigned/current next batch, `lines`: `checklist`, `jump-line` and `word-blocks`
Every scene must pass Gemini and Helium; continue only after Dot's go.

### [`checklist`](https://github.com/Omargamal7/nile-city/blob/main/handoff/scene-contracts/scenes.md#checklist)

A card with lines and boxes to tick, in the hand of a builder or coach. 2 states, 1 movement, 3 different settings in the lessons.

**Lessons:** ma12, ma19, ma23. With this batch `ma12` comes into the game, so play it for real.

**Must be right:**
- The words come only from the settings.

### [`jump-line`](https://github.com/Omargamal7/nile-city/blob/main/handoff/scene-contracts/scenes.md#jump-line)

A number line with one or two jumpers. 2 states, 1 movement, 16 different settings in the lessons.

**Lessons:** ma15, ma16, ma25. They still wait for other scenes, so play yours with a small lesson of your own, and don't commit that lesson.

**Must be right:**
- Always to scale.
- `start` must not show the meeting point.
- Numbers are texts, such as "0.875" or "2,207", so nothing is lost by rounding.

### [`word-blocks`](https://github.com/Omargamal7/nile-city/blob/main/handoff/scene-contracts/scenes.md#word-blocks)

Word blocks above, maths blocks below. 4 states, 3 movements, 6 different settings in the lessons.

**Lessons:** ma35. With this batch `ma35` comes into the game, so play it for real.

**Must be right:**
- `words` must not show signs or a fence.

## Then
- `numbers`: `point-places`, `zoom-blocks` and `number-parts`; then `compare-columns` and `pencil-scale`.
- `areas`: `long-division`, `written-times` and `tenth-square`; then `tile-rectangles`, `factors-multiples` and `tile-arms`.
- `lines`: `fence`, `sort-cards` and `rule-table`.

## How a batch goes
1. Draw the scenes of the batch and test each one with every setting of its contract, and with odd ones: zero, equal amounts, the longest number, the opposite condition.
2. Open one pull request into `main` for the batch, with a short plan, a silent recording of each scene at normal speed and what you tested in Chrome.
3. Stop there. Every reviewer named for that package independently reviews the exact commit. A new commit needs a new look.
4. Dot as integration coordinator can merge independently passed, conflict-free animation/registry batches with green checks under the owner's standing roadmap approval and verifies main after the merge. Animators never merge their own PRs. Start the next batch from newest main only on Dot's go.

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
- `estimate`: Keep every supplied number as text, including commas, trailing decimal zeros and remainder forms. Distinguish the rounded estimate (≈) from the exact answer (=); nothing from the calculation should be visible in the neutral start.
- `estimate`: Show the original numbers before the friendly pair, then the estimate, then the exact answer or the rejected answer. Hold the final comparison so a child can see why the estimate checks the answer.
- `estimate`: Try the longest grouped numbers and simultaneous exact, limit and wrong cards at 360 CSS pixels. Wrapping is better than losing digits or covering another label.
- `estimate`: The zero-cancellation shortcut is for the supplied integer-division case. Do not hide a decimal trailing zero as though it were an integer scaling without checking the intended example.
- `estimate`: Use exact scaled decimal arithmetic to place points without floating-point drift, including negative ranges and long grouped text. Equal decimals land on one pin; stagger their labels and break an exact rounding tie to the right.
- `estimate`: For written equation checks, display the supplied text and candidate number without evaluating; stage the insertion before comparing the supplied values. Keep the empty question neutral.
- `estimate`: Align sum-lines decimal points, hide the results and other lines in the first question state, and reveal one line at a time. Mark changed substrings, visibly pair rows even across columns, and never wrap a long mathematical line.
- `estimate`: Keep zoomed endpoint labels and top pills within the board, with some breathing room even for longer grouped or decimal labels.

These are lessons for the next scenes. Leave `columns-minus`, `area-cut` and `estimate` as they are, unless the owner asks for a change. Reviews: `columns-minus` by [Claude](https://github.com/Omargamal7/nile-city/pull/31#issuecomment-8075275303) and [Duet](https://github.com/Omargamal7/nile-city/pull/31#issuecomment-8075790954); `area-cut` by [Claude](https://github.com/Omargamal7/nile-city/pull/35#issuecomment-8075275524) and [Duet](https://github.com/Omargamal7/nile-city/pull/35#issuecomment-8075791134); `estimate` by [Helium](https://github.com/Omargamal7/nile-city/pull/54#issuecomment-8083612909) and [Gemini](https://github.com/Omargamal7/nile-city/pull/54#issuecomment-8084008817).

## Read first
- [scenes.md](https://github.com/Omargamal7/nile-city/blob/main/handoff/scene-contracts/scenes.md): the contract of each scene: settings, states, movements, what the child taps, facts, mistakes to avoid
- [lessons.md](https://github.com/Omargamal7/nile-city/blob/main/handoff/scene-contracts/lessons.md): how the lessons use each scene, step by step. Only to read
- [scenes/README.md](https://github.com/Omargamal7/nile-city/blob/main/midterm/scenes/README.md): how a scene file works
- [framework.md](https://github.com/Omargamal7/nile-city/blob/main/handoff/scene-contracts/framework.md): quality, the acceptance checklist and the commands

Read current main for allocation and contracts; an active branch may contain an older registry snapshot. Preserve the branch work and recorded base.

## Your files, and no others
For each scene of the batch one `.js` file and, if you need it, one `.css` file: `midterm/scenes/<scene>.js` and `midterm/scenes/<scene>.css`.

**Not yours:** every `lesson.json`, the short texts, narration and sounds, `scienceKit.js`, `mathsKit.js`, the engine, `registry.json`, built pages, `MANIFEST.csv` and all other scenes. Put helpers into your own scene file. If something there must change, write it in the pull request; the integration owner does it.

## What the game needs
- Keep every name in the contract: settings, states, movements and things. You may add more.
- A scene has no sentence in it and never knows the right answer. The picture of a question gives nothing away.
- Nothing disappears: show where every piece goes.
- One piece gets one list of frames in one movement. A second list on the same piece shows its end too early.
- It works offline, by touch and by mouse, with every setting in the contract and with reduced motion.
- If a fact is not in the contract or the lesson, ask in the pull request. Don't guess.

## You also review
Never your own scenes. Only take reviews that Dot assigns. In `body`, `seeds`, `flowers`, `life`, `weather` and `stories` you review every scene, also in the batches after the first one. Look at the scene itself in Chrome, at the exact commit, and post your verdict for each of the eight gates in framework.md (pass, fail or not checked, and what you saw) in its pull request. Push nothing to that branch.

Do not push to main, merge your own PR, or start unassigned work. Dot coordinates validated merges; only Dot as integration coordinator can authorize separate, validated lesson wording, narration or game changes under the 05:09 Cairo delegation. Keep animation branches scene-only. Never claim audio was verified unless it was.
