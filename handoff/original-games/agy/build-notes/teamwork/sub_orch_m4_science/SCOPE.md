# SCOPE — Milestone M4: Science Games (Games 7 & 8)

## Exclusive File Ownership
1. `/home/antigravity/kids-games/build-a-baller.html` — Game 7: 🏀 Build-a-Baller (*Bones and Muscles*)
2. `/home/antigravity/kids-games/team-doctor.html` — Game 8: ⚽ Team Doctor (*Bones, Joints & Healthy Growth*)

## State Folder
`/home/antigravity/.agents/teamwork/sub_orch_m4_science/`

## Read-Only Source Boundaries
- `/home/antigravity/Omargamal7/Begoodboy` is strictly READ-ONLY (never add, edit, commit, or push).
- Temp files/screenshots ONLY under `/home/antigravity/.gemini/jetski/scratch/teamwork_tmp/<agent_name>/` (NEVER `/tmp`). Delete PNGs immediately after inspection.
- No extra files placed inside `/home/antigravity/kids-games/`.

## Verified Source Scope
- **Game 7 (`build-a-baller.html`)**:
  - `B01` Ch. 1 (`1-1` to `1-4` + Camel Column), PDF/printed pp. 6–19 (pre-extracted JPGs in `grade-5/science/packs/english-term1/images/`)
  - `A02` Ch. 1, PDF pp. 2–10 / printed pp. 3–11 (visually inspected JPGs only!)
  - Grounding: ~206 connected bones, skull/brain, ribs/heart+lungs, backbone (small connected bones), joints (shoulder, elbow, wrist, fingers, waist, knee, ankle), cartilage cushion, elbow bends one direction vs shoulder rotates around, arm jump-shot muscles (`inner muscle`/`biceps` vs `outer muscle`, pull not push, contract/relax, thick & hard when flexed), bones don't contract/move alone, animal bodies & camel biomechanics (knee calluses, wide toe bones, hump = fat).
- **Game 8 (`team-doctor.html`)**:
  - `B01` pp. 9, 12–13, 65 (Lesson 6-1 childhood growth), 68–71 (Lesson 6-3 Conditions for Healthy Growth)
  - `B02` printed p. 39 (PDF p. 14) ALREADY `verifiedBy: "image"` in `grade-5/science/assessments/2026-12-02-monthly-review.html` (cite generically as `"Grade 5 Science Study Binder"`)
  - `A02` Lesson 6-3 PDF pp. 39–44 / printed pp. 40–45 (visually inspected JPGs only!)
  - `weekly-assessment-5-3-6-1.html` verified childhood growth items (B01 p. 65)
  - Grounding: bone/joint/organ protection, childhood growth (bones & muscles get stronger), diagnosing unhealthy habits (snacks only, staying up late, TV all day, no exercise) & prescribing 3 Conditions for Healthy Growth (healthy diet: milk/dairy, protein, grains, vegetables, fruits, healthy fats, water; enough sleep; proper exercise).

## Hard Exclusions (ZERO occurrences taught/scored as facts)
- **Out-of-scope Science terms**: `triceps`, `quadriceps`, `hamstring`, `calf`, `cramp`, `tendon`, `ligament`, `bone marrow`, `femur`, `humerus`, `tibia`, `radius`, `ulna`, `vertebra`, `spine` (use **backbone**), `hinge` (use "bends in one direction"), `ball-and-socket` (use "rotates around"), `injury`, `fracture`, `sprain`, `broken bone`, `warm-up`, `cool-down`, `posture`, `calcium`, `vitamin D`, `pelvis` (as taught bone).
- **Privacy exclusions**: `mls`, `Learn Care Belong`, `Primary 5A`–`H`, `Grade 5A`–`H`, `CamScanner`, learner names, Toddle URLs, JWT strings (`eyJ...`).
- **Offline & IP exclusions**: Zero external URLs, zero `fetch()`/`XMLHttpRequest`, zero copyrighted logos/assets, single self-contained HTML file per game.

## Mandatory UX & DOM Contract (per `PROJECT.md § Interface Contracts`)
- `<a href="index.html">` back link
- `#soundToggle` (`aria-pressed="false"` default, Web Audio API synth only)
- `#chillToggle` (`aria-pressed="true"` default, untimed/chill mode)
- `#transToggle` (`aria-pressed="true"` default, toggles `body.hide-trans` for helper/translation hints)
- Tier selectors: `data-tier="1"`, `data-tier="2"`, `data-tier="3"` (Warm-Up / Core / Boss)
- `aria-live="polite"` feedback live region with kid-friendly hint after every mistake
- `role="status"` / `data-testid="score"` & `data-testid="streak"`
- Rematch/repair round for missed items + end-of-round summary (final score, accuracy, badges, Play Again, Rematch Missed)
- Visible `.cite` on every item (generic book/sheet label + PDF page + printed page)
- `localStorage` keys: `kids_games_v1_build-a-baller`, `kids_games_v1_team-doctor` (wrapped in `try/catch`, exact JSON schema)
- Single-correct MCQ, True/False, or single-target tap ONLY
- Responsive at `390×844`, `820×1180`, `1280×800`
- Original crisp basketball & football inline SVG art (`style="direction: ltr;"`)
- Big tap targets (`>= 48px`)
