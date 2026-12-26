# What Claude decided about the checkers' findings

ChatGPT checks the lessons it did not write (`handoff/checks/`, branch `chatgpt/lesson-check`). Gemini checks the 12 texts (`handoff/checks-texts/`, branch `gemini/text-check`). Every finding is compared with its source before anything changes.

| Lesson | Finding | Decision | Why |
|---|---|---|---|
| pair | The school questions show only a part of the passage | No change | The part is copied as printed, and the page number stands beside it. The whole passage is on the exam page |
| pair | “You bought the two books” beside «اشتريتُ» (“I bought”) | No change | It tells the child what he does in the scene. The line under the Arabic says “I bought”. The owner approved the lines on 23 December |
| pair | Page 18, evaluation 7, Q2(B)(4): find a pair in the passage and parse it | No change | The lesson explains the parsing. Finding it alone is practice, and the revision page `ar18` has this task with its answer |
| ss03 | One season does not prove what is usual | No change | Page 22 of the book counts a season as climate. The doubt is already in the lesson's notes |
| ss03b | Nothing found | – | – |
| ar01 | “The action lands on it, so it gets the line on top” is true only for one thing and for a broken plural | Changed: “here it gets the line on top” | `ar02` and `ar04` teach the two other endings |
| ar01, ar04 | “Now the apples eat the child!” and “Now the players advise the coach!”: one ending alone does not turn the sentence round | Changed: the line now says only what that one ending does | Arabic sheet p. 22, evaluation model |
| ar02 | Not every word with ات, and not every other plural | Changed: “This plural ends in two special letters” | Sheet p. 16 names جمع مؤنث سالم |
| ar04 | «أشاد المسئولون بأسلوب الكاتبين» is about the writers, not the letters | Changed | Sheet p. 19 |
| ar04 | «محتواهما» is “their contents”, not “the two letters” | No change | The plain English says what they read. The strips do not depend on it |
| ar05 | Two lines on top belong to these examples | No change then; on 25 December the line was changed to “Its sign is fatha … In this word you see two lines” | The answer strip names the fatha, as the sheet asks. All three school words have the two lines |
| ar06 | “Near the square” is not «أمام» | Changed: the line no longer describes the place | Sheet pp. 26, 28 |
| ar07 | The marks on two words inside a sentence | No change | The doubt is already in the lesson's notes |
| ar09 | The length was missing in the question for another day | Changed: “About seventy words” | Sheet pp. 31, 32 |
| ar10 | «كانت زيارة جدتي يومًا لا يُنسى» speaks of the visit | Changed | Book p. 65 |
| ss01 | The Greenwich line missed the two poles in the picture | Changed | `ss01-location/art.js` |
| ss02 | “Wind only moves loose sand” is too broad | Changed | Key p. 5 Q5(10) asks only about the cracks |
| ss03c | The lean of the Earth was drawn and not said | Changed. The school answer stays as the key has it | The lesson's notes |
| ss03c | Exact dates | No change | They are the book's dates |
| ss03d | “Hot desert” could sound like the whole year | Changed: “very hot summers” | Key p. 3 Q3(A)(7) has snow in winter |
| ss04 | البوص is not in the sheet's word list | No change | A fault of the sheet, already in the notes |
| ss07 | The Great Pyramid as one of the Seven Wonders was not said | Added to the question about Khufu | Key p. 7 Q8(5) |
| all | Tasks “not explained yet” | No change now | Each lesson explains one idea. These are single facts, and the revision pages teach them. `notes.md` of each lesson names them |

## Second round (evening of 23 December)
ChatGPT opened the pages of the Ministry book for its first 20 reports and checked `ss08` to `ss11`. Gemini checked the 12 texts against the reviewed transcript of the sheet and 15 pages of the book. No school answer was wrong.

| Lesson | Finding | Decision | Why |
|---|---|---|---|
| tx11 | «ذَوْقَهُ الْمُخْتَلِفَ» and «جَمِيعَ الزُّهُورِ» have a fatha only because they follow «أَنَّ» in the book. Alone they need a damma | Changed, recorded again | Book p. 118, looked at again |
| tx11 | “I come!” is not natural English | Changed: “I’m coming!” | |
| tx04 | The page starts at the third line of the poem, so “the first two lines of the poem” is wrong | Changed: “the first two lines on this page” | Sheet p. 11, looked at again |
| tx03 | Page 26 was not given to the checker | Checked by Claude: the words are as in the book | Book p. 26 |
| ss09a | Mining is not only “deep” | Changed: “under the ground” | Book p. 70 |
| ss09b | “Smoke” does not fit natural gas | Changed: “make the air dirty” | Book pp. 71, 72 |
| ss10 | “We drink it” could mean straight from the river | Changed: “We need it for drinking” | Key p. 5 Q5(3) |
| ss11 | Selling the extra fish is an aim | Changed | Book p. 85 |
| ss11 | The new lane is not a second canal from sea to sea | Picture and line changed | Map in the book, p. 87 |
| ss01, ss02, ss03d | Repeated from the first round | Already changed | |
| ar05, ar09, ss08 | Known differences between the sheet, the key and the book | No change | The lessons follow the sheet |
| all | Places on the map: practice | No change now | The revision pages have the maps. **An idea for a later lesson: one map lesson for all the places on pages 1 and 2 of the Social Studies sheet** (built on 25 December: `ss12`) |

