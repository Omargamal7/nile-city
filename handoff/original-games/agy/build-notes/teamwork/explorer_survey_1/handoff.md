# Step 0 Survey Handoff — Explorer 1 (`AGENTS.md` + `grade-5/arabic/`)

**Core Summary:** All binding rules from `Omargamal7/Begoodboy/AGENTS.md`, `docs/authoring/pipeline.md`, and `ORIGINAL_REQUEST.md` have been extracted; the complete `grade-5/arabic/` tree (42 entries) and exact PDF page locators for Arabic Games 1–3 are mapped below, along with already image-verified pages in existing HTML packs/assessments and repo design conventions. **Critical environment blocker:** `pdftoppm`, `pdfinfo`, `pdftotext`, `gs`, and `chromium` are **not installed** in this sandbox (nor are Python PDF libraries), though `/usr/bin/google-chrome`, `node`, and Python `playwright`/`PIL` are available — workers must address PDF rendering before verifying unverified Arabic pages.

---

## 1. Observation

### 1.1 Environment & Tooling Observed
Command: `which pdftoppm pdfinfo pdftotext gs python3 node chromium google-chrome` + Python import check:
- **Missing:** `pdftoppm`, `pdfinfo`, `pdftotext`, `gs`, `chromium` (`pdfinfo` exited/failed on all 15 PDFs in `grade-5/arabic/`). Also missing in Python: `fitz`, `pypdf`, `PyPDF2`, `pdfplumber`, `pdf2image`, `pypdfium2`.
- **Available:** `/opt/pyenv/shims/python3`, `/opt/nvm/current/bin/node`, `/usr/bin/google-chrome`, Python `PIL`, Python `playwright`.

### 1.2 Binding Rules & Constraints (Exact Provenance)

From `/home/antigravity/Omargamal7/Begoodboy/AGENTS.md` (50 lines):
- **Content sourcing & citations (§2.3, line 17):** "Content comes strictly from school/Ministry books in this repo. Every fact and scored item must cite `source` (repo path), `page` (PDF + printed), and `verifiedBy`."
- **Canonical single source (§2.2, line 16):** Never duplicate PDFs, ZIPs, or base64 bundles across packs; keep one canonical source.
- **Toddle paths read-only contract (§2.1, line 15):** Do not move/rename Toddle files or alter `updates.json` / `toddle-pdfs.json`. (In our task, the entire repo is strictly read-only.)
- **Scored-item rule (§2.4, line 18):** "Scored items MUST be single-correct **MCQ** or **True/False** only (`Q.mcq`, `Q.tf`, `Q.word`, `Q.match`). Spoken recall (`recall`) and unresolved items (`Q.open`, `answer: null`) MUST remain strictly unscored (`S.total === 0` when recall-only). Never use `Q.multi`."
- **Git & audit guard (§2.5, line 19):** Never rewrite Git history or push/publish/deploy without explicit owner approval. Never modify files or commit during read-only audits.
- **Offline `file://` rule (§2.6, line 20):** "offline (`file://`) safe: relative `<script src>` (`window.*`) and `<img src>` (`.webp`), never `fetch()` local JSON, zero symlinks, zero external CDNs."
- **Canonical weeks (§2.7, line 21):** Anchor weekly logic to `Africa/Cairo` ISO Sunday `weekStart` (`YYYY-MM-DD`).
- **Document Intelligence & Image-Check Rule (§3, lines 25–26):**
  - Search extracted text under `docs/text/` (or beside source `*.pdf.md`) and check `docs/text/manifest.json` for `quality` (`ok | check | failed`) and `pageMap`.
  - "**Text is for locating pages only.** When `pdfStatus != "ok"`, `needsVerification: true`, `quality != "ok"`, or before authoring any scored answer, table, diagram, underlined/handwritten key, or Arabic/Religion text, render and inspect the original page (`pdftoppm -f N -l N -r 200 -png <pdf>` in scratch/temp, deleting temp PNGs after). Record `verifiedBy: "image"`."
