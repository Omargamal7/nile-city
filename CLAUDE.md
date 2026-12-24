# Nile City handoff

## START HERE (updated 24 December 2026)
If anything below or in another file disagrees with this block, this block wins.

1. **Read `handoff/RESUME.md` first.** It says what is finished and the exact next step.
2. **The review and both final storyboards are finished.** Never repeat the review, and never rerun the four reviewers. The last section of `handoff/HANDOFF.md` is history.
   - The final storyboards for المثنّى and الطقس والمناخ: `handoff/review/final-storyboards.md`. They win over every older draft and over the two briefs in ROADMAP.md.
   - In the same folder: every spoken line (`final-voice-lines.json`), every Arabic phrase with its source (`final-arabic-list.json`), and what the reviewers changed and why (`what-the-reviewers-changed.md`).
   - Readable copies of the games, checks and the voice script: `handoff/tools/README.md`. Look there before you make a tool of your own.
3. **Weather and climate follow page 22 of the Ministry book.** Weather is a short time (a day, a week or a month). Climate is a long time (a season or a year). Never say climate must be "many years", and never mark "a season or a year" as wrong. This replaces every older "many years" line, including the weather half of `handoff/review/method-and-storyboards-draft.md`.
4. **Do not run `handoff/review/next-stage/games-workflow.js` as it is.** It starts eight agents on Max. Before any run with more than one agent, tell the owner how many agents, which effort level and why, then wait for a yes.
5. **Order of work (owner, 23 December, 16:18 Cairo, newest):** the Arabic pair lesson, then the weather lesson, then straight on to the other lessons of both revision sheets (all built). No stop for the child's trial and no stop between lessons. The lessons and their order are in `handoff/lessons-list.md`. **The games are open since 23 December, 21:33 Cairo** (“we need to finish the whole thing”): repairs, a door from every lesson to its game, and a clubhouse with missions and a garden. RESUME.md says what is done and who builds what.
   **Three tools share the lessons (owner, 23 December, 16:26 Cairo):** Claude, Antigravity and ChatGPT, each on its own branch and in its own files. Since the evening they build parts of the games stage. Who owns what is in `handoff/split/the-split.md`. Never edit a file that another tool owns. Claude itself still works as one agent in one thread. Every lesson after the pair lesson is one folder in `midterm/packs/g5t1/lessons/`; how to write one is in `midterm/packs/LESSONS.md`.
6. **Before each new stage, check the instruction files against each other** (this file, ROADMAP, HANDOFF, RESUME, decisions-log, and any brief or script about to run). When a rule changes, fix every file that states the old one in the same step.
7. **Vowel marks matter little in Social Studies** (owner, 23 December, 17:45 Cairo). Arabic lessons keep them.
8. Do not show the child `handoff/review/test-scenes/test-scene-2.html`. It has a wrong Arabic sentence.
9. **Lessons and games are apart** (owner, 24 December). Everything of one term of one grade is a pack in `midterm/packs/`; Grade 5, Term 1 is `midterm/packs/g5t1/`. A new term or grade is a new folder there: `midterm/packs/README.md`. New lessons (Science, Maths and all later ones) also keep their words apart from their animations: `lesson.json` and `midterm/scenes/` (owner, 25 December): `midterm/scenes/README.md`. Older files name the old places: `midterm/lessons`, `bank`, `audio`, `pilot`, `paper`, `routes` and the PDFs are now inside `midterm/packs/g5t1/`.

Then read ROADMAP.md. The family wants the child to understand and explain two ideas, then write the school answer in Arabic. English is his strongest language. Practical sports and building examples help.

This is **Checkpoint 26**: Checkpoint 17 with the new lessons for both revision sheets (`midterm/pair.js` and one folder each in `midterm/packs/g5t1/lessons/`, all 37 built), the 15 games repaired (`midterm/games/`, `midterm/coreGames.*`) and the clubhouse with garden and missions (`midterm/clubhouse/`). Checkpoint 21 still holds the old weather lesson with “many years”, so do not show that file to the child. The scope is the explanations for both revision sheets (phases 1, 2 and 4), subject to the owner's directions. The merged list of five reviews is worked through (`handoff/review/check-decisions.md`, fourth round): do not start another review. Preserve the rest of the game, all revision questions, local progress and offline audio. Work in the source files described in README.md. Check the printed sheet and key before changing the wording of a school question. Keep new teaching examples separate from exam material.

`python3 build.py --verify-17` only matches the untouched Checkpoint 17 (commit `1e6aeac` on `main`). Since the pair lesson, the build differs on purpose. After edits run `python3 build.py`, update the tests as appropriate and test both versions. Report what still requires a child's trial. The owner lifted the stop for that trial on 23 December, for the lessons only. The rewards belong to the games: lessons and Exam Mode stay free of coins. The owner made the repository public on 23 December 2026, and every merge into `main` publishes the website after its tests. So never write anything about the family, a school name or a password into it.

## Added at handoff to Claude
Read handoff/HANDOFF.md after ROADMAP.md for background. RESUME.md says what to do now.

- Three parts: explanation pilots, 15 games, 543 revision tasks. The pilots are pure explanation and come before the games. The 15 games are the foundation of the play.
- The learner is about ten, thinks in English and is weak in school Arabic.
- His devices run Android and Linux only (Nothing Phone 2, Lenovo Tab M10 HD 2nd Gen, one more 10-inch tablet, a MacBook Air with Linux). Test in Chrome. No macOS, Safari, iPhone or iPad work.
- The finished game must work offline on phone, tablet and laptop, by touch and by mouse, with prefers-reduced-motion. Bundle any library. No CDN or network calls.
- Never invent a school answer or an Arabic reading. Check the PDFs in midterm/packs/g5t1/ and flag doubt.
- Coins, missions, clubhouse and garden (phase 5) are built since 23 December, by the owner's choice. Only the games pay. The rules are in `midterm/clubhouse/bank.js`.
- **One sound review, at the very end** (owner, 23 December, 21:33): keep every new recording for one listening page. The child hears nothing new before it.
- Save a downloadable ZIP at every checkpoint.
- Built HTML files are mostly base64. Never read them whole.
