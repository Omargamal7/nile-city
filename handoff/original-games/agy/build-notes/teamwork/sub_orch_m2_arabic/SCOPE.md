# Milestone M2 Scope — Arabic Games (Games 1, 2, & 3)

## Exclusive Write Ownership
Sub-orchestrator `sub_orch_m2_arabic` exclusively owns ONLY these 3 deliverable HTML files in `/home/antigravity/kids-games/`:
1. `/home/antigravity/kids-games/penalty-shootout.html` — Game 1: ⚽ Penalty Shootout (`المفعول به`)
   - LocalStorage key: `kids_games_v1_penalty-shootout`
   - Mechanics: Sentence appears; kid shoots by tapping the direct object (`المفعول به`); bonus shot: choose its type (`مفرد`/`مثنى`/`جمع`) and sign of نصب (`فتحة`/`ياء`/`كسرة`); goalkeeper is the trap (`جمع مؤنث سالم منصوب بالكسرة` + broken plural traps like `المساكين`/`الميادين` + object-before-subject from `R04`/`R05`); English hint explains rule after every mistake.
2. `/home/antigravity/kids-games/plural-crafting.html` — Game 2: ⛏️ Plural Crafting Table (`المفرد والمثنى والجمع`)
   - LocalStorage key: `kids_games_v1_plural-crafting`
   - Styling: Original blocky pixel workbench styling (**ZERO** copyrighted Minecraft/Mojang/Redstone logos, assets, or trademarked titles — call it "Blocky Plural Workbench" / "Energy Circuit").
   - Mechanics: Combine word block + ending block → dual (`المثنى`) / sound masculine plural (`جمع المذكر السالم`) / sound feminine plural (`جمع المؤنث السالم`); broken plurals (`المنظر`، `الرسالة`، `جهاز`، `الجنة`، `المُنعِم`، `شهر`، `الطريق`، `أخ`، `الزهرة`، `الطبيعة`، `الوحش`…) are rare "diamond-style ore" bonus drops; Boss: convert a whole sentence from singular to plural where dependent words must update (energy-circuit metaphor), implemented as **single-correct MCQ choices**.
3. `/home/antigravity/kids-games/spot-the-foul.html` — Game 3: 🏀 Spot the Foul (`الهمزات وتصحيح الأخطاء`)
   - LocalStorage key: `kids_games_v1_spot-the-foul`
   - Mechanics: Referee whistles spelling fouls: `همزة الوصل` vs `همزة القطع`, `الهمزة المتطرفة` (`على السطر` / `على الألف`), error-spotting sentences from the 2027 revision (verify exact rendered sentence around `ذهب ألطبيب الى ألمستشفى...` on `Copy_688377.pdf` P14 & P22), and verified single-correct spelling/dictation choices from `B01` (do NOT score open dictation prompts without passages).

## Strictly Out of Scope / Read-Only
- `/home/antigravity/Omargamal7/Begoodboy` — strictly READ-ONLY (never add, edit, commit, or push).
- All other files in `/home/antigravity/kids-games/` (`index.html`, Social Studies games, Science games).
- Temp PDF PNGs ONLY under `/home/antigravity/.gemini/jetski/scratch/teamwork_tmp/<agent_name>/` (never `/tmp`), deleted immediately after visual inspection.
- State files ONLY under `/home/antigravity/.agents/teamwork/sub_orch_m2_arabic/` (and subagents' own folders).

## Required Shared Contract (`PROJECT.md`)
- Offline `file://` safe: inline CSS/JS/SVG, zero external CDNs/URLs, zero `fetch()`/`XHR`, zero symlinks.
- Arabic exact as in book; `.ar { direction: rtl; unicode-bidi: isolate; }`, `dir="rtl" lang="ar"` on Arabic blocks, `line-height: 1.9` for harakat; `<svg style="direction: ltr;">`.
- Offline font stacks: `"DejaVu Sans", "Segoe UI", "Tahoma", system-ui, Arial, sans-serif`.
- Controls: `<a href="index.html">`, `#soundToggle` (default `aria-pressed="false"`, Web Audio API synth only), `#chillToggle` (default `aria-pressed="true"`), `#transToggle` (`aria-pressed="true"`, hides `.trans`), `data-tier="1|2|3"`, `aria-live="polite"` feedback + kid-friendly hint after every mistake, score/streak display (`role="status"` / `data-testid="score"` / `data-testid="streak"`), end-of-round summary with Rematch Missed + Play Again, streaks/badges, `localStorage` wrapped in `try/catch`, visible `.cite` source + PDF + printed page on every scored item.
- Privacy: ZERO learner names, school acronyms (`mls`, `Learn Care Belong`), section codes (`Primary 5A`–`H`, `Grade 5A`–`H`), `CamScanner`, Toddle URLs, or JWTs.
- IP: ZERO `Minecraft`, `Mojang`, `Redstone`, or copyrighted pixel assets/logos.
- Verification: Python Playwright (`/opt/pyenv/shims/python3` + `playwright.sync_api`) at `390×844`, `820×1180`, `1280×800` over `file://` with external requests aborted.
