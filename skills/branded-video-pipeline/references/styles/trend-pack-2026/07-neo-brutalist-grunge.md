---
id: neo-brutalist-grunge
name: Neo-Brutalist & Grunge Street
aliases: [brutalism, raw type, punk zine, grunge opener, street poster, anti-design]
energy: very high
explainer: false
best_for: [streetwear/fashion drops, music/event promos, gaming, Gen-Z social, bold manifesto videos]
aspect_ratios: [9:16, 1:1, 16:9]
typical_duration_s: [5, 10, 20]
fps: 30 (some layers at 12 or 15)
frameworks: [remotion, hyperframes, claude-motion]
requires_shared_conventions: README.md#shared-conventions
---

# Neo-Brutalist & Grunge Street

![Neo-Brutalist & Grunge Street: still frame at 1.2 s](images/07-neo-brutalist-grunge.png)

*Screen grab: the frame at 1.2 s, rendered in headless Chrome from the HyperFrames example in this spec.*

**See it in the wild:**

- [SVGator, “What is Neubrutalism?”](https://www.svgator.com/blog/what-is-neubrutalism/): animated neubrutalist examples, with raw blocks, hard shadows and glitchy type.

## 1. Summary

This style is loud, raw, and deliberately unpolished. It uses oversized heavy type that crashes off the frame, thick black outlines, flat clashing colors, and hard offset shadows. Photocopy, stencil, and spray textures sit on top, cut together at a fast rhythm. It is a direct reaction against smooth corporate motion. It has two flavors that share one motion vocabulary. **Neo-brutalist** is clean, flat, and digital, with thick borders and primary colors. **Grunge street** is dirty, with xerox texture, torn posters, and spray paint.

## 2. Visual DNA

- **Borders:** A 4–8 px solid black outline on every box, button, and image. No border radius, or a deliberate 0–8 px.
- **Hard shadows:** Solid offset shadows (`8px 8px 0 #000`) with no blur.
- **Color:** Flat and clashing. Acid yellow, hot red, electric blue, and lime against black and off-white. Pick 3 at most per piece.
- **Type:** Heavy, condensed, or extended, set enormous and cropped by the frame edge. Stack, overlap, repeat.
- **Grunge layer (street flavor):** Photocopy noise, halftone, a threshold (1-bit) on photos, spray-paint edges, sticker slaps, and tape.
- **Repetition:** Words repeat in marquees or stacked rows (`DROP DROP DROP`).
- **Jitter:** Type shakes ±2–6 px per frame on accents.

## 3. Design tokens

```json
{
  "color": {
    "black": "#0A0A0A",
    "offWhite": "#F2EFE6",
    "acid": "#D4FF00",
    "red": "#FF2B2B",
    "blue": "#2B3BFF",
    "pink": "#FF6AD5",
    "concrete": "#9A9A94"
  },
  "type": {
    "display": "'Anton', 'Archivo Black', 'Bebas Neue', 'Druk', sans-serif",
    "extended": "'Archivo Expanded', 'Unbounded', sans-serif",
    "mono": "'Space Mono', 'JetBrains Mono', monospace",
    "displayWeight": 900,
    "letterSpacingDisplay": "-0.02em",
    "lineHeightDisplay": 0.82,
    "sizes_px_1080w": { "mega": 380, "hero": 240, "label": 40, "tag": 28 }
  },
  "fx": {
    "borderPx": 6,
    "shadow": "8px 8px 0 #0A0A0A",
    "jitterPx": 4,
    "thresholdContrast": 6,
    "halftoneDotPx": 6,
    "xeroxNoiseOpacity": 0.18
  },
  "timing_frames_30fps": {
    "slamIn": 3,
    "shakeAfterSlam": 6,
    "cutEvery": [6, 8, 12],
    "marqueeSpeedPxPerFrame": 14,
    "strobeFrames": 2
  },
  "easing": {
    "slam": "cubic-bezier(0.9, 0, 0.1, 1)",
    "linear": "linear",
    "overshoot": { "damping": 8, "stiffness": 400, "mass": 0.4 }
  }
}
```

## 4. Typography rules

1. Use one ultra-heavy condensed face (Anton, Bebas Neue, Archivo Black) for almost everything. A mono face is allowed for tags, timestamps, and "metadata" (`DROP_03 // 22.10.26`).
2. Crop type with the frame edges. Letters bleeding off-frame is intended.
3. Use outline text (`-webkit-text-stroke: 3px #000; color: transparent`) alternating with filled text in stacked repeats.
4. Mix sizes violently, for example 380 px next to 28 px.
5. All caps. Line height 0.8–0.9.

## 5. Motion language

- **Slam:** Elements appear in 2–3 frames from scale 1.4 → 1 or from off-frame, then shake for 6 frames (decaying jitter).
- **Hard cuts:** Scenes change every 6–12 frames on fast sections. Pace on the beat (at 140 BPM, 1 beat ≈ 13 frames).
- **Marquee:** Rows of repeated words scroll horizontally at a constant speed, with alternating directions per row.
- **Strobe:** Background colors invert or flip for 2 frames on accents.
- **Stepped layers:** Grunge textures and stickers update at 12 fps, while type moves at 30 fps.
- **Frame drag:** A box with a thick border and hard shadow slides in and "lands", with the shadow offset growing from 0 to 8 px over 3 frames.
- **No smoothness:** There are no ease-in-out drifts except the linear marquees.

| Move | Duration (f @30) | Easing |
|---|---|---|
| Slam in | 2–3 | slam / none |
| Post-slam shake | 6 | decaying random |
| Box land (shadow grows) | 4 | overshoot spring |
| Marquee | continuous | linear |
| Strobe | 2 | none |
| Scene length (fast) | 6–12 | — |

## 6. Transitions

- **Hard cut** is primary, sometimes with a 1-frame full black or white flash.
- **Block wipe:** Solid color rectangles with black borders slam across in 3–4 frames, covering the screen in stripes.
- **Sticker slap:** A big sticker or label slaps over the frame, and the scene changes underneath.
- **Xerox smear (street):** A horizontal stretch and smear of the last frame for 3 frames.
- **Avoid:** Dissolves, blur, glass, and gentle springs.

## 7. Composition

- Fill the frame. Negative space is rare and deliberate.
- Use asymmetric, off-balance layouts, overlapping boxes, and type set at 90° on the edges.
- Put UI-like elements (fake buttons, tags, barcodes, coordinates) in the corners as texture.
- On 9:16, stack the mega-type rows vertically and keep the CTA box with its hard shadow in the lower third (above the platform UI).

## 8. Implementation

### 8.1 Remotion (TSX)

```tsx
import {AbsoluteFill, Sequence, useCurrentFrame, useVideoConfig, interpolate, spring, random} from 'remotion';

const Slam: React.FC<{children: React.ReactNode; seed: string}> = ({children, seed}) => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, 3], [1.4, 1], {extrapolateRight: 'clamp'});
  const shakeAmp = interpolate(frame, [3, 9], [6, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const sx = (random(`${seed}x${frame}`) - 0.5) * 2 * shakeAmp;
  const sy = (random(`${seed}y${frame}`) - 0.5) * 2 * shakeAmp;
  return <div style={{transform: `translate(${sx}px, ${sy}px) scale(${scale})`}}>{children}</div>;
};

const Marquee: React.FC<{word: string; dir: 1 | -1; outline?: boolean; speed?: number}> = ({word, dir, outline, speed = 14}) => {
  const frame = useCurrentFrame();
  const x = ((frame * speed * dir) % 1200) - 1200;
  return (
    <div style={{whiteSpace: 'nowrap', transform: `translateX(${x}px)`, font: '900 240px Anton', lineHeight: 0.82,
      color: outline ? 'transparent' : '#0A0A0A', WebkitTextStroke: outline ? '3px #0A0A0A' : undefined}}>
      {Array(8).fill(word).join(' ')}
    </div>
  );
};

const HardBox: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg = '#D4FF00'}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const p = spring({frame, fps, config: {damping: 8, stiffness: 400, mass: 0.4}});
  const off = 8 * Math.min(p, 1.2);
  return (
    <div style={{background: bg, border: '6px solid #0A0A0A', boxShadow: `${off}px ${off}px 0 #0A0A0A`,
      transform: `translate(${-off}px, ${-off}px)`, padding: '24px 40px', font: '900 96px Anton', color: '#0A0A0A'}}>
      {children}
    </div>
  );
};

