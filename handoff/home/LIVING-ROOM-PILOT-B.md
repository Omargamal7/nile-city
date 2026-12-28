# Living room — selected pilot B

**Decision:** owner selected anonymous rendered pilot B (Astra 6.3 Medium) from the two visual candidates. The two source files are exactly the selected patch, not a blend with A or a subsequent interpretation.

## Scope and provenance

- Original pilot base: `f60ea4eb7ba6268990611f7dfbd719978e48d11d`. Integration base: `3b259eec25b7ea4d3aed259f7de9632ba3ceeabd` (#214 merged; art/UI/engine unchanged).
- Original patch SHA-256: `23ccdf6b4d68baceb110c35ceb81a9c56e372ea3a58d6a12a40ab648f5d4142e`. Source Git blobs after applying it: art/index.js `cdf5fafbd95284d8df595ad48a88e9159c574b2b`; art/polish-helpers.js `7efe4845961772e2f1e6a0fc68a8e34454fe9592`. Both unchanged from the selected candidate.
- Actual changes: coordinated honey-oak parquet, sunset/palm wall finish, recessed window trim and fuller warm curtains, brighter turquoise sofa/piping/pillows, sofa-specific contact shadow, and woven carpet texture displayed without multiplying its printed colors by terracotta. The mural UV cuts assume one existing window per living wall span; do not extend to new layouts without testing.
- The carpet is a movable, all-zone *Woven carpet*. Its true un-tinted weave following the owned item across the house is intentional. Independent native test moved the starter carpet from living room to bedroom in both grades; colors work in both rooms, one owned item remained, zero coins changed, exact reload passed. No alternate zone tint or code change needed.
- No catalog/IDs, prices, economy, game/lesson/audio, avatar geometry, engine, host, placement, account, or save changes. Art is procedural; no dependencies/network assets.
- Garden #215 head `e7cd2537605b82d3c9d50d30ece418fe2ce5dc17`: exact current art blobs match the earlier tested garden patch. Applying B then garden or garden then B both succeeds, with byte-identical combined art. Essay #216 changes separate English/workflow files; no common paths with this PR.

## Independent verification

Using actual downloaded public Grade 5 and Grade 6 HTML artifacts, matched each original art source section exactly once, substituted only the two selected art sections. Later re-downloaded the post-#214 live pages and verified the home source sections (art, engine, catalog, UI/CSS) remained byte-identical; no live profile or account access. Tests used isolated guest local/offline artifacts.

- Existing Home UI regression, native touch (all UI activations as taps) at 360×640 and 962×601, **both grades**: real right-thumb joystick, camera, sit, buy/place/rotate/store/re-place, outfit and exact reload passed. No page errors.
- Existing quality regression **both grades** at 360×640, 601×962, 962×601 and 1366×700: cutaway in all four directions, avatar portrait and restoration, camera reset, catalog illustrations and geometry gates pass. Actual phone/tablet rendered before/after and bedroom carpet inspected.
- Existing material regression: real opening-aligned baked daylight, curtain UVs, sofa/bed material texture/alpha checks passed.
- PR #209 native placement feedback regression: 360×640 Grade 5 reduced motion and 962×601 Grade 6 normal motion passed visible status, contrast/44px controls, invalid placement, rejected-save recovery, buy/cancel/re-place/store/reload and one charge.
- Starter rendered overview: 147 draw calls / 9,256 triangles (base 146 / 9,220). Existing 15-item four-quadrant stress disables frustum culling: B max 14,614 triangles / 231 draws; B + garden #215 max 14,614 / 232. Both meet 15,000 triangles / 250 draws. JS syntax passed.
- Original author measured variable synchronized forced-frame timing with SwiftShader, small low-phone increase (+1% to +7.6%) and paired tablet +11.5%, with larger separate-run tablet slowdown. Independent ABBA forced-redraw timing from actual Home scene, two runs each × eight synchronized samples after warm-up, Chrome for Testing 131, software WebGL, pooled medians (ms):

| View and quality | Base | B | Change |
|---|---:|---:|---:|
| 360×640, low dpr .75 | 9.90 | 11.70 | +18.2% |
| 360×640, default dpr 1 | 33.30 | 21.60 | -35.1% |
| 962×601, default dpr 1 | 39.65 | 43.55 | +9.8% |

These measurements use renderer.render and one-pixel readPixels synchronization, not device frame rate; ordering variability is high (e.g. default phone run medians ranged 20.2–41.1 ms). Geometry/functional budget passes, but software timings cannot establish no material real-device slowdown. Do not claim a physical FPS improvement.

## Next step

Owner has chosen this visual design; opening an isolated PR only. Complete the standard normal build/CI and independent review. Confirm representative camera pans, walking and interaction performance on physical Android/Lenovo at matched quality before asserting physical performance. If slowdown is consistently material, inspect overdraw from the added wall finish and texture memory before making a separately reviewed adjustment. Preserve the garden patch and current saves. No merge/deploy in this review.
