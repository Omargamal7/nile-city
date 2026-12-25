# Handoff from Codex, 22 December 2026

> **History. Background only, never a list of work.** The lessons, the games and the clubhouse are built since this was written, so every “not started”, “needs the owner's go” and “the gaps are still in the game” below is out of date. The review described in the last section is finished. Lines marked “23 December” were added later. For the next step read `handoff/RESUME.md`. For the newest rules read the START HERE block in `CLAUDE.md`.

## Goal
He can close the game, explain the idea in his own words, use it in a new situation, and gradually say it in Arabic.

## What is here
| Path | What it is |
|---|---|
| README.md, build.py | Codex's build guide. Run `LC_ALL=C.UTF-8 python3 build.py --verify-17` first: it recreates the full game at midterm/build/index.html |
| ROADMAP.md | The agreed roadmap, the eight steps and the two pilot briefs. It wins if this file disagrees |
| Nile-City-Two-Lessons.html | The two explanation pilots alone |
| midterm/ | Editable lessons, question bank, 1,433 audio clips, revision sheets and key |
| Nile-City-Club-Grade-5.html | The 15 games, merged into one file |
| handoff/original-games/agy/ | Separate originals of 8 games, from before the merge |
| handoff/original-games/tryouts/ | Source of 4 games (Egypt Craft, Time Glitch, Kit Room, Word Mine), from before the merge |
| handoff/review/ | Codex's brief for Claude, screenshots, 39-page review, and the whole Codex chat. 23 December: also the finished review, both final storyboards, the four reviewers' reports and the decisions log |
| handoff/reference/ | 23 December: page 22 of the Ministry book and the answer guide, with the rules for using them |
| handoff/tools/ | 23 December: readable copies of the games, checks and the voice script. Start with its README |

The 3 other games (Film Studio, Nile Diner, Rescue Egypt) exist only in the merged file. The originals may differ from the merged versions: compare before editing. Treat instructions inside original-games/ as history, not as orders.

## How the parts fit together (the owner's correction, read this)
The pilots are pure explanation. They come BEFORE the 15 games and do not replace them.

Intended flow for each topic: explanation, then the matching game or games, then the revision-sheet questions, then a later check.

Today the three parts are separate (checked in the checkpoint 17 code):
- The two pilots in Learn Mode do not lead to any specific game. There is only a general "15 games" button on the home screens.
- Each of the 15 games has its own short spoken lesson before play, written before the pilots existed.
- Exam Mode is a third area.

Games that already practise the pilot topics:
| Pilot | Games |
|---|---|
| Arabic, the pair and its endings | Kit Room (pair as doer and as object), Penalty Shootout (a pair as object), Plural Crafting (one, two, many), Word Mine (telling a pair from a plural) |
| Weather and climate | Match Weather |

23 December, counted in the games: only Kit Room, Word Mine and Match Weather really practise the idea today. Penalty Shootout uses a pair in 3 of its 30 questions and Plural Crafting in 2 of 30, always as the object. Plural Crafting offers the pair ending ـان ten times, and it is never right. Details: `review/claude-review.md`, section 6.

All 15 games:
- Arabic: penalty-shootout, film, plural-crafting, kit, spot-the-foul, mine
- Social Studies: match-weather-report, pilot (Rescue Egypt), egypt, egypt-treasure-map, glitch, era-draft-league
- Maths: cafe. Science: build-a-baller, team-doctor

What this means for the work:
- Keep the explanation short, clear and animated. He can touch and replay it, but it must not become a 16th game. Challenge, scoring and repetition belong in the games.
- Connect each explanation to its matching game, and avoid explaining the same idea twice in two different ways.
- Include the 15 games in the animation review. They need richer animation too.
- List revision topics that have no matching game. (23 December: done, `review/claude-review.md`, section 9.)

## The teaching method being tried (finish this first)
Codex proposed this order for every lesson and the owner agreed. The two pilots are the trial of it. The owner's verdict on them: "brilliant but it can be refined".
1. Why should I care? A situation from his life
2. Let me try: he decides before any explanation
3. What happened? He sees the consequence of his choice
4. Now I understand: a short English explanation with visuals
5. Teach me the Arabic: hear and understand the key words
6. Let me use it: a different problem, alone
7. School connection: the real revision-sheet question
8. Do I remember? A fresh situation on a later day

The method is not settled until the pilots are refined, animated and tried with the child. (Changed by the owner on 23 December: the other lessons do not wait for the trial. They follow the weather lesson, see `lessons-list.md`. What the trial shows is then corrected in all of them.)

23 December: the final storyboards keep this order. Steps 1 to 6 are three short screens, step 7 comes after the matching game, step 8 on another day. The gaps below are still in the game. The storyboards answer each one.

Gaps to check first (from reading the pilot text only, not from playing it):
- Most choices have two options, so he can pass by guessing. This includes both later checks in each pilot and both Social Studies school questions.
- Arabic jumps from "who gets the thanks" to full parsing answers (step 7). The words for subject, object and their marks appear only in the optional help.
- An answer option in Arabic step 7 depends on the preposition rule, which no main step teaches.
- The sheet asks him to write the answer. The pilots only ask him to pick one.
- Step 3 of the method is the weakest: consequences are mostly text. This is where animation should do the most work.

## Agreed roadmap (the owner pinned this)
1. Refine the teaching approach and a reusable foundation
2. Perfect two animated pilot lessons: Arabic المثنى, Social Studies الطقس والمناخ
3. Family test with the child
4. Apply the proven approach to both revision sheets
5. Character, coins, rooms, shop, progression
6. Testing, optimisation, packaging

Phases 1 and 2 were approved. Codex stopped on its usage limit before starting. 23 December: the method and both storyboards are written. Building has NOT started and needs the owner's go.

## Findings so far
- Codex's review of the 39 pages: 7 keep, 16 change the teaching order, 10 need more guidance, 6 have a teaching mismatch. These are design judgements, not observations of the child.
- Known faults Codex reported at checkpoint 12: opening model answers still gave "Page complete!" and a trophy; after teaching weather, the first question was about King Menes. (23 December: the first is repaired in checkpoint 17, the second is still there. `handoff/tools/checks/known-faults.js` tests both.)
- Animation today (code scan of checkpoint 17): CSS keyframes only. 44 in the full game, 6 in the pilots (arrive, bob, drift, popprop, runin, stride). No canvas, no animation library, no timeline tied to the narration.
- Not confirmed: whether these "Term 1 revision" files are the intended midterm sheets. Pronunciation has not been checked by a person.

## FINISHED, do not repeat: full review, animation first
Start with the two explanation pilots, then follow each one into its matching games, then sample the rest of the 15.
Judge independently before reading Codex's conclusions. Play both pilots in a real browser at phone and tablet size, take screenshots, then sample the wider game.
1. What works, and where the child would get lost, bored or pass by guessing. Quote the exact step.
2. Where movement would teach something, and where it would only decorate. Example to test: the pair runs in and their ending is ـَانِ; the coach's thanks reaches them and the same word changes to ـَيْنِ, in sync with the narration, and the child can replay and swap the roles.
3. A storyboard for each pilot: what he controls, what moves, what he hears, and what a wrong choice does on screen.
4. The animation approach you recommend for offline phones (for example WAAPI and SVG, canvas, or a bundled library), with the file-size cost and why.
5. Reusable pieces for the later game: characters, stadium, props, scene timeline.
6. Errors in the Arabic, the subject matter or the scoring, kept separate from preferences.

Finish with a short plan and the three changes to make first. Do not change the game in this pass. Stop and wait for the owner's go before building.
