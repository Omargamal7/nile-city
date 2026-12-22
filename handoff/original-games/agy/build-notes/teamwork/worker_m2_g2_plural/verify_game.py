import json
import os
import re
import sys
from playwright.sync_api import sync_playwright

HTML_PATH = "/home/antigravity/kids-games/plural-crafting.html"
ITEMS_PATH = "/home/antigravity/.agents/teamwork/explorer_m2_g2_plural/items.json"
SCRATCH_DIR = "/home/antigravity/.gemini/jetski/scratch/teamwork_tmp/worker_m2_g2_plural"
os.makedirs(SCRATCH_DIR, exist_ok=True)

assert os.path.isfile(HTML_PATH) and not os.path.islink(HTML_PATH), "HTML must be regular file, not symlink"

with open(HTML_PATH, "r", encoding="utf-8") as f:
    html = f.read()

with open(ITEMS_PATH, "r", encoding="utf-8") as f:
    ref = json.load(f)

# 1. Static privacy / IP / offline checks
forbidden_patterns = {
    "ip_brands": r"minecraft|mojang|redstone|creeper",
    "privacy": r"toddle|\bmls\b|learn care belong|primary\s*5[a-h]|grade\s*5[a-h]|camscanner|eyJ",
    "external_net": r"https?://|//cdn\.|fetch\s*\(|XMLHttpRequest",
}
for name, pat in forbidden_patterns.items():
    hits = re.findall(pat, html, re.I)
    assert not hits, f"Static check failed ({name}): {hits}"
print("[PASS] Static privacy / IP / offline regex checks: 0 matches.")

# Extract embedded ITEMS JSON and compare verbatim against items.json
m = re.search(r"const ITEMS = (\[.*?\]);", html, re.S)
assert m, "Could not locate embedded ITEMS array"
embedded = json.loads(m.group(1))
assert len(embedded) == len(ref["items"]) == 30, f"Item count mismatch: {len(embedded)}"
for emb, orig in zip(embedded, ref["items"]):
    for key in ["id", "tier", "type", "subtype", "options", "answer", "pluralType", "oreBonus", "prompt", "promptEn", "hint", "sourceLabel", "pdf", "printed", "verifiedBy", "answerBasis"]:
        assert emb.get(key) == orig.get(key), f"Mismatch on {orig['id']}.{key}"
    if "baseWord" in orig:
        assert emb.get("baseWord") == orig["baseWord"]
    if "endingOptions" in orig:
        assert emb.get("endingOptions") == orig["endingOptions"]
print("[PASS] All 30 embedded items match explorer_m2_g2_plural/items.json verbatim.")

item_by_id = {x["id"]: x for x in embedded}

def get_current_item_from_dom(page):
    prompt_ar = page.locator("#promptAr").inner_text().strip()
    for x in embedded:
        if x["prompt"].strip() == prompt_ar:
            return x
    raise AssertionError(f"Prompt not found in item bank: {prompt_ar}")

def check_layout_and_a11y(page, label, viewport):
    # Overflow check
    ov = page.evaluate("() => ({ sw: document.documentElement.scrollWidth, iw: window.innerWidth })")
    assert ov["sw"] <= ov["iw"] + 1, f"[{label} {viewport}] Horizontal overflow: {ov}"

    # Tap target >= 48px height on visible interactive controls
    small = page.evaluate("""() => {
      const bad = [];
      document.querySelectorAll('a[href], button, summary').forEach(el => {
        const st = window.getComputedStyle(el);
        if (st.display === 'none' || st.visibility === 'hidden' || el.hidden || el.closest('[hidden]')) return;
        const r = el.getBoundingClientRect();
        if (r.width === 0 && r.height === 0) return;
        if (r.height < 47.5) bad.push({ tag: el.tagName, text: el.innerText.trim().slice(0, 30), w: r.width, h: r.height });
      });
      return bad;
    }""")
    assert not small, f"[{label} {viewport}] Tap targets < 48px height: {small}"

    # RTL check
    rtl = page.evaluate("""() => {
      const el = document.querySelector('#promptAr');
      if (!el || el.closest('[hidden]')) return { ok: true };
      const st = window.getComputedStyle(el);
      const fs = parseFloat(st.fontSize);
      const lh = parseFloat(st.lineHeight);
      return {
        ok: st.direction === 'rtl' && st.unicodeBidi === 'isolate' && el.getAttribute('lang') === 'ar' && el.getAttribute('dir') === 'rtl' && (lh / fs >= 1.75),
        dir: st.direction, bidi: st.unicodeBidi, lang: el.getAttribute('lang'), ratio: lh / fs
      };
    }""")
    assert rtl["ok"], f"[{label} {viewport}] RTL check failed: {rtl}"

    # SVG direction: ltr check
    svgs = page.evaluate("""() => {
      const bad = [];
      document.querySelectorAll('svg').forEach((s, i) => {
        const st = window.getComputedStyle(s);
        const inlineDir = s.style.direction;
        if (st.direction !== 'ltr' || inlineDir !== 'ltr') bad.push({ i, computed: st.direction, inline: inlineDir });
      });
      return bad;
    }""")
    assert not svgs, f"[{label} {viewport}] SVGs missing direction:ltr: {svgs}"

