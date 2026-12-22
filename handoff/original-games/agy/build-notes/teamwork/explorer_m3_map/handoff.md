# Explorer 4 Handoff — Game 4: ⛏️ Egypt Treasure Map (`egypt-treasure-map.html`)

**Summary:** Rendered and visually inspected **13 PDF pages** at 200 DPI (`pdftoppm`) across the Term 1 Revision Sheet, Model Answer Sheet, and Ministry Textbook (`B01`). Built `/home/antigravity/.agents/teamwork/explorer_m3_map/verified-items.json` containing **36 visually verified, single-correct scored items** (all **30 numbered items** from Revision Maps 1–5 + **6 `B01` reinforcement items**, evenly split **12 / 12 / 12** across Tiers 1 / 2 / 3), plus complete `mapGeometry` aligned to `viewBox="0 0 650 560"` (`lon: 24.4..37.1`, `lat: 21.6..32.0`). All temporary PNGs were deleted immediately after inspection (0 `.png` files remain), and the read-only source repo is completely clean.

---

## 1. Visually Inspected PDF Pages (`verifiedBy: "image"`)

Every Arabic string, map pin, mineral symbol, climate boundary, and answer key was verified **directly on rendered 200 DPI PNG images** via `view_file` (zero reliance on `.pdf.md` OCR text):

| Source File (under `grade-5/social-studies/`) | PDF Page | Printed Page | Content Verified |
|---|---|---|---|
| `toddle/general/مراجعة الفصل الدراسى الأول الصف الخامس_202071.pdf` | 1 | — | Revision Maps 1–3 (18 numbered map items & prompts) |
| `toddle/general/مراجعة الفصل الدراسى الأول الصف الخامس_202071.pdf` | 2 | — | Revision Maps 4–5 (12 numbered map items & prompts) |
| `toddle/model-answers/اجابة مراجعة الفصل الدراسى الأول الصف الخامس - Copy_698145.pdf` | 1 | — | Model Answer Maps 1–3 (red answers + pin positions confirmed!) |
| `toddle/model-answers/اجابة مراجعة الفصل الدراسى الأول الصف الخامس - Copy_698145.pdf` | 2 | — | Model Answer Maps 4–5 (red answers + pin positions confirmed!) |
| `toddle/model-answers/اجابة مراجعة الفصل الدراسى الأول الصف الخامس - Copy_698145.pdf` | 7 | — | Q8-9 (`جبل الشايب`) and Q8-10 (`وادي العريش`) |
| `B01-ministry-social-studies-grade-5-term-1.pdf` | 16 | ١٥ | **Landforms map** (`خريطة (١) أقسام سطح مصر`) with lat/lon graticule (`28°ق`, `32°ق`, `36°ق`, `24°ش`, `28°ش`, `32°ش`) — used to calibrate Egypt polygons & landform pin coordinates! |
| `B01-ministry-social-studies-grade-5-term-1.pdf` | 17 | ١٦ | Nile Valley/Delta/Fayoum + Western Desert text (Gilf Kebir, Marmarica, Uweinat, Great Sand Sea, Qattara, oases) |
| `B01-ministry-social-studies-grade-5-term-1.pdf` | 18 | ١٧ | Eastern Desert text: **`هضبة المعازة`** (north), **`العبابدة`** (south), **`جبل شايب البنات`** (highest peak of Red Sea Mountains), **`وادي قنا`** |
| `B01-ministry-social-studies-grade-5-term-1.pdf` | 19 | ١٨ | Sinai text page (NO map on p. 19; photo of **`جبل سانت كاترين`** + mentions **`جبل موسى`**, **`هضبة التيه`**, **`وادي العريش`**, **`جبل الحلال`**) |
| `B01-ministry-social-studies-grade-5-term-1.pdf` | 28 | ٢٧ | Climate regions map (`خريطة (١) الإقليمان المناخيان الرئيسيان في مصر`): green northern strip **`إقليم البحر المتوسط (المعتدل)`** + tan main body **`الإقليم الصحراوي الحار`** + Tropic of Cancer |
| `B01-ministry-social-studies-grade-5-term-1.pdf` | 70 | ٦٩ | Minerals & energy map (`خريطة (١) توزيع بعض المعادن ومصادر الطاقة في مصر`): iron, gold, phosphate, coal, manganese, copper, Zohr/Abu El Gharadig gas, Benban/Kuraymat solar, Zafarana/Gebel El Zeit wind, High Dam hydro |
| `B01-ministry-social-studies-grade-5-term-1.pdf` | 78 | ٧٧ | Water resources map (`خريطة (٢) مصادر المياه في مصر`): Med/Red Seas, 5 northern salt lakes (`البردويل`, `المنزلة`, `البرلس`, `إدكو`, `مريوط`), Nile/branches, Lake Nasser, High Dam, oases |
| `B01-ministry-social-studies-grade-5-term-1.pdf` | 85 | ٨٤ | National projects map (`خريطة (١) نماذج من المشروعات القومية بمصر`): **`بركة غليون`**, **`الدلتا الجديدة`**, **`العين السخنة`**, **`الزعفرانة`**, **`جبل الزيت`**, **`بنبان`**, **`شرق العوينات`**, **`أبو سمبل`** |

