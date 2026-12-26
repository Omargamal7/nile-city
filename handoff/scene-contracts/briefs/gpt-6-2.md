# Go on: GPT-6.2

`arm-muscles` has passed both reviews and is in `main`. The outstanding scenes of Bones and muscles (`body`): 4 scenes, in small batches when assigned. Style and technique stay yours. Work in your cloud workspace, not on the owner's laptop. This text replaces your first brief.

| Package | Branch | Minimum main base | Current/next batch | Reviewers |
|---|---|---|---|---|
| body | `scenes/body` | `2082b927330e5dafc2f5f96b42d0423f336e79d3` | `joint-closeup` and `body-joints` | Dot |

Only start the package and batch that Dot explicitly assigns. Keep each package on its own branch and in its own conversation or workspace. Existing work continues; do not restart or duplicate it.
Inspect git status, the remote branch and any open PR. An in-progress branch may keep its recorded base. Start a new batch only after the preceding PR is merged; fetch the newest main that contains that package's base. Reuse the branch safely (fast-forward when possible); preserve unmerged work and never force-push or use a destructive reset.

## Assigned/current next batch, `body`: `joint-closeup` and `body-joints`
Every scene must pass Dot; continue only after Dot's go.

### [`joint-closeup`](https://github.com/Omargamal7/nile-city/blob/main/handoff/scene-contracts/scenes.md#joint-closeup)

One limb of a player, and a zoom into its joint: two bones and the cartilage between them. 4 states, 3 movements, 2 different settings in the lessons.

**Lessons:** sc12. With this batch `sc12` comes into the game, so play it for real.

**Must be right:**
- Bones never bend.

### [`body-joints`](https://github.com/Omargamal7/nile-city/blob/main/handoff/scene-contracts/scenes.md#body-joints)

A whole player, front view, with the joints as points: shoulders, elbows, wrists, fingers, waist, knees, ankles. 3 states, 2 movements, 2 different settings in the lessons.

**Lessons:** sc12. With this batch `sc12` comes into the game, so play it for real.

**Must be right:**
- Elbow: one direction. Shoulder: around.

## Then
- `body`: `same-joints` and `camel-foot`.

## How a batch goes
1. Draw the scenes of the batch and test each one with every setting of its contract, and with the opposite condition where there is one.
2. Open one pull request into `main` for the batch, with a short plan, a silent recording of each scene at normal speed and what you tested in Chrome.
3. Stop there. Every reviewer named for that package independently reviews the exact commit. A new commit needs a new look.
4. Dot as integration coordinator can merge independently passed, conflict-free animation/registry batches with green checks under the owner's standing roadmap approval and verifies main after the merge. Animators never merge their own PRs. Start the next batch from newest main only on Dot's go.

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

## Separate first-scene assignments
These packages still need their own pilot. Start only if Dot gives the go; never skip two independent passes and its merge.
- `life`: `scenes/life`, minimum base `92aafb6ce6b3f9738e97ba48848eed2f75b04fab`; first scene `life-line`, reviewers Dot and Helium. Continuations: Dot and Helium.

## You also review
Never your own scenes. Only take reviews that Dot assigns. You are one of the two independent reviewers of these first scenes: `microscope` (Helium). In `areas` you review every scene, also in the batches after the first one. Look at the scene itself in Chrome, at the exact commit, and post your verdict for each of the eight gates in framework.md (pass, fail or not checked, and what you saw) in its pull request. Push nothing to that branch.

Do not push to main, merge your own PR, or start unassigned work. Dot coordinates validated merges; only Dot as integration coordinator can authorize separate, validated lesson wording, narration or game changes under the 05:09 Cairo delegation. Keep animation branches scene-only. Never claim audio was verified unless it was.
