# Briefing — Sub-orchestrator M2 (Arabic Games: 1, 2, & 3)

- **Parent Orchestrator:** `651de42b5ad49fa51a5e4bded0e69040`
- **State Folder:** `/home/antigravity/.agents/teamwork/sub_orch_m2_arabic/`
- **Deliverables:** `penalty-shootout.html`, `plural-crafting.html`, `spot-the-foul.html` inside `/home/antigravity/kids-games/`
- **PDF Tooling:** `poppler-utils 24.02.0` (`pdftoppm`, `pdfinfo`, `pdftotext`) installed via M0. Scratch dir: `/home/antigravity/.gemini/jetski/scratch/teamwork_tmp/<agent_name>/`.
- **Browser Verification:** `/opt/pyenv/shims/python3` + `playwright.sync_api` bundled Chromium at `390×844`, `820×1180`, `1280×800`.

## Plan
1. **Wave 1 — Source Exploration & PDF Visual Verification (3 parallel Explorers):**
   - `explorer_m2_g1_object`: Verify & compile exact `verifiedBy: "image"` item bank for Game 1 (`penalty-shootout.html` — `المفعول به`).
   - `explorer_m2_g2_plural`: Verify & compile exact `verifiedBy: "image"` item bank for Game 2 (`plural-crafting.html` — `المفرد والمثنى والجمع`).
   - `explorer_m2_g3_hamza`: Verify & compile exact `verifiedBy: "image"` item bank for Game 3 (`spot-the-foul.html` — `الهمزات وتصحيح الأخطاء`).
2. **Wave 2 — Implementation (3 parallel Workers, exclusive file ownership):**
   - `worker_m2_g1_penalty`: Build `/home/antigravity/kids-games/penalty-shootout.html`.
   - `worker_m2_g2_plural`: Build `/home/antigravity/kids-games/plural-crafting.html`.
   - `worker_m2_g3_foul`: Build `/home/antigravity/kids-games/spot-the-foul.html`.
3. **Wave 3 — Verification Wave (parallel: 2 Reviewers + 2 Challengers + 1 Forensic Auditor):**
   - Reviewers verify contract, pedagogy, RTL/bidi, Arabic accuracy, citations, IP & privacy.
   - Challengers run Python Playwright E2E + adversarial/edge-case tests across `390×844`, `820×1180`, `1280×800`.
   - Forensic Auditor (`teamwork_preview_auditor`) performs integrity, anti-cheat, anti-hardcoding, read-only repo, PDF-PNG cleanup, IP, privacy, and independent Playwright verification.
4. **Gate & Handoff:** Fix any failures, re-verify until ALL pass (including CLEAN audit), write `handoff.md`, report back to parent via `send_message`.
