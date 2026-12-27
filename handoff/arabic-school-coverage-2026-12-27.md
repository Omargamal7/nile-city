# Grade 5 Arabic term-one practice coverage audit

Sources: original handoff `handoff/lessons-list.md` (Ministry contents read as images, Arabic PDF pp5–6); `midterm/packs/g5t1/Arabic.pdf`, 33 pages; existing `bank/ar2.json` through `ar33.json`; wording and answers already reconciled in each Arabic text draft and lesson notes against Ministry B01 and the unofficial handwritten M01 Zakroly comparison in Begoodboy. The Arabic revision sheet has no official printed answer key. In this change, school sheet pp13,21–28,30,32 were visually inspected; the remainder of the scope table follows original source-anchored audit and current implementation, not a newly certified full transcription of all 33 pages.

## Texts

| Ministry title (book page from original contents) | Explanation | School revision pages | Existing linked game |
|---|---|---|---|
| سر الحياة (7) | tx01 | 2,3,13 | 2 Newsroom evidence rounds |
| لم ألوث ماء النهر (9) | tx02 | 4–6 | 2 evidence rounds |
| بطل حل المشكلات (24) | tx03 | 7,8,13,32 | None |
| حكاية عطاء (39) | tx04 | 9–13 | 2 evidence rounds |
| جسر التواصل (53) | tx05 | 22,31 | 2 evidence rounds |
| لغة النصر (55) | tx06 | 14–16,22 | None |
| الرسالة عبر الزمن (70) | tx07 | 17–20 | 2 evidence rounds |
| أخي الإنسان (85) | tx08 | 20–22,33 | None |
| التنوع حياة (99) | tx09 | 23–25,30 | None |
| كيف يصبح العالم أجمل؟ (101) | tx10 | 23–25,30 | None |
| حائر أمام بائع الزهور (116) | tx11 | 26–28,32 | 2 evidence rounds |
| جمال التنوع (131) | tx12 | 28–31 | 2 evidence rounds |

School sheet calls the flower-shop text «محل الزهور»; Ministry contents call it «بائع الزهور». All 12 explanations are present, but their activities focus mainly on stories, thematic meaning and two school-question model strips, not a systematic synonym/antonym/singular/plural exercise. Five do not have a linked game, and existing games are predominantly comprehension. The existing final lesson menus had one revision-page shortcut each despite questions spreading across multiple pages. Add metadata listing those exact pages for the UI integration, without altering the old shortcut or lesson/audio bodies.

## Grammar, spelling, writing

| Skill | Book pages | School sheet pages | Existing explanation / game status |
|---|---|---|---|
| المفعول به المفرد وجمع التكسير | 15,30 | 13,23,26,28 | ar01, penalty shootout |
| المفعول به جمع المؤنث السالم | 61 | 15–17 | ar02, plural crafting |
| المفعول به المثنى وجمع المذكر السالم | 76 | 13,17–20,22,33 | pair.js (dual), ar04 (masculine), kit |
| المفعول لأجله | 107 | 23,26,33 | ar05, film |
| إعراب ظرفي الزمان والمكان | 122 | 26,28,29,31,33 | ar06, Word Mine |
| همزة القطع وألف الوصل | 17,32 | 4–6,14,22,31,33 | ar07, Spot the Foul |
| الهمزة المتطرفة على السطر | 63,78 | 16,17 | ar08, Spot the Foul |
| الهمزة المتطرفة على الألف | 109,124 | no direct question located | contrasted in ar08; not a dedicated sheet-scoped lesson |
| الرسالة الرسمية | 19,34,111 | 7,8,14,31,32 | ar09, Message Workshop; open writing remains open |
| اليوميات | 65,80,126 | 18–20,23,31 | ar10, Message Workshop; open writing remains open |

The original handoff also identifies contextual prior skills: converting nominal/verbal sentences, الفاعل، المبتدأ، حرف الجر والاسم المجرور، العطف، الاسم الموصول، الضمير، اسم الإشارة، الحال. They are represented in existing bank tasks, but do not have a standalone explanation each. Paper writing and teacher-read dictation cannot be made genuinely equivalent to a multiple-choice exercise: preserve the open models and the adult-supplied dictation distinction.

## Narrow repair

Baseline 441 school revision bank items across 32 pages; 128 have options. Thirty-seven unambiguous existing vocabulary items gain two practice distractors, giving 165 scored-format items without adding new school question stems, changing model answers, changing indexes, or inventing an answer key. Existing item explanations and audio remain intact. Distractors are our practice scaffolding, not printed school options. These targets are particularly important for the later units: pp21,22,23–28,30 as well as p13. Multiple defensible answers and full written expressions (e.g. p27 question 2, p32 opposite يهزم; p33 in-sentence responses) remain open, not coerced into a single answer. No game-engine/UI, audio, source PDF, or approved lesson wording changes.

The new `practicePages` field lists meaningful school revision pages for 12 text and nine grammar/writing lesson objects. It requires the parent UI integration to display each page; the old `page` property and all prior game links are preserved. The dual `pair.js` route is not edited by this content-only change.
