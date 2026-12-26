# Go on: Dot

`columns-minus`, `area-cut` and `estimate` have passed both reviews and are in `main`. The outstanding scenes of Digits, places and pieces (`numbers`), Factors, areas and long ways (`areas`) and Number lines and written maths (`lines`): 14 scenes, in small batches when assigned. Style and technique stay yours. Work in your cloud workspace, not on the owner's laptop. This text replaces your first brief.

| Package | Branch | Minimum main base | Current/next batch | Reviewers |
|---|---|---|---|---|
| numbers | `scenes/numbers` | `ac23b94079df0a89d4d8661a1988beee1e906a9b` | `point-places`, `zoom-blocks` and `number-parts` | Gemini and Helium |
| areas | `scenes/areas-dot` | `2373d05edd371c1083d2c7bc7a1a5b33da169ab9` | `long-division`, `written-times` and `tenth-square` | Gemini and GPT-6.2 |
| lines | `scenes/lines` | `43e6381f070f86165f45707868bd92326249402e` | `fence`, `sort-cards` and `rule-table` | Gemini and Helium |

Only start the package and batch that Dot explicitly assigns. Keep each package on its own branch and in its own conversation or workspace. Existing work continues; do not restart or duplicate it.
Inspect git status, the remote branch and any open PR. An in-progress branch may keep its recorded base. Start a new batch only after the preceding PR is merged; fetch the newest main that contains that package's base. Reuse the branch safely (fast-forward when possible); preserve unmerged work and never force-push or use a destructive reset.

## Assigned/current next batch, `numbers`: `point-places`, `zoom-blocks` and `number-parts`
Every scene must pass Gemini and Helium; continue only after Dot's go.

### [`point-places`](https://github.com/Omargamal7/nile-city/blob/main/handoff/scene-contracts/scenes.md#point-places)

A row of digits without a point, and a point that can stand between them. 3 states, 3 movements, 8 different settings in the lessons.

**Lessons:** ma25, ma27. With this batch `ma25` and `ma27` come into the game, so play them for real.

**Must be right:**
- If the last digit is a zero it stays visible (26.10).
- `bare` must not show places or the estimate.

### [`zoom-blocks`](https://github.com/Omargamal7/nile-city/blob/main/handoff/scene-contracts/scenes.md#zoom-blocks)

One whole block that can be cut into 10, 100 and 1,000 equal pieces. 3 states, 3 movements, 2 different settings in the lessons.

**Lessons:** ma01. With this batch `ma01` comes into the game, so play it for real.

**Must be right:**
- True sizes: a tenth is ten times a hundredth.
- Numbers are texts, such as "0.875" or "2,207", so nothing is lost by rounding.

### [`number-parts`](https://github.com/Omargamal7/nile-city/blob/main/handoff/scene-contracts/scenes.md#number-parts)

A number like a box that opens into its parts. 3 states, 2 movements, 5 different settings in the lessons.

**Lessons:** ma03. They still wait for other scenes, so play yours with a small lesson of your own, and don't commit that lesson.

**Must be right:**
- Numbers are texts, such as "0.875" or "2,207", so nothing is lost by rounding.

## Assigned/current next batch, `areas`: `long-division`, `written-times` and `tenth-square`
Every scene must pass Gemini and GPT-6.2; continue only after Dot's go.

### [`long-division`](https://github.com/Omargamal7/nile-city/blob/main/handoff/scene-contracts/scenes.md#long-division)

Long division on paper. 5 states, 4 movements, 7 different settings in the lessons.

**Lessons:** ma22, ma31. With this batch `ma22` comes into the game, so play it for real.

**Must be right:**
- It must work for 8,858 ÷ 43, 1,376 ÷ 43, 150 ÷ 40, 4.5 ÷ 30, 27 ÷ 12 and 20 ÷ 50.
- The scene calculates exactly with whole numbers and places.

### [`written-times`](https://github.com/Omargamal7/nile-city/blob/main/handoff/scene-contracts/scenes.md#written-times)

Long multiplication on paper, two rows and a sum. 4 states, 4 movements, 4 different settings in the lessons.

**Lessons:** ma18. With this batch `ma18` comes into the game, so play it for real.

**Must be right:**
- `start` must not show the value of the digit.
- The scene calculates exactly with whole numbers.

### [`tenth-square`](https://github.com/Omargamal7/nile-city/blob/main/handoff/scene-contracts/scenes.md#tenth-square)

One or two squares of 10 by 10 small boxes. A whole square is 1. 4 states, 3 movements, 5 different settings in the lessons.

**Lessons:** ma03, ma26a. With this batch `ma26a` comes into the game, so play it for real.

**Must be right:**
- The pilot scene `hundred-squares` adds two amounts. This one crosses and compares. They stay two scenes.
- `empty` must not show the product.

## Assigned/current next batch, `lines`: `fence`, `sort-cards` and `rule-table`
Every scene must pass Gemini and Helium; continue only after Dot's go.

