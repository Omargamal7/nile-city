# Light Games — quiet puzzles, both grades
Separate entry on the existing Clubhouse House page. All existing room tabs,
My Home, Garden and Shop are unchanged. No new catalog items, paid retries,
missions, coins, account events or school records. Module-local session progress
(board, undo history, cleared puzzle sets) is intentionally not in the family
save envelope; reload starts fresh. Navigation preserves current puzzles.
- Water Sort: four verified finite boards (3/4/5/6 colors, two spare tubes,
  4 units each). Tap source, tap matching/empty destination; contiguous top
  units pour up to target capacity. Color is redundant with symbol and texture,
  plus spoken-accessible button labels. No clock. Undo, restart and next board.
  The short native pour animation is skipped entirely under reduced motion.
- Block Fit: four curated connected shape tilings (4x4, 5x5, 5x5, 6x6).
  Rotate a selected piece, then tap any highlighted legal upper-left anchor.
  Fitted pieces can be selected, lifted, moved or rotated; undo restores the
  prior arrangement and orientation. Multi-block shapes cannot overlap or
  escape the board. No clock. Numeric IDs supplement color cues.
- Build includes only inline CSS/JS. No network, additional libraries, sound,
  image assets or global timers. Module disposal clears an active pour timer.
- Native touch QA: `python3 midterm/qa/lightgamestest.py` using the G5/G6
  full site's built HTML. Solves every board in both grades through actual taps,
  checks incorrect move rejection, undo, touch sizing, reduced motion and
  unchanged balance/home snapshot. Local tests used exact #228 source in
  audio-light actual entry harnesses; full production build/CI remains required.
