# Checkpoints

Never reuse a number. A ZIP cannot contain its own SHA-256, so each one is written here after the ZIP is made.

| No. | Date | What is new | What is next | SHA-256 |
|---|---|---|---|---|
| 17 | 22 Dec 2026 | Codex baseline: full game, two pilots, 15 games | Review | in the original handoff |
| 18 | 22 Dec 2026 | Checked review, decisions log, pictures of the first test scene. The game is unchanged | Storyboards, then the four reviewers | `b0ac8a9b036f5028f975778ac049a63e5bc9f7a39aaa82def9ae10698048202d` |
| 19 | 22 Dec 2026 | My explanation method and two short storyboards, an improved test scene that opens in any browser, and the owner's answer guide. The game is unchanged | Four reviewers challenge the storyboards, a fifth writes the final ones | `605dc0d6bc62e7017cc2e02db113ae076bbd3ecd0aee836db926c05b05deff5a` |
| 20 | 23 Dec 2026 | Both final storyboards with the owner's changes, all spoken lines and Arabic phrases with their sources, the four reviews and what they changed. The game is unchanged | The two lessons, then the child's trial, then the plan for the 15 games (order changed by the owner on 23 December) | `c52367112b4327e6caaa5579ff977fd6ab554342d120f6f015d33ce1b542509f` |
| 21 | 23 Dec 2026 | The Arabic pair lesson, built from its final storyboard, with its door into Kit Room and links on Arabic pages 13 and 17. Five ZIP parts hold the full source. The two playable pages are sent beside them | The owner listens to the Arabic and tries the lesson. Then the weather lesson, with its own go | Below the table |
| 22 | 23 Dec 2026 | The weather and climate lesson with its door into Match Weather, a small lesson about day and night, one folder per lesson, and the six wording corrections. Five ZIP parts | The five Arabic rules | Below the table |
| 23 | 23 Dec 2026 | All 37 lessons of both revision sheets, with their recordings. Learn Mode sorted into groups. The findings of ChatGPT (25 lessons) and Gemini (12 texts) are answered. Six ZIP parts | An adult listens to the new Arabic, a try on the real devices, and the owner's decision about the games | Below the table |
| 24 | 23 Dec 2026 | All 15 games repaired, each with a picture that shows why. Lessons open their games. Clubhouse, block garden, shop and 88 missions. One backup for everything. The games' explanations checked against the books. Six ZIP parts | One listening page (339 recordings and the sounds of the games), a try on the real devices, the child's trial | Below the table |
| 25 | 24 Dec 2026 | The merged list of five reviews is worked through: 30 lessons ask better questions, all 15 games fit the phone, backups are safe. The website opens with 11 MB instead of 111 MB, saves itself and works without internet. GitHub tests everything before it publishes. Six ZIP parts | The owner says yes or no to four Arabic wording changes, the listening page, a try on the real devices, the child's trial | Below the table |
| 26 | 24 Dec 2026 | The four Arabic wording changes, with the owner's yes. The website goes on saving by itself after a lost download. Six ZIP parts | The listening page, a try on the real devices, the child's trial | Below the table |

After ZIP 20, on 23 December 2026, the same files went to the private GitHub repo, on the branch `checkpoint-20` (merged into `main` and deleted on 23 December), together with `handoff/tools/` and the corrected instruction files. No new ZIP was made.

## Checkpoint 21

Extract all five parts into the same folder. Then `python3 build.py` makes the full game again.

Tested: extracted into an empty folder, all 1,816 files matched MANIFEST.csv, and the build gave the same full game.

| File | SHA-256 |
|---|---|
| `Nile-City-Checkpoint-21-part-1-of-5.zip` | `4bf01af55e47ac40be23450119e60ecb4e11be62ead23d49cc4fc3fad40f6236` |
| `Nile-City-Checkpoint-21-part-2-of-5.zip` | `c398d622cfa419c1421035f9e2bf7a7a18ccffea4818a350a91e1692a524ee5b` |
| `Nile-City-Checkpoint-21-part-3-of-5.zip` | `6d4eaea9c57254653ce9cf2b6bc176c6b0295e9e387d572a8bdc85a1ea3b1345` |
| `Nile-City-Checkpoint-21-part-4-of-5.zip` | `2dd6471ac8e2186245fb826453e88ae2350044f42b1aa0fc316499e1ef993e6e` |
| `Nile-City-Checkpoint-21-part-5-of-5.zip` | `fe2fdcb49adb237edf227e5c0b5c9b555afabf43e9a5b3e03ca23a88e2044819` |
| `Nile-City-Full-Game.html` (the built `midterm/build/index.html`) | `57b384cdb326d11ccd1393adee0e3f5ac1605c92ce6e5a9418ab4cfea59fd284` |
| `Nile-City-Two-Lessons.html` | `4db1dc0d2072f4ac9226f7f8219a9e1674102471b9a07c8c1cb1f268642a6174` |

