# Decisions and findings log

Newest at the bottom. Each line says what was decided and why, so nobody has to rely on memory. Nothing in the game has been changed. Where an older line no longer holds, a note in brackets at its end says so. Nothing was deleted.

## The owner's decisions

- **O1.** The pilots are pure explanation and come before the 15 games. They must stay short, clear and animated, and must not become a 16th game. Each one leads into its matching games.
- **O2.** Coins, characters and rooms come later.
- **O3.** Do not change the game in this review. Save everything in `handoff/review/`. Stop and wait for the go.
- **O4.** Order of work: finish and check my own review, four independent reviewers, a fifth who decides, then a second round on the 15 games. *(Order changed, see O25.)*
- **O5.** The owner asked for `.claude/settings.json` (it turns workflows on). It is not part of the game. *(Not in the GitHub copy, see O22.)*
- **O6.** Make a check-in ZIP every time something is finished: the review, the final storyboards, the 15-game plan, and later every working version. Names count up from `Nile-City-Checkpoint-18.zip` and are never reused. During the review a ZIP holds only the new files in `handoff/` and the test scenes. Once building starts it holds the full source and the playable game. Over 20 MB it is split. Every ZIP is tested, and listed in `handoff/CHECKPOINTS.md`.
- **O7.** If GSAP or any other library is chosen: check its current documentation with Context7, confirm its licence allows this use, and bundle it so the game works offline.
- **O8.** Every claim in the review must be checked against the files, the game and the printed sheets. Anything that cannot be confirmed is marked.
- **O9.** After each finished step, and before and after each workflow, post a short update in the chat: Done, On track, Doubts, Need from me. The track to compare with: the pilots are pure explanation before the 15 games, short, animated, cannot be passed by guessing, teach the Arabic gradually, and lead to writing the school answer. No coins, characters or rooms yet. If something is off track, stop and ask.
- **O10.** Keep each explanation short: the core idea in 3 screens or fewer and about 2 minutes, before the matching game. The school question and the next-day check come after the game, not inside the explanation. The reviewers must cut anything that does not teach the one idea.
- **O11.** The Social Studies answer guide in `handoff/reference/` is a supporting reference only. The revision sheet and its key come first. None of its questions go into Exam Mode. Differences are listed there and the owner decides. For climate, explain with "average over many years" but keep the sheet's wording for his written answer. The reviewers get it too. *(The climate part is replaced by O12.)*

## My decisions so far, with reasons

- **D1. One switch per explanation.** The child flips one thing, and the picture, the sentence and the voice change together. Arabic: who gives the thanks. Weather: how long you look. *Reason:* today several things change at once. In every Arabic pair in the pilot the verb changes together with the job (ran / thanked, arrived / bought, fell / caught), so he cannot tell what caused the new ending. This is a design judgement, not a proven recipe.
- **D2. The people stay where they are, and the thanks turns round.** *Reason:* in the first test scene the pair also swapped places. That could teach "the ending depends on the place", which is wrong.
- **D3. Never say "nothing else changes" in the Arabic switch.** *Reason:* the word order and the coach's own ending change too.
- **D4. The weather story keeps a decision about a permanent pitch.** *Reason:* ROADMAP.md asks for it, and ROADMAP.md wins over my draft, which had dropped it.
- **D5. The school question follows the same two letters: first written, then arriving.** *Reason:* ROADMAP.md asks for it, and p. 18 of the sheet uses them. *(Now «الطالبان» on page 17 comes first, see D10.)*
- **D6. The matching game keeps the pilot's colours, letters and words.** Red home kit = the one who does it (مرفوع). White and blue away kit = the one it is done to (منصوب). *Reason:* Kit Room already uses them, and the handoff says not to explain one idea in two different ways.
- **D7. The pilot door opens Kit Room's play, not its spoken lesson.** *Reason:* its lesson would explain the same idea a second time. *(Not decided. It needs a change to the game, so it is question 1 for the owner. Until then the door opens Kit Room's page, with “Play game” at the top.)*

