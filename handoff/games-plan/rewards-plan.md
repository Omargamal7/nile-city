# RPG rewards & progression plan (over the 15 games)

This is a **plan only** — no code has been built. It proposes three options for adding an RPG-style layer (earning, levels, characters, and rooms) on top of the **15 existing games**, while keeping all **37 lessons completely free of scores**.

---

## 1. Non-negotiable guardrails

1. **Lessons stay 100% score-free.**
   - None of the 37 explanations (`midterm/pair.js` + `midterm/lessons/*`) shows coins, XP, streaks, timers, badges, or ranks.
   - A lesson’s only connection to the RPG layer is a clean door: finishing the lesson offers its matching game (`pairRoom()` in `midterm/pair.js` already demonstrates this flow).
2. **Rewards come from understanding, not guessing.**
   - **No rapid-tap farming:** A tap within ~1.2 s of a new question (before reading) or spamming retries does not award coins/XP.
   - **Separate `alone` vs `help`:** Games already know (or can report) whether the child used a hint, `Show meaning`, or missed first (`first` / `total` in `tryouts.html`, `missed` & `local.hints` in the 3 core games). Full mastery rewards require **clean understanding**, not hint-assisted tapping.
   - **Three tiers of earning (highest reward for real retention):**
     - *First-try understanding* in a matching game round (with no hints used) → **standard reward**.
     - *Repair bonus:* missing an item, reading the explanation/trap, and getting that **missed concept right on rematch** → **small repair reward** (encourages learning from mistakes instead of rage-quitting).
     - *Later-day recall bonus:* returning on a **different calendar day** (`today() > gotDate`) and passing a fresh item **without choices first** (using the core games’ existing `Remembered` pattern) → **highest reward + level/rank upgrade**.
   - **Diminishing / zero rewards for re-grinding:** Repeating an already-mastered Tier 1 round on the same day earns `0` coins (it can still be replayed freely for practice or fun).
   - **No timers required for rewards:** `Chill` stays the default; rewards never depend on rushing.
3. **Offline-first across Android phone, 10-inch tablets, and Linux.**
   - No backend, no login, no external images/fonts/CDNs — every asset is inline SVG + CSS + existing local fonts.
   - Keeps the built page usable offline on **360–390 px Android phones**, **10-inch tablets (`1024×768` / `800×1280`)**, and **Linux desktop**.

---

## 2. Grounding in Nile City’s real architecture (facts from `f143e4b`)

Any RPG layer sits directly on infrastructure that already exists in `handoff/tools/readable-game/main-page.html`:

- **Two players already exist:** `player` is `0` or `1`.
- **Two separate `localStorage` keys exist today:**
  - `nileClub.v1.<player>` (lines 1348–1360) stores the **3 in-page core games** (`film`, `cafe`, `pilot`), including `log`, `plays`, `shop` (the 3 Nile Diner names: `Nile Diner / Mango Café / Moon Bites`), and delayed-recall levels (`Not started`, `Practising`, `Got it`, `Remembered`).
  - `nileClub.extra.<player>` (lines 2111–2114) stores the **12 framed games**, favourites, viewed flags, and the **37 lessons**.
- **Existing backup gap:** The `NC1-<player> <JSON>` clipboard backup/restore tool (lines 1312–1332) **only backs up `nileClub.v1.<player>`**. It currently misses `nileClub.extra.<player>` — so wiping browser storage on Android would lose all 12 framed games and any rewards stored there.
- **Iframe sandbox bridge:** The 12 framed games run in `<iframe sandbox="allow-scripts">` (no `allow-same-origin`, so they cannot read or tamper with `localStorage`). They talk to the parent only via `postMessage` (`{event:'return'}`, `{event:'school'}`, and `{event:'progress', value}` capped at `600000` bytes).
- **Bundle size reality:** `midterm/build/index.html` is already **~110 MB** because of embedded MP3 recordings. Any RPG art must stay lightweight **inline SVG** (tens of KB, not megabytes of PNGs or new audio).
- **Storage caveat on Android & Linux:** Under `file://` in some Android browsers/WebViews, `localStorage` can be reset by app updates, cache clears, or opening from a different path. On a local HTTP server or PWA, persistence is more reliable — either way, an upgraded **`NC2-` full backup/restore text code** (and optional `.json` download) is essential so progress moves cleanly between phone, tablet, and Linux.

