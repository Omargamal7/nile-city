# Resume here

For an agent who has never seen the conversation. Written on 22 December 2026, while the fifth agent was still working.
Read this, then `CLAUDE.md`, `ROADMAP.md`, `handoff/HANDOFF.md`. The reasons for everything are in `handoff/review/decisions-log.md`.

## Goal
A full review of Nile City, animation first. **The game must not change until the owner says go.** The learner is about ten, thinks in English and is weak in school Arabic. The owner wants, in this order:
1. Two final storyboards for the explanations: المثنى and الطقس والمناخ.
2. A plan for animating the 15 games, with one shared style.
3. The first three changes, and what the owner must decide.

## Finished
| What | Where |
|---|---|
| My review, every claim checked | `review/claude-review.md` |
| The method and the first Arabic storyboard | `review/method-and-storyboards-draft.md` (its weather half is out of date) |
| The weather storyboard, corrected after page 22 of the Ministry book | `review/weather-storyboard-draft-2.md` |
| Four independent reviews, word for word. **Never repeat them** | `review/reviewers/` |
| All 170 criticisms, numbered | `review/fifth-agent/criticisms-list.md` |
| Page 22 of the Ministry book, the answer guide and their rules | `reference/` |
| Check-in ZIPs 18 and 19, sent | `CHECKPOINTS.md` |

## Left
1. **The fifth agent** compares the four reviews and writes the final storyboards. It was running when this was written.
2. Check its work, send ZIP 20 with a check-in, then **stop**.
3. Only after the owner says continue: the 15-games plan. A script is in `review/next-stage/`, but **do not run it as it is**: it starts eight agents on Max. Propose a smaller version first, starting with the five games that follow the two explanations.
4. The first three changes, the owner's decisions, and a plain-language summary: the two storyboards, what the reviewers changed and why, the 15-games plan, the first three changes, what the owner must decide.

## Exact next step
Look in `review/fifth-agent/output/`.
- **If `final-storyboards.md` is there:** check it. Run `review/fifth-agent/verify_final.py` (fix its folder paths first, they point to a temporary folder). Read every line about time against page 22. Look at the Arabic on the printed pages. Copy it to `review/final-storyboards.md`. Add row 20 to `CHECKPOINTS.md`, make `Nile-City-Checkpoint-20.zip`, send it with a check-in, then stop.
- **If it is not there, or it is half done:** tell the owner, then run **one** agent with `review/fifth-agent/brief.md`. It must continue from any file already in `output/`. Do not repeat the four reviews.

## The owner's rules
- **The game stays unchanged** until the owner says go. Write only in `handoff/`.
- **Stop before each new stage,** and whenever the next work needs a different level. Say: the next stage, the effort level it needs, Ultracode on or off, and why in one sentence. The owner switches it, then says continue.
- **One agent where one is enough.**
- **Save findings and decisions at once,** with the reason. After a usage limit, continue from the saved files.
- **Check-in after each finished step, and before and after each workflow:** Done, On track? (against `ROADMAP.md`), Doubts, Need from me. If something is off track, stop and ask.
- **A ZIP after each finished piece:** `Nile-City-Checkpoint-20.zip`, then 21 and so on. Never overwrite one. During the review pack only the new files in `handoff/` and the test scenes. Once building starts, pack the full source and the playable game. Parts under 20 MB. Test that it opens. Send it with its SHA-256 and two lines: what is new, what is next. List it in `CHECKPOINTS.md`.
- **The explanations:** pure explanation before the games, never a 16th game. The core idea in 3 screens or fewer and about 2 minutes. Animated, and every movement teaches. He cannot pass by guessing. The Arabic grows step by step. They lead to him writing the school answer. The school question and the next-day check come after the game. Cut what does not teach the one idea.
- **No coins, shop, characters or rooms yet.**
- **Sources, in order:** the revision sheet and its key, then page 22 of the Ministry book, then the answer guide as support only. Never add the guide's questions to Exam Mode. If they disagree, list it and ask. Never choose silently.
- **Weather and climate:** weather is a short time (a day, a week or a month). Climate is a long time (a season or a year). Teach "short time" and "long time" in the sheet's wording. Never mark "a season or a year" as wrong. Keep the wall. Never say climate must be "many years". Say the longer we record, the clearer the pattern. Match Weather's definition stays.
- **No guessing.** Every claim needs a file, a page, a test or an official or community source. Mark what cannot be confirmed. Never invent Arabic or a school answer.
- **A library,** if one is ever chosen: check its current documentation and its licence, and bundle it for offline use.
- **Private:** no child's name or school's name in any file, and nothing about the family sent to outside services. In Film Studio write "the lead character".
- **Plain, short language** for the owner.

## Main decisions so far
- **How it moves:** the browser's own animation tool and the drawings already in the game. No library, 0 KB. The voice is the clock. Only moving, scaling and fading.
- **The method:** puzzle, switch, solve. Then the matching game, then the school question, then another day.
- **The wall:** one whole season, one square for each day. The word changes from الطقس to المناخ between "a month" and "the whole summer", where the book draws the line.
- **Long form for the written answer:** «وعلامة نصبه الياء». The Arabic sheet prints that pattern itself on p. 22.
- **Reviewers' points I checked and found right:** he can be right by the word's place alone, so every child should build both "the books arrive" and "you buy the books". The names must not move on screen, because that showed a wrong sentence. "This week" must be all sunny on the winter pitch, or one week already gives the answer. He should write the school line one strip at a time.

## Open, for the owner or a teacher
- «إلى المديرين» on p. 18 has no vowels: two principals or many? The question bank says two (`ar18.json` and `ar19.json`, item 1).
- Social Studies p. 7, question 8, item 1: is the bank's short answer enough, or the key's two full definitions?
- Where Kit Room and Match Weather should start and stop for this lesson. Any such change to a game needs its own yes.
- New Arabic recordings need a person's ear. Nothing was tested on a real phone, on Safari or with the child.

## Do not use
`review/test-scenes/test-scene-2.html` is out of date. For 1.8 seconds it shows a wrong Arabic sentence, and it still says climate is many years. Do not show it to the child. A repair is half done in `review/test-scenes/repair/` and is not tested.
