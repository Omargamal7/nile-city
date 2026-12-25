# Your job: write the explanations for the 12 Arabic reading texts

> **Finished in December 2026. History: do not start from this brief.** The text below is the one the tool received; its branches and folder names are old. Current work: `CLAUDE.md`, “START HERE”.

This is for Nile City, a learning game for a Grade 5 revision in Egypt. You write **words only**. No code, no game changes. Claude checks your drafts against the revision sheet and builds the lessons from them. Two other tools work on other parts at the same time, so stay inside your own files.

## Hard limits
- **Your branch:** `chatgpt/arabic-texts`, started from `cli/project-thread-dj7p8n`, **not** from `main`:
  `git fetch origin && git checkout -b chatgpt/arabic-texts origin/cli/project-thread-dj7p8n`
- **Your files:** only `handoff/drafts/arabic-texts/01-….md` to `12-….md`. Change nothing else in the repository.
- **Never** push to `main` or to another branch, never merge, never force-push, never change repository settings.
- No branch or no access? Then give each draft back as its own Markdown file in the chat.
- Do not touch the grammar rules, the spelling lessons or Social Studies. Others do those.

## For whom
A learner of about ten who thinks in English and is weak in school Arabic. He should **understand** the text, be able to say its idea in English, and then write the sheet's short answers in Arabic. Football and building examples help him.

## Sources, in this order
1. The school's sheet: `midterm/Arabic.pdf` (33 pages, page 1 is the cover). Look at the pages as pictures. Text taken out of the PDF can be broken.
2. The Ministry book: public repository `Omargamal7/Begoodboy`, `grade-5/arabic/B01-ministry-arabic-language-grade-5-t1.pdf`, and the same name with `.md` for its text. The PDF page is the printed page plus 1. Check the text against the PDF page.
3. `midterm/bank/ar2.json` to `ar33.json`: the game's tasks with **suggested** answers. The Arabic sheet has **no official answer key**.
4. `M01…model-answers-zakroly.pdf` in the same folder as the book: the same questions with handwritten answers. Not official. Use it only to compare, and write down every difference.

## The rule about Arabic
**Never invent Arabic.** Every Arabic word, sentence or answer in your draft is copied from one of these sources, and you write the file and the page next to it. If you cannot find something, write “not found”. If two sources disagree, show both and do not choose. Do not add vowel marks that the source does not have.

## The 12 texts
“13 · 1–3” means `ar13.json`, tasks 1 to 3, on page 13 of the sheet.

| No. | Text | Book, printed page | Tasks about the meaning of the text |
|---|---|---|---|
| 01 | سر الحياة | 7 | 2 · 1–6, 9–13 / 3 · 1, 4–9 / 13 · 1–3 |
| 02 | لم ألوث ماء النهر | 9 | 4 · 1, 2, 4, 5 / 5 · 1, 2, 4, 5 / 6 · 2–5 |
| 03 | بطل حل المشكلات | 24 | 7 · 3, 11 / 8 · 8 / 13 · 8, 9 / 32 · 10–12 |
| 04 | حكاية عطاء (poem) | 39 | 9 · 4, 5, 8 / 10 · 4, 5, 11, 12 / 11 · 4–6, 9 / 12 · 4–6, 12–14 / 13 · 10–14 |
| 05 | جسر التواصل | 53 | 22 · 1–3 / 31 · 12–14 |
| 06 | لغة النصر | 55 | 14 · 7–9 / 15 · 10–12 / 16 · 11–13 / 22 · 8–10 |
| 07 | الرسالة عبر الزمن | 70 | 17 · 11–13 / 18 · 11–13 / 19 · 11–13 |
| 08 | أخي الإنسان (poem) | 85 | 20 · 11, 12 / 21 · 5, 6, 11, 12 / 22 · 11, 12 / 33 · 4–6 |
| 09 | التنوع حياة | 99 | 23 · 2–6 / 24 · 6–10 / 25 · 8–12 / 30 · 9–11 |
| 10 | كيف يصبح العالم أجمل؟ | 101 | 23 · 10, 11 / 24 · 14, 15 / 25 · 16, 17 / 30 · 20, 21 |
| 11 | حائر أمام بائع الزهور | 116 | 26 · 11–13 / 27 · 6, 7 / 28 · 4–6 / 32 · 14–16 |
| 12 | جمال التنوع (poem) | 131 | 28 · 14–16 / 29 · 6–8, 12 / 30 · 3–5 / 31 · 1–3 |

The task numbers come from your own lesson index. Claude checked that the index counts all 543 tasks exactly once, but only looked at some of them on the sheet. Correct a wrong one and say so. For text 11 the book says «بائع الزهور» and the sheet «محل الزهور». In a school question, use the sheet's word.

## What each draft contains, about one page
1. **The text in his words.** What happens or what the writer means, in 4 to 6 short English sentences. No sentence longer than 15 words.
2. **The one idea** that makes the questions easy, in one sentence, and **the usual misunderstanding**.
3. **Three screens.** Screen 1: a small situation and a question he guesses. Screen 2: one thing he does that shows why. Screen 3: a new situation where he uses the idea, with two or three choices, the right one, and a one-sentence reason for each wrong one. Say what the picture shows. Everything can be drawn simply and works without reading long text.
4. **One fresh task** with a new example, for when he taps wrong.
5. **The spoken English lines** for those screens, one per line, two short sentences at most.
6. **5 to 8 key Arabic words** from the text, each with its meaning and its page.
7. **The school questions:** the two most important ones from the sheet, copied exactly, each with the answer cut into one to three strips: Arabic, then plain English. Say whether the answer comes from the bank or from the text itself.
8. **One question for another day,** from the sheet, without choices.
9. **Sources and doubts.** A list of what you could not confirm.

Pure explanation: no points, no new game, no coins or characters.

## How to work
Do text 01 first and hand it back. Then go on with 02 to 12 without waiting. One commit per text, message `Draft 01: سر الحياة`. Open one pull request from your branch into `cli/project-thread-dj7p8n`. In it, list for each text what is done, what you compared and what you doubt. Do not say that something is checked if you did not open the page.
