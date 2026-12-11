---
id: flat-vector-depth-explainer
name: Flat Vector Depth Explainer
aliases: [premium 2D vector explainer, science-explainer style, layered vector, flat design with depth, editorial vector animation]
energy: medium
explainer: true
best_for: [science and concept explainers, brand "how it works" films, education, health, climate, abstract ideas made concrete]
aspect_ratios: [16:9, 9:16, 1:1]
typical_duration_s: [45, 90, 180]
fps: 30
frameworks: [remotion, hyperframes, claude-motion]
requires_shared_conventions: README.md#shared-conventions
---

# Flat Vector Depth Explainer

![Flat Vector Depth Explainer: still frame at 3 s](images/12-flat-vector-depth-explainer.png)

*Screen grab: the frame at 3 s, rendered in headless Chrome from the HyperFrames example in this spec.*

**See it in the wild:**

- [Kurzgesagt, “Our video process”](https://kurzgesagt.org/youtube/): the studio that defines this style, and how its films are made.
- [Deel, “Deel Overview”](https://www.youtube.com/watch?v=fC9XnpI8ahk): a premium 2D vector brand explainer.

## 1. Summary

This is the premium end of 2D vector explainers. Bold, simple vector shapes are built in rich, saturated color with *depth*: layered parallax planes, soft rim lights and glows, gentle gradients, and atmospheric haze. Objects and characters are geometric and friendly, with no outlines. Motion is smooth and continuous. Shapes morph from one idea into the next, the camera drifts through layered space, and nothing ever just "cuts". The style is popularised by top science-explainer channels and premium brand overview films. It makes abstract ideas feel tangible and expensive.

## 2. Visual DNA

- **Shapes:** Geometric primitives (circles, rounded rectangles, capsules, blobs) with no strokes. Detail comes from inner shapes, not lines.
- **Depth layers:** 3–5 planes (far background, mid, subject, foreground). The far layers are lower in contrast and bluer, and the foreground can be blurred.
- **Lighting:** Each object has a lit side (lighter tint) and a shadow side (darker shade) as flat shapes. Add a soft rim light on the edge facing the key light, plus glows on light sources.
- **Color:** A deep, saturated background (navy, indigo, teal) with warm accent subjects (orange, coral, yellow). 5–7 colors per scene, all from one harmonious palette.
- **Texture:** A very subtle grain (2–3%) and soft radial vignettes. No paper textures.
- **Characters (optional):** Simple bean or capsule bodies with dot eyes, no mouths or minimal mouths, and expressive through pose and bounce.

## 3. Design tokens

```json
{
  "color": {
    "space":   { "bgTop": "#0B1E3F", "bgBottom": "#1B3A6B", "far": "#24467A", "mid": "#2F5C99", "haze": "rgba(120,170,255,0.18)" },
    "accent":  { "sun": "#FFC94A", "orange": "#FF8A3D", "coral": "#FF5E5B", "mint": "#5EE6B5", "sky": "#58C4FF", "pink": "#FF7AC6" },
    "shade":   { "darken": "rgba(10,20,50,0.28)", "lighten": "rgba(255,255,255,0.18)", "rim": "rgba(255,240,200,0.9)" },
    "text": "#FFFFFF",
    "textMuted": "rgba(255,255,255,0.72)"
  },
  "type": {
    "display": "'Nunito', 'Baloo 2', 'Plus Jakarta Sans', sans-serif",
    "displayWeight": 800,
    "body": "'Nunito Sans', 'Inter', sans-serif",
    "sizes_px_1080h": { "title": 96, "label": 34, "caption": 28 }
  },
  "depth": {
    "layers": 4,
    "parallax": [0.15, 0.35, 0.7, 1.0, 1.4],
    "farBlurPx": 0,
    "foregroundBlurPx": 6,
    "hazeOpacity": 0.18
  },
  "timing_frames_30fps": {
    "shapeIn": 18,
    "stagger": 4,
    "morph": 24,
    "squashStretch": 8,
    "idleBobCycle": 60,
    "cameraDrift": 150,
    "sceneHold": 90
  },
  "easing": {
    "in": "cubic-bezier(0.34, 1.56, 0.64, 1)",
    "smooth": "cubic-bezier(0.65, 0, 0.35, 1)",
    "out": "cubic-bezier(0.55, 0, 1, 0.45)",
    "spring": { "damping": 12, "stiffness": 140, "mass": 0.9 }
  }
}
```

## 4. Typography rules

1. Use rounded, friendly sans faces (Nunito 800, Baloo 2) for titles and labels, in white on the deep background.
2. Keep text minimal, because the voiceover carries the explanation. On screen, show only key terms and numbers (2–4 words).
3. Labels pop in next to objects with a small glowing dot leader. No boxes or pills.
4. Big numbers can be built as part of the illustration (e.g. "8 billion" made of tiny figures).

## 5. Motion language

- **Pop-in with overshoot:** Shapes scale `0 → 1.08 → 1` (spring, damping 12) and stagger by 4 frames. Characters land with squash and stretch (`scaleY 0.85 / scaleX 1.12 → 1`).
- **Morph:** One idea transforms into the next. A circle becomes a cell, the cell becomes a planet, and the planet becomes a coin. Animate the shape path, size, color, and border radius together over 24 frames with `smooth` easing. This continuity is the signature.
- **Idle life:** Nothing is fully still. Objects bob ±4 px on 2 s sine cycles (with different phases), glows pulse ±10% opacity, and particles drift.
- **Parallax camera:** The camera drifts slowly and continuously (pan, plus a zoom of 1.0 → 1.08 over 5 s). Each layer moves by its parallax factor.
- **Scale journeys:** Zoom from a macro view into a micro view (planet → city → person → cell), using depth layers to fly through.
- **Secondary motion:** Antennae, leaves, and tails follow through with a 3–5 frame delay.

| Move | Duration (f @30) | Easing |
|---|---|---|
| Shape pop-in | 18 | in / spring |
| Stagger | 3–5 | — |
| Morph (idea → idea) | 20–30 | smooth |
| Squash and stretch land | 8 | spring |
| Idle bob | 60 cycle | sine |
| Camera drift | 120–180 | smooth / linear |
| Scene hold | 75–120 | — |

## 6. Transitions

- **Morph transition (preferred):** The last object of scene A morphs into the first object of scene B.
- **Zoom-through:** Fly into a detail (a window or a cell) that opens into the next scene.
- **Layer wipe:** A foreground plane (a hill or a cloud) passes the camera and reveals the new scene behind it.
- **Avoid:** Hard cuts and generic slide or fade transitions. They break the continuous world.

## 7. Composition

- Center the subject at about 40–60% of the frame height, with depth layers stacked behind it.
- Leave the lower third clear for subtitles, because these videos are voiceover-driven.
- Use one clear focal point per shot. Secondary objects sit in the mid layer at lower contrast.
- Use a scale reference (a small character next to the object) for abstract or huge concepts.

## 8. Implementation

### 8.1 Remotion (TSX)

```tsx
import {AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring, Easing} from 'remotion';

const SMOOTH = Easing.bezier(0.65, 0, 0.35, 1);
const c = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

const Layer: React.FC<{depth: number; children: React.ReactNode; blur?: number}> = ({depth, children, blur = 0}) => {
  const frame = useCurrentFrame();
  const camX = interpolate(frame, [0, 150], [0, -80], c);
  const zoom = interpolate(frame, [0, 150], [1, 1.08], c);
  return (
    <AbsoluteFill style={{transform: `translateX(${camX * depth}px) scale(${1 + (zoom - 1) * depth})`, filter: blur ? `blur(${blur}px)` : undefined}}>
      {children}
    </AbsoluteFill>
  );
};

// A lit sphere: base color, flat shadow crescent, rim light, glow
const Planet: React.FC<{x: number; y: number; r: number; color: string; delay: number}> = ({x, y, r, color, delay}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const p = spring({frame: frame - delay, fps, config: {damping: 12, stiffness: 140, mass: 0.9}});
  const bob = Math.sin((frame / fps) * Math.PI + delay) * 4;
  return (
    <div style={{position: 'absolute', left: x - r, top: y - r + bob, width: r * 2, height: r * 2, transform: `scale(${p})`}}>
      <div style={{position: 'absolute', inset: -r * 0.35, borderRadius: '50%', background: `radial-gradient(circle, ${color}55 0%, transparent 65%)`}} />
      <div style={{position: 'absolute', inset: 0, borderRadius: '50%', background: color, overflow: 'hidden',
        boxShadow: 'inset 6px 6px 0 rgba(255,240,200,0.55)'}}>
        <div style={{position: 'absolute', left: '35%', top: '25%', width: '100%', height: '100%', borderRadius: '50%', background: 'rgba(10,20,50,0.28)'}} />
      </div>
    </div>
  );
};

// Morph: circle → rounded square, with color change (the "idea becomes idea" move)
const Morph: React.FC<{at: number}> = ({at}) => {
  const frame = useCurrentFrame();
  const m = interpolate(frame, [at, at + 24], [0, 1], {...c, easing: SMOOTH});
  const size = interpolate(m, [0, 1], [220, 260]);
  return (
    <div style={{position: 'absolute', left: 960 - size / 2, top: 520 - size / 2, width: size, height: size,
      borderRadius: `${interpolate(m, [0, 1], [50, 22])}%`,
      background: m < 0.5 ? '#FF8A3D' : '#5EE6B5', transition: 'none',
      transform: `rotate(${m * 90}deg)`}} />
  );
};

export const VectorScene: React.FC = () => (
  <AbsoluteFill style={{background: 'linear-gradient(180deg, #0B1E3F 0%, #1B3A6B 100%)'}}>
    <Layer depth={0.15}>{/* far stars / haze */}
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 70% 30%, rgba(120,170,255,0.18), transparent 60%)'}} />
    </Layer>
    <Layer depth={0.35}><Planet x={1500} y={260} r={90} color="#58C4FF" delay={10} /></Layer>
    <Layer depth={1}><Planet x={900} y={560} r={220} color="#FF8A3D" delay={0} /></Layer>
    <Layer depth={1.4} blur={6}><Planet x={260} y={900} r={160} color="#FF5E5B" delay={6} /></Layer>
  </AbsoluteFill>
);
```

For true path morphs between arbitrary SVG shapes, use `interpolatePath` from `@remotion/paths` (both paths need compatible commands, so normalize them first), or `flubber` for any two shapes.

### 8.2 HyperFrames (HTML + GSAP)

```html
<div id="stage" data-composition-id="vector" data-start="0" data-width="1920" data-height="1080">
  <div id="sky" class="clip" data-start="0" data-duration="8" data-track-index="0"></div>
  <div class="layer clip" data-depth="0.35" data-start="0" data-duration="8" data-track-index="1">
    <div class="orb" style="--c:#58C4FF;left:1410px;top:170px;width:180px;height:180px"></div>
  </div>
  <div class="layer clip" data-depth="1" data-start="0" data-duration="8" data-track-index="2">
    <div class="orb hero" style="--c:#FF8A3D;left:680px;top:340px;width:440px;height:440px"></div>
    <p id="label"><i></i>The Sun</p>
  </div>
  <div class="layer clip" data-depth="1.4" data-start="0" data-duration="8" data-track-index="3" style="filter:blur(6px)">
    <div class="orb" style="--c:#FF5E5B;left:100px;top:740px;width:320px;height:320px"></div>
  </div>
</div>
<style>
  #stage{overflow:hidden;font-family:Nunito,sans-serif}
  #sky{position:absolute;inset:0;background:radial-gradient(ellipse at 70% 30%,rgba(120,170,255,.18),transparent 60%),linear-gradient(180deg,#0B1E3F,#1B3A6B)}
  .layer{position:absolute;inset:0}
  .orb{position:absolute;border-radius:50%;background:var(--c);overflow:hidden;box-shadow:0 0 120px 10px color-mix(in srgb,var(--c) 35%,transparent),inset 8px 8px 0 rgba(255,240,200,.55)}
  .orb::after{content:'';position:absolute;left:35%;top:25%;width:100%;height:100%;border-radius:50%;background:rgba(10,20,50,.28)}
  #label{position:absolute;left:1160px;top:420px;margin:0;font:800 40px Nunito,sans-serif;color:#fff;display:flex;align-items:center;gap:14px}
  #label i{width:14px;height:14px;border-radius:50%;background:#FFC94A;box-shadow:0 0 16px #FFC94A}
</style>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js"></script>
<script>
  const tl = gsap.timeline({ paused: true });
  // Parallax camera drift: each layer moves by its depth factor
  gsap.utils.toArray('.layer').forEach((l) => {
    const d = parseFloat(l.dataset.depth);
    tl.to(l, { x: -80 * d, scale: 1 + 0.08 * d, duration: 8, ease: 'sine.inOut' }, 0);
  });
  tl.from('.orb', { scale: 0, duration: 0.6, ease: 'back.out(1.8)', stagger: 0.13 }, 0.2)
    .from('#label', { opacity: 0, x: -20, duration: 0.4, ease: 'expo.out' }, 1.2)
    // Morph the hero sun into a rounded "coin" shape and recolor it
    .to('.hero', { borderRadius: '22%', rotation: 90, '--c': '#5EE6B5', duration: 0.8, ease: 'power2.inOut' }, 5)
    .to('#label', { opacity: 0, duration: 0.3 }, 4.8);
  // Idle bob for every orb (finite repeats for seekability)
  gsap.utils.toArray('.orb').forEach((o, i) => tl.to(o, { y: -8, duration: 1, ease: 'sine.inOut', yoyo: true, repeat: 7 }, i * 0.3));
  window.__timelines = window.__timelines || {};
  window.__timelines.vector = tl;
</script>
```

### 8.3 Claude Motion (prompt brief)

```
Style: Flat Vector Depth Explainer. 16:9, 90 s, explains <concept> to <audience>, voiceover-led, plays on YouTube.
Deep gradient background (#0B1E3F → #1B3A6B) with soft haze; warm saturated subjects (#FF8A3D, #FFC94A, #FF5E5B, #5EE6B5, #58C4FF).
Geometric no-outline vector shapes with flat light/shadow sides, rim light, soft glows; 4 depth layers with parallax and slight blur on the foreground.
Motion: shapes pop in with springy overshoot (4-frame stagger), everything idles (gentle bob, pulsing glows), camera drifts continuously.
Transitions: morph the last object of each scene into the first object of the next (e.g. sun → coin → cell). No hard cuts.
Text: Nunito 800, white, 2–4 word labels with glowing dot leaders; keep the lower third clear for subtitles.
Script / scenes: <paste VO script with scene breaks>.
```

## 9. Do / Don't

**Do**
- Give every object a lit side and a shadow side with the same light direction.
- Connect scenes with morphs and zooms, so the video feels like one continuous journey.
- Keep everything subtly alive during holds.

**Don't**
- Use outlines or strokes on shapes.
- Use flat, unlit shapes with no depth. That reads as cheap "corporate flat".
- Fill the screen with text. The voiceover explains, and the visuals show.
- Use more than 7 colors per scene.

## 10. QA checklist

- [ ] The light direction is consistent across all objects in a scene
- [ ] Every scene transition is a morph, a zoom, or a layer wipe, with no plain cuts
- [ ] Nothing is fully static for more than 1 s
- [ ] Parallax factors increase from the back to the front layer

## 11. Explainer variant: shape morphing

These notes come from the style prompts in a Motion Graphics prompt builder that the skill's author reviewed on 2026-10-29. They add explainer-specific direction on top of this spec. Where they differ from the tokens above, treat them as an alternative preset, not a replacement.

- **Alternative palette:** midnight ink `#172235`, soft ivory `#F6F5EE`, cobalt `#4667FF`, teal `#16B99A`, coral `#FF765E`, amber `#FFC65C`, periwinkle `#A3A5F4`, slate `#73819A`.
- **Morphing is the signature move:** one meaningful silhouette becomes another; a shape subdivides into components; parts recombine into a fuller illustration; a line expands into a filled panel or route; a circle unwinds into a sequence; a value changes an object's proportions; a background shape becomes a wipe.
- **Morph quality:** match path topologies where possible (same point count and winding). For unrelated paths use a tested interpolator (e.g. flubber) or morph corresponding parts separately, so there is no self-crossing, inversion or blob. Precompute interpolators instead of normalizing paths every frame.
- **Object states:** give each object idle, active, selected, changed and complete states, and animate between them.
- **Cutaways and wiring:** objects get cutaway insets; wires and arrows show what flows where; numbered callouts walk through the steps.
- **Shape grammar:** repeat corner radii, outline weight and curves across all objects, so the film looks like one production and not a collage of icon packs. It's the safest all-rounder: if you can't decide on a style for a topic, start here.
