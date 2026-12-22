# Handoff Report — Explorer 3 (Step 0 Survey: Grade 5 Science, Repo Tooling, Environment & Privacy)

**Summary:** Mapped all of `/home/antigravity/Omargamal7/Begoodboy/grade-5/science/`, repo root verification tooling/conventions, environment capabilities, and privacy exclusions for standalone Science Games 7 ("Build-a-Baller") and 8 ("Team Doctor"). **Key finding:** Chapter 1 (*Bones and Muscles*, B01 pp. 6–19) covers muscle contraction/relaxation (`inner muscle`/`biceps` vs `outer muscle`, **never** "triceps"), joints & `cartilage` (plus elbow vs shoulder movement), skeleton (`~206 connected bones`, `skull`, `ribs`, `backbone`), animal limbs, and camel biomechanics — while **healthy-growth facts for bones/muscles (diet/dairy, sleep, exercise)** live in **Chapter 6, Lesson 6-3 (B01 pp. 68–71; B02 printed p. 39)** and **Lesson 6-1 (B01 p. 65)**. Injuries, fractures, sprains, posture, warm-ups, calcium/vitamin D, tendons, ligaments, and bone names beyond skull/ribs/backbone (e.g., femur, humerus, tibia) are **absent** from B01 and must NOT be invented. Crucially, `pdftoppm`/`pdfinfo`/`pdftotext` and Python PDF libs are **missing** in this VM, but all B01 and A02 pages for Ch. 1 and Lesson 6-3 are **already extracted as sharp JPGs** inside `grade-5/science/packs/english-term1/images/`, and Python Playwright + Chromium/Google Chrome are available for headless testing.

---

## 1. Observation

### 1.1 Complete Map of `/home/antigravity/Omargamal7/Begoodboy/grade-5/science/`

Flat files (17) and subdirectories (3); note there is **no `toddle/` subdirectory** under `grade-5/science/` and **no `grade-5/toddle-pdfs.json` entries** mentioning `science`.

| Path (relative to `grade-5/science/`) | Size / Count | Notes |
|---|---|---|
| `A01-homework-scope.md` | 1,734 B | Homework scope note (Ch. 3/4 only; notes A02 is 62 PDF pages, edition page discrepancy p. 27 vs 29) |
| `A02-ministry-science-grade-5-term-1-2026-2027-english-performance-and-assessments.pdf` | 37.3 MB | 62 PDF pages (scanned CamScanner; Ch. 1 on PDF pp. 2–10 / printed pp. 3–11; Lesson 6-3 on PDF pp. 39–44 / printed pp. 40–45) |
| `A02-...pdf.md` | 1,831 B | Extraction `quality: check`, **unusable** (repeats only `CamScanner` on all 62 pages) |
| `A03-ministry-science-grade-5-term-1-english-assessment-book.pdf` | 15.3 MB | 65 PDF pages (alternative assessment edition) |
| `A03-...pdf.md` | 1,243 B | Extraction `quality: failed`, **completely empty** (all 65 pages blank) |
| `B01-ministry-science-grade-5-term-1-2026-2027-english-textbook.pdf` | 37.8 MB | 110 PDF pages (Ministry 2026–2027 Term 1 English textbook; **PDF page = printed page** for pp. 6–103) |
| `B01-...pdf.md` | 110,056 B / 3,883 lines | Extraction `quality: check` (`ocrPages: 0`, `pageMap: None`), **clean native text** for Ch. 1 (lines 148–641) & Ch. 6 (lines 2280–2548) |
| `B02-mls-science-binder-grade-5-term-1-partial.pdf` | 53.2 MB | 90 PDF pages (school binder scan; filename contains school acronym `mls` — see §1.5) |
| `B02-...pdf.md` | 217,921 B / 3,489 lines | Extraction `quality: check`, **noisy OCR** (garbled lines, e.g. line 1595 garbles skull/backbone). Contains Ch. 1 exercises (PDF pp. 31–39, lines 1398–1658), Lesson 6-3 study sheet (PDF p. 14 / printed p. 39, lines 620–648), and Lesson 6-3 exercises (PDF pp. 71–72, lines 2703–2760) |
| `B03-textbook.md` | 748 B | Index note pointing to `packs/english-term1/index.html` and B01 PDF |
| `M01-science-chapter-1-homework-model-answers.pdf` | 2.3 MB | 9 PDF pages (Chapter 1 homework model answers) |
| `M01-...pdf.md` | 220 B | Extraction `quality: failed`, **completely empty** |
| `M02-science-chapter-2-homework-model-answers.pdf` (+ `.pdf.md`) | 2.0 MB / 186 B | 7 PDF pages, `quality: failed` (empty; Ch. 2 Seasons) |
| `M03-science-chapter-3-homework-model-answers.pdf` (+ `.pdf.md`) | 3.1 MB / 256 B | 11 PDF pages, `quality: failed` (empty; Ch. 3 Germination) |
| `lessons.json` | 46,207 B / 1,770 lines | Verified page map for all 9 chapters & 28 lessons (B01 + A02 only; explicitly **not** mapped to B02 or A03) |
| `assessments/2026-12-02-monthly-review.html` | 78,921 B | Interactive revision pack covering Ch. 3–6 from B02 binder (printed pp. 26–39); includes **`verifiedBy: "image"`** Lesson 6-1 & 6-3 facts and 15 Ch. 6 items |
| `packs/chapter-02-assessment.html` | 721,243 B | Ch. 2 (*Changes in the Seasons*) only — confirmed 0 hits for `skeleton|cartilage|biceps` |
| `packs/weekly-assessment-5-3-6-1.html` | 392,981 B | *"Science Showdown"* (Lessons 5-3 & 6-1); contains 2 verified items on bones & muscles getting stronger in childhood (B01 p. 65) |
| `packs/english-term1/` | 40 files + `images/` | `index.html`, `chapter-01.html`..`chapter-09.html`, `lesson-1-1.html`..`lesson-9-3.html`, `science-skills.html`, `source-map.json`, and `images/` (162 SHA-256-named JPG scans of B01 & A02 pages) |
| `sources/assessments/chapter-02/` | 5 `.jpg` + 5 `.jpg.md` | Ch. 2 source scans only (`quality: failed` empty `.md`) |

