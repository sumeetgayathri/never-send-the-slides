# Manifesto film: a build specification

Adapted from take-one's style file `references/styles/manifesto.md` (take-one by Tal Siach, MIT licence). take-one wrote it from **"Open Alignment"**, an open-source AI-safety manifesto film (September 2026, 84 s, 24 fps), which appears to be the Hugging Face Open Alignment Initiative's launch film on X.

I haven't studied that film frame by frame, so the timings and colours below are take-one's and approximate. If you get the reference file, measure it with reanimate (`../tooling.md`) before relying on exact numbers.

## 1. The one idea

**A serious point of view, argued with facts.** It opens on a hard, dated fact. Then a short true story shows the problem. There's a turn, then the vision is set out as a numbered list, one pillar per frame. It ends on the name.

It reads like documentary and is dense with facts, yet it stays readable on a phone, because every frame carries one line.

Use it for thought leadership, an initiative or practice launch, a position paper turned into film, and B2B or AI concepts that need trust more than spectacle. Runs 60 to 120 s. The structure is the style: it also works as a storyboard skeleton inside another style (`../motion-styles.md`, "One style per video").

## 2. Structure and pace

| Part | What happens | Length |
|---|---|---|
| **1. Cold open on a hard fact** | One or two lines of huge type: a number, a date, a specific event. No logo, no title | 4 to 8 s |
| **2. Context, fast** | How we got here, in two or three lines. A visual metaphor is introduced here and returns at the end | 6 to 12 s |
| **3. The gap** | Who is doing what, and what's missing | 6 to 12 s |
| **4. Proof it matters** | One concrete, true story: a terminal, a document, a before and after. It must be sourced | 10 to 20 s |
| **5. The turn** | One line ("It's time to build"), then the name lands full frame on the accent | 3 to 5 s |
| **6. The vision, numbered** | 01 to 06 (three to six pillars). One pillar per frame, each with its own image | 4 to 5 s each |
| **7. Callback** | The opening metaphor returns, resolved, now in the accent | 3 to 6 s |
| **8. End card** | The name, one line and the logo | 4 to 6 s |

- **About one shot every 3.5 s:** 24 shots in 84 s. That's slower than a hype reel, because every frame is a sentence to read.
- **Two lines at most per frame.** The first states the fact, and the second lands on the beat in the accent.
- **Hard cuts** between scenes, alternating dark and paper for rhythm. One full-accent frame for the name, and optionally a few pillars.

## 3. Look

### 3a. Ground

| Ground | Use |
|---|---|
| Black | Facts, alerts, the problem, terminals |
| Off-white paper | Context, the story, the vision pillars |
| Full accent (signal yellow, about `#FFD21F`) | The name reveal, and at most two pillars |

A thin hairline frame inset from the edges, corner brackets, and small labels in the corners (topic, a date, "observed 02/04"). A red vertical rule marks an alert.

### 3b. Type

| Role | Spec |
|---|---|
| Statements | A heavy grotesk in capitals, very large (12 to 18% of frame height), two lines at most, with the second line in the accent |
| Narration lines | An italic serif, mid size, on its own frame ("For a while, alignment looked solved.") |
| Labels, dates, meta | A small monospace in the corners |
| Terminal windows | Monospace, with real-looking commands and coloured results |

### 3c. Imagery: photos turned into drawings

Never a raw photo. Every image is treated graphically: a silhouette, a line-art edge tracing, a posterised or halftone figure, or a figure filled with fine particles. Make them in code from source images (edge detection, threshold, ordered-dither halftone, contour tracing), or draw them directly as paths. Proof uses terminal windows and UI cards.

## 4. Motion language

| Move | What happens | Duration |
|---|---|---|
| **Line build** | The first line sets in word by word (mask reveal from below); the second line lands whole, in the accent, on the beat | 0.25 to 0.35 s per word; the second line 0.3 s |
| **Hard cut on the beat** | Black to paper and back. No crossfades | 1 frame |
| **Name slam** | The name lands full frame on the accent ground: scale 1.08 to 1, with a 2-frame motion blur | 0.3 s, then hold 1.5 to 2.5 s |
| **Edge-trace draw-on** | A traced line drawing draws itself along its paths, then the halftone fill fades in under it | 0.8 to 1.5 s |
| **Particle fill** | A silhouette fills with fine particles that settle into the figure | 1.0 to 1.5 s |
| **Terminal type-on** | The command types, then the results stream, with one coloured result held | to the length of the text |
| **Number roll** | Hard-fact numbers roll up to their value, then hold. The label appears only after the number stops | 0.6 to 1.0 s |
| **Pillar step** | The numeral (01) cuts in first, then the pillar line, then its image | 0.2 s apart |
| **Callback resolve** | The opening metaphor's drawing returns, redrawn in the accent | 1.0 s |

**House curve:** `expo.out` for every type entrance and `power2.inOut` for the few camera pushes. No bounce or elastic anywhere. Slow pushes (scale 1.0 to 1.04 over the shot) keep long reads alive.

## 5. Sound

- A low, tense score that opens up at the turn. Cuts and second lines land on the beat (`hyperframes beats`).
- The voice is optional and sparse: it reads the narration lines, never the statements, which carry the film when muted. Leave silence under the cold open's first line.
- Sound effects stay minimal: a soft hit on the name slam, a terminal tick under the typing.

## 6. How to build it in HyperFrames

| Need | Approach |
|---|---|
| Alternating grounds | Each shot is its own clip on one track, butted end to end for hard cuts. Ground colour is the clip's background |
| Line build | Split the first line into word spans inside an `overflow: hidden` line box, `from({yPercent: 110})` with `stagger: 0.08`; the second line `from({opacity: 0, y: 24})`, placed on a beat |
| Hairline frame and brackets | One absolutely positioned element with a 1 px border inset about 40 px, and four corner brackets as short bordered boxes. They stay on screen as a persistent top track |
| Photos turned into drawings | Treat the source images before the build, following `media-use`'s `references/media-treatments.md` (threshold, halftone, posterise), and save them as PNGs. For an edge tracing, trace to SVG (potrace or a canvas Sobel pass at build time) and draw it on with the `svg-stroke-trace` registry block |
| Particle-filled figure | `particle-image-reveal` (registry) with the silhouette as its slotted image |
| Terminal proof | `code-terminal-run` or `terminal-simulator` (registry), restyled |
| Number roll | `count-up` or `number-wheel` (registry). Hold the label until the count ends |
| Name slam | A full-frame clip on the accent ground; the name `from({scale: 1.08, filter: "blur(6px)"})` over 0.3 s, `expo.out` |
| Beat grid | `hyperframes beats` on the score, then snap each cut and every second line to a beat |

**In Remotion:** `interpolate` with `Easing.out(Easing.exp)` for type, `<Sequence>` per shot for hard cuts, and SVG `strokeDashoffset` driven by `interpolate` for the edge-trace draw-on.

## 7. What not to copy

This spec captures a structure and a motion grammar, not the reference's assets or claims. Don't use its name, its horse-and-rider metaphor, its facts, its signal yellow as an identity, or its wording. Every fact, date and story in our film must be true and sourced (the facts table in the storyboard, `../google-workspace-deliverables.md`). Never invent the "true story" in part 4.
