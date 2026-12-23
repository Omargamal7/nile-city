# Gemini Handoff Report — Missions & Giveaways

## What is done
- **Part 1 — Clubhouse missions (`midterm/clubhouse/missions.json`)**: Wrote 88 missions (one JSON object per line), preserving the two existing examples (`any-row-2` and `pen-row-3`). Every one of the 15 games has 5–6 missions starting with an easy `row` (`n=2`) starter and climbing through topic-scoped `items` missions, `round`, `fix`, and `recall`, plus 10 missions for `*`. There are 10 easy daily missions (coins only), 44 missions (50.0%) award a `thing` from `things.json` with `"many": 4` on every block, all 12 animals are earnable, and `fix`/`recall` give the highest coin rewards.
- **Part 1 — Validator (`handoff/built/check_missions.py`)**: Plain Python script checking unique IDs, valid games/kinds/things, `items` existence against `midterm/games/*.html`, `title` (<= 24) and `tell` (<= 70) lengths, `n` feasibility (including `row <= 5` for short games), coins 5–60, daily coins-only, block `many=4`, forbidden speed/loss wording, `>= 5` per game with `row` `n=2` starter, all 12 animals earned, and `fix`/`recall` having the highest average coins.
- **Part 2 — Giveaways audit (`handoff/built/giveaways.md`)**: Audited all 8 requested files (`plural-crafting.html`, `spot-the-foul.html`, `era-draft-league.html`, `match-weather-report.html`, `egypt-treasure-map.html`, `build-a-baller.html`, `team-doctor.html`, `tryouts.html`), verifying in each file's JS which fields render **before** answering. Logged 54 clear giveaway rows in the requested table without modifying any game files or rewording Arabic.
- **Branch & ownership**: All work committed and pushed only to `gemini/missions`. Only `midterm/clubhouse/missions.json` and `handoff/built/*` were touched.

## Test lines (`python3 handoff/built/check_missions.py`)
```
Total missions: 88
Daily missions: 10 (coins only)
Missions with thing: 44 (50.0%)
Animals earned: 12/12
Average coins by kind: fix=41.2 (n=16), games=18.3 (n=3), recall=53.8 (n=16), right=21.5 (n=13), round=24.2 (n=12), row=15.2 (n=28)
Per-game counts: min=5, max=6, '*':10
OK: all mission checks passed.
```

## What I doubt
- **Base commit**: The brief named commit `295177d416` on `cli/project-thread-dj7p8n`, while `HEAD` of `cli/project-thread-dj7p8n` at clone time was `b1643c7` ("Briefs name their base commit"). Branch `gemini/missions` was created from `b1643c7`.
- **Short games without standalone HTML banks (`film`, `pilot`, `cafe`)**: Their question banks are not in `midterm/games/*.html`, so `check_missions.py` uses a conservative cap of 6 questions for them, and all their missions stay within `row <= 4`, `fix <= 2`, `recall <= 3`, `round <= 2`. Worth confirming if `cafe` (Nile Diner) has fewer than 4 questions per run.
- **`era-draft-league.html` option order**: Options are rendered in raw array order without shuffling (`item.options.forEach`), unlike the other standalone games. Because `answer` indices are already spread across `0`–`3` rather than fixed at `0`, it was not listed as a per-question giveaway, though shuffling MCQ options would still be safer.
- **Borderline English tips**: Several `team-doctor.html` and `build-a-baller.html` tips are helpful nudges without naming the answer (e.g., `td-t1-07`, `bb-t2-08`); these were left out of `giveaways.md` to avoid matters of taste.

## What is left
Nothing left for this brief.