## Test scene, first version (outside the game)

- The picture, the Arabic line and the buttons fit without scrolling at 390×664, 360×600, 820×1180, 1180×748 and 844×390.
- The ending changed within 4 to 13 ms of the moment it is heard when the picture followed the voice on every frame, and within 2 to 29 ms when the picture ran freely and was corrected.
- 60 frames a second in both cases, also with the processor slowed six times. This was Chromium on this computer, not a real phone.
- Two faults seen in the pictures: the growing word touches its neighbour, and the guess buttons show at the same time as the swap button.

## Checking my own review (before any reviewer sees it)

- Every claim in `claude-review.md` was tested again against the files, the running game and the PDF pages. Mistakes are listed in its section 8.
- **New fault found:** weather later check 2 asks about thirty years of winters and shows sunny summer calendars.
- **Changed my mind:** Kit Room covers رسالتين but not الرسالتان. So after Kit Room the second school word is still a fair test, and the first one is guided practice.
- **Not possible to confirm here:** the ministry book's own words on climate, a real phone, Safari, pronunciation, and how the child reacts. *(The book's words are settled now, see O12.)*

## Changes to my own storyboards before the reviewers see them

- **A square in the zoom is this month in another year.** I first wrote "the same day in another year" and dropped it. *Reason:* the World Meteorological Organization lists 11.1 rainy days for Alexandria in January, so on most January days it does not rain. Day squares would show the opposite of "rainy in winter". Months show it correctly. Only a few squares are blue in the dry example, and the picture is labelled as practice numbers. *(Replaced by D8: one square is one day of one season.)*
- **"Never" against "usually".** The teammate says it never rains in summer. *Reason:* both reports are partly true, so he has to use "usually", which is the word climate needs. *(Now the teammate says “It's dry here in summer.”)*
- **The two names swap places on screen before the ending changes.** *Reason:* in natural Arabic the word order changes too. Hiding that would be dishonest. The ending then changes on the same word, at the moment it is heard. *(Dropped. The names do not move, see “All four reviews are in”.)*
- **A player card with three lines: job, letter, reason.** *Reason:* the school answer has exactly these three parts, and Kit Room already uses shirts and letters. *(Replaced by the three strips at the school question.)*
- **Three screens: puzzle, switch, solve.** *Reason:* the owner's limit (O10). Steps 1 and 2 of the roadmap become the puzzle, 3 and 4 the switch, 5 and 6 the solving. Step 7 comes after the game and step 8 on another day.
- **Cut from the explanations:** the long "one to two" text (Plural Crafting teaches it), "Direct the replay", "pick two things nearby", both kite screens, the two text-only weather screens, and the full grammar answers. *Reason:* none of them is needed for the one idea.
- **The explanation teaches only a few school words:** مثنّى, فاعل and مفعول به in Arabic, and the two time phrases in weather. *Reason:* Kit Room itself asks for the job, then the kit (مرفوع or منصوب), then the letter, and shows the full answer line at the end. Teaching all of it first would explain the same thing twice.

## Second opinion on my draft, before the reviewers (22 December)

Changed, because the point was right:
- **The word for a pair is now taught.** I had cut it, but «لأنه مثنّى» is a third of the school answer. One short moment at the start of screen 2 shows one player becoming two.
- **He builds the ending on screen 3.** Two rounds with two options was still a coin flip. Rows of right answers also belong in the games.
- **The north coast pitch is used only in winter.** The coast is hot and dry in summer, so "shade" was a fair answer that I would have marked wrong.
- **Weather screen 3 asks what he wants to look at** (today, this week, thirty years) before he builds. *(Now today, this week or the whole season, see D8.)*
- **The door teaches nothing.** I had added مرفوع and منصوب there. Kit Room teaches both itself. *(Changed in the final version. Two shirts on the door say مرفوع with الألف and منصوب with الياء, because Kit Room's first page has no voice.)*
- **ـَيْنِ has a second use.** One line at the school question, where «إلى المديرين» shows it. No screen says ـَيْنِ always means the object. *(Moved to another day, as an extra, with «للطالبَينِ».)*
- **Two bugs in the test scene.** The English line under the climate sentence was still about today, and with motion switched off the arrow pointed the wrong way while the sentence was heard. Both fixed and tested.
- **The 15 ms claim** is measured against a point I marked from the sound's loudness, not by ear. Reworded.

Needs its own yes later, because it changes a game: starting Match Weather with its four weather and climate questions. *(Now part of question 1 for the owner. Five questions of round 1 fit the lesson.)*

## First workflow, how it is set up

- Four reviewers work at the same time and cannot see each other's answers: the child's view, an Arabic teacher, a primary teacher, a game animator. All on the model and level the owner chose.
- The child's view gets only what he would see and hear, screen by screen, and must answer before reading what happens next. It is not told the idea or the right answers. *Reason:* otherwise it would grade the plan and not feel it.
- The Arabic teacher must give a verdict on each of the 56 Arabic phrases in the draft, not only on the ones that look wrong.
- The owner's limits (3 screens, about 2 minutes, school question after the game) are given as fixed rules. Every reviewer must give a cut list.
- None of them may read this log or my review. *Reason:* they should find the problems themselves.
- The fifth agent runs only if all four answered.
- A computer playing a ten-year-old is not the child. Its findings are guesses to test in the trial.

## Getting ready for the 15 games (while the reviewers work)

- All 15 games were opened once in the real Checkpoint 17 page at phone size (390 by 664), offline. All 15 open, with 0 page errors.
- **Question for the owner:** Match Weather says climate is a long period "that may be a season or a year" («قد تكون فصلًا أو سنة») and names the Ministry book, p. 22. The owner's guide says "average over a long period". The sheet's key says «لفترة زمنية طويلة». The book page is not in this project, so I cannot check it. A photo of p. 22 would settle it. *(Settled, see O12.)*
- **Seen, not decided:** Match Weather's own older spoken lesson is called "Should the team pack rain jackets?". It uses the same story as the new explanation. When the explanation opens the game, that lesson should be skipped, so he does not get the idea twice. *(Part of question 1 for the owner.)*

## The Ministry book, page 22 (22 December)

The owner sent the page. I read it as a picture. Its exact words are in `../reference/README.md`.

- **O12. The owner's rule:** weather is a short time (a day, a week or a month). Climate is a long time (a season or a year). Teach "short time" and "long time" in the sheet's wording. Never mark "a season or a year" as wrong. Keep the wall, but do not say climate must be "many years". Say the longer we record, the clearer the pattern. Match Weather's definition stays. This replaces the earlier "average over many years" rule in O11.
- **D8. The wall is now one whole season, one square for each day.** *Reason:* a season is what the book calls long, so the wall itself shows the definition. The word above it changes from الطقس to المناخ between "a month" and "the whole summer", which is where the book draws the line. *Checked:* the World Meteorological Organization lists 9.3, 11.1 and 9.1 rainy days for Alexandria in December, January and February, about 29 or 30 in one winter, and 0.0 in June, July and August.
- **D9. On screen 3 he taps the picture that told him.** *Reason:* shade or drain is still one in two. A lucky guess now shows, as "which letters told you?" does in Arabic. *(Now he taps “I trust this one”, and the shade became a sprinkler.)*
- **How it was given to the reviewers:** none of the four had finished. They finish their first answers. Then I pause the workflow. The four roles look again at the corrected weather lesson with page 22, and only then does the fifth agent start, with everything. *(Changed, see O16: there was no second round.)*

### What this changes in today's game, when we build
These lines say or suggest that climate needs many years. They are not wrong science, but they are stricter than his book: *(The complete list for the build is in `final-storyboards.md`, under “Changes in today's files that this plan needs” and “Do not use again”.)*
- `midterm/pilot/lines.txt`: w2, w3yes, w4no, w6no, w7yes, w7no, wtyes, wtu, wtuyes, wtuno, wh. The kite chart (wfield) also uses thirty years of records, but it does not define climate.
- `midterm/pilot.js`: "Over many years", "30 years of wind records", "Climate · years"
- `midterm/labSS.js`, activity 6: "Many years" (سنوات كثيرة)
- `midterm/coach.txt`, line `air`
- `midterm/bank/ss6.json`, item 11, the English hint only. The question and the answer stay as they are.

Nothing in today's game marks "a season or a year" as wrong. Match Weather accepts it.

## New working rules from the owner (22 December, during the first workflow)

- **O13. Save each review as soon as it finishes.** They are in `reviewers/`, word for word (`.md` to read, `.json` as raw data). A small saver does it by itself, so nothing is lost if a usage limit stops the work.
- **O14. After the final storyboards and ZIP 20: stop.** The 15-games workflow does not start until the owner says continue. *(Now it also waits for the child's trial, see O25.)*
- **O15. Stop before each new stage,** and whenever the next work needs a different level. Say what the next stage is, which effort level it needs, whether Ultracode should be on or off, and why in one sentence. The owner switches it.
- **O16. One agent where one is enough.** *Change made:* I had planned a second round of four agents for the corrected weather lesson. Dropped. The fifth agent gets page 22 and the corrected lesson, and I check the result against the page myself.
- **O17. After a usage limit, continue from the saved files.** Finished reviews are never repeated.

## Checked while the reviewers finished

The primary teacher found three mistakes in my drafts. I checked each one in the game. All three are right:
- **Match Weather does not open on weather and climate.** Round 1 mixes its 11 questions every time. In 12 starts, the first question was about weather or climate three times.
- **Plural Crafting never makes the pair ending ـان the right answer.** It is offered in ten questions and always wrong.
- **Penalty's four object-first sentences have no pair in them.**
- Also right: the weather draft's 68 seconds left out one recording, **الطَّقْسُ مُمْطِرٌ الْيَوْمَ.** (3 s). The true total was 71.

## All four reviews are in (22 December)

Saved word for word in `reviewers/`. 170 numbered criticisms in total. The fifth agent must decide on each one.

What I checked myself, on the page or in the code:
- **Right: my test scene showed wrong Arabic for 1.8 seconds.** While the two names changed places, the old ending was still on the word. The names will not move any more. The new sentence stands ready with a gap, and only the ending arrives.
- **Right: the sheet prints the long answer itself** (Arabic p. 22, question 4 (أ), item ١). My doubt about short or long form is settled.
- **Right: the bank states a reading of «المديرين» that the sheet does not print** (`ar18.json` and `ar19.json`, item 1). For the owner and a teacher. *(Settled, see O19.)*
- **Right: older iPhones break a word when only its ending is coloured.** WebKit says so. Today's lessons colour whole words, so nothing is broken now.
- **Right: a refused or interrupted sound breaks my test scene.** It is a fault of the test scene, not of the game. The build notes keep the fix.
- **The older climate rule:** three reviewers noticed that their task text still said "average over many years" while the notes said otherwise. The newer rule is the owner's. The fifth agent got only that one.

The fifth agent had started by itself with the older rule when the fourth reviewer finished. I stopped that one after a few seconds and started it again with page 22, the corrected weather lesson and the saved reviews. No finished review was repeated.

## The final storyboards (22 and 23 December)

The fifth agent finished. Its files are in `fifth-agent/output/` and stay as it wrote them. I checked them, then made `final-storyboards.md`, `final-voice-lines.json` and `final-arabic-list.json` with the changes below. `what-the-reviewers-changed.md` says in plain words what the four reviewers changed.

### The owner's decisions
- **O18. He must never get stuck on screen 3.** The first fresh task stays. After two wrong fresh tasks he sees the answer with its reason, the door opens, and it is saved as “with help”. *Before:* the two tasks took turns until one was right, so a child who did not understand could go round for ever.
- **O19. «المديرين» is read as two.** The question bank stays exactly as it is. One short line asks the teacher to confirm. This replaces every earlier doubt about the word in these files.
- **O20. The pair lesson belongs before page 17, not page 18.** *Reason:* weekly assessment 7 starts on page 17 with الرسالة عبر الزمن. The Ministry Arabic book teaches the pair in the same lesson, on page 76, «المفعول به (المثنى وجمع المذكر السالم)». The owner checked the book. I have not seen that page. `midterm/pilot.js` links the lesson to `ar18` today. The change to `ar17` is written in the storyboard for the build.
- **O21. The masculine plural stays out of this lesson.** The book teaches both together, because both take الياء. A later short explanation, “Pair or many?”, is now question 7 for the owner.

### My decisions
- **D10. «الطالبان» is his first school question.** *Reasons:* it is the first pair he must parse in weekly assessment 7. Its sentence holds both jobs. Kit Room's players 1 and 2 are the same two words in the same order. And it needs no new Arabic, because its answer is also the answer for «الرسالتان».
- **D11. The same step wrong twice on screen 3: the right piece lights up.** This is my addition. *Reason:* the owner's rule covers the fresh tasks, but he could still have been held in the first round. In a fresh task, letters that are not an ending count as wrong the third time, for the same reason.
- **D12. The school lines give less help each time.** Line 1 has the picture and the strips. Line 2 has his own first line beside him, and a strip only if he asks. Line 3 has nothing and can wait for another sitting. *Reason:* line 3 is the only one Kit Room has not already answered for him.
- **D13. The page 17 sentence needs no new recording.** The first sentence of `ar-ar18` says exactly «كَتَبَ الطَّالِبَانِ رِسَالَتَيْنِ.» `ar-ar17-q13` was not used, because it was made from text without vowel marks.
- **D14. One new line after the first weather fresh task:** “The grass dried up. It is usually dry here in summer.” *Reason:* the next task is another place, so “look at the pictures once more” no longer fitted.

### What I found while checking
- **An earlier pair than page 17:** page 13, question 4 (ب), item ٣, asks him to parse «الحفيدان», but only as the one who does it. So page 17 stays the right place, because both jobs meet there. Question 8 asks the owner about a small link from both pages.
- **No exam page leads to a lesson today.** Only the home screen opens one.
- **Guessing, counted again.** Arabic: “alone” 1 in 16, through a fresh task by luck 11 in 100, sees the answer 82 in 100. Weather: 1 in 18, 15 in 100, 79 in 100.
- **The price of O18:** a child who only taps now reaches the game too. What shows it is “with help · answer shown”, the line he writes on paper, and another day.
- **The longest path is longer but has an end:** about 113 seconds of voice in Arabic and 104 in weather, against 92 and 83 before.
- **One more place says “many years”:** a line in the game's older lesson about latitude. It joins the list above.
- **New recordings:** 52 in all, 47 English and 5 Arabic, about 234 seconds and 1.2 MB. The Arabic ones need a person.

## Moving to GitHub (23 December)

- **O22. The work goes on from the private GitHub repo,** so that a new conversation can continue without this one. It is on the branch `checkpoint-20`. (That branch was merged into `main` with pull request 1 and deleted on 23 December, at the owner's request.) Only the owner merges its pull request. The old folder's own git history is never pushed.
  - *Left out on purpose:* the original build notes of the eight separate games, because they name the school. *(The owner had them put back on 23 December, commit `1e6aeac`.)* And `.claude/settings.json`, because it switches workflows on, and the owner decides that before each stage (O15).
  - *Kept from the repo:* its newer `CLAUDE.md`, `ROADMAP.md`, `handoff/HANDOFF.md` and `handoff/original-games/agy/PROJECT.md`. The first three then got the corrections below.
  - *New:* `handoff/tools/` with everything the next agent would have to make again.
- **O23. `ROADMAP.md` now says pages 17 and 18 for the pair lesson** (O20). `CLAUDE.md` says that both final storyboards are done and where they are.
- **O24. No checks for names, passwords or keys.** The owner dropped them on 23 December: that rule came from another project.
- **D15. All instruction files were read against each other.** Where two disagreed, the newer rule of the owner won, and the older line got a note or was corrected.
- No agents were started, the games plan was not begun, and the game is unchanged.

## Before the build (23 December, second conversation)

- **O25. New order.** Build the two lessons first: the Arabic pair, then weather and climate. The child tries them. Only then plan the 15 games. One agent, no parallel threads, no workflows. Stop at the end of each stage.
- **O26. The door opens the matching part of the game** (question 1). Kit Room: the pair row, players 1 and 2, then the school question. Match Weather: its five weather questions, then the same. From the menu both games stay as they are.
- **O27. His devices** (question 4): Nothing Phone 2, Lenovo Tab M10 HD (2nd Gen), another 10-inch tablet (model to come) and a MacBook Air 6,2 that runs Linux. **Android and Linux only.** No macOS, Safari, iPhone or iPad, so the Safari repair and the Safari tests are dropped. Test in Chrome.
- **O28. The owner or another adult listens to the Arabic** before the child hears it (question 3).
- **O29. The six places that say “many years” or miss the key's words are corrected** (question 2), together with the weather lesson.
- **O30. Pages 13 and 17 get a small link to the pair lesson** (question 8).
- **O31. Go for the Arabic pair lesson only,** 23 December. The weather lesson and O29 need their own go.

## The pair lesson, built (23 December)

- **It follows `final-storyboards.md`.** Its state, its clock and its screens are in `midterm/pair.js`. The older Arabic lesson is gone from the game, with its 42 recordings. Git keeps them (commit `1e6aeac`).
- **Kit Room is not changed on disk.** The build takes it from the frozen base and adds two small hooks. They only work when he comes through the lesson's door. From the menu it plays and saves as before (tested).
- **The small two-lesson file now holds Kit Room too,** so the door opens there as well.
- **The noisy announcement** uses the game's own voices, backwards and mixed, as the crowd. No outside sound was added.
- **The pictures follow the voice,** and stop with it. If the device plays no sound at all, the lesson runs on the measured lengths.
- **On the smallest phone sizes (360×640 and 390×664) some screens need a small scroll.** The Nothing Phone 2 size (412×915) needs none in the test. The real devices still have to be tried.
- **O32. The Arabic of the pair lesson is approved.** After the listening list (20 recordings and 2 written words: شُكْرًا! and الْكَأْس) the owner wrote “everything is correct”, 23 December. This closes the listening check in O28 for this lesson only. It is not a go for the weather lesson.

## After the pair lesson (23 December, afternoon)

- **O33. Go for the weather lesson, with the six corrections of O29,** and then “the rest of the lessons” (16:07 Cairo).
- **O34. The rest of the lessons means everything in both revision sheets,** Social Studies and Arabic. The pair and the weather lessons are the pilots for the child to try.
- **O35. No stop for the child's trial.** Asked whether to stop after the weather lesson or go on, the owner said to go straight on, because this has to be finished today (16:18 Cairo). This replaces the stop in O25 for the lessons. One agent and one lesson at a time still hold, and an adult still listens to new Arabic before the child does (O28).
- **The exact lessons are found.** They are in the contents pages of the two Ministry books, in the owner's repository `Begoodboy`. The list, with book and sheet pages, is `handoff/lessons-list.md`. Both sheets cover the whole of term 1, which closes the older doubt about “Term 1 revision”.
- **O36. Three tools share the lessons** (voice call, 16:26 Cairo, “Yes, please”). Claude, Antigravity and ChatGPT, each on its own branch and in its own files, so that nothing gets mixed up. This replaces “one agent” in O25 and O35 for the lessons. Claude itself stays one agent in one thread. The split and the two briefs: `handoff/split/`.
- **Every new lesson is its own folder** in `midterm/lessons/`, found by the build by itself. That is what makes O36 safe: no two tools need the same file.
- **The older weather lesson was taken out** while its replacement is built, so nobody meets “many years” in it.
- **The owner's lesson index** (made with ChatGPT from Checkpoint 17) was compared with the question bank: it counts all 543 tasks, each exactly once, and nothing in it is missing from our list. Its advice to stop for the child's trial is older than O35.
- **Not said:** where the plan for the 15 games comes now.
- **O37. The recordings of Checkpoint 22 are good** (owner, 17:45 Cairo, after hearing the seven clips). **Vowel marks matter little in Social Studies:** no time on them there, and no lesson waits for them. Arabic lessons keep them.
- **O38. Other tools check finished lessons and only write down what they find** (owner, 17:47 to 17:58 Cairo): ChatGPT in its chat, because Codex ran out of credit, and Gemini (Neon). Claude checks every finding against the source and makes the change. Record: `check-decisions.md`.
- **Learn Mode's home page now has groups** (rules, spelling and writing, reading texts; land and weather, ancient Egypt, what Egypt has) and two buttons that jump to a subject, because it holds almost 40 lessons. The group follows from the lesson's order number, so a new folder falls into place by itself.
- **O39. The next round** (owner, 18:11 Cairo, “Like this. It's okay”): Claude finishes tests, the full check and Checkpoint 23. ChatGPT goes back to the book pages it skipped and checks `ss08` to `ss11`. Gemini checks the 12 texts. Antigravity writes a plan for the 15 games in `handoff/games-plan/`: which game fits which lesson, a review of the games, ideas for rewards. A plan only: the games stay as they are until the owner says go. This answers “not said” above.
- **O40. One sound review, at the very end, and finish the whole thing** (owner, 21:33 Cairo). This is the go for the games. It replaces “the games stay as they are until the owner says go” everywhere.
- **O41. The rewards are a clubhouse with quests** (owner's pick on the decision card, 21:36). Below the clubhouse is a garden for animals, built with blocks, “kind of a Minecraft implementation”. The older “do not build the shop” no longer holds.
- **O42. Missions inside the games** (owner, 21:38): related to each game, “like for example, solve two consecutive right answers”, to earn things.
- **O43. Four tools share this stage, and Claude leads** (owner, 21:38): Antigravity, ChatGPT, Gemini and Claude, so that Claude's usage lasts. Claude may take any decision, since the work is on branches.
- **O44. Merge all finished branches** (owner, 22:38 Cairo: “merge all the branches if they are done”). Everything from the nine tool branches is in Claude's branch, corrected, and that goes into `main` with Checkpoint 24. The adult's listening review, the real devices and the child's trial are still open.
- **O45. The repository is public and the game is a website** (the owner did both himself, night of 23 to 24 December): https://omargamal7.github.io/nile-city/. This replaces “keep the project private” everywhere. Nothing about the family goes into it.
- **O46. Do the whole review list without stops, and merge** (owner, 24 December, 02:11 Cairo: “you can just do it all if you think sane to do it”, “you don't need to stop for me for a review, just merge”). Every finding was checked in the code first. Record: `check-decisions.md`, fourth round.
- **Arabic wording changes wait for one yes at the end.** They were in one pull request and on the listening page. New uses of Arabic that was already in a lesson were made directly.
- **The website carries its recordings as separate files** (`midterm/web_build.py`). The page is 11 MB instead of 111 MB, so a tablet with little memory has less to hold, and a service worker keeps everything on the device. The file for download stays one file.
- **Tests run before anything is published** (`.github/workflows/pages.yml`). A failing test stops the publishing.
- **O47. Yes to all four Arabic wording changes** (owner, 24 December, 04:19 Cairo): the poem of the Nile, the flower shop, Marsa Matruh in Match Weather, the wheat card in Era Draft. The owner heard their three recordings. All other new recordings still wait for the one listening.
- **O48. The nine old branches of Antigravity, ChatGPT and Gemini are deleted** (owner, 24 December, 04:14 Cairo). Everything in them was in `main`.
- **O49. Separate the lessons from the games** (owner, 24 December): “I need to have an easy gate to put the second semester lessons and grade six lessons. So we need to separate the lessons from the games”. One term of one grade is a pack (`midterm/packs/`). No lesson or question changed. Coins, clubhouse and garden stay the same in every pack; lessons, exam marks and answered questions are kept for each pack (Claude's choice, easy to change). Seven games still hold their own questions, and two more only fit Grade 5, Term 1: `midterm/packs/README.md` lists them.
- **O50. Lessons and animations are apart** (owner, 25 December, 00:18 Cairo). The words stand in `lesson.json`, the pictures in `midterm/scenes/`. This holds for Science, Maths and every later lesson.
- **O51. Dot v2 (pull request 26) is the reference for the animations** (owner, 25 December, 15:24 Cairo). Art styles may differ from scene to scene. This ends the comparison of the six versions, pull requests 21 to 26. It is not a go for drawing the other scenes: that needs the owner's word.
- **O52. A wrong school key** (owner, 25 December, 17:29 Cairo): if exactly one answer is certainly right, use the right one. Nothing waits for a teacher, because there is no time to ask one. Where the sources disagree and no answer is certain, as with the cloud numbers in Science, the question stays unmarked. This replaces every older “ask the teacher” in these files.
- **O53. The common base for the animators** (owner, 25 December, 18:11 Cairo). Packages made of scenes, with `handoff/scene-contracts/registry.json`, are the only allocation. Every package has an independent reviewer, and its first, hardest scene is reviewed before the rest is drawn. The whole framework with its acceptance checklist is in `handoff/scene-contracts/framework.md`. The carrying in `columns` shows every piece. MA13 asks for the prime factorization, MA18 Fresh asks for the two rows. Pull requests 26, 27 and 28 were merged in that order. The other pilots (21 to 25) stay as history and are not merged. Drawing and giving out packages still wait for the owner.
- **O54. Who draws and who reviews** (owner, 25 December, 19:18 Cairo; replaces a first version of 19:14). Antigravity (Helium) has weather and flowers; Duet has seeds and life; Dot has numbers and lines; GPT-6.2 has areas and body; Gemini chat has stories. Claude reviews every package. Dot and Duet review each other, and one of them is the second reviewer of each first scene. Nobody approves their own work. Five first scenes run side by side: `water-cycle`, `seed-cups`, `columns-minus`, `area-cut`, `bars`. If Gemini chat has no real browser, its scenes are tested by others before they can pass. No animator's work is merged without the owner's yes. Lessons, narration and the 411 short texts are kept out of the drawing.
- **O55. The 410 short texts are approved** (owner, 26 December, 02:34 Cairo), with ten changes after a review by Dot and a comparison with the scenes. Lines changed because the picture showed something else: ma09, ma12, sc33 (two), sc61, sc72. For clear words: sc52a (two), sc53, sc93. The owner chose “lowest-power lens”, so the question at the start of sc52a says it too. Only 100 of the 410 are spoken: the words on buttons are never read aloud. A tap line is recorded only after its scene is finished.
- **The instruction files were checked on 25 December** after an audit by another tool. Each finding was compared with the repository first. Old briefs keep their text and got a line on top that says they are history.
