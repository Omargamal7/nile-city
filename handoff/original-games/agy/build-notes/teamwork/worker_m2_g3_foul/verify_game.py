#!/usr/bin/env python3
"""Comprehensive Playwright verification for /home/antigravity/kids-games/spot-the-foul.html."""

import json
import pathlib
import re
from playwright.sync_api import sync_playwright

FILE_URL = "file:///home/antigravity/kids-games/spot-the-foul.html"
HTML_PATH = pathlib.Path("/home/antigravity/kids-games/spot-the-foul.html")
ITEMS_PATH = pathlib.Path("/home/antigravity/.agents/teamwork/explorer_m2_g3_hamza/items.json")
SHOT_DIR = pathlib.Path("/home/antigravity/.gemini/jetski/scratch/teamwork_tmp/worker_m2_g3_foul")
SHOT_DIR.mkdir(parents=True, exist_ok=True)


def load_answer_map():
    data = json.loads(ITEMS_PATH.read_text(encoding="utf-8"))
    by_prompt = {}
    for it in data["items"]:
        by_prompt[it["prompt"]] = it
    return by_prompt, data


def run_static_checks():
    html = HTML_PATH.read_text(encoding="utf-8")
    banned = re.compile(
        r"toddle|mls|camscanner|eyJ|minecraft|mojang|redstone|learn\s*care\s*belong|"
        r"primary\s*5[a-h]|grade\s*5[a-h]|https?://|XMLHttpRequest|\bfetch\s*\(",
        re.I,
    )
    hits = banned.findall(html)
    assert not hits, f"Static banned pattern hits: {hits}"
    # Verify exact item count & IDs embedded
    for i in range(1, 11):
        for t in (1, 2, 3):
            iid = f"g3-t{t}-{i:02d}"
            assert f'"{iid}"' in html, f"Missing embedded item {iid}"
    assert "kids_games_v1_spot-the-foul" in html
    assert "rule-wasl-qat" in html and "rule-mutatarrifa-satr" in html and "rule-mutatarrifa-alif" in html
    assert "err-p14" in html and "err-p22" in html and "err-p33" in html
    assert "DejaVu Sans" in html
    assert "unicode-bidi: isolate" in html
    print("✓ Static privacy, IP, offline & completeness checks PASSED (0 banned hits)")


def attach_offline_guard(page, errors, req_failed):
    def handle_route(route):
        url = route.request.url
        if url.startswith("file://") or url.startswith("data:") or url.startswith("blob:"):
            route.continue_()
        else:
            errors.append(f"Blocked external request: {url}")
            route.abort()

    page.route("**/*", handle_route)
    page.on("console", lambda msg: errors.append(f"console.{msg.type}: {msg.text}") if msg.type == "error" else None)
    page.on("pageerror", lambda err: errors.append(f"pageerror: {err}"))
    page.on("requestfailed", lambda req: req_failed.append(f"{req.url}: {req.failure}"))


def check_layout_and_targets(page, label):
    metrics = page.evaluate("""() => {
      const overflow = document.documentElement.scrollWidth - window.innerWidth;
      const smallTargets = [];
      const els = document.querySelectorAll("button, a[href], summary");
      for (const el of els) {
        const st = getComputedStyle(el);
        if (st.display === "none" || st.visibility === "hidden") continue;
        const r = el.getBoundingClientRect();
        if (r.width === 0 && r.height === 0) continue;
        if (r.height < 47.5) {
          smallTargets.push({ tag: el.tagName, text: el.textContent.trim().slice(0, 30), w: Math.round(r.width), h: Math.round(r.height) });
        }
      }
      const arEl = document.querySelector("#qPrompt");
      const arStyle = getComputedStyle(arEl);
      const arLH = parseFloat(arStyle.lineHeight) / parseFloat(arStyle.fontSize);
      const svgEl = document.querySelector(".court-svg");
      const svgStyle = getComputedStyle(svgEl);
      const headingsInSummary = document.querySelectorAll("summary h1, summary h2, summary h3, summary h4, summary h5, summary h6").length;
      return {
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
        overflow,
        smallTargets,
        arDir: arStyle.direction,
        arBidi: arStyle.unicodeBidi,
        arLineHeightRatio: Number(arLH.toFixed(2)),
        svgDir: svgStyle.direction,
        headingsInSummary
      };
    }""")
    assert metrics["overflow"] <= 1, f"{label} horizontal overflow: {metrics}"
    assert not metrics["smallTargets"], f"{label} tap targets < 48px: {metrics['smallTargets']}"
    assert metrics["arDir"] == "rtl", f"{label} #qPrompt direction != rtl: {metrics['arDir']}"
    assert metrics["arBidi"] == "isolate", f"{label} #qPrompt unicode-bidi != isolate: {metrics['arBidi']}"
    assert metrics["arLineHeightRatio"] >= 1.85, f"{label} Arabic line-height too tight: {metrics['arLineHeightRatio']}"
    assert metrics["svgDir"] == "ltr", f"{label} SVG direction != ltr: {metrics['svgDir']}"
    assert metrics["headingsInSummary"] == 0, f"{label} heading inside summary!"
    print(f"✓ Viewport {label}: overflow={metrics['overflow']}px, all targets>=48px, RTL/bidi/LH={metrics['arLineHeightRatio']}, SVG=ltr")


