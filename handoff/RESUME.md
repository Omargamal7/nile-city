# Resume here

For an agent who has never seen the conversation. Updated on 23 December 2026, when all 37 lessons were built (Checkpoint 23).
Read this, then `CLAUDE.md`, `ROADMAP.md`, `handoff/HANDOFF.md`. The reasons for everything are in `handoff/review/decisions-log.md`.

**Where the work lives:** this private GitHub repo. The pair lesson is on the branch `cli/project-thread-dj7p8n`, and on `main` once the owner has merged its pull request. **If there is no `midterm/pair.js`, you are on a version from before it.**

## Goal
The learner is about ten, thinks in English and is weak in school Arabic. The owner's order (23 December):
1. Build the Arabic pair lesson, المثنى. **Built. The owner approved the Arabic on 23 December.**
2. Build the weather and climate lesson, الطقس والمناخ, and correct the six places that say “many years” or miss the key's words. **Built on 23 December, all of it.**
3. Then straight on to the other lessons of both revision sheets, in the order of `handoff/lessons-list.md`, **shared between Claude, Antigravity and ChatGPT as `handoff/split/the-split.md` says.** **All 37 built.** No stop for the child's trial, no stop between lessons.**
4. The child tries the lessons when the owner arranges it. What it shows is corrected in all of them.
5. A plan for the 15 games. **Antigravity writes it since the evening of 23 December, as a plan only,** on the branch `antigravity/games-plan`, folder `handoff/games-plan/`: which game fits which lesson, a review of the 15 games, and ideas for rewards. Nothing in the games changes until the owner says go.

## Finished
| What | Where |
|---|---|
| **The Arabic pair lesson**, playable. It has three short screens, a door into Kit Room, the school question, and a check on another day | `midterm/pair.js`, `pair.css`, `pairArt.js`. Its test: `midterm/qa/pairtest.py` |
| **The weather and climate lesson**, playable, with its door into Match Weather | `midterm/lessons/ss03-weather/`. Its tests: `midterm/qa/lessontest.py ss03`, `midterm/qa/weatherdoor.py` |
| A small lesson about day and night. The owner listened to its recordings on 23 December: good | `midterm/lessons/ss03b-daynight/` |
| **All the other lessons**: Arabic rules, spelling and writing (`ar01` to `ar10`), Social Studies (`ss01` to `ss11`) and the 12 texts (`tx01` to `tx12`) | `midterm/lessons/`, one folder each. The list: `handoff/lessons-list.md` |
| Small links to the pair lesson on Arabic exam pages 13 and 17 | `midterm/revision.js` |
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
1. **The Arabic of the pair lesson is approved.** On 23 December the owner answered the listening list (20 recordings, 2 written words): “everything is correct”. If a line is ever recorded again (`tools/README.md`, “voice”, then `python3 midterm/pairvoice.py --times`, build and test), a person must listen to it again. The owner has not yet said how the lesson runs on a real device.
2. **A test on the real phone, tablets and laptop.** Everything so far ran in Chromium on Linux.
3. **An adult listens to the new Arabic recordings** before the child hears them. The page is in the folder of Checkpoint 23.
4. **The findings of the two checkers.** ChatGPT writes to `handoff/checks/` (branch `chatgpt/lesson-check`), Gemini to `handoff/checks-texts/` (branch `gemini/text-check`). Claude checks each finding against the source and decides. Decisions so far: `handoff/review/check-decisions.md`.
5. The child tries the lessons, on his own devices, and again on another day.
6. **The games plan.** For each game: what is fun now, what is boring, what to animate, which lesson it practises. Then one plan with one shared style. A script is in `review/next-stage/games-workflow.js`, but **do not run it as it is**: it starts eight agents on Max. Its questions for each game are worth reusing. Propose a smaller version first: the five games that follow the two lessons (Kit Room, Word Mine, Plural Crafting, Penalty Shootout and Match Weather). Before any run with more than one agent, tell the owner how many agents, which effort level and why. Then wait for a yes.

## Exact next step
The owner may hand the work to another Claude (Duet) when the usage runs out. Everything is pushed after each step, so start from the newest commit of `cli/project-thread-dj7p8n` (pull request 2). `git log` says which of these steps are done.

1. **Tests.** Each lesson passed `python3 midterm/qa/lessontest.py <id>`. After small changes at 18:15 Cairo these run once more: `ss01`, `ss02`, `ss03c`, `ss03d`, `ss07`.
2. **Full check of the game.** `LC_ALL=C.UTF-8 python3 build.py`, then `midterm/qa/check11.py` (543 tasks), `handoff/tools/checks/open-games.js` (15 games), `exam-tasks.js`, `recordings.py`.
3. **Checkpoint 23.** A ZIP in five parts, the two playable pages and the listening page (`handoff/tools/voice/listening_list.py`, all lessons except `ss03` and `ss03b`), with their SHA-256 in `CHECKPOINTS.md`. Scripts: `handoff/tools/session/`.
4. **The findings of the checkers.** Compare each with its source, fix what is proved, write the decision into `handoff/review/check-decisions.md`, record changed lines again, test those lessons. All 21 reports of ChatGPT's first round are answered there.
5. **The games.** The owner's direction (23 December, evening): tie each lesson to its matching game, then make the game more interesting and rewarding, like an RPG where he earns things and moves up. **Planned first. No game changes before the owner says go.** Two are tied already: the pair opens Kit Room, the weather opens Match Weather.

