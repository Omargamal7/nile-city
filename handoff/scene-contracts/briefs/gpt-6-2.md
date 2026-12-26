# Go on: GPT-6.2

`arm-muscles` and `life-line` have passed both reviews and are in `main`. The outstanding scenes of Bones and muscles (`body`) and People and animals (`life`): 8 scenes, in small batches when assigned. Style and technique stay yours. Work in your cloud workspace, not on the owner's laptop. This text replaces your first brief.

| Package | Branch | Minimum main base | Current/next batch | Reviewers |
|---|---|---|---|---|
| body | `scenes/body` | `ce7771930d74a506033461d680291a5eed2d0510` | `same-joints` and `camel-foot` | Dot |
| life | `scenes/life` | `ced732965595b575ad5f255a6210ef773a3f7687` | `family`, `three-pillars` and `birth-or-egg` | Dot and Helium |

Only start the package and batch that Dot explicitly assigns. Keep each package on its own branch and in its own conversation or workspace. Existing work continues; do not restart or duplicate it.
Inspect git status, the remote branch and any open PR. An in-progress branch may keep its recorded base. Start a new batch only after the preceding PR is merged; fetch the newest main that contains that package's base. Reuse the branch safely (fast-forward when possible); preserve unmerged work and never force-push or use a destructive reset.

## Assigned/current next batch, `body`: `same-joints` and `camel-foot`
Every scene must pass Dot; continue only after Dot's go.

### [`same-joints`](https://github.com/Omargamal7/nile-city/blob/main/handoff/scene-contracts/scenes.md#same-joints)

Bodies or limbs side by side, each with bones, joints and muscles that can light up. 5 states, 4 movements, 5 different settings in the lessons.

**Lessons:** sc14. With this batch `sc14` comes into the game, so play it for real.

**Must be right:**
- Same parts, other shapes and lengths.
- short-leg and long-leg have the same shape. Only the length differs.

### [`camel-foot`](https://github.com/Omargamal7/nile-city/blob/main/handoff/scene-contracts/scenes.md#camel-foot)

A camel on soft desert sand, with a close view of one foot and of the hump. 2 states, 1 movement, 1 setting in the lessons.

**Lessons:** sc14. With this batch `sc14` comes into the game, so play it for real.

**Must be right:**
- The hump holds fat, not water (M18-19).

## Assigned/current next batch, `life`: `family`, `three-pillars` and `birth-or-egg`
Every scene must pass Dot and Helium; continue only after Dot's go.

### [`family`](https://github.com/Omargamal7/nile-city/blob/main/handoff/scene-contracts/scenes.md#family)

A drawn family: mother, father, one child, or two pairs. 5 states, 4 movements, 4 different settings in the lessons.

**Lessons:** sc62. With this batch `sc62` comes into the game, so play it for real.

**Must be right:**
- Drawn family only, never real people.
- Every child has features from both parents, never a copy of one. A question may name only the features that it needs.

### [`three-pillars`](https://github.com/Omargamal7/nile-city/blob/main/handoff/scene-contracts/scenes.md#three-pillars)

A building on three pillars: food, sleep, exercise. A player lives in it. 5 states, 5 movements, 4 different settings in the lessons.

**Lessons:** sc63. With this batch `sc63` comes into the game, so play it for real.

**Must be right:**
- `covered` must not show which pillar is missing.

### [`birth-or-egg`](https://github.com/Omargamal7/nile-city/blob/main/handoff/scene-contracts/scenes.md#birth-or-egg)

Animals on cards, and two groups: gives birth, lays eggs. 4 states, 3 movements, 7 different settings in the lessons.

**Lessons:** sc71, sc72, sc73. They still wait for other scenes, so play yours with a small lesson of your own, and don't commit that lesson.

**Must be right:**
- Birth: cat, dog, camel. Eggs: chicken, duck, fish, frog, snake (M77-79). A dog is like a cat, a duck is like a chicken.
- `cards` must not hint at the group.

## Then
- `life`: `cat-family`, `fish-eggs` and `animal-line`.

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
- `arm-muscles`: Keep bone shafts rigid while the joint bends. The pale cartilage caps must meet and cushion; use distinct smooth and worn ends to show why the cushion matters.
- `arm-muscles`: Check the actual path and first contact frame at normal speed. For the player use variant, shoe meets ball before it travels. Use the same principle for feet and forces.
- `arm-muscles`: Show the joint group only once the child responds: on the neutral keyboard question no finger lights or mini panels appear. The elbow hinge and shoulder orbit use separate clearly different pictures.
- `arm-muscles`: At 360 and 412 CSS pixels use unclipped touch targets at least 44 px, clear joint markers, and verify neutral states and settled ends with reduced motion, replay and Slower.
- `life-line`: At normal speed, sequential fades leave a brief gap between stage labels rather than two overlapping names or silhouettes. Check frames between the beginning and end.
- `life-line`: Give stage labels room: stagger long timeline names, measure actual rendered CSS size (the corrected 20 SVG units are 12 CSS px at 360), and keep reference labels readable.
- `life-line`: Route a branch or connector around its label instead of through it. A visible growth comparison needs separate lanes even after the child or animal grows; measure gaps between silhouettes.
- `life-line`: Keep names hidden for unlabelled assessment settings, and restore the same settled picture in reduced motion and replay.

These are lessons for the next scenes. Leave `arm-muscles` and `life-line` as they are, unless the owner asks for a change. Reviews: `arm-muscles` by [Claude](https://github.com/Omargamal7/nile-city/pull/39#issuecomment-8080309064) and [Dot](https://github.com/Omargamal7/nile-city/pull/39#issuecomment-8076920806); `life-line` by [Dot](https://github.com/Omargamal7/nile-city/pull/62#issuecomment-8083920481) and [Helium](https://github.com/Omargamal7/nile-city/pull/62#issuecomment-8083996832).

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
Never your own scenes. Only take reviews that Dot assigns. You are one of the two independent reviewers of these first scenes: `microscope` (Helium). In `areas` you review every scene, also in the batches after the first one. Look at the scene itself in Chrome, at the exact commit, and post your verdict for each of the eight gates in framework.md (pass, fail or not checked, and what you saw) in its pull request. Push nothing to that branch.

Do not push to main, merge your own PR, or start unassigned work. Dot coordinates validated merges; only Dot as integration coordinator can authorize separate, validated lesson wording, narration or game changes under the 05:09 Cairo delegation. Keep animation branches scene-only. Never claim audio was verified unless it was.
