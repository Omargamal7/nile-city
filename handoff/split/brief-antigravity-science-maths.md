# Brief for Antigravity: the moving Science and Maths lessons

You bring 66 written explanations to life: 29 Science and 37 Maths scenes for Nile City, a learning game that runs in the browser. The words are finished and the owner approved them on 24 December. **Your part is how they look and move.**

## Why you
The owner's words (25 December, 00:14 Cairo): “out of all the models, the anti-gravity have like more 3D, richer, modern looking graphics”. So **don't copy the flat drawings of the older lessons.** Make scenes with depth: light and shadow, real materials (glass, water, soil, wood, metal), a camera that comes closer, several layers that move at different speeds, weight and bounce when something lands. A child of ten should want to touch it.

The look serves the idea. In every step the eye goes to the **one thing that changes**. Nothing else moves for decoration at that moment.

## First two, then stop
1. **`sc91`, the puddle** (S9-1), and **`ma07`, adding decimals** (MA07). One shows nature, the other blocks that join. They set the style for all others.
2. Push, open the pull request, attach the pictures and a short screen recording of each, and **stop. The owner looks at the style.**
3. After the owner's yes, go on without stopping, one lesson at a time. Science: chapters 9, 8, 5, 3, 4, 2, 1, 6, 7. Maths: MA16, MA28, MA17, MA18, MA22, then the rest in order. Do one Science lesson, then one Maths lesson.

One agent. No parallel agents unless the owner says yes.

## Your files, and only these
- New folders `midterm/packs/g5t1/lessons/sc…` and `ma…`, named as in the tables below
- `midterm/scienceKit.js` and `midterm/mathsKit.js`: pictures used in more than one lesson. They are empty now, and the build loads them already. Put in a thing once and use it everywhere: the same bean, luffa flower, cloud and beaker, the same tenth-bar and number line
- `handoff/built/antigravity-science-maths.md`: your report

Everything else is shared, and Claude changes it. If the engine lacks something, write it in the pull request and work around it. Never push to `main` or to another branch, never merge, never force-push.

## Read first, in this order
1. `midterm/packs/LESSONS.md`. “Science and Maths: English only” wins where it differs from the rest.
2. `midterm/packs/sample/lessons/sc02-learn-only/`: the model for the **structure**. Its picture is plain on purpose; yours should not be.
3. `handoff/explanations/README.md`, then the entry of your lesson in `science-grade-5-term-1.md` or `maths-grade-5-term-1.md`.
4. `midterm/lesson.js`, and in `midterm/pair.js` the functions `pairPlay`, `pairRoll`, `pairPiece`, `pairStill`: how time, Again and Slower work.

## From the text to the lesson
| In the text | In the lesson |
|---|---|
| Guess | The first screen. His own choice, not marked (`free:true`) |
| Show and Say | The heart of the lesson. He does something and sees what it causes |
| Go on | One screen for each step. “Extra” steps may be left out |
| Try, Fresh | A marked choice. Fresh comes only after a wrong tap, and never a third |
| Another day | The field `later` |
| Not this | For you: the picture must make this mistake look wrong |

- **Every step in the text becomes a picture that moves.** Not a card with words.
- **He causes the change:** he taps the cloud, the switch, the block. Every action goes through `L.choose`, `L.next` or a piece with `tap`, so that the test can play it too. No action that only works by dragging.
- **The words are fixed.** Copy the spoken lines into `en.txt` as they stand, one or two sentences for each step. No recordings: Claude makes them later, and the lesson runs in silence until then. A mistake in a text goes into your report. Don't repair it silently.
- All text on the screen is English. No `page`, no `school`, no `ar.txt`.
- **The questions show nothing of the answer:** no label, colour or picture that gives it away before he taps.