Also read lines 590–650 of `grade-5/social-studies/packs/unit1-shared.js` for baseline Egypt polygon proportions, then refined coasts/gulfs/rivers/depressions against `B01` pp. 16, 28, 70, 78, 85.

---

## 2. Complete Table of All 30 Revision Map Items + 6 `B01` Reinforcements

### Revision Maps 1–5 (`السؤال الأول ( أ ) لاحظ خريطة مصر ثم أجب :`)

| ID | Tier | Map | # | Exact Printed Arabic Prompt | Game Prompt (Clean Standard Spelling) | Exact Model Answer (AR) | Pin `(lon, lat)` → `(svgX, svgY)` | Notes |
|---|---|---|---|---|---|---|---|---|
| `m1-1` | 1 | 1 | ١ | الرقم (١) يشير إلى الصحراء ... | الرقم (١) يشير إلى الصحراء ... | الغربية | `(27.2, 26.8)` → `(143.3, 280.0)` | West of Nile |
| `m1-2` | 1 | 1 | ٢ | الرقم (٢) يشير إلى شبه جزيرة ... | الرقم (٢) يشير إلى شبه جزيرة ... | سيناء | `(33.8, 29.5)` → `(481.1, 134.6)` | Between Suez & Aqaba gulfs |
| `m1-3` | 1 | 1 | ٣ | الرقم (٣) يشير إلى بحيرة عذبة هي بحيرة ... | الرقم (٣) يشير إلى بحيرة عذبة هي بحيرة ... | ناصر | `(32.55, 23.05)` → `(417.1, 481.9)` | Freshwater lake south of High Dam |
| `m1-4` | 1 | 1 | ٤ | الرقم (٤) يشير إلى البحر شمال مصر ... | الرقم (٤) يشير إلى البحر شمال مصر ... | البحر المتوسط | `(28.5, 31.62)` → `(209.8, 20.5)` | North sea |
| `m1-5` | 1 | 1 | ٥ | الرقم (٥) يشير إلى البحر شرق مصر ... | الرقم (٥) يشير إلى البحر شرق مصر ... | البحر الأحمر | `(35.5, 25.4)` → `(568.1, 355.4)` | East sea |
| `m1-6` | 1 | 1 | ٦ | الرقم (٦) يشير إلى الصحراء ... | الرقم (٦) يشير إلى الصحراء ... | الشرقية | `(32.5, 27.3)` → `(414.6, 253.1)` | Between Nile & Red Sea |
| `m2-1` | 2 | 2 | ١ | هضبة ... | هضبة ... | العبابدة | `(33.4, 23.8)` → `(460.6, 441.5)` | Southern Eastern Desert |
| `m2-2` | 2 | 2 | ٢ | منخفض ... | منخفض ... | القطارة | `(27.45, 29.65)` → `(156.1, 126.5)` | Arrow points directly to oval on map |
| `m2-3` | 3 | 2 | ٣ | أكبر محطة لتوليد الكهرباء من الشمس ... | أكبر محطة لتوليد الكهرباء من الشمس ... | بنبان | `(32.74, 24.45)` → `(426.9, 406.5)` | West of Nile north of Aswan |
| `m2-4` | 2 | 2 | ٤ | جبل ... | جبل ... | العوينات | `(25.2, 22.15)` → `(40.9, 530.4)` | Far SW corner |
| `m2-5` | 3 | 2 | ٥ | منطقة لأستخراج الحديد ... | منطقة لاستخراج الحديد ... | الواحات البحرية | `(28.86, 28.35)` → `(228.3, 196.5)` | Fixed hamza typo `لأستخراج`→`لاستخراج` |
| `m2-6` | 1 | 2 | ٦ | نهر ... | نهر ... | النيل | `(30.9, 27.9)` → `(332.7, 220.8)` | Nile Valley |
| `m3-1` | 1 | 3 | ١ | ممر ملاحى عالمى ... | ممر ملاحي عالمي ... | قناة السويس | `(32.35, 30.55)` → `(406.9, 78.1)` | Fixed dotless `ى`→`ي` |
| `m3-2` | 2 | 3 | ٢ | هضبة ... | هضبة ... | مارمريكا | `(26.8, 30.85)` → `(122.8, 61.9)` | Far NW corner |
| `m3-3` | 3 | 3 | ٣ | منطقة لأستخراج الذهب ... | منطقة لاستخراج الذهب ... | السكري | `(34.72, 24.94)` → `(528.2, 380.2)` | Full name in B01 p. 70: `منجم السكري`; fixed `لأستخراج` |
| `m3-4` | 2 | 3 | ٤ | بحيرة للمياه المالحة ... | بحيرة للمياه المالحة ... | البردويل | `(33.15, 31.14)` → `(447.8, 46.3)` | North Sinai coast |
| `m3-5` | 1 | 3 | ٥ | مدار ... | مدار ... | السرطان | `(27.5, 23.5)` → `(158.7, 457.7)` | On dashed `23.5°N` line |
| `m3-6` | 2 | 3 | ٦ | اقليم مناخى ... | إقليم مناخي ... | الصحراوي | `(27.7, 25.8)` → `(168.9, 333.8)` | `type: "mcq"`; fixed hamza/ya |
| `m4-1` | 1 | 4 | ١ | خليج ... | خليج ... | السويس | `(32.95, 28.9)` → `(437.6, 166.9)` | West side of Sinai |
| `m4-2` | 2 | 4 | ٢ | فرع ... | فرع ... | رشيد | `(30.65, 31.02)` → `(319.9, 52.8)` | Western branch of Nile Delta |
| `m4-3` | 3 | 4 | ٣ | منطقة لأستخراج الفوسفات ... | منطقة لاستخراج الفوسفات ... | أبو طرطور | `(30.08, 25.43)` → `(290.7, 353.8)` | Fixed `لأستخراج` |
| `m4-4` | 3 | 4 | ٤ | منطقة لأستخراج الفحم ... | منطقة لاستخراج الفحم ... | جبل المغارة | `(33.4, 30.7)` → `(460.6, 70.0)` | North Sinai; fixed `لأستخراج` |
| `m4-5` | 2 | 4 | ٥ | هضبة ... | هضبة ... | الجلف الكبير | `(26.2, 23.45)` → `(92.1, 460.4)` | SW Western Desert, north of Uweinat |
| `m4-6` | 2 | 4 | ٦ | من الكثبان الرملية ... | من الكثبان الرملية ... | بحر الرمال العظيم | `(25.65, 26.6)` → `(64.0, 290.8)` | Far west border with Libya |
| `m5-1` | 2 | 5 | ١ | واحة ... | واحة ... | سيوة | `(25.52, 29.2)` → `(57.3, 150.8)` | Far NW oasis near Libya |
| `m5-2` | 3 | 5 | ٢ | مشروع للإستزراع السمكى ... | مشروع للاستزراع السمكي ... | بركة غليون | `(30.52, 31.42)` → `(313.2, 31.2)` | Fixed `للإستزراع السمكى` |
| `m5-3` | 3 | 5 | ٣ | يستخرج من المنطقة رقم (٣) معدن ... | يستخرج من المنطقة رقم (٣) معدن ... | الحديد | `(28.86, 28.35)` → `(228.3, 196.5)` | `type: "mcq"` (mineral at Bahariya) |
| `m5-4` | 3 | 5 | ٤ | محطة لتوليد الكهرباء من الرياح ... | محطة لتوليد الكهرباء من الرياح ... | جبل الزيت | `(33.48, 27.95)` → `(464.7, 218.1)` | Red Sea/Gulf of Suez west coast |
| `m5-5` | 3 | 5 | ٥ | منجم لأستخراج معدن المنجنيز ... | منجم لاستخراج معدن المنجنيز ... | أم بجمة | `(33.36, 29.02)` → `(458.6, 160.5)` | West-central Sinai; fixed `لأستخراج` |
| `m5-6` | 1 | 5 | ٦ | محطة لتوليد الكهرباء من المساقط المائية ... | محطة لتوليد الكهرباء من المساقط المائية ... | السد العالي | `(32.88, 23.97)` → `(434.0, 432.4)` | At Aswan north of Lake Nasser |

