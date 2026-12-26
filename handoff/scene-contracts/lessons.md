# Lesson map

Made by `check.py write` from the lesson files. Do not edit here.

Every step of the 64 lessons: the picture that the approved text asks for, and the scene, settings, tap, states and movement that show it. The words themselves stand in `lesson.json`.

## ma01 · How small is a thousandth?

Text MA01 · Lesson 1.1 · P11 (Book: 0.875 and 1.27) · A5 · `ma01-thousandth/lesson.json` · scenes: `label-scale`, `place-chart`, `zoom-blocks`

**Show:** One whole block. He cuts it into 10: tenths. He cuts one tenth into 10: hundredths. Once more: thousandths. Then 8 tenths, 7 hundredths and 5 thousandths light up.

| Step | Picture | Scene and settings | Tap | Start → end | Movement |
|---|---|---|---|---|---|
| guess | (the situation of the question) | `label-scale` `{"items": ["0.875 kg"]}` |  | `weighed` |  |
| show1 | see Show | `zoom-blocks` | `block` | `whole` → `cut` | `cut` |
| show2 | see Show | `zoom-blocks` `{"n": "0.875"}` |  | `cut` → `lit` | `light` |
| go1 | He puts the three digits on the place chart: 0 ones, 8 tenths, 7 hundredths, 5 thousandths. | `place-chart` `{"n": "0.875"}` |  | `bare` → `named` | `name` |
| go2 | He walks the way back: 10 thousandths join into 1 hundredth, 10 hundredths into 1 tenth, 10 tenths into 1 whole. | `zoom-blocks` | `block` | `cut` → `whole` | `join` |
| go3 | Three herons on a scale: 0.65, 1.27 and 0.875 kg. | `label-scale` `{"items": ["0.65 kg", "1.27 kg", "0.875 kg"], "limit": "1 kg"}` |  | `weighed` → `compared` | `weigh` |
| use | (the new case) | `place-chart` `{"n": "3.406"}` |  | `bare` → `named` after the right answer | `name` |
| fresh | (one other case, only after a wrong answer) | `place-chart` `{"n": "0.259"}` |  | `bare` → `named` after the right answer | `name` |

## ma02 · What does × 10 really do?

Text MA02 · Lesson 1.2 · P15–17 (Book: 6.5 × 10, 57 ÷ 10) · A6 · `ma02-times-ten/lesson.json` · scenes: `place-chart`

**Show:** The digits 6 and 5 sit on a place chart with a fixed point. He presses × 10: both digits step one place to the left. 6.5 becomes 65. He presses ÷ 10: they step back.

| Step | Picture | Scene and settings | Tap | Start → end | Movement |
|---|---|---|---|---|---|
| guess | (the situation of the question) | `place-chart` `{"n": "6.5"}` |  | `placed` |  |
| show1 | see Show | `place-chart` `{"n": "6.5", "by": 1}` | `key` | `placed` → `moved` | `step` |
| show2 | see Show | `place-chart` `{"n": "6.5", "by": 1}` |  | `placed` → `worth` | `worth` |
| go1 | 57 × 10 on the chart. The 5 was worth 50, now it is worth 500. The 7 was worth 7, now it is worth 70. | `place-chart` `{"n": "57", "by": 1}` |  | `placed` → `worth` | `worth` |
| go2 | A whole number: 3,615 × 10. All digits step left, and an empty place opens at the end. A zero fills it: 36,150. | `place-chart` `{"n": "3,615", "by": 1}` | `key` | `placed` → `moved` | `step` |
| go3 | 57 ÷ 10. The digits step right, over the point: 5.7. | `place-chart` `{"n": "57", "by": -1, "key": "÷ 10"}` | `key` | `placed` → `moved` | `step` |
| use | (the new case) | `place-chart` `{"n": "0.84", "by": 1}` |  | `placed` → `moved` after the right answer | `step` |
| fresh | (one other case, only after a wrong answer) | `place-chart` `{"n": "20.6", "by": -1, "key": "÷ 10"}` |  | `placed` → `moved` after the right answer | `step` |

## ma03 · Can one number have two names?

Text MA03 · Lesson 1.3 · P19–22 (Book: 16.3 and 12.42) · A7 · step 4: October revision p3 · `ma03-two-names/lesson.json` · scenes: `number-parts`, `tenth-bars`, `tenth-square`

**Show:** Sixteen blocks and 3 tenth-bars. He cuts each bar into 10 small pieces: now there are 30 hundredths. The size on the screen does not change.

| Step | Picture | Scene and settings | Tap | Start → end | Movement |
|---|---|---|---|---|---|
| guess | (the situation of the question) | `tenth-bars` `{"ones": 16, "big": 3}` |  | `bars` |  |
| show | see Show | `tenth-bars` `{"ones": 16, "big": 3, "cut": 3}` | `bar` | `bars` → `broken` | `break` |
| go1 | He opens 34.527 like a box: 30, 4, 0.5, 0.02 and 0.007. | `number-parts` `{"n": "34.527", "parts": ["30", "4", "0.5", "0.02", "0.007"]}` | `box` | `whole` → `parts` | `open` |
| go2 | He builds the same number in another way: 34 + 0.5 + 0.027. Then another: 34 + 0.527. | `number-parts` `{"n": "34.527", "parts": ["34", "0.5", "0.027"], "next": ["34", "0.527"]}` |  | `parts` → `recut` | `recut` |
| go3 | 0.3 and 0.30 on two equal squares: the same area is colored. | `tenth-square` `{"squares": [{"cols": 3}, {"boxes": 30}]}` |  | `empty` → `shaded` | `shade` |
| go4 | 23.4 tenths opens into 2, 0.3 and 0.04. | `number-parts` `{"n": "23.4 tenths", "parts": ["2", "0.3", "0.04"]}` |  | `whole` → `parts` | `open` |
| use | (the new case) | `number-parts` `{"n": "12.42", "parts": ["10", "2", "0.4", "0.02"]}` |  | `whole` → `parts` after the right answer | `open` |
| fresh | (one other case, only after a wrong answer) | `number-parts` `{"n": "5.08", "parts": ["5", "0.08"]}` |  | `whole` → `parts` after the right answer | `open` |

## ma04 · Which decimal is bigger?

Text MA04 · Lesson 1.4 · P23 (Book: 10.1, 10.011, 2.01 and 2.099) · A9–10 · `ma04-compare/lesson.json` · scenes: `compare-columns`, `number-line`

**Show:** The two numbers stand one above the other with the points in line. He checks the columns from the left: 1 and 1, 0 and 0, then 1 tenth against 0 tenths. Stop: 10.1 wins.

| Step | Picture | Scene and settings | Tap | Start → end | Movement |
|---|---|---|---|---|---|
| guess | (the situation of the question) | `compare-columns` `{"a": "10.1", "b": "10.011"}` |  | `lined` |  |
| show | see Show | `compare-columns` `{"a": "10.1", "b": "10.011"}` | `column` | `lined` → `decided` | `check` |
| go1 | He writes 10.1 with zeros at the end: 10.100. Under it stands 10.011. | `compare-columns` `{"a": "10.1", "b": "10.011"}` |  | `decided` → `padded` | `zeros` |
| go2 | Both numbers on a number line: 10.011 is just after 10, and 10.1 is much farther. | `number-line` `{"from": "10", "to": "10.2", "points": ["10.011", "10.1"]}` |  | `empty` → `placed` | `drop` |
| go3 | 34.5 and 34.500 land on the same point. | `number-line` `{"from": "34", "to": "35", "points": ["34.5", "34.500"]}` |  | `empty` → `placed` | `drop` |
| use | (the new case) | `compare-columns` `{"a": "2.01", "b": "2.099"}` |  | `lined` → `decided` after the right answer | `check` |
| fresh | (one other case, only after a wrong answer) | `compare-columns` `{"a": "45.1", "b": "45.057"}` |  | `lined` → `decided` after the right answer | `check` |

## ma05 · Which side is closer?

Text MA05 · Lesson 1.5 · P25–26 (Book: 50.90, 3.54, 147.72 and 73.255) · A10–11 · exactly in the middle goes up · steps 5 to 7: October revision p2, October test 2 · `ma05-rounding/lesson.json` · scenes: `equation-line`, `number-line`

**Show:** A line from 50 to 51 with the middle marked at 50.5. He drops 50.90 on it. It has passed the middle, so it rolls to 51.

| Step | Picture | Scene and settings | Tap | Start → end | Movement |
|---|---|---|---|---|---|
| guess | (the situation of the question) | `number-line` `{"from": "50", "to": "51", "points": ["50.90"]}` |  | `empty` |  |
| show | see Show | `number-line` `{"from": "50", "to": "51", "points": ["50.90"], "middle": true}` | `ball` | `empty` → `rolled` | `round` |
| go1 | He first chooses where to land: whole number, tenth or hundredth. The line changes with it. | `number-line` `{"from": "50", "to": "51", "points": ["50.90"]}` |  | `empty` → `zoomed` | `zoom` |
| go2 | 1.277 to the nearest hundredth: the line goes from 1.27 to 1.28, the middle is 1.275. The number lies after the middle. | `number-line` `{"from": "1.27", "to": "1.28", "points": ["1.277"], "middle": true}` |  | `empty` → `rolled` | `round` |
| go3 | The shortcut appears after the line: look at the next digit. 0 to 4 stays, 5 to 9 goes up. | `number-line` `{"from": "1.27", "to": "1.28", "points": ["1.277"], "middle": true}` |  | `rolled` → `digit` | `digit` |
| go4 | A number exactly in the middle: 7.5. | `number-line` `{"from": "7", "to": "8", "points": ["7.5"], "middle": true}` |  | `empty` → `rolled` | `round` |
| go5 | 3.97 to the nearest tenth: the line goes from 3.9 to 4.0, and 3.97 rolls to 4.0. | `number-line` `{"from": "3.9", "to": "4.0", "points": ["3.97"], "middle": true}` |  | `empty` → `rolled` | `round` |
| go5a | Another worked carry example applying P25–26 and A10–11: 9.995 falls halfway from 9.99 to 10.00; the number rolls right. | `number-line` `{"from": "9.99", "to": "10.00", "points": ["9.995"], "middle": true}` |  | `empty` → `rolled` | `round` |
| go6 | 2.4638 to the nearest thousandth: the line goes from 2.463 to 2.464. | `number-line` `{"from": "2.463", "to": "2.464", "points": ["2.4638"], "middle": true}` |  | `empty` → `rolled` | `round` |
| go7 | A digit is hidden: 4.6□7 ≈ 4.64. A 3 goes into the box. | `equation-line` `{"line": "4.6□7 ≈ 4.64", "x": "3", "gives": "4.64"}` |  | `open` → `filled` | `put` |
| use | (the new case) | `number-line` `{"from": "3.5", "to": "3.6", "points": ["3.54"], "middle": true}` |  | `empty` → `rolled` after the right answer | `round` |
| fresh | (one other case, only after a wrong answer) | `number-line` `{"from": "147.7", "to": "147.8", "points": ["147.72"], "middle": true}` |  | `empty` → `rolled` after the right answer | `round` |

## ma06 · Can you guess before you count?

Text MA06 · Lessons 1.6 and 1.9 · P28, P42 (Book: the first sum, 29.98 − 11.99, 9.98 + 4.56 and 3.451 + 8.091) · A11–12, A17 · steps 5 and 6: October revision p2 · `ma06-estimate/lesson.json` · scenes: `estimate`, `number-line`

**Show:** Each number slides to its nearest whole: 2 and 4. They join: 6. Then the exact answer, 6.144, lands beside it.

| Step | Picture | Scene and settings | Tap | Start → end | Movement |
|---|---|---|---|---|---|
| guess | (the situation of the question) | `estimate` `{"a": "2.361", "b": "3.783"}` |  | `start` |  |
| show | see Show | `estimate` `{"a": "2.361", "b": "3.783", "near": ["2", "4"], "about": "6", "exact": "6.144"}` | `a` | `start` → `checked` | `check` |
| go1 | The same sum in two ways: rounded to ones, 2 + 4 = 6. Rounded to tenths, 2.4 + 3.8 = 6.2. | `estimate` `{"a": "2.361", "b": "3.783", "near": ["2", "4"], "about": "6", "near2": ["2.4", "3.8"], "about2": "6.2"}` |  | `joined` → `two` | `ways` |
| go1a | Compare the front-end strategy from P28 and A12, confirmed by the assessment model answer, with rounding to whole numbers; show two different estimates. | `estimate` `{"a": "12.234", "b": "6.452", "near": ["10", "6"], "about": "16", "near2": ["12", "6"], "about2": "18"}` |  | `joined` → `two` | `ways` |
| go2 | Two brothers want apples for 100 LE. They have 54.20 and 45.75. Exact: 99.95 LE, not enough. | `estimate` `{"a": "54.20", "b": "45.75", "near": ["54", "46"], "about": "100", "exact": "99.95", "limit": "100"}` |  | `start` → `checked` | `check` |
| go3 | Minus works the same way: 35.9 − 10.8 becomes 36 − 11 = 25. | `estimate` `{"a": "35.9", "b": "10.8", "op": "−", "near": ["36", "11"], "about": "25"}` |  | `start` → `joined` | `round` |
| go4 | A wrong answer comes in: 2.361 + 3.783 = 61.44. The estimate 6 stops it. | `estimate` `{"a": "2.361", "b": "3.783", "near": ["2", "4"], "about": "6", "wrong": "61.44"}` |  | `joined` → `stopped` | `stop` |
| go5 | A line with 0, 0.5 and 1. 0.08, 0.46 and 0.93 each roll to the closest one. | `number-line` `{"from": "0", "to": "1", "points": ["0.08", "0.46", "0.93"], "stops": ["0", "0.5", "1"]}` |  | `empty` → `rolled` | `round` |
| go6 | 67.2 − 31.9 becomes 70 − 30 = 40. The exact answer is 35.3. | `estimate` `{"a": "67.2", "b": "31.9", "op": "−", "near": ["70", "30"], "about": "40", "exact": "35.3"}` |  | `start` → `checked` | `check` |
| use | (the new case) | `estimate` `{"a": "29.98", "b": "11.99", "op": "−", "near": ["30", "12"], "about": "18", "exact": "17.99"}` |  | `start` → `checked` after the right answer | `check` |
| fresh | (one other case, only after a wrong answer) | `estimate` `{"a": "9.98", "b": "4.56", "near": ["10", "5"], "about": "15", "exact": "14.54"}` |  | `start` → `checked` after the right answer | `check` |

## ma08 · What if there is not enough to take away?

Text MA08 · Lessons 1.8 and 1.10 · P37–47 (Book: 0.2 − 0.05 and 4.14 − 3.09) · A15, A18 · `ma08-take-away/lesson.json` · scenes: `columns`, `columns-minus`, `tenth-bars`

**Show:** One tenth-bar. He taps it and it breaks into 10 hundredths. He takes 9 away. One is left.

| Step | Picture | Scene and settings | Tap | Start → end | Movement |
|---|---|---|---|---|---|
| guess | (the situation of the question) | `tenth-bars` `{"big": 1}` |  | `bars` |  |
| show1 | see Show | `tenth-bars` `{"big": 1, "cut": 1}` | `bar` | `bars` → `broken` | `break` |
| show2 | see Show | `tenth-bars` `{"big": 1, "cut": 1, "take": 9}` |  | `broken` → `left` | `take` |
| go1 | 0.2 − 0.05: two tenth-bars. He breaks one: 1 tenth and 10 hundredths. He takes 5 away. | `tenth-bars` `{"big": 2, "cut": 1, "take": 5}` |  | `bars` → `left` | `run` |
| go2 | The same on paper: 0.20 − 0.05. | `columns-minus` `{"a": "0.2", "b": "0.05"}` |  | `lined` → `filled` | `fill` |
| go3 | One step smaller: 5 hundredths − 24 thousandths. The 5 hundredths turn into 50 thousandths. 50 − 24 = 26. | `tenth-bars` `{"big": 5, "cut": 5, "take": 24, "unit": "hundredth"}` |  | `bars` → `left` | `run` |
| go4 | He checks it with plus: 0.026 + 0.024 = 0.05. | `columns` `{"a": "0.026", "b": "0.024"}` |  | `lined` → `added` | `add` |
| use | (the new case) | `columns-minus` `{"a": "0.3", "b": "0.07"}` |  | `lined` → `done` after the right answer | `subtract` |
| fresh | (one other case, only after a wrong answer) | `columns-minus` `{"a": "1.4", "b": "0.56"}` |  | `lined` → `done` after the right answer | `subtract` |

## ma09 · What does the story want?

Text MA09 · Lesson 1.11 · P48–49 (Book: the bridges and the fish) · A19 · `ma09-story-bars/lesson.json` · scenes: `bars`

**Show:** Two bars. The first is 67.3 long. He cuts 11.7 off the second. What is left is the width of the second bridge.

