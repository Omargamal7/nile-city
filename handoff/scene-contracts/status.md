# What waits for what

Made by `check.py write`. Do not edit here.

**The common base for a first scene:** commit `92aafb6ce6b3f9738e97ba48848eed2f75b04fab` on `main`. Each package may have its own minimum base; a merged batch advances that package only (see “The next batches”).

**Integration coordinator:** Dot. Reviewers are named per package below; first scenes require two independent passes. Merged historical Claude/Duet reviews stay recorded, but neither is newly assigned. Nobody approves their own work.

## Work packages

| Package | Scenes | States | Movements | About how long they move | Lessons it needs nobody else for | Owner | Branch | First scene | Its reviewers | Other scenes | First scene passed by |
|---|---|---|---|---|---|---|---|---|---|---|---|
| **body**: Bones and muscles | 7 | 28 | 21 | 72 s | 4: sc11, sc12, sc13, sc14 | GPT-6.2 | `scenes/body` | `arm-muscles` | Claude, Dot | Dot | Claude, Dot |
| **seeds**: Seeds and plants | 7 | 38 | 29 | 119 s | 7: sc31, sc32, sc33, sc34, sc35, sc41, sc42 | Helium | `scenes/seeds` | `seed-cups` | Claude, Dot | Dot, Gemini | Claude, Dot |
| **flowers**: Flowers and the microscope | 7 | 35 | 25 | 101 s | 5: sc21, sc51, sc52a, sc52b, sc53 | Helium | `scenes/flowers` | `microscope` | Dot, GPT-6.2 | Dot | Dot, GPT-6.2 |
| **life**: People and animals | 7 | 34 | 25 | 97 s | 5: sc61, sc62, sc63, sc71, sc72 | GPT-6.2 | `scenes/life` | `life-line` | Dot, Helium | Dot, Helium | Dot, Helium |
| **weather**: Weather, water and winter | 10 | 53 | 39 | 161 s | 5: sc22, sc81, sc82, sc83, sc92 | Gemini | `scenes/weather` | `water-cycle` | Claude, Duet | Dot | Claude, Duet |
| **numbers**: Digits, places and pieces | 8 | 25 | 19 | 84 s | 1: ma02 | Dot | `scenes/numbers` | `columns-minus` | Claude, Duet | Gemini, Helium | Claude, Duet |
| **lines**: Number lines and written maths | 10 | 32 | 22 | 97 s | 4: ma05, ma06, ma21, ma35 | Dot | `scenes/lines` | `estimate` | Gemini, Helium | Gemini, Helium | Helium, Gemini |
| **stories**: Stories, bars and measures | 12 | 41 | 32 | 148 s | 2: ma09, ma29 | Gemini | `scenes/stories` | `bars` | Claude, Dot | Dot | Claude, Dot |
| **areas**: Factors, areas and long ways | 10 | 41 | 32 | 167 s | 2: ma17, ma20 | Dot | `scenes/areas-dot` | `area-cut` | Claude, Duet | Gemini, Helium | Claude, Duet |
| **pilot**: The five pilot scenes | 5 | 14 | 11 | 59 s | 2: ma07, sc91 | merged | | | | | |

Outstanding: 0 scenes (0 drawing, 0 in review), 0 states, 0 movements.

## Lessons

A lesson appears in the game by itself as soon as all its scenes are in `main`.

