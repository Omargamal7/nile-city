# Essay Architect prototype — Grade 6 A-Level Paper 1
Status: isolated local prototype, no GitHub write or deployment. Base is root PR #214 (head 7ae0fe2 candidate), and existing G6 bank on main f60ea4e. Required merge order: root PR #214 first, then rebase/apply this patch to the verified exact main; do not merge without release checks and owner approval.

## What the player does
Choose a source-based writing card using the original exact school-derived question/options. Then tap its location in a numbered essay outline (introduction/pros/cons/closing) or the body sequence (topic/reason/elaboration/example/closing). Correct card visibly moves into the correct paragraph slot. If the first choice is wrong, that text becomes a clearly rejected comparison and the exact correct source card is explicitly carried for placement; a child never files an unsuitable answer into the target role. Wrong card and/or location gives specific comparison and the original question hint; scored once, with no coins on wrong. The end-of-round toolkit groups the filed cards by topic and paragraph role rather than pretending unrelated prompts make one complete essay. Existing classic fallback remains at the round start. Standalone Essay Architect entry shows only the eight reviewed source IDs, with the same grade-scoped game namespace, not a new bank. Linked rounds preserve all 15 questions; seven unsuitable facts/other questions remain ordinary practice.

## Scope and provenance
Source E613, E614, E615 lesson.json and exact G6 English Workshop bank (Writing Booklet first term pp 26–32, each item's exact sourceLabel and answerBasis, preserved in the machine-readable handoff). No question/option/hint/source/key/ID changed; eight items receive only visual.essayBuild metadata (board, target, topic, why). No generated school key, no new curriculum item, no invented essay.
- E613: e613-2, e613-extra5 — introduction and neutral thesis.
- E614: e614-2, e614-3, e614-4, e614-extra5, e614-extra6 — closing call, cons transition, elaboration order and reason/example relationship.
- E615: e615-extra4 — neutral closing call (sports).
- Paper 2 and Grade 5 unchanged; metadata only on G6 Paper1 bank, same english-workshop ID and bank scoring.

## Integration
- Patch `essay-architect.patch` against root PR #214 after it is green/merged.
- Files modified: midterm/games/english-workshop.html; midterm/packs/g6t1/games/english-workshop.json; midterm/qa/englishtest.py; midterm/qa/linkedworkshoptest.py.
- New files: midterm/qa/essayarchitecttest.py; handoff/essay-architect.md; handoff/essay-architect.json.
- Source data separated from engine in JSON.
- QA existing matrix checks now recognize essayMode and traverse all steps. New targeted test uses actual iframe, canonical options and events; no network/offline. Run:
  ```
  CHROMIUM=/path/to/chrome python3 -u midterm/qa/essayarchitecttest.py
  ```
  Optional exact old-bank equality guard: ESSAY_BASE_BANK=/path/to/unchanged/english-workshop.json. Optional ESSAY_PICS=/existing/folder. SIZE=0..4 for single standard viewport.
- Full CI and independent review still required; user device trial remains. This is a meaningful distinct mode, not a new standalone engine, and does not itself write a 200–250-word essay. Add the targeted test to release QA only if consistent with project speed/coverage rules.

## Verification completed locally
**PASS all five standard sizes** (360×640, 390×664, 800×1280, 1024×768, 1366×768) on the final prototype. At each size: 3 real linked routes / 15 exact questions, all 8 filing items, errors and corrections, strict touch-target visibility and stage/prompt layout, classic fallback, one canonical score event per answer, complete standalone round, actual 100-coin first award (slow correct), classic replay zero duplicate award and actual Grade 5 picker exclusion. Original source bank exact equality after stripping only new essayBuild metadata passed. Used Chrome for Testing 131.0.6778.33 in offline context with reduced motion. 360×640 placement and feedback screenshots reviewed. Full release CI and independent review not run.

Independent review corrected the wrong-first semantics: E614-2 example distractor is not a closing call; E613-extra5 biased thesis distractor is not a neutral thesis. The rejected text is visually separate, and placement always acts on the corrected source card. Detailed regression covers every supported ID wrong-first/corrected placement at all five viewports (42 explicit cases total, including both alternatives for E614-2 and E613-extra5 at 360×640), with canonical exact corrected-card text, rejected comparison, correct filing, false first-answer score and zero award. All five viewport suites PASS after the review correction, and both critical corrected-placement screenshots were visually checked.

## Independent re-review — PASS Dec 28
Reviewed exact corrected patch SHA-256 `6fb033a4aefdc4b179266dc83edec60ea0890c2b01939eee892654a412831cc0`. Independently checked all eight wrong-first corrected-card cases at 360×640 and 390×664, visible contrast/minimum text and native tap geometry, exactly one false/zero-coin outcome, corrected feedback, and all eight sourceLabel/answerBasis values. Previous independent 123 rendered states and functional isolation also passed. Integration adds one 360×640 targeted CI gate for standalone/mixed/replay regression; no existing gate removed. Candidate branch prepared atop PR #214, do not open against main until #214 merged and current base verified. Full release CI and owner's merge approval pending.
