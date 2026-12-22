# Project: Grade 5 Interactive Learning Games (Standalone Offline Suite)

## Overview
Build **8 standalone offline Grade 5 interactive learning games** plus an **`index.html` launcher** in `/home/antigravity/kids-games/` (outside the read-only source repository `/home/antigravity/Omargamal7/Begoodboy`).

- **Learner Profile**: Grade 5 (age ~10), English-first at an Egyptian national language school, 2026–2027 Term 1. Arabic-medium subjects (Arabic, Social Studies) need extra motivation, clear RTL Arabic matching the book, and English hints/explanations. Interests: football (soccer), basketball, blocky crafting games.
- **Read-Only Source Repository**: `/home/antigravity/Omargamal7/Begoodboy` (NEVER add files to, edit, commit to, or push).
- **Deliverable Folder**: `/home/antigravity/kids-games/` (purely the 9 self-contained HTML files — no temp files, no scratch PNGs, no external deps).
- **Scratch Folder for Temp PDF PNGs**: `/home/antigravity/.gemini/jetski/scratch/teamwork_tmp/<agent_name>/` (NEVER use `/tmp`; delete all PNGs immediately after inspection).
- **E2E Test Suite Folder** (separate from deliverable): `/home/antigravity/kids-games-tests/` (Python Playwright tests using bundled Chromium).

## Architecture
Each game is a **single self-contained offline HTML file** (inline CSS + inline JS + original inline SVG graphics + optional Web Audio API synth SFX) so `file://` works anywhere with zero external network calls, zero CDNs, zero `fetch()` calls, and zero symlinks.

### Code Layout (`/home/antigravity/kids-games/`)
| File | Subject | Game / Purpose | LocalStorage Key |
|------|---------|----------------|------------------|
| `index.html` | Hub | Sports + original blocky launcher menu showing all 8 games, progress, streaks, badges | Reads all 8 keys below |
| `penalty-shootout.html` | Arabic | Game 1: ⚽ Penalty Shootout (`المفعول به`) | `kids_games_v1_penalty-shootout` |
| `plural-crafting.html` | Arabic | Game 2: ⛏️ Plural Crafting Table (`المفرد والمثنى والجمع`) | `kids_games_v1_plural-crafting` |
| `spot-the-foul.html` | Arabic | Game 3: 🏀 Spot the Foul (`الهمزات وتصحيح الأخطاء`) | `kids_games_v1_spot-the-foul` |
| `egypt-treasure-map.html` | Social Studies | Game 4: ⛏️ Egypt Treasure Map (`خريطة مصر`) | `kids_games_v1_egypt-treasure-map` |
| `era-draft-league.html` | Social Studies | Game 5: 🏀 Era Draft League (`الحضارة المصرية القديمة — الوحدة الثانية`) | `kids_games_v1_era-draft-league` |
| `match-weather-report.html` | Social Studies | Game 6: ⚽ Match Weather Report (`مناخ مصر`) | `kids_games_v1_match-weather-report` |
| `build-a-baller.html` | Science | Game 7: 🏀 Build-a-Baller (`Bones and Muscles`) | `kids_games_v1_build-a-baller` |
| `team-doctor.html` | Science | Game 8: ⚽ Team Doctor (`Bones, Joints & Healthy Growth`) | `kids_games_v1_team-doctor` |

## Feature Inventory
Every feature is assigned to a milestone (none unassigned):

