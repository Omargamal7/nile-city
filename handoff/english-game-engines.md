# Nile City English Game Engines

## Deliverables

- `english-evidence.html`: Reading Detective. In evidence mode the passage's candidate lines appear inside the paper and selection pins the best line to the reading file; comprehension and vocabulary retain the passage and compare the chosen answer with the best fit. An optional exact `visual.evidence` quotation is highlighted only after the answer.
- `english-workshop.html`: Writer's Workshop. In cloze mode the chosen word enters the manuscript immediately and on a first mistake the corrected version appears below. Multiple gaps keep the full original sentence with paired choices, rather than inserting a pair into one gap. Sequence and argument modes connect the chosen line to its story or claim context; conceptual questions use neutral wording. The two games are new native code using existing `club.js`, `club.css`, `sound.js` and frame/lesson/bank contracts. They contain no curriculum questions or assets from third parties.

Standalone play opens an explicit Paper 1 / Paper 2 picker. The selected paper is kept independent and its existing tier buttons never mix another paper's items. The summary and Settings allow a new paper. A lesson's `club.part.items` bypasses the picker and follows the exact ordered IDs. Scoring is first full answer once, then calm feedback and Continue; no timer or losses. All options are real buttons, keyboard operable, 44px min at narrow phone and 48px otherwise. Reduced-motion removes the short reveal animation.

## Data contract

```json
{
  "subject": "en",
  "topic": "A-Level reading",
  "title": "Reading Detective",
  "items": [{
    "id": "g6t1-en-p1-example",
    "paper": 1,
    "tier": 1,
    "prompt": "Which source line supports this idea?",
    "options": ["Line A.", "Line B.", "Line C."],
    "answer": 1,
    "hint": "Why the best line supports the idea.",
    "sourceLabel": "School material and page",
    "visual": {
      "mode": "evidence",
      "context": "Short source-grounded context."
    }
  }]
}
```

- Reading modes: `evidence`, `comprehend`, `vocab`. If evidence mode, options are actual selectable source lines; optional exact `visual.evidence` string can highlight a substring of `context` after a comprehension answer.
- Writing modes: `edit`, `sequence`, `argument`, `vocab`. For single blanks, supply `visual.prefix` and `visual.suffix` (including spaces/punctuation); alternatively a context with exactly one `___` or `[blank]` marker is recognised. For double blanks, provide context and no prefix/suffix; options hold paired replacements. For complete-sentence edits, give context and complete sentence options. No invented context, answer or grammar from the game code.
- Context ideally <=180 chars and options <=80; use 3 choices for longer phrases. Duplicate question/context text appears once without loss of its wording. `paper` 1/2, `tier` 1..3.
- Standalone selector: `#paperPicker [data-paper="1"]` / `2`; tier panel trigger `#clubBar [data-cb="levels"]`, then `[data-tier="1"]` etc. `#changePaper` summary; `#paperTools` in Settings; standard `club.probe`, `#why`, `#next`, `.cbSchool`.

## Web research, design decisions (all original code)

- [Quill's current Reading for Evidence implementation](https://support.quill.org/en/articles/6075660-what-will-students-experience-in-a-quill-reading-for-evidence-activity): learners read and click a sentence from the passage, keeping highlights while building reasoning. Adopt the principle of direct evidence selection using our own code; do not imitate its UI or use its AI/open-ended scoring. Quill's original tool targets older grades, so this is a lighter age-appropriate adaptation.
- [Current Quill tool guide](https://support.quill.org/en/articles/1327607-what-are-each-of-the-different-quill-tools), updated 2026: sentence construction and proofreading teach revision with specific feedback. [Quill Proofreader demo](https://www.quill.org/tools/proofreader/) links a live sample at https://www.quill.org/activity_sessions/anonymous?activity_id=244 (dynamic sample, not verified through play here).
- [British Council LearnEnglish Kids activity and games](https://learnenglishkids.britishcouncil.org/grammar-vocabulary/grammar-practice/present-simple-present-continuous) presents grammar first and playable games next (embedded direct endpoints https://gamedata.britishcouncil.org/lep25_embed/MjE4NzA=/kids and https://gamedata.britishcouncil.org/lep25_embed/MjIyNDQ=/kids). The site remains active with 2026 learner comments, including time stress; ours omits timer pressure. The direct endpoints were verified present by web search; interactive external play was not tested.
- [H5P Mark the Words](https://h5p.org/mark-the-words) and [Drag the Words](https://h5p.org/drag-the-words) offer older established interactive demos (current pages); the mechanic precedent is selection and completing a gap, not source code. We use touch tap rather than dragging, lowering motor burden and preserving accessibility. No external library, copies of text, recordings or asset reuse; third-party license does not need importing.

## Verification

- `qa_english_games.py`: synthetic exact production framing `clubOpen`, `club.js` / account-independent `bank.js`. Tested 360×640 with actual touch, all tiers, both papers and ordered lesson rounds, 24 interactions. Screenshot of wrong-answer evidence and word insertion inspected visually. Multi-viewport runner originally hung after the first viewport due to repeated single-process chromium context/document setup; item matrix below uses a single browser with viewport changes.
- `midterm/qa/english_matrix.py`: **1,195 actual question interactions** over Grade 5 (58 evidence + 92 workshop) and Grade 6 (36 evidence + 53 workshop), 5 standard viewport sizes. Actual game `show`, `club.ask`, right/wrong DOM button clicks, `club.answer` messages received by the production frame bridge, and feedback. Every question checked for >=44px button width and >=43px height, answer target visibility >=95%, prompt visibility >=95%, picture visibility >=60%, no horizontal overflow (before/after), no early highlight, no incorrect double-blank insertion, and no page errors. ZERO issues. This matrix uses DOM clicks for rapid exhaustive testing, not simulated physical touch.
- Root independently integrating actual lesson door playback and live release. No production writes or deployment by this worker.
