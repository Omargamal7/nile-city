# Worker 4 Handoff — Game 4: ⛏️ Egypt Treasure Map (`egypt-treasure-map.html`)

**Status:** Complete & Verified  
**Deliverable:** `/home/antigravity/kids-games/egypt-treasure-map.html` (116,813 chars / 122,826 bytes, single self-contained offline `file://`-safe HTML file)  
**Source Data:** Embedded verbatim from `/home/antigravity/.agents/teamwork/explorer_m3_map/verified-items.json` (36 `verifiedBy: "image"` items across Tiers 1/2/3 = 12/12/12 + all 19 calibrated `mapGeometry` layers).  
**Read-Only Repo Status:** `git -C /home/antigravity/Omargamal7/Begoodboy status --short --branch` → `## main...origin/main` (clean, untouched).

---

## 1. Gameplay & Map Implementation

- **Original Blocky Expedition Theme** (zero copyrighted Minecraft/Mojang names, logos, textures, or trademarks):
  - Warm sandstone grid table, emerald-slate header HUD, beveled parchment cards, original inline SVG ore block badges & treasure chest, compass rose (`N / E / S / W`).
- **Calibrated Egypt Map SVG (`<svg id="egyptMap" viewBox="0 0 650 560" style="direction: ltr;">`)**:
  - Renders ALL 19 `mapGeometry` layers using the exact equirectangular projection from `verified-items.json` (`lon: 24.4..37.1`, `lat: 21.6..32.0`):
    - Neighbor land grid, Mediterranean & Red Sea, Egypt Mainland (Western Desert), Eastern Desert + subtle Red Sea Mountain ridge, Sinai Peninsula, translucent northern Mediterranean Climate strip, Qattara Depression contour, Nile Delta, Gulf of Suez, Gulf of Aqaba, Nile Valley & River, Rosetta & Damietta branches, Lake Nasser, Lake Bardawil, Suez Canal, dashed Tropic of Cancer (`23.5°N`) line, toggleable non-spoiling City Markers (`Cairo`, `Alexandria`, `Marsa Matrouh`, `Hurghada`, `Aswan`), and Compass Rose.
- **Two Single-Correct Map-Reading Modes**:
  - **Mode A — Pin → Name (`pin-to-name`)**: Pulsing target pin (`?` or revision Arabic numeral, zero text spoiler) on the map; player picks 1 of 4 dynamically shuffled Arabic answer choices. On answer, reveals the pin badge on the map (`✓` green / `!` red) and updates the `aria-live="polite"` feedback with Arabic answer + isolated English hint.
  - **Mode B — Name → Pin (`name-to-pin`)**: Used on eligible `tap-target` items (~every 3rd question, never on the 3 `mcq`-only items). Shows 4 clickable numbered pins (`1–4`) on the map guaranteed **>= 52.3 SVG units apart** (verified across all 33 `tap-target` items), with generous `r="25"` SVG hit circles, keyboard `Enter`/`Space` support, **plus** synced `>= 48px` quick-tap buttons (`Pin 1`–`Pin 4`) directly beneath the map for effortless mobile taps.
- **Progression & Modes**:
  - **3 Tiers (`data-tier="1|2|3"`)**: Warm-Up (12), Core (12), Boss (12).
  - **Quick Revision Map Browser (`data-mapgroup="1..6"`)**: 6-item mini-expeditions for Revision Maps 1–5 (`خرائط المراجعة ١–٥`) plus Textbook Bonus (`B01`).
  - **Rematch Missed (`إعادة المحاولة في الأسئلة الفائتة`)**: Wrong answers do not increment score, reset streak, show kid-friendly hint, and queue for a dedicated rematch/repair round from the Summary screen.
  - **Badges**: `first_win`, `map_scout`, `gold_miner`, `perfect_run`, `boss_clear`, `explorer_legend`.
  - **LocalStorage**: Key `kids_games_v1_egypt-treasure-map`, wrapped in `try { ... } catch {}`, matching exact schema `{bestScore, bestAccuracy, tiersCompleted, badges, streakBest, totalPlayed, lastPlayed}`.

---

## 2. DOM, UX, Offline, RTL & Privacy Audit

- `<a href="index.html">← Menu / القائمة</a>` present and cleanly bidi-separated.
- `#soundToggle` default `aria-pressed="false"` (Web Audio API synth SFX only — chimes, clunk, win fanfare).
- `#chillToggle` default `aria-pressed="true"` (untimed chill mode ON by default; when OFF displays calm 30s compass bar).
- `#transToggle` default `aria-pressed="true"` (toggles `body.hide-trans` to hide `.trans` hints/labels).
- `role="status"` + `data-testid="score"` & `data-testid="streak"` live counters.
- Visible `<small class="cite">` on every scored question (`Term 1 Revision · Map X · PDF Y` or `Ministry Social Studies Book · PDF X · printed Y`); verbatim `source`/`sourceAnswer`/`pdf`/`printed`/`verifiedBy: "image"` preserved inside embedded JS.
- **Static Checks:**
  - External URLs (`http://`/`https://`/`//cdn`): **0** (only XML namespace string `http://www.w3.org/2000/svg`).
  - `fetch()` / `XMLHttpRequest`: **0**.
  - `minecraft` / `mojang`: **0**.
  - Privacy (`mls`, `Learn Care Belong`, `Primary 5A–H`, `Grade 5A–H`, `CamScanner`, `eyJ...`, visible `toddle`): **0**.
  - Inline `<svg>` tags: **7 total, 0 missing explicit `direction: ltr`**.
  - Embedded items: **36 / 36 `verifiedBy: "image"`** (`{1: 12, 2: 12, 3: 12}`).

---

## 3. Automated Playwright Self-Check & Visual Inspection

Ran `/opt/pyenv/shims/python3` + `playwright.sync_api` over `file:///home/antigravity/kids-games/egypt-treasure-map.html` with all external requests aborted:

| Check | Result |
|---|---|
| `390×844` (phone) | PASS — `scrollWidth=390`, `clientWidth=390`, 0 console/page/network errors, 0 targets `<46px` height |
| `820×1180` (tablet) | PASS — `scrollWidth=820`, `clientWidth=820`, 0 console/page/network errors, 0 targets `<46px` height |
| `1280×800` (desktop) | PASS — `scrollWidth=1280`, `clientWidth=1280`, 0 console/page/network errors, 0 targets `<46px` height |
| Toggle defaults & `#transToggle` | PASS — `sound=false`, `chill=true`, `trans=true`; toggling hides `.trans` |
| Full Tier 1 + intentional mistakes + SVG pin tap + Rematch Missed | PASS — score/streak exact (`102`, streak `5`, 4 missed → Rematch Complete!), `localStorage` saved (`tiersCompleted: [true, false, false]`, `badges: ["first_win", "gold_miner"]`) |
| Chill OFF calm timer | PASS — `#timerWrap` displays properly |
| Visual screenshot inspection (`view_file`) | Inspected home (desktop & phone), Mode A, Mode B, wrong feedback, summary, phone Tier 3 — fixed mobile sticky header overlap (`position: static` `<920px`), bidi punctuation isolation (`← Menu / القائمة`, `Egypt Map · خريطة مصر`, `Cities / مدن`, inline Arabic hints, Rematch button), and hover media query. Re-tested & visually verified clean. |
| Temp PNG cleanup | All `.png` files deleted (`ls` confirms 0 `.png` remaining in `/home/antigravity/.gemini/jetski/scratch/teamwork_tmp/worker_m3_map/`). |

*(Note: Accessibility & responsive layout choices were guided by Modern Web Guidance best practices.)*
