---
id: risograph-print
name: Risograph Print
aliases: [riso, spot-ink poster, screenprint motion, halftone print animation, zine motion, overprint style]
energy: medium
explainer: casual
best_for: [music and culture stories, editorial explainers, event promos, zines and indie brands, "how it works" pieces that should feel handmade]
aspect_ratios: [16:9, 4:5, 9:16, 1:1]
typical_duration_s: [10, 30, 60]
fps: 30
frameworks: [remotion, hyperframes, claude-motion]
requires_shared_conventions: README.md#shared-conventions
---

# Risograph Print

![Risograph Print: still frame at 4.2 s](images/21-risograph-print.png)

*Screen grab: the frame at 4.2 s, rendered in headless Chrome from the HyperFrames example in this spec.*

**See it in the wild:**

- [It's Nice That, “Hiromu Oka reveals the process of making a Risograph animation”](https://www.itsnicethat.com/articles/hiromu-oka-animation-130422): a broadcast intro built from hundreds of scanned Riso prints.

## 1. Summary

A printed poster that moves. Two to four semi-transparent **spot inks** sit on warm uncoated paper. Each ink is its own **plate** with its own halftone screen, and each plate is a hair out of registration with the others. Where inks overlap they **overprint** into a darker third color. The motion is smooth and editorial: plates slide, masks reveal, halftone densities change as objects change state, and big ink shapes become wipes. It reads as handmade and warm, but the explanation stays clear, because recognizable forms always come before print texture.

The key idea for implementation is **separation, not filters**. You build the frame as several coverage masks, one per ink, and composite them over paper with `multiply`. You do not draw a polished illustration and then lay a grain or halftone overlay on top of it.

## 2. Visual DNA

- **Paper:** Warm uncoated stock (`#F4EBD8`) with fine, stable fiber and speckle. Paper is an active color, so leave plenty of it showing.
- **Spot inks:** 2–4 per composition from a fixed set (cobalt, vermilion, fluorescent pink, sunflower, sea green, navy), plus an optional near-black key plate for fine text.
- **Overprint:** Overlapping inks darken (multiply). Cobalt over sunflower gives a deep green and vermilion over cobalt gives aubergine. Use these mixes deliberately for shadows and emphasis.
- **Halftones:** Midtones are dot screens with variable dot radius. Each plate uses a different screen angle (e.g. 15°, 45°, 75°). Solids stay unscreened, so you get bold solids next to dotted midtones.
- **Misregistration:** Each plate has a small, fixed offset of 1–4 px. It is stable within a scene and only changes at a designed print "jolt".
- **Ink texture:** Large solids have soft, low-frequency density variation (slight ink starvation). Edges are lightly imperfect.
- **Type:** Heavy, condensed or grotesque display type printed as an ink plate. Small labels go on a sharp key plate so they stay readable.

## 3. Design tokens

```json
{
  "paper": { "stock": "#F4EBD8", "speckle": "rgba(60,40,20,0.06)", "fiber": "rgba(120,90,50,0.05)" },
  "inks": {
    "navy": "#20314F",
    "cobalt": "#315BC9",
    "vermilion": "#EF5146",
    "pink": "#F45AA1",
    "sunflower": "#E8B83C",
    "seaGreen": "#299B8C",
    "key": "#22262C"
  },
  "palettes": {
    "classic": ["cobalt", "vermilion", "sunflower", "key"],
    "pop": ["pink", "cobalt", "sunflower"],
    "calm": ["seaGreen", "navy", "vermilion"]
  },
  "plates": {
    "screenAnglesDeg": [15, 45, 75, 0],
    "cellPx_1080p": 10,
    "dotRadiusRange": [0.8, 5.2],
    "registrationOffsetPx": [[3, -2], [-2, 1], [2, 2], [0, 0]],
    "composite": "multiply"
  },
  "type": {
    "display": "'Archivo Black', 'Bricolage Grotesque', 'Anton', sans-serif",
    "label": "'Inter', sans-serif",
    "labelWeight": 600,
    "sizes_px_1080h": { "hero": 200, "title": 140, "label": 28 },
    "tracking": { "display": "-0.02em", "label": "0.12em" }
  },
  "timing_s": { "plateIn": 0.6, "plateStagger": 0.12, "maskReveal": 0.7, "printJolt": 0.08, "hold": 1.5 },
  "easing": {
    "slide": "cubic-bezier(0.22, 1, 0.36, 1)",
    "wipe": "cubic-bezier(0.65, 0, 0.35, 1)",
    "jolt": "steps(2)"
  }
}
```

## 4. Typography rules

1. **Display type is an ink plate.** Set it big and heavy, and print it in one spot ink. A second ink can overprint part of it for emphasis.
2. **Labels go on the key plate.** Small text uses the near-black key ink with zero registration offset, so it never fringes.
3. **Keep labels short.** Halftone dots eat small text. Use 1–4 word labels, at least 24 px at 1080p.
4. **Reveal words with masks** (a clip rect or a stencil that widens), timed with the illustration next to them. Avoid letter-by-letter gymnastics.
5. Use asymmetric editorial grids instead of centered headers on every scene.

## 5. Motion language

Motion is **smooth**. The print look must not become a choppy stop-motion cadence. Imperfection is limited to short, designed moments.

| Behavior | How | Timing |
|---|---|---|
| Plate entrance | Each ink plate of an object slides or scales in, staggered, so you briefly see the print construction | 0.6 s, stagger 0.12 s, slide ease |
| Mask reveal | A screened form appears through a growing clip path or stencil | 0.5–0.8 s, wipe ease |
| Tone change | A halftone's dot radius grows or shrinks as an object changes state (e.g. heating up) | 0.4–1.0 s |
| Print jolt | All plate offsets snap to new values for one beat, at a cut | 2–3 frames |
| Ink wipe | A huge solid ink shape sweeps across and becomes the next background | 0.6–0.9 s |
| Path to diagram | A printed line extends into an arrow or route that leads to the next scene | 0.8 s |
| Overprint reveal | A second ink slides over the first, and the overlap reveals a hidden detail in the mixed color | 0.6 s |

Rules:
- **Ink travels with its object.** When an object moves, its dots move with it in local coordinates. Dots never swim across a still shape, and grain never shimmers independently of the paper.
- **Paper is anchored.** It moves only when the whole sheet moves in a transition, and then all plates move with it.
- **Overlap actions.** A diagram expands while a callout arrives and the camera starts reframing. Avoid "one thing appears, stops, the next appears".
- Aim for about 12–18 meaningful visual developments in a 30 s piece.

## 6. Transitions

- **Ink-layer wipe:** A full-bleed swatch of one ink sweeps across and then becomes an object in the next scene.
- **Stencil aperture:** A circle or shape opening widens to reveal the mechanism inside.
- **Plate split:** The plates of one composition slide apart in different directions, and the next composition's plates slide in.
- **Print jolt cut:** A hard cut with a 2-frame registration jolt.
- **Avoid:** Cross-dissolves (they muddy the inks), and morphing unrelated shapes into blobs.

## 7. Composition

- Use poster-like compositions with oversized, edge-cropped subjects, asymmetric grids and hard-edged callouts.
- Each scene has one focal point and 2–4 secondary details.
- Make each scene visually distinct, while keeping the same inks, type and finish across all of them.
- Keep safe margins, and make sure no moving object covers a callout while it's being read.

## 8. Implementation

### 8.1 Remotion (TSX)

SVG gives you halftone `<pattern>`s, per-plate `<g>` groups with `mix-blend-mode: multiply`, and offset transforms for registration.

```tsx
import {AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, Easing} from 'remotion';

const INK = {cobalt: '#315BC9', vermilion: '#EF5146', sun: '#E8B83C', key: '#22262C'};
const OFF: Record<string, [number, number]> = {sun: [3, -2], cobalt: [-2, 1], vermilion: [2, 2], key: [0, 0]};
const SLIDE = Easing.bezier(0.22, 1, 0.36, 1);
const c = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

// Halftone screen: one dot per cell, rotated per plate.
const Screen: React.FC<{id: string; ink: string; r: number; angle: number; cell?: number}> = ({id, ink, r, angle, cell = 10}) => (
  <pattern id={id} width={cell} height={cell} patternUnits="userSpaceOnUse" patternTransform={`rotate(${angle})`}>
    <circle cx={cell / 2} cy={cell / 2} r={r} fill={ink} />
  </pattern>
);

const Plate: React.FC<{ink: keyof typeof INK; children: React.ReactNode}> = ({ink, children}) => (
  <g style={{mixBlendMode: 'multiply'}} transform={`translate(${OFF[ink][0]} ${OFF[ink][1]})`}>{children}</g>
);

export const RisoRecord: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();
  const t = frame / fps;
  const sun = interpolate(t, [0, 1], [0, 1], {...c, easing: SLIDE});
  const recX = 1300 + 900 * (1 - interpolate(t, [0.3, 1.3], [0, 1], {...c, easing: SLIDE}));
  const spin = t * 360 * 0.55;                                   // 33⅓ rpm
  const reveal = interpolate(t, [0.8, 1.6], [0, 1], {...c, easing: SLIDE});
  const wave = interpolate(t, [2.4, 4], [0, 1], {...c, easing: SLIDE});
  const wavePts = Array.from({length: 90}, (_, i) => {
    const x = 950 - i * 9.4 * wave;
    return `${x},${540 + Math.sin(i * 0.55 - t * 8) * 40 * Math.sin((i / 90) * Math.PI)}`;
  }).join(' ');
  return (
    <AbsoluteFill style={{backgroundColor: '#F4EBD8'}}>
      <svg width={width} height={height}>
        <defs>
          <Screen id="sunDots" ink={INK.sun} r={4.2} angle={15} />
          <Screen id="redDots" ink={INK.vermilion} r={2.6} angle={75} />
          <clipPath id="title"><rect x={100} y={80} width={800 * reveal} height={360} /></clipPath>
        </defs>
        <Plate ink="sun"><circle cx={1300} cy={540} r={430 * sun} fill="url(#sunDots)" /></Plate>
        <Plate ink="vermilion">
          <circle cx={recX + 24} cy={566} r={360} fill="url(#redDots)" />
          <circle cx={recX} cy={540} r={110} fill={INK.vermilion} />
          <polyline points={wavePts} fill="none" stroke={INK.vermilion} strokeWidth={10} strokeLinecap="round" />
          <text x={110} y={820} fontFamily="Archivo Black" fontSize={220} fill={INK.vermilion} opacity={interpolate(t, [2.6, 3], [0, 1], c)}>SINGS</text>
        </Plate>
        <Plate ink="cobalt">
          <circle cx={recX} cy={540} r={360} fill={INK.cobalt} />
          <g clipPath="url(#title)">
            <text x={110} y={250} fontFamily="Archivo Black" fontSize={140} fill={INK.cobalt}>HOW A</text>
            <text x={110} y={410} fontFamily="Archivo Black" fontSize={140} fill={INK.cobalt}>RECORD</text>
          </g>
        </Plate>
        <Plate ink="key">
          <g transform={`rotate(${spin} ${recX} 540)`}>
            {Array.from({length: 24}, (_, i) => <circle key={i} cx={recX} cy={540} r={140 + i * 9} fill="none" stroke={INK.key} strokeOpacity={0.5} strokeWidth={1.5} />)}
            <rect x={recX + 60} y={536} width={30} height={8} fill="#F4EBD8" />
          </g>
        </Plate>
      </svg>
    </AbsoluteFill>
  );
};
```

### 8.2 HyperFrames (HTML + GSAP)

A Canvas 2D ink engine: a cached paper texture, one offscreen canvas per plate, cached halftone patterns per ink and angle, and a `multiply` composite with fixed per-plate registration offsets.

```html
<div id="stage" data-composition-id="riso" data-start="0" data-width="1920" data-height="1080">
  <canvas id="cv" class="clip" data-start="0" data-duration="8" data-track-index="0" width="1920" height="1080"></canvas>
</div>
<style>#stage{background:#F4EBD8}#cv{position:absolute;inset:0}</style>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js"></script>
<script>
  const W = 1920, H = 1080, TAU = Math.PI * 2;
  const INK = {sun: '#E8B83C', cobalt: '#315BC9', red: '#EF5146', key: '#22262C'};
  const OFF = {sun: [3, -2], cobalt: [-2, 1], red: [2, 2], key: [0, 0]};          // fixed registration
  const mulberry32 = (a) => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const mk = (w = W, h = H) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
  const out = document.getElementById('cv').getContext('2d');

  // Paper: generated once, seeded
  const paper = mk(), pg = paper.getContext('2d'), rnd = mulberry32(7);
  pg.fillStyle = '#F4EBD8'; pg.fillRect(0, 0, W, H);
  for (let i = 0; i < 70000; i++) { pg.fillStyle = `rgba(70,50,25,${0.03 + rnd() * 0.05})`; pg.fillRect(rnd() * W, rnd() * H, 1 + rnd() * 1.5, 1); }
  for (let i = 0; i < 900; i++) { pg.strokeStyle = 'rgba(120,90,50,0.05)'; pg.beginPath(); const x = rnd() * W, y = rnd() * H, a = rnd() * TAU; pg.moveTo(x, y); pg.lineTo(x + Math.cos(a) * 18, y + Math.sin(a) * 18); pg.stroke(); }

  // Halftone screens, cached per ink/radius/angle
  const screens = {};
  const screen = (ink, r, angleDeg, cell = 10) => {
    const k = ink + r + angleDeg; if (screens[k]) return screens[k];
    const tile = mk(cell, cell), tg = tile.getContext('2d');
    tg.fillStyle = ink; tg.beginPath(); tg.arc(cell / 2, cell / 2, r, 0, TAU); tg.fill();
    const p = out.createPattern(tile, 'repeat'); p.setTransform(new DOMMatrix().rotate(angleDeg));
    return (screens[k] = p);
  };

  // One offscreen surface per plate
  const plates = {sun: mk(), cobalt: mk(), red: mk(), key: mk()};
  const clamp01 = (x) => Math.min(1, Math.max(0, x));
  const easeOut = (x) => 1 - Math.pow(1 - clamp01(x), 3);

  const draw = (t) => {
    for (const k in plates) plates[k].getContext('2d').clearRect(0, 0, W, H);
    const S = plates.sun.getContext('2d'), C = plates.cobalt.getContext('2d'), R = plates.red.getContext('2d'), K = plates.key.getContext('2d');
    const recX = 1300 + 900 * (1 - easeOut((t - 0.3) / 1.0)), spin = t * TAU * 0.55;

    // Sunflower plate: halftone sun behind the record
    S.fillStyle = screen(INK.sun, 4.2, 15); S.beginPath(); S.arc(1300, 540, 430 * easeOut(t / 1.0), 0, TAU); S.fill();
    // Wave band printed in screened sunflower
    S.fillStyle = screen(INK.sun, 3, 15); S.fillRect(120, 470, 830 * easeOut((t - 2.2) / 1.2), 140);

    // Cobalt plate: record disc + title revealed by a mask
    C.fillStyle = INK.cobalt; C.beginPath(); C.arc(recX, 540, 360, 0, TAU); C.fill();
    C.save(); C.beginPath(); C.rect(100, 80, 820 * easeOut((t - 0.8) / 0.8), 360); C.clip();
    C.font = '140px "Archivo Black"'; C.fillText('HOW A', 110, 250); C.fillText('RECORD', 110, 410); C.restore();

    // Vermilion plate: halftone shadow, label, sound wave, SINGS
    R.fillStyle = screen(INK.red, 2.6, 75); R.beginPath(); R.arc(recX + 24, 566, 360, 0, TAU); R.fill();
    R.fillStyle = INK.red; R.beginPath(); R.arc(recX, 540, 110, 0, TAU); R.fill();
    const wv = easeOut((t - 2.4) / 1.6);
    R.strokeStyle = INK.red; R.lineWidth = 10; R.lineCap = 'round'; R.beginPath();
    for (let i = 0; i <= 90; i++) { const x = 950 - i * 9.2 * wv, y = 540 + Math.sin(i * 0.55 - t * 8) * 46 * Math.sin(i / 90 * Math.PI); i ? R.lineTo(x, y) : R.moveTo(x, y); }
    R.stroke();
    R.save(); R.globalAlpha = clamp01((t - 2.6) / 0.4); R.font = '220px "Archivo Black"'; R.fillText('SINGS', 110, 830 + 30 * (1 - easeOut((t - 2.6) / 0.6))); R.restore();

    // Key plate: grooves, label notch, tonearm and labels (zero offset, so it stays sharp)
    K.save(); K.translate(recX, 540); K.rotate(spin);
    K.strokeStyle = 'rgba(34,38,44,0.55)'; K.lineWidth = 1.5;
    for (let r = 140; r < 356; r += 9) { K.beginPath(); K.arc(0, 0, r, 0, TAU); K.stroke(); }
    K.fillStyle = '#F4EBD8'; K.fillRect(60, -4, 34, 8); K.beginPath(); K.arc(0, 0, 9, 0, TAU); K.fill();
    K.restore();
    const arm = (-28 + 28 * easeOut((t - 1.6) / 0.8)) * Math.PI / 180;
    K.save(); K.translate(1760, 170); K.rotate(arm);
    K.strokeStyle = INK.key; K.lineWidth = 14; K.lineCap = 'round'; K.beginPath(); K.moveTo(0, 0); K.lineTo(-190, 330); K.stroke();
    K.fillStyle = INK.key; K.beginPath(); K.arc(0, 0, 34, 0, TAU); K.fill(); K.fillRect(-222, 316, 54, 30); K.restore();
    K.fillStyle = INK.key; K.font = '600 28px Inter'; K.letterSpacing = '3px';
    ['01 GROOVE', '02 STYLUS', '03 SIGNAL', '04 SPEAKER'].forEach((s, i) => { K.globalAlpha = clamp01((t - 3 - i * 0.25) / 0.3); K.fillText(s, 120 + i * 290, 990); });
    K.globalAlpha = 1;

    // Composite: paper, then each plate multiplied with its registration offset
    out.globalCompositeOperation = 'source-over'; out.drawImage(paper, 0, 0);
    out.globalCompositeOperation = 'multiply';
    for (const k of ['sun', 'cobalt', 'red', 'key']) out.drawImage(plates[k], OFF[k][0], OFF[k][1]);
    out.globalCompositeOperation = 'source-over';
  };

  const p = {t: 0};
  const tl = gsap.timeline({paused: true});
  tl.to(p, {t: 8, duration: 8, ease: 'none', onUpdate: () => draw(p.t)}, 0);
  window.__timelines = window.__timelines || {};
  window.__timelines.riso = tl;
  document.fonts.ready.then(() => draw(0));
</script>
```

### 8.3 Claude Motion (prompt brief)

```
Style: Risograph Print. 16:9, 30 s explainer on "<topic>" for <audience>, plays on YouTube and Instagram.
Warm uncoated paper #F4EBD8 with fine, stable fiber texture. Inks: cobalt #315BC9, vermilion #EF5146, sunflower #E8B83C, plus a near-black key #22262C for small labels. Max 3 colour inks per scene.
Build each frame as separate ink plates composited with multiply: overlaps darken into mixed colours. Each plate has its own halftone screen angle (15°/45°/75°) and a fixed 1–3 px registration offset. Solids stay solid; midtones are dot screens. Labels on the key plate stay sharp.
Motion is smooth (no stop-motion stutter): plates slide in staggered 0.12 s, words reveal through masks, halftone dot size changes as objects change state, a huge ink swatch wipes into the next scene. One 2-frame "print jolt" of registration only at hard cuts.
Heavy display type (Archivo Black) printed as an ink. Short labels, at least 24 px. 12–18 meaningful visual developments; each transition should teach (split = separation, path = transfer).
```

## 9. Do / Don't

**Do**
- Build plates as separate coverage masks and composite them with multiply.
- Cache the paper, halftone tiles and static plates. Animate geometry, masks and transforms.
- Keep registration offsets fixed per scene.
- Protect legibility: key plate for labels, simplify the print treatment if a subject stops being recognizable.

**Don't**
- Put a grain or halftone filter over a glossy illustration.
- Re-randomize offsets, dots or grain each frame (`Math.random()` in the render loop).
- Use more than four inks, gradients, glows, bevels or 3D shading.
- Fake stop-motion stutter across the whole piece.
- Let overlaps go muddy so shapes lose their meaning.

## 10. QA checklist

- [ ] Every ink is a separate plate, and overlaps show a real overprint mix
- [ ] Halftone dots move with their objects and never crawl
- [ ] Registration offsets are stable, except at designed jolts
- [ ] All labels are readable at phone size
- [ ] No more than four inks in any scene
- [ ] Rendering the same timestamp twice gives an identical frame
