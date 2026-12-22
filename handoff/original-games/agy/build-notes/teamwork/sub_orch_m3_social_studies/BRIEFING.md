# Milestone M3 Briefing — Social Studies Games (Games 4, 5, & 6)

- **Role**: DISPATCH-ONLY Sub-orchestrator
- **Parent Conversation ID**: `651de42b5ad49fa51a5e4bded0e69040`
- **State Folder**: `/home/antigravity/.agents/teamwork/sub_orch_m3_social_studies/`
- **Read-only Source Repo**: `/home/antigravity/Omargamal7/Begoodboy`
- **Deliverables**:
  - `/home/antigravity/kids-games/egypt-treasure-map.html`
  - `/home/antigravity/kids-games/era-draft-league.html`
  - `/home/antigravity/kids-games/match-weather-report.html`
- **PDF Tooling**: `poppler-utils 24.02.0` installed at `/usr/bin/pdftoppm` and `/usr/bin/pdfinfo`.
- **Temp PNG Dir**: `/home/antigravity/.gemini/jetski/scratch/teamwork_tmp/<agent_name>/` (delete immediately after `view_file`).
- **Browser Testing**: `/opt/pyenv/shims/python3` + `playwright.sync_api` bundled Chromium over `file://`.
- **Key Source Anomalies to Resolve Visually**:
  1. Revision PDF pp. 1–2 (5 Egypt maps, 30 numbered items) & Model Answers pp. 1–2 (exact pin locations + Arabic names).
  2. Severe `.pdf.md` glyph corruption (`الرلم`, `الطمس`, `المطارة`, `ممدونٌا`, `بسس`, `بحر البمر`).
  3. Model Answers Q2 MCQ (pp. 2–3): hidden highlighted/circled markings.
  4. Model Answers Q4(ب)-1 (p. 4): word bank `الحصير` vs answer `البوص` mismatch.
  5. Model Answers Q8-9 (p. 7): `جبل الشايب` vs full `B01` name `جبل شايب البنات` (check `B01` p. 18).
  6. `B01` U2L4 Ptolemaic & Roman (pp. 59–64) — not in `car-ride.json` or Nov answers.
  7. `toddle/اجابة درس مناخ مصر_202610182038_18728_433957.pdf` p. 1 (blank OCR), `toddle/assessment-answers.pdf` pp. 8–12 (hybrid-image), `sources/assessments/climate/school-page-{1..4}.jpg`.
  8. Known school-sheet conflicts (`october-test-unit1-2026-10-21.md`) — follow `B01` or omit ambiguous items.
