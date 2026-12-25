# Nile City — Grade Five Mathematics, Term One explanation plan

Design handoff, not implementation • 24 December 2026 • English • **Checked against the books on 24 December: see “What the check changed” at the end. This plan is evidence and history. The words that count are the finished explanations and the `lesson.json` files; the scenes follow `handoff/scene-contracts/README.md`. The explanations for the child are in `handoff/explanations/`.**

## Coverage and evidence
Current main 21c8266 has 37 Learn Mode lessons, all Arabic or Social Studies. No Maths lessons or Maths revision bank is integrated. The Grade 5 Ministry English Maths textbook (Begoodboy: grade-5/mathematics/B02-ministry-mathematics-grade-5-term-1-english.pdf, image-reviewed scratch transcription) contains 46 lessons in six units. P refers to physical PDF page; printed page = P−8. The assessment book A01 has unit opening pages P5,21,32,36,43,62; the A01 column gives the pages of each explanation. Use it as practice, not a school exam scope or key.

School evidence: Grade 5 updates.json contains Oct 15 exam U1 all+U2L1–3; Oct 31 quiz U2L4 through GCF; Nov 14 U2 concept2+U3; Nov 21 U3+U4L1; Dec 13 announcement for Dec14 U5 concept1. No midyear revision sheet found. But there are real school questions, in `grade-5/mathematics/`: the October revision sheet (R02), the October monthly tests with printed answers on P5 (R01), the November revision sheet (R03) with model answers (M02), and solved assessment pages (M01). Take a lesson's school question from these, and work every answer out again first: M02 has two wrong ones (see the end). U5 concept2 and U6 are provisional exam coverage; all full-term lessons are included for preparation.

## Teaching contract
One concept per visual explanation, as long as the idea needs (owner, 24 December; this replaces three screens and two minutes): (1) an unscored puzzle/guess; (2) learner manipulates the model and sees the cause; (3) a new case, one fresh retry after a mistake, then a visual explanation. Next-day recall. Matching game door only after source-verified school questions. No quiz rewards in Learn Mode. Existing games are thematic hooks, not proof of Maths implementation. All computations below are source-number teaching demonstrations or explicitly proposed variants, not school-provided keys.

**New cases:** the questions for the child (Try, Fresh, Another day) in `handoff/explanations/` win over the ones in this plan, because some here repeat the example that was just explained.

## 36 explanations covering all 46 textbook lessons

