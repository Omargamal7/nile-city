export const meta = {
  name: 'challenge-storyboards',
  description: 'Four independent reviewers challenge the two explanation storyboards, then a fifth writes the final versions',
  phases: [
    { title: 'Review', detail: 'child view, Arabic teacher, primary teacher, game animator, working separately' },
    { title: 'Final', detail: 'one editor compares, rejects weak criticism with a reason, writes the final storyboards' },
  ],
}

const W = '/tmp/claude-0/s/708339097026/scratchpad/wf1'
const REPO = '/home/user/repo'

const LEARNER = 'The learner is about ten years old. He thinks in English, his strongest language. He is weak in school Arabic. He gets bored easily. He likes football and building things. Nothing else about him is known, so write the word assumption whenever you go beyond this.'

const RULES = 'RULES FOR YOU\n' +
  '- Read only. Do not change, build, zip, commit or create anything inside ' + REPO + ', even though the project instructions mention building and ZIP files. Somebody else does that.\n' +
  '- Work alone. Do not open ' + REPO + '/handoff/review/decisions-log.md, ' + REPO + '/handoff/review/claude-review.md, or another reviewer\'s folder (' + W + '/tmp-*, except your own). Your view is only useful if it is your own.\n' +
  '- Keep the project private. Never send anything about the project, the family or the learner to an outside service. If you search the web, use general questions only.\n' +
  '- Built HTML files are mostly encoded sound. Never read them whole. Search inside them instead.\n' +
  '- No guessing. Every claim needs evidence: a file, a page, a test you ran or a source with its link. If you cannot confirm something, write uncertain.\n' +
  '- Be hard on the draft. Problems found now are cheap. But do not invent problems: an empty list is a fine answer.\n' +
  '- Write plain English with short sentences. Use he for the learner, as the project files do. Do not write any child\'s name or school\'s name.\n'

const LIMITS = 'THE OWNER\'S FIXED LIMITS (you may not argue with these)\n' +
  '1. The explanations are pure explanation and come before the 15 games. They must not become a 16th game: no scores, streaks, levels, coins, collectable characters or rooms.\n' +
  '2. The core idea takes 3 screens or fewer and about 2 minutes, before the matching game.\n' +
  '3. They are animated, and every movement teaches something.\n' +
  '4. He cannot get through by guessing.\n' +
  '5. The Arabic is taught gradually.\n' +
  '6. They lead to him writing the school answer himself. The school question and the next-day check come after the game, not inside the explanation.\n' +
  '7. Cut anything that does not teach the one idea. You must give a cut list, even if it is short.\n' +
  '8. Everything works offline, by touch, on a phone and a tablet, with an equally clear still version for people who switch motion off.\n' +
  '9. The revision sheet and its key come first for exam wording. The answer guide is a supporting reference only. Climate is explained as the average over many years, but his written answer keeps the sheet\'s wording.\n'

const FILES = 'FILES\n' +
  '- The draft you are reviewing: ' + REPO + '/handoff/review/method-and-storyboards-draft.md (read all of it)\n' +
  '- Pictures of the working test scene for the middle screen of each lesson: ' + W + '/test-scene-pictures.png\n' +
  '- The printed Arabic sheet, page 18, as a picture: ' + W + '/ar-sheet-18.png (full PDF: ' + REPO + '/midterm/Arabic.pdf, 33 pages, no key exists)\n' +
  '- The printed Social Studies sheet, pages 6 and 7: ' + W + '/ss-sheet-6.png and ' + W + '/ss-sheet-7.png. Its key: ' + W + '/ss-key-6.png and ' + W + '/ss-key-7.png\n' +
  '- The answer guide to the Ministry book (supporting reference only): ' + REPO + '/handoff/reference/Grade-5-Social-Studies-Answer-Guide.pdf, its rules in ' + REPO + '/handoff/reference/README.md, and pictures of the climate pages: ' + W + '/guide-book-p28-29.png, ' + W + '/guide-book-p33-35.png, ' + W + '/guide-book-p36-37.png\n' +
  '- The teaching plan: ' + REPO + '/ROADMAP.md (eight steps, two pilot briefs, four gaps)\n' +
  '- What the learner has today: ' + REPO + '/midterm/pilot/lines.txt (English narration), ' + REPO + '/midterm/pilot/arabic.txt (Arabic narration), ' + REPO + '/midterm/pilot.js (screens)\n' +
  '- The matching games, without sound files: ' + W + '/kit-room-and-word-mine.html, ' + W + '/plural-crafting.html, ' + W + '/penalty-shootout.html, ' + W + '/match-weather.html\n'

