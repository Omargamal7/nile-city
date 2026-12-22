# Explorer 5 Handoff — Game 5: 🏀 Era Draft League (`era-draft-league.html`)

**Summary:** Visually inspected all **18 target PDF pages** via `pdftoppm` (`-r 200 -png`) and `view_file` (`B01` pp. 59–64, Revision pp. 2–7, Model Answers pp. 2–7), combined them with the prior image-verified Unit 2 base in `car-ride.json` (`B01` pp. 42–44, 48–50, 53–56), resolved **both critical anomalies** (Q2 MCQ visual marking style and Q4(ب)-1 `الحصير` vs `البوص`), deleted all temporary PNGs immediately after each batch (`0` `.png` files remain), and produced **36 verified single-correct player-card draft items** in `/home/antigravity/.agents/teamwork/explorer_m3_era/verified-items.json`.

---

## 1. Visual PDF Inspection Log (18 pages rendered @ 200 DPI, inspected via `view_file`, then deleted)

| Source PDF (under `grade-5/social-studies/`) | PDF Pages Inspected | Printed Pages | Notes |
|---|---|---|---|
| `B01-ministry-social-studies-grade-5-term-1.pdf` | 59, 60, 61, 62, 63, 64 | 58, 59, 60, 61, 62, 63 | Complete Unit 2 Lesson 4 (`مصر في عصري البطالمة والرومان`) + exercises. Confirmed **Diocletian (`دقلديانوس`) is NOT mentioned anywhere on pp. 59–64.** |
| `toddle/general/مراجعة الفصل الدراسى الأول الصف الخامس_202071.pdf` | 2, 3, 4, 5, 6, 7 | unnumbered | Maps 4–5 (p. 2, non-Unit-2) + Q2–Q8 covering Unit 2 items. Confirmed two printed typos in the original school sheet (see §§3–4). |
| `toddle/model-answers/اجابة مراجعة الفصل الدراسى الأول الصف الخامس - Copy_698145.pdf` | 2, 3, 4, 5, 6, 7 | unnumbered | Matches Revision page-for-page. Visual red-text + red-underline marking resolves every Q2 MCQ cleanly (see §2). |

---

## 2. CRITICAL ANOMALY #1 RESOLVED — Q2 MCQ Visual Markings (Model Answers pp. 2–3)

**How the Model Answer visually marks the correct MCQ option:** **Red font color + red underline** (no highlight box, no circle, no bolding).

### Full Visually Transcribed Q2(أ) Answers (All 12 items; Unit 2 items in bold)

**Page 2:**
1. *(Unit 1)* خط الطول الرئيسي يُسمى خط ... → **`جرينتش`**
2. *(Unit 1)* أكبر دوائر العرض الرئيسية هي دائرة ... → **`الاستواء`**
3. *(Unit 3)* المصدر الأساسي للمياه العذبة في مصر هو ... → **`نهر النيل`**
4. *(Unit 1)* تقع مصر في الركن الشمالي الشرقي من قارة ... → **`إفريقيا`**
5. ***(Unit 2 — Prehistoric / New Stone Age)*** `استقر المصري القديم في العصر الحجري الحديث على ضفاف نهر النيل وعرف .........` `(الصناعة – الزراعة – التعدين – التجارة)` → **`الزراعة`** *(reused as `era-t2-05`)*
6. *(Unit 3)* من مصادر الطاقة المتجددة النظيفة في مصر ... → **`الطاقة الشمسية`**

