# Brief for Gemini chat

You draw the moving scenes of Stories, bars and measures (`stories`) for Nile City: 12 scenes. Nile City is a learning game for a child of ten. It works offline in Chrome on phones, tablets and laptops. Make the scenes beautiful, and make each idea clear by movement alone. Style and technique are yours. Work in your cloud workspace, not on the owner's laptop.

| | |
|---|---|
| Repository | https://github.com/Omargamal7/nile-city |
| Start every branch from | `92aafb6ce6b3f9738e97ba48848eed2f75b04fab` |
| Branch for `stories` | `scenes/stories` |
| **Passed by both reviewers, waits for the merge** | **`bars`** |
| Reviewed by | Claude and Dot. Both must pass it |

## Now: `bars`

Bar models: one or two long bars, to scale, with small pictures of the story.

**Why this one first:** Six lessons and nine settings. Every bar must be to scale with any numbers.

**Lessons that use it:** ma09, ma10, ma11, ma12, ma23, ma29. `ma09` needs no other new scene, so you can play it for real.

**Must be right:**
- To scale. In compare the settings of MA09 give the piece that is cut off (11.7), those of MA10, MA12 and MA29 give both lengths. The result says which: it is always the part that is lit.
- Numbers are texts, such as "0.875" or "2,207", so nothing is lost by rounding.

Open a pull request from `scenes/stories` into `main` with a short plan, a silent recording at normal speed and what you tested in Chrome. Then stop until Claude and Dot have both passed it.

**If you cannot run a real browser,** say so plainly and leave out the recording and the test results. Never describe a test that did not run. Claude and Dot then test it in Chrome before it can pass. **If you cannot push to GitHub,** give the complete `.js` and `.css` files in the chat. Claude puts them on your branch unchanged.

## Read first
- [scenes.md](https://github.com/Omargamal7/nile-city/blob/92aafb6ce6b3f9738e97ba48848eed2f75b04fab/handoff/scene-contracts/scenes.md): the contract of each scene: settings, states, movements, what the child taps, facts, mistakes to avoid
- [lessons.md](https://github.com/Omargamal7/nile-city/blob/92aafb6ce6b3f9738e97ba48848eed2f75b04fab/handoff/scene-contracts/lessons.md): how the lessons use each scene, step by step. Only to read
- [scenes/README.md](https://github.com/Omargamal7/nile-city/blob/92aafb6ce6b3f9738e97ba48848eed2f75b04fab/midterm/scenes/README.md): how a scene file works. [columns.js](https://github.com/Omargamal7/nile-city/blob/92aafb6ce6b3f9738e97ba48848eed2f75b04fab/midterm/scenes/columns.js) and [beakers.js](https://github.com/Omargamal7/nile-city/blob/92aafb6ce6b3f9738e97ba48848eed2f75b04fab/midterm/scenes/beakers.js) are examples
- [framework.md](https://github.com/Omargamal7/nile-city/blob/92aafb6ce6b3f9738e97ba48848eed2f75b04fab/handoff/scene-contracts/framework.md): quality, the acceptance checklist and the commands

The same files are in your branch. Where they speak of owners, reviewers or a start that waits, this brief is newer and right.

## Your files, and no others
Each scene has one `.js` file and, if you need it, one `.css` file.

`scenes/stories`, 12 scenes:
```
midterm/scenes/bars.js   midterm/scenes/bars.css
midterm/scenes/balance.js   midterm/scenes/balance.css
midterm/scenes/label-scale.js   midterm/scenes/label-scale.css
midterm/scenes/story-groups.js   midterm/scenes/story-groups.css
midterm/scenes/trays.js   midterm/scenes/trays.css
midterm/scenes/equal-piles.js   midterm/scenes/equal-piles.css
midterm/scenes/crates.js   midterm/scenes/crates.css
midterm/scenes/two-rulers.js   midterm/scenes/two-rulers.css
midterm/scenes/unit-ladder.js   midterm/scenes/unit-ladder.css
midterm/scenes/cut-pieces.js   midterm/scenes/cut-pieces.css
midterm/scenes/fit-bar.js   midterm/scenes/fit-bar.css
midterm/scenes/wire-share.js   midterm/scenes/wire-share.css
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
The rest of `stories`, in batches of two to four, with the same evidence: `label-scale` (3 lessons), `trays` (2 lessons), `equal-piles` (2 lessons), `crates` (2 lessons), `balance`, `story-groups`, `two-rulers`, `unit-ladder`, `cut-pieces`, `fit-bar`, `wire-share`. Claude must pass each scene.

Don't merge, and don't push to `main`. The owner of the project approves every merge.
