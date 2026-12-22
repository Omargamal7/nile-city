# Test scenes

> **Out of date since 23 December 2026. Do not show `test-scene-2.html` to the child.** For 1.8 seconds it shows a wrong Arabic sentence, and its weather half still says climate is many years. `../final-storyboards.md` replaces it. The code worth keeping, with the repaired letters and sound, is in `../../tools/samples/thanks-scene.html`. `repair/` is an unfinished, untested repair. Do not continue it.

These are tests, not part of the game. Nothing in the game uses them.

- `test-scene-2.html`: open it in any browser, also offline. **1 Thanks** is the middle screen of the Arabic explanation. **2 Step back** is the middle screen of the weather explanation. All sound, fonts and pictures are inside the file (642 KB).
- `scene-2-pictures.png`: still pictures from it.
- `scene-1-pictures.png`: the first test, where the people swapped places. Replaced.

Checked in Chromium on this computer, at normal speed and with the processor slowed six times:
- The ending changes within 15 ms of the moment I marked in the recording. I marked it from the loudness of the sound, not by ear, so a person should still listen.
- About 60 pictures a second.
- With motion switched off nothing moves. An arrow shows who thanks whom, and it is right while the sentence is heard.
- It fits on one screen at 390×664, 360×600, 320×568, 820×1180 and 1180×748. On a phone held sideways (844×390) scene 2 needs a short scroll.
- No page errors and no network use.

Not checked: a real phone, Safari on iPhone or iPad, and a person's ear on the Arabic.