| Step | Picture | Scene and settings | Tap | Start → end | Movement |
|---|---|---|---|---|---|
| guess | (the situation of the question) | `bars` `{"kind": "compare", "parts": ["67.3", "11.7"], "look": "bridge"}` |  | `story` |  |
| show | see Show | `bars` `{"kind": "compare", "parts": ["67.3", "11.7"], "result": "55.6", "look": "bridge"}` | `piece` | `story` → `solved` | `run` |
| go1 | Three small stories with bars. Together: two bars join. How much more: one bar lies on the other, and the gap lights up. What is left: a piece goes away. | `bars` `{"stories": ["join", "compare", "left"]}` |  | `story` → `kinds` | `kinds` |
| go2 | The word “more” in two stories. “He got 3 more” joins. “How many more” compares. | `bars` `{"stories": ["join", "compare"]}` |  | `story` → `kinds` | `kinds` |
| go3 | A story with two steps: a bridge is 16.7 km long, Salem rode 3.25 km, then his tire went flat. | `bars` `{"kind": "left", "whole": "16.7", "parts": ["3.25"], "result": "13.45", "look": "bridge"}` |  | `story` → `solved` | `run` |
| go4 | Our own recipe practice: a whole bar of 2.50 liters, remove 1.38 liters; the remaining amount is 1.12 liters. | `bars` `{"kind": "left", "whole": "2.50", "parts": ["1.38"], "result": "1.12", "look": "plain", "line": "2.50 − 1.38 = 1.12 L"}` |  | `story` → `solved` | `run` |
| use | (the new case) | `bars` `{"kind": "join", "parts": ["53.25", "46.8"], "result": "100.05", "look": "fish"}` |  | `story` → `solved` after the right answer | `run` |
| fresh | (one other case, only after a wrong answer) | `bars` `{"kind": "compare", "parts": ["201.168", "30.2"], "result": "170.968", "look": "fish"}` |  | `story` → `solved` after the right answer | `run` |

## ma10 · What does “=” really mean?

Text MA10 · Lesson 2.1 · P52–54 (Book: the balance, 3.5 + 2.456 = 2.5 + 3.456, 25.6 − 9 and 14 × 7 = x) · A21 · `ma10-equal-sign/lesson.json` · scenes: `balance`, `bars`, `sort-cards`

**Show:** A balance. On the left 180 and a closed box called x, on the right 275. He drops numbers into the box until it is level: 95. When he takes the right side away, there is no balance left, only an expression.

| Step | Picture | Scene and settings | Tap | Start → end | Movement |
|---|---|---|---|---|---|
| guess | (the situation of the question) | `balance` `{"left": ["180", "x"]}` |  | `alone` |  |
| show1 | see Show | `balance` `{"left": ["180", "x"], "right": ["275"], "x": "95"}` | `box` | `tilted` → `level` | `fill` |
| show2 | see Show | `balance` `{"left": ["180", "x"], "right": ["275"], "x": "95"}` |  | `level` → `alone` | `remove` |
| go1 | Phrases drop into three boxes: expression, equation, neither. 125 − 27.3 is an expression. 56 − x = 47.5 is an equation. “Amir had 3.5 kg of apples” is neither. | `sort-cards` `{"cards": ["125 − 27.3", "56 − x = 47.5", "Amir had 3.5 kg of apples"], "boxes": ["expression", "equation", "neither"], "into": [0, 1, 2]}` |  | `pile` → `sorted` | `sort` |
| go2 | What is x in 180 + x = 275? Two sea gulfs lie side by side, 180 km and 275 km. The gap is x. | `bars` `{"kind": "compare", "parts": ["275", "180"], "hidden": "x", "look": "gulf"}` |  | `story` → `solved` | `run` |
| go3 | 4.5 + 6.25 = x and 4.5 + 6.25 = M. | `balance` `{"left": ["4.5", "6.25"], "right": ["x"], "names": ["x", "M"]}` |  | `level` → `renamed` | `rename` |
| use | (the new case) | `balance` `{"left": ["3.5", "2.456"], "right": ["2.5", "3.456"]}` |  | `covered` → `level` after the right answer | `weigh` |
| fresh | (one other case, only after a wrong answer) | `sort-cards` `{"cards": ["25.6 − 9", "14 × 7 = x"], "boxes": ["expression", "equation"], "into": [0, 1]}` |  | `pile` → `sorted` after the right answer | `sort` |

## ma11 · What is hiding in the box?

Text MA11 · Lesson 2.2 · P55 (Book: all equations) · A22 · `ma11-undo/lesson.json` · scenes: `bars`, `equation-line`

**Show:** A bar of 10.24. One part is 8.23, the other part is hidden. He takes 8.23 away, and p is left alone: 2.01.

| Step | Picture | Scene and settings | Tap | Start → end | Movement |
|---|---|---|---|---|---|
| guess | (the situation of the question) | `bars` `{"kind": "left", "whole": "10.24", "parts": ["8.23"], "hidden": "p"}` |  | `story` |  |
| show | see Show | `bars` `{"kind": "left", "whole": "10.24", "parts": ["8.23"], "hidden": "p", "result": "2.01"}` | `piece` | `story` → `solved` | `run` |
| go1 | A minus story as a bar: T loses 2.45, and 0.26 is left. He pushes both pieces back together. | `bars` `{"kind": "join", "parts": ["2.45", "0.26"], "hidden": "T", "result": "2.71"}` |  | `story` → `solved` | `run` |
| go2 | He puts the answer into the first line: 2.71 − 2.45 = 0.26. It turns green. | `equation-line` `{"line": "□ − 2.45 = 0.26", "x": "2.71", "gives": "0.26"}` |  | `open` → `filled` | `put` |
| go2a | New worked case applying the variable-in-equation strategy (P54–56; A22): distinguish the missing amount removed from the starting whole, then substitute and compare. | `equation-line` `{"line": "10 − □ = 3.5", "x": "6.5", "gives": "3.5"}` |  | `open` → `filled` | `put` |
| go3 | A longer one: 5.52 + 2.01 + m = 9.21. He joins the two known pieces first: 7.53. Then m = 1.68. | `bars` `{"kind": "left", "whole": "9.21", "parts": ["5.52", "2.01"], "group": "7.53", "hidden": "m", "result": "1.68"}` |  | `story` → `solved` | `run` |
| use | (the new case) | `bars` `{"kind": "join", "parts": ["6.82", "1.23"], "hidden": "h", "result": "8.05"}` |  | `story` → `solved` after the right answer | `run` |
| fresh | (one other case, only after a wrong answer) | `bars` `{"kind": "left", "whole": "5.24", "parts": ["2.45"], "hidden": "n", "result": "2.79"}` |  | `story` → `solved` after the right answer | `run` |

## ma12 · How do you turn a story into maths?

Text MA12 · Lesson 2.3 · P57 (Book: the garden and the rain) · A23 · `ma12-story-to-maths/lesson.json` · scenes: `bars`, `checklist`

**Show:** A 10-meter line on the ground. He lays down 3.5 meters of wood. The gap that is left gets the name x. The equation writes itself: 3.5 + x = 10.

| Step | Picture | Scene and settings | Tap | Start → end | Movement |
|---|---|---|---|---|---|
| guess | (the situation of the question) | `bars` `{"kind": "left", "whole": "10", "parts": ["3.5"], "look": "wood"}` |  | `story` |  |
| show | see Show | `bars` `{"kind": "left", "whole": "10", "parts": ["3.5"], "hidden": "x", "line": "3.5 + x = 10", "look": "wood"}` | `piece` | `story` → `solved` | `run` |
| go1 | The four steps of a builder: What do I know? What don't I know? What happens? Write it. | `checklist` `{"lines": ["What do I know?", "What don't I know?", "What happens?", "Write it."]}` |  | `empty` → `ticked` | `tick` |
| go2 | The rain story as two bars, 12.5 and 9.17. The gap is x. | `bars` `{"kind": "compare", "parts": ["12.5", "9.17"], "hidden": "x", "result": "3.33", "look": "rain"}` |  | `story` → `solved` | `run` |
| go3 | Other way round: he sees 2.8 + 1.5 = C and tells a story for it. | `bars` `{"kind": "join", "parts": ["2.8", "1.5"], "hidden": "C", "line": "2.8 + 1.5 = C", "look": "walk"}` |  | `story` → `solved` | `run` |
| use | (the new case) | `bars` `{"kind": "left", "whole": "45.5", "parts": ["30.25"], "hidden": "x", "line": "30.25 + x = 45.5", "result": "15.25"}` |  | `story` → `solved` after the right answer | `run` |
| fresh | (one other case, only after a wrong answer) | `bars` `{"kind": "left", "whole": "15.1", "parts": ["12.4"], "hidden": "x", "line": "12.4 + x = 15.1", "result": "2.7", "look": "plant"}` |  | `story` → `solved` after the right answer | `run` |

## ma13 · What is a number built from?

Text MA13 · Lesson 2.4 · P59–60 (Book: 24 and 18) · A25 · step 3: November revision, question 7 · `ma13-prime-blocks/lesson.json` · scenes: `factor-tree`, `sort-cards`, `tile-rectangles`

**Show:** 24 splits into 4 and 6. Each splits again, until nothing can split: 2, 2, 2, 3. He starts again with 3 and 8, and gets the same blocks.

| Step | Picture | Scene and settings | Tap | Start → end | Movement |
|---|---|---|---|---|---|
| guess | (the situation of the question) | `factor-tree` `{"trees": [{"n": 24, "first": [4, 6]}]}` |  | `root` |  |
| show | see Show | `factor-tree` `{"trees": [{"n": 24, "first": [4, 6]}, {"n": 24, "first": [3, 8]}]}` | `root` | `root` → `second` | `again` |
| go1 | Tiles in rectangles. 24 tiles: 1 by 24, 2 by 12, 3 by 8, 4 by 6. 7 tiles: only 1 by 7. | `tile-rectangles` `{"counts": [24, 7]}` |  | `heap` → `arranged` | `arrange` |
| go2 | The 1 comes to the door of the primes and is sent away. | `sort-cards` `{"cards": ["1"], "boxes": ["prime", "not prime"], "into": [1]}` |  | `pile` → `sorted` | `sort` |
| go3 | The cards 1, 2 and 3 go to their doors: not prime, prime and even, prime and odd. | `sort-cards` `{"cards": ["1", "2", "3"], "boxes": ["not prime", "prime and even", "prime and odd"], "into": [0, 1, 2]}` |  | `pile` → `sorted` | `sort` |
| go4 | He multiplies the blocks again: 2 × 2 × 2 × 3 = 24. | `factor-tree` `{"trees": [{"n": 24, "first": [4, 6]}]}` |  | `split` → `joined` | `multiply` |
| go5 | He splits 20 and 75 the same way: 2 × 2 × 5 and 3 × 5 × 5. | `factor-tree` `{"trees": [{"n": 20, "first": [2, 10]}, {"n": 75, "first": [3, 25]}]}` |  | `root` → `split` | `split` |
| use | (the new case) | `factor-tree` `{"trees": [{"n": 18, "first": [2, 9]}]}` |  | `root` → `split` after the right answer | `split` |
| fresh | (one other case, only after a wrong answer) | `factor-tree` `{"trees": [{"n": 42, "first": [6, 7]}]}` |  | `root` → `split` after the right answer | `split` |

## ma14 · What is the biggest group that fits both?

Text MA14 · Lesson 2.5 · P62–63 (Book: 42 and 28) · A26 · step 4: P67, November revision p3 · `ma14-gcf/lesson.json` · scenes: `equal-piles`, `factor-tree`, `number-lists`

**Show:** He tries piles of 2: it works. Piles of 4: it works. Piles of 5: the red fits, the white does not. Then the trees: 20 = 2 × 2 × 5 and 28 = 2 × 2 × 7. The blocks they share light up: 2 × 2.

| Step | Picture | Scene and settings | Tap | Start → end | Movement |
|---|---|---|---|---|---|
| guess | (the situation of the question) | `equal-piles` `{"a": 20, "b": 28, "look": "shirts"}` |  | `heap` |  |
| show1 | see Show | `factor-tree` `{"trees": [{"n": 20, "first": [2, 10]}, {"n": 28, "first": [2, 14]}]}` |  | `root` → `shared` | `share` |
| show2 | see Show | `equal-piles` `{"a": 20, "b": 28, "look": "shirts", "sizes": [2, 4, 5], "keep": 4}` | `piles` | `heap` → `piled` | `pile` |
| go1 | First by listing. Factors of 20: 1, 2, 4, 5, 10, 20. Factors of 28: 1, 2, 4, 7, 14, 28. The same ones light up: 1, 2, 4. | `number-lists` `{"a": ["1", "2", "4", "5", "10", "20"], "b": ["1", "2", "4", "7", "14", "28"], "names": ["20", "28"]}` |  | `empty` → `lit` | `list` |
| go2 | Then with trees: 42 = 2 × 3 × 7 and 28 = 2 × 2 × 7. One 2 and one 7 pair up. The other blocks stay alone. | `factor-tree` `{"trees": [{"n": 42, "first": [6, 7]}, {"n": 28, "first": [4, 7]}]}` |  | `root` → `shared` | `share` |
| go3 | A story: two groups pay 16 LE and 12 LE, and every ticket costs the same. | `equal-piles` `{"a": 16, "b": 12, "look": "money", "sizes": [4], "keep": 4}` |  | `heap` → `piled` | `pile` |
| go4 | Factors of 8: 1, 2, 4, 8. Factors of 9: 1, 3, 9. Only the 1 lights up. | `number-lists` `{"a": ["1", "2", "4", "8"], "b": ["1", "3", "9"], "names": ["8", "9"]}` |  | `empty` → `lit` | `list` |
| use | (the new case) | `factor-tree` `{"trees": [{"n": 18, "first": [2, 9]}, {"n": 24, "first": [4, 6]}]}` |  | `root` → `shared` after the right answer | `share` |
| fresh | (one other case, only after a wrong answer) | `factor-tree` `{"trees": [{"n": 15, "first": [3, 5]}, {"n": 25, "first": [5, 5]}]}` |  | `root` → `shared` after the right answer | `share` |

## ma15 · When do they meet again?

Text MA15 · Lessons 2.6 and 2.7 · P64–69 · A27 · `ma15-lcm/lesson.json` · scenes: `jump-line`, `number-lists`

**Show:** Two jumpers on one number line. One jumps by 6: 6, 12, 18. One jumps by 9: 9, 18. They land on 18 together.

| Step | Picture | Scene and settings | Tap | Start → end | Movement |
|---|---|---|---|---|---|
| guess | (the situation of the question) | `jump-line` `{"jumps": ["6", "9"], "look": "lights"}` |  | `start` |  |
| show | see Show | `jump-line` `{"jumps": ["6", "9"], "stop": "18"}` | `jumper` | `start` → `landed` | `jump` |
| go1 | What multiples are: jumps of 3 on a line that never ends. | `jump-line` `{"jumps": ["3"], "stop": "forever"}` |  | `start` → `landed` | `jump` |
| go2 | Two bus lines. One comes every 3 hours from 3 o'clock: 3, 6, 9, 12. One every 2 hours from 6: 6, 8, 10, 12. | `number-lists` `{"a": ["3", "6", "9", "12"], "b": ["6", "8", "10", "12"], "look": "bus"}` |  | `empty` → `lit` | `list` |
| go3 | Hend needs 6 minutes for a lap, Jana 8. | `jump-line` `{"jumps": ["6", "8"], "stop": "24", "look": "laps"}` |  | `start` → `landed` | `jump` |
| go4 | 10 and 5. | `jump-line` `{"jumps": ["10", "5"], "stop": "10"}` |  | `start` → `landed` | `jump` |
| use | (the new case) | `jump-line` `{"jumps": ["3", "8"], "stop": "24"}` |  | `start` → `landed` after the right answer | `jump` |
| fresh | (one other case, only after a wrong answer) | `jump-line` `{"jumps": ["4", "10"], "stop": "20"}` |  | `start` → `landed` after the right answer | `jump` |

## ma16 · Do I need the GCF or the LCM?

Text MA16 · Lesson 2.8 · P70 (Book: 12 and 8, 7 and 4 days) · A31 · `ma16-gcf-or-lcm/lesson.json` · scenes: `equal-piles`, `factors-multiples`, `jump-line`

**Show:** The same two numbers, 12 and 8, in two scenes. Scene one splits them into equal teams: 4. Scene two jumps along a line until they meet: 24.

