# Go on: Gemini chat

`bars` and `water-cycle` have passed both reviews and are in `main`. The outstanding scenes of Stories, bars and measures (`stories`) and Weather, water and winter (`weather`): 14 scenes, in small batches when assigned. Style and technique stay yours. Work in your cloud workspace, not on the owner's laptop. This text replaces your first brief.

| Package | Branch | Minimum main base | Current/next batch | Reviewers |
|---|---|---|---|---|
| stories | `scenes/stories` | `96e17c282621eb9a0fc57624dfde9c07b97b8f70` | `trays`, `fit-bar` and `crates` | Dot |
| weather | `scenes/weather` | `d89036b0fa68c4b241196e3a4686195ff011e10f` | `lizard-year`, `stay-or-go` and `fox-ears` | Dot |

Only start the package and batch that Dot explicitly assigns. Keep each package on its own branch and in its own conversation or workspace. Existing work continues; do not restart or duplicate it.
Inspect git status, the remote branch and any open PR. An in-progress branch may keep its recorded base. Start a new batch only after the preceding PR is merged; fetch the newest main that contains that package's base. Reuse the branch safely (fast-forward when possible); preserve unmerged work and never force-push or use a destructive reset.

## Assigned/current next batch, `stories`: `trays`, `fit-bar` and `crates`
Every scene must pass Dot; continue only after Dot's go.

### [`trays`](https://github.com/Omargamal7/nile-city/blob/main/handoff/scene-contracts/scenes.md#trays)

Things that are put on trays, into buses, or shared among children. 5 states, 5 movements, 5 different settings in the lessons.

**Lessons:** ma23, ma32. With this batch `ma32` comes into the game, so play it for real.

**Must be right:**
- It must also work with n 0: an empty table and the children, and at the end everybody has zero.
- Sweets are not cut here (MA23).
- `table` must not show how many trays are needed.

### [`fit-bar`](https://github.com/Omargamal7/nile-city/blob/main/handoff/scene-contracts/scenes.md#fit-bar)

A long bar that is filled with equal pieces. 2 states, 1 movement, 3 different settings in the lessons.

**Lessons:** ma32. With this batch `ma32` comes into the game, so play it for real.

**Must be right:**
- To scale inside each bar.
- Numbers are texts, such as "0.875" or "2,207", so nothing is lost by rounding.

### [`crates`](https://github.com/Omargamal7/nile-city/blob/main/handoff/scene-contracts/scenes.md#crates)

Loose balls in front of two goals and boxes with balls, and the maths line above. 3 states, 2 movements, 2 different settings in the lessons.

**Lessons:** ma33, ma34. With this batch `ma33` comes into the game, so play it for real.

**Must be right:**
- 2 + 3 × 4 is two and three packs of four: 14. (2 + 3) × 4 is four bags with five: 20.

## Assigned/current next batch, `weather`: `lizard-year`, `stay-or-go` and `fox-ears`
Every scene must pass Dot; continue only after Dot's go.

### [`lizard-year`](https://github.com/Omargamal7/nile-city/blob/main/handoff/scene-contracts/scenes.md#lizard-year)

Sunny ground with rocks, and a cut through the soil below. 5 states, 4 movements, 2 different settings in the lessons.

**Lessons:** sc22. With this batch `sc22` comes into the game, so play it for real.

**Must be right:**
- `empty` must not show where the animal is.

### [`stay-or-go`](https://github.com/Omargamal7/nile-city/blob/main/handoff/scene-contracts/scenes.md#stay-or-go)

Two pictures side by side in winter: an animal in its hole, and birds. 2 states, 1 movement, 2 different settings in the lessons.

**Lessons:** sc22. With this batch `sc22` comes into the game, so play it for real.

### [`fox-ears`](https://github.com/Omargamal7/nile-city/blob/main/handoff/scene-contracts/scenes.md#fox-ears)

A fennec fox in the hot desert. 2 states, 1 movement, 1 setting in the lessons.

**Lessons:** sc22. With this batch `sc22` comes into the game, so play it for real.

## Then
- `stories`: `two-rulers`, `unit-ladder` and `balance`; then `story-groups`, `cut-pieces` and `wire-share`.
- `weather`: `cold-glass` and `desert-night`.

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
- `water-cycle`: Move only what the step is about. In `norain` the cloud also drifts away, which looks like a second cause.
- `water-cycle`: Rest a moment on each day of a calendar, so that he can see the change step by step.
- `water-cycle`: Pale vapor signs are easy to miss on a phone. Check every faint thing at 360 pixels.
- `water-cycle`: Invisible inactive tap overlays must be opacity zero and pointer disabled, especially assessment pictures. After a real tap, the scene-local overlay must disappear.
- `water-cycle`: A moving car is not a fixed landmark. In every camera strip, including next, move the car and cloud by exactly the same horizontal displacement; never silently replace car or none with a tower.
- `water-cycle`: Derive the same cloud longitude from the main projection for each map panel. Here starts over the pitch, east starts east, west starts west; show further east movement and dashed probable forecast, and never invent clouds for none.
- `water-cycle`: Keep route-dependent settled weather truthful: after closer the clouds reach the pitch and rain, while ordinary time for here/east clears and none stays sunny. Test normal and reduced motion paths.
- `water-cycle`: Use actual moving rain streaks and splashing ripples; make the time and direction labels high contrast, and measure them in CSS pixels at phone size.

These are lessons for the next scenes. Leave `bars` and `water-cycle` as they are, unless the owner asks for a change. Reviews: `bars` by [Claude](https://github.com/Omargamal7/nile-city/pull/33#issuecomment-8073712443) and [Dot](https://github.com/Omargamal7/nile-city/pull/33#issuecomment-8073283320); `water-cycle` by [Claude](https://github.com/Omargamal7/nile-city/pull/34#issuecomment-8073712624) and [Duet](https://github.com/Omargamal7/nile-city/pull/34#issuecomment-8076056905).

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