- **Skip list (§4, lines 30–38):** Never read whole `**/*.pdf`, `grade-*/**/*.html` > 300 KB, binary media/docs (`pptx,docx,doc,zip,jpg,png,webp,...`), raw `updates.json`.
- **QA commands in repo (§5, lines 42–49):**
  - `node tools/check/pack.mjs <html-path>` — Launches headless Chromium at **390×844** and **820×1180**, aborts external origins (`route.abort()`), checks non-empty title/body, no horizontal overflow (`scrollWidth <= innerWidth + 1`), images decode, `pageerror`/`requestfailed` empty, and tests wrong-click → right-click → reload persistence + missed-item export (`tools/check/pack.mjs:45-143`).
  - `node tools/check/validate-content.mjs` (runs `scored-citations.mjs` to enforce source+page citations on scored MCQ/TF items).
  - `node tools/check/lessons.js grade5`

From `/home/antigravity/Omargamal7/Begoodboy/docs/authoring/pipeline.md` (39 lines):
- **Pedagogy (§5, line 9):** Model one book example, do a second together, then independent practice; optional 3–5 previously verified `warmup` cards; use the book's language, relevant illustrations, spoken preview, and short sittings; score only single-correct MCQ/TF; oral/unresolved stay unscored.
- **Image check command (§3, line 7):** `pdftoppm -f N -l N -singlefile -r 200 -png BOOK PREFIX` in temp dir; delete temp PNGs after.
- **Offline/testing (§7, line 11):** Exercise wrong answer, retry, reload, and unscored recall; confirm offline at phone and tablet widths.

From `/home/antigravity/.agents/teamwork/ORIGINAL_REQUEST.md` (lines 9–18, 38):
- **Standalone destination:** `/home/antigravity/kids-games/` (one self-contained offline `.html` per game + `index.html` launcher). `Begoodboy` is strictly READ-ONLY.
- **Privacy (line 18):** No learner names or school identifiers in file names or labels.
- **Copyright/assets (line 38):** Avoid copyrighted Minecraft assets/logos — use an original blocky/pixel style.
- **Arabic UX (line 11):** English is first language; show Arabic content as in the book with English hints/explanations (bilingual toggle), RTL handled correctly.

---

### 1.3 Complete `grade-5/arabic/` Inventory & `docs/text/manifest.json` Status

42 entries found by `find_by_name` under `/home/antigravity/Omargamal7/Begoodboy/grade-5/arabic/`. No `lessons.json` exists in `grade-5/arabic/`. Note: `docs/text/grade-5/arabic` does not exist; all transcripts sit beside their source PDFs/DOCX as `*.md`.