**Page 3:**
7. ***(Unit 2 — Historic / Old Kingdom)*** `بُنيت الأهرامات في عصر الدولة ...............` `(العتيقة - القديمة – الوسطى – الحديثة)` → **`القديمة`** *(reused as `era-t2-10`)*
8. ***(Unit 2 — Historic / Hyksos)*** `نجح الملك أحمس في تحرير مصر من ...................` `(الهكسوس – الروم – البطالمة – الفرس)` → **`الهكسوس`** *(reused as `era-t3-10`)*
9. ***(Unit 2 — Ptolemaic)*** `تولى حكم مصر بعد وفاة الإسكندر الأكبر .....` `(أكتافيوس – بطلميوس الأول – كليوباترا – دقلديانوس)` → **`بطلميوس الأول`** *(reused as `era-t3-07`. Note: `دقلديانوس` appears **only** here as a distractor option; no Diocletian facts are invented.)*
10. ***(Unit 2 — Unification / 1st Dynasty)*** `مؤسس الأسرة الأولى في مصر الملك ...........` `(تحتمس الثالث – أحمس – مينا – خوفو)` → **`مينا`** *(reused as `era-t2-09`)*
11. *(Unit 3)* تم اختيار قرية بنبان بأسوان لتوليد الطاقة من ... → **`الشمس`**
12. ***(Unit 2 — Human Factors)*** `من العوامل البشرية لقيام الحضارة المصرية القديمة ومهمتها رعاية مصالح المواطنين ..................` `(الجيش – الحكومة المركزية – المناخ المعتدل – كفاح المري القديم)` → **`الحكومة المركزية`** *(reused as `era-t1-10`; original printed sheet has typo `المري` → corrected to `المصري`)*

### Also Verified Visually — Unit 2 Q3 T/F Items (Model Answers p. 3)
*(Answers printed in red inside parentheses; wrong words in False statements underlined in black with correction in red.)*
- Q3-1: `سكن المصري القديم الكهوف في العصر الحجري القديم .` → **`صح`** (True)
- Q3-3: `نجح الملك مينا في توحيد مصر وبناء مدينة «من - نفر».` → **`صح`** (True)
- Q3-5: `تقع مدينة طيبة (الأقصر حالياً) في مملكة الجنوب قديماً.` → **`صح`** (True; `era-t2-12` intentionally flips to `مملكة الشمال` so answer = **`خطأ`**)
- Q3-9: `ساهم كفاح المصريين القدماء في قيام الحضارة المصرية القديمة .` → **`صح`** (True)
- Q3-10: `لُقب الملك رمسيس الثاني ببطل الحرب والسلام .` → **`صح`** (True; `era-t3-14`)
- Q3-12: `بدأت العصور التاريخية بمعرفة المصري القديم للكتابة .` → **`صح`** (True; `era-t2-11`)

---

## 3. CRITICAL ANOMALY #2 RESOLVED — Q4(ب)-1 (`الحصير` vs `البوص`, p. 4)

- **Revision PDF p. 4 literally prints:**
  - Word bank: `ب – ( إياح حتب – مجدو – مقدونيا – البحر الأحمر – الجدي – الحصير )`
  - Question 1: `١- يستخدم في صناعة الحصير نبات ....................`
- **Model Answer PDF p. 4 literally prints:**
  - Word bank: `ب – ( إياح حتب – مجدو – مقدونيا – البحر الأحمر – الجدي – الحصير )` *(identical typo!)*
  - Question 1 answer (in red): `١- يستخدم في صناعة الحصير نبات البوص`
- **Resolution:** This is a **genuine printed typo in the school's own word bank** (`الحصير` was mistakenly placed in the bank instead of `البوص`, repeating the word already inside the prompt!). The factually correct answer is **`البوص`** (reeds), matching `car-ride.json` (`B01` PDF p. 32 / printed p. 31). Because `البوص` / `الحصير` belongs to **Unit 1 Lesson 4 (`النباتات الطبيعية`)**, it is **excluded** from Game 5 (`Era Draft League`, Unit 2).

---

## 4. OCR Glyph Corruptions & Printed Sheet Typos Verified Visually

