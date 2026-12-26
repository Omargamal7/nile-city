# Scene contracts

Made by `check.py write` from `registry.json`. Do not edit here. How to work with it: [README](README.md).

## Package body: Bones and muscles (7 scenes)

### arm-muscles

A bare arm from the side with bones, elbow and two muscles: the inner one (front of the upper arm) and the outer one (back).

**Status:** done · **Lessons:** sc11

| Setting | Usual value | Means |
|---|---|---|
| `load` | `"none"` | What the hand holds: none, bag, ball or glass |
| `glow` | `true` | true: the working muscle is lit. false: both muscles look alike until the movement starts, for questions |
| `teams` | `false` | true: the two muscles are drawn as two teams in a rope pull |

| State | The complete picture |
|---|---|
| `straight` | The arm is stretched. Inner muscle long and soft, outer one short and thick. |
| `bent` | The arm is bent, hand at the shoulder. Inner muscle short and thick, outer one long and soft. |
| `stuck` | The arm is bent and cannot come back: only the inner muscle is there, and it only pulls. |

| Movement | From → to | About | What moves |
|---|---|---|---|
| `bend` | `straight` → `bent` | 2.6 s | The inner muscle gets short and thick and pulls the lower arm up. The outer one gets long and soft. |
| `stretch` | `bent` → `straight` | 2.6 s | They swap: the outer muscle pulls, the inner one relaxes, the arm goes straight. |
| `alone` | `straight` → `stuck` | 5.2 s | With teams: one side pulls while the other lets go. Both let go: the arm hangs. Then only one side is left: the arm bends once and never comes back. |

**He taps:** `hand` (The hand)

**Must be right:**
- A muscle only pulls. Nothing may look as if a muscle pushes a bone.

**The picture must not give these answers away:**
- `bent` with `{"load": "ball", "glow": false}` (sc11 use): You throw a ball, and your arm goes straight. Which muscle contracts? → The outer one
- `straight` with `{"load": "glass", "glow": false}` (sc11 fresh): You bring a glass of water to your mouth. Which muscle contracts now? → The inner one

**Mistakes to make look wrong, or at least never to suggest:**
- sc11: Muscles push bones. They only pull.

**Settings to try (all that the lessons use):**
- `{}`
- `{"load": "bag"}`
- `{"teams": true}`
- `{"load": "ball", "glow": false}`
- `{"load": "glass", "glow": false}`

**Pages to look at first:** M7, M11 · A3

### joint-closeup

One limb of a player, and a zoom into its joint: two bones and the cartilage between them.

**Status:** done · **Lessons:** sc12

| Setting | Usual value | Means |
|---|---|---|
| `joint` | `"knee"` | Which joint: knee or wrist |

| State | The complete picture |
|---|---|
| `stiff` | The limb is one stiff piece without a joint. The leg cannot kick (the hand cannot wave). |
| `bent` | The joint is in, and the limb is bent there. No zoom, no cartilage to see. |
| `close` | The zoom: two bone ends and the smooth cushion of cartilage between them. |
| `compared` | Two zooms side by side: without cartilage, bones rubbed and worn. With cartilage, smooth. |

| Movement | From → to | About | What moves |
|---|---|---|---|
| `join` | `stiff` → `bent` | 2.6 s | The joint slides into its place, then the limb bends there. The bones stay straight. |
| `zoom` | `bent` → `close` | 2.8 s | The camera goes into the joint. The cartilage sits between the bones like a cushion. |
| `wear` | `close` → `compared` | 4.8 s | The cushion fades, the bones touch and wear out. The cushion comes back in the second zoom, and the bones slide smoothly. |

**He taps:** `joint` (The joint)

**Must be right:**
- Bones never bend.

**The picture must not give these answers away:**
- `bent` with `{"joint": "wrist"}` (sc12 use): You wave, and only your hand moves. Where do the bones meet there, and what lies between them? → At the wrist, with cartilage between them

**Mistakes to make look wrong, or at least never to suggest:**
- sc12: Every joint can turn in every direction. It depends on the joint.

**Settings to try (all that the lessons use):**
- `{"joint": "knee"}`
- `{"joint": "wrist"}`

**Pages to look at first:** M9, M10 · A4–5

### body-joints

A whole player, front view, with the joints as points: shoulders, elbows, wrists, fingers, waist, knees, ankles.

**Status:** done · **Lessons:** sc12

| Setting | Usual value | Means |
|---|---|---|
| `task` | `"player"` | player: standing on the pitch. keyboard: sitting and typing |

| State | The complete picture |
|---|---|
| `plain` | The body in its pose. No joint is lit. |
| `toured` | All seven kinds of joint are lit. A flat arc stands at the elbow, a round one at the shoulder. |
| `used` | The joints that this task uses most are lit (keyboard: the fingers). |

| Movement | From → to | About | What moves |
|---|---|---|---|
| `tour` | `plain` → `toured` | 6 s | One joint after the other lights up and moves. The elbow goes one way, the shoulder goes around. |
| `use` | `plain` → `used` | 2.6 s | The body does its task, and the joints that move most light up. |

**He taps:** `elbow` (The elbow)

**Must be right:**
- Elbow: one direction. Shoulder: around.

**The picture must not give these answers away:**
- `plain` with `{"task": "keyboard"}` (sc12 fresh): You type on a keyboard. Which joints bend the most? → The joints in your fingers

**Mistakes to make look wrong, or at least never to suggest:**
- sc12: Every joint can turn in every direction. It depends on the joint.

**Settings to try (all that the lessons use):**
- `{}`
- `{"task": "keyboard"}`

**Pages to look at first:** M9, M10 · A4–5

### skeleton

A body outline with brain, heart and lungs, and the bones that cover them.

**Status:** done · **Lessons:** sc12, sc13

| Setting | Usual value | Means |
|---|---|---|
| `ball` | `"none"` | Where a football comes from in the picture: none, head or chest |

| State | The complete picture |
|---|---|
| `outline` | The body outline with brain, heart and lungs. No bones. The ball, if there is one, waits beside the body. |
| `skull` | As outline, and the skull covers the brain. |
| `standing` | Skull, ribs and backbone are in. The body stands upright. |
| `breath` | As standing, seen close at the chest: many thin ribs side by side, heart and lungs behind them. |
| `parts` | Skull, ribs, backbone, arm and leg bones lie apart. |
| `building` | As standing, with the frame of a building beside it: bones and beams match. |
| `shielded` | As standing. The ball has bounced off, the ribs are lit, heart and lungs are safe. |

| Movement | From → to | About | What moves |
|---|---|---|---|
| `skull` | `outline` → `skull` | 2.2 s | The skull lands over the brain like a helmet. |
| `ribs` | `skull` → `standing` | 3.8 s | The ribs close around heart and lungs like a cage. Then the backbone goes in and the body stands up. |
| `breathe` | `standing` → `breath` | 3.2 s | The camera goes to the chest. The ribs lift and sink with one breath. |
| `join` | `parts` → `standing` | 3.6 s | All parts come together into one skeleton. |
| `frame` | `standing` → `building` | 3.2 s | The frame of a building grows beside the body, beam by beam next to the bones. |
| `shield` | `outline` → `shielded` | 3.4 s | The bones appear, the ball hits the chest, the ribs take it and light up. |

**He taps:** `skull` (The skull), `ribs` (The ribs)

**Must be right:**
- Ribs protect heart and lungs, the skull protects the brain.

**The picture must not give these answers away:**
- `outline` with `{"ball": "chest"}` (sc13 use): A goalkeeper stops a hard shot with his chest. Which bones keep his heart and lungs safe? → The ribs

**Mistakes to make look wrong, or at least never to suggest:**
- sc12: Every joint can turn in every direction. It depends on the joint.
- sc13: The backbone is one stiff bone.

**Settings to try (all that the lessons use):**
- `{}`
- `{"ball": "head"}`
- `{"ball": "chest"}`

**Pages to look at first:** M13 · A6 / M9, M10 · A4–5

### backbone

A player from the side with the backbone visible.

**Status:** done · **Lessons:** sc13

| State | The complete picture |
|---|---|
| `stiff` | The backbone is one long stiff bone. The player stands straight and cannot bend. |
| `bent` | The backbone is many small connected bones. The player is bent forward. |
| `upright` | A player stands with open laces. The backbone is hidden under the shirt. |
| `tied` | The player is bent down to the shoe, the many small bones are visible in a curve. |

| Movement | From → to | About | What moves |
|---|---|---|---|
| `swap` | `stiff` → `bent` | 5.2 s | The long bone turns into many small ones. The player bends forward, back, left and right, and ends forward. |
| `tie` | `upright` → `tied` | 2.8 s | The player bends down. The small bones show and follow the curve. |

**He taps:** `bone` (The long bone)

**Must be right:**
- Each small bone stays hard. Only the joints between them turn.

**The picture must not give these answers away:**
- `upright` with `{}` (sc13 fresh): You bend down to tie your shoes. Which part of the skeleton lets you do that, and how? → The backbone, because it is many small bones

**Mistakes to make look wrong, or at least never to suggest:**
- sc13: The backbone is one stiff bone.

**Settings to try (all that the lessons use):**
- `{}`

**Pages to look at first:** M13 · A6

### same-joints

Bodies or limbs side by side, each with bones, joints and muscles that can light up.

**Status:** done · **Lessons:** sc14

| Setting | Usual value | Means |
|---|---|---|
| `bodies` | `["child", "dog", "rabbit"]` | One to three of: child, dog, rabbit, cat, arm (a human arm), short-leg, long-leg (two back legs of the same shape) |

| State | The complete picture |
|---|---|
| `plain` | The bodies stand still. Nothing is lit. |
| `joints` | The same joints are lit in the same colours in every body. |
| `jumped` | The body with the longest back leg bones has landed far away, its back leg bones are lit. The others stand where they were. |
| `elbow` | The elbows are lit. The bodies are lined up at the elbow. |
| `pulled` | One muscle in every body is short and thick, and its leg has moved. |

| Movement | From → to | About | What moves |
|---|---|---|---|
| `joints` | `plain` → `joints` | 3.2 s | Joint after joint lights up, in all bodies at the same time. |
| `jump` | `plain` → `jumped` | 3 s | The back leg bones light up, long ones clearly longer. Then the jump. |
| `elbow` | `plain` → `elbow` | 2.8 s | The limbs slide into line and the elbows light up. The elbow of the dog is higher up from the ground. |
| `pull` | `plain` → `pulled` | 2.8 s | In every body one muscle gets short and pulls its bone. The leg moves. |

**He taps:** `rabbit` (The rabbit)

**Must be right:**
- Same parts, other shapes and lengths.
- short-leg and long-leg have the same shape. Only the length differs.

**The picture must not give these answers away:**
- `plain` with `{"bodies": ["cat"]}` (sc14 use): A cat jumps onto a wall. What moves its legs? → Its muscles pull the bones
- `plain` with `{"bodies": ["short-leg", "long-leg"]}` (sc14 fresh): Two animals have back legs of the same shape, but one has much longer bones in them. Which one is probably better at jumping? → The one with the longer bones

**Mistakes to make look wrong, or at least never to suggest:**
- sc14: Animals move in a completely different way from people.

**Settings to try (all that the lessons use):**
- `{"bodies": ["rabbit"]}`
- `{}`
- `{"bodies": ["arm", "dog"]}`
- `{"bodies": ["cat"]}`
- `{"bodies": ["short-leg", "long-leg"]}`

**Pages to look at first:** M15 · A7–10

### camel-foot

A camel on soft desert sand, with a close view of one foot and of the hump.

**Status:** done · **Lessons:** sc14

| State | The complete picture |
|---|---|
| `lifted` | The foot is in the air, toes together. The hump is closed. |
| `spread` | The foot stands on the sand, the toe bones wide apart, not sunk in. The hump is open and shows fat. |

| Movement | From → to | About | What moves |
|---|---|---|---|
| `sink` | `lifted` → `spread` | 3.6 s | The foot comes down, the toes spread, the sand holds. Then the hump opens: fat, not water. |

**Must be right:**
- The hump holds fat, not water (M18-19).

**Mistakes to make look wrong, or at least never to suggest:**
- sc14: Animals move in a completely different way from people.

**Settings to try (all that the lessons use):**
- `{}`

**Pages to look at first:** M15 · A7–10

## Package seeds: Seeds and plants (7 scenes)

### bean

A bean seed, large, and the young plant that comes out of it.

**Status:** done · **Lessons:** sc31

| Setting | Usual value | Means |
|---|---|---|
| `embryo` | `true` | false: the tiny plant has been eaten by a worm, the two halves are left |
| `on` | `"bean"` | What the iodine is on: bean or food (a plain piece of food without a name) |

| State | The complete picture |
|---|---|
| `closed` | A dry bean with its coat, seen from outside. |
| `soaked` | The bean after a night in water. The coat is soft and has come off. |
| `split` | The bean is open: two big halves, and the tiny plant between them (missing if embryo is false). No labels. |
| `starch` | As split, and the halves (or the piece of food) are blue-black. |
| `young` | A root goes down and a stem with small leaves goes up. The two halves are still big. If embryo is false: only the halves, nothing has grown. |
| `bigger` | The plant is clearly bigger, the two halves are clearly smaller. |

| Movement | From → to | About | What moves |
|---|---|---|---|
| `open` | `closed` → `split` | 2.8 s | The bean opens. The tiny plant between the halves lights up. |
| `iodine` | `split` → `starch` | 2.6 s | The two halves light up. A drop of iodine falls, and they turn blue-black. |
| `soak` | `closed` → `soaked` | 3 s | Day turns to night over the water glass. The coat gets soft and comes off. |
| `grow` | `split` → `young` | 4.2 s | One part of the tiny plant goes down as a root, another goes up as a stem with leaves. If embryo is false, the days pass and nothing grows. |
| `feed` | `young` → `bigger` | 4.2 s | The halves get smaller while the plant gets bigger, at the same speed. |
| `sprout` | `closed` → `young` | 3.8 s | The whole way once more: coat off, root out, stem up. |

**He taps:** `bean` (The bean), `drop` (The drop of iodine), `water` (The water)

**Must be right:**
- The embryo becomes root, stem and leaves. The two halves (cotyledons) hold starch.
- The question about the worm shows split with embryo: false.

**The picture must not give these answers away:**
- `split` with `{"embryo": false}` (sc31 use): A worm has eaten the tiny plant inside a bean. The two big halves are still there. Can it still become a plant? → No
- `starch` with `{"on": "food"}` (sc31 fresh): You put iodine on a piece of food, and it turns blue-black. What is in the food? → Starch

**Mistakes to make look wrong, or at least never to suggest:**
- sc31: The whole bean turns into the plant. Most of it is stored food.

**Settings to try (all that the lessons use):**
- `{}`
- `{"embryo": false}`
- `{"on": "food"}`

**Pages to look at first:** M29, M33 · A17

### seed-cups

One or two cups with seeds on cotton, seen from the side so that water, seeds and air can be seen. Letters A and B on the cups.

**Status:** done · **Lessons:** sc32, sc33, sc34

| Setting | Usual value | Means |
|---|---|---|
| `count` | `2` | 1 or 2 cups. With 1 only cup A is there |
| `a` | `{"water": "wet", "temp": "warm", "light": "light", "air": true, "seed": "bean"}` | Cup A, always the whole object: water dry, wet or deep (over the seeds); temp warm or cold (in a fridge); light light or dark (under a box, or in the closed fridge); air true or false; seed bean or other |
| `b` | `{"water": "dry", "temp": "warm", "light": "light", "air": true, "seed": "bean"}` | Cup B, the same fields |
| `vessel` | `"cup"` | cup, pot or soil |

| State | The complete picture |
|---|---|
| `before` | The cups as they are before he changes anything: same seeds, same place, no water, box or fridge yet. |
| `ready` | The cups with everything that their settings say. Nothing has sprouted. |
| `after` | Some days later. A cup has sprouted only if it had water that is not over the seeds, air and warmth. |
| `listed` | As ready, with a list on both cups: seed, water, air, place, light. Equal rows are quiet, different rows are lit. The water row compares only whether a cup has water: wet and deep are both yes, dry is no. So wet beside deep lights only the air row. One lit row: the frame is green. Two or more: red. |
| `flooded` | Water stands over the seeds. A warning sign is on the cup. |
| `drowned` | Days later under water: nothing has sprouted. |
| `rescued` | The seeds lie on wet cotton: water below, air above. |
| `flat` | The box stands flat on the table over the warm cup. No air gets in. |
| `gap` | The box stands on small blocks. Air gets in through the gap, light does not. |

| Movement | From → to | About | What moves |
|---|---|---|---|
| `days` | `before` → `after` | 6.4 s | First the cups get what their settings say (he pours water, lowers a seed, puts on the box, closes the fridge). Then days and nights pass, and the seeds that can sprout do. |
| `grow` | `ready` → `after` | 4.6 s | Only the days and nights pass, and the seeds that can sprout do. |
| `compare` | `ready` → `listed` | 4.2 s | The list runs down both cups row by row. The rows that differ light up, and the frame takes its colour. |
| `flood` | `ready` → `flooded` | 3 s | Too much water goes into cup A until it stands over the seeds. The warning shows. |
| `wait` | `flooded` → `drowned` | 3.6 s | Days pass. Nothing sprouts. |
| `rescue` | `flooded` → `rescued` | 3 s | Water is poured off (or the seed is lifted out) until the seeds touch the air. The cotton stays wet. |
| `lift` | `flat` → `gap` | 2.8 s | The box is lifted onto small blocks. Air flows in, no light does. |

**He taps:** `can` (The watering can), `b` (Cup B), `box` (The box)

**Must be right:**
- Sprouting needs water, air and the right warmth. Light is not needed.
- For fridge and box: both dark is fair, the box has a gap.
- The scene works out from the settings which rows differ and which seeds sprout. It says no “fair” or “not fair” in words.

**The picture must not give these answers away:**
- `ready` with `{"a": {"water": "wet", "temp": "warm", "light": "light", "air": true, "seed": "bean"}, "b": {"water": "dry", "temp": "cold", "light": "light", "air": true, "seed": "bean"}}` (sc32 use): Cup A is wet and warm. Cup B is dry and cold. Is this a fair test of water? → No, two things changed
- `ready` with `{"a": {"water": "wet", "temp": "warm", "light": "light", "air": true, "seed": "bean"}, "b": {"water": "dry", "temp": "warm", "light": "light", "air": true, "seed": "other"}}` (sc32 fresh): Two cups, one wet and one dry, in the same place. But there are beans in one and other seeds in the other. Is it fair? → No, the seeds changed too
- `flooded` with `{"a": {"water": "deep", "temp": "warm", "light": "light", "air": false, "seed": "bean"}, "b": {"water": "deep", "temp": "warm", "light": "light", "air": false, "seed": "bean"}, "count": 1, "vessel": "pot"}` (sc33 use): A pot of seeds is so full of water that they lie deep under it for days. Why might they not sprout? → They get no air
- `flooded` with `{"a": {"water": "deep", "temp": "warm", "light": "light", "air": false, "seed": "bean"}, "b": {"water": "deep", "temp": "warm", "light": "light", "air": false, "seed": "bean"}, "count": 1}` (sc33 fresh): Your friend's wet cotton has turned into a small lake, and the beans are covered. What should he do? → Pour water off until the beans touch the air
- `ready` with `{"a": {"water": "wet", "temp": "cold", "light": "light", "air": true, "seed": "bean"}, "b": {"water": "wet", "temp": "cold", "light": "dark", "air": true, "seed": "bean"}, "count": 1, "vessel": "soil"}` (sc34 use): A farmer puts beans into soil that is as cold as a fridge. He waters them well. What will probably happen? → They won't sprout, it is too cold
- `ready` with `{"a": {"water": "wet", "temp": "warm", "light": "dark", "air": true, "seed": "bean"}, "b": {"water": "dry", "temp": "cold", "light": "dark", "air": true, "seed": "bean"}}` (sc34 fresh): A warm cup has wet cotton. The cup in the fridge has dry cotton. Is this a fair test of temperature? → No, the water is different too

**Mistakes to make look wrong, or at least never to suggest:**
- sc32: Change everything at once to see more. Then you learn nothing.
- sc33: More water is always better.
- sc34: The box keeps the bean warm. It is only there for the darkness.

**Settings to try (all that the lessons use):**
- `{"a": {"water": "wet", "temp": "warm", "light": "light", "air": true, "seed": "bean"}, "b": {"water": "dry", "temp": "warm", "light": "light", "air": true, "seed": "bean"}}`
- `{"a": {"water": "wet", "temp": "warm", "light": "light", "air": true, "seed": "bean"}, "b": {"water": "dry", "temp": "cold", "light": "light", "air": true, "seed": "bean"}}`
- `{"a": {"water": "wet", "temp": "warm", "light": "light", "air": true, "seed": "bean"}, "b": {"water": "dry", "temp": "warm", "light": "light", "air": true, "seed": "other"}}`
- `{"a": {"water": "wet", "temp": "warm", "light": "light", "air": true, "seed": "bean"}, "b": {"water": "deep", "temp": "warm", "light": "light", "air": false, "seed": "bean"}}`
- `{"a": {"water": "deep", "temp": "warm", "light": "light", "air": false, "seed": "bean"}, "b": {"water": "deep", "temp": "warm", "light": "light", "air": false, "seed": "bean"}, "count": 1, "vessel": "pot"}`
- `{"a": {"water": "deep", "temp": "warm", "light": "light", "air": false, "seed": "bean"}, "b": {"water": "deep", "temp": "warm", "light": "light", "air": false, "seed": "bean"}, "count": 1}`
- `{"a": {"water": "wet", "temp": "warm", "light": "dark", "air": true, "seed": "bean"}, "b": {"water": "wet", "temp": "cold", "light": "dark", "air": true, "seed": "bean"}}`
- `{"a": {"water": "wet", "temp": "warm", "light": "light", "air": true, "seed": "bean"}, "b": {"water": "wet", "temp": "cold", "light": "dark", "air": true, "seed": "bean"}}`
- `{"a": {"water": "wet", "temp": "cold", "light": "light", "air": true, "seed": "bean"}, "b": {"water": "wet", "temp": "cold", "light": "dark", "air": true, "seed": "bean"}, "count": 1, "vessel": "soil"}`
- `{"a": {"water": "wet", "temp": "warm", "light": "dark", "air": true, "seed": "bean"}, "b": {"water": "dry", "temp": "cold", "light": "dark", "air": true, "seed": "bean"}}`

**Pages to look at first:** M31–33 · A18–20 / M35, M39 · A21 / M37, M39 · A22–25

### unfair-race

Two players in a running race on a pitch.

**Status:** done · **Lessons:** sc32

| State | The complete picture |
|---|---|
| `line` | Two players at the start. One stands closer to the goal and has better shoes. Both things are easy to see. |
| `finished` | The one who was closer and had better shoes is at the goal. Both differences are lit. |

| Movement | From → to | About | What moves |
|---|---|---|---|
| `run` | `line` → `finished` | 3.6 s | They run. The one with both advantages wins. Then the two differences light up together. |

**Mistakes to make look wrong, or at least never to suggest:**
- sc32: Change everything at once to see more. Then you learn nothing.

**Settings to try (all that the lessons use):**
- `{}`

**Pages to look at first:** M31–33 · A18–20

### seed-switches

One seed and four switches: water, air, warmth, sunlight.

**Status:** ready · **Lessons:** sc35

| Setting | Usual value | Means |
|---|---|---|
| `water` | `true` | Switch on or off |
| `air` | `true` | Switch on or off |
| `warm` | `true` | Switch on or off |
| `sun` | `false` | Switch on or off |

| State | The complete picture |
|---|---|
| `ready` | The switches stand as set. The seed is closed. |
| `result` | As set, and the seed has sprouted only if water, air and warmth are on. Sunlight changes nothing. |
| `missed` | Four small results side by side: without water nothing, without air nothing, too cold nothing, without sunlight a sprout. |
| `table` | A table with the three tests. Each row has one missing thing and no sprout. |
| `line` | A line with the sprout in the middle. Left, before it: water, air, warmth. Right, after it: sunlight, fertilizer. |

| Movement | From → to | About | What moves |
|---|---|---|---|
| `run` | `ready` → `result` | 4.2 s | The switches go to their places one by one, then the days run. |
| `miss` | `ready` → `missed` | 7 s | One switch after the other goes off and on again. Each time the seed shows what happens. |
| `table` | `ready` → `table` | 4.8 s | The results of the three tests drop into the table, row by row. |
| `line` | `ready` → `line` | 4.2 s | The things sort themselves to the left or right of the sprout. |

**He taps:** `water` (The water switch)

**Must be right:**
- Sunlight and fertilizer are for later growth, never for the start.
- `ready` in a question must not show whether it will sprout.

**The picture must not give these answers away:**
- `ready` with `{"sun": false}` (sc35 use): Wet cotton, a warm room, but a dark box with a gap for air. Does the bean sprout? → Yes
- `ready` with `{"water": false, "sun": true}` (sc35 fresh): Dry cotton, a warm room, fresh air and a lot of sun. Does it sprout? What would you change? → No, give it water

