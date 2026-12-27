# My Home quality work — tranche 1

Before: production main b180d565a3216cbdf38ea6c6f70fe104f93b5b52 had indistinct
floor zones, thin divider, flat window accents, hard-edged humanoid and a tiny character
while customizing. The new art is a first substantial visual polish, not the end of the
clubhouse roadmap.

## Delivered
- Room-scale patterned travertine, warm parquet and Egyptian-inspired mosaic veranda,
  with baked edge occlusion, modeled foundation layers and contact shadows.
- Paint bands/trim, genuine windows with recessed glass and curved linen curtains;
  exterior wall/rail cutaway uses outward normals and the actual camera direction,
  including after pan and zoom. A low divider and clear doorway distinguish rooms.
- Rounded shirt, sleeves, head/hair/face details and shoes; shoulder mesh fits the
  existing collision radius instead of extending past it. Pose anchors unchanged.
- Avatar mode zooms to a composed close-up, rotates independently and restores the
  prior overview on exit. All four hair options are reachable. Camera reset, reusable
  room thumbnails and improved catalog and joystick styling.
- No save schema, item ID, price, starter placement, bank, lesson or account edits.

## Verification
- Exact Grade 6 pack builds with no new dependency, network or audio asset.
- Existing engine, host and real NC2 compatibility tests passed. Exact final real My Home integration passed all five target viewports: right-thumb movement, camera, sit, buy/place/rotate/store/re-place, outfit and reload.
- New real-entry `midterm/qa/homequalitytest.py` at 360x640, 601x962, 962x601 and
  1366x700: portrait framing, restored overview, four quadrants, pan+zoom cutaway,
  camera reset, all 9 shop illustrations; no browser errors.
- Starter example: 8,786 triangles and 142 draw calls. Independent 15-item fixture,
  all visible geometry counted: 12,988–13,312 triangles and 199–215 draw calls over
  four view directions. Both fit 15k / 250 typical-scene target.
- Physical Lenovo FPS is still unknown; Chromium software WebGL validates rendering
  and behavior, not the actual tablet's frame rate. MSAA disabled for low quality.

## Continue (not finished)
1. Outdoor leisure: build a real swing, accessible placement + sustained seated
   motion, clean exits, one purchase and ownership-preserving move/store/re-place.
2. Expand toward a walkable home/garden without full-size home becoming too tiny:
   garden camera/focus, pools with swim transitions, Jacuzzi soak, richer landscaping.
3. Pets (rare Sphynx), optional farming/cooking, deeper wardrobe and furnishing
   variants; no forced chores or fail states.
4. Inspect both phone and full tablet at every stage, specifically wall/window
   occlusion, sit/rest/swing motion, purchasable item usability and save restoration.