| Corrupted OCR / Printed Text | True Arabic Wording (Verified from Rendered PNG) | Where Observed |
|---|---|---|
| `الملن` | **`الملك`** | Rev/Ans p. 3 Q2-8/10, Q3-3/10; p. 4 Q4(أ)-2, Q4(ب)-3; p. 6 Q6-4; p. 7 Q8-5 |
| `المدٌمة` | **`القديمة`** | Rev/Ans p. 3 Q2-7/12, Q3-9; p. 4 Q5-2; p. 7 Q8-5 |
| `ممدونٌا` | **`مقدونيا`** | Rev/Ans p. 4 Q4(ب) bank & Q4(ب)-5 |
| `اللٌم` | **`إقليم`** | Rev/Ans p. 4 Q4(ب)-5 |
| `كفاح المري القديم` | **`كفاح المصري القديم`** *(printed typo on sheet itself!)* | Rev & Ans p. 3 Q2-12 |
| `عن طريق ونهر النيل` | **`عن طريق نهر النيل`** *(extra `و` printed on sheet)* | Rev & Ans p. 4 Q4(أ)-2 |
| `بسس حركات انكسارية` | **`بسبب حركات انكسارية`** *(printed typo on Model Answer p. 5 Q5-10; Unit 1)* | Ans p. 5 Q5-10 |
| `خلص المصريون` | **`خلّص المصريين`** *(grammatical case slip printed on sheet)* | Ans p. 6 Q6-10 |
| `بحر البمر` / `العٌن السخنة` | **`بحر البقر`** / **`العين السخنة`** *(Unit 3)* | Ans p. 3 Q3-11 |
| `الرلم` / `المطارة` / `الطمس` | **`الرقم`** / **`القطارة`** / **`الطقس`** *(non-Unit-2 OCR errors noted in survey)* | Rev/Ans pp. 1–7 |

---

## 5. Reused `car-ride.json` Base (`verifiedBy: "image"` from `B01`)

From `/home/antigravity/Omargamal7/Begoodboy/tools/source/revision/grade-5-social-studies-2026-12-03-car-ride.json`, the following **Unit 2** facts/items (`verifiedBy: "image"`) were reused directly into `verified-items.json`:
- **`B01` PDF 42 / printed 41:** Natural factors (`نهر النيل`, `المناخ المعتدل`, `الموقع الجغرافي` — gateway of Africa & Asia, `الحدود الطبيعية` — Mediterranean & Red Seas & vast deserts), human factors (`الجيش المصري`, `كفاح وإبداع المصريين القدماء`), Nile role in settling & farming. → `era-t1-01`..`03`, `05`..`08`
- **`B01` PDF 43 / printed 42:** Central government (`الحكومة المركزية`). → `era-t1-04`
- **`B01` PDF 44 / printed 43:** Hieroglyphic writing (`الكتابة الهيروغليفية`). → `era-t1-09`
- **`B01` PDF 48 / printed 47:** Old Stone Age caves/hunting & discovery of fire. → `era-t2-01`, `02`
- **`B01` PDF 49 / printed 48:** Age of Metals (iron & copper tools, prehistoric). → `era-t2-03`
- **`B01` PDF 50 / printed 49:** Village→City→Region, North (`بوتو`) vs South (`نخب`), First Unity 4242 BC (`أون هليوبوليس`), Narmer/Mena 3200 BC (`من نفر`). → `era-t2-06`..`09`
- **`B01` PDF 53 / printed 52:** Historic eras & Manetho's 30 dynasties. → `era-t2-04`, `era-t2-11`
- **`B01` PDF 54 / printed 53:** Old Kingdom pyramid builders. → `era-t2-10`, `era-t3-05`
- **`B01` PDF 55 / printed 54:** Senusret III / Sesostris canal, Hyksos / Ahmose / Ahhotep. → `era-t3-10`, `era-t3-11`
- **`B01` PDF 56 / printed 55:** Thutmose III / Megiddo, Ramesses II / Kadesh & peace treaty. → `era-t3-12`, `era-t3-14`

*(Unit 1 Lesson 4 cards on `B01` pp. 31–34 inside `car-ride.json` were intentionally excluded to stay strictly within Unit 2.)*

---

## 6. Dataset Summary (`verified-items.json`)