### [`fence`](https://github.com/Omargamal7/nile-city/blob/main/handoff/scene-contracts/scenes.md#fence)

One line of maths and a fence (parentheses) that goes around a part of it. 3 states, 2 movements, 3 different settings in the lessons.

**Lessons:** ma34. With this batch `ma34` comes into the game, so play it for real.

### [`sort-cards`](https://github.com/Omargamal7/nile-city/blob/main/handoff/scene-contracts/scenes.md#sort-cards)

Cards with short texts, and two or three boxes with names. 2 states, 1 movement, 4 different settings in the lessons.

**Lessons:** ma10, ma13. They still wait for other scenes, so play yours with a small lesson of your own, and don't commit that lesson.

### [`rule-table`](https://github.com/Omargamal7/nile-city/blob/main/handoff/scene-contracts/scenes.md#rule-table)

A table with two columns, in and out, and a rule machine between them. 3 states, 2 movements, 5 different settings in the lessons.

**Lessons:** ma36. They still wait for other scenes, so play yours with a small lesson of your own, and don't commit that lesson.

**Must be right:**
- `rows` must not show the rule. The direction in to out is always clear.

## Then
- `numbers`: `compare-columns` and `pencil-scale`.
- `areas`: `tile-rectangles`, `factors-multiples` and `tile-arms`.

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
- `columns-minus`: Keep place-value digits as exact strings and the decimal point fixed. Do not show an unrelated multiply/divide key during a naming move or on a neutral question; hide its art and disable the actual tap target.
- `columns-minus`: Dense place-name and numeric-value columns have disjoint bounded regions. Measure the actual rendered glyphs with default and fallback fonts; keep the names and values separate and preserve every digit.
- `columns-minus`: Use a vector history arrow that fits the space between sparse old and new values, not a text arrow which can collide with fallback numerals. Preserve clear, stable settled states and reduced motion.
- `columns-minus`: In ten-for-one borrowing, the exchanged amount and remaining bars must stay visible until the child can see where the digit came from; never leak a neutral question answer.
- `area-cut`: Where two parts join and become a sum, show the way there: 3 and 4 travel, meet and become 7. Let the new number come in while the old ones go, so the place is never empty.
- `area-cut`: Try the longest numbers at 360 pixels. With six parts, the cards became small and an equals sign touched a zero.
- `area-cut`: If the lesson writes 0.3 × 6, the picture writes it in the same order.
- `area-cut`: Keep true proportional area slices; the remaining amount is separate from the quotient, and the final multiply-and-add check must match the dividend.
- `area-cut`: Factor trees end at prime leaves, preserve repeated factors and make different valid tree routes yield the same product. One is not prime. Do not reveal common factors before the reveal.
- `area-cut`: A named factors comparison rings only its greatest common factor, never the greatest shared bus time. In bus look, both common arrivals light equally even when row names are supplied; no greatest ring.
- `area-cut`: Give longer row identifiers their own wrapping high-contrast bands rather than squeezing them into a label gutter. Measure actual CSS phone sizes (corrected examples 13.2px at 360, 15.24 at 412) and keep all text and number rows separate.
- `estimate`: Keep every supplied number as text, including commas, trailing decimal zeros and remainder forms. Distinguish the rounded estimate (≈) from the exact answer (=); nothing from the calculation should be visible in the neutral start.
- `estimate`: Show the original numbers before the friendly pair, then the estimate, then the exact answer or the rejected answer. Hold the final comparison so a child can see why the estimate checks the answer.
- `estimate`: Try the longest grouped numbers and simultaneous exact, limit and wrong cards at 360 CSS pixels. Wrapping is better than losing digits or covering another label.
- `estimate`: The zero-cancellation shortcut is for the supplied integer-division case. Do not hide a decimal trailing zero as though it were an integer scaling without checking the intended example.
- `estimate`: Use exact scaled decimal arithmetic to place points without floating-point drift, including negative ranges and long grouped text. Equal decimals land on one pin; stagger their labels and break an exact rounding tie to the right.
- `estimate`: For written equation checks, display the supplied text and candidate number without evaluating; stage the insertion before comparing the supplied values. Keep the empty question neutral.
- `estimate`: Align sum-lines decimal points, hide the results and other lines in the first question state, and reveal one line at a time. Mark changed substrings, visibly pair rows even across columns, and never wrap a long mathematical line.
- `estimate`: Keep zoomed endpoint labels and top pills within the board, with some breathing room even for longer grouped or decimal labels.
- `estimate`: For checklist and equation work, separate prompt, calculation, and decision visually; when correction is revealed, preserve the exact supplied numbers and units.
- `estimate`: Keep number jumps scaled to the true arithmetic; staged hops must remain visible and land on the final point without changing the line geometry.
- `estimate`: Keep story word blocks readable at phone size, with distinct regions for mathematical text and visual grouping. Leave room around longer labels even when no ink collision occurs.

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
