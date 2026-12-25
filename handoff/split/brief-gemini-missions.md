# Brief for Gemini: the missions, and questions that give the answer away

> **Finished in December 2026. History: do not start from this brief.** The text below is the one the tool received; its branches and folder names are old. Current work: `CLAUDE.md`, “START HERE”.

You write the missions of a learning game, and you check its questions for places that give the answer away. Text work only; you need no pictures.

The owner's words: “we need some missions within the game … missions to earn stuff … to make it more tempting … related to the games, like for example, solve two consecutive right answers.”

**Yours:** `midterm/clubhouse/missions.json`, and the folder `handoff/built/`. Nothing else.

## Part 1: about 80 missions
Write them into `midterm/clubhouse/missions.json`. Two examples stand there now. One mission is one line:
`{"id":"pen-row-3","game":"penalty-shootout","kind":"row","n":3,"title":"Hat-trick","tell":"Score 3 in a row in Penalty Shootout.","give":{"coins":15,"thing":"match-ball"}}`

| Field | Meaning |
|---|---|
| `id` | small letters, digits and `-`, each once, never changed later |
| `game` | one of `penalty-shootout`, `plural-crafting`, `spot-the-foul`, `kit`, `mine`, `film` (Arabic), `match-weather-report`, `egypt-treasure-map`, `era-draft-league`, `egypt`, `glitch`, `pilot` (Social Studies), `build-a-baller`, `team-doctor` (Science), `cafe` (Maths), or `*` for any game |
| `kind` | `row`: n right answers in a row without help · `right`: n right first answers in all · `fix`: n questions right that he once missed · `recall`: n questions right again on a later day · `round`: n whole rounds · `games`: n different games on one day (only with `*`) |
| `n` | how many. Look up how many questions the game has: a mission must be possible. `kit`, `mine`, `egypt`, `glitch`, `film`, `cafe` and `pilot` are short games, so keep n at 5 or less for `row` there |
| `items` | optional: only these question ids count. The ids are in `midterm/games/<game>.html`. Use it for missions about one topic, such as the seasons or the desert |
| `daily` | optional, `true`: it starts again every day. About 10 of these, all easy, coins only |
| `give` | `coins` 5 to 60, and for about half of them one `thing` from `midterm/clubhouse/things.json`, with `"many":4` for blocks |
| `title`, `tell` | English for a ten-year-old who loves football, basketball and building. `title` at most 24 letters, `tell` at most 70. `tell` says exactly what to do |

Make a good climb: every game starts with a mission he can finish in his first two minutes (two in a row, n=2), then harder ones. At least five for each of the 15 games and about ten for `*`. Every animal in `things.json` can be earned by some mission. `recall` and `fix` give the most, because coming back is what helps him remember. Nothing about speed, nothing with a deadline, nothing he can lose, no school answer in the text.

Write `handoff/built/check_missions.py` (plain Python) that checks all of this: ids once, games and things exist, items exist in that game, lengths, n possible, every animal earned, five for each game. Run it and put its last lines into the report.

## Part 2: places that give the answer away
Read the questions of these files: `midterm/games/plural-crafting.html`, `spot-the-foul.html`, `era-draft-league.html`, `match-weather-report.html`, `egypt-treasure-map.html`, `build-a-baller.html`, `team-doctor.html`, `tryouts.html`. For each question look at what he sees **before** he answers: the question, its English line, its tip, labels, the answers' order and length. Write the ones where that text names or clearly gives away the right answer into `handoff/built/giveaways.md`, a table: game, question id, the exact words, why, and an English wording that doesn't. Never change the games yourself; other tools own them. Never reword Arabic: only say that it gives the answer away. An English translation of the question is not a giveaway by itself. Leave out what is only a matter of taste.

## How to work
1. Base: branch `cli/project-thread-dj7p8n`, commit `295177d416`. Make your own branch from it, gemini/missions. The computer has little free space, so take a small copy without the recordings:
```
git clone --depth 1 --filter=blob:none --sparse -b cli/project-thread-dj7p8n https://github.com/omargamal7/nile-city.git ~/nile-missions
cd ~/nile-missions
git sparse-checkout set --no-cone "/*" "!/midterm/audio/" "!/midterm/paper/" "!/*.html" "!/*.zip" "!/handoff/review/"
git switch -c gemini/missions
```
2. Change only the files listed under “Yours”. Another tool works on the others at the same time.
3. Do not build the whole game (110 MB). The tests below do not need it.
4. Commit after every finished part and push at once, because any tool can run out of credit. Never push to `main` or to another branch, and never merge.
5. Keep the project private. Nothing about the family goes to any outside service.
6. When all is done, push, and write `handoff/built/gemini.md`: what is done, the test lines, what you doubt, what is left. Then stop.

## Rules that never bend
- **No guessing.** Never change an Arabic word, a question, a right answer or a source line. Never write new Arabic. Doubts go into the report.
- Works offline: no network, no library, no `eval`, no new media files. Drawings are inline SVG or canvas.
- Chrome on Android and Linux only: a Nothing Phone 2, a Lenovo Tab M10 HD 2nd Gen (a slow tablet), another 10-inch tablet, a laptop. Touch and mouse. Buttons at least 44 pixels high. `prefers-reduced-motion` gets still pictures that show the same thing.
- The player is about ten, thinks in English, likes football, basketball and building games. English text is short, plain and warm. Never “failed”, never a loss, never a countdown.
- One agent, no parallel agents.

