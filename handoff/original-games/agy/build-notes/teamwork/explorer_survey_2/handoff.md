# Explorer 2 Survey Handoff — Grade 5 Social Studies (Games 4–6)

**Core Summary:** All 42 files in `/home/antigravity/Omargamal7/Begoodboy/grade-5/social-studies/` were mapped alongside `lessons.json`, `docs/text/manifest.json`, provenance/revision JSONs, and existing HTML packs. The new 7-page end-of-term revision and 7-page model-answer PDFs match **page-for-page** (30 numbered Egypt-map items across 5 maps on pp. 1–2, plus Q2–Q8), **but** native `.pdf.md` text has severe Arabic glyph corruption and hides visual MCQ answer markings—and **critical tooling gap:** `pdftoppm`, `pdfinfo`, `pdftotext`, and Python PDF libraries are not installed on this VM yet (`playwright` and `PIL` are installed).

> **Verification Notice:** Every fact extracted from `.pdf.md` below is **page locator only; requires `pdftoppm` (or equivalent raster) visual verification** before authoring final Arabic text, map coordinates, or scored answer keys. Only the 28 cards + 10 MCQ/TF items in `tools/source/revision/grade-5-social-studies-2026-12-03-car-ride.json` carry prior `verifiedBy: "image"` status from `B01`.

---

## 1. Observation

### 1.1 Complete File Map of `/home/antigravity/Omargamal7/Begoodboy/grade-5/social-studies/`

Executed `find '/home/antigravity/Omargamal7/Begoodboy/grade-5/social-studies' -type f | sort` (42 files total; no `README.md` or `docs/text/grade-5/social-studies/` exists):

- **Root (7 files):**
  - `B01-ministry-social-studies-grade-5-term-1.pdf` (23,753,863 B) + `.pdf.md` (112,479 B, 98 `## PDF page` markers)
  - `A01-ministry-social-studies-grade-5-term-1-assessment-book.pdf` (11,291,552 B) + `.pdf.md` (56,045 B, 66 `## PDF page` markers)
  - `W01-primary-5-social-studies-weekly-assessment-1-egypt-astronomical-location.pdf` (172,569 B) + `.pdf.md` (4,578 B)
  - `lessons.json` (30,524 B, 1,164 lines, `"status": "verified-source-page-map"`, `"sourceCommit": "83a6c3d7e5133817c3e3674e86aefe71284e7f98"`)
- **`packs/` (11 files):**
  - `climate-quest.html` (1.3M — self-contained with base64 WebP `window.CLIMATE_ASSETS`)
  - `egypt-coordinates.html` (85K)
  - `october-test-unit1-arabic.html` (1.1K), `october-test-unit1-english.html` (1021 B), `october-test-unit1-hybrid.html` (1.1K)
  - `unit1-lesson1-astronomical-location-hybrid.html` (1.1K), `unit1-lesson2-landforms-hybrid.html` (1.1K), `unit1-lesson3-climate-hybrid.html` (1.1K), `unit1-lessons-hybrid.html` (1.1K)
  - `unit1-shared.css` (8.6K), `unit1-shared.js` (139K, 834 lines)
- **`assessments/` (2 files):**
  - `2026-12-03-car-ride.html` (33K — built from `tools/source/revision/grade-5-social-studies-2026-12-03-car-ride.json`)
  - `2026-12-03-monthly-review.html` (282K)
- **`sources/assessments/climate/` (8 files):**
  - `school-page-1.jpg` .. `school-page-4.jpg` + `.jpg.md` (each 87 B, empty section)