---

## 3. Three options

### Option 1 — Minimal Club Locker & Rank Track
*Lightweight progression with one customizable character and one shared locker.*

- **How it plays:**
  - **Character:** One starter Nile City SVG player (skin, hair, jersey color, football/book accessory) shown on the main club hub and beside completed games.
  - **Earning:** A single currency (**Stars** or **Tokens**) earned only from verified game milestones (first clean tier clear, repair rematch clear, next-day recall win). Zero rewards inside lessons.
  - **Levels:** One simple 6-step club rank track (`Rookie` → `Scout` → `Starter` → `Playmaker` → `Captain` → `Nile Legend`) driven by **unique concepts mastered**, not total points farmed.
  - **Rooms:** **1 screen** — a single **Trophy & Kit Locker** shelf displaying earned district badges (Arabic, Social Studies, Maths, Science), jerseys, and unlocked items.
- **Architecture changes:**
  - Add a compact `rpg` object inside `nileClub.extra.<player>` (stars, owned items, equipped avatar, ledger of rewarded `{gameId, tier, date, kind}` keys to prevent double-farming).
  - Read existing `statsOf(k)` + `progress(i)` after a game exits or posts `progress` — **zero changes required inside the 12 game files** except optionally tagging `hintUsed` / `firstTry` cleanly.
  - Upgrade `NC1-` backup to include `nileClub.extra.<player>` (or add a separate `NC2-` full export/import).
- **Offline Android / Tablet / Linux fit:** Minimal SVG (< 30 KB), zero performance impact, effortless single-column phone locker and 2-column tablet shelf.
- **Cost:** **Low** (roughly 1–2 small PRs; inline SVG sprites + ~250 lines of JS/CSS; `< 40 KB` added to bundle).
- **Risk:**
  - *Learning risk:* Low — clean separation keeps lessons quiet and avoids noisy economies. Might feel too modest after 2–3 weeks for a 10-year-old who wants deeper RPG play.
  - *Technical risk:* Low — does not modify any of the 12 iframe game engines, though anti-guessing precision is limited to what `tryouts.html` and the 8 standalone games already report in their saved JSON.

---

### Option 2 — Nile City Clubhouse & Quest Board *(Recommended)*
*A focused, rewarding RPG hub connecting Lesson → Game → Recall to customizable rooms and a character.*