**Mistakes to make look wrong, or at least never to suggest:**
- sc35: A seed needs sunlight or fertilizer to sprout. Those help later, when it grows.

**Settings to try (all that the lessons use):**
- `{"water": false, "air": false, "warm": false}`
- `{}`
- `{"sun": false}`
- `{"water": false, "sun": true}`

**Pages to look at first:** M41, M42 · A26–27

### tomb-seeds

Wheat seeds in a jar in a dry Egyptian tomb.

**Status:** ready · **Lessons:** sc35

| State | The complete picture |
|---|---|
| `dark` | The jar stands in the dark tomb, closed. |
| `inside` | One seed is large and open: there is still starch inside. No sprout. |

| Movement | From → to | About | What moves |
|---|---|---|---|
| `open` | `dark` → `inside` | 3.6 s | Light falls in, the camera goes to one seed, it opens and shows its starch. |

**Must be right:**
- Never show that these seeds sprout. The book does not say it (M50).

**Mistakes to make look wrong, or at least never to suggest:**
- sc35: A seed needs sunlight or fertilizer to sprout. Those help later, when it grows.

**Settings to try (all that the lessons use):**
- `{}`

**Pages to look at first:** M41, M42 · A26–27

### two-plants

One or two young bean plants in pots on a sunny window or yard, with a ruler behind each.

**Status:** review · **Lessons:** sc41, sc42

| Setting | Usual value | Means |
|---|---|---|
| `count` | `2` | 1 or 2 plants. With 1 only plant A is there |
| `a` | `{"sun": true, "water": true, "fertilizer": false}` | Plant A, always the whole object: sun, water, fertilizer true or false |
| `b` | `{"sun": true, "water": true, "fertilizer": false}` | Plant B, the same fields |

| State | The complete picture |
|---|---|
| `young` | The plants are small and the same size. Box and fertilizer lie beside them, not used. |
| `grown` | Some weeks later. Sun: dark green leaves, thick stem. No sun: yellowish leaves, thin and long stem. Fertilizer with sun and water: taller, with more leaves. |
| `looked` | As grown, with the leaves and then the stems enlarged side by side. |
| `listed` | As grown, with a list on both plants: sun, water, air, warmth, fertilizer. Different rows are lit. |
| `measured` | As grown, with two bar charts of the heights measured every few days. |
| `pale` | One plant in a dark place: long, thin, yellowish. |
| `later` | A bean that has sprouted in a dark box, and beside it the same bean a week later: pale and thin. |
| `lit` | The pale plant stands in the light. It still looks pale. |
| `watered` | The pale plant has got more water and is still in the dark. It still looks pale. |
| `weak` | The plant still has fertilizer and water but no sun: it hangs and gets paler. |

| Movement | From → to | About | What moves |
|---|---|---|---|
| `weeks` | `young` → `grown` | 6.4 s | First each plant gets what its settings say (box on, fertilizer mixed into the water). Then the days run. |
| `look` | `grown` → `looked` | 3.6 s | The box is off. The camera compares the leaves, then the stems. |
| `compare` | `grown` → `listed` | 4 s | The list runs down both plants row by row. The rows that differ light up. |
| `measure` | `young` → `measured` | 5.6 s | He measures again and again. The two bar charts grow, one pulls ahead. |
| `later` | `young` → `later` | 4.6 s | A bean sprouts in the dark box. A week runs: the same bean is pale and thin. |
| `tolight` | `pale` → `lit` | 2.8 s | The plant is carried from the dark place into the light. |
| `morewater` | `pale` → `watered` | 3 s | More water goes into the pot. The plant does not change. |
| `nosun` | `young` → `weak` | 4.4 s | Three helpers stand beside the plant: water, sun, fertilizer. The sun goes away, and the plant weakens. |

**He taps:** `box` (The box), `spoon` (The fertilizer), `sun` (The sun)

**Must be right:**
- Taller is not always healthier: the plant without sun is longer but thin and yellowish.
- Do not show a pale plant getting green again. The book does not say how fast it does.

**The picture must not give these answers away:**
- `pale` with `{"a": {"sun": false, "water": true, "fertilizer": false}, "b": {"sun": false, "water": true, "fertilizer": false}, "count": 1}` (sc41 use): Your friend's plant stands in a dark hall. He waters it every day, but it is long and yellowish. What should he change? → Put it in the light
- `pale` with `{"a": {"sun": false, "water": true, "fertilizer": false}, "b": {"sun": false, "water": true, "fertilizer": false}, "count": 1}` (sc41 fresh): He gives it more water instead. Will that help? → No
- `grown` with `{"a": {"sun": true, "water": true, "fertilizer": true}, "b": {"sun": false, "water": true, "fertilizer": false}}` (sc42 fresh): Plant A had fertilizer and sun. Plant B had no fertilizer and stood in the shade. A grew better. Was it the fertilizer? → You can't know, two things were different

**Mistakes to make look wrong, or at least never to suggest:**
- sc41: A taller plant is always a healthier plant.
- sc42: Fertilizer can do the job of sunlight.

**Settings to try (all that the lessons use):**
- `{"a": {"sun": true, "water": true, "fertilizer": false}, "b": {"sun": false, "water": true, "fertilizer": false}}`
- `{"a": {"sun": false, "water": true, "fertilizer": false}, "b": {"sun": false, "water": true, "fertilizer": false}, "count": 1}`
- `{"a": {"sun": true, "water": true, "fertilizer": false}, "b": {"sun": true, "water": true, "fertilizer": true}}`
- `{"a": {"sun": true, "water": true, "fertilizer": true}, "b": {"sun": true, "water": true, "fertilizer": true}, "count": 1}`
- `{"a": {"sun": true, "water": true, "fertilizer": true}, "b": {"sun": false, "water": true, "fertilizer": false}}`

**Pages to look at first:** M45, M49 · A28 / M47, M49 · A29–31

### field

A field in the Nile valley, seen from the side with a cut through the soil. Dots in the soil are nutrients.

**Status:** review · **Lessons:** sc42

| Setting | Usual value | Means |
|---|---|---|
| `river` | `true` | true: the Nile runs beside the field |

| State | The complete picture |
|---|---|
| `before` | The river is low. The field has its old soil. |
| `mud` | The water has gone down again. A layer of dark mud with many nutrients lies on the field. |
| `poor` | The field has sun and water, but almost no nutrients in the soil. The plants are small. |
| `fed` | Fertilizer is in the soil: many nutrients, bigger plants. |

| Movement | From → to | About | What moves |
|---|---|---|---|
| `flood` | `before` → `mud` | 5.2 s | The river rises over the field, goes back and leaves dark mud. |
| `feed` | `poor` → `fed` | 4.2 s | The farmer spreads fertilizer. The roots take the nutrients in, and the plants grow. |

**The picture must not give these answers away:**
- `poor` with `{"river": false}` (sc42 use): A field has enough sun and water, but few nutrients are left in its soil. What can the farmer add? → Fertilizer

**Mistakes to make look wrong, or at least never to suggest:**
- sc42: Fertilizer can do the job of sunlight.

**Settings to try (all that the lessons use):**
- `{}`
- `{"river": false}`

**Pages to look at first:** M47, M49 · A29–31

## Package flowers: Flowers and the microscope (7 scenes)

### plant-year

A year wheel with the plant in the middle: seed, sprout, leaves, flower, fruit, dry plant.

**Status:** ready · **Lessons:** sc21, sc53

| Setting | Usual value | Means |
|---|---|---|
| `plant` | `"luffa"` | luffa, tomato or pumpkin |
| `wheel` | `true` | false: the wheel is hidden, for questions |
| `thermometer` | `false` | true: a thermometer stands beside the wheel |

| State | The complete picture |
|---|---|
| `seed` | A seed in the soil. The wheel stands at the start. |
| `flower` | The plant has open flowers and no fruit yet. |
| `fruit` | The flower has become a fruit. It is cut open a little: seeds are inside. |
| `dry` | The plant is brown and dry in winter. A dry fruit hangs on it, closed. |
| `seeds` | The dry plant has dropped its seeds, and the wheel points to the start again. |
| `soil` | The plant above is dry and gone. Its seeds lie in the cold soil. |
| `new` | New young plants grow from the seeds. It is warm. |
| `cold` | The thermometer is low. The plant withers. |

| Movement | From → to | About | What moves |
|---|---|---|---|
| `year` | `seed` → `seeds` | 8.4 s | The wheel turns once: sprout, leaves, flower, fruit, dry plant. The last picture drops seeds. |
| `weather` | `seed` → `cold` | 6.4 s | Warm: the stem gets tall, the leaves spread, the flowers open. Then the thermometer falls, and the plant starts to wither. |
| `open` | `dry` → `new` | 4.8 s | The dry fruit opens, seeds fall out. It gets warm, and a new plant grows from one of them. |
| `sprout` | `soil` → `new` | 3.8 s | It gets warm. The seeds sprout. |
| `fruit` | `flower` → `fruit` | 3.6 s | The flower falls off, the fruit grows, and its inside shows the seeds. |

**He taps:** `wheel` (The year wheel), `fruit` (The dry fruit)

**Must be right:**
- Luffa and pumpkin have yellow flowers.
- The fruit grows from a female flower (luffa-flower, luffa-bags).

**The picture must not give these answers away:**
- `soil` with `{"plant": "pumpkin", "wheel": false}` (sc21 use): A pumpkin plant dried up in winter. Its seeds are still in the soil. What can happen when it gets warm? → The seeds sprout, and new plants grow
- `flower` with `{"wheel": false}` (sc21 fresh): A plant has open flowers but no fruit yet. What comes next, and what will be inside? → The fruit, with seeds inside

**Mistakes to make look wrong, or at least never to suggest:**
- sc21: The plant died, so its life is finished. The seeds carry it on.
- sc53: Pollen is a seed. The seeds are made inside the fruit, after pollination. And don't say “no plant makes fruit without pollen”: this test shows it for the luffa only.

**Settings to try (all that the lessons use):**
- `{"wheel": false}`
- `{}`
- `{"thermometer": true}`
- `{"plant": "tomato"}`
- `{"plant": "pumpkin", "wheel": false}`

**Pages to look at first:** M21, M25 · A11–12 / M61–63 · A35–36

### luffa-flower

Two yellow flowers of one plant, large. One is male, one is female.

**Status:** ready · **Lessons:** sc51

| Setting | Usual value | Means |
|---|---|---|
| `plant` | `"luffa"` | luffa or pumpkin |
| `left` | `"male"` | male, female or none |
| `right` | `"female"` | male, female or none |

| State | The complete picture |
|---|---|
| `closed` | The flowers from the front and outside. Both are yellow. The part under the petals is covered by a leaf. |
| `inside` | The view into the flowers: a stamen with yellow powder in the male one, a pistil in the female one. |
| `bump` | The flowers from the side, petals closed. The female one has a small swelling under the petals, the male one a plain stalk. |
| `under` | As bump, with the swelling enlarged beside the plain stalk. |
| `parts` | One flower taken apart from outside to inside: green sepals, yellow petals, then the stamen or the pistil. |
| `powder` | As inside, and yellow powder lies under the male flower. |

| Movement | From → to | About | What moves |
|---|---|---|---|
| `open` | `closed` → `inside` | 3.2 s | The petals of each flower open and the camera looks inside. |
| `under` | `closed` → `under` | 3.2 s | The leaf goes away, a finger goes under each flower. The swelling shows. |
| `apart` | `closed` → `parts` | 4.8 s | The parts come off one after the other: sepals, petals, and the middle stays. |
| `shake` | `inside` → `powder` | 2.8 s | The male flower shakes, and yellow powder falls. |

**He taps:** `left` (The first flower), `right` (The other flower)

**Must be right:**
- Both flowers are yellow. He tells them apart by shape, never by colour or side.
- Male: stamen with pollen. Female: pistil, swelling at the base (M53-54, M63).

**The picture must not give these answers away:**
- `inside` with `{"plant": "pumpkin", "left": "male", "right": "none"}` (sc51 use): You look into a pumpkin flower. In the middle there is a stamen full of yellow powder. Can this flower turn into a pumpkin? → No, it is a male flower
- `bump` with `{"left": "none", "right": "female"}` (sc51 fresh): You can't see inside, but there is a small swelling under the petals. Which flower is it? → A female one

**Mistakes to make look wrong, or at least never to suggest:**
- sc51: All flowers in the world are only male or only female. This is about plants like luffa and pumpkin.

**Settings to try (all that the lessons use):**
- `{}`
- `{"plant": "pumpkin"}`
- `{"plant": "pumpkin", "left": "male", "right": "none"}`
- `{"left": "none", "right": "female"}`

**Pages to look at first:** M53, M54, M63 · A32

### luffa-bags

Two female luffa flowers on one plant, with paper bags. Flower 1 gets pollen, flower 2 does not.

**Status:** ready · **Lessons:** sc53

| State | The complete picture |
|---|---|
| `buds` | Two female buds, not open yet. Bags lie beside them. A bee is near. |
| `bagged` | Both flowers are in closed bags. They look the same. |
| `dusted` | The bag of flower 1 is open, pollen lies on its pistil. Bag 2 is closed. |
| `closed` | Both bags are closed again. A small yellow mark shows where the pollen is. |
| `grown` | Flower 1: its base is a small luffa, cut open to show seeds. Flower 2: yellow, on the ground. |

| Movement | From → to | About | What moves |
|---|---|---|---|
| `bag` | `buds` → `bagged` | 3.2 s | A bag goes on each bud. The bee comes and cannot get in. |
| `pollen` | `bagged` → `dusted` | 3.2 s | He opens one bag. A small brush carries pollen to the pistil. |
| `close` | `dusted` → `closed` | 2.2 s | The bag goes back on. |
| `days` | `dusted` → `grown` | 6.4 s | The bag closes, days run. The base with pollen swells into a fruit with seeds. The other flower turns yellow and falls off. |

**He taps:** `brush` (The brush with pollen on it), `bag` (The bag)

**Must be right:**
- Only the pollen is different. This is shown for the luffa only.
- Seeds are made inside the fruit. Pollen is not a seed.

**Mistakes to make look wrong, or at least never to suggest:**
- sc53: Pollen is a seed. The seeds are made inside the fruit, after pollination. And don't say “no plant makes fruit without pollen”: this test shows it for the luffa only.

**Settings to try (all that the lessons use):**
- `{}`

**Pages to look at first:** M61–63 · A35–36

### bee-visit

A luffa garden with a male and several female flowers.

**Status:** ready · **Lessons:** sc53

| Setting | Usual value | Means |
|---|---|---|
| `bees` | `true` | false: no bees come |
| `to` | `"female"` | Where pollen is brought to: female or male |

| State | The complete picture |
|---|---|
| `start` | The flowers are open. No pollen has moved. |
| `carried` | A bee sits on a female flower, yellow powder on its body and on the pistil. |
| `after` | Days later. Female flowers with pollen: small luffas. Female flowers without: yellow, fallen off. Male flowers never have a fruit. |

| Movement | From → to | About | What moves |
|---|---|---|---|
| `carry` | `start` → `carried` | 4.6 s | A bee visits the male flower, gets powder on its body and flies to a female one. |
| `days` | `start` → `after` | 5.4 s | With bees they carry pollen first. Then the days run, and each flower shows what its settings lead to. |

**The picture must not give these answers away:**
- `start` with `{"bees": false}` (sc53 use): A luffa garden has many flowers, but no bees come and nobody brings pollen. What happens to the female flowers? → They turn yellow and fall off
- `start` with `{"to": "male"}` (sc53 fresh): Someone puts pollen on another male flower. Will a luffa grow there? → No

**Mistakes to make look wrong, or at least never to suggest:**
- sc53: Pollen is a seed. The seeds are made inside the fruit, after pollination. And don't say “no plant makes fruit without pollen”: this test shows it for the luffa only.

**Settings to try (all that the lessons use):**
- `{}`
- `{"bees": false}`
- `{"to": "male"}`

**Pages to look at first:** M61–63 · A35–36

### slide-prep

A glass slide on a table, from the side.

**Status:** drawing · **Lessons:** sc52a

| State | The complete picture |
|---|---|
| `ready` | A slide with a drop of water and pollen in it. The thin cover glass stands at one side, tilted. |
| `covered` | The cover glass lies flat. No air bubbles. |

| Movement | From → to | About | What moves |
|---|---|---|---|
| `lower` | `ready` → `covered` | 3.6 s | The cover glass goes down slowly from one side, and the water spreads under it. |

**He taps:** `glass` (The thin glass)

**Mistakes to make look wrong, or at least never to suggest:**
- sc52a: Start with the strongest lens. Its view is narrow and dark, so it is hard to find anything.

**Settings to try (all that the lessons use):**
- `{}`

**Pages to look at first:** M56–59 · A33–34

### microscope

A school microscope from the side, and beside it the round view through it.

**Status:** done · **Lessons:** sc52a

| Setting | Usual value | Means |
|---|---|---|
| `eyepiece` | `10` | Number on the eyepiece |
| `objective` | `10` | Number on the objective that is used |
| `names` | `["eyepiece", "objective lens", "stage", "adjustment knob", "reflector"]` | Labels for the five parts |

| State | The complete picture |
|---|---|
| `bench` | The microscope with its numbers. The round view is dark. No product is shown. |
| `wide` | The lowest lens is in place. The view is wide and bright, the pollen is small and blurry. |
| `sharp` | The lens is a little farther away than at its closest point. The pollen is sharp. |
| `named` | The five parts have their labels. |
| `bright` | The reflector is turned to a bright window. The view is bright. |
| `cracked` | The lens stands on the slide, and the glass has a crack. |
| `times` | The two numbers and their product stand beside the microscope, and the pollen is that much bigger. |
| `both` | Two views side by side: low power wide and bright, high power narrow and darker, with bigger pollen. |

| Movement | From → to | About | What moves |
|---|---|---|---|
| `low` | `bench` → `wide` | 2.8 s | The lowest lens turns into its place. The view opens wide. |
| `focus` | `wide` → `sharp` | 5.2 s | Seen from the side the lens comes close to the glass. Then he looks in, the lens moves away, and the picture gets sharp. |
| `parts` | `bench` → `named` | 5 s | The parts light up in the order in which he uses them, each with its label. |
| `light` | `bench` → `bright` | 2.8 s | The reflector turns to the window. The dark view gets bright. |
| `crash` | `wide` → `cracked` | 3 s | He looks in and turns the lens down. It hits the glass. A crack. |
| `multiply` | `bench` → `times` | 3 s | The number of the eyepiece and the number of the objective move together and multiply. |
| `both` | `sharp` → `both` | 3.6 s | The view divides: the same pollen with low and with high power. |

**He taps:** `lens` (The lowest lens), `knob` (The knob), `mirror` (The reflector)

**Must be right:**
- Never in direct sunlight: the reflector points to a bright window, not to the sun (M56-59).
- Focusing moves the lens away from the slide.

**The picture must not give these answers away:**
- `bench` with `{"objective": 40}` (sc52a use): The eyepiece is 10× and the objective is 40×. How many times bigger does it look? → 400 times
- `bench` with `{"objective": 4}` (sc52a fresh): You can choose a 4× or a 40× objective. Which one first, and why? → 4×, the view is wide and bright

**Mistakes to make look wrong, or at least never to suggest:**
- sc52a: Start with the strongest lens. Its view is narrow and dark, so it is hard to find anything.

**Settings to try (all that the lessons use):**
- `{}`
- `{"objective": 40}`
- `{"objective": 4}`

**Pages to look at first:** M56–59 · A33–34

### microscope-view

Left: the slide on the stage with two fingers on it. Right: the round view through the microscope.

**Status:** drawing · **Lessons:** sc52b

| Setting | Usual value | Means |
|---|---|---|
| `thing` | `"pollen"` | pollen or F (the letter) |
| `at` | `"centre"` | Where the thing is in the view at the start: centre, left, right, top or bottom |
| `push` | `"right"` | Which way he pushes the slide: right, left, up or down |

| State | The complete picture |
|---|---|
| `start` | The slide in the middle of the stage. In the view the thing is at its place. The view is always turned: upside down and swapped. |
| `moved` | The slide has moved one step in the push direction. In the view the thing has moved the opposite way (from an edge: into the middle). |
| `flipped` | The letter on the slide and the letter in the view side by side: upside down and left and right swapped. |

| Movement | From → to | About | What moves |
|---|---|---|---|
| `push` | `start` → `moved` | 2.8 s | Fingers push the slide. At the same time the thing in the view goes the opposite way. |
| `look` | `start` → `flipped` | 3.2 s | The camera goes from the slide to the view. The letter stands on its head and points the other way. |

**He taps:** `slide` (The slide)

**Must be right:**
- Turning by 180 degrees: up is down and left is right (M57).
- `start` must not show the push direction. It gives the answer away.

**The picture must not give these answers away:**
- `start` with `{"at": "top", "push": "up"}` (sc52b use): The pollen is at the top edge of the view. Which way do you push the slide to bring it to the middle? → Up
- `start` with `{"at": "right", "push": "right"}` (sc52b fresh): It is at the right edge now. Which way? → To the right

**Mistakes to make look wrong, or at least never to suggest:**
- sc52b: The microscope is broken.

**Settings to try (all that the lessons use):**
- `{"at": "centre", "push": "right"}`
- `{"at": "centre", "push": "up"}`
- `{"thing": "F"}`
- `{"at": "left", "push": "left"}`
- `{"at": "top", "push": "up"}`
- `{"at": "right", "push": "right"}`

**Pages to look at first:** M57 · A33–34

## Package life: People and animals (7 scenes)

### life-line

Five drawn pictures of one person: infancy, childhood, youth, adulthood, old age.

**Status:** done · **Lessons:** sc61

| Setting | Usual value | Means |
|---|---|---|
| `stage` | `"infancy"` | Which picture is close: infancy, childhood or later (the last three one after the other) |
| `words` | `true` | false: no stage names, for questions |

| State | The complete picture |
|---|---|
| `mixed` | The pictures of a baby, a school child and a grandfather, mixed, without names. |
| `ordered` | All five pictures on a line in their order, with names. |
| `one` | Only the picture of the chosen stage, large, without a name. |
| `visited` | The chosen stage, large, doing what belongs to it. With its name if words is true. |
| `newline` | The line ends in a new baby, and a second line starts there. |
| `three` | A young plant, a kitten and a child on three lines. All three get bigger. |

| Movement | From → to | About | What moves |
|---|---|---|---|
| `order` | `mixed` → `ordered` | 5.2 s | The pictures sort themselves on the line. One person grows and changes along it. |
| `visit` | `one` → `visited` | 3.2 s | The picture comes to life: a baby is held, a child walks to school, or youth, adulthood and old age follow each other. |
| `next` | `ordered` → `newline` | 3.8 s | A new baby appears beside the grown-ups, and its own line begins. |
| `others` | `ordered` → `three` | 3.8 s | A baby plant and a kitten join, and all three grow. |

**He taps:** `baby` (The baby)

**Must be right:**
- Order: infancy, childhood, youth, adulthood, old age (M65).
- Drawn people, never real ones.

**The picture must not give these answers away:**
- `one` with `{"stage": "infancy", "words": false}` (sc61 use): Someone is very small and needs help with food, care and everything else. Which stage is it? → Infancy
- `one` with `{"stage": "childhood", "words": false}` (sc61 fresh): A baby has grown. Now it walks, talks and will soon go to school. Which stage is it in? → Childhood

**Mistakes to make look wrong, or at least never to suggest:**
- sc61: Growing only means getting taller. The body also gets stronger and more complex.

**Settings to try (all that the lessons use):**
- `{}`
- `{"stage": "infancy"}`
- `{"stage": "childhood"}`
- `{"stage": "later"}`
- `{"stage": "infancy", "words": false}`
- `{"stage": "childhood", "words": false}`

**Pages to look at first:** M65 · A37–38

### family

A drawn family: mother, father, one child, or two pairs.

**Status:** drawing · **Lessons:** sc62

| Setting | Usual value | Means |
|---|---|---|
| `child` | `"boy"` | boy or girl |
| `links` | `{"eyes": "mother", "nose": "father", "hair": "mother"}` | Which feature the child shares with whom. Always the whole object |

| State | The complete picture |
|---|---|
| `plain` | The family stands together. The shared features are drawn alike, but no line shows them. |
| `linked` | A line runs from each feature of the child to the parent who has it too. |
| `paired` | A boy beside his mother and a girl beside her father, with the shared features lit. |
| `marked` | Same features have one mark, different ones another. |
| `cared` | The parents hold, feed and protect a small child. |

| Movement | From → to | About | What moves |
|---|---|---|---|
| `trace` | `plain` → `linked` | 3.6 s | Feature after feature lights up, and a line runs to the parent. |
| `pairs` | `plain` → `paired` | 4.2 s | The two pairs stand side by side. One feature at a time is compared. |
| `mark` | `plain` → `marked` | 3.6 s | Marks appear on what is the same and on what is different. |
| `care` | `plain` → `cared` | 3.6 s | The parents pick the small child up, feed and protect it. |