const FINDING = { type: 'object', additionalProperties: false, required: ['where', 'problem', 'evidence', 'severity', 'fix', 'confidence'], properties: {
  where: { type: 'string', description: 'lesson and screen' }, problem: { type: 'string' }, evidence: { type: 'string', description: 'file, page, test or source. Or the word uncertain' },
  severity: { type: 'string', enum: ['blocker', 'important', 'minor'] }, fix: { type: 'string', description: 'the smallest change that fixes it' }, confidence: { type: 'string', enum: ['high', 'medium', 'low'] } } }
const WHATWHY = { type: 'object', additionalProperties: false, required: ['what', 'why'], properties: { what: { type: 'string' }, why: { type: 'string' } } }
const list = (items) => ({ type: 'array', items })
const str = (description) => description ? { type: 'string', description } : { type: 'string' }

const CHILD = { type: 'object', additionalProperties: false, required: ['screens', 'told_a_friend', 'written_answers', 'tap_only_runs', 'top_problems', 'cuts', 'keep', 'limits_of_this_review'], properties: {
  screens: list({ type: 'object', additionalProperties: false, required: ['screen', 'my_answer_before_reading_on', 'how_i_chose', 'where_i_got_lost', 'where_i_got_bored', 'words_i_did_not_get', 'best_moment'], properties: {
    screen: str(), my_answer_before_reading_on: str(), how_i_chose: str('understood, half understood, or guessed, and why'), where_i_got_lost: str('empty if not'), where_i_got_bored: str('empty if not'), words_i_did_not_get: list(str()), best_moment: str('empty if none') } }),
  told_a_friend: list({ type: 'object', additionalProperties: false, required: ['lesson', 'what_i_would_say', 'is_it_the_idea'], properties: { lesson: str(), what_i_would_say: str(), is_it_the_idea: str('step out of the role and judge honestly') } }),
  written_answers: list({ type: 'object', additionalProperties: false, required: ['question', 'what_i_would_write', 'what_i_copied_and_what_i_understood'], properties: { question: str(), what_i_would_write: str(), what_i_copied_and_what_i_understood: str() } }),
  tap_only_runs: list({ type: 'object', additionalProperties: false, required: ['way_of_tapping', 'how_far_it_gets', 'what_the_parent_would_wrongly_think'], properties: { way_of_tapping: str(), how_far_it_gets: str(), what_the_parent_would_wrongly_think: str() } }),
  top_problems: list({ type: 'object', additionalProperties: false, required: ['where', 'kind', 'problem', 'fix', 'confidence'], properties: { where: str(), kind: { type: 'string', enum: ['lost', 'bored', 'guessing'] }, problem: str(), fix: str(), confidence: { type: 'string', enum: ['high', 'medium', 'low'] } } }),
  cuts: list(WHATWHY), keep: list(WHATWHY), limits_of_this_review: str() } }

const ARABIC = { type: 'object', additionalProperties: false, required: ['rows', 'grammar_claims', 'findings', 'school_answer_check', 'differences_between_guide_and_key', 'recordings_a_person_must_hear', 'cuts', 'keep', 'summary'], properties: {
  rows: { type: 'array', minItems: 56, items: { type: 'object', additionalProperties: false, required: ['no', 'phrase', 'status', 'where_on_sheet', 'vowel_marks', 'note', 'needs_a_person'], properties: {
    no: { type: 'integer' }, phrase: str(), status: { type: 'string', enum: ['on the sheet', 'teaching example, correct', 'uncertain', 'wrong'] }, where_on_sheet: str('page and item, or not on the sheet'), vowel_marks: str('correct, or exactly which mark is wrong or doubtful'), note: str(), needs_a_person: { type: 'boolean' } } } },
  grammar_claims: list({ type: 'object', additionalProperties: false, required: ['claim', 'where', 'verdict', 'evidence', 'fix'], properties: { claim: str(), where: str(), verdict: { type: 'string', enum: ['correct', 'correct but incomplete', 'misleading', 'wrong', 'uncertain'] }, evidence: str('with a link when it is a grammar rule'), fix: str('empty if none') } }),
  findings: list(FINDING), school_answer_check: str('Would an Egyptian Grade 5 teacher accept the two Arabic model lines and the two weather lines as full answers? Short form against long form. Say what is evidence and what is judgement'),
  differences_between_guide_and_key: list({ type: 'object', additionalProperties: false, required: ['topic', 'sheet_key', 'guide', 'note'], properties: { topic: str(), sheet_key: str(), guide: str(), note: str() } }),
  recordings_a_person_must_hear: list(WHATWHY), cuts: list(WHATWHY), keep: list(WHATWHY), summary: str() } }