export const Brutal: React.FC = () => {
  const frame = useCurrentFrame();
  const strobe = frame === 30 || frame === 31;
  return (
    <AbsoluteFill style={{background: strobe ? '#0A0A0A' : '#F2EFE6', overflow: 'hidden'}}>
      <AbsoluteFill style={{justifyContent: 'center', gap: 0}}>
        <Marquee word="DROP" dir={1} />
        <Marquee word="DROP" dir={-1} outline />
        <Marquee word="DROP" dir={1} />
      </AbsoluteFill>
      <Sequence from={12}><AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
        <Slam seed="s1"><HardBox bg="#FF2B2B">22.10 — LIVE</HardBox></Slam>
      </AbsoluteFill></Sequence>
    </AbsoluteFill>
  );
};
```

Grunge flavor: add a xerox layer using an SVG `feTurbulence` (baseFrequency 0.6–1.2) through `feComponentTransfer` with a discrete table (threshold), at `mixBlendMode: 'multiply'` and 18% opacity, with the seed updated every 2–3 frames. Convert photos to 1-bit with `filter: grayscale(1) contrast(6)`.

### 8.2 HyperFrames (HTML + GSAP)

```html
<div id="stage" data-composition-id="brutal" data-start="0" data-width="1080" data-height="1920" style="background:#F2EFE6;overflow:hidden">
  <div id="rows" class="clip" data-start="0" data-duration="5" data-track-index="0">
    <div class="row">DROP DROP DROP DROP DROP DROP</div>
    <div class="row outline">DROP DROP DROP DROP DROP DROP</div>
    <div class="row">DROP DROP DROP DROP DROP DROP</div>
  </div>
  <div id="box" class="clip" data-start="0.4" data-duration="4.6" data-track-index="1">22.10 — LIVE</div>
