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
| `tryouts.html` (`kit`) | Arabic | (pending) | — | — |
| `tryouts.html` (`mine`) | Arabic | (pending) | — | — |
| `penalty-shootout.html` | Arabic | (pending) | — | — |
| `plural-crafting.html` | Arabic | (pending) | — | — |
| `spot-the-foul.html` | Arabic | (pending) | — | — |
| `midterm/coreGames.js` | Shared | (pending) | — | — |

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
