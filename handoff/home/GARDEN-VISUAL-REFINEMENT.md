# Home garden surface and hedge refinement — Dec 28, 2026

Base: `f60ea4eb7ba6268990611f7dfbd719978e48d11d` (main verified identical at start). Scope: shared home art only, no engine, catalog, layout, inventory, rewards, persistence, accounts, audio, lessons or placement-feedback changes. PR #209 placement feedback remains untouched.

## Observed defect and change

At 360×640 and 962×601 Garden-camera views the soil was a largely flat brown rectangle and the rear boundary a row of isolated equally spaced green spheres. They made the interactive garden look unfinished, although existing flower purchase/watering worked. The revised original procedural artwork uses five shaded soil furrows with earthy granularity and a segmented stone rim, garden turf tonal variation and edge occlusion, individually weathered stepping stones, and a warm running-bond terrace. The hedge now has overlapping low-poly base lobes with sparse light crowns, entirely beyond the walkable boundary. All surface details are baked into the existing texture; no extra slot, obstacle, item, or apparent purchasable flower was introduced. Starter/owned flowers still use the real planting mechanism. This is a focused landscape polish, not a finished garden or a new activity.

## Evidence

- Downloaded both public Grade 5 and Grade 6 Cloudflare HTMLs, matched exact current `art/index.js` and `art/polish-helpers.js` bytes once per artifact (Git blob SHA `1ab958078b41c79a0a6e68abe07e7cb691bd85af` and `7bad80f7c43b80adce8319e3290b3007f6493d5a`), substituted each section locally once without touching other content. Tests and screenshots used these actual UI artifacts, no production account or live profile. This is not a full release build.
- Grade 6 baseline actual quality screen: 146 draws / 9,220 starter triangles. First revised attempt exceeded 15-item stress budget (15,018), rejected. Final tessellation: 147 draws / 9,220 triangles, exactly baseline triangle count. Four quadrants of 15-item stress: max 14,578 triangles / 230 draws under the established 15k / 250 threshold. No device-FPS claim.
- Grade 6 native garden regression passed at 360×640 reduced motion and 962×601 normal motion: floor taps/walking into garden, follow camera, actual soil-zone restriction, watering/exit, store/re-place/reload, exactly one 25-coin purchase and no lost coins.
- Grade 6 existing quality regression passed all four viewports (360×640, 601×962, 962×601, 1366×700); avatar zoom/restore and four cutaway quadrants, pan/zoom/reset, 15 catalog illustrations, no page errors.
- Grade 5 and Grade 6 actual Garden button native taps plus screenshots at 360×640 and 962×601 passed in offline contexts, guest only, no page errors.
- New `midterm/qa/homegardenarttest.py` deliberately fails baseline (outside-hedge check), passes revised: all five ridge/valley luma contrasts exceed 43 (minimum gate 15), hedge min z 9.6344 > garden edge z 9.6, max height 0.5563 m, layout byte-equivalent before and after world creation. No new dependencies or network asset.
- Both revised JS files `node --check` pass.

## Resume / next

1. Review the patch and before/after renders; run full normal build and CI from a current branch after the owner's merge decision.
2. On built grade artifact, `CHROMIUM=/path/to/chrome python3 midterm/qa/homegardenarttest.py`, `homeartbudgettest.py`, `homequalitytest.py`, `homegardentest.py`. `NILE_HOME_TEST_URL=file:///path/to/actual/index.html` overrides default. Existing gesture, save and price tests should remain enabled. New test is independent of other QA.
3. Physical Lenovo phone/tablet FPS and actual child play remain outstanding; landscape textures and low hedges do not implement persistent plant growth, pets/cooking, or other future features. Avoid raising hedge height or adding geometry inside the walkable zone. No merge/publish occurred in this task.
