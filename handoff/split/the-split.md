# Who does what (23 December 2026)

> **Only the last section, “Science and Maths lessons”, is current.** Everything above it is finished and is kept as history: the owners, branches and old folder names there are not in use any more. What still holds: no two tools edit the same file, Claude joins the work, no tool pushes to `main`, and only the owner decides a merge. Who draws which scene: `handoff/scene-contracts/README.md`.

The owner wants the lessons faster, shared between three tools, without mixing anything up (voice call, 16:26 Cairo: “Yes, please”). Each lesson is one folder that the build finds by itself, so **no two tools ever edit the same file.**

| Tool | Owns | Branch | Files it may write |
|---|---|---|---|
| **Claude** | Weather and climate, day and night, and the rest of مناخ مصر · five Arabic rules (المفعول به, جمع المؤنث السالم, جمع المذكر السالم, المفعول لأجله, ظرفا الزمان والمكان) · spelling and writing (همزة الوصل, الهمزة على السطر, الرسالة, اليوميات) · building the 12 texts from ChatGPT's drafts · all recordings · every shared file | `cli/project-thread-dj7p8n` | everything not named below |
| **Antigravity** | Ten Social Studies lessons, listed in its brief | `antigravity/social-studies` | only the folders `midterm/lessons/ss01-…`, `ss02-…`, `ss04-…` to `ss11-…` |
| **ChatGPT** | The written explanation for the 12 Arabic texts. Words only, no code | `chatgpt/arabic-texts` | only `handoff/drafts/arabic-texts/` |
| **ChatGPT**, second job (17:47 Cairo, after its 12 drafts were in) | Checks finished lessons that it did not write and writes down what it finds. Fixes nothing. Brief: `brief-codex-check.md` | `chatgpt/lesson-check` | only `handoff/checks/` |
| **Gemini** (Neon, offered by the owner at 17:58 Cairo) | Checks the twelve Arabic text lessons and writes down what it finds. Fixes nothing. Brief: `brief-gemini-texts.md` | `gemini/text-check`, or its chat | only `handoff/checks-texts/` |
| **Antigravity**, second job (18:11 Cairo, after its ten lessons were in) | Writes a plan for the 15 games: which game fits which lesson, a review, ideas for rewards. Changes no game | `antigravity/games-plan` | only `handoff/games-plan/` |

**Shared files that only Claude changes:** `midterm/*.js`, `*.css`, `*.py` · `midterm/bank/`, `audio/`, `pilot/`, `qa/` · `midterm/lessons/README.md` · `build.py` · `CLAUDE.md`, `ROADMAP.md`, `README.md` · all of `handoff/` except the drafts and checks folders · both built HTML files, `MANIFEST.csv` and the ZIPs.

## How the parts come together
1. Antigravity and ChatGPT push finished pieces to their own branch, one lesson or text per commit. Each opens one pull request against `cli/project-thread-dj7p8n`. Nobody merges it.
2. Claude takes over a finished folder, checks every Arabic word and every answer against the sheet, the key and the book, runs the checks, and records the voices.
3. An adult listens to new Arabic before the child hears it.
4. Claude's pull request goes into `main` only when the owner says so (done for Checkpoint 24 on 23 December, and for the review list on 24 December). No other tool merges, and no tool pushes to `main`.

**All jobs below are finished and joined (23 December, 22:45 Cairo).**

If a tool needs a change in a shared file, it writes the request in its pull request. Claude makes the change. The tool then runs `git fetch origin && git merge origin/cli/project-thread-dj7p8n`.

## The games stage (23 December, 21:40 Cairo)
| Tool | Owns | Branch | Files it may write |
|---|---|---|---|
| **Antigravity** | The clubhouse and the garden, then Match Weather, Treasure Map, Build-a-Baller, Team Doctor. **All finished and joined** | `antigravity/clubhouse` | `midterm/clubhouse/{houseArt.js,garden.js,house.js,house.css}`, `midterm/qa/housetest.py`, those four files in `midterm/games/`, `handoff/built/antigravity.md` |
| **ChatGPT** | Plural Crafting, Spot the Foul, Era Draft League | `chatgpt/games` | those three files in `midterm/games/`, `handoff/built/chatgpt.md` |
| **Gemini** | About 80 missions, and a list of questions that give the answer away | `gemini/missions` | `midterm/clubhouse/missions.json`, and in `handoff/built/`: `check_missions.py`, `giveaways.md`, `gemini.md` |
| **ChatGPT**, second game job (22:15 Cairo, its three games are in) | Not sent: Antigravity finished Team Doctor itself. The brief `brief-chatgpt-team-doctor.md` is not needed any more | none | `midterm/games/team-doctor.html`, `handoff/built/chatgpt-2.md` |
| **Gemini**, second game job (22:15 Cairo, missions and giveaways are in) | Checks the explanations in seven games against the books. Fixes nothing. Brief: `brief-gemini-facts.md` | `gemini/facts` | `handoff/built/facts.md`, `handoff/built/gemini-2.md` |
| **Claude** | Everything shared, Penalty Shootout, the four games in `tryouts.html`, the three games in the main page, the joining, all recordings, all final tests | `cli/project-thread-dj7p8n` | everything else |

The briefs: `brief-antigravity-clubhouse.md`, `brief-chatgpt-games.md`, `brief-gemini-missions.md`. Each tool pushes to its own branch and stops. Claude takes the files over.

## Science and Maths lessons (25 December 2026)
| Tool | Owns | Branch | Files it may write |
|---|---|---|---|
| **The animators** (one for each package, whoever the owner names) | The scenes: pictures and movement, without words. The five scenes of the style test are done; the owner chose pull request 26 as the reference. The other 78 are shared out in packages, after his go: `handoff/scene-contracts/README.md` | `scenes/<package>` | only the `.js` and `.css` files in `midterm/scenes/` that belong to their package. Never `scienceKit.js`, `mathsKit.js`, `README.md` or `goal-line.js` |
| **Claude** | The words (`lesson.json` of every `sc…` and `ma…` lesson), the engine, checking the lessons against the books, all recordings, the joining | its own branches | everything else |