| Step | Picture | Scene and settings | Tap | Start → end | Movement |
|---|---|---|---|---|---|
| guess | (the situation of the question) | `jump-line` `{"jumps": ["7", "4"], "look": "days"}` |  | `start` |  |
| show1 | see Show | `equal-piles` `{"a": 12, "b": 8, "look": "teams", "mode": "groups", "sizes": [4], "keep": 4}` | `piles` | `heap` → `piled` | `pile` |
| show2 | see Show | `jump-line` `{"jumps": ["12", "8"], "stop": "24"}` | `jumper` | `start` → `landed` | `jump` |
| go1 | Factors and multiples of 12 on one line: factors on the left up to 12, multiples on the right from 12. | `factors-multiples` `{"n": 12}` |  | `empty` → `shown` | `show` |
| go2 | Teams: 12 players and 8 balls, shared equally. Four groups, each with 3 players and 2 balls. | `equal-piles` `{"a": 12, "b": 8, "look": "teams", "mode": "groups", "sizes": [4], "keep": 4}` |  | `heap` → `piled` | `pile` |
| go3 | Lights: one every 12 seconds, one every 8. They flash together at 24. | `jump-line` `{"jumps": ["12", "8"], "stop": "24", "look": "lights"}` |  | `start` → `landed` | `jump` |
| go4 | He checks the size of the answer. | `factors-multiples` `{"n": 12, "other": 8, "gcf": 4, "lcm": 24}` |  | `shown` → `sized` | `size` |
| go5 | Back to the hiking and the weights: jumps of 7 and jumps of 4 meet at 28. | `jump-line` `{"jumps": ["7", "4"], "stop": "28", "look": "days"}` |  | `start` → `landed` | `jump` |
| use | (the new case) | `jump-line` `{"jumps": ["6", "10"], "stop": "30", "look": "days"}` |  | `start` → `landed` after the right answer | `jump` |
| fresh | (one other case, only after a wrong answer) | `equal-piles` `{"a": 12, "b": 18, "look": "fruit", "mode": "groups", "sizes": [6], "keep": 6}` |  | `heap` → `piled` after the right answer | `pile` |

## ma17 · How do you multiply in pieces?

Text MA17 · Lessons 3.1 and 3.2 · P73–79 (Book: 206 × 45) · A32 · steps 4 and 5: November revision p3, A50 and A68 · `ma17-multiply-pieces/lesson.json` · scenes: `area-cut`

**Show:** The rectangle is cut at 200 and 6, and at 40 and 5. He fills the four parts: 8,000, 240, 1,000 and 30. They join: 9,270.

| Step | Picture | Scene and settings | Tap | Start → end | Movement |
|---|---|---|---|---|---|
| guess | (the situation of the question) | `area-cut` `{"w": "206", "h": "45", "cutW": ["200", "6"], "cutH": ["40", "5"]}` |  | `whole` |  |
| show1 | see Show | `area-cut` `{"w": "206", "h": "45", "cutW": ["200", "6"], "cutH": ["40", "5"]}` | `floor` | `whole` → `cut` | `cut` |
| show2 | see Show | `area-cut` `{"w": "206", "h": "45", "cutW": ["200", "6"], "cutH": ["40", "5"], "total": "9,270"}` |  | `cut` → `joined` | `fill` |
| go1 | He starts small: 8 × 9 as dots, cut into 8 × 5 and 8 × 4. 40 + 32 = 72. | `area-cut` `{"w": "9", "h": "8", "cutW": ["5", "4"], "cutH": ["8"], "look": "dots", "total": "72"}` |  | `whole` → `joined` | `run` |
| go2 | 234 × 27: the sides are cut into 200, 30, 4 and 20, 7. Six parts fill up: 4,000, 600, 80, 1,400, 210, 28. Together 6,318. | `area-cut` `{"w": "234", "h": "27", "cutW": ["200", "30", "4"], "cutH": ["20", "7"], "total": "6,318"}` |  | `whole` → `joined` | `run` |
| go3 | Badir's mistake: his rectangle is 260 long, much longer than 206. | `area-cut` `{"w": "206", "h": "45", "cutW": ["200", "6"], "cutH": ["40", "5"], "wrongW": "260"}` |  | `whole` → `overlay` | `overlay` |
| go4 | Two rectangles, 3 by 52 and 4 by 52, slide together into one of 7 by 52. | `area-cut` `{"w": "52", "h": "7", "cutW": ["52"], "cutH": ["3", "4"], "total": "364"}` |  | `apart` → `merged` | `merge` |
| go5 | Four pieces, 60 × 20, 60 × 4, 3 × 20 and 3 × 4, slide together into 63 by 24. | `area-cut` `{"w": "63", "h": "24", "cutW": ["60", "3"], "cutH": ["20", "4"], "total": "1,512"}` |  | `apart` → `merged` | `merge` |
| go6 | Extra worked practice: 18 × 7 + 18 × 3. Two rectangles share the side 18; combine the other sides into ten. | `area-cut` `{"w": "18", "h": "10", "cutW": ["18"], "cutH": ["7", "3"], "total": "180"}` |  | `apart` → `merged` | `merge` |
| use | (the new case) | `area-cut` `{"w": "104", "h": "23", "cutW": ["100", "4"], "cutH": ["20", "3"], "total": "2,392"}` |  | `whole` → `joined` after the right answer | `run` |
| fresh | (one other case, only after a wrong answer) | `area-cut` `{"w": "36", "h": "12", "cutW": ["30", "6"], "cutH": ["10", "2"], "total": "432"}` |  | `whole` → `joined` after the right answer | `run` |

## ma18 · Why does the second row end in zero?

Text MA18 · Lessons 3.3 and 3.4 · P80–85 (Book: 45 × 37 and 357 × 36) · A33, A35 · step 4: November revision p1 · `ma18-second-row/lesson.json` · scenes: `area-cut`, `estimate`, `written-times`

**Show:** Two rows appear. Row one: 45 × 7 = 315. The 3 opens and shows 30. Row two: 45 × 30 = 1,350. They add up to 1,665.

| Step | Picture | Scene and settings | Tap | Start → end | Movement |
|---|---|---|---|---|---|
| guess | (the situation of the question) | `written-times` `{"a": "45", "b": "37"}` |  | `start` |  |
| show1 | see Show | `written-times` `{"a": "45", "b": "37"}` | `digit` | `start` → `opened` | `second` |
| show2 | see Show | `written-times` `{"a": "45", "b": "37"}` |  | `opened` → `done` | `add` |
| go1 | The four boxes of 45 × 37 slide together into two rows: 280 + 35 = 315, and 1,200 + 150 = 1,350. | `area-cut` `{"w": "45", "h": "37", "cutW": ["40", "5"], "cutH": ["30", "7"], "total": "1,665"}` |  | `whole` → `rows` | `rows` |
| go2 | Before he starts: 45 × 37 is about 50 × 40 = 2,000. | `estimate` `{"a": "45", "b": "37", "op": "×", "near": ["50", "40"], "about": "2,000", "exact": "1,665"}` |  | `start` → `checked` | `check` |
| go3 | Ashraf in the book writes 10,521 in the second row of 357 × 36. He does it again: 357 × 3 = 1,071, then one zero: 10,710. | `written-times` `{"a": "357", "b": "36", "wrong": "10,521"}` |  | `start` → `fixed` | `fix` |
| go4 | 46 × 38 in four boxes: 1,200, 320, 180 and 48. The 48 lights up. | `area-cut` `{"w": "46", "h": "38", "cutW": ["40", "6"], "cutH": ["30", "8"], "total": "1,748", "lit": ["6", "8"]}` |  | `whole` → `joined` | `run` |
| use | (the new case) | `written-times` `{"a": "52", "b": "34"}` |  | `start` → `done` after the right answer | `run` |
| fresh | (one other case, only after a wrong answer) | `written-times` `{"a": "68", "b": "25"}` |  | `start` → `done` after the right answer | `run` |

## ma19 · Which step comes first?

Text MA19 · Lesson 3.5 · P86 (Book: the kebabs, the nuts and the sandstorm) · A35 · `ma19-step-order/lesson.json` · scenes: `checklist`, `estimate`, `story-groups`

**Show:** Two piles of kebabs join: 1,155. Then each one gets its 83 grams, and the meat adds up: 95,865 grams.

| Step | Picture | Scene and settings | Tap | Start → end | Movement |
|---|---|---|---|---|---|
| guess | (the situation of the question) | `story-groups` `{"groups": ["402", "753"], "each": "83", "look": "kebab"}` |  | `piles` |  |
| show1 | see Show | `story-groups` `{"groups": ["402", "753"], "each": "83", "look": "kebab", "total": "1,155"}` | `piles` | `piles` → `joined` | `join` |
| show2 | see Show | `story-groups` `{"groups": ["402", "753"], "each": "83", "look": "kebab", "total": "1,155", "result": "95,865"}` |  | `joined` → `timed` | `times` |
| go1 | He reads the story in three passes: What is asked? What do I know? What comes first? | `checklist` `{"lines": ["What is asked?", "What do I know?", "What comes first?"]}` |  | `empty` → `ticked` | `tick` |
| go2 | The other way to the same answer: 402 × 83 = 33,366 and 753 × 83 = 62,499. Together 95,865. | `story-groups` `{"groups": ["402", "753"], "each": "83", "look": "kebab", "parts": ["33,366", "62,499"], "result": "95,865"}` |  | `piles` → `split` | `other` |
| go3 | He checks: about 1,200 × 80 = 96,000. | `estimate` `{"a": "1,155", "b": "83", "op": "×", "near": ["1,200", "80"], "about": "96,000", "exact": "95,865"}` |  | `start` → `checked` | `check` |
| use | (the new case) | `story-groups` `{"groups": ["170", "170", "170"], "each": "18", "look": "nuts", "total": "510", "result": "9,180"}` |  | `piles` → `timed` after the right answer | `run` |
| fresh | (one other case, only after a wrong answer) | `story-groups` `{"groups": ["45", "45", "45"], "each": "12", "look": "pencils", "total": "135", "result": "1,620"}` |  | `piles` → `timed` after the right answer | `run` |

## ma20 · How do you divide in pieces?

Text MA20 · Lesson 4.1 · P89 (Book: 2,207 ÷ 7, 1,625 ÷ 13, 1,050 ÷ 7 and 3,622 ÷ 31) · A36 · steps 5 and 6: November revision p3 · `ma20-divide-pieces/lesson.json` · scenes: `area-divide`

**Show:** A long bar of 2,207. He cuts off 2,100, which is 300 sevens. Then 70, which is 10 sevens. Then 35, which is 5 sevens. 2 are left over.

| Step | Picture | Scene and settings | Tap | Start → end | Movement |
|---|---|---|---|---|---|
| guess | (the situation of the question) | `area-divide` `{"n": "2,207", "by": "7"}` |  | `whole` |  |
| show | see Show | `area-divide` `{"n": "2,207", "by": "7", "pieces": ["2,100", "70", "35"], "tops": ["300", "10", "5"], "left": "2"}` | `piece` | `whole` → `taken` | `take` |
| go1 | What we look for: a rectangle with area 2,207 and one side 7. | `area-divide` `{"n": "2,207", "by": "7"}` |  | `whole` → `named` | `name` |
| go2 | 1,625 ÷ 13: he takes 1,300, then 260, then 65. On top stand 100, 20 and 5. | `area-divide` `{"n": "1,625", "by": "13", "pieces": ["1,300", "260", "65"], "tops": ["100", "20", "5"], "left": "0"}` |  | `whole` → `taken` | `take` |
| go3 | He checks: 7 × 315 = 2,205, and 2 more is 2,207. | `area-divide` `{"n": "2,207", "by": "7", "pieces": ["2,100", "70", "35"], "tops": ["300", "10", "5"], "left": "2"}` |  | `taken` → `checked` | `check` |
| go4 | Another child takes smaller pieces: 700, 700, 700, 70, 35. The answer is the same. | `area-divide` `{"n": "2,207", "by": "7", "pieces": ["700", "700", "700", "70", "35"], "tops": ["100", "100", "100", "10", "5"], "left": "2"}` |  | `whole` → `taken` | `take` |
| go5 | 2,207 ÷ 7 again. Four name tags land on 2,207, 7, 315 and 2. | `area-divide` `{"n": "2,207", "by": "7", "pieces": ["2,100", "70", "35"], "tops": ["300", "10", "5"], "left": "2"}` |  | `taken` → `labelled` | `label` |
| go6 | With the name tags on, the pieces go back together. | `area-divide` `{"n": "2,207", "by": "7", "pieces": ["2,100", "70", "35"], "tops": ["300", "10", "5"], "left": "2", "words": true}` |  | `taken` → `checked` | `check` |
| use | (the new case) | `area-divide` `{"n": "1,050", "by": "7", "pieces": ["700", "350"], "tops": ["100", "50"], "left": "0"}` |  | `whole` → `taken` after the right answer | `take` |
| fresh | (one other case, only after a wrong answer) | `area-divide` `{"n": "936", "by": "9", "pieces": ["900", "36"], "tops": ["100", "4"], "left": "0"}` |  | `whole` → `taken` after the right answer | `take` |

## ma21 · Is my answer possible?

Text MA21 · Lesson 4.2 · P91 (Book: 5,814 ÷ 47 and 5,600 ÷ 70) · A37 · `ma21-friendly-numbers/lesson.json` · scenes: `equation-line`, `estimate`

**Show:** 5,814 slides to 6,000, and 47 slides to 50. 6,000 ÷ 50 = 120. The exact answer lands close to it: 123, remainder 33.

| Step | Picture | Scene and settings | Tap | Start → end | Movement |
|---|---|---|---|---|---|
| guess | (the situation of the question) | `estimate` `{"a": "5,814", "b": "47", "op": "÷"}` |  | `start` |  |
| show | see Show | `estimate` `{"a": "5,814", "b": "47", "op": "÷", "near": ["6,000", "50"], "about": "120", "exact": "123 r 33"}` | `a` | `start` → `checked` | `check` |
| go1 | Finding friends: 5,600 ÷ 70. He covers a zero on both: 560 ÷ 7 = 80. | `estimate` `{"a": "5,600", "b": "70", "op": "÷", "near": ["560", "7"], "about": "80"}` |  | `start` → `zeros` | `zeros` |
| go2 | He tries two estimates for 5,814 ÷ 47: 6,000 ÷ 50 = 120 and 5,000 ÷ 50 = 100. | `estimate` `{"a": "5,814", "b": "47", "op": "÷", "near": ["6,000", "50"], "about": "120", "near2": ["5,000", "50"], "about2": "100"}` |  | `joined` → `two` | `ways` |
| go3 | A result comes in: 12. The estimate says 120. | `estimate` `{"a": "5,814", "b": "47", "op": "÷", "near": ["6,000", "50"], "about": "120", "wrong": "12"}` |  | `joined` → `stopped` | `stop` |
| go4 | The check: 47 × 123 = 5,781, and 33 more is 5,814. | `equation-line` `{"line": "47 × □ + 33 = 5,814", "x": "123", "gives": "5,814"}` |  | `open` → `filled` | `put` |
| use | (the new case) | `estimate` `{"a": "8,150", "b": "88", "op": "÷", "near": ["8,100", "90"], "about": "90"}` |  | `start` → `joined` after the right answer | `round` |
| fresh | (one other case, only after a wrong answer) | `estimate` `{"a": "2,390", "b": "79", "op": "÷", "near": ["2,400", "80"], "about": "30"}` |  | `start` → `joined` after the right answer | `round` |

## ma22 · Did I forget a zero?

Text MA22 · Lessons 4.3 and 4.4 · P93–96 (Book: Ayman, and 200 and 17 from the division game) · A39–40 · step 5: November revision p7, A50, A51 and A68 · `ma22-missing-zero/lesson.json` · scenes: `equation-line`, `long-division`

**Show:** He multiplies back: 43 × 26 = 1,118. That is far too small. He divides again slowly: 2, then 25 is too small for 43, so a 0 goes in, then 6. The answer is 206.

| Step | Picture | Scene and settings | Tap | Start → end | Movement |
|---|---|---|---|---|---|
| guess | (the situation of the question) | `long-division` `{"n": "8,858", "by": "43"}` |  | `start` |  |
| show1 | see Show | `long-division` `{"n": "8,858", "by": "43", "claim": "26"}` | `n` | `start` → `done` | `run` |
| show2 | see Show | `long-division` `{"n": "8,858", "by": "43", "claim": "26"}` |  | `done` → `checked` | `check` |
| go1 | The normal way first, with 1,376 ÷ 43. 137 ÷ 43: 3 fit, that is 129, 8 are left. The 6 comes down: 86. 2 fit. | `long-division` `{"n": "1,376", "by": "43"}` |  | `start` → `done` | `run` |
| go2 | Under each step the rectangle shows the same thing: 30 × 43 and 2 × 43. | `long-division` `{"n": "1,376", "by": "43"}` |  | `done` → `drawn` | `rectangle` |
| go3 | Ayman's problem again, 8,858 ÷ 43. 88 ÷ 43: 2 fit, and 88 − 86 = 2. The 5 comes down: 25. That is less than 43, so a 0 goes on top. The 8 comes down: 258. 6 fit. | `long-division` `{"n": "8,858", "by": "43"}` |  | `start` → `done` | `run` |
| go4 | The rule for what is left: it must be smaller than the divisor. | `long-division` `{"n": "8,858", "by": "43"}` |  | `done` → `rest` | `rest` |
| go5 | □ ÷ 6 = 14. The number 84 goes into the box. | `equation-line` `{"line": "□ ÷ 6 = 14", "x": "84", "gives": "14"}` |  | `open` → `filled` | `put` |
| use | (the new case) | `equation-line` `{"line": "17 × □ + 13 = 200", "x": "11", "gives": "200"}` |  | `open` → `filled` after the right answer | `put` |
| fresh | (one other case, only after a wrong answer) | `equation-line` `{"line": "24 × □ = 2,448", "x": "12", "gives": "288"}` |  | `open` → `filled` after the right answer | `put` |

