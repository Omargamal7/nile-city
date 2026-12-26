# How many animators work at the same time

The owner's production framework of 25 December 2026, complete, with its acceptance checklist. The owner decided the same day (18:11 Cairo) that the packages made of **scenes** and [`registry.json`](registry.json) are the only allocation. The framework first grouped lessons (S-A to S-D, M-A to M-E). Those groups are replaced and must not be used: 28 scenes serve more than one lesson, and some would have had two animators.

**Nothing here starts any work.** An animator starts when Dot assigns a package or next batch under the approved roadmap (26 December, 05:07 Cairo); no duplicate assignments. The owner gave out all nine packages on 25 December (19:18 Cairo). The first scenes of numbers, areas, stories, weather, seeds and body are merged since that night, so these six packages go on in batches. [status.md](status.md) shows who has which one.

| Question | The one place that answers it |
|---|---|
| Who draws what, from which commit, who reviews it, how far is it | `registry.json` (readable: [status.md](status.md)) |
| What must a scene do | [scenes.md](scenes.md), and [lessons.md](lessons.md) for every step of every lesson |
| How is a scene file written | [`midterm/scenes/README.md`](../../midterm/scenes/README.md) |
| What may the lessons say | `handoff/explanations/`, approved. An animator changes no word of it |
| How do we work together, and when is a scene good enough | this file |

## The rules that nobody skips
`check.py` refuses a registry that breaks the first three.

1. **One owner for each package, and nobody approves their own work.** Two distinct independent reviewers must pass each first scene, and both must pass every subsequent scene in packages that have two continuation reviewers (seeds, life, numbers, areas, lines); other batches have one designated independent reviewer. The registry is authoritative. Historical first-scene reviews remain unchanged, but Claude and Duet receive no new assignments under this roadmap. The animator's own report is not a review.
2. **The hardest scene comes first, alone.** Each package names it (`first` in the registry, the reason in status.md). The owner draws that one scene and stops. Both reviewers check it ([review-checklist.md](review-checklist.md)). Only after both pass, their links stand under `reviews`, the pilot has merged, and Dot assigns the next batch does the rest begin. This holds for each package by itself: a pass for `water-cycle` opens weather, not flowers.
3. **Separate package bases:** each branch must contain the package's recorded minimum `base`. Advance the base only after a verified merged batch. Working packages may have different bases; preserve in-progress branch work.
4. **Only your own files:** `midterm/scenes/<scene>.js` and `<scene>.css` of your package. No lesson, shared kit, engine, sound, built page or registry.
5. **Animators do not merge their PRs or push to `main`.** Under the 05:07 Cairo approved roadmap, only Dot acting as integration coordinator may merge independently passed, conflict-free animation/registry batches with green checks and verified post-merge tests. For Dot-authored animations, the two other designated reviewers must pass; Dot cannot count its own review. The owner's later delegation (26 December 05:09 Cairo) authorizes Dot alone as integration coordinator to approve and integrate separately scoped, validated lesson wording, narration and game improvements without routine approval waits. Those changes require their own PR and relevant independent/repository tests; never claim unverified audio, and escalate consequential uncertainty. Animator branches remain scene-only.

## Who does what
| Role | Who | Does |
|---|---|---|
| Owner of the project | the owner | approves the roadmap and delegates routine validated integration decisions to Dot; final escalation for unclear or consequential changes |
| Integration coordinator | Dot | assigns work, keeps contracts and registry current, checks independent passes, integrates validated green animation/registry PRs and separately scoped validated content, narration and game PRs, verifies post-merge builds |
| Package owner | one tool or person for each package. It can change after a clean handover, never while two hold the same file | draws the scenes |
| Designated independent reviewers | Dot, Gemini, Helium or GPT-6.2 as named in the registry | each independently checks every gate, on the exact commit, with real browser tests |
| Second reviewer (where required) | a different named reviewer, never the animator | a look of their own at every gate, before reading the other review |

Nobody starts because a proposal names him. Styles may differ from package to package.