- **`toddle/` (10 files + 2 subfolders with 4 files):**
  - `toddle/assessment-answers.pdf` (1,897,049 B) + `.pdf.md` (8,626 B, 12 pages)
  - `toddle/إجابات اسئلة الدرس الثاني من كتاب الوزارة ( تضاريس_202610151004_38904_303328.pdf` (242,461 B) + `.pdf.md` (1,651 B, 1 page)
  - `toddle/اجابات مرادجعة شهر نوفمبر من كتاب التقييمات_690248.pdf` (2,318,259 B) + `.pdf.md` (21,973 B, 18 pages)
  - `toddle/اجابة اسئلة الدرس الأول ( الموقع الفلكي لمصر )_202610142221_11640_630569.pdf` (706,659 B) + `.pdf.md` (2,215 B, 1 page)
  - `toddle/اجابة درس مناخ مصر_202610182038_18728_433957.pdf` (978,340 B) + `.pdf.md` (98 B, 1 page — blank extraction)
  - `toddle/general/مراجعة الفصل الدراسى الأول الصف الخامس_202071.pdf` (930,300 B) + `.pdf.md` (21,180 B, 7 pages)
  - `toddle/model-answers/اجابة مراجعة الفصل الدراسى الأول الصف الخامس - Copy_698145.pdf` (939,529 B) + `.pdf.md` (19,729 B, 7 pages)

**Related repo files outside `grade-5/social-studies/`:**
- `docs/provenance/grade-5/social-studies/october-test-unit1-2026-10-21.md` (3,495 B)
- `tools/source/revision/grade-5-social-studies-2026-12-03-car-ride.json` (22,160 B — 28 cards + 10 MCQ/TF items, all `verifiedBy: "image"`)
- `docs/text/manifest.json` (tracks page counts, extraction method, quality, and `pageMap` for all 14 source files)

### 1.2 Manifest Page Counts & Extraction Quality (`docs/text/manifest.json`)

| Source File (under `grade-5/social-studies/`) | Pages | Overall Quality | Non-OK / Notes |
|---|---|---|---|
| `B01-ministry-social-studies-grade-5-term-1.pdf` | 98 | `check` | 33 `ok`, 65 `check` (`image-diff`, `verify-ocr`); `ocrPages=95`; `pageMap=null` (verified `printed = pdf - 1` via `lessons.json:9`) |
| `A01-ministry-social-studies-grade-5-term-1-assessment-book.pdf` | 66 | `check` | 47 `ok`, 19 `check` (`1,2,19,31,35,36,39,41,43,48,49,50,55,56,59,61,62,65,66`); `ocrPages=60`; `printed = pdf - 1` |
| `W01-...weekly-assessment-1...pdf` | 2 | `ok` | native text |
| `sources/assessments/climate/school-page-{1..4}.jpg` | 1 ea | `failed` | `reasons: ["sparse"]` — images only, no OCR |
| `toddle/assessment-answers.pdf` | 12 | `check` | `hybrid-image` on PDF pp. `3, 5, 8, 9, 11` |
| `toddle/general/مراجعة الفصل الدراسى الأول الصف الخامس_202071.pdf` | 7 | `ok` | native text — **BUT contains corrupted Arabic glyphs** (see §1.5) |
| `toddle/model-answers/اجابة مراجعة الفصل الدراسى الأول الصف الخامس - Copy_698145.pdf` | 7 | `ok` | native text — **BUT contains corrupted Arabic glyphs + hides MCQ selection** (see §1.5) |
| `toddle/إجابات اسئلة الدرس الثاني...pdf` | 1 | `ok` | `direct-visual-transcription` |
| `toddle/اجابات مرادجعة شهر نوفمبر من كتاب التقييمات_690248.pdf` | 18 | `ok` | `vision-llm` (Sonnet) / `direct-visual-transcription` |
| `toddle/اجابة اسئلة الدرس الأول...pdf` | 1 | `ok` | `direct-visual-transcription` |
| `toddle/اجابة درس مناخ مصر_202610182038_18728_433957.pdf` | 1 | `failed` | `reasons: ["sparse"]` — empty `.pdf.md` |

Verbatim `B01` quality breakdown from `manifest.json`:
- `ok`: `[5, 7, 8, 9, 26, 35, 40, 44, 45, 48, 53, 61, 63, 67, 68, 69, 72, 73, 79, 80, 81, 82, 87, 88, 89, 90, 92, 93, 94, 95, 96, 97, 98]`
- `check`: `[1, 2, 3, 4, 6, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 27, 28, 29, 30, 31, 32, 33, 34, 36, 37, 38, 39, 41, 42, 43, 46, 47, 49, 50, 51, 52, 54, 55, 56, 57, 58, 59, 60, 62, 64, 65, 66, 70, 71, 74, 75, 76, 77, 78, 83, 84, 85, 86, 91]`

