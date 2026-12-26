# Brief for GPT-6.2

You draw the moving scenes of Bones and muscles (`body`) for Nile City: 7 scenes. Nile City is a learning game for a child of ten. It works offline in Chrome on phones, tablets and laptops. Make the scenes beautiful, and make each idea clear by movement alone. Style and technique are yours. Work in your cloud workspace, not on the owner's laptop.

| | |
|---|---|
| Repository | https://github.com/Omargamal7/nile-city |
| Start every branch from | `92aafb6ce6b3f9738e97ba48848eed2f75b04fab` |
| Branch for `body` | `scenes/body` |
| **Passed by both reviewers, waits for the merge** | **`arm-muscles`** |
| Reviewed by | Claude and Dot. Both must pass it |

## Now: `arm-muscles`

A bare arm from the side with bones, elbow and two muscles: the inner one (front of the upper arm) and the outer one (back).

**Why this one first:** Two muscles must change places at the same moment, and nothing may look as if a muscle pushes. The arm rig sets the style of the other bodies.

**Lessons that use it:** sc11. `sc11` needs no other new scene, so you can play it for real.

**Must be right:**
- A muscle only pulls. Nothing may look as if a muscle pushes a bone.

Open a pull request from `scenes/body` into `main` with a short plan, a silent recording at normal speed and what you tested in Chrome. Then stop until Claude and Dot have both passed it.

## Read first
- [scenes.md](https://github.com/Omargamal7/nile-city/blob/92aafb6ce6b3f9738e97ba48848eed2f75b04fab/handoff/scene-contracts/scenes.md): the contract of each scene: settings, states, movements, what the child taps, facts, mistakes to avoid
- [lessons.md](https://github.com/Omargamal7/nile-city/blob/92aafb6ce6b3f9738e97ba48848eed2f75b04fab/handoff/scene-contracts/lessons.md): how the lessons use each scene, step by step. Only to read
- [scenes/README.md](https://github.com/Omargamal7/nile-city/blob/92aafb6ce6b3f9738e97ba48848eed2f75b04fab/midterm/scenes/README.md): how a scene file works. [columns.js](https://github.com/Omargamal7/nile-city/blob/92aafb6ce6b3f9738e97ba48848eed2f75b04fab/midterm/scenes/columns.js) and [beakers.js](https://github.com/Omargamal7/nile-city/blob/92aafb6ce6b3f9738e97ba48848eed2f75b04fab/midterm/scenes/beakers.js) are examples
- [framework.md](https://github.com/Omargamal7/nile-city/blob/92aafb6ce6b3f9738e97ba48848eed2f75b04fab/handoff/scene-contracts/framework.md): quality, the acceptance checklist and the commands

The same files are in your branch. Where they speak of owners, reviewers or a start that waits, this brief is newer and right.

## Your files, and no others
Each scene has one `.js` file and, if you need it, one `.css` file.

`scenes/body`, 7 scenes:
```
midterm/scenes/arm-muscles.js   midterm/scenes/arm-muscles.css
midterm/scenes/joint-closeup.js   midterm/scenes/joint-closeup.css
midterm/scenes/body-joints.js   midterm/scenes/body-joints.css
midterm/scenes/skeleton.js   midterm/scenes/skeleton.css
midterm/scenes/backbone.js   midterm/scenes/backbone.css
midterm/scenes/same-joints.js   midterm/scenes/same-joints.css
midterm/scenes/camel-foot.js   midterm/scenes/camel-foot.css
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
The rest of `body`, in batches of two to four, with the same evidence: `skeleton` (2 lessons), `joint-closeup`, `body-joints`, `backbone`, `same-joints`, `camel-foot`. Claude must pass each scene.

Don't merge, and don't push to `main`. The owner of the project approves every merge.