| Path (relative to `grade-5/arabic/`) | Pages | Manifest `quality` | Manifest `reasons` / OCR | `pageMap` | `toddle-pdfs.json` status | Notes |
|---|---|---|---|---|---|---|
| `A01-ministry-arabic-grade-5-t1-assmt.pdf` (+ `.pdf.md`, 1,381 B) | 74 | **`failed`** (74/74) | `sparse`, `ocr=0` | `null` | — | Image-only Ministry assessments; `.pdf.md` unusable |
| `B01-ministry-arabic-language-grade-5-t1.pdf` (+ `.pdf.md`, 714 KB) | 154 | **`check`** (ok:134, check:16, failed:4) | `sparse, hybrid-image, reversed-words, verify-ocr`, `ocr=48` | `PDF 54–101 → printed 53–100` (`verifiedBy: "image"`) | — | Core Ministry textbook. Failed pages: `[1, 110, 152, 154]`. Note PDF 110 (printed 109) already image-verified in `unit3-lessons-2-3-review.html` |
| `B02-booklet-term1-complete.pdf` (+ `.pdf.md`, 28.7 KB) | 131 | **`check`** (check:125, ok:6) | `sparse, source-text-clipped, hybrid-image`, `ocr=2` | `null` | `existing` | School booklet; text clipped/sparse across most pages |
| `M01-grade-5-arabic-term-1-assessments-model-answers-zakroly.pdf` (+ `.pdf.md`, 1,314 B) | 69 | **`failed`** (69/69) | `sparse`, `ocr=0` | `null` | — | Image-only model answers for Ministry assessments; `.pdf.md` unusable |
| `M02-textbook-answers-term1.pdf` (+ `.pdf.md`, 1,569 B) | 85 | **`failed`** (85/85) | `sparse`, `ocr=0` | `null` | `existing` | Image-only textbook answers; `.pdf.md` unusable |
| `R01-2026-11-arabic-purpose-object-worksheet.md` (2,029 B) | — | — | — | — | — | Standalone Markdown worksheet (المفعول لأجله) |
| `R02-2026-10-arabic-dual-subject-object-answers.pdf` (+ `.pdf.md`) | 1 | `ok` | none | `null` | `existing` | Model answers for R03 (dual subject/object) |
| `R03-2026-10-arabic-dual-subject-object-worksheet.pdf` (+ `.pdf.md`) | 1 | `ok` | none | `null` | `existing` | Worksheet: dual subject & object |
| `R04-2026-10-arabic-object-before-subject-answers.pdf` (+ `.pdf.md`) | 1 | **`check`** | `reversed-words` | `null` | `existing` | Model answers for R05 (object before subject) |
| `R05-2026-10-arabic-object-before-subject-worksheet.pdf` (+ `.pdf.md`) | 1 | **`check`** | `reversed-words` | `null` | `existing` | Worksheet: object before subject |
| `R06-2026-10-arabic-unit1-revision-grade-5.pdf` (+ `.pdf.md`, 33 KB) | 24 | `ok` | none | `null` | `existing` | Unit 1 revision **with internal answer pages** |
| `R07-2026-11-arabic-november-revision-grade-5.pdf` (+ `.pdf.md`, 25.6 KB) | 13 | `ok` | none | `null` | `existing` | November revision **with internal answer pages** (P3–7, 9–11, 13 already image-verified in HTML) |
| `R08-2026-11-arabic-purpose-object-answers.pdf` (+ `.pdf.md`) | 1 | `ok` | none | `null` | `existing` | Model answers for R09 (المفعول لأجله) |
| `R09-2026-11-arabic-purpose-object-worksheet.docx` (+ `.docx.md`) | 1 | `ok` | none | `null` | `existing` | DOCX worksheet (المفعول لأجله) |
| `W01-arabic-feminine-plural-worksheet-2026-10-29.pdf` (+ `.pdf.md`) | 1 | `ok` | none | `null` | `existing` | Worksheet: sound feminine plural (**no paired answer PDF**) |
| `toddle/شيت الصف الخامس_051596.pdf` (+ `.pdf.md`, 17.8 KB) | 6 | `ok` | none | `null` | `archived` | Toddle sheet on المفعول به & أخي الإنسان (P4–6 already image-verified in HTML) |
| `toddle/general/أسئلة مراجعة الصف الخامس الابتدائي التيرم الأول 2027 - Copy_688377.pdf` (+ `.pdf.md`, 51.9 KB) | 33 | **`check`** (33/33) | `hybrid-image` (P1), `unexpected-script` (P2–33), `ocr=0` | `null` | `archived` | Newest 2027 Term 1 revision (from كتاب الأداءات والتقييمات). **NO model answer PDF in repo.** |
| `assessments/2026-11-29-grammar-poetry-sheet.html` | 39.8 KB | — | — | — | — | 29 items (27 scored), all `verifiedBy: "image"` from `شيت الصف الخامس_051596.pdf` P4–6 |
| `assessments/2026-11-29-monthly-review.html` | 73.8 KB | — | — | — | — | 48 items (45 scored), all `verifiedBy: "image"` from `B01` (25 pages, PDF 55–148) |
| `assessments/2026-11-29-school-revision-sheet.html` | 56.8 KB | — | — | — | — | 46 items (41 scored), all `verifiedBy: "image"` from `R07` P3–7, 9–11, 13 |
| `packs/maful-li-ajlih-practice.html` | 58.9 KB | — | — | — | — | Rich bilingual interactive pack (CSS/JS reference) |
| `packs/unit3-lessons-2-3-review.html` | 72.5 KB | — | — | — | — | 64 items (62 scored), all `verifiedBy: "image"` from `B01` PDF 104–131 |

**`docs/indexes/now.json` check:** No pending Arabic assessment notice in `now.json` (newest feed item is Social Studies, 2026-12-20; pending English notice flagged `needsVerification: true`).

---

### 1.4 Page Locators for Arabic Games 1–3 (`*.pdf.md` — **PAGE LOCATOR ONLY; requires visual image verification**)

> **Important:** Every page number derived from `.pdf.md` below is a **page locator only; requires `pdftoppm`/image visual verification** before quoting Arabic wording, diacritics (فتحة/كسرة/ضمة), hamza placement, or scored answer keys. Pages already marked `verifiedBy: "image"` inside existing repo HTMLs are explicitly noted.