### Bonus `B01` Visually Verified Reinforcement Items (`mapGroup: 6`)

| ID | Tier | Source (`B01`) | Answer (AR) | Pin `(lon, lat)` → `(svgX, svgY)` | Why Included |
|---|---|---|---|---|---|
| `b01-med-climate` | 1 | PDF p. 28 (printed 27) | إقليم البحر المتوسط (المعتدل) | `(29.0, 30.8)` → `(235.4, 64.6)` | Pairs with Map 3 #6 (`الصحراوي`) |
| `b01-damietta` | 2 | PDF p. 16 (printed 15) | فرع دمياط | `(31.55, 30.92)` → `(366.0, 58.2)` | Pairs with Map 4 #2 (`فرع رشيد`) |
| `b01-shayeb` | 2 | PDF p. 18 (printed 17) | شايب البنات | `(33.48, 27.0)` → `(464.7, 269.2)` | Resolves Q8-9 full official name |
| `b01-maaza` | 3 | PDF p. 18 (printed 17) | المعازة | `(32.15, 27.6)` → `(396.5, 236.9)` | Pairs with Map 2 #1 (`العبابدة`) |
| `b01-st-catherine` | 3 | PDF p. 19 (printed 18) | سانت كاترين | `(33.95, 28.54)` → `(488.8, 186.3)` | Iconic southern Sinai peak |
| `b01-sharq-uweinat` | 3 | PDF p. 85 (printed 84) | شرق العوينات | `(28.5, 22.65)` → `(209.8, 503.5)` | Major national agricultural project |