def click_choice(page, orig_idx):
    page.locator(f'.opt-btn[data-orig-idx="{orig_idx}"]').click()

def play_through_current_deck(page, miss_first=False, capture_mid_path=None):
    expected_len = int(page.locator("#progressLabel").inner_text().split("/")[1].strip())
    for step in range(expected_len):
        item = get_current_item_from_dom(page)
        cite_txt = page.locator("#citeLabel").inner_text()
        assert "toddle" not in cite_txt.lower(), f"Raw toddle in cite: {cite_txt}"
        assert "PDF" in cite_txt, f"Missing PDF in cite: {cite_txt}"

        if step == 0 and miss_first:
            wrong_idx = (item["answer"] + 1) % len(item["options"])
            click_choice(page, wrong_idx)
            # Double-click guard: attempt clicking correct option after lock
            page.locator(f'.opt-btn[data-orig-idx="{item["answer"]}"]').click(force=True)
            assert page.locator("#feedbackBox").get_attribute("aria-live") == "polite"
            assert "Not quite" in page.locator("#feedbackTitle").inner_text()
            assert page.locator("#feedbackHint").inner_text().strip() == item["hint"].strip()
            assert page.locator("#feedbackArFix").is_visible()
            assert page.locator('[data-testid="streak"]').inner_text().strip() == "0"
            assert page.locator('[data-testid="score"]').inner_text().strip() == "0"
        else:
            click_choice(page, item["answer"])
            if step == 1 and capture_mid_path:
                page.wait_for_timeout(150)
                page.screenshot(path=capture_mid_path, full_page=True)
            # Rapid click guard on Next
            assert page.locator("#feedbackBox").is_visible()
        if step < expected_len - 1:
            page.locator("#nextBtn").click()
        else:
            page.locator("#nextBtn").click()
    assert page.locator("#summaryCard").is_visible(), "Summary card should be visible after last item"

file_url = "file://" + HTML_PATH
viewports = [(390, 844), (820, 1180), (1280, 800)]

