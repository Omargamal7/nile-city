export const meta = {
  name: 'fifteen-games',
  description: 'NOT APPROVED YET. Eight agents on Max: five play three games each, an editor merges one animation plan, two checkers try to break it',
  phases: [
    { title: 'Play', detail: 'five agents, three games each: what is fun, what is boring, what to animate, which lesson' },
    { title: 'Merge', detail: 'one editor writes one plan with one shared style' },
    { title: 'Check', detail: 'a ten-year-old stand-in and a fact checker try to break the plan' },
  ],
}

// DO NOT RUN THIS AS IT IS. The owner's rule: first say how many agents, which effort level and why, then wait for a yes.
// handoff/RESUME.md suggests a smaller start: one agent and the five games that follow the two explanations.
// It has not been run yet. If the owner says yes: build the game, start the local server (handoff/tools/README.md), and pass
// args = { repo: 'the full path of the project', temp: 'the full path of an empty folder outside the project' }
const REPO = args.repo, W = args.temp
const TOOLS = REPO + '/handoff/tools'
const MODEL = { model: 'THE-MODEL-THE-OWNER-CHOSE', effort: 'max' }

const LEARNER = 'The learner is about ten years old. He thinks in English, his strongest language. He is weak in school Arabic. He gets bored easily. He likes football and building things. Nothing else about him is known, so write the word assumption whenever you go beyond this.'

const RULES = 'RULES FOR YOU\n' +
  '- Read only. Do not change, build, zip, commit or create anything inside ' + REPO + ', even though the project instructions mention building and ZIP files. Somebody else does that.\n' +
  '- Do not open ' + REPO + '/handoff/review/decisions-log.md or ' + REPO + '/handoff/review/claude-review.md, or another agent\'s folder. Your view is only useful if it is your own.\n' +
  '- Keep the project private. Never send anything about the project, the family or the learner to an outside service. If you search the web, use general questions only.\n' +
  '- index.html is mostly encoded sound. Never read it whole. Use the readable copies listed below.\n' +
  '- No guessing. Every claim needs evidence: a file and line, a screen you saw, a test you ran, a printed page or a source with its link. If you cannot confirm something, write uncertain.\n' +
  '- Do not invent problems. An empty list is a fine answer.\n' +
  '- Never invent Arabic, a school answer or a reading. If a movement needs new words, use words already in that game, or write: needs a person.\n' +
  '- Keep errors apart from preferences.\n' +
  '- Run one browser at a time and keep each script under about a minute. Stop only programs you started.\n' +
  '- Write plain English with short sentences. Use he for the learner, as the project files do. Do not write any child\'s name or school\'s name. Film Studio\'s lead character has a first name in the game: write "the lead character".\n'

const LIMITS = 'THE OWNER\'S FIXED LIMITS (you may not argue with these)\n' +
  '1. There are three parts: two short animated explanations, then the 15 games, then the revision-sheet questions. The explanations teach. The games hold challenge, scoring and repetition.\n' +
  '2. The games are the foundation of the play. They need richer animation that teaches something and makes them more fun for this learner.\n' +
  '3. No coins, shop, collectable characters or rooms. They come later.\n' +
  '4. Nothing is lost: all questions, saved progress and sound stay. No question, answer or definition is changed by this plan. A fault goes on a list for the owner.\n' +
  '5. Everything works offline, by touch, on a phone and a tablet, with an equally clear still version for people who switch motion off.\n' +
  '6. The revision sheet and its key come first. Page 22 of the Ministry book comes next. The answer guide is a prepared guide, not an official key: use it to check facts, and list every difference. Do not choose between them.\n' +
  '7. In the Ministry book weather is a day, a week or a month, and climate is a season or a year. Match Weather already agrees, so its definition stays.\n'