| Lesson | Title | Scenes to draw | Packages | Already there |
|---|---|---|---|---|
| ma01 | How small is a thousandth? | none | numbers, stories | `label-scale`, `place-chart`, `zoom-blocks` |
| ma02 | What does × 10 really do? | none | numbers | `place-chart` |
| ma03 | Can one number have two names? | none | areas, numbers | `number-parts`, `tenth-bars`, `tenth-square` |
| ma04 | Which decimal is bigger? | none | lines, numbers | `compare-columns`, `number-line` |
| ma05 | Which side is closer? | none | lines | `equation-line`, `number-line` |
| ma06 | Can you guess before you count? | none | lines | `estimate`, `number-line` |
| ma07 | How do you add decimals? | none | pilot | `columns`, `hundred-squares` |
| ma08 | What if there is not enough to take away? | none | numbers | `columns`, `columns-minus`, `tenth-bars` |
| ma09 | What does the story want? | none | stories | `bars` |
| ma10 | What does “=” really mean? | none | lines, stories | `balance`, `bars`, `sort-cards` |
| ma11 | What is hiding in the box? | none | lines, stories | `bars`, `equation-line` |
| ma12 | How do you turn a story into maths? | none | lines, stories | `bars`, `checklist` |
| ma13 | What is a number built from? | none | areas, lines | `factor-tree`, `sort-cards`, `tile-rectangles` |
| ma14 | What is the biggest group that fits both? | none | areas, stories | `equal-piles`, `factor-tree`, `number-lists` |
| ma15 | When do they meet again? | none | areas, lines | `jump-line`, `number-lists` |
| ma16 | Do I need the GCF or the LCM? | none | areas, lines, stories | `equal-piles`, `factors-multiples`, `jump-line` |
| ma17 | How do you multiply in pieces? | none | areas | `area-cut` |
| ma18 | Why does the second row end in zero? | none | areas, lines | `area-cut`, `estimate`, `written-times` |
| ma19 | Which step comes first? | none | lines, stories | `checklist`, `estimate`, `story-groups` |
| ma20 | How do you divide in pieces? | none | areas | `area-divide` |
| ma21 | Is my answer possible? | none | lines | `equation-line`, `estimate` |
| ma22 | Did I forget a zero? | none | areas, lines | `equation-line`, `long-division` |
| ma23 | What do I do with what is left? | none | lines, stories | `bars`, `checklist`, `trays` |
| ma24 | Can multiplying make a number smaller? | none | lines, numbers | `pencil-scale`, `place-chart`, `sum-lines` |
| ma25 | What is 4 times 0.3? | none | areas, lines, numbers | `area-cut`, `jump-line`, `point-places` |
| ma26a | Why is tenths times tenths so small? | none | areas, lines | `sum-lines`, `tenth-square` |
| ma26b | How big is a floor of 1.3 by 6.8? | none | areas, lines | `area-cut`, `estimate`, `sum-lines` |
| ma27 | Where does the point go? | none | lines, numbers | `estimate`, `point-places`, `sum-lines` |
| ma28 | Same thing, other number? | none | lines, stories | `label-scale`, `sum-lines`, `two-rulers`, `unit-ladder` |
| ma29 | Can you add grams and kilograms? | none | stories | `bars`, `label-scale` |
| ma30 | Can dividing make a number bigger? | none | lines, stories | `cut-pieces`, `sum-lines` |
| ma31 | Can you share what is left over? | none | areas, lines, stories | `equation-line`, `long-division`, `wire-share` |
| ma32 | How do you divide by a decimal? | none | lines, stories | `fit-bar`, `sum-lines`, `trays` |
| ma33 | Which part do you do first? | none | lines, stories | `crates`, `sum-lines` |
| ma34 | What do parentheses change? | none | lines, stories | `crates`, `fence`, `sum-lines` |
| ma35 | Can you write a sentence in maths? | none | lines | `sum-lines`, `word-blocks` |
| ma36 | What is the rule? | none | areas, lines | `rule-table`, `tile-arms` |
| sc11 | Why can your arm bend? | none | body | `arm-muscles` |
| sc12 | How do hard bones bend? | none | body | `body-joints`, `joint-closeup`, `skeleton` |
| sc13 | What does your skeleton do? | none | body | `backbone`, `skeleton` |
| sc14 | Do animals move like us? | none | body | `camel-foot`, `same-joints` |
| sc21 | What happens to a plant in one year? | none | flowers | `plant-year` |
| sc22 | Where did the lizard go? | none | weather | `egypt-map`, `fox-ears`, `lizard-year`, `stay-or-go` |
| sc31 | What is inside a seed? | none | seeds | `bean` |
| sc32 | Does a seed need water? | none | seeds | `seed-cups`, `unfair-race` |
| sc33 | Can a seed have too much water? | none | seeds | `seed-cups` |
| sc34 | Can a seed sprout in the fridge? | none | seeds | `seed-cups` |
| sc35 | What does a seed need to start? | none | seeds | `seed-switches`, `tomb-seeds` |
| sc41 | What does sunlight do for a plant? | none | seeds | `two-plants` |
| sc42 | What does fertilizer add? | none | seeds | `field`, `two-plants` |
| sc51 | Which flower will become a fruit? | none | flowers | `luffa-flower` |
| sc52a | How do you focus a microscope safely? | none | flowers | `microscope`, `slide-prep` |
| sc52b | Why does it move the wrong way? | none | flowers | `microscope-view` |
| sc53 | Why does a fruit grow? | none | flowers | `bee-visit`, `luffa-bags`, `plant-year` |
| sc61 | How does a person grow up? | none | life | `life-line` |
| sc62 | Why do children look like their parents? | none | life | `family` |
| sc63 | What makes a body strong? | none | life | `three-pillars` |
| sc71 | How does a kitten start its life? | none | life | `birth-or-egg`, `cat-family` |
| sc72 | Why does a fish lay so many eggs? | none | life | `birth-or-egg`, `fish-eggs` |
| sc73 | How do we stop animals from disappearing? | none | life, weather | `animal-line`, `birth-or-egg`, `egypt-map` |
| sc81 | Is it sunny or cloudy? | none | weather | `sky-eight` |
| sc82 | Which way are the clouds going? | none | weather | `cloud-watch` |
| sc83 | How do we know tomorrow's weather? | none | weather | `satellite` |
| sc91 | Where did the puddle go? | none | pilot | `beakers`, `puddle`, `towels` |
| sc92 | Why is a cold glass wet outside? | none | weather | `cold-glass`, `desert-night` |
| sc93 | Where does water travel? | none | weather | `egypt-map`, `puddle`, `water-cycle` |