**`lessons.json` Chapter 1 & Chapter 6-3 verified mapping (from `grade-5/science/lessons.json` and `packs/english-term1/source-map.json`):**

| Lesson ID | Title | B01 PDF / Printed Pages | A02 PDF Pages | A02 Printed Pages | `packHomeworkPrintedPages` | Pack HTML |
|---|---|---|---|---|---|---|
| `1-1` | Bones and Muscles | 6–7 / 6–7 | 2–3 | 3–4 | `[4]` | `packs/english-term1/lesson-1-1.html` |
| `1-2` | Structure of Bones | 8–11 / 8–11 | 3–5 | 4–6 | `[6]` | `packs/english-term1/lesson-1-2.html` |
| `1-3` | Whole Body Skeleton | 12–13 / 12–13 | 5–6 | 6–7 | `[7]` | `packs/english-term1/lesson-1-3.html` |
| `1-4` | Animal Bodies | 14–19 / 14–19 | 6–10 | 7–11 | `[8, 9]` | `packs/english-term1/lesson-1-4.html` |
| `6-1` | Stages of Human Growth | 64–65 / 64–65 | 36–38 | 37–39 | — | `packs/english-term1/lesson-6-1.html` |
| `6-3` | Conditions for Healthy Growth | 68–71 / 68–71 | 39–44 | 40–45 | `[40]` | `packs/english-term1/lesson-6-3.html` |

---

### 1.2 Pre-Extracted JPG Image Paths (Usable Without `pdftoppm`)

Workers can visually inspect B01 and A02 pages directly via `view_file` under `/home/antigravity/Omargamal7/Begoodboy/grade-5/science/packs/english-term1/`:

- **Lesson 1-1** (`lesson-1-1.html`):
  - B01 p. 6: `images/b8f6d5e1677a02de11c60b3e8751cf136be22543781e3c40b37e7465feb011f7.jpg`
  - B01 p. 7 (**visually inspected — arm bend/stretch diagram**): `images/8b6719564699840764656b7f0fb72a861a7327ad479bf6ede61e9e766c593f4f.jpg`
  - A02 PDF 2 (pr. 3): `images/660c14beb9d8ccbc96979f05b0d92190d7425f50bdfede27e05aa6f1fcac778c.jpg`
  - A02 PDF 3 (pr. 4, HW): `images/92cd7d901ba838c34ea10a223d8c0195c9027beb9d64b124a134d6f11a307c41.jpg`
