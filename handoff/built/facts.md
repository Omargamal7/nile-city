# Fact Check: Game Explanations vs. School Books

## Source Notes
- `midterm/Social-Studies.pdf`, `midterm/Social-Studies-Key.pdf`, and `midterm/Arabic.pdf` are scanned image PDFs with no embedded text layer. Social Studies was checked against their clean `.pdf.md` transcripts in `~/Begoodboy/grade-5/social-studies/` (`B01-ministry-social-studies-grade-5-term-1.pdf.md`, `toddle/model-answers/اجابة مراجعة الفصل الدراسى الأول الصف الخامس - Copy_698145.pdf.md`, `toddle/assessment-answers.pdf.md`).
- In `B01` (Social Studies Ministry book), **PDF page = printed page + 1** (e.g., printed p. 15 = PDF 16, printed p. 69 = PDF 70).
- Arabic Ministry book `B01` text layer is damaged across 153 of 154 pages and was **not** used. Arabic items were checked only against readable revision sheets and worksheets in `~/Begoodboy/grade-5/arabic/`; items relying solely on Arabic `B01` are noted as left open.

## Questions Checked Per Game
| Game | Subject | Questions Checked | Flagged Rows | Open (Unreadable Source) |
|---|---|---|---|---|
| `match-weather-report.html` | Social Studies | 34 | 0 | 0 |
| `egypt-treasure-map.html` | Social Studies | 36 | 9 | 0 |
| `era-draft-league.html` | Social Studies | 36 | 3 | 0 |
| `tryouts.html` (`egypt`) | Social Studies | 12 | 1 | 0 |
| `tryouts.html` (`glitch`) | Social Studies | 9 | 0 | 0 |
| `tryouts.html` (`kit`) | Arabic | 9 (6 cards, 3 ref) | 0 | 1 |
| `tryouts.html` (`mine`) | Arabic | 8 (2 levels) | 0 | 0 |
| `penalty-shootout.html` | Arabic | 30 | 0 | 14 (+3 B01 hint refs) |
| `plural-crafting.html` | Arabic | 30 | 0 | 7 |
| `spot-the-foul.html` | Arabic | 30 | 0 | 20 (1 confirmed in R06) |
| `midterm/coreGames.js` | Shared | 4 label mappings | 0 | 0 |
| **Total** | | **234 questions + 4 UI labels** | **13** | **42** |

---

## `match-weather-report.html` (Social Studies — 34 checked)
No issues found. All 34 answers, explanations, and source page citations match `B01` (printed pp. 22–29 / PDF 23–30), the printed revision key (`Social-Studies-Key` PDF 1, 3, 6, 7), and `toddle/assessment-answers.pdf.md` (PDF 12). (Weather = short time, climate = long time matches the book.)

---

## `egypt-treasure-map.html` (Social Studies — 36 checked)
All 36 answers and map facts match `Social-Studies-Key` (PDF 1–2, 7) and `B01`. Nine `hint` strings shown to the child cite **PDF page numbers** as `B01 p. N` instead of the **printed page numbers** (off by 1):