---

## 3. Q8-9 Resolution & Revision vs. Model-Answer Discrepancies

1. **Q8-9 (`جبل الشايب` vs. `جبل شايب البنات`)**:
   - Model Answer PDF **p. 7** writes: `٩ - أعلى قمة جبلية في الصحراء الشرقية .` → **`جبل الشايب .`** (shortened school-sheet form).
   - Ministry Textbook **`B01` p. 16** (printed ١٥) map label AND **p. 18** (printed ١٧) body text both give the full official name: **`جبل شايب البنات`**.
   - **Recommendation:** Teach and display **`جبل شايب البنات`** as the primary answer, and mention in the English hint that the revision model answer shortens it to `جبل الشايب`.
2. **OCR Corrections (vs. `.pdf.md` extraction flagged in `explorer_survey_2`)**:
   - `الرلم` → **`الرقم`** (Map 1 items 1–6)
   - `اللٌم` → **`إقليم`** (Map 3 item 6; printed without hamza on the sheet)
   - `المطارة` → **`القطارة`** (Model Answer Map 2 item 2)
3. **Printed Spelling Notes on the Revision Sheet (fixed in game prompts to protect Game 3 Arabic spelling rules!)**:
   - `لأستخراج` (printed with hamza on alif in Maps 2 #5, 3 #3, 4 #3, 4 #4, 5 #5) → **`لاستخراج`** (matches `B01` p. 70 `يُستخرج`, همزة وصل).
   - `للإستزراع` (Map 5 #2) → **`للاستزراع`** (همزة وصل).
   - Dotless final ya (`ى`) printed in `ملاحى عالمى`, `اقليم مناخى`, `السمكى` → dotted `ي` (`ملاحي عالمي`, `إقليم مناخي`, `السمكي`).
4. **Pin/Label Cross-Check**: Every single pin number `١`–`٦` on Revision Maps 1–5 matches the exact same graphic and coordinate position on Model Answer Maps 1–5 AND aligns with `B01` pp. 16, 28, 70, 78, 85 (zero misaligned pins or conflicting answers across the 30 map items!). Notable visual pairs to highlight clearly in SVG:
   - **Map 5 #4 (`جبل الزيت`, wind)** is on the **west coast of the Gulf of Suez entrance** (`33.48, 27.95`) vs **Map 5 #5 (`أم بجمة`, manganese)** in **west-central Sinai** (`33.36, 29.02`).
   - **Map 4 #4 (`جبل المغارة`, coal)** is in **northern Sinai** (`33.4, 30.7`) — easy to confuse with `أم بجمة` unless separated clearly!
   - **Map 2 #3 (`بنبان`, solar)** is **just NW of Aswan** (`32.74, 24.45`) vs **Map 5 #6 (`السد العالي`, hydro)** right **at Aswan** (`32.88, 23.97`).

---

## 4. Projection & Implementation Spec for Worker 4

- **SVG:** `<svg viewBox="0 0 650 560" style="direction: ltr;">` (force LTR on the SVG so coordinates and Arabic `<text>` labels never flip inside RTL documents!).
- **Equirectangular Projection:**
  - `lon`: `24.4` → `svgX = 0`, `37.1` → `svgX = 650` (`((lon - 24.4) / 12.7) * 650`)
  - `lat`: `32.0` → `svgY = 0`, `21.6` → `svgY = 560` (`((32.0 - lat) / 10.4) * 560`)
- **`mapGeometry` arrays included in `verified-items.json`:** `egyptMainland`, `sinai`, `easternDesert`, `delta`, `nileRiver`, `rosettaBranch`, `damiettaBranch`, `lakeNasser`, `lakeBardawil`, `suezCanal`, `gulfOfSuez`, `gulfOfAqaba`, `medSea`, `redSea`, `tropicOfCancer` (`lat: 23.5`), `medClimateStrip`, `qattaraOutline`, `cityMarkers`, `referenceLandmarks`.
- **Balanced Options:** `answer` indices in `verified-items.json` are uniformly distributed `{0: 9, 1: 9, 2: 9, 3: 9}`, and Worker 4 may also shuffle options dynamically on render.
- **Note on `mapGroup`:** Groups `1..5` are the exact 30 Revision Map items; Group `6` contains the 6 `B01` reinforcements. All 36 items have valid `options` (4 choices), `answer`, AND `pinTarget` so Worker 4 can support both tap-the-pin and MCQ gameplay!

---

## 5. Privacy Check & Cleanup Verification

- **Privacy Audit:** Automated regex check over `verified-items.json` confirmed **0 occurrences** of school branding (`mls`, `Learn Care Belong`, top-right Arabic school header from the revision PDF), section codes (`Primary 5A`–`H`), learner names, `CamScanner`, Toddle URLs, or JWT strings.
- **Temp PNG Cleanup:** Executed `rm -f /home/antigravity/.gemini/jetski/scratch/teamwork_tmp/explorer_m3_map/*.png` after every batch. `ls -la /home/antigravity/.gemini/jetski/scratch/teamwork_tmp/explorer_m3_map/` confirmed **0 `.png` files** remain.
- **Read-Only Repo:** `git -C /home/antigravity/Omargamal7/Begoodboy status --short --branch` → `## main...origin/main` (clean, untouched).
- **Files Written (strictly inside `/home/antigravity/.agents/teamwork/explorer_m3_map/`):**
  - `/home/antigravity/.agents/teamwork/explorer_m3_map/verified-items.json`
  - `/home/antigravity/.agents/teamwork/explorer_m3_map/handoff.md`
