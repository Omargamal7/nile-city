# Handoff — `explorer_m2_g1_object` (Game 1: Penalty Shootout / `المفعول به`)

**Status:** Complete  
**Deliverables:**
- Verified item bank: `/home/antigravity/.agents/teamwork/explorer_m2_g1_object/items.json`
- This report: `/home/antigravity/.agents/teamwork/explorer_m2_g1_object/handoff.md`
- Source repo `/home/antigravity/Omargamal7/Begoodboy`: strictly read-only (zero edits).
- Temp PNG cleanup: verified empty (`/home/antigravity/.gemini/jetski/scratch/teamwork_tmp/explorer_m2_g1_object/` has 0 PNGs).

---

## 1. Exact Item Bank Counts (`items.json`)

- **Core scored items:** **30** (`10` per tier)
  - **Tier 1 (Warm-Up / `الإحماء`):** **10** (7 `tap-target`, 2 `mcq`, 1 `tf`) — `مفرد` and `جمع تكسير` (`منصوب بالفتحة`) + basic rule checks
  - **Tier 2 (Core / `الأساسي`):** **10** (6 `tap-target`, 3 `mcq`, 1 `tf`) — `مثنى` (`الياء`), `جمع مذكر سالم` (`الياء`), `جمع مؤنث سالم` (`الكسرة` — goalkeeper trap!)
  - **Tier 3 (Boss / `تحدّي الحارس`):** **10** (9 `tap-target`, 1 `mcq`) — broken plurals ending in `ين` (`المساكين`, `الميادين`), broken plural ending in `ات` (`أصواتَ`), object-before-subject (`R04`/`R05`), `W01` sound feminine plural, and `Copy_688377` 2027 revision passages
- **By interaction type (core 30):** `tap-target`: **22** (all with `sentenceAr`, `tokens`, 0-based `objectIndex`, `objectWord`, `objectType`, `sign`, `bonusTypeOptions`, `bonusSignOptions`), `mcq`: **6**, `tf`: **2**
- **By `answerBasis` (core 30):**
  - `printed-key`: **15** (directly visible printed rule/worked example/model answer on inspected PDF images)
  - `reused-image-verified`: **11** (verbatim items already marked `verifiedBy: "image"` inside repo HTML assessments)
  - `grammar-rule`: **4** (items from worksheets/revisions with NO paired model-answer PDF, verified against Ministry textbook rules `B01` PDF 31 pr.30, PDF 62 pr.61, PDF 77 pr.76)
- **By `trapLabel` (core 30):**
  - `kasra-trap`: **6** (`جمع مؤنث سالم` — `الكسرة` instead of `الفتحة`)
  - `object-before-subject`: **4** (`تقديم المفعول به على الفاعل` from `R04`/`R05`)
  - `broken-plural-trap`: **2** (`المساكين`, `الميادين` — `ين` ending, yet `جمع تكسير منصوب بالفتحة`)
  - `broken-plural-at-trap`: **1** (`أصواتَ` — `ات` ending, yet `جمع تكسير منصوب بالفتحة`)
  - `null` (standard): **17**
- **Bonus `reservePool`:** **6** extra verified `verifiedBy: "image"` items ready if the Worker wants extra variety (`g1-res-01`..`g1-res-06`, incl. `Copy_688377` P13 `قِصَصًا` and P33 `الفلاحين`, `B01` PDF 77 `الرسالتَيْنِ` & `العاملِينَ`, PDF 94 `المجلَّاتِ`, `W01` `النابغات`).

---

## 2. PDF Pages Visually Rendered & Inspected (`pdftoppm -r 200 -png`)

All rendered to `/home/antigravity/.gemini/jetski/scratch/teamwork_tmp/explorer_m2_g1_object/`, inspected via `view_file`, then immediately deleted (`rm -f *.png`):

