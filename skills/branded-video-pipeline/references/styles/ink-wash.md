# Ink wash (sumi-e): a build specification

Adapted from take-one's style file `references/styles/ink-wash.md` (take-one by Tal Siach, MIT licence; its recipe was informed by anidoodle, Apache-2.0). The example film is *Feeling from Mountain and Water* (*Shanshui qing*, Shanghai Animation Film Studio, directed by Te Wei, 1988), the classic of ink-painting animation.

I haven't studied that film frame by frame here; the numbers below are take-one's. To measure the reference, use reanimate (`../tooling.md`).

## 1. The one idea

**The paper is the light, and emptiness is the composition.** Ink painting on absorbent paper: strokes of diluted ink that bleed and breathe, 60 to 80% of the frame left bare, and exactly one colour, a small red seal. The film is the painting being painted, stroke by stroke. Things arrive by being painted or by mist withdrawing, never by moving.

Use it for reflective pieces where restraint reads as confidence: purpose and values films, a leadership message, an anniversary, a journey, a proverb or one slow idea. Runs 30 to 120 s. It's weak for dense UI, product demos and anything that needs many colours.

## 2. Structure and pace

| Part | What happens | Length |
|---|---|---|
| **Bare paper** | Frame 0 is bare paper; the first strokes begin within 1 s | 1 s |
| **The scene paints itself** | Near before far, structure before detail: stalks, then branches, then leaves; hull, then mast, then rigging | 6 to 15 s per composition |
| **Mist reveal** | A wash thins to disclose the next shape, or thickens to swallow the last | 2 to 4 s |
| **Handscroll pan** | A slow horizontal pan to the next composition, like unrolling a scroll | 3 to 6 s |
| **One line of text** | A short line sets quietly in the empty space | 3 to 5 s on screen |
| **The seal** | Stamped last, in a corner, balancing the emptiness | 0.4 s, then hold |

- **Slow, even pacing.** One composition every 10 to 20 s; the film breathes.
- **Finished marks never change.** Nothing already painted moves or animates again.

## 3. Look

### 3a. Medium

- **The brush:** one soft brush of real hairs on unsized rice paper that drinks the ink instantly. Nothing can be corrected or covered.
- **Flying white:** a stroke starts wet and dark and ends in dry-brush streaks of bare paper running with the stroke, with split hairs splaying at the lift.
- **Bleed:** where the brush slows (touch-down, a pause, the lift), ink bleeds a soft halo into the fibres, with fine feathers wicking outward.
- **Edges:** soft and feathered where wet, broken and bristled where dry. Never a clean outline.

### 3b. The five inks

Tone comes only from dilution:

| Ink | Strength |
|---|---|
| Scorched | 1.0 |
| Thick | 0.82 |
| Heavy | 0.6 |
| Light | 0.38 |
| Clear | 0.2 |

- Diluted ink cools toward blue-grey as the carbon thins (`#0f0d0c` to `#39414a`); it never goes brown.
- **Depth is dilution:** the near thing is thick ink, the far thing is clear, the farthest is barely a breath.

### 3c. Marks

- Every mark is one gesture with a pressure envelope: a leaf touches at a point, presses to full width and lifts to a point; a hull is one side-laid drag that breaks into flying white; a mountain is one wet flank of the brush.
- No hatching, no scribble, no outline-then-fill.
- Wet washes (mist, sky) go down early so crisp marks sit on top. Dry accents (moss dots, spray flicks) come near the end.

### 3d. Palette and paper

- Warm unbleached rice paper (`#f3ede0`) with long pale fibres and flecks of bark.
- One ink at five dilutions.
- Exactly one colour, the cinnabar seal (`#b8352b`): a block with white-line glyphs cut into it and a worn, chipped border.

### 3e. Light

- Diffuse, from one implied direction.
- Light is carried by leaving paper bare, not by cast shadow.
- A sun or a lantern is a pale ring, or a gap left in a wash.

## 4. Motion language

| Move | What happens | Duration |
|---|---|---|
| **Stroke draws itself** | A mark grows along its centreline at a hand's pace: the touch-down bleeds, the stroke travels, it lifts, and the slow points keep soaking a moment after the brush leaves | about 0.4 to 1.2 s per stroke, by length, plus about 0.15 s per brush lift |
| **Mist withdraws** | A clear-ink wash thins to disclose a shape; a mountain "arrives" by the mist pulling back | 2 to 4 s |
| **Mist swallows** | The same wash thickens until the shape is gone | 2 to 3 s |
| **Handscroll pan** | A slow horizontal camera pan across one long painting | 3 to 6 s, `sine.inOut` |
| **Soak** | After the stroke ends, its bleed halo grows a little more and stops | 0.3 to 0.6 s |
| **Seal stamp** | The seal appears at once, as if pressed, with a slight uneven ink coverage | 0.1 s |

**House curve:** `sine.inOut` for pans and mist; each stroke's own pressure envelope for its growth. Never squash and stretch, never a bounce.

## 5. Sound

- Silent by nature, so it must survive muted.
- Sparse, solo-instrument music (bamboo flute or a plucked zither, or a sparse piano). Long silences.
- A voice, if any, is slow, with long pauses, one sentence per composition.
- Sound effects: none, or a faint brush-on-paper texture under the strokes.

## 6. How to build it in HyperFrames

| Need | Approach |
|---|---|
| A full brush engine (Showcase) | A `<canvas>` redrawn from the timeline's time as a pure function of `t`. Each stroke has control points, a width, a pressure profile, a dilution and 10 to 40 hairs, each with its own seeded ink load that decays with travel; a hair skips where its load loses to the paper noise, which is the flying white. Draw hairs in one `multiply` pass. Cache finished strokes in an offscreen canvas keyed by stroke count, and rebuild the cache from stroke 0 when the playhead seeks backwards, so it stays seek-safe. Draw only the stroke in hand each frame |
| A lighter build (Lean or Standard) | Authored SVG strokes drawn on with `svg-stroke-trace` (registry), with SVG `feTurbulence` plus `feDisplacementMap` for ragged edges, and `ink-bleed-reveal` (registry) for washes and bleeds |
| Bleed halos | At each slow point, a blurred, wobbly blob plus 10 to 24 fine feather lines, `multiply`, low opacity, revealed by the timeline |
| Mist | Large soft white or paper-coloured gradients over the scene, their opacity tweened; or a CSS `mask-image` gradient whose position is tweened |
| Paper | A paper texture image under everything, with drawn fibres and flecks; a light grain over everything (`grain-overlay`, registry, only if it renders seek-safe) |
| Handscroll pan | One wide `#world` element panned by tweening its `x` |
| Determinism | A seeded generator per stroke: the same seed gives the same fibres and the same flying white. Frame 0 is bare paper; the last frame equals the finished still exactly |

**In Remotion:** the same canvas engine inside a component that redraws from `useCurrentFrame()`, with the stroke cache rebuilt on any non-sequential frame.

## 7. What not to copy

This spec captures a medium and a motion grammar. Don't copy frames from *Feeling from Mountain and Water* or any painter's work. Never write fake Chinese or Japanese characters, invented seal script or pseudo-calligraphy. Don't add costume, temples or other borrowed cultural imagery as decoration. If the film is about a specific culture, ask the user, and draw on people from that culture for review.
