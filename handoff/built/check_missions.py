#!/usr/bin/env python3
# History. It checked the 88 missions on 23 December 2026. Since the packs, midterm/packs.py checks the missions at every build.
"""Validate midterm/clubhouse/missions.json against the game data and brief rules."""

import json
import os
import re
import sys

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
MISSIONS_PATH = os.path.join(ROOT, "midterm", "clubhouse", "missions.json")
THINGS_PATH = os.path.join(ROOT, "midterm", "clubhouse", "things.json")
GAMES_DIR = os.path.join(ROOT, "midterm", "games")

VALID_GAMES = {
    "penalty-shootout",
    "plural-crafting",
    "spot-the-foul",
    "kit",
    "mine",
    "film",
    "match-weather-report",
    "egypt-treasure-map",
    "era-draft-league",
    "egypt",
    "glitch",
    "pilot",
    "build-a-baller",
    "team-doctor",
    "cafe",
    "*",
}

SHORT_GAMES = {"kit", "mine", "egypt", "glitch", "film", "cafe", "pilot"}

VALID_KINDS = {"row", "right", "fix", "recall", "round", "games"}

GAME_ITEM_PREFIX = {
    "penalty-shootout": r"^g1-",
    "plural-crafting": r"^g2-",
    "spot-the-foul": r"^g3-",
    "match-weather-report": r"^mwr-",
    "egypt-treasure-map": r"^(m\d-\d|b01-)",
    "era-draft-league": r"^era-",
    "build-a-baller": r"^bb-",
    "team-doctor": r"^td-",
}

# Known question counts for short games that do not have a standalone HTML bank
SHORT_GAME_COUNTS = {
    "kit": 6,
    "mine": 6,
    "egypt": 10,
    "glitch": 8,
    "film": 6,
    "cafe": 6,
    "pilot": 6,
}

FORBIDDEN_WORDS = [
    r"\bfailed\b",
    r"\bfail\b",
    r"\blose\b",
    r"\blost\b",
    r"\bpenalty\s+for\s+losing\b",
    r"\bfast\b",
    r"\bspeed\b",
    r"\bquick(?:ly)?\b",
    r"\btimer\b",
    r"\bcountdown\b",
    r"\bdeadline\b",
    r"\bseconds?\b",
    r"\bminutes?\b",
    r"\bbefore\s+time\b",
]


def load_game_items():
    items_by_game = {}
    for game, prefix in GAME_ITEM_PREFIX.items():
        path = os.path.join(GAMES_DIR, f"{game}.html")
        if not os.path.exists(path):
            continue
        text = open(path, encoding="utf-8").read()
        raw_ids = re.findall(r"""(?:"id"|\bid)\s*:\s*['"]([^'"]+)['"]""", text)
        items_by_game[game] = set(i for i in raw_ids if re.match(prefix, i))
    return items_by_game


