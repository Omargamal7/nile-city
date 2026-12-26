# Resume here

For an agent who has never seen the conversation. Updated on 25 December 2026: all 38 Arabic and Social Studies lessons (the 38th, `ss12`, teaches the maps of pages 1 and 2), all 15 games and the clubhouse are done, the merged list of five reviews is worked through, and the website works without internet (Checkpoint 26). The work now is Science and Maths: see “Exact next step”.
Read this, then `CLAUDE.md`, `ROADMAP.md`, `handoff/HANDOFF.md`. The reasons for everything are in `handoff/review/decisions-log.md`.

**Where the work lives:** this GitHub repo, on `main`. The owner made it public on 23 December. Every merge into `main` runs the tests and then publishes https://omargamal7.github.io/nile-city/. Who holds which branch: the table below.

## Goal
Steps 1 to 3 and 5 are done; they are kept as the owner's order of 23 December. The learner is about ten, thinks in English and is weak in school Arabic. The owner's order (23 December):
1. Build the Arabic pair lesson, المثنى. **Built. The owner approved the Arabic on 23 December.**
2. Build the weather and climate lesson, الطقس والمناخ, and correct the six places that say “many years” or miss the key's words. **Built on 23 December, all of it.**
3. Then straight on to the other lessons of both revision sheets, in the order of `handoff/lessons-list.md`, shared between Claude, Antigravity and ChatGPT. **All 37 built.** No stop for the child's trial, no stop between lessons.
4. The child tries the lessons when the owner arranges it. What it shows is corrected in all of them.
5. **The games stage, open since 23 December, 21:33 Cairo.** A lesson with a matching game opens it at its own questions. The games are repaired and show why an answer is right. Missions, a clubhouse and a block garden reward him.

## Finished
| What | Where |
|---|---|
| **The Arabic pair lesson**, playable. It has three short screens, a door into Kit Room, the school question, and a check on another day | `midterm/pair.js`, `pair.css`, `pairArt.js`. Its test: `midterm/qa/pairtest.py` |
| **The weather and climate lesson**, playable, with its door into Match Weather | `midterm/packs/g5t1/lessons/ss03-weather/`. Its tests: `midterm/qa/lessontest.py ss03`, `midterm/qa/doortest.py ss03` |
| A small lesson about day and night. The owner listened to its recordings on 23 December: good | `midterm/packs/g5t1/lessons/ss03b-daynight/` |
| **All the other lessons**: Arabic rules, spelling and writing (`ar01` to `ar10`), Social Studies (`ss01` to `ss11`) and the 12 texts (`tx01` to `tx12`) | `midterm/packs/g5t1/lessons/`, one folder each. The list: `handoff/lessons-list.md` |
| Small links to the pair lesson on Arabic exam pages 13 and 17 | `midterm/revision.js` |
| **The two final storyboards** | `review/final-storyboards.md` |
| Every spoken line, and every Arabic phrase with its source | `review/final-voice-lines.json`, `review/final-arabic-list.json` |
| What the reviewers changed and why, in plain words | `review/what-the-reviewers-changed.md` |
| My review, every claim checked | `review/claude-review.md` |
| Four independent reviews, word for word. **Never repeat them** | `review/reviewers/` |
| The fifth agent's own files, untouched, with a decision on all 170 criticisms | `review/fifth-agent/output/` |
| Page 22 of the Ministry book, the answer guide and their rules | `reference/` |
| **Tools:** the games as readable files, checks with their results, the voice script, code samples | `tools/README.md` |
| **Lessons and games are apart.** One folder for each term of each grade, so that a second term or Grade 6 can be put in | `midterm/packs/`; how: its `README.md`. Its test: `midterm/qa/packtest.py`. Older files name the old places: what stood in `midterm/lessons`, `bank`, `audio`, `pilot`, `paper` and `routes` is now in `midterm/packs/g5t1/` |
| **The website**: the same page with the recordings beside it, saved on the device | `midterm/web_build.py`, `midterm/web/`. Its test: `midterm/qa/webtest.py` |
| **The tests before publishing** | `midterm/qa/before_publish.sh`, run by `.github/workflows/pages.yml` |
| Check-in ZIPs, sent | `CHECKPOINTS.md` |

