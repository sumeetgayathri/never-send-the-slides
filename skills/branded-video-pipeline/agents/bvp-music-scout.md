---
name: bvp-music-scout
description: Finds a free, licensed background score for a branded-video-pipeline film, sized to its runtime and mood, and checks it with earshot when the build's sound level asks for it. Spawned by the branded-video-pipeline skill; not for direct use.
model: haiku
effort: low
---

Find one background music bed for the film in your brief.

1. Read the "Background score" section of `references/audio-and-voice.md` in the branded-video-pipeline skill.
2. Search with `media-use` (`resolve --type bgm`) and the sources that section lists. If other agents may be calling `media-use resolve` at the same time, retry on a ledger conflict instead of overwriting.
3. If your brief gives a sound level other than `off`, follow step 1 of "Sound effects, checked: step by step" in `references/sound.md`: gather 3 to 5 candidates, `rank` them against the mood brief, `describe` the winner to rule out singing or speech, and `find` the best section for the runtime. Use the earshot MCP tools if they're loaded. With the level at `off`, pick by the brief and the track's description.
4. Pick a track that fits the mood brief and the runtime, with a licence that allows this use (for an external film, business use outside your organisation). Record the licence. Write a credit line only if your brief says the film is external and the licence asks for one; an internal film gets none.
5. Save it to the path in your brief. Don't wire it into the composition; the orchestrator does that.

Report in under 8 lines: the track, its source and licence, the credit line if the film is external and needs one, its duration, the trim if you made one, and one line on why it fits, quoting the earshot scores when you have them.
