# Go on: Gemini chat

`bars` has passed both reviews and is in `main`. Now draw the rest of Stories, bars and measures (`stories`): 11 scenes, in small batches. Style and technique stay yours. Work in your cloud workspace, not on the owner's laptop. This text replaces your first brief.

| | |
|---|---|
| Repository | https://github.com/Omargamal7/nile-city |
| Start from the updated `main` | `8494ed8301f46ce90664dd0ceb2fe66e246d3470` |
| Branch for `stories` | `scenes/stories`, begun again from that commit |
| **Draw now** | **`label-scale` and `equal-piles`** (`stories`) |
| Reviewed by | Claude. Every scene must pass |

Your old branch is merged. Begin the same name again:
```sh
git fetch origin
git checkout -B scenes/stories 8494ed8301f46ce90664dd0ceb2fe66e246d3470
```

## Now, `stories`: `label-scale` and `equal-piles`

### [`label-scale`](https://github.com/Omargamal7/nile-city/blob/8494ed8301f46ce90664dd0ceb2fe66e246d3470/handoff/scene-contracts/scenes.md#label-scale)

Things with labels on a scale or side by side on a table. 5 states, 5 movements, 10 different settings in the lessons.

**Lessons:** ma01, ma28, ma29. With this batch `ma29` comes into the game, so play it for real.

**Must be right:**
- A new unit never changes the size of a thing.
- Numbers are texts, such as "0.875" or "2,207", so nothing is lost by rounding.

### [`equal-piles`](https://github.com/Omargamal7/nile-city/blob/8494ed8301f46ce90664dd0ceb2fe66e246d3470/handoff/scene-contracts/scenes.md#equal-piles)

Two kinds of things that go into equal piles or teams. 2 states, 1 movement, 5 different settings in the lessons.

**Lessons:** ma14, ma16. They still wait for other scenes, so play yours with a small lesson of your own, and don't commit that lesson.

**Must be right:**
- `heap` must not hint at a size.

## Then
- `stories`: `trays`, `fit-bar` and `crates`; then `two-rulers`, `unit-ladder` and `balance`; then `story-groups`, `cut-pieces` and `wire-share`.

## How a batch goes
1. Draw the scenes of the batch and test each one with every setting of its contract, and with odd ones: zero, equal amounts, the longest number, the opposite condition.
2. Open one pull request into `main` for the batch, with a short plan, a silent recording of each scene at normal speed and what you tested in Chrome.
3. Stop there. Claude reviews the exact commit. A new commit needs a new look.
4. The owner of the project approves the merge. Then begin the branch again from the newest `main` and draw the next batch. No new brief is needed.

## What the first reviews showed
- **A piece that jumps back.** The engine lets go of a piece when its own movement ends, and the piece falls back to where it stood. So if a piece settles before the whole movement is over, hold its last frame until the full `ms`, or put it into its end state with a cue. Look at it at normal speed. The end picture alone hides this mistake.
- **The last moment of a movement and the end state are the same picture.** With movement switched off, he sees only the first and the last one.
- **The engine eases every list of frames once more,** over its whole time. A list with its own slow start and end runs through its middle much faster than planned: one swing of 2.6 s was over in 0.9 s. Measure what he really sees.
- **Look at the middle of a movement too.** Nothing may leave the picture on the way, with every setting.
- `bars`: Zero is a point or an empty place, never a small amount. Lengths stay true to the numbers, also the very short ones.
- `bars`: The size of a thing may not contradict its number. The two fish look almost the same size although one is far heavier.
- `bars`: Try the longest numbers. One label covered the end of a bracket, and small numbers are hard to read on a phone.

These are lessons for the next scenes. Leave `bars` as it is, unless the owner asks for a change. Reviews: `bars` by [Claude](https://github.com/Omargamal7/nile-city/pull/33#issuecomment-8073712443) and [Dot](https://github.com/Omargamal7/nile-city/pull/33#issuecomment-8073283320).

**If you cannot run a real browser,** say so plainly and leave out the recording and the test results. Never describe a test that did not run. Claude then tests it in Chrome before it can pass. **If you cannot push to GitHub,** give the complete `.js` and `.css` files in the chat. Claude puts them on your branch unchanged.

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

Don't merge, and don't push to `main`. The owner of the project approves every merge.