**He taps:** `feature` (A feature of the child)

**Must be right:**
- Drawn family only, never real people.
- Every child has features from both parents, never a copy of one. A question may name only the features that it needs.

**The picture must not give these answers away:**
- `plain` with `{"child": "boy", "links": {"nose": "father", "hair": "mother"}}` (sc62 use): A boy has his father's nose and his mother's hair. Where do his features come from? → From both parents
- `plain` with `{"child": "girl", "links": {"eyes": "father", "nose": "father", "hair": "mother"}}` (sc62 fresh): A girl looks a lot like her father and only a little like her mother. Can that be? → Yes

**Mistakes to make look wrong, or at least never to suggest:**
- sc62: A child is a copy of one parent.

**Settings to try (all that the lessons use):**
- `{"child": "boy", "links": {"eyes": "mother"}}`
- `{}`
- `{"child": "boy", "links": {"nose": "father", "hair": "mother"}}`
- `{"child": "girl", "links": {"eyes": "father", "nose": "father", "hair": "mother"}}`

**Pages to look at first:** M67, M70 · A39, A41 · use a drawn family, never real people

### three-pillars

A building on three pillars: food, sleep, exercise. A player lives in it.

**Status:** drawing · **Lessons:** sc63

| Setting | Usual value | Means |
|---|---|---|
| `pillar` | `"food"` | The pillar that is meant: food, sleep or exercise |

| State | The complete picture |
|---|---|
| `standing` | All three pillars hold the building. It stands straight. |
| `leaning` | The meant pillar is away. The building leans to that side. |
| `inside` | A look into the meant pillar. Food: milk, vegetables, fruit. Sleep: small builders at work at night. Exercise: a beating heart and stronger muscles. |
| `covered` | The building leans, but fog hides all three pillars. |
| `planned` | One day of a player with all three things in it: food, exercise, sleep. |

| Movement | From → to | About | What moves |
|---|---|---|---|
| `take` | `standing` → `leaning` | 2.6 s | The meant pillar goes away, and the building leans. |
| `back` | `leaning` → `standing` | 2.6 s | The pillar comes back, and the building stands. |
| `inside` | `standing` → `inside` | 4.2 s | The camera goes into the pillar and shows its work. |
| `plan` | `standing` → `planned` | 5 s | A day from morning to night fills up with food, exercise and sleep. |
| `reveal` | `covered` → `leaning` | 2.6 s | The fog goes. The empty place shows. |

**He taps:** `pillar` (The pillar)

**Must be right:**
- `covered` must not show which pillar is missing.

**The picture must not give these answers away:**
- `covered` with `{"pillar": "exercise"}` (sc63 use): Your friend eats well and sleeps well but never moves. What is missing? → Proper exercise
- `covered` with `{"pillar": "food"}` (sc63 fresh): Another friend trains and sleeps enough, but eats only sweets. What is missing? → A healthy diet

**Mistakes to make look wrong, or at least never to suggest:**
- sc63: A lot of one can replace the others.

**Settings to try (all that the lessons use):**
- `{}`
- `{"pillar": "food"}`
- `{"pillar": "sleep"}`
- `{"pillar": "exercise"}`

**Pages to look at first:** M69 · A40–44

### cat-family

A mother cat, her place, and her kittens.

**Status:** ready · **Lessons:** sc71

| State | The complete picture |
|---|---|
| `mother` | The mother cat with a round belly. No kittens and no egg. |
| `kittens` | Very small kittens lie beside her. |
| `fed` | She has cleaned them, and they drink her milk. |
| `close` | One newborn kitten close up. It already has the face of a cat. |
| `grown` | The kittens are grown and look like their mother and father, who sit beside them. |

| Movement | From → to | About | What moves |
|---|---|---|---|
| `birth` | `mother` → `kittens` | 3.4 s | Night and morning pass in the window. Then small kittens lie beside her. The birth itself is not shown. |
| `feed` | `kittens` → `fed` | 3.4 s | She licks them clean, then they drink. |
| `look` | `kittens` → `close` | 2.6 s | The camera goes to one kitten. |
| `grow` | `kittens` → `grown` | 4.6 s | Time runs, and they grow. |

**He taps:** `mother` (The mother cat), `kitten` (A kitten)

**Mistakes to make look wrong, or at least never to suggest:**
- sc71: All animals are born the same way. Some hatch from eggs.

**Settings to try (all that the lessons use):**
- `{}`

**Pages to look at first:** M73, M77 · A45

### birth-or-egg

Animals on cards, and two groups: gives birth, lays eggs.

**Status:** drawing · **Lessons:** sc71, sc72, sc73

| Setting | Usual value | Means |
|---|---|---|
| `animals` | `["cat", "chicken", "fish"]` | One to three of: cat, dog, camel, chicken, duck, fish, frog, snake, kitten, chick |
| `heads` | `["gives birth", "lays eggs"]` | The heads of the two groups |
| `rows` | `["How are they born?", "Where do they live?", "Who is like them?"]` | The heads of the table |

| State | The complete picture |
|---|---|
| `cards` | The animals on their cards. No group, no egg, no young. |
| `sorted` | Every animal stands in its group, with its young beside it: a baby, or an egg that opens. |
| `table` | A table with one column for each animal and three rows as pictures. |
| `milk` | The one that drinks milk from its mother is lit and drinks. The others eat other food. |

| Movement | From → to | About | What moves |
|---|---|---|---|
| `sort` | `cards` → `sorted` | 3.4 s | Each card goes to its group, and its young appear. |
| `table` | `cards` → `table` | 5.6 s | The table fills cell by cell: born or egg, land or water, the animal that is like it. |
| `milk` | `cards` → `milk` | 3.4 s | The kitten drinks its mother's milk. Chick and fish do not. |

**Must be right:**
- Birth: cat, dog, camel. Eggs: chicken, duck, fish, frog, snake (M77-79). A dog is like a cat, a duck is like a chicken.
- `cards` must not hint at the group.

**The picture must not give these answers away:**
- `cards` with `{"animals": ["dog"]}` (sc71 use): A dog has puppies. Do they hatch, or are they born as babies? → They are born as babies
- `cards` with `{"animals": ["camel"]}` (sc71 fresh): A camel gives birth. Is it like a cat or like a fish here? → Like a cat
- `cards` with `{"animals": ["frog"]}` (sc72 use): A frog lays eggs too. What do we call it when the young come out? → Hatching
- `cards` with `{"animals": ["camel", "snake", "frog"]}` (sc73 fresh): Camel, snake, frog: who lays eggs, and who gives birth? → The snake and the frog lay eggs, the camel gives birth

**Mistakes to make look wrong, or at least never to suggest:**
- sc71: All animals are born the same way. Some hatch from eggs.
- sc72: The water is safe, so she lays many. It is the other way round.
- sc73: A nature reserve is a zoo or a fun park.

**Settings to try (all that the lessons use):**
- `{"animals": ["kitten", "chick", "fish"]}`
- `{"animals": ["dog"]}`
- `{"animals": ["camel"]}`
- `{"animals": ["frog"]}`
- `{"animals": ["cat", "chicken", "fish"]}`
- `{"animals": ["dog", "duck"]}`
- `{"animals": ["camel", "snake", "frog"]}`

**Pages to look at first:** M73, M77 · A45 / M75, M79 · A45–47 · the numbers in the picture are only a picture, not a fact / M77–79 · A47–49 · Egypt's examples: Ras Mohammed and the White Desert

### fish-eggs

Open water with the eggs of a fish. The mother swims away.

**Status:** ready · **Lessons:** sc72

| Setting | Usual value | Means |
|---|---|---|
| `eggs` | `"many"` | few, many or three |

| State | The complete picture |
|---|---|
| `laid` | The eggs lie in open water. Nothing has happened yet. |
| `after` | The dangers have passed. few or three: almost none or none are left. many: many small fish swim on. |
| `egg` | One egg close up. Something moves inside. |
| `out` | A very small fish is beside the open egg. |
| `sides` | Left the cat with a few babies close to her. Right many eggs alone in open water. |

| Movement | From → to | About | What moves |
|---|---|---|---|
| `dangers` | `laid` → `after` | 5.6 s | Eggs hatch into small fish. Bigger fish pass by, and some are gone. |
| `hatch` | `egg` → `out` | 3.6 s | The egg opens, and a very small fish swims out by itself. |
| `sides` | `laid` → `sides` | 3.4 s | The picture divides: cat and fish side by side. |

**He taps:** `eggs` (The eggs)

**Must be right:**
- The numbers of eggs in the picture are not a fact.
- No blood. Lost ones just disappear behind a bigger fish.

**The picture must not give these answers away:**
- `laid` with `{"eggs": "three"}` (sc72 fresh): Think of a fish that lays only three eggs in open water and swims away. What could go wrong? → Maybe none of the young survive

**Mistakes to make look wrong, or at least never to suggest:**
- sc72: The water is safe, so she lays many. It is the other way round.

**Settings to try (all that the lessons use):**
- `{"eggs": "many"}`
- `{"eggs": "few"}`
- `{}`
- `{"eggs": "three"}`

**Pages to look at first:** M75, M79 · A45–47 · the numbers in the picture are only a picture, not a fact

### animal-line

A line of one kind of animal through time, parents to young, and the place where they live.

**Status:** ready · **Lessons:** sc73

| Setting | Usual value | Means |
|---|---|---|
| `builders` | `false` | true: machines stand at the edge and want to build there |

| State | The complete picture |
|---|---|
| `start` | Some animals of one kind in their home. The line of time begins. |
| `stopped` | No young were born. The line stops, the home is empty. |
| `threat` | The animals in their home without protection (with builders at the edge if set). |
| `safe` | A fence with a sign of a nature reserve stands around the home. Young animals are there, and the line goes on. |

| Movement | From → to | About | What moves |
|---|---|---|---|
| `time` | `start` → `stopped` | 5.2 s | First young are born and the line goes on. Then no more are born: the line gets thin and stops. |
| `protect` | `threat` → `safe` | 4.6 s | The fence goes around the home. Young are born safely, and the line goes on. |

**He taps:** `fence` (The fence)

**Must be right:**
- A nature reserve is not a zoo: no cages, no visitors.

**The picture must not give these answers away:**
- `threat` with `{"builders": true}` (sc73 use): People want to build where a rare animal has its babies. What can the country do, and why? → Make it a nature reserve

**Mistakes to make look wrong, or at least never to suggest:**
- sc73: A nature reserve is a zoo or a fun park.

**Settings to try (all that the lessons use):**
- `{}`
- `{"builders": true}`

**Pages to look at first:** M77–79 · A47–49 · Egypt's examples: Ras Mohammed and the White Desert

## Package weather: Weather, water and winter (10 scenes)

### lizard-year

Sunny ground with rocks, and a cut through the soil below.

**Status:** drawing · **Lessons:** sc22

| Setting | Usual value | Means |
|---|---|---|
| `animal` | `"lizard"` | lizard, snake or frog |

| State | The complete picture |
|---|---|
| `empty` | Winter. Rocks and ground without any animal. The soil is closed. |
| `hot` | Summer. The animal is on a sunny rock. The thermometer is high. |
| `cold` | Winter. The cut through the ground shows the animal lying still in the soil or in a crack. |
| `fed` | Summer. The animal has caught its food. |
| `saved` | As cold, with an energy bar that is still almost full. |

| Movement | From → to | About | What moves |
|---|---|---|---|
| `cool` | `hot` → `cold` | 6 s | The thermometer falls. The animal runs, gets slower, goes into the ground and lies still. |
| `hunt` | `hot` → `fed` | 3.8 s | It warms up on the rock and runs after its food. |
| `save` | `cold` → `saved` | 4.2 s | Weeks pass. The animal lies still, and its energy bar goes down very slowly. |
| `dig` | `empty` → `cold` | 3 s | The ground opens in a cut and shows the animal, still. |

**He taps:** `dial` (The thermometer)

**Must be right:**
- `empty` must not show where the animal is.

**The picture must not give these answers away:**
- `empty` with `{"animal": "snake"}` (sc22 use): You can't find a single snake in a cold winter. Where is it probably, and why? → Still in the soil or between rocks, to save energy

**Mistakes to make look wrong, or at least never to suggest:**
- sc22: The lizard is dead, or it flew away. It is hiding and saving energy.

**Settings to try (all that the lessons use):**
- `{}`
- `{"animal": "snake"}`

**Pages to look at first:** M23, M25 · A13–16 · the word “migration” is in A and in the Chapter 2 model answers

### stay-or-go

Two pictures side by side in winter: an animal in its hole, and birds.

**Status:** drawing · **Lessons:** sc22

| Setting | Usual value | Means |
|---|---|---|
| `words` | `true` | false: the two names are hidden, for questions |
| `names` | `["hibernation", "migration"]` | The two names |

| State | The complete picture |
|---|---|
| `before` | Autumn. The animal is at its hole, the birds are on the water. No names. |
| `both` | Winter. Left it lies still in its hole. Right the birds have arrived in a warm place. Names if words is true. |

| Movement | From → to | About | What moves |
|---|---|---|---|
| `go` | `before` → `both` | 4.6 s | It gets cold. One goes into its hole and lies still, the others fly away to a warm place. |

**The picture must not give these answers away:**
- `before` with `{"words": false}` (sc22 fresh): One animal lies still in its hole all winter. Another flies to a warm country. What do we call each one? → First hibernation, then migration

**Mistakes to make look wrong, or at least never to suggest:**
- sc22: The lizard is dead, or it flew away. It is hiding and saving energy.

**Settings to try (all that the lessons use):**
- `{}`
- `{"words": false}`

**Pages to look at first:** M23, M25 · A13–16 · the word “migration” is in A and in the Chapter 2 model answers

### fox-ears

A fennec fox in the hot desert.

**Status:** drawing · **Lessons:** sc22

| State | The complete picture |
|---|---|
| `warm` | The fox stands in the heat. Its ears are huge. |
| `cooled` | Warm blood is visible in the ears, wind goes over them, and the fox is cooler. |

| Movement | From → to | About | What moves |
|---|---|---|---|
| `cool` | `warm` → `cooled` | 3.6 s | Warm blood flows into the ears, the wind takes the heat away. |

**Mistakes to make look wrong, or at least never to suggest:**
- sc22: The lizard is dead, or it flew away. It is hiding and saving energy.

**Settings to try (all that the lessons use):**
- `{}`

**Pages to look at first:** M23, M25 · A13–16 · the word “migration” is in A and in the Chapter 2 model answers

### egypt-map

A simple map of Egypt and what lies around it.

**Status:** done · **Lessons:** sc22, sc73, sc93

| Setting | Usual value | Means |
|---|---|---|
| `layer` | `"birds"` | birds, reserves or nile |
| `places` | `["Ras Mohammed", "White Desert"]` | Names on the reserves layer |

| State | The complete picture |
|---|---|
| `plain` | The map without anything on it. |
| `shown` | birds: flamingos and ducks have arrived in Egypt from the north. reserves: the two places are lit with their names. nile: the water has come from the mountains of Ethiopia down to Egypt. |

| Movement | From → to | About | What moves |
|---|---|---|---|
| `fly` | `plain` → `shown` | 4.6 s | Flamingos and ducks fly to Egypt. |
| `light` | `plain` → `shown` | 3.2 s | The two reserves light up, one after the other. |
| `flow` | `plain` → `shown` | 5.2 s | Rain falls on the high mountains of Ethiopia, and the water runs down to Egypt. |

**Must be right:**
- Ras Mohammed: south tip of Sinai. White Desert: Western Desert. Take the places from a real map.
- The nile layer needs a view that reaches to Ethiopia.

**Mistakes to make look wrong, or at least never to suggest:**
- sc22: The lizard is dead, or it flew away. It is hiding and saving energy.
- sc73: A nature reserve is a zoo or a fun park.
- sc93: New water is made every time it rains. It is the same water, changing its state.

**Settings to try (all that the lessons use):**
- `{"layer": "birds"}`
- `{"layer": "reserves"}`
- `{"layer": "nile"}`

**Pages to look at first:** M23, M25 · A13–16 · the word “migration” is in A and in the Chapter 2 model answers / M77–79 · A47–49 · Egypt's examples: Ras Mohammed and the White Desert / M99–101 · A58–62

### sky-eight

One or two skies over a pitch. A grid divides each sky into 8 equal parts.

**Status:** done · **Lessons:** sc81

| Setting | Usual value | Means |
|---|---|---|
| `skies` | `[{"covered": 3}]` | One or two skies: covered 0 to 8, fall none, rain or snow, tone white or dark |
| `signs` | `["sunny", "cloudy", "rain", "snow"]` | The words on the sign |

| State | The complete picture |
|---|---|
| `sky` | The skies with their clouds. No grid, no number, no sign. |
| `counted` | The grid is there, the number of covered parts, and the sign: 0 to 6 sunny, 7 or 8 cloudy. With rain or snow: no number, the sign says rain or snow. |
| `clear` | A sky without clouds, the grid, the number 0 and the sign sunny. The cloud that he taps waits at the edge. |
| `wet` | A sky with 8 covered parts and snow. The sign says snow. |
| `coloured` | The white and the dark clouds side by side, the dark ones with rain. |

| Movement | From → to | About | What moves |
|---|---|---|---|
| `fill` | `clear` → `counted` | 6 s | Clouds cover part after part up to the set number. Number and sign follow at every step. |
| `weather` | `counted` → `wet` | 5.2 s | At 7 the sign changes to cloudy. Rain falls: the sign says rain, and the number goes away. Snow falls: the sign says snow. |
| `count` | `sky` → `counted` | 4.2 s | The grid comes down, the covered parts light up one by one, the sign appears. |
| `colors` | `sky` → `coloured` | 3.2 s | The light shows the difference between white and dark clouds. |

**He taps:** `cloud` (The cloud)

**Must be right:**
- Only the rule of page M81. Rain or snow comes before any count.
- `sky` never shows a number: nothing about cloud numbers is asked or marked.

**Mistakes to make look wrong, or at least never to suggest:**
- sc81: One cloud makes a cloudy day.

**Settings to try (all that the lessons use):**
- `{"skies": [{"covered": 3}]}`
- `{"skies": [{"covered": 6}]}`
- `{"skies": [{"covered": 4}]}`
- `{"skies": [{"covered": 6}, {"covered": 7}]}`
- `{"skies": [{"covered": 2, "fall": "rain"}, {"covered": 2, "fall": "snow"}]}`
- `{"skies": [{"covered": 6, "tone": "white"}, {"covered": 6, "tone": "dark"}]}`
- `{"skies": [{"covered": 0}]}`

**Pages to look at first:** M81 · A49 · **other pages give other numbers: see “Cloud numbers” in the science plan. No marked question about cloud numbers**

### cloud-watch

A pitch with a wide sky. A cloud moves from west (left) to east (right), with W and E at the edges.

**Status:** done · **Lessons:** sc82

| Setting | Usual value | Means |
|---|---|---|
| `mark` | `"tower"` | What stands still under the cloud: tower, palm, flagpole, pitch, none, or car (which does not stand still) |
| `cloud` | `"white"` | white or rain |
| `minutes` | `15` | Minutes between two pictures |

| State | The complete picture |
|---|---|
| `alone` | One cloud in an empty sky. No mark, no W and E. |
| `passed` | The mark is there. The cloud is on its other side, a pale outline shows where it was. A clock shows the minutes. With the mark car: the car has moved too, and no direction can be seen. |
| `eastward` | An arrow from W to E follows the cloud. |
| `found` | A compass in his hand, W and E are found on the ground. |
| `three` | Three pictures: the cloud left of the mark, above it, right of it. |
| `above` | Two pictures: the cloud west of the mark, then above it. No third picture. |
| `right` | As above, and the third picture: east of the mark. |
| `west` | Rain clouds stand west of the pitch. |
| `here` | The rain clouds are above the pitch. |
| `choose` | A flagpole and a bird under the clouds. Neither is lit. |
| `tested` | The flagpole stands where it was and shows how the cloud moved. The bird is somewhere else. |

| Movement | From → to | About | What moves |
|---|---|---|---|
| `wait` | `alone` → `passed` | 4.4 s | The mark appears. 15 minutes run on the clock, and the cloud passes it. |
| `east` | `passed` → `eastward` | 2.6 s | The arrow draws itself from west to east. |
| `compass` | `alone` → `found` | 3 s | The needle settles, W and E appear. |
| `three` | `alone` → `three` | 5.2 s | Picture after picture, 15 minutes apart. |
| `arrive` | `west` → `here` | 4.2 s | The rain clouds move over the pitch, and it starts to rain. |
| `next` | `above` → `right` | 2.8 s | 15 more minutes: the cloud is east of the mark. |
| `test` | `choose` → `tested` | 3.4 s | Time runs. The flagpole stays, the bird flies off. |

**He taps:** `mark` (The tower), `compass` (The compass)

**Must be right:**
- West to east is the usual way in places like Egypt and Japan, not everywhere (M83).
- West is on the left, as on a map.

**The picture must not give these answers away:**
- `above` with `{"mark": "palm"}` (sc82 use): A cloud is west of a palm tree. Fifteen minutes later it is above the tree. Where will it probably be after fifteen more minutes? → East of the tree
- `choose` with `{"mark": "flagpole"}` (sc82 fresh): You watch the clouds from the pitch. What is a better fixed point, the flagpole or a bird? → The flagpole

**Mistakes to make look wrong, or at least never to suggest:**
- sc82: Clouds always go west to east everywhere. It is the usual pattern in places like Egypt and Japan.

**Settings to try (all that the lessons use):**
- `{"mark": "none"}`
- `{}`
- `{"mark": "car"}`
- `{"cloud": "rain", "mark": "pitch"}`
- `{"mark": "palm"}`
- `{"mark": "flagpole"}`

**Pages to look at first:** M83, M85 · A50–52

### satellite

A satellite picture of Egypt from above, west on the left, with a small pitch on it. A small window shows the weather on the pitch.

**Status:** done · **Lessons:** sc83

| Setting | Usual value | Means |
|---|---|---|
| `clouds` | `"west"` | Where the clouds are at the start: west, here, east or none |

| State | The complete picture |
|---|---|
| `blank` | The map without clouds. The window shows a sunny pitch. |
| `now` | White clouds at their place. The window shows the weather that belongs to it. |
| `spotted` | As now, and the white parts are lit. |
| `later` | The clouds have moved east. west: they are over the pitch. here and east: they have gone on to the east, and it is clearer. none: still sunny. |
| `space` | The satellite high above the Earth. Its view falls on a very wide area. |
| `arrow` | Two pictures at two times, and an arrow from the old place of the clouds to the new one. |
| `forecast` | As arrow, with the wind beside it, and a pale outline where the clouds will probably be. |
| `closer` | Two pictures: this morning far in the west, this evening much closer. The window is empty. |
| `radar` | A radar screen shows where rain falls right now and how hard. |

| Movement | From → to | About | What moves |
|---|---|---|---|
| `spot` | `now` → `spotted` | 2.4 s | The white parts light up. |
| `time` | `now` → `later` | 4.6 s | Time runs, the clouds move east, and the window changes with them. |
| `orbit` | `space` → `now` | 4.2 s | The camera goes from the satellite down to its picture. |
| `arrow` | `now` → `arrow` | 3.4 s | The second picture appears, and the arrow is drawn. |
| `wind` | `arrow` → `forecast` | 3.2 s | The wind joins, and the outline of tomorrow appears. |
| `arrive` | `closer` → `later` | 3.2 s | The clouds reach the pitch. |
| `radar` | `now` → `radar` | 3.4 s | The radar turns, and the rain shows on its screen. |

**He taps:** `clouds` (The clouds)

**Must be right:**
- A forecast is probable, not certain: tomorrow is an outline, not a picture.
- `later` after `closer` always has the clouds over the pitch.

**The picture must not give these answers away:**
- `closer` with `{}` (sc83 use): This morning the clouds were far away in the west. This evening's picture shows them much closer. What do you tell your team? → The weather will probably get worse
- `now` with `{"clouds": "here"}` (sc83 fresh): The clouds are above us now, and there are none in the west behind them. What will probably come next? → Clearer weather

**Mistakes to make look wrong, or at least never to suggest:**
- sc83: A forecast is a promise. It tells what will probably happen.

**Settings to try (all that the lessons use):**
- `{}`
- `{"clouds": "east"}`
- `{"clouds": "here"}`

**Pages to look at first:** M87 · A53

### cold-glass

A glass, a window or cans in a room. Drops grow on the outside of what is cold.

**Status:** ready · **Lessons:** sc92

| Setting | Usual value | Means |
|---|---|---|
| `thing` | `"glass"` | glass, window or can |
| `count` | `2` | 1: only the cold one. 2: a cold one and one that is not cold |

