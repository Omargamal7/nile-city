# E2E Testing Track — SCOPE

## Deliverables (All 9 Files Tested)
1. `index.html` (Hub)
2. `penalty-shootout.html` (Arabic — Game 1)
3. `plural-crafting.html` (Arabic — Game 2)
4. `spot-the-foul.html` (Arabic — Game 3)
5. `egypt-treasure-map.html` (Social Studies — Game 4)
6. `era-draft-league.html` (Social Studies — Game 5)
7. `match-weather-report.html` (Social Studies — Game 6)
8. `build-a-baller.html` (Science — Game 7)
9. `team-doctor.html` (Science — Game 8)

## Test Architecture (4-Tier Opaque-Box, Requirement-Driven, `file://`)
- All browser tests load over `file://` and abort external requests via `page.route()`.
- CLI flags:
  - `--game <slug>` (run only targeted game slug(s), or `index`)
  - `--tier <1|2|3|4|all>` (run selected tier or all)
  - `--static-only` (run static compliance scans without browser launch)
  - `--target-dir <path>` (optional override defaulting to `/home/antigravity/kids-games` so harness can be smoke-tested cleanly against a temp fixture directory in `/home/antigravity/.gemini/jetski/scratch/teamwork_tmp/<agent>/` without ever touching `/home/antigravity/kids-games/`)
- Exit code `0` on full pass; exit code `1` on any failure or missing required file in full `--tier all` mode.

## Tiers
- **Tier 1 — Feature Coverage (>=5 tests per feature across F1–F12)**:
  Launcher links & cards, 3 tiers (`data-tier="1|2|3"`), single-correct answering & score increments, hint/explanation live region (`aria-live="polite"`), toggles (`#soundToggle` default OFF, `#chillToggle` default ON, `#transToggle`), Arabic RTL & bidi isolation + `line-height` + `<svg direction: ltr>`, visible `.cite` citations on scored items, badges/streaks display, clean end-of-round summary, big tap targets (>=48px), subject-specific mechanics/hooks for F4–F11, F12 compliance.
- **Tier 2 — Boundary & Corner Cases (>=5 per feature)**:
  Viewports `390×844` (phone), `820×1180` (tablet), `1280×800` (desktop) with `scrollWidth <= innerWidth + 1`; rapid double-click guards; wrong-answer-only run triggering rematch/repair round; `localStorage` unavailable/blocked fallback (`try/catch`, zero uncaught exceptions); corrupt `localStorage` JSON resilience; empty/reset progress state; zero `console.error`, `pageerror`, `requestfailed`; zero external HTTP/HTTPS URLs or `fetch()` / `XMLHttpRequest` calls.
- **Tier 3 — Cross-Feature Combinations (pairwise)**:
  Toggling `#transToggle` mid-round preserves score/tier; switching `#soundToggle` + `#chillToggle` persists across interactions; completing Tier 1 -> returning to `index.html` shows updated `localStorage` progress/badges/streak; wrong answer -> hint -> rematch/repair round -> fixed answer -> summary -> reload persistence; subject filter tabs on `index.html` (if present, or card grouping/visibility) + navigation to each game and back.
- **Tier 4 — Real-World End-to-End Playthrough Scenarios (>=6 full scenarios) + Static Compliance Audits**:
  - Full Tier 1/2/3 playthroughs across Arabic, Social Studies, and Science games + Launcher round-trip (>=6 scenarios).
  - Privacy scan across all 9 HTML files: ZERO `mls`, `Learn Care Belong`, `Primary 5[A-H]`, `Grade 5[A-H]`, `CamScanner`, `toddle` URLs, JWT `eyJ...`.
  - IP/copyright scan: ZERO copyrighted Minecraft/Mojang/Redstone logo/asset references or external image assets.
  - Science scope scan on `build-a-baller.html` & `team-doctor.html`: ZERO out-of-scope terms (`triceps`, `quadriceps`, `hamstring`, `calf`, `cramp`, `tendon`, `ligament`, `bone marrow`, `femur`, `humerus`, `tibia`, `radius`, `ulna`, `vertebra`, `spine`, `hinge`, `ball-and-socket`, `injury`, `fracture`, `sprain`, `broken bone`, `warm-up`, `cool-down`, `posture`, `calcium`, `vitamin D`, plus check `pelvis` as taught bone).
  - Citation completeness scan: every scored item carries source + PDF/printed page info.
  - Read-only repo check: `git -C /home/antigravity/Omargamal7/Begoodboy status --short` is empty.
  - Symlink check: zero symlinks in `/home/antigravity/kids-games/`.