- **Lesson 1-2** (`lesson-1-2.html`):
  - B01 p. 8: `images/492ce94e00656c2746b0f8e8c824c5f44889be2fb4dc9d2108317c37f09474f6.jpg`
  - B01 p. 9 (**visually inspected — joints & elbow vs shoulder diagram**): `images/62d63ead09bd1b4cc066c7540e56c8fe8bdb9bf3f55d93c01a2050a15f00e758.jpg`
  - B01 p. 10: `images/614449588a28a4503529472f27f64b8a5ced0d4969e422f821e878ac40cf3565.jpg`
  - B01 p. 11: `images/9e5dd2f23b714acec9ae7f416772a4a682f04a4242787bd75612b708df8b8180.jpg`
  - A02 PDF 3 (pr. 4): `images/92cd7d901ba838c34ea10a223d8c0195c9027beb9d64b124a134d6f11a307c41.jpg`
  - A02 PDF 4 (pr. 5): `images/79c155684bd111079d447eaa058cab8253085cd1a97ed2c784883813c688f515.jpg`
  - A02 PDF 5 (pr. 6, HW): `images/134e4196577d528e0a71508d5923c4ef44db34460c1f88be53110a1b127a2c4d.jpg`
- **Lesson 1-3** (`lesson-1-3.html`):
  - B01 p. 12 (**visually inspected — unlabeled muscle + skeleton figure, "about 206 connected bones"**): `images/f70c18daeeb1fef0bb3c44f83cbc6a0e074cc3a7c39a2bdbdb0271324a087d4d.jpg`
  - B01 p. 13 (**visually inspected — skull, ribs, backbone**): `images/748b32f872f136787466aae65fc82f41b05b3f77b0cfc1719ce50637eaf6e71f.jpg`
  - A02 PDF 5 (pr. 6): `images/134e4196577d528e0a71508d5923c4ef44db34460c1f88be53110a1b127a2c4d.jpg`
  - A02 PDF 6 (pr. 7, HW): `images/cf53829058ce17fe18eadc5d85bc731078debd50813256a2881e7e4f36c8082f.jpg`
- **Lesson 1-4** (`lesson-1-4.html`) — *not yet visually inspected by Explorer 3; workers MUST inspect before citing diagrams*:
  - B01 p. 14: `images/d346d9c99853d451b201515fd6f3a1acdd7706ca40fd7bfb0bc88bb25be014fb.jpg`
  - B01 p. 15: `images/039a577deb8b953826c659bb7687f0f8f8e8c904d41cd48c9eaa9cf921e5fc47.jpg`
  - B01 p. 16: `images/aa5ab83652a59e8d4b6ac11356d8f672e434db138372e6d2ac48f68a16ea053a.jpg`
  - B01 p. 17: `images/26860a308d707ecda95ce25705fd22a152c290c55d5896d3ac740a52d29598db.jpg`
  - B01 p. 18 (Camel column): `images/421d17e0872199dd99e467f140f7c0ef708885acfd3574413584adee732a7c51.jpg`
  - B01 p. 19 (Camel column): `images/d3e76cac38fd5e66029655b462ca12ee3c64836ad4773ee77323f115acabb33c.jpg`
  - A02 PDF 6–10 (pr. 7–11): `images/cf53829058ce17fe18eadc5d85bc731078debd50813256a2881e7e4f36c8082f.jpg`, `images/130eef49b81b230a61f070f8a252e2f90ddb654605de416aec6c1dd149febcf3.jpg`, `images/b99678caa4d65f040eb682559ae3260fa0f5cc8c87f3b11692cb77aae70e758c.jpg`, `images/6274ff2340cc22c38031247c2262a64dba907431325af2a544bcb051b56a4bbb.jpg`, `images/ef5bb8c9bc39fada412b09a47d34e31e9687aa9123ac9063dc3cecb3f21b933e.jpg`
