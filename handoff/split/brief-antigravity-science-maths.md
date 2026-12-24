# Brief for Antigravity: the moving scenes for Science and Maths

You bring 66 written explanations to life, 29 for Science and 37 for Maths, in Nile City, a learning game that runs in the browser. The words are finished and the owner approved them on 24 December. **Your part is how they look and move.**

## Lessons and animations are apart
The owner's rule (25 December, 00:18 Cairo): “from the beginning separate the lessons from the animation for future lesson switch.”
- **A lesson** is a file with words, numbers and questions: `lesson.json`. Claude writes it. You read it and never change it.
- **A scene** is a file with pictures and movement: `midterm/scenes/<scene>.js`. You make it. It contains no sentence, no question and no right answer, and it knows no lesson.

Next year another lesson uses your scene with other numbers. So a scene must work for **every sensible setting**, not only for the first lesson. The full rules and the exact form: `midterm/scenes/README.md`.

## Why you
The owner's words (25 December, 00:14 Cairo): “out of all the models, the anti-gravity have like more 3D, richer, modern looking graphics”. So **don't copy the flat drawings of the older lessons.** Make scenes with depth: light and shadow, real materials (glass, water, soil, wood, metal), a camera that comes closer, several layers that move at different speeds, weight and bounce when something lands. A child of ten should want to touch it.

The look serves the idea. In every step the eye goes to the **one thing that changes**. Nothing else moves for decoration at that moment.

## First two, then stop
1. The five scenes that the two finished lesson files ask for. **`sc91`, the puddle:** `puddle`, `beakers`, `towels`. **`ma07`, adding decimals:** `columns`, `hundred-squares`. The table below says what each one must be able to do. They set the style for all others.
2. Push, open the pull request, attach the pictures and a short screen recording of both lessons, and **stop. The owner looks at the style.**
3. After the owner's yes, go on without stopping, one lesson at a time, whenever its `lesson.json` is there. Claude writes the other 64 files in this order and reuses your scenes wherever they fit. Science: chapters 9, 8, 5, 3, 4, 2, 1, 6, 7. Maths: MA16, MA28, MA17, MA18, MA22, then the rest in order. Do one Science lesson, then one Maths lesson.

One agent. No parallel agents unless the owner says yes.

## Your files, and only these
- `midterm/scenes/<scene>.js`, and `<scene>.css` if it needs one
- `midterm/scenes/scienceKit.js` and `mathsKit.js`: drawings used in more than one scene. They are empty now. Put in a thing once and use it everywhere: the same bean, luffa flower, cloud and beaker, the same tenth-bar and number line
- `handoff/built/antigravity-science-maths.md`: your report

Everything else is shared, and Claude changes it. If a lesson file should ask for something else (another state, one movement more), or the engine lacks something, write it in the pull request and work around it. Never push to `main` or to another branch, never merge, never force-push.

## Read first, in this order
1. `midterm/scenes/README.md`: what a lesson is, what a scene is, and the form of both.
2. `midterm/scenes/goal-line.js` and its two lessons, `sc02-goal` and `sc03-out` in `midterm/packs/sample/lessons/`. One scene, two lessons. Its picture is plain on purpose; yours should not be.
3. `midterm/packs/g5t1/lessons/sc91-puddle/lesson.json` and `ma07-add-decimals/lesson.json`, with the entries S9-1 and MA07 in `handoff/explanations/`. The entry says what each picture must show.
4. `midterm/scene.js`, and in `midterm/pair.js` the functions `pairPlay`, `pairRoll`, `pairPiece`, `pairStill`: how time, Again and Slower work.

## The first five scenes
The build prints this list for every scene that is missing (`waits for the scene …`).

| Scene | Settings | States | Movements | He taps |
|---|---|---|---|---|
| `puddle` | `sun`, `wind` (true or false) | `wet`, `smaller`, `dry` | `rise` wet → smaller: vapor leaves the surface and spreads until it can't be seen · `dry` wet → dry: with the sun and wind that are set · `slow` wet → dry: a cool day, clearly slower | `sun` (it starts to shine) |
| `beakers` | `count` (1 or 2), `lid` (is there a lid beside them) | `open`, `covered`, `lower` | `cover` open → covered: the lid of plastic wrap lands on one · `days` covered → lower: days and nights pass, only the open one loses water · `trapped` lower → lower: the vapor bumps against the lid and stays | `lid` |
| `towels` | `left`, `right`: `wind` or `still` | `wet`, `dry` (the one in the wind is dry, the other still wet) | `dry` wet → dry | |
| `columns` | `a`, `b`: two decimals as text, such as `"113.39"`, up to three places | `loose` (not in line), `lined` (points in line), `filled` (empty places have a zero), `added` | `line`, `fill`, `add`: from the right, ten pieces join and move one column to the left. From `lined` or `filled` | `b` |
| `hundred-squares` | `a`, `b`: how many hundredths, 0 to 100 each | `empty`, `full` | `color`: `a` in one colour, `b` in another. When a square is full, it goes on in a second square | |