### 1.3 Verified Lesson Page Map (`lessons.json`, numbered pages follow `printed = pdf - 1`)

| Lesson ID | Title | `B01` PDF (Printed) | `A01` PDF (Printed) |
|---|---|---|---|
| `u01-l01` | موقع مصر الفلكي | 9–14 (8–13) | 5–6 (4–5) |
| `u01-l02` | مظاهر سطح مصر | 15–22 (14–21) | 7–11 (6–10) |
| `u01-l03` | مناخ مصر | 23–30 (22–29) | 12–16 (11–15) |
| `u01-l04` | النباتات الطبيعية والحيوانات البرية | 31–36 (30–35) | 17–21 (16–20) |
| *(non-lesson)* | U1 Eval / U1 Monthly Training | 37–38 (36–37) | 22–25 (21–24) |
| `u02-l01` | عوامل قيام الحضارة المصرية القديمة | 41–46 (40–45) | 26–30 (25–29) |
| `u02-l02` | حياة المصري القديم «عصور ما قبل التاريخ» | 47–52 (46–51) | 31–34* (30–33*) |
| `u02-l03` | حياة المصري القديم «العصور التاريخية» | 53–58 (52–57) | 34*–38* (33*–37*) |
| `u02-l04` | مصر في عصري البطالمة والرومان | 59–64 (58–63) | 38*–41 (37*–40) |
| *(non-lesson)* | U2 Eval / U2 Monthly Training | 65–66 (64–65) | 42–46 (41–45) |
| `u03-l01` | الثروة المعدنية ومصادر الطاقة | 69–76 (68–75) | 47–54* (46–53*) |
| `u03-l02` | موارد المياه | 77–83 (76–82) | 54*–58* (53*–57*) |
| `u03-l03` | المشروعات القومية (رؤية مصر للمستقبل) | 84–91 (83–90) | 58*–61 (57*–60) |
| *(non-lesson)* | U3 Eval / Term Review / U3 Monthly | 92–93 (91–92), 94–96 (93–95) | 62–64 (61–63) |

`*` = shared boundary pages in `A01` (check heading markers on pp. 34, 38, 54, 58 per `lessons.json:1129–1162`).

### 1.4 Source Locators & Mandatory Visual-Inspection Pages for Games 4–6

*(All `.pdf.md` topic hits below are **page locator only; requires `pdftoppm` visual verification**.)*

#### Game 4 — ⛏️ Egypt Treasure Map (Landforms, Maps, Minerals, Water, National Projects)
- **Primary End-of-Term Revision + Answer Key (MUST inspect ALL map pages visually):**
  - `toddle/general/مراجعة الفصل الدراسى الأول الصف الخامس_202071.pdf` — **PDF pp. 1–2** (5 numbered Egypt maps, 30 total map prompts: Map 1 Western/Eastern Desert, Sinai, Nasser, Med/Red Seas; Map 2 Ababda, Qattara, Benban, Uweinat, Bahariya iron, Nile; Map 3 Suez Canal, Marmarica, Sukari gold, Bardawil salt lake, Tropic of Cancer, desert climate region; Map 4 Gulf of Suez, Rosetta branch, Abu Tartur phosphate, Gebel Maghara coal, Gilf Kebir, Great Sand Sea; Map 5 Siwa oasis, Ghalioun fish farm, iron, Gebel El Zeit wind, Um Bogma manganese, High Dam hydro) + **PDF pp. 3–7** (Q2–Q8 reinforce map facts: Benban, Bahariya, Sukari, Bardawil, Ghalioun, Bahr El Baqar/Ain Sokhna, Shayeb, Wadi El Arish).
  - `toddle/model-answers/اجابة مراجعة الفصل الدراسى الأول الصف الخامس - Copy_698145.pdf` — **PDF pp. 1–7** (matches revision page-for-page; inspect pp. 1–2 to verify exact map pin positions vs numbers!).