| game | question id | what the child reads | what is wrong or not in the books | the page and its words | verdict |
|---|---|---|---|---|---|
| `egypt-treasure-map` | `b01-shayeb` | `B01 p. 18 gives the full name: جبل شايب البنات (shortened to جبل الشايب in the revision model answer p. 7).` | Cites `B01 p. 18` (PDF page) instead of printed p. 17. (`جبل الشايب` on revision model answer PDF 7 is accurate.) | `B01` printed p. 17 (PDF 18): Eastern Desert mountains table lists `جبل شايب البنات` | **wrong** |
| `egypt-treasure-map` | `m2-5` | `Remember the iron ore triangle on B01 p. 70: الحديد comes from الواحات البحرية (Bahariya Oasis)!` | Cites `B01 p. 70` (PDF page) instead of printed p. 69. Both the mineral map and the Iron text are on printed p. 69. | `B01` printed p. 69 (PDF 70): `خريطة (١) توزيع بعض المعادن ومصادر الطاقة في مصر` and `ويُستخرج الحديد من الواحات البحرية بالصحراء الغربية.` | **wrong** |
| `egypt-treasure-map` | `m4-3` | `South-central Western Desert (purple circle on B01 p. 70): الفوسفات is mined at أبو طرطور!` | Cites `B01 p. 70` for the map icon (`purple circle`). The Phosphate text is on printed p. 70, but the map with the circle symbol is on printed p. 69 (PDF 70). | `B01` printed p. 69 (PDF 70): map key `● الفوسفات` on `خريطة (١)`. (Text on printed p. 70 / PDF 71.) | **wrong** |
| `egypt-treasure-map` | `m4-4` | `Black square in NORTH Sinai on B01 p. 70: الفحم (coal) is extracted at جبل المغارة!` | Cites `B01 p. 70` (PDF page) for the mineral/energy map instead of printed p. 69. (Coal text is on printed p. 72 / PDF 73.) | `B01` printed p. 69 (PDF 70): map key `■ فحم` at `جبل المغارة` on `خريطة (١)` | **wrong** |
| `egypt-treasure-map` | `m5-2` | `In Kafr El Sheikh on the coast near Rosetta mouth (fish icon on B01 p. 85): بركة غليون!` | Cites `B01 p. 85` (PDF page) instead of printed p. 84 for the national projects map. | `B01` printed p. 84 (PDF 85): national projects map showing `مشروع بركة غليون` | **wrong** |
| `egypt-treasure-map` | `m5-4` | `At the southern entrance of the Gulf of Suez (wind turbine icon on B01 p. 70 & 85): جبل الزيت!` | Cites `B01 p. 70 & 85` (PDF pages) instead of printed pp. 69 & 84. | `B01` printed p. 69 (PDF 70) and printed p. 84 (PDF 85): wind turbine icon at `جبل الزيت` | **wrong** |
| `egypt-treasure-map` | `b01-maaza` | `Eastern Desert plateaus: هضبة المعازة is NORTH, هضبة العبابدة is SOUTH (B01 p. 16 & p. 18).` | Cites `B01 p. 16 & p. 18` (PDF pages) instead of printed pp. 15 & 17. | `B01` printed p. 15 (PDF 16, map) and printed p. 17 (PDF 18, Eastern Desert table) | **wrong** |
| `egypt-treasure-map` | `b01-st-catherine` | `Southern Sinai has rugged mountains including جبل سانت كاترين and جبل موسى (B01 p. 19).` | Cites `B01 p. 19` (PDF page) instead of printed p. 18. | `B01` printed p. 18 (PDF 19): Sinai section listing `جبل سانت كاترين` and `جبل موسى` | **wrong** |
| `egypt-treasure-map` | `b01-sharq-uweinat` | `Look at the green farming project icon in far south Western Desert on B01 p. 85: شرق العوينات!` | Cites `B01 p. 85` (PDF page) instead of printed p. 84. | `B01` printed p. 84 (PDF 85): national projects map showing `مشروع شرق العوينات` | **wrong** |

---

## `era-draft-league.html` (Social Studies — 36 checked)

