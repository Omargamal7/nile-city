# Grade 6 Term 1 — Science & Maths
This pack sits alongside the existing Grade 5 pack. Canonical grade route: `https://nilecity.pages.dev/g6t1/`; Grade 5 remains at the root. Both use the Study Hub backend, with separate stable profile IDs, grade checks and account session keys. Offline guests still use the existing local player slots. The canonical site syncs progress and coarse learning/clubhouse events; the GitHub Pages fallback and downloaded HTML remain guest-only.
 
## Scope and source
- 24 Maths lessons (M601–M624), based on the Grade 6 assessment, binder, and revision materials already reviewed in Begoodboy.
- 22 Science lessons (G6SC01–22), based on the reviewed school and Ministry materials; the source labels in each lesson and question identify the evidence.
- Lessons/explanations, scene modules and framed game data remain separate. Each lesson links to its relevant game round, including a multiple-choice next-day recall.
- Science games: Air Chamber Detective, Body Relay Clinic, Gut Journey, Greenhouse Architect, Wild Nile, Mystery Beaker Bench.
- Maths games: Cargo Kingdom, Deep Blue Explorer, Machine Maker, Balance Factory, Nile Airlift, Stadium Stats Studio.

## Release-state distinctions
The initial Grade 6 version includes source-aligned visual practice and reusable scenes. More elaborate domain simulations, additional animation polish, and Grade 6 spoken recordings are follow-up enhancements, not claimed complete by this release. The current Grade 5 lessons, game data, and recordings are preserved. No exams or official answer keys are invented; the Grade 6 Learn pack is not an exhaustive official final examination.

## Verification
Build and automated browser acceptance run through `python3 build.py`, `python3 midterm/web_build.py`, and `python3 -u midterm/qa/g6test.py`. The Grade 6 test exercises every linked lesson round and delayed recall, every game wrong/right at five touch viewport sizes, and synthetic Grade 5/6 profile separation, Grade 6 saved pack and family event, and session reload. No production accounts are used by the test. Existing Grade 5 regression checks remain in the publication gate. Physical tablet performance must be confirmed separately.
