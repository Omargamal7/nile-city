# Antigravity handoff: clubhouse, garden, and four games

Branch: `antigravity/clubhouse` (created from `origin/cli/project-thread-dj7p8n` at `cd57231`, directly atop `295177d416`).
No other branches or pull requests were touched. Nothing was merged.

## What is done

### Part 1 — Clubhouse, missions, rooms, shop, and block garden (`0ccc065`)
- [houseArt.js](file:///home/antigravity/Omargamal7/nile-city/midterm/clubhouse/houseArt.js): inline SVG drawings (`houseArt[id]`, thick `#172e4d` navy lines, warm flat colours) for all 66 IDs in `things.json`, plus `houseBlockColors`, `houseWearSlot`, `houseCoinIcon`, `houseAvatar`, `houseRoomBackdrop`, and `houseClubhouseScene`.
- [garden.js](file:///home/antigravity/Omargamal7/nile-city/midterm/clubhouse/garden.js): 10×10 isometric block garden up to 4 blocks high (`z=0..3`), dirty-only `<canvas>` rendering, starter meadow + 2×2 pond + stone steps, stacking with drop-in bounce & dust puff, water-only lotus & duck, tap-again pick-up, wandering animals with distinct tap reactions drawn via cached inline SVG sprites (no OS emoji dependency).
- [house.js](file:///home/antigravity/Omargamal7/nile-city/midterm/clubhouse/house.js): global `houseOpen(view)`, `houseStrip(game)` (`<=40px` high × `<=170px` wide), and `houseToast(what)` (`pointer-events: none`, auto-clears after 2s, registered on `clubBank.on`). Missions sorted daily → ready → nearest-to-done with dots (no `%`) and `houseGo(game)` when defined. Six-slot rooms (`pitch`, `museum`, `cafe`, `clinic`), calm shop showing `"X more coins"` when short, and outfit picker via `clubBank.dress(slot, id)`.
- [house.css](file:///home/antigravity/Omargamal7/nile-city/midterm/clubhouse/house.css): styles scoped under `.house`, `.houseStrip`, and `.houseToast`, buttons `min-height: 44px`, tablet-safe `.hGardenCv` height, and `prefers-reduced-motion` stills.
- [housetest.py](file:///home/antigravity/Omargamal7/nile-city/midterm/qa/housetest.py): builds `midterm/build/clubhouse.html` via `dev.py` and tests all 5 sizes (`360×640`, `390×664`, `800×1280`, `1024×716`, `1366×716`) for drawings, strip size, toast behaviour, mission claim once, economy/cap, garden stack/pickup/water/pet, rooms, outfits, reload persistence, horizontal overflow, button height, and zero errors or outside requests.

### Part 2 — Four games
All four games integrate `club.bar`, `club.pick` (keeping exact lesson order when `club.part` is set), `club.ask`, `club.answer`, `club.ready`, `club.status` (`marks` array), `club.end` (hiding next-tier button when `club.part` is set), and sound ON by default via `club.sound` / `club.audio` / `club.sfx`, with `prefers-reduced-motion` stills and offline inline SVG/CSS only.

1. [match-weather-report.html](file:///home/antigravity/Omargamal7/nile-city/midterm/games/match-weather-report.html) (`94104b9`):
   - Keeps `mwr-t1-01` to `mwr-t1-05` and their order at the start of Tier 1.
   - Moved «مدار السرطان» label west of «أسوان» so the two labels no longer touch.
   - Added post-answer `#whyAnimLayer` animations: sun moving over the map for a season, north-coast-only clouds & rain, Khamasin wind arrows, and desert heat waves.
   - Map sits above the question on phones and beside it on tablets.
2. [egypt-treasure-map.html](file:///home/antigravity/Omargamal7/nile-city/midterm/games/egypt-treasure-map.html) (`16e4e18`):
   - Enlarged and contrasted map pin numbers (`r=20`, `font-size=20`, dark halo shadow).
   - Added post-answer `#layerWhy` lighting up the whole matching region, river, canal, latitude line, or point, with a dashed tether line (behind the pin circle) from the revealed label pill to the pin.
   - Kept direct map pin taps working alongside `#pinQuickbar` buttons. Moved `#citiesToggle` into `.toggles` to save vertical space on phones.
3. [build-a-baller.html](file:///home/antigravity/Omargamal7/nile-city/midterm/games/build-a-baller.html) (`a680205`):
   - Hid all `"Target: ..."` giveaway tips before answering (all 12 `tap-target` items); revealed only after answering.
   - Wrapped skeleton bones/joints (`#partSkull`, `#partRibs`, `#partWaist`, `#partBalanceForearm`, `#partShootArm`, `#partShootHand`, `#partLeftShin`, `#partRightFoot`, `#partBackbone`) and added `#skelWhyLayer`, `#armWhyLayer`, `#animalsWhyLayer`, and `#camelWhyLayer` for post-answer joint bends/flexes, skull/rib protection rings, muscle contraction pull animation + `PULLS` arrow, and animal/camel highlights.
   - Compact `body.club` layout keeps tap zones large on phones while hiding `.arm-demo-row` on `< 720px` so long MCQ options fit on `360×640` and `390×664`.
4. [team-doctor.html](file:///home/antigravity/Omargamal7/nile-city/midterm/games/team-doctor.html) (`bf6a5ad`):
   - Put the body/scenario visual **above** the question on phones (`< 760px`) and beside it on tablets/laptops (`>= 760px`).
   - Hid `tap-target` tips before answering (revealed only after answering).
   - Added `#svgWhyLayer` so the matching body part lights up and shows its job (skull shields bouncing header ball, ribs expand around pulsing heart/lungs, backbone rocks, shoulder rotates, elbow/wrist/waist/knee/ankle show bend arcs, fingers pulse) plus `.visual-card.why-active` for scenario cards.
   - Synced optional Timed mode expiry (`handleTimeout`) with `club.answer(false)`, `marks`, `triggerBodyWhy`, and `club.status`.

## Test lines

`python3 midterm/qa/housetest.py <scratch>/clubhouse-pics`
```
/home/antigravity/Omargamal7/nile-city/midterm/build/clubhouse.html 421388
360x640 checked
390x664 checked
800x1280 checked
1024x716 checked
1366x716 checked
housetest problems: 0
```

`python3 midterm/qa/gametest.py match-weather-report <scratch>/mwr`
```
390x664 34 questions in 3 levels
360x640 34 questions in 3 levels
match-weather-report 390x664 problems: 0
match-weather-report 360x640 problems: 0
1024x768 34 questions in 3 levels
match-weather-report 1024x768 problems: 0
1366x768 34 questions in 3 levels
match-weather-report 1366x768 problems: 0
800x1280 34 questions in 3 levels
match-weather-report 800x1280 problems: 0
```

`python3 midterm/qa/gametest.py egypt-treasure-map <scratch>/etm`
```
360x640 36 questions in 3 levels
egypt-treasure-map 360x640 problems: 0
390x664 36 questions in 3 levels
egypt-treasure-map 390x664 problems: 0
1024x768 36 questions in 3 levels
egypt-treasure-map 1024x768 problems: 0
1366x768 36 questions in 3 levels
800x1280 36 questions in 3 levels
egypt-treasure-map 1366x768 problems: 0
egypt-treasure-map 800x1280 problems: 0
```

`python3 midterm/qa/gametest.py build-a-baller <scratch>/bab`
```
360x640 36 questions in 3 levels
build-a-baller 360x640 problems: 0
390x664 36 questions in 3 levels
build-a-baller 390x664 problems: 0
1024x768 36 questions in 3 levels
build-a-baller 1024x768 problems: 0
800x1280 36 questions in 3 levels
build-a-baller 800x1280 problems: 0
1366x768 36 questions in 3 levels
build-a-baller 1366x768 problems: 0
```

`python3 midterm/qa/gametest.py team-doctor <scratch>/td`
```
360x640 36 questions in 3 levels
390x664 36 questions in 3 levels
team-doctor 360x640 problems: 0
team-doctor 390x664 problems: 0
1024x768 36 questions in 3 levels
team-doctor 1024x768 problems: 0
800x1280 36 questions in 3 levels
team-doctor 800x1280 problems: 0
1366x768 36 questions in 3 levels
team-doctor 1366x768 problems: 0
```

Key phone (`360×640`) and tablet (`1024×768`) screenshots were opened and inspected for Part 1 and all four games.

## Doubts and notes
- `midterm/clubhouse/bank.js`, `things.json`, `missions.json`, and `dev.py` were not modified.
- No Arabic text, question text, right answer, or source line was changed or invented.
- `dev.py` concatenates `garden.js` and `house.js` without an inserted semicolon, so `garden.js` ends with `;` and `house.js` starts with `;`.
- On Linux Chromium, animal emoji text rendered inconsistently (cat emoji appeared blank), so `garden.js` renders animal sprites from cached inline SVG `houseArt` data URIs instead.
- `bank.js` caps single-answer earnings at 150 coins/day, ignores same-day duplicate question IDs, and marks `match-ball` as `once:true` (already granted by `pen-row-3`); `housetest.py` accounts for these rules.
- In `egypt-treasure-map.html`, keeping `.mode-row` single-line on phones means very long textbook citations (such as `Ministry Social Studies Book · PDF 28 · printe...`) truncate with an ellipsis in `body.club` mode.
- In `build-a-baller.html`, `.arm-demo-row` (Bend / Stretch interactive toggle buttons) is hidden on narrow phones (`< 720px`) under `body.club` so all four MCQ answers fit on one screen; it remains visible on tablets and laptops (`>= 720px`).

## What is left / not tested
- Real hardware testing on Nothing Phone 2 and Lenovo Tab M10 HD 2nd Gen (especially garden canvas touch feel and animation smoothness on the slower tablet).
- Listening to Web Audio sound effects on actual device speakers/headphones (only headless Chromium checks were run).
- A real playtest with the child.
- Integration into the full 110 MB combined build alongside the other tools' missions and games (the full build was intentionally not run per brief).
