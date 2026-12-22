# Game 2 Verified Item Bank Handoff — Blocky Plural Workbench (`plural-crafting.html`)

**Core Summary:** Produced **30 visually verified, single-correct Arabic items** across 3 tiers in `/home/antigravity/.agents/teamwork/explorer_m2_g2_plural/items.json` for **Game 2: Blocky Plural Workbench (`المفرد والمثنى والجمع`)**. Every PDF page cited was rendered at 200 DPI via `pdftoppm` and inspected via `view_file` (`verifiedBy: "image"`), or reused verbatim from already image-verified HTML assessments inside `grade-5/arabic/assessments/`. All temporary PNGs were deleted immediately after inspection. Zero modifications were made to `/home/antigravity/Omargamal7/Begoodboy`.

---

## 1. Item Bank Statistics

| Dimension | Breakdown |
|-----------|-----------|
| **Total Scored Items** | **30** (all single-correct MCQ or T/F; `0` validation errors) |
| **By Tier** | Tier 1 (Warm-Up — Crafting Table): **10** · Tier 2 (Core — Diamond-Style Ore): **12** (**11** `oreBonus: true` broken plurals) · Tier 3 (Boss — Energy Circuit & Rule Checks): **8** |
| **By Subtype** | `craft-ending`: **10** · `diamond-ore`: **12** · `energy-circuit`: **6** · `rule-tf`: **2** |
| **By `answerBasis`** | `printed-key`: **3** · `reused-image-verified`: **7** · `grammar-rule`: **20** |
| **Supplementary Singulars** | **10** verified plural → singular (`مفرد`) pairs recorded under `supplementaryVerifiedSingulars` (optional extra deck) |
| **Original IP Terminology** | Uses **Blocky Plural Workbench**, **Energy Circuit**, and **Diamond-Style Ore** only |

### Source Distribution (Primary Citation per Item)
- `Copy_688377.pdf` (2027 Term 1 Weekly Assessments Revision — NO model-answer PDF, `answerBasis: "grammar-rule"`): **16 items** (Tier 1: `g2-t1-09`; Tier 2: `g2-t2-01..10`; Tier 3: `g2-t3-01..05`)
- `B01-ministry-arabic-language-grade-5-t1.pdf` (Ministry Textbook): **7 items** (PDF 62 pr.61 × 2 reused; PDF 77 pr.76 × 4 image-inspected crafting + 1 reused)
- `R07-2026-11-arabic-november-revision-grade-5.pdf` (November Revision Sheet — reused from `2026-11-29-school-revision-sheet.html`): **4 items** (P5 × 2, P9 × 1, P10 × 1)
- `R06-2026-10-arabic-unit1-revision-grade-5.pdf` (Unit 1 Revision Sheet with internal printed red answer keys): **3 items** (P2/ans P4, P13/ans P15, P18/ans P20)

---

## 2. Visual Verification Log (Pages Rendered & Inspected at 200 DPI)

| Source PDF | Pages Inspected | Key Visual Observations |
|------------|-----------------|-------------------------|
| `grade-5/arabic/toddle/general/أسئلة مراجعة الصف الخامس الابتدائي التيرم الأول 2027 - Copy_688377.pdf` | P4, P5, P6, P7, P8, P9, P10, P12, P14, P15, P16, P17, P18, P19, P21, P26, P27, P28, P32 | Printed footer page numbers match PDF pages **1:1** (`4→٤` … `32→٣٢`). **Important findings:** (1) P4–6 are **nominal → verbal** conversions (`حوّل الجُمَل التالية إلى جُمَل فعلية`), NOT singular → plural. (2) P7–8 contain the true `حوّل الجمل من المفرد إلى الجمع` prompts. (3) **P9 heading typo confirmed visually**: literally prints `التقييم الأسبوعي الثالث` again after P7–8 already used that title (before jumping to `الخامس` on P11). (4) Target vocabulary confirmed exact in context passages (`المناظر`, `الرسائل`, `أجهزة`, `الجنات`, `المُنعِمون`, `أشهر`, `الطرق`, `إخوان`, `الزهور`, `الطبائع`, `الوحوش`). |
| `grade-5/arabic/R06-2026-10-arabic-unit1-revision-grade-5.pdf` | P2, P4 (ans), P13, P15 (ans), P18, P20 (ans) | Printed red answer keys verified: `جمع "المخلف"` → `المخلفات` (P4); `جمع "القوة"` → `القوى` with exact 4 options `الأقوياء – القوى – القويات – القرى` (P15); `جمع الفلاحون محصولهم.` & `يخطط المهندسون المبانيَ.` & `حكم الرئيس الشعب بالعدل.` (P20). No printed footer page numbers (`printed: null`). |
| `grade-5/arabic/R07-2026-11-arabic-november-revision-grade-5.pdf` | P1, P8, P10 (ans) | P1 & P8 are worksheet counterparts of P3 & P9–10. P10 printed red key verifies `مفرد وسائل` → `وسيلة` (recorded in `supplementaryVerifiedSingulars`). |
| `grade-5/arabic/B01-ministry-arabic-language-grade-5-t1.pdf` | P31, P32, P62, P77 | **Unit 1 page offset confirmed:** PDF 31 → **pr.30** (`المفعول به: المفرد وجمع التكسير`), PDF 32 → **pr.31** (`PDF = printed + 1`). Also verified P62 → **pr.61** (sound feminine plural object kasra rules & examples) and P77 → **pr.76** (dual `ـَيْنِ` vs sound masculine plural `ـينَ` harakat & examples: `الرسالتَيْنِ`, `العامِلينَ`, `اللاعبينَ`, `زهرتَيْنِ`). |