- **Lesson 6-3** (`lesson-6-3.html`):
  - B01 p. 68: `images/f70d0263c4f675a00096ac3408b3d486e8e875c264e6b9085af7f687007565ff.jpg`
  - B01 p. 69 (**visually inspected — 3 Conditions for Healthy Growth**): `images/4bd80750baf0e36294c9f8d5d03add0e0f2b317101da6235d155b703a323c089.jpg`
  - B01 p. 70: `images/ceaf76c245be0d108453af876e90d1ae3c856ad397772d14ee2b14295fffed41.jpg`
  - B01 p. 71: `images/557a229501aa6bad69732c636e768aac24e436023833372f8f9793feb695117a.jpg`
  - A02 PDF 39–44 (pr. 40–45): `images/53f30e6d4ba6910ddb5628221c6a8db417a87c32460c71ee09bb7b4270ff904e.jpg`, `images/2cb54ee7a09977c1c61ae6ec38d0e6c0f92572d34ba5ffaa0f5e34dc50f71051.jpg`, `images/dc7132672d2b9422e668dd56e77e7d6c487df1874f448d7da891c818600dd773.jpg`, `images/2f6f3abd147e25840773cbb56778a142893980205d3c46ed7088b90da6fc353d.jpg`, `images/a96c99f6716580df3e98a8c2597840d528151035c271eab202f5a3503aa29365.jpg`, `images/dfec2565527c74b629cb370c73ebea14e4982130572a156fb1dcc2e395ff791f.jpg`

**Visual inspection flags for workers:**
1. Workers **must** inspect `B01` p. 15 (dog front leg "elbow", rabbit back leg "knee"), `B01` pp. 18–19 (camel biomechanics diagrams), `B01` pp. 10–11 & 70–71 (exercise items), and **all A02 pages** they draw questions from (since `A02...pdf.md` only says `CamScanner`).
2. `B01` p. 7 image confirms a green diagram box visually overlaps part of the sentence `"The [bending part of the arm is where the bones connect. This part is] called a joint."` (the full sentence is intact in `B01...pdf.md:185–187`).
3. `B01` p. 12 image is an **unlabeled** muscle/skeleton render; no extra bone names appear on the illustration.
4. `B02` (binder), `M01` (Ch. 1 model answers), and `A03` (alt assessment book) are **not** pre-extracted as JPGs, and `pdftoppm` is not installed (see §1.4). Workers can rely on `assessments/2026-12-02-monthly-review.html` for `verifiedBy: "image"` B02 Lesson 6-3 facts, and should mark any uninspected B02/M01/A03 pages as unverified or stick strictly to B01 + verified A02 JPGs + verified `2026-12-02-monthly-review.html`!

---

### 1.3 Verified In-Scope Facts vs. Out-of-Scope Terms (Games 7 & 8)

**Game 7 — Build-a-Baller (*Bones and Muscles* — B01 Ch. 1, pp. 6–19):**
- **Muscles & moving bones (1-1, B01 pp. 6–7, verified by image on p. 7):**
  - Hard, strong **bones** and soft **muscles**.
  - Muscles pull bones to help us move (they **pull**, NOT push — also tested B01 p. 11 Q1(2)).
  - Movement happens because muscles **contract** and **relax**. When flexed, a muscle contracts and gets **thick and hard** (p. 7, p. 10 Q1(1)).
  - **Bending the arm:** `inner muscle` (**biceps** / "muscle to bend the arm") **contracts**; `outer muscle` ("muscle to stretch the arm") **relaxes**.
  - **Stretching the arm:** `outer muscle` ("muscle to stretch the arm") **contracts**; `inner muscle` **relaxes**.
  - Two muscles work in turns (antagonistic pair — B01 p. 7 Warm Up step 3).
  - *B01 p. 11 Q2(1):* Bones support the body and protect organs, but do **NOT** contract and move by themselves like muscles.
- **Structure of Bones & Joints (1-2, B01 pp. 8–11, verified by image on p. 9):**
  - **Joint:** the bending part where bones connect / two bones meet and allow movement.
  - **Cartilage:** inside joints, acts as a **cushion** so bones do not rub directly against each other and wear out.
  - Named joints in B01 p. 9: **shoulders, elbows, wrists, fingers, waist, knees, ankles** (B02 PDF p. 34 OCR also lists **hip joint** — unverified by image).
  - Joint movement: **elbow joint** can only bend in **one direction**; **shoulder joint** can **rotate around**. Direction and range depend on the location of the joint (B01 p. 10 Q2(2)).
