# Go on: Antigravity (Helium)

`water-cycle` has passed both reviews and is in `main`. Now draw the rest of Weather, water and winter (`weather`): 9 scenes, in small batches. Style and technique stay yours. Work in your cloud workspace, not on the owner's laptop. This text replaces your first brief.

| | |
|---|---|
| Repository | https://github.com/Omargamal7/nile-city |
| Start from the updated `main` | `8494ed8301f46ce90664dd0ceb2fe66e246d3470` |
| Branch for `weather` | `scenes/weather`, begun again from that commit |
| **Draw now** | **`egypt-map` and `sky-eight`** (`weather`) |
| Reviewed by | Claude. Every scene must pass |

Your old branch is merged. Begin the same name again:
```sh
git fetch origin
git checkout -B scenes/weather 8494ed8301f46ce90664dd0ceb2fe66e246d3470
```

## Now, `weather`: `egypt-map` and `sky-eight`

### [`egypt-map`](https://github.com/Omargamal7/nile-city/blob/8494ed8301f46ce90664dd0ceb2fe66e246d3470/handoff/scene-contracts/scenes.md#egypt-map)

A simple map of Egypt and what lies around it. 2 states, 3 movements, 3 different settings in the lessons.

**Lessons:** sc22, sc73, sc93. With this batch `sc93` comes into the game, so play it for real.

**Must be right:**
- Ras Mohammed: south tip of Sinai. White Desert: Western Desert. Take the places from a real map.
- The nile layer needs a view that reaches to Ethiopia.

### [`sky-eight`](https://github.com/Omargamal7/nile-city/blob/8494ed8301f46ce90664dd0ceb2fe66e246d3470/handoff/scene-contracts/scenes.md#sky-eight)

One or two skies over a pitch. A grid divides each sky into 8 equal parts. 5 states, 4 movements, 7 different settings in the lessons.

**Lessons:** sc81. With this batch `sc81` comes into the game, so play it for real.

**Must be right:**
- Only the rule of page M81. Rain or snow comes before any count.
- `sky` never shows a number: nothing about cloud numbers is asked or marked.

## Then
- `weather`: `cloud-watch` and `satellite`; then `lizard-year`, `stay-or-go` and `fox-ears`; then `cold-glass` and `desert-night`.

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
- `water-cycle`: Move only what the step is about. In `norain` the cloud also drifts away, which looks like a second cause.
- `water-cycle`: Rest a moment on each day of a calendar, so that he can see the change step by step.
- `water-cycle`: Pale vapor signs are easy to miss on a phone. Check every faint thing at 360 pixels.

These are lessons for the next scenes. Leave `water-cycle` as it is, unless the owner asks for a change. Reviews: `water-cycle` by [Claude](https://github.com/Omargamal7/nile-city/pull/34#issuecomment-8073712624) and [Duet](https://github.com/Omargamal7/nile-city/pull/34#issuecomment-8076056905).

## Read first
- [scenes.md](https://github.com/Omargamal7/nile-city/blob/8494ed8301f46ce90664dd0ceb2fe66e246d3470/handoff/scene-contracts/scenes.md): the contract of each scene: settings, states, movements, what the child taps, facts, mistakes to avoid
- [lessons.md](https://github.com/Omargamal7/nile-city/blob/8494ed8301f46ce90664dd0ceb2fe66e246d3470/handoff/scene-contracts/lessons.md): how the lessons use each scene, step by step. Only to read
- [scenes/README.md](https://github.com/Omargamal7/nile-city/blob/8494ed8301f46ce90664dd0ceb2fe66e246d3470/midterm/scenes/README.md): how a scene file works
- [framework.md](https://github.com/Omargamal7/nile-city/blob/8494ed8301f46ce90664dd0ceb2fe66e246d3470/handoff/scene-contracts/framework.md): quality, the acceptance checklist and the commands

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

## Not yet
`flowers`: wait until the owner sends you the start for it. It begins with its own first scene, alone (`microscope`).

Don't merge, and don't push to `main`. The owner of the project approves every merge.
