#!/usr/bin/env python3
"""Build /home/antigravity/kids-games/spot-the-foul.html from verified items.json.

Preserves every Arabic character, hamza, haraka, option, answer, rule, hint,
sourceLabel, pdf, printed, verifiedBy, and answerBasis verbatim, while stripping
raw repo-internal `source` / `reusedFrom` path fields so zero `toddle/` strings
ever enter the deliverable HTML.
"""

import json
import pathlib
import re

ITEMS_PATH = pathlib.Path("/home/antigravity/.agents/teamwork/explorer_m2_g3_hamza/items.json")
OUT_PATH = pathlib.Path("/home/antigravity/kids-games/spot-the-foul.html")


def sanitize_item(raw):
    keys = [
        "id", "tier", "type", "subtype", "prompt", "promptEn",
        "options", "answer", "foulRule", "hint",
        "sourceLabel", "pdf", "printed", "verifiedBy", "answerBasis"
    ]
    return {k: raw[k] for k in keys if k in raw}


def sanitize_rule(raw):
    keys = [
        "id", "titleAr", "titleEn", "ruleAr", "tipAr", "tipEn",
        "examples", "tanweenNoteAr", "sourceLabel", "pdf", "printed", "verifiedBy"
    ]
    return {k: raw[k] for k in keys if k in raw}


def sanitize_error_sentence(raw):
    keys = [
        "id", "sourceLabel", "pdf", "printed", "verifiedBy",
        "instructionAr", "originalRaw", "corrected", "foulCount", "fouls", "note"
    ]
    return {k: raw[k] for k in keys if k in raw}


