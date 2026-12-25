# Brief for Antigravity (Helium)

You draw the moving scenes of Weather, water and winter (`weather`) and Flowers and the microscope (`flowers`) for Nile City: 17 scenes. Nile City is a learning game for a child of ten. It works offline in Chrome on phones, tablets and laptops. Make the scenes beautiful, and make each idea clear by movement alone. Style and technique are yours. Work in your cloud workspace, not on the owner's laptop.

| | |
|---|---|
| Repository | https://github.com/Omargamal7/nile-city |
| Start every branch from | `92aafb6ce6b3f9738e97ba48848eed2f75b04fab` |
| Branch for `weather` | `scenes/weather` |
| Branch for `flowers` | `scenes/flowers` |
| **Passed by both reviewers, waits for the merge** | **`water-cycle`** |
| Reviewed by | Claude and Duet. Both must pass it |

## Now: `water-cycle`

One landscape: sea on one side, sky, mountains and land, a river back to the sea. One drop with a face or a glow can be followed.

**Why this one first:** Ten states in one landscape. One drop is followed all the way and never gets lost.

**Lessons that use it:** sc93. Each of them still waits for another scene, so play yours with a small lesson of your own, and don't commit that lesson.

**Must be right:**
- Nothing stops suddenly: with less sun it gets slower.
- The same water goes round. No new water appears.

Open a pull request from `scenes/weather` into `main` with a short plan, a silent recording at normal speed and what you tested in Chrome. Then stop until Claude and Duet have both passed it.

## Read first
- [scenes.md](https://github.com/Omargamal7/nile-city/blob/92aafb6ce6b3f9738e97ba48848eed2f75b04fab/handoff/scene-contracts/scenes.md): the contract of each scene: settings, states, movements, what the child taps, facts, mistakes to avoid
- [lessons.md](https://github.com/Omargamal7/nile-city/blob/92aafb6ce6b3f9738e97ba48848eed2f75b04fab/handoff/scene-contracts/lessons.md): how the lessons use each scene, step by step. Only to read
- [scenes/README.md](https://github.com/Omargamal7/nile-city/blob/92aafb6ce6b3f9738e97ba48848eed2f75b04fab/midterm/scenes/README.md): how a scene file works. [columns.js](https://github.com/Omargamal7/nile-city/blob/92aafb6ce6b3f9738e97ba48848eed2f75b04fab/midterm/scenes/columns.js) and [beakers.js](https://github.com/Omargamal7/nile-city/blob/92aafb6ce6b3f9738e97ba48848eed2f75b04fab/midterm/scenes/beakers.js) are examples
- [framework.md](https://github.com/Omargamal7/nile-city/blob/92aafb6ce6b3f9738e97ba48848eed2f75b04fab/handoff/scene-contracts/framework.md): quality, the acceptance checklist and the commands

The same files are in your branch. Where they speak of owners, reviewers or a start that waits, this brief is newer and right.

## Your files, and no others
Each scene has one `.js` file and, if you need it, one `.css` file.

`scenes/weather`, 10 scenes:
```
midterm/scenes/water-cycle.js   midterm/scenes/water-cycle.css
midterm/scenes/lizard-year.js   midterm/scenes/lizard-year.css
midterm/scenes/stay-or-go.js   midterm/scenes/stay-or-go.css
midterm/scenes/fox-ears.js   midterm/scenes/fox-ears.css
midterm/scenes/egypt-map.js   midterm/scenes/egypt-map.css
midterm/scenes/sky-eight.js   midterm/scenes/sky-eight.css
midterm/scenes/cloud-watch.js   midterm/scenes/cloud-watch.css
midterm/scenes/satellite.js   midterm/scenes/satellite.css
midterm/scenes/cold-glass.js   midterm/scenes/cold-glass.css
midterm/scenes/desert-night.js   midterm/scenes/desert-night.css
```

`scenes/flowers`, 7 scenes:
```
midterm/scenes/microscope.js   midterm/scenes/microscope.css
midterm/scenes/plant-year.js   midterm/scenes/plant-year.css
midterm/scenes/luffa-flower.js   midterm/scenes/luffa-flower.css
midterm/scenes/luffa-bags.js   midterm/scenes/luffa-bags.css
midterm/scenes/bee-visit.js   midterm/scenes/bee-visit.css
midterm/scenes/slide-prep.js   midterm/scenes/slide-prep.css
midterm/scenes/microscope-view.js   midterm/scenes/microscope-view.css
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
1. The rest of `weather`, in batches of two to four, with the same evidence: `egypt-map` (3 lessons), `lizard-year`, `stay-or-go`, `fox-ears`, `sky-eight`, `cloud-watch`, `satellite`, `cold-glass`, `desert-night`. Claude must pass each scene.
2. `flowers` on its own branch, with its own first scene alone: **`microscope`**. The safe way to focus: the glass goes near from the side, then only away. Eight states, and two views that must agree. Lessons: sc52a. Each of them still waits for another scene, so play yours with a small lesson of your own, and don't commit that lesson. Claude and Duet must both pass it. Then: `plant-year` (2 lessons), `luffa-flower`, `luffa-bags`, `bee-visit`, `slide-prep`, `microscope-view`.

Don't merge, and don't push to `main`. The owner of the project approves every merge.
