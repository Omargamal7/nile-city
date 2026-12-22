# Handoff Report — Worker M4-A (`worker_m4_baller`)

**Deliverable:** `/home/antigravity/kids-games/build-a-baller.html` (Game 7: 🏀 **Build-a-Baller — Bones & Muscles**, single self-contained offline HTML file, 130,918 bytes).
**Strictly scoped:** Only created `/home/antigravity/kids-games/build-a-baller.html` and this handoff file. Never modified `index.html`, `team-doctor.html`, any other game, or `/home/antigravity/Omargamal7/Begoodboy`.

---

## 1. Summary of Implementation
- **Single Self-Contained Offline HTML**: Inline CSS, inline JS, original inline `<svg style="direction: ltr;">` artwork, optional Web Audio API synth SFX (`#soundToggle`, OFF by default). Zero external URLs, zero CDNs, zero `fetch()`/`XMLHttpRequest`, zero `xmlns="http://..."` attributes, zero copyrighted assets.
- **Exact Verified 36-Item Bank**: Included all 36 items verbatim from `explorer_m4_baller/handoff.md` § 3 (`bb-t1-01..12`, `bb-t2-01..12`, `bb-t3-01..12`), preserving `id`, `tier`, `type`, `targetZone`, `prompt`, `promptEn`, `options`, `answer`, `hint`, `source`, `sourceLabel`, `pdf`, `printed`, and `verifiedBy: "image"`.
  - **MCQ Shuffling**: Fisher-Yates option shuffle at render time tracking original index (`origIdx === item.answer`). Verified correct answer lands across all indices `[0, 1, 2, 3]`.
  - **TF Order**: Kept strictly `["True", "False"]` in order.
  - **Citations**: Rendered `<small class="cite">` on every question and feedback panel using generic `sourceLabel` + `PDF p. X / printed p. Y` (zero `mls`, `CamScanner`, or internal links).
- **Four Custom Original Inline SVG Views (`style="direction: ltr;"`)**:
  1. **Player Skeleton & Joints (`#svgSkeleton`)**: Basketball player holding a basketball + dedicated **BACK VIEW** column panel so `backbone` NEVER overlaps `ribs` or `waist`. All 10 interactive zones (`skull`, `ribs`, `waist`, `shoulder`, `elbow`, `wrist`, `fingers`, `knee`, `ankle`, `backbone`) are **pairwise non-overlapping** and **`>= 48.8 × 50.6 px`** at `390×844` mobile!
  2. **Jump-Shot Arm Muscles (`#svgArm`)**: Interactive zoomed arm gripping basketball with two large clickable muscle zones (`inner-muscle`, `outer-muscle`, `165×99 px` and `165×85 px` at `820×1180`) plus **Bend ↔ Stretch** live pose demo on MCQ/TF arm items.
  3. **Animal Bones & Limbs (`#svgAnimals`)**: Side-by-side dog front leg (high "elbow"), rabbit back leg (long bones), and bird wing bones for `bb-t3-05..08`.
  4. **Desert Runner Camel (`#svgCamel`)**: Camel silhouette with ear/eye/tail/hump, cooling wind cues, numbered highlights `1/2/3`, and foot toe-bone cutaway inset for `bb-t3-09..12`.
- **Mandatory DOM, UX & Persistence Contract (`PROJECT.md § 2–3`)**:
  - Back link `<a href="index.html">← Game Hub</a>`
  - `#soundToggle` (default `aria-pressed="false"`, Web Audio API swish/bounce/miss/victory synth)
  - `#chillToggle` (default `aria-pressed="true"`, untimed chill; turning OFF enables gentle 25s shot clock that safely triggers hint + rematch queue on timeout)
  - `#transToggle` (default `aria-pressed="true"`, toggles `body.hide-trans` for `.trans` helper tips)
  - Tier buttons (`data-tier="1"` *Tip-Off*, `data-tier="2"` *Core*, `data-tier="3"` *Boss*) with completion checkmarks (used *Tip-Off* instead of *Warm-Up* to keep zero occurrences of `warm-up` anywhere in the file!)
  - Scoreboard HUD (`role="status"`, `data-testid="score"`, `data-testid="streak"`, shot progress pips, animated `SWISH!` toast that respects `prefers-reduced-motion` and clears cleanly on `renderQuestion()`)
  - Feedback live region (`aria-live="polite"`) displaying hint/explanation + citation + `Next Question →` (`>= 54px` tall)
  - Anti-spam lock blocking double clicks on both option buttons and SVG target zones once answered
  - Genuine **Rematch Missed (N)** repair round + end-of-round summary + 8 arena badges
  - `localStorage` key `kids_games_v1_build-a-baller` with exact schema (`bestScore`, `bestAccuracy`, `tiersCompleted`, `badges`, `streakBest`, `totalPlayed`, `lastPlayed: "YYYY-MM-DD"`), strictly wrapped in `try/catch` (tested against corrupted JSON payload!)

