# Voiceover and background score

## Voiceover: who voices it, and with what

Decide in this order. Stop at the first that applies.

### 1. The user supplied a voiceover or talking head

Their recording is the clock. Never bake a generated voice on top of it.

1. Transcribe it with word timestamps (`npx hyperframes transcribe <file>`, see `hyperframes-cli`; in Remotion, `remotion-captions`).
2. Map each storyboard scene to the transcript span that covers it. Scene in-points and out-points come from the words, not from the storyboard's estimates.
3. Land key visual beats (a number appearing, a word highlighting, a match-cut) on the exact word that names them.
4. Talking head: lay it out per `talking-head.md` (full screen open and close, bottom-right circle in between).
5. If the recording and the storyboard disagree (a line was cut or ad-libbed), follow the recording and update the storyboard doc.

### 2. The user will record their own VO later

Produce the VO script / cue sheet Google Doc (`google-workspace-deliverables.md`), build the visuals against estimated timing, and retime once the recording arrives (path 1).

### 3. Generate an AI voiceover

**Pick and lock the voice** in the main session, when the storyboard is published (`../SKILL.md` section 3), so the user hears it before anything is voiced:

1. Find the first engine that's available (the order below), and choose a voice that fits the storyboard's tone, with two alternates.
2. Lock it: with VoiceStudio, steps 1 to 3 below; with HeyGen or Kokoro, the voice's name or id.
3. Render the first VO line as a sample (`audio/vo/sample.wav`; VoiceStudio: `vs lines` with a one-line `lines.json`), and open it for the user with the docs. Say what you picked and why, and name the alternates.
4. Put the engine, voice and its id in the storyboard's voice line and `PIPELINE-STATE.md`. If the user asks for an alternate, render its sample the same way.

`bvp-vo-producer` then voices every line in that locked voice (steps 4 to 6 below for VoiceStudio). In an auto build, you pick and lock it without waiting.

Use the first engine that's available, in this order. Check, don't assume, and never block on an install: if one isn't available, say so in one line and move to the next.

1. **VoiceStudio** (local, free, voice design and cloning)
2. **HeyGen** (signed in with usage left)
3. **Kokoro**, then **Piper**, then macOS `say` (free, local)

#### VoiceStudio first