def main():
    data = json.loads(ITEMS_PATH.read_text(encoding="utf-8"))

    payload = {
        "titleAr": data["titleAr"],
        "titleEn": data["titleEn"],
        "rulesReference": [sanitize_rule(r) for r in data["rulesReference"]],
        "errorSpottingSentences": [sanitize_error_sentence(s) for s in data["errorSpottingSentences"]],
        "items": [sanitize_item(it) for it in data["items"]],
    }

    assert len(payload["items"]) == 30, f"Expected 30 items, got {len(payload['items'])}"
    assert len(payload["rulesReference"]) == 3
    assert len(payload["errorSpottingSentences"]) == 3

    # Prevent accidental </script> breakout
    payload_json = json.dumps(payload, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")

    html = HTML_TEMPLATE.replace("__VERIFIED_DATA__", payload_json)

    # Privacy & offline safety self-check before writing
    banned = re.compile(
        r"toddle|mls|learn\s*care\s*belong|primary\s*5[a-h]|grade\s*5[a-h]|"
        r"camscanner|eyJ|minecraft|mojang|redstone|https?://|XMLHttpRequest|\bfetch\s*\(",
        re.I,
    )
    matches = banned.findall(html)
    if matches:
        raise RuntimeError(f"Banned patterns found in generated HTML: {set(matches)}")

    OUT_PATH.parent.mkdir(parents=True, exist_ok=True)
    OUT_PATH.write_text(html, encoding="utf-8")
    print(f"Wrote {OUT_PATH} ({OUT_PATH.stat().st_size:,} bytes)")


HTML_TEMPLATE = r"""<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Spot the Foul | Hamza Free Throws</title>
  <style>
    :root {
      --bg-arena: #0f172a;
      --bg-panel: #1e293b;
      --bg-card: #243247;
      --bg-elevated: #2d3e56;
      --border: #3b4f6b;
      --border-soft: rgba(148, 163, 184, 0.25);

      --wood-dark: #78350f;
      --wood-mid: #b45309;
      --wood-warm: #d97706;
      --wood-light: #f59e0b;

      --ball-orange: #f97316;
      --ball-deep: #c2410c;
      --amber-gold: #fbbf24;

      --led-green: #22c55e;
      --led-green-bg: rgba(34, 197, 94, 0.16);
      --foul-red: #ef4444;
      --foul-red-bg: rgba(239, 68, 68, 0.16);
      --info-sky: #38bdf8;
      --info-sky-bg: rgba(56, 189, 248, 0.14);

      --text-main: #f8fafc;
      --text-muted: #cbd5e1;
      --text-dim: #94a3b8;

      --font-en: system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif;
      --font-ar: "DejaVu Sans", "Segoe UI", "Tahoma", system-ui, Arial, sans-serif;

      --radius-lg: 18px;
      --radius-md: 12px;
      --radius-sm: 8px;
      --shadow-card: 0 12px 32px rgba(2, 6, 23, 0.45);
    }

    *, *::before, *::after {
      box-sizing: border-box;
    }

    html {
      font-size: 16px;
      background: var(--bg-arena);
      color: var(--text-main);
    }

    body {
      margin: 0;
      min-height: 100vh;
      font-family: var(--font-en);
      background:
        radial-gradient(ellipse 90% 45% at 50% -10%, rgba(249, 115, 22, 0.18), transparent 65%),
        radial-gradient(ellipse 70% 40% at 85% 20%, rgba(217, 119, 6, 0.12), transparent 60%),
        linear-gradient(180deg, #0b1222 0%, #0f172a 40%, #111827 100%);
      color: var(--text-main);
      line-height: 1.5;
      overflow-x: clip;
    }

    /* Hide English translations/hints when bilingual toggle is OFF */
    body.hide-trans .trans {
      display: none !important;
    }

    /* Arabic / RTL Typography & BiDi Isolation */
    .ar {
      direction: rtl;
      unicode-bidi: isolate;
      font-family: var(--font-ar);
      line-height: 1.9;
      letter-spacing: 0;
    }

    /* Embedded SVG explicit LTR */
    svg {
      direction: ltr;
    }

    /* High-contrast focus ring */
    :where(a:any-link, button, summary):focus-visible {
      outline: 3px solid var(--amber-gold);
      outline-offset: 3px;
    }

    .app-shell {
      width: 100%;
      max-width: 920px;
      margin: 0 auto;
      padding: 12px 12px 44px;
      display: flex;
      flex-direction: column;
      gap: 14px;
    }

    /* Top Arena Bar */
    .topbar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      background: rgba(30, 41, 59, 0.92);
      border: 1.5px solid var(--border);
      border-radius: var(--radius-lg);
      padding: 10px 12px;
      box-shadow: var(--shadow-card);
    }

    .brand-group {
      display: flex;
      align-items: center;
      gap: 10px;
      min-width: 0;
      flex: 1 1 220px;
    }

    .back-link {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      min-height: 48px;
      padding: 0 14px;
      border-radius: var(--radius-md);
      background: var(--bg-elevated);
      border: 1.5px solid var(--border);
      color: var(--text-main);
      text-decoration: none;
      font-weight: 700;
      font-size: 0.92rem;
      white-space: nowrap;
      flex-shrink: 0;
      transition: background 0.15s ease, border-color 0.15s ease, transform 0.1s ease;
    }

    .back-link:hover {
      background: #364a66;
      border-color: var(--amber-gold);
    }

    .brand-titles {
      min-width: 0;
      display: flex;
      flex-direction: column;
      line-height: 1.25;
    }

    .brand-titles h1 {
      margin: 0;
      font-size: clamp(1.08rem, 3.2vw, 1.38rem);
      font-weight: 800;
      color: var(--text-main);
      letter-spacing: -0.01em;
    }

    .brand-ar {
      font-size: 0.92rem;
      color: var(--amber-gold);
      line-height: 1.55;
      font-weight: 700;
    }

    .toggle-row {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px;
      justify-content: flex-end;
    }

    .toggle-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      min-height: 48px;
      min-width: 48px;
      padding: 0 12px;
      border-radius: var(--radius-md);
      background: #162235;
      border: 1.5px solid var(--border);
      color: var(--text-muted);
      font-family: var(--font-en);
      font-weight: 700;
      font-size: 0.84rem;
      cursor: pointer;
      white-space: nowrap;
      transition: background 0.15s ease, border-color 0.15s ease, color 0.15s ease;
    }

    .toggle-btn:hover {
      border-color: var(--amber-gold);
      color: var(--text-main);
    }

    .toggle-btn[aria-pressed="true"] {
      background: rgba(245, 158, 11, 0.18);
      border-color: var(--amber-gold);
      color: #fef3c7;
    }

    .toggle-btn .t-dot {
      width: 9px;
      height: 9px;
      border-radius: 50%;
      background: #64748b;
      flex-shrink: 0;
    }

    .toggle-btn[aria-pressed="true"] .t-dot {
      background: var(--led-green);
      box-shadow: 0 0 8px rgba(34, 197, 94, 0.8);
    }

    /* Referee Stripes Accent Bar */
    .zebra-accent {
      height: 6px;
      border-radius: 999px;
      background: repeating-linear-gradient(
        -45deg,
        #f8fafc 0 10px,
        #0f172a 10px 20px
      );
      opacity: 0.85;
      border: 1px solid rgba(255, 255, 255, 0.12);
    }

    /* Arena Scoreboard + Court Stage */
    .arena-stage {
      background: var(--bg-panel);
      border: 1.5px solid var(--border);
      border-radius: var(--radius-lg);
      overflow: hidden;
      box-shadow: var(--shadow-card);
    }

    .scoreboard {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 8px;
      padding: 10px 12px;
      background: linear-gradient(180deg, #0b1220 0%, #152033 100%);
      border-bottom: 2px solid rgba(245, 158, 11, 0.45);
    }

    .sb-cell {
      background: rgba(2, 6, 23, 0.65);
      border: 1px solid rgba(148, 163, 184, 0.25);
      border-radius: 10px;
      padding: 6px 8px;
      text-align: center;
      min-width: 0;
    }

    .sb-label {
      display: block;
      font-size: 0.68rem;
      font-weight: 800;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: var(--text-dim);
    }

    .sb-val {
      display: block;
      font-size: clamp(1.1rem, 3.6vw, 1.42rem);
      font-weight: 900;
      font-variant-numeric: tabular-nums;
      line-height: 1.2;
      margin-top: 2px;
    }

    .sb-score .sb-val { color: var(--led-green); }
    .sb-streak .sb-val { color: var(--amber-gold); }
    .sb-shot .sb-val { color: #f8fafc; }
    .sb-fixed .sb-val { color: #fb923c; }

    /* Optional 24s Shot Clock Bar (hidden in Chill Mode) */
    .shot-clock-wrap {
      display: none;
      align-items: center;
      gap: 10px;
      padding: 7px 14px;
      background: #0c1424;
      border-bottom: 1px solid var(--border-soft);
    }

    .shot-clock-wrap.active {
      display: flex;
    }

    .shot-clock-label {
      font-size: 0.78rem;
      font-weight: 800;
      letter-spacing: 0.06em;
      color: var(--amber-gold);
      white-space: nowrap;
      font-variant-numeric: tabular-nums;
      min-width: 96px;
    }

    .shot-clock-track {
      flex: 1;
      height: 10px;
      background: #1e293b;
      border-radius: 999px;
      overflow: hidden;
      border: 1px solid rgba(148, 163, 184, 0.3);
    }

    .shot-clock-fill {
      height: 100%;
      width: 100%;
      border-radius: 999px;
      background: linear-gradient(90deg, var(--led-green), var(--amber-gold));
      transition: width 0.25s linear, background 0.2s ease;
    }

    .shot-clock-fill.warn {
      background: linear-gradient(90deg, var(--amber-gold), var(--ball-orange));
    }

    .shot-clock-fill.danger {
      background: var(--foul-red);
    }

    /* Interactive Half-Court SVG */
    .court-viewport {
      position: relative;
      width: 100%;
      background: linear-gradient(180deg, #172033 0%, #2a1808 58%, #78350f 100%);
      overflow: hidden;
    }

    .court-svg {
      display: block;
      width: 100%;
      height: auto;
      max-height: 260px;
    }

    /* Dynamic Court Animations */
    #ballGroup {
      transform-box: fill-box;
      transform-origin: center;
    }

    #ballGroup.anim-swish {
      animation: shotSwish 0.95s cubic-bezier(0.22, 0.61, 0.36, 1) forwards;
    }

    #ballGroup.anim-foul {
      animation: shotFoul 0.9s cubic-bezier(0.28, 0.84, 0.42, 1) forwards;
    }

    #netMesh {
      transform-box: fill-box;
      transform-origin: top center;
    }

    #netMesh.swish-ripple {
      animation: netRipple 0.65s ease-out 0.46s;
    }

    #foulFlag {
      opacity: 0;
      transform-box: fill-box;
      transform-origin: bottom left;
      transition: opacity 0.2s ease;
    }

    #foulFlag.wave {
      opacity: 1;
      animation: flagWave 0.65s ease-in-out 2;
    }

    #refBadge {
      transform-box: fill-box;
      transform-origin: center;
    }

    #refBadge.pulse {
      animation: refPulse 0.45s ease-in-out 2;
    }

    #swishBanner {
      opacity: 0;
      pointer-events: none;
    }

    #swishBanner.show {
      animation: bannerPop 1.3s ease-out forwards;
    }

    #foulBanner {
      opacity: 0;
      pointer-events: none;
    }

    #foulBanner.show {
      animation: bannerPop 1.4s ease-out forwards;
    }

    @keyframes shotSwish {
      0%   { transform: translate(0, 0) scale(1) rotate(0deg); }
      28%  { transform: translate(115px, -112px) scale(0.92) rotate(120deg); }
      52%  { transform: translate(232px, -88px) scale(0.84) rotate(240deg); }
      68%  { transform: translate(260px, -48px) scale(0.80) rotate(320deg); }
      84%  { transform: translate(264px, 12px) scale(0.82) rotate(390deg); }
      100% { transform: translate(272px, 28px) scale(0.78) rotate(440deg); opacity: 0.9; }
    }

    @keyframes shotFoul {
      0%   { transform: translate(0, 0) scale(1) rotate(0deg); }
      32%  { transform: translate(145px, -88px) scale(0.9) rotate(110deg); }
      52%  { transform: translate(284px, -74px) scale(0.82) rotate(180deg); }
      72%  { transform: translate(222px, -22px) scale(0.86) rotate(90deg); }
      86%  { transform: translate(195px, 24px) scale(0.88) rotate(30deg); }
      100% { transform: translate(178px, 18px) scale(0.88) rotate(-10deg); }
    }

    @keyframes netRipple {
      0%   { transform: scaleX(1) scaleY(1) skewX(0deg); }
      25%  { transform: scaleX(1.22) scaleY(0.86) skewX(8deg); }
      55%  { transform: scaleX(0.9) scaleY(1.12) skewX(-6deg); }
      80%  { transform: scaleX(1.06) scaleY(0.96) skewX(3deg); }
      100% { transform: scaleX(1) scaleY(1) skewX(0deg); }
    }

    @keyframes flagWave {
      0%   { transform: rotate(0deg); }
      25%  { transform: rotate(-14deg); }
      65%  { transform: rotate(10deg); }
      100% { transform: rotate(0deg); }
    }

    @keyframes refPulse {
      0%, 100% { transform: scale(1); }
      50% { transform: scale(1.13); }
    }

    @keyframes bannerPop {
      0%   { opacity: 0; transform: translateY(10px) scale(0.86); }
      18%  { opacity: 1; transform: translateY(0) scale(1.06); }
      32%  { opacity: 1; transform: translateY(0) scale(1); }
      80%  { opacity: 1; transform: translateY(0) scale(1); }
      100% { opacity: 0; transform: translateY(-6px) scale(0.98); }
    }

    @media (prefers-reduced-motion: reduce) {
      #ballGroup.anim-swish,
      #ballGroup.anim-foul,
      #netMesh.swish-ripple,
      #foulFlag.wave,
      #refBadge.pulse,
      #swishBanner.show,
      #foulBanner.show {
        animation: none !important;
      }
      #foulFlag.wave,
      #swishBanner.show,
      #foulBanner.show {
        opacity: 1;
      }
      details::details-content {
        transition: none !important;
      }
    }

    /* Tier Selector */
    .tier-bar {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 10px;
    }

    .tier-btn {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 2px;
      min-height: 60px;
      padding: 8px 10px;
      border-radius: var(--radius-md);
      background: var(--bg-panel);
      border: 2px solid var(--border);
      color: var(--text-muted);
      font-family: var(--font-en);
      cursor: pointer;
      text-align: center;
      transition: background 0.15s ease, border-color 0.15s ease, transform 0.1s ease;
    }

    .tier-btn:hover {
      border-color: var(--wood-light);
      color: var(--text-main);
    }

    .tier-btn.active {
      background: linear-gradient(180deg, rgba(217, 119, 6, 0.28) 0%, rgba(120, 53, 15, 0.36) 100%);
      border-color: var(--amber-gold);
      color: #fffbeb;
      box-shadow: 0 0 0 1px rgba(251, 191, 36, 0.35), 0 6px 18px rgba(217, 119, 6, 0.22);
    }

    .tier-top {
      display: flex;
      align-items: center;
      gap: 6px;
      font-weight: 800;
      font-size: 0.92rem;
    }

    .tier-sub {
      font-size: 0.78rem;
      color: var(--amber-gold);
      line-height: 1.5;
    }

    .tier-check {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 18px;
      height: 18px;
      border-radius: 50%;
      background: var(--led-green);
      color: #052e16;
      font-size: 0.72rem;
      font-weight: 900;
    }

    /* Collapsible Coach Handbook (Accessible <details>, no heading inside <summary>) */
    .handbook-details {
      background: var(--bg-panel);
      border: 1.5px solid var(--border);
      border-radius: var(--radius-lg);
      overflow: hidden;
      box-shadow: 0 6px 20px rgba(2, 6, 23, 0.28);
    }

    .handbook-summary {
      list-style: none;
      display: flex;
      align-items: center;
      gap: 10px;
      min-height: 52px;
      padding: 10px 16px;
      cursor: pointer;
      font-weight: 800;
      font-size: 0.96rem;
      color: #fef3c7;
      background: linear-gradient(90deg, rgba(120, 53, 15, 0.42), rgba(30, 41, 59, 0.9));
      user-select: none;
    }

    .handbook-summary::-webkit-details-marker {
      display: none;
    }

    .handbook-summary::before {
      content: "";
      inline-size: 0.7em;
      block-size: 0.7em;
      border-inline-end: 2.5px solid var(--amber-gold);
      border-block-end: 2.5px solid var(--amber-gold);
      transform: rotate(-45deg);
      flex-shrink: 0;
      margin-inline-end: 2px;
      transition: transform 0.2s ease;
    }

    .handbook-details[open] > .handbook-summary::before {
      transform: rotate(45deg);
    }

    .handbook-summary-ar {
      margin-inline-start: auto;
      font-size: 0.9rem;
      color: var(--amber-gold);
    }

    details::details-content {
      contain: layout;
    }

    .handbook-body {
      padding: 14px;
      display: grid;
      gap: 12px;
      border-top: 1px solid var(--border-soft);
      background: rgba(15, 23, 42, 0.65);
    }

    .rule-card {
      background: var(--bg-card);
      border: 1.5px solid rgba(245, 158, 11, 0.35);
      border-radius: var(--radius-md);
      padding: 14px;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .rule-head {
      display: flex;
      flex-wrap: wrap;
      align-items: baseline;
      justify-content: space-between;
      gap: 6px 12px;
      border-bottom: 1px solid var(--border-soft);
      padding-bottom: 6px;
    }

    .rule-title-ar {
      font-size: 1.12rem;
      font-weight: 800;
      color: var(--amber-gold);
    }

    .rule-title-en {
      font-size: 0.86rem;
      font-weight: 700;
      color: #e2e8f0;
    }

    .rule-text-ar {
      margin: 0;
      font-size: 0.98rem;
      color: var(--text-main);
      text-align: right;
    }

    .rule-tip-box {
      background: rgba(56, 189, 248, 0.11);
      border-inline-start: 4px solid var(--info-sky);
      border-radius: var(--radius-sm);
      padding: 8px 12px;
      font-size: 0.9rem;
      color: #e0f2fe;
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .rule-tip-box .ar {
      text-align: right;
    }

    .rule-tip-en {
      margin: 4px 0 0;
      font-size: 0.88rem;
      color: #bae6fd;
      line-height: 1.55;
      direction: ltr;
      text-align: left;
    }

    .example-groups {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .ex-row {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 6px;
      direction: ltr;
    }

    .ex-tag {
      font-size: 0.78rem;
      font-weight: 800;
      color: var(--text-muted);
      background: rgba(15, 23, 42, 0.65);
      border: 1px solid var(--border);
      padding: 3px 8px;
      border-radius: 6px;
      direction: ltr;
      unicode-bidi: isolate;
    }

    .ex-chip {
      font-size: 0.95rem;
      font-weight: 700;
      color: #fef3c7;
      background: rgba(217, 119, 6, 0.22);
      border: 1px solid rgba(245, 158, 11, 0.45);
      padding: 2px 9px;
      border-radius: 999px;
      line-height: 1.75;
    }

    .ex-chip.wasl {
      background: rgba(34, 197, 94, 0.16);
      border-color: rgba(34, 197, 94, 0.45);
      color: #dcfce7;
    }

    .tanween-note {
      margin: 0;
      font-size: 0.9rem;
      color: #fde68a;
      background: rgba(120, 53, 15, 0.28);
      padding: 7px 10px;
      border-radius: var(--radius-sm);
      text-align: right;
    }

    /* Citation Pill */
    .cite {
      display: inline-flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 6px;
      font-size: 0.78rem;
      color: var(--text-dim);
      font-style: normal;
      line-height: 1.4;
    }

    .cite-verified {
      display: inline-block;
      color: #86efac;
      background: rgba(34, 197, 94, 0.14);
      border: 1px solid rgba(34, 197, 94, 0.35);
      border-radius: 999px;
      padding: 1px 7px;
      font-size: 0.72rem;
      font-weight: 700;
    }

    /* Question Card */
    .game-card {
      background: var(--bg-panel);
      border: 1.5px solid var(--border);
      border-radius: var(--radius-lg);
      padding: 16px;
      box-shadow: var(--shadow-card);
      display: flex;
      flex-direction: column;
      gap: 14px;
    }

    .q-meta {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    }

    .q-pills {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 6px;
    }

    .pill {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      font-size: 0.76rem;
      font-weight: 800;
      padding: 4px 10px;
      border-radius: 999px;
      letter-spacing: 0.02em;
    }

    .pill-subtype {
      background: rgba(249, 115, 22, 0.2);
      border: 1px solid rgba(249, 115, 22, 0.55);
      color: #ffedd5;
    }

    .pill-type {
      background: rgba(148, 163, 184, 0.16);
      border: 1px solid rgba(148, 163, 184, 0.35);
      color: var(--text-muted);
    }

    .pill-rematch {
      background: rgba(239, 68, 68, 0.22);
      border: 1px solid #f87171;
      color: #fee2e2;
    }

    .pill-video {
      background: rgba(56, 189, 248, 0.2);
      border: 1px solid #38bdf8;
      color: #e0f2fe;
    }

    .q-progress-text {
      font-size: 0.85rem;
      font-weight: 800;
      color: var(--amber-gold);
      font-variant-numeric: tabular-nums;
    }

    .progress-track {
      width: 100%;
      height: 8px;
      background: #0f172a;
      border-radius: 999px;
      overflow: hidden;
      border: 1px solid var(--border-soft);
    }

    .progress-fill {
      height: 100%;
      width: 0%;
      border-radius: 999px;
      background: linear-gradient(90deg, var(--ball-orange), var(--amber-gold));
      transition: width 0.25s ease;
    }

    .q-prompt-box {
      background: linear-gradient(180deg, #131f33 0%, #17253b 100%);
      border: 1.5px solid rgba(245, 158, 11, 0.38);
      border-radius: var(--radius-md);
      padding: 16px 16px 14px;
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    .q-prompt {
      margin: 0;
      font-size: clamp(1.16rem, 3.3vw, 1.44rem);
      font-weight: 700;
      color: #ffffff;
      text-align: right;
      line-height: 2.0;
      overflow-wrap: break-word;
    }

    .q-prompt-en {
      margin: 0;
      font-size: 0.96rem;
      color: #bae6fd;
      background: rgba(56, 189, 248, 0.1);
      border-inline-start: 3px solid var(--info-sky);
      border-radius: 6px;
      padding: 7px 11px;
      line-height: 1.45;
    }

    /* Options Grid */
    .options-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 10px;
    }

    .options-grid.single-col {
      grid-template-columns: 1fr;
    }

    .opt-btn {
      position: relative;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      min-height: 58px;
      width: 100%;
      padding: 10px 14px;
      border-radius: var(--radius-md);
      background: var(--bg-card);
      border: 2px solid var(--border);
      color: var(--text-main);
      cursor: pointer;
      text-align: right;
      transition: background 0.14s ease, border-color 0.14s ease, transform 0.08s ease;
    }

    .opt-btn:hover:not(:disabled) {
      background: var(--bg-elevated);
      border-color: var(--amber-gold);
      transform: translateY(-1px);
    }

    .opt-btn:active:not(:disabled) {
      transform: translateY(0);
    }

    .opt-btn:disabled {
      cursor: default;
    }

    .opt-key {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 30px;
      height: 30px;
      border-radius: 8px;
      background: #0f172a;
      border: 1px solid var(--border);
      color: var(--amber-gold);
      font-family: var(--font-en);
      font-size: 0.84rem;
      font-weight: 800;
      flex-shrink: 0;
      order: 1;
    }

    .opt-text {
      flex: 1;
      font-size: clamp(1.04rem, 2.9vw, 1.24rem);
      font-weight: 700;
      text-align: right;
      line-height: 1.9;
      order: 2;
    }

    .options-grid.tf-grid .opt-text {
      text-align: center;
      font-size: 1.28rem;
    }

    .opt-status {
      font-size: 1.15rem;
      font-weight: 900;
      flex-shrink: 0;
      order: 3;
    }

    .opt-btn.is-correct {
      background: var(--led-green-bg);
      border-color: var(--led-green);
      color: #dcfce7;
      box-shadow: 0 0 0 1px rgba(34, 197, 94, 0.45);
    }

    .opt-btn.is-correct .opt-key {
      background: var(--led-green);
      border-color: var(--led-green);
      color: #052e16;
    }

    .opt-btn.is-wrong {
      background: var(--foul-red-bg);
      border-color: var(--foul-red);
      color: #fee2e2;
    }

    .opt-btn.is-wrong .opt-key {
      background: var(--foul-red);
      border-color: var(--foul-red);
      color: #ffffff;
    }

    .opt-btn.is-dimmed {
      opacity: 0.56;
    }

    /* Feedback / Coaching Region */
    .feedback-panel {
      border-radius: var(--radius-md);
      padding: 14px;
      border: 2px solid var(--border);
      background: #132035;
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    .feedback-panel.is-hidden {
      display: none;
    }

    .feedback-panel.fb-ok {
      border-color: var(--led-green);
      background: linear-gradient(180deg, rgba(20, 83, 45, 0.48), rgba(15, 23, 42, 0.92));
    }

    .feedback-panel.fb-bad {
      border-color: var(--foul-red);
      background: linear-gradient(180deg, rgba(127, 29, 29, 0.45), rgba(15, 23, 42, 0.94));
    }

    .fb-head {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    }

    .fb-title {
      font-size: 1.08rem;
      font-weight: 900;
    }

    .fb-ok .fb-title { color: #86efac; }
    .fb-bad .fb-title { color: #fca5a5; }

    .fb-pts {
      font-size: 0.85rem;
      font-weight: 800;
      padding: 3px 10px;
      border-radius: 999px;
      background: rgba(251, 191, 36, 0.2);
      border: 1px solid var(--amber-gold);
      color: #fef3c7;
    }

    .fb-answer-reveal {
      background: rgba(34, 197, 94, 0.14);
      border: 1px solid rgba(34, 197, 94, 0.45);
      border-radius: var(--radius-sm);
      padding: 8px 12px;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
    }

    .fb-answer-label {
      font-size: 0.82rem;
      font-weight: 800;
      color: #86efac;
      text-transform: uppercase;
      letter-spacing: 0.04em;
    }

    .fb-answer-val {
      font-size: 1.06rem;
      font-weight: 800;
      color: #ffffff;
    }

    .fb-rule {
      background: rgba(245, 158, 11, 0.14);
      border-inline-end: 4px solid var(--amber-gold);
      border-radius: var(--radius-sm);
      padding: 8px 12px;
      font-size: 0.98rem;
      font-weight: 700;
      color: #fef3c7;
      text-align: right;
    }

    .fb-hint {
      margin: 0;
      font-size: 0.94rem;
      color: #e2e8f0;
      line-height: 1.65;
      direction: ltr;
      text-align: left;
    }

    /* Interactive Video Review Replay Card */
    .replay-card {
      background: #0a111f;
      border: 1.5px solid #38bdf8;
      border-radius: var(--radius-md);
      padding: 12px;
      display: flex;
      flex-direction: column;
      gap: 10px;
      margin-top: 4px;
    }

    .replay-header {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
      border-bottom: 1px solid rgba(56, 189, 248, 0.28);
      padding-bottom: 6px;
    }

    .replay-badge {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      font-size: 0.82rem;
      font-weight: 900;
      color: #7dd3fc;
      text-transform: uppercase;
      letter-spacing: 0.06em;
    }

    .replay-count {
      font-size: 0.78rem;
      font-weight: 800;
      color: #fef3c7;
      background: rgba(239, 68, 68, 0.28);
      border: 1px solid #f87171;
      border-radius: 999px;
      padding: 2px 9px;
    }

    .replay-sentence-block {
      background: rgba(30, 41, 59, 0.72);
      border-radius: 8px;
      padding: 8px 10px;
    }

    .replay-sublabel {
      font-size: 0.74rem;
      font-weight: 800;
      letter-spacing: 0.05em;
      text-transform: uppercase;
      color: var(--text-dim);
      margin-bottom: 4px;
      display: block;
    }

    .replay-line {
      margin: 0;
      font-size: 1.04rem;
      color: var(--text-main);
      text-align: right;
      line-height: 2.0;
    }

    .tok-wrong {
      display: inline-block;
      color: #fecaca;
      background: rgba(239, 68, 68, 0.22);
      border: 1.5px dashed rgba(248, 113, 113, 0.85);
      border-radius: 6px;
      padding: 1px 6px;
      text-decoration: line-through;
      text-decoration-thickness: 1.5px;
      text-decoration-color: rgba(239, 68, 68, 0.7);
      font-weight: 800;
      margin: 0 2px;
      font-size: 1.04em;
    }

    .tok-right {
      display: inline-block;
      color: #dcfce7;
      background: rgba(34, 197, 94, 0.25);
      border: 1px solid rgba(74, 222, 128, 0.65);
      border-radius: 6px;
      padding: 0 5px;
      font-weight: 800;
      margin: 0 1px;
    }

    .foul-list {
      list-style: none;
      margin: 0;
      padding: 0;
      display: grid;
      gap: 7px;
    }

    .foul-row {
      display: flex;
      flex-direction: column;
      gap: 4px;
      background: rgba(15, 23, 42, 0.9);
      border: 1px solid rgba(148, 163, 184, 0.22);
      border-radius: 8px;
      padding: 8px 10px;
      text-align: right;
    }

    .foul-pair {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: flex-start;
      gap: 8px;
      font-size: 1.02rem;
    }

    .foul-arrow {
      color: var(--amber-gold);
      font-weight: 900;
      font-family: var(--font-en);
      direction: ltr;
      unicode-bidi: isolate;
    }

    .foul-why {
      font-size: 0.88rem;
      color: #cbd5e1;
      line-height: 1.75;
    }

    /* Card Footer (Citation + Next Button) */
    .q-footer {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      border-top: 1px solid var(--border-soft);
      padding-top: 12px;
    }

    .next-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      min-height: 48px;
      padding: 0 20px;
      border-radius: var(--radius-md);
      background: linear-gradient(180deg, var(--ball-orange), var(--ball-deep));
      border: 2px solid #fdba74;
      color: #ffffff;
      font-family: var(--font-en);
      font-size: 0.98rem;
      font-weight: 900;
      cursor: pointer;
      box-shadow: 0 6px 18px rgba(249, 115, 22, 0.35);
      transition: transform 0.1s ease, filter 0.15s ease;
    }

    .next-btn:hover {
      filter: brightness(1.08);
      transform: translateY(-1px);
    }

    .next-btn.is-hidden {
      display: none;
    }

    /* Keyboard micro-hint */
    .kbd-hint {
      font-size: 0.78rem;
      color: var(--text-dim);
      margin: 0;
    }

    /* End-of-Round Summary (Box Score) */
    .summary-card {
      background: var(--bg-panel);
      border: 2px solid var(--amber-gold);
      border-radius: var(--radius-lg);
      padding: 20px 16px;
      box-shadow: var(--shadow-card);
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    .summary-card.is-hidden {
      display: none;
    }

    .summary-head {
      text-align: center;
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .summary-head h2 {
      margin: 0;
      font-size: clamp(1.4rem, 4.2vw, 1.85rem);
      color: var(--amber-gold);
    }

    .summary-head p {
      margin: 0;
      color: var(--text-muted);
      font-size: 0.95rem;
    }

    .summary-stats {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 10px;
    }

    .sum-box {
      background: #0f172a;
      border: 1.5px solid var(--border);
      border-radius: var(--radius-md);
      padding: 12px 8px;
      text-align: center;
    }

    .sum-num {
      display: block;
      font-size: clamp(1.3rem, 4vw, 1.7rem);
      font-weight: 900;
      color: var(--text-main);
      font-variant-numeric: tabular-nums;
    }

    .sum-box.green .sum-num { color: var(--led-green); }
    .sum-box.gold .sum-num { color: var(--amber-gold); }
    .sum-box.orange .sum-num { color: #fb923c; }

    .sum-lbl {
      display: block;
      font-size: 0.72rem;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      color: var(--text-dim);
      margin-top: 2px;
    }

    .badges-section h3 {
      margin: 0 0 8px;
      font-size: 0.96rem;
      color: #f1f5f9;
    }

    .badges-grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 8px;
    }

    .badge-card {
      background: rgba(15, 23, 42, 0.75);
      border: 1.5px solid var(--border);
      border-radius: var(--radius-md);
      padding: 10px 8px;
      text-align: center;
      opacity: 0.48;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 3px;
    }

    .badge-card.unlocked {
      opacity: 1;
      background: linear-gradient(180deg, rgba(217, 119, 6, 0.25), rgba(15, 23, 42, 0.9));
      border-color: var(--amber-gold);
      box-shadow: 0 0 12px rgba(251, 191, 36, 0.22);
    }

    .badge-card.newly-unlocked {
      animation: refPulse 0.6s ease-in-out 2;
    }

    .badge-ico { font-size: 1.45rem; line-height: 1.2; }
    .badge-name { font-size: 0.8rem; font-weight: 800; color: var(--text-main); }
    .badge-desc { font-size: 0.7rem; color: var(--text-muted); line-height: 1.25; }

    .missed-preview {
      background: rgba(239, 68, 68, 0.1);
      border: 1.5px solid rgba(248, 113, 113, 0.45);
      border-radius: var(--radius-md);
      padding: 12px;
    }

    .missed-preview h3 {
      margin: 0 0 6px;
      font-size: 0.92rem;
      color: #fca5a5;
    }

    .missed-list {
      list-style: none;
      margin: 0;
      padding: 0;
      color: var(--text-muted);
      font-size: 0.94rem;
      display: grid;
      gap: 6px;
    }

    .missed-list li {
      background: rgba(15, 23, 42, 0.65);
      border-inline-start: 3px solid #f87171;
      border-radius: 8px;
      padding: 6px 10px;
      text-align: right;
    }

    .summary-actions {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 10px;
    }

    .action-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 7px;
      min-height: 50px;
      padding: 0 18px;
      border-radius: var(--radius-md);
      border: 2px solid var(--border);
      background: var(--bg-elevated);
      color: var(--text-main);
      font-family: var(--font-en);
      font-size: 0.95rem;
      font-weight: 800;
      text-decoration: none;
      cursor: pointer;
      transition: transform 0.1s ease, border-color 0.15s ease, filter 0.15s ease;
    }

    .action-btn:hover {
      border-color: var(--amber-gold);
      transform: translateY(-1px);
    }

    .action-btn.primary-rematch {
      background: linear-gradient(180deg, #dc2626, #991b1b);
      border-color: #fca5a5;
      color: #ffffff;
      box-shadow: 0 6px 18px rgba(220, 38, 38, 0.35);
    }

    .action-btn.primary-next {
      background: linear-gradient(180deg, var(--ball-orange), var(--ball-deep));
      border-color: #fdba74;
      color: #ffffff;
    }

    .page-footer {
      text-align: center;
      font-size: 0.78rem;
      color: var(--text-dim);
      padding: 6px 8px 0;
    }

    .is-hidden {
      display: none !important;
    }

    /* Responsive Breakpoints */
    @media (max-width: 680px) {
      .scoreboard,
      .summary-stats {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }

      .badges-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
    }

    @media (max-width: 520px) {
      .app-shell {
        padding: 8px 8px 34px;
        gap: 10px;
      }

      .topbar {
        padding: 8px 10px;
      }

      .toggle-row {
        width: 100%;
        justify-content: stretch;
      }

      .toggle-btn {
        flex: 1 1 0;
        padding: 0 8px;
        font-size: 0.78rem;
      }

      .tier-bar {
        gap: 6px;
      }

      .tier-btn {
        padding: 7px 6px;
        min-height: 58px;
      }

      .tier-top {
        font-size: 0.8rem;
      }

      .tier-sub {
        font-size: 0.72rem;
      }

      .options-grid:not(.tf-grid) {
        grid-template-columns: 1fr;
      }

      .game-card {
        padding: 12px;
      }

      .q-prompt-box {
        padding: 12px;
      }

      .q-footer {
        flex-direction: column;
        align-items: stretch;
      }

      .next-btn {
        width: 100%;
      }

      .handbook-summary-ar {
        display: none;
      }

      .summary-actions .action-btn {
        width: 100%;
      }
    }
  </style>
</head>
<body>
  <div class="app-shell">
    <!-- Top Navigation & Toggles -->
    <header class="topbar">
      <div class="brand-group">
        <a href="index.html" class="back-link" aria-label="Back to game hub">← Hub</a>
        <div class="brand-titles">
          <h1>🏀 Spot the Foul</h1>
          <span class="brand-ar ar" lang="ar" dir="rtl">صَفِّرِ الخَطَأ! الهمزات وتصحيح الأخطاء</span>
        </div>
      </div>

      <div class="toggle-row" role="group" aria-label="Game controls">
        <button type="button" id="soundToggle" class="toggle-btn" aria-pressed="false">
          <span class="t-dot" aria-hidden="true"></span>
          <span>🔊 Sound</span>
        </button>
        <button type="button" id="chillToggle" class="toggle-btn" aria-pressed="true">
          <span class="t-dot" aria-hidden="true"></span>
          <span>🧊 Chill</span>
        </button>
        <button type="button" id="transToggle" class="toggle-btn" aria-pressed="true">
          <span class="t-dot" aria-hidden="true"></span>
          <span>EN Hints</span>
        </button>
      </div>
    </header>

    <div class="zebra-accent" aria-hidden="true"></div>

    <main>
      <!-- Arena Scoreboard & Half-Court SVG -->
      <section class="arena-stage" aria-label="Scoreboard and basketball court">
        <div class="scoreboard">
          <div class="sb-cell sb-score">
            <span class="sb-label">Score</span>
            <span class="sb-val" id="scoreVal" role="status" aria-live="polite" data-testid="score">0</span>
          </div>
          <div class="sb-cell sb-streak">
            <span class="sb-label">Streak</span>
            <span class="sb-val" id="streakVal" role="status" aria-live="polite" data-testid="streak">0</span>
          </div>
          <div class="sb-cell sb-shot">
            <span class="sb-label">Shot</span>
            <span class="sb-val" id="shotVal">1/10</span>
          </div>
          <div class="sb-cell sb-fixed">
            <span class="sb-label">Fixed</span>
            <span class="sb-val" id="fixedVal">0</span>
          </div>
        </div>

        <div class="shot-clock-wrap" id="shotClockWrap" aria-live="off">
          <span class="shot-clock-label" id="shotClockLabel">⏱ 24s Clock</span>
          <div class="shot-clock-track" aria-hidden="true">
            <div class="shot-clock-fill" id="shotClockFill"></div>
          </div>
        </div>

        <div class="court-viewport">
          <svg class="court-svg" viewBox="0 0 640 220" role="img" aria-label="Basketball free-throw court with hoop, backboard, and referee whistle" style="direction: ltr;">
            <defs>
              <linearGradient id="arenaSky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#0f172a"/>
                <stop offset="100%" stop-color="#1e293b"/>
              </linearGradient>
              <linearGradient id="woodFloor" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#92400e"/>
                <stop offset="35%" stop-color="#b45309"/>
                <stop offset="100%" stop-color="#d97706"/>
              </linearGradient>
              <linearGradient id="ballGrad" x1="30%" y1="25%" x2="80%" y2="85%">
                <stop offset="0%" stop-color="#fb923c"/>
                <stop offset="55%" stop-color="#ea580c"/>
                <stop offset="100%" stop-color="#9a3412"/>
              </linearGradient>
              <radialGradient id="spotGlow" cx="50%" cy="20%" r="60%">
                <stop offset="0%" stop-color="#fbbf24" stop-opacity="0.28"/>
                <stop offset="100%" stop-color="#fbbf24" stop-opacity="0"/>
              </radialGradient>
            </defs>

            <!-- Arena background & overhead lights -->
            <rect x="0" y="0" width="640" height="145" fill="url(#arenaSky)"/>
            <rect x="0" y="0" width="640" height="145" fill="url(#spotGlow)"/>
            <!-- Crowd silhouette dots -->
            <g fill="#334155" opacity="0.55">
              <circle cx="48" cy="112" r="9"/><circle cx="72" cy="116" r="8"/><circle cx="98" cy="110" r="10"/>
              <circle cx="126" cy="118" r="8"/><circle cx="152" cy="112" r="9"/><circle cx="184" cy="115" r="8"/>
              <circle cx="218" cy="110" r="9"/><circle cx="250" cy="116" r="8"/><circle cx="284" cy="111" r="9"/>
              <circle cx="318" cy="117" r="8"/><circle cx="350" cy="112" r="9"/><circle cx="386" cy="116" r="8"/>
              <circle cx="422" cy="110" r="9"/><circle cx="458" cy="115" r="8"/><circle cx="585" cy="113" r="9"/>
              <circle cx="612" cy="116" r="8"/>
            </g>
            <!-- Arena roof beam & lights -->
            <rect x="0" y="0" width="640" height="12" fill="#090f1d"/>
            <g fill="#fef08a" opacity="0.9">
              <rect x="92" y="10" width="44" height="5" rx="2"/>
              <rect x="298" y="10" width="44" height="5" rx="2"/>
              <rect x="504" y="10" width="44" height="5" rx="2"/>
            </g>

            <!-- Hardwood Floor -->
            <rect x="0" y="142" width="640" height="78" fill="url(#woodFloor)"/>
            <g stroke="#78350f" stroke-width="1" opacity="0.35">
              <line x1="0" y1="156" x2="640" y2="156"/>
              <line x1="0" y1="172" x2="640" y2="172"/>
              <line x1="0" y1="188" x2="640" y2="188"/>
              <line x1="0" y1="204" x2="640" y2="204"/>
            </g>
            <!-- Painted key & court lines -->
            <polygon points="365,142 545,142 595,220 330,220" fill="#1e293b" opacity="0.58"/>
            <polyline points="0,142 640,142" fill="none" stroke="#fef3c7" stroke-width="3"/>
            <line x1="188" y1="142" x2="188" y2="220" stroke="#fef3c7" stroke-width="3" opacity="0.88"/>
            <ellipse cx="188" cy="181" rx="44" ry="30" fill="none" stroke="#fef3c7" stroke-width="2.5" stroke-dasharray="6 5" opacity="0.85"/>
            <polygon points="365,142 545,142 595,220 330,220" fill="none" stroke="#fef3c7" stroke-width="2.5" opacity="0.8"/>

            <!-- Free-throw arc preview guide -->
            <path d="M 188 150 Q 332 14 446 92" fill="none" stroke="#fbbf24" stroke-width="2" stroke-dasharray="6 7" opacity="0.38"/>

            <!-- Hoop Stanchion -->
            <rect x="536" y="64" width="14" height="108" rx="3" fill="#334155" stroke="#0f172a" stroke-width="2"/>
            <rect x="524" y="160" width="38" height="22" rx="4" fill="#1e293b" stroke="#f59e0b" stroke-width="2"/>
            <rect x="494" y="76" width="44" height="9" rx="2" fill="#475569"/>

            <!-- Backboard -->
            <rect x="486" y="34" width="12" height="72" rx="3" fill="#e2e8f0" stroke="#0f172a" stroke-width="2"/>
            <rect x="488" y="64" width="8" height="26" fill="none" stroke="#ef4444" stroke-width="2"/>

            <!-- Net (ripples on SWISH) -->
            <g id="netMesh" stroke="#f8fafc" stroke-width="2" opacity="0.92" fill="none">
              <polyline points="434,94 441,126 449,94 457,126 465,94 472,126 478,94"/>
              <line x1="436" y1="106" x2="476" y2="106"/>
              <line x1="439" y1="118" x2="473" y2="118"/>
            </g>

            <!-- Rim -->
            <rect x="430" y="88" width="56" height="7" rx="3.5" fill="#ea580c" stroke="#7c2d12" stroke-width="1.5"/>

            <!-- Referee Badge + Whistle (top left) -->
            <g id="refBadge" transform="translate(24, 24)">
              <rect x="0" y="0" width="86" height="44" rx="10" fill="#0f172a" stroke="#f8fafc" stroke-width="2"/>
              <rect x="8" y="3" width="6" height="38" fill="#f8fafc" opacity="0.16"/>
              <rect x="22" y="3" width="6" height="38" fill="#f8fafc" opacity="0.16"/>
              <rect x="36" y="3" width="6" height="38" fill="#f8fafc" opacity="0.16"/>
              <!-- Whistle SVG icon -->
              <path d="M18 22 C18 15, 29 14, 33 19 L46 19 L46 25 L34 25 C31 31, 18 30, 18 22 Z" fill="#e2e8f0" stroke="#0f172a" stroke-width="1.5"/>
              <circle cx="25" cy="22" r="2.8" fill="#0f172a"/>
              <text x="53" y="21" font-family="system-ui, sans-serif" font-size="9.5" font-weight="800" fill="#fbbf24">REF</text>
              <text x="53" y="32" font-family="system-ui, sans-serif" font-size="8" font-weight="700" fill="#cbd5e1">CALL</text>
            </g>

            <!-- Foul Flag (pops on mistake) -->
            <g id="foulFlag" transform="translate(116, 26)">
              <rect x="0" y="0" width="3" height="38" rx="1" fill="#e2e8f0"/>
              <path d="M3 2 L36 6 L31 15 L36 24 L3 26 Z" fill="#ef4444" stroke="#fecaca" stroke-width="1.5"/>
              <text x="8" y="18" font-family="system-ui, sans-serif" font-size="9" font-weight="900" fill="#ffffff">FOUL</text>
            </g>

            <!-- Animated Callout Banners -->
            <g id="swishBanner">
              <rect x="228" y="26" width="166" height="44" rx="12" fill="#14532d" stroke="#4ade80" stroke-width="2.5"/>
              <text x="311" y="54" text-anchor="middle" font-family="system-ui, sans-serif" font-size="22" font-weight="900" fill="#dcfce7" letter-spacing="1.5">SWISH! ✓</text>
            </g>
            <g id="foulBanner">
              <rect x="228" y="26" width="166" height="44" rx="12" fill="#7f1d1d" stroke="#f87171" stroke-width="2.5"/>
              <text x="311" y="54" text-anchor="middle" font-family="system-ui, sans-serif" font-size="20" font-weight="900" fill="#fee2e2" letter-spacing="1">FOUL! ✗</text>
            </g>

            <!-- Basketball at Free-Throw Line -->
            <g id="ballGroup" transform="translate(188, 152)">
              <circle cx="0" cy="0" r="19" fill="url(#ballGrad)" stroke="#431407" stroke-width="2"/>
              <path d="M -18 0 H 18 M 0 -18 V 18 M -13 -13 Q 0 0 -13 13 M 13 -13 Q 0 0 13 13" fill="none" stroke="#431407" stroke-width="1.6"/>
              <ellipse cx="-6" cy="-7" rx="5" ry="3" fill="#ffedd5" opacity="0.35" transform="rotate(-25 -6 -7)"/>
            </g>

            <!-- Subtle court label -->
            <text x="16" y="206" font-family="system-ui, sans-serif" font-size="11" font-weight="800" fill="#fef3c7" opacity="0.65" letter-spacing="1.4">FREE-THROW HAMZA LINE</text>
          </svg>
        </div>
      </section>

      <!-- Tier Selection Bar -->
      <nav class="tier-bar" aria-label="Difficulty tiers" style="margin-top: 12px;">
        <button type="button" class="tier-btn active" data-tier="1" aria-pressed="true">
          <span class="tier-top">Tier 1 · Warm-Up <span class="tier-check is-hidden" id="tierCheck1">✓</span></span>
          <span class="tier-sub ar" lang="ar" dir="rtl">همزة الوصل والقطع</span>
        </button>
        <button type="button" class="tier-btn" data-tier="2" aria-pressed="false">
          <span class="tier-top">Tier 2 · Core <span class="tier-check is-hidden" id="tierCheck2">✓</span></span>
          <span class="tier-sub ar" lang="ar" dir="rtl">الهمزة المتطرفة</span>
        </button>
        <button type="button" class="tier-btn" data-tier="3" aria-pressed="false">
          <span class="tier-top">Tier 3 · Boss <span class="tier-check is-hidden" id="tierCheck3">✓</span></span>
          <span class="tier-sub ar" lang="ar" dir="rtl">مراجعة الفيديو والإملاء</span>
        </button>
      </nav>

      <!-- Collapsible Coach Handbook (3 Verified Textbook Rule Cards) -->
      <details class="handbook-details" id="coachHandbook" style="margin-top: 12px;">
        <summary class="handbook-summary">
          <span>📋 Coach Handbook · Rules Reference (3 Cards)</span>
          <span class="handbook-summary-ar ar" lang="ar" dir="rtl">دليل القواعد</span>
        </summary>
        <div class="handbook-body" id="handbookBody"></div>
      </details>

      <!-- Active Question Card -->
      <section class="game-card" id="questionCard" aria-label="Current question" style="margin-top: 12px;">
        <div class="q-meta">
          <div class="q-pills">
            <span class="pill pill-subtype" id="subtypePill">Wasl vs. Qat'</span>
            <span class="pill pill-type" id="typePill">MCQ</span>
            <span class="pill pill-rematch is-hidden" id="rematchPill">🔁 Rematch Repair</span>
            <span class="pill pill-video is-hidden" id="videoPill">🎥 Video Review</span>
          </div>
          <span class="q-progress-text" id="qProgressText">Question 1 of 10</span>
        </div>

        <div class="progress-track" aria-hidden="true">
          <div class="progress-fill" id="progressFill"></div>
        </div>

        <div class="q-prompt-box">
          <p class="q-prompt ar" lang="ar" dir="rtl" id="qPrompt"></p>
          <p class="q-prompt-en trans" id="qPromptEn"></p>
        </div>

        <div class="options-grid" id="optionsGrid" role="group" aria-label="Answer choices"></div>

        <!-- Feedback Live Region -->
        <div class="feedback-panel is-hidden" id="feedbackPanel" aria-live="polite" aria-atomic="true">
          <div class="fb-head">
            <span class="fb-title" id="fbTitle"></span>
            <span class="fb-pts" id="fbPts"></span>
          </div>
          <div class="fb-answer-reveal is-hidden" id="fbAnswerReveal">
            <span class="fb-answer-label">Correct Call</span>
            <span class="fb-answer-val ar" lang="ar" dir="rtl" id="fbAnswerVal"></span>
          </div>
          <div class="fb-rule ar" lang="ar" dir="rtl" id="fbRule"></div>
          <p class="fb-hint trans" id="fbHint"></p>
          <div id="replayContainer"></div>
        </div>

        <div class="q-footer">
          <small class="cite" id="qCite"></small>
          <button type="button" class="next-btn is-hidden" id="nextBtn">Next Shot →</button>
        </div>
        <p class="kbd-hint trans">Tip: Press <strong>1–4</strong> to shoot, <strong>Enter</strong> for the next shot.</p>
      </section>

      <!-- End-of-Round Box Score Summary -->
      <section class="summary-card is-hidden" id="summaryCard" aria-label="Round summary" tabindex="-1" style="margin-top: 12px;">
        <div class="summary-head">
          <h2 id="summaryTitle">Final Buzzer!</h2>
          <p id="summarySubtitle"></p>
        </div>

        <div class="summary-stats">
          <div class="sum-box green">
            <span class="sum-num" id="sumScore">0</span>
            <span class="sum-lbl">Round Score</span>
          </div>
          <div class="sum-box gold">
            <span class="sum-num" id="sumAcc">0%</span>
            <span class="sum-lbl">Accuracy</span>
          </div>
          <div class="sum-box orange">
            <span class="sum-num" id="sumFixed">0</span>
            <span class="sum-lbl">Fouls Fixed</span>
          </div>
          <div class="sum-box">
            <span class="sum-num" id="sumBestStreak">0</span>
            <span class="sum-lbl">Best Streak</span>
          </div>
        </div>

        <div class="badges-section">
          <h3>🏅 Arena Badges</h3>
          <div class="badges-grid" id="badgesGrid"></div>
        </div>

        <div class="missed-preview is-hidden" id="missedPreview">
          <h3 id="missedTitle">Calls to Replay</h3>
          <ul class="missed-list" id="missedList"></ul>
        </div>

        <div class="summary-actions">
          <button type="button" class="action-btn primary-rematch is-hidden" id="rematchBtn">🔁 Rematch Missed</button>
          <button type="button" class="action-btn" id="playAgainBtn">🔄 Play Again</button>
          <button type="button" class="action-btn primary-next is-hidden" id="nextTierBtn">Next Tier →</button>
          <a href="index.html" class="action-btn">🏠 Back to Game Hub</a>
        </div>
      </section>
    </main>

    <footer class="page-footer">
      Spot the Foul · Grade 5 Arabic Hamza &amp; Spelling Review · Offline Self-Contained Edition
    </footer>
  </div>

  <script>
    (function () {
      "use strict";

      /* =====================================================================
         1. VERIFIED ITEM BANK (Embedded verbatim from explorer_m2_g3_hamza/items.json)
         ===================================================================== */
      const GAME_DATA = __VERIFIED_DATA__;

      const VIDEO_REVIEW_MAP = {
        "g3-t3-01": "err-p14",
        "g3-t3-03": "err-p22",
        "g3-t3-04": "err-p33"
      };

      const ERROR_SENTENCE_BY_ID = Object.create(null);
      for (const s of GAME_DATA.errorSpottingSentences) {
        ERROR_SENTENCE_BY_ID[s.id] = s;
      }

      const BADGE_DEFS = [
        { id: "first_whistle", icon: "📢", name: "First Whistle", desc: "Finish any round" },
        { id: "streak_3", icon: "🔥", name: "Hot Hand", desc: "Hit a 3+ streak" },
        { id: "hamza_hawk", icon: "🦅", name: "Hamza Hawk", desc: "80%+ round accuracy" },
        { id: "video_ref", icon: "🎥", name: "Video Ref", desc: "Ace a Video Review" },
        { id: "boss_clear", icon: "🏆", name: "Arena Champ", desc: "Clear Tier 3 Boss" },
        { id: "rematch_hero", icon: "💪", name: "Rematch Hero", desc: "Complete a Rematch" }
      ];

      const STORAGE_KEY = "kids_games_v1_spot-the-foul";

      /* =====================================================================
         2. SAFE LOCALSTORAGE PERSISTENCE
         ===================================================================== */
      function todayIso() {
        const d = new Date();
        const y = d.getFullYear();
        const m = String(d.getMonth() + 1).padStart(2, "0");
        const day = String(d.getDate()).padStart(2, "0");
        return `${y}-${m}-${day}`;
      }

      function defaultProgress() {
        return {
          bestScore: 0,
          bestAccuracy: 0,
          tiersCompleted: [false, false, false],
          badges: [],
          streakBest: 0,
          totalPlayed: 0,
          lastPlayed: todayIso()
        };
      }

      function loadProgress() {
        try {
          const raw = window.localStorage.getItem(STORAGE_KEY);
          if (!raw) return defaultProgress();
          const parsed = JSON.parse(raw);
          if (!parsed || typeof parsed !== "object") return defaultProgress();
          return {
            bestScore: Number.isFinite(parsed.bestScore) ? Math.max(0, Math.floor(parsed.bestScore)) : 0,
            bestAccuracy: Number.isFinite(parsed.bestAccuracy) ? Math.min(100, Math.max(0, Math.round(parsed.bestAccuracy))) : 0,
            tiersCompleted: Array.isArray(parsed.tiersCompleted) && parsed.tiersCompleted.length === 3
              ? parsed.tiersCompleted.map(Boolean)
              : [false, false, false],
            badges: Array.isArray(parsed.badges) ? parsed.badges.filter(b => typeof b === "string") : [],
            streakBest: Number.isFinite(parsed.streakBest) ? Math.max(0, Math.floor(parsed.streakBest)) : 0,
            totalPlayed: Number.isFinite(parsed.totalPlayed) ? Math.max(0, Math.floor(parsed.totalPlayed)) : 0,
            lastPlayed: typeof parsed.lastPlayed === "string" ? parsed.lastPlayed : todayIso()
          };
        } catch (err) {
          return defaultProgress();
        }
      }

      function saveProgress(prog) {
        try {
          window.localStorage.setItem(STORAGE_KEY, JSON.stringify(prog));
        } catch (err) {
          // Safe offline/restricted-storage fallback: keep playing in memory
        }
      }

      let progress = loadProgress();

      /* =====================================================================
         3. WEB AUDIO API SYNTH (Zero external audio files; OFF by default)
         ===================================================================== */
      let audioCtx = null;
      let soundEnabled = false;

      function ensureAudio() {
        if (!soundEnabled) return null;
        try {
          const AC = window.AudioContext || window.webkitAudioContext;
          if (!AC) return null;
          if (!audioCtx) audioCtx = new AC();
          if (audioCtx.state === "suspended") {
            audioCtx.resume().catch(function () {});
          }
          return audioCtx;
        } catch (err) {
          return null;
        }
      }

      function playSwishSfx() {
        const ctx = ensureAudio();
        if (!ctx) return;
        const now = ctx.currentTime;
        // Filtered noise burst for net swish
        const dur = 0.24;
        const bufSize = Math.floor(ctx.sampleRate * dur);
        const buf = ctx.createBuffer(1, bufSize, ctx.sampleRate);
        const ch = buf.getChannelData(0);
        for (let i = 0; i < bufSize; i++) {
          ch[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufSize * 0.42));
        }
        const noise = ctx.createBufferSource();
        noise.buffer = buf;
        const filt = ctx.createBiquadFilter();
        filt.type = "bandpass";
        filt.frequency.setValueAtTime(1800, now);
        filt.frequency.exponentialRampToValueAtTime(4200, now + dur);
        filt.Q.value = 1.8;
        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0.18, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
        noise.connect(filt).connect(gain).connect(ctx.destination);
        noise.start(now);

        // Positive chime
        const osc = ctx.createOscillator();
        const g2 = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(523.25, now + 0.04);
        osc.frequency.setValueAtTime(659.25, now + 0.14);
        g2.gain.setValueAtTime(0.09, now + 0.04);
        g2.gain.exponentialRampToValueAtTime(0.001, now + 0.34);
        osc.connect(g2).connect(ctx.destination);
        osc.start(now + 0.04);
        osc.stop(now + 0.35);
      }

      function playWhistleFoulSfx() {
        const ctx = ensureAudio();
        if (!ctx) return;
        const now = ctx.currentTime;
        // Referee pea-whistle chirp (two detuned sines + gentle AM modulation)
        const osc1 = ctx.createOscillator();
        const osc2 = ctx.createOscillator();
        const lfo = ctx.createOscillator();
        const lfoGain = ctx.createGain();
        const master = ctx.createGain();

        osc1.type = "sine";
        osc2.type = "sine";
        osc1.frequency.setValueAtTime(2480, now);
        osc2.frequency.setValueAtTime(2565, now);
        lfo.frequency.setValueAtTime(34, now);
        lfoGain.gain.setValueAtTime(40, now);
        lfo.connect(lfoGain);
        lfoGain.connect(osc1.frequency);

        master.gain.setValueAtTime(0.001, now);
        master.gain.linearRampToValueAtTime(0.09, now + 0.025);
        master.gain.setValueAtTime(0.085, now + 0.22);
        master.gain.exponentialRampToValueAtTime(0.001, now + 0.34);

        osc1.connect(master);
        osc2.connect(master);
        master.connect(ctx.destination);
        osc1.start(now);
        osc2.start(now);
        lfo.start(now);
        osc1.stop(now + 0.36);
        osc2.stop(now + 0.36);
        lfo.stop(now + 0.36);

        // Soft rim thud
        const thud = ctx.createOscillator();
        const tg = ctx.createGain();
        thud.type = "sine";
        thud.frequency.setValueAtTime(140, now + 0.12);
        thud.frequency.exponentialRampToValueAtTime(52, now + 0.28);
        tg.gain.setValueAtTime(0.14, now + 0.12);
        tg.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
        thud.connect(tg).connect(ctx.destination);
        thud.start(now + 0.12);
        thud.stop(now + 0.31);
      }

      function playFanfareSfx() {
        const ctx = ensureAudio();
        if (!ctx) return;
        const notes = [523.25, 659.25, 783.99, 1046.5];
        const now = ctx.currentTime;
        notes.forEach(function (freq, idx) {
          const osc = ctx.createOscillator();
          const g = ctx.createGain();
          const t = now + idx * 0.09;
          osc.type = "triangle";
          osc.frequency.setValueAtTime(freq, t);
          g.gain.setValueAtTime(0.08, t);
          g.gain.exponentialRampToValueAtTime(0.001, t + 0.36);
          osc.connect(g).connect(ctx.destination);
          osc.start(t);
          osc.stop(t + 0.38);
        });
      }

      /* =====================================================================
         4. DOM REFERENCES & HELPERS
         ===================================================================== */
      const el = {
        soundToggle: document.getElementById("soundToggle"),
        chillToggle: document.getElementById("chillToggle"),
        transToggle: document.getElementById("transToggle"),
        scoreVal: document.getElementById("scoreVal"),
        streakVal: document.getElementById("streakVal"),
        shotVal: document.getElementById("shotVal"),
        fixedVal: document.getElementById("fixedVal"),
        shotClockWrap: document.getElementById("shotClockWrap"),
        shotClockLabel: document.getElementById("shotClockLabel"),
        shotClockFill: document.getElementById("shotClockFill"),
        ballGroup: document.getElementById("ballGroup"),
        netMesh: document.getElementById("netMesh"),
        foulFlag: document.getElementById("foulFlag"),
        refBadge: document.getElementById("refBadge"),
        swishBanner: document.getElementById("swishBanner"),
        foulBanner: document.getElementById("foulBanner"),
        tierBtns: Array.from(document.querySelectorAll(".tier-btn")),
        handbookBody: document.getElementById("handbookBody"),
        questionCard: document.getElementById("questionCard"),
        subtypePill: document.getElementById("subtypePill"),
        typePill: document.getElementById("typePill"),
        rematchPill: document.getElementById("rematchPill"),
        videoPill: document.getElementById("videoPill"),
        qProgressText: document.getElementById("qProgressText"),
        progressFill: document.getElementById("progressFill"),
        qPrompt: document.getElementById("qPrompt"),
        qPromptEn: document.getElementById("qPromptEn"),
        optionsGrid: document.getElementById("optionsGrid"),
        feedbackPanel: document.getElementById("feedbackPanel"),
        fbTitle: document.getElementById("fbTitle"),
        fbPts: document.getElementById("fbPts"),
        fbAnswerReveal: document.getElementById("fbAnswerReveal"),
        fbAnswerVal: document.getElementById("fbAnswerVal"),
        fbRule: document.getElementById("fbRule"),
        fbHint: document.getElementById("fbHint"),
        replayContainer: document.getElementById("replayContainer"),
        qCite: document.getElementById("qCite"),
        nextBtn: document.getElementById("nextBtn"),
        summaryCard: document.getElementById("summaryCard"),
        summaryTitle: document.getElementById("summaryTitle"),
        summarySubtitle: document.getElementById("summarySubtitle"),
        sumScore: document.getElementById("sumScore"),
        sumAcc: document.getElementById("sumAcc"),
        sumFixed: document.getElementById("sumFixed"),
        sumBestStreak: document.getElementById("sumBestStreak"),
        badgesGrid: document.getElementById("badgesGrid"),
        missedPreview: document.getElementById("missedPreview"),
        missedTitle: document.getElementById("missedTitle"),
        missedList: document.getElementById("missedList"),
        rematchBtn: document.getElementById("rematchBtn"),
        playAgainBtn: document.getElementById("playAgainBtn"),
        nextTierBtn: document.getElementById("nextTierBtn")
      };

      function esc(str) {
        return String(str)
          .replace(/&/g, "&amp;")
          .replace(/</g, "&lt;")
          .replace(/>/g, "&gt;")
          .replace(/"/g, "&quot;")
          .replace(/'/g, "&#39;");
      }

      function formatCitationText(obj) {
        const parts = [];
        if (obj.sourceLabel) parts.push(obj.sourceLabel);
        const label = obj.sourceLabel || "";
        if (obj.pdf != null && !new RegExp("PDF\\s*" + obj.pdf + "\\b", "i").test(label)) {
          parts.push("PDF " + obj.pdf);
        }
        if (obj.printed != null && !new RegExp("(?:pr\\.|p\\.|printed)\\s*" + obj.printed + "\\b", "i").test(label)) {
          parts.push("printed " + obj.printed);
        }
        return parts.join(" · ");
      }

      function subtypeLabel(subtype) {
        switch (subtype) {
          case "wasl-qat": return "Wasl vs. Qat'";
          case "mutatarrifa": return "Ending Hamza";
          case "spot-foul": return "Spot the Foul";
          case "dictation-mcq": return "Official Dictation";
          default: return "Hamza Check";
        }
      }

      function shuffleArray(arr) {
        const copy = arr.slice();
        for (let i = copy.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          const tmp = copy[i];
          copy[i] = copy[j];
          copy[j] = tmp;
        }
        return copy;
      }

      /* =====================================================================
         5. COACH HANDBOOK RENDERING (3 Verified Textbook Rule Cards)
         ===================================================================== */
      function renderHandbook() {
        el.handbookBody.innerHTML = "";
        for (const r of GAME_DATA.rulesReference) {
          const card = document.createElement("article");
          card.className = "rule-card";

          const head = document.createElement("div");
          head.className = "rule-head";
          const tAr = document.createElement("span");
          tAr.className = "rule-title-ar ar";
          tAr.lang = "ar";
          tAr.dir = "rtl";
          tAr.textContent = r.titleAr;
          const tEn = document.createElement("span");
          tEn.className = "rule-title-en trans";
          tEn.textContent = r.titleEn;
          head.appendChild(tAr);
          head.appendChild(tEn);
          card.appendChild(head);

          const ruleAr = document.createElement("p");
          ruleAr.className = "rule-text-ar ar";
          ruleAr.lang = "ar";
          ruleAr.dir = "rtl";
          ruleAr.textContent = r.ruleAr;
          card.appendChild(ruleAr);

          const tipBox = document.createElement("div");
          tipBox.className = "rule-tip-box";
          if (r.tipAr) {
            const tipArEl = document.createElement("div");
            tipArEl.className = "ar";
            tipArEl.lang = "ar";
            tipArEl.dir = "rtl";
            tipArEl.textContent = r.tipAr;
            tipBox.appendChild(tipArEl);
          }
          if (r.tipEn) {
            const tipEnEl = document.createElement("p");
            tipEnEl.className = "rule-tip-en trans";
            tipEnEl.textContent = "Coach Tip: " + r.tipEn;
            tipBox.appendChild(tipEnEl);
          }
          card.appendChild(tipBox);

          // Example groups
          const exWrap = document.createElement("div");
          exWrap.className = "example-groups";

          function addExampleRow(label, words, chipClass) {
            const row = document.createElement("div");
            row.className = "ex-row";
            const lbl = document.createElement("span");
            lbl.className = "ex-tag";
            lbl.textContent = label;
            row.appendChild(lbl);
            for (const w of words) {
              const chip = document.createElement("span");
              chip.className = "ex-chip ar" + (chipClass ? " " + chipClass : "");
              chip.lang = "ar";
              chip.dir = "rtl";
              chip.textContent = w;
              row.appendChild(chip);
            }
            exWrap.appendChild(row);
          }

          if (r.examples.qat) addExampleRow("Qat' (قطع)", r.examples.qat, "");
          if (r.examples.wasl) addExampleRow("Wasl (وصل)", r.examples.wasl, "wasl");
          if (r.examples.sukun) addExampleRow("Sukun (ساكن)", r.examples.sukun, "");
          if (r.examples.madd) addExampleRow("Madd (مدّ)", r.examples.madd, "wasl");
          if (r.examples.fatha) addExampleRow("Fatha (فتحة → أ)", r.examples.fatha, "");
          if (r.examples.otherSeats) {
            if (r.examples.otherSeats.kasra_ya) {
              addExampleRow("Kasra (كسرة → ئ)", r.examples.otherSeats.kasra_ya, "wasl");
            }
            if (r.examples.otherSeats.damma_waw) {
              addExampleRow("Damma (ضمة → ؤ)", r.examples.otherSeats.damma_waw, "");
            }
          }
          card.appendChild(exWrap);

          if (r.tanweenNoteAr) {
            const tn = document.createElement("p");
            tn.className = "tanween-note ar";
            tn.lang = "ar";
            tn.dir = "rtl";
            tn.textContent = r.tanweenNoteAr;
            card.appendChild(tn);
          }

          const cite = document.createElement("small");
          cite.className = "cite";
          cite.textContent = "Source: " + formatCitationText(r);
          card.appendChild(cite);

          el.handbookBody.appendChild(card);
        }
      }

      /* =====================================================================
         6. INTERACTIVE VIDEO REVIEW REPLAY CARD (P14, P22, P33)
         ===================================================================== */
      function buildHighlightedSentenceHtml(sentence, tokens, cls) {
        const parts = sentence.split(/(\s+)/);
        const targetQueue = tokens.slice();
        return parts.map(function (seg) {
          if (/^\s+$/.test(seg)) return seg;
          // Preserve trailing Arabic/Latin period or comma while matching core token
          const match = seg.match(/^(.+?)([.،:!؟]+)$/);
          const core = match ? match[1] : seg;
          const tail = match ? match[2] : "";

          if (targetQueue.length > 0 && targetQueue[0] === seg) {
            targetQueue.shift();
            return `<span class="${cls}">${esc(seg)}</span>`;
          }
          if (targetQueue.length > 0 && targetQueue[0] === core) {
            targetQueue.shift();
            return `<span class="${cls}">${esc(core)}</span>${esc(tail)}`;
          }
          return esc(seg);
        }).join("");
      }

      function renderVideoReplayCard(errObj) {
        el.replayContainer.innerHTML = "";
        if (!errObj) return;

        const wrap = document.createElement("div");
        wrap.className = "replay-card";
        wrap.setAttribute("data-testid", "video-replay-card");

        const header = document.createElement("div");
        header.className = "replay-header";
        const badge = document.createElement("span");
        badge.className = "replay-badge";
        badge.textContent = "🎥 Video Review Replay · Official Breakdown";
        const cnt = document.createElement("span");
        cnt.className = "replay-count";
        cnt.textContent = `${errObj.foulCount} Fouls Fixed`;
        header.appendChild(badge);
        header.appendChild(cnt);
        wrap.appendChild(header);

        const rawBlock = document.createElement("div");
        rawBlock.className = "replay-sentence-block";
        const rawLbl = document.createElement("span");
        rawLbl.className = "replay-sublabel";
        rawLbl.textContent = "Original Printed Sentence (Fouls Marked)";
        const rawLine = document.createElement("p");
        rawLine.className = "replay-line ar";
        rawLine.lang = "ar";
        rawLine.dir = "rtl";
        rawLine.innerHTML = buildHighlightedSentenceHtml(
          errObj.originalRaw,
          errObj.fouls.map(f => f.wrong),
          "tok-wrong"
        );
        rawBlock.appendChild(rawLbl);
        rawBlock.appendChild(rawLine);
        wrap.appendChild(rawBlock);

        const corrBlock = document.createElement("div");
        corrBlock.className = "replay-sentence-block";
        const corrLbl = document.createElement("span");
        corrLbl.className = "replay-sublabel";
        corrLbl.textContent = "Corrected Clean Play";
        const corrLine = document.createElement("p");
        corrLine.className = "replay-line ar";
        corrLine.lang = "ar";
        corrLine.dir = "rtl";
        corrLine.innerHTML = buildHighlightedSentenceHtml(
          errObj.corrected,
          errObj.fouls.map(f => f.right),
          "tok-right"
        );
        corrBlock.appendChild(corrLbl);
        corrBlock.appendChild(corrLine);
        wrap.appendChild(corrBlock);

        const list = document.createElement("ul");
        list.className = "foul-list";
        for (const f of errObj.fouls) {
          const li = document.createElement("li");
          li.className = "foul-row";

          const pair = document.createElement("div");
          pair.className = "foul-pair ar";
          pair.lang = "ar";
          pair.dir = "rtl";

          const wSpan = document.createElement("span");
          wSpan.className = "tok-wrong";
          wSpan.textContent = f.wrong;
          const arrow = document.createElement("span");
          arrow.className = "foul-arrow";
          arrow.setAttribute("aria-label", "becomes");
          arrow.textContent = "→";
          const rSpan = document.createElement("span");
          rSpan.className = "tok-right";
          rSpan.textContent = f.right;

          pair.appendChild(wSpan);
          pair.appendChild(arrow);
          pair.appendChild(rSpan);

          const why = document.createElement("div");
          why.className = "foul-why ar";
          why.lang = "ar";
          why.dir = "rtl";
          why.textContent = f.rule;

          li.appendChild(pair);
          li.appendChild(why);
          list.appendChild(li);
        }
        wrap.appendChild(list);

        if (errObj.note) {
          const note = document.createElement("p");
          note.className = "fb-hint trans";
          note.style.margin = "0";
          note.style.fontSize = "0.82rem";
          note.style.color = "#93c5fd";
          note.textContent = "Ref Note: " + errObj.note;
          wrap.appendChild(note);
        }

        el.replayContainer.appendChild(wrap);
      }

      /* =====================================================================
         7. GAME STATE & SHOT-CLOCK TIMER
         ===================================================================== */
      const SHOT_CLOCK_SECONDS = 24;

      const state = {
        currentTier: 1,
        isRematch: false,
        queue: [],
        index: 0,
        renderedOptions: [], // [{ text, origIdx }]
        answered: false,
        roundScore: 0,
        roundCorrect: 0,
        streak: 0,
        roundBestStreak: 0,
        missedItems: [],
        newBadges: [],
        chillMode: true,
        showTrans: true,
        clockRemaining: SHOT_CLOCK_SECONDS,
        clockTimerId: null,
        videoRefHitThisRound: false
      };

      function stopShotClock() {
        if (state.clockTimerId !== null) {
          window.clearInterval(state.clockTimerId);
          state.clockTimerId = null;
        }
      }

      function updateShotClockUi() {
        const active = !state.chillMode && !state.answered && el.summaryCard.classList.contains("is-hidden");
        el.shotClockWrap.classList.toggle("active", !state.chillMode);
        const pct = Math.max(0, Math.min(100, (state.clockRemaining / SHOT_CLOCK_SECONDS) * 100));
        el.shotClockFill.style.width = pct + "%";
        el.shotClockFill.classList.remove("warn", "danger");
        if (state.clockRemaining <= 6) {
          el.shotClockFill.classList.add("danger");
        } else if (state.clockRemaining <= 12) {
          el.shotClockFill.classList.add("warn");
        }
        el.shotClockLabel.textContent = state.answered
          ? "⏱ Whistle"
          : `⏱ ${Math.ceil(state.clockRemaining)}s Clock`;
        if (!active && state.chillMode) {
          el.shotClockWrap.classList.remove("active");
        }
      }

      function startShotClock() {
        stopShotClock();
        state.clockRemaining = SHOT_CLOCK_SECONDS;
        updateShotClockUi();
        if (state.chillMode || state.answered) return;

        state.clockTimerId = window.setInterval(function () {
          if (state.chillMode || state.answered) {
            stopShotClock();
            return;
          }
          state.clockRemaining = Math.max(0, state.clockRemaining - 0.25);
          updateShotClockUi();
          if (state.clockRemaining <= 0) {
            stopShotClock();
            handleTimeout();
          }
        }, 250);
      }

      /* =====================================================================
         8. COURT ANIMATION HELPERS
         ===================================================================== */
      function resetCourtAnimations() {
        const nodes = [el.ballGroup, el.netMesh, el.foulFlag, el.refBadge, el.swishBanner, el.foulBanner];
        for (const n of nodes) {
          n.classList.remove("anim-swish", "anim-foul", "swish-ripple", "wave", "pulse", "show");
        }
      }

      function triggerSwishAnimation() {
        resetCourtAnimations();
        void el.ballGroup.getBoundingClientRect();
        el.ballGroup.classList.add("anim-swish");
        el.netMesh.classList.add("swish-ripple");
        el.swishBanner.classList.add("show");
      }

      function triggerFoulAnimation() {
        resetCourtAnimations();
        void el.ballGroup.getBoundingClientRect();
        el.ballGroup.classList.add("anim-foul");
        el.foulFlag.classList.add("wave");
        el.refBadge.classList.add("pulse");
        el.foulBanner.classList.add("show");
      }

      /* =====================================================================
         9. HUD & TIER UI SYNC
         ===================================================================== */
      function updateScoreboard() {
        el.scoreVal.textContent = String(state.roundScore);
        el.streakVal.textContent = String(state.streak);
        const total = state.queue.length || 1;
        const shotNum = Math.min(state.index + 1, total);
        el.shotVal.textContent = `${shotNum}/${total}`;
        el.fixedVal.textContent = String(state.roundCorrect);
      }

      function updateTierButtons() {
        for (const btn of el.tierBtns) {
          const t = Number(btn.getAttribute("data-tier"));
          const active = t === state.currentTier;
          btn.classList.toggle("active", active);
          btn.setAttribute("aria-pressed", String(active));
          const check = document.getElementById("tierCheck" + t);
          if (check) {
            check.classList.toggle("is-hidden", !progress.tiersCompleted[t - 1]);
          }
        }
      }

      /* =====================================================================
         10. ROUND LIFECYCLE
         ===================================================================== */
      function startRound(tier, rematchItems) {
        stopShotClock();
        state.currentTier = tier;
        state.isRematch = Array.isArray(rematchItems) && rematchItems.length > 0;
        state.queue = state.isRematch
          ? rematchItems.slice()
          : GAME_DATA.items.filter(it => it.tier === tier);
        state.index = 0;
        state.answered = false;
        state.roundScore = 0;
        state.roundCorrect = 0;
        state.streak = 0;
        state.roundBestStreak = 0;
        state.missedItems = [];
        state.newBadges = [];
        state.videoRefHitThisRound = false;

        el.summaryCard.classList.add("is-hidden");
        el.questionCard.classList.remove("is-hidden");
        updateTierButtons();
        renderCurrentQuestion();
      }

      function renderCurrentQuestion() {
        const item = state.queue[state.index];
        if (!item) {
          finishRound();
          return;
        }

        state.answered = false;
        resetCourtAnimations();

        // Update meta pills
        el.subtypePill.textContent = subtypeLabel(item.subtype);
        el.typePill.textContent = item.type === "tf" ? "True / False" : "MCQ";
        el.rematchPill.classList.toggle("is-hidden", !state.isRematch);
        const hasVideoReplay = Object.prototype.hasOwnProperty.call(VIDEO_REVIEW_MAP, item.id);
        el.videoPill.classList.toggle("is-hidden", !hasVideoReplay);

        const total = state.queue.length;
        el.qProgressText.textContent = state.isRematch
          ? `Rematch ${state.index + 1} of ${total}`
          : `Question ${state.index + 1} of ${total}`;
        el.progressFill.style.width = `${Math.round((state.index / total) * 100)}%`;

        // Prompt
        el.qPrompt.textContent = item.prompt;
        el.qPromptEn.textContent = item.promptEn;

        // Build option list: keep True/False fixed ["صح", "خطأ"], shuffle MCQ at runtime!
        const indexedOptions = item.options.map((text, origIdx) => ({ text, origIdx }));
        state.renderedOptions = item.type === "tf" ? indexedOptions : shuffleArray(indexedOptions);

        const maxLen = Math.max(...state.renderedOptions.map(o => o.text.length));
        el.optionsGrid.classList.remove("tf-grid", "single-col");
        if (item.type === "tf") {
          el.optionsGrid.classList.add("tf-grid");
        } else if (maxLen > 28) {
          el.optionsGrid.classList.add("single-col");
        }

        el.optionsGrid.innerHTML = "";
        state.renderedOptions.forEach(function (opt, btnIdx) {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "opt-btn";
          btn.setAttribute("data-opt-idx", String(btnIdx));

          const key = document.createElement("span");
          key.className = "opt-key";
          key.setAttribute("aria-hidden", "true");
          key.textContent = String(btnIdx + 1);

          const txt = document.createElement("span");
          txt.className = "opt-text ar";
          txt.lang = "ar";
          txt.dir = "rtl";
          txt.textContent = opt.text;

          const status = document.createElement("span");
          status.className = "opt-status";
          status.setAttribute("aria-hidden", "true");
          status.textContent = "";

          btn.appendChild(key);
          btn.appendChild(txt);
          btn.appendChild(status);
          btn.addEventListener("click", function () {
            submitAnswer(btnIdx);
          });

          el.optionsGrid.appendChild(btn);
        });

        // Hide feedback & next button
        el.feedbackPanel.classList.add("is-hidden");
        el.feedbackPanel.classList.remove("fb-ok", "fb-bad");
        el.fbAnswerReveal.classList.add("is-hidden");
        el.replayContainer.innerHTML = "";
        el.nextBtn.classList.add("is-hidden");

        // Render visible citation (generic sourceLabel + PDF/printed page only)
        const citeText = formatCitationText(item);
        el.qCite.innerHTML = "";
        const citeLabel = document.createElement("span");
        citeLabel.textContent = citeText;
        const ver = document.createElement("span");
        ver.className = "cite-verified";
        ver.textContent = "✓ Verified";
        el.qCite.appendChild(citeLabel);
        el.qCite.appendChild(ver);

        updateScoreboard();
        startShotClock();
      }

      function unlockBadge(badgeId) {
        if (!progress.badges.includes(badgeId)) {
          progress.badges.push(badgeId);
          state.newBadges.push(badgeId);
        }
      }

      function revealAnswerFeedback(item, chosenBtnIdx, timedOut) {
        const isCorrect = !timedOut && chosenBtnIdx !== null && state.renderedOptions[chosenBtnIdx].origIdx === item.answer;
        const isVideoItem = Object.prototype.hasOwnProperty.call(VIDEO_REVIEW_MAP, item.id);
        let ptsEarned = 0;

        // Lock all option buttons
        const btns = Array.from(el.optionsGrid.querySelectorAll(".opt-btn"));
        btns.forEach(function (btn, idx) {
          btn.disabled = true;
          btn.setAttribute("aria-disabled", "true");
          const opt = state.renderedOptions[idx];
          const status = btn.querySelector(".opt-status");
          if (opt.origIdx === item.answer) {
            btn.classList.add("is-correct");
            status.textContent = "✓";
          } else if (idx === chosenBtnIdx && !isCorrect) {
            btn.classList.add("is-wrong");
            status.textContent = "✗";
          } else {
            btn.classList.add("is-dimmed");
          }
        });

        if (isCorrect) {
          state.roundCorrect += 1;
          state.streak += 1;
          if (state.streak > state.roundBestStreak) {
            state.roundBestStreak = state.streak;
          }
          if (state.streak > progress.streakBest) {
            progress.streakBest = state.streak;
          }
          ptsEarned = state.isRematch ? 8 : 10;
          if (state.streak >= 3) {
            ptsEarned += 5;
            unlockBadge("streak_3");
          }
          if (isVideoItem) {
            ptsEarned += 10;
            state.videoRefHitThisRound = true;
            unlockBadge("video_ref");
          }
          state.roundScore += ptsEarned;
          triggerSwishAnimation();
          playSwishSfx();

          el.feedbackPanel.classList.add("fb-ok");
          el.fbTitle.textContent = state.streak >= 3
            ? "🔥 SWISH! On Fire — Clean Call!"
            : "🏀 SWISH! Clean Call!";
          el.fbPts.textContent = `+${ptsEarned} pts`;
          el.fbAnswerReveal.classList.add("is-hidden");
        } else {
          state.streak = 0;
          state.missedItems.push(item);
          triggerFoulAnimation();
          playWhistleFoulSfx();

          el.feedbackPanel.classList.add("fb-bad");
          el.fbTitle.textContent = timedOut
            ? "⏱ Shot Clock Whistle — Time's Up!"
            : "📢 FOUL! Whistle Blown — Check the Rule";
          el.fbPts.textContent = "+0 pts";
          el.fbAnswerReveal.classList.remove("is-hidden");
          el.fbAnswerVal.textContent = item.options[item.answer];
        }

        el.fbRule.textContent = item.foulRule;
        el.fbHint.textContent = item.hint;

        // Render interactive Video Review replay card for P14, P22, P33!
        if (isVideoItem) {
          const errObj = ERROR_SENTENCE_BY_ID[VIDEO_REVIEW_MAP[item.id]];
          renderVideoReplayCard(errObj);
        }

        el.feedbackPanel.classList.remove("is-hidden");
        el.nextBtn.textContent = state.index + 1 >= state.queue.length ? "View Box Score →" : "Next Shot →";
        el.nextBtn.classList.remove("is-hidden");
        el.progressFill.style.width = `${Math.round(((state.index + 1) / state.queue.length) * 100)}%`;

        updateScoreboard();
        updateShotClockUi();
      }

      function submitAnswer(btnIdx) {
        if (state.answered) return; // double-click / rapid-tap guard
        state.answered = true;
        stopShotClock();
        const item = state.queue[state.index];
        revealAnswerFeedback(item, btnIdx, false);
      }

      function handleTimeout() {
        if (state.answered) return;
        state.answered = true;
        const item = state.queue[state.index];
        revealAnswerFeedback(item, null, true);
      }

      function advanceQuestion() {
        if (!state.answered) return;
        state.index += 1;
        if (state.index >= state.queue.length) {
          finishRound();
        } else {
          renderCurrentQuestion();
        }
      }

      function finishRound() {
        stopShotClock();
        updateShotClockUi();
        const total = state.queue.length || 1;
        const accuracy = Math.round((state.roundCorrect / total) * 100);

        // Update persistent stats & badges
        progress.totalPlayed += 1;
        progress.lastPlayed = todayIso();
        if (state.roundScore > progress.bestScore) progress.bestScore = state.roundScore;
        if (accuracy > progress.bestAccuracy) progress.bestAccuracy = accuracy;
        if (state.roundBestStreak > progress.streakBest) progress.streakBest = state.roundBestStreak;

        unlockBadge("first_whistle");
        if (accuracy >= 80) unlockBadge("hamza_hawk");
        if (state.isRematch) {
          unlockBadge("rematch_hero");
        } else {
          progress.tiersCompleted[state.currentTier - 1] = true;
          if (state.currentTier === 3) {
            unlockBadge("boss_clear");
          }
        }
        saveProgress(progress);
        updateTierButtons();
        playFanfareSfx();

        // Swap views
        el.questionCard.classList.add("is-hidden");
        el.summaryCard.classList.remove("is-hidden");

        el.summaryTitle.textContent = state.isRematch
          ? (state.missedItems.length === 0 ? "🔁 Rematch Cleared!" : "🔁 Rematch Complete!")
          : (accuracy === 100 ? "🏆 Perfect Game!" : "🏀 Final Buzzer!");
        el.summarySubtitle.textContent = state.isRematch
          ? `You repaired ${state.roundCorrect} of ${total} missed calls.`
          : `Tier ${state.currentTier} finished — ${state.roundCorrect} of ${total} calls right!`;

        el.sumScore.textContent = String(state.roundScore);
        el.sumAcc.textContent = `${accuracy}%`;
        el.sumFixed.textContent = `${state.roundCorrect}/${total}`;
        el.sumBestStreak.textContent = String(state.roundBestStreak);

        // Render badges grid
        el.badgesGrid.innerHTML = "";
        for (const b of BADGE_DEFS) {
          const unlocked = progress.badges.includes(b.id);
          const isNew = state.newBadges.includes(b.id);
          const div = document.createElement("div");
          div.className = "badge-card" + (unlocked ? " unlocked" : "") + (isNew ? " newly-unlocked" : "");
          div.innerHTML = `<span class="badge-ico" aria-hidden="true">${esc(b.icon)}</span>` +
                          `<span class="badge-name">${esc(b.name)}</span>` +
                          `<span class="badge-desc">${esc(b.desc)}</span>`;
          el.badgesGrid.appendChild(div);
        }

        // Missed items preview & Rematch Missed button
        if (state.missedItems.length > 0) {
          el.missedPreview.classList.remove("is-hidden");
          el.missedTitle.textContent = `${state.missedItems.length} Call(s) to Rematch:`;
          el.missedList.innerHTML = "";
          for (const mi of state.missedItems) {
            const li = document.createElement("li");
            li.className = "ar";
            li.lang = "ar";
            li.dir = "rtl";
            li.textContent = `${mi.foulRule} — (${mi.options[mi.answer]})`;
            el.missedList.appendChild(li);
          }
          el.rematchBtn.classList.remove("is-hidden");
          el.rematchBtn.textContent = `🔁 Rematch Missed (${state.missedItems.length})`;
        } else {
          el.missedPreview.classList.add("is-hidden");
          el.rematchBtn.classList.add("is-hidden");
        }

        // Next tier button
        if (!state.isRematch && state.currentTier < 3) {
          el.nextTierBtn.classList.remove("is-hidden");
          el.nextTierBtn.textContent = `Start Tier ${state.currentTier + 1} →`;
        } else {
          el.nextTierBtn.classList.add("is-hidden");
        }

        el.summaryCard.focus();
      }

      /* =====================================================================
         11. EVENT LISTENERS & CONTROLS
         ===================================================================== */
      el.soundToggle.addEventListener("click", function () {
        soundEnabled = !soundEnabled;
        el.soundToggle.setAttribute("aria-pressed", String(soundEnabled));
        if (soundEnabled) {
          playSwishSfx();
        }
      });

      el.chillToggle.addEventListener("click", function () {
        state.chillMode = !state.chillMode;
        el.chillToggle.setAttribute("aria-pressed", String(state.chillMode));
        if (state.chillMode) {
          stopShotClock();
        } else if (!state.answered && el.summaryCard.classList.contains("is-hidden")) {
          startShotClock();
        }
        updateShotClockUi();
      });

      el.transToggle.addEventListener("click", function () {
        state.showTrans = !state.showTrans;
        el.transToggle.setAttribute("aria-pressed", String(state.showTrans));
        document.body.classList.toggle("hide-trans", !state.showTrans);
      });

      for (const btn of el.tierBtns) {
        btn.addEventListener("click", function () {
          const tier = Number(btn.getAttribute("data-tier"));
          if (tier >= 1 && tier <= 3) {
            startRound(tier, null);
          }
        });
      }

      el.nextBtn.addEventListener("click", advanceQuestion);

      el.rematchBtn.addEventListener("click", function () {
        if (state.missedItems.length > 0) {
          startRound(state.currentTier, state.missedItems.slice());
        }
      });

      el.playAgainBtn.addEventListener("click", function () {
        startRound(state.currentTier, null);
      });

      el.nextTierBtn.addEventListener("click", function () {
        if (state.currentTier < 3) {
          startRound(state.currentTier + 1, null);
        }
      });

      // Keyboard shortcuts (1-4 to pick option, Enter for Next when answered)
      document.addEventListener("keydown", function (e) {
        if (el.summaryCard.classList.contains("is-hidden") === false) return;
        const tag = e.target && e.target.tagName ? e.target.tagName.toLowerCase() : "";
        if (tag === "summary" || tag === "input" || tag === "textarea") return;

        if (!state.answered && ["1", "2", "3", "4"].includes(e.key)) {
          const idx = Number(e.key) - 1;
          if (idx >= 0 && idx < state.renderedOptions.length) {
            e.preventDefault();
            submitAnswer(idx);
          }
        } else if (state.answered && e.key === "Enter" && tag !== "button" && tag !== "a") {
          e.preventDefault();
          advanceQuestion();
        }
      });

      // Initialize app
      renderHandbook();
      updateTierButtons();
      startRound(1, null);
    })();
  </script>
</body>
</html>
"""


if __name__ == "__main__":
    main()