## The next batches

The first scenes of these packages are merged. The rest is drawn in this order, one batch and one pull request at a time.

| Package | Goes on from | Batches |
|---|---|---|
| body | `bf292f92d30b8abe8c87b2c4bdadd1b4f23ea098` | 1. `skeleton` (done), `backbone` (done)<br>2. `joint-closeup` (done), `body-joints` (done)<br>3. `same-joints` (done), `camel-foot` (done) |
| seeds | `3b49adf5efe4ae1248cd1c3f34b4c70e2228da2d` | 1. `bean` (done), `unfair-race` (done)<br>2. `two-plants` (done), `field` (done)<br>3. `seed-switches` (done), `tomb-seeds` (done) |
| flowers | `fd20f642e3799a1de9c86fdc739c56c5b70adadf` | 1. `slide-prep` (done), `microscope-view` (done)<br>2. `plant-year` (done), `luffa-flower` (done)<br>3. `bee-visit` (done), `luffa-bags` (done) |
| life | `854e3912619c390d00e13a517b6fb4c6dfa24034` | 1. `family` (done), `three-pillars` (done), `birth-or-egg` (done)<br>2. `cat-family` (done), `fish-eggs` (done), `animal-line` (done) |
| weather | `258f9b210b0472d3efbfa0dfe9aa1445d1f8676f` | 1. `egypt-map` (done), `sky-eight` (done)<br>2. `cloud-watch` (done), `satellite` (done)<br>3. `lizard-year` (done), `stay-or-go` (done), `fox-ears` (done)<br>4. `cold-glass` (done), `desert-night` (done) |
| numbers | `18e5907b6f5d9f224219cac1648e857f85d2e5bd` | 1. `place-chart` (done), `tenth-bars` (done)<br>2. `point-places` (done), `zoom-blocks` (done), `number-parts` (done)<br>3. `compare-columns` (done), `pencil-scale` (done) |
| lines | `673c095d787e56c29b43b3cb63758bc6b900cbe9` | 1. `number-line` (done), `equation-line` (done), `sum-lines` (done)<br>2. `checklist` (done), `jump-line` (done), `word-blocks` (done)<br>3. `fence` (done), `sort-cards` (done), `rule-table` (done) |
| stories | `3a903833c25cc98bb4c39334a82e5766faebbd68` | 1. `label-scale` (done), `equal-piles` (done)<br>2. `trays` (done), `fit-bar` (done), `crates` (done)<br>3. `two-rulers` (done), `unit-ladder` (done), `balance` (done)<br>4. `story-groups` (done), `cut-pieces` (done), `wire-share` (done) |
| areas | `f51841af6784538c2fa9e8492f9a3c2c1d574bdf` | 1. `area-divide` (done), `factor-tree` (done), `number-lists` (done)<br>2. `long-division` (done), `written-times` (done), `tenth-square` (done)<br>3. `tile-rectangles` (done), `factors-multiples` (done), `tile-arms` (done) |

| Animator | Packages, in this order | Scenes | Starts with |
|---|---|---|---|
| Antigravity (Helium) | seeds, flowers | 14 | `seed-cups` |
| Dot | numbers, areas, lines | 28 | `columns-minus` |
| GPT-6.2 | body, life | 14 | `arm-muscles` |
| Gemini chat | stories, weather | 22 | `bars` |

A package that nobody has begun starts with its own first scene, only when Dot assigns it under the approved roadmap. The text for each animator is in `briefs/`.

## The scenes of each package

For each scene the owner may change exactly two files: `midterm/scenes/<scene>.js` and, if it needs one, `midterm/scenes/<scene>.css`. `check.py files <package> origin/scenes/<package>` compares a branch with this list.

