# Go on: Antigravity (Helium)

`seed-cups` and `microscope` have passed both reviews and are in `main`. The outstanding scenes of Seeds and plants (`seeds`) and Flowers and the microscope (`flowers`): 4 scenes, in small batches when assigned. Style and technique stay yours. Work in your cloud workspace, not on the owner's laptop. This text replaces your first brief.

| Package | Branch | Minimum main base | Current/next batch | Reviewers |
|---|---|---|---|---|
| seeds | `scenes/seeds` | `3980db11892097cd6d79f1991976cfe1428d4567` | `seed-switches` and `tomb-seeds` | Dot and Gemini |
| flowers | `scenes/flowers` | `8ea9d896cb1b34c7f6bfa6c14d8ac5f662141202` | `bee-visit` and `luffa-bags` | Dot |

Only start the package and batch that Dot explicitly assigns. Keep each package on its own branch and in its own conversation or workspace. Existing work continues; do not restart or duplicate it.
Inspect git status, the remote branch and any open PR. An in-progress branch may keep its recorded base. Start a new batch only after the preceding PR is merged; fetch the newest main that contains that package's base. Reuse the branch safely (fast-forward when possible); preserve unmerged work and never force-push or use a destructive reset.

## Assigned/current next batch, `seeds`: `seed-switches` and `tomb-seeds`
Every scene must pass Dot and Gemini; continue only after Dot's go.

### [`seed-switches`](https://github.com/Omargamal7/nile-city/blob/main/handoff/scene-contracts/scenes.md#seed-switches)

One seed and four switches: water, air, warmth, sunlight. 5 states, 4 movements, 4 different settings in the lessons.

**Lessons:** sc35. With this batch `sc35` comes into the game, so play it for real.

**Must be right:**
- Sunlight and fertilizer are for later growth, never for the start.
- `ready` in a question must not show whether it will sprout.

### [`tomb-seeds`](https://github.com/Omargamal7/nile-city/blob/main/handoff/scene-contracts/scenes.md#tomb-seeds)

Wheat seeds in a jar in a dry Egyptian tomb. 2 states, 1 movement, 1 setting in the lessons.

**Lessons:** sc35. With this batch `sc35` comes into the game, so play it for real.

**Must be right:**
- Never show that these seeds sprout. The book does not say it (M50).

## Assigned/current next batch, `flowers`: `bee-visit` and `luffa-bags`
Every scene must pass Dot; continue only after Dot's go.

### [`bee-visit`](https://github.com/Omargamal7/nile-city/blob/main/handoff/scene-contracts/scenes.md#bee-visit)

A luffa garden with a male and several female flowers. 3 states, 2 movements, 3 different settings in the lessons.

**Lessons:** sc53. With this batch `sc53` comes into the game, so play it for real.

### [`luffa-bags`](https://github.com/Omargamal7/nile-city/blob/main/handoff/scene-contracts/scenes.md#luffa-bags)

Two female luffa flowers on one plant, with paper bags. Flower 1 gets pollen, flower 2 does not. 5 states, 4 movements, 1 setting in the lessons.

**Lessons:** sc53. With this batch `sc53` comes into the game, so play it for real.

**Must be right:**
- Only the pollen is different. This is shown for the luffa only.
- Seeds are made inside the fruit. Pollen is not a seed.

