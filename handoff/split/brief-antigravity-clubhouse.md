# Brief for Antigravity: the clubhouse, the garden, and four games

> **Finished in December 2026. History: do not start from this brief.** The text below is the one the tool received; its branches and folder names are old. Current work: `CLAUDE.md`, “START HERE”.

You build the reward part of a finished learning game: **a clubhouse with missions, and a block-building garden below it**. After that, four of the existing games.

The owner's words: “a clubhouse … with garden under the clubhouse that you can … put some animals or something. Or, like kind of a Minecraft implementation.” And: “we need some missions within the game … missions to earn stuff … to make it more tempting … like for example, solve two consecutive right answers.”

## Part 1: the clubhouse and the garden
**Yours:** `midterm/clubhouse/houseArt.js`, `garden.js`, `house.js`, `house.css`, and `midterm/qa/housetest.py`.
**Read, do not change:** `midterm/clubhouse/bank.js` (coins, things, missions, saving), `things.json` (66 things with fixed ids and prices), `missions.json` (another tool writes about 80 missions into it).

What he sees:
- **Clubhouse** (`houseOpen('home')`): a building on a hill with four rooms he can enter (Pitch and Kit Locker, History Museum, Nile Diner, Training Clinic), his player standing in front, and the garden below it, all in one picture. His coins. The missions that are ready to collect shine.
- **Missions** (`houseOpen('missions')`): cards with a title, how far he is (dots, not percent), what it gives, and a “Take it” button when it is ready. Daily ones first, then the ones nearest to done, then a way to see all of them by game. A button that opens the game: call `houseGo(game)` if it exists.
- **Garden** (`houseOpen('garden')`): a block world seen from above at an angle, 10 by 10, up to 4 blocks high. He picks a block, a plant or an animal from a tray and taps where it goes. Tap it again to pick it up. Blocks stack, plants stand on grass or earth, lotus and duck go on water, animals walk around on top and do a small thing when tapped (each its own). It must be a pleasure to touch: a block drops in with a small bounce and dust. It starts with a little ground so that it never looks empty.
- **Rooms** (`houseOpen('pitch'|'museum'|'cafe'|'clinic')`): a drawn room with six empty places. He taps a place and picks from what he owns for that room.
- **Shop** (`houseOpen('shop')`): everything with its price. Calm: no chance boxes, no offers that run out, no “buy now”. What he can't pay yet shows how many coins are missing.
- **Player**: outfits from the shop, with `clubBank.dress(slot,id)`.
- **In a game**: `houseStrip(game)` gives back a small piece of HTML (at most 40 pixels high, 170 wide) for the bar above a game: the one mission of that game that is nearest to done, with its dots. `houseToast(what)` gets every event of `clubBank.on(...)` and shows a short note at the top for coins, for two or more in a row, and for a finished mission. It never covers the answers, takes no taps, and is gone after two seconds.

Interface: plain JavaScript in the global scope, function names as above. Draw into the page with `revMain('house', html)`. Style everything under `.house`. The bank does all counting: read `clubBank.coins`, `.own`, `.put`, `.wear`, `.missions(game?)`, `.left(id)`, and call `.claim(id)`, `.buy(id)`, `.set(place,id or null)`, `.dress(slot,id or null)`. Places are named `garden:x,y,z`, `pitch:1` to `pitch:6`, and so on. If the bank lacks something, say so in the report; don't change it. Every id in `things.json` needs a drawing in `houseArt.js`: `houseArt[id]`, inline SVG, one style with the rest of the game (thick navy lines `#172e4d`, warm flat colours, see `nile/art.js`). The garden must stay smooth on a slow tablet: draw only what changes.

Try it: `python3 midterm/clubhouse/dev.py` makes `midterm/build/clubhouse.html` with the real fonts, the real bank and four test buttons. Your `housetest.py` opens that page at 360×640, 390×664, 800×1280, 1024×716 and 1366×716 and checks: every thing has a drawing; buy, put down, pick up, stack and reload keep everything; a mission can be taken once; nothing is wider than the screen; no errors.

## Part 2: four games (start after part 1 is pushed)
**Yours:** `midterm/games/match-weather-report.html`, `egypt-treasure-map.html`, `build-a-baller.html`, `team-doctor.html`.
Read `midterm/games/README.md` first. It has the calls, the test and the rules; `penalty-shootout.html` is the finished example. For each game: the slim bar, everything on one screen, the lesson round, sound on, nothing that gives the answer away, and a movement that **shows why** the answer is right.
- **Match Weather:** keep the text `mwr-t1-01` to `mwr-t1-05` and their order. The word «مدار السرطان» touches «أسوان» on the map: move one label. Why-pictures: the sun moves over the map for a season, rain falls on the north coast only, heat rises over the desert. On the phone the map is small beside the question or above it, never below the answers.
- **Treasure Map:** the drawn number must be easy to see. After the answer the map lights the whole region, river or point and draws a line from the word to it. A tap on the map keeps working where it works today.
- **Build-a-Baller:** some tips name the answer (“Target: Skull (head bone)”). Show such a tip only after the answer. After the answer the bone or muscle moves: a joint bends, a muscle gets short and pulls.
- **Team Doctor:** the body picture is off the screen on a phone. Show it beside or above the question. After the answer the right place on the body lights up and does its job.

## How to work
1. Base: branch `cli/project-thread-dj7p8n`, commit `295177d416`. Make your own branch from it, antigravity/clubhouse. The computer has little free space, so take a small copy without the recordings:
```
git clone --depth 1 --filter=blob:none --sparse -b cli/project-thread-dj7p8n https://github.com/omargamal7/nile-city.git ~/nile-house
cd ~/nile-house
git sparse-checkout set --no-cone "/*" "!/midterm/audio/" "!/midterm/paper/" "!/*.html" "!/*.zip" "!/handoff/review/"
git switch -c antigravity/clubhouse
```
2. Change only the files listed under “Yours”. Another tool works on the others at the same time.
3. Do not build the whole game (110 MB). The tests below do not need it.
4. Commit after every finished part and push at once, because any tool can run out of credit. Never push to `main` or to another branch, and never merge.
5. Keep the project private. Nothing about the family goes to any outside service.
6. When all is done, push, and write `handoff/built/antigravity.md`: what is done, the test lines, what you doubt, what is left. Then stop.

## Rules that never bend
- **No guessing.** Never change an Arabic word, a question, a right answer or a source line. Never write new Arabic. Doubts go into the report.
- Works offline: no network, no library, no `eval`, no new media files. Drawings are inline SVG or canvas.
- Chrome on Android and Linux only: a Nothing Phone 2, a Lenovo Tab M10 HD 2nd Gen (a slow tablet), another 10-inch tablet, a laptop. Touch and mouse. Buttons at least 44 pixels high. `prefers-reduced-motion` gets still pictures that show the same thing.
- The player is about ten, thinks in English, likes football, basketball and building games. English text is short, plain and warm. Never “failed”, never a loss, never a countdown.
- One agent, no parallel agents.

