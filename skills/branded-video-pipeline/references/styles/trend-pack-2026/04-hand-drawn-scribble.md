---
id: hand-drawn-scribble
name: Hand-Drawn Scribble & Doodle Overlay
aliases: [organic line animation, doodle overlay, sketch motion, crayon marks, boiling line]
energy: medium
explainer: casual
best_for: [explainers, educational content, creator videos, annotations over footage, warm brand storytelling]
aspect_ratios: [16:9, 9:16, 1:1]
typical_duration_s: [10, 30, 90]
fps: 24 (line boil at 8–12)
frameworks: [remotion, hyperframes, claude-motion]
requires_shared_conventions: README.md#shared-conventions
---

# Hand-Drawn Scribble & Doodle Overlay

![Hand-Drawn Scribble & Doodle Overlay: still frame at 1.5 s](images/04-hand-drawn-scribble.png)

*Screen grab: the frame at 1.5 s, rendered in headless Chrome from the HyperFrames example in this spec.*

**See it in the wild:**

- [Lemonade, “Lemonade Insurance: How It Works”](https://www.youtube.com/watch?v=tbOfboCmv6I): a modern brand explainer in hand-drawn line art.
- [RSA Animate, “Changing Education Paradigms”](https://www.thersa.org/videos/rsa-animate-changing-paradigms/): the classic draw-on whiteboard explainer.

## 1. Summary

Loose, uneven, hand-drawn lines either illustrate the scene or annotate it. They circle words, underline numbers, draw arrows, frame faces, and sketch simple icons. Lines draw on stroke by stroke and then "boil", which means they cycle through 2–3 slightly different versions, as in frame-by-frame animation. This is a top 2026 trend because it reads as human craft on top of clean digital or photographic content.

## 2. Two usage modes

| Mode | Description |
|---|---|
| **Overlay** | Doodles annotate real footage, screenshots, or clean type. The underlying content is the hero. |
| **Full illustration** | The entire scene is drawn on a paper or flat background, like a whiteboard or sketchbook explainer. |

## 3. Visual DNA

- **Stroke:** 6–14 px at 1080p, round caps and joins, with slight width variation where possible.
- **Imperfection:** Lines overshoot their endpoints. Circles do not close and overlap by 10–20°. Arrows have a bent shaft.
- **Boil:** Each drawing has 3 variants with jittered points (±2–4 px), cycled every 3 frames at 24 fps (8 fps boil).
- **Colors:** One marker color (high saturation) plus ink black or white, depending on the background.
- **Fills:** Use hatching or scribble fills (zig-zag strokes clipped to a shape), never flat vector fills, in Full mode.
- **Texture:** Optional pencil or crayon texture using an SVG `feTurbulence` + `feDisplacementMap` on strokes.

## 4. Design tokens

```json
{
  "color": {
    "paper": "#FAF7F0",
    "ink": "#1F1F1F",
    "marker": "#FF5A1F",
    "marker2": "#2F6BFF",
    "highlighter": "rgba(255, 230, 0, 0.55)",
    "chalk": "#F2F2F2",
    "chalkboard": "#1E2A26"
  },
  "type": {
    "display": "'Gochi Hand', 'Caveat Brush', 'Kalam', cursive",
    "clean": "'Inter', 'DM Sans', sans-serif",
    "sizes_px_1080h": { "title": 120, "note": 56, "label": 40 }
  },
  "stroke": {
    "widthPx": 10,
    "jitterPx": 3,
    "overshootPct": 0.12,
    "boilVariants": 3,
    "boilEveryFrames": 3,
    "linecap": "round",
    "displacementScale": 2.5
  },
  "timing_frames_24fps": {
    "drawUnderline": 8,
    "drawCircle": 12,
    "drawArrow": 10,
    "drawIcon": 18,
    "staggerBetweenStrokes": 3,
    "eraseOut": 6
  },
  "easing": {
    "draw": "cubic-bezier(0.65, 0, 0.35, 1)",
    "drawFast": "cubic-bezier(0.33, 1, 0.68, 1)"
  }
}
```

## 5. Typography rules

1. In Overlay mode, keep the base content in a clean sans (Inter, DM Sans). Only annotations use a handwritten face.
2. In Full mode, titles use a handwritten display face (Gochi Hand, Caveat Brush) and are revealed letter by letter, 1 char per 1–2 frames.
3. Handwritten labels sit at a slight angle (−4° to +4°) and close to what they annotate, with an arrow.
4. Never set paragraphs in a handwriting font.

## 6. Motion language

- **Draw-on:** Animate `stroke-dashoffset` from path length to 0. Use the `draw` easing for slow, deliberate strokes and `drawFast` for quick flicks.
- **Stroke order matters:** Draw multi-stroke icons in a natural hand order (outline first, then details, then fill hatch), with 3-frame gaps between strokes.
- **Boil:** After drawing completes, cycle variant A, B, C every 3 frames. During the draw-on, the boil continues as well.
- **Highlighter:** A rectangle grows in scaleX from 0 to 1 with a left origin over 8 frames, at multiply blend.
- **Erase-out:** Reverse the draw (dashoffset back to its length) over 6 frames, or cut away abruptly.
- **Underlying content:** In Overlay mode it moves smoothly (normal easing), so the contrast between smooth content and stepped doodles is part of the look.

## 7. Transitions

- **Scribble wipe:** A thick (200+ px) zig-zag marker stroke draws across the frame and covers it, then the next scene shows through as the stroke erases.
- **Draw-in frame:** A hand-drawn rectangle draws around the next content and then scales up to fill the frame.
- **Page flip:** In Full mode, a sketchbook page turns (a simple 2D skew and scale, stepped).
- **Avoid:** Fancy 3D or glass transitions.

## 8. Composition

- **Overlay mode:** Annotations go in the negative space next to the subject, never covering faces or key numbers. One annotation cluster per scene.
- **Full mode:** Use generous paper margins of at least 8% of the frame on every side. Build drawings around a visual center, plus a single caption.
- Arrows point in reading direction toward the important thing.

## 9. Implementation

### 9.1 Remotion (TSX)

```tsx
import {AbsoluteFill, useCurrentFrame, interpolate, Easing, random} from 'remotion';
import {evolvePath} from '@remotion/paths';

const DRAW = Easing.bezier(0.65, 0, 0.35, 1);

// Build a wobbly path from base points, jittered per boil variant
const wobble = (pts: [number, number][], variant: number, seed: string, j = 3) =>
  'M ' + pts.map(([x, y], i) =>
    `${x + (random(`${seed}${variant}x${i}`) - 0.5) * 2 * j} ${y + (random(`${seed}${variant}y${i}`) - 0.5) * 2 * j}`
  ).join(' L ');

// Hand-drawn ellipse that overshoots its start (doesn't close cleanly)
export const scribbleCircle = (cx: number, cy: number, rx: number, ry: number, n = 36): [number, number][] =>
  Array.from({length: n + 4}, (_, i) => {
    const a = -Math.PI / 2 + (i / n) * Math.PI * 2 * 1.08;
    const r = 1 + 0.04 * Math.sin(i * 1.7);
    return [cx + Math.cos(a) * rx * r, cy + Math.sin(a) * ry * r];
  });

export const Doodle: React.FC<{pts: [number, number][]; start: number; dur: number; color?: string; seed: string}> =
  ({pts, start, dur, color = '#FF5A1F', seed}) => {
    const frame = useCurrentFrame();
    const variant = Math.floor(frame / 3) % 3;
    const d = wobble(pts, variant, seed);
    const progress = interpolate(frame, [start, start + dur], [0, 1], {easing: DRAW, extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
    const {strokeDasharray, strokeDashoffset} = evolvePath(progress, d);
    return (
      <svg style={{position: 'absolute', inset: 0}} width="100%" height="100%">
        <path d={d} fill="none" stroke={color} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round"
              strokeDasharray={strokeDasharray} strokeDashoffset={strokeDashoffset} />
      </svg>
    );
  };

export const Annotated: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: '#FAF7F0', justifyContent: 'center', alignItems: 'center'}}>
    <div style={{font: '700 160px Inter', color: '#1F1F1F'}}>+38% faster</div>
    <Doodle pts={scribbleCircle(700, 540, 250, 130)} start={10} dur={12} seed="c1" />
    <Doodle pts={[[980, 640], [1180, 632], [1380, 646], [1440, 638]]} start={26} dur={8} seed="u1" color="#2F6BFF" />
  </AbsoluteFill>
);
```

Pencil texture: wrap the `<path>` in a `<g filter="url(#rough)">`, using `<filter id="rough"><feTurbulence baseFrequency="0.04" numOctaves="2" seed={variant}/><feDisplacementMap in="SourceGraphic" scale="2.5"/></filter>`.

### 9.2 HyperFrames (HTML + GSAP)

```html
<div id="stage" data-composition-id="doodle" data-start="0" data-width="1920" data-height="1080" style="background:#FAF7F0">
  <div id="stat" class="clip" data-start="0" data-duration="5" data-track-index="0">+38% faster</div>
  <svg id="ink" class="clip" data-start="0" data-duration="5" data-track-index="1" viewBox="0 0 1920 1080">
    <g id="circle">
      <path class="v" d="M700 412 C955 407 960 672 700 666 C445 672 450 410 728 414" />
      <path class="v" d="M698 414 C953 410 957 670 702 664 C448 670 452 413 730 416" />
      <path class="v" d="M701 410 C959 412 956 674 698 668 C447 672 448 408 726 412" />
    </g>
  </svg>
</div>
<style>
  #stat{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font:700 160px Inter;color:#1F1F1F}
  #ink{position:absolute;inset:0;width:100%;height:100%}
  .v{fill:none;stroke:#FF5A1F;stroke-width:10;stroke-linecap:round;visibility:hidden}
</style>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js"></script>
<script>
  const FPS = 24, DUR = 5, variants = [...document.querySelectorAll('#circle .v')];
  variants.forEach((p) => { const L = p.getTotalLength(); p.style.strokeDasharray = L; p.style.strokeDashoffset = L; });
  const tl = gsap.timeline({ paused: true });
  // Draw all variants in sync (only one is visible at a time)
  tl.to(variants, { strokeDashoffset: 0, duration: 0.5, ease: 'power2.inOut' }, 0.4);
  // Boil: switch visible variant every 3 frames
  for (let f = 0; f < DUR * FPS; f += 3) {
    const k = (f / 3) % 3;
    tl.set(variants, { visibility: (i) => (i === k ? 'visible' : 'hidden') }, f / FPS);
  }
  window.__timelines = window.__timelines || {};
  window.__timelines.doodle = tl;
</script>
```

### 9.3 Claude Motion (prompt brief)

```
Style: Hand-Drawn Scribble overlay. 16:9, 30 s explainer of <topic>.
Base content clean: Inter on warm paper #FAF7F0, smooth motion.
Annotations hand-drawn in marker orange #FF5A1F (and blue #2F6BFF for secondary): circles that overshoot and don't close, wobbly underlines, bent arrows, a highlighter swipe (yellow 55%, multiply).
Lines draw on stroke-by-stroke (circle ~0.5 s, underline ~0.33 s) and then "boil" — cycle 3 jittered variants every 3 frames.
Handwritten labels in Gochi Hand, slightly rotated, next to what they point at.
Transition between scenes: thick scribble-wipe.
Content: <scenes and which word/number to annotate in each>.
```

## 10. Do / Don't

**Do**
- Make every line imperfect, with overshoot, wobble, and unclosed shapes.
- Keep the boil running on every visible drawing.
- Limit annotations to 1–3 per scene so they direct attention.

**Don't**
- Use perfect geometric SVG icons labeled "hand-drawn".
- Cover faces or the key number with doodles.
- Let the boil jitter exceed 4 px, because it starts to look broken.
- Mix more than 2 marker colors.

## 11. QA checklist

- [ ] All drawings boil, with 3 variants every 3 frames
- [ ] Circles overshoot their start point
- [ ] Draw-on order looks natural (outline, details, fill)
- [ ] Annotations never cover the thing they annotate