## Who holds which branch
| Branch | Who | What |
|---|---|---|
| `cli/project-thread-dj7p8n` (pull request 2) | Claude | Everything that is finished. The owner merges it |
| `chatgpt/lesson-check` | ChatGPT, in its chat | Findings in `handoff/checks/`. Second round: the pages of the Ministry book, and `ss08` to `ss11` |
| `gemini/text-check` | Gemini | Findings on the 12 texts in `handoff/checks-texts/`. The owner said at 18:15 Cairo that Gemini has a problem, so it may not have come |
| `antigravity/games-plan` | Antigravity | The plan for the games in `handoff/games-plan/` |
| `antigravity/social-studies` (pull request 4) | Antigravity | Finished. All ten lessons are already in pull request 2, corrected. Do not merge it: its versions are older |
| `chatgpt/arabic-texts` (pull request 5) | ChatGPT | Finished. The drafts of the 12 texts, used for `tx01` to `tx12` |

## The owner's rules
- **The game stays unchanged** until the owner says go. Without a go, write only in `handoff/`, and in `CLAUDE.md` and `ROADMAP.md` when a rule changes.
- **Stop before each new stage** (not between the lessons: the owner lifted that on 23 December), and whenever the next work needs a different level. Say: the next stage, the effort level it needs, Ultracode on or off, and why in one sentence. The owner switches it, then says continue.
- **Three tools, never the same file** (23 December): `handoff/split/the-split.md`. Claude itself works as one agent in one thread. For more, say how many, which effort level and why, and wait for a yes.
- **Nobody but the owner merges into `main`.** Claude takes the finished folders of the other tools into its own branch, after checking them.
- **Save findings and decisions at once,** with the reason. After a usage limit, continue from the saved files.
- **Check-in after each finished step, and before and after each workflow:** Done, On track? (against `ROADMAP.md`), Doubts, Need from me. If something is off track, stop and ask.
- **A ZIP after each finished piece:** next is `Nile-City-Checkpoint-24.zip`. Never overwrite one. Pack the full source and the playable game. Parts under 20 MB. Test that it opens. Send it with its SHA-256 and two lines: what is new, what is next. List it in `CHECKPOINTS.md`.
- **The explanations:** pure explanation before the games, never a 16th game. The core idea in 3 screens or fewer and about 2 minutes. Animated, and every movement teaches. The Arabic grows step by step. They lead to him writing the school answer. The school question and the next-day check come after the game. Cut what does not teach the one idea.
- **He must never get stuck.** Two fresh tasks at most. Then the answer with its reason, the door opens, and it is saved as “with help”. Tapping without thinking never counts as “alone”.
- **No coins, shop, characters or rooms yet.**
- **Sources, in order:** the revision sheet and its key, then the Ministry book, then the answer guide as support only. Never add the guide's questions to Exam Mode. If they disagree, list it and ask. Never choose silently.
- **Weather and climate:** weather is a short time (a day, a week or a month). Climate is a long time (a season or a year). Teach “short time” and “long time” in the sheet's wording. Never mark “a season or a year” as wrong. Keep the wall. Never say climate must be “many years”. Say the longer we record, the clearer the pattern. Match Weather's definition stays.
- **His devices:** Nothing Phone 2, Lenovo Tab M10 HD (2nd Gen), one more 10-inch tablet (model to come) and a MacBook Air 6,2 that runs Linux. Android and Linux only, in Chrome. No macOS, Safari, iPhone or iPad.
- **The door opens the matching part of the game.** From the menu, the game itself stays as it is.
- **«المديرين» is read as two.** The question bank stays exactly as it is.
- **The pair lesson comes before page 17** and teaches only the pair. The masculine plural is a later question for the owner.
- **No guessing.** Every claim needs a file, a page, a test or an official or community source. Mark what cannot be confirmed. Never invent Arabic or a school answer.
- **A library,** if one is ever chosen: check its current documentation with Context7, confirm that its licence allows this use, and bundle it so the game works offline.
- **Private:** nothing about the family sent to outside services. In Film Studio write "the lead character".
- **GitHub:** save work on a branch and open a pull request. Do not merge it. The owner does that.
- **Plain, short language** for the owner.

## Main decisions so far
- **How it moves:** the browser's own animation tool and the drawings already in the game. No library, 0 KB. The voice is the clock. Only moving, scaling and fading.
- **The method:** puzzle, switch, solve. Then the matching game, then the school question, then another day.
- **First school question for the pair:** «الطالبان» on page 17. Then «رسالتَينِ» and «الرسالتان» on page 18.
- **The wall:** one whole season, one square for each day.
- **Long form for the written answer:** «وعلامة نصبه الياء». The Arabic sheet prints that pattern itself on p. 22.

## Open
- The owner's answers to the storyboard questions are in the note above them in `review/final-storyboards.md`. Question 5 is asked in the trial. Questions 6 and 7 come later.
- The model of the third tablet.
- **Nothing was tested on a real phone or tablet, or with the child.** All tests ran in Chromium on Linux, at the sizes of phones, tablets and laptops. Page 76 of the Ministry Arabic book was checked by the owner, not by me.

## Do not use
`review/test-scenes/test-scene-2.html` is out of date. For 1.8 seconds it shows a wrong Arabic sentence, and it still says climate is many years. Do not show it to the child. Do not finish the repair in `review/test-scenes/repair/` either: the real scenes are built from the final storyboards. The repaired letters and sound are in `tools/samples/thanks-scene.html`, tested on a computer only. An adult should open that file on his phone and tablet first. It is not for the child: its words and times are from a draft.