| State | The complete picture |
|---|---|
| `dry` | Everything is dry. The glass is closed and full of water with ice. |
| `marked` | A line marks the water level. |
| `wet` | Drops are on the cold one. The other one is dry. The water level is where it was. |
| `joined` | Close up: dots of vapor in the air, and on the cold side they have joined into a drop. |
| `arrows` | Water and vapor with two arrows: warm it and water becomes vapor, cool it and vapor becomes water. |

| Movement | From → to | About | What moves |
|---|---|---|---|
| `mark` | `dry` → `marked` | 2 s | A line is drawn at the water level. |
| `time` | `dry` → `wet` | 4.6 s | Time runs. Drops grow out of the air on the cold side. The water level stays at the line. |
| `join` | `wet` → `joined` | 4.2 s | The camera goes to the cold side. Dots float in, touch it, slow down and join into a drop. |
| `arrows` | `wet` → `arrows` | 4 s | The two arrows light up in turn, once with warmth and once with cold. |

**He taps:** `level` (The water level)

**Must be right:**
- The drops come out of the air. Nothing goes through the glass.
- Vapor cannot be seen. The dots are a picture of it and must fade in and out, never look like steam.
- window: the fog is inside, on the cold glass.

**The picture must not give these answers away:**
- `wet` with `{"count": 1, "thing": "window"}` (sc92 use): On a cold morning the window is foggy inside. Why? → Water vapor in the room cooled on the glass
- `wet` with `{"thing": "can"}` (sc92 fresh): A can from the fridge gets wet. A can from the cupboard stays dry. Why? → Only the cold can cools the vapor in the air

**Mistakes to make look wrong, or at least never to suggest:**
- sc92: The glass is sweating, or the water came through it.

**Settings to try (all that the lessons use):**
- `{"count": 1}`
- `{}`
- `{"count": 1, "thing": "window"}`
- `{"thing": "can"}`

**Pages to look at first:** M95, M97 · A56–57

### desert-night

A small plant in the desert.

**Status:** ready · **Lessons:** sc92

| State | The complete picture |
|---|---|
| `evening` | The sun goes down. The plant is dry. |
| `dew` | Early morning. Small drops hang on the plant, and a small animal drinks them. |

| Movement | From → to | About | What moves |
|---|---|---|---|
| `night` | `evening` → `dew` | 4.8 s | The night gets cold. Drops form on the plant, and a small animal comes. |

**Mistakes to make look wrong, or at least never to suggest:**
- sc92: The glass is sweating, or the water came through it.

**Settings to try (all that the lessons use):**
- `{}`

**Pages to look at first:** M95, M97 · A56–57

### water-cycle

One landscape: sea on one side, sky, mountains and land, a river back to the sea. One drop with a face or a glow can be followed.

**Status:** done · **Lessons:** sc93

| State | The complete picture |
|---|---|
| `river` | The river runs into the sea. The drop is in the river. |
| `round` | All stops are visible: vapor over the sea, cloud, rain, river, sea. The drop is back in the sea. |
| `thin` | The sun is low. A little vapor still rises, and the clouds are thinner. |
| `vapor` | Vapor stands high in the cold sky. No cloud yet. |
| `cloud` | A cloud stands in the sky over the sea. |
| `rained` | Rain has fallen on the land, and the river carries it to the sea. |
| `low` | No rain. The river is lower than before. |
| `sea` | The drop is in the sea, and the sun is on it. |
| `backtrack` | As cloud, with the way of its water lit backwards: cloud, vapor, sea. |
| `risen` | The drop went into the sea and is now vapor above it. |

| Movement | From → to | About | What moves |
|---|---|---|---|
| `trip` | `sea` → `round` | 9 s | The drop goes once round: up as vapor, into a cloud, down as rain, along the river, into the sea. |
| `lowsun` | `round` → `thin` | 5 s | The sun goes down a little. Less vapor rises, but some still does. The clouds slowly get thinner. |
| `cool` | `vapor` → `cloud` | 3.8 s | High up it is cold. The vapor turns into tiny drops, and they make a cloud. |
| `rain` | `cloud` → `rained` | 4.4 s | The cloud goes over the land, rain falls, and the river takes it home. |
| `norain` | `round` → `low` | 4.6 s | The rain is taken out. Day by day the river gets lower. |
| `back` | `cloud` → `backtrack` | 3.6 s | The way lights up backwards from the cloud to the sea. |
| `home` | `river` → `risen` | 4.2 s | The drop runs into the sea, then goes up as vapor. |

**He taps:** `drop` (The drop), `sun` (The sun), `rain` (The rain)

**Must be right:**
- Nothing stops suddenly: with less sun it gets slower.
- The same water goes round. No new water appears.

**The picture must not give these answers away:**
- `cloud` with `{}` (sc93 use): You are at the beach and see a cloud. Where could its water have been before? → In the sea
- `river` with `{}` (sc93 fresh): A drop is in a river now. What are its next two stops? → The sea, then up into the air as vapor

**Mistakes to make look wrong, or at least never to suggest:**
- sc93: New water is made every time it rains. It is the same water, changing its state.

**Settings to try (all that the lessons use):**
- `{}`

**Pages to look at first:** M99–101 · A58–62

## Package numbers: Digits, places and pieces (8 scenes)

### place-chart

A place chart with a fixed decimal point and one digit in each column.

**Status:** review · **Lessons:** ma01, ma02, ma24

| Setting | Usual value | Means |
|---|---|---|
| `n` | `"6.5"` | The number, from ten thousands to thousandths. The result stays in these columns too |
| `by` | `1` | Steps of the digits: 1 to 3 to the left (times), -1 to -3 to the right (divide) |
| `count` | `false` | true: each step is counted |
| `key` | `"× 10"` | What stands on the key |
| `heads` | `["ten thousands", "thousands", "hundreds", "tens", "ones", "tenths", "hundredths", "thousandths"]` | Names of the columns. Draw only the columns that the number and its result need |

| State | The complete picture |
|---|---|
| `bare` | The number in the chart, the columns without names. |
| `placed` | The number in the chart with column names. The key is beside it. No result. |
| `named` | As placed, and under each digit stands its value (8 tenths). |
| `moved` | The digits stand in their new columns. Empty places up to the point have a zero. |
| `worth` | As moved, with the old and the new value of each digit (50, then 500). |

| Movement | From → to | About | What moves |
|---|---|---|---|
| `name` | `bare` → `named` | 4.2 s | The column names appear, and each digit shows what it is worth. |
| `step` | `placed` → `moved` | 3.2 s | All digits step together, column by column. The point never moves. A zero fills an empty place. |
| `worth` | `placed` → `worth` | 4.4 s | The digits step, and the value under each one changes. |

**He taps:** `key` (The key)

**Must be right:**
- The decimal point stands still. The digits move.
- For × 0.1, × 0.01 and × 0.001 the same steps are used: -1, -2, -3.
- Numbers are texts, such as "0.875" or "2,207", so nothing is lost by rounding.

**The picture must not give these answers away:**
- `bare` with `{"n": "3.406"}` (ma01 use): In 3.406, what does the 6 mean? → 6 thousandths
- `bare` with `{"n": "0.259"}` (ma01 fresh): In 0.259, which digit shows the hundredths? → The 5
- `placed` with `{"n": "0.84", "by": 1}` (ma02 use): 0.84 × 10 = ? → 8.4
- `placed` with `{"n": "20.6", "by": -1, "key": "÷ 10"}` (ma02 fresh): 20.6 ÷ 10 = ? → 2.06
- `placed` with `{"n": "7.4", "by": -2, "key": "× 0.01"}` (ma24 use): 7.4 × 0.01 = ? → 0.074
- `placed` with `{"n": "360", "by": -1, "key": "× 0.1"}` (ma24 fresh): 360 × 0.1 = ? → 36

**Mistakes to make look wrong, or at least never to suggest:**
- ma01: Thousandths are big, because a thousand is big. They are tiny pieces.
- ma02: Just write a zero at the end. 6.50 is still 6.5.
- ma24: Multiplying always makes a number bigger. Or: the point moves. It stands still, and the digits move to places that are worth more or less.

**Settings to try (all that the lessons use):**
- `{"n": "0.875"}`
- `{"n": "3.406"}`
- `{"n": "0.259"}`
- `{"n": "6.5"}`
- `{"n": "6.5", "by": 1}`
- `{"n": "57", "by": 1}`
- `{"n": "3,615", "by": 1}`
- `{"n": "57", "by": -1, "key": "÷ 10"}`
- `{"n": "0.84", "by": 1}`
- `{"n": "20.6", "by": -1, "key": "÷ 10"}`
- `{"n": "152", "by": -3, "count": true, "key": "× 0.001"}`
- `{"n": "0.72", "by": 3, "count": true, "key": "× 1,000"}`
- `{"n": "3.6", "by": -2, "key": "× 0.01"}`
- `{"n": "7.4", "by": -2, "key": "× 0.01"}`
- `{"n": "360", "by": -1, "key": "× 0.1"}`

**Pages to look at first:** Lesson 1.1 · P11 (Book: 0.875 and 1.27) · A5 / Lesson 1.2 · P15–17 (Book: 6.5 × 10, 57 ÷ 10) · A6 / Lesson 5.1 · P100–102 (Book: the pencil, 15.2, and all four questions at the end) · A43 · steps 2 and 6: November revision, question 3 and p7

### zoom-blocks

One whole block that can be cut into 10, 100 and 1,000 equal pieces.

**Status:** ready · **Lessons:** ma01

| Setting | Usual value | Means |
|---|---|---|
| `n` | `"0.875"` | The number that lights up |

| State | The complete picture |
|---|---|
| `whole` | One whole block. |
| `cut` | The block with one tenth cut into hundredths and one hundredth cut into thousandths, each size once enlarged. |
| `lit` | As cut, and the pieces of the number are lit: for 0.875 eight tenths, seven hundredths, five thousandths. |

| Movement | From → to | About | What moves |
|---|---|---|---|
| `cut` | `whole` → `cut` | 6.4 s | Three cuts, each into ten equal pieces, with the camera going closer each time. |
| `light` | `cut` → `lit` | 4.2 s | The pieces of the number light up, size by size. |
| `join` | `cut` → `whole` | 6 s | The way back: ten small ones join into one bigger one, three times. |

**He taps:** `block` (The block)

**Must be right:**
- True sizes: a tenth is ten times a hundredth.
- Numbers are texts, such as "0.875" or "2,207", so nothing is lost by rounding.

**Mistakes to make look wrong, or at least never to suggest:**
- ma01: Thousandths are big, because a thousand is big. They are tiny pieces.

**Settings to try (all that the lessons use):**
- `{}`
- `{"n": "0.875"}`

**Pages to look at first:** Lesson 1.1 · P11 (Book: 0.875 and 1.27) · A5

### tenth-bars

Whole blocks, tenth bars and small pieces on a table.

**Status:** review · **Lessons:** ma03, ma08

| Setting | Usual value | Means |
|---|---|---|
| `ones` | `0` | Whole blocks |
| `big` | `1` | How many bigger pieces |
| `cut` | `1` | How many of them are broken into ten |
| `take` | `0` | How many small pieces go away |
| `unit` | `"tenth"` | tenth: tenths break into hundredths. hundredth: hundredths break into thousandths |

| State | The complete picture |
|---|---|
| `bars` | The blocks and the unbroken bigger pieces. |
| `broken` | The set number of bigger pieces is broken into ten small ones each. The covered area is the same as before. |
| `left` | The small pieces that were taken stand aside, pale. What is left is together. |

| Movement | From → to | About | What moves |
|---|---|---|---|
| `break` | `bars` → `broken` | 3.4 s | Each piece breaks into ten small ones in its own place. |
| `take` | `broken` → `left` | 3 s | The small pieces go away one by one. |
| `run` | `bars` → `left` | 5.6 s | Break, then take away. |

**He taps:** `bar` (A bar)

**Must be right:**
- True sizes. Breaking changes no area.

**Mistakes to make look wrong, or at least never to suggest:**
- ma03: 0.30 is bigger than 0.3, because 30 is bigger than 3.
- ma08: Take the small digit from the big one, whichever is on top.

**Settings to try (all that the lessons use):**
- `{"ones": 16, "big": 3}`
- `{"ones": 16, "big": 3, "cut": 3}`
- `{"big": 1}`
- `{"big": 1, "cut": 1}`
- `{"big": 1, "cut": 1, "take": 9}`
- `{"big": 2, "cut": 1, "take": 5}`
- `{"big": 5, "cut": 5, "take": 24, "unit": "hundredth"}`

**Pages to look at first:** Lesson 1.3 · P19–22 (Book: 16.3 and 12.42) · A7 · step 4: October revision p3 / Lessons 1.8 and 1.10 · P37–47 (Book: 0.2 − 0.05 and 4.14 − 3.09) · A15, A18

### number-parts

A number like a box that opens into its parts.

**Status:** ready · **Lessons:** ma03

| Setting | Usual value | Means |
|---|---|---|
| `n` | `"34.527"` | The number. It may have a unit, such as 23.4 tenths |
| `parts` | `["30", "4", "0.5", "0.02", "0.007"]` | The parts it opens into |
| `next` | `[]` | A second set of parts, for recut |

| State | The complete picture |
|---|---|
| `whole` | The number, closed. No parts and no plus signs. |
| `parts` | The parts with plus signs between them. |
| `recut` | The second set of parts. The number above is the same. |

| Movement | From → to | About | What moves |
|---|---|---|---|
| `open` | `whole` → `parts` | 3.6 s | The number opens, and each part comes out. |
| `recut` | `parts` → `recut` | 4.2 s | The parts join again and come apart in other places. |

**He taps:** `box` (The number)

**Must be right:**
- Numbers are texts, such as "0.875" or "2,207", so nothing is lost by rounding.

**The picture must not give these answers away:**
- `whole` with `{"n": "12.42", "parts": ["10", "2", "0.4", "0.02"]}` (ma03 use): Build 12.42 from its pieces. → 10 + 2 + 0.4 + 0.02
- `whole` with `{"n": "5.08", "parts": ["5", "0.08"]}` (ma03 fresh): Build 5.08 from its pieces. → 5 + 0.08

**Mistakes to make look wrong, or at least never to suggest:**
- ma03: 0.30 is bigger than 0.3, because 30 is bigger than 3.

**Settings to try (all that the lessons use):**
- `{"n": "34.527", "parts": ["30", "4", "0.5", "0.02", "0.007"]}`
- `{"n": "34.527", "parts": ["34", "0.5", "0.027"], "next": ["34", "0.527"]}`
- `{"n": "23.4 tenths", "parts": ["2", "0.3", "0.04"]}`
- `{"n": "12.42", "parts": ["10", "2", "0.4", "0.02"]}`
- `{"n": "5.08", "parts": ["5", "0.08"]}`

**Pages to look at first:** Lesson 1.3 · P19–22 (Book: 16.3 and 12.42) · A7 · step 4: October revision p3

### compare-columns

Two numbers, one above the other, points in line, in columns.

**Status:** ready · **Lessons:** ma04

| Setting | Usual value | Means |
|---|---|---|
| `a` | `"10.1"` | Upper number |
| `b` | `"10.011"` | Lower number |

| State | The complete picture |
|---|---|
| `lined` | Both numbers with the points in line. Nothing is lit, empty places are empty. |
| `decided` | All columns up to the first different one are ticked. There the bigger digit is lit, and its number is lifted a little. |
| `padded` | As decided, with pale zeros in the empty places at the end. |

| Movement | From → to | About | What moves |
|---|---|---|---|
| `check` | `lined` → `decided` | 4.6 s | A light goes from the left, column by column: equal, equal, different. Stop. |
| `zeros` | `decided` → `padded` | 2.8 s | Zeros drop into the empty places at the end. The size of the numbers does not change. |

**He taps:** `column` (The first column)

**Must be right:**
- An empty place counts as 0.
- Numbers are texts, such as "0.875" or "2,207", so nothing is lost by rounding.

**The picture must not give these answers away:**
- `lined` with `{"a": "2.01", "b": "2.099"}` (ma04 use): Which is bigger, 2.01 or 2.099? → 2.099
- `lined` with `{"a": "45.1", "b": "45.057"}` (ma04 fresh): Which is bigger, 45.1 or 45.057? → 45.1

**Mistakes to make look wrong, or at least never to suggest:**
- ma04: More digits means a bigger number.

**Settings to try (all that the lessons use):**
- `{"a": "10.1", "b": "10.011"}`
- `{"a": "2.01", "b": "2.099"}`
- `{"a": "45.1", "b": "45.057"}`

**Pages to look at first:** Lesson 1.4 · P23 (Book: 10.1, 10.011, 2.01 and 2.099) · A9–10

### columns-minus

Taking away on paper: two decimals with the points in line.

**Status:** done · **Lessons:** ma08

| Setting | Usual value | Means |
|---|---|---|
| `a` | `"0.2"` | Upper number, the bigger one |
| `b` | `"0.05"` | Lower number |

| State | The complete picture |
|---|---|
| `lined` | Both numbers with the points in line. No zeros added, no result. |
| `filled` | Empty decimal places have a zero. |
| `done` | The result, with the broken pieces marked above the digits. |

| Movement | From → to | About | What moves |
|---|---|---|---|
| `fill` | `lined` → `filled` | 2.2 s | A zero drops into each empty place. |
| `subtract` | `lined` → `done` | 7 s | Zeros first. Then from the right: if a digit is too small, one bigger piece breaks into ten and comes over. Then take away. |

**Must be right:**
- The brother of the pilot scene `columns`, which only adds. Same look if possible.
- a is never smaller than b.
- Numbers are texts, such as "0.875" or "2,207", so nothing is lost by rounding.

**The picture must not give these answers away:**
- `lined` with `{"a": "0.3", "b": "0.07"}` (ma08 use): 0.3 − 0.07 = ? → 0.23
- `lined` with `{"a": "1.4", "b": "0.56"}` (ma08 fresh): 1.4 − 0.56 = ? → 0.84

**Mistakes to make look wrong, or at least never to suggest:**
- ma08: Take the small digit from the big one, whichever is on top.

**Settings to try (all that the lessons use):**
- `{"a": "0.2", "b": "0.05"}`
- `{"a": "0.3", "b": "0.07"}`
- `{"a": "1.4", "b": "0.56"}`

**Pages to look at first:** Lessons 1.8 and 1.10 · P37–47 (Book: 0.2 − 0.05 and 4.14 − 3.09) · A15, A18

### pencil-scale

A pencil with a ruler, and copies of it that are longer or shorter.

**Status:** ready · **Lessons:** ma24

| Setting | Usual value | Means |
|---|---|---|
| `length` | `"15.2"` | Length in cm |
| `by` | `["10"]` | What it is multiplied by, one copy for each |
| `results` | `["152"]` | The length of each copy in cm |

| State | The complete picture |
|---|---|
| `same` | One pencil with its length. |
| `row` | One row for each factor: factor, pencil, new length. The order is the order of the list. |

| Movement | From → to | About | What moves |
|---|---|---|---|
| `row` | `same` → `row` | 7.2 s | Row by row the pencil grows or shrinks. The camera goes far away for the long ones and close for the short ones. |

**He taps:** `pencil` (The pencil)

**Must be right:**
- True proportions inside one camera position. When the camera moves, the first pencil stays visible for comparison.
- Numbers are texts, such as "0.875" or "2,207", so nothing is lost by rounding.

**Mistakes to make look wrong, or at least never to suggest:**
- ma24: Multiplying always makes a number bigger. Or: the point moves. It stands still, and the digits move to places that are worth more or less.

**Settings to try (all that the lessons use):**
- `{"length": "15.2"}`
- `{"length": "15.2", "by": ["10", "100", "0.1"], "results": ["152", "1,520", "1.52"]}`
- `{"length": "15.2", "by": ["10", "1", "0.1", "0.01"], "results": ["152", "15.2", "1.52", "0.152"]}`

**Pages to look at first:** Lesson 5.1 · P100–102 (Book: the pencil, 15.2, and all four questions at the end) · A43 · steps 2 and 6: November revision, question 3 and p7

### point-places

A row of digits without a point, and a point that can stand between them.

**Status:** ready · **Lessons:** ma25, ma27

| Setting | Usual value | Means |
|---|---|---|
| `digits` | `"4292"` | The digits |
| `places` | `[1, 1]` | Decimal places of the two factors. Their sum says how many digits stand after the point |
| `about` | `""` | The estimate, shown as a goal. Empty: none |

| State | The complete picture |
|---|---|
| `bare` | Only the digits. No point, no estimate. |
| `tried` | The point stands where the number is near the estimate. The other places it tried are pale. |
| `counted` | The places of the two factors are marked, and the point stands that many digits from the right. |

| Movement | From → to | About | What moves |
|---|---|---|---|
| `try` | `bare` → `tried` | 5.2 s | The point tries place after place. Each number is compared with the estimate. |
| `count` | `bare` → `counted` | 4.2 s | The places are counted from the right, first those of one factor, then those of the other. |
| `place` | `bare` → `counted` | 2.8 s | The point goes to its place in one step. |

**He taps:** `point` (The point)

**Must be right:**
- If the last digit is a zero it stays visible (26.10).
- `bare` must not show places or the estimate.

**The picture must not give these answers away:**
- `bare` with `{"digits": "17172", "about": "150", "places": [1, 1]}` (ma27 use): The digits of 32.4 × 5.3 are 1, 7, 1, 7, 2. Where does the point go? → 171.72
- `bare` with `{"digits": "28032", "about": "24", "places": [2, 1]}` (ma27 fresh): The digits of 11.68 × 2.4 are 2, 8, 0, 3, 2. Where does the point go? → 28.032

**Mistakes to make look wrong, or at least never to suggest:**
- ma25: 0.3 × 4 = 0.12. Ten tenths make a whole, so you pass 1.
- ma27: Line the point up with the numbers above, as in adding.

**Settings to try (all that the lessons use):**
- `{"digits": "175", "places": [2, 0], "about": ""}`
- `{"digits": "4292"}`
- `{"digits": "4292", "about": "42", "places": [1, 1]}`
- `{"digits": "774", "places": [1, 2]}`
- `{"digits": "143344", "places": [2, 1], "about": "120"}`
- `{"digits": "2610", "places": [0, 2]}`
- `{"digits": "17172", "about": "150", "places": [1, 1]}`
- `{"digits": "28032", "about": "24", "places": [2, 1]}`

**Pages to look at first:** Lesson 5.2 · P103 (Book: 0.35 × 5) · A44 / Lessons 5.5 and 5.6 · P109–112 (Book: 5.8 × 7.4, 43 × 18 and the last three) · A48–49

## Package lines: Number lines and written maths (10 scenes)

### number-line

A number line between two ends, and numbers that drop onto it.

**Status:** done · **Lessons:** ma04, ma05, ma06

| Setting | Usual value | Means |
|---|---|---|
| `from` | `"50"` | Left end |
| `to` | `"51"` | Right end |
| `points` | `["50.90"]` | The numbers |
| `middle` | `false` | true: the middle is marked |
| `stops` | `[]` | Other places to roll to than the two ends, such as 0, 0.5 and 1. They are marked on the line with their numbers |

| State | The complete picture |
|---|---|
| `empty` | The line with its ends and ten equal parts. The numbers wait above it. No middle. |
| `placed` | The numbers are at their true places. |
| `rolled` | The middle is marked. The number has rolled to the nearer end. Exactly in the middle: to the right end. With stops: each number has rolled to its nearest stop, and no middle is marked. |
| `zoomed` | Three lines under each other, to the nearest whole, tenth and hundredth, with the number on each. |
| `digit` | As rolled, with the number written above and its next digit lit: 0 to 4 stays, 5 to 9 goes up. |

| Movement | From → to | About | What moves |
|---|---|---|---|
| `drop` | `empty` → `placed` | 3.2 s | Each number drops to its place. |
| `round` | `empty` → `rolled` | 4.6 s | The middle appears, the number drops, then it rolls to the nearer end. With stops: each number drops and rolls to its nearest stop. |
| `zoom` | `empty` → `zoomed` | 4.8 s | The camera goes closer twice. Each time the ends change. |
| `digit` | `rolled` → `digit` | 3.4 s | The number is written out and its next digit lights up. |

**He taps:** `ball` (The number)

**Must be right:**
- Always to scale.
- Equal numbers (34.5 and 34.500) land on one point.
- Numbers are texts, such as "0.875" or "2,207", so nothing is lost by rounding.

**The picture must not give these answers away:**
- `empty` with `{"from": "3.5", "to": "3.6", "points": ["3.54"], "middle": true}` (ma05 use): Round 3.54 to the nearest tenth. → 3.5
- `empty` with `{"from": "147.7", "to": "147.8", "points": ["147.72"], "middle": true}` (ma05 fresh): Round 147.72 to the nearest tenth. → 147.7

**Mistakes to make look wrong, or at least never to suggest:**
- ma04: More digits means a bigger number.
- ma05: Rounding means cutting off the end. A student in the book wrote 50, and that is wrong.
- ma06: The estimate is the answer. It only tells you if the answer makes sense.