## Making it rich, and keeping it fast
- The stage is 560 by 300. It may hold SVG with gradients, filters and masks, CSS 3D (`perspective`, `rotateX`, layers), canvas, or your own small WebGL. No library: if you think one is needed, ask in the pull request first and give its size.
- Painted pictures are allowed as WebP, written into `art.js` as data, **at most 100 KB for a whole lesson** (66 lessons load together). If the style needs more, say so after the first two. Never paint words, numbers, or anything that he must count into them. Those are drawn live. Check every painted plant, animal and body part against the page of the book.
- **The slowest device decides: a Lenovo Tab M10 HD (2nd Gen).** Animate `transform` and `opacity`. Don't animate large blurs or filters. A canvas or WebGL scene draws at most 30 pictures a second, stops when nothing moves, and lets go of everything when he leaves the screen.
- Movements belong in `move` and `cues` of `L.play`, so that Again, Slower and leaving the screen work by themselves. If you draw on a canvas, let it follow such a movement instead of a clock of its own.
- **`prefers-reduced-motion`:** `L.still()` is true. Then show the first and the last picture, and they must explain the same thing.
- Offline: no network, no `eval`, no web fonts, no sound files.
- Chrome on Android and Linux. Touch and mouse. Buttons at least 44 pixels.

## Things that must be right
- **Sources:** the pages stand under **Source** in every entry. M = `grade-5/science/B01-…english-textbook.pdf`, A = `grade-5/science/A03-…assessment-book.pdf`, P = `grade-5/mathematics/B02-…english.pdf`, and in Maths A = `grade-5/mathematics/A01-…assessment-book-english.pdf`, all in the public repository `Omargamal7/Begoodboy`. Look at the page as a picture before you draw a plant, an animal, a bone or an instrument. Don't copy the book's pictures.
- **Clouds (sc81):** explain the rule of page 81 only. No Try, no Fresh, no `later` until the teacher has answered. Rain or snow comes before any count.
- **Water (sc91, sc93):** water evaporates without sun too, only more slowly. Nothing stops suddenly.
- **Luffa flowers (sc51, sc53):** both flowers are yellow. The female has the swelling under the petals and a pistil, the male has a stamen with pollen. He tells them apart by shape. Never by colour, and never by which side they stand on.
- **Maths:** pieces have their true size. A tenth is ten times a hundredth on the screen, bars and number lines are to scale, and the number under the picture always matches it. The decimal point stands still and the digits move. Nothing goes below zero.
- Families are drawn, never real people. No child's name, no school name: the repository is public.
- No coins, score, timer, shop, or “failed”.

## The games
The owner has chosen the games that come later (25 December). **Don't build them, and don't name them in a lesson.** The column “Its game” is there so that things look alike: what he meets in the lesson, he meets again in the game. So give these their final look in the two kits: the lizard and the year wheel (Before the Cold), the bean, cup and plot (Sprout Lab), both luffa flowers and the bee (Flower Switch), the cat, the fish and its eggs (Pond Night), the satellite sky (Forecast FC), water, vapor and cloud (Drop Factory), the number line that can stand upright (River Sonar), the place-value chart (Point Shifter), tenth and hundredth blocks (Load Line), the balance and the missing piece (Mystery Sack), the two jumpers on one line (Twin Ferries), the cut rectangle and the long bar (Cut and Pack), the bar that is cut finer (Twin Zoom), the fence around a sum (Bracket Bot). Which lesson belongs to which game is Claude's reading of the owner's list.