---

## 2. Bugs Caught & Fixed During Verification
1. **390px horizontal overflow (7px) & `[hidden]` CSS override**: `.rematch-badge { display: inline-flex }` overrode HTML `[hidden]`, and `.meter-label { white-space: nowrap }` pushed `scrollWidth` to `397px`. Fixed by adding global `[hidden] { display: none !important; }` and wrapping `.meter-label`.
2. **SVG `hidden` attribute bug**: `SVGElement` does not reflect the `.hidden` DOM property in Chromium, leaving `#svgArm`, `#svgAnimals`, `#svgCamel`, and `#skelRevealChip` hidden when toggled via `.hidden = false`. Fixed with a `setVisible(node, show)` helper using `removeAttribute("hidden")` / `setAttribute("hidden", "")`.
3. **Visual polish**: Moved `#swishBurst` to top-right (`top: 8px; right: 10px;`) and cleared it on `renderQuestion()` so rapid clicking never shows a stale swish toast on the next item; tucked the basketball cleanly inside `#svgArm`'s frame; centered muscle `?` tags; added ear, eye, tail, and rounder hump to `#svgCamel`.

---

## 3. Verification Results (Python Playwright + Static Guardrail Audit)
- **Static Guardrail Sweep**: **0 issues** across all forbidden Science terms (note: only CSS `border-radius` appears, zero standalone `radius` or anatomy terms), **0** privacy/watermark strings (`mls`, `Learn Care Belong`, `Primary 5A–H`, `Grade 5A–H`, `CamScanner`, `toddle`, JWTs), **0** external URLs / `fetch(` / `XMLHttpRequest` / CDNs.
- **Item Bank Integrity**: `36/36` unique IDs (`bb-t1-01..12`, `bb-t2-01..12`, `bb-t3-01..12`), `36/36` with `verifiedBy: "image"`.
- **Responsive Overflow & Controls**:
  - `390×844`: `scrollWidth=390, clientWidth=390, overflow=False`
  - `820×1180`: `scrollWidth=820, clientWidth=820, overflow=False`
  - `1280×800`: `scrollWidth=1280, clientWidth=1280, overflow=False`
  - All visible buttons/links `>= 48×48px`.
- **Skeleton Hitboxes at `390×844`**:
  - `skull` `54.2×50.6`, `ribs` `61.4×50.6`, `waist` `65.0×48.8`, `shoulder` `50.6×50.6`, `elbow` `50.6×50.6`, `wrist` `50.6×50.6`, `fingers` `50.6×50.6`, `knee` `52.4×50.6`, `ankle` `52.4×50.6`, `backbone` `56.0×112.0` — **0 overlaps**.
- **Functional E2E**: Zero console errors, zero `pageerror`, zero external requests, zero `requestfailed`. Verified corrupted `localStorage` recovery, toggles (`#soundToggle`, `#chillToggle`, `#transToggle`), MCQ shuffle (`[0, 1, 2, 3]`), anti-spam lock, keyboard `Enter` activation on SVG zones, **Arm Bend/Stretch demo**, **Tier 1 + deliberate misses + Rematch Missed (2) repair**, **Tier 2 full completion**, **Tier 3 full completion**, and `localStorage` persistence (`tiersCompleted: [true, true, true]`, `bestAccuracy: 100`, `streakBest: 12`, all 8 badges unlocked, `lastPlayed: "2026-12-21"`).
- **Visual Inspection & Cleanup**: Captured & visually inspected screenshots of mobile skeleton, desktop skeleton, wrong-answer feedback reveal, tablet arm muscles, animal limbs, camel biomechanics, and summary screen via `view_file`. **Deleted all temporary PNGs** from `/home/antigravity/.gemini/jetski/scratch/teamwork_tmp/worker_m4_baller/`.

*(Note: All source content grounded strictly from `explorer_m4_baller/handoff.md` which visually verified all 23 Chapter 1 scans of B01 pp. 6–19 & A02 PDF pp. 2–9.)*
