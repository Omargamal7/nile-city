# Brief for Gemini: is every explanation true?

> **Finished in December 2026. History: do not start from this brief.** The text below is the one the tool received; its branches and folder names are old. Current work: `CLAUDE.md`, “START HERE”.

After each answer the games show the child why it is right, in English and Arabic. You check those explanations against his school books. You fix nothing. Text work only; you need no pictures.

**Yours:** `handoff/built/facts.md` and the report `handoff/built/gemini-2.md`. Nothing else.

## What to read
In `midterm/games/`: `match-weather-report.html`, `egypt-treasure-map.html`, `era-draft-league.html`, `tryouts.html` (Social Studies and Arabic), then `penalty-shootout.html`, `plural-crafting.html`, `spot-the-foul.html` (Arabic). Each has its questions as a list near the end of the file, with `prompt`, `options`, `answer`, `hint`, `hintAr` or `foulRule`, and a source line. Leave the two science games out.

Also `midterm/coreGames.js`, only the lines a child reads.

## What to check it against
- `midterm/Social-Studies.pdf`, `midterm/Social-Studies-Key.pdf`, `midterm/Arabic.pdf`: the school's revision sheets and the key. **The printed key wins.**
- The Ministry books in `~/Begoodboy` on this computer (Arabic and Social Studies, B01). Read them, change nothing there. The text layer of the Arabic one is damaged throughout (100 of the first 100 pages): never use it as proof. For Arabic rules use the revision sheet and its key, and leave the rest open.

If a file has no readable text for you, write that down and leave the rows that need it open. Never fill a gap from memory.

## What to write
`handoff/built/facts.md`, one table per game: game · question id · what the child reads · what is wrong or not in the books · the page and its words · **wrong**, **doubtful** or **not in the books**. Only rows with something to say, and a count of the questions you checked per game at the top. Look for:
1. a right answer that differs from the printed key or the book;
2. an explanation that is false, too broad, or says more than the source;
3. an English line that means something else than the Arabic one;
4. a page number that is not where the source line says.

**Weather and climate:** the book says weather is a short time (a day, a week, a month) and climate a long time (a season or a year). That is right here. Never mark it as wrong.

## How to work
1. Base: branch `cli/project-thread-dj7p8n`, commit `9238c13d50`. Make your own branch from it, gemini/facts. The computer has little free space, so take a small copy without the recordings:
```
git clone --depth 1 --filter=blob:none --sparse -b cli/project-thread-dj7p8n https://github.com/omargamal7/nile-city.git ~/nile-facts
cd ~/nile-facts
git sparse-checkout set --no-cone "/*" "!/midterm/audio/" "!/midterm/paper/" "!/*.html" "!/*.zip" "!/handoff/review/"
git switch -c gemini/facts
```
2. Change only the files listed under “Yours”. Other tools work on the rest at the same time.
3. Do not build the whole game (110 MB).
4. Commit after every finished part and push at once, because any tool can run out of credit. Never push to `main` or to another branch, and never merge.
5. Keep the project private. Nothing about the family goes to any outside service.
6. When all is done, push, and write `handoff/built/gemini-2.md`: what is done, the test lines or counts, what you doubt, what is left. Then stop.

## Rules that never bend
- **No guessing.** Never change an Arabic word, a question, a right answer or a source line. Never write new Arabic. Doubts go into the report.
- One agent, no parallel agents.
