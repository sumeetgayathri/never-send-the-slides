# Launch motion: a build specification

A 30-second software launch film in the After Effects tradition: product UI built as vector components, a cursor that moves like a hand, and a camera that never stops. It follows a storyboard exactly. Runs 20 to 45 seconds; tuned for 30.

**Status:** adapted from the `launch-motion` skill (a Remotion-based skill for SaaS launch films), translated for HyperFrames, and checked against its reference film: a 23.9 s, 4K, 60 fps launch film for a fictional product, Nodaro, supplied by the user. The rules are craft rules for motion, not a look. The timings are starting points to tune at the look check.

**Brand is kept out.** This spec sets story, timing, motion and technical rules only. Palette, fonts, logo files and type minimums come from `references/brand-kit.md`. Where this spec and the brand disagree, the brand wins.

## 1. The one idea

**Every frame is a pure function of time, and nothing ever fully stops.**

The film feels like After Effects work because of three habits: related things move as one group, each piece starts a few frames after the last, and every move begins before the one before it has settled. A hold is never a freeze. It is a slow drift.

## 2. Story

One path, every time: **hook, problem, fix, payoff (logo and call to action).** If a scene doesn't serve one of these four, cut it.

| Beat | Typical length in a 30 s film | Job |
|---|---|---|
| **Hook** | 3 to 5 s | One image and one line that make the viewer stay |
| **Problem** | 6 to 8 s | The pain, shown in the product's own world (the grind, the pile-up) |
| **Fix** | 8 to 10 s | The product doing the job, on screen, with a real interaction |
| **Payoff** | 4 to 6 s | The result, as a number or a clear board. Hold at least 1.5 s |
| **Logo and CTA** | 4 to 5 s | The logo builds, one tagline, one call to action |

The storyboard is the source of truth. Never reorder, add or drop scenes after approval. Scene lengths add up to the total exactly (30.0 s is 900 frames at 30 fps, or 1800 at 60 fps).

## 3. Timing

Floors the pipeline already sets still apply. These add to them:

- **Anything important** (headline, number, key UI state) stays at least 1.5 s.
- **Count-ups** last about 1 s, ease-out. A number never jumps to its final value in one frame. A counter's label appears after it stops.
- **Repeated items** (cards, rows, checkmarks) stagger in. They never appear all at once.

## 4. Motion language

Nothing moves linearly.

| Move | What happens | Duration |
|---|---|---|
| **Entrance** | A spring with a slight overshoot (damping about 14, or `cubic-bezier(0.34, 1.56, 0.64, 1)`) | About 0.5 s |
| **Exit** | Ease-in, faster than the entrance | About 60% of the entrance |
| **Click press** | Scale 1, then 0.96, then 1 | About 8 frames at 60 fps (0.13 s) |
| **Cursor travel** | Along an arc: a quadratic bezier whose control point sits off the straight line by about 15% of the distance. Ease in and out, settle with a tiny overshoot | 0.5 to 1.0 s |
| **Camera pan or zoom** | Ease-in-out, always. A full-width pan takes at least 0.8 s | 0.8 s or more |
| **Hold drift** | Scale 1 to 1.02, or a 4 px move, over the whole hold | Whole hold |

### The After Effects habits

- **Parenting.** Group related elements under one parent (a null object) and animate the group. Don't animate every piece by hand.
- **Offset.** Each element in a group starts 2 to 4 frames after the previous one.
- **Overlap.** Start the next move during the last 20% of the previous one.
- **One camera per scene.** The camera is a single container. Its micro-push never switches off, even on a hold.

## 5. Scene kit

Build these once as components and reuse them in every scene.

| Component | What it does |
|---|---|
| **Camera** | One container per scene. Takes a list of keyframes (scale, x, y) and eases between them. Always includes the micro-push |
| **Cursor** | Follows an arc between targets, presses on click, settles with overshoot |
| **Counter** | Counts up or down over about 1 s with ease-out. Tabular digits so it doesn't jitter |
| **Stack** | A group that staggers its children in by 2 to 4 frames |
| **Window** | A product or app window drawn as vector parts, ready to be zoomed |
| **Kinetic headline** | Words arrive one at a time, each with the entrance spring |
| **Logo build** | The logo assembles, then the tagline, then the call to action, each offset |

## 6. Layout and safe zones

- **Canvas:** 1920 by 1080. Position everything from the centre, not the edges, so the same scenes can re-render as 1080 by 1920 and 1080 by 1080 cutdowns.
- **Safe zones:** titles stay 5% inside every edge. The key element of each shot stays inside the centre 1080 by 1080 square.
- **Backgrounds** sit behind the UI with a light parallax.
- Breathing room and CARP rules from `layout-carp.md` still apply.

## 7. Assets

