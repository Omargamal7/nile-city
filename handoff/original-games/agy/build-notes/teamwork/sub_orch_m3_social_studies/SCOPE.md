# Milestone M3 Scope: Social Studies Games (Games 4, 5, & 6)

## Exclusive Deliverable Ownership
ONLY these 3 HTML files under `/home/antigravity/kids-games/`:
1. `/home/antigravity/kids-games/egypt-treasure-map.html` — Game 4: ⛏️ Egypt Treasure Map (`خريطة مصر`)
   - LocalStorage key: `kids_games_v1_egypt-treasure-map`
   - Original blocky pixel SVG map of Egypt (`<svg style="direction: ltr;">`, zero copyrighted Minecraft/Mojang assets/logos).
   - Mirrors the 5 revision Egypt maps (30 numbered items) from `مراجعة الفصل الدراسى الأول الصف الخامس_202071.pdf` pp. 1–2 + `اجابة مراجعة..._698145.pdf` pp. 1–2, plus `B01`/`A01` reinforcement.
   - Single-correct tap-location / numbered-pin MCQ (kids read the map!).
2. `/home/antigravity/kids-games/era-draft-league.html` — Game 5: 🏀 Era Draft League (`الحضارة المصرية القديمة — الوحدة الثانية`)
   - LocalStorage key: `kids_games_v1_era-draft-league`
   - Tools, jobs, monuments, battles, kings, and achievements as basketball player cards drafted to the correct era team:
     - Tier 1 (Warm-Up): Natural vs Human factors (`عوامل قيام الحضارة`) + quick intro
     - Tier 2 (Core): Prehistoric (`عصور ما قبل التاريخ`) vs Historic (`العصور التاريخية`: Old/Middle/New Kingdoms)
     - Tier 3 (Boss): Full 3-way/4-way draft including Ptolemaic-Roman (`البطالمة والرومان`, `B01` pp. 59–64)
   - Uses verified `tools/source/revision/grade-5-social-studies-2026-12-03-car-ride.json` + visually inspected `B01` U2L4 pp. 59–64 + Revision/Model Answers pp. 2–7.
3. `/home/antigravity/kids-games/match-weather-report.html` — Game 6: ⚽ Match Weather Report (`مناخ مصر`)
   - LocalStorage key: `kids_games_v1_match-weather-report`
   - Match-day climate presenter: weather vs climate (`الطقس والمناخ`), 3 climate factors, 4 seasons (dates, sun overhead circles, Khamaseen winds), 2 climate regions (Mediterranean vs Hot Desert), plus visual climate map SVG snippet.
   - Visually inspect `B01` pp. 23–30 (especially map p. 28), `اجابة درس مناخ مصر...pdf` p. 1, `toddle/assessment-answers.pdf` pp. 8–12, `sources/assessments/climate/school-page-{1..4}.jpg`, and Revision/Model Answers climate items. Resolve school-sheet conflicts by following `B01` (or omitting ambiguous items).

## Out of Scope / Strictly Forbidden
- Modifying `/home/antigravity/Omargamal7/Begoodboy` (STRICTLY READ-ONLY).
- Writing to `/home/antigravity/kids-games/index.html` or any other game file outside the 3 above.
- Leaving any temporary PNGs in `/home/antigravity/.gemini/jetski/scratch/teamwork_tmp/` or using `/tmp`.
- Trusting `.pdf.md` OCR text for Arabic, maps, or answer keys without visual inspection via `pdftoppm` + `view_file`.
- External CDNs, `fetch()`, XHR, symlinks, copyrighted Minecraft/Mojang logos/assets.
- Privacy leaks: `mls`, `Learn Care Belong`, `Primary 5A`–`H` / `Grade 5A`–`H`, learner names, `CamScanner`, Toddle URLs, JWT strings (`eyJ...`).

## Verification Requirements
- All cited PDF pages visually inspected via `pdftoppm -f <N> -l <N> -r 200 -png` and `view_file`, then temp PNGs deleted immediately.
- Independent Python Playwright verification (`/opt/pyenv/shims/python3` + `playwright.sync_api` bundled Chromium) over `file://` with external requests aborted at viewports `390×844`, `820×1180`, `1280×800`.
- Parallel gate: 2 Reviewers + 2 Challengers + 1 Forensic Auditor (`teamwork_preview_auditor`) ALL passing (CLEAN audit mandatory).