- **Textbook `B01` (page locator only; visually inspect):**
  - **U1L1** (Tropic of Cancer, coordinates): PDF **pp. 9–14** (printed 8–13) — map mentions on pp. 9, 10, 12.
  - **U1L2** (Landforms, deserts, Sinai, plateaus, depressions, mountains, dry valleys): PDF **pp. 16, 17, 18, 19, 20, 21, 22** (printed 15–21) — maps explicitly marked on **p. 16, p. 19, p. 21**.
  - **U1L3** (Climate regions map): PDF **pp. 27–28** (printed 26–27) — `خريطة (١) الإقليمان المناخيان`.
  - **U1 Evaluation map:** PDF **p. 37** (printed 36) — 5 numbered map items.
  - **U3L1** (Minerals & Energy — iron, gold, phosphate, coal, manganese, Benban, Zafarana, Gebel El Zeit, High Dam): PDF **pp. 69–76** (printed 68–75) — maps explicitly marked on **p. 70** (minerals/energy map) and **p. 75** (exercise map, items 1–4).
  - **U3L2** (Water resources — Med/Red Seas, northern lakes Bardawil/Manzala/Burullus/Idku/Mariut, Damietta/Rosetta branches, Bahr El Baqar, Ain Sokhna): PDF **pp. 77–83** (printed 76–82), especially **p. 78** (fresh/saltwater list & map) and **p. 81** (desalination/recycling).
  - **U3L3** (National projects map — Ghalioun, New Delta, Ain Sokhna, Benban, Zafarana, Gebel El Zeit, East Uweinat): PDF **p. 85** (printed 84, full project map), **p. 88** (Suez Canal), **p. 91** (exercise map, items 1–3).
  - **U3 Evaluation map:** PDF **p. 92** (printed 91, 5 numbered map items).
  - **Term Review:** PDF **pp. 94–96** (printed 93–95).
- **Assessment Book `A01` map pages (locator hits):** PDF **pp. 7, 10, 22, 47, 49, 50, 52, 53, 54, 57, 58, 60, 61, 62** (printed minus 1).
- **Toddle answer supplements:**
  - `toddle/assessment-answers.pdf` PDF **pp. 3–7** (U1L2 — note `hybrid-image` on pp. 3, 5).
  - `toddle/إجابات اسئلة الدرس الثاني من كتاب الوزارة ( تضاريس_202610151004_38904_303328.pdf` PDF **p. 1** (Sinai vs Western Desert table).
  - `toddle/اجابة اسئلة الدرس الأول ( الموقع الفلكي لمصر )_202610142221_11640_630569.pdf` PDF **p. 1**.
  - Note: `packs/unit1-shared.js:603–629` already contains a simplified Egypt polygon projection (`EGYPT`, `EAST`, `SINAI`, `DELTA`, `NILE`, `MED`), though `docs/provenance/.../october-test-unit1-2026-10-21.md:32` cautions it is approximate.