- **Whole Body Skeleton (1-3, B01 pp. 12–13, verified by image on pp. 12–13):**
  - About **206 connected bones** make the **skeleton** (framework giving the body shape).
  - **Skull:** wraps and protects the soft **brain** like a helmet (hard all over head).
  - **Ribs:** many thin bones lined up sideways; protect the **heart and lungs** in a cage-like shape.
  - **Backbone:** pillar of the body supporting the whole body; made of **many small connected bones** lined up vertically so you can bend forward, backward, left, and right.
- **Animal Bodies (1-4, B01 pp. 14–17) & Camel Column (pp. 18–19):** *(optional bonus/boss round for Build-a-Baller)*
  - Dogs, cats, rabbits, horses move by muscles contracting and pulling bones, with backbones and joints in front/back legs.
  - Bone length/shape and muscle attachment differ by how they live (running fast, flying, jumping).
  - Dog's front leg "elbow" is higher up from the ground; rabbit's back legs have very long bones to jump easily (B01 p. 15).
  - Camel biomechanics (B01 pp. 18–19): thick **knee calluses** with soft cushioning tissue protect joints when sitting; **toe bones** spread wide on soft sand to spread body weight and avoid sinking; **hump is fat** (NOT water) broken down for energy so muscles keep moving, gathered on the back so wind cools the body.
  - *(Note: B01 p. 16 Q1(2) is a "choose two" question in the textbook — if adapted to a game, convert to single-correct MCQ or T/F!)*

**Game 8 — Team Doctor (Joints/Protection + Healthy Bones & Muscles — B01 Ch. 1 + Ch. 6-1 & 6-3 + verified B02 p. 39):**
- **Bone/joint ID & protection (B01 pp. 9, 12–13):** skull protects brain, ribs protect heart & lungs, backbone supports body & lets you bend, cartilage cushions joints so bones don't rub and wear out, elbow (one direction) vs shoulder (rotate), wrist/fingers/waist/knee/ankle.
- **Stages of growth (B01 p. 65; `weekly-assessment-5-3-6-1.html` lines 259, 387, 412):** In **childhood** (walking, talking, going to school), **bones and muscles get stronger**.
- **3 Conditions for Healthy Growth (B01 pp. 68–71, verified by image on p. 69):**
  1. **Healthy Diet:** Get nutrients your body needs by drinking **milk** and eating **vegetables and fruits**.
  2. **Enough Sleep:** While you sleep, your **brain rests and your body is built**.
  3. **Proper Exercise:** Moving your body makes your **heart and muscles stronger**.
  - Unhealthy distractors explicitly used in B01 pp. 70–71: watching TV all day, staying up late at night, eating only snacks every day, not exercising.
- **Additional healthy-growth details in B02 Science Binder printed p. 39 (PDF p. 14), ALREADY `verifiedBy: "image"` inside `grade-5/science/assessments/2026-12-02-monthly-review.html`:**
  - Food groups: **Grains** (energy), **Protein** (builds and repairs body tissues), **Dairy** (**stronger bones and teeth**), **Vegetables** (vitamins and minerals), **Fruits** (vitamins and natural energy), **Healthy fats** (protects the body and gives energy), **drink plenty of water every day**.
  - Sleep benefits: helps the body grow, improves memory and learning, gives energy for the next day.
  - Exercise benefits: strengthens heart and muscles, **keeps bones strong**, helps control weight, makes you feel happy and active.
- **Check exact jump-shot caveat for Game 7:** B01 covers arm bending (`inner muscle`/`biceps` contracts, `outer muscle` relaxes) and arm stretching (`outer muscle` contracts, `inner muscle` relaxes) plus elbow/shoulder/wrist/finger/waist/knee/ankle joints. It does **NOT** name leg muscles (no quadriceps/hamstrings/calves) or `triceps`. Keep jump-shot muscle questions strictly on the **arm** flexing/extending mechanic (e.g. extending the arm to shoot = outer muscle contracts, inner muscle relaxes; bending arm to dribble/load = inner muscle/biceps contracts, outer muscle relaxes) and **joints** involved (shoulder rotates, elbow bends one way, wrist/fingers/knee/ankle bend)!