### Reused `verifiedBy: "image"` HTML Assessments
- `grade-5/arabic/assessments/2026-11-29-school-revision-sheet.html`: items #13 (`تحترم الشعوب المعلماتَ` → خطأ, R07 P5), #14 (`الفتاة المهذبة` → `الفتيات المهذبات`, R07 P5), #24 (`جمع العالم` → `العوالم`, R07 P9), #27 (`تهذب المعلماتُ التلميذاتِ`, R07 P10).
- `grade-5/arabic/assessments/2026-11-29-monthly-review.html`: items #12 (`تُنظِّفُ العاملاتُ الطاولاتِ`, B01 PDF 62 pr.61), #13 (`احترمَ السائقُ إشاراتِ المرورِ`, B01 PDF 62 pr.61), #27 (sign of accusative for dual & sound masc. plural → `الياء`, B01 PDF 77 pr.76).

---

## 3. Multi-Plural & Ambiguity Safeguards (CRITICAL for Builder)

To guarantee every scored item is genuinely **single-correct**, competing valid Arabic plurals were explicitly **excluded from all distractors**:
- `الجنة` → answer `الجنات`; **excluded:** `جنان`
- `شهر` → answer `أشهر` (passage word); **excluded:** `شهور`
- `الطريق` → answer `الطرق` (passage word); **excluded:** `طرقات`
- `أخ` → answer `إخوان` (poem word); **excluded:** `إخوة`
- `الزهرة` → answer `الزهور` (passage word); **excluded:** `الأزهار`
- `الطبيعة` → answer `الطبائع`; **excluded:** `الطبيعات`
- `الرسالة` → answer `الرسائل` (passage word); **excluded:** `الرسالات`
- `البحر` (in `رأيتُ البحرَ.`) → answer `رأينا البحارَ.`; **excluded:** `البحور`, `الأبحر`
- `المُنعِم` → prompt specifies nominative (`مرفوعًا`) → `المُنعِمون`; **excluded:** `المُنعِمين`
- `العامل` / `اللاعب` (`B01` P77) → prompt specifies `جمع مذكر سالم` → `العامِلينَ` / `اللاعبينَ`; **excluded:** dual `العامِلَيْنِ` / `اللاعِبَيْنِ`
- `حضرَ التلميذُ إلى المدرسةِ.` → prompt notes `(مع بقاء «المدرسة» مفردة)` so `المدارس` cannot compete with `المدرسة`

*(Please keep these exact option sets intact when building `plural-crafting.html`!)*

---

## 4. Excluded Items

- **`Copy_688377.pdf` P4–6:** Nominal → verbal sentence conversions (`حوّل إلى جمل فعلية`), not singular → plural.
- **`Copy_688377.pdf` P7 المجموعة (أ) 2 (`يختار أحمد صاحبًا.`):** Proper noun `أحمد` cannot naturally be pluralized in a singular → plural drill.
- **`Copy_688377.pdf` P7–10, P12, P26–28:** Dictation prompts (`اكتب ما يُملَى عليك`) have no printed passages on those pages.

---

## 5. Verification, Privacy & Cleanup Status

- **JSON validation:** 30/30 items pass required schema keys, unique IDs, unique option strings, valid 0-based `answer` index, and `verifiedBy: "image"`.
- **Privacy & IP check:** Zero learner names, school names/acronyms, section codes, `CamScanner`, JWTs, or trademarked game-brand terms anywhere in user-facing labels/prompts/hints (`grade-5/arabic/toddle/general/` appears only inside the internal repo-relative `source` path field; builders should display `sourceLabel`, never raw `toddle` folder names!).
- **Temp PNG cleanup:** Confirmed empty (`ls -A /home/antigravity/.gemini/jetski/scratch/teamwork_tmp/explorer_m2_g2_plural/ | wc -l` → `0`).
