# Sound: effects, checks and listening with earshot

Claude can't hear. [earshot](https://github.com/Leonxlnx/earshot) measures and describes sound so the pipeline can choose, place and check it anyway: the music by listening rather than by its catalogue tags, sound effects from a bank made for code-made films, the loudness of every line and the mix, and whether each effect lands on its cue. This file says which parts run at each level of the intake's sound question, what each costs, and how to run them. earshot's own skill (`earshot`) has the full command reference; read the section you need, not the whole skill.

**Never say how something sounds without an earshot reading behind it,** and quote the number ("strong match, z +3.9; -16.2 LUFS").

## The choice at intake

The sound question (`../SKILL.md` section 2f) offers four levels, named by what the film gets. Give each option its cost in the description, in these words or close to them, so the user picks with the tradeoff in view. Agents' briefs use the short id in brackets.

| Level | What it adds | Extra cost | Recommend for |
|---|---|---|---|
| **Sound effects, checked** (`checks`) | The music scout ranks 3 to 5 candidate tracks against the mood brief, rules out any with singing or speech, and trims the winner to the runtime. The film gets sound effects from earshot's bank, where its style uses them. earshot measures every VO line, the bed and the mix against the targets below, and checks each effect against its cue in film time. A last loudness check runs on the delivered file | About 2 to 3 minutes of computer time and a few short Haiku reports. No extra renders and nothing leaves the machine | Every narrated or scored film (the default) |
| **Plus a listening review** (`listening`) | Everything above, plus a draft render for listening before the render gate, and after each mix fix. On it, earshot maps the soundtrack against the cues (timeline), draws it as one picture (sheet) and scores it against seven professional launch films (critique) | A draft render of the film per round: the main cost, and it grows with length. Then about 1 to 2 minutes of analysis and one picture in context per round. Picking this level is the user's go-ahead for those draft renders, and for nothing else | Showcase, or anything with dense sound design |
| **Real recorded sound** (`recorded`) | The `real-sound` process instead of the bank: real licensed recordings for every effect and ambience, a licence audit, a music edit cut to the picture, five critics and one fixer, then mastering | About a dozen extra agent runs (sourcing and design per category, an auditor, five read-only critics, a fixer) and an hour or more of build time. The effort of several scene builders | Launches and external Showcase films that need foley and real-world sound |
| **No sound effects** (`off`) | No effects and nothing from earshot. Claude mixes the bed by the numbers in `audio-and-voice.md` and doesn't check it | None | Silent films, or no earshot and no wish to install it |

Say in the option descriptions:

- **The critique's yardstick is launch films.** It can flag a calm explainer for "too little music" or "too few hits". Claude reads it as advice: it fixes what serves the film and says why it ignored the rest.
- **The bank isn't recordings.** The bank makes its effects in code, plus 15 fitted from CC0 recordings, so nothing needs a credit. For real-world sound (footsteps, rooms, a city), real recorded sound is the level to pick.

If earshot isn't installed, say so in the question's description. Offer the install (`bash <skill>/setup.sh --install earshot`: about 2.5 GB and 5 to 10 minutes, and it can run while you write the storyboard), and if they decline, offer only No sound effects. Real recorded sound needs earshot too.

**Defaults:** Sound effects, checked, when earshot is installed, otherwise no sound effects. Showcase recommends the listening review. An auto build uses sound effects, checked, if earshot is installed, otherwise none, and never the listening review, real recorded sound or either extra below.

### Two extras, offered but never asked

With the listening review or real recorded sound, say in one line after the second intake round that these exist, with their tradeoffs. Both are off unless the user asks for them.

| Extra | What it does | The tradeoff |
|---|---|---|
| **Gemini second opinion** (`llm_critique`) | Google's Gemini listens to the soundtrack and critiques it in words | **The audio leaves the machine:** Claude uploads it to Google. It needs a `GEMINI_API_KEY` and uses that account's quota. Its words are an opinion, not a measurement. Offer it only when the user has set the key. For an internal or confidential film, say the upload happens before asking for the yes |
| **Custom sounds** (earshot forge) | When nothing in the bank fits a cue, earshot makes a sound in code and refines it by measurement | A few minutes of agent work per sound, with uneven results. The bank covers most films |

The user can also ask for either one in their own words at any time. Never run `llm_critique` without the user's yes, and never in an auto build.

## How to run it

**Use the MCP server.** With the earshot MCP connected (`mcp__earshot__*` tools), the models load once (15 to 60 s) and every later call takes seconds. Without it, the CLI (`earshot <command>`) reloads the models on every call, so batch calls into one Python script (`~/.earshot/.venv/bin/python -I script.py`, using `from earshot import api`). Pass absolute paths.

**Keep the output out of context.** Read text summaries, never `--json` or `full=true` dumps: one full timeline as JSON is about 800 KB for a 10-minute film. The QA agent reads the reports and returns a summary of under 15 lines. Look at sheets downscaled to 1280 px wide.

Measured on a 10.6-minute film on an Apple Silicon Mac (CPU only):