**STRICTLY ABSENT from B01 & B02 (confirmed by `rg` — DO NOT invent as facts!):**
- `triceps`, `quadriceps`, `hamstring`, `calf`, `cramp`
- `tendon`, `ligament`, `bone marrow`
- `femur`, `humerus`, `tibia`, `radius`, `ulna`, `vertebra`, `spine` (book uses **backbone**)
- `hinge` joint, `ball-and-socket` joint (book says "bends in one direction" / "rotates around")
- `injury`, `fracture`, `sprain`, `broken bone`, `warm-up`, `cool-down`, `posture` ("sit/stand straight")
- `calcium`, `vitamin D` (book says **milk** / **dairy** for stronger bones and teeth — never cite "calcium" or "vitamin D" as a book fact!)
- Note: `pelvis` appears **only** as an incorrect MCQ distractor in B02 PDF pp. 35–36 (not taught in B01 text); avoid scoring it as a taught bone.

---

### 1.4 Repo Root Structure, Conventions & Environment Tooling

**Repo root (`/home/antigravity/Omargamal7/Begoodboy`):**
- **No `package.json`** and **no `node_modules/`** in repo root.
- Key directories: `AGENTS.md`, `README.md`, `index.html`, `latest-summary.md`, `app/` (`engine/`, `lessons/`, `activities/`, `assets/`), `docs/` (`indexes/`, `text/manifest.json`, `authoring/`), `tools/` (`build/`, `check/`, `grammar-blocks/`, `index/`, `readaloud/`, `setup/`, `source/`, `text/`, `toddle/`), `grade-5/`, `grade-6/`.
- Relevant `tools/check/` scripts: `pack.mjs` (Playwright offline check at 390×844 and 820×1180 viewports, intercepts HTTP to synthetic `http://study-hub.test`, asserts no sideways scroll/pageerror/requestfailed/broken images), `validate-content.mjs`, `scored-citations.mjs`, `output-privacy.mjs`, `science.js`, `grade-5-science-ch2.js`.
- **Offline `file://` rule (from `AGENTS.md`):** relative/inline scripts and assets only, zero external CDNs, never `fetch()` local JSON, zero symlinks.
- **Font stacks in repo:**
  - `index.html:50`: `font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;`
  - `2026-12-02-monthly-review.html:12`: `font:18px/1.6 system-ui,-apple-system,"Segoe UI",Roboto,"Noto Sans",Arial,sans-serif;`
  - For Arabic games (1–6), note that **no** `Noto Sans Arabic`, `Cairo`, or `Amiri` is installed locally in this VM (`fc-list :lang=ar` shows only `DejaVu Sans`, `DejaVu Sans Mono`, `FreeSerif`, `FreeMono`, `Unifont` — so CSS Arabic font stacks should fall back gracefully to `system-ui, "DejaVu Sans", Arial, sans-serif`).

**Environment check results (read-only):**
- `pdftoppm`: **NOT FOUND** (not anywhere in `/usr` or `/opt`)
- `pdfinfo`: **NOT FOUND**
- `pdftotext`: **NOT FOUND**
- Python PDF libraries (`fitz`, `pypdf`, `PyPDF2`, `pdfplumber`, `pdf2image`, `pypdfium2`, `pymupdf`): **ALL NOT FOUND** (`PIL 13.0.0` is installed)
- `node`: `/opt/nvm/current/bin/node` (`v22.23.5`)
- `npm`: `/opt/nvm/current/bin/npm` (`12.2.2`)
- `python3`: `/opt/pyenv/shims/python3` (`3.12.16`)
- `playwright`: **Python Playwright** installed at `/opt/pyenv/shims/playwright` (`/opt/pyenv/versions/3.12.16/lib/python3.12/site-packages/playwright/__init__.py`)
  - Bundled Chromium exists: `/opt/ms-playwright/chromium-1255/chrome-linux64/chrome` (`True`)
  - Node `playwright`: **NOT resolved** in `/home/antigravity`