| # | Feature | Description | Milestone | Source |
|---|---------|-------------|-----------|--------|
| F1 | Launcher Hub | Responsive sports + original blocky menu linking to all 8 games grouped by subject, showing local progress/badges/streaks, offline safe | M1 | ORIGINAL_REQUEST |
| F2 | Shared UX Contract | 3 tiers (Warm-Up / Core / Boss), rematch/repair round for missed items, kid-friendly hint after every mistake, chill/untimed mode toggle, sound toggle (OFF by default), streaks & badges, big tap targets (>=48px), 390×844 & 820×1180 responsive, offline `file://` safe | M1–M4 | ORIGINAL_REQUEST |
| F3 | Bilingual & RTL Support | Exact book Arabic with `.ar { direction: rtl; unicode-bidi: isolate }`, generous `line-height: 1.9` for harakat, English hints/explanations toggle (`#transToggle`), `<svg style="direction:ltr">` inside RTL docs | M2–M3 | ORIGINAL_REQUEST, AGENTS.md |
| F4 | Penalty Shootout (المفعول به) | Shoot by tapping direct object; bonus shot for type (مفرد/مثنى/جمع) and sign (فتحة/ياء/كسرة); goalkeeper trap (جمع مؤنث سالم منصوب بالكسرة); dual/object-before-subject/broken-plural traps from verified sources | M2 | Arabic B01/B02/R02–R07/W01/شيت/Copy_688377 |
| F5 | Plural Crafting Table | Combine word block + ending block → dual / sound masc. plural / sound fem. plural; broken plurals (المنظر، الرسالة، جهاز، الجنة، المُنعِم…) as rare diamond-style ore; boss: single-correct whole-sentence plural conversion with dependent word updates | M2 | Arabic Copy_688377/R06/R07/B01/B02 |
| F6 | Spot the Foul (Hamza) | Referee whistles spelling fouls: همزة الوصل vs القطع, الهمزة المتطرفة (على السطر / على الألف), error-spotting sentences from revision (e.g. ذهب الطبيب إلى المستشفى...), verified spelling/dictation choices (no unscored open dictation counted) | M2 | Arabic Copy_688377/B01/B02/R06/R07 |
| F7 | Egypt Treasure Map | Original blocky SVG map of Egypt (`direction: ltr`); mine resources & place/identify landforms at numbered locations mirroring the revision's 5 Egypt maps (30 items) & B01/A01 maps (deserts, Sinai, lakes, seas, plateaus, depressions, Benban, mountains, iron/gold/phosphate/coal/manganese, river branches, gulfs, Suez Canal, Tropic of Cancer, climate regions, national projects) | M3 | SS Revision 202071/698145, B01, A01 |
| F8 | Era Draft League (Unit 2) | Tools/jobs/achievements/rulers/events as player cards drafted to the correct era team: Prehistoric (عصور ما قبل التاريخ) / Historic (العصور التاريخية: قديمة/وسطى/حديثة) / Ptolemaic-Roman (البطالمة والرومان), plus natural vs human factors warm-up | M3 | SS car-ride.json, B01 pp.41–66, Rev/Ans |
| F9 | Match Weather Report (مناخ مصر) | Match-day climate presenter: weather vs climate, 3 climate factors, 4 seasons (dates, sun overhead circles, Khamaseen winds), 2 climate regions (Mediterranean vs Hot Desert) | M3 | SS B01 pp.23–30, A01, Rev/Ans, school-page JPGs |
| F10 | Build-a-Baller (Science) | Assemble/label skeleton (`~206 connected bones`, skull/brain, ribs/heart+lungs, backbone/small bones), joints & cartilage (shoulder rotates vs elbow bends 1 way; wrist/fingers/waist/knee/ankle), arm jump-shot muscles (`inner muscle`/`biceps` vs `outer muscle`, pull not push, contract/relax), bonus animal limbs & camel biomechanics. NO out-of-scope terms! | M4 | Science B01 pp.6–19, A02 JPGs |
| F11 | Team Doctor (Science) | Identify bone/joint/organ protected; diagnose unhealthy habits (snacks only, staying up late, TV all day, no exercise) & prescribe the book's 3 Conditions for Healthy Growth (healthy diet: milk/dairy, protein, grains, vegetables/fruits, healthy fats, water; enough sleep; proper exercise) + childhood growth facts. NO fractures/sprains/calcium/vitamin D/posture! | M4 | Science B01 pp.9,12–13,65,68–71, B02 p.39 verified, A02 JPGs |
| F12 | Grounding, Privacy & IP Compliance | Repo-relative source path + PDF/printed page + `verifiedBy` on every scored item; single-correct MCQ/TF/tap only; ZERO learner names, school identifiers (`[school code]`, `[school motto]`), section codes (`Primary 5A`), watermarks, or copyrighted Minecraft logos/assets | M1–M5 | ORIGINAL_REQUEST, AGENTS.md |
| F13 | Opaque-Box E2E Test Suite (Tiers 1–4) | Python Playwright suite exercising `file://` offline rendering, zero console/page/request errors, RTL direction, mobile/tablet viewports, completable tiers, rematch rounds, toggles, localStorage persistence, privacy/IP/CDN static checks | E2E Track | ORIGINAL_REQUEST, Project Pattern |
| F14 | Final Verification & Tier 5 Hardening | Pass 100% E2E Tiers 1–4 + adversarial Tier 5 gap hardening + whole-project Forensic Audit | M5 | Project Pattern |