**Settings to try (all that the lessons use):**
- `{"from": "10", "to": "10.2", "points": ["10.011", "10.1"]}`
- `{"from": "34", "to": "35", "points": ["34.5", "34.500"]}`
- `{"from": "50", "to": "51", "points": ["50.90"]}`
- `{"from": "50", "to": "51", "points": ["50.90"], "middle": true}`
- `{"from": "1.27", "to": "1.28", "points": ["1.277"], "middle": true}`
- `{"from": "7", "to": "8", "points": ["7.5"], "middle": true}`
- `{"from": "3.9", "to": "4.0", "points": ["3.97"], "middle": true}`
- `{"from": "9.99", "to": "10.00", "points": ["9.995"], "middle": true}`
- `{"from": "2.463", "to": "2.464", "points": ["2.4638"], "middle": true}`
- `{"from": "3.5", "to": "3.6", "points": ["3.54"], "middle": true}`
- `{"from": "147.7", "to": "147.8", "points": ["147.72"], "middle": true}`
- `{"from": "0", "to": "1", "points": ["0.08", "0.46", "0.93"], "stops": ["0", "0.5", "1"]}`

**Pages to look at first:** Lesson 1.4 · P23 (Book: 10.1, 10.011, 2.01 and 2.099) · A9–10 / Lesson 1.5 · P25–26 (Book: 50.90, 3.54, 147.72 and 73.255) · A10–11 · exactly in the middle goes up · steps 5 to 7: October revision p2, October test 2 / Lessons 1.6 and 1.9 · P28, P42 (Book: the first sum, 29.98 − 11.99, 9.98 + 4.56 and 3.451 + 8.091) · A11–12, A17 · steps 5 and 6: October revision p2

### jump-line

A number line with one or two jumpers.

**Status:** drawing · **Lessons:** ma15, ma16, ma25

| Setting | Usual value | Means |
|---|---|---|
| `jumps` | `["6", "9"]` | Length of the jump of each jumper |
| `stop` | `""` | Where they stop: a number, or forever. Empty: use times |
| `times` | `0` | Number of jumps, if stop is empty |
| `mark` | `""` | A number that is marked on the line |
| `look` | `"jumpers"` | jumpers, lights, laps or days |

| State | The complete picture |
|---|---|
| `start` | The jumpers stand at 0. No landing point is marked. |
| `landed` | All jumps are drawn as arcs with their numbers. If two jumpers meet, the first shared number is lit. forever: the arcs go on past the edge. |

| Movement | From → to | About | What moves |
|---|---|---|---|
| `jump` | `start` → `landed` | 6.8 s | Both jump, each with its own length. Every landing shows its number. At the first shared number both light up. |

**He taps:** `jumper` (The first jumper)

**Must be right:**
- Always to scale.
- `start` must not show the meeting point.
- Numbers are texts, such as "0.875" or "2,207", so nothing is lost by rounding.

**The picture must not give these answers away:**
- `start` with `{"jumps": ["3", "8"], "stop": "24"}` (ma15 use): LCM of 3 and 8? → 24
- `start` with `{"jumps": ["4", "10"], "stop": "20"}` (ma15 fresh): LCM of 4 and 10? → 20
- `start` with `{"jumps": ["6", "10"], "stop": "30", "look": "days"}` (ma16 use): You water a plant every 6 days and clean its pot every 10 days. You did both today. When do you do both again? → In 30 days
- `start` with `{"jumps": ["0.6"], "times": 7}` (ma25 use): 0.6 × 7 = ? → 4.2
- `start` with `{"jumps": ["0.24"], "times": 3}` (ma25 fresh): 0.24 × 3 = ? → 0.72

**Mistakes to make look wrong, or at least never to suggest:**
- ma15: Always multiply the two numbers. 6 × 9 = 54 is a common multiple, but not the first one.
- ma16: “Greatest” means the bigger answer. The GCF of 12 and 8 is 4, the LCM is 24.
- ma25: 0.3 × 4 = 0.12. Ten tenths make a whole, so you pass 1.

**Settings to try (all that the lessons use):**
- `{"jumps": ["6", "9"], "look": "lights"}`
- `{"jumps": ["6", "9"], "stop": "18"}`
- `{"jumps": ["3"], "stop": "forever"}`
- `{"jumps": ["6", "8"], "stop": "24", "look": "laps"}`
- `{"jumps": ["10", "5"], "stop": "10"}`
- `{"jumps": ["3", "8"], "stop": "24"}`
- `{"jumps": ["4", "10"], "stop": "20"}`
- `{"jumps": ["7", "4"], "look": "days"}`
- `{"jumps": ["12", "8"], "stop": "24"}`
- `{"jumps": ["12", "8"], "stop": "24", "look": "lights"}`
- `{"jumps": ["7", "4"], "stop": "28", "look": "days"}`
- `{"jumps": ["6", "10"], "stop": "30", "look": "days"}`
- `{"jumps": ["0.3"], "times": 4, "mark": "1"}`
- `{"jumps": ["2.5"], "times": 3}`
- `{"jumps": ["0.6"], "times": 7}`
- `{"jumps": ["0.24"], "times": 3}`

**Pages to look at first:** Lesson 2.8 · P70 (Book: 12 and 8, 7 and 4 days) · A31 / Lesson 5.2 · P103 (Book: 0.35 × 5) · A44 / Lessons 2.6 and 2.7 · P64–69 · A27

### estimate

Two numbers that slide to friendly numbers near them, and the quick answer.

**Status:** done · **Lessons:** ma06, ma18, ma19, ma21, ma26b, ma27

| Setting | Usual value | Means |
|---|---|---|
| `a` | `"2.361"` | First number |
| `b` | `"3.783"` | Second number |
| `op` | `"+"` | +, −, × or ÷ |
| `near` | `[]` | The two friendly numbers |
| `about` | `""` | The estimate |
| `exact` | `""` | The exact answer |
| `near2` | `[]` | A second pair |
| `about2` | `""` | Its estimate |
| `wrong` | `""` | A wrong answer that comes in |
| `limit` | `""` | A limit that the exact answer is compared with |

| State | The complete picture |
|---|---|
| `start` | The two numbers with their sign. No friendly numbers, no answer. |
| `joined` | The friendly numbers under the two numbers, and the estimate. |
| `checked` | As joined, with the exact answer close beside the estimate. With a limit: the limit as a line. With wrong: the wrong answer far away, crossed out. |
| `two` | Both ways under each other, each with its estimate. |
| `stopped` | The wrong answer has bounced off the estimate and lies crossed out. |
| `zeros` | One zero is covered on both numbers, and the easy division stands under them with its answer. |

| Movement | From → to | About | What moves |
|---|---|---|---|
| `round` | `start` → `joined` | 3.6 s | Each number slides to its friendly number, then they join. |
| `check` | `start` → `checked` | 5.6 s | Round, join, then the exact answer lands beside the estimate. |
| `ways` | `joined` → `two` | 4.2 s | The second way appears under the first. |
| `stop` | `joined` → `stopped` | 3.4 s | The wrong answer flies in, and the estimate stops it like a goalkeeper. |
| `zeros` | `start` → `zeros` | 3.6 s | A hand covers one zero on each number. |

**He taps:** `a` (The first number)

**Must be right:**
- The scene calculates nothing. All numbers come from the settings.
- `start` must not show friendly numbers.
- Numbers are texts, such as "0.875" or "2,207", so nothing is lost by rounding.

**The picture must not give these answers away:**
- `start` with `{"a": "29.98", "b": "11.99", "op": "−", "near": ["30", "12"], "about": "18", "exact": "17.99"}` (ma06 use): About how much is 29.98 − 11.99? → About 18
- `start` with `{"a": "9.98", "b": "4.56", "near": ["10", "5"], "about": "15", "exact": "14.54"}` (ma06 fresh): About how much is 9.98 + 4.56? → About 15
- `start` with `{"a": "8,150", "b": "88", "op": "÷", "near": ["8,100", "90"], "about": "90"}` (ma21 use): About how much is 8,150 ÷ 88? → About 90
- `start` with `{"a": "2,390", "b": "79", "op": "÷", "near": ["2,400", "80"], "about": "30"}` (ma21 fresh): About how much is 2,390 ÷ 79? → About 30

**Mistakes to make look wrong, or at least never to suggest:**
- ma06: The estimate is the answer. It only tells you if the answer makes sense.
- ma18: The second row is 45 × 3 = 135.
- ma19: Answer after the first step. Read the question again at the end.
- ma21: There is only one right estimate. Any close and easy pair is fine.
- ma26b: Multiply only 1 × 6 and 0.3 × 0.8. Then two parts of the floor are missing.
- ma27: Line the point up with the numbers above, as in adding.

**Settings to try (all that the lessons use):**
- `{"a": "2.361", "b": "3.783"}`
- `{"a": "2.361", "b": "3.783", "near": ["2", "4"], "about": "6", "exact": "6.144"}`
- `{"a": "2.361", "b": "3.783", "near": ["2", "4"], "about": "6", "near2": ["2.4", "3.8"], "about2": "6.2"}`
- `{"a": "12.234", "b": "6.452", "near": ["10", "6"], "about": "16", "near2": ["12", "6"], "about2": "18"}`
- `{"a": "54.20", "b": "45.75", "near": ["54", "46"], "about": "100", "exact": "99.95", "limit": "100"}`
- `{"a": "35.9", "b": "10.8", "op": "−", "near": ["36", "11"], "about": "25"}`
- `{"a": "2.361", "b": "3.783", "near": ["2", "4"], "about": "6", "wrong": "61.44"}`
- `{"a": "67.2", "b": "31.9", "op": "−", "near": ["70", "30"], "about": "40", "exact": "35.3"}`
- `{"a": "29.98", "b": "11.99", "op": "−", "near": ["30", "12"], "about": "18", "exact": "17.99"}`
- `{"a": "9.98", "b": "4.56", "near": ["10", "5"], "about": "15", "exact": "14.54"}`
- `{"a": "45", "b": "37", "op": "×", "near": ["50", "40"], "about": "2,000", "exact": "1,665"}`
- `{"a": "1,155", "b": "83", "op": "×", "near": ["1,200", "80"], "about": "96,000", "exact": "95,865"}`
- `{"a": "5,814", "b": "47", "op": "÷"}`
- `{"a": "5,814", "b": "47", "op": "÷", "near": ["6,000", "50"], "about": "120", "exact": "123 r 33"}`
- `{"a": "5,600", "b": "70", "op": "÷", "near": ["560", "7"], "about": "80"}`
- `{"a": "5,814", "b": "47", "op": "÷", "near": ["6,000", "50"], "about": "120", "near2": ["5,000", "50"], "about2": "100"}`
- `{"a": "5,814", "b": "47", "op": "÷", "near": ["6,000", "50"], "about": "120", "wrong": "12"}`
- `{"a": "8,150", "b": "88", "op": "÷", "near": ["8,100", "90"], "about": "90"}`
- `{"a": "2,390", "b": "79", "op": "÷", "near": ["2,400", "80"], "about": "30"}`
- `{"a": "1.3", "b": "6.8", "op": "×", "near": ["1", "7"], "about": "7", "exact": "8.84", "wrong": "432"}`
- `{"a": "5.8", "b": "7.4", "op": "×", "near": ["6", "7"], "about": "42"}`

**Pages to look at first:** Lesson 3.5 · P86 (Book: the kebabs, the nuts and the sandstorm) · A35 / Lesson 4.2 · P91 (Book: 5,814 ÷ 47 and 5,600 ÷ 70) · A37 / Lesson 5.4 · P107–108 (Book: 4.2 × 5.6 and 5.7 × 9.1) · A47–48 / Lessons 1.6 and 1.9 · P28, P42 (Book: the first sum, 29.98 − 11.99, 9.98 + 4.56 and 3.451 + 8.091) · A11–12, A17 · steps 5 and 6: October revision p2 / Lessons 3.3 and 3.4 · P80–85 (Book: 45 × 37 and 357 × 36) · A33, A35 · step 4: November revision p1 / Lessons 5.5 and 5.6 · P109–112 (Book: 5.8 × 7.4, 43 × 18 and the last three) · A48–49

### sum-lines

Written maths, line under line, like on a board.

**Status:** done · **Lessons:** ma24, ma26a, ma26b, ma27, ma28, ma30, ma32, ma33, ma34, ma35

| Setting | Usual value | Means |
|---|---|---|
| `lines` | `["8 × 3 = 24", "0.8 × 3 = 2.4"]` | The lines, 1 to 5, up to 42 signs |
| `pairs` | `[]` | Pairs of lines that belong together, by place, counted from 0 |
| `wrong` | `[]` | Lines that are crossed out, by place |
| `columns` | `1` | 2: the first half of the lines on the left, the second half on the right |
| `align` | `"left"` | point: the decimal points stand under each other |

| State | The complete picture |
|---|---|
| `first` | Only the first line, up to its = sign, or the whole line if it has none. All other lines are hidden, also their number. |
| `all` | All lines. The wrong ones are crossed out in red. |
| `paired` | All lines, and each pair has its own colour and a bracket. |

| Movement | From → to | About | What moves |
|---|---|---|---|
| `reveal` | `first` → `all` | 5.6 s | The line gets its answer, then line after line appears. What changed from the line above lights up for a moment. |
| `pair` | `all` → `paired` | 3 s | The pairs light up, one after the other. |

**Must be right:**
- Used by the most lessons, so draw it first in this package.
- A question uses only `first`, which never shows a result.
- A long line gets smaller letters, never two rows. It must be readable at 360 px.

**The picture must not give these answers away:**
- `first` with `{"lines": ["48 ÷ 0.1 = 480", "48 ÷ 100 = 0.48"]}` (ma30 use): 48 ÷ 0.1 and 48 ÷ 100? → 480 and 0.48
- `first` with `{"lines": ["6.5 ÷ 0.01 = 650"]}` (ma30 fresh): 6.5 ÷ 0.01 = ? → 650
- `first` with `{"lines": ["7.2 ÷ 0.03", "720 ÷ 3 = 240"]}` (ma32 fresh): 7.2 ÷ 0.03 = ? → 240
- `first` with `{"lines": ["35 × 0.1 + 89.14 ÷ 0.1", "3.5 + 891.4 = 894.9"]}` (ma33 use): 35 × 0.1 + 89.14 ÷ 0.1 = ? → 894.9
- `first` with `{"lines": ["18 − 6 ÷ 2", "18 − 3 = 15"]}` (ma33 fresh): 18 − 6 ÷ 2 = ? → 15
- `first` with `{"lines": ["15 ÷ (3 + 2)", "15 ÷ 5 = 3"]}` (ma34 use): 15 ÷ (3 + 2) = ? → 3
- `first` with `{"lines": ["(12 + 24) ÷ 4", "36 ÷ 4 = 9"]}` (ma34 fresh): (12 + 24) ÷ 4 = ? → 9

**Mistakes to make look wrong, or at least never to suggest:**
- ma24: Multiplying always makes a number bigger. Or: the point moves. It stands still, and the digits move to places that are worth more or less.
- ma26a: Tenths times tenths stays tenths.
- ma26b: Multiply only 1 × 6 and 0.3 × 0.8. Then two parts of the floor are missing.
- ma27: Line the point up with the numbers above, as in adding.
- ma28: A bigger unit gives a bigger number.
- ma30: Dividing always makes a number smaller.
- ma32: Change only one of the numbers. 7.743 ÷ 3 is wrong.
- ma33: Just go from left to right. And × does not always beat ÷: whichever comes first goes first.
- ma34: Parentheses are only decoration.
- ma35: 4.62 − 3.1 × 2. Then the times goes first, and the answer is wrong. Also, “subtract 3.1 from 4.62” starts with 4.62.

**Settings to try (all that the lessons use):**
- `{"lines": ["3 × 2 tens = 6 tens", "3 × 2 tenths = 6 tenths", "3 × 2 hundredths = 6 hundredths"]}`
- `{"lines": ["21 × 3 = 63", "21 × 3 hundreds = 63 hundreds", "21 × 300 = 6,300"]}`
- `{"lines": ["8 × 3 = 24", "0.8 × 3 = 2.4", "0.8 × 0.3 = 0.24"]}`
- `{"lines": ["6.00", "0.80", "1.80", "0.24", "8.84"], "align": "point"}`
- `{"lines": ["43 × 18 = 774", "4.3 × 0.18 = 0.774"]}`
- `{"lines": ["142 × 0.01 = 1.42", "142 ÷ 100 = 1.42"], "pairs": [[0, 1]]}`
- `{"lines": ["2,500 ÷ 100 = 25", "2,500 ÷ 10 = 250", "2,500 ÷ 1 = 2,500", "2,500 ÷ 0.1 = 25,000"]}`
- `{"lines": ["÷ 10", "× 0.1", "÷ 0.1", "× 10"], "pairs": [[0, 1], [2, 3]]}`
- `{"lines": ["357 ÷ 100 = 3.57", "357 × 0.01 = 3.57"], "pairs": [[0, 1]]}`
- `{"lines": ["48 ÷ 0.1 = 480", "48 ÷ 100 = 0.48"]}`
- `{"lines": ["6.5 ÷ 0.01 = 650"]}`
- `{"lines": ["1.5 ÷ 0.04", "15 ÷ 0.4", "150 ÷ 4 = 37.5"]}`
- `{"lines": ["77.43 ÷ 0.3", "7.743 ÷ 3", "774.3 ÷ 3 = 258.1"], "wrong": [1]}`
- `{"lines": ["7.2 ÷ 0.03", "720 ÷ 3 = 240"]}`
- `{"lines": ["20 ÷ 2 × 5", "10 × 5 = 50"]}`
- `{"lines": ["300.53 − 11.04 × 0.2 ÷ 0.01 + 13.07", "300.53 − 2.208 ÷ 0.01 + 13.07", "300.53 − 220.8 + 13.07", "79.73 + 13.07", "92.8"]}`
- `{"lines": ["2 + 3 × 4", "2 + 12 = 14", "2 + 3 × 4", "5 × 4 = 20"], "columns": 2, "wrong": [3]}`
- `{"lines": ["35 × 0.1 + 89.14 ÷ 0.1", "3.5 + 891.4 = 894.9"]}`
- `{"lines": ["18 − 6 ÷ 2", "18 − 3 = 15"]}`
- `{"lines": ["(45.84 + 13.05) ÷ 5", "58.89 ÷ 5"]}`
- `{"lines": ["15 ÷ (3 + 2)", "15 ÷ 5 = 3"]}`
- `{"lines": ["(12 + 24) ÷ 4", "36 ÷ 4 = 9"]}`
- `{"lines": ["1,000 + 4 × (50 + 30)", "1,000 + 4 × 80", "1,000 + 320 = 1,320"]}`
- `{"lines": ["1,000 + 4 × (50 + 30) = 1,320", "4 × (50 + 30) + 1,000 = 1,320"], "pairs": [[0, 1]]}`

**Pages to look at first:** Lesson 5.1 · P100–102 (Book: the pencil, 15.2, and all four questions at the end) · A43 · steps 2 and 6: November revision, question 3 and p7 / Lesson 5.13 · P126–127 (Book: 26.4 ÷ 2.2, 77.43 ÷ 0.3 and 99 ÷ 0.4) · A61 / Lesson 5.3 · P105 (Book: 0.5 × 0.7) · A45 / Lesson 5.4 · P107–108 (Book: 4.2 × 5.6 and 5.7 × 9.1) · A47–48 / Lesson 6.1 · P129 (Book: 35 × 0.1 + 89.14 ÷ 0.1) · A62 / Lesson 6.2 · P131–133 (Book: the numbers 10 × 4 − 3 and 15 ÷ 3 + 2) · A63 / Lesson 6.3 · P134 (Book: the first one; the numbers of the last two, in shorter questions) · A65 / Lessons 5.10 and 5.11 · P120–123 (Book: 2,500 and 387.23) · A57–58 / Lessons 5.5 and 5.6 · P109–112 (Book: 5.8 × 7.4, 43 × 18 and the last three) · A48–49 / Lessons 5.7 and 5.8 · P113–117 (Book: 142 cm, 4,230 mL and 317 kg) · A53–54

### fence

One line of maths and a fence (parentheses) that goes around a part of it.

**Status:** ready · **Lessons:** ma34

| Setting | Usual value | Means |
|---|---|---|
| `before` | `"10 × 4 − 3"` | The line without the fence |
| `was` | `""` | Its value |
| `after` | `""` | The line with the fence |
| `steps` | `[]` | The lines that follow |

| State | The complete picture |
|---|---|
| `plain` | The line. No value. |
| `solved` | The line with its fence, the steps under it, the last one lit. The old value stands beside it if was is set. |
| `nested` | The line with its fences, the smallest one lit. |

| Movement | From → to | About | What moves |
|---|---|---|---|
| `fence` | `plain` → `solved` | 5.6 s | The old value shows. The fence goes around the part, that part is done first, then the rest. |
| `inside` | `nested` → `solved` | 5.6 s | From the smallest fence outwards: each solved fence disappears. |

**He taps:** `gap` (The place for the fence)

**Mistakes to make look wrong, or at least never to suggest:**
- ma34: Parentheses are only decoration.

**Settings to try (all that the lessons use):**
- `{"before": "10 × 4 − 3"}`
- `{"before": "10 × 4 − 3", "was": "37", "after": "10 × (4 − 3)", "steps": ["10 × 1", "10"]}`
- `{"before": "2 × [10 − (3 + 1)]", "after": "2 × [10 − (3 + 1)]", "steps": ["2 × [10 − 4]", "2 × 6", "12"]}`

**Pages to look at first:** Lesson 6.2 · P131–133 (Book: the numbers 10 × 4 − 3 and 15 ÷ 3 + 2) · A63

### word-blocks

Word blocks above, maths blocks below.

**Status:** drawing · **Lessons:** ma35

| Setting | Usual value | Means |
|---|---|---|
| `words` | `["Subtract 3.1 from 4.62", "then multiply by 2"]` | The word blocks |
| `blocks` | `[]` | The maths blocks, one for each word block |
| `fence` | `-1` | Which maths block gets the fence, counted from 0. -1: none |
| `result` | `""` | The answer |
| `extra` | `[]` | More words that light up |

| State | The complete picture |
|---|---|
| `words` | The word blocks in their order. No maths blocks. |
| `maths` | The maths blocks in one line, with the fence and the answer. |
| `signs` | Each word beside its sign, and the extra words lit. |
| `swapped` | The maths blocks have changed places: the second word block gives the first maths block. |

| Movement | From → to | About | What moves |
|---|---|---|---|
| `turn` | `words` → `maths` | 5.2 s | Block after block turns into maths. The fence goes around its block. The answer appears. |
| `signs` | `words` → `signs` | 4.2 s | Each word finds its sign. Then the extra words light up. |
| `swap` | `words` → `swapped` | 3.8 s | The blocks turn, and the two change places. |

**He taps:** `block` (The first words)

**Must be right:**
- `words` must not show signs or a fence.

**The picture must not give these answers away:**
- `words` with `{"words": ["add 3 and 5", "then multiply by 2"], "blocks": ["3 + 5", "× 2"], "fence": 0, "result": "16"}` (ma35 use): Write: add 3 and 5, then multiply by 2. → (3 + 5) × 2
- `words` with `{"words": ["divide 93 by 0.3", "then add 114.7"], "blocks": ["93 ÷ 0.3", "+ 114.7"], "fence": -1, "result": "424.7"}` (ma35 fresh): Write: divide 93 by 0.3, then add 114.7. → 93 ÷ 0.3 + 114.7

**Mistakes to make look wrong, or at least never to suggest:**
- ma35: 4.62 − 3.1 × 2. Then the times goes first, and the answer is wrong. Also, “subtract 3.1 from 4.62” starts with 4.62.

**Settings to try (all that the lessons use):**
- `{"words": ["Subtract 3.1 from 4.62", "then multiply by 2"]}`
- `{"words": ["Subtract 3.1 from 4.62", "then multiply by 2"], "blocks": ["4.62 − 3.1", "× 2"], "fence": 0, "result": "3.04"}`
- `{"words": ["subtract", "add", "multiply", "divide"], "blocks": ["−", "+", "×", "÷"], "extra": ["then", "the result"]}`
- `{"words": ["subtract 3.1", "from 4.62"], "blocks": ["4.62", "− 3.1"]}`
- `{"words": ["add 3 and 5", "then multiply by 2"], "blocks": ["3 + 5", "× 2"], "fence": 0, "result": "16"}`
- `{"words": ["divide 93 by 0.3", "then add 114.7"], "blocks": ["93 ÷ 0.3", "+ 114.7"], "fence": -1, "result": "424.7"}`

**Pages to look at first:** Lesson 6.3 · P134 (Book: the first one; the numbers of the last two, in shorter questions) · A65

### equation-line

One written equation with an empty box □.

**Status:** done · **Lessons:** ma05, ma11, ma21, ma22, ma31

| Setting | Usual value | Means |
|---|---|---|
| `line` | `"□ − 2.45 = 0.26"` | The equation with one □. It may have ≈ in place of =, and the □ may stand for one digit inside a number: 4.6□7 ≈ 4.64 |
| `x` | `"2.71"` | The number for the box |
| `gives` | `"0.26"` | What the side with the box comes to. With ≈: what it rounds to |