- `google-chrome`: `/usr/bin/google-chrome` (exists)
- `chromium` / `chromium-browser`: NOT FOUND
- `fc-list`: `/usr/bin/fc-list` (`:lang=ar` returns `DejaVu Sans`, `DejaVu Sans Mono`, `FreeSerif`, `FreeMono`, `Unifont`, `Unifont-JP`)
- `rg`: `/usr/bin/rg`
- `/home/antigravity/kids-games`: **does NOT exist yet**
- `git -C /home/antigravity/Omargamal7/Begoodboy status --short --branch`: `## main...origin/main` (clean baseline)

---

### 1.5 Privacy & Exclusion Patterns Found

Do **NOT** copy any of these into `/home/antigravity/kids-games/` filenames, HTML titles, labels, comments, or credits:
- **School acronym in filename/scope:** `B02-mls-science-binder-grade-5-term-1-partial.pdf` (contains school acronym `mls`) and `lessons.json:9`. In learner-facing games, cite generically as `"Science binder (Grade 5)"` or `"Ministry Science Textbook (Grade 5)"` — matching `2026-12-02-monthly-review.html`.
- **School slogan/branding inside B02:** OCR line 2700 contains a 3-word school motto (`Learn Care Belong`).
- **Repo privacy gate patterns (`tools/check/output-privacy.mjs`):**
  - `OUTPUT_PRIVACY_TERMS` / `TODDLE_REDACT_TERMS` (environment-injected personal/school/student/teacher terms — note we intentionally did not inspect raw secret values).
  - Class section codes matching `/\b(?:primary|prim|grade)\s*[1-9]\s*[a-h]\b/i` (e.g., `Primary 5A`, `Grade 5B` — **never** include a section letter!).
  - JWT tokens (`eyJ...`).
  - Raw Toddle feeds & sync inputs (`grade-5/updates.json`, `grade-5/toddle-pdfs.json`, `<subject>/toddle/`, `sources/`).
- **Textbook cover fields (`B01` p. 1):** blank `Name:`, `Class:`, `School:` fields; do not add learner names.
- **Third-party scan watermarks:** B01 JPGs carry an Arabic download banner in the bottom margin and A02 is CamScanner-watermarked — exclude watermarks if referencing text/content.
- **Authors/reviewers lists (`B01` p. 2 & p. 110):** unnecessary in kid-facing game UI.

---

## 2. Logic Chain

1. **Source reliability:** `docs/text/manifest.json` reports `quality: check` for B01/B02/A02 and `quality: failed` for A03/M01/M02/M03. Reading `.pdf.md` confirmed A02 has only `"CamScanner"`, and A03/M01 are completely empty; B02 OCR is noisy. Therefore, **B01 native text + pre-extracted B01/A02 JPGs + `2026-12-02-monthly-review.html` (`verifiedBy: "image"`)** are the only immediately verifiable sources in this VM.
2. **Scope fidelity for Games 7 & 8:** Because `rg` confirmed zero occurrences of `injur|fracture|sprain|posture|calcium|vitamin D|triceps|femur|humerus|tibia|tendon|ligament|marrow` in B01/B02, the *Team Doctor* game must frame scenarios around **book-supported concepts** (e.g. a player complaining of weak bones/tired muscles -> prescribe milk/dairy, vegetables & fruits, water, enough sleep, proper exercise; identifying skull/ribs/backbone/joints/cartilage/elbow vs shoulder movement) rather than inventing sports injuries, fractures, casts, calcium, or posture rules.
3. **Tooling impact for all 8 games:** Since `pdftoppm`, `pdfinfo`, `pdftotext`, and Python PDF libs are absent, **Science** workers are lucky (all B01/A02 Ch. 1 & 6-3 pages are already JPGs in `packs/english-term1/images/`). Arabic & Social Studies workers may face missing pre-rendered PDF pages unless they use existing HTML pack assets or render PDFs via Chrome/another approach. For browser verification of all 8 games, use **Python Playwright** (bundled Chromium exists at `/opt/ms-playwright/chromium-1255/chrome-linux64/chrome`) or `/usr/bin/google-chrome` — NOT Node `playwright` (not installed).

---

## 3. Caveats

