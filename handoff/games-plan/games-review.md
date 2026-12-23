# Review of all 15 games (facts kept apart from ideas)

All 15 games were played offline inside `midterm/build/index.html` (built from `origin/cli/project-thread-dj7p8n`, commit `f143e4b`) using Playwright Chromium at **phone (`390×664`)** and **10-inch tablet landscape (`1024×768`)** sizes, plus source inspection of `handoff/tools/readable-game/`. Every game loaded with **`0` page errors**, **`0` outside network requests**, and **`0` horizontal overflow**.

Also recorded via `handoff/tools/checks/reacting-picture.js`: percentage of the game picture still in view when the **last answer button** is scrolled into view.

> **Known baseline facts across the 15 games:**
> - **Recorded speech during play:** **0 of 15 games** play spoken narration during questions.
> - **Sound effects:** The 8 standalone framed games (`penalty-shootout`, `plural-crafting`, `spot-the-foul`, `match-weather-report`, `egypt-treasure-map`, `era-draft-league`, `build-a-baller`, `team-doctor`) have `AudioContext` beeps **switched off by default** (`soundOn = false` / `soundEnabled = false`). The 4 `tryouts.html` games (`kit`, `mine`, `egypt`, `glitch`) and the 3 in-page core games (`film`, `cafe`, `pilot`) have **no sound effects at all** during play.
> - **Pre-game screens:** All 12 framed games open on older `stories.json` text cards that duplicate the 37 new animated lessons.
> - **Shared mobile chrome issue:** The 8 standalone framed games stack header + toggle buttons + tier tabs + scoreboard above the stage, eating 350–640 px of a 664 px phone screen.

---

## Summary matrix

| # | Game (`id`) | Subject | Runtime | Items | Phone `H` (`390×664`) | Tablet `H` (`1024×768`) | Picture visible w/ last button (Phone / Tablet) | Verdict |
|---:|---|---|---|---:|---:|---:|---|---|
| 1 | **Penalty Shootout** (`penalty-shootout`) | Arabic | iframe | 30 | 1274 px | 960 px | 63% / 100% | Mixed (mostly tests) |
| 2 | **Film Studio** (`film`) | Arabic | in-page | 9 | 793 px | 768 px | *stage above choices* | **Teaches** |
| 3 | **Plural Crafting** (`plural-crafting`) | Arabic | iframe | 30 | 1776 px | 960 px | 0% / 100% | Tests only |
| 4 | **Kit Room** (`kit`) | Arabic | iframe (`tryouts`) | 6 cards + 3 ref | 607 px | 711 px | *compact text cards* | **Teaches** |
| 5 | **Spot the Foul** (`spot-the-foul`) | Arabic | iframe | 30 + 3 errs | 1254 px | 1102 px | 0% / 95% | Tests only |
| 6 | **Word Mine** (`mine`) | Arabic | iframe (`tryouts`) | 8 jobs | 1183 px | 753 px | *word-tile passage* | **Mixed** |
| 7 | **Match Weather Report** (`match-weather-report`) | Social Studies | iframe | 34 | 1985 px | 1020 px | 0% / 100% | Tests only |
| 8 | **Rescue Egypt** (`pilot`) | Social Studies | in-page | 9 flights | 897 px | 789 px | *map above arrows* | **Teaches** |
| 9 | **Egypt Craft** (`egypt`) | Social Studies | iframe (`tryouts`) | 4 missions (12 steps) | 974 px | 711 px | *pixel map under prompt* | **Mixed** |
| 10 | **Egypt Treasure Map** (`egypt-treasure-map`) | Social Studies | iframe | 36 | 1624 px | 985 px | *map above scroll* | Tests only |
| 11 | **Time Glitch** (`glitch`) | Social Studies | iframe (`tryouts`) | 8 facts + 6 timeline | 783 px | 711 px | *era portals on top* | **Mixed** |
| 12 | **Era Draft League** (`era-draft-league`) | Social Studies | iframe | 36 | 1590 px | 1050 px | 0% / 82% | Tests only |
| 13 | **Nile Diner** (`cafe`) | Maths | in-page | 9 orders | 843 px | 779 px | *menu tiles + tray* | **Teaches** |
| 14 | **Build-a-Baller** (`build-a-baller`) | Science | iframe | 36 | 1501 px | 826 px | 30% / 100% | Mixed (tests-heavy) |
| 15 | **Team Doctor** (`team-doctor`) | Science | iframe | 36 | 1397 px | 1065 px | 0% / 58% | Tests only |

