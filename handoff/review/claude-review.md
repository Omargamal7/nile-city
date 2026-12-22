# Nile City review, animation first

**Status: second version, every claim checked again.** The first version was a safety save and had mistakes. They are listed in section 8. Nothing in the game has been changed.

Marks used here:
- ✔ checked again today, in the files, the running game or the printed pages
- ✎ corrected since the first version
- ? cannot be confirmed from here

Other files in this folder: `method-and-storyboards-draft.md` (my own method and storyboards before the reviewers), `test-scenes/test-scene-2.html` (the animated test), `decisions-log.md` (decisions with reasons).

---

## 1. The short version

- **The pilots are clear and well drawn, but nothing moves.** All 22 lesson screens have zero running animations. The picture swaps, or stays the same.
- **He can pass by tapping.** In the Arabic pilot the second option is right on every screen before the school questions. In the weather pilot the second option passes both later-day checks.
- **The picture often fails to answer him.** After a right answer it is off screen, unchanged, or in two places it says the opposite of the words.
- **He never has to write.** The sheet asks him to write.
- **Movement can teach here,** because both ideas are about one thing changing: who gets the thanks, and how long you look.

---

## 2. What was checked, and how

- ✔ The build check passes: 7 files verified, 39 pages, 543 activities, 1,442 recordings in `midterm/audio`. The full game is 84.8 MB, the two-lesson file 4.46 MB. The check left the project unchanged.
- ✔ Every pilot screen was opened at 390×664 and 820×1180, and every option was tapped, right and wrong. 390×664 is the page height Playwright lists for an iPhone 14, because the browser bars take the rest.
- ✔ All 543 exam tasks were opened at 390, 820 and 1280 wide: nothing runs off the side, no missing audio, no page errors, no network requests.
- ✔ All 1,725 recordings in the full game decode and contain sound (196 minutes in total).
- ✔ The printed pages were read from the PDFs themselves: Arabic p. 18, Social Studies pp. 6 and 7, and the Social Studies key pp. 6 and 7.
- ✔ All 15 games were opened and driven at phone size in the first pass. That was not a full playthrough.
- ✔ The project's own Python tests cannot run here because Python Playwright is missing. Their main checks were rewritten in Node. Not rewritten: keeping two profiles apart, progress after a reload, resuming after going home.
- ? **Not tested:** a real phone, Safari on iPhone or iPad, a person's ear on the Arabic, and the child.

---

## 3. The pilots

### What works
- ✔ Short Arabic sentences, fully vowelled, each with its own recording.
- ✔ Wrong answers get an explanation, not just a red mark.
- ✔ The first answer, a clue and "In English" are recorded separately.
- ✔ The later-day check uses new examples.
- ✔ After only opening model answers, the exam page no longer says "Page complete!" or gives a trophy. That old fault is fixed.

### Where he gets lost
- **Arabic 2, "Who ran onto the pitch?"** ✔ One screen introduces the word dual, the long "aan" sound, the job "doer" and three Listen buttons, in about 60 words. On a phone the Next button is below the screen (it ends 877 px down, and the screen shows 664 px).
- **Arabic 6, "Pick two things nearby. Say they arrived. Now tell someone you saw both."** ✔ He needs the Arabic for whatever is near him, plus its two endings, plus two verbs. The picture still shows footballers.
- **Arabic 7, "From your school sheet"** ✔ This is the first time he meets «فاعل مرفوع بالألف لأنه مثنّى», and he meets it as one of three answers. One wrong option, «اسم مجرور», rests on the preposition rule, which only the optional help mentions.
- **Weather 4, "Pick a month"** ✔ The heading asks for a month. The question asks which information to open. The month comes on the next screen.
- **In both pilots several things change at once.** ✔ In every Arabic pair the verb changes together with the job (ran / thanked, arrived / bought, wrote / arrived, fell / caught). In all four Arabic weather sentences, weather is rainy or stormy, and climate is dry or cold. He could learn "weather is rain, climate is dry". Later English questions do mix them.

### Where he gets bored
- ✔ Every screen has the same rhythm: still picture, read, press Listen, tap.
- ✔ The voice never starts by itself. There are up to 4 Listen buttons before he answers and up to 5 after.
- ✎ 22 to 60 words per screen before he answers.
- ✔ On a tablet the lesson is a 636 px column. ✎ Between 11% and 43% of the screen below it is empty.

### Where he passes by guessing
- ✔ Options never change place. "Always tap the second" records a right first try on Arabic steps 1, 4 and 5, on weather steps 5 and 7, and on three of the four later-day checks.
- ✔ Only Arabic 7, Arabic 8 and the kite chart offer three choices. Everything else offers two.
- ✎ A wrong option is crossed out, so with two options the second tap is always right. With three it can take three taps.
- ✔ Weather 8 uses the same two definitions as weather 7, so it is whatever is left over.
- ✔ The result of the extra screen in each pilot ("Direct the replay", "Book the festival") is not recorded.