const FILES = 'FILES\n' +
  '- The two final explanations: ' + REPO + '/handoff/review/final-storyboards.md. The shared style to test is in it, under "The method on one page" and "For the builder".\n' +
  '- A helper that opens any game in the real page, offline, at phone size: ' + TOOLS + '/checks/open.js. Read it first. Example: const {openGame,look}=require("' + TOOLS + '/checks/open"); const g=await openGame("kit",{w:390,h:664}); console.log(await look(g)); await g.close(). g.game is where the game runs, g.page is the whole page. Pass {lesson:true} to stay on the lesson page in front of the game, {reduced:true} for the still version.\n' +
  '- Readable code of the nine framed game files, without sound: ' + TOOLS + '/readable-game/games/<name>.html (tryouts.html holds kit, mine, egypt and glitch).\n' +
  '- Readable code of Film Studio, Rescue Egypt and Nile Diner, which live in the main page: ' + TOOLS + '/readable-game/main-page.html, lines 1269 to 1768. The rest of that file is the whole page without its sound. Search inside it and cut long lines.\n' +
  '- The lesson page in front of the twelve framed games: ' + TOOLS + '/readable-game/stories.json\n' +
  '- The printed sheets: ' + REPO + '/midterm/Arabic.pdf (33 pages), Social-Studies.pdf and Social-Studies-Key.pdf (7 each). To see page 18: pdftoppm -r 100 -png -f 18 -l 18 ' + REPO + '/midterm/Arabic.pdf YOUR-FOLDER/arabic. No Arabic key exists. The same pages as data: ' + REPO + '/midterm/bank/\n' +
  '- Page 22 of the Ministry book: ' + REPO + '/handoff/reference/Ministry-Social-Studies-Grade-5-page-22.pdf\n' +
  '- The answer guide as text: ' + REPO + '/handoff/reference/Grade-5-Social-Studies-Answer-Guide-Transcript.md\n' +
  '- The teaching plan: ' + REPO + '/ROADMAP.md\n'

const list = (items) => ({ type: 'array', items })
const str = (description) => description ? { type: 'string', description } : { type: 'string' }
const obj = (properties) => ({ type: 'object', additionalProperties: false, required: Object.keys(properties), properties })
const pick = (...v) => ({ type: 'string', enum: v })

const GAME = obj({
  game: str(), code_id: str(),
  lesson: obj({ what_it_practises: str(), printed_pages: list(obj({ page: str('for example Arabic p. 18 or Social Studies p. 6'), item: str(), words: str('the words of the item, copied from the page') })), link_to_an_explanation: str('Arabic pair, weather and climate, or none'), extra_material: str('what in the game is not on the revision sheet') }),
  how_i_played: str('rounds, right and wrong answers, sizes'), screenshots: list(str()),
  fun_now: list(obj({ what: str(), evidence: str() })),
  boring_now: list(obj({ where: str('the exact step'), what: str(), evidence: str() })),
  passing_by_guessing: str('how far tapping without thinking gets him, tested'),
  wrong_answer_now: str('exactly what he sees and reads after a wrong answer'),
  picture_when_he_answers: str('how much of the picture is on screen when the last answer button is, measured at 390 by 664'),
  moves_today: list(str('what moves now, and whether it teaches or only celebrates')),
  animate: list(obj({ moment: str(), moves: str('what should move'), teaches: str(), he_controls: str(), wrong_choice_shows: str(), still_version: str(), size: pick('small', 'medium', 'large'), shared_piece: str('which piece could be shared with an explanation or another game'), where_in_the_code: str() })),
  do_this_one_first: str('one movement and why'), leave_still: list(obj({ what: str(), why: str() })),
  faults: list(obj({ where: str(), problem: str(), evidence: str(), kind: pick('Arabic', 'facts', 'scoring', 'layout', 'sound', 'other'), confidence: pick('high', 'medium', 'low') })),
  fact_checks: list(obj({ claim_in_the_game: str(), sheet_or_key: str(), book_or_guide: str(), status: pick('agrees', 'different', 'not covered', 'uncertain') })),
  shared_style_fit: str('which rules of the shared style work here, which do not, and why'),
})
const THREE = obj({ games: { type: 'array', minItems: 3, maxItems: 3, items: GAME }, movements_to_share: list(str()), changes_to_the_shared_style: list(str()), summary: str() })