## Milestones
| # | Name | Scope | Dependencies | Status |
|---|------|-------|-------------|--------|
| M0 | PDF Rendering Tooling Setup | Make `pdftoppm` (`poppler-utils`) or `pymupdf` usable in VM for visual PDF inspection; verify scratch dir | none | DONE (`poppler-utils 24.02.0`) |
| M1 | Launcher Hub (`index.html`) | Build `index.html` with sports + original blocky styling, links to all 8 games, localStorage progress dashboard | none | DONE (PASS: Rev+Chal APPROVE, Aud CLEAN) |
| M2 | Arabic Games (3 games) | `penalty-shootout.html`, `plural-crafting.html`, `spot-the-foul.html` (visually verify PDFs via M0!) | M0 | IN_PROGRESS (`43e8ce38`) |
| M3 | Social Studies Games (3 games) | `egypt-treasure-map.html`, `era-draft-league.html`, `match-weather-report.html` (visually verify PDFs via M0!) | M0 | IN_PROGRESS (`93f20b06`) |
| M4 | Science Games (2 games) | `build-a-baller.html`, `team-doctor.html` (pre-extracted JPGs already available!) | none | IN_PROGRESS (`136b725a`) |
| E2E | E2E Testing Track | Opaque-box Python Playwright test suite in `/home/antigravity/kids-games-tests/` + `TEST_INFRA.md` + `TEST_READY.md` | none | IN_PROGRESS (`82da53e4`) |
| M5 | Final Milestone | Phase 1: 100% pass Tiers 1–4 E2E; Phase 2: Tier 5 adversarial hardening + whole-project Forensic Audit | M1, M2, M3, M4, E2E | PLANNED |

## Interface Contracts

### 1. Offline & Asset Contract (ALL 9 HTML files)
- **Zero external URLs** (`http://`, `https://`, `//cdn...`) in `src`, `href`, CSS `url()`, or `fetch()`.
- **Zero `fetch()` or `XMLHttpRequest`** calls (must work directly under `file://`).
- **Inline `<style>` and `<script>`** (single self-contained file per game).
- **Zero symlinks**; zero copyrighted Minecraft/Mojang logos, assets, or trademarked titles.
- **Font stacks**:
  - English UI: `system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif`
  - Arabic text: `"DejaVu Sans", "Segoe UI", "Tahoma", system-ui, Arial, sans-serif` (VM has `DejaVu Sans`, `FreeSerif`, `Unifont`).
- **RTL/Bidi**:
  - `.ar { direction: rtl; unicode-bidi: isolate; }`
  - Arabic sentence blocks: `lang="ar" dir="rtl"`, `line-height: 1.9` (preserve harakat/diacritics).
  - Embedded SVGs inside RTL pages: explicit `style="direction: ltr;"` on `<svg>`.