def play_question(page, by_prompt, make_wrong=False, test_double_click=False, video_replay_check=None):
    prompt_txt = page.locator("#qPrompt").text_content()
    assert prompt_txt in by_prompt, f"Unknown prompt text: {prompt_txt}"
    item = by_prompt[prompt_txt]
    correct_text = item["options"][item["answer"]]

    # Verify citation visible with PDF and printed page (if non-null)
    cite_txt = page.locator("#qCite").text_content()
    assert len(cite_txt.strip()) > 5, f"Empty citation for {item['id']}"
    if item["pdf"] is not None:
        assert str(item["pdf"]) in cite_txt, f"Missing PDF {item['pdf']} in cite for {item['id']}: {cite_txt}"
    if item["printed"] is not None:
        assert str(item["printed"]) in cite_txt, f"Missing printed {item['printed']} in cite for {item['id']}: {cite_txt}"

    opts = page.locator("#optionsGrid .opt-btn")
    count = opts.count()
    assert count == len(item["options"]), f"Option count mismatch for {item['id']}"

    # True/False options must stay fixed ["صح", "خطأ"]
    if item["type"] == "tf":
        rendered_texts = [opts.nth(i).locator(".opt-text").text_content() for i in range(count)]
        assert rendered_texts == ["صح", "خطأ"], f"TF order broken for {item['id']}: {rendered_texts}"

    chosen_idx = None
    for i in range(count):
        t = opts.nth(i).locator(".opt-text").text_content()
        if make_wrong and t != correct_text:
            chosen_idx = i
            break
        if not make_wrong and t == correct_text:
            chosen_idx = i
            break
    assert chosen_idx is not None, f"Could not pick option for {item['id']}"

    score_before = int(page.locator('[data-testid="score"]').text_content())
    if test_double_click:
        opts.nth(chosen_idx).click()
        # Try immediate second click on same button (disabled) and another option
        try:
            opts.nth(chosen_idx).click(force=True, timeout=300)
        except Exception:
            pass
        score_after = int(page.locator('[data-testid="score"]').text_content())
        expected_inc = 10 if not make_wrong else 0
        assert score_after == score_before + expected_inc, f"Double-click scored wrong: {score_before} -> {score_after}"
        print(f"✓ Double-click guard OK on {item['id']} ({score_before} -> {score_after})")
    else:
        opts.nth(chosen_idx).click()

    # Feedback panel must appear with rule & hint
    fb = page.locator("#feedbackPanel")
    assert fb.is_visible(), f"Feedback panel hidden after answering {item['id']}"
    assert fb.get_attribute("aria-live") == "polite"
    assert page.locator("#fbRule").text_content().strip() == item["foulRule"]
    assert page.locator("#fbHint").text_content().strip() == item["hint"]

    if make_wrong:
        assert "fb-bad" in fb.get_attribute("class")
        assert page.locator("#fbAnswerReveal").is_visible()
        assert page.locator("#fbAnswerVal").text_content() == correct_text
    else:
        assert "fb-ok" in fb.get_attribute("class")

    if video_replay_check:
        rc = page.locator('[data-testid="video-replay-card"]')
        assert rc.is_visible(), f"Video review replay card missing for {item['id']}"
        foul_rows = rc.locator(".foul-row").count()
        assert foul_rows == video_replay_check["count"], (
            f"Expected {video_replay_check['count']} foul rows for {item['id']}, got {foul_rows}"
        )
        rc_text = rc.text_content()
        for tok in video_replay_check.get("must_include", []):
            assert tok in rc_text, f"Missing token '{tok}' in replay card for {item['id']}"
        for wrong_tok in video_replay_check.get("must_not_be_wrong", []):
            wrong_texts = [el.text_content() for el in rc.locator(".foul-list .tok-wrong").all()]
            assert wrong_tok not in wrong_texts, f"Unexpected wrong token '{wrong_tok}' in {item['id']}: {wrong_texts}"
        print(f"✓ Video Review replay card verified for {item['id']} ({foul_rows} fouls)")
        if item["id"] == "g3-t3-01":
            page.screenshot(path=str(SHOT_DIR / "video_replay_p14_desktop.png"), full_page=True)

    return item