| State | The complete picture |
|---|---|
| `open` | The equation with x in the box if the question is about it, nothing marked, no result of the check. |
| `filled` | The number is in the box, and what it gives stands under it. Equal to the other side: green. Not equal: red, with both numbers visible. |

| Movement | From → to | About | What moves |
|---|---|---|---|
| `put` | `open` → `filled` | 3.6 s | The number goes into the box. The side is worked out, then compared with the other side. |

**Must be right:**
- The scene compares the texts. It never calculates.
- `open` shows the number x beside the box, so that he can check it himself.

**The picture must not give these answers away:**
- `open` with `{"line": "17 × □ + 13 = 200", "x": "11", "gives": "200"}` (ma22 use): 200 ÷ 17 is 11, and 13 are left. Is it right? → Yes
- `open` with `{"line": "24 × □ = 2,448", "x": "12", "gives": "288"}` (ma22 fresh): Someone says 2,448 ÷ 24 is 12. Is it right? → No

**Mistakes to make look wrong, or at least never to suggest:**
- ma05: Rounding means cutting off the end. A student in the book wrote 50, and that is wrong.
- ma11: Always subtract. If the story took away, you add.
- ma21: There is only one right estimate. Any close and easy pair is fine.
- ma22: Skip the place when it doesn't fit.
- ma31: Stop at 3 remainder 30. That is right for whole parts only.

**Settings to try (all that the lessons use):**
- `{"line": "4.6□7 ≈ 4.64", "x": "3", "gives": "4.64"}`
- `{"line": "□ − 2.45 = 0.26", "x": "2.71", "gives": "0.26"}`
- `{"line": "10 − □ = 3.5", "x": "6.5", "gives": "3.5"}`
- `{"line": "47 × □ + 33 = 5,814", "x": "123", "gives": "5,814"}`
- `{"line": "□ ÷ 6 = 14", "x": "84", "gives": "14"}`
- `{"line": "17 × □ + 13 = 200", "x": "11", "gives": "200"}`
- `{"line": "24 × □ = 2,448", "x": "12", "gives": "288"}`
- `{"line": "40 × □ = 150", "x": "3.75", "gives": "150"}`

**Pages to look at first:** Lesson 1.5 · P25–26 (Book: 50.90, 3.54, 147.72 and 73.255) · A10–11 · exactly in the middle goes up · steps 5 to 7: October revision p2, October test 2 / Lesson 2.2 · P55 (Book: all equations) · A22 / Lesson 4.2 · P91 (Book: 5,814 ÷ 47 and 5,600 ÷ 70) · A37 / Lesson 5.12 · P124 (Book: the first problem) · A59 / Lessons 4.3 and 4.4 · P93–96 (Book: Ayman, and 200 and 17 from the division game) · A39–40 · step 5: November revision p7, A50, A51 and A68

### checklist

A card with lines and boxes to tick, in the hand of a builder or coach.

**Status:** drawing · **Lessons:** ma12, ma19, ma23

| Setting | Usual value | Means |
|---|---|---|
| `lines` | `["What do I know?"]` | 2 to 5 lines |

| State | The complete picture |
|---|---|
| `empty` | All lines, no ticks. |
| `ticked` | All lines have a tick. |

| Movement | From → to | About | What moves |
|---|---|---|---|
| `tick` | `empty` → `ticked` | 4.2 s | Line after line lights up and gets its tick. |

**Must be right:**
- The words come only from the settings.

**Mistakes to make look wrong, or at least never to suggest:**
- ma12: Add because there are two numbers. Taha in the book did that and got 21.67.
- ma19: Answer after the first step. Read the question again at the end.
- ma23: Always write the remainder and stop, or always go up by one.

**Settings to try (all that the lessons use):**
- `{"lines": ["What do I know?", "What don't I know?", "What happens?", "Write it."]}`
- `{"lines": ["What is asked?", "What do I know?", "What comes first?"]}`
- `{"lines": ["Cotton: 11,650 m", "Silk: 6,700 m", "Wool: 3,200 m", "Total: 21,550 m"]}`

**Pages to look at first:** Lesson 2.3 · P57 (Book: the garden and the rain) · A23 / Lesson 3.5 · P86 (Book: the kebabs, the nuts and the sandstorm) · A35 / Lesson 4.5 · P97 (Book: the baklava and the factory) · A41 · step 4: November revision p2

### sort-cards

Cards with short texts, and two or three boxes with names.

**Status:** ready · **Lessons:** ma10, ma13

| Setting | Usual value | Means |
|---|---|---|
| `cards` | `["1"]` | 1 to 4 cards |
| `boxes` | `["prime", "not prime"]` | 2 or 3 boxes |
| `into` | `[1]` | The box of each card, counted from 0 |

| State | The complete picture |
|---|---|
| `pile` | The cards in front of the boxes. No card is lit, nothing points to a box. |
| `sorted` | Every card is in its box, the sign that decided it (such as =) is lit. |

| Movement | From → to | About | What moves |
|---|---|---|---|
| `sort` | `pile` → `sorted` | 4.4 s | Card after card goes to its box. A card at a wrong door is sent away to the right one. |

**The picture must not give these answers away:**
- `pile` with `{"cards": ["25.6 − 9", "14 × 7 = x"], "boxes": ["expression", "equation"], "into": [0, 1]}` (ma10 fresh): Which one is an equation: 25.6 − 9 or 14 × 7 = x? → 14 × 7 = x

**Mistakes to make look wrong, or at least never to suggest:**
- ma10: “=” means “write the answer here”.
- ma13: 1 is a prime number. It has only one factor, so it is not.

**Settings to try (all that the lessons use):**
- `{"cards": ["125 − 27.3", "56 − x = 47.5", "Amir had 3.5 kg of apples"], "boxes": ["expression", "equation", "neither"], "into": [0, 1, 2]}`
- `{"cards": ["25.6 − 9", "14 × 7 = x"], "boxes": ["expression", "equation"], "into": [0, 1]}`
- `{"cards": ["1"], "boxes": ["prime", "not prime"], "into": [1]}`
- `{"cards": ["1", "2", "3"], "boxes": ["not prime", "prime and even", "prime and odd"], "into": [0, 1, 2]}`

**Pages to look at first:** Lesson 2.1 · P52–54 (Book: the balance, 3.5 + 2.456 = 2.5 + 3.456, 25.6 − 9 and 14 × 7 = x) · A21 / Lesson 2.4 · P59–60 (Book: 24 and 18) · A25 · step 3: November revision, question 7

### rule-table

A table with two columns, in and out, and a rule machine between them.

**Status:** ready · **Lessons:** ma36

| Setting | Usual value | Means |
|---|---|---|
| `rows` | `[["1", "8"], ["2", "16"]]` | The rows, 1 to 4 |
| `rule` | `"× 8"` | The rule |

| State | The complete picture |
|---|---|
| `rows` | The rows with in and out. The machine is empty. |
| `found` | The rule is in the machine and every row has a tick. |
| `failed` | The rule is in the machine. The rows where it fits have a tick, the first one where it does not is red, with what the rule would give. |

| Movement | From → to | About | What moves |
|---|---|---|---|
| `find` | `rows` → `found` | 4.2 s | Row after row goes through the machine and fits. |
| `test` | `rows` → `failed` | 4.2 s | The rule is tried: the first row fits, the second does not. |

**Must be right:**
- `rows` must not show the rule. The direction in to out is always clear.

**The picture must not give these answers away:**
- `rows` with `{"rows": [["28", "4"]], "rule": "÷ 7"}` (ma36 use): Input 28, output 4. Yahia says n × 7, Walid says n ÷ 7. Who is right? → Walid, n ÷ 7
- `rows` with `{"rows": [["3", "12"], ["6", "24"], ["9", "36"]], "rule": "× 4"}` (ma36 fresh): 3 → 12, 6 → 24, 9 → 36. What is the rule? → n × 4

**Mistakes to make look wrong, or at least never to suggest:**
- ma36: Read the rule backwards, from the output to the input.

**Settings to try (all that the lessons use):**
- `{"rows": [["1", "8"], ["2", "16"], ["3", "24"]], "rule": "× 8"}`
- `{"rows": [["1", "8"], ["2", "16"], ["3", "24"]], "rule": "+ 7"}`
- `{"rows": [["2", "3"], ["4", "7"], ["6", "11"]], "rule": "× 2 − 1"}`
- `{"rows": [["28", "4"]], "rule": "÷ 7"}`
- `{"rows": [["3", "12"], ["6", "24"], ["9", "36"]], "rule": "× 4"}`

**Pages to look at first:** Lesson 6.4 · P136–139 (Book: the plus shape and 28 → 4) · A66 · Stage 10 has 41 tiles

## Package stories: Stories, bars and measures (12 scenes)

### bars

Bar models: one or two long bars, to scale, with small pictures of the story.

**Status:** done · **Lessons:** ma09, ma10, ma11, ma12, ma23, ma29

| Setting | Usual value | Means |
|---|---|---|
| `kind` | `"compare"` | join: parts lie end to end. compare: one bar under the other, the gap is the question. left: a part goes away from a whole. steps: one bar for each step |
| `whole` | `""` | The whole, for left |
| `parts` | `["67.3", "11.7"]` | The parts. compare: the longer bar, then the other bar, or the piece that is cut off |
| `hidden` | `""` | The letter for the unknown bar |
| `result` | `""` | The number for the unknown bar |
| `group` | `""` | The sum of the first two parts, if they are joined first |
| `line` | `""` | An equation that writes itself under the bars |
| `stories` | `[]` | 2 or 3 small stories by kind, for kinds |
| `look` | `"plain"` | plain, bridge, fish, gulf, wood, rain, walk, plant, child or cloth |

| State | The complete picture |
|---|---|
| `story` | The picture of the story with the known numbers. No bars joined or cut, no sign, no result. |
| `solved` | The bars in their final place. The unknown bar is lit with its letter and result, the equation stands under it. |
| `kinds` | Small bar pictures side by side, one for each kind: two bars joined, a gap lit, a piece gone. |
| `steps` | One bar for each step, each beginning under the start of the first, then all together with the result. |

| Movement | From → to | About | What moves |
|---|---|---|---|
| `run` | `story` → `solved` | 5.6 s | The bars come out of the story, join, lie on each other or lose a piece. What is asked lights up. |
| `kinds` | `story` → `kinds` | 5.6 s | Story after story turns into its bars. |
| `steps` | `story` → `steps` | 5.6 s | Bar after bar is worked out, then they join. |

**He taps:** `piece` (The bar that he moves)

**Must be right:**
- To scale. In compare the settings of MA09 give the piece that is cut off (11.7), those of MA10, MA12 and MA29 give both lengths. The result says which: it is always the part that is lit.
- Numbers are texts, such as "0.875" or "2,207", so nothing is lost by rounding.

**The picture must not give these answers away:**
- `story` with `{"kind": "join", "parts": ["53.25", "46.8"], "result": "100.05", "look": "fish"}` (ma09 use): One fish weighs 53.25 kg and another 46.8 kg. How much together? → Add: 100.05 kg
- `story` with `{"kind": "compare", "parts": ["201.168", "30.2"], "result": "170.968", "look": "fish"}` (ma09 fresh): One fish is 201.168 cm long, another 30.2 cm. How much longer is the first? → Take away: 170.968 cm
- `story` with `{"kind": "join", "parts": ["6.82", "1.23"], "hidden": "h", "result": "8.05"}` (ma11 use): h − 6.82 = 1.23. What is h? → 8.05
- `story` with `{"kind": "left", "whole": "5.24", "parts": ["2.45"], "hidden": "n", "result": "2.79"}` (ma11 fresh): 2.45 + n = 5.24. What is n? → 2.79
- `story` with `{"kind": "left", "whole": "45.5", "parts": ["30.25"], "hidden": "x", "line": "30.25 + x = 45.5", "result": "15.25"}` (ma12 use): A book costs 45.5 LE. You have 30.25 LE. Write the equation for what is missing. → 30.25 + x = 45.5
- `story` with `{"kind": "left", "whole": "15.1", "parts": ["12.4"], "hidden": "x", "line": "12.4 + x = 15.1", "result": "2.7", "look": "plant"}` (ma12 fresh): A plant was 12.4 cm high. Now it is 15.1 cm. How much did it grow? → 2.7 cm

**Mistakes to make look wrong, or at least never to suggest:**
- ma09: Grab the numbers and add them. Always ask what is happening first.
- ma10: “=” means “write the answer here”.
- ma11: Always subtract. If the story took away, you add.
- ma12: Add because there are two numbers. Taha in the book did that and got 21.67.
- ma23: Always write the remainder and stop, or always go up by one.
- ma29: 2 + 600 = 602.

**Settings to try (all that the lessons use):**
- `{"kind": "compare", "parts": ["67.3", "11.7"], "look": "bridge"}`
- `{"kind": "compare", "parts": ["67.3", "11.7"], "result": "55.6", "look": "bridge"}`
- `{"stories": ["join", "compare", "left"]}`
- `{"stories": ["join", "compare"]}`
- `{"kind": "left", "whole": "16.7", "parts": ["3.25"], "result": "13.45", "look": "bridge"}`
- `{"kind": "left", "whole": "2.50", "parts": ["1.38"], "result": "1.12", "look": "plain", "line": "2.50 − 1.38 = 1.12 L"}`
- `{"kind": "join", "parts": ["53.25", "46.8"], "result": "100.05", "look": "fish"}`
- `{"kind": "compare", "parts": ["201.168", "30.2"], "result": "170.968", "look": "fish"}`
- `{"kind": "compare", "parts": ["275", "180"], "hidden": "x", "look": "gulf"}`
- `{"kind": "left", "whole": "10.24", "parts": ["8.23"], "hidden": "p"}`
- `{"kind": "left", "whole": "10.24", "parts": ["8.23"], "hidden": "p", "result": "2.01"}`
- `{"kind": "join", "parts": ["2.45", "0.26"], "hidden": "T", "result": "2.71"}`
- `{"kind": "left", "whole": "9.21", "parts": ["5.52", "2.01"], "group": "7.53", "hidden": "m", "result": "1.68"}`
- `{"kind": "join", "parts": ["6.82", "1.23"], "hidden": "h", "result": "8.05"}`
- `{"kind": "left", "whole": "5.24", "parts": ["2.45"], "hidden": "n", "result": "2.79"}`
- `{"kind": "left", "whole": "10", "parts": ["3.5"], "look": "wood"}`
- `{"kind": "left", "whole": "10", "parts": ["3.5"], "hidden": "x", "line": "3.5 + x = 10", "look": "wood"}`
- `{"kind": "compare", "parts": ["12.5", "9.17"], "hidden": "x", "result": "3.33", "look": "rain"}`
- `{"kind": "join", "parts": ["2.8", "1.5"], "hidden": "C", "line": "2.8 + 1.5 = C", "look": "walk"}`
- `{"kind": "left", "whole": "45.5", "parts": ["30.25"], "hidden": "x", "line": "30.25 + x = 45.5", "result": "15.25"}`
- `{"kind": "left", "whole": "15.1", "parts": ["12.4"], "hidden": "x", "line": "12.4 + x = 15.1", "result": "2.7", "look": "plant"}`
- `{"kind": "steps", "parts": ["11,650", "6,700", "3,200"], "result": "21,550", "look": "cloth"}`
- `{"kind": "compare", "parts": ["150", "138.2"], "result": "11.8", "look": "child"}`

**Pages to look at first:** Lesson 1.11 · P48–49 (Book: the bridges and the fish) · A19 / Lesson 2.1 · P52–54 (Book: the balance, 3.5 + 2.456 = 2.5 + 3.456, 25.6 − 9 and 14 × 7 = x) · A21 / Lesson 2.2 · P55 (Book: all equations) · A22 / Lesson 2.3 · P57 (Book: the garden and the rain) · A23 / Lesson 4.5 · P97 (Book: the baklava and the factory) · A41 · step 4: November revision p2 / Lesson 5.9 · P118–119 (Book: the computer, the bandage and Eman) · A55

### balance

A balance with number weights on both sides.

**Status:** ready · **Lessons:** ma10

| Setting | Usual value | Means |
|---|---|---|
| `left` | `["180", "x"]` | Weights on the left |
| `right` | `["275"]` | Weights on the right |
| `x` | `""` | The number in the box x |
| `names` | `[]` | Two names for the same unknown |

| State | The complete picture |
|---|---|
| `alone` | Only the left side is there, written as an expression. No beam to compare with. |
| `tilted` | Both sides are on the balance, x is a closed box, the beam is not level. |
| `level` | The number is in the box, the beam is level. |
| `covered` | Both sides are written under the balance. The balance itself is under a cloth. |
| `renamed` | The box has its second name. The balance has not moved. |

| Movement | From → to | About | What moves |
|---|---|---|---|
| `fill` | `tilted` → `level` | 4.8 s | Numbers drop into the box, too small, too big, then the right one. The beam gets level. |
| `remove` | `level` → `alone` | 3.2 s | The right side goes away. What is left is only an expression. |
| `weigh` | `covered` → `level` | 3.2 s | The cloth goes away. The beam is level. |
| `rename` | `level` → `renamed` | 2.6 s | The name on the box changes. The beam stays level. |

**He taps:** `box` (The box)

**Must be right:**
- Numbers are texts, such as "0.875" or "2,207", so nothing is lost by rounding.

**The picture must not give these answers away:**
- `covered` with `{"left": ["3.5", "2.456"], "right": ["2.5", "3.456"]}` (ma10 use): 3.5 + 2.456 = 2.5 + 3.456. Is it an equation? It has no letter! → Yes, it has an equal sign

**Mistakes to make look wrong, or at least never to suggest:**
- ma10: “=” means “write the answer here”.

**Settings to try (all that the lessons use):**
- `{"left": ["180", "x"]}`
- `{"left": ["180", "x"], "right": ["275"], "x": "95"}`
- `{"left": ["4.5", "6.25"], "right": ["x"], "names": ["x", "M"]}`
- `{"left": ["3.5", "2.456"], "right": ["2.5", "3.456"]}`

**Pages to look at first:** Lesson 2.1 · P52–54 (Book: the balance, 3.5 + 2.456 = 2.5 + 3.456, 25.6 − 9 and 14 × 7 = x) · A21

### label-scale

Things with labels on a scale or side by side on a table.

**Status:** done · **Lessons:** ma01, ma28, ma29

| Setting | Usual value | Means |
|---|---|---|
| `items` | `["2 kg", "600 g"]` | The labels |
| `to` | `[]` | The same amounts in other units |
| `total` | `""` | The sum, or what is left |
| `whole` | `""` | What there was at the start, for remove |
| `limit` | `""` | A mark on the scale |
| `look` | `"parts"` | parts, heron, juice, bandage or rice |

| State | The complete picture |
|---|---|
| `weighed` | The things with their first labels. No total, no comparison. |
| `compared` | The things on the scale, the mark is visible, those above it are lit. |
| `relabelled` | The same things in the same size with the new labels. |
| `stacked` | The things with the new labels, together, with the total. |
| `rest` | The parts are taken out of the whole, and what is left has its label. |

| Movement | From → to | About | What moves |
|---|---|---|---|
| `weigh` | `weighed` → `compared` | 4.2 s | One after the other goes on the scale. The needle passes the mark or does not. |
| `relabel` | `weighed` → `relabelled` | 3.8 s | Label after label turns. The things do not change, the needle does not move. |
| `stack` | `relabelled` → `stacked` | 3 s | The things come together, and the total appears. |
| `run` | `weighed` → `stacked` | 5.6 s | Relabel, then bring together. |
| `remove` | `weighed` → `rest` | 5.6 s | Relabel, then take one part after the other out of the whole. |

**He taps:** `labels` (The labels)

**Must be right:**
- A new unit never changes the size of a thing.
- Numbers are texts, such as "0.875" or "2,207", so nothing is lost by rounding.

**The picture must not give these answers away:**
- `weighed` with `{"items": ["1.35 m", "80 cm"], "to": ["1.35 m", "0.8 m"], "total": "2.15 m", "look": "bandage"}` (ma29 use): You have 1.35 m of bandage and 80 cm more. How much is it? → 2.15 m
- `weighed` with `{"whole": "3 kg", "items": ["450 g", "0.6 kg"], "to": ["0.45 kg", "0.6 kg"], "total": "1.95 kg", "look": "rice"}` (ma29 fresh): A bag has 3 kg of rice. You take out 450 g and then 0.6 kg. What is left? → 1.95 kg

**Mistakes to make look wrong, or at least never to suggest:**
- ma01: Thousandths are big, because a thousand is big. They are tiny pieces.
- ma28: A bigger unit gives a bigger number.
- ma29: 2 + 600 = 602.

**Settings to try (all that the lessons use):**
- `{"items": ["0.875 kg"]}`
- `{"items": ["0.65 kg", "1.27 kg", "0.875 kg"], "limit": "1 kg"}`
- `{"items": ["3.648 kg"], "to": ["3,648 g"]}`
- `{"items": ["2 kg", "600 g", "0.03 kg", "1,750 g"]}`
- `{"items": ["2 kg", "600 g", "0.03 kg", "1,750 g"], "to": ["2 kg", "0.6 kg", "0.03 kg", "1.75 kg"]}`
- `{"items": ["2 kg", "600 g", "0.03 kg", "1,750 g"], "to": ["2 kg", "0.6 kg", "0.03 kg", "1.75 kg"], "total": "4.38 kg"}`
- `{"items": ["2 kg", "600 g", "0.03 kg", "1,750 g"], "to": ["2,000 g", "600 g", "30 g", "1,750 g"], "total": "4,380 g"}`
- `{"whole": "1 L", "items": ["320 mL", "0.25 L"], "to": ["0.32 L", "0.25 L"], "total": "0.43 L", "look": "juice"}`
- `{"items": ["1.35 m", "80 cm"], "to": ["1.35 m", "0.8 m"], "total": "2.15 m", "look": "bandage"}`
- `{"whole": "3 kg", "items": ["450 g", "0.6 kg"], "to": ["0.45 kg", "0.6 kg"], "total": "1.95 kg", "look": "rice"}`

**Pages to look at first:** Lesson 1.1 · P11 (Book: 0.875 and 1.27) · A5 / Lesson 5.9 · P118–119 (Book: the computer, the bandage and Eman) · A55 / Lessons 5.7 and 5.8 · P113–117 (Book: 142 cm, 4,230 mL and 317 kg) · A53–54

### story-groups

Two or three piles of things. Each thing gets the same amount.

**Status:** ready · **Lessons:** ma19

| Setting | Usual value | Means |
|---|---|---|
| `groups` | `["402", "753"]` | The piles |
| `each` | `"83"` | The amount for each |
| `total` | `""` | The piles together |
| `parts` | `[]` | The amount for each pile alone |
| `result` | `""` | The whole amount |
| `look` | `"kebab"` | kebab, nuts or pencils |

| State | The complete picture |
|---|---|
| `piles` | The piles with their numbers and the amount for one. No total. |
| `joined` | The piles are one, with their total. |
| `timed` | As joined, each with its amount, and the result. |
| `split` | Each pile with its own amount, then both amounts together: the same result. |

| Movement | From → to | About | What moves |
|---|---|---|---|
| `join` | `piles` → `joined` | 3.2 s | The piles slide together and are counted. |
| `times` | `joined` → `timed` | 4.2 s | Each one gets its amount, and the amounts add up. |
| `run` | `piles` → `timed` | 5.8 s | Join, then multiply. |
| `other` | `piles` → `split` | 5.2 s | The other way: first the amount for each pile, then add. |

**He taps:** `piles` (The piles)

**Must be right:**
- Nuts: three kinds of nuts of the same weight are the piles, 18 recipes are the amount.
- Numbers are texts, such as "0.875" or "2,207", so nothing is lost by rounding.

**The picture must not give these answers away:**
- `piles` with `{"groups": ["170", "170", "170"], "each": "18", "look": "nuts", "total": "510", "result": "9,180"}` (ma19 use): 170 g of each of 3 nuts, and the recipe 18 times. How many grams? → 9,180 g
- `piles` with `{"groups": ["45", "45", "45"], "each": "12", "look": "pencils", "total": "135", "result": "1,620"}` (ma19 fresh): 3 classes have 45 children each. Every child gets 12 pencils. How many pencils? → 1,620

**Mistakes to make look wrong, or at least never to suggest:**
- ma19: Answer after the first step. Read the question again at the end.

**Settings to try (all that the lessons use):**
- `{"groups": ["402", "753"], "each": "83", "look": "kebab"}`
- `{"groups": ["402", "753"], "each": "83", "look": "kebab", "total": "1,155"}`
- `{"groups": ["402", "753"], "each": "83", "look": "kebab", "total": "1,155", "result": "95,865"}`
- `{"groups": ["402", "753"], "each": "83", "look": "kebab", "parts": ["33,366", "62,499"], "result": "95,865"}`
- `{"groups": ["170", "170", "170"], "each": "18", "look": "nuts", "total": "510", "result": "9,180"}`
- `{"groups": ["45", "45", "45"], "each": "12", "look": "pencils", "total": "135", "result": "1,620"}`