const GROUPS = [
  { key: 'a', name: 'pair games', games: [['Penalty Shootout', 'penalty-shootout'], ['Kit Room', 'kit'], ['Plural Crafting', 'plural-crafting']], extra: 'These follow the Arabic explanation. Check that they carry it on with the same colours, letters and words, and do not explain it again in another way. Penalty has sentences with the object before the subject: they matter, because the place of the word cannot help him there.' },
  { key: 'b', name: 'language games', games: [['Word Mine', 'mine'], ['Spot the Foul', 'spot-the-foul'], ['Film Studio', 'film']], extra: 'Film Studio already changes the picture and the sentence together. Say what the others can learn from it.' },
  { key: 'c', name: 'map and weather games', games: [['Match Weather', 'match-weather-report'], ['Rescue Egypt', 'pilot'], ['Treasure Map', 'egypt-treasure-map']], extra: 'Match Weather follows the weather explanation. Check every fact in these three games against the sheet\'s key, page 22 and the answer guide, and list each difference.' },
  { key: 'd', name: 'history and resources games', games: [['Egypt Craft', 'egypt'], ['Time Glitch', 'glitch'], ['Era Draft League', 'era-draft-league']], extra: 'Check every fact in these three games against the sheet\'s key and the answer guide, and list each difference.' },
  { key: 'e', name: 'maths and science games', games: [['Nile Diner', 'cafe'], ['Build-a-Baller', 'build-a-baller'], ['Team Doctor', 'team-doctor']], extra: 'These have no page on the two revision sheets, so say where their lesson comes from. Check the maths by calculating it, and the science against a reliable source with its link.' },
]
const playPrompt = (g) => 'You are a game designer and animator for children. Play three games for real and say how animation can make each one teach better and be more fun for this learner. Your three games are ' + g.games.map(x => x[0] + ' (' + x[1] + ')').join(', ') + '.\n\n' +
  LEARNER + '\n\n' + LIMITS + '\n' + FILES + '\nWHAT TO DO\n' +
  '1. Read the final explanations and the shared style in them first.\n' +
  '2. Play each game at 390 by 664 with touch. At least eight rounds, with right and wrong answers, in more than one level where the game has levels. Take screenshots into ' + W + '/tmp-' + g.key + '/ and look at them. Then look once at 820 by 1180 and once with motion switched off.\n' +
  '3. For each game answer four questions. What is fun now? What is boring? What should be animated? Which lesson does it practise? Name the exact step, and copy the printed words of the sheet items it practises.\n' +
  '4. Judge each movement by one test: does the picture answer him? A movement that shows what his choice means comes first. A movement that only celebrates comes last. A wrong choice should show what he chose, short and plain, and never be funnier than the right one.\n' +
  '5. Prefer a few strong movements to many small ones. Say which one to do first, how big the work is, and which piece can be shared.\n' +
  '6. Try to win each game without thinking. Say how far you get.\n' +
  '7. ' + g.extra + '\n\n' + RULES

phase('Play')
const played = await parallel(GROUPS.map(g => () => agent(playPrompt(g), { ...MODEL, phase: 'Play', label: g.name, schema: THREE })))
const missing = GROUPS.filter((g, i) => !played[i]).map(g => g.name)
if (missing.length) { log('Stopped before the merge. No answer from: ' + missing.join(', ')); return { stopped: true, missing, played } }
log('All 15 games played.')