#### A. Newest End-of-Term Revision: `toddle/general/أسئلة مراجعة الصف الخامس الابتدائي التيرم الأول 2027 - Copy_688377.pdf` (33 PDF pages; ALL `quality: "check"`; NO answer key PDF)
*Locator scan from `.pdf.md` (`## PDF page N`):*
- **P1:** Cover — Term 1 weekly assessments from كتاب الأداءات والتقييمات (`hybrid-image`).
- **P2–P3:** Unit 1, Weekly Assessment 1 (A/B/C) — includes dictation prompt ("اكتب ما يُملَى عليك", **no passage**).
- **P4–P6:** Unit 1, Weekly Assessment 2 (A/B/C) — **Game 3:** همزة الوصل; **Game 2:** حوِّل (conversion).
- **P7–P8:** Unit 1, Weekly Assessment 3 (A/B/C) — **Game 2:** حوِّل الجمل من المفرد إلى الجمع وغيّر ما يلزم; dictation prompt (no passage).
- **P9–P10:** Unit 1, Weekly Assessment 3 (note: repeated heading in `.pdf.md` — verify visually whether it should be 4!) — **Game 2:** P10 has جمع (المنظر), جمع (الجنة); dictation prompt.
- **P11–P12:** Unit 1, Weekly Assessment 5 (A/B/C) — **Game 2:** P12 has جمع (المُنعِم), جمع (المنظر); dictation prompt.
- **P13–P14:** Unit 1 General Review — **Game 1:** P13 مفعولًا به جمعًا وبيّن نوعه; **Game 3:** P14 error-spotting sentence (`ذهب ألطبيب الى ألمستشفى...` — verify exact spelling/punctuation on PDF image!); **Game 2:** P14 starts Unit 2 Assessment 6 (A), جمع (الرسالة).
- **P15–P17:** Unit 2, Weekly Assessment 6 (B/C) & 7 (A) — **Game 1:** جمع مؤنث سالم يُعرَب مفعولًا به منصوبًا بالكسرة (P15, 16, 17); **Game 2:** P15 جمع (جهاز), P16 جمع (الرسالة), P17 جمع (شهر); **Game 3:** `mutatarrifa` keyword hits on P16, 17.
- **P18–P20:** Unit 2, Weekly Assessment 7 (B/C) & 8 (A) — **Game 1:** جمع مذكر سالم وأعربه (P18, 19, 20); **Game 2:** P18–19 جمع (الطريق).
- **P21:** Unit 2, Weekly Assessment 8 (B/C) — **Game 2:** جمع (أخ).
- **P22:** Unit 2 General Review — **Game 1:** أكمل بجمع مذكر مناسب (مفعول به منصوب بالياء — includes worked example); **Game 3:** error-spotting sentence (`ذهب ألطبيب الى ألمستشفى...` — repeated from P14; verify exact image!).
- **P23–P25:** Unit 3, Weekly Assessment 9 (A/B/C) — grammar section (P23 `convert_plural` hit).
- **P26–P28:** Unit 3, Weekly Assessment 10 (A/B/C) & 11 (A) — **Game 1:** P26 مفعولًا به منصوبًا بالفتحة جمع تكسير; **Game 2:** P26–27 جمع (الزهرة), P28 جمع (الطبيعة); dictation prompts (no passages).
- **P29–P30:** Unit 3, Weekly Assessment 11 (B/C) & Unit 3 General Review.
- **P31–P33:** Unit 3 General Review (P31, grammar/جمع تكسير) & General Term 1 Review (P31–33) — **Game 2:** P32 جمع (الوحش); **Game 1:** P33 مفعولًا به جمعًا مذكرًا سالمًا وآخر مثنى.

