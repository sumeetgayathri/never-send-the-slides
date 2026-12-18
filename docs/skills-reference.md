# Skills reference

A map of what each skill contains and where to look when you want to change it. For the user view, read [workflow.md](workflow.md).

## zen-deck

Turns a talk script, transcript or SRT file into a Presentation Zen deck. The style comes from Garr Reynolds and Nancy Duarte: one idea per slide, big visuals, almost no text.

**Version:** see [`VERSION`](../skills/zen-deck/VERSION) and [`CHANGELOG.md`](../skills/zen-deck/CHANGELOG.md).

### Rules the skill enforces

- One idea per slide. Cut every word the speaker says aloud anyway.
- A picture, a diagram or a big number beats a sentence.
- Empty space is design.
- Contrast "what is" with "what could be".
- Build to a call to action, and end by echoing the opening.
- No bullet lists, no footers, no agenda slides, no logo on every slide.

### Files

| Path | What it holds |
|---|---|
| `SKILL.md` | The workflow Claude follows: gather inputs, find the story, plan, build, check, deliver |
| `README.md` | The user-facing install and usage notes |
| `scripts/zen.js` | The deck library: theme loading, shapes, motifs, Morph, builds, notes |
| `scripts/setup.sh` | Prepares a deck folder and checks fonts |
| `scripts/fonts.py` | Cuts or fetches static font faces for PowerPoint |
| `scripts/qa.sh` | Renders and checks `.pptx` decks |
| `scripts/keynote/` | Imports a deck into Keynote, writes notes, applies native effects and checks them |
| `themes/default.json` | The neutral default theme: warm paper, charcoal emphasis, five muted accents, Source Serif 4 and Inter |
| `references/theme.md` | The theme schema, and how to extract a theme from a PDF, website or template |
| `references/morph-and-animation.md` | Animation patterns |
| `references/keynote.md` | The Keynote guide |
| `references/example-ship-smaller.js` and `example-talk.txt` | A complete worked example that runs with any theme |
| `package.sh` | Builds `zen-deck.skill` |

### Common changes

| You want to | Edit |
|---|---|
| Change the default look | `themes/default.json` |
| Change how a slide type is drawn | `scripts/zen.js` |
| Change the questions Claude asks | `SKILL.md`, section 1 |
| Add an animation pattern | `references/morph-and-animation.md` and `scripts/zen.js` |

## branded-video-pipeline

Turns a script, a document or a talking-head recording into a finished animated video in your brand. It builds in HyperFrames, and in Remotion only when you ask.

**Version:** see [`VERSION`](../skills/branded-video-pipeline/VERSION) and [`CHANGELOG.md`](../skills/branded-video-pipeline/CHANGELOG.md).

### The pipeline

1. Read the source and find the big idea.
2. Run intake in two rounds.
3. Write the storyboard and voiceover script.
4. Build a look check of one or two scenes on your brand kit.
5. Build the film in parallel with a team of agents.
6. Coalesce, review, and wait at the render gate.
7. Deliver, and make edits cheap.

The skill sizes the job first. One unnarrated scene gets a single pass. Two to four scenes skip the agent team. Five or more get the full process. Films over about five minutes follow `references/long-films.md`. Over 15 minutes of animation, the skill offers a series instead.

### Agents

The `agents/` folder holds eight agents. `setup.sh --install agents` copies them to `~/.claude/agents/`.

| Agent | Job | Model and effort |
|---|---|---|
| `bvp-scene-builder` | Builds assigned scenes on the approved look-check kit | Sonnet, high |
| `bvp-qa-runner` | Runs lint, checks, snapshots, contact sheets and sound checks | Haiku, low |
| `bvp-reviewer` | Reviews the cut cold, from frames, timed words and facts | Opus, medium |
| `bvp-researcher` | Researches a named concept, or sources assets | Sonnet, medium |
| `bvp-vo-producer` | Voices the approved script, or transcribes your recording | Haiku, low |
| `bvp-music-scout` | Finds a free, licensed score that fits the mood and runtime | Haiku, low |
| `bvp-sound-designer` | Builds sound effects from earshot's bank | Sonnet, low |
| `bvp-video-creator` | Runs a whole build unattended | Opus, high |

### References

| File | What it decides |
|---|---|
| `intake.md` | The questions, their options and what each recommends |
| `motion-styles.md` and `style-index.md` | The 50-style menu and the chooser table. `style-index.md` is generated |
| `styles/` | Full specs for named styles, plus the `trend-pack-2026/` library of 22 specs with sample stills |
| `brand-kit.md` | How the brand kit applies to every scene |
| `build-kit.md`, `design-cards.md`, `layout-carp.md` | Build rules, design cards, and the contrast, alignment, repetition and proximity checks |
| `audio-and-voice.md`, `talking-head.md`, `sound.md` | Who voices the film, how a talking head sits in frame, how sound is built and checked |
| `fixes.md` | Which agent fixes which kind of problem |
| `auto-build.md`, `long-films.md` | Unattended builds and long films |
| `google-workspace-deliverables.md` | How the storyboard, script and review sheet reach Google Drive, with a local fallback |
| `tooling.md`, `services.md`, `services.json` | How to check for and install each tool, and the service list |
| `taste-check.mjs` | Checks margins, type sizes and banned colour pairs against `brand.json` |
| `cost-report.py` | Reports what a build cost |
| `voicestudio-tts.py` | Calls VoiceStudio for a generated voice |

### Generated files

Three files come from other files. Don't edit them by hand.

| Generated file | Source | Command |
|---|---|---|
| `guide.html` | `references/guide-template.html`, `services.json` and the style files | `python3 references/build-style-gallery.py` |
| `references/services.md` | `references/services.json` | the same command |
| `references/style-index.md` | `references/motion-styles.md` | the same command |

`scripts/validate.sh` fails if these fall out of date.

### The brand kit

The `brand/` folder is a template. It holds `BRAND.template.md`, `brand.json` and a `logo/` folder. Users copy it, fill it in and keep it private. This repo must never contain a real company's brand kit. See [CONTRIBUTING.md](../CONTRIBUTING.md).

### Common changes

| You want to | Edit |
|---|---|
| Add or change a motion style | `references/motion-styles.md` or a file in `references/styles/`, then run the gallery script |
| Add a service | `references/services.json`, then run the gallery script |
| Change the intake questions | `references/intake.md` |
| Change what an agent does | The matching file in `agents/` |
| Change the checks on a brand kit | `references/taste-check.mjs` and `brand/brand.json` |
| Change the install pieces | `PIECES` in `setup.sh` |