1. **`B01-ministry-arabic-language-grade-5-t1.pdf`**
   - **PDF 16 (confirmed printed `١٥`):** `المفعول به` intro, rule, worked example `قرأَ التِّلميذُ الكِتابَ بتمهُّلٍ.`, Activities 1–2.
   - **PDF 31 (confirmed printed `٣٠`):** `المفعول به (المُفْرَدُ وجمعُ التَّكسيرِ)`, rule (`وهو مَنْصوبٌ دائمًا`, `علامةُ نَصْبِهِ الفَتْحةُ`), examples (`الخَبرَ`, `المُشكِلةَ`, `حُلولًا`, `الأقلامَ`), Activities 1–2 (`المَتاحِفَ`).
2. **`R02-2026-10-arabic-dual-subject-object-answers.pdf` P1** (no printed page number) & **`R03-...worksheet.pdf` P1**
   - Verified red underlined printed answers: Q1.1 `حقيبتين`, Q1.2 `مفعول به`, Q1.3 `الياء`, Q1.4 `المسافران`, Q2.2 `كتابين`, Q2.3 `الإنسانُ`, Q2.4 `الولدان`, Q3.1 `الضيفَ`, Q3.2 `يطير العصفوران`.
3. **`R04-2026-10-arabic-object-before-subject-answers.pdf` P1** (no printed page number) & **`R05-...worksheet.pdf` P1**
   - Verified red underlined printed answers (`تقديم المفعول به على الفاعل`): Q1.1 `الشمسُ`, Q1.2 `المذيعات` = `فاعل`, Q1.3 `الغرفة` = `مفعول به`, Q1.4 `الدواءَ`, Q2.3 `القصة` = `فاعل مرفوع وعلامة رفعه الضمة؛ لأنه مفرد`, bottom `شرح الدرس معلم الفصل` → `الدرسَ` / `معلمُ`.
4. **`W01-arabic-feminine-plural-worksheet-2026-10-29.pdf` P1** (no printed page number; **NO paired answer PDF**)
   - Inspected all 4 questions; scored items verified strictly against `B01` PDF 62 (pr.61) grammar rule and marked `answerBasis: "grammar-rule"`: Q1.1 `النابغات` → `الكسرة` (reserve pool), Q1.3 `شاهد الزوار اللوحات في المعارض` → `اللوحات` (`مفعول به`, core `g1-t3-08`).
5. **`toddle/general/أسئلة مراجعة الصف الخامس الابتدائي التيرم الأول 2027 - Copy_688377.pdf`** (confirmed printed page numbers match PDF page numbers on all inspected pages; **NO model-answer PDF**):
   - **P13 (pr. `١٣`):** `مراجعة عامة على الوحدة الأولى` — `تروي الجدة قِصَصًا مُسلّية` (`قِصَصًا` in reserve pool).
   - **P15 (pr. `١٥`) & P16 (pr. `١٦`):** Grammar passage with `يتحدّث المثقّف لغات مختلفة` — **`لغات`** is the sole `جمع مؤنث سالم يُعرَب مفعولًا به منصوبًا بالكسرة` (whereas `الخبرات`/`المجتمعات`/`الحضارات` are subjects and `المخترعات` is نائب فاعل!). Core item `g1-t3-09`.
   - **P17 (pr. `١٧`), P18 (pr. `١٨`), P19 (pr. `١٩`):** `التقييم الأسبوعي السابع` — `كتب الطالبان رسالتَين` (`رسالتَين` dual object, core `g1-t3-10`).
   - **P20 (pr. `٢٠`):** `التقييم الأسبوعي الثامن` — poetry only (`أخي الإنسان`), no direct-object exercise.
   - **P22 (pr. `٢٢`):** `مراجعة عامة على الوحدة الثانية` — **printed worked example**: `كرّم المدير المعلّمينَ.` (`السبب: مفعول به منصوب وعلامة نصبه الياء؛ لأنّه جمع مذكّر سالم`, `printed-key`! Core `g1-t2-08`).
   - **P26 (pr. `٢٦`):** `التقييم الأسبوعي العاشر` — `وتتأمّل الزهورَ الجميلةَ` (implied subject `أنتَ`; noted below as excluded from core to keep tap targets unambiguous).
   - **P33 (pr. `٣٣`):** General Review Q6 — `فيرى الإنسان الفلاحين مستيقظين` (`الفلاحين`, reserve pool `g1-res-05`).

---

## 3. Reused `verifiedBy: "image"` Items from Existing Repo HTMLs