## Then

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
- `seed-cups`: What he compares stays free in every setting. A box covered the lower corner of the list in just one of them, so look at all of them.
- `seed-cups`: Draw what he compares large. At 360 pixels the first signs were about 10 wide; now they are about 17. What is equal is quiet, but still readable.
- `seed-cups`: In a fair test everything is equal except one thing. Water means present or absent there, not how deep it stands.
- `seed-cups`: The textbook growth comparison takes a week, not twenty-one days. Keep day-one water and fertilizer pours synchronized before the calendar advances; never show a can watering the no-water condition.
- `seed-cups`: For a fair experiment only the intended variable differs. A dark-grown plant may be taller but pale and weak; moving it into light does not instantly make it green. Fade removed or exchanged props early in the actual motion and keep them gone through the end.
- `seed-cups`: Nile field channels must connect to the river, and floodwater visibly carries silt. When river is false, do not depict an invented flood; preserve the setting and the source distinction.
- `microscope`: Show the identical specimen at true magnification. The diameter changes by the actual optical ratio (100× to 400× is four times), and outside companions are cropped, never replaced or invented.
- `microscope`: Use low power first: side-eye while moving the lens toward the slide, then top-eye while withdrawing and focusing. Unsafe approach and crack are clearly a separate wrong path; reflector gives light without direct sun.
- `microscope`: Use the correct low-power touch target only during that instruction; high power does not advance. Keep neutral bench states free from revealing colours and products.
- `microscope`: Measure actual CSS phone labels: the corrected parts list is 12.47px at 360. Give all labels, especially the lens badges and product, at least that readable size and enough contrast.
- `microscope`: The wet mount must visibly contain every specimen grain in the water, with enough space under the cover glass. During lowering, keep the glass clear of the slide and specimen. Leaders touch the actual material, and are hidden while the moving glass would invalidate them.
- `microscope`: A microscope image moves opposite to the physical slide and retains inversion. Moving one axis must have zero perpendicular drift; opposing arrow tips must match the actual image motion.
- `microscope`: Use the true visible contour of the specimen when checking circular aperture containment. Keep every displayed extreme within the rim, not just centre or terminal poses. Preserve the neutral question state without push or flip guidance.
- `microscope`: Temporary handoff for plant-year and luffa-flower only: Helium retains package ownership but is unavailable during the Antigravity quota pause. Dot cloud worker is the actual animator for this named batch under Omar’s coordination authorization; do not attribute the work to Helium. Dot’s author worker must not sign its own review. Obtain separate independent GPT-6.2/Gemini review and non-author integration QA under the existing review gate; retain truthful actual attribution and all previous review records. Do not start the same batch in Helium.
- `microscope`: Plant-year #104 actual author was the temporary Dot worker (not Helium). Independent non-author Dot-worker QA and separate Gemini Neon reviewed the exact corrected head 388a0b54; both independently passed plant-year and luffa-flower. Their exact links are retained below, with Dot denoting the independent QA worker required by the nominal Helium package gate, never the author.
- `microscope`: During plant growth and fruit development, use a canonical pivot for every moving component. The soil-line root stays fixed, leaves stay attached, fruit stays anchored on its branch, and shoots physically emerge from their seeds instead of moving into place. Check visible anchor coordinates at normal-speed intermediate frames as well as settled states.
- `microscope`: Male and female flower parts are scientific objects, not answer cues: preserve identical neutral closed foliage, anatomical distinction only on the reveal, and pollen grains fall only from a male flower. Swapped, single and absent flower settings must remain truthful.
- `microscope`: Temporary final Flowers handoff for bee-visit and luffa-bags only: Helium retains package ownership but is unavailable during the Antigravity quota pause (scheduled reset 09:35:48 Cairo). Dot cloud worker begood_ci is the actual animator of this named batch under Omar’s coordination authorization. Do not attribute it to Helium or draw a duplicate in Helium. This author must not approve its own work. Require separate independent non-Dot model review (Gemini or GPT-6.2) and distinct non-author integration QA under the existing reviewer gate before integration. Preserve truthful attribution and every earlier review record.

These are lessons for the next scenes. Leave `seed-cups` and `microscope` as they are, unless the owner asks for a change. Reviews: `seed-cups` by [Claude](https://github.com/Omargamal7/nile-city/pull/37#issuecomment-8076215250) and [Dot](https://github.com/Omargamal7/nile-city/pull/37#issuecomment-8076744620); `microscope` by [Dot](https://github.com/Omargamal7/nile-city/pull/70#issuecomment-6512360614) and [GPT-6.2](https://github.com/Omargamal7/nile-city/pull/70#issuecomment-8084735970).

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
Never your own scenes. Only take reviews that Dot assigns. In `life`, `numbers` and `lines` you review every scene, also in the batches after the first one. Look at the scene itself in Chrome, at the exact commit, and post your verdict for each of the eight gates in framework.md (pass, fail or not checked, and what you saw) in its pull request. Push nothing to that branch.

Do not push to main, merge your own PR, or start unassigned work. Dot coordinates validated merges; only Dot as integration coordinator can authorize separate, validated lesson wording, narration or game changes under the 05:09 Cairo delegation. Keep animation branches scene-only. Never claim audio was verified unless it was.
