# The small scripts Claude used while building the lessons

Saved so that another agent need not write them again. They were written for one cloud machine: paths such as `/tmp/S` (a scratch folder) and its Python `venv` with Playwright must be changed first. None of them is part of the game.

| File | What it does |
|---|---|
| `b.sh` | Builds the small page with all lessons |
| `check.sh ss01 ar02` | Runs the whole lesson test of several lessons at once |
| `t.sh lite paths phones tablets laptops sound` | Runs the parts of the pair lesson's test |
| `look.py`, `lk2.sh ss11 build` | One picture with ten steps of a lesson, to look at the drawings |
| `voice.sh ss11` | Records every line of a lesson, copies the clips and writes their lengths |
| `pack.py SCRATCH-FOLDER` | Packs a checkpoint in six parts under 20 MB |
| `save.sh "message"` | Writes the manifest, commits and pushes |