## Checkpoint 22

Extract all five parts into the same folder. Tested: extracted into an empty folder, every file matched MANIFEST.csv, and the build gave the same full game.

| File | SHA-256 |
|---|---|
| `Nile-City-Checkpoint-22-part-1-of-5.zip` | `4df7a7d87aae92aa17eab6fa7c276b0151ac8ff6212ec938ed496c946c9b1516` |
| `Nile-City-Checkpoint-22-part-2-of-5.zip` | `a7fbb4490daee83704cfb2810daf349bcf037085e08ce63906ae94d694261ab5` |
| `Nile-City-Checkpoint-22-part-3-of-5.zip` | `9e1d1c7ad6ce367eb0208d51e4271f49da92c3e1a9780a77122cd65cd88223dc` |
| `Nile-City-Checkpoint-22-part-4-of-5.zip` | `06b3d46eb29209025d60f3da0a848fb6fb9cd8437346097cd09ee566f04b325d` |
| `Nile-City-Checkpoint-22-part-5-of-5.zip` | `8ed8fcb6523bcc235f30bbf6a5b5049893cff0772413983346145ac3017a42ba` |
| `Nile-City-Full-Game.html` | `e0d2cf512dbc2e80791042f383316ba33ad0a0d65b996965b1a1a02868112d86` |
| `Nile-City-Lessons.html` | `8f41222b70d3f1293ba57ec779073a8a50cdb7c069aa938a0d7691d2b288f15d` |

## Checkpoint 23

Extract all six parts into the same folder. Tested: extracted into an empty folder, all 2,911 files matched MANIFEST.csv, and the build gave the same two pages.

| File | SHA-256 |
|---|---|
| `Nile-City-Checkpoint-23-part-1-of-6.zip` | `bc17fd3c4d0c4c7e065205e309ea66b8ae12c93f0c649b5764fdbff1b07e0c66` |
| `Nile-City-Checkpoint-23-part-2-of-6.zip` | `cf0b60d01bfaace99283c9a7b3381bd159492ee14a569f53209650629a64d2a8` |
| `Nile-City-Checkpoint-23-part-3-of-6.zip` | `a82ed016e092ad82461d5d11d3eeabb981744b681ebbf5daeb9edd2e56773dd9` |
| `Nile-City-Checkpoint-23-part-4-of-6.zip` | `11dd1e119c25c2700b3fb7c642ae84fffa09d7889fd29cace6ad31f6867d3962` |
| `Nile-City-Checkpoint-23-part-5-of-6.zip` | `406cc6275a405117ae5fba014356ccf5b20e5db5033c0e3bb6898e052e89d894` |
| `Nile-City-Checkpoint-23-part-6-of-6.zip` | `056f2bb25fda6972951dd16cacbf047686d3e6f2c6d16c331853f162084e528a` |
| `Nile-City-Full-Game.html` | `b98d2a698ca778f21fc6f01b32923b3710554d124f39b8a0dbc14e8606b91cc6` |
| `Nile-City-Lessons.html` | `b2a3e6c2b50f831978c534c0c532d456ad286072308746633df079f28abcb953` |

## Checkpoint 24

Extract all six parts into the same folder. Tested: extracted into an empty folder, all 3,005 files matched MANIFEST.csv, and the build gave the same two pages.

