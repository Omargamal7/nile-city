# Brief for ChatGPT: three games

> **Finished in December 2026. History: do not start from this brief.** The text below is the one the tool received; its branches and folder names are old. Current work: `CLAUDE.md`, “START HERE”.

You bring three existing games of a learning game up to a new standard. The games work; what is missing is a layout that fits a phone, sound, nothing that gives the answer away, and pictures that show why an answer is right.

**Yours:** `midterm/games/plural-crafting.html`, `midterm/games/spot-the-foul.html`, `midterm/games/era-draft-league.html`. Nothing else, except your report.

Read `midterm/games/README.md` first: it has every call, the test and the rules. `midterm/games/penalty-shootout.html` is the finished example. Do them one after the other in this order, and push after each one.

**For each game:** the slim bar in place of the headers; picture, question and all answers on one screen at 360×640; the lesson round; sound on; the first answer reported; the explanation and the next button in view.

- **Plural Crafting** (singular, pair, plural of Arabic words). The badge at the top names the kind of plural and so gives the answer away on levels 1 and 3: show it only after the answer. In the first question the wording of the badge does the same. **Movement:** the word block and the ending block slide together and click into one word. For a broken plural the word breaks apart and its letters come back in the new form. A wrong ending bounces off. Use only words that are already in that question.
- **Spot the Foul** (Arabic spelling: the hamza). The court picture is almost off the screen on a phone. The label “FREE-THROW HAMZA LINE” touches the edge: move or remove it. **Movement:** after the answer the referee holds up the word and the hamza itself jumps to its place: onto the alif, under it, onto the line, or away. Mark that letter in the word. Where the rule says to put a sound in front to test the word, show the small extra letter sliding in front of it, but only with letters that the question already uses.
- **Era Draft League** (ancient Egypt in time order). Four score boxes and a large header push the card down. **Movement:** the card flies to its own shelf on a small time line above the question (before history, ancient Egypt, Ptolemies, Romans, Islamic Egypt: take the names from the game's own options, in the order the game's own data gives them), and the cards of this round stay there as small pictures. A wrong pick flies to the wrong shelf, shakes, then goes to the right one.

The test is `python3 midterm/qa/gametest.py <game> <folder>`. Look at the pictures it makes. If you can't look at pictures, say so in the report, and measure with `getBoundingClientRect` in Chrome instead.

## How to work
1. Base: branch `cli/project-thread-dj7p8n`, commit `295177d416`. Make your own branch from it, chatgpt/games. The computer has little free space, so take a small copy without the recordings:
```
git clone --depth 1 --filter=blob:none --sparse -b cli/project-thread-dj7p8n https://github.com/omargamal7/nile-city.git ~/nile-games
cd ~/nile-games
git sparse-checkout set --no-cone "/*" "!/midterm/audio/" "!/midterm/paper/" "!/*.html" "!/*.zip" "!/handoff/review/"
git switch -c chatgpt/games
```
2. Change only the files listed under “Yours”. Another tool works on the others at the same time.
3. Do not build the whole game (110 MB). The tests below do not need it.
4. Commit after every finished part and push at once, because any tool can run out of credit. Never push to `main` or to another branch, and never merge.
5. Keep the project private. Nothing about the family goes to any outside service.
6. When all is done, push, and write `handoff/built/chatgpt.md`: what is done, the test lines, what you doubt, what is left. Then stop.

## Rules that never bend
- **No guessing.** Never change an Arabic word, a question, a right answer or a source line. Never write new Arabic. Doubts go into the report.
- Works offline: no network, no library, no `eval`, no new media files. Drawings are inline SVG or canvas.
- Chrome on Android and Linux only: a Nothing Phone 2, a Lenovo Tab M10 HD 2nd Gen (a slow tablet), another 10-inch tablet, a laptop. Touch and mouse. Buttons at least 44 pixels high. `prefers-reduced-motion` gets still pictures that show the same thing.
- The player is about ten, thinks in English, likes football, basketball and building games. English text is short, plain and warm. Never “failed”, never a loss, never a countdown.
- One agent, no parallel agents.

