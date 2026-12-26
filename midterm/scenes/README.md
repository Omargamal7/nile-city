# Lessons and animations apart

The owner (25 December 2026, 00:18 Cairo): “from the beginning separate the lessons from the animation for future lesson switch.”

| | What it holds | Where | Who |
|---|---|---|---|
| **Lesson** | words, numbers, questions, answers, order, sources | `midterm/packs/<pack>/lessons/<id>-<name>/lesson.json` | Claude writes, the owner approves |
| **Scene** | pictures and movement. It knows no lesson, no sentence, no right answer | `midterm/scenes/<scene>.js`, and `<scene>.css` if it needs one | one animator for each package: `handoff/scene-contracts/README.md` |

**What this makes possible**
- Another lesson, term or grade uses a scene again with other words and numbers: one new `lesson.json`, no new drawing.
- A scene can be drawn again, and every lesson that uses it gets the new look.
- A lesson whose scene is not drawn yet is left out of the game by itself. The build says `waits for the scene …` and lists what the lessons ask of it. So lesson files may be ready long before their pictures.

The example is complete and tested: the scene `goal-line.js` with **two** lessons on it, `sc02-goal` and `sc03-out` in `midterm/packs/sample/lessons/`. The 38 Arabic and Social Studies lessons are of the older kind: their words and pictures stand together in `lesson.js`. They keep working and are not changed.

## A lesson: lesson.json
The id is the folder name up to the first dash. Beside the file stands `notes.md` with doubts, if there are any.

| Field | What it is |
|---|---|
| `order`, `subject`, `title`, `label`, `source`, `listen`, `asks`, `names` | as in `midterm/packs/LESSONS.md` |
| `scene` | the scene of every step that names no other |
| `set` | settings for the whole lesson: `{"goal-line": {"line": "side"}}` |
| `cover` | `{"scene":…, "set":…}` for the picture on the home screen. Without it: the lesson's scene as it is |
| `steps` | the screens, in their order |
| `later` | the question for another day: `ask`, `say` (if the spoken words differ), `answer: [[text, name of this part], …]`, `source` |

Each step has a `name` (letters and digits) and may have `scene` and `set` of its own. There are two kinds:

- **Something happens:** `do` (a movement of the scene) and `say`. With `tap: {thing, ask}` he starts it himself by tapping that thing. `next` is the text of the button.
- **A question:** `at` (a state of the scene), `ask`, `choices: {key: text}`. A guess has `free: true`. A marked question has `right` and `wrong` (one text, or one for each wrong choice), and may have `then: {do, say}` for after the right answer, and `oops: {choice: movement}` to show what a wrong answer means. The step called `fresh` comes only after a wrong tap.

Every spoken text gets its recording key by itself: the id, the step and the kind, such as `sc91Guess`, `sc91CoverTap`, `sc91UseNo`, `sc91UseThen`, `sc91LaterA`. There is no `en.txt`: a sentence stands in one place only. When a sentence changes, its recording must be made again.

## A scene: <scene>.js
```js
scene('goal-line',{
 set:{line:'goal'},          // every setting a lesson may change, with its usual value
 things:['ball'],            // what he can tap: ids of pieces made with L.piece(id, …, {tap:'The ball', also:'disabled'})
 draw:(L,set)=>'…',          // the whole picture of 560 by 300, as HTML or SVG
 states:{on:(L,set)=>{…}},   // puts the picture into this state at once, without movement
 moves:{short:{from:'start',to:'on',ms:1700,before,play:(L,set)=>[[element,frames,from ms,to ms]],cues:(L,set)=>[[ms,function]]}},
 cover:set=>'<svg …>'        // the picture for the home screen, 560 by 300
})
```
- **A scene never writes a sentence and never knows the right answer.** Labels that belong to the thing itself (a digit, `10×`, W and E on a compass) are fine, and they come from `set` if a lesson could change them.
- **It must work for every sensible setting,** not only for the first lesson. `columns` adds any two decimals it is given, `hundred-squares` colours any two numbers.
- Every state must be complete: it puts **all** pieces in place, because Again, a jump into the lesson and a device with movement switched off go straight to a state.
- The movement goes from the state `from` to the state `to`. The game sets both by itself. With `prefers-reduced-motion` it shows only these two pictures, so they must explain the same thing.
- Again, Slower and leaving the screen work by themselves, as long as every movement is in `play` and `cues`. A canvas or WebGL scene may run a loop of its own, if it follows such a movement and stops when he leaves the screen.
- In the css file every rule starts with `.S-<scene>`.
- `scienceKit.js` and `mathsKit.js` hold the shared drawings of the pilot scenes. While several animators work, nobody changes them: your own helpers stand in your scene's file.
- Names are plain and general: `beakers`, not `sc91-beakers`.
