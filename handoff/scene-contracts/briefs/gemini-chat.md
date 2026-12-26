# Go on: Gemini chat

`bars` has passed both reviews and is in `main`. The outstanding scenes of Stories, bars and measures (`stories`): 3 scenes, in small batches when assigned. Style and technique stay yours. Work in your cloud workspace, not on the owner's laptop. This text replaces your first brief.

| Package | Branch | Minimum main base | Current/next batch | Reviewers |
|---|---|---|---|---|
| stories | `scenes/stories` | `52cfe128cc01cabb7670dbc703d8b9d619774bd1` | `story-groups`, `cut-pieces` and `wire-share` | Dot |

Only start the package and batch that Dot explicitly assigns. Keep each package on its own branch and in its own conversation or workspace. Existing work continues; do not restart or duplicate it.
Inspect git status, the remote branch and any open PR. An in-progress branch may keep its recorded base. Start a new batch only after the preceding PR is merged; fetch the newest main that contains that package's base. Reuse the branch safely (fast-forward when possible); preserve unmerged work and never force-push or use a destructive reset.

## Assigned/current next batch, `stories`: `story-groups`, `cut-pieces` and `wire-share`
Every scene must pass Dot; continue only after Dot's go.

### [`story-groups`](https://github.com/Omargamal7/nile-city/blob/main/handoff/scene-contracts/scenes.md#story-groups)

Two or three piles of things. Each thing gets the same amount. 4 states, 4 movements, 6 different settings in the lessons.

**Lessons:** ma19. With this batch `ma19` comes into the game, so play it for real.

**Must be right:**
- Nuts: three kinds of nuts of the same weight are the piles, 18 recipes are the amount.
- Numbers are texts, such as "0.875" or "2,207", so nothing is lost by rounding.

### [`cut-pieces`](https://github.com/Omargamal7/nile-city/blob/main/handoff/scene-contracts/scenes.md#cut-pieces)

Bars of chocolate that are cut into equal pieces. 2 states, 1 movement, 2 different settings in the lessons.

**Lessons:** ma30. With this batch `ma30` comes into the game, so play it for real.

### [`wire-share`](https://github.com/Omargamal7/nile-city/blob/main/handoff/scene-contracts/scenes.md#wire-share)

A long wire that is shared into equal parts. 4 states, 3 movements, 2 different settings in the lessons.

**Lessons:** ma31. With this batch `ma31` comes into the game, so play it for real.

**Must be right:**
- Not all 40 parts must be drawn one by one, but the number must be right.
- Numbers are texts, such as "0.875" or "2,207", so nothing is lost by rounding.

## Then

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
- `bars`: Zero is a point or an empty place, never a small amount. Lengths stay true to the numbers, also the very short ones.
- `bars`: The size of a thing may not contradict its number. The two fish look almost the same size although one is far heavier.
- `bars`: Try the longest numbers. One label covered the end of a bracket, and small numbers are hard to read on a phone.
- `bars`: Never write a plus equation between unlike units. Use distinct tray and piece icons, and show the shrinking supply count accurately as each batch leaves.
- `bars`: Show sharing wave by wave from the supply into initially empty recipients, and reveal the quotient only after all pieces have visibly arrived.
- `bars`: Keep pieces and bars on one truthful linear scale, including equal pieces and a piece larger than the whole. Large quotients use explicitly labelled proportional grouping bands and the exact fractional tail, never arbitrary fake tiles.
- `bars`: For multiplication story groups show the difference between one extra amount and an extra amount in every group; all pieces stage and travel before revealing the total.
- `bars`: Keep ruler scales physically identical in both units; crown and guides coincide without changing the drawn child, and neutral questions hide the second result. Convert by exact decimal string shifts in unit ladders with sequential directional movement.
- `bars`: A zero-value unknown can already have equal known weights. Calculate signed torque from actual totals; do not mark zero as too small or invent a negative trial. Show one positive wrong trial only, correct tilt and exact zero at true level. Keep unknown labels neutral until the response.

These are lessons for the next scenes. Leave `bars` as it is, unless the owner asks for a change. Reviews: `bars` by [Claude](https://github.com/Omargamal7/nile-city/pull/33#issuecomment-8073712443) and [Dot](https://github.com/Omargamal7/nile-city/pull/33#issuecomment-8073283320).

**If you cannot run a real browser,** say so plainly and leave out the recording and the test results. Never describe a test that did not run. The designated reviewer then tests it in Chrome before it can pass. **If you cannot push to GitHub,** give the complete `.js` and `.css` files in the chat. The integration owner puts them on your branch unchanged.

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
Never your own scenes. Only take reviews that Dot assigns. In `seeds`, `numbers`, `lines` and `areas` you review every scene, also in the batches after the first one. Look at the scene itself in Chrome, at the exact commit, and post your verdict for each of the eight gates in framework.md (pass, fail or not checked, and what you saw) in its pull request. Push nothing to that branch.

Do not push to main, merge your own PR, or start unassigned work. Dot coordinates validated merges; only Dot as integration coordinator can authorize separate, validated lesson wording, narration or game changes under the 05:09 Cairo delegation. Keep animation branches scene-only. Never claim audio was verified unless it was.
