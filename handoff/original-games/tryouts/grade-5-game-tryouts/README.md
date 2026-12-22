# Grade 5 game tryouts

Four short learning games, about five minutes each, for a Grade 5 pupil at an Egyptian national language school (first term, 2026–2027). Every fact and answer comes from his own school books and the school's revision sheets.

The point of this version is to let him **try all four and choose**: one game for Social Studies and one for Arabic. Those two will then get full versions.

## Open it

Open `index.html` in any modern browser on a phone, tablet or computer. Nothing to install. It only needs the internet for two Google Fonts (Baloo 2 and Noto Naskh Arabic). Without them it falls back to system fonts.

## The four games

| Game | Subject and lesson | What the child does | Milestones |
|---|---|---|---|
| Egypt Craft | Social Studies, Unit 1 Lesson 2 (landforms) and Unit 3 Lesson 1 (minerals and energy) | Finds four mines on a block map of Egypt, digs each one, crafts what it's used for, then powers a city for five nights. Fuel runs out; sun, wind and water don't. Then sorts renewable from non-renewable. | Find the regions on the map · Say where each mineral is mined · Say what each mineral is used for · Tell renewable from non-renewable |
| Time Glitch | Social Studies, Unit 2 (ancient Egypt to the Romans) | Reads eight "time-machine reports", decides if each is right or a glitch, fixes the glitches, then puts six events in order. | Era nicknames · Kings and what they did · Old vs New Stone Age · Order of events |
| Kit Room | Arabic grammar (الفاعل، المفعول به، المفعول لأجله، المثنى، جمع المذكر السالم، جمع المؤنث السالم) | Football or basketball theme. Each word is a player: scout it, give it the home kit (مرفوع) or away kit (منصوب), then pick the sign. The full إعراب line builds itself. Ends with three referee checks that fix wrong endings. | Find the role · مرفوع or منصوب · Sign for pairs and plurals · Spot and fix a wrong ending |
| Word Mine | Arabic grammar, using two paragraphs from the school revision | Each word is a block in a rock wall. Digs out exactly the word each job card asks for; each gem shows its إعراب. | Find a فاعل · Find a مفعول به · Find the مفعول لأجله · Tell a pair (ـَيْنِ) from a plural (ـِينَ) |

## How it behaves

- **Mistakes are safe.** First miss: a hint. Second miss: the answer and the reason. No lives, no timers, no sound, no lost progress.
- **Milestones**, not difficulty levels. Chips at the top of each game show progress. A milestone shows "Got it" when every item in it was right first time in that play; otherwise "Practising".
- **End of each game:** score (right first time), milestones, one thing to revisit, and three quick questions: what helped, would you play again, anything to change.
- **Picks screen:** one game per subject.
- **"For parents" screen:** results per game, what was missed, the source of every fact, and a Copy results button.
- **Saving:** in the browser (localStorage key `g5-tryouts-v1`). Reloading keeps everything, including a game in progress. When the page runs as a Claude artifact it also saves to that artifact's database (`plays/<game>` and `picks/final`) through `window.claude.use('db')`. Anywhere else that call doesn't exist and the page simply uses the browser.
- Works at phone width (390 px) up to laptop width. Arabic text is right-to-left with full harakat where the source has it.

## Files

```
index.html            The built page: everything inline. Open this one.
src/
  data.js             Content bank: every fact, answer, hint, explanation and source. Edit content here.
  core.js             State, saving, home screen, shared question component, end screen, picks, parents view.
  egypt.js            Egypt Craft
  glitch.js           Time Glitch
  kit.js              Kit Room
  mine.js             Word Mine
  boot.js             Start-up
  head.html, body.html, themes.html, cards.css   Markup and styles
  map.json            Block map of Egypt (made by tools/make_map.py)
  build.sh            Joins the parts into ../index.html
tools/
  make_map.py         Turns a simplified outline of Egypt into 0.5° blocks (src/map.json)
  play_test.py        Plays all four games in a browser with right and wrong answers, then checks picks and saving
```

### Rebuild and test

```bash
cd src && ./build.sh && cd ..
pip install playwright && playwright install chromium
python3 tools/play_test.py          # or: CHROME=/path/to/chrome python3 tools/play_test.py
```

`build.sh` puts `map.json` into `data.js` in place of `__MAP__`, then wraps all the scripts in one inline `<script>` block.

## Rules to keep when changing it

1. **Zero guessing.** Only content from the Grade 5 Term 1 books and the school's own sheets. Every item in `data.js` names its source; keep it that way.
2. **Arabic grammar wording follows the book's إعراب format**, for example: «مفعول به منصوب، وعلامة نصبه الياء؛ لأنه جمع مذكر سالم.»
3. **Motivation through choice, visible progress and cooperation.** No difficulty levels, prizes, streaks, leaderboards or comparing siblings.
4. **Original art only.** The block look is Minecraft-style, but there are no Minecraft characters, textures or logos, and no real clubs or players.
5. **Phone first.** Big tap targets (44 px and up), no drag-only or hover-only controls, large Arabic in sentences and answers (20 px and up).

## Sources

- **Egypt Craft:** Social Studies book p.15–16 (the four landform regions and the map key colours), p.70 (where each mineral is mined and what it's used for), p.72–73 (energy sources). The school's Social Studies revision answers (why renewable energy matters).
- **Time Glitch:** Social Studies book p.47–61 (Stone Ages to the Romans) and the book's own true/false term review on p.93, where most of the glitches come from.
- **Kit Room:** the school's Arabic first-term revision (week 7 paragraph), the feminine plural worksheet (29 Oct), the dual subject and object worksheet, the purpose-object answer sheet, and the Arabic book's purpose-object lesson.
- **Word Mine:** two paragraphs from the school's Arabic first-term revision (week 7 and the term review) and the questions the revision asks about them.

Page numbers are the printed numbers in the books.

## Known limits

- The Egypt map is simplified into 0.5° blocks; it is a schematic, not a survey map. Region colours match the book's map key. Mine pins are placed on the nearest block of the right region (Umm Bogma sits one block north so it lands on Sinai land).
- These are tryouts: 8–21 graded items per game. The full version of each chosen game should add more items per milestone and a check on a later day to see what he remembers.
- Tested in Chrome at 390, 720 and 1280 px wide, with all four games played through.