## Work: nine packages, 78 scenes
The table with counts, first scenes, owners and branches is in [status.md](status.md); it is made from the registry, so it is never copied here. No package waits for another one, for a new helper or for a change in the engine. **First scenes run side by side:** status.md names them. An animator's next package begins with its own first scene.

Don't judge the size of a package by the number of lessons. Bodies, the microscope and the cut rectangles are heavy; another setting of a finished scene is light. After the first scene, note what it really took, and let the integration owner move scenes that nobody has begun if a package is too big.

If a package seems to need something from another one, or a change in a shared file, write it in the pull request. Don't guess, and don't push a second helper of the same name: the build loads only `scienceKit.js`, `mathsKit.js` and the scene files.

## The way of one package
1. **Claim.** The registry names owner, branch and base. Branch: `scenes/<package>`, from that commit (`areas` keeps `scenes/areas-dot`). If the PR is still open, continue it; never reset or force-push unmerged work. After its pull request is merged, start the next assigned batch under the same package branch name from newest main containing its minimum base.
2. **Plan the first scene.** A short plan or key pictures before any code: before, his tap, what causes what, after, and the case that must not happen. Say what a child understands with the sound off. Check the facts against the page that the contract names, above all anatomy and apparatus.
3. **Build it.** Any technique: SVG, canvas, WebGL, rendered backgrounds. Everything offline, your own or allowed material, no brands, no names of children or schools.
4. **Test it yourself and record it** (below). Open the pull request with the evidence.
5. **First review, twice.** The two named independent reviewers each post their own form in the pull request. What fails goes back with the steps to see it again, and both look at the changed commit. The integration owner enters both links in the registry.
6. **The rest, in small batches** of two to four scenes: `batches` in the registry, readable in status.md. One pull request for each batch, with the same evidence and the reviewers in the registry. The next batch of a package begins only after the merge of the one before and Dot's assignment. Scenes that complete a lesson or that several lessons share come early. No stop is needed for another setting of a scene that has passed.
7. **Joining.** Dot checks the exact head's independent review evidence, allowed-file diff, conflict-free status and green checks, plays every newly complete lesson and runs the whole test. The approved roadmap authorizes Dot to merge qualifying animation/registry batches; no animator merges their own PR, and a pass alone does not merge. Verify main after each merge, then record the completed scenes as `done` and the next package base. Separate content, narration and game changes may be authorized only by Dot as coordinator under the 05:09 delegation; run relevant tests, verify the post-merge result and accurately report audio verification limitations.
8. **The 410 short texts (`new-words.md`, approved on 26 December), the sound and the doors to the games** are separate work. No animator and no scene waits for them.

## Quality: the recipe, not a look
Pull request 26 (Dot v2) is the reference for quality, not a style to copy.

**A scene begins with** its lessons, the pages, the one idea, the usual mistake, the first comparison, what he touches, the causal steps, the moment of the answer, the last comparison, the usual settings and at least three others, and the pictures for reduced motion. All of that is in its contract, except your own steps.

**Art.** Start with the object that he must understand. Give it a place that helps, such as a puddle on the pitch. Use perspective, one direction of light, shadows where things touch the ground, and make glass, water, cloth and wood look different. Close for a detail, wide for a comparison. Never hide the evidence behind beauty. A playful drawing can be as good as 3D.

**Movement.**
- The order: *get ready → he acts → the cause begins → it unfolds → it settles → a pause to understand*.
- In a comparison everything is equal except the one thing that is tested.
- Time passes on a calendar or a clock, not by a jump.
- Movement shows the fact. It never marks the right choice.
- As long as understanding needs. A tap answers at once. Slower, Again and reduced motion work.
- The camera moves only to teach, and goes back when he leaves or repeats.
- Things land and settle. No jumps, no vanishing, no result before its time, no hint.
- **A number on the screen fits the picture at that moment**, not a piece that is still on its way.
- **Show where all of the material goes.** 8 + 7 hundredths: all 15, ten move to the tenths, 5 stay, and a 1 that was carried in is a piece too. `columns` does this now.