## ma23 · What do I do with what is left?

Text MA23 · Lesson 4.5 · P97 (Book: the baklava and the factory) · A41 · step 4: November revision p2 · `ma23-remainder/lesson.json` · scenes: `bars`, `checklist`, `trays`

**Show:** 11 trays fill up. 8 pieces are still on the table. He must bring one more tray: 12.

| Step | Picture | Scene and settings | Tap | Start → end | Movement |
|---|---|---|---|---|---|
| guess | (the situation of the question) | `trays` `{"n": 140, "per": 12, "look": "baklava"}` |  | `table` |  |
| show1 | see Show | `trays` `{"n": 140, "per": 12, "look": "baklava"}` |  | `table` → `filled` | `fill` |
| show2 | see Show | `trays` `{"n": 140, "per": 12, "look": "baklava"}` | `tray` | `filled` → `done` | `more` |
| go1 | Three stories with the same sum, 140 ÷ 12. Trays for all: 12. Full trays only: 11. Pieces on the last tray: 8. | `trays` `{"n": 140, "per": 12, "look": "baklava"}` |  | `filled` → `three` | `three` |
| go2 | A story with several steps: a factory used 11,650 m of cotton, 4,950 m less silk, and 3,500 m less wool than silk. Total: 21,550 m. | `bars` `{"kind": "steps", "parts": ["11,650", "6,700", "3,200"], "result": "21,550", "look": "cloth"}` |  | `story` → `steps` | `steps` |
| go3 | He draws a bar for each step and checks off what he has found. | `checklist` `{"lines": ["Cotton: 11,650 m", "Silk: 6,700 m", "Wool: 3,200 m", "Total: 21,550 m"]}` |  | `empty` → `ticked` | `tick` |
| go4 | An empty table and 5 children. | `trays` `{"n": 0, "per": 5, "mode": "share", "look": "sweets"}` |  | `table` → `filled` | `fill` |
| use | (the new case) | `trays` `{"n": 10, "per": 4, "mode": "share", "look": "sweets"}` |  | `table` → `filled` after the right answer | `fill` |
| fresh | (one other case, only after a wrong answer) | `trays` `{"n": 50, "per": 20, "look": "bus"}` |  | `table` → `done` after the right answer | `run` |

## ma24 · Can multiplying make a number smaller?

Text MA24 · Lesson 5.1 · P100–102 (Book: the pencil, 15.2, and all four questions at the end) · A43 · steps 2 and 6: November revision, question 3 and p7 · `ma24-times-tenth/lesson.json` · scenes: `pencil-scale`, `place-chart`, `sum-lines`

**Show:** A pencil on the screen. × 10: it grows to 152 cm. × 100: 1,520 cm. × 0.1: it shrinks to 1.52 cm. The digits step left or right each time.

| Step | Picture | Scene and settings | Tap | Start → end | Movement |
|---|---|---|---|---|---|
| guess | (the situation of the question) | `pencil-scale` `{"length": "15.2"}` |  | `same` |  |
| show | see Show | `pencil-scale` `{"length": "15.2", "by": ["10", "100", "0.1"], "results": ["152", "1,520", "1.52"]}` | `pencil` | `same` → `row` | `row` |
| go1 | 3 × 2 tens = 6 tens. 3 × 2 tenths = 6 tenths. 3 × 2 hundredths = 6 hundredths. | `sum-lines` `{"lines": ["3 × 2 tens = 6 tens", "3 × 2 tenths = 6 tenths", "3 × 2 hundredths = 6 hundredths"]}` |  | `first` → `all` | `reveal` |
| go2 | 21 × 3 = 63. 21 × 3 hundreds = 63 hundreds. 21 × 300 = 6,300. | `sum-lines` `{"lines": ["21 × 3 = 63", "21 × 3 hundreds = 63 hundreds", "21 × 300 = 6,300"]}` |  | `first` → `all` | `reveal` |
| go3 | The pencil in a row: × 10, × 1, × 0.1, × 0.01. It gets smaller each time. | `pencil-scale` `{"length": "15.2", "by": ["10", "1", "0.1", "0.01"], "results": ["152", "15.2", "1.52", "0.152"]}` |  | `same` → `row` | `row` |
| go4 | He counts the steps: × 0.1 one step right, × 0.01 two, × 0.001 three. | `place-chart` `{"n": "152", "by": -3, "count": true, "key": "× 0.001"}` |  | `placed` → `moved` | `step` |
| go5 | Hoda takes 1,000 steps of 0.72 m. | `place-chart` `{"n": "0.72", "by": 3, "count": true, "key": "× 1,000"}` |  | `placed` → `moved` | `step` |
| go6 | 3.6 × 0.01 = 0.036 on the place chart. The point stands still. Under each digit stands what it is worth, before and after. | `place-chart` `{"n": "3.6", "by": -2, "key": "× 0.01"}` |  | `placed` → `worth` | `worth` |
| use | (the new case) | `place-chart` `{"n": "7.4", "by": -2, "key": "× 0.01"}` |  | `placed` → `moved` after the right answer | `step` |
| fresh | (one other case, only after a wrong answer) | `place-chart` `{"n": "360", "by": -1, "key": "× 0.1"}` |  | `placed` → `moved` after the right answer | `step` |

## ma25 · What is 4 times 0.3?

Text MA25 · Lesson 5.2 · P103 (Book: 0.35 × 5) · A44 · `ma25-same-jump/lesson.json` · scenes: `area-cut`, `jump-line`, `point-places`

**Show:** A number line. Four jumps of 0.3: 0.3, 0.6, 0.9, 1.2.

| Step | Picture | Scene and settings | Tap | Start → end | Movement |
|---|---|---|---|---|---|
| guess | (the situation of the question) | `jump-line` `{"jumps": ["0.3"], "times": 4, "mark": "1"}` |  | `start` |  |
| show | see Show | `jump-line` `{"jumps": ["0.3"], "times": 4, "mark": "1"}` | `jumper` | `start` → `landed` | `jump` |
| go1 | 0.35 × 5 in two parts: 0.3 × 5 = 1.5 and 0.05 × 5 = 0.25. Together 1.75. | `area-cut` `{"w": "0.35", "h": "5", "cutW": ["0.3", "0.05"], "cutH": ["5"], "total": "1.75"}` |  | `whole` → `joined` | `run` |
| go2 | 2.5 × 3 on the line: 2.5, 5, 7.5. | `jump-line` `{"jumps": ["2.5"], "times": 3}` |  | `start` → `landed` | `jump` |
| go3 | The written way: 35 × 5 = 175, and then the point goes back: 1.75. | `point-places` `{"digits": "175", "places": [2, 0], "about": ""}` |  | `bare` → `counted` | `place` |
| use | (the new case) | `jump-line` `{"jumps": ["0.6"], "times": 7}` |  | `start` → `landed` after the right answer | `jump` |
| fresh | (one other case, only after a wrong answer) | `jump-line` `{"jumps": ["0.24"], "times": 3}` |  | `start` → `landed` after the right answer | `jump` |

## ma26a · Why is tenths times tenths so small?

Text MA26a · Lesson 5.3 · P105 (Book: 0.5 × 0.7) · A45 · `ma26a-tenth-of-tenth/lesson.json` · scenes: `sum-lines`, `tenth-square`

**Show:** A square of 100 small boxes. He colors 3 columns, then 4 rows. Where the colors cross there are 12 boxes out of 100.

| Step | Picture | Scene and settings | Tap | Start → end | Movement |
|---|---|---|---|---|---|
| guess | (the situation of the question) | `tenth-square` `{"squares": [{"cols": 3, "rows": 4}]}` |  | `empty` |  |
| show | see Show | `tenth-square` `{"squares": [{"cols": 3, "rows": 4}]}` | `square` | `empty` → `crossed` | `cross` |
| go1 | The smallest case first: 0.1 × 0.1. One column and one row cross in one single box of 100. | `tenth-square` `{"squares": [{"cols": 1, "rows": 1}]}` |  | `empty` → `crossed` | `cross` |
| go2 | He compares: 0.3 × 4 is four jumps. 0.3 × 0.4 is only a part of 0.3. | `tenth-square` `{"squares": [{"cols": 3, "rows": 4}]}` |  | `crossed` → `part` | `part` |
| go3 | A pattern: 8 × 3 = 24, 0.8 × 3 = 2.4, 0.8 × 0.3 = 0.24. | `sum-lines` `{"lines": ["8 × 3 = 24", "0.8 × 3 = 2.4", "0.8 × 0.3 = 0.24"]}` |  | `first` → `all` | `reveal` |
| use | (the new case) | `tenth-square` `{"squares": [{"cols": 5, "rows": 7}]}` |  | `empty` → `crossed` after the right answer | `cross` |
| fresh | (one other case, only after a wrong answer) | `tenth-square` `{"squares": [{"cols": 6, "rows": 2}]}` |  | `empty` → `crossed` after the right answer | `cross` |

## ma26b · How big is a floor of 1.3 by 6.8?

Text MA26b · Lesson 5.4 · P107–108 (Book: 4.2 × 5.6 and 5.7 × 9.1) · A47–48 · `ma26b-floor-area/lesson.json` · scenes: `area-cut`, `estimate`, `sum-lines`

**Show:** He cuts the sides into 1 and 0.3, and 6 and 0.8. Four parts fill up: 6, 0.8, 1.8 and 0.24. Together: 8.84.

| Step | Picture | Scene and settings | Tap | Start → end | Movement |
|---|---|---|---|---|---|
| guess | (the situation of the question) | `area-cut` `{"w": "6.8", "h": "1.3", "cutW": ["6", "0.8"], "cutH": ["1", "0.3"]}` |  | `whole` |  |
| show | see Show | `area-cut` `{"w": "6.8", "h": "1.3", "cutW": ["6", "0.8"], "cutH": ["1", "0.3"], "total": "8.84"}` | `floor` | `whole` → `joined` | `run` |
| go1 | He writes each part before he adds: 1 × 6 = 6, 1 × 0.8 = 0.8, 0.3 × 6 = 1.8, 0.3 × 0.8 = 0.24. | `area-cut` `{"w": "6.8", "h": "1.3", "cutW": ["6", "0.8"], "cutH": ["1", "0.3"], "total": "8.84", "names": true}` |  | `cut` → `joined` | `fill` |
| go2 | He adds with the points in line: 6.00 + 0.80 + 1.80 + 0.24. | `sum-lines` `{"lines": ["6.00", "0.80", "1.80", "0.24", "8.84"], "align": "point"}` |  | `first` → `all` | `reveal` |
| go2a | New area-model error-analysis practice applying P107–108 and A47–48: fill the four proportionate parts and identify both omitted cross-products explicitly. | `area-cut` `{"w": "3.2", "h": "2.4", "cutW": ["3", "0.2"], "cutH": ["2", "0.4"], "total": "7.68", "names": true}` |  | `cut` → `joined` | `fill` |
| go3 | He checks: about 1 × 7 = 7. | `estimate` `{"a": "1.3", "b": "6.8", "op": "×", "near": ["1", "7"], "about": "7", "exact": "8.84", "wrong": "432"}` |  | `start` → `checked` | `check` |
| use | (the new case) | `area-cut` `{"w": "5.6", "h": "4.2", "cutW": ["5", "0.6"], "cutH": ["4", "0.2"], "total": "23.52"}` |  | `whole` → `joined` after the right answer | `run` |
| fresh | (one other case, only after a wrong answer) | `area-cut` `{"w": "2.5", "h": "1.4", "cutW": ["2", "0.5"], "cutH": ["1", "0.4"], "total": "3.5"}` |  | `whole` → `joined` after the right answer | `run` |

## ma27 · Where does the point go?

Text MA27 · Lessons 5.5 and 5.6 · P109–112 (Book: 5.8 × 7.4, 43 × 18 and the last three) · A48–49 · `ma27-place-the-point/lesson.json` · scenes: `estimate`, `point-places`, `sum-lines`

**Show:** 5.8 slides to 6 and 7.4 slides to 7: about 42. The point tries every place: 4.292, 42.92, 429.2. Only 42.92 is near 42.

| Step | Picture | Scene and settings | Tap | Start → end | Movement |
|---|---|---|---|---|---|
| guess | (the situation of the question) | `point-places` `{"digits": "4292"}` |  | `bare` |  |
| show1 | see Show | `estimate` `{"a": "5.8", "b": "7.4", "op": "×", "near": ["6", "7"], "about": "42"}` | `a` | `start` → `joined` | `round` |
| show2 | see Show | `point-places` `{"digits": "4292", "about": "42", "places": [1, 1]}` | `point` | `bare` → `tried` | `try` |
| go1 | The two sums stand side by side: 43 × 18 and 4.3 × 0.18. All the digits are the same, only the point is new. | `sum-lines` `{"lines": ["43 × 18 = 774", "4.3 × 0.18 = 0.774"]}` |  | `first` → `all` | `reveal` |
| go2 | Why three places? 4.3 is 43 tenths, 0.18 is 18 hundredths. Tenths times hundredths are thousandths. | `point-places` `{"digits": "774", "places": [1, 2]}` |  | `bare` → `counted` | `count` |
| go3 | 42.16 × 3.4: 2 places and 1 place make 3. 143.344. The estimate 40 × 3 = 120 agrees. | `point-places` `{"digits": "143344", "places": [2, 1], "about": "120"}` |  | `bare` → `counted` | `count` |
| go4 | 18 × 1.45 = 26.10. | `point-places` `{"digits": "2610", "places": [0, 2]}` |  | `bare` → `counted` | `count` |
| use | (the new case) | `point-places` `{"digits": "17172", "about": "150", "places": [1, 1]}` |  | `bare` → `tried` after the right answer | `try` |
| fresh | (one other case, only after a wrong answer) | `point-places` `{"digits": "28032", "about": "24", "places": [2, 1]}` |  | `bare` → `tried` after the right answer | `try` |

## ma28 · Same thing, other number?

Text MA28 · Lessons 5.7 and 5.8 · P113–117 (Book: 142 cm, 4,230 mL and 317 kg) · A53–54 · `ma28-units/lesson.json` · scenes: `label-scale`, `sum-lines`, `two-rulers`, `unit-ladder`

**Show:** One child beside two rulers. One counts centimeters: 142. The other counts meters: 1.42. The child does not grow or shrink.

| Step | Picture | Scene and settings | Tap | Start → end | Movement |
|---|---|---|---|---|---|
| guess | (the situation of the question) | `two-rulers` `{"lengths": ["142 cm"]}` |  | `first` |  |
| show | see Show | `two-rulers` `{"lengths": ["142 cm", "1.42 m"]}` | `ruler` | `first` → `both` | `measure` |
| go1 | A ladder: kilometer, meter, centimeter, millimeter. Down he multiplies, up he divides. | `unit-ladder` `{"ladders": [["km", "m", "cm", "mm"]], "steps": [[1000, 100, 10]]}` |  | `top` → `walked` | `walk` |
| go2 | The same ladder for grams and for liters. | `unit-ladder` `{"ladders": [["kg", "g"], ["L", "mL"]], "steps": [[1000], [1000]]}` |  | `top` → `walked` | `walk` |
| go3 | 3.648 kg = 3,648 g on a scale: the needle doesn't move, only the label changes. | `label-scale` `{"items": ["3.648 kg"], "to": ["3,648 g"]}` |  | `weighed` → `relabelled` | `relabel` |
| go4 | 142 × 0.01 = 1.42 and 142 ÷ 100 = 1.42. | `sum-lines` `{"lines": ["142 × 0.01 = 1.42", "142 ÷ 100 = 1.42"], "pairs": [[0, 1]]}` |  | `all` → `paired` | `pair` |
| use | (the new case) | `unit-ladder` `{"ladders": [["L", "mL"]], "steps": [[1000]], "from": "4,230 mL", "into": "4.23 L"}` |  | `top` → `changed` after the right answer | `convert` |
| fresh | (one other case, only after a wrong answer) | `unit-ladder` `{"ladders": [["kg", "g"]], "steps": [[1000]], "from": "317 kg", "into": "317,000 g"}` |  | `top` → `changed` after the right answer | `convert` |

## ma29 · Can you add grams and kilograms?

Text MA29 · Lesson 5.9 · P118–119 (Book: the computer, the bandage and Eman) · A55 · `ma29-one-unit/lesson.json` · scenes: `bars`, `label-scale`

**Show:** Four parts with different labels. He turns each label into kilograms: 2, 0.6, 0.03 and 1.75. Now they stack: 4.38 kg.