const TEACHER = { type: 'object', additionalProperties: false, required: ['does_it_teach_the_idea', 'can_he_write_it_himself', 'roadmap_steps', 'findings', 'cuts', 'keep', 'what_to_ask_in_the_trial', 'summary'], properties: {
  does_it_teach_the_idea: list({ type: 'object', additionalProperties: false, required: ['lesson', 'verdict', 'why', 'wrong_ideas_he_could_leave_with'], properties: { lesson: str(), verdict: { type: 'string', enum: ['yes', 'partly', 'no'] }, why: str(), wrong_ideas_he_could_leave_with: list(str()) } }),
  can_he_write_it_himself: list({ type: 'object', additionalProperties: false, required: ['question', 'verdict', 'what_he_would_probably_write', 'which_step_is_missing', 'smallest_fix'], properties: { question: str(), verdict: { type: 'string', enum: ['yes', 'partly', 'no'] }, what_he_would_probably_write: str(), which_step_is_missing: str(), smallest_fix: str() } }),
  roadmap_steps: list({ type: 'object', additionalProperties: false, required: ['step', 'arabic_lesson', 'weather_lesson'], properties: { step: str(), arabic_lesson: str('good, weak or missing, and why'), weather_lesson: str('good, weak or missing, and why') } }),
  findings: list(FINDING), cuts: list(WHATWHY), keep: list(WHATWHY), what_to_ask_in_the_trial: list(str()), summary: str() } }

const ANIMATOR = { type: 'object', additionalProperties: false, required: ['movements', 'tests_i_ran', 'findings', 'phone_and_offline', 'still_version', 'cuts', 'keep', 'build_notes', 'summary'], properties: {
  movements: list({ type: 'object', additionalProperties: false, required: ['screen', 'movement', 'what_it_teaches', 'verdict', 'change'], properties: { screen: str(), movement: str(), what_it_teaches: str('or: nothing'), verdict: { type: 'string', enum: ['keep', 'change', 'cut'] }, change: str('empty if none') } }),
  tests_i_ran: list({ type: 'object', additionalProperties: false, required: ['test', 'result'], properties: { test: str(), result: str() } }),
  findings: list(FINDING), phone_and_offline: str(), still_version: str(), cuts: list(WHATWHY), keep: list(WHATWHY), build_notes: list(str()), summary: str() } }

const childPrompt = 'Play a ten-year-old boy who is trying two short lessons on a phone.\n\n' + LEARNER + '\n\n' +
  'You are a stand-in, not the real child. Your findings are guesses that the family will test with him.\n\n' +
  'HOW TO PLAY\n' +
  '- Open these files one at a time, in this order, with the Read tool: ' + ['A1-look', 'A1-next', 'A2-look', 'A2-next', 'A3-look', 'A3-next', 'A3-end', 'A4-look', 'B1-look', 'B1-next', 'B2-look', 'B2-next', 'B3-look', 'B3-next', 'B4-look'].map(f => W + '/child/' + f + '.txt').join(', ') + '.\n' +
  '- Each look file ends with STOP. Decide what you would say and tap BEFORE you open the next file, and report that first answer. Never go back to improve it.\n' +
  '- After A2-next and after B2-next you may look at the picture ' + W + '/test-scene-pictures.png.\n' +
  '- Do not open any other file of the project. Not the storyboards, not the review, not the sheets. They would give you the answers.\n' +
  '- Be weak in Arabic for real. You read it slowly, letter by letter. You know some everyday words. You do not know grammar words. Do not use what you, the reviewer, know about Arabic grammar. If he would guess, guess.\n' +
  '- Be honest about boredom. He has seen many school apps. He notices when something is a quiz with a football on it, when he waits for a voice, when the same thing happens twice, and when a grown-up has tried to be fun.\n\n' +
  'THEN PLAY A SECOND TIME WITHOUT THINKING. Try to get through both lessons only by tapping, without reading or listening: always the first choice, always the last choice, whatever is quickest. Say how far each way gets and what a parent would wrongly believe afterwards.\n\n' +
  'THEN STEP OUT OF THE ROLE and list where he gets lost, where he gets bored and where he gets through by guessing. Give a cut list: anything that does not help him get the one idea. Say what each lesson\'s one idea seems to be, from what you lived through.\n\n' +
  RULES