## Left
1. **The Arabic of the pair lesson is approved.** On 23 December the owner answered the listening list (20 recordings, 2 written words): “everything is correct”. If a line is ever recorded again (`tools/README.md`, “voice”, then `python3 midterm/pairvoice.py --times`, build and test), a person must listen to it again. The owner has not yet said how the lesson runs on a real device.
2. **A test on the real phone, tablets and laptop.** Everything so far ran in Chromium on Linux.
3. **An adult listens to the new Arabic recordings** before the child hears them. The page is in the folder of Checkpoint 26.
   **Repaired on 24 December:** 214 Arabic lesson lines were recorded again. The voice had lost the vowel of a doubled letter, or read a joining alif as a long a (`tools/README.md`, “voice”). The owner heard الصَّيْفَ and said it is right. The other 213 went live at his word before anybody listened: only software checked them. The same day, at his word, 103 lines of the exam pages, the coach and the word list. **Vowel marks for the exam questions (24 December, at the owner's yes):** the revision sheet prints almost no vowel marks, so the voice guessed. `packs/g5t1/question-marks.json` holds 153 Arabic questions with their marks, for the voice only; the screen keeps the words of the sheet. The marks are Claude's own, compared word by word with the marked Ministry textbook. The owner checked all of them and the 48 lines below on 25 December: one was wrong (اللهُ in page 15, question 10) and was recorded again. 22 Social Studies questions with the same fault stay as they are (marks matter little there), and so do about 360 questions in which every word has a vowel but the voice still guesses. In the same change 48 lines were recorded again in which بِالْمَاءِ or a joining alif between two words got an extra a.
4. **The map lesson is built** (`ss12-maps`, 25 December, at the owner's word), with six small wording corrections and three longer lessons: `ar01` (the object in front of the doer), `ar09` and `ar10` (the book's whole letter and diary page). The owner listened to their 35 new Arabic recordings on 25 December: 32 are right, and the three plateau names were recorded again as هَضَبَة. On 26 December he said yes to 5 more additions in Arabic and 11 in Social Studies (`ar02`, `ar04`, `ar09`, `ar10`, `ss01`, `ss02`, `ss03d`, `ss04`, `ss07`, `ss08`, `ss09b`, `ss10`; each `notes.md` ends with what was added). They have 9 new Arabic recordings that an adult hears before the child does. The Science and Maths additions of the same review wait until each package of scenes is merged.
5. The child tries the lessons, on his own devices, and again on another day.
6. **Science and Maths explanations are written, not built.** 28 for Science, 36 for Maths, checked against the books on 24 December: `handoff/games-plan/grade-5-science-explanation-plan.md` and `grade-5-math-explanation-plan.md`. The text for the child, one explanation for each lesson and as long as the idea needs, is in `handoff/explanations/`. It names no game. The app can hold them. How to build one: “Science and Maths: English only” in `midterm/packs/LESSONS.md`, with a small model lesson that the tests play. Cloud numbers are never marked, because the books disagree. **Lessons and animations are apart** (owner, 25 December, 00:18 Cairo): words in `lesson.json`, pictures in `midterm/scenes/`, see its README. Claude writes the words, other tools draw the scenes. The first two lessons were the style test: `handoff/split/brief-antigravity-science-maths.md`. Claude then checks them against the books and records the voices.
   **25 December:** the owner chose Dot v2 (pull request 26, now in `main`) as the reference for the animations; styles may differ from scene to scene. The other 64 lessons are now `lesson.json` files, word for word, and every scene has a contract: **`handoff/scene-contracts/README.md`**. The lessons stay out of the game until their scenes are drawn. The packages have their owners; see “Exact next step”. The owner approved the 410 short new texts (`new-words.md`) on 26 December. The recordings come at the end, and a tap line only after its scene is finished. 17 steps were added to 11 maths lessons with his yes, after a check against the October and November revision.
   **Wrong school keys (owner, 25 December, 17:29 Cairo):** if a printed answer is wrong and exactly one answer is certainly right, use the right one. There is no time to ask a teacher, so nothing waits for one. If more than one answer is possible, leave the question unmarked. Examples: November Q25 (GCF of 2 and 3) is 1. November Q27 (common multiple of all numbers) is 0, the only one of the four printed choices that fits. The cloud numbers stay unmarked.

## Exact next step
**Science and Maths (25 December).** There are 66 explanations: 29 for Science and 37 for Maths. (The plans count 28 and 36 topics; S5-2 and MA26 have two parts each.) Seven are in the game: `sc91` and `ma07` from the style test, `ma09` and `ma17` since 25 December, `sc11`, `sc33` and `sc34` since 26 December. The other 59 still need scenes. The rules, the packages, who draws what and what waits for what: `handoff/scene-contracts/README.md`. How many animators work at the same time, the first scene with its review, and the acceptance checklist: `handoff/scene-contracts/framework.md`. The reference is pull request 26, merged on 25 December with the carrying repaired (every piece is shown: 8 + 7 is 15, ten move, 5 stay). **The common base for all packages is `92aafb6ce6b3f9738e97ba48848eed2f75b04fab`, the commit after pull requests 26, 27 and 28 (also in `base` of `registry.json`). The nine packages are given out (owner, 25 December, 19:18 Cairo): Antigravity (Helium) has weather and flowers; Duet has seeds and life; Dot has numbers, lines and, since 22:14, areas (branch `scenes/areas-dot`, pull request 35); GPT-6.2 has body; Gemini chat has stories. Claude reviews every package. Dot and Duet review each other, and one of them is the second reviewer of each first scene. Nobody approves their own work. The first scenes `columns-minus`, `area-cut`, `bars` and `water-cycle` are merged (owner, 25 December, 22:49 Cairo). Their packages go on from `8494ed8301f46ce90664dd0ceb2fe66e246d3470` in small batches, see “The next batches” in `handoff/scene-contracts/status.md`; the texts to send are in `briefs/` there. `seed-cups` is merged too (owner, 26 December, 02:33 Cairo), and seeds goes on from `e4ac68293201a36c5ed787e7373588770926903d`; `sc33` and `sc34` are in the game with it. `arm-muscles` is merged as well (owner, 26 December, 02:55 Cairo), and body goes on from `bc6f66314a042139eee23e01f27fa23e2802487d`; `sc11` is in the game with it. Nothing merges by itself.** The owner sends the briefs.

**Arabic, Social Studies and the games:**

The review list of 24 December is finished: `handoff/review/check-decisions.md`, fourth round, says what was changed, what was not real and what was left out. **Don't start another review.** `git log` says the rest.

1. **Done on 23 December:** the tests of all lessons, the full check of the game (543 tasks, 15 games, every recording), Checkpoint 23, and both rounds of findings (`handoff/review/check-decisions.md`).
2. **An adult listens** to the new Arabic (`Listening-list.html` in the folder of Checkpoint 26, about 20 minutes). The four Arabic wording changes have the owner's yes (24 December, 04:19 Cairo) and their three recordings are heard. Correct what is reported wrong: `ar.txt` of that lesson, record it again, build, test that lesson.
3. **The owner tries the game on the real devices.** The website is the easy way: 11 MB to open, then it saves the recordings (76 MB) by itself and works without internet. The full game as one file is 111 MB. Nobody has tried either on the Lenovo tablet.
4. **The child's trial.** What it shows is corrected in all lessons.
5. **The games stage is built.** All 15 games (`midterm/games/`, `midterm/coreGames.*`), the clubhouse with garden, shop and 88 missions (`midterm/clubhouse/`), one backup for everything (`midterm/saveCode.js`), and a door from every lesson that has a matching game (`midterm/door.js`). Every game has a picture that shows why an answer is right. In Match Weather, Era Draft, Build-a-Baller and Team Doctor it is chosen by the question's id, so a new question needs its own row there. Left:
   - Nothing to build. The explanations of the games were checked against the books (`review/check-decisions.md`, third round).
   - Waiting for the owner: steps 2, 3 and 4 above, and the question under “Open” (third tablet).

## Who holds which branch
| Branch | Who | What |
|---|---|---|
| `main` | | **Everything.** The owner asked for the merge on 23 December, 22:38 Cairo. Start new work from here |
| `cli/project-thread-l1r68d` (pull request 13) | Claude | Lessons and games apart. Merged into `main` |
| `docs/grade5-science-math-explanations` (pull request 14) | another tool | The two plans for Science and Maths explanations. Merged into `main` |
| `cli/project-thread-sb10uk` | Claude | The two plans checked and corrected, the explanations written, lessons and scenes apart (pull requests 16 and 18). Merged into `main`. Pull request 20, a repair of the engine for several movements on one piece, waits |
| `cli/project-thread-l0v3ci` | Claude | The 64 lesson files, the scene contracts and the framework (pull request 27). Merged into `main` on 25 December |
| `antigravity/science-maths-dot-v2` (pull request 26) | another tool | The five pilot scenes that the owner chose as the reference. Merged into `main` on 25 December |
| `cli/project-thread-7okg92` (pull request 15) | Claude | The Arabic lesson lines recorded again |
| `cli/project-thread-dj7p8n` (pull requests 2 and 8 to 12) | Claude | Merged into `main` |
| `antigravity/…` (three, deleted on 24 December at the owner's request) | Antigravity | Finished and joined, with corrections. The plan: `handoff/games-plan/` |
| `chatgpt/…` (three, deleted on 24 December) | ChatGPT | Finished and joined. First drafts of the 12 texts: `handoff/drafts/`. Findings: `handoff/checks/` |
| `gemini/…` (three, deleted on 24 December) | Gemini | Finished and joined. Findings: `handoff/checks-texts/` and `handoff/built/facts.md` |

**Closed pull requests that are easy to misread:** 21 to 25 are other versions of the five pilot scenes. They are history: never merge them. 20, a repair of the engine for several movements on one piece, is closed too; the contracts are written so that no scene needs it.

The drafts, findings and plan are history. The lessons and games were corrected after them: what was changed is in `review/check-decisions.md`. Never copy a lesson from a draft.

## The owner's rules
- **The owner's go for the games** came on 23 December, 21:33 Cairo, and at 21:38: “you can take any decision you want, since it's gonna be on a branch”. The Arabic question bank and Exam Mode stay as they are.
- **Stop before each new stage** (not between the lessons: the owner lifted that on 23 December), and whenever the next work needs a different level. Say: the next stage, the effort level it needs, Ultracode on or off, and why in one sentence. The owner switches it, then says continue.
- **Several tools, never the same file.** For the scenes: `handoff/scene-contracts/README.md`. Claude itself works as one agent in one thread. For more, say how many, which effort level and why, and wait for a yes.
- **Merging into `main`:** on 24 December, 02:11 Cairo, the owner said for the review list: “you don't need to stop for me for a review, just merge”. Later work: ask again. A new Arabic wording always waits for his yes.
- **Save findings and decisions at once,** with the reason. After a usage limit, continue from the saved files.
- **Check-in after each finished step, and before and after each workflow:** Done, On track? (against `ROADMAP.md`), Doubts, Need from me. If something is off track, stop and ask.
- **A ZIP after each finished piece:** take the next number that `CHECKPOINTS.md` does not list (27 on 25 December). Never overwrite one. Pack the full source and the playable game. Parts under 20 MB. Test that it opens. Send it with its SHA-256 and two lines: what is new, what is next. List it in `CHECKPOINTS.md`.
- **The explanations for Arabic and Social Studies:** pure explanation before the games, never a 16th game. The core idea in 3 screens or fewer and about 2 minutes. Animated, and every movement teaches. The Arabic grows step by step. They lead to him writing the school answer. The school question and the next-day check come after the game. Cut what does not teach the one idea.
- **The explanations for Science and Maths** follow their own rules: English only, as many steps as the idea needs, no school question and no exam page. Only Try and Fresh are marked, and there is one Fresh, not two. See “Science and Maths: English only” in `midterm/packs/LESSONS.md`.
- **He must never get stuck.** Two fresh tasks at most in the pair lesson, one in all others. Then the answer with its reason, the door opens, and it is saved as “with help”. Tapping without thinking never counts as “alone”.
- **Only the games pay.** No coins in lessons or Exam Mode. Nothing he has can be lost, no chance boxes, no deadlines.
- **Sources, in order:** the revision sheet and its key, then the Ministry book, then the answer guide as support only. Never add the guide's questions to Exam Mode. **If a key is wrong and exactly one answer is certainly right, use the right one** and write the reason down (owner, 25 December). If no answer is certain, the question stays unmarked. Never choose silently, and never leave work waiting for a teacher.
- **Weather and climate:** weather is a short time (a day, a week or a month). Climate is a long time (a season or a year). Teach “short time” and “long time” in the sheet's wording. Never mark “a season or a year” as wrong. Keep the wall. Never say climate must be “many years”. Say the longer we record, the clearer the pattern. Match Weather's definition stays.
- **His devices:** Nothing Phone 2, Lenovo Tab M10 HD (2nd Gen), one more 10-inch tablet (model to come) and a MacBook Air 6,2 that runs Linux. Android and Linux only, in Chrome. No macOS, Safari, iPhone or iPad.
- **The door opens the matching part of the game.** From the menu he plays the whole game.
- **«المديرين» is read as two.** The question bank stays exactly as it is.
- **The pair lesson comes before page 17** and teaches only the pair. The masculine plural is a later question for the owner.
- **No guessing.** Every claim needs a file, a page, a test or an official or community source. Mark what cannot be confirmed. Never invent Arabic or a school answer.
- **A library,** if one is ever chosen: check its current documentation with Context7, confirm that its licence allows this use, and bundle it so the game works offline.
- **Private:** nothing about the family sent to outside services. In Film Studio write "the lead character".
- **GitHub:** save work on a branch and open a pull request. GitHub runs `midterm/qa/before_publish.sh` on it. Merge only when it passes and the owner has asked for it.
- **Plain, short language** for the owner.

## Main decisions so far
- **How it moves (the 38 Arabic and Social Studies lessons; the Science and Maths scenes are free to use other means):** the browser's own animation tool and the drawings already in the game. No library, 0 KB. The voice is the clock. Only moving, scaling and fading.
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
