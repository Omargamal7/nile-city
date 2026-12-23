# Gemini Report 2: Fact Check (`gemini/facts`)

## What is done
Checked all requested Social Studies and Arabic games plus child-facing lines in `midterm/coreGames.js` (leaving out the two science games) against the readable school books and revision keys, and recorded all findings in `handoff/built/facts.md`. No game files or `~/Begoodboy` files were modified.

### Counts
| Game | Subject | Checked | Flagged | Open (Unreadable `B01`) |
|---|---|---:|---:|---:|
| `match-weather-report.html` | Social Studies | 34 | 0 | 0 |
| `egypt-treasure-map.html` | Social Studies | 36 | 9 | 0 |
| `era-draft-league.html` | Social Studies | 36 | 3 | 0 |
| `tryouts.html` (`egypt`) | Social Studies | 12 | 1 | 0 |
| `tryouts.html` (`glitch`) | Social Studies | 9 | 0 | 0 |
| `tryouts.html` (`kit`) | Arabic | 9 | 0 | 1 |
| `tryouts.html` (`mine`) | Arabic | 8 | 0 | 0 |
| `penalty-shootout.html` | Arabic | 30 | 0 | 14 (+3 `B01` hint refs) |
| `plural-crafting.html` | Arabic | 30 | 0 | 7 |
| `spot-the-foul.html` | Arabic | 30 | 0 | 20 (1 confirmed in `R06`) |
| `midterm/coreGames.js` | Shared | 4 label mappings | 0 | 0 |
| **Total** | | **234 questions + 4 labels** | **13** | **42** |

### Summary of the 13 flagged items (all in Social Studies)
- **12 page-number off-by-one errors:**
  - `egypt-treasure-map.html` (9 items: `b01-shayeb`, `m2-5`, `m4-3`, `m4-4`, `m5-2`, `m5-4`, `b01-maaza`, `b01-st-catherine`, `b01-sharq-uweinat`): `hint` strings shown to the child cite `B01` **PDF** page numbers (`p. 16`, `18`, `19`, `70`, `85`) as printed page numbers instead of printed pp. `15`, `17`, `18`, `69`, `84`.
  - `era-draft-league.html` (2 items: `era-t1-02`, `era-t1-06`): source metadata cites `pdf: 42, printed: 41` (Natural Factors), whereas Human Factors (`الجيش المصري`, `كفاح وإبداع المصريين القدماء`) are on `pdf: 43, printed: 42`.
  - `tryouts.html` (`egypt`, 1 item: `iron`): source metadata cites `Social Studies book p.70`, whereas Iron (`الحديد`) is on printed p. `69` (PDF `70`).
- **1 English transliteration error:**
  - `era-draft-league.html` (`era-t2-07`): `hint` writes `Nekhen (نخب)` instead of `Nekheb (نخب)`. (`نخب` is Nekheb / El-Kab; Nekhen is `نخن` / Hierakonpolis.) The Arabic answer (`نخب`) is correct.

## What I doubt / caveats
1. **Base commit:** The brief listed `cli/project-thread-dj7p8n` commit `9238c13d50`, but at clone time `cli/project-thread-dj7p8n` HEAD was `e627309` ("Build-a-Baller joins; the handoff files say what is done"). Branch `gemini/facts` was created from `e627309`.
2. **Scanned PDFs in `midterm/`:** `midterm/Social-Studies.pdf`, `midterm/Social-Studies-Key.pdf`, and `midterm/Arabic.pdf` are image-only scans with 0-character text layers. Verification used their clean `.pdf.md` counterparts in `~/Begoodboy/grade-5/`. (Note: `Social-Studies-Key`'s `.pdf.md` uses Presentation Forms / occasional glyph substitutions like `الشاٌب` for `الشايب`, which were cross-checked against `B01`.)
3. **Arabic `B01` text layer:** Per the updated brief, the damaged Arabic Ministry book (`B01-ministry-arabic-language-grade-5-t1.pdf` / `.pdf.md`) was **not** used at all. None of the 42 `B01`-sourced Arabic items were verified from memory.

## What is left
- **42 Arabic items** (plus 3 `B01` page references inside otherwise-verified `penalty-shootout.html` hints) require visual inspection of printed pages from `B01-ministry-arabic-language-grade-5-t1.pdf` (specifically printed pp. 15, 17, 30, 32, 61, 62, 63, 76, 78, 109, 124, 149, and the purpose-object lesson for `tryouts.html` `kit` `cards[5]`).
- All 13 flagged Social Studies fixes belong to the game-owning tools (no game files were edited here).
