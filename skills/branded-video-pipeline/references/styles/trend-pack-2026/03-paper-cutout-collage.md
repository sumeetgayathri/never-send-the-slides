---
id: paper-cutout-collage
name: Paper Cutout & Mixed-Media Collage
aliases: [torn paper, cutout craft, stop-motion collage, zine collage, mixed media]
energy: medium-high
explainer: false
best_for: [explainers with personality, editorial social, culture/music, nonprofit storytelling, playful brand ads]
aspect_ratios: [9:16, 1:1, 16:9]
typical_duration_s: [10, 20, 45]
fps: 24 (motion stepped at 12)
frameworks: [remotion, hyperframes, claude-motion]
requires_shared_conventions: README.md#shared-conventions
---

# Paper Cutout & Mixed-Media Collage

![Paper Cutout & Mixed-Media Collage: still frame at 1.5 s](images/03-paper-cutout-collage.png)

*Screen grab: the frame at 1.5 s, rendered in headless Chrome from the HyperFrames example in this spec. The halftone figure is a generated placeholder for `person.png`.*

**See it in the wild:**

- [Julia Grey, collage animation on Dribbble](https://dribbble.com/juliamarygrey): cut-out photo collage motion, including a collage-animation music video.

## 1. Summary

The frame is built from cut-out photos, torn paper shapes, tape, stickers, halftone prints, and scribbled marks, layered like a physical collage board. Motion is choppy on purpose. Elements move "on twos" (12 fps steps at 24 fps) and pop in with a tiny rotation, as if placed by hand. In 2026 this is one of the strongest "human-made" signals in ad and social motion, and it pairs well with real photography cutouts.

## 2. Visual DNA

- **Paper surfaces:** Use off-white, kraft, and newsprint stocks with visible fiber texture. Edges are torn (irregular, with a white fibrous rim) or scissor-cut (clean but slightly wobbly).
- **Cutout photos:** Subjects are background-removed, with a 6–12 px white sticker border and a hard flat drop shadow.
- **Flat shadows:** Use offset hard shadows (`4px 6px 0 rgba(0,0,0,0.25)`), not soft blur shadows.
- **Tape and pins:** Semi-transparent masking tape strips (rotated ±10–30°) "hold" elements.
- **Halftone and risograph:** Images use halftone dots or a 2-color riso tint with slight misregistration (1–3 px).
- **Hand marks:** Marker circles, arrows, and underlines draw on in the same frame cadence.
- **Rotation:** Every element sits at a slight random angle of −6° to +6°. Nothing is perfectly straight.

## 3. Design tokens

```json
{
  "color": {
    "paperWhite": "#F4EFE6",
    "kraft": "#C8A27A",
    "newsprint": "#E6E1D3",
    "ink": "#1B1B1B",
    "risoPink": "#FF48B0",
    "risoBlue": "#0078BF",
    "risoYellow": "#FFE800",
    "tape": "rgba(240, 228, 196, 0.75)",
    "shadow": "rgba(0, 0, 0, 0.25)"
  },
  "type": {
    "display": "'Bricolage Grotesque', 'Rubik Mono One', 'Archivo Black', sans-serif",
    "ransomMix": ["'Playfair Display' 900", "'Archivo Black'", "'Courier Prime' 700", "'Bebas Neue'"],
    "hand": "'Caveat', 'Permanent Marker', cursive",
    "sizes_px_1080w": { "title": 150, "label": 54, "hand": 64 }
  },
  "fx": {
    "stickerBorderPx": 10,
    "shadowOffsetPx": [4, 6],
    "rotationRangeDeg": 6,
    "risoMisregisterPx": 2,
    "paperGrainOpacity": 0.12
  },
  "timing": {
    "renderFps": 24,
    "motionStep": 2,
    "popInFrames": 6,
    "staggerFrames": 4,
    "holdFrames": 36,
    "boilIntervalFrames": 4
  },
  "easing": {
    "pop": "cubic-bezier(0.34, 1.56, 0.64, 1)",
    "slide": "cubic-bezier(0.22, 1, 0.36, 1)",
    "spring": { "damping": 10, "stiffness": 220, "mass": 0.5 }
  }
}
```

## 4. Typography rules

1. Headlines use a chunky grotesk (Bricolage Grotesque, Archivo Black) printed on paper strips. The text sits on a torn or cut paper rectangle, not on the background directly.
2. **Ransom-note mode** (use sparingly, for 1 headline per piece): each word or letter comes from a different font and color block, rotated ±4°.
3. Annotations use a handwriting font (Caveat, Permanent Marker) in ink or riso pink.
4. Keep body text minimal. Labels and captions only, ≤ 6 words.

## 5. Motion language

The rule that defines the style is that **positions are stepped and textures "boil"**.

- **Stepped motion:** Compute animation progress from `steppedFrame = Math.floor(frame / 2) * 2`, which updates position every 2nd frame at 24 fps.
- **Boil:** Every 4 frames, swap each element's micro-rotation (±0.6°) and offset (±1 px) using a seeded random. Hand-placed things never sit perfectly still.
- **Pop-in:** Scale 0.6 → 1.05 → 1.0 and rotation from `r+8°` to `r` over 6 frames, with overshoot.
- **Slide-in:** Elements slide in from off-frame along a slightly curved path and land with a 1-frame squash.
- **Peel-off exit:** Rotate 10–20°, translate up and off, or scaleY toward 0 from one edge, over 6–8 frames.
- **Stop-motion swap:** Replace an element with its next "pose" (a different cutout image) on a hard cut.

| Move | Duration (frames @24) | Notes |
|---|---|---|
| Pop-in | 6 | `pop` easing, stepped |
| Stagger between elements | 3–5 | Builds the collage piece by piece |
| Slide-in | 8–12 | `slide` easing, stepped |
| Draw-on marker | 10–16 | stroke-dashoffset, stepped |
| Hold | 30–48 | With boil running |
| Peel-off | 6–8 | Ease-in |

## 6. Transitions

- **Paper tear:** A torn paper sheet with an irregular edge (SVG path) slides across and covers the frame. The next scene is revealed as it slides off.
- **Stack swap:** A new paper sheet drops on top of the old scene (scale 1.1 → 1, plus a shadow), stepped.
- **Cut-out wipe:** A big cut-out shape (circle, star, blob) scales up from a point to fill the frame.
- **Avoid:** Smooth dissolves, motion blur, and glassy or 3D transitions.

## 7. Composition

- Build in layers: background paper, then large photo cutouts, then paper strips with type, then tape, stickers, and marks.
- Overlapping is required. Every element should overlap at least one other.
- Keep it asymmetrical, with a loose diagonal flow from top-left to bottom-right.
- Leave 15–25% of the background visible so it reads as a board, not a mess.
- On 9:16, stack vertically and keep the headline strip in the middle third.

## 8. Asset preparation

- Cut-out photos are PNGs with transparency. Add the white sticker border with stacked `drop-shadow(0 0 0 #fff)` filters or a pre-rendered outline.
- Make torn edges with an SVG `clipPath` built from a jagged polygon. Generate the points with seeded noise (see code).
- Use a paper texture as a tiled JPG (fiber/noise) at 10–15% multiply over flat colors.

## 9. Implementation

### 9.1 Remotion (TSX)

```tsx
import {AbsoluteFill, Img, useCurrentFrame, useVideoConfig, spring, random, staticFile} from 'remotion';

const step = (f: number, n = 2) => Math.floor(f / n) * n;

// Jagged torn-edge polygon, deterministic per seed
export const tornClip = (seed: string, jag = 0.025, points = 40) => {
  const top = Array.from({length: points + 1}, (_, i) => `${(i / points) * 100}% ${random(`${seed}t${i}`) * jag * 100}%`);
  const bot = Array.from({length: points + 1}, (_, i) => `${100 - (i / points) * 100}% ${100 - random(`${seed}b${i}`) * jag * 100}%`);
  return `polygon(${[...top, ...bot].join(',')})`;
};

export const CutoutPiece: React.FC<{
  src?: string; children?: React.ReactNode; x: number; y: number; w: number; delay: number; seed: string; torn?: boolean;
}> = ({src, children, x, y, w, delay, seed, torn}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const f = step(frame);
  const p = spring({frame: f - delay, fps, config: {damping: 10, stiffness: 220, mass: 0.5}});
  const baseRot = (random(seed) - 0.5) * 12;            // −6..+6°
  const boilKey = Math.floor(frame / 4);
  const boilR = (random(`${seed}r${boilKey}`) - 0.5) * 1.2;
  const boilX = (random(`${seed}x${boilKey}`) - 0.5) * 2;
  const rot = baseRot + (1 - p) * 8 + boilR;
  return (
    <div style={{
      position: 'absolute', left: x, top: y, width: w,
      transform: `translateX(${boilX}px) rotate(${rot}deg) scale(${0.6 + p * 0.4})`,
      opacity: p > 0.01 ? 1 : 0,
      filter: 'drop-shadow(4px 6px 0 rgba(0,0,0,0.25))',
    }}>
      <div style={{clipPath: torn ? tornClip(seed) : undefined, background: children ? '#F4EFE6' : undefined, padding: children ? '20px 32px' : 0}}>
        {src ? <Img src={staticFile(src)} style={{width: '100%', filter: 'drop-shadow(0 0 0 #fff) drop-shadow(0 0 5px #fff)'}} /> : children}
      </div>
    </div>
  );
};

export const Collage: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: '#E6E1D3'}}>
    <CutoutPiece src="person.png" x={120} y={300} w={700} delay={0} seed="a" />
    <CutoutPiece x={80} y={1100} w={900} delay={6} seed="b" torn>
      <div style={{font: '900 140px "Archivo Black"', color: '#1B1B1B', lineHeight: 0.9}}>MADE BY HAND</div>
    </CutoutPiece>
    <CutoutPiece x={620} y={240} w={300} delay={12} seed="c">
      <div style={{font: '700 60px Caveat', color: '#FF48B0'}}>since 2019!</div>
    </CutoutPiece>
  </AbsoluteFill>
);
```

### 9.2 HyperFrames (HTML + GSAP)

```html
<div id="stage" data-composition-id="collage" data-start="0" data-width="1080" data-height="1920" style="background:#E6E1D3;overflow:hidden">
  <img class="clip piece" data-start="0" data-duration="6" data-track-index="1" src="person.png" style="left:120px;top:300px;width:700px" data-rot="-4">
  <div class="clip piece strip" data-start="0.25" data-duration="5.75" data-track-index="2" style="left:80px;top:1100px" data-rot="3">MADE BY HAND</div>
  <div class="clip piece note" data-start="0.5" data-duration="5.5" data-track-index="3" style="left:620px;top:240px" data-rot="-6">since 2019!</div>
</div>
<style>
  .piece{position:absolute;filter:drop-shadow(4px 6px 0 rgba(0,0,0,.25))}
  .strip{background:#F4EFE6;padding:20px 32px;font:900 140px 'Archivo Black';line-height:.9;color:#1B1B1B}
  .note{font:700 60px Caveat;color:#FF48B0}
</style>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js"></script>
<script>
  // Stepped ease: quantizes any ease into 12 fps steps over its duration
  const stepped = (ease, dur, fps = 12) => { const n = Math.max(1, Math.round(dur * fps)); const e = gsap.parseEase(ease); return (t) => e(Math.floor(t * n) / n); };
  const tl = gsap.timeline({ paused: true });
  document.querySelectorAll('.piece').forEach((el) => {
    const r = parseFloat(el.dataset.rot), t = parseFloat(el.dataset.start);
    tl.fromTo(el, { scale: 0.6, rotation: r + 8, autoAlpha: 0 },
                  { scale: 1, rotation: r, autoAlpha: 1, duration: 0.25, ease: stepped('back.out(2)', 0.25) }, t);
    // Boil: tiny rotation jitter every 4 frames at 24 fps (~0.167 s), seeded by index
    for (let k = 0; k < 30; k++) tl.set(el, { rotation: r + Math.sin(k * 12.9898 + r) * 0.6 }, t + 0.3 + k * 0.167);
  });
  window.__timelines = window.__timelines || {};
  window.__timelines.collage = tl;
</script>
```

### 9.3 Claude Motion (prompt brief)

```
Style: Paper Cutout & Collage. 9:16, 20 s, playful but crafted.
Background: newsprint #E6E1D3 with paper grain. Elements: background-removed photo cutouts with white sticker border and hard flat shadow (4px 6px 0, 25% black), torn-paper headline strips (#F4EFE6), masking tape, marker scribbles in #FF48B0.
Every element slightly rotated (−6..+6°), overlapping. Motion stepped at 12 fps ("on twos"); elements pop in with a small overshoot and rotation, staggered ~4 frames; idle elements "boil" (tiny jitter every 4 frames).
Transitions: paper-tear wipe and new sheet dropping on top. No smooth dissolves, no motion blur.
Fonts: Archivo Black headlines, Caveat for handwritten notes.
Content: <scenes>.
```

## 10. Do / Don't

**Do**
- Step the motion and boil the holds. Those two rules make the style.
- Use real photography cutouts. Mixed media needs actual photos.
- Keep shadows hard and consistent in direction (light from the top-left).

**Don't**
- Use soft blurred drop shadows or glass effects.
- Align everything to a perfect grid with zero rotation.
- Use ransom-note type for body copy. It is unreadable.
- Animate smoothly at 24 or 30 fps. The result looks like cheap digital imitation.

## 11. QA checklist

- [ ] Positions change only on even frames
- [ ] Every element has a non-zero base rotation
- [ ] Shadows share the same offset direction
- [ ] Headline strips are readable within 1 s of landing

## 12. Explainer variant

These notes come from the style prompts in a Motion Graphics prompt builder that the skill's author reviewed on 2026-10-29. They add explainer-specific direction on top of this spec. Where they differ from the tokens above, treat them as an alternative preset, not a replacement.

- **Editorial paper palette:** warm cream `#F3EBDD`, charcoal `#243139`, terracotta `#C56B50`, mustard `#E8B65C`, sage `#8A9B7C`, dusty blue `#7C9DA5`, pale cardstock `#FFF8EB`.
- **Paper construction:** every object is several cut pieces with slightly imperfect edges, a fine *stable* fiber texture, a thin exposed paper edge, one consistent light direction and warm soft shadows. Aim for shallow physical depth, not 3D.
- **Paper-specific moves:** pieces assemble into an illustration; layers lift, fold, rotate and settle; strips unfold into connected diagrams; paper windows open to reveal details; stacked parts separate to expose a mechanism; labels ride on moving pieces; a foreground sheet passes across as a wipe.
- **Smooth with stop-motion accents:** camera, type, diagrams and transitions run at full frame rate. Apply stepped (12 poses/s) motion only to selected paper pieces, never to the whole film.
- **Editorial infographics in paper:** information cards, callouts on paper banners, process paths, layered charts and exploded views, built to look part of the paper world rather than pasted on top.
- **Density:** about 12–18 meaningful beats in a short piece; storyboard first, because each scene carries a lot of paper detail.