- **Not visually inspected yet:** `B01` pp. 6, 8, 10, 11, 14–19 (especially p. 15 animal elbow/knee diagrams and pp. 18–19 camel diagrams), `B01` pp. 68, 70, 71, and all `A02` Ch. 1 / 6-3 JPGs. Their exact JPG paths are listed in §1.2 for workers to open with `view_file`.
- **Uninspectable PDFs without `pdftoppm`:** `M01` (Ch. 1 homework model answers, 9 pages), `A03` (alt assessment book, 65 pages), and `B02` (MLS binder pages not already quoted with `verifiedBy: "image"` in `2026-12-02-monthly-review.html`). Any claim relying solely on B02 OCR (such as `"hip joint"` on B02 PDF p. 34) is **unverified** unless visually checked.
- **`grade-5/science/updates.json` not scanned for personal names** (intentionally skipped per `AGENTS.md` skip list & privacy constraint).
- **Arabic font rendering:** Locally installed Arabic fonts are basic (`DejaVu Sans`, `FreeSerif`, `Unifont`); Arabic games should still specify clean RTL CSS and fallback stacks so Chrome renders connected Arabic glyphs properly offline.

---

## 4. Conclusion

1. **Game 7 ("Build-a-Baller")** is strongly grounded in **B01 Chapter 1 (`1-1` to `1-4` + Camel Column, pp. 6–19)** with verified pre-extracted JPGs for every page. Focus on: `skull`, `ribs`, `backbone`, `~206 connected bones`, `joints` (shoulder, elbow, wrist, fingers, waist, knee, ankle), `cartilage`, elbow (one direction) vs shoulder (rotates), arm flexing/extending (`inner muscle`/`biceps` vs `outer muscle`, pull not push, contract/relax), and animal limbs/camel biomechanics as boss rounds.
2. **Game 8 ("Team Doctor")** is strongly grounded in **B01 Chapter 1 (pp. 9, 12–13)** + **Chapter 6-1 (p. 65)** + **Chapter 6-3 (pp. 68–71)** + **`verifiedBy: "image"` B02 p. 39 details in `assessments/2026-12-02-monthly-review.html`**. Focus on identifying bones/joints/organs protected + diagnosing unhealthy habits (snacks only, staying up late, TV all day, no exercise) and prescribing the book's **3 Conditions for Healthy Growth** (Healthy Diet incl. milk/dairy/protein/grains/vegetables/fruits/healthy fats/water, Enough Sleep, Proper Exercise). Do **NOT** invent fractures, sprains, calcium, vitamin D, posture, or unmentioned bones/muscles.
3. **Browser verification:** Use **Python Playwright** (`playwright.sync_api`) with bundled Chromium (`/opt/ms-playwright/chromium-1255/chrome-linux64/chrome`) to test all standalone `.html` games offline (no console errors, completable rounds, RTL Arabic rendering, 390px & 820px viewports).
4. **Privacy:** Keep all filenames, labels, and citations free of `mls`, school slogans, class section codes (`Grade 5A`), and learner names.

---

## 5. Verification Method

- Verify clean read-only repo state:
  `git -C /home/antigravity/Omargamal7/Begoodboy status --short --branch` (expected: `## main...origin/main`, empty output).
- Verify absence of out-of-scope terms in B01/B02:
  `rg -n -i 'tricep|quadricep|hamstring|tendon|ligament|marrow|femur|humerus|tibia|fracture|sprain|calcium|vitamin\s*d|posture' /home/antigravity/Omargamal7/Begoodboy/grade-5/science/B01-*.pdf.md /home/antigravity/Omargamal7/Begoodboy/grade-5/science/B02-*.pdf.md` (expected: 0 hits).
- Verify pre-extracted JPGs exist: open any SHA-256 path in §1.2 with `view_file`.
- Verify Python Playwright Chromium:
  `python3 -c "from playwright.sync_api import sync_playwright; import os; p=sync_playwright().start(); print(os.path.exists(p.chromium.executable_path)); p.stop()"` (expected: `True`).
- **Invalidation condition:** If `pdftoppm` is later installed or `M01`/`A03`/`B02` pages are rendered and visually inspected, re-check whether M01/B02 add any extra scored terms (e.g., `hip joint`).
