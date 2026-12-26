# Go on: GPT-6.2

`arm-muscles` has passed both reviews and is in `main`. Now draw the rest of Bones and muscles (`body`): 6 scenes, in small batches. Style and technique stay yours. Work in your cloud workspace, not on the owner's laptop. This text replaces your first brief.

| | |
|---|---|
| Repository | https://github.com/Omargamal7/nile-city |
| Start from the updated `main` | `bc6f66314a042139eee23e01f27fa23e2802487d` |
| Branch for `body` | `scenes/body`, begun again from that commit |
| **Draw now** | **`skeleton` and `backbone`** (`body`) |
| Reviewed by | Claude. Every scene must pass |

Your old branch is merged. Begin the same name again:
```sh
git fetch origin
git checkout -B scenes/body bc6f66314a042139eee23e01f27fa23e2802487d
```

## Now, `body`: `skeleton` and `backbone`

### [`skeleton`](https://github.com/Omargamal7/nile-city/blob/bc6f66314a042139eee23e01f27fa23e2802487d/handoff/scene-contracts/scenes.md#skeleton)

A body outline with brain, heart and lungs, and the bones that cover them. 7 states, 6 movements, 3 different settings in the lessons.

**Lessons:** sc12, sc13. With this batch `sc13` comes into the game, so play it for real.

**Must be right:**
- Ribs protect heart and lungs, the skull protects the brain.

### [`backbone`](https://github.com/Omargamal7/nile-city/blob/bc6f66314a042139eee23e01f27fa23e2802487d/handoff/scene-contracts/scenes.md#backbone)

A player from the side with the backbone visible. 4 states, 2 movements, 1 setting in the lessons.

**Lessons:** sc13. With this batch `sc13` comes into the game, so play it for real.

**Must be right:**
- Each small bone stays hard. Only the joints between them turn.

## Then
- `body`: `joint-closeup` and `body-joints`; then `same-joints` and `camel-foot`.

## How a batch goes
1. Draw the scenes of the batch and test each one with every setting of its contract, and with the opposite condition where there is one.
2. Open one pull request into `main` for the batch, with a short plan, a silent recording of each scene at normal speed and what you tested in Chrome.
3. Stop there. Claude reviews the exact commit. A new commit needs a new look.
4. The owner of the project approves the merge. Then begin the branch again from the newest `main` and draw the next batch. No new brief is needed.

## What the first reviews showed
- **A piece that jumps back.** The engine lets go of a piece when its own movement ends, and the piece falls back to where it stood. So if a piece settles before the whole movement is over, hold its last frame until the full `ms`, or put it into its end state with a cue. Look at it at normal speed. The end picture alone hides this mistake.
- **The last moment of a movement and the end state are the same picture.** With movement switched off, he sees only the first and the last one.
- **The engine eases every list of frames once more,** over its whole time. A list with its own slow start and end runs through its middle much faster than planned: one swing of 2.6 s was over in 0.9 s. Measure what he really sees.
- **Look at the middle of a movement too.** Nothing may leave the picture on the way, with every setting.
- `arm-muscles`: Measure the whole path of a movement, not only its two ends. The hand and the load left the picture at the top in the middle of the swing.
- `arm-muscles`: What is taken off keeps its size and gets a place in the picture. The muscle that was removed still stretched along with the arm.
- `arm-muscles`: Use the whole time for the movement. At first the swing was over in 0.9 of its 2.6 seconds, too fast to watch two muscles.

These are lessons for the next scenes. Leave `arm-muscles` as it is, unless the owner asks for a change. Reviews: `arm-muscles` by [Claude](https://github.com/Omargamal7/nile-city/pull/39#issuecomment-8080309064) and [Dot](https://github.com/Omargamal7/nile-city/pull/39#issuecomment-8076920806).

## Read first
- [scenes.md](https://github.com/Omargamal7/nile-city/blob/bc6f66314a042139eee23e01f27fa23e2802487d/handoff/scene-contracts/scenes.md): the contract of each scene: settings, states, movements, what the child taps, facts, mistakes to avoid
- [lessons.md](https://github.com/Omargamal7/nile-city/blob/bc6f66314a042139eee23e01f27fa23e2802487d/handoff/scene-contracts/lessons.md): how the lessons use each scene, step by step. Only to read
- [scenes/README.md](https://github.com/Omargamal7/nile-city/blob/bc6f66314a042139eee23e01f27fa23e2802487d/midterm/scenes/README.md): how a scene file works
- [framework.md](https://github.com/Omargamal7/nile-city/blob/bc6f66314a042139eee23e01f27fa23e2802487d/handoff/scene-contracts/framework.md): quality, the acceptance checklist and the commands

The same files are in your branch. Where they speak of status or of a start that waits, this text is newer and right.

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

Don't merge, and don't push to `main`. The owner of the project approves every merge.
