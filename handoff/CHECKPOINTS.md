# Checkpoints

Never reuse a number. A ZIP cannot contain its own SHA-256, so each one is written here after the ZIP is made.

| No. | Date | What is new | What is next | SHA-256 |
|---|---|---|---|---|
| 17 | 22 Dec 2026 | Codex baseline: full game, two pilots, 15 games | Review | in the original handoff |
| 18 | 22 Dec 2026 | Checked review, decisions log, pictures of the first test scene. The game is unchanged | Storyboards, then the four reviewers | `b0ac8a9b036f5028f975778ac049a63e5bc9f7a39aaa82def9ae10698048202d` |
| 19 | 22 Dec 2026 | My explanation method and two short storyboards, an improved test scene that opens in any browser, and the owner's answer guide. The game is unchanged | Four reviewers challenge the storyboards, a fifth writes the final ones | `605dc0d6bc62e7017cc2e02db113ae076bbd3ecd0aee836db926c05b05deff5a` |
| 20 | 23 Dec 2026 | Both final storyboards with the owner's changes, all spoken lines and Arabic phrases with their sources, the four reviews and what they changed. The game is unchanged | The two lessons, then the child's trial, then the plan for the 15 games (order changed by the owner on 23 December) | `c52367112b4327e6caaa5579ff977fd6ab554342d120f6f015d33ce1b542509f` |
| 21 | 23 Dec 2026 | The Arabic pair lesson, built from its final storyboard, with its door into Kit Room and links on Arabic pages 13 and 17. Five ZIP parts hold the full source. The two playable pages are sent beside them | The owner listens to the Arabic and tries the lesson. Then the weather lesson, with its own go | Below the table |

After ZIP 20, on 23 December 2026, the same files went to the private GitHub repo, on the branch `checkpoint-20`, together with `handoff/tools/` and the corrected instruction files. No new ZIP was made.

## Checkpoint 21

Extract all five parts into the same folder. Then `python3 build.py` makes the full game again.

The SHA-256 values are in this file on GitHub.