| ID and title | Source | A01 | Puzzle → visual change → new case | Misconception / game hook |
|---|---|---|---|---|
| MA01 Read a tiny piece | U1L1 P11–14 | P5 | Guess thousandths in 0.875; zoom whole→tenths→hundredths→thousandths, set digits 8/7/5; identify hundredths 7 in 1.27. | Same whole; proposed Decimal Workshop / Egypt Craft. |
| MA02 Move the digits, not the point | U1L2 P15–18 | P6 | 3,615×10; slide digit tokens left, placeholder zero; reverse with ÷10. New case with a decimal (P17): 6.5×10=65, 345÷10=34.5. | “Just add a zero” (6.5→6.50) changes nothing; the point stays, the digits move; Decimal Workshop. |
| MA03 One number, different pieces | U1L3 P19–22 | P7 | Book puzzle (P22): Tahani reads 16.3 as “sixteen and three tenths”, Samir as “sixteen and thirty hundredths”. Who is right? Both: exchange 3 tenths for 30 hundredths. Then 12.42 = 10+2+0.4+0.02; 34.527 =34+0.5+0.02+0.007. | Value stays same; Egypt Craft. |
| MA04 Which is bigger? | U1L4 P23–24 | P9–10 | Compare 38.80 vs 38.8 on equal grids; then 10.1 vs 10.011 on number line. | Compare first differing place, not string length; proposed Decimal Race / Penalty. |
| MA05 Closest landing | U1L5 P25–27 | P10–11 | 50.90 nearest whole; move marker, reveal midpoint →51. New 15.36 →15. The book also asks for tenths and hundredths (P26): 3.54→3.5, midpoint 3.55; 1.277→1.28, midpoint 1.275. | Select rounding place explicitly; Decimal Race. |
| MA06 Estimate without exact work | U1L6+L9 P28–29,42–44 | P11–12, 17 | 2.361+3.783 near 6 or 60? Round 2+4≈6; new 29.98−11.99≈18, then show the exact 17.99 beside it. | Estimate≠exact; Nile Diner. |
| MA07 Combine same-size parts | U1L7 P30–36 | P13–14 | 0.13+0.23 on hundred grids =0.36; 0.97+0.42 regroup 100 hundredths→1 whole =1.39. | Align decimal places; Nile Diner. |
| MA08 Break one piece into ten | U1L8+L10 P37–41,45–47 | P15, 18 | 0.1−0.09: trade 1 tenth for 10 hundredths, remove 9, 0.01 is left; then 0.2−0.05=0.15 (P40); new 5 hundredths−24 thousandths=26 thousandths. | Trade before subtracting; Nile Diner. |
| MA09 Follow what the story asks | U1L11 P48–50 | P19 | One bridge is 67.3 m wide, the other is 11.7 m thinner (P48). How wide is the other? 67.3−11.7=55.6 m. 55.6 is its width, not the difference; compare bars vs total. Source P49 fish masses 53.25+46.8=100.05kg. | Relationships not keywords; avoid questionable source geography; Nile Diner / Rescue Egypt. |
| MA10 Is it equal? | U2L1 P52–54 | P21 | 180+x=275 vs expression; balance bars, x=95 is the difference between the two lengths; fresh case sorts equation, expression or neither, as the book does. 3.5+2.456=2.5+3.456 is an equation without a letter (P54). | Equals means equal value; proposed Code Lock. |
| MA11 Find the missing piece | U2L2 P55–56 | P22 | 8.23+p=10.24; remove known portion, p=2.01; T−2.45=0.26→T=2.71; substitute. | Check both sides; Code Lock. |
| MA12 Build equation from story | U2L3 P57–58 | P23 | 12.5 and9.17 difference, choose gap not total21.67; gap3.33; garden bed 10 m, 3.5 m known→6.5 m (the book's own problem, P57). | Variable role, not keyword; Nile Diner/garden. |
| MA13 Split until nothing else splits | U2L4 P59–61 | P25 | Equal factor-pair rows for 24; compare trees 2×2×2×3; 18→2×3×3. | 1 not prime/composite; Factor Factory/Egypt Craft. |
| MA14 Biggest equal piece | U2L5 P62–63 | P26 | Groups fit 20 and 28, shared factors 1,2,4, GCF 4; then the book's way, factor trees: 20=2×2×5, 28=2×2×7, shared 2×2. Its example: 42 and 28→14 (P63); fresh 16 LE,12 LE tickets maximum equal cost4. | Multiplicity of factors; Factor Factory. |
| MA15 Two clocks meet | U2L6–7 P64–69 | P27 | Hop 6 and9 from common start →first positive common stop18; new 3 and8→24. | Not zero or arbitrary schedules; Rhythm Runner/Rescue Egypt. |
| MA16 Split or meet? | U2L8 P70–71 | P31 | 12,8 equal groups GCF4 vs recurring steps LCM24; new 9,12→3 vs36. | Same pair different objective; Factor Factory/Rhythm Runner. |
| MA17 Everything in rectangle | U3L1–2 P73–79 | P32 | Split 234×27 into 200+30+4 by20+7, add source partial products→6,318; error analysis 206×45→9,270: the printed work splits 206 as 200+60+0, right is 200+0+6. | A zero holds a place; keep the printed error as error analysis; Area Builder/Egypt Craft. |
| MA18 One row means tens | U3L3–4 P80–85 | P33, 35 | 45×37 =315+1,350=1,665; 357×36 →2,142+10,710=12,852. | Second row ×30, estimate first; Area Builder. |
| MA19 Plan a big order | U3L5 P86–87 | P35 | Source 402+753 kebabs at83g→95,865g; 170g each of 3 ingredients ×18→9,180g. | Group count and units; Nile Diner. |
| MA20 Find missing side | U4L1 P89–90 | P36 | 2,207÷7, combine 7×300,10,5 gives2,205, leftover2; quotient315 R2. Fresh 1,625÷13=125. | Remainder separate; Area Builder. |
| MA21 Find sensible quotient | U4L2 P91–92 | P37 | 5,814÷47 estimate with 6,000÷50≈120, then the exact 123 R33 to show the estimate was sensible; benchmark5,600÷70=80. | Estimate not unique; Rescue Egypt logistics. |
| MA22 Divide then check | U4L3–4 P93–96 | P39–40 | 1,376÷43=32 via chunks30+2; check 43×32; fresh 200÷17=11 R13, reconstruct 200. Error analysis (P95): Ayman writes 8,858÷43=26; right is 206. | The missing zero in the quotient; remainder < divisor; Packing Yard/Nile Diner. |
| MA23 What happens to leftovers? | U4L5 P97–98 | P41 | 140 servings, 12/tray→11 full+8, need12th; 10 pieces ÷4 children →2 each &2 remain. The lesson is about problems with several steps, so add the textile factory (P97): silk 6,700 m, wool 3,200 m, total 21,550 m. | Context determines remainder; do not stop after the first step; Packing Yard. Source long-division typo retained in transcript. |
| MA24 Ten times means different place | U5L1 P100–102 | P43 | 15.2cm pencil ×10→152cm, ×100→1,520cm; then ×0.1→1.52cm (P102). New 7.4×0.01=0.074; the lesson also covers 0.001. | Scale units, not arbitrary point move; Decimal Workshop. |
| MA25 A few tenths several times | U5L2 P103–104 | P44 | Four 0.3 jumps→1.2; new0.35×5→1.75; connect vertical calculation. | Number line covers actual product; Nile Diner. |
| MA26 Piece of a piece | U5L3–4 P105–108 | P45, 47–48 | Shade 3 columns and4 rows on hundred grid, 0.3×0.4=0.12; 1.3×6.8 expand 6+0.8+1.8+0.24=8.84. | Mixed decimal area vs simple intersection; split scene if >2min; Area Builder. |
| MA27 Put decimal where quantity belongs | U5L5–6 P109–112 | P48–49 | 43×18=774 vs4.3×0.18=0.774; factors scaled10 &100. Place the point (P109): 5.8×7.4=42.92. New 42.16×3.4=143.344; 7.184×6.3=45.2592. | Estimate supports, does not prove exact product; no truncation; Decimal Workshop. |
| MA28 Same length, new unit | U5L7–8 P113–117 | P53–54 | 3.648kg vs3,648g same mass; 142cm=1.42m. | Keep dimensions separate; Measure Match/Egypt Craft. |
| MA29 Put units together first | U5L9 P118–119 | P55 | Computer mass2kg+600g+0.03kg+1750g =4.38kg; juice1L−320mL−0.25L=0.43L. | Convert to common unit; Nile Diner. |
| MA30 Divide to shrink—or make more groups | U5L10–11 P120–123 | P57–58 | 2,500÷0.1 →25,000 tenths, contrast÷100→25; 357cm=3.57m with ×0.01 or÷100. | Divide not always smaller; Decimal Workshop/Measure Match. |
| MA31 Share remainder too | U5L12 P124–125 | P59 | 150m÷40→3m each then share10m as0.75m more=3.75m; 20L÷50=0.4L. | Continuous divisible quantities vs discrete pieces; Nile Diner. |
| MA32 Make divisor whole, both sides | U5L13 P126–127 | P61 | 26.4÷2.2 scale both ×10→264÷22=12; source error analysis 77.43÷0.3→774.3÷3=258.1, not7.743÷3. | Common scaling preserves group count; Measure Match/Packing Yard. |
| MA33 Follow operation route | U6L1 P129–130 | P62 | 300.53−11.04×0.2÷0.01+13.07; ×→2.208, ÷→220.8, subtract→79.73, add→92.8; source35×0.1+89.14÷0.1=894.9. | Equal precedence left-to-right; Route Builder/Rescue Egypt. |
| MA34 Brackets change machine | U6L2 P131–133 | P63 | Compare source10×4−3=37 vs proposed10×(4−3)=10; proposed15÷3+2=7 vs15÷(3+2)=3. | Do bracketed group first, optional nested source example; Route Builder. |
| MA35 Write instructions as expression | U6L3 P134–135 | P65 | Source subtract3.1 from4.62 then ×2→3.04; weekly savings 1,000+4×(50+30)=1,320. | Equivalent valid expressions accepted; Route Builder/Nile Diner. |
| MA36 Find growth rule | U6L4 P136–139 | P66 | Plus-shaped tile counts5,9,13, add four tips each stage→17, rule 4n+1, stage 10 has 41; table 1..5→8,16,24,32,40, rule 8n. Error analysis (P139): input 28, output 4. Yahia says n×7, Walid says n÷7. The rule must turn the input into the output, so n÷7. | Reading the rule backwards, from output to input; Pattern Builder/Egypt Craft. |

## Build order and verification
Start with MA07 decimal regrouping, MA16 GCF vs LCM, MA28 metric measurements (distinct mechanics), then MA17/18/22 and the rest. Split MA26 if a single two-minute explanation becomes crowded. Mark U5 concept2 and U6 provisional exam coverage. Artwork 560×300, place-value chips/bars/grids, touch controls ≥44px, reduced-motion static start/end with the same causal result. The engine takes Maths: tried on 24 December, see the end. Add a real school-question route only after authoritative question/key is available, no invented Arabic labels. Child receives visual feedback and exactly one fresh retry, then later recall. No source answers invented or silently corrected. No repo or recording changes.

## What the check changed (24 December)
Checked with the textbook, the assessment book and the school's sheets in Begoodboy. All 46 lessons are covered, all page ranges are right, and 41 calculations were worked out again: all correct.

**Corrected**
- MA09: 55.6 m is the width of the second bridge, not the difference.
- MA36: P139 is not a conflicting rule. It is an error-analysis task, and now the lesson's main mistake to beat.
- MA12 and MA24: the garden bed is the book's own problem; 25×0.1 is not in the book and gave way to the book's pencil.
- MA02, 03, 05, 06, 08, 10, 14, 17, 21, 22, 23, 27: the book's own case, number or mistake was missing.

**Wrong in the school's November model answers (M02 P3). Never copy them.**
- Q25, greatest common factor of 2 and 3: 6 is circled. Right is 1. (6 is the least common multiple.)
- Q27, “common multiple of all numbers”: 1 is circled. Of the choices, only 0 is a multiple of every number.

**The engine takes Maths and Science.** In a throwaway copy, `ma` and `sc` were added to `subjects` in `g5t1/pack.json`, with one copied sample lesson each. Both builds ran. `lessontest.py` passed for both at phone and laptop size, on the right and the wrong path. The menu showed both headings, with no page errors. Exam Mode left both subjects out, because they have no exam pages. Not tried: tablet sizes and real devices. So a lesson needs only its subject in `pack.json` and its own folder (`midterm/packs/LESSONS.md`).
