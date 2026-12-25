# Your next job: check the finished lessons for mistakes

> **Finished in December 2026. History: do not start from this brief.** The text below is the one the tool received; its branches and folder names are old. Current work: `CLAUDE.md`, “START HERE”.

Your 12 Arabic drafts are in and checked, thank you. Claude is building them now. This job is different: you are the second pair of eyes for lessons that **you did not write**. You find mistakes and write them down. You do not fix anything.

This is a check of facts, Arabic and answers. It is not a new design review: do not propose new storyboards, games or a new look.

## Hard limits
- **Your branch:** `chatgpt/lesson-check`, a new one:
  `git fetch origin && git checkout -b chatgpt/lesson-check origin/cli/project-thread-dj7p8n`
- **Your files:** only `handoff/checks/<lesson folder name>.md` and `handoff/checks/00-summary.md`. Change nothing else in the repository.
- **Never** push to `main` or to another branch, never merge, never force-push, never change repository settings.
- Do not check `tx01` to `tx12`: they come from your own drafts. Do not check `ss08` to `ss11`: they are still being built.
- Keep the project private. Do not copy pages of the book into this repository.

## The lessons, in this order
The child can already open the first three, so a mistake there matters most.

1. **Open now:** the pair (`midterm/pair.js`), `ss03-weather`, `ss03b-daynight`
2. **Arabic rules:** `ar01-object`, `ar02-feminine-plural`, `ar04-masculine-plural`, `ar05-reason`, `ar06-when-where`
3. **Spelling and writing:** `ar07-quiet-alif`, `ar08-hamza-on-line`, `ar09-formal-letter`, `ar10-diary`
4. **Social Studies:** `ss01-location`, `ss02-surface`, `ss03c-seasons`, `ss03d-climate-regions`, `ss04-nature`, `ss05-civilization`, `ss06-prehistory`, `ss07-history`

Each one is a folder in `midterm/lessons/`. Read `lesson.js` (what is on the screen, the choices, the right answer, the school questions and their strips), `en.txt` (spoken English), `ar.txt` (spoken Arabic), `art.js` (words inside the pictures) and `notes.md` (what the lesson says about its own sources).

Two exceptions: the pair lesson has no folder, and `ss03-weather` has no `en.txt` or `ar.txt`. The spoken lines of both are in `handoff/review/final-voice-lines.json`. Name their files `pair.md` and `ss03-weather.md`.

Never open the built HTML files `Nile-City-Club-Grade-5.html` and `Nile-City-Two-Lessons.html` as text. They are many megabytes of recordings.

## Sources, in this order
1. The sheets: `midterm/Arabic.pdf` and `midterm/Social-Studies.pdf`. Look at the pages **as pictures**. Text taken out of the PDF can be broken.
2. The printed key: `midterm/Social-Studies-Key.pdf`. It wins over `midterm/bank/`. **The Arabic sheet has no official key.**
3. The Ministry books: public repository `Omargamal7/Begoodboy`, files that start with `B01` in `grade-5/arabic/` and `grade-5/social-studies/`. The PDF page is the printed page plus 1.
4. `midterm/bank/`: the game's tasks with suggested answers.
5. `M01…model-answers-zakroly.pdf` next to the Arabic book: handwritten, not official. Use it only to compare.

## What to check in each lesson
1. **School questions.** Is each question copied from the sheet exactly, and is the page number right?
2. **Answers.** Is every strip right, and do the strips together make a good answer? Social Studies: compare with the key. Arabic rules: compare the case, the ending and the reason with the rule page in the book.
3. **Choices.** Is the marked answer the only right one? Could a child defend a “wrong” choice?
4. **Facts.** Is every sentence in `en.txt` true, and does it agree with the book? Numbers, places, dates and names too.
5. **Arabic.** Spelling and grammar of every Arabic word. In the **Arabic** lessons also the vowel marks. In **Social Studies** leave the vowel marks alone: the owner said they matter little there.
6. **Meaning.** Does the plain English next to an Arabic phrase really say what the Arabic says?
7. **Missing.** Which tasks on the sheet about this topic would the child still not be able to answer after the lesson? Give page and task number. `notes.md` lists what the lesson says it covers; test that claim.

**One rule to know:** page 22 of the Social Studies book says that weather is a short time (a day, a week or a month) and climate is a long time (a season or a year). That is what the game must teach. Do not report it as wrong because other sources say “many years”.

## How to write a finding
**Never invent Arabic, and never guess.** Every finding has its source: file and page. If you could not open a page, write “not checked”. If sources disagree, show both and do not choose.

Each file `handoff/checks/<lesson>.md`:

```
# ar01-object
Checked: school questions yes · answers yes · choices yes · facts yes · Arabic yes · meaning yes · missing yes
Pages opened: Arabic.pdf 13, 23 · B01 Arabic, printed 15, 30

## Wrong
| Where (file and line or key) | It says | It should say | Source |

## Doubtful
| Where | It says | Why I doubt it | Source |

## Not explained yet
| Sheet page · task | What the child would still need |
```

- **Wrong** means that a source proves it. Everything else is **Doubtful**.
- Nothing found? Write “Nothing found” under the heading. That is a good result. Do not fill the table with matters of taste.
- `00-summary.md`: one line per lesson with the number of wrong, doubtful and missing, and at the top the wrong ones that the child could see today.

## How to work
One lesson, one commit, message `Check ar01-object`. Push after every lesson, so that Claude can start fixing. Do the first three, then go on without waiting. Open one pull request from your branch into `cli/project-thread-dj7p8n`. Claude decides on each finding and makes the changes. Nobody merges your pull request except the owner.
