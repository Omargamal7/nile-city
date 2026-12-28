# Linked English practice modes — Dec 28 2026

Base `f60ea4eb7ba6268990611f7dfbd719978e48d11d` (PR #213). This change is a routing improvement, not new game engines or school material. No question text, IDs, answer keys, audio, reward code, paper boundaries, or standalone picker change. All linked questions remain in `club.part.items` order. Use an illustrated mode only where exact item IDs support it; the classic Workshop remains one tap away before the first answer.

## Actual links
- Grade 5 Paper 2: E506–E511 Vocabulary Quest (six), E512 Story Studio (one).
- Grade 5 Paper 1: E557–E566 Grammar Repair Shop (ten).
- Grade 6 Paper 1: E605–E609, E611–E612 Grammar Repair Shop (seven). E610 has no repair metadata and stays in the ordinary Workshop.
- Eleven remaining linked Workshop lesson routes stay in the normal mode. In mixed grammar rounds individual unsupported items retain normal question controls.

## Evidence before PR
- 35 actual linked lesson routes across 360×640 and 800×1280 (70 direct browser checks, zero script errors).
- `linkedworkshoptest.py` at 360×640: 35 routes through the actual sandboxed iframe/door, alternating right/wrong, native touch, no lost/reordered IDs, visible controls and feedback, one canonical event per scored item, fallback switch and offline.
- `vocabularyquesttest.py`, `storystudiotest.py`: 360×640 native touch, default and classic fallback, replay reward invariants pass.
- `grammarrepairtest.py`: 73 standalone and linked native scored rounds across both grades at 360×640, no premature/duplicate events. `grammarrepairrewardtest.py`: both grades bank/replay/keyboard/Paper 2 isolation pass.
- `englishtest.py` now walks all stages, checking each active stage's touch targets and visual audit, including repair targets without a wrong choice; wrong test deliberately misses an available scored choice. Existing standalone and clue gates are retained.

Reproduce targeted checks from repository root with `CHROMIUM=/path/to/chrome SIZE=0 python3 -u midterm/qa/linkedworkshoptest.py`; omit SIZE for all five sizes. Run the full existing release workflow before merging. Browser used for local tests: Chrome for Testing 131.0.6778.33. Remaining: full CI against built release, additional viewport results, independent review/owner merge approval, physical-device check. Do not claim deployment until green and live verified.
