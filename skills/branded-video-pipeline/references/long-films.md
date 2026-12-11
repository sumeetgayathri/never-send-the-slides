# Long films: chapters, waves and chapter files

Read this when the film runs over about five minutes (the length table in `intake.md`). Everything else in the pipeline still applies.

## Before the build

**Usage note, for 10 to 15 minutes.** Add one line to the intake round saying the build will probably run past one five-hour usage window, that each wave ends at a clean stopping point, and that "Continue the branded-video-pipeline build from PIPELINE-STATE.md" in a new session picks it up.

**Storyboard in chapters.** Group the scenes into chapters of two to four minutes, each building to its own peak. The film's showstopper still lands on the big idea; in Showcase, each chapter's peak gets an agent of its own. Over 10 minutes, write the thesis and a one-line outline of every chapter first, then draft the chapters one at a time against that outline, all in the same `STORYBOARD.md`. Publish it as one doc, with one approval.

## Waves

Build in waves, a chapter or two per wave, with up to six scene builders in each:

1. Before the first wave, build the showstopper's scene, and one scene of any chapter whose look the sample scenes didn't test (a new mechanic, a data-heavy section), at the efforts in `../SKILL.md` section 4. Check them yourself, and add what they needed to the kit and `BUILD-KIT.md`.
2. After each wave, have `bvp-qa-runner` check that wave's scenes, review its downscaled contact sheets, and send fix cards out. Fold anything the wave got wrong into `BUILD-KIT.md` under "Known traps", and add any kit component the next chapter needs (you extend the kit, never the builders). Later waves then need fewer fixes.
3. Update `PIPELINE-STATE.md` with the wave's results. Suggest a `/compact` only if the session is long (the user's call).

Unless the user picked approvals that stop between waves, waves run back to back without asking anything. Show the user a new look only if it departs from the approved one (in an auto build, check it yourself).

## One file per chapter, over 10 minutes

Besides the full root (`index.html`), give each chapter a root file of its own (`chapters/ch01.html` and so on) that mounts only that chapter's scenes, with its slice of the VO and music. Run `hyperframes check` on each chapter file before relying on it.

Use these files to preview, snapshot (`snapshot --composition <id>`) and draft-render (`render -c chapters/ch01.html --quality draft`) one chapter at a time, so a check or a fix touches a chapter, not the film. If the Studio preview of the full root is slow, preview a chapter file instead.

**Chapter draft renders are checks, not deliveries.** They're one of the render gate's exceptions (`../SKILL.md` section 5): use them for your own checks and the listening review, and never share them. The delivery render is always one render of the full root, so the audio has no seams.