| Step | Picture | Scene and settings | Tap | Start → end | Movement |
|---|---|---|---|---|---|
| guess | (the situation of the question) | `label-scale` `{"items": ["2 kg", "600 g", "0.03 kg", "1,750 g"]}` |  | `weighed` |  |
| show1 | see Show | `label-scale` `{"items": ["2 kg", "600 g", "0.03 kg", "1,750 g"], "to": ["2 kg", "0.6 kg", "0.03 kg", "1.75 kg"]}` | `labels` | `weighed` → `relabelled` | `relabel` |
| show2 | see Show | `label-scale` `{"items": ["2 kg", "600 g", "0.03 kg", "1,750 g"], "to": ["2 kg", "0.6 kg", "0.03 kg", "1.75 kg"], "total": "4.38 kg"}` |  | `relabelled` → `stacked` | `stack` |
| go1 | The other way: everything in grams. 2,000 + 600 + 30 + 1,750 = 4,380 g. | `label-scale` `{"items": ["2 kg", "600 g", "0.03 kg", "1,750 g"], "to": ["2,000 g", "600 g", "30 g", "1,750 g"], "total": "4,380 g"}` |  | `weighed` → `stacked` | `run` |
| go2 | The juice: 320 mL turns into 0.32 L. He takes it away, then 0.25 L. | `label-scale` `{"whole": "1 L", "items": ["320 mL", "0.25 L"], "to": ["0.32 L", "0.25 L"], "total": "0.43 L", "look": "juice"}` |  | `weighed` → `rest` | `remove` |
| go3 | Ehab grew from 138.2 cm to 1.5 m. | `bars` `{"kind": "compare", "parts": ["150", "138.2"], "result": "11.8", "look": "child"}` |  | `story` → `solved` | `run` |
| use | (the new case) | `label-scale` `{"items": ["1.35 m", "80 cm"], "to": ["1.35 m", "0.8 m"], "total": "2.15 m", "look": "bandage"}` |  | `weighed` → `stacked` after the right answer | `run` |
| fresh | (one other case, only after a wrong answer) | `label-scale` `{"whole": "3 kg", "items": ["450 g", "0.6 kg"], "to": ["0.45 kg", "0.6 kg"], "total": "1.95 kg", "look": "rice"}` |  | `weighed` → `rest` after the right answer | `remove` |

## ma30 · Can dividing make a number bigger?

Text MA30 · Lessons 5.10 and 5.11 · P120–123 (Book: 2,500 and 387.23) · A57–58 · `ma30-divide-tenths/lesson.json` · scenes: `cut-pieces`, `sum-lines`

**Show:** 2 bars. He cuts each into tenths: 20 pieces. So 2 ÷ 0.1 = 20. Beside it 2 × 10 = 20: the same answer.

| Step | Picture | Scene and settings | Tap | Start → end | Movement |
|---|---|---|---|---|---|
| guess | (the situation of the question) | `cut-pieces` `{"bars": 2}` |  | `bars` |  |
| show | see Show | `cut-pieces` `{"bars": 2, "into": 10, "twin": "2 × 10 = 20"}` | `bar` | `bars` → `pieces` | `cut` |
| go1 | The same number, smaller and smaller pieces: 2,500 ÷ 100 = 25, ÷ 10 = 250, ÷ 1 = 2,500, ÷ 0.1 = 25,000. | `sum-lines` `{"lines": ["2,500 ÷ 100 = 25", "2,500 ÷ 10 = 250", "2,500 ÷ 1 = 2,500", "2,500 ÷ 0.1 = 25,000"]}` |  | `first` → `all` | `reveal` |
| go2 | Pairs light up: ÷ 10 and × 0.1 give the same. ÷ 0.1 and × 10 give the same. | `sum-lines` `{"lines": ["÷ 10", "× 0.1", "÷ 0.1", "× 10"], "pairs": [[0, 1], [2, 3]]}` |  | `all` → `paired` | `pair` |
| go3 | 357 cm to meters, both ways: 357 ÷ 100 and 357 × 0.01. | `sum-lines` `{"lines": ["357 ÷ 100 = 3.57", "357 × 0.01 = 3.57"], "pairs": [[0, 1]]}` |  | `all` → `paired` | `pair` |
| use | (the new case) | `sum-lines` `{"lines": ["48 ÷ 0.1 = 480", "48 ÷ 100 = 0.48"]}` |  | `first` → `all` after the right answer | `reveal` |
| fresh | (one other case, only after a wrong answer) | `sum-lines` `{"lines": ["6.5 ÷ 0.01 = 650"]}` |  | `first` → `all` after the right answer | `reveal` |

## ma31 · Can you share what is left over?

Text MA31 · Lesson 5.12 · P124 (Book: the first problem) · A59 · `ma31-share-the-rest/lesson.json` · scenes: `equation-line`, `long-division`, `wire-share`

**Show:** 40 parts of 3 meters. The 30 meters that are left are cut into 300 tenths and shared: 0.7 each. 2 meters are still left, 200 hundredths: 0.05 each. Every part is 3.75 meters.

| Step | Picture | Scene and settings | Tap | Start → end | Movement |
|---|---|---|---|---|---|
| guess | (the situation of the question) | `wire-share` `{"length": "150", "parts": "40", "each": ["3"], "rest": ["30"]}` |  | `wholes` |  |
| show1 | see Show | `wire-share` `{"length": "150", "parts": "40", "each": ["3", "0.7", "0.05"], "rest": ["30", "2", "0"]}` | `rest` | `wholes` → `tenths` | `tenths` |
| show2 | see Show | `wire-share` `{"length": "150", "parts": "40", "each": ["3", "0.7", "0.05"], "rest": ["30", "2", "0"]}` |  | `tenths` → `hundredths` | `hundredths` |
| go1 | Whole parts first: 150 ÷ 40 = 3, and 30 are left. He looks at the thing: wire. Then at another thing: footballs. | `wire-share` `{"length": "150", "parts": "40", "each": ["3"], "rest": ["30"]}` |  | `wholes` → `things` | `things` |
| go2 | The written way: he puts the point after the 3 and adds a zero: 300 tenths ÷ 40 = 7, 20 are left. 200 hundredths ÷ 40 = 5. | `long-division` `{"n": "150", "by": "40", "places": 2}` |  | `start` → `done` | `run` |
| go3 | 4.5 ÷ 30: 4 ones don't go, so a 0 and the point. 45 tenths ÷ 30 = 1, 15 are left. 150 hundredths ÷ 30 = 5. Answer: 0.15. | `long-division` `{"n": "4.5", "by": "30", "places": 2}` |  | `start` → `done` | `run` |
| go4 | He checks: 40 × 3.75 = 150. | `equation-line` `{"line": "40 × □ = 150", "x": "3.75", "gives": "150"}` |  | `open` → `filled` | `put` |
| use | (the new case) | `long-division` `{"n": "27", "by": "12", "places": 2}` |  | `start` → `done` after the right answer | `run` |
| fresh | (one other case, only after a wrong answer) | `long-division` `{"n": "20", "by": "50", "places": 1}` |  | `start` → `done` after the right answer | `run` |

## ma32 · How do you divide by a decimal?

Text MA32 · Lesson 5.13 · P126–127 (Book: 26.4 ÷ 2.2, 77.43 ÷ 0.3 and 99 ÷ 0.4) · A61 · `ma32-divide-by-decimal/lesson.json` · scenes: `fit-bar`, `sum-lines`, `trays`

**Show:** A 26.4 bar filled with 2.2 pieces: 12 fit. He presses × 10 on both: a 264 bar and 22 pieces. Still 12 fit.

| Step | Picture | Scene and settings | Tap | Start → end | Movement |
|---|---|---|---|---|---|
| guess | (the situation of the question) | `fit-bar` `{"whole": "26.4", "piece": "2.2"}` |  | `empty` |  |
| show | see Show | `fit-bar` `{"whole": "26.4", "piece": "2.2", "times": 10, "fits": 12}` | `key` | `empty` → `grown` | `grow` |
| go1 | Why it works: 6 balls for 2 children, 60 balls for 20 children. Each child gets 3 both times. | `trays` `{"n": 6, "per": 2, "mode": "share", "look": "balls", "second": {"n": 60, "per": 20}}` |  | `table` → `twins` | `twice` |
| go2 | How many zeros? 1.5 ÷ 0.04: he presses × 10, and the divisor is 0.4, still a decimal. Once more: 150 ÷ 4 = 37.5. | `sum-lines` `{"lines": ["1.5 ÷ 0.04", "15 ÷ 0.4", "150 ÷ 4 = 37.5"]}` |  | `first` → `all` | `reveal` |
| go3 | The mistake in the book: 77.43 ÷ 0.3 becomes 7.743 ÷ 3. One point went right, the other went left. Right is 774.3 ÷ 3 = 258.1. | `sum-lines` `{"lines": ["77.43 ÷ 0.3", "7.743 ÷ 3", "774.3 ÷ 3 = 258.1"], "wrong": [1]}` |  | `first` → `all` | `reveal` |
| use | (the new case) | `fit-bar` `{"whole": "9.6", "piece": "0.4", "times": 10, "fits": 24}` |  | `empty` → `grown` after the right answer | `grow` |
| fresh | (one other case, only after a wrong answer) | `sum-lines` `{"lines": ["7.2 ÷ 0.03", "720 ÷ 3 = 240"]}` |  | `first` → `all` after the right answer | `reveal` |

## ma33 · Which part do you do first?

Text MA33 · Lesson 6.1 · P129 (Book: 35 × 0.1 + 89.14 ÷ 0.1) · A62 · `ma33-order/lesson.json` · scenes: `crates`, `sum-lines`

**Show:** Two goals and three boxes with four balls each. He counts the boxes first: 12. Then he adds 2: 14. Doing the plus first gives 20, and the picture doesn't match.

| Step | Picture | Scene and settings | Tap | Start → end | Movement |
|---|---|---|---|---|---|
| guess | (the situation of the question) | `crates` `{"loose": 2, "boxes": 3, "each": 4}` |  | `scene` |  |
| show | see Show | `crates` `{"loose": 2, "boxes": 3, "each": 4, "wrong": 20}` | `boxes` | `scene` → `counted` | `count` |
| go1 | × and ÷ are one team, + and − are another. 20 ÷ 2 × 5: from left to right, 10 × 5 = 50. | `sum-lines` `{"lines": ["20 ÷ 2 × 5", "10 × 5 = 50"]}` |  | `first` → `all` | `reveal` |
| go2 | The long one, line by line: 300.53 − 11.04 × 0.2 ÷ 0.01 + 13.07. First 11.04 × 0.2 = 2.208. Then 2.208 ÷ 0.01 = 220.8. Then 300.53 − 220.8 = 79.73. Then 79.73 + 13.07 = 92.8. | `sum-lines` `{"lines": ["300.53 − 11.04 × 0.2 ÷ 0.01 + 13.07", "300.53 − 2.208 ÷ 0.01 + 13.07", "300.53 − 220.8 + 13.07", "79.73 + 13.07", "92.8"]}` |  | `first` → `all` | `reveal` |
| go3 | Two players solve the same line. One goes by the rule, one just goes left to right, and they get different answers. | `sum-lines` `{"lines": ["2 + 3 × 4", "2 + 12 = 14", "2 + 3 × 4", "5 × 4 = 20"], "columns": 2, "wrong": [3]}` |  | `first` → `all` | `reveal` |
| use | (the new case) | `sum-lines` `{"lines": ["35 × 0.1 + 89.14 ÷ 0.1", "3.5 + 891.4 = 894.9"]}` |  | `first` → `all` after the right answer | `reveal` |
| fresh | (one other case, only after a wrong answer) | `sum-lines` `{"lines": ["18 − 6 ÷ 2", "18 − 3 = 15"]}` |  | `first` → `all` after the right answer | `reveal` |

## ma34 · What do parentheses change?

Text MA34 · Lesson 6.2 · P131–133 (Book: the numbers 10 × 4 − 3 and 15 ÷ 3 + 2) · A63 · `ma34-parentheses/lesson.json` · scenes: `crates`, `fence`, `sum-lines`

**Show:** 10 × 4 − 3 = 37. He puts a fence around 4 − 3. Now that part goes first: 1. Then 10 × 1 = 10.

| Step | Picture | Scene and settings | Tap | Start → end | Movement |
|---|---|---|---|---|---|
| guess | (the situation of the question) | `fence` `{"before": "10 × 4 − 3"}` |  | `plain` |  |
| show | see Show | `fence` `{"before": "10 × 4 − 3", "was": "37", "after": "10 × (4 − 3)", "steps": ["10 × 1", "10"]}` | `gap` | `plain` → `solved` | `fence` |
| go1 | Two trips to a shop: 2 + 3 × 4 is two balls and three packs of four. (2 + 3) × 4 is four bags with 5 things each. | `crates` `{"loose": 2, "boxes": 3, "each": 4}` |  | `scene` → `bagged` | `bags` |
| go2 | Inside the parentheses the usual rules hold: (45.84 + 13.05) ÷ 5. | `sum-lines` `{"lines": ["(45.84 + 13.05) ÷ 5", "58.89 ÷ 5"]}` |  | `first` → `all` | `reveal` |
| go3 | A fence inside a fence, with brackets: 2 × [10 − (3 + 1)]. First 4, then 6, then 12. | `fence` `{"before": "2 × [10 − (3 + 1)]", "after": "2 × [10 − (3 + 1)]", "steps": ["2 × [10 − 4]", "2 × 6", "12"]}` |  | `nested` → `solved` | `inside` |
| use | (the new case) | `sum-lines` `{"lines": ["15 ÷ (3 + 2)", "15 ÷ 5 = 3"]}` |  | `first` → `all` after the right answer | `reveal` |
| fresh | (one other case, only after a wrong answer) | `sum-lines` `{"lines": ["(12 + 24) ÷ 4", "36 ÷ 4 = 9"]}` |  | `first` → `all` after the right answer | `reveal` |

## ma35 · Can you write a sentence in maths?

Text MA35 · Lesson 6.3 · P134 (Book: the first one; the numbers of the last two, in shorter questions) · A65 · `ma35-write-maths/lesson.json` · scenes: `sum-lines`, `word-blocks`

**Show:** The word blocks turn into maths blocks one by one: 4.62 − 3.1. A fence goes around it. Then × 2. The answer: 3.04.

| Step | Picture | Scene and settings | Tap | Start → end | Movement |
|---|---|---|---|---|---|
| guess | (the situation of the question) | `word-blocks` `{"words": ["Subtract 3.1 from 4.62", "then multiply by 2"]}` |  | `words` |  |
| show | see Show | `word-blocks` `{"words": ["Subtract 3.1 from 4.62", "then multiply by 2"], "blocks": ["4.62 − 3.1", "× 2"], "fence": 0, "result": "3.04"}` | `block` | `words` → `maths` | `turn` |
| go1 | The words and their signs: subtract −, add +, multiply ×, divide ÷. “Then” and “the result” light up. | `word-blocks` `{"words": ["subtract", "add", "multiply", "divide"], "blocks": ["−", "+", "×", "÷"], "extra": ["then", "the result"]}` |  | `words` → `signs` | `signs` |
| go2 | A trap: “subtract 3.1 from 4.62”. The blocks change places. | `word-blocks` `{"words": ["subtract 3.1", "from 4.62"], "blocks": ["4.62", "− 3.1"]}` |  | `words` → `swapped` | `swap` |
| go3 | A story: you have 1,000 LE and save 50 + 30 every week for 4 weeks. | `sum-lines` `{"lines": ["1,000 + 4 × (50 + 30)", "1,000 + 4 × 80", "1,000 + 320 = 1,320"]}` |  | `first` → `all` | `reveal` |
| go4 | Two children write it differently: 4 × (50 + 30) + 1,000. | `sum-lines` `{"lines": ["1,000 + 4 × (50 + 30) = 1,320", "4 × (50 + 30) + 1,000 = 1,320"], "pairs": [[0, 1]]}` |  | `all` → `paired` | `pair` |
| use | (the new case) | `word-blocks` `{"words": ["add 3 and 5", "then multiply by 2"], "blocks": ["3 + 5", "× 2"], "fence": 0, "result": "16"}` |  | `words` → `maths` after the right answer | `turn` |
| fresh | (one other case, only after a wrong answer) | `word-blocks` `{"words": ["divide 93 by 0.3", "then add 114.7"], "blocks": ["93 ÷ 0.3", "+ 114.7"], "fence": -1, "result": "424.7"}` |  | `words` → `maths` after the right answer | `turn` |

## ma36 · What is the rule?

Text MA36 · Lesson 6.4 · P136–139 (Book: the plus shape and 28 → 4) · A66 · Stage 10 has 41 tiles · `ma36-rule/lesson.json` · scenes: `rule-table`, `tile-arms`

**Show:** A plus shape with one tile in the middle. Each stage he adds one tile to each of the 4 arms: 5, 9, 13, 17. The rule appears: 4 × stage + 1.

