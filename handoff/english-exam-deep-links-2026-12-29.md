# Study Hub → Nile City exact exam route links
Base: PR #218 head `523bbb5d0a4d9e063d298f7c67f6822202438cd4`. Separate isolated follow-up, not part of running PR #218. Depends on that exam-menu patch.

Canonical public fragments:
- Grade 5 Paper 2: `https://nilecity.pages.dev/#exam-E501` … `#exam-E515`.
- Grade 6 Paper 1: `https://nilecity.pages.dev/g6t1/#exam-E601` … `#exam-E615`.

Use uppercase E + exact three-digit lesson order. Only these existing grade/paper routes and the Dec 29–30 local-date window are accepted. The existing route index is `handoff/english-exam-shortcuts-2026-12-29.json`. No per-child data, query string, credentials or token in the URL; the fragment never reaches the server.

The link opens one exact selected route (lesson title + current account status + one Play button). It deliberately does not auto-start: a Study Hub link may open a new tab in Guest mode, so the child can verify/sign into the correct account. Existing sign-in/profile restoration home rerender retains the selected route. The regular home button and Back to exam practice clear only the recognized fragment. A reload of a still-linked page returns to the safe exact selection; intentional fragment navigation is handled. Wrong-grade, malformed/out-of-range or expired fragments never launch a game. No answers, completion, profile switch, lesson mark or rewards occur merely by navigating or opening the exact route. Play uses the unchanged canonical game IDs and existing clubBank reward/replay logic from #218.

Files: midterm/pilot.js, midterm/qa/examdeeplinktest.py, .github/workflows/pages.yml, this handoff. The test is included in the existing parallel English5/English6 release suite (one grade each). Repro: after normal web build `CHROMIUM=/path/to/chromium python3 -u midterm/qa/examdeeplinktest.py`; optional EXAM_G5_HTML, EXAM_G6_HTML, EXAM_SOURCE_ROOT, EXAM_GRADE, EXAM_PICS. QA serves built pages under the exact canonical URLs via offline route interception; does not contact live account API or production. Checks all lesson fragments by exact existing bank IDs at 360×640 and 800×1280, wrong grade/date, reload, existing account/lesson/reward state, replay, normal back/home and hashchange, account-driven home rerender. Full release CI and owner approval required before publishing.