</div>
<style>
  #rows{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center}
  .row{white-space:nowrap;font:900 240px Anton,sans-serif;line-height:.82;color:#0A0A0A}
  .outline{color:transparent;-webkit-text-stroke:3px #0A0A0A}
  #box{position:absolute;left:140px;top:860px;background:#FF2B2B;border:6px solid #0A0A0A;box-shadow:8px 8px 0 #0A0A0A;padding:24px 40px;font:900 96px Anton;color:#0A0A0A}
</style>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js"></script>
<script>
  const tl = gsap.timeline({ paused: true });
  gsap.utils.toArray('.row').forEach((r, i) => {
    const dir = i % 2 ? 1 : -1;
    tl.fromTo(r, { x: dir > 0 ? -1200 : 0 }, { x: dir > 0 ? 0 : -1200, duration: 5, ease: 'none' }, 0);
  });
  tl.fromTo('#box', { scale: 1.4 }, { scale: 1, duration: 0.1, ease: 'none' }, 0.4);
  // Deterministic decaying shake: 6 frames at 30 fps
  for (let k = 0; k < 6; k++) {
    const a = 6 * (1 - k / 6);
    tl.set('#box', { x: Math.sin(k * 78.233) * a, y: Math.cos(k * 12.9898) * a }, 0.5 + k / 30);
  }
  tl.set('#box', { x: 0, y: 0 }, 0.7);
  tl.set('#stage', { backgroundColor: '#0A0A0A' }, 1.0).set('#stage', { backgroundColor: '#F2EFE6' }, 1.067);
  window.__timelines = window.__timelines || {};
  window.__timelines.brutal = tl;
</script>
```

### 8.3 Claude Motion (prompt brief)

```
Style: Neo-Brutalist (clean flavor | street-grunge flavor). 9:16, 10 s, streetwear drop teaser.
Palette: off-white #F2EFE6, black #0A0A0A, acid #D4FF00, red #FF2B2B — max 3 colors per scene.
Type: Anton 900, all caps, line-height 0.82, mega sizes cropped by frame edges; alternate filled and outline (3 px stroke) rows; Space Mono for small metadata tags.
Boxes: 6 px black borders, hard 8px 8px 0 black shadows, no rounded corners.
Motion: slams (3 frames, scale 1.4→1) + 6-frame decaying shake, linear marquees in alternating directions, 2-frame background strobes on beats, hard cuts every 6–12 frames at 140 BPM.
No dissolves, blur, glass or soft springs.
Content: <drop name, date, CTA>.
```

## 9. Do / Don't

**Do**
- Commit fully. Half-brutal looks like a mistake.
- Keep the borders and the shadow offset consistent across every element.
- Make sure the one essential piece of information (date or CTA) holds still for at least 1 s.

**Don't**
- Use soft shadows, gradients, or rounded "friendly" corners.
- Use more than 3 saturated colors at once.
- Strobe large areas more than 3 times per second (photosensitivity risk, see shared conventions).
- Use `Math.random()` for shakes. Use seeded randomness.

## 10. QA checklist

- [ ] All borders are the same width and all shadows have the same offset
- [ ] The CTA or date is readable and holds ≥ 1 s
- [ ] Strobes never exceed 3 flashes per second
- [ ] Shake and jitter are reproducible across renders
