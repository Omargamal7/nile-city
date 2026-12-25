# Brief for Antigravity: the moving scenes for Science and Maths

**This was the brief for the first five scenes. They are done.** For all other scenes: `handoff/scene-contracts/README.md`.

Nile City is a learning game for a ten-year-old that runs in the browser. 66 explanations are written, 29 for Science and 37 for Maths. **You make the pictures and the movement. How they look is your decision.**

Think rich, modern and 3D: light, real materials, depth, a moving camera, weight. Choose the technique yourself: SVG, CSS 3D, canvas, WebGL, painted pictures, a library such as Three.js. Don't copy the flat look of the older lessons. A child should want to touch it, and with the sound off he should still see why the thing happens.

## Lessons and animations stay apart
- **A lesson** is `lesson.json`: words, numbers and questions. Claude writes it.
- **A scene** is `midterm/scenes/<scene>.js`: pictures and movement. You make it.

A scene holds no sentences and no right answer, and it takes its numbers from its settings, so that another lesson can use it later. The form is in `midterm/scenes/README.md`, with a small working example.

## Start with five scenes
Two lessons are written: the puddle (`sc91`: `puddle`, `beakers`, `towels`) and adding decimals (`ma07`: `columns`, `hundred-squares`). Make these five, open a pull request into `main` and show the owner. When the owner likes the style, go on with the rest as their lesson files arrive.

This is what the two lessons ask of each scene. Everything beyond it is up to you. If a scene would explain better with another state or movement, propose it and the lesson file will follow.

| Scene | Settings | States | Movements | He taps |
|---|---|---|---|---|
| `puddle` | `sun`, `wind` (true or false) | `wet`, `smaller`, `dry` | `rise` wet → smaller: vapor leaves the surface and spreads until it can't be seen · `dry` wet → dry: with the sun and wind that are set · `slow` wet → dry: a cool day, clearly slower | `sun` (it starts to shine) |
| `beakers` | `count` (1 or 2), `lid` (is there a lid beside them) | `open`, `covered`, `lower` | `cover` open → covered: the lid of plastic wrap lands on one · `days` covered → lower: days and nights pass, only the open one loses water · `trapped` lower → lower: the vapor bumps against the lid and stays | `lid` |
| `towels` | `left`, `right`: `wind` or `still` | `wet`, `dry` (the one in the wind is dry, the other still wet) | `dry` wet → dry | |
| `columns` | `a`, `b`: two decimals as text, such as `"113.39"`, up to three places | `loose` (not in line), `lined` (points in line), `filled` (empty places have a zero), `added` | `line`, `fill`, `add`: from the right, ten pieces join and move one column to the left. From `lined` or `filled` | `b` |
| `hundred-squares` | `a`, `b`: how many hundredths, 0 to 100 each | `empty`, `full` | `color`: `a` in one colour, `b` in another. When a square is full, it goes on in a second square | |

In a question the picture must not give the answer away: `towels` in `wet` shows two equally wet towels, `columns` in `lined` or `loose` shows no result.

What each picture should explain, and the mistake it should clear up, is in `handoff/explanations/` under S9-1 and MA07.

## What the game needs
- It works offline: everything a scene uses is inside the game, libraries too.
- It runs smoothly on a phone and on a modest Android tablet, by touch and by mouse.
- On a device with movement switched off, the first and last picture still explain the idea.

## The facts
- **Sources:** the pages stand under **Source** in every entry. M = `grade-5/science/B01-…english-textbook.pdf`, A = `grade-5/science/A03-…assessment-book.pdf`, P = `grade-5/mathematics/B02-…english.pdf`, and in Maths A = `grade-5/mathematics/A01-…assessment-book-english.pdf`, all in the public repository `Omargamal7/Begoodboy`. Look at the page as a picture before you draw a plant, an animal, a bone or an instrument. Don't copy the book's pictures.
- **Clouds (sc81):** the scene shows the rule of page 81 only. Rain or snow comes before any count.
- **Water (sc91, sc93):** water evaporates without sun too, only more slowly. Nothing stops suddenly.
- **Luffa flowers (sc51, sc53):** both flowers are yellow. The female has the swelling under the petals and a pistil, the male has a stamen with pollen. He tells them apart by shape. Never by colour, and never by which side they stand on.
- **Maths:** pieces have their true size. A tenth is ten times a hundredth on the screen, bars and number lines are to scale, and the number under the picture always matches it. The decimal point stands still and the digits move. Nothing goes below zero.
- No child's name and no school name: the repository is public.

## Try it
```sh
git clone -b cli/project-thread-sb10uk https://github.com/Omargamal7/nile-city.git && cd nile-city
git switch -c antigravity/science-maths
mkdir -p midterm/build && python3 midterm/pilot_small.py && cp Nile-City-Two-Lessons.html midterm/build/
python3 -m http.server 3000 --bind 127.0.0.1 --directory midterm/build     # in a second terminal
python3 midterm/qa/lessontest.py sc91 pictures                            # and ma07
```
Open `http://127.0.0.1:3000/Nile-City-Two-Lessons.html`. A lesson appears as soon as all its scenes are there. Shared drawings and a library go into `midterm/scenes/scienceKit.js` or `mathsKit.js`. If the engine or a lesson file stands in your way, say so in the pull request and Claude changes it.

## All lessons
For later, so that you see the whole. The last column is the game that may follow a lesson. The games are not part of this work.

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
