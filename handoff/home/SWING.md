# Outdoor leisure tranche — Garden swing

Adds a reward that is both placeable and usable, not merely an illustration.
One purchase costs 120 existing club coins (no extra economy). The original catalog
IDs, starter items, layout and all saves stay unchanged.

A timber A-frame, brass pivots, suspended rope seat and teal cushion are original
procedural geometry. The sit anchor stays at the seat; the engine supplies one
pendulum angle to the seat geometry and avatar world pose, including reduced motion.
An access descriptor reserves the seat's front approach during placement: outward
and obstructed placements are refused with a helpful message. Existing state validation
remains structurally backward compatible. Movement releases the seated pose, then
resumes normal collision; storage/re-placement never debits coins again. The shop also
has a visible Hide catalog control so phone users can touch furniture hidden by the panel.

## Exact local verification
- `homeswingtest.py` on actual Grade 6 game at 360×640 reduced, 412×915 normal,
  601×962 reduced, 962×601 normal, 1366×700 normal. Earn/buy once, blocked approach,
  physical seat/rider coordinate equality, legal saved approach, real joystick exit,
  store/re-place and exact reload all passed. No page errors.
- Existing engine, host and NC2 regressions passed. 15-item fully visible stress
  fixture over four angles 13,312–13,636 triangles, 186–202 calls.
- This is an outdoor leisure vertical slice. The next separate tranche expands the
  walkable garden beyond the veranda and continues room quality; pool, Jacuzzi, pets,
  crop growth and cooking remain future work.