*(Note: `film`, `pilot`, `cafe`, `kit`, `mine`, `egypt`, `glitch`, and `egypt-treasure-map` are not measured by `reacting-picture.js`; their phone framing was inspected directly from live screenshots.)*

---

## 1. Penalty Shootout (`penalty-shootout`)

### Facts
- **What works:** On tablet (`1024×768`), the pitch, goalkeeper, prompt, and both buttons all fit cleanly in one screen. It already has 12 CSS keyframes (`ballGoalLeft`, `ballGoalRight`, `ballGoalTop`, `ballSaved`, `keeperDiveLeft`, `keeperDiveRight`, `keeperBlock`, `netRipple`, `crowdFlash`, `confettiPop`, `flashPulse`, `keeperIdle`). `Chill` mode is on by default, and rematching missed items exists.
- **What is broken or dull:** On phone (`390×664`), the stacked top bar, `Sound/Chill/EN Hints`, 3 tier cards, and scoreboard consume almost the entire screen — only the top half of the goalkeeper is visible above the fold (`H=1274`). Prompts include trap giveaways (`احذر فخّ النهاية بـ «ين»!`, `احذر فخّ «الميادين»!`, `Kasra Trap!` in tier subtitle). Only 3/30 items use a dual object, and none of the 4 object-first items uses a dual. Sound defaults to off and there is no voice.
- **Teaches or only tests:** **Mixed (mostly tests).** It quizzes `مفعول به` identification and signs with a `hint` field, but animation only celebrates or blocks *after* the tap — the ball and keeper do not show *why* a word is the object vs. the doer.

### Ideas
- Collapse phone header + tier tabs + score into one slim 52 px strip so the pitch, sentence, and buttons fit on a 390×664 screen.
- Sync a pass-and-strike animation to the sentence: the `فاعل` (doer) kicks the ball and the ball *lands on* the `مفعول به` (receiver), making object-first word order visibly obvious even before reading the ending.
- Remove giveaway trap banners before the tap; reveal them only after a wrong pick.
- Reduced-motion still frame: arrow arc from doer to receiver with the object word highlighted.

---

## 2. Film Studio (`film`)

### Facts
- **What works:** Best compact layout among the Arabic games on phone (`H=793`) and tablet (`H=768`). One bright animated SVG stage sits directly above the fill-in sentence (`رَكضَ ...`) and four big touch buttons. Switching the motive and replaying changes **both the picture and the Arabic sentence together** — genuinely showing cause and effect for `المفعول لأجله`. It already participates in the core delayed-recall model (`Not started` / `Practising` / `Got it` / `Remembered`).
- **What is broken or dull:** Still only 9 scenes total, with no audio narration during play. Wrong-answer feedback is static text rather than an animated gag showing the *wrong* scene (for example, showing a clock when he picked `صباحًا` instead of a reason). On the pre-game story screen the lead character has a personal name in the text.
- **Teaches or only tests:** **Teaches.** The child acts as director choosing *why* the lead character acted, then watches the consequence play out on screen.