const arabicPrompt = 'You are an experienced Arabic teacher for Grade 5 in Egypt. Check every word, every vowel mark and every grammar claim in two short lessons. Flag anything uncertain.\n\n' + LEARNER + '\n\n' + LIMITS + '\n' + FILES +
  '- Every Arabic phrase in the draft, numbered 1 to 56: ' + W + '/arabic-list.md\n\n' +
  'WHAT TO DO\n' +
  '1. Look at the printed pages as pictures, not as extracted text. Extracted Arabic text loses letters.\n' +
  '2. Give a verdict row for each of the 56 phrases, in order, none left out. Say whether it is on the printed sheet (page and item), a correct teaching example, uncertain, or wrong. Check each vowel mark, the tanween, the hamza, the joined reading, the case ending and the agreement.\n' +
  '3. Check every grammar claim made in English too, including the rule of the lesson, what the wrong endings are said to mean, the use of colours for the doer and the one it is done to, and the line about the word after the small word. Is anything taught here that he will have to unlearn? Use reliable grammar sources and link them.\n' +
  '4. Does the order of the words, or the meaning of the verb, give the answer away before the ending does?\n' +
  '5. Check the two model lines for page 18 and the two weather lines against the printed sheet, the printed key and the question bank (' + REPO + '/midterm/bank/ar18.json items 13 and 14 counting from zero, ss6.json items 10 and 11, ss7.json item 0). No Arabic key exists, so say what is only a suggestion.\n' +
  '6. Compare the answer guide with the sheet\'s key on weather and climate. List every difference. Do not choose between them.\n' +
  '7. Is the Arabic taught in steps small enough for a child who is weak in it? Which word comes too early?\n' +
  '8. You cannot hear recordings. List the ones a person must listen to, and why. The text sent to the voice is in ' + REPO + '/midterm/pilot/arabic.txt.\n' +
  '9. Give a cut list.\n\nIf you need temporary files, use ' + W + '/tmp-arabic/.\n\n' + RULES

const teacherPrompt = 'You are an experienced primary teacher who teaches children in their second school language. Answer two questions about two short lessons: do they really teach the idea, and can he write the school answer himself afterwards?\n\n' + LEARNER + '\n\n' + LIMITS + '\n' + FILES + '\n' +
  'WHAT TO DO\n' +
  '1. Walk through each lesson as he would, minute by minute, including the game that follows. Open the matching games\' text and check what they really teach and in which words. Do they carry on from the explanation, or say it again in another way?\n' +
  '2. For each lesson: what will he be able to say afterwards, in his own words? Which wrong ideas could he leave with? For example, does he learn the ending or only the position, the colour or the picture?\n' +
  '3. For each school question: write down what this child would probably put on paper, honestly, after the explanation, the game and the school page. Which step is missing between tapping and writing? Give the smallest fix that keeps the explanation at 3 screens and about 2 minutes.\n' +
  '4. Compare with the eight steps, the two briefs and the four gaps in ROADMAP.md. Say good, weak or missing for each step.\n' +
  '5. Check that he has to think and give a reason, and cannot get through by tapping.\n' +
  '6. Check that the weather lesson explains climate as the average over many years, and that his written answer keeps the sheet\'s wording.\n' +
  '7. Give a cut list. Be strict: what does not teach the one idea?\n' +
  '8. List what a parent should ask and watch for in the trial.\n' +
  'When you lean on research, link it and say which ages it covers.\n\nIf you need temporary files, use ' + W + '/tmp-teacher/.\n\n' + RULES