#### Game 5 — 🏀 Era Draft League (Unit 2: Factors, Prehistoric, Historic, Ptolemaic-Roman)
- **Prior image-verified base:** `tools/source/revision/grade-5-social-studies-2026-12-03-car-ride.json` already has **image-verified** cards/items from `B01` PDF **pp. 42, 43, 48, 49, 50, 53, 54, 55, 56** (and `u01-l04` pp. 31–34). **NOT yet in that JSON:** `B01` U2L4 Ptolemaic & Roman era (pp. 59–64)!
- **Textbook `B01` (visual verification needed for full Unit 2, especially U2L4 + exercises):**
  - **U2L1 (عوامل قيام الحضارة):** PDF **pp. 41–46** (printed 40–45) — natural vs human factors (pp. 42–43), hieroglyphs (p. 44), exercises (pp. 45–46).
  - **U2L2 (عصور ما قبل التاريخ):** PDF **pp. 47–52** (printed 46–51) — Old/New Stone Age (p. 48), Age of Metals (p. 49), village/city/region & North/South kingdoms & Narmer 3200 BC (p. 50), exercises (pp. 51–52).
  - **U2L3 (العصور التاريخية):** PDF **pp. 53–58** (printed 52–57) — Writing & Manetho 30 dynasties (p. 53), Old Kingdom (p. 54), Middle Kingdom / Senusret III / Amenemhat III / Hyksos / Ahmose / Ahhotep (p. 55), New Kingdom / Thutmose III Megiddo / Ramesses II Kadesh (p. 56), exercises (pp. 57–58).
  - **U2L4 (البطالمة والرومان):** PDF **pp. 59–64** (printed 58–63) — Alexander the Great & Macedonia (p. 60), Ptolemaic rule / Ptolemy I / Alexandria Lighthouse & Library / Cleopatra (p. 61), Battle of Actium 31 BC / Roman rule / Diocletian / Islamic conquest 641 AD (p. 62), exercises (pp. 63–64). *(All of pp. 59–64 except 61, 63 are `quality=check` in manifest!)*
  - **U2 Evaluation & Term Review:** PDF **pp. 65–66** (printed 64–65) and **pp. 94–95** (printed 93–94).
- **Assessment Book `A01`:** PDF **pp. 26–46** (printed 25–45; shared boundaries on pp. 34, 38; monthly training pp. 42–46; note map on p. 37 and p. 42).
- **Toddle answer supplements:**
  - `toddle/اجابات مرادجعة شهر نوفمبر من كتاب التقييمات_690248.pdf` — PDF **pp. 6–18** (U2L1 pp. 6–10, U2L2 pp. 11–13, U2L3 pp. 14–18; note U2L4 is **not** in November answers!).
  - `toddle/general/مراجعة..._202071.pdf` + `model-answers/اجابة مراجعة..._698145.pdf` — **PDF pp. 2–7** (multiple Q2–Q8 items on prehistoric/historic/Ptolemaic-Roman).

#### Game 6 — ⚽ Match Weather Report (Unit 1 Lesson 3: مناخ مصر)
- **Textbook `B01` (ALL of pp. 23–25, 27–30 are `quality=check` in manifest — visually inspect!):**
  - **U1L3 (مناخ مصر):** PDF **pp. 23–30** (printed 22–29):
    - Weather vs climate & 3 factors (astronomical location, distance from water, landforms): **pp. 23–24** (printed 22–23)
    - Four seasons diagram & dates (Winter 21 Dec / Capricorn, Spring 21 Mar / Equator / Khamaseen, Summer 21 Jun / Cancer, Autumn 23 Sep / Equator): **pp. 25–26** (printed 24–25)
    - Climatic region definition & two regions (Mediterranean vs Hot Desert): **pp. 27–28** (printed 26–27; climate map on **p. 28**)
    - Lesson exercises: **pp. 29–30** (printed 28–29)
  - **U1 Evaluation & Term Review:** PDF **pp. 37–38** (printed 36–37) and **pp. 94–96** (printed 93–95).
- **Assessment Book `A01`:** PDF **pp. 12–16** (printed 11–15) + monthly training **pp. 22–25** (printed 21–24).
- **Toddle answer supplements & school images:**
  - `toddle/assessment-answers.pdf` — PDF **pp. 8–12** (climate Q&A; `hybrid-image` on **pp. 8, 9, 11**).
  - `toddle/اجابة درس مناخ مصر_202610182038_18728_433957.pdf` — PDF **p. 1** (`quality=failed`, empty `.pdf.md` — **MUST inspect image directly!**).
  - `sources/assessments/climate/school-page-{1..4}.jpg` — 4 raw JPEGs (`quality=failed`, empty `.jpg.md` — inspect directly if needed, though note `packs/climate-quest.html` already transcribed them; see caveat on `flat` plains conflict).
  - `toddle/general/مراجعة..._202071.pdf` + `model-answers/اجابة مراجعة..._698145.pdf` — **PDF p. 1** (Map 3 item 6: climate region), **p. 3** (Q3-7 St Catherine snow in summer = False), **p. 4** (Q4ب-6 winter sun overhead Capricorn), **p. 6** (Q6-5, Q6-6 Khamaseen, Q7-4/5 weather vs climate), **p. 7** (Q8-1 weather vs climate duration).

