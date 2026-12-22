import json
import os
import re

ITEMS_PATH = "/home/antigravity/.agents/teamwork/explorer_m2_g2_plural/items.json"
OUT_PATH = "/home/antigravity/kids-games/plural-crafting.html"

with open(ITEMS_PATH, "r", encoding="utf-8") as f:
    raw = json.load(f)

# Preserve every verified field verbatim; strip ONLY raw internal folder path containing "toddle"
# so zero forbidden substrings appear anywhere in the deliverable HTML.
clean_items = []
for item in raw["items"]:
    entry = {
        "id": item["id"],
        "tier": item["tier"],
        "type": item["type"],
        "subtype": item["subtype"],
        "options": item["options"],
        "answer": item["answer"],
        "pluralType": item["pluralType"],
        "oreBonus": item["oreBonus"],
        "prompt": item["prompt"],
        "promptEn": item["promptEn"],
        "hint": item["hint"],
        "sourceFile": os.path.basename(item["source"]),
        "sourceLabel": item["sourceLabel"],
        "pdf": item["pdf"],
        "printed": item["printed"],
        "verifiedBy": item["verifiedBy"],
        "answerBasis": item["answerBasis"],
    }
    if "baseWord" in item:
        entry["baseWord"] = item["baseWord"]
    if "endingOptions" in item:
        entry["endingOptions"] = item["endingOptions"]
    if "answerPdf" in item:
        entry["answerPdf"] = item["answerPdf"]
    clean_items.append(entry)

clean_singulars = []
for s in raw.get("supplementaryVerifiedSingulars", []):
    clean_singulars.append({
        "plural": s["plural"],
        "singular": s["singular"],
        "sourceFile": s["source"],
        "pdf": s["pdf"],
        "printed": s["printed"],
        "verifiedBy": s["verifiedBy"],
    })

assert len(clean_items) == 30, f"Expected 30 items, got {len(clean_items)}"

ITEMS_JSON = json.dumps(clean_items, ensure_ascii=False)
SINGULARS_JSON = json.dumps(clean_singulars, ensure_ascii=False)

