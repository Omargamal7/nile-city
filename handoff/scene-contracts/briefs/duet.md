# Go on: Duet

`seed-cups` has passed both reviews and is in `main`. Now draw the rest of Seeds and plants (`seeds`): 6 scenes, in small batches. Style and technique stay yours. Work in your cloud workspace, not on the owner's laptop. This text replaces your first brief.

| | |
|---|---|
| Repository | https://github.com/Omargamal7/nile-city |
| Start from the updated `main` | `e4ac68293201a36c5ed787e7373588770926903d` |
| Branch for `seeds` | `scenes/seeds`, begun again from that commit |
| **Draw now** | **`bean` and `unfair-race`** (`seeds`) |
| Reviewed by | Claude and Dot. Every scene must pass both |

Your old branch is merged. Begin the same name again:
```sh
git fetch origin
git checkout -B scenes/seeds e4ac68293201a36c5ed787e7373588770926903d
```

## Now, `seeds`: `bean` and `unfair-race`

### [`bean`](https://github.com/Omargamal7/nile-city/blob/e4ac68293201a36c5ed787e7373588770926903d/handoff/scene-contracts/scenes.md#bean)

A bean seed, large, and the young plant that comes out of it. 6 states, 6 movements, 3 different settings in the lessons.

**Lessons:** sc31. With this batch `sc31` comes into the game, so play it for real.

**Must be right:**
- The embryo becomes root, stem and leaves. The two halves (cotyledons) hold starch.
- The question about the worm shows split with embryo: false.

### [`unfair-race`](https://github.com/Omargamal7/nile-city/blob/e4ac68293201a36c5ed787e7373588770926903d/handoff/scene-contracts/scenes.md#unfair-race)

Two players in a running race on a pitch. 2 states, 1 movement, 1 setting in the lessons.

**Lessons:** sc32. With this batch `sc32` comes into the game, so play it for real.

## Then
- `seeds`: `two-plants` and `field`; then `seed-switches` and `tomb-seeds`.

## How a batch goes
1. Draw the scenes of the batch and test each one with every setting of its contract, and with the opposite condition where there is one.
2. Open one pull request into `main` for the batch, with a short plan, a silent recording of each scene at normal speed and what you tested in Chrome.
3. Stop there. Claude and Dot review the exact commit. A new commit needs a new look.
4. The owner of the project approves the merge. Then begin the branch again from the newest `main` and draw the next batch. No new brief is needed.

## What the first reviews showed
- **A piece that jumps back.** The engine lets go of a piece when its own movement ends, and the piece falls back to where it stood. So if a piece settles before the whole movement is over, hold its last frame until the full `ms`, or put it into its end state with a cue. Look at it at normal speed. The end picture alone hides this mistake.
- **The last moment of a movement and the end state are the same picture.** With movement switched off, he sees only the first and the last one.
- **The engine eases every list of frames once more,** over its whole time. A list with its own slow start and end runs through its middle much faster than planned: one swing of 2.6 s was over in 0.9 s. Measure what he really sees.
- **Look at the middle of a movement too.** Nothing may leave the picture on the way, with every setting.
- `seed-cups`: What he compares stays free in every setting. A box covered the lower corner of the list in just one of them, so look at all of them.
- `seed-cups`: Draw what he compares large. At 360 pixels the first signs were about 10 wide; now they are about 17. What is equal is quiet, but still readable.
- `seed-cups`: In a fair test everything is equal except one thing. Water means present or absent there, not how deep it stands.

These are lessons for the next scenes. Leave `seed-cups` as it is, unless the owner asks for a change. Reviews: `seed-cups` by [Claude](https://github.com/Omargamal7/nile-city/pull/37#issuecomment-8076215250) and [Dot](https://github.com/Omargamal7/nile-city/pull/37#issuecomment-8076744620).

## Read first
- [scenes.md](https://github.com/Omargamal7/nile-city/blob/e4ac68293201a36c5ed787e7373588770926903d/handoff/scene-contracts/scenes.md): the contract of each scene: settings, states, movements, what the child taps, facts, mistakes to avoid
- [lessons.md](https://github.com/Omargamal7/nile-city/blob/e4ac68293201a36c5ed787e7373588770926903d/handoff/scene-contracts/lessons.md): how the lessons use each scene, step by step. Only to read
- [scenes/README.md](https://github.com/Omargamal7/nile-city/blob/e4ac68293201a36c5ed787e7373588770926903d/midterm/scenes/README.md): how a scene file works
- [framework.md](https://github.com/Omargamal7/nile-city/blob/e4ac68293201a36c5ed787e7373588770926903d/handoff/scene-contracts/framework.md): quality, the acceptance checklist and the commands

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
`life`: wait until the owner sends you the start for it. It begins with its own first scene, alone (`life-line`).

## You also review
Never your own scenes. You are the second reviewer, beside Claude, of these first scenes: `microscope` (Helium), `estimate` (Dot). In `numbers`, `lines` and `areas` you review every scene, also in the batches after the first one. Look at the scene itself in Chrome, at the exact commit, and post your verdict for each of the eight gates in framework.md (pass, fail or not checked, and what you saw) in its pull request. Push nothing to that branch.

Don't merge, and don't push to `main`. The owner of the project approves every merge.