| Step | Picture | Scene and settings | Tap | Start → end | Movement |
|---|---|---|---|---|---|
| guess | (the situation of the question) | `tile-arms` `{"arms": 4, "middle": 1}` |  | `three` |  |
| show1 | see Show | `tile-arms` `{"arms": 4, "middle": 1}` | `tiles` | `three` → `four` | `grow` |
| show2 | see Show | `tile-arms` `{"arms": 4, "middle": 1, "rule": "4 × n + 1"}` |  | `four` → `ruled` | `rule` |
| go1 | A table of input and output: 1 → 8, 2 → 16, 3 → 24. | `rule-table` `{"rows": [["1", "8"], ["2", "16"], ["3", "24"]], "rule": "× 8"}` |  | `rows` → `found` | `find` |
| go2 | He tests a wrong rule, plus 7: 1 + 7 = 8 fits, 2 + 7 = 9 does not. | `rule-table` `{"rows": [["1", "8"], ["2", "16"], ["3", "24"]], "rule": "+ 7"}` |  | `rows` → `failed` | `test` |
| go3 | Tile stage 10: he does not draw it, he uses the rule: 4 × 10 + 1 = 41. | `tile-arms` `{"arms": 4, "middle": 1, "rule": "4 × n + 1", "stage": 10, "result": "41"}` |  | `ruled` → `ahead` | `ahead` |
| go4 | A harder one: 2 → 3, 4 → 7, 6 → 11. | `rule-table` `{"rows": [["2", "3"], ["4", "7"], ["6", "11"]], "rule": "× 2 − 1"}` |  | `rows` → `found` | `find` |
| use | (the new case) | `rule-table` `{"rows": [["28", "4"]], "rule": "÷ 7"}` |  | `rows` → `found` after the right answer | `find` |
| fresh | (one other case, only after a wrong answer) | `rule-table` `{"rows": [["3", "12"], ["6", "24"], ["9", "36"]], "rule": "× 4"}` |  | `rows` → `found` after the right answer | `find` |

## sc11 · Why can your arm bend?

Text S1-1 · M7, M11 · A3 · `sc11-arm-bend/lesson.json` · scenes: `arm-muscles`

**Show:** An arm with two muscles, inner and outer. He bends it: the inner muscle gets short, thick and hard, the outer one goes soft. He stretches it: they swap.

| Step | Picture | Scene and settings | Tap | Start → end | Movement |
|---|---|---|---|---|---|
| guess | (the situation of the question) | `arm-muscles` |  | `straight` |  |
| show1 | see Show | `arm-muscles` | `hand` | `straight` → `bent` | `bend` |
| show2 | see Show | `arm-muscles` | `hand` | `bent` → `straight` | `stretch` |
| go1 | He holds a heavy bag in the picture, and the inner muscle stands out. | `arm-muscles` `{"load": "bag"}` |  | `straight` → `bent` | `bend` |
| go2 | The two muscles as two teams in a rope pull: one pulls, the other lets go. If both let go, the arm hangs. If only one could pull, the arm would bend once and never come back. | `arm-muscles` `{"teams": true}` |  | `straight` → `stuck` | `alone` |
| use | (the new case) | `arm-muscles` `{"load": "ball", "glow": false}` |  | `bent` → `straight` after the right answer | `stretch` |
| fresh | (one other case, only after a wrong answer) | `arm-muscles` `{"load": "glass", "glow": false}` |  | `straight` → `bent` after the right answer | `bend` |

## sc12 · How do hard bones bend?

Text S1-2 · M9, M10 · A4–5 · `sc12-joints/lesson.json` · scenes: `body-joints`, `joint-closeup`, `skeleton`

**Show:** A stiff leg with no joint cannot kick. He adds the knee joint: it bends. Zoom in: cartilage sits between the two bones like a cushion.

| Step | Picture | Scene and settings | Tap | Start → end | Movement |
|---|---|---|---|---|---|
| guess | (the situation of the question) | `joint-closeup` `{"joint": "knee"}` |  | `stiff` |  |
| show1 | see Show | `joint-closeup` `{"joint": "knee"}` | `joint` | `stiff` → `bent` | `join` |
| show2 | see Show | `joint-closeup` `{"joint": "knee"}` |  | `bent` → `close` | `zoom` |
| go1 | He tries the joints of a player one by one. Elbow: one direction. Shoulder: around. | `body-joints` | `elbow` | `plain` → `toured` | `tour` |
| go2 | The cushion fades away: the two bones touch and wear out. It comes back: they slide smoothly. | `joint-closeup` `{"joint": "knee"}` |  | `close` → `compared` | `wear` |
| go3 | The body as a building: the bones are its frame. | `skeleton` |  | `standing` → `building` | `frame` |
| go4 | Compare the flat elbow arc and round shoulder arc. He gently compares his own movements; knee and skull contrast from M9–10 and A4–5. | `body-joints` |  | `toured` |  |
| use | (the new case) | `joint-closeup` `{"joint": "wrist"}` |  | `bent` → `close` after the right answer | `zoom` |
| fresh | (one other case, only after a wrong answer) | `body-joints` `{"task": "keyboard"}` |  | `plain` → `used` after the right answer | `use` |

## sc13 · What does your skeleton do?

Text S1-3 · M13 · A6 · `sc13-skeleton/lesson.json` · scenes: `backbone`, `skeleton`

**Show:** A body outline with brain, heart and lungs. He puts in the skull, then the ribs, then the backbone. Each soft part gets its cover, and the body stands up.

| Step | Picture | Scene and settings | Tap | Start → end | Movement |
|---|---|---|---|---|---|
| guess | (the situation of the question) | `skeleton` `{"ball": "head"}` |  | `outline` |  |
| show1 | see Show | `skeleton` | `skull` | `outline` → `skull` | `skull` |
| show2 | see Show | `skeleton` | `ribs` | `skull` → `standing` | `ribs` |
| go1 | He touches the ribs. The heart and lungs sit behind them like birds in a cage. | `skeleton` | `ribs` | `standing` → `breath` | `breathe` |
| go2 | One long stiff bone: the player cannot bend. He swaps it for many small connected bones: the player bends forward, back, left and right. | `backbone` | `bone` | `stiff` → `bent` | `swap` |
| go3 | All the parts join. | `skeleton` |  | `parts` → `standing` | `join` |
| use | (the new case) | `skeleton` `{"ball": "chest"}` |  | `outline` → `shielded` after the right answer | `shield` |
| fresh | (one other case, only after a wrong answer) | `backbone` |  | `upright` → `tied` after the right answer | `tie` |

## sc14 · Do animals move like us?

Text S1-4 · M15 · A7–10 · `sc14-animals-move/lesson.json` · scenes: `camel-foot`, `same-joints`

**Show:** A child, a dog and a rabbit side by side. He lights up the joints: the same parts appear in all three. Then the rabbit's very long back leg bones light up, and it jumps.

| Step | Picture | Scene and settings | Tap | Start → end | Movement |
|---|---|---|---|---|---|
| guess | (the situation of the question) | `same-joints` `{"bodies": ["rabbit"]}` |  | `plain` |  |
| show1 | see Show | `same-joints` |  | `plain` → `joints` | `joints` |
| show2 | see Show | `same-joints` | `rabbit` | `plain` → `jumped` | `jump` |
| go1 | He lines up a human arm and a dog's front leg. The elbow lights up in both. | `same-joints` `{"bodies": ["arm", "dog"]}` |  | `plain` → `elbow` | `elbow` |
| go2 | The muscles light up on all three. One pulls, and the leg moves. | `same-joints` |  | `plain` → `pulled` | `pull` |
| go2a | Stay with the contracted-muscle comparison; explain why similar anatomy does not mean identical movement (M15; A8–9). | `same-joints` |  | `pulled` |  |
| go3 | Extra, from the book's camel pages (M18–19): a camel steps on soft sand, and its toe bones spread wide. | `camel-foot` |  | `lifted` → `spread` | `sink` |
| go4 | Hold the spread-foot and fat-hump picture. Talk through the imagined narrow-contact comparison, then explain energy (M18–19). | `camel-foot` |  | `spread` |  |
| use | (the new case) | `same-joints` `{"bodies": ["cat"]}` |  | `plain` → `pulled` after the right answer | `pull` |
| fresh | (one other case, only after a wrong answer) | `same-joints` `{"bodies": ["short-leg", "long-leg"]}` |  | `plain` → `jumped` after the right answer | `jump` |

## sc21 · What happens to a plant in one year?

Text S2-1 · M21, M25 · A11–12 · `sc21-plant-year/lesson.json` · scenes: `plant-year`

**Show:** He turns a year wheel: seed, sprout, leaves, flower, fruit, dry plant. The last picture drops seeds, and the wheel starts again.

| Step | Picture | Scene and settings | Tap | Start → end | Movement |
|---|---|---|---|---|---|
| guess | (the situation of the question) | `plant-year` `{"wheel": false}` |  | `dry` |  |
| show | see Show | `plant-year` | `wheel` | `seed` → `seeds` | `year` |
| go1 | A thermometer stands beside the wheel. Warm: the stem gets tall, the leaves spread, the flowers open. Cold: the plant starts to wither. | `plant-year` `{"thermometer": true}` |  | `seed` → `cold` | `weather` |
| go2 | He opens the dry brown fruit: seeds fall out. Next year's plant grows from one of them. | `plant-year` | `fruit` | `dry` → `new` | `open` |
| go3 | The same wheel with a tomato. | `plant-year` `{"plant": "tomato"}` |  | `seed` → `seeds` | `year` |
| use | (the new case) | `plant-year` `{"plant": "pumpkin", "wheel": false}` |  | `soil` → `new` after the right answer | `sprout` |
| fresh | (one other case, only after a wrong answer) | `plant-year` `{"wheel": false}` |  | `flower` → `fruit` after the right answer | `fruit` |

## sc22 · Where did the lizard go?

Text S2-2 · M23, M25 · A13–16 · the word “migration” is in A and in the Chapter 2 model answers · `sc22-lizard-winter/lesson.json` · scenes: `egypt-map`, `fox-ears`, `lizard-year`, `stay-or-go`

**Show:** He slides the temperature. Hot: the lizard runs. Cold: it slows down. Very cold: it lies still in the soil or in a crack in the rock.

| Step | Picture | Scene and settings | Tap | Start → end | Movement |
|---|---|---|---|---|---|
| guess | (the situation of the question) | `lizard-year` |  | `empty` |  |
| show | see Show | `lizard-year` | `dial` | `hot` → `cold` | `cool` |
| go1 | Summer, close up: the lizard sits on a sunny rock, warms up and runs after food. | `lizard-year` |  | `hot` → `fed` | `hunt` |
| go2 | Winter, a cut through the ground: the lizard lies still. An energy bar beside it goes down very slowly. | `lizard-year` |  | `cold` → `saved` | `save` |
| go3 | A map: flamingos and ducks fly to Egypt. | `egypt-map` `{"layer": "birds"}` |  | `plain` → `shown` | `fly` |
| go4 | The two side by side: stay still, or travel. | `stay-or-go` |  | `before` → `both` | `go` |
| go5 | Extra, from the book's desert pages (M26): the fennec fox with its huge ears. | `fox-ears` |  | `warm` → `cooled` | `cool` |
| use | (the new case) | `lizard-year` `{"animal": "snake"}` |  | `empty` → `cold` after the right answer | `dig` |
| fresh | (one other case, only after a wrong answer) | `stay-or-go` `{"words": false}` |  | `before` → `both` after the right answer | `go` |

## sc31 · What is inside a seed?

Text S3-1 · M29, M33 · A17 · `sc31-inside-seed/lesson.json` · scenes: `bean`

**Show:** He opens a soaked bean. A tiny plant lights up: the embryo. The two big halves light up: the cotyledons. A drop of iodine turns them blue-black.

| Step | Picture | Scene and settings | Tap | Start → end | Movement |
|---|---|---|---|---|---|
| guess | (the situation of the question) | `bean` |  | `closed` |  |
| show1 | see Show | `bean` | `bean` | `closed` → `split` | `open` |
| show2 | see Show | `bean` | `drop` | `split` → `starch` | `iodine` |
| go0 | Revisit the blue-black cotyledons after the test (Ministry M29; school Chapter 3 model answers). | `bean` |  | `starch` |  |
| go1 | The bean sits in water overnight. The coat gets soft and comes off. | `bean` | `water` | `closed` → `soaked` | `soak` |
| go2 | The embryo grows: one part goes down as a root, another goes up as a stem with leaves. | `bean` |  | `split` → `young` | `grow` |
| go3 | The cotyledons get smaller while the plant gets bigger. | `bean` |  | `young` → `bigger` | `feed` |
| go4 | The seed sprouts: the first root and stem emerge. | `bean` |  | `closed` → `young` | `sprout` |
| use | (the new case) | `bean` `{"embryo": false}` |  | `split` → `young` after the right answer | `grow` |
| fresh | (one other case, only after a wrong answer) | `bean` `{"on": "food"}` |  | `starch` |  |

## sc32 · Does a seed need water?

Text S3-2 · M31–33 · A18–20 · `sc32-fair-test/lesson.json` · scenes: `seed-cups`, `unfair-race`

**Show:** Both cups stand in the same warm place. He adds water to cup A only. The days run: A sprouts, B does nothing.

| Step | Picture | Scene and settings | Tap | Start → end | Movement |
|---|---|---|---|---|---|
| guess | (the situation of the question) | `seed-cups` `{"a": {"water": "wet", "temp": "warm", "light": "light", "air": true, "seed": "bean"}, "b": {"water": "dry", "temp": "warm", "light": "light", "air": true, "seed": "bean"}}` |  | `ready` |  |
| show | see Show | `seed-cups` `{"a": {"water": "wet", "temp": "warm", "light": "light", "air": true, "seed": "bean"}, "b": {"water": "dry", "temp": "warm", "light": "light", "air": true, "seed": "bean"}}` | `can` | `before` → `after` | `days` |
| go1 | Before the test he checks a list on both cups: same beans, same warm place, same light, same air. Only the water box is different. | `seed-cups` `{"a": {"water": "wet", "temp": "warm", "light": "light", "air": true, "seed": "bean"}, "b": {"water": "dry", "temp": "warm", "light": "light", "air": true, "seed": "bean"}}` |  | `ready` → `listed` | `compare` |
| go2 | An unfair race: one player starts closer to the goal and also has better shoes. | `unfair-race` |  | `line` → `finished` | `run` |
| go3 | He pours too much water into cup A, until it covers the beans. A warning shows. | `seed-cups` `{"a": {"water": "wet", "temp": "warm", "light": "light", "air": true, "seed": "bean"}, "b": {"water": "dry", "temp": "warm", "light": "light", "air": true, "seed": "bean"}}` |  | `ready` → `flooded` | `flood` |
| use | (the new case) | `seed-cups` `{"a": {"water": "wet", "temp": "warm", "light": "light", "air": true, "seed": "bean"}, "b": {"water": "dry", "temp": "cold", "light": "light", "air": true, "seed": "bean"}}` |  | `ready` → `listed` after the right answer | `compare` |
| fresh | (one other case, only after a wrong answer) | `seed-cups` `{"a": {"water": "wet", "temp": "warm", "light": "light", "air": true, "seed": "bean"}, "b": {"water": "dry", "temp": "warm", "light": "light", "air": true, "seed": "other"}}` |  | `ready` → `listed` after the right answer | `compare` |

## sc33 · Can a seed have too much water?

Text S3-3 · M35, M39 · A21 · `sc33-too-much-water/lesson.json` · scenes: `seed-cups`

**Show:** Both have water, and both are warm. He lowers one bean under the water, and the air is shut out. The days run: only the bean on the cotton sprouts.

| Step | Picture | Scene and settings | Tap | Start → end | Movement |
|---|---|---|---|---|---|
| guess | (the situation of the question) | `seed-cups` `{"a": {"water": "wet", "temp": "warm", "light": "light", "air": true, "seed": "bean"}, "b": {"water": "deep", "temp": "warm", "light": "light", "air": false, "seed": "bean"}}` |  | `ready` |  |
| show | see Show | `seed-cups` `{"a": {"water": "wet", "temp": "warm", "light": "light", "air": true, "seed": "bean"}, "b": {"water": "deep", "temp": "warm", "light": "light", "air": false, "seed": "bean"}}` | `b` | `before` → `after` | `days` |
| go1 | He guesses why the bean under the water doesn't sprout: too cold, no food, or no air? The first two are the same in both cups, so they fall away. | `seed-cups` `{"a": {"water": "wet", "temp": "warm", "light": "light", "air": true, "seed": "bean"}, "b": {"water": "deep", "temp": "warm", "light": "light", "air": false, "seed": "bean"}}` |  | `ready` → `listed` | `compare` |
| go2 | The bean comes out of the water and sits on wet cotton. | `seed-cups` `{"a": {"water": "wet", "temp": "warm", "light": "light", "air": true, "seed": "bean"}, "b": {"water": "deep", "temp": "warm", "light": "light", "air": false, "seed": "bean"}}` | `b` | `flooded` → `rescued` | `rescue` |
| use | (the new case) | `seed-cups` `{"a": {"water": "deep", "temp": "warm", "light": "light", "air": false, "seed": "bean"}, "b": {"water": "deep", "temp": "warm", "light": "light", "air": false, "seed": "bean"}, "count": 1, "vessel": "pot"}` |  | `flooded` → `drowned` after the right answer | `wait` |
| fresh | (one other case, only after a wrong answer) | `seed-cups` `{"a": {"water": "deep", "temp": "warm", "light": "light", "air": false, "seed": "bean"}, "b": {"water": "deep", "temp": "warm", "light": "light", "air": false, "seed": "bean"}, "count": 1}` |  | `flooded` → `rescued` after the right answer | `rescue` |

