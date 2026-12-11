---
id: particle-generative
name: Particle & Generative Systems
aliases: [particle typography, generative motion, flow fields, data dust, swarm logo, point clouds]
energy: medium-high
explainer: false
best_for: [logo reveals, AI/data brand moments, intros and outros, abstract hero loops, "from chaos to order" stories]
aspect_ratios: [16:9, 1:1, 9:16]
typical_duration_s: [6, 10, 20]
fps: 30 (60 preferred)
frameworks: [remotion, hyperframes, claude-motion]
requires_shared_conventions: README.md#shared-conventions
---

# Particle & Generative Systems

![Particle & Generative Systems: still frame at 3.5 s](images/14-particle-generative.png)

*Screen grab: the frame at 3.5 s, rendered in headless Chrome from the HyperFrames example in this spec.*

**See it in the wild:**

- [Refik Anadol, “Art of Intelligence”](https://blog.refikanadol.com/works/art-of-intelligence/): a data sculpture by the artist most associated with data-driven particle art.
- [Prompt Motion, “Bold kinetic type showreel”](https://prompt-motion.com/shneural-2abdfa): an AI-generated reel mixing kinetic type with particle effects.

## 1. Summary

Thousands of tiny points drift, swarm and flow, then snap into meaning: a word, a logo, a shape or a chart. The story of the style is **chaos to order**. Particles start in a noise field, get pulled to target positions sampled from text or an image, hold, and then dissolve back into flow. It reads as "intelligence", "data" or "emergence", which is why it is everywhere in AI and data branding. Code tools make it cheap, because every particle's position can be a closed-form function of time.

## 2. Visual DNA

- **Points, not shapes:** 2,000–20,000 particles, each 1–3 px. Size variation is ±50%.
- **Additive light:** On dark backgrounds, particles blend additively (`globalCompositeOperation = 'lighter'`) so dense areas glow.
- **Color:** A monochrome base (white or a pale tint) plus one gradient ramp mapped to speed or position, such as cyan to violet or amber to magenta.
- **Flow:** In the free state, particles follow a curl or simplex noise field, so they swirl and never move in straight lines.
- **Trails (optional):** Short motion trails come from drawing each frame over a 10–20% opacity background fill, or from drawing small line segments along velocity.
- **Formation:** Targets are sampled from text or SVG pixels on a grid of about 4–6 px, so the formed shape reads clearly.

## 3. Design tokens

```json
{
  "color": {
    "bg": "#05060B",
    "particle": "#EAF2FF",
    "rampA": "#5BE7FF",
    "rampB": "#8B5CFF",
    "rampC": "#FF4FD8",
    "glow": "rgba(120,180,255,0.35)",
    "light": { "bg": "#F6F5F2", "particle": "#1A1A22", "ramp": ["#1A1A22", "#3D5AFE"] }
  },
  "particles": {
    "count": 6000,
    "sizePx": [1, 2.6],
    "sampleStepPx": 5,
    "blend": "lighter",
    "noiseScale": 0.0025,
    "noiseSpeed": 0.25,
    "driftPx": 60,
    "formJitterPx": 1.2
  },
  "type": {
    "display": "'Space Grotesk', 'Inter', sans-serif",
    "targetWeight": 700,
    "targetSizePx_1080h": 300,
    "overlayLabel": { "font": "'Space Mono', monospace", "sizePx": 22, "tracking": "0.2em" }
  },
  "timing_s": {
    "drift": 1.2,
    "formBase": 1.4,
    "formStaggerMax": 0.6,
    "hold": 1.6,
    "dissolve": 1.2
  },
  "easing": {
    "form": "cubic-bezier(0.16, 1, 0.3, 1)",
    "dissolve": "cubic-bezier(0.7, 0, 0.84, 0)",
    "drift": "noise field (not eased)"
  }
}
```

## 4. Typography rules

1. Text used as a particle *target* should be heavy (700+) and big (≥ 250 px at 1080p), so it samples enough points to read.
2. Short words work best (1–2 words, ≤ 10 characters).
3. Supporting labels sit outside the particle field as crisp 2D type (Space Mono, small, wide tracking), fading in after the formation lands.

## 5. Motion language

Each particle `i` has a seeded start position `s_i`, a target `g_i`, a per-particle delay `d_i` and a noise offset. Its position at time `t` is closed-form:

```
flow(p, t)   = p + driftPx · curlNoise(p · noiseScale, t · noiseSpeed)
k_i(t)       = ease_form( clamp((t − formStart − d_i) / formDur, 0, 1) )
pos_i(t)     = lerp( flow(s_i, t), g_i + jitter_i(t), k_i(t) )
```

- **Drift (0 → 1.2 s):** Particles swirl in the noise field.
- **Form:** Each particle travels to its target with expo-out easing. Delay is by distance from the center or by angle (sweep), from 0 to 0.6 s.
- **Hold:** Formed particles shimmer with ±1.2 px seeded jitter, and the glow breathes.
- **Dissolve:** Particles release with ease-in back into the flow field, or explode outward along their radial direction.
- **Color:** Map each particle's color to its normalized speed or its x position along the ramp.

| Phase | Duration | Easing |
|---|---|---|
| Drift | 0.8–1.5 s | noise |
| Form (per particle) | 1.2–1.6 s | form (expo-out) |
| Stagger spread | 0.3–0.8 s | by distance or angle |
| Hold | 1.2–2 s | jitter only |
| Dissolve | 0.8–1.4 s | dissolve (expo-in) |

## 6. Transitions

- **Re-form:** Particles flow directly from shape A's targets to shape B's targets. Match the counts by reusing or hiding the extras. This is the signature transition.
- **Explode and reassemble:** Particles burst out radially, then the next shape forms.
- **Flow wipe:** A strong directional flow sweeps all particles off one edge, and the next scene follows.

## 7. Composition

- Center the formed shape, and leave a quiet margin of at least 15% around it for the drift.
- Use a dark, empty background. Particles need contrast.
- Put the label below the formation, in small monospace type.
- 9:16: stack the formation vertically (logo, then word) or use a single icon target.

## 8. Implementation

### 8.1 Remotion (TSX)

Sample target points once (useMemo), then draw all particles to a `<canvas>` in `useLayoutEffect` for each frame. Every position comes from `frame`, so rendering stays deterministic.

```tsx
import {AbsoluteFill, useCurrentFrame, useVideoConfig, random, Easing} from 'remotion';
import {noise3D} from '@remotion/noise';
import {useLayoutEffect, useMemo, useRef} from 'react';

const FORM = Easing.bezier(0.16, 1, 0.3, 1);
const clamp01 = (x: number) => Math.min(1, Math.max(0, x));

const sampleText = (text: string, w: number, h: number, step = 5) => {
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
  const cx = cv.getContext('2d')!;
  cx.fillStyle = '#fff'; cx.font = '700 300px "Space Grotesk"'; cx.textAlign = 'center'; cx.textBaseline = 'middle';
  cx.fillText(text, w / 2, h / 2);
  const data = cx.getImageData(0, 0, w, h).data, pts: [number, number][] = [];
  for (let y = 0; y < h; y += step) for (let x = 0; x < w; x += step) if (data[(y * w + x) * 4 + 3] > 128) pts.push([x, y]);
  return pts;
};

export const ParticleWord: React.FC<{text: string; count?: number}> = ({text, count = 6000}) => {
  const frame = useCurrentFrame();
  const {width, height, fps} = useVideoConfig();
  const ref = useRef<HTMLCanvasElement>(null);
  const parts = useMemo(() => {
    const targets = sampleText(text, width, height);
    return Array.from({length: count}, (_, i) => {
      const g = targets[i % targets.length];
      const sx = random(`sx${i}`) * width, sy = random(`sy${i}`) * height;
      const dist = Math.hypot(g[0] - width / 2, g[1] - height / 2) / (width / 2);
      return {sx, sy, gx: g[0], gy: g[1], d: dist * 0.6, size: 1 + random(`s${i}`) * 1.6};
    });
  }, [text, width, height, count]);

  useLayoutEffect(() => {
    const cx = ref.current!.getContext('2d')!;
    const t = frame / fps;
    cx.globalCompositeOperation = 'source-over';
    cx.fillStyle = '#05060B'; cx.fillRect(0, 0, width, height);
    cx.globalCompositeOperation = 'lighter';
    parts.forEach((p, i) => {
      const nx = noise3D('nx', p.sx * 0.0025, p.sy * 0.0025, t * 0.25) * 60;
      const ny = noise3D('ny', p.sx * 0.0025, p.sy * 0.0025, t * 0.25) * 60;
      const k = FORM(clamp01((t - 1.2 - p.d) / 1.4));
      const jx = (noise3D('jx', i, 0, t * 2) * 1.2) * k, jy = (noise3D('jy', i, 0, t * 2) * 1.2) * k;
      const x = (p.sx + nx) * (1 - k) + (p.gx + jx) * k;
      const y = (p.sy + ny) * (1 - k) + (p.gy + jy) * k;
      const hue = 190 + (x / width) * 110;               // cyan → violet → magenta ramp
      cx.fillStyle = `hsla(${hue}, 100%, ${70 + 20 * k}%, ${0.55 + 0.45 * k})`;
      cx.fillRect(x, y, p.size, p.size);
    });
  }, [frame, fps, parts, width, height]);

  return (
    <AbsoluteFill style={{backgroundColor: '#05060B'}}>
      <canvas ref={ref} width={width} height={height} />
    </AbsoluteFill>
  );
};
```

Wait for the font before sampling. Use `loadFont()` from `@remotion/google-fonts/SpaceGrotesk` together with `delayRender` and `continueRender`, so the text targets come from the real font.

### 8.2 HyperFrames (HTML + GSAP)

```html
<div id="stage" data-composition-id="particles" data-start="0" data-width="1920" data-height="1080" style="background:#05060B">
  <canvas id="cv" class="clip" data-start="0" data-duration="6" data-track-index="0" width="1920" height="1080"></canvas>
  <div id="label" class="clip" data-start="0" data-duration="6" data-track-index="1">FROM NOISE TO SIGNAL</div>
</div>
<style>
  #cv{position:absolute;inset:0;width:100%;height:100%}
  #label{position:absolute;left:0;right:0;top:760px;text-align:center;font:400 22px 'Space Mono',monospace;letter-spacing:.2em;color:rgba(234,242,255,.7)}
</style>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js"></script>
<script>
  const W = 1920, H = 1080, N = 6000;
  const rng = (s) => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const R = rng(7);
  // Cheap smooth pseudo-noise (sum of sines), deterministic in (x, y, t)
  const fbm = (x, y, t, o) => Math.sin(x * 1.7 + t + o) * 0.5 + Math.sin(y * 2.3 - t * 1.3 + o * 2) * 0.35 + Math.sin((x + y) * 3.1 + t * 0.7) * 0.15;
  const expoOut = (k) => k >= 1 ? 1 : 1 - Math.pow(2, -10 * k);

  let parts = [];
  const build = () => {
    const off = document.createElement('canvas'); off.width = W; off.height = H;
    const o = off.getContext('2d'); o.fillStyle = '#fff'; o.font = "700 300px 'Space Grotesk', sans-serif";
    o.textAlign = 'center'; o.textBaseline = 'middle'; o.fillText('SIGNAL', W / 2, H / 2 - 40);
    const d = o.getImageData(0, 0, W, H).data, pts = [];
    for (let y = 0; y < H; y += 5) for (let x = 0; x < W; x += 5) if (d[(y * W + x) * 4 + 3] > 128) pts.push([x, y]);
    parts = Array.from({length: N}, (_, i) => {
      const g = pts[i % pts.length], dist = Math.hypot(g[0] - W / 2, g[1] - H / 2) / (W / 2);
      return {sx: R() * W, sy: R() * H, gx: g[0], gy: g[1], d: dist * 0.6, s: 1 + R() * 1.6, o: R() * 10};
    });
  };
  const cx = document.getElementById('cv').getContext('2d');
  const draw = (t) => {
    cx.globalCompositeOperation = 'source-over'; cx.fillStyle = '#05060B'; cx.fillRect(0, 0, W, H);
    cx.globalCompositeOperation = 'lighter';
    for (const p of parts) {
      const k = expoOut(Math.min(1, Math.max(0, (t - 1.2 - p.d) / 1.4)));
      const nx = fbm(p.sx * 0.0025, p.sy * 0.0025, t * 0.5, p.o) * 60, ny = fbm(p.sy * 0.0025, p.sx * 0.0025, t * 0.5, p.o + 3) * 60;
      const jx = Math.sin(t * 6 + p.o) * 1.2 * k, jy = Math.cos(t * 5 + p.o) * 1.2 * k;
      const x = (p.sx + nx) * (1 - k) + (p.gx + jx) * k, y = (p.sy + ny) * (1 - k) + (p.gy + jy) * k;
      cx.fillStyle = `hsla(${190 + (x / W) * 110},100%,${70 + 20 * k}%,${0.55 + 0.45 * k})`;
      cx.fillRect(x, y, p.s, p.s);
    }
  };
  const clock = {t: 0};
  const tl = gsap.timeline({paused: true});
  tl.to(clock, {t: 6, duration: 6, ease: 'none', onUpdate: () => draw(clock.t)}, 0)
    .from('#label', {opacity: 0, y: 12, duration: 0.6, ease: 'expo.out'}, 2.6);
  window.__timelines = window.__timelines || {};
  window.__timelines.particles = tl;
  // Sample targets only after the font is ready
  document.fonts.load("700 300px 'Space Grotesk'").then(() => { build(); draw(clock.t); });
</script>
```

### 8.3 Claude Motion (prompt brief)

```
Style: Particle & Generative. 16:9, 8 s logo/word reveal for <brand>, plays on <launch page hero / social>.
Near-black #05060B. ~6,000 tiny particles (1–2.6 px), additive blending, cyan→violet→magenta ramp mapped across x.
Story: 0–1.2 s particles swirl in a smooth noise field → they fly to targets sampled from the word "<WORD>" (Space Grotesk 700, huge), expo-out, staggered from center outward over ~0.6 s → hold with tiny shimmer → at 6 s dissolve back into flow.
Label "<TAGLINE>" in Space Mono, small, wide-tracked, fades in under the word after it forms.
Every particle position must be a pure function of time (seeded randomness) so frames are reproducible.
```

## 9. Do / Don't

**Do**
- Make every particle position a closed-form function of `t`, with seeded randomness.
- Sample targets from the *final* font, after it has loaded.
- Use additive blending on dark backgrounds, so density reads as light.

**Don't**
- Run a stateful physics simulation that depends on the previous frame. It breaks seeking. If you need one, pre-simulate it and store the positions per frame.
- Use too few particles for thin type. Raise the count or lower the sample step.
- Move particles in straight lines with linear easing.
- Leave the formed word up for less than 1.2 s.

## 10. QA checklist

- [ ] The formed word or logo is fully legible at the hold frame
- [ ] Seeking to any frame gives the same image as playing through to it
- [ ] Render time per frame stays acceptable (reduce the count or use WebGL points above 20k)
- [ ] The color ramp and glow don't clip into a solid white blob

## 11. Explainer variant: particles that teach

These notes come from the style prompts in a Motion Graphics prompt builder that the skill's author reviewed on 2026-10-29. They add explainer-specific direction on top of this spec. Where they differ from the tokens above, treat them as an alternative preset, not a replacement.

- **Cinematic tech palette:** midnight navy `#080D1B`, deep blue `#111C35`, electric cyan `#44DCEB`, soft violet `#9B78FF`, cool blue `#648CFF`, warm amber `#FFBD73`, soft white `#F3F7FF`. Avoid heavy neon bloom and rainbow cycling.
- **Particles carry the diagram:** they assemble into objects, stream between parts of a diagram, split into groups for comparisons, then break apart and rebuild as the next idea. Small labels stay sharp on top.
- **Stable identities:** keep each particle's identity between shapes and assign nearby targets (sort both point sets, e.g. by angle or a space-filling curve), so morphs flow instead of crossing chaotically.
- **Real logos only:** when the topic names real products, use their authentic logos (official SVG or PNG, unchanged shape and colors). Particles may gather around, reveal or dissolve away from a logo, but never redraw or morph the mark itself. If a logo can't be fetched, add an upload slot instead of drawing a fake.
- **Depth:** vary point size, brightness and opacity by depth; use slow camera moves and parallax, with brief stable moments for reading. Good for tool comparisons and AI or software launches.