| game | question id | what the child reads | what is wrong or not in the books | the page and its words | verdict |
|---|---|---|---|---|---|
| `era-draft-league` | `era-t1-02` | Source line: `B01-ministry-social-studies-grade-5-term-1.pdf` (`pdf: 42, printed: 41`) | Wrong page number in source metadata. Printed p. 41 (PDF 42) covers only Natural Factors (`العوامل الطبيعية`). Human Factors (`العوامل البشرية`), including `الجيش المصري`, are on printed p. 42 (PDF 43). | `B01` printed p. 42 (PDF 43): `ثانيًا: العوامل البشرية` — `الجيش المصري` | **wrong** |
| `era-draft-league` | `era-t1-06` | Source line: `B01-ministry-social-studies-grade-5-term-1.pdf` (`pdf: 42, printed: 41`) | Wrong page number in source metadata. Human Factors (`كفاح وإبداع المصريين القدماء`) are on printed p. 42 (PDF 43), not printed p. 41 (PDF 42). | `B01` printed p. 42 (PDF 43): `ثانيًا: العوامل البشرية` — `كفاح وإبداع المصريين القدماء` | **wrong** |
| `era-draft-league` | `era-t2-07` | `North Kingdom = Buto (بوتو), red crown. South Kingdom = Nekhen (نخب), white crown, lotus!` | English transliteration mismatch: `نخب` is **Nekheb** (El-Kab), whereas **Nekhen** (`نخن`, Hierakonpolis) is a different ancient city across the Nile. The Arabic answer (`نخب`) is right. | `B01` printed p. 49 (PDF 50): `مملكة الجنوب (أقاليم الوجه القبلي) - العاصمة نخب.` | **wrong** |

---

## `tryouts.html` — `egypt` (Social Studies — 12 checked)
(4 map + 4 craft + 1 energy sort + 1 why + 2 recall = 12 scored items.)

| game | question id | what the child reads | what is wrong or not in the books | the page and its words | verdict |
|---|---|---|---|---|---|
| `tryouts (egypt)` | `iron` (`map-iron` / `craft-iron`) | Source line: `Social Studies book p.70` | Wrong page number in source metadata: Iron (`الحديد`) is on **printed p. 69** (PDF 70), not printed p. 70 (which has Gold, Phosphate, and Manganese). | `B01` printed p. 69 (PDF 70): `الحديد أساس الصناعة الحديثة... ويُستخرج الحديد من الواحات البحرية بالصحراء الغربية.` | **wrong** |

---

## `tryouts.html` — `glitch` (Social Studies — 9 checked)
(8 facts + 1 timeline = 9 scored items.)
No issues found. All 8 statements, fixes, explanations, dates (`3200 BC`, `332 BC`, `331 BC`, `31 BC`), and printed page citations (`p. 47`, `p. 49`, `p. 53`, `p. 54–55`, `p. 59–60`, `p. 61`, `p. 93`) match `B01`.

---

## `tryouts.html` — `kit` (Arabic — 9 checked: 6 cards + 3 referee checks)
Eight of nine items (`cards[0..4]` and `ref[0..2]`) were verified against `rev2027` (`أسئلة مراجعة الصف الخامس الابتدائي التيرم الأول 2027 - Copy_688377.pdf.md`, PDF 18–19), `W01` (`W01-arabic-feminine-plural-worksheet-2026-10-29.pdf.md`, PDF 1), `R02`/`R03` (Dual worksheet & answers, PDF 1), and `R08` (Purpose-object answers, PDF 1). No factual or translation issues found.

- **Left open (unreadable source):** `cards[5]` (`sc-5`, `kt-5`, `sg-5` — `نَزُورُ المَكْتَبَةَ حُبًّا فِي القِرَاءَةِ.`) cites `Arabic book, purpose-object lesson` (Arabic `B01`, damaged text layer) and does not appear in `R08`/`R09`/`R01`. Left open for `B01` source verification.

---

## `tryouts.html` — `mine` (Arabic — 8 checked: 2 levels, 8 jobs)
No issues found. Both paragraphs and all 8 jobs (answers, hints, trap feedback, and `إعراب` lines) match `rev2027` (`أسئلة مراجعة الصف الخامس الابتدائي التيرم الأول 2027 - Copy_688377.pdf.md`, PDF 18–19 for Level 1 "The letters" and PDF 33 for Level 2 "The countryside").

---