## How to work
1. A small copy, because the computer has little free space (about 140 MB with the build):
```sh
git clone --depth 1 --filter=blob:none --sparse -b cli/project-thread-sb10uk https://github.com/Omargamal7/nile-city.git ~/nile-lessons
cd ~/nile-lessons
git sparse-checkout set --no-cone "/*" "!/*.html" "!/*.zip" "!/midterm/packs/g5t1/audio/" "/midterm/packs/g5t1/audio/*-pilot-*" "!/midterm/packs/g5t1/paper/" "!/midterm/packs/g5t1/*.pdf" "!/handoff/review/"
git switch -c antigravity/science-maths
```
2. Write `notes.md` first: the entry's code, the one thing he must see, the mistake, the pages you looked at, your doubts.
3. Build and look:
```sh
mkdir -p midterm/build && python3 midterm/pilot_small.py && cp Nile-City-Two-Lessons.html midterm/build/
python3 -m http.server 3000 --bind 127.0.0.1 --directory midterm/build     # in a second terminal
python3 midterm/qa/lessontest.py sc91 pictures                            # CHROMIUM=/path/to/chrome if it is not found
```
   The lesson itself: `http://127.0.0.1:3000/Nile-City-Two-Lessons.html`. Don't build the whole game.
4. Done means: “All checks passed”, **and** you looked at every picture on the phone and the tablet size, **and** you watched the lesson once at normal speed. Ask yourself with the sound off: can he see why?
5. Commit one lesson at a time (`Lesson sc91: the puddle`) and push at once, because any tool can run out of credit. Only your own files.
6. After the first two lessons open one pull request into `cli/project-thread-sb10uk`, or into `main` if that branch is already merged. Before each new lesson, read its new comments.

## What to hand back, for each lesson
In the report, a short block: the folder, the idea in one sentence, the last line of the test, the size of its painted pictures, the book pages you looked at, your doubts, and what you did not check. Never call something tested that you did not run.

## The Science lessons
| Folder and id | Text | Title | `order` | Its game |
|---|---|---|---|---|
| `sc11-…` | S1-1 | Why can your arm bend? | 311 | none new: Build-a-Baller and Team Doctor exist |
| `sc12-…` | S1-2 | How do hard bones bend? | 312 | none new: Build-a-Baller and Team Doctor exist |
| `sc13-…` | S1-3 | What does your skeleton do? | 313 | none new: Build-a-Baller and Team Doctor exist |
| `sc14-…` | S1-4 | Do animals move like us? | 314 | none new: Build-a-Baller and Team Doctor exist |
| `sc21-…` | S2-1 | What happens to a plant in one year? | 321 | Before the Cold |
| `sc22-…` | S2-2 | Where did the lizard go? | 322 | Before the Cold |
| `sc31-…` | S3-1 | What is inside a seed? | 331 | Sprout Lab |
| `sc32-…` | S3-2 | Does a seed need water? | 332 | Sprout Lab |
| `sc33-…` | S3-3 | Can a seed have too much water? | 333 | Sprout Lab |
| `sc34-…` | S3-4 | Can a seed sprout in the fridge? | 334 | Sprout Lab |
| `sc35-…` | S3-5 | What does a seed need to start? | 335 | Sprout Lab |
| `sc41-…` | S4-1 | What does sunlight do for a plant? | 341 | Sprout Lab |
| `sc42-…` | S4-2 | What does fertilizer add? | 342 | Sprout Lab |
| `sc51-…` | S5-1 | Which flower will become a fruit? | 351 | Flower Switch |
| `sc52a-…` | S5-2a | How do you focus a microscope safely? | 352 | Flower Switch |
| `sc52b-…` | S5-2b | Why does it move the wrong way? | 352.5 | Flower Switch |
| `sc53-…` | S5-3 | Why does a fruit grow? | 353 | Flower Switch |
| `sc61-…` | S6-1 | How does a person grow up? | 361 | none new |
| `sc62-…` | S6-2 | Why do children look like their parents? | 362 | none new |
| `sc63-…` | S6-3 | What makes a body strong? | 363 | none new |
| `sc71-…` | S7-1 | How does a kitten start its life? | 371 | Pond Night |
| `sc72-…` | S7-2 | Why does a fish lay so many eggs? | 372 | Pond Night |
| `sc73-…` | S7-3 | How do we stop animals from disappearing? | 373 | Pond Night |
| `sc81-…` | S8-1 | Is it sunny or cloudy? | 381 | Forecast FC |
| `sc82-…` | S8-2 | Which way are the clouds going? | 382 | Forecast FC |
| `sc83-…` | S8-3 | How do we know tomorrow's weather? | 383 | Forecast FC |
| `sc91-…` | S9-1 | Where did the puddle go? | 391 | Drop Factory |
| `sc92-…` | S9-2 | Why is a cold glass wet outside? | 392 | Drop Factory |
| `sc93-…` | S9-3 | Where does water travel? | 393 | Drop Factory |

