# Exam-night shell theme — Dec 29, 2026

Base: exact PR #219 head `dad1a9a5c9f7bc9dc9355a7413cc09d4c286ab38`; dependent on #218/#219, no independent deployment. Scope is shared pilot CSS plus one marker class for the exam-only framed route, and existing deep-link test assertions.

Study Hub night colors: background #10192b, panel #192740, text #f0f5ff, muted #b4c5df, border #334667, accent #9dbdff, soft #243b65, focus #ffc553. The date-scoped exact exam selection, full menu, navigation, status controls and outer game shell adopt these colors. The normal homepage remains its ordinary theme; only its exam entry card is dark. No settings, storage, account or bank mutation is added. Existing game engines' dark chrome and educational cream document illustrations are unchanged; the latter already passed contrast gates and are not decorative white backgrounds to invert. Existing account login/dialog styles remain as before (separate from study materials). No lesson, question, answer, reward, game mechanics or cross-grade rules touched.

## Verification and resume
- Exact compiled #219 offline canonical-host artifacts with only the two candidate source replacements, both grades 360×640 and 800×1280; actual native touch Play, Back, home, account sign-in modal open/close.
- Sampled actual computed text contrast on heading, body, card, status, nav controls and Back: minimum 8.53:1 (4.5 required). No page errors, no horizontal overflow, sizes ≥44 pixels. Existing iframe reports dark color scheme, and its content is unmodified.
- Returning home restores original background; no global preference write. CSS scoped through visible main's exam page/game marker. Offline synthetic checks only; no physical device or production accounts.
- Full deep-link regression passed 60/60 routes (each of 15 exact lessons in both grades at both sizes), including exact canonical question IDs, no score before Play, replay no duplicate rewards, reload/grade/date rejection, return and hash-change behavior.
- Added the exact dark shell/ordinary-home assertions to the existing deep-link matrix rather than a new CI stage. Re-run both grade matrix jobs and full release CI on a reviewed branch. No publish, merge or deploy performed for this isolated patch.
