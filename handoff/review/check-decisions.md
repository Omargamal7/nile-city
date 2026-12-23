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
| ar05 | Two lines on top belong to these examples | No change | The answer strip names the fatha, as the sheet asks. All three school words have the two lines |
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

ChatGPT did not open the Ministry book for any of these. Claude had checked them against the book while building.