- **UI is vector only, never screenshots.** When the camera zooms into a button, it stays razor sharp. Build UI as HTML and SVG components, or use Figma exports as SVG.
- **Figma frames** are usually 1440 px wide. Scale each screen with one uniform factor and centre it on the canvas.
- **Fonts load before frame 0.** A fallback font is a bug. No default serif anywhere.
- **Product text is real.** Labels, prompts and numbers come from the facts table or the brief, never from invention.

## 8. Storyboard format

Write each scene with four lines: what is on screen, how it moves, where the camera goes, and how long it stays.

> **Scene 3 · Agents kick in (fix)**, 0:11 to 0:19
> - On screen: the product dashboard. A cursor types a prompt and clicks Run. Four agent cards come in.
> - Motion: Run button press. Cards staggered, each with a progress bar.
> - Camera: zoom into the prompt bar on the click (about 130%), then ease back to 100%.

The scene lengths must add up to the total. State the total at the top.

## 9. Building it in HyperFrames

- Each scene is one sub-composition with its own paused timeline. Seek-safe: no timers, no CSS transitions, no real-time logic.
- Shared constants (springs, easings, durations, colour roles, font roles) live in one file. Copy, numbers and cue times live in one config, so a client revision is a one-line change.
- Springs are sampled into GSAP keyframes ahead of time, so a seek to any frame gives the same pixels.
- Render a still of each scene's key frame first, then the full film.
- On a revision, change the smallest thing that solves it, keep everything else and re-render.

## 10. Sound

- Light, rhythmic score that builds with the story. It ducks under any voiceover by 12 to 18 dB.
- Sound effects are on the beats: a soft click on each press, a whoosh on camera moves, a rising tick under a count-up, a resolved tone on the payoff. Keep the bed quiet enough that the clicks read.
- If the build's sound level is "no sound effects", the click presses stay visual only.

## 11. Do and don't

**Do**
- Hold the story to four beats.
- Let the cursor lead the viewer's eye.
- Keep a micro-push on the camera at all times.
- Stagger anything that repeats.

**Don't**
- Don't use screenshots for UI.
- Don't move anything linearly.
- Don't let a held element freeze.
- Don't start a pan or zoom with a hard ease.
- Don't let text overlap at any frame.

## 12. QA checklist

- [ ] Canvas is 1920 by 1080, with everything positioned from the centre.
- [ ] Fonts are loaded before frame 0.
- [ ] No overlapping text at any frame. Check stills at each scene boundary.
- [ ] Counters animate over about 1 s and never jump in a single frame.
- [ ] Repeated elements stagger in.
- [ ] Every camera move has an easy ease and is slow enough to read.
- [ ] Nothing leaves the canvas unless it is exiting on purpose.
- [ ] The scene lengths add up to the storyboard total exactly.
- [ ] The payoff holds at least 1.5 s.

## 13. Overrides to record in `BUILD-KIT.md`

- The pipeline's floors ask for something new every 2 to 4 s. This style meets that with staggers, cursor travel and camera moves. Don't add filler.
- A held element drifts. It never sits dead still, so a "no motion" frame is a defect.
- If a cutdown to 1080 by 1920 or 1080 by 1080 is asked for, re-render the same scenes from the centre anchor. Don't rebuild them.

## 14. What the reference film does

Read from a frame every 2 s. Use it as a pattern, not a template. The look (warm dark ground, orange accent) is the reference's own and is replaced by the brand.

| Time | Beat | What is on screen |
|---|---|---|
| 0 s | Hook | A light ground and a glossy ring that opens into a pill holding a question |
| 2 s | Hook | "Meet Nodaro" in huge type, a soft glass orb between the words |
| 4 to 6 s | Problem to fix | A chat bubble greets, a text field types a request, an image drops in as a reference, a prompt bar sends it |
| 8 s | Fix | A code snippet fills the frame |
| 10 s | Fix | Floating tiles in the accent colour and a "Connect" button, with thin lines linking them |
| 12 s | Fix | Three agent cards with toggles, staggered in, each with a status tag |
| 14 s | Fix | A finished product page the agents built, with a row of tool icons below |
| 16 s | Payoff | Real footage of a person at work, with a big counter ("167 tasks done today") over it |
| 18 s | Payoff | A dashboard: a run list, small counters, one big accent card ("999") |
| 20 s | Close | A prompt bar types a last line. A light ground follows |
| 22 s | Logo | The logo on a light ground with four small dots drifting around it |

- **The ground flips twice.** It opens and closes light and runs dark in the middle, which marks the start and the end.
- **UI is the hero.** Cards, prompt bars and dashboards are drawn and move as groups. Footage appears once, for the human payoff.
- **Counters are the payoff.** Two big numbers land in the last third, each with a label that appears after it stops.
- **It runs 24 s, not 30.** The four-beat story holds at that length, with about 2 s per sub-beat. A 30 s cut spends the extra on a longer problem and a longer payoff hold.
