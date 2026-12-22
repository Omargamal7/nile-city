# Explorer Handoff — Game 3: Spot the Foul (`spot-the-foul.html` — `الهمزات وتصحيح الأخطاء`)

**Deliverables:**
- Item bank: `/home/antigravity/.agents/teamwork/explorer_m2_g3_hamza/items.json`
- Report: `/home/antigravity/.agents/teamwork/explorer_m2_g3_hamza/handoff.md`

**Status:** COMPLETE. Read-only source repo `/home/antigravity/Omargamal7/Begoodboy` untouched. All rendered temp PNGs deleted and temp directory confirmed empty.

---

## 1. Item Bank Summary

| Metric | Count |
|--------|-------|
| **Main scored items (`items`)** | **30** (10 per tier) |
| Tier 1 — Warm-Up (`همزة الوصل` vs `همزة القطع`) | 10 |
| Tier 2 — Core (`الهمزة المتطرفة`) | 10 |
| Tier 3 — Boss (Video Review / Error Spotting, Dictation, Mixed Challenges) | 10 |
| **By `type`** | `mcq`: 26 · `tf`: 4 |
| **By `subtype`** | `wasl-qat`: 11 · `mutatarrifa`: 13 · `spot-foul`: 4 · `dictation-mcq`: 2 |
| **By `answerBasis`** | `grammar-rule`: 13 · `reused-image-verified`: 12 · `printed-key`: 5 |
| **Bonus verified reserve (`bonusVerifiedItems`)** | **14** (5 Tier 1, 9 Tier 2) |
| **Rule cards (`rulesReference`)** | **3** (`وصل/قطع`, `متطرفة على السطر`, `متطرفة على الألف`) |
| **Structured error-spotting breakdowns (`errorSpottingSentences`)** | **3** (P14, P22, P33) |
| **Excluded / unscored documented (`excludedItems`)** | **4** groups |

Every scored item carries: `id`, `tier`, `type`, `subtype`, `prompt`, `promptEn`, `options`, `answer` (0-based index), `foulRule`, `hint`, `source`, `sourceLabel`, `pdf`, `printed`, `verifiedBy: "image"`, `answerBasis`, plus `reusedFrom` where reused verbatim from an existing `verifiedBy: "image"` repo HTML.

---

## 2. Sources Visually Verified (`pdftoppm -r 200` + `view_file`)

| Source File (under `grade-5/arabic/`) | Pages Visually Inspected | Printed Page Confirmed | Key Findings |
|---|---|---|---|
| `B01-ministry-arabic-language-grade-5-t1.pdf` | PDF 18, 33, 64, 110, 150 | pr. 17, 32, 63, 109, 149 | Confirmed `PDF = printed + 1` in Unit 1 (18→17, 33→32) as well as Units 2–3 (64→63, 110→109, 150→149). Extracted exact `همزة القطع وألف الوصل` rule + `واو` test (P18), 4 closed MCQs & 8 classification words (P33), `الهمزة المتطرفة` rule boxes (P64, P110), and the **Unit 1 dictation passage** (P150 — Units 2 & 3 on P150 contain listening texts only, no dictation passages). |
| `B02-booklet-term1-complete.pdf` | PDF 38, 39 | pr. 38, 39 | Verified `الهمزة المتطرفة على السطر` (P38) and `على الألف` (P39) rules, tanween al-fath notes (`سماءً` vs `جزءًا` vs `شيئًا`, `ملجأً`), and the other seats (kasra → `ئ` like `قارِئ`/`شاطِئ`, damma → `ؤ` like `لُؤلُؤ`/`تباطُؤ`). |
| `R06-2026-10-arabic-unit1-revision-grade-5.pdf` | PDF 9 (ws), PDF 10 (ans) | — | Verified all 9 underlined model answers on P10 (`النجوم`, `أنتم`, `النظام`, `وجهة`, `التقدم`, `إقبال`, `الإهمال`, `العلم`, `اللغة`). Used 3 core hamza items in Tier 1 + 3 in `bonusVerifiedItems`; excluded items 3 (`النظام/النزام`) & 4 (`وجهة/وجهه`) from hamza scoring as non-hamza spelling items. |
| `toddle/general/أسئلة مراجعة الصف الخامس الابتدائي التيرم الأول 2027 - Copy_688377.pdf` | PDF 2, 4, 5, 6, 14, 15, 16, 17, 22, 31, 33 | pr. 2, 4–6, 14–17, 22, 31, 33 | Found **3 distinct error-spotting sentences** (details below!), Week 2 Wasl nouns (`اسمك`, `اثنان`, `اثنتان`, `انكسرت`, `ابني وابنه`), and Week 6 `جزء` / `أجزاء` (`P15–17`). |

### Reused Already `verifiedBy: "image"` Repo HTML Items
- `grade-5/arabic/assessments/2026-11-29-monthly-review.html` (items 15–19: `B01` PDF 64 pr. 63 & PDF 79 pr. 78) → `g3-t2-01`..`g3-t2-05`.
- `grade-5/arabic/packs/unit3-lessons-2-3-review.html` (items 18–20, 50–55, 61: `B01` PDF 110 pr. 109, PDF 125 pr. 124, PDF 131 pr. 130) → `g3-t2-06`..`g3-t2-08`, `g3-t3-09`..`g3-t3-10`, plus 6 in `bonusVerifiedItems`.
- `grade-5/arabic/assessments/2026-11-29-school-revision-sheet.html` (items 15–16, 19–20: `R07` P6 pr. 6) → `g3-t2-09`..`g3-t2-10`, plus 2 in `bonusVerifiedItems`.