with sync_playwright() as p:
    browser = p.chromium.launch()

    # Main interactive E2E run across desktop + mobile/tablet resize checks
    context = browser.new_context(viewport={"width": 1280, "height": 800})
    page = context.new_page()
    errors = []
    page.on("console", lambda msg: errors.append(f"console.{msg.type}: {msg.text}") if msg.type == "error" else None)
    page.on("pageerror", lambda err: errors.append(f"pageerror: {err}"))
    page.on("requestfailed", lambda req: errors.append(f"requestfailed: {req.url}"))
    page.route("**/*", lambda route: route.continue_() if route.request.url.startswith("file://") else route.abort())

    page.goto(file_url, wait_until="load")
    page.wait_for_timeout(200)

    # Check initial toggle states
    assert page.locator("#soundToggle").get_attribute("aria-pressed") == "false"
    assert page.locator("#chillToggle").get_attribute("aria-pressed") == "true"
    assert page.locator("#transToggle").get_attribute("aria-pressed") == "true"
    assert page.locator('a[href="index.html"]').first.is_visible()
    assert page.locator("#timerWrap").is_hidden()

    # Test toggles
    page.locator("#soundToggle").click()
    assert page.locator("#soundToggle").get_attribute("aria-pressed") == "true"
    page.locator("#soundToggle").click()
    assert page.locator("#soundToggle").get_attribute("aria-pressed") == "false"

    page.locator("#chillToggle").click()
    assert page.locator("#chillToggle").get_attribute("aria-pressed") == "false"
    assert page.locator("#timerWrap").is_visible()
    page.locator("#chillToggle").click()
    assert page.locator("#chillToggle").get_attribute("aria-pressed") == "true"
    assert page.locator("#timerWrap").is_hidden()

    page.locator("#transToggle").click()
    assert page.locator("#transToggle").get_attribute("aria-pressed") == "false"
    assert page.locator("#promptEn").is_hidden()
    page.locator("#transToggle").click()
    assert page.locator("#transToggle").get_attribute("aria-pressed") == "true"
    assert page.locator("#promptEn").is_visible()

    # Check Tier 1 at all 3 viewports
    for w, h in viewports:
        page.set_viewport_size({"width": w, "height": h})
        page.wait_for_timeout(100)
        check_layout_and_a11y(page, "Tier1", f"{w}x{h}")
        if w == 390:
            page.screenshot(path=f"{SCRATCH_DIR}/tier1_390.png", full_page=True)

    # Play Tier 1 with 1 intentional miss + double-click guard
    page.set_viewport_size({"width": 1280, "height": 800})
    play_through_current_deck(page, miss_first=True)
    assert page.locator("#sumAcc").inner_text() == "90%"
    assert page.locator("#rematchBtn").is_visible()
    check_layout_and_a11y(page, "SummaryT1", "1280x800")

    # Rematch Missed (1 item)
    page.locator("#rematchBtn").click()
    assert "rematch" in page.locator("#modeBadge").inner_text().lower()
    assert page.locator("#progressLabel").inner_text().strip() == "1 / 1"
    play_through_current_deck(page, miss_first=False)
    assert page.locator("#sumAcc").inner_text() == "100%"
    assert page.locator("#rematchBtn").is_hidden()

    # Switch to Tier 2 (12 items, 11 Diamond-Style Ores)
    page.locator('.tier-btn[data-tier="2"]').click()
    for w, h in viewports:
        page.set_viewport_size({"width": w, "height": h})
        page.wait_for_timeout(80)
        check_layout_and_a11y(page, "Tier2", f"{w}x{h}")
    page.set_viewport_size({"width": 1280, "height": 800})
    play_through_current_deck(page, miss_first=False, capture_mid_path=f"{SCRATCH_DIR}/tier2_1280.png")
    assert page.locator("#sumOre").inner_text().strip() == "11"
    assert page.locator("#sumScore").inner_text().strip() == "225"

    # Switch to Tier 3 (8 items, Energy Circuit Boss)
    page.locator('.tier-btn[data-tier="3"]').click()
    page.set_viewport_size({"width": 820, "height": 1180})
    check_layout_and_a11y(page, "Tier3", "820x1180")
    play_through_current_deck(page, miss_first=False, capture_mid_path=f"{SCRATCH_DIR}/tier3_820.png")
    assert page.locator("#sumAcc").inner_text() == "100%"

    # Reload and verify localStorage persistence
    page.reload(wait_until="load")
    raw_save = page.evaluate("() => window.localStorage.getItem('kids_games_v1_plural-crafting')")
    assert raw_save, "Missing localStorage entry"
    save = json.loads(raw_save)
    assert save["tiersCompleted"] == [True, True, True], f"Bad tiersCompleted: {save}"
    assert set(["first_craft", "streak_3", "ore_hunter", "circuit_master", "boss_clear", "rematch_hero"]).issubset(set(save["badges"])), f"Missing badges: {save['badges']}"
    assert re.match(r"^\d{4}-\d{2}-\d{2}$", save["lastPlayed"])
    assert save["totalPlayed"] >= 4
    assert save["bestScore"] == 225
    assert save["bestAccuracy"] == 100
    assert save["streakBest"] >= 12
    print(f"[PASS] localStorage persisted cleanly: {save}")

    assert not errors, f"Console/page/request errors occurred: {errors}"
    context.close()

    # Check safe behavior when localStorage throws SecurityError
    ctx2 = browser.new_context(viewport={"width": 390, "height": 844})
    ctx2.add_init_script("""
      Object.defineProperty(window, 'localStorage', {
        get() { throw new Error('localStorage disabled'); }
      });
    """)
    p2 = ctx2.new_page()
    err2 = []
    p2.on("console", lambda msg: err2.append(f"console.{msg.type}: {msg.text}") if msg.type == "error" else None)
    p2.on("pageerror", lambda err: err2.append(f"pageerror: {err}"))
    p2.route("**/*", lambda route: route.continue_() if route.request.url.startswith("file://") else route.abort())
    p2.goto(file_url, wait_until="load")
    play_through_current_deck(p2, miss_first=False)
    assert not err2, f"Errors when localStorage throws: {err2}"
    ctx2.close()
    print("[PASS] Graceful operation when localStorage throws.")

    # Quick check of Field Manual drawer opens cleanly without overflow on 390px
    ctx3 = browser.new_context(viewport={"width": 390, "height": 844})
    p3 = ctx3.new_page()
    p3.route("**/*", lambda route: route.continue_() if route.request.url.startswith("file://") else route.abort())
    p3.goto(file_url, wait_until="load")
    p3.locator(".manual-summary").click()
    assert p3.locator(".manual-card").count() == 10
    check_layout_and_a11y(p3, "ManualOpen", "390x844")
    ctx3.close()
    print("[PASS] Field Manual drawer shows all 10 verified singulars cleanly at 390x844.")

    browser.close()

print("[PASS] ALL PLAYWRIGHT E2E & A11Y CHECKS PASSED!")