| Package | Scenes |
|---|---|
| body | `arm-muscles`, `joint-closeup`, `body-joints`, `skeleton`, `backbone`, `same-joints`, `camel-foot` |
| seeds | `bean`, `seed-cups`, `unfair-race`, `seed-switches`, `tomb-seeds`, `two-plants`, `field` |
| flowers | `plant-year`, `luffa-flower`, `luffa-bags`, `bee-visit`, `slide-prep`, `microscope`, `microscope-view` |
| life | `life-line`, `family`, `three-pillars`, `cat-family`, `birth-or-egg`, `fish-eggs`, `animal-line` |
| weather | `lizard-year`, `stay-or-go`, `fox-ears`, `egypt-map`, `sky-eight`, `cloud-watch`, `satellite`, `cold-glass`, `desert-night`, `water-cycle` |
| numbers | `place-chart`, `zoom-blocks`, `tenth-bars`, `number-parts`, `compare-columns`, `columns-minus`, `pencil-scale`, `point-places` |
| lines | `number-line`, `jump-line`, `estimate`, `sum-lines`, `fence`, `word-blocks`, `equation-line`, `checklist`, `sort-cards`, `rule-table` |
| stories | `bars`, `balance`, `label-scale`, `story-groups`, `trays`, `equal-piles`, `crates`, `two-rulers`, `unit-ladder`, `cut-pieces`, `fit-bar`, `wire-share` |
| areas | `factor-tree`, `tile-rectangles`, `number-lists`, `factors-multiples`, `area-cut`, `area-divide`, `written-times`, `long-division`, `tenth-square`, `tile-arms` |

## The first scene of each package

It is drawn, sent with a silent recording and reviewed before the package goes on ([framework.md](framework.md)).

| Package | First scene | Why this one |
|---|---|---|
| body | `arm-muscles` (done) | Two muscles must change places at the same moment, and nothing may look as if a muscle pushes. The arm rig sets the style of the other bodies. |
| seeds | `seed-cups` (done) | Three lessons and nine states. Two cups must differ in one thing only, and days must pass visibly. |
| flowers | `microscope` (done) | The safe way to focus: the glass goes near from the side, then only away. Eight states, and two views that must agree. |
| life | `life-line` (done) | One and the same person must be recognised at five ages while he slides along the line. |
| weather | `water-cycle` (done) | Ten states in one landscape. One drop is followed all the way and never gets lost. |
| numbers | `columns-minus` (done) | Breaking a bigger piece into ten: the same place where the first version of columns lost pieces. |
| lines | `estimate` (done) | Six lessons and ten settings: numbers of any length, four signs, and the exact answer only at the end. |
| stories | `bars` (done) | Six lessons and nine settings. Every bar must be to scale with any numbers. |
| areas | `area-cut` (done) | Four lessons, seven states and nine settings, with whole numbers and decimals. Every part must have its true size. |

## Scenes that several lessons share

After the first scene, draw these early in their package: they open the most lessons.

| Scene | Package | Lessons |
|---|---|---|
| `sum-lines` | lines | ma24, ma26a, ma26b, ma27, ma28, ma30, ma32, ma33, ma34, ma35 |
| `estimate` | lines | ma06, ma18, ma19, ma21, ma26b, ma27 |
| `bars` | stories | ma09, ma10, ma11, ma12, ma23, ma29 |
| `equation-line` | lines | ma05, ma11, ma21, ma22, ma31 |
| `area-cut` | areas | ma17, ma18, ma25, ma26b |
| `seed-cups` | seeds | sc32, sc33, sc34 |
| `place-chart` | numbers | ma01, ma02, ma24 |
| `number-line` | lines | ma04, ma05, ma06 |
| `label-scale` | stories | ma01, ma28, ma29 |
| `jump-line` | lines | ma15, ma16, ma25 |
| `egypt-map` | weather | sc22, sc73, sc93 |
| `checklist` | lines | ma12, ma19, ma23 |
| `birth-or-egg` | life | sc71, sc72, sc73 |
| `two-plants` | seeds | sc41, sc42 |
| `trays` | stories | ma23, ma32 |
| `tenth-square` | areas | ma03, ma26a |
| `tenth-bars` | numbers | ma03, ma08 |
| `sort-cards` | lines | ma10, ma13 |
| `skeleton` | body | sc12, sc13 |
| `puddle` | pilot | sc91, sc93 |
| `point-places` | numbers | ma25, ma27 |
| `plant-year` | flowers | sc21, sc53 |
| `number-lists` | areas | ma14, ma15 |
| `long-division` | areas | ma22, ma31 |
| `factor-tree` | areas | ma13, ma14 |
| `equal-piles` | stories | ma14, ma16 |
| `crates` | stories | ma33, ma34 |
| `columns` | pilot | ma07, ma08 |