### Ideas
- Play a quick visual consequence for wrong picks too: tapping a time word (`صباحًا`) dims the trophy and pops a big clock; tapping a place word pops a map pin so he sees *why* it answered *when*/*where* instead of *why*.
- Add a 2-step animation for the lead character (idle pose → action pose triggered by the chosen `المفعول لأجله`).
- Reduced-motion still frame: split icon badge (target/trophy vs clock vs map pin) next to the changed ending.

---

## 3. Plural Crafting (`plural-crafting`)

### Facts
- **What works:** Tablet view fits cleanly (`H=960`, 100% picture visible with last button). Has `Chill` on by default, 3 distinct themes (`Crafting Table`, `Diamond-Style Ore`, `Energy Circuit`), and 30 items covering plurals and T3 sentence transformations.
- **What is broken or dull:** **No `<svg>` stage at all** in live play on phone or tablet (only text blocks with `blockShake` / `snapPop` / `orePulse`). Phone height is **1776 px** (`0%` reacting picture visible with the last button); header + toggles + 3 tabs + scoreboard consume ~450 px above the prompt. Prompt `#1` gives away the grammar label: `أكمل بجمع مذكر سالم (فاعل مرفوع): جمعَ .......... محصولَهم.`. Only 2/30 items ask for a dual (both objects), while a dual `ـان` form appears as a wrong distractor in 10 items and is never right as a dual (only broken plural `#17` `إخوان` ends in `ان` and is right).
- **Teaches or only tests:** **Tests only.** It quizzes memorized endings and broken plurals (`المنظر → المناظر`, `الطريق → الطرق`) as MCQ cards without showing a word splitting into stem + ending block.

### Ideas
- Build a compact live SVG **crafting anvil / word workbench** showing the singular stem snap to an ending block (`ـون` / `ـين` / `ـات` / `ـان` — only after balancing the bank so `ـان` is sometimes right!).
- Add animated block-swap on wrong taps (the wrong ending bounces off with a visual count/role badge instead of only shaking).
- Fix the phone top chrome so the workbench + prompt + 2×2 options sit inside ~640 px.
- Reduced-motion still frame: color-coded stem + ending tiles joined side by side.

---

## 4. Kit Room (`kit`)

### Facts
- **What works:** Cleanest, tightest phone layout of all 12 framed games (`H=607` phone, `711` tablet — fits completely above the fold with **zero scrolling**!). Huge Arabic word buttons (`الطَّالِبَانِ`, `رِسَالَتَيْنِ`), red/blue home-and-away kit metaphor (`مرفوع` vs `منصوب`), `Show meaning`, `Kit guide`, and **specific wrong-answer trap explanations** (`traps` object explaining *why* each wrong word fails, e.g., `كتب is the verb: the action itself.`). Already integrated into `midterm/pair.js` (`pairRoom()`).
- **What is broken or dull:** **Zero sound** (`AudioContext` not present). **Zero animation** beyond `jit` and `shake` — no animated jersey swap or walking player. Only 6 cards + 3 referee fixes total, so replay variety is tiny.
- **Teaches or only tests:** **Teaches.** Stepping through Scout → Home or away kit → Sign → Referee builds understanding in sequence with tailored trap feedback for every wrong word.

### Ideas
- Add a crisp **player-shirt WAAPI animation**: the chosen word slides onto a mini player figure who pulls on the red home kit (`ا / و / ضمة`) or blue/white away kit (`ي / كسرة / فتحة`), with the ending letter glowing in sync.
- Reuse the exact jersey colours from `midterm/pair.js` so lesson and game share one visual language.
- Expand cards beyond 6 (covering `الرسالتان` as a subject card too) — any new Arabic sentences: **needs a person**.
- Reduced-motion still frame: player wearing the finished jersey with the sign letter underlined.

---

## 5. Spot the Foul (`spot-the-foul`)

### Facts
- **What works:** Crisp basketball court SVG (`free-throw hamza line`, `REF CALL` sign, hoop/net) with 7 CSS keyframes (`shotSwish`, `shotFoul`, `flagWave`, `netRipple`, `refPulse`, `bannerPop`). Good coverage of `همزة القطع وألف الوصل` (T1) and real sheet error-spotting sentences (`err-p14`, `err-p22`, `err-p33`). On tablet, 95% of the court stays visible with the last button.
- **What is broken or dull:** On phone (`390×664`), `0%` of the court stays visible with the last button; the top chrome + scoreboard + court + tier tabs + handbook accordion push the question completely off the bottom (`H=1254`). Even on **tablet (`1024×768`)**, the question barely starts peeking in at the bottom edge (`H=1102`)! Mixes `الهمزة المتطرفة على الألف` (`#16–18, #20, #29–30`), which `lessons-list.md` notes has no separate lesson among the 37. Sound defaults to off and there is no speech.
- **Teaches or only tests:** **Tests only.** True/false rule checks and MCQ spelling picks celebrate with a swish or foul whistle/flag after answering, without showing *why* `و` silences `ألف الوصل` or why a hamza sits on the line.

### Ideas
- Move the `Coach Handbook`, tier tabs, and scoreboard into compact drawers/pills so the court **and** question **and** choices all fit cleanly on tablet (`1024×768`) and phone (`390×664`).
- Add a **live «و» sound-test button animation**: a bouncing `و` tile slides in front of the Arabic word; if `ألف الوصل`, the alif dims and goes transparent as the arc jumps straight over it (needs a person for any spoken Arabic playback).
- For `الهمزة المتطرفة`, zoom the last two letters onto the baseline so the child sees the vowel/`سكون` pushing the hamza down onto the line.
- Reduced-motion still frame: `و` + word with faded/bold alif and baseline mark.

---

## 6. Word Mine (`mine`)

### Facts
- **What works:** Clean, readable phone layout (`H=1183` phone, `753` tablet fits almost completely). Big, comfortable Arabic word-block tiles in a real passage (`The letters` + `The countryside`), with tailored `traps` feedback explaining *why* a wrong tile fails (e.g., `المديرين comes after إلى: it’s مجرور.`), plus full `irab` shown after finding the word.
- **What is broken or dull:** **Zero sound** and **zero animation** beyond `jit` and `shake` — mining a word does not crack stone or pop a gem. Only **2 passages / 8 jobs** total. Prompt hints sometimes name the exact ending (`ending ـون`, `ending ـِينَ`, `ending ـَيْنِ`), turning comprehension into visual pattern-matching.
- **Teaches or only tests:** **Mixed.** Great contextual passage reading and specific trap explanations, but no animated feedback showing the word’s link back to its verb.

### Ideas
- Add a light pickaxe tap + glowing **color-coded gem pop** (`ruby` = `فاعل`, `sapphire` = `مفعول به`, matching the existing legend — or harmonize with Kit Room’s red/blue shirts) and draw a brief connector line back to the verb it answers.
- Hide ending hints (`ending ـون`) in the main mode; keep them inside an optional hint toggle so he must check the word’s *job*.
- Reduced-motion still frame: mined word glowing in its role color with a curved arrow to its verb.

---

## 7. Match Weather Report (`match-weather-report`)

### Facts
- **What works:** Rich 34-item bank covering weather vs. climate, elements, seasons/solstices/equinoxes, Khamasin winds, climate regions, and map tap targets (`مرسى مطروح`, `القاهرة` trap, `الغردقة`). **Tablet (`1024×768`) layout is strong:** Egypt radar map sits side-by-side beside the question and choices (`100%` visible). Has `feedback` text per item and `Chill`/rematch modes.
- **What is broken or dull:** **Two verified bugs/faults:**
  1. **Map label collision** confirmed by `known-faults.js` AND visible in our tablet screenshot: `مدار السرطان` overlaps `أسوان` (`25×6 px`).
  2. **Phone (`390×664`) layout breaks above the fold:** the title wraps 1–2 words per line next to the menu button, and chrome + toggles + scoreboard + 3 tier buttons push **100% of the map and question below the fold** (`H=1985`, `0%` visible with last button).
  - Also, Tier 1 shuffles all 11 items randomly every run, so the 4 core weather-vs-climate questions may show up near the end. Only 2 keyframes (`pulseDot`, `radarPulse`). Sound off, no speech.
- **Teaches or only tests:** **Tests only.** It quizzes memorized facts and definitions with text feedback; the radar map only highlights a dot instead of demonstrating *short day vs. long season* or *sun rays shifting across tropics*.

### Ideas
- Fix the `مدار السرطان` / `أسوان` label offset on the map SVG, and stack a slim phone header so the map toggle + question + choices sit cleanly above the fold on `390×664`.
- Add a **sun-ray tilt slider / timeline animation** for Tier 2 (moving the perpendicular sunbeam between `مدار السرطان`, `دائرة الاستواء`, and `مدار الجدي` as the Earth spins around the Sun) and a **1-day vs. 1-year flip card** for Tier 1.
- Pin the 4 weather-vs-climate items first (not shuffled away) so the lesson flows directly into them.
- Reduced-motion still frame: labeled sun-angle diagram with the active tropic highlighted.

---

## 8. Rescue Egypt (`pilot`)

### Facts
- **What works:** Excellent phone (`H=897`) and tablet (`H=789`) layout. The Egypt latitude/longitude grid (`25°E–37°E`, `22°N–32°N`) with red crosshair lines and helicopter sits cleanly above the arrows and radio call (`دائرة عرض ٣٠° شمالًا وخط طول ٣١° شرقًا`). Live tapping or arrows move the coordinates immediately, showing the direct link between numbers and map position. Uses the delayed-recall tracking model.
- **What is broken or dull:** **No sound effects or radio voice** during flight. The helicopter hops with minimal visual drama (no propeller spin, flight trail, or drop-off animation when arriving). Only practises reading grid coordinates — does not test `دائرة الاستواء` or `خط جرينتش` from `ss01`.
- **Teaches or only tests:** **Teaches.** Moving the helicopter along the red latitude and longitude crosshairs teaches coordinate intersection directly by action and consequence.

### Ideas
- Animate a curved **dashed flight path**, spinning rotor, and supply-crate parachute drop on arrival (with a short compass pulse showing “too far north/east” on misses instead of just numbers).
- Highlight the active latitude ring in one color and longitude line in another, sliding them smoothly as he taps.
- Reduced-motion still frame: both colored grid lines intersecting at the target pin with a dotted line from start to finish.

---

## 9. Egypt Craft (`egypt`)

### Facts
- **What works:** Compact layout (`H=974` phone, `711` tablet — fits completely on tablet!). Clear 4-mission progression (region map tap → mine site → product use → renewable vs. non-renewable energy station + why question). Strong thematic match to `ss09a` and `ss09b`.
- **What is broken or dull:** **Zero sound** and **zero animation** beyond `jit` and `shake`. On phone (`390×664`), the prompt sits above the blocky map so the bottom half of Egypt is clipped below the fold. `البحر المتوسط` label straddles the left map border in the phone screenshot. No mining visual (ore, furnace, solar rays, spinning wind turbine) — just colored grid squares and buttons.
- **Teaches or only tests:** **Mixed.** Building the city/station choices links mines to real products and clean energy causes, but visually it plays like plain cards over a static pixel grid.

### Ideas
- Add a small animated **station cutaway** when picking an energy plant: sunbeams charging batteries at `بنبان`, spinning turbine at `جبل الزيت`, rushing dam water at `السد العالي`, vs. smoke puff from coal/oil — making clean vs. dirty visibly obvious.
- Show a crisp mine-to-product pop (iron ore → rails, gold nugget → jewellery, phosphate → wheat crop) on completing each mission.
- Re-center `البحر المتوسط` inside the sea tiles on phone.
- Reduced-motion still frame: lit clean-energy icons with no smoke vs. fuel icons with smoke cloud.

---

## 10. Egypt Treasure Map (`egypt-treasure-map`)

### Facts
- **What works:** Clean, readable Egypt SVG map with compass rose, Tropic of Cancer dashed line (`23.5°N`), Nile Delta, Red Sea mountain triangles, and `Cities` toggle. Tablet height is compact (`H=985`). Covers all 5 revision-sheet maps (36 items total) across 3 tiers with `Chill` and rematch modes.
- **What is broken or dull:** On phone (`390×664`), `H=1624` — the map fills the screen above the fold, pushing the prompt and answer buttons completely below. Only 1 CSS keyframe (`pulseRing`). Sound defaults to off, no narration. Every question is pin-recall (“Number X points to…”); it never shows *why* a landform formed or what a project does.
- **Teaches or only tests:** **Tests only.** Pure map-label memory drill; helpful for exam maps, not for understanding causes.

### Ideas
- Add a **split / collapsible map pill on phone** (or shrink the map container to ~260 px tall while answering) so the pin, prompt, and 2×2 options appear together on `390×664`.
- Animate a **magnifying zoom + brief landform icon** when a pin is found (waves for lakes, fish pond icon for `بركة غليون`, ship sailing through `قناة السويس`, solar glint at `بنبان`).
- Link wrong taps to a short compass-bearing nudge (e.g., dashed arrow pulsing west/east toward the right region) rather than simply lighting red.
- Reduced-motion still frame: zoomed pin badge + icon + directional line.

---

## 11. Time Glitch (`glitch`)

### Facts
- **What works:** Clever, engaging premise (“repair a scrambled museum time-machine report”) that trains spotting **exact historical misconceptions** (`رمسيس` → `مينا`, `الدولة الحديثة` → `الدولة القديمة`, `تحتمس الثالث` → `أحمس`, `بطليموس الأول` → `الإسكندر الأكبر`). Tight heights on both phone (`H=783`) and tablet (`H=711`). Tailored `jh` / `fh` / `why` explanations for every item.
- **What is broken or dull:** **Verified live layout bug on phone (`390×664`):** in `shots2/glitch-phone.png`, the Arabic era labels under the first two portals collide with zero gap (`الحديثالعصر` between `العصر الحجري الحديث` and `العصر الحجري القديم`)! **Zero sound** and minimal visual glitching (only `jit` / `shake` on wrong tap; static striped portals). Only 8 facts + 6 timeline events total.
- **Teaches or only tests:** **Mixed.** Spotting and repairing wrong claims forces genuine understanding (not passive recognition), but the striped dome portals show no historical art or era transition.

### Ideas
- Fix the phone portal label spacing immediately (show 1–2 short words or a 2-row wrapped grid so Arabic labels never touch).
- Add a crisp **era-glitch effect & repair wipe**: a glitch card flickers with a misaligned silhouette (e.g. a pyramid stamped onto `الدولة الحديثة`); when he fixes it, the card slides smoothly across the timeline rail into its true portal (`الدولة القديمة`) and swaps in the right icon.
- Reduced-motion still frame: timeline strip with the misplaced icon crossed out and an arrow pointing to the true era.

---

## 12. Era Draft League (`era-draft-league`)

### Facts
- **What works:** Strong 36-item coverage across `ss05`, `ss06`, `ss07`, and `ss08` (natural vs. human factors, Stone Ages, kingdoms, Ptolemies, Romans, Islamic conquest). 4 CSS keyframes (`stampIn`, `cardShake`, `netSwish`, `sparkDrop`).
- **What is broken or dull:** **Worst vertical layout bloat on tablet (`1024×768`)** — even on a 10-inch tablet, `0` answer buttons fit above the fold (header + toggles + 4 stat boxes + 3 tier buttons + draft board eat ~600 px before the card even begins; `H=1050`, phone `H=1590`, `0%` visible with last button). **No visual stage or card illustration** — just a tiny corner icon and text cards! Sound off, no speech.
- **Teaches or only tests:** **Tests only.** Pure MCQ/TF sorting draft; the card stamp celebrates after the answer rather than illustrating *why* a factor is natural vs. human or *where* a king belongs in time.

### Ideas
- Replace the 4 oversized stat boxes + 2-row header with one slim bar so card + team bins + choices fit above the fold on both `390×664` and `1024×768`.
- Add **two visual team benches / era shelves** that visibly accept the drafted card: as he picks a team, the card physically flies into the `Natural` (river/sun) vs `Human` (army/crown) bench or onto the chronological **Era Strip** (`Old` → `Middle` → `New` → `Ptolemaic` → `Roman`).
- Give wrong drafts a gentle bounce back with a short contrast icon (e.g. “People built this → Human”).
- Reduced-motion still frame: drafted card seated on its era shelf with color-coded edge.

---

## 13. Nile Diner (`cafe`)

### Facts
- **What works:** Tight, joyful layout on phone (`H=843`) and tablet (`H=779`). Clear 6-item visual menu (`Burger 42.50`, `Pizza 35.75`, `Fries 18.75`, `Salad 14.30`, `Juice 15.25`, `Ice cream 24.50`), customer avatar with budget/order constraints, and editable diner name (`Nile Diner` / `Mango Café` / `Moon Bites`) — already a tiny seed for RPG customization! Real Maths practice (decimal addition + change checking).
- **What is broken or dull:** **No sound.** Tray slots sit just below the fold on `390×664`. Clicking food pops items onto the bill without animating food onto a plate or coins/bills counting back as change.
- **Teaches or only tests:** **Teaches.** Building a real meal inside a budget and calculating/checking change teaches decimals through concrete manipulation.

### Ideas
- Animate chosen snacks dropping onto the serving tray and **EGP bills/coins sliding across the counter** when returning change (aligning decimal columns visibly: `6.30 + 3.95`).
- Let unlocked shop decor/themes (from the future RPG rewards plan) appear right inside the diner sign and counter!
- Reduced-motion still frame: receipt with aligned decimal points beside counted change notes.

---

## 14. Build-a-Baller (`build-a-baller`)

### Facts
- **What works:** **Strongest Science tablet layout (`1024×768`)** — full SVG skeleton (with `BACK VIEW` backbone inset) sits beside the prompt and all 4 answer buttons in one crisp screen (`H=826`, `100%` visible!). 36 items across 3 tiers (skeleton, joints, muscles, animals/camel).
- **What is broken or dull:** On phone (`390×664`), header + tiers + scoreboard push the skeleton half off-screen (`30%` visible with last button, `H=1501`). Only 2 CSS keyframes (`gentlePulse`, `swishPop`) — **the skeleton’s arm never actually bends or shoots**. Giveaway in tap-target prompts: `Tip: Target: Skull (head bone).` before offering `"skull"`. Sound off, no speech.
- **Teaches or only tests:** **Mixed (tests-heavy).** Tapping bones on the skeleton teaches anatomy location better than plain text, but MCQs dominate (`21/36`) and nothing animates muscle contraction pulling a bone.

### Ideas
- Add a **live contracting-muscle animation** on the skeleton’s shooting arm: flexing shortens/thickens the inner biceps curve and rotates the forearm upward to toss the basketball toward a mini hoop.
- Hide giveaway `(head bone)` / `Target: Skull` tips until after a wrong tap.
- Make the skeleton compact or collapsible on phone (`390×664`) so taps + prompt stay together.
- Reduced-motion still frame: bent arm with shortened/bold inner muscle + relaxed outer muscle arrow.

---

## 15. Team Doctor (`team-doctor`)

### Facts
- **What works:** Cute soccer-clinic theme with live `DIET / SLEEP / MOVE` gauges and an X-ray player SVG (`BACK VIEW` inset) with `scanSweep` and `sparkFly` keyframes. 36 items across 3 tiers (body check, training clinic, match-day health).
- **What is broken or dull:** **Worst phone & tablet framing of the Science pair:** phone `H=1397` (`0%` picture visible with last button); even on tablet (`1024×768`, `H=1065`), only `58%` of the X-ray stays visible with the last button and the tap prompt pushes the skeleton down. Tapping zones only scans/pulses — no animation showing how diet/sleep/movement change the player’s energy or bones. Sound off, no speech.
- **Teaches or only tests:** **Tests only.** Despite the clinic framing, gameplay is mostly standard MCQ/TF and anatomy-pin quizzes with gauges that act as passive score bars.

### Ideas
- Tie `DIET / SLEEP / MOVE` directly to a **visible player stamina & recovery animation** (tired slouching player perks up, stretches, sprints cleanly when the child diagnoses the right healthy habit).
- Tighten the tablet layout (`1024×768`) to match Build-a-Baller’s side-by-side grid (fitting `100%` of the X-ray next to the question and choices) and move chrome into one slim bar on phone.
- Reduced-motion still frame: before/after posture silhouette beside the 3 gauges.