## `penalty-shootout.html` (Arabic — 30 checked)
All 16 items citing readable revision sheets/worksheets (`g1-t2-05`–`g1-t2-10`, `g1-t3-01`–`g1-t3-10`) were verified against `toddle/شيت الصف الخامس_051596.pdf.md` (PDF 1 & 4), `R07` (PDF 5, 8/10, 11), `rev2027` (PDF 15, 18, 22), `R02` (PDF 1), `R04` (PDF 1), and `W01` (PDF 1). All 16 answers, explanations, and cited pages match.

- **Left open (unreadable source — Arabic `B01` damaged text layer, 14 items):** `g1-t1-01` through `g1-t1-10` (cite `B01` PDF 16/pr. 15 and PDF 31/pr. 30) and `g1-t2-01` through `g1-t2-04` (cite `B01` PDF 62–63/pr. 61–62 and PDF 77/pr. 76). Left open without relying on the damaged `B01` text layer.
- **Unverified `B01` page references inside otherwise-verified hints (3 items):** `g1-t3-08` (`B01 p.61`), `g1-t3-09` (`B01 p.61`), and `g1-t3-10` (`B01 p.76`). Their questions and answers are verified in `W01` and `rev2027`, but the `B01` page numbers cited in their hints could not be checked.

---

## `plural-crafting.html` (Arabic — 30 checked)
All 23 items citing readable revision sheets (`g2-t1-01`, `g2-t1-02`, `g2-t1-05`, `g2-t1-09`, `g2-t2-01`–`g2-t2-12`, `g2-t3-01`–`g2-t3-07`) were verified against `rev2027` (PDF 7, 8, 10, 12, 14, 15, 17, 18, 21, 26, 28, 32), `R06` (PDF 2/4, 13/15, 18/20), and `R07` (PDF 5, 9, 10). All 23 answers, explanations, English translations, and page numbers match.

- **Left open (unreadable source — Arabic `B01` damaged text layer, 7 items):** `g2-t1-03`, `g2-t1-04` (cite `B01` PDF 62/pr. 61), `g2-t1-06`, `g2-t1-07`, `g2-t1-08`, `g2-t1-10`, and `g2-t3-08` (cite `B01` PDF 77/pr. 76). Left open without relying on the damaged `B01` text layer.

---

## `spot-the-foul.html` (Arabic — 30 checked)
All 10 items citing readable revision sheets (`g3-t1-08`–`g3-t1-10`, `g3-t2-09`–`g3-t2-10`, `g3-t3-01`–`g3-t3-04`, `g3-t3-07`) were verified against `R06` (PDF 9–10), `R07` (PDF 6), and `rev2027` (PDF 14, 16, 22, 33). All 10 answers, error counts (7 fouls on p. 14; 5 fouls on p. 22), rules, and page numbers match.

- **Left open (unreadable source — Arabic `B01` damaged text layer, 20 items):** `g3-t1-01`–`g3-t1-07` (cite `B01` PDF 18/pr. 17 and PDF 33/pr. 32), `g3-t2-01`–`g3-t2-08` (cite `B01` PDF 64/pr. 63, PDF 79/pr. 78, PDF 110/pr. 109, PDF 125/pr. 124), `g3-t3-05`, `g3-t3-06` (cite `B01` PDF 150/pr. 149), `g3-t3-08` (PDF 33/pr. 32), `g3-t3-09`, `g3-t3-10` (PDF 125/pr. 124). Note: `g3-t1-05` (`الإهْمال في العمل يؤدي إلى الفشل`) is independently confirmed on `R06` PDF 9–10 as its hint notes, though its `B01` p. 32 citation remains unverified.

---

## `midterm/coreGames.js` (Shared — 4 child-facing label mappings checked)
No issues found. The only child-facing instructional/feedback strings in `midterm/coreGames.js` are the wrap-up prompt (`That's a wrap!` / `Now the school question`) and the Film Studio question-word mappings (`ماذا؟` = `What?`, `أين؟` = `Where?`, `متى؟` = `When?`, `لماذا؟` = `Why? But a different story`), all of which are accurate.