## sc34 · Can a seed sprout in the fridge?

Text S3-4 · M37, M39 · A22–25 · `sc34-fridge-seed/lesson.json` · scenes: `seed-cups`

**Show:** The fridge is dark, so he puts a box over the warm cup too, with a gap for air. Now only the temperature differs. The warm bean sprouts, the cold one does not.

| Step | Picture | Scene and settings | Tap | Start → end | Movement |
|---|---|---|---|---|---|
| guess | (the situation of the question) | `seed-cups` `{"a": {"water": "wet", "temp": "warm", "light": "dark", "air": true, "seed": "bean"}, "b": {"water": "wet", "temp": "cold", "light": "dark", "air": true, "seed": "bean"}}` |  | `ready` |  |
| show | see Show | `seed-cups` `{"a": {"water": "wet", "temp": "warm", "light": "dark", "air": true, "seed": "bean"}, "b": {"water": "wet", "temp": "cold", "light": "dark", "air": true, "seed": "bean"}}` | `box` | `before` → `after` | `days` |
| go1 | He forgets the box at first: the fridge is dark, the warm cup is in the light. Two things differ, and the test turns red. | `seed-cups` `{"a": {"water": "wet", "temp": "warm", "light": "light", "air": true, "seed": "bean"}, "b": {"water": "wet", "temp": "cold", "light": "dark", "air": true, "seed": "bean"}}` |  | `ready` → `listed` | `compare` |
| go2 | He puts the box on, but flat on the table: the air is shut out. He lifts it on small blocks. | `seed-cups` `{"a": {"water": "wet", "temp": "warm", "light": "dark", "air": true, "seed": "bean"}, "b": {"water": "wet", "temp": "cold", "light": "dark", "air": true, "seed": "bean"}}` | `box` | `flat` → `gap` | `lift` |
| go3 | (goes with the words) | `seed-cups` `{"a": {"water": "wet", "temp": "warm", "light": "dark", "air": true, "seed": "bean"}, "b": {"water": "wet", "temp": "cold", "light": "dark", "air": true, "seed": "bean"}}` |  | `ready` → `after` | `grow` |
| use | (the new case) | `seed-cups` `{"a": {"water": "wet", "temp": "cold", "light": "light", "air": true, "seed": "bean"}, "b": {"water": "wet", "temp": "cold", "light": "dark", "air": true, "seed": "bean"}, "count": 1, "vessel": "soil"}` |  | `ready` → `after` after the right answer | `grow` |
| fresh | (one other case, only after a wrong answer) | `seed-cups` `{"a": {"water": "wet", "temp": "warm", "light": "dark", "air": true, "seed": "bean"}, "b": {"water": "dry", "temp": "cold", "light": "dark", "air": true, "seed": "bean"}}` |  | `ready` → `listed` after the right answer | `compare` |

## sc35 · What does a seed need to start?

Text S3-5 · M41, M42 · A26–27 · `sc35-seed-start/lesson.json` · scenes: `seed-switches`, `tomb-seeds`

**Show:** Three switches: water, air, warmth. All on: the seed sprouts. He turns one off: nothing happens. Then he tries a sunlight switch: it changes nothing.

| Step | Picture | Scene and settings | Tap | Start → end | Movement |
|---|---|---|---|---|---|
| guess | (the situation of the question) | `seed-switches` `{"water": false, "air": false, "warm": false}` |  | `ready` |  |
| show1 | see Show | `seed-switches` | `water` | `ready` → `result` | `run` |
| show2 | see Show | `seed-switches` |  | `ready` → `missed` | `miss` |
| go1 | The results of the three tests come together in a table. Each row has one “no”, and each “no” gives no sprout. | `seed-switches` |  | `ready` → `table` | `table` |
| go2 | A line in the middle: before the sprout, and after it. Water, air and warmth stand on the left. Sunlight and fertilizer stand on the right. | `seed-switches` |  | `ready` → `line` | `line` |
| go3 | Extra, from the book's pages on old seeds (M50): wheat seeds in a dry tomb. Do not say that they would still sprout: the book does not say it. | `tomb-seeds` |  | `dark` → `inside` | `open` |
| use | (the new case) | `seed-switches` `{"sun": false}` |  | `ready` → `result` after the right answer | `run` |
| fresh | (one other case, only after a wrong answer) | `seed-switches` `{"water": false, "sun": true}` |  | `ready` → `result` after the right answer | `run` |

## sc41 · What does sunlight do for a plant?

Text S4-1 · M45, M49 · A28 · `sc41-sunlight/lesson.json` · scenes: `two-plants`

**Show:** He puts the box over one plant. A week runs. In the sun: dark green leaves, thick stem. In the dark: yellowish leaves and a thin, long stem.

| Step | Picture | Scene and settings | Tap | Start → end | Movement |
|---|---|---|---|---|---|
| guess | (the situation of the question) | `two-plants` `{"a": {"sun": true, "water": true, "fertilizer": false}, "b": {"sun": false, "water": true, "fertilizer": false}}` |  | `young` |  |
| show | see Show | `two-plants` `{"a": {"sun": true, "water": true, "fertilizer": false}, "b": {"sun": false, "water": true, "fertilizer": false}}` | `box` | `young` → `grown` | `weeks` |
| go1 | He takes the box off after a week. The two plants stand side by side: he compares the color of the leaves, then the thickness of the stem. | `two-plants` `{"a": {"sun": true, "water": true, "fertilizer": false}, "b": {"sun": false, "water": true, "fertilizer": false}}` |  | `grown` → `looked` | `look` |
| go2 | Why was it a fair test? Water, air, warmth and fertilizer are the same on both cards. | `two-plants` `{"a": {"sun": true, "water": true, "fertilizer": false}, "b": {"sun": false, "water": true, "fertilizer": false}}` |  | `grown` → `listed` | `compare` |
| go3 | Back to the bean in the dark box from the last chapter: it sprouted. Now the same bean a week later: pale and thin. | `two-plants` `{"a": {"sun": false, "water": true, "fertilizer": false}, "b": {"sun": false, "water": true, "fertilizer": false}, "count": 1}` |  | `young` → `later` | `later` |
| use | (the new case) | `two-plants` `{"a": {"sun": false, "water": true, "fertilizer": false}, "b": {"sun": false, "water": true, "fertilizer": false}, "count": 1}` |  | `pale` → `lit` after the right answer | `tolight` |
| fresh | (one other case, only after a wrong answer) | `two-plants` `{"a": {"sun": false, "water": true, "fertilizer": false}, "b": {"sun": false, "water": true, "fertilizer": false}, "count": 1}` |  | `pale` → `watered` after the right answer | `morewater` |

## sc42 · What does fertilizer add?

Text S4-2 · M47, M49 · A29–31 · `sc42-fertilizer/lesson.json` · scenes: `field`, `two-plants`

**Show:** He mixes fertilizer into the water of plant B only. A ruler stands beside each plant. After some days B is taller and has more leaves.

| Step | Picture | Scene and settings | Tap | Start → end | Movement |
|---|---|---|---|---|---|
| guess | (the situation of the question) | `two-plants` `{"a": {"sun": true, "water": true, "fertilizer": false}, "b": {"sun": true, "water": true, "fertilizer": true}}` |  | `young` |  |
| show | see Show | `two-plants` `{"a": {"sun": true, "water": true, "fertilizer": false}, "b": {"sun": true, "water": true, "fertilizer": true}}` | `spoon` | `young` → `grown` | `weeks` |
| go1 | He measures both plants every few days, and two bar charts grow. | `two-plants` `{"a": {"sun": true, "water": true, "fertilizer": false}, "b": {"sun": true, "water": true, "fertilizer": true}}` |  | `young` → `measured` | `measure` |
| go2 | Both pots stand in the same sun. | `two-plants` `{"a": {"sun": true, "water": true, "fertilizer": false}, "b": {"sun": true, "water": true, "fertilizer": true}}` |  | `grown` → `listed` | `compare` |
| go3 | Three helpers beside the plant: water, sun, fertilizer. He takes the sun away, and the plant weakens although it has fertilizer. | `two-plants` `{"a": {"sun": true, "water": true, "fertilizer": true}, "b": {"sun": true, "water": true, "fertilizer": true}, "count": 1}` | `sun` | `young` → `weak` | `nosun` |
| go4 | Extra, from the book's Nile pages (M51): a flood spreads dark mud over the fields. | `field` |  | `before` → `mud` | `flood` |
| use | (the new case) | `field` `{"river": false}` |  | `poor` → `fed` after the right answer | `feed` |
| fresh | (one other case, only after a wrong answer) | `two-plants` `{"a": {"sun": true, "water": true, "fertilizer": true}, "b": {"sun": false, "water": true, "fertilizer": false}}` |  | `grown` → `listed` after the right answer | `compare` |

## sc51 · Which flower will become a fruit?

Text S5-1 · M53, M54, M63 · A32 · `sc51-two-flowers/lesson.json` · scenes: `luffa-flower`

**Show:** He looks inside. Male: a stamen with yellow powder. Female: a pistil, and a small swelling under the petals.

| Step | Picture | Scene and settings | Tap | Start → end | Movement |
|---|---|---|---|---|---|
| guess | (the situation of the question) | `luffa-flower` |  | `closed` |  |
| show1 | see Show | `luffa-flower` | `left` | `closed` → `inside` | `open` |
| show2 | see Show | `luffa-flower` | `right` | `closed` → `under` | `under` |
| go1 | He takes one flower apart from the outside to the inside. | `luffa-flower` |  | `closed` → `parts` | `apart` |
| go2 | He puts a finger under each flower. One has a small bump, like a tiny luffa. | `luffa-flower` |  | `closed` → `under` | `under` |
| go3 | He shakes the male flower, and yellow powder falls. | `luffa-flower` | `left` | `inside` → `powder` | `shake` |
| go4 | (goes with the words) | `luffa-flower` `{"plant": "pumpkin"}` |  | `closed` → `inside` | `open` |
| use | (the new case) | `luffa-flower` `{"plant": "pumpkin", "left": "male", "right": "none"}` |  | `inside` → `powder` after the right answer | `shake` |
| fresh | (one other case, only after a wrong answer) | `luffa-flower` `{"left": "none", "right": "female"}` |  | `bump` |  |

## sc52a · How do you focus a microscope safely?

Text S5-2a · M56–59 · A33–34 · `sc52a-focus-microscope/lesson.json` · scenes: `microscope`, `slide-prep`

**Show:** He picks the lowest lens: a wide, bright view, and the pollen is easy to find. Watching from the side, he brings the glass close. Then he looks in and moves the lens away until it is sharp.

| Step | Picture | Scene and settings | Tap | Start → end | Movement |
|---|---|---|---|---|---|
| guess | (the situation of the question) | `microscope` |  | `bench` |  |
| show1 | see Show | `microscope` | `lens` | `bench` → `wide` | `low` |
| show2 | see Show | `microscope` | `knob` | `wide` → `sharp` | `focus` |
| go1 | He makes the slide: one drop of water, the pollen, then the thin glass comes down slowly from one side. | `slide-prep` | `glass` | `ready` → `covered` | `lower` |
| go2 | He names the parts as he uses them: eyepiece, objective lenses, stage, knob, reflector. | `microscope` |  | `bench` → `named` | `parts` |
| go3 | He turns the reflector: the dark view gets bright. | `microscope` | `mirror` | `bench` → `bright` | `light` |
| go4 | The wrong way: he looks in and turns the lens down. It hits the glass and cracks it. | `microscope` |  | `wide` → `cracked` | `crash` |
| go5 | Two numbers stand on the lenses, 10× and 10×. They multiply: 100. | `microscope` |  | `bench` → `times` | `multiply` |
| go6 | Low and high side by side: a wide, bright picture and a narrow, darker one. | `microscope` |  | `sharp` → `both` | `both` |
| use | (the new case) | `microscope` `{"objective": 40}` |  | `bench` → `times` after the right answer | `multiply` |
| fresh | (one other case, only after a wrong answer) | `microscope` `{"objective": 4}` |  | `bench` → `wide` after the right answer | `low` |

## sc52b · Why does it move the wrong way?

Text S5-2b · M57 · A33–34 · `sc52b-upside-down/lesson.json` · scenes: `microscope-view`

**Show:** He pushes the slide right, and the pollen in the view goes left. He pushes it up, and the pollen goes down.

| Step | Picture | Scene and settings | Tap | Start → end | Movement |
|---|---|---|---|---|---|
| guess | (the situation of the question) | `microscope-view` `{"at": "centre", "push": "right"}` |  | `start` |  |
| show1 | see Show | `microscope-view` `{"at": "centre", "push": "right"}` | `slide` | `start` → `moved` | `push` |
| show2 | see Show | `microscope-view` `{"at": "centre", "push": "up"}` | `slide` | `start` → `moved` | `push` |
| go1 | The letter F lies on the stage. In the view it stands on its head and points the other way. | `microscope-view` `{"thing": "F"}` |  | `start` → `flipped` | `look` |
| go2 | The pollen is at the left edge of the view. He tries to bring it to the middle: he pushes the slide left, and the pollen goes right, into the middle. | `microscope-view` `{"at": "left", "push": "left"}` | `slide` | `start` → `moved` | `push` |
| use | (the new case) | `microscope-view` `{"at": "top", "push": "up"}` |  | `start` → `moved` after the right answer | `push` |
| fresh | (one other case, only after a wrong answer) | `microscope-view` `{"at": "right", "push": "right"}` |  | `start` → `moved` after the right answer | `push` |

## sc53 · Why does a fruit grow?

Text S5-3 · M61–63 · A35–36 · `sc53-pollination/lesson.json` · scenes: `bee-visit`, `luffa-bags`, `plant-year`

**Show:** He opens one bag, puts pollen on the pistil and closes it. Days run. That flower's base swells into a fruit with seeds. The other turns yellow and falls off.

| Step | Picture | Scene and settings | Tap | Start → end | Movement |
|---|---|---|---|---|---|
| guess | (the situation of the question) | `luffa-bags` |  | `bagged` |  |
| show1 | see Show | `luffa-bags` | `brush` | `bagged` → `dusted` | `pollen` |
| show2 | see Show | `luffa-bags` |  | `dusted` → `grown` | `days` |
| go1 | Before the flowers open, he puts a bag on each. A bee comes and can't get in. | `luffa-bags` | `bag` | `buds` → `bagged` | `bag` |
| go2 | He puts the bag back on after the pollen. | `luffa-bags` | `bag` | `dusted` → `closed` | `close` |
| go3 | Outside: a bee visits a male flower, gets yellow powder on its body and flies to a female flower. | `bee-visit` |  | `start` → `carried` | `carry` |
| go4 | The circle closes: the fruit opens, seeds fall, and a new plant grows. | `plant-year` |  | `dry` → `new` | `open` |
| use | (the new case) | `bee-visit` `{"bees": false}` |  | `start` → `after` after the right answer | `days` |
| fresh | (one other case, only after a wrong answer) | `bee-visit` `{"to": "male"}` |  | `start` → `after` after the right answer | `days` |

## sc61 · How does a person grow up?

Text S6-1 · M65 · A37–38 · `sc61-growing-up/lesson.json` · scenes: `life-line`

**Show:** He puts five pictures on a line: infancy, childhood, youth, adulthood, old age. As he slides along it, one person grows and changes.

| Step | Picture | Scene and settings | Tap | Start → end | Movement |
|---|---|---|---|---|---|
| guess | (the situation of the question) | `life-line` |  | `mixed` |  |
| show | see Show | `life-line` | `baby` | `mixed` → `ordered` | `order` |
| go1 | He stops at each picture and hears one thing about it. | `life-line` `{"stage": "infancy"}` |  | `one` → `visited` | `visit` |
| go2 | (goes with the words) | `life-line` `{"stage": "childhood"}` |  | `one` → `visited` | `visit` |
| go3 | (goes with the words) | `life-line` `{"stage": "later"}` |  | `one` → `visited` | `visit` |
| go4 | The line of one life ends in a new baby, and a second line starts. | `life-line` |  | `ordered` → `newline` | `next` |
| go5 | A baby plant and a kitten join the line. | `life-line` |  | `ordered` → `three` | `others` |
| go6 | Revisit the walking child; compare with infancy and reason about why stronger bones and muscles matter (M65, assessment A37–38). | `life-line` `{"stage": "childhood"}` |  | `one` → `visited` | `visit` |
| go7 | The second life line starts beside the adults. Compare growth of one person with reproduction starting a new life (M65). | `life-line` |  | `newline` |  |
| use | (the new case) | `life-line` `{"stage": "infancy", "words": false}` |  | `one` → `visited` after the right answer | `visit` |
| fresh | (one other case, only after a wrong answer) | `life-line` `{"stage": "childhood", "words": false}` |  | `one` → `visited` after the right answer | `visit` |