### 2. Required Controls & Testable DOM Hooks (ALL 8 games)
- Back link to menu: `<a href="index.html">...</a>`
- Sound toggle button: `id="soundToggle"` (default `aria-pressed="false"`, OFF on load; uses Web Audio API synth only)
- Chill/Untimed toggle button: `id="chillToggle"` (default `aria-pressed="true"`, untimed/chill safe!)
- Bilingual/English-hints toggle button: `id="transToggle"` (`aria-pressed="true"`, toggles `body.hide-trans` to show/hide `.trans` hints on Arabic & Social Studies games; optional helper toggle on Science games)
- Tier selector controls with `data-tier="1"`, `data-tier="2"`, `data-tier="3"` (Warm-Up / Core / Boss)
- Feedback live region: `aria-live="polite"` with explanation/hint after EVERY answer
- Score & streak display with `role="status"` or `data-testid="score"` / `data-testid="streak"`
- End-of-round summary showing final score, accuracy, unlocked badges, button to **Rematch Missed** (if any missed items exist, auto-enters repair/rematch round before final completion or offers one-tap repair) and **Play Again**
- Visible citation tag on every question/fact (e.g., `<small class="cite">...</small>`) showing generic book/sheet label + PDF page + printed page (no broken relative links, no school acronyms like `[school code]`!).

### 3. LocalStorage Schema (`index.html` ↔ all 8 games)
All reads/writes MUST be wrapped in `try { ... } catch {}`.
Key: `kids_games_v1_<slug>` where `<slug>` matches filename stem.
Value (JSON):
```json
{
  "bestScore": 0,
  "bestAccuracy": 0,
  "tiersCompleted": [false, false, false],
  "badges": ["first_win"],
  "streakBest": 0,
  "totalPlayed": 0,
  "lastPlayed": "YYYY-MM-DD"
}
```

### 4. Item Data & Citation Schema (ALL 8 games)
Every scored item in JS uses single-correct MCQ, True/False, or single-correct tap/target selection:
```js
{
  id: "unique-id",
  tier: 1, // 1=Warm-Up, 2=Core, 3=Boss
  type: "mcq" | "tf" | "tap-target",
  prompt: "...", // exact book wording for Arabic/SS
  promptEn: "...", // English hint/translation (in .trans)
  options: [...], // single correct option
  answer: 0, // index or single target ID
  hint: "...", // kid-friendly English (and/or Arabic) hint/explanation on mistake
  source: "grade-5/...", // repo-relative path (no school acronym in user-facing label)
  pdf: 62, // PDF page number
  printed: 61, // printed page number (null if none)
  verifiedBy: "image" // "image" ONLY if visually inspected from rendered PDF/JPG!
}
```
Open-ended or unresolved items without verified answers MUST remain unscored or omitted.

### 5. Environment & Verification Notes
- **Browser Testing**: Use **Python Playwright** (`playwright.sync_api`) with bundled Chromium (`/opt/ms-playwright/chromium-1255/chrome-linux64/chrome`). Node `playwright` is NOT installed.
- **Viewports**: Verify at `390×844` (phone), `820×1180` (tablet), and `1280×800` (desktop).
- **Privacy Exclusions** (ZERO occurrences allowed in `/home/antigravity/kids-games/`): `[school code]`, `[school motto]`, `Primary 5A`–`H` / `Grade 5A`–`H`, learner names, `CamScanner`, `toddle` URLs, JWT strings (`eyJ...`).
- **Science Out-of-Scope Exclusions** (ZERO occurrences taught/scored as facts): `triceps`, `quadriceps`, `hamstring`, `calf`, `cramp`, `tendon`, `ligament`, `bone marrow`, `femur`, `humerus`, `tibia`, `radius`, `ulna`, `vertebra`, `spine`, `hinge`, `ball-and-socket`, `injury`, `fracture`, `sprain`, `broken bone`, `warm-up`, `cool-down`, `posture`, `calcium`, `vitamin D`, `pelvis` (as taught bone).

## Survey Artifact References
- Explorer 1 (Rules & Arabic): `/home/antigravity/.agents/teamwork/explorer_survey_1/handoff.md`
- Explorer 2 (Social Studies): `/home/antigravity/.agents/teamwork/explorer_survey_2/handoff.md`
- Explorer 3 (Science, Tooling & Privacy): `/home/antigravity/.agents/teamwork/explorer_survey_3/handoff.md`
