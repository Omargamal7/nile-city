# A-Level English exam direct practice — 30 December 2026
Base: main 8ea4ad6c92e2ab5e7d1b711e73484df0924becf6. Local-only patch, not published. The usual English lesson group links and Practice city remain unchanged. A Grade 5/6, Term 1 home card (local date 29–30 December inclusive) now opens one dedicated direct-practice menu without changing lesson state. On 31 December it disappears automatically. Exact date displayed; no stale “tomorrow” or personalization.

| Grade / paper | Existing lesson range | Actual game mode | Linked bank items |
|---|---|---|---|
| 5 / Paper 2 | E501–505 | Reading Detective | 19 |
| 5 / Paper 2 | E506–511 | Vocabulary Quest | 30 |
| 5 / Paper 2 | E512–515 | Story Studio (E512), Writer’s Workshop (E513–515) | 16 |
| 6 / Paper 1 | E601–604 | Reading Detective | 25 |
| 6 / Paper 1 | E605–612 | Grammar Repair Shop (E605–609, E611–612), Writer’s Workshop (E610) | 29 |
| 6 / Paper 1 | E613–615 | Essay Architect | 15 |

65 Grade 5 and 69 Grade 6 exact canonical question IDs (30 routes). The direct menu uses the lesson's existing game link rather than a copied question set; E604 has 9 existing items and the direct round includes all nine. Ordinary lesson rounds retain their established maximum of 8. Menu is only enabled if the pack, paper, existing game, and all 15 source links validate. No forced mode changes, no account or lesson save writes, no question or reward edits. The ordinary club frame/door rewards remain canonical, so replaying previously earned ID does not grant a duplicate first award. Return/complete both go to the exam menu, not a lesson. Shared club bar adds only a conditional label for exam-specific back button; ordinary label unchanged.

Files: midterm/pilot.js, midterm/pilot.css, midterm/games/club.js, midterm/qa/examshortcuttest.py, .github/workflows/pages.yml, this handoff and the JSON route index. The new native checks are also wired into the existing English5/English6 matrix suites (one grade each; no new job or shortened release gate).

Reproduce: after the normal web build, run `CHROMIUM=/path/to/chromium python3 -u midterm/qa/examshortcuttest.py`. It accepts EXAM_G5_HTML, EXAM_G6_HTML and EXAM_SOURCE_ROOT for alternate exact-build fixtures, and EXAM_PICS for screenshots. The offline browser clock is pinned to Dec 29 Cairo and checks Dec 28/30/31. Checks menu labels, native taps all 30 actual routes, exact IDs and papers, original lesson route, saved progress on reload, no state mutation merely by opening/returning, existing reward replay, and representative full game return (G5 Story Studio; G6 all nine E604 questions).