- **Path:** `/home/antigravity/.agents/teamwork/explorer_m3_era/verified-items.json`
- **Total items:** **36** (all `verifiedBy: "image"`, single-correct MCQ/TF only, zero spoilers!)
  - **`tier: 1` (Warm-Up): 10 items** — Natural vs Human factors (`عامل طبيعي` / `عامل بشري`) + quick Unit 2 fundamentals (Africa-Asia gateway, Nile farming, hieroglyphs, central government).
  - **`tier: 2` (Core): 12 items** — Prehistoric (`عصور ما قبل التاريخ`: caves, fire, metals, New Stone Age farming, city, South Kingdom `نخب`, 4242 BC `أون هليوبوليس`, Narmer/Mena 3200 BC) vs Historic (`العصور التاريخية`: Manetho 30 dynasties, writing transition, Old Kingdom pyramids, Thebes/South TF trap).
  - **`tier: 3` (Boss): 14 items** — Full 3-way/4-way era drafts (`منارة الإسكندرية`, `معبد رأس السوداء بالإسكندرية`, `معابد إدفو ودندرة وفيله`, `مكتبة الإسكندرية القديمة`, `الهرم الأكبر بالجيزة`, `القمح لتزويد روما`) + key Boss MCQs/TFs (`بطلميوس الأول`, `مقدونيا`, `أكتيوم ٣١ ق.م`, `أحمس وإياح حتب`, `سنوسرت الثالث / قناة سيزوستريس`, `تحتمس الثالث / مجدو`, `عمرو بن العاص ٦٤١ م`, `رمسيس الثاني / بطل الحرب والسلام`).
- **Category distribution:** `factor: 8`, `event: 8`, `place: 6`, `monument: 6`, `ruler: 4`, `writing: 3`, `tool: 1`.
- **Spoiler check:** Verified programmatically — `cardEraTag` is strictly post-answer metadata; no item title or prompt leaks its answer (e.g., used `البحران المتوسط والأحمر والصحاري الشاسعة` instead of `الحدود الطبيعية`, and `معبد رأس السوداء بالإسكندرية` instead of `المسرح الروماني`).

---

## 7. Excluded / Out-of-Scope / Uninvented Items

- **Diocletian (`دقلديانوس`):** Not present on `B01` pp. 59–64; only appears as a distractor in Rev/Ans p. 3 Q2-9. No facts invented or taught about him.
- **Unit 1 & Unit 3 questions on Rev/Ans pp. 2–7:** All map questions (pp. 1–2), Q2-1/2/3/4/6/11, Q3-2/4/6/7/8/11, Q4(أ)-1/3/4/5/6, Q4(ب)-1/2/6, Q5-3/6/7/9/10, Q6-1/3/5/6, Q7-1/2/4/5/6, Q8-1/2/3/4/7/9/10 belong to Units 1 or 3 and are excluded from Game 5.
- **Open-ended Unit 2 essay prompts** (`B01` pp. 59–64 `أقرأ وأجيب` / `بم تفسر` / `ما النتائج`, Rev Q5-1/2/4/5/8, Q6-2/4/7/8/9/10, Q7-3) are kept unscored/excluded unless captured as verified single-correct facts (e.g., Q6-9 Actium 31 BC → `era-t3-09`).

---

## 8. Privacy, Source Labels & Cleanup Verification

- **Visible citation guidance for builder:** `sourceDisplayLabels` in `verified-items.json` maps repo-relative paths to generic user-facing labels (`"Ministry Textbook (Term 1)"`, `"End-of-Term Revision Sheet"`, `"End-of-Term Revision Answer Key"`). **Do NOT render the folder substring `toddle` in visible HTML `<small class="cite">` badges!**
- **Privacy grep on `verified-items.json`:** 0 matches for `mls`, `Learn Care Belong`, `Primary 5A–H`, `Grade 5A–H`, `CamScanner`, `http://`, `https://`, `eyJ...`, learner names; 0 occurrences of `toddle` in any user-facing text field (`cardTitle`, `cardTitleEn`, `cardEraTag`, `prompt`, `promptEn`, `hint`, `options`).
- **Temp PNG cleanup:** Confirmed via `ls -la /home/antigravity/.gemini/jetski/scratch/teamwork_tmp/explorer_m3_era/` — **0 `.png` files remain** (only `.` and `..`).
- **Read-only repo check:** Confirmed via `git -C /home/antigravity/Omargamal7/Begoodboy status --short --branch` → `## main...origin/main` (clean).