| File | SHA-256 |
|---|---|
| `Nile-City-Checkpoint-24-part-1-of-6.zip` | `b12a6e982299bc4043d9a37ab9a2cdb5acf991b1f3c7e2dd5a1a53a2090b6b53` |
| `Nile-City-Checkpoint-24-part-2-of-6.zip` | `868d0254d86ac22150806e02adfdd3f35d331f6ba853ecf53f30e8b71312ccbf` |
| `Nile-City-Checkpoint-24-part-3-of-6.zip` | `78067a9993a69f32265928eb0d2a835faf33676f77b29d15c92bbc6f1d212668` |
| `Nile-City-Checkpoint-24-part-4-of-6.zip` | `1ececd0f6456ad21f8eb34e220d5e7bab21f06dd3318df359d356e34e9863538` |
| `Nile-City-Checkpoint-24-part-5-of-6.zip` | `a6fac80c6f0333bd86b296fb5e784b4e7382cdb5314587f7bf84d4d8d3201cc4` |
| `Nile-City-Checkpoint-24-part-6-of-6.zip` | `3e649dabd8881b4346d55873aab2a9d8d453e86cdeaa59385d2df2e1078806bd` |
| `Nile-City-Full-Game.html` | `79c423f24c59d4021798e9c1da55d8ebbf66ecc32650e2400ebb4f8673eed043` |
| `Nile-City-Lessons.html` | `f9ea5622c3f28594cf4bcdc2b5de8059c0d8705aa35d6105d1a80cebb9c07f6e` |

## Checkpoint 25

Extract all six parts into the same folder. Tested: extracted into an empty folder, all files matched MANIFEST.csv, and the build gave the same two pages.

| File | SHA-256 |
|---|---|
| `Nile-City-Checkpoint-25-part-1-of-6.zip` | `ac1aa29532916f9ddf7ae84bd3ebbb6dae8312e18f8cbd8f123013537a40d064` |
| `Nile-City-Checkpoint-25-part-2-of-6.zip` | `af4715e6d5bc89f84996163773287dbee5cec7d527b1fba03d694b9fbf4e27dc` |
| `Nile-City-Checkpoint-25-part-3-of-6.zip` | `65c354fd4879d7b475b553efc5bca25acd7d39ba349a00b19ef2d80d315dc818` |
| `Nile-City-Checkpoint-25-part-4-of-6.zip` | `5cc189b5f8c89ff6364d6104753d64db3e2c857a5a67aa4f29d197485b935553` |
| `Nile-City-Checkpoint-25-part-5-of-6.zip` | `1336c9e4c432b494988d25ae19f91a615eda5d5f7573e412c8b4f6c94e9273c6` |
| `Nile-City-Checkpoint-25-part-6-of-6.zip` | `f845b77ad220631825d26846664a470b18a60aa19445000db5a348dd062d3149` |
| `Nile-City-Full-Game.html` | `141f5b75f33a4880515903a3c5694448a58c08e2e151dcb385c294f4f0ebe7b3` |
| `Nile-City-Lessons.html` | `001e700f032d44377130c679cade724fa2e5be3df2f1a0db01231bc1a6521b3e` |

## Checkpoint 26

Extract all six parts into the same folder. Tested: extracted into an empty folder, all files matched MANIFEST.csv, and the build gave the same two pages.

| File | SHA-256 |
|---|---|
| `Nile-City-Checkpoint-26-part-1-of-6.zip` | `4ea26317c611275323b30bd611eb78d9edb66f0d8944f37c1522e57b5f2f7ada` |
| `Nile-City-Checkpoint-26-part-2-of-6.zip` | `a903df5b1d4e9e0dd20974e401884e349e1a8097fea3515ce409b9ae14ffdb63` |
| `Nile-City-Checkpoint-26-part-3-of-6.zip` | `6db590f3ff238b8ed4ba0ee0e29ebc45cf672c7858d93e8476e55cb545a09501` |
| `Nile-City-Checkpoint-26-part-4-of-6.zip` | `d0f0f75a8e01fc64020ea2fea86cd32b9221299e0bb8bee3db6def8c8e9c7cb7` |
| `Nile-City-Checkpoint-26-part-5-of-6.zip` | `56f370b2a7f3a57055e86e0865605580e1f890b0413c883bb627c8079c26ce33` |
| `Nile-City-Checkpoint-26-part-6-of-6.zip` | `b8e10c331577fa92e2511a1f63d045ff5598f91f844a4a40ef9a5de6438d41b7` |
| `Nile-City-Full-Game.html` | `e2b28cb2d00c9db36607504f7b1b7785665337323328a2904d4f251c63d0e167` |
| `Nile-City-Lessons.html` | `118966dec5b8424892ef2551fb103ceb440e573f9bc10061fb403bcd5cd2aabc` |