In a question the picture stands still in the state that the lesson names, and it must not give the answer away: `towels` in `wet` shows two equally wet towels, `columns` in `lined` or `loose` shows no result.

## How a scene explains
- **One movement shows one thing.** The entry in `handoff/explanations/` says what (Show, Go on), and what must look wrong (Not this).
- **He causes the change:** where the lesson says `tap`, he taps the thing in the picture. Make it look like something one wants to touch. Taps only, no dragging: the test must be able to play it too.
- **No sentences in a picture.** Numbers and short labels that belong to the thing come from the settings.
- The spoken words are in `lesson.json`. They have no recordings yet, so a lesson runs in silence for about as long as the words take. A mistake in a text goes into your report.

## Making it rich, and keeping it fast
- The stage is 560 by 300. It may hold SVG with gradients, filters and masks, CSS 3D (`perspective`, `rotateX`, layers), canvas, or your own small WebGL. No library: if you think one is needed, ask in the pull request first and give its size.
- Painted pictures are allowed as WebP, written into the scene file as data, **at most 100 KB for one scene** (all lessons load together). If the style needs more, say so after the first two. Never paint words, numbers, or anything that he must count into them. Those are drawn live. Check every painted plant, animal and body part against the page of the book.
- **The slowest device decides: a Lenovo Tab M10 HD (2nd Gen).** Animate `transform` and `opacity`. Don't animate large blurs or filters. A canvas or WebGL scene draws at most 30 pictures a second, stops when nothing moves, and lets go of everything when he leaves the screen.
- Movements belong in `play` and `cues`, so that Again, Slower and leaving the screen work by themselves. If you draw on a canvas, let it follow such a movement instead of a clock of its own.
- **`prefers-reduced-motion`:** `L.still()` is true. Then show the first and the last picture, and they must explain the same thing.
- Offline: no network, no `eval`, no web fonts, no sound files.
- Chrome on Android and Linux. Touch and mouse. Buttons at least 44 pixels.

## Things that must be right
- **Sources:** the pages stand under **Source** in every entry. M = `grade-5/science/B01-…english-textbook.pdf`, A = `grade-5/science/A03-…assessment-book.pdf`, P = `grade-5/mathematics/B02-…english.pdf`, and in Maths A = `grade-5/mathematics/A01-…assessment-book-english.pdf`, all in the public repository `Omargamal7/Begoodboy`. Look at the page as a picture before you draw a plant, an animal, a bone or an instrument. Don't copy the book's pictures.
- **Clouds (sc81):** the scene shows the rule of page 81 only. Rain or snow comes before any count.
- **Water (sc91, sc93):** water evaporates without sun too, only more slowly. Nothing stops suddenly.
- **Luffa flowers (sc51, sc53):** both flowers are yellow. The female has the swelling under the petals and a pistil, the male has a stamen with pollen. He tells them apart by shape. Never by colour, and never by which side they stand on.
- **Maths:** pieces have their true size. A tenth is ten times a hundredth on the screen, bars and number lines are to scale, and the number under the picture always matches it. The decimal point stands still and the digits move. Nothing goes below zero.
- Families are drawn, never real people. No child's name, no school name: the repository is public.
- No coins, score, timer, shop, or “failed”.

## The games
The owner has chosen the games that come later (25 December). **Don't build them, and don't name them in a scene.** The column “Its game” is there so that things look alike: what he meets in the lesson, he meets again in the game. So give these their final look in the two kits: the lizard and the year wheel (Before the Cold), the bean, cup and plot (Sprout Lab), both luffa flowers and the bee (Flower Switch), the cat, the fish and its eggs (Pond Night), the satellite sky (Forecast FC), water, vapor and cloud (Drop Factory), the number line that can stand upright (River Sonar), the place-value chart (Point Shifter), tenth and hundredth blocks (Load Line), the balance and the missing piece (Mystery Sack), the two jumpers on one line (Twin Ferries), the cut rectangle and the long bar (Cut and Pack), the bar that is cut finer (Twin Zoom), the fence around a sum (Bracket Bot). Which lesson belongs to which game is Claude's reading of the owner's list.