#### B. Game 1 (`المفعول به` Penalty Shootout) — Complete Source Map
| Source File | PDF Pages (Locator Only unless noted) | Topic Coverage | Verification / Answers |
|---|---|---|---|
| `B01-ministry-arabic-language-grade-5-t1.pdf` | P16 (TOC pr.15), P31 (TOC pr.30) | المفعول به intro; المفرد وجمع التكسير | Needs image check (TOC offset unverified outside PDF 54–101) |
| `B01-ministry-arabic-language-grade-5-t1.pdf` | **P62 (pr.61)**, **P77 (pr.76)** | إعراب المفعول به (جمع المؤنث السالم — الكسرة); المثنى وجمع المذكر السالم (الياء) | **Already `verifiedBy: "image"`** in `assessments/2026-11-29-monthly-review.html` (offset `PDF = pr + 1` verified in `manifest.json`) |
| `B01-ministry-arabic-language-grade-5-t1.pdf` | P108 (pr.107) | المفعول لأجله (secondary; distinct from المفعول به) | Already `verifiedBy: "image"` in `monthly-review.html` & `unit3-lessons-2-3-review.html` |
| `B02-booklet-term1-complete.pdf` | P42–47 | المفعول به, المفرد/جمع التكسير, جمع المؤنث السالم, المثنى/جمع المذكر السالم | `quality: "check"` — needs image verification |
| `R02` (answers) / `R03` (worksheet) | P1 | Dual subject & object (`المثنى`) | `quality: "ok"`, paired answers present; verify image before scoring |
| `R04` (answers) / `R05` (worksheet) | P1 | Object before subject (`تقديم المفعول به على الفاعل`) | `quality: "check"` (`reversed-words`) — **must visually verify** |
| `R06-2026-10-arabic-unit1-revision-grade-5.pdf` | P5–6 (ws) / P7–8 (ans); P17–18 (ws) / P19–20 (ans); P13–14 / P15–16 | Unit 1 المفعول به drills + model answers | `quality: "ok"`, answers inside PDF; verify image before scoring |
| `R07-2026-11-arabic-november-revision-grade-5.pdf` | **P5, P9, P10, P11** | المفعول به, جمع المؤنث السالم, المثنى وجمع المذكر السالم | **Already `verifiedBy: "image"`** in `assessments/2026-11-29-school-revision-sheet.html` |
| `W01-arabic-feminine-plural-worksheet-2026-10-29.pdf` | P1 | جمع المؤنث السالم | `quality: "ok"`, **NO paired model answer PDF** — verify image |
| `toddle/شيت الصف الخامس_051596.pdf` | P1 (ws), **P4–5 (ans)** | المفعول به (مثنى، جمع مذكر، جمع مؤنث بالكسرة، جمع تكسير traps like المساكين/الميادين) | **P4–5 already `verifiedBy: "image"`** in `assessments/2026-11-29-grammar-poetry-sheet.html` |
| `toddle/general/...Copy_688377.pdf` | P13, P15–20, P22, P26, P33 | Term 1 weekly assessment drills (incl. fem. plural kasra trap) | `quality: "check"`, **NO answer key PDF** — verify image |

*(Note: `R01`, `R08`, `R09` cover `المفعول لأجله` — purpose object, not direct object `المفعول به`.)*

#### C. Game 2 (Plural Crafting Table) — Complete Source Map
| Source File | PDF Pages (Locator Only unless noted) | Topic Coverage | Verification / Answers |
|---|---|---|---|
| `toddle/general/...Copy_688377.pdf` | P4–8 (حوِّل الجمل من المفرد إلى الجمع), P10 (`المنظر`, `الجنة`), P12 (`المنظر`, `المُنعِم`), P14 & P16 (`الرسالة`), P15 (`جهاز`), P17 (`شهر`), P18–19 (`الطريق`), P21 (`أخ`), P26–27 (`الزهرة`), P28 (`الطبيعة`), P32 (`الوحش`) | Target singular→plural words (incl. broken plurals) & full-sentence conversion | `quality: "check"`, **NO answer key PDF** — verify image |
| `R07-2026-11-arabic-november-revision-grade-5.pdf` | P1, P3, P5, P8–10 | Sentence conversions & vocab plurals (`P3, 5, 9, 10` image-verified in `school-revision-sheet.html`) | Check exact page items in HTML or verify P1/P8 visually |
| `R06-2026-10-arabic-unit1-revision-grade-5.pdf` | P2 / P4 (ans), P13 / P15 (ans), P18 / P20 (ans), P21–24 | Unit 1 plurals & broken/sound plurals with internal answers | `quality: "ok"`, verify image before scoring |
| `B01-ministry-arabic-language-grade-5-t1.pdf` | P62 (pr.61, fem. plural), P77 (pr.76, dual/masc. plural), P31 (pr.30, broken plural `جمع التكسير`) | Grammar rules for plural endings/signs | P62, P77 already `verifiedBy: "image"` in `monthly-review.html`; P31 needs image check |
| `B02-booklet-term1-complete.pdf` | P44–47 | Rules for dual, sound masc., sound fem., broken plural | `quality: "check"` — needs image check |

