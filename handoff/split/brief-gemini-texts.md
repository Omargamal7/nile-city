# Your job: check the twelve Arabic text lessons for mistakes

> **Finished in December 2026. History: do not start from this brief.** The text below is the one the tool received; its branches and folder names are old. Current work: `CLAUDE.md`, “START HERE”.

These are short lessons for a ten-year-old whose strongest language is English and who finds school Arabic hard. Each one explains one Arabic reading text or poem from a printed school revision sheet. ChatGPT drafted the words and Claude built the lessons, so you are the first fresh pair of eyes. You find mistakes and write them down. **You do not fix anything.** Do not propose new lessons, games or a new look.

## Hard limits
- Change no lesson. The only files you may write are `handoff/checks-texts/<lesson folder name>.md` and `handoff/checks-texts/00-summary.md`.
- **With access to the files:** work in the copy of the project that you were given, never in the owner's own `~/nile-city`. Make your own branch: `git fetch origin && git worktree add ../nile-gemini -b gemini/text-check origin/cli/project-thread-dj7p8n`, then work in `../nile-gemini`. Another tool is using the first copy, so do not switch its branch.
- **Without access, or if a push is refused:** give the same findings here in the chat, one lesson per message, in the form below. That is just as good.
- Never push to `main` or to another branch, never merge, never force-push, never change settings.
- The project is private. Do not put its text, its pictures or pages of the book on any website, and do not copy book pages into the repository.

## The lessons, in this order
The folders are in `midterm/lessons/`. Page numbers of the book are the printed ones; the PDF page is that number plus 1.

| Folder | Book page | Sheet pages |
|---|---|---|
| `tx01-secret-of-life` | 146 | 2, 3, 13 |
| `tx02-kept-the-river-clean` | 10 | see `notes.md` |
| `tx03-problem-solving-hero` | 25 | 8, 13 |
| `tx04-story-of-giving` (poem) | 40 | 13, others in `notes.md` |
| `tx05-bridge-of-communication` | 147 | 22, 31 |
| `tx06-language-of-victory` | 56 | 14, 15, 22 |
| `tx07-message-through-time` | 71, 72 | 17, 18 |
| `tx08-my-fellow-human` (poem) | 86 | 20, 33 |
| `tx09-diversity-is-life` | 148 | 23, 24, 25, 30 |
| `tx10-a-more-beautiful-world` | 102, 103 | 23, 24, 30 |
| `tx11-flower-shop` | 117, 118 | 26, 32 |
| `tx12-beauty-of-diversity` (poem) | 132 | 28 to 31 |

In each folder read:
- `lesson.js`: the words on the screen, the choices, the right answer, and the school questions with their strips. A child puts the strips in order to make the answer.
- `en.txt`: the spoken English. `ar.txt`: the spoken Arabic. Each line is `name|words`.
- `art.js`: only the words inside the pictures.
- `notes.md`: where each thing came from, and the doubts already known. Do not report a doubt that is already written there.

Never open `Nile-City-Club-Grade-5.html` or `Nile-City-Two-Lessons.html` as text. They are many megabytes of recordings.

## Sources, in this order
1. The sheet: `midterm/Arabic.pdf`. **Look at the pages as pictures.** Text taken out of this PDF is often broken. The sheet has no official answer key.
2. The Ministry book: the file that starts with `B01` in `grade-5/arabic/` of the public repository `Omargamal7/Begoodboy`. Look at the pages as pictures too.
3. `midterm/bank/ar<page>.json`: the game's suggested answers. Not official.

## What to check in each lesson
1. **Meaning.** Does the simple English say what the text really says? This matters most, above all in the three poems. Look for a wrong idea, an idea that the text does not hold, and a “usual mistake” that is not a mistake.
2. **School questions.** Is each question copied from the sheet, and is the page number right?
3. **Answers.** Is every strip true to the text? Do the strips in their order make one correct Arabic answer to that question?
4. **Choices.** Is the marked answer the only right one? Could a child defend a “wrong” one from the text?
5. **Arabic.** Spelling, grammar and vowel marks of every Arabic word in `lesson.js` and `ar.txt`. Compare with the book page where the words come from it.
6. **English.** Is any sentence too hard, too long or unclear for a ten-year-old? Name only the clear cases.

## How to write a finding
**Never invent Arabic, and never guess.** Every finding has its source: file and page. If you could not open a page, write “not checked”, and do not fill the gap from memory. If two sources disagree, show both and do not choose.

```
# tx01-secret-of-life
Checked: meaning yes · questions yes · answers yes · choices yes · Arabic yes · English yes
Pages opened: Arabic.pdf 2, 3, 13 · B01, printed 146

## Wrong
| Where (file and line or name) | It says | It should say | Source |

## Doubtful
| Where | It says | Why I doubt it | Source |
```

- **Wrong** means that a source proves it. Everything else is **Doubtful**.
- Nothing found? Write “Nothing found” under the heading. That is a good result. Matters of taste do not belong here.
- `00-summary.md`: one line per lesson with the number of wrong and doubtful.

## How to work
Do `tx01` first and show the result, so that we can see that you are reading the right files and pages: quote the first line of the text on printed page 146 and the question on sheet page 13 that the lesson uses. Then go on through all twelve without waiting. With file access: one lesson, one commit, message `Check tx01-secret-of-life`, and push after each one. Claude decides on each finding and makes the changes.