| Call | Time | Text it returns |
|---|---|---|
| `measure` (mix, line or stem) | 10 to 16 s, no models | under 300 characters |
| `describe` / `realness` on a 10 s trim | 3 to 16 s | about 2,000 to 6,000 characters |
| `timeline`, normal detail | 20 s | about 10,000 characters |
| `timeline --detail high` | 32 s | about 22,000 characters (use only on a zoomed range) |
| `critique` | about 40 s | about 6,000 characters |
| `sheet`, 30 s zoom / whole film | 10 s / 37 s | one 2000×1300 PNG; downscale it |
| `npx hyperframes audio --range a,b` (HyperFrames' own) | 2 to 3 s, no models | one block per placed clip |

### Targets

| What | Target |
|---|---|
| Each VO line | Within 1 LU of the others, around -16 LUFS. The noise floor stays below -60 dBFS |
| The bed | 18 to 24 dB under the voice; ducks a further 4 to 6 dB under each line (`audio-and-voice.md`) |
| The final mix | -16 LUFS integrated (±1 LU), true peak at or below -1 dBTP |
| An effect on a cue | Its onset within one frame of the cue for hits, clicks and touches. A whoosh's peak lands on the cut |

### Cues

At the end of the look check, write `audio/cues.json` from the storyboard and the VO timecode map: every scene's in-point and every signature beat, as `{"fps": 30, "events": [{"t": 12.40, "kind": "reveal", "id": "s04-stat"}]}`. Pass the film's real fps. The sound kit, the sync check and the timeline all read it, and the sound designer can't start without it.

If the VO timings aren't back yet, write it from the storyboard's estimated timings. When coalesce retimes a scene, rewrite the cues it moved and re-place the effects: send the sound designer back with `re-place` in its brief, or run `kit.place` yourself for a few cues. Placing takes seconds; you don't rebuild the kit.

### Sound effects, checked: step by step

1. **Music** (`bvp-music-scout`): fetch 3 to 5 candidates that pass the licence rules. `rank` them against the mood brief, then `describe` the winner and reject it if any tag shows singing, speech or vocals. `find` the best section for the runtime, and report the scores in the rationale line.
2. **Sound effects** (`bvp-sound-designer`, spawned with the builders once `audio/cues.json` exists): only where the style's spec has a sound section that uses effects. A music-only style (such as the Google product film) gets none. Start from a preset (`calm` for text-led films, `crisp` for energetic product films, `minimal` for designed effects-only films, `launch` for films cut to music), map the storyboard's audio notes to the kit's roles, then render and check the kit (`earshot kit render`, `earshot kit check`). Place each take on its cue with the lock's measured onset and peak (`kit.place`), and set its gain against the bed (`kit.gain_db`), as earshot's Loop 5 describes. Write the placements to `audio/sfx-placements.json`; the orchestrator wires them into the composition as `<audio>` clips during coalesce, like the music.
3. **VO** (`bvp-vo-producer`): `measure` every line and report any outside the targets, so you regenerate or level it before the build.
4. **Before the render gate** (`bvp-qa-runner`): `measure` the bed and VO stems, and run `npx hyperframes audio --range 0,<end>` to read where every placed effect lands in film time. Compare those onsets with `audio/cues.json` and report any off by more than a frame. You need no render.
5. **After the delivery render** (`bvp-qa-runner`): `measure` the delivered file against the final-mix targets. If it misses, report it: a fix goes back through the render gate.

### The listening review, step by step

1. Render a draft for listening (`npx hyperframes render --quality draft -o renders/sound-check.mp4`; Remotion: a low-scale render). The user's choice at intake already approves this. The draft isn't the delivery render, and you don't share it.
2. `bvp-qa-runner` runs `timeline <draft> --cues audio/cues.json`, `critique <draft>` and `sheet <draft> --cues audio/cues.json`, zoomed on the worst stretches if the whole-film sheet is too dense. It returns the verdict, the fix-first list and the sync stats, plus the sheet's downscaled path.
3. Look at the sheet. Fix the critical rows that serve the film, then re-run steps 1 and 2. Use `ab` on before and after when you judge one mix change. Stop after two rounds, or when the verdict is "close" or better, and report what's left.
4. Put the final verdict and loudness in the review sheet's notes, so reviewers see the numbers.

### Real recorded sound

Follow the `real-sound` skill. Its process is multi-agent, so **the session running the build leads it** (the main session, or `bvp-video-creator` in an unattended build) and spawns its agents from the skill's `templates/prompts/`: sourcing and designers at Sonnet, medium; the five critics at Sonnet, low (they're read-only); the licence auditor and the fixer at Sonnet, medium. Its Python is earshot's venv (`~/.earshot/.venv/bin/python`).

- **The audience from intake sets the licences.** For an internal film, source only CC0 and no-attribution licences, so there's nothing to credit: its credits step writes `CREDITS.md` as the licence record only, and no credit goes on screen or in a description. For an external film, CC BY is fine, with its credit in the video description field of the deliverables doc.
- It replaces the bank and the music scout. Its music supervisor cuts the track to the picture.
- It still needs the render gate: its integrate and QA steps work on the soundtrack WAV and the draft render, and the delivery render muxes its master.

## Limits (say them when they matter)

- earshot measures, it doesn't judge taste. It says what a sound is and how it measures, not whether it's right for the story. The user decides on taste, with the evidence.
- There's no speech recognition: it can tell there's speech, not what's said. Word checks stay with `npx hyperframes transcribe`.
- earshot doesn't detect slow crossfades as cuts and doesn't count motion inside a shot as an event, which is why every check gets `audio/cues.json`.
- Licence and provenance aren't audio questions. earshot can't check them; the licence rules in `audio-and-voice.md` still apply.
