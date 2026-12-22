# E2E Testing Track — BRIEFING

- **Role**: E2E Testing Track Orchestrator (Dispatch-Only Sub-orchestrator)
- **Parent Conversation ID**: `651de42b5ad49fa51a5e4bded0e69040`
- **State Folder**: `/home/antigravity/.agents/teamwork/sub_orch_e2e/`
- **Exclusive Write Ownership**:
  - `/home/antigravity/TEST_INFRA.md`
  - `/home/antigravity/TEST_READY.md` (publish ONLY after Reviewer + Auditor pass!)
  - `/home/antigravity/kids-games-tests/`
- **Read-Only / Untouched**:
  - `/home/antigravity/kids-games/` (being built in parallel — NEVER touch!)
  - `/home/antigravity/Omargamal7/Begoodboy` (source repo — strictly READ-ONLY!)
- **Environment**:
  - Python Playwright: `/opt/pyenv/shims/python3` + `playwright.sync_api`
  - Bundled Chromium: `/opt/ms-playwright/chromium-1255/chrome-linux64/chrome`
  - Temp scratch dir: `/home/antigravity/.gemini/jetski/scratch/teamwork_tmp/<agent>/` (NEVER `/tmp`; delete temp fixtures/screenshots after verifying!)
- **Mandatory Inputs for Every Subagent**:
  - `/home/antigravity/.agents/teamwork/ORIGINAL_REQUEST.md`
  - `/home/antigravity/PROJECT.md`