**Pages to look at first:** Lesson 3.5 · P86 (Book: the kebabs, the nuts and the sandstorm) · A35

### trays

Things that are put on trays, into buses, or shared among children.

**Status:** review · **Lessons:** ma23, ma32

| Setting | Usual value | Means |
|---|---|---|
| `n` | `140` | How many things |
| `per` | `12` | How many on one tray, or how many children in mode share |
| `mode` | `"fill"` | fill or share |
| `look` | `"baklava"` | baklava, bus, sweets or balls |
| `second` | `{}` | A second story beside the first, {n, per} |

| State | The complete picture |
|---|---|
| `table` | All things and one empty tray (or the children). No counting yet. |
| `filled` | All full trays, and what is left on the table. share: everybody has the same number of whole things, and the rest lies on the table. |
| `done` | As filled, and one more tray for the rest. |
| `three` | Three small pictures: all trays, only the full trays, only the rest. |
| `twins` | Two stories side by side: ten times more things and ten times more children, and everybody has the same. |

| Movement | From → to | About | What moves |
|---|---|---|---|
| `fill` | `table` → `filled` | 4.8 s | Tray after tray fills up. The rest stays on the table. |
| `more` | `filled` → `done` | 2.8 s | One more tray comes for the rest. |
| `run` | `table` → `done` | 5.8 s | Fill, then one more for the rest. |
| `three` | `filled` → `three` | 4.2 s | The picture divides into three, one for each question. |
| `twice` | `table` → `twins` | 5.2 s | The first story is shared out. Beside it the second one, ten times bigger, is shared out too. |

**He taps:** `tray` (The empty tray)

**Must be right:**
- It must also work with n 0: an empty table and the children, and at the end everybody has zero.
- Sweets are not cut here (MA23).
- `table` must not show how many trays are needed.

**The picture must not give these answers away:**
- `table` with `{"n": 10, "per": 4, "mode": "share", "look": "sweets"}` (ma23 use): 10 sweets for 4 children. How many does each child get? → 2 whole sweets
- `table` with `{"n": 50, "per": 20, "look": "bus"}` (ma23 fresh): 50 children go by bus. A bus holds 20. How many buses? → 3

**Mistakes to make look wrong, or at least never to suggest:**
- ma23: Always write the remainder and stop, or always go up by one.
- ma32: Change only one of the numbers. 7.743 ÷ 3 is wrong.

**Settings to try (all that the lessons use):**
- `{"n": 140, "per": 12, "look": "baklava"}`
- `{"n": 0, "per": 5, "mode": "share", "look": "sweets"}`
- `{"n": 10, "per": 4, "mode": "share", "look": "sweets"}`
- `{"n": 50, "per": 20, "look": "bus"}`
- `{"n": 6, "per": 2, "mode": "share", "look": "balls", "second": {"n": 60, "per": 20}}`

**Pages to look at first:** Lesson 4.5 · P97 (Book: the baklava and the factory) · A41 · step 4: November revision p2 / Lesson 5.13 · P126–127 (Book: 26.4 ÷ 2.2, 77.43 ÷ 0.3 and 99 ÷ 0.4) · A61

### equal-piles

Two kinds of things that go into equal piles or teams.

**Status:** done · **Lessons:** ma14, ma16

| Setting | Usual value | Means |
|---|---|---|
| `a` | `20` | How many of the first kind |
| `b` | `28` | How many of the second kind |
| `sizes` | `[2, 4, 5]` | The sizes that he tries, in this order |
| `keep` | `4` | The size that stays at the end |
| `mode` | `"piles"` | piles: the number is the size of a pile, one kind in each. groups: the number is how many groups, each with both kinds |
| `look` | `"shirts"` | shirts, money, teams or fruit |

| State | The complete picture |
|---|---|
| `heap` | Both kinds in two heaps with their numbers. No piles. |
| `piled` | Equal piles (or groups) of the size that stays, nothing left over. The sizes he tried stand beside it: fits both, or does not. |

| Movement | From → to | About | What moves |
|---|---|---|---|
| `pile` | `heap` → `piled` | 6.4 s | Size after size is tried. If something is left over, it lights up and the piles fall apart. The last one stays. |

**He taps:** `piles` (The things)

**Must be right:**
- `heap` must not hint at a size.

**The picture must not give these answers away:**
- `heap` with `{"a": 12, "b": 18, "look": "fruit", "mode": "groups", "sizes": [6], "keep": 6}` (ma16 fresh): 12 apples and 18 bananas go into bags. All bags are the same, and nothing is left. What is the biggest number of bags? → 6

**Mistakes to make look wrong, or at least never to suggest:**
- ma14: Stop at the first number that fits. 2 fits, but it is not the greatest.
- ma16: “Greatest” means the bigger answer. The GCF of 12 and 8 is 4, the LCM is 24.

**Settings to try (all that the lessons use):**
- `{"a": 20, "b": 28, "look": "shirts"}`
- `{"a": 20, "b": 28, "look": "shirts", "sizes": [2, 4, 5], "keep": 4}`
- `{"a": 16, "b": 12, "look": "money", "sizes": [4], "keep": 4}`
- `{"a": 12, "b": 8, "look": "teams", "mode": "groups", "sizes": [4], "keep": 4}`
- `{"a": 12, "b": 18, "look": "fruit", "mode": "groups", "sizes": [6], "keep": 6}`

**Pages to look at first:** Lesson 2.5 · P62–63 (Book: 42 and 28) · A26 · step 4: P67, November revision p3 / Lesson 2.8 · P70 (Book: 12 and 8, 7 and 4 days) · A31

### crates

Loose balls in front of two goals and boxes with balls, and the maths line above.

**Status:** review · **Lessons:** ma33, ma34

| Setting | Usual value | Means |
|---|---|---|
| `loose` | `2` | Loose balls or goals |
| `boxes` | `3` | Boxes |
| `each` | `4` | Balls in a box |
| `wrong` | `0` | The answer if plus is done first. 0: not shown |

| State | The complete picture |
|---|---|
| `scene` | The loose ones and the boxes with their balls. No total. |
| `counted` | The boxes are counted first, then the loose ones are added, with the total. If wrong is set: that number beside it, crossed out, with a picture that does not match. |
| `bagged` | Two pictures: loose balls and full boxes, and beside them (loose + boxes) things in each of as many bags as each says. Both with their lines and totals. |

| Movement | From → to | About | What moves |
|---|---|---|---|
| `count` | `scene` → `counted` | 5.4 s | The boxes light up and are counted, then the loose ones join. |
| `bags` | `scene` → `bagged` | 5.2 s | The first picture gets its line. Then the fence goes around the plus, and the things pack themselves into bags. |

**He taps:** `boxes` (The boxes)

**Must be right:**
- 2 + 3 × 4 is two and three packs of four: 14. (2 + 3) × 4 is four bags with five: 20.

**Mistakes to make look wrong, or at least never to suggest:**
- ma33: Just go from left to right. And × does not always beat ÷: whichever comes first goes first.
- ma34: Parentheses are only decoration.

**Settings to try (all that the lessons use):**
- `{"loose": 2, "boxes": 3, "each": 4}`
- `{"loose": 2, "boxes": 3, "each": 4, "wrong": 20}`

**Pages to look at first:** Lesson 6.1 · P129 (Book: 35 × 0.1 + 89.14 ÷ 0.1) · A62 / Lesson 6.2 · P131–133 (Book: the numbers 10 × 4 − 3 and 15 ÷ 3 + 2) · A63

### two-rulers

One child (drawn) beside one or two rulers.

**Status:** ready · **Lessons:** ma28

| Setting | Usual value | Means |
|---|---|---|
| `lengths` | `["142 cm", "1.42 m"]` | The length on each ruler |

| State | The complete picture |
|---|---|
| `first` | The child beside the first ruler. |
| `both` | The same child beside two rulers of the same height with other numbers. |

| Movement | From → to | About | What moves |
|---|---|---|---|
| `measure` | `first` → `both` | 3.8 s | The second ruler comes, and its number appears. The child does not change. |

**He taps:** `ruler` (The second ruler)

**Must be right:**
- Both rulers are equally long and to scale.

**Mistakes to make look wrong, or at least never to suggest:**
- ma28: A bigger unit gives a bigger number.

**Settings to try (all that the lessons use):**
- `{"lengths": ["142 cm"]}`
- `{"lengths": ["142 cm", "1.42 m"]}`

**Pages to look at first:** Lessons 5.7 and 5.8 · P113–117 (Book: 142 cm, 4,230 mL and 317 kg) · A53–54

### unit-ladder

A ladder of units, the biggest one at the top.

**Status:** ready · **Lessons:** ma28

| Setting | Usual value | Means |
|---|---|---|
| `ladders` | `[["km", "m", "cm", "mm"]]` | One or two ladders, biggest unit first |
| `steps` | `[[1000, 100, 10]]` | The factor of each step |
| `from` | `""` | An amount to change |
| `into` | `""` | The same amount in the other unit |

| State | The complete picture |
|---|---|
| `top` | The ladder with its units and factors. If from is set: that amount at its step, without the other one. |
| `walked` | Arrows: down with times, up with divide, a factor on each step. |
| `changed` | The amount stands at its new step in the new unit. |

| Movement | From → to | About | What moves |
|---|---|---|---|
| `walk` | `top` → `walked` | 5.2 s | Down the ladder the number gets bigger, up it gets smaller. |
| `convert` | `top` → `changed` | 3.6 s | The amount goes along the ladder, and its digits step. |

**Must be right:**
- 1 km = 1,000 m, 1 m = 100 cm, 1 cm = 10 mm, 1 kg = 1,000 g, 1 L = 1,000 mL.
- `top` must not show the amount in the other unit.

**The picture must not give these answers away:**
- `top` with `{"ladders": [["L", "mL"]], "steps": [[1000]], "from": "4,230 mL", "into": "4.23 L"}` (ma28 use): 4,230 milliliters of water. How many liters? → 4.23 L
- `top` with `{"ladders": [["kg", "g"]], "steps": [[1000]], "from": "317 kg", "into": "317,000 g"}` (ma28 fresh): 317 kilograms. How many grams? → 317,000 g

**Mistakes to make look wrong, or at least never to suggest:**
- ma28: A bigger unit gives a bigger number.

**Settings to try (all that the lessons use):**
- `{"ladders": [["km", "m", "cm", "mm"]], "steps": [[1000, 100, 10]]}`
- `{"ladders": [["kg", "g"], ["L", "mL"]], "steps": [[1000], [1000]]}`
- `{"ladders": [["L", "mL"]], "steps": [[1000]], "from": "4,230 mL", "into": "4.23 L"}`
- `{"ladders": [["kg", "g"]], "steps": [[1000]], "from": "317 kg", "into": "317,000 g"}`

**Pages to look at first:** Lessons 5.7 and 5.8 · P113–117 (Book: 142 cm, 4,230 mL and 317 kg) · A53–54

### cut-pieces

Bars of chocolate that are cut into equal pieces.

**Status:** ready · **Lessons:** ma30

| Setting | Usual value | Means |
|---|---|---|
| `bars` | `2` | How many bars |
| `into` | `10` | Pieces of each bar |
| `twin` | `""` | A times line with the same answer |

| State | The complete picture |
|---|---|
| `bars` | The whole bars. |
| `pieces` | All pieces, counted, with the twin beside them. |

| Movement | From → to | About | What moves |
|---|---|---|---|
| `cut` | `bars` → `pieces` | 4.2 s | Each bar is cut into equal pieces, and they are counted. |

**He taps:** `bar` (A bar)

**Mistakes to make look wrong, or at least never to suggest:**
- ma30: Dividing always makes a number smaller.

**Settings to try (all that the lessons use):**
- `{"bars": 2}`
- `{"bars": 2, "into": 10, "twin": "2 × 10 = 20"}`

**Pages to look at first:** Lessons 5.10 and 5.11 · P120–123 (Book: 2,500 and 387.23) · A57–58

### fit-bar

A long bar that is filled with equal pieces.

**Status:** review · **Lessons:** ma32

| Setting | Usual value | Means |
|---|---|---|
| `whole` | `"26.4"` | The long bar |
| `piece` | `"2.2"` | One piece |
| `times` | `10` | Both numbers times this |
| `fits` | `12` | How many pieces fit |

| State | The complete picture |
|---|---|
| `empty` | The long bar and one piece, with their numbers. Not filled, no count. |
| `grown` | Two bars: filled with pieces, and under it both numbers times ten, filled with just as many pieces. The count stands beside both. |

| Movement | From → to | About | What moves |
|---|---|---|---|
| `grow` | `empty` → `grown` | 6.2 s | The pieces fill the bar and are counted. Both numbers grow ten times. The same number of pieces fits. |

**He taps:** `key` (The key × 10)

**Must be right:**
- To scale inside each bar.
- Numbers are texts, such as "0.875" or "2,207", so nothing is lost by rounding.

**The picture must not give these answers away:**
- `empty` with `{"whole": "9.6", "piece": "0.4", "times": 10, "fits": 24}` (ma32 use): 9.6 ÷ 0.4 = ? → 24

**Mistakes to make look wrong, or at least never to suggest:**
- ma32: Change only one of the numbers. 7.743 ÷ 3 is wrong.

**Settings to try (all that the lessons use):**
- `{"whole": "26.4", "piece": "2.2"}`
- `{"whole": "26.4", "piece": "2.2", "times": 10, "fits": 12}`
- `{"whole": "9.6", "piece": "0.4", "times": 10, "fits": 24}`

**Pages to look at first:** Lesson 5.13 · P126–127 (Book: 26.4 ÷ 2.2, 77.43 ÷ 0.3 and 99 ÷ 0.4) · A61

### wire-share

A long wire that is shared into equal parts.

**Status:** ready · **Lessons:** ma31

| Setting | Usual value | Means |
|---|---|---|
| `length` | `"150"` | The length in meters |
| `parts` | `"40"` | How many parts |
| `each` | `["3", "0.7", "0.05"]` | What each part gets, round by round |
| `rest` | `["30", "2", "0"]` | What is left after each round |

| State | The complete picture |
|---|---|
| `wholes` | Every part has its whole meters. The rest of the wire lies beside them. |
| `tenths` | The rest was cut into tenths and shared. The new rest is smaller. |
| `hundredths` | The rest was cut into hundredths and shared. Nothing is left, each part shows its full length. |
| `things` | Two things side by side: a wire with a cut, a football that cannot be cut. |

| Movement | From → to | About | What moves |
|---|---|---|---|
| `tenths` | `wholes` → `tenths` | 5.2 s | The rest is cut into tenths, and every part gets the same. |
| `hundredths` | `tenths` → `hundredths` | 5.2 s | What is left is cut into hundredths and shared. The parts show their full length. |
| `things` | `wholes` → `things` | 3.4 s | A cutter goes through the wire. In front of the football it stops. |

**He taps:** `rest` (The rest of the wire)

**Must be right:**
- Not all 40 parts must be drawn one by one, but the number must be right.
- Numbers are texts, such as "0.875" or "2,207", so nothing is lost by rounding.

**Mistakes to make look wrong, or at least never to suggest:**
- ma31: Stop at 3 remainder 30. That is right for whole parts only.

**Settings to try (all that the lessons use):**
- `{"length": "150", "parts": "40", "each": ["3"], "rest": ["30"]}`
- `{"length": "150", "parts": "40", "each": ["3", "0.7", "0.05"], "rest": ["30", "2", "0"]}`

**Pages to look at first:** Lesson 5.12 · P124 (Book: the first problem) · A59

## Package areas: Factors, areas and long ways (10 scenes)

### factor-tree

One or two factor trees made of blocks.

**Status:** review · **Lessons:** ma13, ma14

| Setting | Usual value | Means |
|---|---|---|
| `trees` | `[{"n": 24, "first": [4, 6]}]` | One or two trees: the number and its first pair |

| State | The complete picture |
|---|---|
| `root` | Only the numbers at the top. No branches. |
| `split` | All branches, the prime blocks lit at the bottom. |
| `second` | The second tree beside the first, with the same prime blocks lit. |
| `shared` | Both trees. Blocks that both have are paired and lit, their product stands below. The others are pale. |
| `joined` | The prime blocks in one row with times signs, and the number they make. |

| Movement | From → to | About | What moves |
|---|---|---|---|
| `split` | `root` → `split` | 5.2 s | Each number that is not prime splits, until every block is prime. |
| `again` | `root` → `second` | 7.6 s | The first tree grows. Then the same number starts with another pair and ends with the same blocks. |
| `share` | `root` → `shared` | 7.6 s | Both trees grow. Then equal blocks find their partner, one to one. |
| `multiply` | `split` → `joined` | 3.6 s | The prime blocks come together and multiply. |

**He taps:** `root` (The number at the top)

**Must be right:**
- The scene splits by itself after the first pair, into primes only.
- 1 is never a block.

**The picture must not give these answers away:**
- `root` with `{"trees": [{"n": 18, "first": [2, 9]}]}` (ma13 use): What is the prime factorization of 18? Use only prime numbers. → 2 × 3 × 3
- `root` with `{"trees": [{"n": 42, "first": [6, 7]}]}` (ma13 fresh): What is the prime factorization of 42? Use only prime numbers. → 2 × 3 × 7
- `root` with `{"trees": [{"n": 18, "first": [2, 9]}, {"n": 24, "first": [4, 6]}]}` (ma14 use): GCF of 18 and 24? → 6
- `root` with `{"trees": [{"n": 15, "first": [3, 5]}, {"n": 25, "first": [5, 5]}]}` (ma14 fresh): GCF of 15 and 25? → 5

**Mistakes to make look wrong, or at least never to suggest:**
- ma13: 1 is a prime number. It has only one factor, so it is not.
- ma14: Stop at the first number that fits. 2 fits, but it is not the greatest.

**Settings to try (all that the lessons use):**
- `{"trees": [{"n": 24, "first": [4, 6]}]}`
- `{"trees": [{"n": 24, "first": [4, 6]}, {"n": 24, "first": [3, 8]}]}`
- `{"trees": [{"n": 20, "first": [2, 10]}, {"n": 75, "first": [3, 25]}]}`
- `{"trees": [{"n": 18, "first": [2, 9]}]}`
- `{"trees": [{"n": 42, "first": [6, 7]}]}`
- `{"trees": [{"n": 20, "first": [2, 10]}, {"n": 28, "first": [2, 14]}]}`
- `{"trees": [{"n": 42, "first": [6, 7]}, {"n": 28, "first": [4, 7]}]}`
- `{"trees": [{"n": 18, "first": [2, 9]}, {"n": 24, "first": [4, 6]}]}`
- `{"trees": [{"n": 15, "first": [3, 5]}, {"n": 25, "first": [5, 5]}]}`

**Pages to look at first:** Lesson 2.4 · P59–60 (Book: 24 and 18) · A25 · step 3: November revision, question 7 / Lesson 2.5 · P62–63 (Book: 42 and 28) · A26 · step 4: P67, November revision p3

### tile-rectangles

Square tiles that form rectangles.

**Status:** ready · **Lessons:** ma13

| Setting | Usual value | Means |
|---|---|---|
| `counts` | `[24, 7]` | One or two numbers of tiles |

| State | The complete picture |
|---|---|
| `heap` | The tiles in one heap for each number. |
| `arranged` | All rectangles for each number, with their sides. 24: 1 by 24, 2 by 12, 3 by 8, 4 by 6. 7: 1 by 7. |

| Movement | From → to | About | What moves |
|---|---|---|---|
| `arrange` | `heap` → `arranged` | 6.2 s | Rectangle after rectangle is laid out. For a prime number there is only one. |

**Must be right:**
- All tiles of one number have the same size.

**Mistakes to make look wrong, or at least never to suggest:**
- ma13: 1 is a prime number. It has only one factor, so it is not.

**Settings to try (all that the lessons use):**
- `{"counts": [24, 7]}`

**Pages to look at first:** Lesson 2.4 · P59–60 (Book: 24 and 18) · A25 · step 3: November revision, question 7

### number-lists

Two rows of numbers.

**Status:** review · **Lessons:** ma14, ma15

| Setting | Usual value | Means |
|---|---|---|
| `a` | `[]` | First row |
| `b` | `[]` | Second row |
| `names` | `[]` | What stands in front of each row |
| `look` | `"plain"` | plain or bus (two bus lines with a clock) |

| State | The complete picture |
|---|---|
| `empty` | Only the names of the rows. |
| `lit` | Both rows, numbers that stand in both are lit in one colour. If names are set (factors): the greatest shared one has a ring. |

| Movement | From → to | About | What moves |
|---|---|---|---|
| `list` | `empty` → `lit` | 5.6 s | The rows fill up from the left. Then the shared numbers light up. |

**Must be right:**
- Bus: the lit numbers are hours at which both buses are there.

**Mistakes to make look wrong, or at least never to suggest:**
- ma14: Stop at the first number that fits. 2 fits, but it is not the greatest.
- ma15: Always multiply the two numbers. 6 × 9 = 54 is a common multiple, but not the first one.

**Settings to try (all that the lessons use):**
- `{"a": ["1", "2", "4", "5", "10", "20"], "b": ["1", "2", "4", "7", "14", "28"], "names": ["20", "28"]}`
- `{"a": ["1", "2", "4", "8"], "b": ["1", "3", "9"], "names": ["8", "9"]}`
- `{"a": ["3", "6", "9", "12"], "b": ["6", "8", "10", "12"], "look": "bus"}`

**Pages to look at first:** Lesson 2.5 · P62–63 (Book: 42 and 28) · A26 · step 4: P67, November revision p3 / Lessons 2.6 and 2.7 · P64–69 · A27

### factors-multiples

One line for one number: its factors on the left up to it, its multiples on the right from it.

**Status:** ready · **Lessons:** ma16

| Setting | Usual value | Means |
|---|---|---|
| `n` | `12` | The number |
| `other` | `0` | A second number, for size |
| `gcf` | `0` | Their GCF |
| `lcm` | `0` | Their LCM |

| State | The complete picture |
|---|---|
| `empty` | The line with the number in the middle. |
| `shown` | Factors to the left (1, 2, 3, 4, 6, 12), multiples to the right (12, 24, 36), with an arrow that goes on. |
| `sized` | As shown, with both numbers, the GCF on their left and the LCM on their right. |

| Movement | From → to | About | What moves |
|---|---|---|---|
| `show` | `empty` → `shown` | 5.2 s | First the factors, only a few. Then the multiples, on and on. |
| `size` | `shown` → `sized` | 3.6 s | The second number comes. The GCF lights up on the small side, the LCM on the big side. |

**Mistakes to make look wrong, or at least never to suggest:**
- ma16: “Greatest” means the bigger answer. The GCF of 12 and 8 is 4, the LCM is 24.

**Settings to try (all that the lessons use):**
- `{"n": 12}`
- `{"n": 12, "other": 8, "gcf": 4, "lcm": 24}`

**Pages to look at first:** Lesson 2.8 · P70 (Book: 12 and 8, 7 and 4 days) · A31

### area-cut

A rectangle (a floor of tiles, or dots) that is cut into parts.

**Status:** done · **Lessons:** ma17, ma18, ma25, ma26b

| Setting | Usual value | Means |
|---|---|---|
| `w` | `"206"` | The width |
| `h` | `"45"` | The height |
| `cutW` | `["200", "6"]` | The parts of the width |
| `cutH` | `["40", "5"]` | The parts of the height |
| `total` | `""` | The whole area |
| `names` | `false` | true: each part shows its sum, such as 1 × 6 = 6 |
| `wrongW` | `""` | A wrong width, for overlay |
| `look` | `"floor"` | floor or dots |
| `lit` | `[]` | One part that lights up at the end, by its two sides, such as 6 and 8 |

| State | The complete picture |
|---|---|
| `whole` | The rectangle with its two lengths. No cuts, no numbers inside. |
| `cut` | The cuts and the parts of both sides. The parts are empty. |
| `joined` | Every part has its number, and the total stands beside it. |
| `rows` | The parts have slid into two rows, one for each part of the height, each with its sum. Then the total. |
| `overlay` | The wrong rectangle lies behind the right one. What is too much is lit. |
| `apart` | The parts as separate rectangles with gaps, each with its two sides on it (3 × 52). The whole width and height are not shown. |
| `merged` | The parts lie together as one rectangle with its whole width and height. The total stands beside it. |

| Movement | From → to | About | What moves |
|---|---|---|---|
| `cut` | `whole` → `cut` | 3.2 s | The cuts go through the rectangle at the places of the digits. |
| `fill` | `cut` → `joined` | 5.6 s | Part after part fills up with its number. Then they add up. |
| `run` | `whole` → `joined` | 7.2 s | Cut, fill, add. Then the part in lit, if there is one, lights up. |
| `rows` | `whole` → `rows` | 7.2 s | Cut and fill. Then the parts slide together into two rows, as in the written way. |
| `overlay` | `whole` → `overlay` | 3.6 s | The wrong rectangle comes, much longer. The part that is too much lights up. |
| `merge` | `apart` → `merged` | 5.2 s | The parts slide together along their equal sides. Then the lengths of the sides join, such as 3 and 4 to 7, and the total appears. |