HTML_TEMPLATE = r'''<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="color-scheme" content="dark">
  <title>Blocky Plural Workbench — المفرد والمثنى والجمع</title>
  <style>
    :root {
      --bg-deep: #0b1320;
      --bg-mid: #122033;
      --surface: #162438;
      --surface-elevated: #1e314b;
      --surface-stone: #283548;
      --surface-stone-dark: #182230;
      --wood-top: #9c6b3f;
      --wood-mid: #7d522c;
      --wood-dark: #4f3218;
      --border-soft: rgba(148, 163, 184, 0.24);
      --border-light: rgba(255, 255, 255, 0.16);
      --text-primary: #f8fafc;
      --text-secondary: #cbd5e1;
      --text-muted: #94a3b8;

      --emerald: #22c55e;
      --emerald-bright: #4ade80;
      --emerald-dark: #15803d;
      --emerald-tint: rgba(34, 197, 94, 0.16);

      --ore: #38bdf8;
      --ore-bright: #7dd3fc;
      --ore-deep: #0284c7;
      --ore-tint: rgba(56, 189, 248, 0.16);

      --amber: #f59e0b;
      --amber-bright: #fcd34d;
      --amber-dark: #b45309;
      --amber-tint: rgba(245, 158, 11, 0.16);

      --danger: #ef4444;
      --danger-bright: #fca5a5;
      --danger-dark: #b91c1c;
      --danger-tint: rgba(239, 68, 68, 0.16);

      --font-en: system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif;
      --font-ar: "DejaVu Sans", "Segoe UI", "Tahoma", system-ui, Arial, sans-serif;

      --radius-px: 6px;
      --radius-card: 10px;
      --bevel-shadow: 0 5px 0 rgba(4, 9, 18, 0.72);
      --max-w: 960px;
    }

    *, *::before, *::after {
      box-sizing: border-box;
    }

    html {
      scroll-behavior: smooth;
    }

    body {
      margin: 0;
      min-height: 100svh;
      font-family: var(--font-en);
      color: var(--text-primary);
      background-color: var(--bg-deep);
      background-image:
        linear-gradient(to right, rgba(255, 255, 255, 0.03) 1px, transparent 1px),
        linear-gradient(to bottom, rgba(255, 255, 255, 0.03) 1px, transparent 1px),
        radial-gradient(circle at 15% 0%, rgba(156, 107, 63, 0.22), transparent 42%),
        radial-gradient(circle at 86% 12%, rgba(56, 189, 248, 0.18), transparent 40%),
        radial-gradient(circle at 50% 100%, rgba(34, 197, 94, 0.14), transparent 50%),
        linear-gradient(180deg, #0c1726 0%, #0b1320 60%, #09111c 100%);
      background-size: 28px 28px, 28px 28px, auto, auto, auto, auto;
      line-height: 1.5;
      overflow-x: clip;
    }

    /* RTL & Bilingual Contract */
    .ar {
      font-family: var(--font-ar);
      direction: rtl;
      unicode-bidi: isolate;
      line-height: 1.9;
    }

    body.hide-trans .trans {
      display: none !important;
    }

    svg {
      direction: ltr;
      flex-shrink: 0;
    }

    [hidden] {
      display: none !important;
    }

    :where(a:any-link, button, summary):focus-visible {
      outline: 3px solid var(--amber-bright);
      outline-offset: 3px;
    }

    .container {
      width: min(100% - 20px, var(--max-w));
      margin-inline: auto;
    }

    /* Sticky Top Bar */
    .topbar {
      position: sticky;
      top: 0;
      z-index: 40;
      background: rgba(11, 19, 32, 0.94);
      backdrop-filter: blur(8px);
      border-bottom: 3px solid var(--wood-dark);
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.45);
    }

    .topbar-inner {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding-block: 8px;
      flex-wrap: wrap;
    }

    .top-left {
      display: flex;
      align-items: center;
      gap: 10px;
      min-width: 0;
    }

    .brand {
      display: flex;
      align-items: center;
      gap: 9px;
      min-width: 0;
    }

    .brand-icon {
      width: 44px;
      height: 44px;
      display: grid;
      place-items: center;
      background: linear-gradient(180deg, var(--wood-top), var(--wood-dark));
      border: 2px solid #d2a679;
      border-bottom-color: #2f1c0b;
      border-right-color: #3a230f;
      border-radius: var(--radius-px);
      box-shadow: 0 3px 0 rgba(0, 0, 0, 0.6);
      flex-shrink: 0;
    }

    .brand-text {
      display: flex;
      flex-direction: column;
      min-width: 0;
    }

    .brand-title {
      margin: 0;
      font-size: 1rem;
      font-weight: 900;
      letter-spacing: 0.01em;
      line-height: 1.15;
      color: var(--text-primary);
    }

    .brand-sub {
      font-size: 0.82rem;
      color: var(--emerald-bright);
      font-weight: 700;
      line-height: 1.45;
    }

    .toolbar {
      display: flex;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
    }

    /* Blocky Pixel Bevel Buttons */
    .ctrl-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      min-height: 48px;
      padding: 8px 12px;
      border-radius: var(--radius-px);
      border: 2px solid #475569;
      border-top-color: #64748b;
      border-left-color: #64748b;
      border-bottom: 4px solid #0f172a;
      background: var(--surface-elevated);
      color: var(--text-primary);
      font-family: var(--font-en);
      font-size: 0.84rem;
      font-weight: 800;
      text-decoration: none;
      cursor: pointer;
      white-space: nowrap;
      transition: transform 0.08s ease, background-color 0.14s ease, border-color 0.14s ease;
    }

    .ctrl-btn:hover {
      background: #274063;
      border-top-color: #94a3b8;
      border-left-color: #94a3b8;
    }

    .ctrl-btn:active {
      transform: translateY(2px);
      border-bottom-width: 2px;
    }

    .ctrl-btn[aria-pressed="true"] {
      background: linear-gradient(180deg, #16a34a 0%, #15803d 100%);
      border-color: #86efac;
      border-bottom-color: #0e4a25;
      color: #ffffff;
    }

    .ctrl-btn.sound-btn[aria-pressed="true"] {
      background: linear-gradient(180deg, #f59e0b 0%, #d97706 100%);
      border-color: #fde68a;
      border-bottom-color: #78350f;
      color: #0b1320;
    }

    .ctrl-btn.chill-btn[aria-pressed="false"] {
      background: linear-gradient(180deg, #0284c7 0%, #0369a1 100%);
      border-color: #7dd3fc;
      border-bottom-color: #0c4a6e;
      color: #ffffff;
    }

    .back-link {
      background: linear-gradient(180deg, #334155, #1e293b);
      border-top-color: #64748b;
      padding-inline: 12px;
    }

    .pill-state {
      display: inline-block;
      padding: 1px 5px;
      border-radius: 4px;
      font-size: 0.7rem;
      letter-spacing: 0.04em;
      background: rgba(0, 0, 0, 0.34);
    }

    /* Main Layout */
    main {
      padding-block: 16px 36px;
      display: flex;
      flex-direction: column;
      gap: 14px;
    }

    /* Tier Selector Strip */
    .tier-bar {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 8px;
    }

    .tier-btn {
      position: relative;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 2px;
      min-height: 58px;
      padding: 8px 10px;
      border-radius: var(--radius-px);
      border: 2px solid #334155;
      border-top-color: #475569;
      border-bottom: 4px solid #09101a;
      background: var(--surface);
      color: var(--text-secondary);
      font-family: var(--font-en);
      cursor: pointer;
      text-align: center;
      transition: transform 0.08s ease, background-color 0.14s ease, border-color 0.14s ease;
    }

    .tier-btn:hover {
      background: var(--surface-elevated);
      color: var(--text-primary);
    }

    .tier-btn:active {
      transform: translateY(2px);
      border-bottom-width: 2px;
    }

    .tier-btn.active {
      background: linear-gradient(180deg, var(--wood-top) 0%, var(--wood-mid) 100%);
      border-color: #e6be98;
      border-bottom-color: var(--wood-dark);
      color: #ffffff;
      box-shadow: 0 0 0 2px rgba(252, 211, 77, 0.35);
    }

    .tier-btn[data-tier="2"].active {
      background: linear-gradient(180deg, #0ea5e9 0%, #0369a1 100%);
      border-color: #bae6fd;
      border-bottom-color: #0c4a6e;
      box-shadow: 0 0 0 2px rgba(125, 211, 252, 0.38);
    }

    .tier-btn[data-tier="3"].active {
      background: linear-gradient(180deg, #d97706 0%, #92400e 100%);
      border-color: #fde68a;
      border-bottom-color: #451a03;
      box-shadow: 0 0 0 2px rgba(251, 191, 36, 0.38);
    }

    .tier-label {
      font-size: 0.88rem;
      font-weight: 900;
      line-height: 1.2;
    }

    .tier-meta {
      font-size: 0.72rem;
      font-weight: 700;
      opacity: 0.92;
      line-height: 1.2;
    }

    /* HUD Stats Strip */
    .hud-strip {
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 8px;
      background: var(--surface-stone-dark);
      border: 2px solid #334155;
      border-top-color: #1e293b;
      border-radius: var(--radius-px);
      padding: 8px 12px;
      box-shadow: inset 0 2px 0 rgba(0, 0, 0, 0.35);
    }

    .hud-group {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 8px;
    }

    .hud-chip {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 5px 10px;
      border-radius: 5px;
      background: #0f1a2a;
      border: 2px solid #2b3c54;
      font-size: 0.82rem;
      font-weight: 800;
      color: var(--text-primary);
    }

    .hud-chip.score-chip {
      border-color: rgba(34, 197, 94, 0.55);
      color: var(--emerald-bright);
    }

    .hud-chip.streak-chip {
      border-color: rgba(245, 158, 11, 0.55);
      color: var(--amber-bright);
    }

    .hud-chip.ore-chip {
      border-color: rgba(56, 189, 248, 0.55);
      color: var(--ore-bright);
    }

    .mode-badge {
      padding: 4px 9px;
      border-radius: 5px;
      font-size: 0.74rem;
      font-weight: 900;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      background: var(--emerald-tint);
      border: 1px solid var(--emerald);
      color: var(--emerald-bright);
    }

    .mode-badge.rematch {
      background: var(--amber-tint);
      border-color: var(--amber);
      color: var(--amber-bright);
    }

    /* Blocky Progress Track */
    .progress-track {
      width: 100%;
      height: 12px;
      background: #0a121d;
      border: 2px solid #334155;
      border-radius: 4px;
      overflow: hidden;
    }

    .progress-fill {
      height: 100%;
      width: 0%;
      background: repeating-linear-gradient(
        90deg,
        #22c55e 0px,
        #22c55e 14px,
        #16a34a 14px,
        #16a34a 18px
      );
      transition: width 0.28s ease;
    }

    .progress-fill.tier-2 {
      background: repeating-linear-gradient(
        90deg,
        #38bdf8 0px,
        #38bdf8 14px,
        #0284c7 14px,
        #0284c7 18px
      );
    }

    .progress-fill.tier-3 {
      background: repeating-linear-gradient(
        90deg,
        #f59e0b 0px,
        #f59e0b 14px,
        #d97706 14px,
        #d97706 18px
      );
    }

    /* Optional Timer Fuse Bar */
    .timer-wrap {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 6px 10px;
      border-radius: var(--radius-px);
      background: #0d1624;
      border: 2px solid #1e3a5f;
    }

    .timer-label {
      font-size: 0.78rem;
      font-weight: 800;
      color: var(--ore-bright);
      min-width: 58px;
      font-variant-numeric: tabular-nums;
    }

    .timer-track {
      flex: 1;
      height: 10px;
      background: #172434;
      border: 1px solid #334155;
      border-radius: 4px;
      overflow: hidden;
    }

    .timer-fill {
      height: 100%;
      width: 100%;
      background: linear-gradient(90deg, #38bdf8, #22c55e);
      transition: width 0.1s linear, background-color 0.2s ease;
    }

    .timer-fill.low {
      background: linear-gradient(90deg, #ef4444, #f59e0b);
    }

    /* Main Stage Card */
    .stage-card {
      background: linear-gradient(180deg, #1b2c43 0%, #142234 100%);
      border: 3px solid #3b4f69;
      border-top-color: #5b7494;
      border-left-color: #506784;
      border-bottom: 6px solid #09101a;
      border-radius: var(--radius-card);
      padding: 18px;
      box-shadow: 0 12px 32px rgba(0, 0, 0, 0.45);
      display: flex;
      flex-direction: column;
      gap: 14px;
    }

    .stage-card.tier-1 {
      border-top-color: #c89362;
      border-color: #7d522c;
      border-bottom-color: #36200d;
      background: linear-gradient(180deg, #252020 0%, #182334 38%, #132030 100%);
    }

    .stage-card.tier-2 {
      border-color: #1e6087;
      border-top-color: #7dd3fc;
      border-bottom-color: #0b2c42;
      background: linear-gradient(180deg, #102436 0%, #122031 60%, #0d1826 100%);
    }

    .stage-card.tier-3 {
      border-color: #92400e;
      border-top-color: #fcd34d;
      border-bottom-color: #451a03;
      background: linear-gradient(180deg, #231d19 0%, #162234 45%, #111b2a 100%);
    }

    .stage-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      flex-wrap: wrap;
    }

    .stage-tag {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 5px 10px;
      border-radius: 5px;
      font-size: 0.78rem;
      font-weight: 900;
      letter-spacing: 0.03em;
      text-transform: uppercase;
      background: rgba(156, 107, 63, 0.25);
      border: 2px solid #c89362;
      color: #fde68a;
    }

    .stage-tag.ore-drop {
      background: var(--ore-tint);
      border-color: var(--ore-bright);
      color: #bae6fd;
      animation: orePulse 2.2s ease-in-out infinite;
    }

    .stage-tag.garden-drop {
      background: var(--emerald-tint);
      border-color: var(--emerald-bright);
      color: #bbf7d0;
    }

    .stage-tag.circuit-tag {
      background: var(--amber-tint);
      border-color: var(--amber-bright);
      color: #fde68a;
    }

    .type-badge {
      padding: 4px 10px;
      border-radius: 5px;
      font-size: 0.88rem;
      font-weight: 800;
      background: rgba(15, 23, 42, 0.75);
      border: 2px solid #475569;
      color: var(--emerald-bright);
    }

    /* Prompt Box */
    .prompt-box {
      background: #0d1726;
      border: 2px solid #334155;
      border-radius: var(--radius-px);
      padding: 14px 16px;
      text-align: center;
      box-shadow: inset 0 3px 0 rgba(0, 0, 0, 0.45);
    }

    .prompt-ar {
      margin: 0;
      font-size: clamp(1.22rem, 3.2vw, 1.56rem);
      font-weight: 800;
      color: #ffffff;
      line-height: 2;
      word-break: break-word;
    }

    .prompt-en {
      margin: 8px 0 0;
      font-size: 0.94rem;
      color: var(--text-secondary);
      line-height: 1.45;
    }

    /* TIER 1: Blocky Crafting Workbench Visual */
    .workbench-panel {
      background:
        repeating-linear-gradient(
          90deg,
          rgba(255, 255, 255, 0.03) 0px,
          rgba(255, 255, 255, 0.03) 2px,
          transparent 2px,
          transparent 24px
        ),
        linear-gradient(180deg, #6b4423 0%, #4e3118 100%);
      border: 3px solid #b3804e;
      border-bottom: 6px solid #2b1808;
      border-radius: var(--radius-px);
      padding: 14px 12px;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 10px;
      box-shadow: inset 0 2px 0 rgba(255, 232, 200, 0.2);
    }

    .workbench-header {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 0.78rem;
      font-weight: 900;
      letter-spacing: 0.05em;
      text-transform: uppercase;
      color: #fde68a;
    }

    .craft-grid {
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      flex-wrap: wrap;
      direction: rtl;
    }

    .voxel-slot {
      min-width: 112px;
      min-height: 76px;
      padding: 8px 12px;
      background: #232d3d;
      border: 3px solid #111827;
      border-bottom-color: #64748b;
      border-right-color: #475569;
      border-radius: 5px;
      box-shadow: inset 0 4px 0 rgba(0, 0, 0, 0.48);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      position: relative;
      transition: transform 0.2s ease, border-color 0.2s ease, background-color 0.2s ease;
    }

    .voxel-slot-label {
      font-family: var(--font-en);
      font-size: 0.66rem;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: #cbd5e1;
      direction: ltr;
      margin-bottom: 2px;
    }

    .voxel-slot-word {
      font-family: var(--font-ar);
      font-size: clamp(1.25rem, 3.6vw, 1.65rem);
      font-weight: 800;
      color: #f8fafc;
      line-height: 1.7;
    }

    .voxel-slot.base-slot {
      background: linear-gradient(180deg, #4b5563 0%, #374151 100%);
      border-color: #9ca3af;
      border-bottom-color: #1f2937;
    }

    .voxel-slot.ending-slot {
      border-style: dashed;
      border-color: #fcd34d;
      background: #1a2433;
      color: #fde68a;
    }

    .voxel-slot.ending-slot.filled-ok {
      border-style: solid;
      border-color: #86efac;
      background: linear-gradient(180deg, #16a34a 0%, #15803d 100%);
      animation: snapPop 0.34s cubic-bezier(0.22, 1, 0.36, 1);
    }

    .voxel-slot.ending-slot.filled-bad {
      border-style: solid;
      border-color: #fca5a5;
      background: linear-gradient(180deg, #dc2626 0%, #991b1b 100%);
      animation: blockShake 0.34s ease;
    }

    .voxel-slot.output-slot {
      min-width: 132px;
      background: #122030;
      border-color: #475569;
    }

    .voxel-slot.output-slot.crafted {
      background: linear-gradient(180deg, #0f766e 0%, #115e59 100%);
      border-color: #5eead4;
      box-shadow: 0 0 18px rgba(74, 222, 128, 0.35), inset 0 2px 0 rgba(255, 255, 255, 0.25);
      animation: snapPop 0.4s cubic-bezier(0.22, 1, 0.36, 1);
    }

    .craft-op {
      font-size: 1.5rem;
      font-weight: 900;
      color: #fde68a;
      text-shadow: 0 2px 0 #2b1808;
      user-select: none;
      direction: ltr;
    }

    /* TIER 2: Diamond-Style Ore Chamber */
    .ore-panel {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 16px;
      flex-wrap: wrap;
      background:
        linear-gradient(to right, rgba(56, 189, 248, 0.05) 1px, transparent 1px),
        linear-gradient(to bottom, rgba(56, 189, 248, 0.05) 1px, transparent 1px),
        linear-gradient(180deg, #0f1c2e 0%, #09121e 100%);
      background-size: 20px 20px, 20px 20px, auto;
      border: 3px solid #2b4560;
      border-bottom: 5px solid #050a12;
      border-radius: var(--radius-px);
      padding: 14px 16px;
    }

    .ore-svg-wrap {
      width: 112px;
      height: 112px;
      display: grid;
      place-items: center;
      transition: transform 0.25s ease;
    }

    .ore-svg-wrap.mined {
      animation: oreMineBurst 0.55s ease;
    }

    .ore-svg-wrap.missed {
      animation: blockShake 0.35s ease;
    }

    .ore-cracks {
      opacity: 0;
      transition: opacity 0.25s ease;
    }

    .ore-svg-wrap.mined .ore-cracks {
      opacity: 1;
    }

    .ore-word-card {
      background: #17273b;
      border: 3px solid var(--ore);
      border-bottom: 5px solid #075985;
      border-radius: var(--radius-px);
      padding: 10px 20px;
      text-align: center;
      min-width: 168px;
    }

    .ore-word-card.garden {
      border-color: var(--emerald);
      border-bottom-color: #14532d;
    }

    .ore-word-label {
      font-size: 0.7rem;
      font-weight: 900;
      letter-spacing: 0.05em;
      text-transform: uppercase;
      color: var(--ore-bright);
    }

    .ore-word-card.garden .ore-word-label {
      color: var(--emerald-bright);
    }

    .ore-word-ar {
      font-size: clamp(1.7rem, 4.5vw, 2.2rem);
      font-weight: 900;
      color: #ffffff;
      line-height: 1.75;
    }

    /* TIER 3: Energy Circuit Panel */
    .circuit-panel {
      background: #0b1420;
      border: 3px solid #78350f;
      border-top-color: #b45309;
      border-radius: var(--radius-px);
      padding: 12px 10px;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 6px;
    }

    .circuit-status-text {
      font-size: 0.74rem;
      font-weight: 900;
      letter-spacing: 0.05em;
      text-transform: uppercase;
      color: var(--amber-bright);
    }

    .circuit-status-text.powered {
      color: var(--emerald-bright);
    }

    .circuit-status-text.short {
      color: var(--danger-bright);
    }

    .circuit-svg {
      width: 100%;
      max-width: 680px;
      height: auto;
      display: block;
    }

    /* Answer Option Buttons */
    .options-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 10px;
    }

    .options-grid.tf-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    @media (max-width: 540px) {
      .options-grid:not(.tf-grid) {
        grid-template-columns: 1fr;
      }
      .craft-grid {
        flex-direction: column;
        gap: 4px;
      }
      .voxel-slot {
        width: 100%;
        max-width: 240px;
      }
      .tier-label {
        font-size: 0.78rem;
      }
      .tier-meta {
        display: none;
      }
    }

    .opt-btn {
      position: relative;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      min-height: 60px;
      padding: 10px 14px;
      border-radius: var(--radius-px);
      border: 2px solid #475569;
      border-top-color: #64748b;
      border-left-color: #64748b;
      border-bottom: 5px solid #09101a;
      background: linear-gradient(180deg, #233754 0%, #1a2a42 100%);
      color: var(--text-primary);
      cursor: pointer;
      text-align: center;
      transition: transform 0.08s ease, background-color 0.14s ease, border-color 0.14s ease;
    }

    .opt-btn:hover:not(:disabled) {
      background: linear-gradient(180deg, #2b4466 0%, #203452 100%);
      border-color: #93c5fd;
    }

    .opt-btn:active:not(:disabled) {
      transform: translateY(2px);
      border-bottom-width: 3px;
    }

    .opt-btn:disabled {
      cursor: default;
      opacity: 0.86;
    }

    .opt-btn.correct {
      background: linear-gradient(180deg, #16a34a 0%, #15803d 100%) !important;
      border-color: #86efac !important;
      border-bottom-color: #0e4a25 !important;
      color: #ffffff !important;
      opacity: 1 !important;
      box-shadow: 0 0 18px rgba(34, 197, 94, 0.32);
    }

    .opt-btn.wrong {
      background: linear-gradient(180deg, #dc2626 0%, #b91c1c 100%) !important;
      border-color: #fca5a5 !important;
      border-bottom-color: #7f1d1d !important;
      color: #ffffff !important;
      opacity: 1 !important;
      animation: blockShake 0.32s ease;
    }

    .opt-key {
      width: 28px;
      height: 28px;
      flex-shrink: 0;
      display: grid;
      place-items: center;
      border-radius: 4px;
      background: rgba(0, 0, 0, 0.32);
      border: 1px solid rgba(255, 255, 255, 0.2);
      font-size: 0.76rem;
      font-weight: 900;
      color: #cbd5e1;
      font-family: var(--font-en);
    }

    .opt-main {
      flex: 1;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 2px;
      min-width: 0;
    }

    .opt-ar {
      font-size: clamp(1.08rem, 2.8vw, 1.32rem);
      font-weight: 800;
      line-height: 1.85;
      color: inherit;
    }

    .opt-sub {
      font-size: 0.74rem;
      font-weight: 700;
      opacity: 0.85;
    }

    .opt-ending-chip {
      flex-shrink: 0;
      padding: 4px 9px;
      border-radius: 4px;
      background: rgba(245, 158, 11, 0.2);
      border: 2px solid #fbbf24;
      color: #fde68a;
      font-size: 1rem;
      font-weight: 900;
      line-height: 1.6;
    }

    .opt-btn.correct .opt-ending-chip {
      background: rgba(255, 255, 255, 0.2);
      border-color: #bbf7d0;
      color: #ffffff;
    }

    /* Feedback Live Region */
    .feedback-box {
      border-radius: var(--radius-px);
      padding: 14px 16px;
      border: 2px solid #334155;
      background: #0d1726;
      display: flex;
      flex-direction: column;
      gap: 8px;
      min-height: 48px;
    }

    .feedback-box.empty {
      display: none;
    }

    .feedback-box.ok {
      border-color: var(--emerald);
      background: linear-gradient(180deg, rgba(22, 163, 74, 0.2), rgba(11, 19, 32, 0.92));
    }

    .feedback-box.bad {
      border-color: var(--amber);
      background: linear-gradient(180deg, rgba(245, 158, 11, 0.18), rgba(11, 19, 32, 0.95));
    }

    .feedback-title {
      margin: 0;
      font-size: 1.04rem;
      font-weight: 900;
      display: flex;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
    }

    .feedback-box.ok .feedback-title {
      color: var(--emerald-bright);
    }

    .feedback-box.bad .feedback-title {
      color: var(--amber-bright);
    }

    .feedback-ar-fix {
      margin: 0;
      font-size: 1.02rem;
      font-weight: 700;
      color: #f8fafc;
    }

    .feedback-hint {
      margin: 0;
      font-size: 0.94rem;
      line-height: 1.55;
      color: var(--text-primary);
    }

    .stage-footer {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      flex-wrap: wrap;
      padding-top: 4px;
      border-top: 2px solid rgba(148, 163, 184, 0.15);
    }

    .cite {
      font-size: 0.78rem;
      color: var(--text-muted);
      font-weight: 600;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      flex-wrap: wrap;
    }

    .cite-verified {
      display: inline-block;
      padding: 1px 6px;
      border-radius: 4px;
      background: rgba(34, 197, 94, 0.16);
      border: 1px solid rgba(74, 222, 128, 0.45);
      color: var(--emerald-bright);
      font-size: 0.7rem;
      font-weight: 800;
    }

    .next-btn {
      min-height: 50px;
      padding: 10px 22px;
      border-radius: var(--radius-px);
      border: 2px solid #86efac;
      border-bottom: 4px solid #14532d;
      background: linear-gradient(180deg, #22c55e 0%, #16a34a 100%);
      color: #052e16;
      font-family: var(--font-en);
      font-size: 0.96rem;
      font-weight: 900;
      cursor: pointer;
      white-space: nowrap;
    }

    .next-btn:hover {
      background: linear-gradient(180deg, #4ade80 0%, #22c55e 100%);
    }

    .next-btn:active {
      transform: translateY(2px);
      border-bottom-width: 2px;
    }

    /* Summary Card */
    .summary-card {
      background: linear-gradient(180deg, #1b2c43 0%, #111c2b 100%);
      border: 3px solid var(--amber-bright);
      border-bottom: 6px solid #78350f;
      border-radius: var(--radius-card);
      padding: 22px 18px;
      display: flex;
      flex-direction: column;
      gap: 16px;
      text-align: center;
      box-shadow: 0 14px 36px rgba(0, 0, 0, 0.5);
    }

    .summary-title {
      margin: 0;
      font-size: clamp(1.35rem, 3.6vw, 1.85rem);
      font-weight: 900;
      color: var(--amber-bright);
    }

    .summary-sub {
      margin: 0;
      color: var(--text-secondary);
      font-size: 0.96rem;
    }

    .summary-stats {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 10px;
    }

    @media (max-width: 560px) {
      .summary-stats {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
    }

    .stat-tile {
      background: #0d1726;
      border: 2px solid #334155;
      border-radius: var(--radius-px);
      padding: 12px 8px;
    }

    .stat-val {
      font-size: 1.45rem;
      font-weight: 900;
      color: var(--text-primary);
    }

    .stat-val.emerald { color: var(--emerald-bright); }
    .stat-val.ore { color: var(--ore-bright); }
    .stat-val.amber { color: var(--amber-bright); }

    .stat-lbl {
      font-size: 0.74rem;
      font-weight: 800;
      text-transform: uppercase;
      color: var(--text-muted);
      letter-spacing: 0.04em;
    }

    .badges-section {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .badges-heading {
      margin: 0;
      font-size: 0.84rem;
      font-weight: 900;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: var(--text-secondary);
    }

    .badges-grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 8px;
    }

    @media (max-width: 560px) {
      .badges-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
    }

    .badge-tile {
      padding: 10px 8px;
      border-radius: var(--radius-px);
      border: 2px solid #334155;
      background: #0c1420;
      opacity: 0.5;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 3px;
    }

    .badge-tile.earned {
      opacity: 1;
      border-color: var(--amber-bright);
      background: linear-gradient(180deg, rgba(245, 158, 11, 0.2), rgba(15, 23, 42, 0.92));
      box-shadow: 0 0 14px rgba(245, 158, 11, 0.22);
    }

    .badge-icon {
      font-size: 1.35rem;
    }

    .badge-name {
      font-size: 0.78rem;
      font-weight: 900;
      color: var(--text-primary);
    }

    .badge-desc {
      font-size: 0.68rem;
      color: var(--text-muted);
      line-height: 1.3;
    }

    .summary-actions {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      flex-wrap: wrap;
    }

    .action-btn {
      min-height: 52px;
      padding: 10px 18px;
      border-radius: var(--radius-px);
      border: 2px solid #64748b;
      border-bottom: 4px solid #09101a;
      background: var(--surface-elevated);
      color: var(--text-primary);
      font-family: var(--font-en);
      font-size: 0.94rem;
      font-weight: 900;
      cursor: pointer;
      text-decoration: none;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
    }

    .action-btn.primary {
      background: linear-gradient(180deg, #f59e0b 0%, #d97706 100%);
      border-color: #fde68a;
      border-bottom-color: #78350f;
      color: #0b1320;
    }

    .action-btn.emerald {
      background: linear-gradient(180deg, #22c55e 0%, #16a34a 100%);
      border-color: #86efac;
      border-bottom-color: #14532d;
      color: #052e16;
    }

    /* Field Manual Drawer (Unscored Reference) */
    .manual-drawer {
      background: var(--surface-stone-dark);
      border: 2px solid #334155;
      border-radius: var(--radius-px);
      overflow: hidden;
    }

    .manual-summary {
      list-style: none;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      flex-wrap: wrap;
      min-height: 48px;
      padding: 10px 14px;
      cursor: pointer;
      font-weight: 800;
      font-size: 0.9rem;
      color: var(--text-secondary);
      background: var(--surface);
    }

    .manual-summary::-webkit-details-marker {
      display: none;
    }

    .manual-body {
      padding: 12px 14px;
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(175px, 1fr));
      gap: 8px;
      border-top: 2px solid #2b3b52;
    }

    .manual-card {
      background: #0d1726;
      border: 2px solid #2a3a50;
      border-radius: 5px;
      padding: 8px 10px;
      text-align: center;
    }

    .manual-pair {
      font-size: 1.05rem;
      font-weight: 800;
      color: var(--text-primary);
    }

    .manual-cite {
      font-size: 0.7rem;
      color: var(--text-muted);
      margin-top: 3px;
    }

    footer {
      text-align: center;
      font-size: 0.78rem;
      color: var(--text-muted);
      padding-bottom: 24px;
    }

    /* Animations */
    @keyframes snapPop {
      0% { transform: scale(0.88); }
      55% { transform: scale(1.07); }
      100% { transform: scale(1); }
    }

    @keyframes blockShake {
      0%, 100% { transform: translateX(0); }
      22% { transform: translateX(-6px); }
      52% { transform: translateX(6px); }
      78% { transform: translateX(-3px); }
    }

    @keyframes orePulse {
      0%, 100% { box-shadow: 0 0 0 rgba(56, 189, 248, 0); }
      50% { box-shadow: 0 0 14px rgba(56, 189, 248, 0.45); }
    }

    @keyframes oreMineBurst {
      0% { transform: scale(1) rotate(0deg); }
      30% { transform: scale(1.12) rotate(-5deg); filter: brightness(1.4); }
      65% { transform: scale(0.95) rotate(4deg); filter: brightness(1.25); }
      100% { transform: scale(1) rotate(0deg); filter: brightness(1); }
    }

    @keyframes circuitPulse {
      0% { stroke-dashoffset: 24; }
      100% { stroke-dashoffset: 0; }
    }

    .circuit-line-active {
      stroke-dasharray: 8 4;
      animation: circuitPulse 0.7s linear infinite;
    }

    @media (prefers-reduced-motion: reduce) {
      *, *::before, *::after {
        animation-duration: 0.01ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: 0.01ms !important;
      }
    }
  </style>
</head>
<body>
  <header class="topbar">
    <div class="container topbar-inner">
      <div class="top-left">
        <a href="index.html" class="ctrl-btn back-link" aria-label="Back to Games Hub">
          <span aria-hidden="true">←</span> Hub
        </a>
        <div class="brand">
          <div class="brand-icon" aria-hidden="true">
            <svg width="28" height="28" viewBox="0 0 28 28" style="direction: ltr;" aria-hidden="true">
              <rect x="4" y="4" width="20" height="20" fill="#7d522c" stroke="#2f1c0b" stroke-width="2"/>
              <rect x="6" y="6" width="5" height="5" fill="#d2a679"/>
              <rect x="13" y="6" width="5" height="5" fill="#b3804e"/>
              <rect x="6" y="13" width="5" height="5" fill="#4ade80"/>
              <rect x="13" y="13" width="5" height="5" fill="#38bdf8"/>
              <rect x="18" y="18" width="4" height="4" fill="#fcd34d"/>
            </svg>
          </div>
          <div class="brand-text">
            <h1 class="brand-title">Blocky Plural Workbench</h1>
            <span class="brand-sub ar" lang="ar" dir="rtl">المفرد والمثنى والجمع</span>
          </div>
        </div>
      </div>

      <div class="toolbar" role="group" aria-label="Game Settings">
        <button type="button" id="soundToggle" class="ctrl-btn sound-btn" aria-pressed="false">
          <span aria-hidden="true">🔊</span> SFX <span class="pill-state" id="soundState">OFF</span>
        </button>
        <button type="button" id="chillToggle" class="ctrl-btn chill-btn" aria-pressed="true">
          <span aria-hidden="true">🧊</span> Chill <span class="pill-state" id="chillState">ON</span>
        </button>
        <button type="button" id="transToggle" class="ctrl-btn" aria-pressed="true">
          <span aria-hidden="true">🌐</span> Hints <span class="pill-state" id="transState">ON</span>
        </button>
      </div>
    </div>
  </header>

  <main class="container">
    <!-- Tier Selector -->
    <nav class="tier-bar" aria-label="Difficulty Tiers">
      <button type="button" class="tier-btn active" data-tier="1" aria-pressed="true">
        <span class="tier-label">1 · Crafting Table <span class="tier-check" id="check-1" aria-hidden="true"></span></span>
        <span class="tier-meta">Warm-Up · 10 Blocks</span>
      </button>
      <button type="button" class="tier-btn" data-tier="2" aria-pressed="false">
        <span class="tier-label">2 · Diamond-Style Ore <span class="tier-check" id="check-2" aria-hidden="true"></span></span>
        <span class="tier-meta">Core · 12 Plurals</span>
      </button>
      <button type="button" class="tier-btn" data-tier="3" aria-pressed="false">
        <span class="tier-label">3 · Energy Circuit <span class="tier-check" id="check-3" aria-hidden="true"></span></span>
        <span class="tier-meta">Boss · 8 Circuits</span>
      </button>
    </nav>

    <!-- HUD Score / Streak / Ore Status -->
    <section class="hud-strip" role="status" aria-label="Round Scoreboard">
      <div class="hud-group">
        <span class="hud-chip score-chip">⭐ Score: <span data-testid="score" id="scoreVal">0</span></span>
        <span class="hud-chip streak-chip">🔥 Streak: <span data-testid="streak" id="streakVal">0</span></span>
        <span class="hud-chip ore-chip">💎 Ore: <span id="oreVal">0</span></span>
      </div>
      <div class="hud-group">
        <span class="mode-badge" id="modeBadge">Warm-Up</span>
        <span class="hud-chip" id="progressLabel">1 / 10</span>
      </div>
      <div class="progress-track" aria-hidden="true">
        <div class="progress-fill" id="progressFill"></div>
      </div>
    </section>

    <!-- Optional Timed Mode Fuse Bar (only when Chill is OFF) -->
    <div class="timer-wrap" id="timerWrap" hidden>
      <span class="timer-label" id="timerLabel">⏱ 25s</span>
      <div class="timer-track" aria-hidden="true">
        <div class="timer-fill" id="timerFill"></div>
      </div>
    </div>

    <!-- Active Question Workbench Card -->
    <section class="stage-card tier-1" id="stageCard" aria-label="Question Workbench">
      <div class="stage-head">
        <span class="stage-tag" id="stageTag">🪵 Crafting Workbench</span>
        <span class="type-badge ar" id="typeBadge" lang="ar" dir="rtl">جمع مذكر سالم</span>
      </div>

      <div class="prompt-box">
        <p class="prompt-ar ar" id="promptAr" lang="ar" dir="rtl"></p>
        <p class="prompt-en trans" id="promptEn"></p>
      </div>

      <!-- Visual Mechanic Slot (Swapped cleanly by Tier/Subtype) -->
      <div id="visualSlot"></div>

      <!-- Options Grid -->
      <div class="options-grid" id="optionsGrid" role="group" aria-label="Answer Choices"></div>

      <!-- Live Feedback & Hint Region -->
      <div class="feedback-box empty" id="feedbackBox" aria-live="polite">
        <p class="feedback-title" id="feedbackTitle"></p>
        <p class="feedback-ar-fix ar" id="feedbackArFix" lang="ar" dir="rtl" hidden></p>
        <p class="feedback-hint trans" id="feedbackHint"></p>
      </div>

      <!-- Footer: Visible Source Citation + Next Button -->
      <div class="stage-footer">
        <small class="cite" id="citeLabel"></small>
        <button type="button" class="next-btn" id="nextBtn" hidden>Next Block →</button>
      </div>
    </section>

    <!-- End-of-Round Summary Card -->
    <section class="summary-card" id="summaryCard" hidden aria-label="Round Summary">
      <h2 class="summary-title" id="summaryTitle">Workbench Cleared!</h2>
      <p class="summary-sub" id="summarySub">Great crafting! Check your stats and badges below.</p>

      <div class="summary-stats">
        <div class="stat-tile">
          <div class="stat-val emerald" id="sumScore">0</div>
          <div class="stat-lbl">Score</div>
        </div>
        <div class="stat-tile">
          <div class="stat-val" id="sumAcc">0%</div>
          <div class="stat-lbl">Accuracy</div>
        </div>
        <div class="stat-tile">
          <div class="stat-val ore" id="sumOre">0</div>
          <div class="stat-lbl">Ore Mined</div>
        </div>
        <div class="stat-tile">
          <div class="stat-val amber" id="sumStreak">0</div>
          <div class="stat-lbl">Best Streak</div>
        </div>
      </div>

      <div class="badges-section">
        <h3 class="badges-heading">Workbench Badges</h3>
        <div class="badges-grid" id="badgesGrid"></div>
      </div>

      <div class="summary-actions">
        <button type="button" class="action-btn primary" id="rematchBtn" hidden>🔁 Rematch Missed</button>
        <button type="button" class="action-btn emerald" id="nextTierBtn">Next Tier →</button>
        <button type="button" class="action-btn" id="playAgainBtn">↻ Play Again</button>
        <a href="index.html" class="action-btn">← Hub</a>
      </div>
    </section>

    <!-- Optional Unscored Field Manual (10 Verified Singulars) -->
    <details class="manual-drawer">
      <summary class="manual-summary">
        <span>📘 Field Manual: 10 Verified Singulars (<span class="ar" lang="ar" dir="rtl">المفرد</span>)</span>
        <span class="trans" style="font-size:0.78rem;opacity:0.85;">Unscored Reference</span>
      </summary>
      <div class="manual-body" id="manualBody"></div>
    </details>
  </main>

  <footer>
    Blocky Plural Workbench · Grade 5 Arabic Practice · Works 100% offline
  </footer>

  <script>
    (function () {
      "use strict";

      // === VERIFIED ITEM BANK (30 Items — verbatim from verified image inspection) ===
      const ITEMS = __ITEMS_JSON__;
      const SINGULARS = __SINGULARS_JSON__;

      const STORAGE_KEY = "kids_games_v1_plural-crafting";
      const TIER_NAMES = {
        1: "Warm-Up",
        2: "Core",
        3: "Boss"
      };
      const TIER_TIME_LIMIT = 25;

      const BADGE_DEFS = [
        { id: "first_craft", icon: "🪵", name: "First Craft", desc: "Finish any round" },
        { id: "streak_3", icon: "🔥", name: "Triple Streak", desc: "3 right in a row" },
        { id: "ore_hunter", icon: "💎", name: "Ore Hunter", desc: "Mine 3+ Diamond-Style Ores" },
        { id: "circuit_master", icon: "⚡", name: "Circuit Master", desc: "75%+ on Tier 3 Boss" },
        { id: "boss_clear", icon: "👑", name: "Boss Clear", desc: "Complete Tier 3" },
        { id: "rematch_hero", icon: "🛡️", name: "Rematch Hero", desc: "Complete a Rematch round" }
      ];

      // Circuit node labels strictly derived from each Tier 3 item's own prompt/options/hint
      const CIRCUIT_NODES = {
        "g2-t3-01": ["اشترى", "التلاميذُ", "أقلامًا"],
        "g2-t3-02": ["حمَلَ", "الأولادُ", "كتبًا"],
        "g2-t3-03": ["رأينا", "البحارَ"],
        "g2-t3-04": ["لوّنَ", "الفنَّانون", "اللوحاتِ"],
        "g2-t3-05": ["حضرَ", "التلاميذُ", "المدرسةِ"],
        "g2-t3-06": ["الفتيات", "المهذبات"],
        "g2-t3-07": ["المعلمات", "ـاتِ"],
        "g2-t3-08": ["ـَيْنِ", "ـينَ", "الياء"]
      };

      const CIRCUIT_TAGS = {
        "g2-t3-01": ["Verb (sing.)", "Subject (pl.)", "Object (pl.)"],
        "g2-t3-02": ["Verb (sing.)", "Subject (pl.)", "Object (pl.)"],
        "g2-t3-03": ["Verb+Pron.", "Object (pl.)"],
        "g2-t3-04": ["Verb (sing.)", "Subject ـون", "Object ـاتِ"],
        "g2-t3-05": ["Verb (sing.)", "Subject (pl.)", "Stays sing."],
        "g2-t3-06": ["Noun ـات", "Adj. ـات"],
        "g2-t3-07": ["Fem. Plural", "Object Sign"],
        "g2-t3-08": ["Dual", "Masc. Plural", "Acc. Sign"]
      };

      // === SAFE STORAGE ===
      function defaultSave() {
        return {
          bestScore: 0,
          bestAccuracy: 0,
          tiersCompleted: [false, false, false],
          badges: [],
          streakBest: 0,
          totalPlayed: 0,
          lastPlayed: todayISO()
        };
      }

      function todayISO() {
        const d = new Date();
        const y = d.getFullYear();
        const m = String(d.getMonth() + 1).padStart(2, "0");
        const day = String(d.getDate()).padStart(2, "0");
        return y + "-" + m + "-" + day;
      }

      function loadSave() {
        try {
          const raw = window.localStorage.getItem(STORAGE_KEY);
          if (!raw) return defaultSave();
          const parsed = JSON.parse(raw);
          const base = defaultSave();
          return {
            bestScore: Number.isFinite(parsed.bestScore) ? parsed.bestScore : 0,
            bestAccuracy: Number.isFinite(parsed.bestAccuracy) ? parsed.bestAccuracy : 0,
            tiersCompleted: Array.isArray(parsed.tiersCompleted) && parsed.tiersCompleted.length === 3
              ? parsed.tiersCompleted.map(Boolean)
              : [false, false, false],
            badges: Array.isArray(parsed.badges) ? parsed.badges.filter(b => typeof b === "string") : [],
            streakBest: Number.isFinite(parsed.streakBest) ? parsed.streakBest : 0,
            totalPlayed: Number.isFinite(parsed.totalPlayed) ? parsed.totalPlayed : 0,
            lastPlayed: typeof parsed.lastPlayed === "string" ? parsed.lastPlayed : base.lastPlayed
          };
        } catch (e) {
          return defaultSave();
        }
      }

      function writeSave(data) {
        try {
          window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
        } catch (e) {
          // Ignore storage failures safely in restricted offline contexts.
        }
      }

      let save = loadSave();

      // === WEB AUDIO API SYNTH (OFF by default) ===
      let audioCtx = null;
      function getCtx() {
        if (!state.soundOn) return null;
        try {
          if (!audioCtx) {
            const Ctx = window.AudioContext || window.webkitAudioContext;
            if (!Ctx) return null;
            audioCtx = new Ctx();
          }
          if (audioCtx.state === "suspended") {
            audioCtx.resume().catch(function () {});
          }
          return audioCtx;
        } catch (e) {
          return null;
        }
      }

      function playTone(freq, dur, type, vol, slideTo) {
        const ctx = getCtx();
        if (!ctx) return;
        try {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = type || "square";
          const now = ctx.currentTime;
          osc.frequency.setValueAtTime(freq, now);
          if (slideTo) {
            osc.frequency.exponentialRampToValueAtTime(slideTo, now + dur);
          }
          gain.gain.setValueAtTime(vol || 0.08, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now);
          osc.stop(now + dur + 0.02);
        } catch (e) {}
      }

      const sfx = {
        clack: function () {
          playTone(220, 0.06, "triangle", 0.08, 120);
        },
        craftOk: function () {
          playTone(392, 0.09, "square", 0.06);
          setTimeout(function () { playTone(523.25, 0.1, "square", 0.06); }, 70);
          setTimeout(function () { playTone(659.25, 0.14, "triangle", 0.09); }, 140);
        },
        oreMine: function () {
          playTone(587.33, 0.08, "triangle", 0.08);
          setTimeout(function () { playTone(880, 0.09, "sine", 0.09); }, 65);
          setTimeout(function () { playTone(1174.66, 0.18, "sine", 0.08); }, 135);
        },
        circuitPower: function () {
          playTone(261.63, 0.18, "sawtooth", 0.05, 523.25);
          setTimeout(function () { playTone(783.99, 0.2, "triangle", 0.09); }, 160);
        },
        miss: function () {
          playTone(170, 0.16, "triangle", 0.1, 105);
        },
        fanfare: function () {
          playTone(523.25, 0.1, "triangle", 0.08);
          setTimeout(function () { playTone(659.25, 0.1, "triangle", 0.08); }, 95);
          setTimeout(function () { playTone(783.99, 0.12, "triangle", 0.08); }, 190);
          setTimeout(function () { playTone(1046.5, 0.25, "square", 0.06); }, 290);
        }
      };

      // === GAME STATE ===
      const state = {
        tier: 1,
        deck: [],
        index: 0,
        score: 0,
        streak: 0,
        bestRoundStreak: 0,
        correctCount: 0,
        oreMined: 0,
        missedIds: [],
        isRematch: false,
        locked: false,
        advancing: false,
        soundOn: false,
        chillOn: true,
        transOn: true,
        timerId: null,
        timeLeft: TIER_TIME_LIMIT,
        currentChoices: []
      };

      // === DOM REFERENCES ===
      const el = {
        soundToggle: document.getElementById("soundToggle"),
        soundState: document.getElementById("soundState"),
        chillToggle: document.getElementById("chillToggle"),
        chillState: document.getElementById("chillState"),
        transToggle: document.getElementById("transToggle"),
        transState: document.getElementById("transState"),
        tierBtns: Array.prototype.slice.call(document.querySelectorAll(".tier-btn")),
        scoreVal: document.getElementById("scoreVal"),
        streakVal: document.getElementById("streakVal"),
        oreVal: document.getElementById("oreVal"),
        modeBadge: document.getElementById("modeBadge"),
        progressLabel: document.getElementById("progressLabel"),
        progressFill: document.getElementById("progressFill"),
        timerWrap: document.getElementById("timerWrap"),
        timerLabel: document.getElementById("timerLabel"),
        timerFill: document.getElementById("timerFill"),
        stageCard: document.getElementById("stageCard"),
        stageTag: document.getElementById("stageTag"),
        typeBadge: document.getElementById("typeBadge"),
        promptAr: document.getElementById("promptAr"),
        promptEn: document.getElementById("promptEn"),
        visualSlot: document.getElementById("visualSlot"),
        optionsGrid: document.getElementById("optionsGrid"),
        feedbackBox: document.getElementById("feedbackBox"),
        feedbackTitle: document.getElementById("feedbackTitle"),
        feedbackArFix: document.getElementById("feedbackArFix"),
        feedbackHint: document.getElementById("feedbackHint"),
        citeLabel: document.getElementById("citeLabel"),
        nextBtn: document.getElementById("nextBtn"),
        summaryCard: document.getElementById("summaryCard"),
        summaryTitle: document.getElementById("summaryTitle"),
        summarySub: document.getElementById("summarySub"),
        sumScore: document.getElementById("sumScore"),
        sumAcc: document.getElementById("sumAcc"),
        sumOre: document.getElementById("sumOre"),
        sumStreak: document.getElementById("sumStreak"),
        badgesGrid: document.getElementById("badgesGrid"),
        rematchBtn: document.getElementById("rematchBtn"),
        nextTierBtn: document.getElementById("nextTierBtn"),
        playAgainBtn: document.getElementById("playAgainBtn"),
        manualBody: document.getElementById("manualBody")
      };

      // === HELPERS ===
      function renderBidiText(container, text) {
        container.textContent = "";
        if (!text) return;
        const re = /(«[^»]*[\u0600-\u06FF][^»]*»|[\u0600-\u06FF\u0640\u064B-\u065F\u0670]+(?:\s+[\u0600-\u06FF\u0640\u064B-\u065F\u0670]+)*)/g;
        let last = 0;
        let match;
        while ((match = re.exec(text)) !== null) {
          if (match.index > last) {
            container.appendChild(document.createTextNode(text.slice(last, match.index)));
          }
          const span = document.createElement("span");
          span.className = "ar";
          span.setAttribute("lang", "ar");
          span.setAttribute("dir", "rtl");
          span.textContent = match[0];
          container.appendChild(span);
          last = match.index + match[0].length;
        }
        if (last < text.length) {
          container.appendChild(document.createTextNode(text.slice(last)));
        }
      }

      function shuffle(arr) {
        const copy = arr.slice();
        for (let i = copy.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          const tmp = copy[i];
          copy[i] = copy[j];
          copy[j] = tmp;
        }
        return copy;
      }

      function formatCite(item) {
        const parts = [item.sourceLabel];
        if (!/PDF\s*\d+/i.test(item.sourceLabel)) {
          parts.push("PDF " + item.pdf);
        }
        if (item.printed !== null && item.printed !== undefined && item.sourceLabel.indexOf("pr." + item.printed) === -1) {
          parts.push("printed " + item.printed);
        }
        return parts.join(" · ");
      }

      function renderTierChecks() {
        for (let t = 1; t <= 3; t++) {
          const mark = document.getElementById("check-" + t);
          if (mark) {
            mark.textContent = save.tiersCompleted[t - 1] ? "✓" : "";
          }
        }
      }

      function updateHUD() {
        el.scoreVal.textContent = String(state.score);
        el.streakVal.textContent = String(state.streak);
        el.oreVal.textContent = String(state.oreMined);

        const total = state.deck.length || 1;
        const shownIdx = Math.min(state.index + 1, total);
        el.progressLabel.textContent = shownIdx + " / " + total;
        const pct = state.deck.length ? Math.round((state.index / total) * 100) : 0;
        el.progressFill.style.width = pct + "%";
        el.progressFill.className = "progress-fill tier-" + state.tier;

        el.modeBadge.textContent = state.isRematch ? "Rematch Round" : TIER_NAMES[state.tier];
        el.modeBadge.classList.toggle("rematch", state.isRematch);

        el.tierBtns.forEach(function (btn) {
          const isAct = Number(btn.dataset.tier) === state.tier;
          btn.classList.toggle("active", isAct);
          btn.setAttribute("aria-pressed", isAct ? "true" : "false");
        });
      }

      function clearTimer() {
        if (state.timerId !== null) {
          clearInterval(state.timerId);
          state.timerId = null;
        }
      }

      function startTimer() {
        clearTimer();
        if (state.chillOn || state.locked || !el.summaryCard.hidden) {
          el.timerWrap.hidden = true;
          return;
        }
        state.timeLeft = TIER_TIME_LIMIT;
        el.timerWrap.hidden = false;
        el.timerLabel.textContent = "⏱ " + state.timeLeft + "s";
        el.timerFill.style.width = "100%";
        el.timerFill.classList.remove("low");

        const startMs = Date.now();
        state.timerId = setInterval(function () {
          if (state.locked || state.chillOn) {
            clearTimer();
            return;
          }
          const elapsed = (Date.now() - startMs) / 1000;
          const remaining = Math.max(0, TIER_TIME_LIMIT - elapsed);
          state.timeLeft = Math.ceil(remaining);
          const pct = (remaining / TIER_TIME_LIMIT) * 100;
          el.timerLabel.textContent = "⏱ " + state.timeLeft + "s";
          el.timerFill.style.width = pct + "%";
          el.timerFill.classList.toggle("low", remaining <= 7);
          if (remaining <= 0) {
            clearTimer();
            handleTimeout();
          }
        }, 120);
      }

      // === VISUAL MECHANIC RENDERERS ===
      function buildCraftingVisual(item) {
        const panel = document.createElement("div");
        panel.className = "workbench-panel";

        const head = document.createElement("div");
        head.className = "workbench-header";
        head.innerHTML =
          '<svg width="20" height="20" viewBox="0 0 20 20" style="direction: ltr;" aria-hidden="true">' +
          '<rect x="2" y="2" width="16" height="16" fill="#9c6b3f" stroke="#2b1808" stroke-width="2"/>' +
          '<rect x="4" y="4" width="4" height="4" fill="#fde68a"/>' +
          '<rect x="11" y="4" width="4" height="4" fill="#4ade80"/>' +
          '<rect x="4" y="11" width="11" height="4" fill="#5c381b"/>' +
          '</svg>' +
          '<span>Combine Base Block + Ending Block</span>';
        panel.appendChild(head);

        const grid = document.createElement("div");
        grid.className = "craft-grid";

        const baseSlot = document.createElement("div");
        baseSlot.className = "voxel-slot base-slot";
        baseSlot.innerHTML =
          '<span class="voxel-slot-label">Base Word Block</span>' +
          '<span class="voxel-slot-word ar" lang="ar" dir="rtl"></span>';
        baseSlot.querySelector(".voxel-slot-word").textContent = item.baseWord || "";

        const plus = document.createElement("span");
        plus.className = "craft-op";
        plus.setAttribute("aria-hidden", "true");
        plus.textContent = "+";

        const endSlot = document.createElement("div");
        endSlot.className = "voxel-slot ending-slot";
        endSlot.id = "craftEndSlot";
        endSlot.innerHTML =
          '<span class="voxel-slot-label">Ending Block</span>' +
          '<span class="voxel-slot-word ar" lang="ar" dir="rtl" id="craftEndText">؟</span>';

        const eq = document.createElement("span");
        eq.className = "craft-op";
        eq.setAttribute("aria-hidden", "true");
        eq.textContent = "=";

        const outSlot = document.createElement("div");
        outSlot.className = "voxel-slot output-slot";
        outSlot.id = "craftOutSlot";
        outSlot.innerHTML =
          '<span class="voxel-slot-label">Crafted Output</span>' +
          '<span class="voxel-slot-word ar" lang="ar" dir="rtl" id="craftOutText">...</span>';

        grid.appendChild(baseSlot);
        grid.appendChild(plus);
        grid.appendChild(endSlot);
        grid.appendChild(eq);
        grid.appendChild(outSlot);
        panel.appendChild(grid);

        return panel;
      }

      function buildOreVisual(item) {
        const isOre = Boolean(item.oreBonus);
        const panel = document.createElement("div");
        panel.className = "ore-panel";

        const svgWrap = document.createElement("div");
        svgWrap.className = "ore-svg-wrap";
        svgWrap.id = "oreSvgWrap";

        if (isOre) {
          svgWrap.innerHTML =
            '<svg width="104" height="104" viewBox="0 0 104 104" style="direction: ltr;" role="img" aria-label="Diamond-Style Ore Block">' +
            '<rect x="10" y="10" width="84" height="84" rx="6" fill="#334155" stroke="#0f172a" stroke-width="5"/>' +
            '<rect x="14" y="14" width="76" height="10" fill="#475569"/>' +
            '<rect x="14" y="80" width="76" height="10" fill="#1e293b"/>' +
            '<rect x="20" y="24" width="22" height="22" fill="#1e293b"/>' +
            '<rect x="60" y="54" width="20" height="20" fill="#1e293b"/>' +
            '<polygon points="34,26 48,22 52,36 38,44 26,38" fill="#38bdf8" stroke="#e0f2fe" stroke-width="2"/>' +
            '<polygon points="62,28 76,32 72,48 56,42" fill="#7dd3fc" stroke="#0284c7" stroke-width="2"/>' +
            '<polygon points="28,58 46,56 42,74 26,70" fill="#0ea5e9" stroke="#bae6fd" stroke-width="2"/>' +
            '<polygon points="56,62 72,58 78,74 62,78" fill="#38bdf8" stroke="#e0f2fe" stroke-width="2"/>' +
            '<rect x="34" y="28" width="6" height="6" fill="#ffffff"/>' +
            '<rect x="64" y="64" width="5" height="5" fill="#ffffff"/>' +
            '<g class="ore-cracks" stroke="#f8fafc" stroke-width="3" fill="none">' +
            '<polyline points="20,20 42,46 36,64 60,82"/>' +
            '<polyline points="42,46 68,36 82,42"/>' +
            '<polyline points="52,18 48,40"/>' +
            '</g>' +
            '</svg>';
        } else {
          svgWrap.innerHTML =
            '<svg width="104" height="104" viewBox="0 0 104 104" style="direction: ltr;" role="img" aria-label="Emerald Garden Block">' +
            '<rect x="10" y="10" width="84" height="84" rx="6" fill="#5c3d22" stroke="#241509" stroke-width="5"/>' +
            '<rect x="14" y="14" width="76" height="24" fill="#22c55e"/>' +
            '<rect x="14" y="34" width="16" height="12" fill="#16a34a"/>' +
            '<rect x="40" y="34" width="22" height="14" fill="#16a34a"/>' +
            '<rect x="74" y="34" width="16" height="10" fill="#16a34a"/>' +
            '<polygon points="52,48 68,62 52,78 36,62" fill="#4ade80" stroke="#dcfce7" stroke-width="2.5"/>' +
            '<rect x="47" y="54" width="5" height="5" fill="#ffffff"/>' +
            '<g class="ore-cracks" stroke="#dcfce7" stroke-width="3" fill="none">' +
            '<polyline points="28,26 52,58 76,78"/>' +
            '</g>' +
            '</svg>';
        }

        const wordCard = document.createElement("div");
        wordCard.className = "ore-word-card" + (isOre ? "" : " garden");
        const lbl = document.createElement("div");
        lbl.className = "ore-word-label";
        lbl.textContent = isOre ? "💎 Diamond-Style Ore Vein" : "🌿 Sound Feminine Garden Block";
        const word = document.createElement("div");
        word.className = "ore-word-ar ar";
        word.setAttribute("lang", "ar");
        word.setAttribute("dir", "rtl");
        word.textContent = item.baseWord || "";

        wordCard.appendChild(lbl);
        wordCard.appendChild(word);
        panel.appendChild(svgWrap);
        panel.appendChild(wordCard);
        return panel;
      }

      function buildCircuitVisual(item) {
        const panel = document.createElement("div");
        panel.className = "circuit-panel";

        const status = document.createElement("div");
        status.className = "circuit-status-text";
        status.id = "circuitStatusText";
        status.textContent = "⚡ Energy Circuit Offline — Match Every Word Block";
        panel.appendChild(status);

        const nodes = CIRCUIT_NODES[item.id] || ["Block 1", "Block 2"];
        const tags = CIRCUIT_TAGS[item.id] || nodes.map(function (_, i) { return "Node " + (i + 1); });

        const w = 640;
        const h = 112;
        const count = nodes.length;

        let linesSvg = "";
        let boxesSvg = "";

        for (let i = 0; i < count; i++) {
          const boxW = count === 2 ? 156 : 124;
          const x = count === 2 ? 110 + i * 240 : 48 + i * 168;
          const y = 26;
          const cxRight = x + boxW;
          const nextX = count === 2 ? 110 + (i + 1) * 240 : 48 + (i + 1) * 168;

          if (i < count - 1) {
            linesSvg +=
              '<line id="cline-' + i + '" x1="' + cxRight + '" y1="56" x2="' + nextX + '" y2="56" ' +
              'stroke="#64748b" stroke-width="6" stroke-linecap="square"/>';
          } else {
            linesSvg +=
              '<line id="cline-end" x1="' + cxRight + '" y1="56" x2="' + (w - 64) + '" y2="56" ' +
              'stroke="#64748b" stroke-width="6" stroke-linecap="square"/>';
          }

          boxesSvg +=
            '<g id="cnode-' + i + '">' +
            '<rect x="' + x + '" y="' + y + '" width="' + boxW + '" height="60" rx="6" fill="#1e293b" stroke="#92400e" stroke-width="3"/>' +
            '<text x="' + (x + boxW / 2) + '" y="46" text-anchor="middle" fill="#fcd34d" font-size="11" font-weight="800" font-family="system-ui, sans-serif">' + tags[i] + '</text>' +
            '<text x="' + (x + boxW / 2) + '" y="73" text-anchor="middle" direction="rtl" lang="ar" fill="#f8fafc" font-size="15" font-weight="800" font-family="DejaVu Sans, Segoe UI, Tahoma, sans-serif">?</text>' +
            '</g>';
        }

        const lampSvg =
          '<g id="circuitLamp">' +
          '<rect x="' + (w - 64) + '" y="30" width="46" height="52" rx="6" fill="#1f2937" stroke="#475569" stroke-width="3"/>' +
          '<circle cx="' + (w - 41) + '" cy="56" r="13" fill="#334155"/>' +
          '<text x="' + (w - 41) + '" y="96" text-anchor="middle" fill="#94a3b8" font-size="10" font-weight="800">LAMP</text>' +
          '</g>';

        const svgWrap = document.createElement("div");
        svgWrap.style.width = "100%";
        svgWrap.style.display = "flex";
        svgWrap.style.justifyContent = "center";
        svgWrap.innerHTML =
          '<svg class="circuit-svg" viewBox="0 0 ' + w + ' ' + h + '" style="direction: ltr;" role="img" aria-label="Energy Circuit Diagram">' +
          '<rect x="6" y="6" width="' + (w - 12) + '" height="' + (h - 12) + '" rx="8" fill="#0f172a" stroke="#334155" stroke-width="2"/>' +
          linesSvg +
          boxesSvg +
          lampSvg +
          '</svg>';

        // Store Arabic reveal words safely on panel dataset
        panel.dataset.nodeCount = String(count);
        panel.dataset.nodeWords = JSON.stringify(nodes);
        panel.appendChild(svgWrap);
        return panel;
      }

      function updateCircuitState(item, ok) {
        const status = document.getElementById("circuitStatusText");
        const panel = el.visualSlot.querySelector(".circuit-panel");
        if (!status || !panel) return;
        const count = Number(panel.dataset.nodeCount || 0);
        let words = [];
        try { words = JSON.parse(panel.dataset.nodeWords || "[]"); } catch (e) {}

        if (ok) {
          status.textContent = "⚡ Circuit Powered — Every Word Block Agrees!";
          status.className = "circuit-status-text powered";
        } else {
          status.textContent = "⚠️ Short Circuit — Check the rule hint below!";
          status.className = "circuit-status-text short";
        }

        for (let i = 0; i < count; i++) {
          const node = document.getElementById("cnode-" + i);
          if (node) {
            const rect = node.querySelector("rect");
            const texts = node.querySelectorAll("text");
            if (rect) {
              rect.setAttribute("fill", ok ? "#14532d" : "#450a0a");
              rect.setAttribute("stroke", ok ? "#4ade80" : "#f87171");
            }
            if (texts[1] && words[i]) {
              texts[1].textContent = words[i];
            }
          }
          const line = document.getElementById("cline-" + i);
          if (line) {
            line.setAttribute("stroke", ok ? "#4ade80" : "#ef4444");
            if (ok) line.classList.add("circuit-line-active");
          }
        }
        const endLine = document.getElementById("cline-end");
        if (endLine) {
          endLine.setAttribute("stroke", ok ? "#4ade80" : "#ef4444");
          if (ok) endLine.classList.add("circuit-line-active");
        }
        const lamp = document.getElementById("circuitLamp");
        if (lamp) {
          const rect = lamp.querySelector("rect");
          const circ = lamp.querySelector("circle");
          const txt = lamp.querySelector("text");
          if (rect) {
            rect.setAttribute("fill", ok ? "#065f46" : "#3f1515");
            rect.setAttribute("stroke", ok ? "#fcd34d" : "#f87171");
          }
          if (circ) circ.setAttribute("fill", ok ? "#fcd34d" : "#7f1d1d");
          if (txt) txt.setAttribute("fill", ok ? "#4ade80" : "#fca5a5");
        }
      }

      // === RENDER QUESTION ===
      function renderQuestion() {
        state.locked = false;
        state.advancing = false;
        const item = state.deck[state.index];
        if (!item) {
          finishRound();
          return;
        }

        el.summaryCard.hidden = true;
        el.stageCard.hidden = false;
        el.stageCard.className = "stage-card tier-" + item.tier;

        if (item.tier === 1) {
          el.stageTag.className = "stage-tag";
          el.stageTag.textContent = "🪵 Crafting Workbench";
        } else if (item.tier === 2) {
          if (item.oreBonus) {
            el.stageTag.className = "stage-tag ore-drop";
            el.stageTag.textContent = "💎 Diamond-Style Ore Bonus Drop!";
          } else {
            el.stageTag.className = "stage-tag garden-drop";
            el.stageTag.textContent = "🌿 Emerald Garden Plural";
          }
        } else {
          el.stageTag.className = "stage-tag circuit-tag";
          el.stageTag.textContent = item.type === "tf" ? "⚡ Circuit Rule Check" : "⚡ Boss Energy Circuit";
        }

        // Hide pluralType badge on Tier 2 before answer? Showing it helps ESL learners understand what they craft on Tier 1/3; on Tier 2 keep hidden until answered so it doesn't give away the ore/non-ore rule!
        if (item.tier === 2) {
          el.typeBadge.textContent = "اختر الجمع الصحيح";
        } else {
          el.typeBadge.textContent = item.pluralType;
        }

        el.promptAr.textContent = item.prompt;
        renderBidiText(el.promptEn, item.promptEn);

        // Visual mechanic
        el.visualSlot.innerHTML = "";
        if (item.tier === 1) {
          el.visualSlot.appendChild(buildCraftingVisual(item));
        } else if (item.tier === 2) {
          el.visualSlot.appendChild(buildOreVisual(item));
        } else {
          el.visualSlot.appendChild(buildCircuitVisual(item));
        }

        // Build choices (never shuffle T/F canonical order; shuffle MCQ so answer isn't always slot 0)
        const mapped = item.options.map(function (optText, origIdx) {
          return {
            origIdx: origIdx,
            text: optText,
            ending: item.endingOptions ? item.endingOptions[origIdx] : null
          };
        });
        state.currentChoices = item.type === "tf" ? mapped : shuffle(mapped);

        el.optionsGrid.innerHTML = "";
        el.optionsGrid.className = "options-grid" + (item.type === "tf" ? " tf-grid" : "");

        state.currentChoices.forEach(function (choice, pos) {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "opt-btn";
          btn.dataset.origIdx = String(choice.origIdx);

          const keyBadge = document.createElement("span");
          keyBadge.className = "opt-key";
          keyBadge.setAttribute("aria-hidden", "true");
          keyBadge.textContent = String(pos + 1);

          const main = document.createElement("span");
          main.className = "opt-main";
          const arSpan = document.createElement("span");
          arSpan.className = "opt-ar ar";
          arSpan.setAttribute("lang", "ar");
          arSpan.setAttribute("dir", "rtl");
          arSpan.textContent = choice.text;
          main.appendChild(arSpan);

          if (item.type === "tf") {
            const sub = document.createElement("span");
            sub.className = "opt-sub trans";
            sub.textContent = choice.origIdx === 0 ? "True" : "False";
            main.appendChild(sub);
          }

          btn.appendChild(keyBadge);
          btn.appendChild(main);

          if (choice.ending) {
            const chip = document.createElement("span");
            chip.className = "opt-ending-chip ar";
            chip.setAttribute("lang", "ar");
            chip.setAttribute("dir", "rtl");
            chip.textContent = choice.ending;
            btn.appendChild(chip);
          }

          btn.addEventListener("click", function () {
            handleAnswer(choice.origIdx, btn);
          });

          el.optionsGrid.appendChild(btn);
        });

        // Reset feedback + next button
        el.feedbackBox.className = "feedback-box empty";
        el.feedbackTitle.textContent = "";
        el.feedbackArFix.hidden = true;
        el.feedbackArFix.textContent = "";
        el.feedbackHint.textContent = "";
        el.nextBtn.hidden = true;
        el.nextBtn.textContent = state.index + 1 < state.deck.length ? "Next Block →" : "Finish Round →";

        // Visible source citation
        el.citeLabel.innerHTML = "";
        const badge = document.createElement("span");
        badge.className = "cite-verified";
        badge.textContent = "✓ " + item.verifiedBy;
        const txt = document.createElement("span");
        txt.textContent = formatCite(item);
        el.citeLabel.appendChild(badge);
        el.citeLabel.appendChild(txt);

        updateHUD();
        startTimer();
      }

      function revealAnswerUI(item, chosenOrigIdx, timedOut) {
        const isCorrect = !timedOut && chosenOrigIdx === item.answer;
        const buttons = Array.prototype.slice.call(el.optionsGrid.querySelectorAll(".opt-btn"));
        buttons.forEach(function (b) {
          b.disabled = true;
          const idx = Number(b.dataset.origIdx);
          if (idx === item.answer) {
            b.classList.add("correct");
          } else if (!timedOut && idx === chosenOrigIdx && !isCorrect) {
            b.classList.add("wrong");
          }
        });

        // Reveal Tier-specific visual animations
        if (item.tier === 1) {
          const endSlot = document.getElementById("craftEndSlot");
          const endText = document.getElementById("craftEndText");
          const outSlot = document.getElementById("craftOutSlot");
          const outText = document.getElementById("craftOutText");
          if (endSlot && endText) {
            const shownEnd = (!timedOut && item.endingOptions)
              ? item.endingOptions[chosenOrigIdx]
              : (item.endingOptions ? item.endingOptions[item.answer] : "—");
            endText.textContent = shownEnd;
            endSlot.classList.add(isCorrect ? "filled-ok" : "filled-bad");
          }
          if (outSlot && outText) {
            outText.textContent = item.options[item.answer];
            outSlot.classList.add("crafted");
          }
        } else if (item.tier === 2) {
          el.typeBadge.textContent = item.pluralType;
          const wrap = document.getElementById("oreSvgWrap");
          if (wrap) {
            wrap.classList.add(isCorrect ? "mined" : "missed");
          }
        } else {
          updateCircuitState(item, isCorrect);
        }

        // Feedback live region
        el.feedbackBox.className = "feedback-box " + (isCorrect ? "ok" : "bad");
        if (isCorrect) {
          if (item.tier === 2 && item.oreBonus) {
            el.feedbackTitle.textContent = "💎 Ore Mined! +15 pts";
          } else if (item.tier === 3) {
            el.feedbackTitle.textContent = "⚡ Circuit Powered! +20 pts";
          } else {
            el.feedbackTitle.textContent = "✅ Block Crafted! +10 pts";
          }
          el.feedbackArFix.hidden = true;
        } else {
          el.feedbackTitle.textContent = timedOut
            ? "⏱ Time's up! Let's check the rule."
            : "🛠 Not quite — check this rule!";
          el.feedbackArFix.hidden = false;
          el.feedbackArFix.textContent = "الإجابة الصحيحة: " + item.options[item.answer] + " (" + item.pluralType + ")";
        }

        renderBidiText(el.feedbackHint, item.hint);
        el.nextBtn.hidden = false;
        el.nextBtn.focus({ preventScroll: true });
      }

      function handleAnswer(chosenOrigIdx, btnEl) {
        if (state.locked) return;
        state.locked = true;
        clearTimer();

        const item = state.deck[state.index];
        const isCorrect = chosenOrigIdx === item.answer;

        if (isCorrect) {
          state.correctCount += 1;
          state.streak += 1;
          if (state.streak > state.bestRoundStreak) {
            state.bestRoundStreak = state.streak;
          }
          const pts = item.tier === 3 ? 20 : (item.tier === 2 && item.oreBonus ? 15 : 10);
          const streakBonus = state.streak >= 3 ? 5 : 0;
          state.score += pts + streakBonus;

          if (item.tier === 2 && item.oreBonus) {
            state.oreMined += 1;
            sfx.oreMine();
          } else if (item.tier === 3) {
            sfx.circuitPower();
          } else {
            sfx.craftOk();
          }
        } else {
          state.streak = 0;
          if (state.missedIds.indexOf(item.id) === -1) {
            state.missedIds.push(item.id);
          }
          sfx.miss();
        }

        revealAnswerUI(item, chosenOrigIdx, false);
        updateHUD();
      }

      function handleTimeout() {
        if (state.locked) return;
        state.locked = true;
        const item = state.deck[state.index];
        state.streak = 0;
        if (state.missedIds.indexOf(item.id) === -1) {
          state.missedIds.push(item.id);
        }
        sfx.miss();
        revealAnswerUI(item, -1, true);
        updateHUD();
      }

      function advance() {
        if (!state.locked || state.advancing) return;
        state.advancing = true;
        sfx.clack();
        state.index += 1;
        if (state.index >= state.deck.length) {
          finishRound();
        } else {
          renderQuestion();
        }
      }

      function awardBadge(id) {
        if (save.badges.indexOf(id) === -1) {
          save.badges.push(id);
        }
      }

      function finishRound() {
        clearTimer();
        el.timerWrap.hidden = true;
        el.stageCard.hidden = true;
        el.summaryCard.hidden = false;

        const total = state.deck.length || 1;
        const acc = Math.round((state.correctCount / total) * 100);

        el.progressFill.style.width = "100%";
        el.progressLabel.textContent = total + " / " + total;

        // Save progress safely
        save.totalPlayed += 1;
        save.lastPlayed = todayISO();
        if (state.score > save.bestScore) save.bestScore = state.score;
        if (acc > save.bestAccuracy) save.bestAccuracy = acc;
        if (state.bestRoundStreak > save.streakBest) save.streakBest = state.bestRoundStreak;

        if (!state.isRematch && state.tier >= 1 && state.tier <= 3) {
          save.tiersCompleted[state.tier - 1] = true;
        }

        awardBadge("first_craft");
        if (state.bestRoundStreak >= 3) awardBadge("streak_3");
        if (state.oreMined >= 3) awardBadge("ore_hunter");
        if (state.tier === 3 && !state.isRematch) {
          awardBadge("boss_clear");
          if (acc >= 75) awardBadge("circuit_master");
        }
        if (state.isRematch) awardBadge("rematch_hero");
        writeSave(save);
        renderTierChecks();

        sfx.fanfare();

        if (state.isRematch) {
          el.summaryTitle.textContent = acc === 100 ? "🛡️ Repair Round Perfected!" : "🛡️ Rematch Round Complete!";
          el.summarySub.textContent = state.missedIds.length === 0
            ? "You repaired every missed block!"
            : "Still have " + state.missedIds.length + " block(s) to repair — give it another shot!";
        } else {
          el.summaryTitle.textContent = acc >= 80 ? "⚒️ Master Crafter!" : "⛏️ Workbench Complete!";
          el.summarySub.textContent = state.missedIds.length === 0
            ? "Clean sweep on Tier " + state.tier + " (" + TIER_NAMES[state.tier] + ")!"
            : "You got " + state.correctCount + " of " + total + ". Rematch the missed blocks to lock them in!";
        }

        el.sumScore.textContent = String(state.score);
        el.sumAcc.textContent = acc + "%";
        el.sumOre.textContent = String(state.oreMined);
        el.sumStreak.textContent = String(state.bestRoundStreak);

        // Render badges
        el.badgesGrid.innerHTML = "";
        BADGE_DEFS.forEach(function (b) {
          const earned = save.badges.indexOf(b.id) !== -1;
          const tile = document.createElement("div");
          tile.className = "badge-tile" + (earned ? " earned" : "");
          tile.innerHTML =
            '<span class="badge-icon" aria-hidden="true">' + b.icon + '</span>' +
            '<span class="badge-name">' + b.name + '</span>' +
            '<span class="badge-desc">' + b.desc + '</span>';
          el.badgesGrid.appendChild(tile);
        });

        // Rematch button
        if (state.missedIds.length > 0) {
          el.rematchBtn.hidden = false;
          el.rematchBtn.textContent = "🔁 Rematch Missed (" + state.missedIds.length + ")";
        } else {
          el.rematchBtn.hidden = true;
        }

        // Next Tier button
        if (state.tier < 3) {
          el.nextTierBtn.hidden = false;
          el.nextTierBtn.textContent = "Next: Tier " + (state.tier + 1) + " →";
        } else {
          el.nextTierBtn.hidden = true;
        }
      }

      function startTier(tierNum, rematchList) {
        clearTimer();
        state.tier = tierNum;
        state.isRematch = Array.isArray(rematchList) && rematchList.length > 0;
        if (state.isRematch) {
          state.deck = rematchList.slice();
        } else {
          state.deck = ITEMS.filter(function (x) { return x.tier === tierNum; });
        }
        state.index = 0;
        state.score = 0;
        state.streak = 0;
        state.bestRoundStreak = 0;
        state.correctCount = 0;
        state.oreMined = 0;
        state.missedIds = [];
        renderQuestion();
      }

      function renderManual() {
        el.manualBody.innerHTML = "";
        SINGULARS.forEach(function (pair) {
          const card = document.createElement("div");
          card.className = "manual-card";
          const ar = document.createElement("div");
          ar.className = "manual-pair ar";
          ar.setAttribute("lang", "ar");
          ar.setAttribute("dir", "rtl");
          ar.textContent = pair.plural + " ← " + pair.singular;
          const cite = document.createElement("div");
          cite.className = "manual-cite";
          cite.textContent = "PDF " + pair.pdf + (pair.printed ? " · pr." + pair.printed : "") + " · ✓";
          card.appendChild(ar);
          card.appendChild(cite);
          el.manualBody.appendChild(card);
        });
      }

      // === EVENT BINDINGS ===
      el.soundToggle.addEventListener("click", function () {
        state.soundOn = !state.soundOn;
        el.soundToggle.setAttribute("aria-pressed", state.soundOn ? "true" : "false");
        el.soundState.textContent = state.soundOn ? "ON" : "OFF";
        if (state.soundOn) sfx.clack();
      });

      el.chillToggle.addEventListener("click", function () {
        state.chillOn = !state.chillOn;
        el.chillToggle.setAttribute("aria-pressed", state.chillOn ? "true" : "false");
        el.chillState.textContent = state.chillOn ? "ON" : "OFF";
        sfx.clack();
        if (state.chillOn) {
          clearTimer();
          el.timerWrap.hidden = true;
        } else {
          startTimer();
        }
      });

      el.transToggle.addEventListener("click", function () {
        state.transOn = !state.transOn;
        el.transToggle.setAttribute("aria-pressed", state.transOn ? "true" : "false");
        el.transState.textContent = state.transOn ? "ON" : "OFF";
        document.body.classList.toggle("hide-trans", !state.transOn);
        sfx.clack();
      });

      el.tierBtns.forEach(function (btn) {
        btn.addEventListener("click", function () {
          sfx.clack();
          startTier(Number(btn.dataset.tier), null);
        });
      });

      el.nextBtn.addEventListener("click", advance);

      el.playAgainBtn.addEventListener("click", function () {
        sfx.clack();
        startTier(state.tier, null);
      });

      el.nextTierBtn.addEventListener("click", function () {
        sfx.clack();
        startTier(Math.min(3, state.tier + 1), null);
      });

      el.rematchBtn.addEventListener("click", function () {
        sfx.clack();
        const rematchItems = state.missedIds
          .map(function (id) { return ITEMS.find(function (x) { return x.id === id; }); })
          .filter(Boolean);
        if (rematchItems.length > 0) {
          startTier(state.tier, rematchItems);
        } else {
          startTier(state.tier, null);
        }
      });

      // Keyboard helpers: 1-4 pick option, Enter advances after answering
      document.addEventListener("keydown", function (e) {
        if (!el.summaryCard.hidden) return;
        if (!state.locked && (e.key === "1" || e.key === "2" || e.key === "3" || e.key === "4")) {
          const idx = Number(e.key) - 1;
          const btns = el.optionsGrid.querySelectorAll(".opt-btn");
          if (btns[idx]) {
            btns[idx].click();
          }
        } else if (state.locked && e.key === "Enter" && document.activeElement !== el.nextBtn) {
          if (document.activeElement && document.activeElement.tagName === "BUTTON") return;
          if (document.activeElement && document.activeElement.tagName === "A") return;
          advance();
        }
      });

      // === INIT ===
      renderTierChecks();
      renderManual();
      startTier(1, null);
    })();
  </script>
</body>
</html>
'''

html = HTML_TEMPLATE.replace("__ITEMS_JSON__", ITEMS_JSON).replace("__SINGULARS_JSON__", SINGULARS_JSON)

# Sanity check forbidden terms before writing
forbidden = re.compile(r"minecraft|mojang|redstone|creeper|toddle|\bmls\b|learn care belong|primary\s*5[a-h]|grade\s*5[a-h]|camscanner|eyJ|https?://", re.I)
hits = forbidden.findall(html)
assert not hits, f"FORBIDDEN SUBSTRINGS FOUND: {hits}"

with open(OUT_PATH, "w", encoding="utf-8") as f:
    f.write(html)

print(f"Wrote {OUT_PATH} ({len(html)} bytes), 30 items, 10 singulars, 0 forbidden hits.")