### 1.5 Revision vs Model-Answer Alignment & Anomalies Found

Page-by-page line count check between `مراجعة..._202071.pdf.md` and `اجابة مراجعة..._698145.pdf.md`:
- Both PDFs are **7 pages** and align **page-for-page**:
  - p. 1: rev=27 lines, ans=27 lines (Maps 1–3, 18 items)
  - p. 2: rev=27 lines, ans=27 lines (Maps 4–5, 12 items + Q2أ MCQ 1–6)
  - p. 3: rev=21 lines, ans=21 lines (Q2أ MCQ 7–12 + Q3أ T/F 1–12)
  - p. 4: rev=24 lines, ans=22 lines (Q4 Fill-in أ/ب + Q5 1–2)
  - p. 5: rev=26 lines, ans=24 lines (Q5 3–10 + Q6 1–3)
  - p. 6: rev=29 lines, ans=28 lines (Q6 4–10 + Q7 1–6)
  - p. 7: rev=25 lines, ans=25 lines (Q8 1–10)
- **Specific anomalies spotted in `.pdf.md` (verify on PDF images!):**
  1. **Severe glyph substitution across both PDFs:** `الرلم`→`الرقم`, `اللٌم`→`إقليم`, `الملن`→`الملك`, `المدٌمة`→`القديمة`, `المطارة`→`القطارة`, `ممدونٌا`→`مقدونيا`, `الطمس`→`الطقس`, `بسس`→`بسبب`, `١1`→`١٠`, `العٌن السخنة` / `بحر البمر`→`بحر البقر`.
  2. **Q2 (MCQ, pp. 2–3):** Model-answer `.pdf.md` does **not** indicate which option is marked/circled/colored — visual inspection required.
  3. **Q4(ب)-1 (p. 4):** Word bank prints `(إياح حتب – مجدو – مقدونيا – البحر الأحمر – الجدي – الحصير)` while the answer text reads `البوص` (mismatch/typo in the school's word bank).
  4. **Q8-9 (p. 7):** Model answer writes short form `جبل الشايب`; verify full name `جبل شايب البنات` against `B01` p. 18.
  5. **Known older sheet conflicts (from `october-test-unit1-2026-10-21.md:30–31`):**
     - `assessment-answers.pdf` p. 8 (Eastern Desert item b) has a copy slip (`يصبح غير مأهول بالسكان`); book p. 19 says Red Sea Mountains were formed by faults.
     - `assessment-answers.pdf` p. 14 / climate worksheet Q4 ("if all land in Egypt were flat plains") differs between two school sheets — book ties landforms to climate.

### 1.6 UI, Hybrid Arabic/English, Map SVG, RTL & Citation Patterns (Existing Packs)

Inspected `packs/unit1-lesson2-landforms-hybrid.html`, `packs/unit1-shared.css`, `packs/unit1-shared.js`, `packs/climate-quest.html`, `packs/egypt-coordinates.html`, `assessments/2026-12-03-car-ride.html`:

- **Document direction & bilingual switching:**
  - `unit1-lesson2-landforms-hybrid.html:2`: `<html lang="ar" dir="rtl">` for Arabic-led hybrid view; `unit1-shared.css:5`: `.ar { direction: rtl; unicode-bidi: isolate }`, `.en { direction: ltr; text-align: left; ... }`.
  - `assessments/2026-12-03-car-ride.html:1,6–7`: `<html lang="en">` with `dir="auto"` per `<section>`/`<legend>` for mixed lines.
  - `climate-quest.html:16`: Topbar has English-help toggle (`#clue-toggle`, `aria-pressed="true"`).
- **Offline `file://` conventions (`AGENTS.md:20` + packs):**
  - Zero external CDNs, zero `fetch()` of local JSON, zero symlinks. All data inline (or relative `<script src>`).
  - Fonts: `unit1-shared.css:3–4` names `Nunito, Cairo, system-ui, sans-serif` (local fallback when offline); `climate-quest.html:9` uses `Tahoma, "Noto Sans Arabic", "Arial", sans-serif` for `.arabic`.
  - Read-aloud note (`october-test-unit1-2026-10-21.md:36` & `car-ride.html:27–34`): Offline Web Speech (`localService`) works on iPad/iPhone/Windows; Linux Chromium has no Arabic voice (so offline fallback message is shown cleanly). Never call Google Translate TTS in offline standalone games.
- **Map SVG approach (`unit1-shared.js:603–629`):**
  - Inline `<svg viewBox="0 0 650 520">` with `direction: ltr` forced in CSS (`unit1-shared.css:41`!) so SVG coordinates and Arabic text labels don't flip unexpectedly inside an RTL document.
  - Uses approximate lon/lat polygon arrays (`EGYPT`, `EAST`, `SINAI`, `DELTA`, `NILE`, `MED`), `P(lon,lat)` projection, clickable `.region[data-r]` polygons and `.place[data-p]` markers.
  - Note: `climate-quest.html` embeds large base64 WebP (`1.3M` total); for standalone games, prefer crisp original SVG/canvas blocky art to keep files fast and lightweight.
- **Citation format (`assessments/2026-12-03-car-ride.html:6–10`):**
  - Visible footer tag: `<small>B01-ministry-social-studies-grade-5-term-1.pdf · PDF 55 · printed 54</small>` (note: since games live outside the repo, cite the repo-relative path as text rather than broken relative `href`).
  - Item data schema: `{type: "mcq"|"tf", prompt, options, answer, pdf, printed, verifiedBy: "image", source: "grade-5/social-studies/..."}`.
- **Scoring & Pedagogy (`AGENTS.md:18`, `ORIGINAL_REQUEST.md:14–16`):**
  - Single-correct MCQ or True/False only (including tap-one-location/drag-to-one-target); open/hypothetical items unscored.

### 1.7 Tooling / Environment Check

Ran `which pdfinfo pdftoppm pdftotext gs chromium google-chrome ...` and Python module check:
- **MISSING:** `pdfinfo`, `pdftoppm`, `pdftotext`, `gs`, `mutool`, `qpdf`, `convert`, `magick`, `pypdf`, `PyPDF2`, `fitz` (PyMuPDF), `pdfplumber`, `pdf2image`.
- **PRESENT:** `python3`, `node`, `PIL` (Pillow), `playwright` (Python).

---

## 2. Logic Chain

1. From §1.1 & §1.2, we have full physical inventory and manifest metadata for every PDF/JPG in `grade-5/social-studies/`.
2. From §1.3 & §1.4, combining `lessons.json` (verified boundaries, `printed = pdf - 1`) with `.pdf.md` keyword scans yields the exact PDF page lists for Games 4, 5, and 6.
3. From §1.2 & §1.5, trusting `.pdf.md` alone would introduce Arabic typos (`الرلم`, `الطمس`, `المطارة`), miss MCQ answer highlights, and miss empty-OCR pages (`اجابة درس مناخ مصر`, `school-page-1..4.jpg`) and map pin coordinates (30 numbered map questions!). Therefore, raster visual inspection is **mandatory** for all listed pages.
4. From §1.7, `pdftoppm` and Python PDF libs are absent in this VM right now — so either the orchestrator/builder must install `poppler-utils` (or render PDFs via Chromium/Playwright) or explicitly mark un-inspected items as unverified per `ORIGINAL_REQUEST.md:38`.
5. From §1.6, reusing `<svg direction: ltr>`, `.ar { direction: rtl; unicode-bidi: isolate }`, `.en { direction: ltr }`, offline system Arabic fonts, bilingual toggle, and `{source, pdf, printed, verifiedBy}` citations ensures visual correctness and rule compliance.

---

## 3. Caveats

- **No PDF pages were visually rendered/inspected during this read-only survey** because `pdftoppm` and PDF Python libraries are missing from the environment (§1.7). Every `.pdf.md` citation is strictly a page locator.
- `packs/october-test-unit1-*.html` and `packs/unit1-lesson{1,3}-*-hybrid.html` were not opened individually because they are 1.1 KB wrapper shells loading `unit1-shared.js` (confirmed via `ls -lh` + `unit1-lesson2-landforms-hybrid.html`).
- `assessments/2026-12-03-monthly-review.html` (282 KB) was only header-checked to stay within the large-HTML skip convention.
- `unit1-shared.js` polygon coordinates are approximate sketches per `october-test-unit1-2026-10-21.md:32`; exact pin positions for the 30 revision map questions must be verified on the rendered revision PDF pp. 1–2.
- The `B01` U2L4 Ptolemaic/Roman lesson (pp. 59–64) is **not** covered by `car-ride.json` or the November answers PDF, so workers must verify U2L4 directly from `B01` pp. 59–64 and the revision PDF/model answers.

---

## 4. Conclusion

1. **Ready-to-build page scope is completely mapped** for all 3 Social Studies games:
   - **Game 4 (Egypt Treasure Map):** Revision PDF pp. 1–2 (5 maps, 30 numbered items) + Model Answers PDF pp. 1–2 + `B01` pp. 9–14, 16–22, 27–28, 37, 69–76, 77–83, 85, 91–92, 94–96 + `A01` map pp. 7, 10, 22, 47, 49–54, 57–62.
   - **Game 5 (Era Draft League):** `car-ride.json` (already image-verified U2L1–L3) + `B01` pp. 41–66 (especially U2L4 pp. 59–64!) + November answers pp. 6–18 + Revision/Model Answers pp. 2–7.
   - **Game 6 (Match Weather Report):** `B01` pp. 23–30, 37–38, 94–96 + `A01` pp. 12–16, 22–25 + `toddle/assessment-answers.pdf` pp. 8–12 + `toddle/اجابة درس مناخ مصر...pdf` p. 1 + `sources/assessments/climate/school-page-{1..4}.jpg` + Revision/Model Answers pp. 1, 3, 4, 6, 7.
2. **Actionable blocker for parent orchestrator:** Provide/install a PDF rasterizer (`pdftoppm` / `poppler-utils`, `pymupdf`, or Playwright PDF viewer workaround) **before** workers author final Arabic text, map pin positions, and scored keys. Otherwise workers must treat un-rendered items as unverified per `ORIGINAL_REQUEST.md:38`.
3. **Architecture recommendation for standalone games:** Inline self-contained HTML, `<svg direction: ltr>` for Egypt maps (original blocky/pixel aesthetic), `unicode-bidi: isolate` + `dir="rtl"` for Arabic spans, `dir="ltr"` for English hints/toggle, offline system fonts (no CDNs), and repo-path + PDF/printed page citations on every scored item.

---

## 5. Verification Method

To independently verify every claim in this report:
1. Check file count & layout: `find '/home/antigravity/Omargamal7/Begoodboy/grade-5/social-studies' -type f | wc -l` (expect `42`).
2. Check lesson boundaries & `printed = pdf - 1`: inspect `/home/antigravity/Omargamal7/Begoodboy/grade-5/social-studies/lessons.json`.
3. Check manifest page counts/quality: query `/home/antigravity/Omargamal7/Begoodboy/docs/text/manifest.json` for keys containing `grade-5/social-studies`.
4. Check glyph corruption & Q4(ب)-1 mismatch: inspect `/home/antigravity/Omargamal7/Begoodboy/grade-5/social-studies/toddle/model-answers/اجابة مراجعة الفصل الدراسى الأول الصف الخامس - Copy_698145.pdf.md` lines 75–109.
5. Check PDF tool availability: `which pdfinfo pdftoppm pdftotext`.
6. Once `pdftoppm` is available, visually verify the exact pages listed in §1.4 into scratch dir (`pdftoppm -f N -l N -r 200 -png <pdf> <out>`) and delete PNGs afterward.

*Invalidation condition:* Any new Toddle upload or change to `lessons.json`, `B01`, `A01`, or the revision/model-answer PDFs invalidates the corresponding page mappings.
