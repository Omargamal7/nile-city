# Original User Request

## Initial Request — 2026-12-21T00:39:07Z
letts try all games keep it here for now

---
Context from the conversation (the team cannot see it), quoted/summarized faithfully:

GOAL: Build ALL 8 brainstormed interactive learning games for the user's Grade 5 son (age ~10). "keep it here for now" = the user answered our question "put games into the repo's grade-5 packs/ + lesson menu, OR standalone to try first?" with: keep them standalone/here for now. So: build them as standalone playable games in a NEW folder OUTSIDE the repo, e.g. /home/antigravity/kids-games/ (one self-contained offline .html per game plus a simple index.html menu). Do NOT add files to, commit to, or push the Begoodboy repo; treat the repo as READ-ONLY source material.

LEARNER PROFILE: Grade 5 at an Egyptian national language school, 2026–2027 Term 1. First language is English; Arabic-medium subjects (Arabic, Social Studies, Religion) are hard for him and he resists Social Studies and Arabic most — these are the main reason for the games. Interests: basketball, Minecraft, football (soccer). Age-appropriate for 9–11: real game feel (not babyish), 3 tiers (warm-up -> core -> boss), missed items come back as rematch/repair rounds, kid-friendly hint/explanation after every mistake, optional untimed/chill mode, 5–10 min rounds, streaks/badges, big tap targets, sound toggle (off by default ok). Arabic content shown exactly as in the book, with English hints/explanations (bilingual toggle), RTL handled correctly.

SOURCE REPO (read-only): /home/antigravity/Omargamal7/Begoodboy (GitHub Omargamal7/Begoodboy). Read its AGENTS.md first and follow its content rules even though games live outside the repo:
- Content strictly from the school/Ministry books and school revision sheets in the repo; every fact/scored item cites source path + page; never invent facts.
- Scored items are single-correct MCQ or True/False only (tap/choose/drag-to-one-correct-target is fine as long as it is single-correct); open/unresolved items unscored.
- Text extraction (*.pdf.md, docs/text/) is for LOCATING pages only; for Arabic text, maps, answer keys, render and inspect the original page (pdftoppm -f N -l N -r 200 -png into a scratch dir, delete PNGs after). Never read whole PDFs.
- Offline file:// safe: no CDNs, no fetch() of local JSON, inline or relative scripts.
- Privacy: no learner names or school identifiers in file names/labels.

KEY SOURCES FOUND:
- Arabic: grade-5/arabic/ (B01 ministry book, B02 booklet term1, M01/M02 answers, R02–R09 worksheets on dual subject/object, object before subject, المفعول لأجله, W01 feminine plural worksheet) and the newest end-of-term revision: grade-5/arabic/toddle/general/أسئلة مراجعة الصف الخامس الابتدائي التيرم الأول 2027 - Copy_688377.pdf (+ .pdf.md). Revision repeatedly tests: identify المفعول به and its type (مفرد/مثنى/جمع), جمع المؤنث السالم as object منصوب بالكسرة, convert sentences singular->plural (حوّل الجمل من المفرد إلى الجمع وغيّر ما يلزم), plurals of words (e.g. جمع المنظر، الرسالة، جهاز، الجنة، المنعم), همزة الوصل (حدد وضبط), الهمزة المتطرفة, spot-the-errors sentence like "ذهب ألطبيب الى ألمستشفى...", dictation. Existing packs for reference of style: grade-5/arabic/packs/*.html, grade-5/arabic/assessments/*.html.
- Social Studies (Arabic-medium): grade-5/social-studies/B01-ministry-social-studies-grade-5-term-1.pdf, A01 assessment book, lessons.json (verified page map). Units: U1 مصر موقع متميز وطبيعة متنوعة (موقع مصر الفلكي، مظاهر سطح مصر، مناخ مصر، النباتات الطبيعية والحيوانات البرية); U2 الحضارة المصرية القديمة (عوامل قيام الحضارة، عصور ما قبل التاريخ، العصور التاريخية، البطالمة والرومان); U3 كنوز مصر (الثروة المعدنية ومصادر الطاقة، موارد المياه، المشروعات القومية). End-of-term revision uploaded today: grade-5/social-studies/toddle/general/مراجعة الفصل الدراسى الأول الصف الخامس_202071.pdf and answers grade-5/social-studies/toddle/model-answers/اجابة مراجعة الفصل الدراسى الأول الصف الخامس - Copy_698145.pdf — mostly numbered Egypt-map questions (deserts, Sinai peninsula, freshwater/saltwater lakes, northern/eastern seas, plateaus, depressions, largest solar power station, mountains, iron/gold/phosphate/coal mining areas, river branches, gulfs, global shipping canal, tropic, climate regions). Existing hybrid packs for style: grade-5/social-studies/packs/.
- Science (English): grade-5/science/B01 ministry textbook, A02/A03 assessment books, lessons.json; topic "Bones and Muscles" (Structure of Bones, Whole Body Skeleton, Animal Bodies...).

THE 8 GAMES TO BUILD (all of them):
Arabic
1. ⚽ Penalty Shootout: المفعول به — sentence appears, kid shoots by tapping the object; bonus shot: choose its type (مفرد/مثنى/جمع) and its sign of نصب (فتحة/ياء/كسرة); the goalkeeper is the trap (جمع مؤنث سالم منصوب بالكسرة); English hint explains rule on miss.
2. ⛏️ Plural Crafting Table (Minecraft-style) — word block + ending block -> dual / sound masculine plural / sound feminine plural; broken plurals (منظر، رسالة، جهاز…) are rare "diamond ore"; boss: convert a whole sentence to plural where dependent words must update (redstone-circuit metaphor), implemented as single-correct choices.
3. 🏀 Spot the Foul (Hamza Free Throws) — referee whistles spelling fouls: همزة الوصل vs القطع, الهمزة المتطرفة, sentences like the revision's error-spotting item; single-correct taps.
Social Studies
4. ⛏️ Egypt Treasure Map — blocky map of Egypt; mine resources and place landforms at correct numbered locations from the book/revision map (mirrors "لاحظ خريطة مصر ثم أجب").
5. 🏀 Era Draft League (Unit 2) — tools/jobs/achievements as player cards drafted to the correct era team: prehistoric / historic / Ptolemaic-Roman.
6. ⚽ Match Weather Report — kid is the match-day climate presenter: choose the correct climate facts for Egypt's regions and seasons using the book's words (مناخ مصر).
Science
7. 🏀 Build-a-Baller — assemble/label the skeleton on a basketball player; which muscles work in a jump shot (only what the book states).
8. ⚽ Team Doctor — injured player: identify bone/joint and choose what keeps bones/muscles healthy, book facts only.

Also a simple kid-friendly index.html launcher with sports/Minecraft styling. Avoid using copyrighted Minecraft assets/logos — use an original blocky/pixel style. Verify each game works by opening it in a headless browser (the repo has playwright tooling; or use any available headless Chromium) — no console errors, all rounds completable, Arabic renders RTL correctly. Report back with the folder path, list of games, the sources/pages each uses, and any items left as unverified.