const animatorPrompt = 'You are a game animator who ships games for cheap phones. Answer two questions about two short animated lessons: does each movement teach something, and will it run smoothly offline on a phone?\n\n' + LEARNER + '\n\n' + LIMITS + '\n' + FILES +
  '- The test scene itself, one offline page: ' + REPO + '/handoff/review/test-scenes/test-scene-2.html (642 KB, mostly encoded sound and fonts, do not read it whole). Its readable source: ' + W + '/../scene2/page.html. Scene 1 is Arabic screen 2. Scene 2 is weather screen 2.\n\n' +
  'WHAT TO DO\n' +
  '1. Go through every movement in both storyboards, screen by screen, including after the game and another day. For each: what does it teach? Keep, change or cut. A movement that only decorates while he is learning should go.\n' +
  '2. Run the test scene yourself in the installed browser. Playwright is available: write a small Node script in ' + W + '/tmp-animator/ that starts with const {chromium}=require("playwright") and launches chromium with no options, and open the page with a file:// address or http://127.0.0.1:3000/test-scene.html. Use a phone size of 390 by 664 with touch. Tap through both scenes. Take screenshots at several moments and look at them. Slow the processor through a CDP session (Emulation.setCPUThrottlingRate) and measure the time between pictures. Keep each script under about a minute. Stop only programs you started.\n' +
  '3. Is his eye led to the one thing that changes, at the moment he hears it? Is anything else moving or changing at that moment? Is the timing right for a child who reads Arabic slowly?\n' +
  '4. Check the still version: is it equally clear?\n' +
  '5. Check the way it is built: the browser\'s own animation tool, position, size and see-through level only, the voice as the clock. What could go wrong on a real phone, on Safari for iPhone and iPad, with the phone on silent, when the page is put in the background, or when he taps fast? Use official documentation and link it. Mark what was not tested on a real phone.\n' +
  '6. The storyboards contain scenes that do not exist yet: the noisy announcement, the picture that plays what he builds, the soaked and dry team, the seven days, the years running past, the pens and the travelling letters. Which are expensive? Suggest the cheapest version that still teaches the same thing.\n' +
  '7. Give a cut list and short build notes: which pieces can be shared by both lessons and later by the 15 games.\n\n' + RULES

phase('Review')
const M = { model: 'THE-MODEL-THE-OWNER-CHOSE', effort: 'max', phase: 'Review' }
const [child, arabic, teacher, animator] = await parallel([
  () => agent(childPrompt, { ...M, label: 'child view', schema: CHILD }),
  () => agent(arabicPrompt, { ...M, label: 'Arabic teacher', schema: ARABIC }),
  () => agent(teacherPrompt, { ...M, label: 'primary teacher', schema: TEACHER }),
  () => agent(animatorPrompt, { ...M, label: 'game animator', schema: ANIMATOR }),
])
const missing = [['child view', child], ['Arabic teacher', arabic], ['primary teacher', teacher], ['game animator', animator]].filter(x => !x[1]).map(x => x[0])
if (missing.length) { log('Stopped before the fifth agent. No answer from: ' + missing.join(', ')); return { stopped: true, missing, child, arabic, teacher, animator } }
log('All four answered. Arabic phrases checked: ' + arabic.rows.length + ' of 56.')