**Teaching.** Before, cause and result are clear with the sound off. He is asked before he is shown. The picture of a question is neutral. A wrong choice is shown only in the answer to it. Keep the facts and examples of the approved text and add none.
- Science: particles are symbols. Vapor is not visible, and evaporation does not stop at sunset. The controlled thing stays controlled. Both luffa flowers are yellow; what is inside tells them apart, not color or place. Cloud numbers are never marked.
- Maths: pieces, areas, scales and the decimal point are always true. The digits change their place value; the point stands still. No negative numbers.

**Code.** The scene space is 560 by 300. `set` is the only input. Each state sets every position, opacity and value from nothing. Movements go through `play` and `cues`. Everything survives reset, repeat, speed, reduced motion and leaving. Class names begin with `.S-<scene>`, SVG ids with the scene's name. No sentence and no right answer in a scene. No network, no endless loops. Keep still backgrounds small and move transforms.

## The acceptance checklist
Every gate must pass. It is not an average. A wrong fact or an answer shown too early blocks a scene however good the art is. For each gate a reviewer writes **pass**, **fail** or **not checked**; “not checked” is not a pass.

If an animator has no real browser, as may be so for Gemini chat, gates 4 to 7 are tested by the reviewers before anything passes. The form to fill in: [review-checklist.md](review-checklist.md).

| Gate | What the reviewers need to see |
|---|---|
| 1. Curriculum and truth | The source and the exact step of the lesson are covered. No wrong impression, nothing invented. Labels, counts and sizes are right |
| 2. Clear without sound | Before, cause and effect can be read in the real video. Two controlled conditions where they belong. The result comes only at its moment. Nothing disappears |
| 3. Art and touch | Framing, materials, outlines and focus help the idea. What he taps is easy to find and hit (80 by 80 of 560 by 300) and answers. Nothing is cut off or overlaps |
| 4. Time and states | Normal speed, Again, wrong answer and retry, Slower, leaving and coming back, reduced motion. A calm end. No jump, no early answer, nothing left over from before |
| 5. Other settings | The usual one and at least three really different ones: extremes, swapped conditions, and “no change” where it fits. Every state is right in all of them |
| 6. Screens and offline | Chrome at 360×640, a wider phone, a tablet upright and lying, and a laptop. Touch and mouse. Works after a reload without internet, no request, no error. Real devices are reported apart |
| 7. Build and files | The lessons you expect beside those that are in the build (`check.py built`). The tests that ran, with their results. Only your own files changed |
| 8. The reviewers' yes | Every reviewer that the registry names has watched the real pictures and the silent recording at normal speed, checked the riskiest moments, and marked every gate. No promise without evidence |

Look at how smoothly it runs with a slowed-down browser. That is not a test on a real device; say so. If two versions are compared, judge art, silent explanation, touch and place in the game apart, not with one mark.

**The commands**
```sh
python3 handoff/scene-contracts/check.py scene bean     # the contract, with every setting that the lessons use
python3 midterm/pilot_small.py && mkdir -p midterm/build && cp Nile-City-Two-Lessons.html midterm/build/
python3 handoff/scene-contracts/check.py built sc31     # is the lesson really in the build?
python3 -m http.server 3000 --bind 127.0.0.1 --directory midterm/build     # in a second terminal
python3 midterm/qa/lessontest.py sc31 pictures          # plays it: right, wrong, retry, another day, five sizes
```
A green build is not a pass: a lesson whose scene is missing stays out without an error. If other scenes of the lesson are missing, play yours with a small lesson of your own that you don't commit. Don't commit built pages, `MANIFEST.csv` or pictures.

## What each animator gets
A brief of its own in [briefs/](briefs/), made from the registry, with the base, the branch, the exact files and the first scene. Dot makes and sends them to the correct existing conversation or workspace. If a brief and the registry differ, the registry on `main` is right.
