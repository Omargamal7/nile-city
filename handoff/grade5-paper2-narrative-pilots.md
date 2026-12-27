# Grade 5 A-Level English – Paper 2 narrative visual remediation

## School scope and source trace

- School PDF `Items to be revised Primary 5 AL Exams - Mid-year Exams 2026-2027- English_030666.pdf.md`, physical p1: Paper 2 narrative writing (fiction, vocabulary also addressed separately). No O-Level scope.
- Grade 5 Writing Booklet B04 (`B04-grade-5-writing-booklet-2026-2027-first-term.pdf.md`), physical p4 writing process; pp9–17 FAAVS; pp18–27 (printed pp15–24) narrative structure, plot, five stages, four paragraphs, 250–300 words, hooks/setting/mood/voice, model narrative. These remain the school's requirements; short original illustrative lines teach the skills without pretending to be the school model.

## Teaching changes

- e512: real plot path and four-paragraph organiser; a connected island-adventure example, change focus by tapping rising action through resolution.
- e513: six concrete opening techniques; read individual examples and compare mood/voice clues, rather than memorise lists of abstract labels.
- e514: one before/after edit per FAAVS tool; vivid descriptive language, strongest verb, purposeful sense detail and show-not-tell.
- e515: a concrete draft, content revision versus punctuation proofreading, then final school checklist.
- The reusable `english-document` plot/process/edit settings are data-driven; no hard-coded lesson sentences, choices or right answers in scene code. Neutral assessment hides the specific outcome. Native picture tap and scored fallback are both supported, including reduced motion. All original assessment prompts, choices, keys, later checks, source metadata and game links preserved; no voice generation, no existing audio asset changes.

## Verification

Exact compiled Grade 5 file contains the existing 2,205 recordings; the visual matrix used a mechanically validated copy with only the encoded audio object removed. All 20 lesson/viewport shards passed: 370 teaching states, 135 native picture taps, 40 wrong and 40 right responses, zero uncovered evidence, premature answers, clipping, overlap, horizontal scrolling or script errors. Minimum actual SVG text 17.4 CSS pixels across 360×640, 390×664, 800×1280, 1024×768, 1366×768. Existing `midterm/qa/english_pedagogy_test.py` adds the plot/process/edit assertions; use `PEDAGOGY_PACK=g5t1` and lesson IDs `e512 e513 e514 e515`.

Full actual unstripped 74,707,395-byte Grade 5 page: 16 complete native routes (4 lessons, 360×640 and 1024×768, right-first and wrong-first), all complete to game door. Wrong-first flows include the fresh check. Normal-motion 360×640 user touch also verified actual plot marker movement toward peak and revision strip movement before new sentence appears; static reduced-motion conveys the same outcome. `node --check`, `py_compile`, `git diff --check` all pass. Source/assessed metadata invariant checked programmatically against the parent.