VoiceStudio is a free desktop app that runs speech models on the user's own machine. Drive it with `voicestudio-tts.py` in this folder, called by its full path (the build runs in the project folder, so below, `vs` means `python3 <this skill's folder>/references/voicestudio-tts.py`). The script writes WAVs straight to disk, so the audio never enters the context, and it works whether or not the VoiceStudio MCP tools are loaded in the session. Don't call the MCP `generate_speech` tool directly: by default it returns each clip inline as base64, which floods the context.

1. **Check:** `vs check --launch`. Exit 0 means it's ready. If it's installed but not running, `--launch` opens it and waits for its engine. Exit 2 (not installed) or 3 (won't start): fall through to HeyGen, and offer the install afterwards (`tooling.md`).
2. **Pick a voice** (main session). `vs voices` lists saved voices and preset personalities (narrator, corporate, storyteller and others). Choose a direction that fits the storyboard's tone, and two alternates.
3. **Lock it** (main session). A voice described by an instruction can drift from one call to the next, so lock it once: `vs design --instruct "<attributes>" --name "<project> narrator" --ref-dir audio/vo`. The attributes are VoiceStudio's own terms, such as `middle-aged, moderate pitch, british accent`; the personalities show more examples. Design renders a reference clip and clones it into a profile, then prints a `profile_id`. Use that profile for every line. To reuse a saved voice, pass its `id` as the profile and skip this step.
4. **Generate** (`bvp-vo-producer`, with the `profile_id` in its brief): write the lines to `audio/vo/lines.json` as `[{"id": "s01-l1", "text": "..."}]`, using one entry per storyboard line with the same ids. Then run `vs lines --in audio/vo/lines.json --out audio/vo --profile <id>`. It writes `<id>.wav` per line and a `manifest.json` with each line's real duration. Defaults are speed 1.0 and 32 diffusion steps (quality); pass `--steps 8` for a fast draft.
5. **Verify the words.** Transcribe every line with word timestamps (`npx hyperframes transcribe <file>`). Compare each transcript with its script line, and regenerate any line whose words differ; the same command reruns cleanly. Keep the word timings for captions and beat sync.
6. **Record it.** Put the engine, voice name, `profile_id` and attributes in the storyboard doc's voice decision, so later fixes regenerate in the same voice.

**Licence:** VoiceStudio's default engine (OmniVoice) has CC BY-NC weights, which are licensed for non-commercial use only. The pipeline offers it as the first choice for a generated voice. For an external film (the audience from intake), say so in the storyboard's voice line, when the user hears the sample, and in the approval reminder at hand-off (`../SKILL.md` section 6), so someone can clear the voice before the film goes outside your organisation. An internal film needs no clearance.

#### Then HeyGen

Check, don't assume:

- Is a HeyGen MCP connected and authenticated in this session (tools from a HeyGen server are listed and not stuck at an `authenticate` step), or is the `heygen` CLI signed in (`npx hyperframes media-use resolve --doctor`), or is `HEYGEN_API_BASE` set?
- Does the account have usage left? Use the HeyGen MCP's own quota/usage tool if it has one, or `npx hyperframes usage --json` / the doctor output. Report an `unknown` result as unknown; don't guess.

If both are true, generate the VO through HeyGen (the MCP's TTS tool, or `media-use`'s audio engine / `audio/scripts/heygen-tts.mjs`), in the voice locked at the storyboard.

If the user isn't logged in, tell them in one line that signing in (`heygen auth login --oauth`, or authenticating the HeyGen MCP) unlocks a free TTS allowance, then **don't wait on it**: fall back to a free voice.

#### Free fallbacks, in order of quality

1. **Kokoro** (open-weight, runs locally, the `media-use` optional local engine). Natural enough for narration. Default to this.
2. **Piper** (open-source, local, very fast, slightly flatter).
3. **macOS `say`** with a premium/enhanced system voice, for scratch timing only. Label it as a scratch track; don't ship it as final.

#### Whatever the engine

**Pronunciation:** a line written with `{shown|spoken}` (`../SKILL.md` section 3) shows the first part in the VO doc and captions, and sends the second to the voice engine. Expand them when you write `lines.json` (`"text"` gets the spoken form), and compare the transcript against the spoken form, not the written one.

Generate per line (one file per storyboard line, `id`-keyed) so each line's real duration can retime its scene. Keep speed natural (around 150 to 165 words per minute for explainers). Use word timestamps for captions and beat sync. Pacing guidance lives in `hyperframes-creative` → `references/narration.md`.

## Background score

Asked in intake. If declined, skip the music workstream. Otherwise the score must be **free to use** (royalty-free with a licence that covers internal and external business use, or AI-generated on a free tier whose terms allow commercial use) and it must **sit under the narrative**:

**Sources, in order:**

1. The host's own music tool, if one is provided (per `media-use`).
2. `media-use resolve --type bgm` catalog retrieval (HeyGen free-usage path), with a mood query from the storyboard's tone.
3. Free AI generation via `media-use` (`bgm.mode: generate`) when the catalog misses. Run `audio/scripts/wait-bgm.mjs` before render if it returns `bgm_pending`.
4. Royalty-free libraries with clear licences (YouTube Audio Library "no attribution required" tracks, Pixabay Music, Free Music Archive CC0/CC-BY). Record the track name, source URL and licence in `.media/manifest.jsonl` and in the review sheet. For an external film that needs attribution, put the credit in the video description field of the deliverables doc. An internal film gets no credit line anywhere, so prefer tracks that need none.

Never use commercial tracks, "found" music or anything with an unclear licence.

**Choosing the track:** instrumental only (no vocals, ever, under narration). Sparse arrangement with little going on in the 1 to 4 kHz speech band: pads, soft piano, light pulses, muted plucks. Steady tempo that matches the edit's energy. Avoid big drops, builds that peak mid-sentence, or melodic hooks that pull attention. With sound on, earshot ranks the candidates and confirms there are no vocals (`sound.md`, "Sound effects, checked: step by step").

**Mixing it so it doesn't overpower:** (`hyperframes-audio`, or Remotion `<Audio volume>` callbacks)

- Bed sits roughly 18 to 24 dB below the voice; start at around -26 LUFS for the bed against a -16 LUFS voice. With sound on, earshot measures both and the mix against the targets in `sound.md`; with no sound effects (`off`), these numbers are the whole check.
- Duck a further 4 to 6 dB under every VO line (sidechain/voiceover carve), with ~150 ms attack and ~400 ms release so it breathes, not pumps.
- Let it rise into gaps with no narration (title, transitions, end card), then settle back.
- 1 to 2 s fade in, 2 to 3 s fade out; land the final out on the end card.
- Claude can't listen, so "listening" means earshot. At every level but `off`, earshot measures the mix before the render gate. The listening review also maps the whole draft against the cues and flags masking: if the voice is buried anywhere, the bed is too loud.

Give the user a one-line rationale for the track ("sparse piano at 92 bpm, warm but unresolved until the last scene, matches the 'quiet, a little tense, resolves warm' brief").