// ---------- the fifth agent, alone. It gets page 22 of the Ministry book, the corrected weather lesson and all four saved reviews ----------
const LIMITS5 = 'THE OWNER\'S FIXED LIMITS (you may not argue with these)\n' +
  '1. The explanations are pure explanation and come before the 15 games. They must not become a 16th game: no scores, streaks, levels, coins, collectable characters or rooms.\n' +
  '2. The core idea takes 3 screens or fewer and about 2 minutes, before the matching game.\n' +
  '3. They are animated, and every movement teaches something.\n' +
  '4. He cannot get through by guessing.\n' +
  '5. The Arabic is taught gradually.\n' +
  '6. They lead to him writing the school answer himself. The school question and the next-day check come after the game, not inside the explanation.\n' +
  '7. Cut anything that does not teach the one idea.\n' +
  '8. Everything works offline, by touch, on a phone and a tablet, with an equally clear still version for people who switch motion off.\n' +
  '9. The revision sheet and its key come first for exam wording. The Ministry book comes next. The answer guide is a supporting reference only.\n' +
  '10. Weather and climate, settled by the owner from page 22 of the Ministry book. Weather is a short time: a day, a week or a month. Climate is a long time: a season or a year. For his school answer teach short time and long time, in the revision sheet\'s wording. Never mark a season or a year as wrong. Keep the wall of squares, but do not say climate must be many years. Say the longer we record, the clearer the pattern. Match Weather already agrees with the book, so its definition stays. If a reviewer speaks of an older rule, average over many years, that rule is gone.\n' +
  '11. No change to the 15 games may be assumed. If something needs one, it goes to the owner as a question.\n'
const FILES5 = 'FILES\n' +
  '- The four reviews, word for word. Read all of each one, in parts if it is long: ' + ['1-child-view', '2-arabic-teacher', '3-primary-teacher', '4-game-animator'].map(f => REPO + '/handoff/review/reviewers/' + f + '.md').join(', ') + '\n' +
  '- The same criticisms as one numbered list: ' + W + '/criticisms-list.md. Every number needs a decision from you.\n' +
  '- The drafts: ' + REPO + '/handoff/review/method-and-storyboards-draft.md (the method and the Arabic lesson) and ' + REPO + '/handoff/review/weather-storyboard-draft-2.md (the weather lesson, corrected after page 22). Ignore the older weather half of the first file.\n' +
  '- Page 22 of the Ministry book as a picture: ' + W + '/ministry-book-p22.png\n' +
  '- The printed Arabic sheet, page 18: ' + W + '/ar-sheet-18.png (full PDF: ' + REPO + '/midterm/Arabic.pdf, no key exists). The printed Social Studies sheet and key, pages 6 and 7: ' + W + '/ss-sheet-6.png, ' + W + '/ss-sheet-7.png, ' + W + '/ss-key-6.png, ' + W + '/ss-key-7.png\n' +
  '- The answer guide as text: ' + REPO + '/handoff/reference/Grade-5-Social-Studies-Answer-Guide-Transcript.md\n' +
  '- The teaching plan: ' + REPO + '/ROADMAP.md\n' +
  '- Every recording that exists, with its exact text and length in seconds, and new lines already measured: ' + W + '/clip-seconds.md\n' +
  '- The matching games, without sound files: ' + W + '/kit-room-and-word-mine.html, ' + W + '/plural-crafting.html, ' + W + '/penalty-shootout.html, ' + W + '/match-weather.html\n' +
  '- Pictures of the test scene for the middle screen of each lesson, first drafts: ' + W + '/test-scene-pictures.png\n'
const OUT = W + '/tmp-editor'
const DONE = { type: 'object', additionalProperties: false, required: ['files_written', 'book_check', 'limits_check', 'questions_for_the_owner', 'what_only_the_trial_can_answer', 'biggest_changes', 'summary_for_the_owner'], properties: {
  files_written: list(str()),
  book_check: list({ type: 'object', additionalProperties: false, required: ['line_or_picture', 'agrees_with_page_22', 'note'], properties: { line_or_picture: str(), agrees_with_page_22: { type: 'boolean' }, note: str() } }),
  limits_check: list({ type: 'object', additionalProperties: false, required: ['limit', 'pass', 'evidence'], properties: { limit: str(), pass: { type: 'boolean' }, evidence: str() } }),
  questions_for_the_owner: list({ type: 'object', additionalProperties: false, required: ['question', 'why', 'recommendation'], properties: { question: str(), why: str(), recommendation: str() } }),
  what_only_the_trial_can_answer: list(str()),
  biggest_changes: list({ type: 'object', additionalProperties: false, required: ['change', 'who_asked', 'why'], properties: { change: str(), who_asked: str(), why: str() } }),
  summary_for_the_owner: str('plain language, under 200 words') } }