### Where movement would teach
- A second player joins, and the word gets a new ending. (How many.)
- The thanks turns round, and the same word changes its ending. (Which job.)
- Two letters are written, then the same two arrive. (The school question.)
- The team stays dry or gets soaked. (What his choice did.)
- Today's pitch shrinks to one square among many years. (How long you look.) *(Now one day in one whole season, see D8 in `decisions-log.md`.)*
- Trophies fall, then someone catches them. (Which job, new example.)

### Where movement would only decorate
- Drifting clouds, bobbing characters, confetti and popping buttons. Fine on the home screen. Inside an explanation they pull his eyes away from the thing that changed.

---

## 4. Definite faults

1. ✔ **Weather 1.** He leaves the jackets at home. The text says "Your team is getting soaked". The picture shows a raincoat and no team. Both answers use the same picture.
2. ✔ **Weather later check 2 (new).** The question is about thirty years of **winters**. The picture that appears is summer calendars full of sun.
3. ✔ **Picture gone at the moment that matters.** After a right answer at 390×664, the visible part of the 130 px picture is 0 px on Arabic 5, 0 px on Arabic later check 1, 14 px on later check 2 and 16 px on weather 5.
4. ✔ **Picture unchanged.** On Arabic 4 and 5, both Arabic later checks, weather 4, the kite chart and weather later check 1, nothing in the picture changes whatever he answers. The trophies never fall and are never caught.
5. ✔ **The later-day check locks the explanation.** Once it is due, the tile opens the check, and "Start over" goes back to the check. He cannot reopen the explanation until he finishes.
6. ✔ **Scoring.** The extra screens are not recorded, and fixed positions make "first try" mean very little.
7. ✔ **No "suggested answer" label in the Arabic pilot.** ROADMAP.md asks for it because there is no Arabic key. Exam Mode has it in its notes.
8. ✔ **"Sheet 18 · task 14 / 15" and "Sheet 6 · task 11 / 12"** are places in the question bank. The printed page says: p. 18, group ب, question 2(أ), items ١ and ٢. And p. 6, question 7, items ٤ and ٥.
9. ✔ **After the weather lesson in Exam Mode, practice opens with King Menes.** It is the first item on the printed page, but it has nothing to do with what he was just taught.
10. ✔ **Match Weather map:** the labels أسوان and مدار السرطان overlap (25×6 px at phone width).

## 5. Doubts for a teacher or the owner

1. **How long is climate?** ✔ The pilot says many years. Match Weather says «فصلًا أو سنة» (a season or a year) for climate and a day, a week or a month for weather, and names the ministry book as its source. ✔ The school key only says «لفترة زمنية قصيرة» and «لفترة زمنية طويلة». ✔ **Settled on 22 December.** The owner sent page 22 of the Ministry book. Weather is a short time «قد تكون يومًا أو أسبوعًا أو شهرًا». Climate is a long time «قد تكون فصلًا أو سنة». Today's lesson says "many years" in eleven spoken lines, which is stricter than the book. The lines are listed in `decisions-log.md`.
2. **«إلى المديرين» on p. 18** ✔ has no vowels, so it can mean two principals or many. The bank says two. Do not draw exactly two. *Settled on 23 December: the owner reads it as two and the bank stays as it is (O19 in the log).*
3. **p. 7, question 8, item 1** ✔ asks for the difference between weather and climate "in length of time only". It is a third printed question on the same idea, and the pilot leaves it out. The printed key repeats both full definitions. The bank's answer is shorter.
4. **Short or long form?** ✔ **Settled by the sheet itself.** Arabic p. 22, question 4 (أ), item ١ prints a worked example: «مفعول به منصوب وعلامة نصبه الياء؛ لأنَّه جمع مذكَّر سالِم.» That is the long form, with the reason. So he learns «وعلامة نصبه الياء», as the bank already has for these two items. How many marks each part is worth is still not known.
5. **«أَعْرِبْ الرِّسَالَتَانِ»** ✔ is what the recording's text says. When the words are joined it should be أَعْرِبِ. Needs a teacher's ear.
6. **«عَاصِف»** ✔ is captioned "windy". The dictionary sense is stronger, closer to stormy.
7. **«المسئولون»** ✔ on the sheet, «المسؤولون» in the bank. Safer to copy the sheet.
8. **The question wording is adapted** ✔ The sheet says «ما المقصود بالمصطلحات التالية» and lists the words. The pilot asks «ما المقصود بالطقس؟». It should say that it is adapted.
9. ? Whether these "Term 1 revision" files are the intended papers.
10. ? Whether the lead character's first name in Film Studio belongs to someone in the family. *Dropped by the owner on 23 December (O24 in the log).*