#### D. Game 3 (Spot the Foul: Hamza Free Throws) — Complete Source Map
| Source File | PDF Pages (Locator Only unless noted) | Topic Coverage | Verification / Answers |
|---|---|---|---|
| `B01-ministry-arabic-language-grade-5-t1.pdf` | P18 (TOC pr.17), P33 (TOC pr.32) | همزة القطع وألف الوصل & applications | Need image verification (TOC offset unverified < PDF 54) |
| `B01-ministry-arabic-language-grade-5-t1.pdf` | **P64 (pr.63)**, **P79 (pr.78)** | الهمزة المتطرفة على السطر & applications | **Already `verifiedBy: "image"`** in `assessments/2026-11-29-monthly-review.html` |
| `B01-ministry-arabic-language-grade-5-t1.pdf` | **P110 (pr.109)**, **P125 (pr.124)** | الهمزة المتطرفة على الألف & applications | **Already `verifiedBy: "image"`** in `packs/unit3-lessons-2-3-review.html` (note: PDF 110 is `failed/sparse` in manifest!) |
| `B01-ministry-arabic-language-grade-5-t1.pdf` | P150 (pr.~149; TOC divider pr.145 / P146) | **Dictation passages (`الإملاء`)** | `P150` is `quality: "ok"` in manifest, needs image verification |
| `B02-booklet-term1-complete.pdf` | P38–39 | الهمزة المتطرفة على السطر (P38), على الألف (P39) | `quality: "check"` — needs image verification |
| `R06-2026-10-arabic-unit1-revision-grade-5.pdf` | P9 (ws) / P10 (ans) | همزة الوصل drill + model answers | `quality: "ok"`, verify image before scoring |
| `R07-2026-11-arabic-november-revision-grade-5.pdf` | **P6** | الهمزة المتطرفة drill | **Already `verifiedBy: "image"`** in `assessments/2026-11-29-school-revision-sheet.html` |
| `toddle/general/...Copy_688377.pdf` | P4–6 (همزة الوصل), P14 & P22 (`ذهب ألطبيب الى ألمستشفى...`), P16–17 (`mutatarrifa` hits) | Hamza error-spotting & rule drills | `quality: "check"`, **NO answer key PDF** — verify image |

---

### 1.5 Existing HTML Design, RTL, Bilingual & Offline Conventions

Observed in `grade-5/arabic/packs/maful-li-ajlih-practice.html` (lines 1–250, 510–620, 636–638, 1219), `packs/unit3-lessons-2-3-review.html` (lines 1–10), and `assessments/2026-11-29-grammar-poetry-sheet.html` (lines 1–38):
- **External URLs:** Zero (`external URLs: []`). 100% inline CSS & JS, no `fetch()`.
- **Font stacks (`maful-li-ajlih-practice.html`):**
  - English UI: `-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif`
  - Arabic text (`.ar`, `.ar-block`): `'Noto Naskh Arabic', 'Geeza Pro', 'Segoe UI', 'Tahoma', 'Arial', sans-serif`
- **RTL & bidi isolation (`maful-li-ajlih-practice.html:38-52`):**
  - Inline Arabic uses `direction: rtl; unicode-bidi: isolate; font-weight: 700;` (critical when mixing Arabic inside English UI!).
  - Block Arabic uses `direction: rtl; text-align: right; font-size: 1.32rem; line-height: 1.95;` (generous line height preserves harakat/diacritics!).
  - In `assessments/*.html` and `unit3-lessons-2-3-review.html`: `dir="auto"` and `lang="ar"` on Arabic containers; `.bi-en, .bi-ar { display: inline-block; }` with `.bi-ar { margin-inline-start: .35rem; }`.
- **Bilingual toggle pattern (`maful-li-ajlih-practice.html:77, 636, 1219`):**
  - Button `#transToggle` with `aria-pressed="true"`: `🌐 Translations: ON` toggling `body.classList.toggle('hide-trans', !state.showTrans)` + CSS `body.hide-trans .trans { display: none !important; }`.
