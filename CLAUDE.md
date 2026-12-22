# Nile City handoff

## START HERE (updated 22 December 2026, evening)
If anything below or in another file disagrees with this block, this block wins.

1. **Read `handoff/RESUME.md` first.** It says what is finished and the exact next step.
2. **The review is finished.** Never repeat it, and never rerun the four reviewers. "Do now" in `handoff/HANDOFF.md` is history.
3. **Weather and climate follow page 22 of the Ministry book.** Weather is a short time (a day, a week or a month). Climate is a long time (a season or a year). Never say climate must be "many years", and never mark "a season or a year" as wrong. This replaces every older "many years" line, including the weather half of `handoff/review/method-and-storyboards-draft.md`.
4. **Do not run `handoff/review/next-stage/games-workflow.js` as it is.** It starts eight agents on Max. Before any run with more than one agent, tell the owner how many agents, which effort level and why, then wait for a yes.
5. **The game stays unchanged until the owner says go.**
6. **Before each new stage, check the instruction files against each other** (this file, ROADMAP, HANDOFF, RESUME, decisions-log, and any brief or script about to run). When a rule changes, fix every file that states the old one in the same step.
7. Do not show the child `handoff/review/test-scenes/test-scene-2.html`. It has a wrong Arabic sentence.

Then read ROADMAP.md. The family wants the child to understand and explain two ideas, then write the school answer in Arabic. English is his strongest language. Practical sports and building examples help.

This is the **Checkpoint 17 baseline**. The next scope is phases 1 and 2 only, subject to the owner's directions. Preserve the rest of the game, all revision questions, local progress and offline audio. Work in the source files described in README.md. Check the printed sheet and key before changing the wording of a school question. Keep new teaching examples separate from exam material.

Run `python3 build.py --verify-17` before changes. After edits run `python3 build.py`, update the tests as appropriate and test both versions. Report what still requires a child's trial. Stop for that trial before expanding to more lessons or building the shop. Keep the project private.

## Added at handoff to Claude
Read handoff/HANDOFF.md after ROADMAP.md for background. RESUME.md says what to do now.

- Three parts: explanation pilots, 15 games, 543 revision tasks. The pilots are pure explanation and come before the games. The 15 games are the foundation of the play.
- The learner is about ten, thinks in English and is weak in school Arabic.
- The finished game must work offline on phone and tablet, by touch, with prefers-reduced-motion. Bundle any library. No CDN or network calls.
- Never invent a school answer or an Arabic reading. Check the PDFs in midterm/ and flag doubt.
- Coins, shop, character and room are phase 5. Do not build them yet.
- Save a downloadable ZIP at every checkpoint.
- No child's name or school's name in any file.
- Built HTML files are mostly base64. Never read them whole.