### Added after the reviewers, each one checked on the page
11. **The bank reads «المديرين» as a pair** ✔ in `ar18.json` item 1 and `ar19.json` item 1: «المديرَيْنِ … لأنه مثنّى». The sheet prints the word with no vowels on pp. 17, 18 and 19, so it could also be a plural. A teacher must decide. *Settled on 23 December: the owner reads it as two and the bank stays as it is (O19 in the log).*
12. **The bank's answer for Social Studies p. 7, question 8, item 1 is not the key's answer** ✔ The key prints both full definitions. The bank has one short sentence. The question asks about length of time only, so the short sentence may be enough. The owner decides.
13. **Coloured endings on iPhones** ✔ WebKit says that before Safari 26.2 Arabic letters did not join when part of a word sat in its own element ([source](https://webkit.org/blog/17640/webkit-features-for-safari-26-2/)). Today's lessons colour whole words, so they are safe. The new lesson colours only the ending, so it needs special care and a test on the family's own phone.

## 6. The 15 games, facts only

- ✔ None of the 12 games that run in their own frame has recorded speech during play. Eight have beeps, switched off at the start. The file with Egypt Craft, Time Glitch, Kit Room and Word Mine has no sound at all.
- ✔ Movement mostly celebrates right and wrong: Penalty (ball, keeper, net, crowd), Spot the Foul (flag, referee, net), Era Draft (stamp, card, net), Team Doctor (scan line), Plural Crafting (snap, shake). Build-a-Baller pulses a zone, but the arm never bends. Kit Room and Word Mine only shake.
- ✔ Film Studio is the best model already in the game: "Change the motive" and "Replay" change the picture and the sentence together.
- ✎ **How much of the picture is visible when the last answer button is in view.** On a tall phone (390×844): Penalty and Spot the Foul 100%, Build-a-Baller 75%, Team Doctor 44%, Era Draft 31%, Plural Crafting and Match Weather 0%. On a real page height (390×664): Penalty 62%, Build-a-Baller 30%, Spot the Foul 22%, the other four 0%.
- ✔ Kit Room's first two cards are «كتب الطالبان رسالتين»: first **الطالبان**, then **رسالتين**. ✎ The second school word, **الرسالتان**, does not appear there.
- ✔ Penalty has 30 items. Three use a pair as the object, and one asks for its sign. Four put the object before the subject (three sentences and one gap to fill). ✎ None of those four has a pair in it. They train "look at the ending, not the place", with single words.
- ✔ Plural Crafting has 30 items. Two ask for a pair, one asks for its sign, and it opens with a plural. ✎ Both pairs are objects (ـين). The pair ending ـان is offered as a choice in ten questions and is never the right answer, so he could learn to avoid it.
- ✔ Match Weather has 34 items. Four are weather against climate. ✎ They come first in the file, but the game mixes the 11 questions of round 1 each time, so he may meet them late.
- ✔ Colours: Kit Room uses a red shirt for the doer and a white and blue shirt for the object. Word Mine uses ruby and sapphire. The pilots use neither.
- ✔ Giveaways: Build-a-Baller says "Target: Skull (head bone)" and offers "skull". Penalty shows a "Kasra Trap!" banner.

## 7. The animation approach, tested outside the game

- ✔ The browser's own animation tool can be paused and moved to an exact moment, so the voice can drive the picture. It works in the pilots and inside the framed games. Added size: 0 KB.
- ✎ Library sizes, plain and compressed: GSAP 71 / 27 KB, anime.js 128 / 44 KB, Motion 204 / 70 KB, lottie-web light 164 / 45 KB.
- ✔ The voice costs more than any library: the pilot recordings take 4.9 KB for each second, and a third more inside the file.
- ✔ Arabic letters stay joined when only the colour of an ending changes. An ending that moves away breaks the join unless a hidden joiner is added. Tested in Chromium only.
- ✔ First test scene: see `decisions-log.md`.

## 8. Mistakes in the first version, now corrected

- "27 to 68 words" is 22 to 60.
- "The second tap is always right" is true only with two options.
- "Bottom third to half of the tablet is empty" is 11% to 43%.
- "Up to four Listen buttons" is up to five after he answers.
- "The bank uses the long form" is true for these two items only.
- Library sizes were slightly high.
- Kit Room covers only the first of the two school words.
- Added: the winter question with the summer picture, the locked explanation, the missing "suggested" label, the third printed weather question and the real-height figures for the games.

## 9. Topics with no matching game

✔ The page numbers come from a key-word search of the bank, not item by item. Whether a game touches a topic in passing is checked again in the second round.

- **Arabic:** الاسم الموصول (pp. 13, 19, 27), الفاعل المستتر (13, 24 to 26), الحال (25), العطف (15, 20, 21), the official letter (7, 14, 31), the diary (18 to 20, 23, 31), لغة النصر (14 to 16, 22), poetry (most pages from 4 to 13, 20 to 22 and 28 to 31), and most of الاسم المجرور.
- **Social Studies:** fish farming (2, 7), nature reserves (5), papyrus (4), dry valleys (7), fresh and salt water (1 to 5, 7), water pollution (7), and the written "why" and "what is the result" answers.