phase('Final')
const editorPrompt = 'You are the editor. Four reviewers looked at two short lesson storyboards separately: a stand-in for the child, an Arabic teacher, a primary teacher and a game animator. Compare their findings, reject weak criticism with a reason, and write one final storyboard for each lesson.\n\n' + LEARNER + '\n\n' + LIMITS5 + '\n' + FILES5 + '\n' +
  'HOW TO DECIDE\n' +
  '- Read the four reviews in full before you decide anything. Then take every number in the list: accept, partly accept or reject, with a reason. The same point from several reviewers can share one row, but name every number.\n' +
  '- Check a claim in the files before you accept it. Reviewers can be wrong. A point about Arabic or about the printed sheet needs the page. When two reviewers disagree, say which one is better supported.\n' +
  '- The child view is a stand-in, not the real child. Use it to find risks. Do not treat it as proof.\n' +
  '- Prefer cutting to adding. If a fix makes a lesson longer than 3 screens or about 2 minutes, find a smaller fix, take something else out, or move it after the game.\n' +
  '- The voice on the shortest path should stay near 70 seconds a lesson or less, so that he has time to think. Count every recording that plays, Arabic too. Give the total for the shortest path and for a path with wrong answers.\n' +
  '- Reuse existing recordings where you can. Avoid new Arabic. If you must add any, mark it as needing a person. Never invent a school answer or a reading.\n' +
  '- Both lessons should feel like the same method: the same three screens, the same kinds of button, the same way of showing a wrong choice.\n' +
  '- For each screen give: what he sees, what he controls, what moves, exactly what he hears with seconds, what a wrong choice does on screen, how tapping without thinking is caught, the still version, what is saved, and what the adult listens for.\n' +
  '- Already checked by the coordinator in the running game: Match Weather mixes the 11 questions of round 1, so it does not open on weather and climate. In Plural Crafting ـان is offered ten times and is never right. Penalty\'s object-first sentences have no pair in them. Kit Room\'s first page has no voice. Alexandria has 9.3, 11.1 and 9.1 rainy days in December, January and February and 0.0 in June, July and August (World Meteorological Organization).\n' +
  '- Then test your own final version against each limit, and every line about time against page 22. Mark a limit as failed if it fails.\n' +
  '- Write so that a parent can read it. Short sentences, everyday words.\n\n' +
  'WRITE THESE FOUR FILES WITH YOUR FILE TOOLS, one after the other, so that nothing is lost if you are interrupted. If a file is already there from an earlier try, read it and go on from it.\n' +
  '1. ' + OUT + '/criticisms.md. A table: number or numbers, who, the criticism in one sentence, decision, reason, what changed. Every number in the list must appear.\n' +
  '2. ' + OUT + '/final-storyboards.md. First the method on one short page: the three screens, the rules, how the Arabic grows. Then lesson 1 complete, then lesson 2 complete: each screen, the door, after the game, another day. Then what was cut and where it went. Then what is new for the builder: pieces both lessons share, and what is expensive.\n' +
  '3. ' + OUT + '/voice-lines.json. A list of every line that is spoken, in order: {"lesson":"Arabic" or "Weather","screen":"...","language":"en" or "ar","text":"exactly as spoken","recording":"existing name, or new","path":"always", "only after a wrong answer", "after the game" or "another day"}\n' +
  '4. ' + OUT + '/arabic-list.json. A list of every Arabic phrase that is shown or spoken: {"text":"...","where":"...","source":"printed sheet with page and item, page 22, existing recording, or new","needs_a_person":true or false}\n' +
  'Then return the short answer.\n\n' +
  RULES.replace('- Work alone. Do not open ' + REPO + '/handoff/review/decisions-log.md, ' + REPO + '/handoff/review/claude-review.md, or another reviewer\'s folder (' + W + '/tmp-*, except your own). Your view is only useful if it is your own.\n', '- Do not open ' + REPO + '/handoff/review/decisions-log.md or ' + REPO + '/handoff/review/claude-review.md. You may write only inside ' + OUT + '/.\n')
const final = await agent(editorPrompt, { model: 'THE-MODEL-THE-OWNER-CHOSE', effort: 'max', phase: 'Final', label: 'editor', schema: DONE })
return { stopped: !final, final }