def main():
    errors = []
    warnings = []

    with open(MISSIONS_PATH, encoding="utf-8") as f:
        raw_text = f.read()
    missions = json.loads(raw_text)

    with open(THINGS_PATH, encoding="utf-8") as f:
        things_list = json.load(f)
    things = {t["id"]: t for t in things_list}
    animals = {t["id"] for t in things_list if t.get("kind") == "animal"}
    blocks = {t["id"] for t in things_list if t.get("kind") == "block"}

    items_by_game = load_game_items()

    seen_ids = set()
    by_game = {g: [] for g in VALID_GAMES}
    earned_things = set()
    daily_count = 0
    with_thing_count = 0
    coins_by_kind = {k: [] for k in VALID_KINDS}

    for idx, m in enumerate(missions):
        mid = m.get("id", f"<missing-{idx}>")
        if not isinstance(mid, str) or not re.match(r"^[a-z0-9-]+$", mid):
            errors.append(f"[{mid}] Invalid id format (must be lowercase letters, digits, '-')")
        if mid in seen_ids:
            errors.append(f"[{mid}] Duplicate mission id")
        seen_ids.add(mid)

        game = m.get("game")
        if game not in VALID_GAMES:
            errors.append(f"[{mid}] Unknown game: {game}")
        else:
            by_game[game].append(m)

        kind = m.get("kind")
        if kind not in VALID_KINDS:
            errors.append(f"[{mid}] Unknown kind: {kind}")
        if kind == "games" and game != "*":
            errors.append(f"[{mid}] kind 'games' is only allowed with game '*'")

        n = m.get("n")
        if not isinstance(n, int) or n < 1:
            errors.append(f"[{mid}] n must be a positive integer, got {n}")
        else:
            if game in SHORT_GAMES and kind == "row" and n > 5:
                errors.append(f"[{mid}] Short game '{game}' has row n={n} > 5")
            if game in items_by_game and kind in ("row", "right", "fix", "recall"):
                max_q = len(items_by_game[game])
                if n > max_q:
                    errors.append(f"[{mid}] n={n} exceeds question count {max_q} for {game}")
            elif game in SHORT_GAME_COUNTS and kind in ("row", "right", "fix", "recall"):
                max_q = SHORT_GAME_COUNTS[game]
                if n > max_q:
                    errors.append(f"[{mid}] n={n} exceeds short-game limit {max_q} for {game}")
            if kind == "games" and n > 15:
                errors.append(f"[{mid}] games n={n} exceeds 15 games")

        if "items" in m:
            items = m["items"]
            if not isinstance(items, list) or not items:
                errors.append(f"[{mid}] items must be a non-empty list")
            elif game not in items_by_game:
                errors.append(f"[{mid}] items specified for game '{game}' without item bank")
            else:
                valid_set = items_by_game[game]
                missing = [i for i in items if i not in valid_set]
                if missing:
                    errors.append(f"[{mid}] Unknown item ids for {game}: {missing}")
                if isinstance(n, int) and n > len(set(items)):
                    errors.append(f"[{mid}] n={n} exceeds len(items)={len(set(items))}")

        title = m.get("title", "")
        tell = m.get("tell", "")
        if not isinstance(title, str) or not (1 <= len(title) <= 24):
            errors.append(f"[{mid}] title length {len(title)} not in 1..24: {title!r}")
        if not isinstance(tell, str) or not (1 <= len(tell) <= 70):
            errors.append(f"[{mid}] tell length {len(tell)} not in 1..70: {tell!r}")

        combined_text = f"{title} {tell}"
        for pat in FORBIDDEN_WORDS:
            if re.search(pat, combined_text, re.IGNORECASE):
                errors.append(f"[{mid}] Forbidden wording matching {pat!r} in {combined_text!r}")

        give = m.get("give")
        if not isinstance(give, dict):
            errors.append(f"[{mid}] Missing or invalid give object")
        else:
            coins = give.get("coins")
            if not isinstance(coins, int) or not (5 <= coins <= 60):
                errors.append(f"[{mid}] coins must be 5..60, got {coins}")
            elif kind in coins_by_kind:
                coins_by_kind[kind].append(coins)

            thing = give.get("thing")
            if thing is not None:
                with_thing_count += 1
                if thing not in things:
                    errors.append(f"[{mid}] Unknown thing: {thing}")
                else:
                    earned_things.add(thing)
                    if thing in blocks and give.get("many") != 4:
                        errors.append(f"[{mid}] Block '{thing}' must have many=4 in give")
                    if thing not in blocks and "many" in give:
                        warnings.append(f"[{mid}] Non-block '{thing}' has many={give.get('many')}")
            if m.get("daily"):
                daily_count += 1
                if thing is not None:
                    errors.append(f"[{mid}] Daily mission must be coins only (has thing '{thing}')")

    # Check >= 5 missions per game, starter row n=2 per game, and ~10 for '*'
    for g in sorted(VALID_GAMES - {"*"}):
        glist = by_game[g]
        if len(glist) < 5:
            errors.append(f"Game '{g}' has only {len(glist)} missions (need at least 5)")
        has_starter = any(m.get("kind") == "row" and m.get("n") == 2 for m in glist)
        if not has_starter:
            errors.append(f"Game '{g}' missing starter mission (kind='row', n=2)")

    if len(by_game["*"]) < 8:
        errors.append(f"Game '*' has only {len(by_game['*'])} missions (need about 10)")

    missing_animals = sorted(animals - earned_things)
    if missing_animals:
        errors.append(f"Animals not earned by any mission: {missing_animals}")

    # Check recall and fix give the most coins on average
    avg = {k: (sum(v) / len(v) if v else 0.0) for k, v in coins_by_kind.items()}
    other_max_avg = max(avg[k] for k in ("row", "right", "round", "games") if coins_by_kind[k])
    if avg["fix"] <= other_max_avg or avg["recall"] <= other_max_avg:
        errors.append(
            f"fix ({avg['fix']:.1f}) and recall ({avg['recall']:.1f}) averages should exceed other kinds (max {other_max_avg:.1f})"
        )

    # Check one-mission-per-line formatting
    non_empty_lines = [ln for ln in raw_text.splitlines() if ln.strip()]
    if len(non_empty_lines) != len(missions) + 2:
        warnings.append(
            f"Expected {len(missions) + 2} lines (1 per mission + [ and ]), got {len(non_empty_lines)}"
        )

    print(f"Total missions: {len(missions)}")
    print(f"Daily missions: {daily_count} (coins only)")
    print(f"Missions with thing: {with_thing_count} ({100.0 * with_thing_count / max(1, len(missions)):.1f}%)")
    print(f"Animals earned: {len(animals - set(missing_animals))}/{len(animals)}")
    print(
        "Average coins by kind: "
        + ", ".join(f"{k}={avg[k]:.1f} (n={len(coins_by_kind[k])})" for k in sorted(VALID_KINDS))
    )
    print(f"Per-game counts: min={min(len(by_game[g]) for g in VALID_GAMES - {'*'})}, max={max(len(by_game[g]) for g in VALID_GAMES - {'*'})}, '*':{len(by_game['*'])}")
    if warnings:
        print(f"Warnings ({len(warnings)}):")
        for w in warnings:
            print("  WARN:", w)
    if errors:
        print(f"FAILED with {len(errors)} error(s):")
        for e in errors:
            print("  ERR:", e)
        sys.exit(1)
    print("OK: all mission checks passed.")


if __name__ == "__main__":
    main()
