---
id: op-art-hypnotic-geometry
name: Op-Art & Hypnotic Geometry
aliases: [optical art loops, psychedelic geometry, mathematical gifs, moiré motion, hypnotic loops, geometric loop art]
energy: medium (mesmerising)
explainer: false
best_for: [brand idents, music visuals, loading/hold screens, social loops, event backdrops, abstract intros]
aspect_ratios: [1:1, 9:16, 16:9]
typical_duration_s: [3, 6, 12]
fps: 60 (30 acceptable)
frameworks: [remotion, hyperframes, claude-motion]
requires_shared_conventions: README.md#shared-conventions
---

# Op-Art & Hypnotic Geometry

![Op-Art & Hypnotic Geometry: still frame at 1.3 s](images/19-op-art-hypnotic-geometry.png)

*Screen grab: the frame at 1.3 s, rendered in headless Chrome from the HyperFrames example in this spec.*

**See it in the wild:**

- [Prompt Motion, “Psychedelic hypnotic eye showreel”](https://prompt-motion.com/monokern-ade5b6): a hypnotic eye made from repeating geometry.
- [bees & bombs (Dave Whyte) on Dribbble](https://dribbble.com/beesandbombs): the canonical looping geometric GIFs.

## 1. Summary

Simple geometric primitives (circles, lines, squares, dots) are repeated in tight grids or concentric rings and animated with phase-offset sine waves. The result is optical vibration, moiré, impossible rotations and breathing tunnels. It descends from 1960s Op Art and the "mathematical GIF" scene (bees & bombs is the canonical example). In 2026 it is a favorite of prompt-to-motion galleries, because a few lines of code produce something mesmerising. Every piece is a **perfect loop**, and the trick is phase, meaning each element runs the same motion with a delay based on its position.

## 2. Visual DNA

- **High contrast:** Black and white (or ink on cream) as the default. A colored variant uses at most 2–3 flat colors, often complementary (red/cyan) for vibrating edges.
- **Repetition:** 12–60 rings, a 10×10 to 30×30 grid, or 100+ lines. Density is what creates the optical effect.
- **Phase offsets:** `angle_i = t·2π + k·d_i`, where `d_i` is distance from center, index or angle. Waves ripple through the pattern.
- **Clean vector edges:** No textures, no glows, no gradients. Crisp anti-aliased strokes or fills.
- **Central focus:** A single focal point (an eye, a circle, the origin) that the pattern radiates from.
- **Perfect loop:** Every periodic function completes whole cycles within the loop duration.

## 3. Design tokens

```json
{
  "color": {
    "mono": { "bg": "#0B0B0B", "fg": "#F4F1EA" },
    "cream": { "bg": "#F4F1EA", "fg": "#141414" },
    "vibrate": { "bg": "#101014", "a": "#FF3B30", "b": "#00E5FF" },
    "psych": ["#FF2E88", "#FFD400", "#00C2FF", "#7B2CFF"]
  },
  "geometry": {
    "rings": 28,
    "gridN": 18,
    "strokePx": [2, 10],
    "phaseK": 0.35,
    "amplitudePx": 24,
    "twistDeg": 45
  },
  "loop": { "duration_s": 4, "cycles": 1, "fps": 60 },
  "type": {
    "display": "'Unbounded', 'Archivo Black', sans-serif",
    "weight": 700,
    "sizes_px_1080": { "word": 120, "small": 22 },
    "rule": "type only as a small ident or a single word, never over the dense pattern"
  },
  "easing": {
    "wave": "sine (cos(2πt + phase))",
    "pulse": "sin² for breathing",
    "eased loop": "use (1 − cos(2πt)) / 2 to ease at loop ends"
  }
}
```

## 4. Typography rules

1. Usually no type. The pattern is the content.
2. If you need a brand ident, set one word in a wide heavy face (Unbounded 700) at the center, on a solid disc that cuts through the pattern, or in a corner at small size.
3. Never put text directly over a dense moving pattern, because it vibrates and becomes unreadable.

## 5. Motion language

Every element is a function of `t ∈ [0, 1)` (loop progress) plus its own phase:

```
phase_i  = k · d_i                               (d_i = distance from center, normalised)
r_i(t)   = baseR_i + A · sin(2π t − phase_i)     (breathing rings)
θ_i(t)   = twist · sin(2π t − phase_i)           (twisting squares)
w_i(t)   = w0 · (0.5 + 0.5 · cos(2π t − phase_i)) (pulsing stroke widths)
```

Recipes:
- **Breathing tunnel:** Concentric rings with radius waves and alternating fills.
- **Twisting grid:** A grid of squares, each rotating by `θ_i`, so wave fronts rotate across the grid.
- **Moiré:** Two line or ring sets, one slightly scaled or rotated, sliding against each other.
- **Hypnotic eye:** Rings around an iris and pupil that scale with a sin² pulse, and an eyelid mask that "blinks" once per loop.
- **Dot wave:** A dot grid whose radius or position depends on `sin(2π t − k·d)`.

| Property | Typical value |
|---|---|
| Loop length | 3–6 s |
| Phase constant k | 0.2–0.6 cycles across the pattern |
| Amplitude | 10–30 px or 15–45° |
| Elements | 20–1,000 |

## 6. Transitions

- **Pattern morph:** Change one parameter (k, twist, ring count) smoothly, and the pattern turns into a new pattern.
- **Iris wipe:** A ring expands from the center, revealing the next pattern inside it.
- **Invert:** Swap the foreground and background on a beat.
- **Avoid:** Crossfades. Two dense patterns overlapping create mud.

## 7. Composition

- Use a perfectly centered radial symmetry, or a full-bleed grid.
- Square formats are ideal. For 9:16, extend the pattern vertically or use a tall tunnel.
- Leave a quiet center (a solid disc) if you need a logo.

## 8. Implementation

### 8.1 Remotion (TSX)

```tsx
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';

export const OpArt: React.FC<{rings?: number; k?: number; amp?: number}> = ({rings = 28, k = 0.35, amp = 24}) => {
  const frame = useCurrentFrame();
  const {width, height, durationInFrames} = useVideoConfig();
  const t = (frame % durationInFrames) / durationInFrames;          // perfect loop: 0 → 1
  const cx = width / 2, cy = height / 2, maxR = Math.hypot(cx, cy);
  return (
    <AbsoluteFill style={{backgroundColor: '#0B0B0B'}}>
      <svg width={width} height={height}>
        {Array.from({length: rings}, (_, j) => {
          const i = rings - 1 - j;                                    // draw outer → inner
          const d = i / rings;
          const r = (d * maxR) + amp * Math.sin(2 * Math.PI * (t - k * d));
          return <circle key={i} cx={cx} cy={cy} r={Math.max(0, r)} fill={i % 2 ? '#0B0B0B' : '#F4F1EA'} />;
        })}
        {/* Twisting square grid overlay, clipped to the center disc */}
        <clipPath id="disc"><circle cx={cx} cy={cy} r={maxR * 0.28} /></clipPath>
        <g clipPath="url(#disc)">
          <rect x={0} y={0} width={width} height={height} fill="#0B0B0B" />
          {Array.from({length: 18 * 18}, (_, n) => {
            const gx = n % 18, gy = Math.floor(n / 18), s = width / 18;
            const x = gx * s + s / 2, y = gy * s + s / 2;
            const dd = Math.hypot(x - cx, y - cy) / maxR;
            const th = 45 * Math.sin(2 * Math.PI * (t - 1.2 * dd));
            return <rect key={n} x={x - s * 0.3} y={y - s * 0.3} width={s * 0.6} height={s * 0.6} fill="#F4F1EA"
              transform={`rotate(${th} ${x} ${y})`} />;
          })}
        </g>
      </svg>
    </AbsoluteFill>
  );
};
```

Set the composition's `durationInFrames` to exactly one loop (e.g. 240 at 60 fps), and the last frame flows into the first.

### 8.2 HyperFrames (HTML + GSAP)

```html
<div id="stage" data-composition-id="opart" data-start="0" data-width="1080" data-height="1080" style="background:#0B0B0B">
  <canvas id="cv" class="clip" data-start="0" data-duration="4" data-track-index="0" width="1080" height="1080"></canvas>
</div>
<style>#cv{position:absolute;inset:0;width:100%;height:100%}</style>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js"></script>
<script>
  const W = 1080, H = 1080, cx = W / 2, cy = H / 2, MAXR = Math.hypot(cx, cy), RINGS = 28, K = 0.35, AMP = 24, N = 18;
  const g = document.getElementById('cv').getContext('2d');
  const TAU = Math.PI * 2;
  const draw = (t) => {                                   // t in [0, 1): one loop
    g.fillStyle = '#0B0B0B'; g.fillRect(0, 0, W, H);
    for (let i = RINGS - 1; i >= 0; i--) {
      const d = i / RINGS, r = d * MAXR + AMP * Math.sin(TAU * (t - K * d));
      g.beginPath(); g.arc(cx, cy, Math.max(0, r), 0, TAU); g.fillStyle = i % 2 ? '#0B0B0B' : '#F4F1EA'; g.fill();
    }
    // Hypnotic eye: twisting squares inside a central disc
    g.save(); g.beginPath(); g.arc(cx, cy, MAXR * 0.28, 0, TAU); g.clip();
    g.fillStyle = '#0B0B0B'; g.fillRect(0, 0, W, H); g.fillStyle = '#F4F1EA';
    const s = W / N;
    for (let gy = 0; gy < N; gy++) for (let gx = 0; gx < N; gx++) {
      const x = gx * s + s / 2, y = gy * s + s / 2, dd = Math.hypot(x - cx, y - cy) / MAXR;
      g.save(); g.translate(x, y); g.rotate((Math.PI / 4) * Math.sin(TAU * (t - 1.2 * dd))); g.fillRect(-s * 0.3, -s * 0.3, s * 0.6, s * 0.6); g.restore();
    }
    g.restore();
    // Pupil
    const pr = 46 + 10 * Math.pow(Math.sin(Math.PI * t), 2);
    g.beginPath(); g.arc(cx, cy, pr, 0, TAU); g.fillStyle = '#FF3B30'; g.fill();
  };
  const loop = {t: 0};
  const tl = gsap.timeline({paused: true});
  tl.to(loop, {t: 1, duration: 4, ease: 'none', onUpdate: () => draw(loop.t % 1)}, 0);
  window.__timelines = window.__timelines || {};
  window.__timelines.opart = tl;
  draw(0);
</script>
```

### 8.3 Claude Motion (prompt brief)

```
Style: Op-Art & Hypnotic Geometry. 1:1, 4 s perfect loop, ident for <brand/event>, plays as a looping social post and event screen.
Black #0B0B0B and cream #F4F1EA only, plus one tiny red #FF3B30 pupil at the center.
Pattern: 28 concentric alternating rings whose radii breathe with a sine wave that ripples outward (phase offset by distance from center); inside a central disc, an 18×18 grid of squares twists ±45° in a wave from the center — a "hypnotic eye".
Every motion completes exactly one cycle in 4 s so the last frame equals the first. Crisp vector edges, no glow, no texture, no gradients. No text over the pattern.
```

## 9. Do / Don't

**Do**
- Derive all motion from one loop variable `t` and per-element phase.
- Use high contrast and high repetition. The illusion needs density.
- Verify the loop: render frame 0 and frame N and compare them.

**Don't**
- Add glow, blur, gradients or noise. They kill the optical crispness.
- Use easing that doesn't loop, such as expo on a loop boundary.
- Put readable text over the pattern.
- Flash high-contrast patterns rapidly. Keep any strobing under 3 Hz (photosensitivity).

## 10. QA checklist

- [ ] The last frame flows seamlessly into the first
- [ ] Only 2–3 colors are used
- [ ] There is no flicker from aliasing (render at 2× and downscale if needed)
- [ ] Global brightness doesn't strobe faster than 3 Hz
