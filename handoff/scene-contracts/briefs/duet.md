# Brief for Duet

You draw the moving scenes of Seeds and plants (`seeds`) and People and animals (`life`) for Nile City: 14 scenes. Nile City is a learning game for a child of ten. It works offline in Chrome on phones, tablets and laptops. Make the scenes beautiful, and make each idea clear by movement alone. Style and technique are yours. Work in your cloud workspace, not on the owner's laptop.

| | |
|---|---|
| Repository | https://github.com/Omargamal7/nile-city |
| Start every branch from | `92aafb6ce6b3f9738e97ba48848eed2f75b04fab` |
| Branch for `seeds` | `scenes/seeds` |
| Branch for `life` | `scenes/life` |
| **Passed by both reviewers, waits for the merge** | **`seed-cups`** |
| Reviewed by | Claude and Dot. Both must pass it |

## Now: `seed-cups`

One or two cups with seeds on cotton, seen from the side so that water, seeds and air can be seen. Letters A and B on the cups.

**Why this one first:** Three lessons and nine states. Two cups must differ in one thing only, and days must pass visibly.

**Lessons that use it:** sc32, sc33, sc34. `sc33` needs no other new scene, so you can play it for real.

**Must be right:**
- Sprouting needs water, air and the right warmth. Light is not needed.
- For fridge and box: both dark is fair, the box has a gap.
- The scene works out from the settings which rows differ and which seeds sprout. It says no “fair” or “not fair” in words.

Open a pull request from `scenes/seeds` into `main` with a short plan, a silent recording at normal speed and what you tested in Chrome. Then stop until Claude and Dot have both passed it.

## Read first
- [scenes.md](https://github.com/Omargamal7/nile-city/blob/92aafb6ce6b3f9738e97ba48848eed2f75b04fab/handoff/scene-contracts/scenes.md): the contract of each scene: settings, states, movements, what the child taps, facts, mistakes to avoid
- [lessons.md](https://github.com/Omargamal7/nile-city/blob/92aafb6ce6b3f9738e97ba48848eed2f75b04fab/handoff/scene-contracts/lessons.md): how the lessons use each scene, step by step. Only to read
- [scenes/README.md](https://github.com/Omargamal7/nile-city/blob/92aafb6ce6b3f9738e97ba48848eed2f75b04fab/midterm/scenes/README.md): how a scene file works. [columns.js](https://github.com/Omargamal7/nile-city/blob/92aafb6ce6b3f9738e97ba48848eed2f75b04fab/midterm/scenes/columns.js) and [beakers.js](https://github.com/Omargamal7/nile-city/blob/92aafb6ce6b3f9738e97ba48848eed2f75b04fab/midterm/scenes/beakers.js) are examples
- [framework.md](https://github.com/Omargamal7/nile-city/blob/92aafb6ce6b3f9738e97ba48848eed2f75b04fab/handoff/scene-contracts/framework.md): quality, the acceptance checklist and the commands

The same files are in your branch. Where they speak of owners, reviewers or a start that waits, this brief is newer and right.

## Your files, and no others
Each scene has one `.js` file and, if you need it, one `.css` file.

`scenes/seeds`, 7 scenes:
```
midterm/scenes/seed-cups.js   midterm/scenes/seed-cups.css
midterm/scenes/bean.js   midterm/scenes/bean.css
midterm/scenes/unfair-race.js   midterm/scenes/unfair-race.css
midterm/scenes/seed-switches.js   midterm/scenes/seed-switches.css
midterm/scenes/tomb-seeds.js   midterm/scenes/tomb-seeds.css
midterm/scenes/two-plants.js   midterm/scenes/two-plants.css
midterm/scenes/field.js   midterm/scenes/field.css
```

`scenes/life`, 7 scenes:
```
midterm/scenes/life-line.js   midterm/scenes/life-line.css
midterm/scenes/family.js   midterm/scenes/family.css
midterm/scenes/three-pillars.js   midterm/scenes/three-pillars.css
midterm/scenes/cat-family.js   midterm/scenes/cat-family.css
midterm/scenes/birth-or-egg.js   midterm/scenes/birth-or-egg.css
midterm/scenes/fish-eggs.js   midterm/scenes/fish-eggs.css
midterm/scenes/animal-line.js   midterm/scenes/animal-line.css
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
1. The rest of `seeds`, in batches of two to four, with the same evidence: `two-plants` (2 lessons), `bean`, `unfair-race`, `seed-switches`, `tomb-seeds`, `field`. Claude and Dot must pass each scene.
2. `life` on its own branch, with its own first scene alone: **`life-line`**. One and the same person must be recognised at five ages while he slides along the line. Lessons: sc61. `sc61` needs no other new scene, so you can play it for real. Claude and Dot must both pass it. Then: `birth-or-egg` (3 lessons), `family`, `three-pillars`, `cat-family`, `fish-eggs`, `animal-line`. Claude and Dot must pass each scene.

## You also review
Never your own scenes. You are the second reviewer, beside Claude, of these first scenes: `microscope` (Helium), `estimate` (Dot). In `numbers`, `lines` and `areas` you review every scene, also in the batches after the first one. Look at the scene itself in Chrome, at the exact commit, and post your verdict for each of the eight gates in framework.md (pass, fail or not checked, and what you saw) in its pull request. Push nothing to that branch.

Don't merge, and don't push to `main`. The owner of the project approves every merge.