## Third round: the explanations in the games (23 December, 22:45 Cairo)
Gemini checked 234 questions of seven games (`handoff/built/facts.md`). No school answer was wrong. It could not read the Ministry's Arabic book, so it left 42 Arabic questions open. Claude opened those 13 book pages as pictures and compared all 42.

| Game | Finding | Decision | Why |
|---|---|---|---|
| Treasure Map | Nine hints gave the PDF page, not the page printed in the book | Changed. They now say “p. 69 of your book”, without the file name “B01” | Pages 15, 17, 18, 69 and 84, looked at |
| Era Draft | نخب was called Nekhen in English. That is another city | Changed: Nekheb | Book p. 49 |
| Era Draft, Rescue Egypt | Three source lines were one page off | Changed: pp. 42, 42 and 69 | The same pages |
| Penalty Shootout, Plural Crafting, Spot the Foul, Kit Room | 42 Arabic questions not checked | Checked by Claude: every sentence, rule and answer is as in the book. One source line was one page off (`g1-t2-04`, p. 61) | Arabic book pp. 15, 17, 30, 32, 61, 62, 63, 76, 78, 108, 109, 124, 149 |
| Penalty, Match Weather, Team Doctor | Hints named the file “B01”, which tells a child nothing | Changed: “your Arabic book, p. 61”, “p. 22 of your book” | |

## Fourth round: the merged list of five reviews (24 December)
Claude (two chats), ChatGPT, Gemini, Dot and Antigravity looked at the whole game. The owner joined their reports in one list: 48 points about the game (G1 to G48) and 25 about the teaching (T1 to T25). Every point was looked up in the code or played first. The commits of pull requests 8 to 10 hold the changes.

| Points | Decision | What |
|---|---|---|
| G1 to G4, G6 to G9, G11, G14 to G16, G19, G33, G36, G39, G41, G44 | Changed (pull request 8) | A mission no longer closes its game. Answers are shuffled. A damaged backup changes nothing. The notes have the backup. The voice comes back in the next lesson. Garden and pop-ups |
| T1 to T3, T5 to T24, G24, G25, G42 | Changed (pull request 9) | No answer on the screen before the question, real wrong choices, every tested name is taught first. 75 English lines and one Arabic line («اَلْكِتَابَ.», ar07) recorded |
| G12, G13, G17, G18, G21 to G23, G27, G29, G30, G32, G34, G37, G40, G43, most of G20 and G45 | Changed (pull request 10) | Everything fits on the phone. Arabic inside English keeps its direction. Joined letters stay joined |
| G5 | Changed (pull request 10) | The website opens with 11 MB, saves itself and works without internet. Test: `midterm/qa/webtest.py` |
| G26 | Changed (pull request 10) | GitHub runs `midterm/qa/before_publish.sh` before it publishes |
| G10, G35, T4, tx11 in T25 | Changed (pull request 12) | Arabic wording, after the owner's yes on 24 December, 04:19 Cairo |
| G31 | No change | The buttons under the map do the same job at 44 px and more |
| G28 | Changed (pull request 10) | The skeleton is a little bigger on the phone, so its tap areas grow with it |
| G38 | Not found any more | The Lessons file lists only the games that are in it |
| G46 | Not found any more | The star has its place in the animation. The garden's timer does nothing in a hidden tab. The picture in Match Weather works |
| G47 | Not real | The three clips are used by the weather lesson and its test passes |
| G48 | Not about the game | |
| Era Draft: the stamp disappears. Build-a-Baller bb-t3-02: the glow | No change | The stamp is meant to pass. The glow marks the backbone, which the question itself names |
| T25: «بطليموس», Octavius, «جبل الشايب», Benban, the plateaus, the canal, the president's name | No change | The sheet or its key has the lesson's spelling and names, and the additions are true. The key wins over the book |
| Doubts of one reviewer about a double message and about “Carry on” | Not real | Looked up in the code and tried |