const PLAN = obj({
  shared_style: str('Markdown, one page. The rules every game and both explanations share: colours, letters, kinds of movement, clock, wrong answers, still version, what never moves'),
  games: { type: 'array', minItems: 15, maxItems: 15, items: obj({ order: { type: 'integer' }, game: str(), lesson: str(), printed_pages: str(), fun_now: str(), boring_now: str(), animate_first: str('one movement, two or three sentences'), teaches: str(), wrong_choice_shows: str(), still_version: str(), then_maybe: str('empty if nothing'), size: pick('small', 'medium', 'large'), shared_pieces: str() }) },
  order_of_work: list(obj({ step: str(), games: str(), why: str() })),
  shared_pieces: list(obj({ piece: str(), used_by: str(), first_built_in: str() })),
  faults_for_the_owner: list(obj({ game: str(), problem: str(), evidence: str(), kind: str(), confidence: str() })),
  fact_differences: list(obj({ game: str(), game_says: str(), sheet_or_key: str(), book_or_guide: str() })),
  disagreements_between_agents: list(obj({ point: str(), decision: str(), reason: str() })),
  leave_out: list(obj({ what: str(), why: str() })),
  questions_for_the_owner: list(obj({ question: str(), why: str(), recommendation: str() })),
  summary: str('plain language, under 200 words'),
})
phase('Merge')
const merge = (notes) => 'You are the editor. Five agents played three games each. Merge their answers into one plan with one shared style for all 15 games.\n\n' + LEARNER + '\n\n' + LIMITS + '\n' + FILES + '\nHOW TO DECIDE\n' +
  '- One shared style. If two agents want different things for the same meaning, choose one and say why.\n' +
  '- One movement comes first in each game: the one where the picture answers him. Everything else goes under then maybe, or is left out.\n' +
  '- The five games that follow the two explanations come first: Kit Room, Match Weather, Penalty Shootout, Plural Crafting, Word Mine. Put them in the best order. The rest wait until the explanations have been tried with the child.\n' +
  '- Check a claim before you pass it on. Open the game or the page when agents disagree or when a claim is surprising. Drop what you cannot confirm, or mark it uncertain.\n' +
  '- Faults and fact differences go on a list for the owner. Do not decide them.\n' +
  '- Write so that a parent can read it. Short sentences, everyday words.\n\nIf you need temporary files, use ' + W + '/tmp-merge/.\n\n' + RULES + notes
const plan = await agent(merge('\n\nTHE FIVE ANSWERS\n' + GROUPS.map((g, i) => '\n=== ' + g.name + ' ===\n' + JSON.stringify(played[i])).join('\n')), { ...MODEL, phase: 'Merge', label: 'editor', schema: PLAN })
if (!plan) return { stopped: true, missing: ['editor'], played }

phase('Check')
const CHECK = obj({ verdicts: { type: 'array', items: obj({ game: str(), verdict: pick('keep', 'change', 'drop'), why: str(), better: str('empty if keep') }) }, wrong_claims: list(obj({ claim: str(), what_is_true: str(), evidence: str() })), missing: list(str()), top_three: list(str()), summary: str() })
const [asChild, asChecker] = await parallel([
  () => agent('Play a ten-year-old boy who is shown a plan for making 15 games more fun. You are a stand-in, not the real child, so your answers are guesses.\n\n' + LEARNER + '\n\n' +
    'For each of the 15 games, open it for a minute (helper: ' + TOOLS + '/checks/open.js, read it first), then read what the plan wants to animate. Say honestly: would you want to see it a second time? Do you have to think, or only watch? Is it babyish? Would you skip it? Which three would you want first? Where would you still be bored? For verdicts use keep, change or drop. Under wrong_claims put anything the plan says about a game that is not what you saw.\n\n' + RULES + '\n\nTHE PLAN\n' + JSON.stringify(plan), { ...MODEL, phase: 'Check', label: 'child view', schema: CHECK }),
  () => agent('You are a fact checker. Try to break this plan. Assume each claim is wrong until you have seen it yourself.\n\n' + LIMITS + '\n' + FILES + '\n' +
    'For each of the 15 games open the game and its code. Check what the plan says is there now, what it says is boring or faulty, which printed page it practises, and whether the first movement can be built with moving, scaling and fading only. Check every fault and every fact difference against the page or the code. Check that no movement gives the answer away before he answers. Give one verdict for each game. List every wrong claim with the evidence.\n\n' + RULES + '\n\nTHE PLAN\n' + JSON.stringify(plan), { ...MODEL, phase: 'Check', label: 'fact checker', schema: CHECK }),
])
return { stopped: false, played, plan, asChild, asChecker }