- **Color tokens & accessibility (`maful-li-ajlih-practice.html:8-25`):** High-contrast teal/amber/green/red palette (`#006b69`, `#d97706`, `#15803d`, `#b91c1c`), `aria-live="polite"` on feedback, `role="status"` on score/speech, sticky topbar, responsive `@media (max-width: 600px)`.
- **Offline speech & persistence (`assessments/2026-11-29-grammar-poetry-sheet.html:11-36`):**
  - `try { localStorage.getItem/setItem } catch {}` (safe for `file://`!).
  - `window.speechSynthesis` checks `v.localService && v.lang.split('-')[0] === lang`, degrades gracefully with message `"No offline voice is available for this language."`
- **Citation schema (in `const items = [...]`):**
  - Each item stores `{ type, prompt, options, answer, pdf, printed, verifiedBy: "image", source: "grade-5/arabic/..." }`.
  - Rendered as `<small><a href="...#page=N">Source · PDF N · printed M</a></small>` (note: for standalone `/home/antigravity/kids-games/`, cite repo path + PDF/printed page text cleanly without broken relative links to the repo).
- **Existing `packs/maful-li-ajlih-practice.html` highlight styles:** `.u-target` (underlined amber highlight) and `.blank-slot` (dashed blank) work well for grammar target words and fill-in sentences.

---

## 2. Logic Chain

1. **Tooling gap blocks new PDF visual verification right now:** `AGENTS.md §3` forbids relying on `*.pdf.md` for Arabic/scored text when `quality != "ok"` or before scoring any answer. Because `pdftoppm`, `pdfinfo`, `pdftotext`, `gs`, and Python PDF libs are absent (Obs. §1.1), workers cannot execute `pdftoppm` as-is unless `poppler-utils`/`pymupdf` is installed or an alternative rendering path (e.g., `/usr/bin/google-chrome` / Playwright PDF preview or direct tool support) is confirmed.
2. **Existing repo HTMLs accelerate verified content sourcing:** Obs. §1.3 & §1.4 show 187 items across 4 existing HTML files already marked `verifiedBy: "image"` (including `B01` PDF 62, 64, 77, 79, 108, 110, 125; `R07` P3–7, 9–11, 13; `شيت الصف الخامس_051596.pdf` P4–6). Game 1 especially can draw heavily from these already-verified items while citing original source paths + PDF/printed pages — reducing unverified gaps!
3. **2027 Term 1 revision (`Copy_688377.pdf`) has major high-value drills but zero answer key:** Obs. §1.3 & §1.4 show it matches all target game concepts (plural conversions, broken plurals, fem. plural kasra, hamza error-spotting `ذهب ألطبيب...`), yet carries `quality: "check"` on all 33 pages, has NO model-answer PDF, and its dictation prompts omit passages. Workers MUST visually inspect those pages (and optionally cross-check `B01` PDF 150 for dictation texts, or `M01` if rendered to see if it aligns with كتاب الأداءات والتقييمات).
4. **Repository `pack.mjs` defines a reusable offline QA bar:** Obs. §1.2 (`pack.mjs:45-143`) verifies at 390×844 and 820×1180 with external requests aborted, zero errors, no horizontal overflow, and persistence across reload. Standalone games in `/home/antigravity/kids-games/` can mirror these checks using Python `playwright` + `/usr/bin/google-chrome` (since both are installed).

---

## 3. Caveats

- **No PDF pages were visually rendered in this survey** because `pdftoppm` and Python PDF libraries are missing; all `.pdf.md` page numbers and snippet labels are strictly **locators only**.
- **`A01` (74 pp), `M01` (69 pp), `M02` (85 pp)** are image-only (`failed/sparse`, `.md` files ~1.3–1.6 KB). Their contents are completely unmapped — `M01` *might* contain model answers matching `Copy_688377.pdf` (both reference Ministry assessments), but this is **unverified**.
- **`B01` page offset** (`PDF = printed + 1`) is officially recorded in `manifest.json` only for PDF `54–101 → printed 53–100` (and corroborated by `verifiedBy: "image"` HTML citations for PDF `104–131` and `148`). Unit 1 (`PDF < 54`) offset is **unverified** — TOC printed pages 15, 17, 30, 32 likely map to PDF 16, 18, 31, 33, pending visual confirmation.
- **2027 Revision P9 heading anomaly:** `.pdf.md` labels P9 as "التقييم الأسبوعي الثالث" after P7–8 already used that title — likely Assessment 4 mis-OCR'd or typo in source; verify visually.
- **Missing model answers:** `W01` and `Copy_688377.pdf` have no paired model-answer PDFs in `grade-5/arabic/`. Unresolved/ambiguous items without verified answers must stay unscored (`AGENTS.md §2.4`).
- **Scope:** Survey covered `grade-5/arabic/` and repo-wide `AGENTS.md`/`pipeline.md`/`pack.mjs` only. Social Studies and Science are outside Explorer 1's scope.