def main():
    run_static_checks()
    by_prompt, _ = load_answer_map()

    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)

        # ---- Test 1: Multi-viewport layout, RTL, toggles, handbook ----
        ctx = browser.new_context(viewport={"width": 390, "height": 844})
        page = ctx.new_page()
        errors, req_failed = [], []
        attach_offline_guard(page, errors, req_failed)
        page.goto(FILE_URL, wait_until="domcontentloaded")
        page.evaluate("localStorage.clear()")
        page.reload(wait_until="domcontentloaded")

        # Check required default controls
        assert page.locator('a[href="index.html"]').first.is_visible()
        assert page.locator("#soundToggle").get_attribute("aria-pressed") == "false"
        assert page.locator("#chillToggle").get_attribute("aria-pressed") == "true"
        assert page.locator("#transToggle").get_attribute("aria-pressed") == "true"
        assert page.locator('[data-testid="score"]').text_content() == "0"
        assert page.locator('[data-testid="streak"]').text_content() == "0"

        check_layout_and_targets(page, "390x844 (mobile)")
        page.screenshot(path=str(SHOT_DIR / "mobile_390x844.png"), full_page=True)

        # Test all 3 toggles
        page.locator("#soundToggle").click()
        assert page.locator("#soundToggle").get_attribute("aria-pressed") == "true"
        page.locator("#soundToggle").click()
        assert page.locator("#soundToggle").get_attribute("aria-pressed") == "false"

        page.locator("#chillToggle").click()
        assert page.locator("#chillToggle").get_attribute("aria-pressed") == "false"
        assert page.locator("#shotClockWrap").is_visible()
        page.locator("#chillToggle").click()
        assert page.locator("#chillToggle").get_attribute("aria-pressed") == "true"
        assert not page.locator("#shotClockWrap").is_visible()

        page.locator("#transToggle").click()
        assert page.locator("#transToggle").get_attribute("aria-pressed") == "false"
        assert not page.locator("#qPromptEn").is_visible()
        page.locator("#transToggle").click()
        assert page.locator("#transToggle").get_attribute("aria-pressed") == "true"
        assert page.locator("#qPromptEn").is_visible()
        print("✓ All 3 toggles (#soundToggle, #chillToggle, #transToggle) work properly")

        # Test Coach Handbook accordion
        assert not page.locator("#coachHandbook").evaluate("d => d.open")
        page.locator("#coachHandbook > summary").click()
        assert page.locator("#coachHandbook").evaluate("d => d.open")
        assert page.locator("#handbookBody .rule-card").count() == 3
        print("✓ Coach Handbook renders all 3 textbook rule cards")
        page.screenshot(path=str(SHOT_DIR / "mobile_handbook_open.png"), full_page=True)
        page.locator("#coachHandbook > summary").click()

        # Tablet 820x1180
        page.set_viewport_size({"width": 820, "height": 1180})
        check_layout_and_targets(page, "820x1180 (tablet)")
        page.screenshot(path=str(SHOT_DIR / "tablet_820x1180.png"), full_page=True)

        # Desktop 1280x800
        page.set_viewport_size({"width": 1280, "height": 800})
        check_layout_and_targets(page, "1280x800 (desktop)")

        # ---- Test 2: Full Tier 1 + Wrong Answer + Rematch Missed + Reload Persistence ----
        for i in range(10):
            play_question(
                page,
                by_prompt,
                make_wrong=(i == 0),
                test_double_click=(i == 1),
            )
            page.locator("#nextBtn").click()

        assert page.locator("#summaryCard").is_visible()
        assert page.locator("#sumAcc").text_content() == "90%"
        assert page.locator("#rematchBtn").is_visible()
        page.screenshot(path=str(SHOT_DIR / "summary_tier1_desktop.png"), full_page=True)

        # Rematch Missed (1 missed item)
        page.locator("#rematchBtn").click()
        assert page.locator("#rematchPill").is_visible()
        play_question(page, by_prompt, make_wrong=False)
        page.locator("#nextBtn").click()
        assert page.locator("#summaryCard").is_visible()
        assert page.locator("#sumAcc").text_content() == "100%"
        assert not page.locator("#rematchBtn").is_visible()
        print("✓ Tier 1 + Wrong Answer Hint + Rematch Missed flow PASSED")

        # Verify localStorage schema & reload persistence
        stored = page.evaluate('JSON.parse(localStorage.getItem("kids_games_v1_spot-the-foul"))')
        assert stored["tiersCompleted"] == [True, False, False], stored
        for b in ("first_whistle", "streak_3", "hamza_hawk", "rematch_hero"):
            assert b in stored["badges"], f"Missing badge {b}: {stored['badges']}"
        assert stored["totalPlayed"] == 2
        assert re.match(r"^\d{4}-\d{2}-\d{2}$", stored["lastPlayed"])

        page.reload(wait_until="domcontentloaded")
        assert page.locator("#tierCheck1").is_visible()
        print("✓ localStorage persistence across reload PASSED")

        # ---- Test 3: Complete Tier 2 (Core) ----
        page.locator('[data-tier="2"]').click()
        for i in range(10):
            play_question(page, by_prompt, make_wrong=False)
            page.locator("#nextBtn").click()
        assert page.locator("#summaryCard").is_visible()
        assert page.locator("#sumAcc").text_content() == "100%"
        print("✓ Tier 2 (Core) 10/10 completion PASSED")

        # ---- Test 4: Complete Tier 3 (Boss) + Verify all 3 Video Review Replay Cards ----
        video_checks = {
            "g3-t3-01": {"count": 7, "must_include": ["الادوية", "الأدوية", "ألصحية", "الصحية"]},
            "g3-t3-03": {"count": 5, "must_include": ["ألطبيب", "ألمناسبة"], "must_not_be_wrong": ["الأدوية", "الادوية"]},
            "g3-t3-04": {"count": 9, "must_include": ["أستيقظ", "استيقظ", "اخبارًا", "أخبارًا", "؟", "."]},
        }
        page.locator('[data-tier="3"]').click()
        seen_video = set()
        for i in range(10):
            prompt_txt = page.locator("#qPrompt").text_content()
            item = by_prompt[prompt_txt]
            vc = video_checks.get(item["id"])
            if vc:
                seen_video.add(item["id"])
            play_question(page, by_prompt, make_wrong=False, video_replay_check=vc)
            page.locator("#nextBtn").click()

        assert seen_video == {"g3-t3-01", "g3-t3-03", "g3-t3-04"}, f"Missed video items: {seen_video}"
        stored_final = page.evaluate('JSON.parse(localStorage.getItem("kids_games_v1_spot-the-foul"))')
        assert stored_final["tiersCompleted"] == [True, True, True], stored_final
        for b in ("first_whistle", "streak_3", "hamza_hawk", "video_ref", "boss_clear", "rematch_hero"):
            assert b in stored_final["badges"], f"Missing final badge {b}: {stored_final['badges']}"
        print("✓ Tier 3 (Boss) + all 3 Video Review cards + all 6 badges PASSED:", stored_final)

        # ---- Test 5: Check MCQ runtime shuffling ----
        seen_orders = set()
        for _ in range(12):
            page.locator('[data-tier="3"]').click()
            # g3-t3-01 is always Q1 in Tier 3 and has 4 options
            order = tuple(page.locator("#optionsGrid .opt-text").all_text_contents())
            seen_orders.add(order)
        assert len(seen_orders) >= 2, f"MCQ options did not shuffle across 12 starts!"
        print(f"✓ MCQ runtime shuffling confirmed ({len(seen_orders)} distinct orders in 12 runs)")

        # Mobile screenshot during Tier 3 video review card
        page.set_viewport_size({"width": 390, "height": 844})
        play_question(page, by_prompt, make_wrong=False, video_replay_check=video_checks["g3-t3-01"])
        check_layout_and_targets(page, "390x844 (Video Review Replay)")
        page.screenshot(path=str(SHOT_DIR / "mobile_video_replay_p14.png"), full_page=True)

        assert not errors, f"Console/page/external errors detected: {errors}"
        assert not req_failed, f"Failed requests detected: {req_failed}"
        ctx.close()

        # ---- Test 6: Hostile localStorage (throws on getItem/setItem) ----
        ctx2 = browser.new_context(viewport={"width": 1280, "height": 800})
        page2 = ctx2.new_page()
        errors2, req_failed2 = [], []
        page2.add_init_script("""
          Object.defineProperty(Storage.prototype, 'getItem', {
            value() { throw new DOMException('Blocked', 'SecurityError'); }
          });
          Object.defineProperty(Storage.prototype, 'setItem', {
            value() { throw new DOMException('Blocked', 'SecurityError'); }
          });
        """)
        attach_offline_guard(page2, errors2, req_failed2)
        page2.goto(FILE_URL, wait_until="domcontentloaded")
        play_question(page2, by_prompt, make_wrong=False)
        page2.locator("#nextBtn").click()
        assert int(page2.locator('[data-testid="score"]').text_content()) == 10
        assert not errors2, f"Errors under throwing localStorage: {errors2}"
        assert not req_failed2, f"Request failures under throwing localStorage: {req_failed2}"
        print("✓ Throwing localStorage fallback PASSED (0 errors)")
        ctx2.close()

        browser.close()
        print("\nALL PLAYWRIGHT VERIFICATION CHECKS PASSED!")


if __name__ == "__main__":
    main()
