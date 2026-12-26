# Review checklist for every scene

**The registry names the independent reviewers for each package and its phase.** Dot, Gemini, Helium and GPT-6.2 are the active reviewers; merged historical Claude/Duet passes are retained. Two distinct reviewers are required for every first scene, and two for continuation batches where the registry specifies two. Each reviewer posts one form for each scene in the pull request of the package. The rules behind it: [framework.md](framework.md).

- **Nobody approves their own work.**
- **The hardest scene of a package comes first, alone.** Until both named reviewers have passed it and it is merged, no other scene of that package begins.
- Look at the scene itself, at normal speed and without sound, and at the exact commit. The owner's report and recording help, but they are not the review.
- Work apart: post your own form before you read the other one.
- **pass**, **fail** or **not checked**. “Not checked” is not a pass. A wrong fact or an answer shown too early sends the scene back, however good it looks.
- A changed commit needs a new look at what changed and at every gate it can touch.
- Judge if it teaches, not if it is your style. Say what must change and how to see it; the animator decides how. Reviewers push nothing to the branch.
- **No browser on the animator's side** (Gemini chat may have none): then the reviewers test the scene in Chrome themselves before it can pass, and make the silent recording.
- A pass is not a merge. Dot integrates authorized animation/registry batches only after all independent PASS forms, conflict-free diff and green checks; verify main and respect the owner's separate content approvals.

## Look for these
**Facts, settings and tests** (gates 1, 4, 5, 6, 7)
- [ ] The approved text (`handoff/explanations/`) and the contract (`scenes.md`) are covered: every setting, state, movement and thing he taps.
- [ ] Every number, label, count, size, order and body part is right at every moment, against the page that the contract names.
- [ ] The picture of each question shows only its state and nothing of the answer.
- [ ] All settings that the lessons use, and three really different ones: extremes, swapped conditions, “no change” where it fits.
- [ ] Chrome at 360×640, 412×915, 601×962, 962×601 and 1366×700. Touch and mouse. Reload without internet: no request, no error.
- [ ] Only allowed files changed, and the lessons you expect are in the build.

**Movement, picture and touch** (gates 2, 3, 4)
- [ ] With the sound off, a child of ten can tell what was before, what caused it and what came out.
- [ ] One thing happens at a time, the eye is led there, and it rests before the next.
- [ ] All material can be followed. Nothing pops up, jumps or vanishes. What stays behind is shown too.
- [ ] In a comparison only the tested thing differs.
- [ ] What he taps is easy to find and hit, and answers at once. His tap causes the movement.
- [ ] Light, depth and material help him understand and hide nothing. It is clear on a small phone.
- [ ] With motion switched off, the first and the last picture alone still show the idea.

## Commands
From a checkout of `main`, after `git fetch`:
```sh
python3 handoff/scene-contracts/check.py files weather origin/scenes/weather     # only allowed files?
```
From a checkout of the package's branch:
```sh
python3 handoff/scene-contracts/check.py scene water-cycle      # the contract with every setting of the lessons
python3 midterm/pilot_small.py && mkdir -p midterm/build && cp Nile-City-Two-Lessons.html midterm/build/
python3 handoff/scene-contracts/check.py built                   # what is in the build, and what the others wait for
python3 -m http.server 3000 --bind 127.0.0.1 --directory midterm/build     # in a second terminal
python3 midterm/qa/lessontest.py sc11 pictures                   # a lesson whose scenes are all there
```
**A first scene often cannot be played in its real lesson yet,** because other scenes of that lesson are missing. `arm-muscles` can (`sc11`). `water-cycle` originally waited for `egypt-map` (`sc93`; now both merged), `columns-minus` for `tenth-bars` (`ma08`). Then play it with a small lesson of your own that uses only this scene, and never commit that lesson. Play the real lesson as soon as its last scene is there.

## The form
```
Scene:                Package:              Commit:
Reviewer (not the animator):
Played in: real lesson ... / own small lesson

1 Curriculum and truth   pass / fail / not checked   what I saw:
2 Clear without sound    pass / fail / not checked   what I saw:
3 Art and touch          pass / fail / not checked   what I saw:
4 Time and states        pass / fail / not checked   what I saw:
5 Other settings         pass / fail / not checked   which ones:
6 Screens and offline    pass / fail / not checked   which ones:
7 Build and files        pass / fail / not checked   expected / built:
8 VERDICT                PASS / BACK

Must change (what, at which moment or setting, how to see it):
Could be better (does not hold it back):
Not tested on a real device:
```
Every required review must independently pass every gate. “Not checked” does not count as a PASS, and a fail from any reviewer sends the scene back.