**He taps:** `floor` (The floor)

**Must be right:**
- The sides are to scale as far as a phone allows: a small part may be a little bigger, but the order of sizes stays right.
- The scene multiplies the parts exactly, with whole numbers and places, not with floating point.
- `whole` must not show where to cut.
- Numbers are texts, such as "0.875" or "2,207", so nothing is lost by rounding.

**The picture must not give these answers away:**
- `whole` with `{"w": "104", "h": "23", "cutW": ["100", "4"], "cutH": ["20", "3"], "total": "2,392"}` (ma17 use): 104 × 23 = ? → 2,392
- `whole` with `{"w": "36", "h": "12", "cutW": ["30", "6"], "cutH": ["10", "2"], "total": "432"}` (ma17 fresh): 36 × 12 = ? → 432
- `whole` with `{"w": "5.6", "h": "4.2", "cutW": ["5", "0.6"], "cutH": ["4", "0.2"], "total": "23.52"}` (ma26b use): 4.2 × 5.6 = ? → 23.52
- `whole` with `{"w": "2.5", "h": "1.4", "cutW": ["2", "0.5"], "cutH": ["1", "0.4"], "total": "3.5"}` (ma26b fresh): 2.5 × 1.4 = ? → 3.5

**Mistakes to make look wrong, or at least never to suggest:**
- ma17: 206 is 200 and 60. Badir in the book did that and got 11,700. The 6 is ones, not tens.
- ma18: The second row is 45 × 3 = 135.
- ma25: 0.3 × 4 = 0.12. Ten tenths make a whole, so you pass 1.
- ma26b: Multiply only 1 × 6 and 0.3 × 0.8. Then two parts of the floor are missing.

**Settings to try (all that the lessons use):**
- `{"w": "206", "h": "45", "cutW": ["200", "6"], "cutH": ["40", "5"]}`
- `{"w": "206", "h": "45", "cutW": ["200", "6"], "cutH": ["40", "5"], "total": "9,270"}`
- `{"w": "9", "h": "8", "cutW": ["5", "4"], "cutH": ["8"], "look": "dots", "total": "72"}`
- `{"w": "234", "h": "27", "cutW": ["200", "30", "4"], "cutH": ["20", "7"], "total": "6,318"}`
- `{"w": "206", "h": "45", "cutW": ["200", "6"], "cutH": ["40", "5"], "wrongW": "260"}`
- `{"w": "52", "h": "7", "cutW": ["52"], "cutH": ["3", "4"], "total": "364"}`
- `{"w": "63", "h": "24", "cutW": ["60", "3"], "cutH": ["20", "4"], "total": "1,512"}`
- `{"w": "18", "h": "10", "cutW": ["18"], "cutH": ["7", "3"], "total": "180"}`
- `{"w": "104", "h": "23", "cutW": ["100", "4"], "cutH": ["20", "3"], "total": "2,392"}`
- `{"w": "36", "h": "12", "cutW": ["30", "6"], "cutH": ["10", "2"], "total": "432"}`
- `{"w": "45", "h": "37", "cutW": ["40", "5"], "cutH": ["30", "7"], "total": "1,665"}`
- `{"w": "46", "h": "38", "cutW": ["40", "6"], "cutH": ["30", "8"], "total": "1,748", "lit": ["6", "8"]}`
- `{"w": "0.35", "h": "5", "cutW": ["0.3", "0.05"], "cutH": ["5"], "total": "1.75"}`
- `{"w": "6.8", "h": "1.3", "cutW": ["6", "0.8"], "cutH": ["1", "0.3"]}`
- `{"w": "6.8", "h": "1.3", "cutW": ["6", "0.8"], "cutH": ["1", "0.3"], "total": "8.84"}`
- `{"w": "6.8", "h": "1.3", "cutW": ["6", "0.8"], "cutH": ["1", "0.3"], "total": "8.84", "names": true}`
- `{"w": "3.2", "h": "2.4", "cutW": ["3", "0.2"], "cutH": ["2", "0.4"], "total": "7.68", "names": true}`
- `{"w": "5.6", "h": "4.2", "cutW": ["5", "0.6"], "cutH": ["4", "0.2"], "total": "23.52"}`
- `{"w": "2.5", "h": "1.4", "cutW": ["2", "0.5"], "cutH": ["1", "0.4"], "total": "3.5"}`

**Pages to look at first:** Lesson 5.2 · P103 (Book: 0.35 × 5) · A44 / Lesson 5.4 · P107–108 (Book: 4.2 × 5.6 and 5.7 × 9.1) · A47–48 / Lessons 3.1 and 3.2 · P73–79 (Book: 206 × 45) · A32 · steps 4 and 5: November revision p3, A50 and A68 / Lessons 3.3 and 3.4 · P80–85 (Book: 45 × 37 and 357 × 36) · A33, A35 · step 4: November revision p1

### area-divide

A long rectangle: its area and one side are known, the other side is looked for.

**Status:** review · **Lessons:** ma20

| Setting | Usual value | Means |
|---|---|---|
| `n` | `"2,207"` | The area |
| `by` | `"7"` | The known side |
| `pieces` | `[]` | The areas that are cut off, in this order |
| `tops` | `[]` | What each piece adds to the unknown side |
| `left` | `"0"` | What is left over |
| `words` | `false` | true: the four name tags are on the numbers, also in checked |

| State | The complete picture |
|---|---|
| `whole` | The rectangle with its area and the known side. No pieces. |
| `named` | As whole, and the unknown side is lit with a question mark. |
| `taken` | All pieces with their areas, above them their part of the side, together the answer. The rest stands beside it. |
| `checked` | As taken, with the way back under it: side times side, plus the rest, is the area. With words: the name tags stay on their numbers. |
| `labelled` | As taken, with a name tag on each of the four numbers: dividend on the area, divisor on the known side, quotient on the answer, remainder on what is left. |

| Movement | From → to | About | What moves |
|---|---|---|---|
| `take` | `whole` → `taken` | 6.8 s | Piece after piece is cut off and gets its number on top. The rest stays. |
| `name` | `whole` → `named` | 2.8 s | The two known things light up, then the side that is looked for. |
| `check` | `taken` → `checked` | 3.8 s | The pieces go back together, the rest is added. |
| `label` | `taken` → `labelled` | 6.4 s | The four name tags land one after the other: dividend, divisor, quotient, remainder. |

**He taps:** `piece` (The first piece)

**Must be right:**
- `whole` must not show a first piece.
- Numbers are texts, such as "0.875" or "2,207", so nothing is lost by rounding.

**The picture must not give these answers away:**
- `whole` with `{"n": "1,050", "by": "7", "pieces": ["700", "350"], "tops": ["100", "50"], "left": "0"}` (ma20 use): 1,050 ÷ 7 = ? → 150
- `whole` with `{"n": "936", "by": "9", "pieces": ["900", "36"], "tops": ["100", "4"], "left": "0"}` (ma20 fresh): 936 ÷ 9 = ? → 104

**Mistakes to make look wrong, or at least never to suggest:**
- ma20: You must find the answer in one go. Any easy piece is a good start.

**Settings to try (all that the lessons use):**
- `{"n": "2,207", "by": "7"}`
- `{"n": "2,207", "by": "7", "pieces": ["2,100", "70", "35"], "tops": ["300", "10", "5"], "left": "2"}`
- `{"n": "1,625", "by": "13", "pieces": ["1,300", "260", "65"], "tops": ["100", "20", "5"], "left": "0"}`
- `{"n": "2,207", "by": "7", "pieces": ["700", "700", "700", "70", "35"], "tops": ["100", "100", "100", "10", "5"], "left": "2"}`
- `{"n": "2,207", "by": "7", "pieces": ["2,100", "70", "35"], "tops": ["300", "10", "5"], "left": "2", "words": true}`
- `{"n": "1,050", "by": "7", "pieces": ["700", "350"], "tops": ["100", "50"], "left": "0"}`
- `{"n": "936", "by": "9", "pieces": ["900", "36"], "tops": ["100", "4"], "left": "0"}`

**Pages to look at first:** Lesson 4.1 · P89 (Book: 2,207 ÷ 7, 1,625 ÷ 13, 1,050 ÷ 7 and 3,622 ÷ 31) · A36 · steps 5 and 6: November revision p3

### written-times

Long multiplication on paper, two rows and a sum.

**Status:** ready · **Lessons:** ma18

| Setting | Usual value | Means |
|---|---|---|
| `a` | `"45"` | Upper number |
| `b` | `"37"` | Lower number, two digits |
| `wrong` | `""` | A wrong second row, for fix |

| State | The complete picture |
|---|---|
| `start` | The two numbers under each other. No rows. |
| `opened` | Row one is there. The tens digit of the lower number is open and shows its value (30). Row two is there and ends in zero. |
| `done` | Both rows and their sum. |
| `fixed` | The wrong second row is crossed out. The right one, with its zero, stands under it, and the sum. |

| Movement | From → to | About | What moves |
|---|---|---|---|
| `second` | `start` → `opened` | 6.4 s | Row one appears. The tens digit opens and shows its value. Row two is worked out and gets its zero. |
| `add` | `opened` → `done` | 4.2 s | The two rows are added from the right. |
| `run` | `start` → `done` | 8.2 s | Row one, row two, sum. |
| `fix` | `start` → `fixed` | 6.4 s | The wrong row stands there. It is worked out again slowly: first times the digit, then the zero. |

**He taps:** `digit` (The tens digit)

**Must be right:**
- `start` must not show the value of the digit.
- The scene calculates exactly with whole numbers.

**The picture must not give these answers away:**
- `start` with `{"a": "52", "b": "34"}` (ma18 use): 52 × 34 = ? What are the two rows? → 208 and 1,560
- `start` with `{"a": "68", "b": "25"}` (ma18 fresh): 68 × 25 = ? What are the two rows? → 340 and 1,360

**Mistakes to make look wrong, or at least never to suggest:**
- ma18: The second row is 45 × 3 = 135.

**Settings to try (all that the lessons use):**
- `{"a": "45", "b": "37"}`
- `{"a": "357", "b": "36", "wrong": "10,521"}`
- `{"a": "52", "b": "34"}`
- `{"a": "68", "b": "25"}`

**Pages to look at first:** Lessons 3.3 and 3.4 · P80–85 (Book: 45 × 37 and 357 × 36) · A33, A35 · step 4: November revision p1

### long-division

Long division on paper.

**Status:** ready · **Lessons:** ma22, ma31

| Setting | Usual value | Means |
|---|---|---|
| `n` | `"1,376"` | The number that is divided. A decimal is allowed |
| `by` | `"43"` | The divisor |
| `places` | `0` | Decimal places of the answer. 0: stop with a remainder |
| `claim` | `""` | A wrong answer that stands beside it |

| State | The complete picture |
|---|---|
| `start` | The two numbers in the frame. No answer. A claim, if there is one, stands beside it without a mark. |
| `done` | The whole way with the answer on top. A zero stands in every place where the divisor did not fit. |
| `checked` | As done, and both checks: divisor times the claim (far too small) and divisor times the answer (right). |
| `drawn` | Under each step the rectangle that belongs to it, such as 30 × 43 and 2 × 43. |
| `rest` | As done, with each rest lit beside the divisor: always smaller. |

| Movement | From → to | About | What moves |
|---|---|---|---|
| `run` | `start` → `done` | 9 s | How many fit? Multiply, take away, bring down the next digit. If none fits, a zero goes on top. With places: the point, then a zero is added to the rest, and it goes on. |
| `check` | `done` → `checked` | 4.6 s | The claim is multiplied back, then the right answer. |
| `rectangle` | `done` → `drawn` | 4.8 s | The rectangle appears under each step. |
| `rest` | `done` → `rest` | 3.6 s | The rests light up one after the other. |

**He taps:** `n` (The number)

**Must be right:**
- It must work for 8,858 ÷ 43, 1,376 ÷ 43, 150 ÷ 40, 4.5 ÷ 30, 27 ÷ 12 and 20 ÷ 50.
- The scene calculates exactly with whole numbers and places.

**The picture must not give these answers away:**
- `start` with `{"n": "27", "by": "12", "places": 2}` (ma31 use): 27 ÷ 12 = ? → 2.25
- `start` with `{"n": "20", "by": "50", "places": 1}` (ma31 fresh): 20 liters go into 50 equal bottles. How much is in one? → 0.4 L

**Mistakes to make look wrong, or at least never to suggest:**
- ma22: Skip the place when it doesn't fit.
- ma31: Stop at 3 remainder 30. That is right for whole parts only.

**Settings to try (all that the lessons use):**
- `{"n": "8,858", "by": "43"}`
- `{"n": "8,858", "by": "43", "claim": "26"}`
- `{"n": "1,376", "by": "43"}`
- `{"n": "150", "by": "40", "places": 2}`
- `{"n": "4.5", "by": "30", "places": 2}`
- `{"n": "27", "by": "12", "places": 2}`
- `{"n": "20", "by": "50", "places": 1}`

**Pages to look at first:** Lesson 5.12 · P124 (Book: the first problem) · A59 / Lessons 4.3 and 4.4 · P93–96 (Book: Ayman, and 200 and 17 from the division game) · A39–40 · step 5: November revision p7, A50, A51 and A68

### tenth-square

One or two squares of 10 by 10 small boxes. A whole square is 1.

**Status:** ready · **Lessons:** ma03, ma26a

| Setting | Usual value | Means |
|---|---|---|
| `squares` | `[{"cols": 3, "rows": 4}]` | One or two squares: cols (0 to 10) and rows (0 to 10) are coloured strips, boxes (0 to 100) are single boxes |

| State | The complete picture |
|---|---|
| `empty` | The squares without colour. No number. |
| `shaded` | cols and boxes are coloured. Under each square stands its decimal (3 strips: 0.3, 30 boxes: 0.30). |
| `crossed` | cols in one colour, rows in another, the boxes with both colours lit and counted. |
| `part` | Only the coloured columns are left, and in them the part that the rows cover is lit. |

| Movement | From → to | About | What moves |
|---|---|---|---|
| `shade` | `empty` → `shaded` | 4.2 s | Strips fill the first square, boxes the second. The same area is coloured. |
| `cross` | `empty` → `crossed` | 5.2 s | Columns first, then rows. The boxes with both colours light up and are counted. |
| `part` | `crossed` → `part` | 3.6 s | Everything outside the columns goes away. Only a part of them is lit. |

**He taps:** `square` (The square)

**Must be right:**
- The pilot scene `hundred-squares` adds two amounts. This one crosses and compares. They stay two scenes.
- `empty` must not show the product.

**The picture must not give these answers away:**
- `empty` with `{"squares": [{"cols": 5, "rows": 7}]}` (ma26a use): 0.5 × 0.7: tenths or hundredths? → Hundredths
- `empty` with `{"squares": [{"cols": 6, "rows": 2}]}` (ma26a fresh): 0.6 × 0.2 = ? → 0.12

**Mistakes to make look wrong, or at least never to suggest:**
- ma03: 0.30 is bigger than 0.3, because 30 is bigger than 3.
- ma26a: Tenths times tenths stays tenths.

**Settings to try (all that the lessons use):**
- `{"squares": [{"cols": 3}, {"boxes": 30}]}`
- `{"squares": [{"cols": 3, "rows": 4}]}`
- `{"squares": [{"cols": 1, "rows": 1}]}`
- `{"squares": [{"cols": 5, "rows": 7}]}`
- `{"squares": [{"cols": 6, "rows": 2}]}`

**Pages to look at first:** Lesson 1.3 · P19–22 (Book: 16.3 and 12.42) · A7 · step 4: October revision p3 / Lesson 5.3 · P105 (Book: 0.5 × 0.7) · A45

### tile-arms

A plus shape of tiles: one in the middle and four arms.

**Status:** ready · **Lessons:** ma36

| Setting | Usual value | Means |
|---|---|---|
| `arms` | `4` | How many arms |
| `middle` | `1` | Tiles in the middle |
| `rule` | `""` | The rule |
| `stage` | `4` | The stage that he jumps to |
| `result` | `""` | Its number of tiles |

| State | The complete picture |
|---|---|
| `three` | Stages 1, 2 and 3 side by side with their numbers (5, 9, 13). |
| `four` | Stage 4 is there too, the new tiles are lit. |
| `ruled` | As four, and the rule stands under it, its parts in the colours of arms and middle. |
| `ahead` | The rule with the far stage in it and the result. That stage is not drawn. |

| Movement | From → to | About | What moves |
|---|---|---|---|
| `grow` | `three` → `four` | 3.8 s | One new tile goes to the end of each arm. |
| `rule` | `four` → `ruled` | 3.6 s | The arms light up, then the middle, and the rule writes itself. |
| `ahead` | `ruled` → `ahead` | 3.4 s | The number of the stage goes into the rule, and the result comes out. |

**He taps:** `tiles` (The tiles)

**Must be right:**
- `three` must not show the next number or the rule.

**Mistakes to make look wrong, or at least never to suggest:**
- ma36: Read the rule backwards, from the output to the input.

**Settings to try (all that the lessons use):**
- `{"arms": 4, "middle": 1}`
- `{"arms": 4, "middle": 1, "rule": "4 × n + 1"}`
- `{"arms": 4, "middle": 1, "rule": "4 × n + 1", "stage": 10, "result": "41"}`

**Pages to look at first:** Lesson 6.4 · P136–139 (Book: the plus shape and 28 → 4) · A66 · Stage 10 has 41 tiles

## Package pilot: The five pilot scenes (5 scenes)

### puddle

A puddle on a training pitch.

**Status:** done · **Lessons:** sc91, sc93

| Setting | Usual value | Means |
|---|---|---|
| `sun` | `false` | The sun shines |
| `wind` | `false` | Wind blows |

| State | The complete picture |
|---|---|
| `wet` | The whole puddle. |
| `smaller` | A smaller puddle. |
| `dry` | No water. |

| Movement | From → to | About | What moves |
|---|---|---|---|
| `rise` | `wet` → `smaller` | 4.8 s | Vapor leaves the surface and spreads until it cannot be seen. |
| `dry` | `wet` → `dry` | 4.3 s | With the sun and wind that are set. |
| `slow` | `wet` → `dry` | 8.4 s | A cool day, clearly slower. |

**He taps:** `sun` (The sun)

**Mistakes to make look wrong, or at least never to suggest:**
- sc91: The water is gone for ever, or it must boil first.
- sc93: New water is made every time it rains. It is the same water, changing its state.

**Settings to try (all that the lessons use):**
- `{}`
- `{"sun": true, "wind": true}`

**Pages to look at first:** Text S9-1 in handoff/explanations/science-grade-5-term-1.md. Science book pages M93 and M97, assessment book A54-55 / Text S9-3 in handoff/explanations/science-grade-5-term-1.md. M99–101 · A58–62

### beakers

One or two beakers with water.

**Status:** done · **Lessons:** sc91

| Setting | Usual value | Means |
|---|---|---|
| `count` | `2` | 1 or 2 |
| `lid` | `true` | A lid of plastic wrap lies beside them |

| State | The complete picture |
|---|---|
| `open` | No lid on. |
| `covered` | One is covered. |
| `lower` | Days later: the open one has less water. |

| Movement | From → to | About | What moves |
|---|---|---|---|
| `cover` | `open` → `covered` | 2.25 s | The lid lands on one. |
| `days` | `covered` → `lower` | 7.2 s | Days and nights pass. |
| `trapped` | `lower` → `lower` | 5.6 s | The vapor stays under the lid. |

**He taps:** `lid` (The lid)

**The picture must not give these answers away:**
- `lower` with `{"count": 1, "lid": false}` (sc91 fresh): A cup of water stands in a cool room for a week, with no sun on it. Now there is less water. Where did it go? → Into the air

**Mistakes to make look wrong, or at least never to suggest:**
- sc91: The water is gone for ever, or it must boil first.

**Settings to try (all that the lessons use):**
- `{}`
- `{"count": 1, "lid": false}`

**Pages to look at first:** Text S9-1 in handoff/explanations/science-grade-5-term-1.md. Science book pages M93 and M97, assessment book A54-55

### towels

Two wet towels in the shade.

**Status:** done · **Lessons:** sc91

| Setting | Usual value | Means |
|---|---|---|
| `left` | `"wind"` | wind or still |
| `right` | `"still"` | wind or still |

| State | The complete picture |
|---|---|
| `wet` | Both equally wet. |
| `dry` | The one in the wind is dry. |

| Movement | From → to | About | What moves |
|---|---|---|---|
| `dry` | `wet` → `dry` | 5.6 s | The wind dries one of them. |

**The picture must not give these answers away:**
- `wet` with `{}` (sc91 use): Two wet towels hang in the shade. One place is windy, the other is still. Which towel dries first? → The one in the wind

**Mistakes to make look wrong, or at least never to suggest:**
- sc91: The water is gone for ever, or it must boil first.

**Settings to try (all that the lessons use):**
- `{"left": "still", "right": "wind"}`
- `{}`

**Pages to look at first:** Text S9-1 in handoff/explanations/science-grade-5-term-1.md. Science book pages M93 and M97, assessment book A54-55

### columns

Adding two decimals in columns.

**Status:** done · **Lessons:** ma07, ma08

| Setting | Usual value | Means |
|---|---|---|
| `a` | `"1.2"` | Upper number |
| `b` | `"0.34"` | Lower number |

| State | The complete picture |
|---|---|
| `loose` | Not in line. |
| `lined` | Points in line. |
| `filled` | Empty places have a zero. |
| `added` | With the sum. |

| Movement | From → to | About | What moves |
|---|---|---|---|
| `line` | `loose` → `lined` | 1.7 s | The lower number slides. |
| `fill` | `lined` → `filled` | 1.7 s | Zeros drop in. |
| `add` | `lined` → `added` | 11 s | From the right. A column that makes ten or more shows all its pieces; ten become one bigger piece and move one column to the left, the rest settles into the digit below. |

**He taps:** `b` (The lower number)

**Must be right:**
- Where a column makes ten or more, the tray shows every piece of it, also the one that was carried in. Ten of them become one bigger piece in the next column. The rest stays in its own column and is the digit below. 2.58 + 1.67: 15 hundredths, ten move, 5 stay. 0.026 + 0.024: 10 thousandths, ten move, 0 stay.
- midterm/qa/columnstest.py checks this with twelve sums. With movement switched off, the last picture keeps the first tray open: ten in a ring, and the rest.

**The picture must not give these answers away:**
- `lined` with `{"a": "2.58", "b": "1.67"}` (ma07 use): 2.58 plus 1.67. How much is it? → 4.25
- `loose` with `{"a": "6.7", "b": "0.85"}` (ma07 fresh): One more. 6.7 plus 0.85. How much is it? → 7.55

**Mistakes to make look wrong, or at least never to suggest:**
- ma07: Line up the last digits. Wafaa in the book did that and got 117.20. Right is 151.49.
- ma08: Take the small digit from the big one, whichever is on top.

**Settings to try (all that the lessons use):**
- `{"a": "113.39", "b": "38.1"}`
- `{"a": "4.76", "b": "2.58"}`
- `{"a": "2.58", "b": "1.67"}`
- `{"a": "6.7", "b": "0.85"}`
- `{"a": "0.026", "b": "0.024"}`

**Pages to look at first:** Text MA07 in handoff/explanations/maths-grade-5-term-1.md. Maths book Lesson 1.7, pages P30-37 (Wafaa's sum: 113.39 + 38.1), assessment book A13-14. The numbers of use, fresh and later are ours / Text MA08 in handoff/explanations/maths-grade-5-term-1.md. Lessons 1.8 and 1.10 · P37–47 (Book: 0.2 − 0.05 and 4.14 − 3.09) · A15, A18

### hundred-squares

Squares of 100 boxes that add two amounts.

**Status:** done · **Lessons:** ma07

| Setting | Usual value | Means |
|---|---|---|
| `a` | `13` | Hundredths, 0 to 100 |
| `b` | `23` | Hundredths, 0 to 100 |

| State | The complete picture |
|---|---|
| `empty` | No colour. |
| `full` | Both amounts coloured, a full square goes on in the next one. |

| Movement | From → to | About | What moves |
|---|---|---|---|
| `color` | `empty` → `full` | 6.2 s | a in one colour, b in another. |

**Mistakes to make look wrong, or at least never to suggest:**
- ma07: Line up the last digits. Wafaa in the book did that and got 117.20. Right is 151.49.

**Settings to try (all that the lessons use):**
- `{"a": 13, "b": 23}`
- `{"a": 97, "b": 42}`

**Pages to look at first:** Text MA07 in handoff/explanations/maths-grade-5-term-1.md. Maths book Lesson 1.7, pages P30-37 (Wafaa's sum: 113.39 + 38.1), assessment book A13-14. The numbers of use, fresh and later are ours