---

## 3. Critical Visual Catches (Why Image Verification Was Essential)

1. **`Copy_688377.pdf` P14 vs P22 error-spotting sentences are NOT identical!**
   - **P14 (pr. 14, 7 fouls):** `ذهب ألطبيب الى ألمستشفى لعلاج ألمرضى ووصف لهم الادوية ألمناسبة وفقًا لحالتهم ألصحية.` → `ذهب الطبيب إلى المستشفى لعلاج المرضى ووصف لهم الأدوية المناسبة وفقًا لحالتهم الصحية.` (No comma before `ووصف`, **`الادوية` lacks hamza**, ends with `وفقًا لحالتهم ألصحية.`)
   - **P22 (pr. 22, 5 fouls):** `ذهَب ألطبيب الى ألمستشفى لعلاج ألمرضى، ووصَف لهم الأدوية ألمناسبة.` → `ذهَب الطبيب إلى المستشفى لعلاج المرضى، ووصَف لهم الأدوية المناسبة.` (Has fatha on `ذهَب` & `ووصَف`, has comma `،`, **`الأدوية` is already correct**, ends at `ألمناسبة.`)
2. **Bonus Boss Sentence discovered on `Copy_688377.pdf` P33 (pr. 33, 9 fouls — hamza + punctuation!):**
   - Raw printed: `أستيقظ ابي صباحًا : وأشترى ألجريدة ألصباحية ! فوجد اخبارًا سارة ؟`
   - Corrected: `استيقظ أبي صباحًا، واشترى الجريدة الصباحية، فوجد أخبارًا سارة.`
   - Combines 6 وصل/قطع fouls (`أستيقظ`, `ابي`, `وأشترى`, `ألجريدة`, `ألصباحية`, `اخبارًا`) + 3 punctuation fouls (`:`, `!`, `؟`).
3. **Printed typo caught on `Copy_688377.pdf` P5 (pr. 5):**
   - Group B item 2 prints `هيّا افتح النافذة يا ا ن عمي.` (missing `ب` in `ابن`). **Excluded** from scored items.
4. **Group mapping verified across `Copy_688377.pdf` P14–17:**
   - The `همزة متطرفة` question at the top of P16 continues Group B's passage on P15 bottom (`وهي جزء من أجزاء مظاهر التواصل البشري`); P17 top continues Group C's passage on P16 bottom (same words `جزء`/`أجزاء`). Group A's passage on P14 bottom has no `همزة متطرفة على السطر` word.
5. **`B01` P150 (pr. 149) dictation text:**
   - Exact Unit 1 dictation passage: `أنا نهر النيل، أروي أرض مصر منذ آلاف السنين، فيضاني مصدر للسرور، لكنني اليوم حزين بسبب التلوث والمُخلَّفات التي يُلقِيها الناس في مياهي النقية.`
   - Units 2 and 3 on P150 have listening texts only — NO dictation passages.

---

## 4. Excluded / Unscored Items

1. All open `«اكتب ما يُملَى عليك»` prompts with no printed passage (`Copy_688377.pdf` PDF 2–12, 24–28).
2. `Copy_688377.pdf` P5 Group B item 2 (printed typo `يا ا ن عمي`).
3. `B01` P33 Activity 3 open fill-in prompts (multiple valid words possible).
4. `Copy_688377.pdf` P31 open extraction (`كلمة تبدأ بهمزة وصل`) and `R06` P10 non-hamza items 3 (`النظام`/`النزام`) & 4 (`وجهة`/`وجهه`).

---

## 5. Builder Notes for `spot-the-foul.html`

- **Shuffle MCQ options at runtime** (tracking the right option string/index) so players don't memorize positions; **keep True/False options fixed** as `["صح", "خطأ"]`.
- **RTL & harakat:** Wrap Arabic sentences with `class="ar" lang="ar" dir="rtl"` and `line-height: 1.9` so diacritics (`فتحة/كسرة/ضمة/سكون/شدة`) never clip.
- **Interactive Video Review bonus:** `errorSpottingSentences` gives exact token-by-token `wrong` → `right` pairs with `rule` explanations for P14, P22, and P33 — ideal for displaying a referee "replay card" highlighting each foul after answering `g3-t3-01`, `g3-t3-03`, and `g3-t3-04`!
- **Bilingual Coach Handbook:** `rulesReference` contains the 3 exact textbook rule cards (`وصل/قطع`, `متطرفة على السطر`, `متطرفة على الألف`) with English tips.
- **Privacy & Verification:** `items.json` passed automated JSON, schema, bounds, unique-ID, `verifiedBy: "image"`, and privacy/URL regex checks (zero school acronyms/names, zero section codes, zero watermark names, zero URLs, zero JWTs; `sourceLabel` uses generic textbook/sheet labels only).
- **Temp PNG cleanup confirmed:** `/home/antigravity/.gemini/jetski/scratch/teamwork_tmp/explorer_m2_g3_hamza/` is empty.