## The Maths lessons
| Folder and id | Text | Title | `order` | Its game |
|---|---|---|---|---|
| `ma01-…` | MA01 | How small is a thousandth? | 401 | River Sonar |
| `ma02-…` | MA02 | What does × 10 really do? | 402 | Point Shifter |
| `ma03-…` | MA03 | Can one number have two names? | 403 | River Sonar |
| `ma04-…` | MA04 | Which decimal is bigger? | 404 | River Sonar |
| `ma05-…` | MA05 | Which side is closer? | 405 | River Sonar |
| `ma06-…` | MA06 | Can you guess before you count? | 406 | none named |
| `ma07-…` | MA07 | How do you add decimals? | 407 | Load Line |
| `ma08-…` | MA08 | What if there is not enough to take away? | 408 | Load Line |
| `ma09-…` | MA09 | What does the story want? | 409 | none named |
| `ma10-…` | MA10 | What does “=” really mean? | 410 | Mystery Sack |
| `ma11-…` | MA11 | What is hiding in the box? | 411 | Mystery Sack |
| `ma12-…` | MA12 | How do you turn a story into maths? | 412 | Mystery Sack |
| `ma13-…` | MA13 | What is a number built from? | 413 | none named |
| `ma14-…` | MA14 | What is the biggest group that fits both? | 414 | none named |
| `ma15-…` | MA15 | When do they meet again? | 415 | Twin Ferries |
| `ma16-…` | MA16 | Do I need the GCF or the LCM? | 416 | Twin Ferries |
| `ma17-…` | MA17 | How do you multiply in pieces? | 417 | Cut and Pack |
| `ma18-…` | MA18 | Why does the second row end in zero? | 418 | Cut and Pack |
| `ma19-…` | MA19 | Which step comes first? | 419 | Cut and Pack |
| `ma20-…` | MA20 | How do you divide in pieces? | 420 | Cut and Pack |
| `ma21-…` | MA21 | Is my answer possible? | 421 | Cut and Pack |
| `ma22-…` | MA22 | Did I forget a zero? | 422 | Cut and Pack |
| `ma23-…` | MA23 | What do I do with what is left? | 423 | Cut and Pack |
| `ma24-…` | MA24 | Can multiplying make a number smaller? | 424 | Point Shifter |
| `ma25-…` | MA25 | What is 4 times 0.3? | 425 | none named |
| `ma26a-…` | MA26a | Why is tenths times tenths so small? | 426 | none named |
| `ma26b-…` | MA26b | How big is a floor of 1.3 by 6.8? | 426.5 | none named |
| `ma27-…` | MA27 | Where does the point go? | 427 | none named |
| `ma28-…` | MA28 | Same thing, other number? | 428 | Point Shifter |
| `ma29-…` | MA29 | Can you add grams and kilograms? | 429 | none named |
| `ma30-…` | MA30 | Can dividing make a number bigger? | 430 | Point Shifter |
| `ma31-…` | MA31 | Can you share what is left over? | 431 | Twin Zoom |
| `ma32-…` | MA32 | How do you divide by a decimal? | 432 | Twin Zoom |
| `ma33-…` | MA33 | Which part do you do first? | 433 | Bracket Bot |
| `ma34-…` | MA34 | What do parentheses change? | 434 | Bracket Bot |
| `ma35-…` | MA35 | Can you write a sentence in maths? | 435 | Bracket Bot |
| `ma36-…` | MA36 | What is the rule? | 436 | Bracket Bot |
