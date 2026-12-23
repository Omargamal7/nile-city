# Brief for ChatGPT: Team Doctor

**Not needed any more (23 December, 22:55 Cairo): Antigravity finished Team Doctor. Do not send this.**

One more game, the same work as your first three. It was on Antigravity's list and moves to you, because you are free.

**Yours:** `midterm/games/team-doctor.html`, and the report `handoff/built/chatgpt-2.md`. Nothing else.

`midterm/games/README.md` has every call, the test and the rules. Your own `spot-the-foul.html` is a good example.

- **The slim bar** in place of the headers; picture, question and all answers on one screen at 360×640; the lesson round; sound on; the first answer reported; the explanation and the next button in view.
- **Layout:** the body picture is off the screen on a phone. Show it beside or above the question.
- **Movement:** after the answer the right place on the body lights up and does its job (the heart beats, the lungs fill, the knee bends, the stomach works on the food). Decide the picture **by the question's id**, in a small table, never by searching for words in its text. A picture that says something the book does not say is worse than no picture.
- **After the answer the picture must still be on the screen** together with the explanation at 360×640 and 390×664. If there is no room, hide the wrong answers he did not choose. `body.said` is set by `club.answer` and taken away by `club.ask`, so CSS can do it.
- **Giveaways:** `handoff/built/giveaways.md` has nine rows for `team-doctor.html`. Put the safer English wording in. Where the right answer is much longer than the others, only report it.

The test: `python3 midterm/qa/gametest.py team-doctor <folder>`. Look at the pictures, also after an answer and with movement on.

## How to work
1. Base: branch `cli/project-thread-dj7p8n`, commit `9238c13d50`. Make your own branch from it, chatgpt/team-doctor. The computer has little free space, so take a small copy without the recordings:
```
git clone --depth 1 --filter=blob:none --sparse -b cli/project-thread-dj7p8n https://github.com/omargamal7/nile-city.git ~/nile-doctor
cd ~/nile-doctor
git sparse-checkout set --no-cone "/*" "!/midterm/audio/" "!/midterm/paper/" "!/*.html" "!/*.zip" "!/handoff/review/"
git switch -c chatgpt/team-doctor
```
2. Change only the files listed under “Yours”. Other tools work on the rest at the same time.
3. Do not build the whole game (110 MB).
4. Commit after every finished part and push at once, because any tool can run out of credit. Never push to `main` or to another branch, and never merge.
5. Keep the project private. Nothing about the family goes to any outside service.
6. When all is done, push, and write `handoff/built/chatgpt-2.md`: what is done, the test lines or counts, what you doubt, what is left. Then stop.

## Rules that never bend
- **No guessing.** Never change an Arabic word, a question, a right answer or a source line. Never write new Arabic. Doubts go into the report.
- Works offline: no network, no library, no `eval`, no new media files. Drawings are inline SVG or canvas.
- Chrome on Android and Linux only: a Nothing Phone 2, a Lenovo Tab M10 HD 2nd Gen (a slow tablet), another 10-inch tablet, a laptop. Touch and mouse. Buttons at least 44 pixels high. `prefers-reduced-motion` gets still pictures that show the same thing.
- The player is about ten, thinks in English, likes football, basketball and building games. English text is short, plain and warm. Never “failed”, never a loss, never a countdown.
- One agent, no parallel agents.