- **How it plays:**
  - **Quest Board (connects all 3 parts cleanly):** A home-screen strip shows 1–3 clear **Quests**, each following the owner’s exact learning flow:
    1. *Open lesson* (score-free; marks door unlocked)
    2. *Play matching game part* (e.g., Kit Room cards #1–2, or Match Weather Tier 1) → earns **Mastery Coins**
    3. *Next-day recall check* (fresh question on a later day) → upgrades the quest to a **Gold Stamp** + bonus coins + Rank XP
  - **Character:** One customizable hero avatar with unlockable Nile-themed outfits (goalkeeper gloves, explorer hat, ancient scribe scroll, Pharaoh crown, astronaut/scientist coat, Nile Diner apron).
  - **Levels:** Subject-specific levels (**Arabic**, **Social Studies**, **Maths**, **Science**, capped gently so no subject is left behind) plus an overall **Club Level** unlocked by **distinct mastered skills + recall stamps**.
  - **Rooms (3–4 themed preset rooms):**
    1. **Pitch & Kit Locker** (Arabic grammar/spelling unlocks)
    2. **History Museum / Explorer Tent** (Social Studies unlocks: pyramids, map compass, Suez ship, fish pond, solar panel)
    3. **Nile Diner Counter** (expands the existing `names[data().shop]` concept into visible awning, tables, menu props)
    4. **Lab / Training Clinic** (Science unlocks: skeleton poster, basketball hoop, recovery bench)
    Each room has **5–6 fixed slot spots** (tap slot → pick unlocked item) — tactile and joyful on a 390 px phone without fussy drag-and-drop!
  - **Shop:** Calm, transparent prices (no loot boxes, no chance crates, no timers, no paywalls). Items show which game/skill inspires them.
- **Anti-guessing mechanics:**
  - Small shared `reportResult` event added to the existing `postMessage` bridge so the parent receives **one standardized record** from every game: `{ gameId, itemId, firstTry, hintUsed, repaired, elapsedMs, recalledNextDay }`.
  - Parent awards coins **only** when `elapsedMs >= 1200`, `hintUsed === false` (or reduced repair bonus when `repaired === true`), and the `(gameId, itemId, tier)` slot has not already been paid out today.
  - Lessons emit zero RPG events — only `{ unlockedGameId }` so the Quest Board highlights the right game.
- **Architecture changes:**
  - New self-contained `midterm/rpg/` folder (e.g., `rpg.js`, `rooms.js`, `art.js`, `style.css`), keeping `lesson.js` and all 37 lessons untouched except adding a single `gameLink` field (out of scope here, future build).
  - Upgrade `NC1-` backup to **`NC2-`** covering **both** `nileClub.v1.<player>` and `nileClub.extra.<player>` with a one-tap **Copy save code / Restore save code** + optional `.json` file save for moving between Android phone, 10" tablet, and Linux.
  - Tiny 5–10 line event hook inside each of the 12 framed games + 3 core games (keeps `sandbox="allow-scripts"` security intact).
- **Offline Android / Tablet / Linux fit:** Pure inline SVG (`~120–220 KB` total, negligible next to 110 MB audio). Fixed slot-tap rooms work great at `390×664` (1 room view with 2×3 slot buttons) and shine on `1024×768` tablets (full wide room + avatar standing inside). Respects `prefers-reduced-motion` (still placements instead of pop animations).
- **Cost:** **Medium** (roughly 4–6 focused PRs after the 15-game layout/animation fixes; ~1,200–1,800 lines of JS/SVG/CSS; small standardized `postMessage` hook across the 15 games; `NC2-` save migration).
- **Risk:**
  - *Learning risk:* Moderate if the shop steals focus from studying. Mitigated by: fixed small coin caps per day, no random boxes, lessons stay score-free, and the biggest rewards wait for **next-day recall**.
  - *Technical risk:* Moderate — editing the 15 games’ `postMessage` hooks must be carefully tested so saved progress (`clubStore`) stays backward-compatible. Requires checking each game’s `localStorage` JSON cap (`600000` bytes).

---

### Option 3 — Full District-Map RPG & Free-Place Room Builder
*Walkable Nile City map, companions, skill trees, and free-placement decorating.*

- **How it plays:**
  - **World map:** An interactive animated district map of Nile City where the character walks between buildings (Stadium, Film Lot, Museum, Weather Desk, Diner, Clinic), unlocking fogged areas as units reach mastery.
  - **Characters & companions:** Customizable hero plus unlockable animated NPC companions (e.g., coach, captain, explorer) giving short non-graded reminders between games.
  - **Skill trees & levels:** Branching perk trees per subject (e.g., *Visual Theme unlocks*, *Boss Rematch plaques*, *Rare Room Props*) tied to multi-day recall streaks and cross-topic challenges.
  - **Free-place room builder:** Multi-room isometric or grid canvas where the child drags, rotates, and layers furniture, trophies, plants, and wallpaper.
- **Architecture changes:**
  - Full RPG engine layered over the parent shell, custom drag-and-drop touch canvas/SVG editor (phone + tablet gestures), new companion dialogue scripts (**needs a person** for any Arabic), deep per-item mastery database across all 543 exam tasks + 15 games, and full `NC2-` file export/import.
- **Offline Android / Tablet / Linux fit:** Heaviest to maintain and tune. Drag-and-drop layering is awkward on a `390×664` Android phone and needs careful performance testing on older Android WebViews (especially alongside a 110 MB HTML file).
- **Cost:** **High** (multi-week effort; 3,500–6,000+ lines; extensive SVG art and touch QA across phone/tablet/Linux; higher regression risk inside `main-page.html`).
- **Risk:**
  - *Learning risk:* **High** — rich decorating loops and district grinding can easily overshadow the actual revision sheets and tempt the child to spend 20 minutes decorating per 3 minutes of Arabic.
  - *Technical risk:* **High** — complex state migrations, harder to debug inside a single 110 MB offline HTML file, and risk of breaking drag/scroll on Android touchscreens.

---

## 4. Side-by-side comparison

| Dimension | Option 1: Minimal Locker | Option 2: Clubhouse & Quest Board *(Recommended)* | Option 3: Full District RPG |
|---|---|---|---|
| **Earning** | Stars from clean tier clears & recall | Mastery Coins from first-try, repair, & next-day recall (daily cap, no grinding) | Multi-currency economy + skill-tree unlocks |
| **Levels** | 1 linear club rank track | Subject levels + overall Club Level | Branching skill trees + district unlocks |
| **Characters** | 1 avatar (basic colors/gear) | 1 customizable avatar (subject outfits & props) | Hero + animated companions |
| **Rooms** | 1 shared Trophy & Kit Locker | 4 themed rooms with 5–6 tap-to-place slots each | Free-placement drag-and-drop multi-room builder |
| **Lessons score-free?** | Yes | Yes | Yes |
| **Anti-guessing strength** | Medium (uses existing end-of-round stats) | **High** (standardized per-item `postMessage` report) | High |
| **Cross-device offline save** | Upgraded `NC2-` text backup | Upgraded `NC2-` text + `.json` file backup | Full `.json` export/import + schema versioning |
| **Effort / Cost** | **Low** (~1–2 PRs, `< 40 KB`) | **Medium** (~4–6 PRs, `~120–220 KB`) | **High** (multi-week, `500 KB–1+ MB`) |
| **Phone (`390×664`) UX** | Very clean | Very clean (tap slots, no dragging) | Cramped/fiddly dragging |
| **Overall Risk** | Low (may feel thin quickly) | **Low–Moderate** (best balance) | High (scope & distraction risk) |

---

## 5. Recommended sequence before building any RPG

1. **First:** Fix the **lesson → game links** (using `lesson-to-game.md`) and the **concrete phone/tablet bugs** found in `games-review.md` (especially `glitch` colliding Arabic labels, `match-weather-report` overlapping map labels + phone chrome, `era-draft-league` tablet/phone chrome, `plural-crafting` never-right `ـان` distractors + missing visual stage, and `NC2-` full backup).
2. **Second:** Build **Option 2’s smallest vertical slice** (1 Quest card + 1 avatar + 1 room with 5 slots + standardized `postMessage` reward hook for just `kit` and `match-weather-report`) and **try it with the child** before expanding to all 4 rooms and all 15 games.
3. **Never** add scores, timers, coins, or loot boxes inside the 37 lessons or Exam Mode.

---

## 6. Decisions needed from the owner

1. Which option fits best: **Option 1**, **Option 2 (Recommended)**, or **Option 3**?
2. Should **Maths (`cafe`)** and **Science (`build-a-baller`, `team-doctor`)** earn into the same clubhouse, or keep Arabic + Social Studies as the main midterm quest track?
3. How should progress move between Android phone, 10-inch tablet, and Linux — is a one-tap **Copy/Paste `NC2-` save code + Download/Import `.json` file** sufficient (since everything stays 100% offline with no server)?
4. Any theme preference for the avatar and rooms (football clubhouse, ancient Egypt museum, or a mix of both)?
5. Keep the **2-player switcher** (`Player 1` / `Player 2`) with separate coins, avatars, and rooms?