## sc62 · Why do children look like their parents?

Text S6-2 · M67, M70 · A39, A41 · use a drawn family, never real people · `sc62-inherit/lesson.json` · scenes: `family`

**Show:** A drawn family. He taps a feature of the child, and a line runs to the parent who has it too. Some lines go to the mother, some to the father.

| Step | Picture | Scene and settings | Tap | Start → end | Movement |
|---|---|---|---|---|---|
| guess | (the situation of the question) | `family` `{"child": "boy", "links": {"eyes": "mother"}}` |  | `plain` |  |
| show | see Show | `family` | `feature` | `plain` → `linked` | `trace` |
| go1 | He compares a boy with his mother and a girl with her father, one feature at a time. | `family` |  | `plain` → `paired` | `pairs` |
| go2 | He marks what is the same and what is different. | `family` |  | `plain` → `marked` | `mark` |
| go3 | The parents hold, feed and protect the small child. | `family` |  | `plain` → `cared` | `care` |
| use | (the new case) | `family` `{"child": "boy", "links": {"nose": "father", "hair": "mother"}}` |  | `plain` → `linked` after the right answer | `trace` |
| fresh | (one other case, only after a wrong answer) | `family` `{"child": "girl", "links": {"eyes": "father", "nose": "father", "hair": "mother"}}` |  | `plain` → `linked` after the right answer | `trace` |

## sc63 · What makes a body strong?

Text S6-3 · M69 · A40–44 · `sc63-strong-body/lesson.json` · scenes: `three-pillars`

**Show:** Three pillars hold up a building: food, sleep, exercise. He takes one away, and the building leans. He puts it back, and it stands.

| Step | Picture | Scene and settings | Tap | Start → end | Movement |
|---|---|---|---|---|---|
| guess | (the situation of the question) | `three-pillars` |  | `standing` |  |
| show1 | see Show | `three-pillars` `{"pillar": "food"}` | `pillar` | `standing` → `leaning` | `take` |
| show2 | see Show | `three-pillars` `{"pillar": "food"}` | `pillar` | `leaning` → `standing` | `back` |
| go1 | Food: a plate with milk, vegetables and fruit fills up the energy of a player. | `three-pillars` `{"pillar": "food"}` |  | `standing` → `inside` | `inside` |
| go2 | Sleep: at night small builders work on the body. | `three-pillars` `{"pillar": "sleep"}` |  | `standing` → `inside` | `inside` |
| go3 | Exercise: the heart beats, and the muscles get stronger from training to training. | `three-pillars` `{"pillar": "exercise"}` |  | `standing` → `inside` | `inside` |
| go4 | He plans one day for a player and puts in all three. | `three-pillars` |  | `standing` → `planned` | `plan` |
| use | (the new case) | `three-pillars` `{"pillar": "exercise"}` |  | `covered` → `leaning` after the right answer | `reveal` |
| fresh | (one other case, only after a wrong answer) | `three-pillars` `{"pillar": "food"}` |  | `covered` → `leaning` after the right answer | `reveal` |

## sc71 · How does a kitten start its life?

Text S7-1 · M73, M77 · A45 · `sc71-kittens/lesson.json` · scenes: `birth-or-egg`, `cat-family`

**Show:** The mother cat, then small kittens beside her. She cleans them and gives them milk. He runs time forward: they grow and look like their parents.

| Step | Picture | Scene and settings | Tap | Start → end | Movement |
|---|---|---|---|---|---|
| guess | (the situation of the question) | `cat-family` |  | `mother` |  |
| show1 | see Show | `cat-family` |  | `mother` → `kittens` | `birth` |
| show2 | see Show | `cat-family` | `mother` | `kittens` → `fed` | `feed` |
| go1 | Newborn kittens, very small, but already with the face of a cat. | `cat-family` |  | `kittens` → `close` | `look` |
| go2 | A kitten, a chick and a small fish: which one drinks milk from its mother? | `birth-or-egg` `{"animals": ["kitten", "chick", "fish"]}` |  | `cards` → `milk` | `milk` |
| go3 | (goes with the words) | `cat-family` | `kitten` | `kittens` → `grown` | `grow` |
| use | (the new case) | `birth-or-egg` `{"animals": ["dog"]}` |  | `cards` → `sorted` after the right answer | `sort` |
| fresh | (one other case, only after a wrong answer) | `birth-or-egg` `{"animals": ["camel"]}` |  | `cards` → `sorted` after the right answer | `sort` |

## sc72 · Why does a fish lay so many eggs?

Text S7-2 · M75, M79 · A45–47 · the numbers in the picture are only a picture, not a fact · `sc72-many-eggs/lesson.json` · scenes: `birth-or-egg`, `fish-eggs`

**Show:** Few eggs in open water: after the dangers pass, almost none are left. He adds many eggs: now many small fish swim on.

| Step | Picture | Scene and settings | Tap | Start → end | Movement |
|---|---|---|---|---|---|
| guess | (the situation of the question) | `fish-eggs` `{"eggs": "many"}` |  | `laid` |  |
| show1 | see Show | `fish-eggs` `{"eggs": "few"}` |  | `laid` → `after` | `dangers` |
| show2 | see Show | `fish-eggs` `{"eggs": "many"}` | `eggs` | `laid` → `after` | `dangers` |
| go1 | An egg close up: something moves inside, the egg opens, and a very small fish swims out. | `fish-eggs` |  | `egg` → `out` | `hatch` |
| go2 | Cat and fish side by side. The cat stays with a few babies. The eggs of the fish lie in open water. | `fish-eggs` |  | `laid` → `sides` | `sides` |
| go3 | (goes with the words) | `fish-eggs` `{"eggs": "many"}` |  | `laid` → `after` | `dangers` |
| use | (the new case) | `birth-or-egg` `{"animals": ["frog"]}` |  | `cards` → `sorted` after the right answer | `sort` |
| fresh | (one other case, only after a wrong answer) | `fish-eggs` `{"eggs": "three"}` |  | `laid` → `after` after the right answer | `dangers` |

## sc73 · How do we stop animals from disappearing?

Text S7-3 · M77–79 · A47–49 · Egypt's examples: Ras Mohammed and the White Desert · `sc73-nature-reserve/lesson.json` · scenes: `animal-line`, `birth-or-egg`, `egypt-map`

**Show:** A line of animals through time. No babies: the line stops. He puts a nature reserve around their home: babies are born safely, and the line goes on.

| Step | Picture | Scene and settings | Tap | Start → end | Movement |
|---|---|---|---|---|---|
| guess | (the situation of the question) | `animal-line` |  | `start` |  |
| show1 | see Show | `animal-line` |  | `start` → `stopped` | `time` |
| show2 | see Show | `animal-line` | `fence` | `threat` → `safe` | `protect` |
| go1 | He fills a table: cat, chicken, fish. How are they born? Where do they live? Who is like them? | `birth-or-egg` `{"animals": ["cat", "chicken", "fish"]}` |  | `cards` → `table` | `table` |
| go2 | Two groups grow. He puts the dog and the duck in the right one. | `birth-or-egg` `{"animals": ["dog", "duck"]}` |  | `cards` → `sorted` | `sort` |
| go3 | The map of Egypt: Ras Mohammed and the White Desert light up. | `egypt-map` `{"layer": "reserves"}` |  | `plain` → `shown` | `light` |
| use | (the new case) | `animal-line` `{"builders": true}` |  | `threat` → `safe` after the right answer | `protect` |
| fresh | (one other case, only after a wrong answer) | `birth-or-egg` `{"animals": ["camel", "snake", "frog"]}` |  | `cards` → `sorted` after the right answer | `sort` |

## sc81 · Is it sunny or cloudy?

Text S8-1 · M81 · A49 · **other pages give other numbers: see “Cloud numbers” in the science plan. No marked question about cloud numbers** · `sc81-sky-eight/lesson.json` · scenes: `sky-eight`

**Show:** A sky with 8 blocks. He adds clouds one by one, and the count goes up. From 0 to 6 the sign says sunny. At 7 it changes to cloudy. He adds rain: the sign says rain. He adds snow: the sign says snow. The count doesn't matter then.

| Step | Picture | Scene and settings | Tap | Start → end | Movement |
|---|---|---|---|---|---|
| guess | (the situation of the question) | `sky-eight` `{"skies": [{"covered": 3}]}` |  | `sky` |  |
| show1 | see Show | `sky-eight` `{"skies": [{"covered": 6}]}` | `cloud` | `clear` → `counted` | `fill` |
| show2 | see Show | `sky-eight` `{"skies": [{"covered": 6}]}` |  | `counted` → `wet` | `weather` |
| go1 | A sky that is half covered. Is it cloudy? The counter shows 4. | `sky-eight` `{"skies": [{"covered": 4}]}` |  | `sky` → `counted` | `count` |
| go2 | Two skies beside each other, 6 and 7. | `sky-eight` `{"skies": [{"covered": 6}, {"covered": 7}]}` |  | `sky` → `counted` | `count` |
| go3 | Two parts covered and rain. Two parts covered and snow. | `sky-eight` `{"skies": [{"covered": 2, "fall": "rain"}, {"covered": 2, "fall": "snow"}]}` |  | `sky` → `counted` | `count` |
| go4 | White clouds and dark clouds. | `sky-eight` `{"skies": [{"covered": 6, "tone": "white"}, {"covered": 6, "tone": "dark"}]}` |  | `sky` → `coloured` | `colors` |
| talk | (no question is marked) | `sky-eight` `{"skies": [{"covered": 0}]}` |  | `sky` |  |

## sc82 · Which way are the clouds going?

Text S8-2 · M83, M85 · A50–52 · `sc82-cloud-way/lesson.json` · scenes: `cloud-watch`

**Show:** A cloud alone in the sky: hard to tell. He puts a tower under it and lets 15 minutes pass. The cloud has moved to the other side of the tower.

| Step | Picture | Scene and settings | Tap | Start → end | Movement |
|---|---|---|---|---|---|
| guess | (the situation of the question) | `cloud-watch` `{"mark": "none"}` |  | `alone` |  |
| show1 | see Show | `cloud-watch` | `mark` | `alone` → `passed` | `wait` |
| show2 | see Show | `cloud-watch` |  | `passed` → `eastward` | `east` |
| go1 | He holds a compass and finds west and east before he looks up. | `cloud-watch` | `compass` | `alone` → `found` | `compass` |
| go2 | Three pictures, 15 minutes apart. The cloud is left of the tower, above it, then right of it. | `cloud-watch` |  | `alone` → `three` | `three` |
| go2a | Hold the three observations; identify the fixed reference point and explain the causal role of wind and the conditional next prediction (M83; A50–52). | `cloud-watch` |  | `three` |  |
| go3 | He takes a passing car as his fixed point: the result makes no sense. | `cloud-watch` `{"mark": "car"}` |  | `alone` → `passed` | `wait` |
| go4 | Rain clouds stand west of the pitch, then above it. | `cloud-watch` `{"cloud": "rain", "mark": "pitch"}` |  | `west` → `here` | `arrive` |
| use | (the new case) | `cloud-watch` `{"mark": "palm"}` |  | `above` → `right` after the right answer | `next` |
| fresh | (one other case, only after a wrong answer) | `cloud-watch` `{"mark": "flagpole"}` |  | `choose` → `tested` after the right answer | `test` |

## sc83 · How do we know tomorrow's weather?

Text S8-3 · M87 · A53 · `sc83-forecast/lesson.json` · scenes: `satellite`

**Show:** A satellite picture with white clouds west of Egypt. He moves the time forward, and the clouds move east over the pitch. Then a picture with a clear west: the pitch stays sunny.

| Step | Picture | Scene and settings | Tap | Start → end | Movement |
|---|---|---|---|---|---|
| guess | (the situation of the question) | `satellite` |  | `blank` |  |
| show1 | see Show | `satellite` |  | `now` → `spotted` | `spot` |
| show2 | see Show | `satellite` | `clouds` | `now` → `later` | `time` |
| go1 | A satellite high above the Earth takes the picture. | `satellite` |  | `space` → `now` | `orbit` |
| go2 | Two pictures at different times. He draws an arrow from the old place of the clouds to the new one. | `satellite` | `clouds` | `now` → `arrow` | `arrow` |
| go3 | He adds the wind. | `satellite` |  | `arrow` → `forecast` | `wind` |
| go4 | Clouds in the east instead. | `satellite` `{"clouds": "east"}` |  | `now` → `later` | `time` |
| go5 | Extra, from the book (M89): weather radar shows where it rains right now and how hard. | `satellite` |  | `now` → `radar` | `radar` |
| use | (the new case) | `satellite` |  | `closer` → `later` after the right answer | `arrive` |
| fresh | (one other case, only after a wrong answer) | `satellite` `{"clouds": "here"}` |  | `now` → `later` after the right answer | `time` |

## sc92 · Why is a cold glass wet outside?

Text S9-2 · M95, M97 · A56–57 · `sc92-cold-glass/lesson.json` · scenes: `cold-glass`, `desert-night`

**Show:** He marks the water level. Time runs: drops grow on the outside, but the mark shows that nothing leaked. The drops come out of the air.

| Step | Picture | Scene and settings | Tap | Start → end | Movement |
|---|---|---|---|---|---|
| guess | (the situation of the question) | `cold-glass` `{"count": 1}` |  | `wet` |  |
| show1 | see Show | `cold-glass` `{"count": 1}` | `level` | `dry` → `marked` | `mark` |
| show2 | see Show | `cold-glass` `{"count": 1}` |  | `dry` → `wet` | `time` |
| go1 | A glass with ice and a glass without. Only the cold one gets drops. | `cold-glass` |  | `dry` → `wet` | `time` |
| go2 | The dots from the last lesson float in the air. They touch the cold glass, slow down and join into a drop. | `cold-glass` `{"count": 1}` |  | `wet` → `joined` | `join` |
| go3 | An arrow in two directions: water to vapor, vapor to water. | `cold-glass` `{"count": 1}` |  | `wet` → `arrows` | `arrows` |
| go4 | Extra, from the book's Nile pages (M102): a cold night in the desert, small drops on a plant. | `desert-night` |  | `evening` → `dew` | `night` |
| use | (the new case) | `cold-glass` `{"count": 1, "thing": "window"}` |  | `wet` → `joined` after the right answer | `join` |
| fresh | (one other case, only after a wrong answer) | `cold-glass` `{"thing": "can"}` |  | `wet` → `joined` after the right answer | `join` |

## sc93 · Where does water travel?

Text S9-3 · M99–101 · A58–62 · `sc93-water-cycle/lesson.json` · scenes: `egypt-map`, `puddle`, `water-cycle`

**Show:** He follows one drop. The sun warms the sea, and the drop goes up as vapor. It cools into a cloud, falls as rain, runs down a river and is back in the sea.

| Step | Picture | Scene and settings | Tap | Start → end | Movement |
|---|---|---|---|---|---|
| guess | (the situation of the question) | `water-cycle` |  | `river` |  |
| show | see Show | `water-cycle` | `drop` | `sea` → `round` | `trip` |
| go1 | Stop one, the sea: the sun warms it, and vapor rises. He turns the sun down: less and less vapor rises, but a little still does. The clouds slowly get thinner. | `water-cycle` | `sun` | `round` → `thin` | `lowsun` |
| go2 | The vapor again, close up, as in the puddle lesson. | `puddle` |  | `wet` → `smaller` | `rise` |
| go3 | Stop two, high in the sky: it is cold, and the vapor turns into tiny drops. | `water-cycle` |  | `vapor` → `cloud` | `cool` |
| go4 | Stop three, the land: rain falls, and rivers carry it to the sea. | `water-cycle` |  | `cloud` → `rained` | `rain` |
| go5 | He takes one piece out, for example the rain. The river gets lower, day by day. | `water-cycle` | `rain` | `round` → `low` | `norain` |
| go6 | Extra, from the book's Nile pages (M103): the rain that falls on the high mountains of Ethiopia runs down to Egypt. | `egypt-map` `{"layer": "nile"}` |  | `plain` → `shown` | `flow` |
| use | (the new case) | `water-cycle` |  | `cloud` → `backtrack` after the right answer | `back` |
| fresh | (one other case, only after a wrong answer) | `water-cycle` |  | `river` → `risen` after the right answer | `home` |