## How to work
1. A small copy, because the computer has little free space (about 140 MB with the build):
```sh
git clone --depth 1 --filter=blob:none --sparse -b cli/project-thread-sb10uk https://github.com/Omargamal7/nile-city.git ~/nile-lessons
cd ~/nile-lessons
git sparse-checkout set --no-cone "/*" "!/*.html" "!/*.zip" "!/midterm/packs/g5t1/audio/" "/midterm/packs/g5t1/audio/*-pilot-*" "!/midterm/packs/g5t1/paper/" "!/midterm/packs/g5t1/*.pdf" "!/handoff/review/"
git switch -c antigravity/science-maths
```
2. Before you draw, write in your report for each scene: the one thing he must see, the mistake that must look wrong, and the book pages you looked at.
3. Build and look. A lesson shows up as soon as all its scenes are there:
```sh
mkdir -p midterm/build && python3 midterm/pilot_small.py && cp Nile-City-Two-Lessons.html midterm/build/
python3 -m http.server 3000 --bind 127.0.0.1 --directory midterm/build     # in a second terminal
python3 midterm/qa/lessontest.py sc91 pictures                            # CHROMIUM=/path/to/chrome if it is not found
```
   The lesson itself: `http://127.0.0.1:3000/Nile-City-Two-Lessons.html`. Don't build the whole game.
4. Done means: “All checks passed”, **and** you looked at every picture on the phone and the tablet size, **and** you watched the lesson once at normal speed. Ask yourself with the sound off: can he see why? Then try your scene with other settings: `columns` with 9.99 and 0.01, `hundred-squares` with 100 and 5.
5. Commit one scene at a time (`Scene puddle`) and push at once, because any tool can run out of credit. Only your own files.
6. After the first five scenes open one pull request into `main`. Before each new lesson run `git pull --no-rebase https://github.com/Omargamal7/nile-city.git main`, and read the new comments on your pull request.

## What to hand back, for each scene
In the report, a short block: the file, the lessons that use it, its settings, the last line of the test, the size of its painted pictures, the book pages you looked at, your doubts, and what you did not check. Never call something tested that you did not run.

## All lessons
Claude names the scenes when it writes a lesson file. One scene may serve several of these.

### Science
| Id | Text | Title | `order` | Its game |
|---|---|---|---|---|
| `sc11` | S1-1 | Why can your arm bend? | 311 | none new: Build-a-Baller and Team Doctor exist |
| `sc12` | S1-2 | How do hard bones bend? | 312 | none new: Build-a-Baller and Team Doctor exist |
| `sc13` | S1-3 | What does your skeleton do? | 313 | none new: Build-a-Baller and Team Doctor exist |
| `sc14` | S1-4 | Do animals move like us? | 314 | none new: Build-a-Baller and Team Doctor exist |
| `sc21` | S2-1 | What happens to a plant in one year? | 321 | Before the Cold |
| `sc22` | S2-2 | Where did the lizard go? | 322 | Before the Cold |
| `sc31` | S3-1 | What is inside a seed? | 331 | Sprout Lab |
| `sc32` | S3-2 | Does a seed need water? | 332 | Sprout Lab |
| `sc33` | S3-3 | Can a seed have too much water? | 333 | Sprout Lab |
| `sc34` | S3-4 | Can a seed sprout in the fridge? | 334 | Sprout Lab |
| `sc35` | S3-5 | What does a seed need to start? | 335 | Sprout Lab |
| `sc41` | S4-1 | What does sunlight do for a plant? | 341 | Sprout Lab |
| `sc42` | S4-2 | What does fertilizer add? | 342 | Sprout Lab |
| `sc51` | S5-1 | Which flower will become a fruit? | 351 | Flower Switch |
| `sc52a` | S5-2a | How do you focus a microscope safely? | 352 | Flower Switch |
| `sc52b` | S5-2b | Why does it move the wrong way? | 352.5 | Flower Switch |
| `sc53` | S5-3 | Why does a fruit grow? | 353 | Flower Switch |
| `sc61` | S6-1 | How does a person grow up? | 361 | none new |
| `sc62` | S6-2 | Why do children look like their parents? | 362 | none new |
| `sc63` | S6-3 | What makes a body strong? | 363 | none new |
| `sc71` | S7-1 | How does a kitten start its life? | 371 | Pond Night |
| `sc72` | S7-2 | Why does a fish lay so many eggs? | 372 | Pond Night |
| `sc73` | S7-3 | How do we stop animals from disappearing? | 373 | Pond Night |
| `sc81` | S8-1 | Is it sunny or cloudy? | 381 | Forecast FC |
| `sc82` | S8-2 | Which way are the clouds going? | 382 | Forecast FC |
| `sc83` | S8-3 | How do we know tomorrow's weather? | 383 | Forecast FC |
| `sc91` | S9-1 | Where did the puddle go? | 391 | Drop Factory |
| `sc92` | S9-2 | Why is a cold glass wet outside? | 392 | Drop Factory |
| `sc93` | S9-3 | Where does water travel? | 393 | Drop Factory |

