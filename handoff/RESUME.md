# Resume here

For an agent who has never seen the conversation. Written on 23 December 2026, when both storyboards were finished.
Read this, then `CLAUDE.md`, `ROADMAP.md`, `handoff/HANDOFF.md`. The reasons for everything are in `handoff/review/decisions-log.md`.

**Where the work lives:** this private GitHub repo. Everything below is on the branch `checkpoint-20`, and on `main` once the owner has merged its pull request. **If there is no `handoff/tools/` folder, you are on the old `main`: switch to `checkpoint-20` before you do anything.**

## Goal
A full review of Nile City, animation first. **The game must not change until the owner says go.** The learner is about ten, thinks in English and is weak in school Arabic. The owner wants, in this order:
1. Two final storyboards for the explanations: المثنى and الطقس والمناخ. **Done.**
2. A plan for animating the 15 games, with one shared style. **Not started. The owner must say continue first.**
3. The first three changes, and what the owner must decide.

## Finished
| What | Where |
|---|---|
| **The two final storyboards** | `review/final-storyboards.md` |
| Every spoken line, and every Arabic phrase with its source | `review/final-voice-lines.json`, `review/final-arabic-list.json` |
| What the reviewers changed and why, in plain words | `review/what-the-reviewers-changed.md` |
| My review, every claim checked | `review/claude-review.md` |
| Four independent reviews, word for word. **Never repeat them** | `review/reviewers/` |
| The fifth agent's own files, untouched, with a decision on all 170 criticisms | `review/fifth-agent/output/` |
| Page 22 of the Ministry book, the answer guide and their rules | `reference/` |
| **Tools:** the games as readable files, checks with their results, the voice script, code samples | `tools/README.md` |
| Check-in ZIPs, sent | `CHECKPOINTS.md` |

## Left
1. **The games plan.** For each game: what is fun now, what is boring, what to animate, which lesson it practises. Then one plan with one shared style. A script is ready in `review/next-stage/games-workflow.js`, but **do not run it as it is**: it starts eight agents on Max. Its questions for each game are worth reusing.
   - **Propose a smaller version first:** the five games that follow the two explanations. These are Kit Room, Word Mine, Plural Crafting, Penalty Shootout and Match Weather.
   - Before any run with more than one agent, tell the owner how many agents, which effort level and why. Then wait for a yes.
2. The first three changes, the owner's decisions, and a plain-language summary.
3. Then stop again. Building needs its own go.

## Exact next step
**Wait for the owner's “continue”.** Suggested setting for the next stage: effort High, Ultracode off. One agent can play five games and write one plan in one style. Several agents help only if the owner wants all 15 games at once. Post a check-in before and after it.

## The owner's rules
- **The game stays unchanged** until the owner says go. Write only in `handoff/`, and in `CLAUDE.md` and `ROADMAP.md` when a rule changes.
- **Stop before each new stage,** and whenever the next work needs a different level. Say: the next stage, the effort level it needs, Ultracode on or off, and why in one sentence. The owner switches it, then says continue.
- **One agent where one is enough.**
- **Save findings and decisions at once,** with the reason. After a usage limit, continue from the saved files.
- **Check-in after each finished step, and before and after each workflow:** Done, On track? (against `ROADMAP.md`), Doubts, Need from me. If something is off track, stop and ask.
- **A ZIP after each finished piece:** next is `Nile-City-Checkpoint-21.zip`. Never overwrite one. During the review pack only the new files in `handoff/` and the test scenes. Once building starts, pack the full source and the playable game. Parts under 20 MB. Test that it opens. Send it with its SHA-256 and two lines: what is new, what is next. List it in `CHECKPOINTS.md`.
- **The explanations:** pure explanation before the games, never a 16th game. The core idea in 3 screens or fewer and about 2 minutes. Animated, and every movement teaches. The Arabic grows step by step. They lead to him writing the school answer. The school question and the next-day check come after the game. Cut what does not teach the one idea.
- **He must never get stuck.** Two fresh tasks at most. Then the answer with its reason, the door opens, and it is saved as “with help”. Tapping without thinking never counts as “alone”.
- **No coins, shop, characters or rooms yet.**
- **Sources, in order:** the revision sheet and its key, then the Ministry book, then the answer guide as support only. Never add the guide's questions to Exam Mode. If they disagree, list it and ask. Never choose silently.
- **Weather and climate:** weather is a short time (a day, a week or a month). Climate is a long time (a season or a year). Teach “short time” and “long time” in the sheet's wording. Never mark “a season or a year” as wrong. Keep the wall. Never say climate must be “many years”. Say the longer we record, the clearer the pattern. Match Weather's definition stays.
- **«المديرين» is read as two.** The question bank stays exactly as it is.
- **The pair lesson comes before page 17** and teaches only the pair. The masculine plural is a later question for the owner.
- **No guessing.** Every claim needs a file, a page, a test or an official or community source. Mark what cannot be confirmed. Never invent Arabic or a school answer.
- **A library,** if one is ever chosen: check its current documentation with Context7, confirm that its licence allows this use, and bundle it so the game works offline.
- **Private:** no child's name or school's name in any file, and nothing about the family sent to outside services. In Film Studio write “the lead character”. Page 13's paragraph contains a name, so do not copy it whole. Never bring back the original build notes of the eight separate games (`original-games/agy/build-notes`): they name the school, so they were left out on purpose.
- **GitHub:** save work on a branch and open a pull request. Do not merge it. The owner does that.
- **Plain, short language** for the owner.

## Main decisions so far
- **How it moves:** the browser's own animation tool and the drawings already in the game. No library, 0 KB. The voice is the clock. Only moving, scaling and fading.
- **The method:** puzzle, switch, solve. Then the matching game, then the school question, then another day.
- **First school question for the pair:** «الطالبان» on page 17. Then «رسالتَينِ» and «الرسالتان» on page 18.
- **The wall:** one whole season, one square for each day.
- **Long form for the written answer:** «وعلامة نصبه الياء». The Arabic sheet prints that pattern itself on p. 22.

## For the build, when the owner says go
“Changes in today's files that this plan needs” in `review/final-storyboards.md` lists them. One of them: `midterm/pilot.js` links the pair lesson to `ar18` today, and it must be `ar17`.

## Open, for the owner or a teacher
- The eight questions at the end of `review/final-storyboards.md`.
- The teacher confirms that «المديرين» means two.
- Five new Arabic recordings need a person to read or approve them.
- Two older doubts from `review/claude-review.md`, section 5: are these “Term 1 revision” files the intended papers, and does the first name of Film Studio's lead character belong to someone in the family?
- Nothing was tested on a real phone, on Safari or with the child. Page 76 of the Ministry Arabic book was checked by the owner, not by me.

## Do not use
`review/test-scenes/test-scene-2.html` is out of date. For 1.8 seconds it shows a wrong Arabic sentence, and it still says climate is many years. Do not show it to the child. Do not finish the repair in `review/test-scenes/repair/` either: the real scenes are built from the final storyboards. The repaired letters and sound are in `tools/samples/thanks-scene.html`, tested on a computer only. An adult should open that file on his phone and tablet first. It is not for the child: its words and times are from a draft.