Inspected exact `const items=[...]` JS arrays (all cited in `items.json` with original PDF/printed pages):
- `grade-5/arabic/assessments/2026-11-29-grammar-poetry-sheet.html` (`شيت الصف الخامس_051596.pdf` P4–5):
  - `g1-t2-05` (`شرح المعلمان درسين`), `g1-t2-06` (`يصحب المرشدون السائحينَ`), `g1-t3-01` (`أحب المساكين`), `g1-t3-02` (`رأيت الميادين مزدحمة`).
- `grade-5/arabic/assessments/2026-11-29-school-revision-sheet.html` (`R07` P5, P10, P11):
  - `g1-t2-07` (`استقبل الناس العاملين بالشكر`, P11), `g1-t2-10` (`تحترم الشعوب المعلماتَ` TF, P5), `g1-t3-03` (`تحب أمي أصواتَ الطيور`, P10).
- `grade-5/arabic/assessments/2026-11-29-monthly-review.html` (`B01` PDF 62/63/77/94):
  - `g1-t2-01` (rule PDF 62 pr.61), `g1-t2-02` (rule PDF 77 pr.76), `g1-t2-03` (`يسقي الفلاحُ النباتاتِ`, PDF 62 pr.61), `g1-t2-04` (`تُنظِّفُ العاملاتُ الطاولاتِ`, PDF 63 pr.62), plus reserve items `g1-res-02` (PDF 77 pr.76), `g1-res-03` (PDF 94 pr.93), `g1-res-04` (PDF 77 pr.76).

---

## 4. Excluded / Flagged Items (and Why)

- **`R02` Q1.2 (`صنع المهندسون القضبان من الصلب`):** Printed key says `مفعول به` (correct), but `القضبان` is actually `جمع تكسير` (plural of `قضيب`), NOT dual — excluded from dual items to avoid confusing learners.
- **`W01` Q4 (`أكمل بجمع مؤنث سالم`) & `Copy_688377` P22 Q4.أ.2–3 (`لا تصاحب ...` / `شاهدتُ ...`):** Open-ended fill-in-the-blank — excluded (not single-correct).
- **`Copy_688377` P26 (`وتتأمّل الزهورَ`):** Implied subject `أنتَ` (`تتأمّل`) makes it slightly less beginner-friendly than explicit verb+subject+object sentences; omitted from core bank.
- **`Copy_688377` P33 (`تغرّد العصافير أصواتًا`):** Grammarians may classify `أصواتًا` after `تغرّد` as نائب عن المفعول المطلق rather than pure `مفعول به`; excluded in favor of unambiguous `تحب أمي أصواتَ الطيور` (`R07` P10) for the `ات` broken-plural trap.
- **`Copy_688377` P33 (`حصولًا`) & `B01` PDF 108–109:** `مفعول لأجله` (purpose object), distinct from `المفعول به` — excluded from direct-object scoring.
- **`Copy_688377` P33 (`أمرَينِ`):** Implied subject `هو` (`فيمارس أمرَينِ`); omitted in favor of `كتب الطالبان رسالتَين` (explicit subject `الطالبان`).
- **`Copy_688377` P26 dictation prompt (`اكتب ما يُملَى عليك`):** No passage provided — excluded.

---

## 5. Worker Notes & Verification

- **Privacy & citation rendering:** All `sourceLabel` strings are generic (zero school names/acronyms, zero `mls`/`Learn Care Belong`, zero `toddle` text, zero section codes, zero URLs/JWTs). Render `sourceLabel` + `pdf`/`printed` in `<small class="cite">` — do NOT expose the raw `source` path string in visible UI (`source` contains the read-only repo folder name `toddle/`).
- **Automated check passed on `items.json`:** valid JSON, 30 unique core IDs + 6 reserve IDs, all 22 core `tap-target` + 5 reserve `tap-target` sentences satisfy `' '.join(tokens) === sentenceAr` and `tokens[objectIndex] === objectWord`, all `objectType` / `sign` values present in `bonusTypeOptions` / `bonusSignOptions`, all `answer` indices in range, all `verifiedBy === "image"`, zero privacy regex hits.