### Maths
| Id | Text | Title | `order` | Its game |
|---|---|---|---|---|
| `ma01` | MA01 | How small is a thousandth? | 401 | River Sonar |
| `ma02` | MA02 | What does × 10 really do? | 402 | Point Shifter |
| `ma03` | MA03 | Can one number have two names? | 403 | River Sonar |
| `ma04` | MA04 | Which decimal is bigger? | 404 | River Sonar |
| `ma05` | MA05 | Which side is closer? | 405 | River Sonar |
| `ma06` | MA06 | Can you guess before you count? | 406 | none named |
| `ma07` | MA07 | How do you add decimals? | 407 | Load Line |
| `ma08` | MA08 | What if there is not enough to take away? | 408 | Load Line |
| `ma09` | MA09 | What does the story want? | 409 | none named |
| `ma10` | MA10 | What does “=” really mean? | 410 | Mystery Sack |
| `ma11` | MA11 | What is hiding in the box? | 411 | Mystery Sack |
| `ma12` | MA12 | How do you turn a story into maths? | 412 | Mystery Sack |
| `ma13` | MA13 | What is a number built from? | 413 | none named |
| `ma14` | MA14 | What is the biggest group that fits both? | 414 | none named |
| `ma15` | MA15 | When do they meet again? | 415 | Twin Ferries |
| `ma16` | MA16 | Do I need the GCF or the LCM? | 416 | Twin Ferries |
| `ma17` | MA17 | How do you multiply in pieces? | 417 | Cut and Pack |
| `ma18` | MA18 | Why does the second row end in zero? | 418 | Cut and Pack |
| `ma19` | MA19 | Which step comes first? | 419 | Cut and Pack |
| `ma20` | MA20 | How do you divide in pieces? | 420 | Cut and Pack |
| `ma21` | MA21 | Is my answer possible? | 421 | Cut and Pack |
| `ma22` | MA22 | Did I forget a zero? | 422 | Cut and Pack |
| `ma23` | MA23 | What do I do with what is left? | 423 | Cut and Pack |
| `ma24` | MA24 | Can multiplying make a number smaller? | 424 | Point Shifter |
| `ma25` | MA25 | What is 4 times 0.3? | 425 | none named |
| `ma26a` | MA26a | Why is tenths times tenths so small? | 426 | none named |
| `ma26b` | MA26b | How big is a floor of 1.3 by 6.8? | 426.5 | none named |
| `ma27` | MA27 | Where does the point go? | 427 | none named |
| `ma28` | MA28 | Same thing, other number? | 428 | Point Shifter |
| `ma29` | MA29 | Can you add grams and kilograms? | 429 | none named |
| `ma30` | MA30 | Can dividing make a number bigger? | 430 | Point Shifter |
| `ma31` | MA31 | Can you share what is left over? | 431 | Twin Zoom |
| `ma32` | MA32 | How do you divide by a decimal? | 432 | Twin Zoom |
| `ma33` | MA33 | Which part do you do first? | 433 | Bracket Bot |
| `ma34` | MA34 | What do parentheses change? | 434 | Bracket Bot |
| `ma35` | MA35 | Can you write a sentence in maths? | 435 | Bracket Bot |
| `ma36` | MA36 | What is the rule? | 436 | Bracket Bot |
