# Fixes: route them by size, and keep them cheap

In past films, fixes cost more than the build. A fix agent made about as many calls as a build agent, and each call cost about the same. The check loop is a fixed charge per scene, so a one-line fix pays what a build pays. This file says how to stop that.

Read it before the first fix, at the render gate, or when a review comes back.

## 1. Sort every fix by size

Write the fix cards first (`../SKILL.md` section 4). Then sort each card:

| Size | Examples | Who does it | Checks |
|---|---|---|---|
| **Tiny** | A number, a word, a full stop, a colour, a timing, a position under about 40 px, a volume | The main session, with `Edit` on the scene's generator or file | `lint`, plus one snapshot of the changed moment |
| **Small or medium** | A re-layout inside one scene, a retime of one beat, a cut, a new label, a face crop, a fixed overlap | One fresh `bvp-scene-builder` on Sonnet, medium effort | `lint`, `check` and a snapshot of the changed moments only |
| **Redesign** | A new idea for a scene, a new signature move, a new structure | `bvp-scene-builder` on Opus, at the effort in the build table | The full builder checks (`../SKILL.md` section 4) |

Rules:
- Route by what the card asks, not by who raised it. A review finding and your own note get the same sorting.
- A tiny fix never spawns an agent. A fresh agent pays to read the brief and the kit before it types a character.
- A small fix that fails once goes to the next size up, with the first attempt's report.
- Group the cards by scene. One agent takes several scenes. Each scene opens once.

## 2. Keep fixers short-lived

- Spawn a fresh fixer for each pass. Don't resume a builder with `SendMessage` for a new round. A resumed agent carries its whole history into every call, and cache reads were 39 to 42% of builder cost.
- Give a fixer a short brief: the project path, the scene ids, the fix cards, the kit's path. Don't paste files. Two lines per card is enough.
- Name the agent by the pass, so the cost report can split it (section 8 below): `Fix (agent review): ...`, `Fix (your review): ...`, `Build: ...`.

## 3. Trim the check loop for fixers

A fixer runs only what the change needs:
1. The generator, if the scene has one, then `lint`.
2. `check` on the scene.
3. A snapshot of the changed moments and one frame either side. Look at it downscaled to 1280 px.
4. `taste-check` only when the fix moves or adds an element, a size or a colour.

A fixer doesn't snapshot the whole scene, rebuild a contact sheet, or reread the storyboard. The full-film check runs once, before the render (`../SKILL.md` section 5, step 3).

## 4. Settle the inputs before the build

Most expensive fixes came from facts that were wrong or missing at build time.

- **Exact word times first.** With a voiceover or a talking head, get word times from one source before any scene builder starts, and use it as the only clock. Use a model that times words well (Parakeet beat Whisper small, which was out by up to 1.4 s), then snap each time to the silences. In one film, a late retime of every scene cost $9.80.
- **Cuts and pauses first.** Edit the audio before the build: breaths, silences, cuts, an inserted clip. Every cut after the build moves every scene after it. Never hard-code a film time in a scene. Use a helper (`T("word")`) that reads the cut map.
- **Hard rules in the kit.** Before the first builder, write every constraint you already know into `BUILD-KIT.md` as a checkable line: the no-go zones (the speaker's circle), "no number the speaker doesn't say, unless labelled Illustrative", the speaker's states, and what must leave the screen at a cut. The ones you add later are the ones that cost.
- **Ask the user for the traps they know.** One line in round two of intake: "Anything you've seen go wrong in past films? Zones to keep clear, words that must be exact, things you always change." Their answer goes in the kit.

## 5. Look at the big scenes early

A wrong idea costs a whole scene. A still costs one image.

- After the look check, and before the parallel build, show one still per set piece (the map, the cube, the tenure line, the showstopper, the ending): a storyboard frame at its peak, drawn by the session in a few lines of HTML or taken from the look-check kit.
- Ask once: "Right idea? Change anything now." Fold the answers into the design cards.
- With `Approve the plan and the look`, this happens at the look gate. With any other approval, the session checks the stills against the storyboard and carries on.
- After the builders report, look at each set piece's three key frames before the draft goes to review.

## 6. Review once, then show the human

Agents catch polish. People catch what matters: a thumbnail, a half-shattered card, a cube that never leaves, an empty audience, cropped faces. So put the human look early and run agent review once.

1. Check (`../SKILL.md` section 5, step 3), then fix the failed checks.
2. One cold `bvp-reviewer` on the draft. Fix its list in one pass, sorted as in section 1 above. **No second agent round**, whatever the verdict. A defect the first fix pass misses goes to the user's list, with the verdict, not to a new reviewer.
3. Show the user the draft and the review sheet together. This is the render gate.
4. One consolidated fix pass for the user's notes, sorted as in section 1 above.

## 7. Take notes in one batch

Ask the user to watch the draft end to end and send one list. Each extra round reopens scenes already built. Tell them in one line at the gate:
- Mark each note as a tweak (a word, a number, a position, a timing) or a change of mind (a new idea, a new structure). Tweaks go to the cheap route. Changes of mind get a still first.
- "Try X and I'll decide" is fine. Claude shows a still and doesn't build the scene.
- Audio changes after the visuals cost the most. Lock the cuts and the voice first.

## 8. Read the cost report

`python3 <skill>/references/cost-report.py` in the project folder prints the cost by pass: builds, fixes from agent review and QA, fixes from the user's review, and the main session. If fixes cost more than the build, look at which sizes the cards were and which scenes got a second redesign. Report it in one line at delivery.
