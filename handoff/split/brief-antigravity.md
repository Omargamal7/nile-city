# Your job: ten Social Studies lessons for Nile City

> **Finished in December 2026. History: do not start from this brief.** The text below is the one the tool received; its branches and folder names are old. Current work: `CLAUDE.md`, “START HERE”.

You work in the repository `Omargamal7/nile-city`. Two other tools work on other parts at the same time. Nothing gets mixed up as long as you stay in your own branch and your own folders.

## Hard limits
- **Your branch:** `antigravity/social-studies`. Start it from `cli/project-thread-dj7p8n`, **not** from `main`:
  `git fetch origin && git checkout -b antigravity/social-studies origin/cli/project-thread-dj7p8n`
- **Your files:** only new folders `midterm/lessons/ss01-…`, `ss02-…`, `ss04-…`, `ss05-…`, `ss06-…`, `ss07-…`, `ss08-…`, `ss09-…`, `ss10-…`, `ss11-…`. Change nothing else, not even a typo. If you need something in a shared file, write it in your pull request and work around it.
- **Never** push to `main` or to another branch, never merge any pull request, never force-push, never change repository settings. Leave your pull request 3 (`env-setup`) as it is and do not mix it with this work.
- Lesson 3 (مناخ مصر: weather, climate, seasons, regions, day and night) is not yours.
- One agent, one lesson at a time. Do not make recordings. Do not start new games, coins, characters or a shop.
- Do not send the sheets, the book or anything from this repository to another service.

## Read first, in this order
1. `midterm/lessons/README.md`: the method, the word rules, the calls and the check.
2. `midterm/lessons/ss03b-daynight/`: all files. This is the pattern to copy.
3. `midterm/lesson.js`, and `midterm/pairArt.js` for the drawing style.

## Sources
- The school's questions: `midterm/Social-Studies.pdf` (7 pages). The answers: `midterm/Social-Studies-Key.pdf`, same page numbers. Render the pages and look at them.
- The Ministry book: public repository `Omargamal7/Begoodboy`, `grade-5/social-studies/B01-ministry-social-studies-grade-5-term-1.pdf`, and the same name with `.md` for its text. The PDF page is the printed page plus 1. Clone it outside `nile-city` and never copy it in. Check the text against the PDF page before you use its words.
- `midterm/bank/ss1.json` to `ss7.json` hold the same tasks in the game. In the table, “1 · 13” is the 13th task of `ss1.json`. The wording there is sometimes adapted. For the exact words, the sheet and the key win.

## Your ten lessons
`order` decides the place on the home screen. Matching tasks to lessons is Claude's own reading, so check it against the book.

| Folder starts with | Lesson in the book | Book pages | order | Sheet tasks |
|---|---|---|---|---|
| ss01 | موقع مصر الفلكي | 8–13 | 201 | 1 · 17 / 2 · 13, 14, 16 / 4 · 6 / 6 · 13 |
| ss02 | مظاهر سطح مصر | 14–21 | 202 | 1 · 1, 2, 4–8, 10, 12, 14 / 2 · 1, 2, 5–7 / 5 · 8 / 7 · 9, 10 |
| ss04 | النباتات الطبيعية والحيوانات البرية | 30–35 | 206 | 3 · 14 / 4 · 3, 7 / 5 · 5 / 6 · 8 |
| ss05 | عوامل قيام الحضارة المصرية القديمة | 40–45 | 207 | 3 · 6, 15 / 4 · 13 / 5 · 2 |
| ss06 | حياة المصري القديم «عصور ما قبل التاريخ» | 46–51 | 208 | 2 · 17 / 3 · 7, 11, 18 / 5 · 10 / 6 · 4, 10 / 7 · 6, 8 |
| ss07 | حياة المصري القديم «العصور التاريخية» | 52–57 | 209 | 3 · 1, 2, 4, 9, 16 / 4 · 2, 9, 10, 14 / 5 · 3 / 6 · 1 / 7 · 5 |
| ss08 | مصر في عصري البطالمة والرومان | 58–63 | 210 | 3 · 3 / 4 · 11 / 5 · 6 / 6 · 5–7 |
| ss09 | الثروة المعدنية ومصادر الطاقة | 68–75 | 211 | 1 · 9, 11, 15 / 2 · 3, 4, 9–12, 18 / 3 · 5, 12 / 4 · 1, 5, 8 / 5 · 4, 7 / 6 · 9 / 7 · 4 |
| ss10 | موارد المياه | 76–82 | 212 | 1 · 3, 16 / 2 · 15 / 3 · 10, 17 / 4 · 4 / 5 · 1 / 7 · 2, 3 |
| ss11 | المشروعات القومية (رؤية مصر للمستقبل) | 83–90 | 213 | 1 · 13 / 2 · 8 / 7 · 7 |

Do not try to explain every task. Choose the **one idea that unlocks the most tasks**, usually a cause: why it happened, or why it is there. Teach that. List in `notes.md` which tasks the lesson covers and which it leaves to the revision pages. If a lesson really has two ideas, make two folders (`ss07a-…` with id `ss07a`, `ss07b-…`) and give the second one an `order` such as 209.5.

Known doubts, keep them open and do not solve them yourself:
- 4 · 7: the key says «البوص», but that word is not among the choices on the sheet.
- 6 · 1 and 7 · 6 print years for the unification. Use the numbers of the sheet and the book only.

## How to work
1. Write `notes.md` first: the idea, the usual mistake, the three screens, the sources, the doubts.
2. Build the lesson. Leave the recordings out. It runs in silence until Claude records it.
3. Run the build and `python3 midterm/qa/lessontest.py ss01 pictures`. Fix until it says “All checks passed”. Then **look at the pictures** and fix what is unclear, crowded or ugly.
4. `git checkout -- Nile-City-Two-Lessons.html MANIFEST.csv midterm/build`, then commit only your folder. Message: `Lesson ss01: location`. Push.
5. After the first lesson, open one pull request from your branch into `cli/project-thread-dj7p8n`. Then go on with the next lesson without waiting. Before each new lesson run `git fetch origin && git merge origin/cli/project-thread-dj7p8n` and read new comments on your pull request.

## What to hand back, for each lesson
In the pull request, one short block: the folder, the idea in one sentence, the sheet tasks it covers, the last line of the check, every Arabic word that has no vowel marks in its source, and your doubts. Say plainly what you did not check. Do not guess and do not call anything tested that you did not run.