---

## 4. Conclusion

1. **Repo rules to enforce in `/home/antigravity/kids-games/`:** Strictly book/school-sheet sourced content, citations (`source`, `pdf`, `printed`, `verifiedBy`), single-correct MCQ/TF scoring only (unresolved/oral unscored, no `Q.multi`), offline `file://` safe (inline JS/CSS, zero CDNs, zero `fetch()`), `try/catch` around `localStorage`, no learner names/school IDs, no copyrighted Minecraft assets/logos, bilingual English-hint/Arabic-book-text toggle, `unicode-bidi: isolate` + generous line-height RTL CSS.
2. **Immediate orchestrator action needed:** Decide how workers will visually inspect PDF pages (`pdftoppm` is absent — e.g., check if `poppler-utils`/`pymupdf` can be installed, or use `/usr/bin/google-chrome` / another viewer to render individual pages).
3. **Recommended worker sourcing order:**
   - **Game 1 (المفعول به):** Start from already image-verified `شيت الصف الخامس_051596.pdf` P4–5 (`grammar-poetry-sheet.html`), `R07` P5/9–11 (`school-revision-sheet.html`), and `B01` PDF 62/77 (`monthly-review.html`); then visually verify `R02/R03`, `R04/R05` (object-before-subject — flagged `reversed-words`!), `R06` P5–8 & P17–20, `W01`, and `Copy_688377.pdf` P13, 15–20, 22, 26, 33.
   - **Game 2 (Plural Crafting Table):** Prioritize visually verifying `Copy_688377.pdf` P4–8, 10, 12, 14–19, 21, 26–28, 32 (exact target words: `المنظر`, `الجنة`, `المُنعِم`, `الرسالة`, `جهاز`, `شهر`, `الطريق`, `أخ`, `الزهرة`, `الطبيعة`, `الوحش`, plus `حوّل الجمل` conversions), supplemented by `R06` P2/4, 13/15, 18/20, `R07` P1/3/5/8–10, and `B01` P31/62/77.
   - **Game 3 (Hamza Free Throws):** Reuse image-verified `B01` PDF 64/79 (`monthly-review.html`), PDF 110/125 (`unit3-lessons-2-3-review.html`), and `R07` P6 (`school-revision-sheet.html`); visually verify `B01` P18/33 (وصل/قطع) & P150 (dictation passages), `R06` P9–10, `B02` P38–39, and `Copy_688377.pdf` P4–6, 14, 16–17, 22.
4. **No modifications were made** to `/home/antigravity/Omargamal7/Begoodboy`.

---

## 5. Verification Method

Independently verify every key claim with these commands (read-only):
1. Check rules: read `/home/antigravity/Omargamal7/Begoodboy/AGENTS.md` (lines 1–50) and `docs/authoring/pipeline.md` (lines 1–39).
2. Confirm tooling availability:
   ```bash
   for t in pdftoppm pdfinfo pdftotext gs python3 node chromium google-chrome; do which "$t" || echo "missing: $t"; done
   ```
3. Confirm `grade-5/arabic/` manifest quality & failed PDFs:
   ```bash
   node -e 'const m=require("./docs/text/manifest.json"); for (const [k,v] of Object.entries(m)) if (k.startsWith("grade-5/arabic/")) console.log(k, v.quality, v.pages?.length, v.pageMap);'
   ```
   (run with `Cwd: /home/antigravity/Omargamal7/Begoodboy`).
4. Confirm image-verified HTML sources: inspect `const items=[...]` in `grade-5/arabic/assessments/2026-11-29-*.html` and `grade-5/arabic/packs/unit3-lessons-2-3-review.html`.
5. **Invalidation conditions:** If `poppler-utils`/Python PDF libs are installed later, re-run PDF page verification and check `M01`/`M02`/`A01` for model answers matching `Copy_688377.pdf` or `W01`. If `Copy_688377.pdf` P9 turns out to be Weekly Assessment 4 on image inspection, update that locator note.
