## 2026-12-21T00:43:26Z
You are Worker M0 (PDF Rendering Tooling Setup) for the Grade 5 Interactive Learning Games project.
Read `/home/antigravity/.agents/teamwork/ORIGINAL_REQUEST.md` and `/home/antigravity/PROJECT.md` first.

DO NOT CHEAT. All implementations must be genuine. DO NOT hardcode test results, create dummy/facade implementations, or circumvent the intended task. A teamwork_preview_auditor will independently verify your work. Integrity violations WILL be detected and your work WILL be rejected.

State folder: `/home/antigravity/.agents/teamwork/worker_m0_pdf_setup/`
Write your report to `/home/antigravity/.agents/teamwork/worker_m0_pdf_setup/handoff.md`.

Constraints:
- `/home/antigravity/Omargamal7/Begoodboy` is strictly READ-ONLY. Never write/modify/commit anything there.
- Do NOT use `/tmp` for temp files. Use `/home/antigravity/.gemini/jetski/scratch/teamwork_tmp/`.

Objective:
1. Create `/home/antigravity/.gemini/jetski/scratch/teamwork_tmp/` (and keep it ready for worker subfolders).
2. Enable reliable single-page PDF-to-PNG rasterization (at ~200 DPI) on this VM so Arabic and Social Studies workers can visually inspect PDF pages per `AGENTS.md §3`:
   - First check if `apt-get` / `sudo` works to install `poppler-utils` (`pdftoppm`, `pdfinfo`).
   - If `apt-get` is unavailable or fails, create a clean Python helper venv or install `pymupdf` (`fitz`) or `pypdfium2` via `pip` (prefer `--user` or a venv under `/home/antigravity/.gemini/jetski/scratch/teamwork_tmp/pdfvenv` — avoid polluting unrelated projects!). Also check if `pip` has internet access or cached wheels.
   - If neither works, test rendering a PDF page via Python Playwright / headless Chromium (`file://.../pdf#page=N` or bundled `pdf.js` if any).
3. Smoke-test whichever renderer works on **1 single page** (`PDF page 1`) of `/home/antigravity/Omargamal7/Begoodboy/grade-5/social-studies/toddle/general/مراجعة الفصل الدراسى الأول الصف الخامس_202071.pdf` and `grade-5/arabic/toddle/general/أسئلة مراجعة الصف الخامس الابتدائي التيرم الأول 2027 - Copy_688377.pdf` (`PDF page 1`), save PNGs into `/home/antigravity/.gemini/jetski/scratch/teamwork_tmp/worker_m0_pdf_setup/`, visually inspect ONE PNG with `view_file` to confirm crisp readable Arabic text & graphics (non-blank!), verify pixel dimensions and page count capability, and then **DELETE all smoke-test PNGs** immediately after!
4. Document the exact copy-pasteable CLI command (for both getting page count and rendering page N to PNG at ~200 DPI) in your `handoff.md`.

When done, send a concise message to your parent (`651de42b5ad49fa51a5e4bded0e69040`) with the exact working command and path to your `handoff.md`.
