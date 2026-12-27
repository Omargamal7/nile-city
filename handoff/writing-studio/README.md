# Nile City Writing Studio — isolated integration handoff

## Scope
- Grade 5 **A-Level Paper 2: narrative**, four paragraphs, catchy title, 250–300 words; seven school booklet/model prompt choices.
- Grade 6 **A-Level Paper 1: balanced argumentative essay**, four paragraphs, 200–250 words, pros/cons and neutral conclusion; three school model/class topics.
- No O-Level. No unverified writing task in the other papers. No automatic scoring, marks, coins, school submissions or dashboard events.
- School references are visible per prompt and for structure/checklist. Examples are planning cues based on school materials, not complete essays to copy. Both Writing Booklets, the corresponding model/class sources, and the existing source-verified Begoodboy A-Level pages anchor the scope.

## Files
- `midterm/writing/studio.html`: zero-dependency offline self-contained writing studio. Open directly in a browser (grade picker, standalone guest storage) or embed via adapter.
- `midterm/writing/host.js`: optional production adapter. Uses the existing `NileAccount.gen()` and `NileAccount.getProfile()` exclusively for grade/profile identity; no credentials or account API requests.
- `midterm/qa/writing_studio_test.py`: real Chromium fixture test. Run `CHROMIUM=/path/to/chromium python3 midterm/qa/writing_studio_test.py` or supply repo root argument.

## Integration (root-owned)
1. Add a single source asset loaded as a JS string to your existing build (e.g. `const writingStudioHTML = JSON.stringify(open("midterm/writing/studio.html").read())` through the Python build; use JSON escaping, replace literal < with \\u003c when embedding in a script).
2. Load `midterm/writing/host.js` within the parent application, not inside the iframe.
3. Add a prominent Writing Studio entry in the relevant English Paper 2 (Grade 5) or Paper 1 (Grade 6) route. If routed as a standalone option, label it **unscored**. Do not add to `clubBank` games or synthetic question counters.
4. On opening, create a dedicated connected host container and call:

```js
const mounted = NileWritingStudio.mount({
  host: document.querySelector("#writing-host"),
  grade: PACK_GRADE,     // 5 or 6, known active pack
  html: writingStudioHTML,
  onClose: () => returnToEnglish()
});
```

Call `mounted.dispose()` on navigation/teardown (automatic disconnected-frame observer is also present). Do not inject profile identifiers or tokens into the iframe. The host adapter uses a sandboxed srcdoc frame with only scripts allowed and checks message source, random per-frame nonce, active grade/profile and account generation.

## Storage and privacy
Each named/guest grade profile has separate local-only browser storage:
`nilecity:writing-studio:v1:g{5|6}:profile:<encoded stable id>`, or `...:guest`.
With a mismatched account grade, storage is disabled; the child can still draft/copy. A profile/switch generation change invalidates the old frame. The iframe receives only grade, nonce and sanitized draft snapshot, never the profile id, name or credentials. No `clubStore` bridge (that would sync free text); no cloud, event, scoring or parent-dashboard delivery. Direct standalone guest uses distinct grade keys and offers an optional source link. This is not a confidential encrypted journal; local browser users with storage/DevTools access can inspect it. No personal details are needed.

There is a per-prompt clear confirmation and explicit copy/select fallback. A child can use planning and the checklist while writing on paper, with optional digital drafting. Local storage disabled/failure is reported rather than claiming successful save.

## Verification
Exact current source passed both JS parse checks. Actual Chromium fixture on isolated mock profiles: 30 grade × stage × viewport checks (360×640, 390×664, 800×1280, 1024×768, 1366×768), all visible controls >=44px height and within width, zero page errors; typed plans, drafts, word count, checkbox persistence, prompt isolation, clear/cancel, profile A/B separation, grade5/6 separation, mismatched profile rejection, and back navigation verified. Standalone guest reload/grade-switch checks are included in test file. Full production build wiring remains root's separate integration gate.

## Production integration follow-up
The Learn Mode English group with the verified writing paper now renders one Writing Studio CTA. Parent adapter is loaded only on supported full English packs. Back returns to the same paper heading. The guest key additionally includes existing player slot 0/1; named profiles remain stable per grade/profile ID. Production route does not alter game banks or account format.
