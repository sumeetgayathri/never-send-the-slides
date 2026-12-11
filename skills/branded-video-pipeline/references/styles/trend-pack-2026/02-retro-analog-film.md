---
id: retro-analog-film
name: Retro Analog Film (VHS / Super 8 / Grain)
aliases: [analog texture, film grain, VHS, camcorder, lo-fi, nostalgic]
energy: medium
explainer: false
best_for: [brand stories, music promos, lifestyle, fashion, throwback campaigns, documentary-style intros]
aspect_ratios: [16:9, 4:3, 9:16, 1:1]
typical_duration_s: [10, 30, 60]
fps: 24
frameworks: [remotion, hyperframes, claude-motion]
requires_shared_conventions: README.md#shared-conventions
---

# Retro Analog Film

![Retro Analog Film (VHS / Super 8 / Grain): still frame at 3 s](images/02-retro-analog-film.png)

*Screen grab: the frame at 3 s, rendered in headless Chrome from the HyperFrames example in this spec. The sunset photo is a generated placeholder for `photo.jpg`.*

**See it in the wild:**

- [Graphic Design Junction, “Video and Motion Creative Trends 2026”](https://graphicdesignjunction.com/2026/01/video-and-motion-creative-trends-2026/): see the “Retro Film Effect” section for grain, dust, scratches and faded VHS and Super 8 color in current work.

## 1. Summary

This style simulates imperfect physical media on top of clean digital layouts. It adds film grain, gate weave, dust, light leaks, faded color, and VHS tracking artifacts. In 2026 it shows up as a deliberate counterweight to glossy AI-generated imagery, because imperfection signals that a person made it. The core idea is that a clean design gets degraded with layered, procedural texture. The underlying layout stays readable.

## 2. Two sub-modes (pick one)

| Sub-mode | Look | Frame rate feel |
|---|---|---|
| **Film (Super 8 / 16mm)** | Warm, lifted blacks, organic grain, gate weave, burns, rounded vignette | 24 fps, or 12 fps "on twos" for texture |
| **VHS / Camcorder** | Cool-magenta cast, chroma bleed, scanlines, tracking bars, timestamp OSD | 30 fps (29.97 feel), interlace jitter |

## 3. Visual DNA

- **Grain:** Always on and animated every frame, at 6–12% opacity, using overlay or soft-light blending.
- **Color:** Lift the blacks to `#1A1612` or similar, compress the highlights, and add a warm (film) or magenta-teal (VHS) split tone. Desaturate by 15–30%.
- **Gate weave:** The whole frame jitters ±1–2 px on x and y, about every 2 frames, using seeded noise.
- **Flicker:** Global brightness varies ±3% per frame.
- **Dust and scratches:** Add 0–3 specks per frame and an occasional vertical scratch line lasting 2–6 frames.
- **Light leaks:** Use orange-red gradient blooms from the frame edge, 1–2 s long, at scene transitions.
- **VHS only:** Add RGB channel offset of 2–4 px, horizontal scanlines (2 px period, 8% opacity), a tracking band rolling bottom-to-top, and an OSD timestamp in a monospace font.

## 4. Design tokens

```json
{
  "color": {
    "film": { "bg": "#1A1612", "paper": "#EFE6D2", "fg": "#F3E9D7", "accent": "#E4572E", "accent2": "#F2A541", "shadowTint": "#2B3A42" },
    "vhs":  { "bg": "#0E0B14", "fg": "#E8E6F0", "accent": "#FF3EA5", "accent2": "#3EF2FF", "osd": "#FFFFFF" }
  },
  "type": {
    "display": "'DM Serif Display', 'Cooper', 'Recoleta', serif",
    "secondary": "'IBM Plex Mono', 'VT323', monospace",
    "displayWeight": 400,
    "letterSpacingDisplay": "-0.01em",
    "sizes_px_1080h": { "title": 140, "subtitle": 56, "osd": 40 }
  },
  "fx": {
    "grainOpacity": 0.09,
    "grainScale": 1.6,
    "weavePx": 1.5,
    "flickerAmp": 0.03,
    "vignette": 0.35,
    "chromaOffsetPx": 3,
    "scanlineOpacity": 0.08,
    "blur_px": 0.4
  },
  "timing_frames_24fps": { "fadeIn": 12, "titleHold": 48, "lightLeak": 30, "cut": 0 },
  "easing": {
    "default": "cubic-bezier(0.45, 0, 0.55, 1)",
    "filmPan": "linear",
    "settle": "cubic-bezier(0.25, 1, 0.5, 1)"
  }
}
```

## 5. Typography rules

1. **Film:** Use warm serifs (DM Serif Display, Fraunces, Recoleta) or 70s rounded faces (Cooper-like) in cream `#F3E9D7`, never pure white.
2. **VHS:** Use a monospace or bitmap face (VT323, IBM Plex Mono) for the OSD, such as `PLAY ▶ 00:01:23` or `JAN 14 1994`. Pair it with a bold italic sans for titles.
3. Text sits under the grain layer, so the texture affects the type too.
4. Add a 1 px soft glow (text-shadow 0 0 2px of the same color) to simulate halation.

## 6. Motion language

- **Slow and steady:** Use slow push-ins (scale 1.0 → 1.06 over 4–6 s, linear) and slow pans. Nothing snaps.
- **Titles:** Fade in over 12 frames with a slight blur of 4 px → 0 and a 1-frame flicker at the start. Hold long.
- **Step timing:** For a home-movie feel, quantize element motion to every 2nd frame with `Math.floor(frame/2)*2`. Effects stay per frame.
- **Burn-in and burn-out:** At scene ends, flash to an overexposed orange (brightness 2.5, saturation 1.5) over 6 frames, then cut.
- **VHS glitches:** Use them rarely. A tracking glitch lasting 4–8 frames should happen at most once every 5 s.

| Move | Duration | Easing |
|---|---|---|
| Title fade + deblur | 12–18 f | default |
| Push-in on photo | 96–144 f | linear |
| Light leak sweep | 24–36 f | sine in-out |
| Tracking glitch | 4–8 f | step / random |
| Burn-out | 6 f | ease-in |

## 7. Transitions

- **Film:** Use a light-leak flash, a burn-out to white-orange, a hard cut with a 2-frame white "splice" flash, or a film-roll-out (frame slides up with black frame lines).
- **VHS:** Use a tracking-glitch cut (horizontal displacement bands, RGB split), a channel-change static burst (4–6 frames of noise), or a rewind (fast reverse with scanline smear).
- **Avoid:** Clean digital wipes, slick 3D, and spring bounces.

## 8. Composition

- Center the layout or use classic thirds. Allow a 4:3 pillarbox inside 16:9 for authenticity.
- Add a vignette with a radial gradient from transparent at 55% to `rgba(0,0,0,0.35)` at 100%.
- Place the OSD in the top-left (`PLAY ▶`) and the bottom-right (date or timecode), with a 60 px inset.
- Photos and video should fill the frame. Imperfection reads better at full bleed.

## 9. Layer stack (top to bottom)

```
7  OSD / UI text (VHS only, not affected by grain)
6  Dust & scratches  (screen blend)
5  Grain             (overlay, animated per frame)
4  Light leak        (screen, intermittent)
3  Vignette          (multiply)
2  Color grade       (CSS filter on content wrapper: sepia/saturate/contrast/hue-rotate)
1  Content (photos, video, titles) + gate weave transform
0  Background
```

## 10. Implementation

### 10.1 Remotion (TSX)

```tsx
import {AbsoluteFill, useCurrentFrame, random, interpolate} from 'remotion';
import {noise2D} from '@remotion/noise';

// Procedural grain using an SVG turbulence filter whose seed changes each frame
export const Grain: React.FC<{opacity?: number}> = ({opacity = 0.09}) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{mixBlendMode: 'overlay', opacity, pointerEvents: 'none'}}>
      <svg width="100%" height="100%">
        <filter id={`g${frame}`}>
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={frame % 97} stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter={`url(#g${frame})`} />
      </svg>
    </AbsoluteFill>
  );
};

export const FilmLook: React.FC<{children: React.ReactNode}> = ({children}) => {
  const frame = useCurrentFrame();
  const wx = noise2D('wx', frame * 0.35, 0) * 1.5;
  const wy = noise2D('wy', 0, frame * 0.35) * 1.5;
  const flicker = 1 + (random(`f${frame}`) - 0.5) * 0.06;
  const leak = interpolate(frame % 180, [0, 15, 35], [0, 0.6, 0], {extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{backgroundColor: '#1A1612'}}>
      <AbsoluteFill style={{
        transform: `translate(${wx}px, ${wy}px)`,
        filter: `sepia(0.25) saturate(0.8) contrast(0.92) brightness(${flicker}) blur(0.4px)`,
      }}>{children}</AbsoluteFill>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,0.35) 100%)'}} />
      <AbsoluteFill style={{mixBlendMode: 'screen', opacity: leak,
        background: 'radial-gradient(circle at 100% 20%, #F2A541 0%, #E4572E 25%, transparent 60%)'}} />
      <Grain />
    </AbsoluteFill>
  );
};
```

VHS chroma split: render the content three times with `mixBlendMode: 'screen'`. Tint the copies with filters or color matrices to R, G, and B only, and offset R by `+3px` and B by `-3px` on x. A cheaper version is a `text-shadow: -3px 0 #FF3EA5, 3px 0 #3EF2FF` on titles.

Determinism: use `random(seed)` and `noise2D(seed, x, y)` from Remotion. Never use `Math.random()`.

### 10.2 HyperFrames (HTML + GSAP)

```html
<div id="stage" data-composition-id="retro" data-start="0" data-width="1920" data-height="1080">
  <div id="content" class="clip" data-start="0" data-duration="8" data-track-index="0">
    <img src="photo.jpg" id="photo" />
    <h1 id="title">Summer, 1987</h1>
  </div>
  <div id="vignette"></div>
  <canvas id="grain" width="960" height="540"></canvas>
</div>
<style>
  #stage{background:#1A1612;overflow:hidden}
  #content{position:absolute;inset:0;filter:sepia(.25) saturate(.8) contrast(.92) blur(.4px)}
  #photo{width:100%;height:100%;object-fit:cover}
  #title{position:absolute;left:0;right:0;bottom:140px;text-align:center;font:400 140px 'DM Serif Display',serif;color:#F3E9D7;text-shadow:0 0 2px #F3E9D7}
  #vignette{position:absolute;inset:0;background:radial-gradient(ellipse at center,transparent 55%,rgba(0,0,0,.35) 100%)}
  #grain{position:absolute;inset:0;width:100%;height:100%;mix-blend-mode:overlay;opacity:.09}
</style>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js"></script>
<script>
  // Seeded PRNG, so the same frame always gives the same pixels
  const rng = (s) => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const cv = document.getElementById('grain'), cx = cv.getContext('2d'), img = cx.createImageData(cv.width, cv.height);
  const drawGrain = (frame) => { const r = rng(frame + 1); for (let i = 0; i < img.data.length; i += 4) { const v = r() * 255; img.data[i] = img.data[i+1] = img.data[i+2] = v; img.data[i+3] = 255; } cx.putImageData(img, 0, 0); };

  const FPS = 24, state = { f: 0 };
  const tl = gsap.timeline({ paused: true });
  tl.fromTo('#photo', { scale: 1 }, { scale: 1.06, duration: 8, ease: 'none' }, 0)
    .fromTo('#title', { opacity: 0, filter: 'blur(4px)' }, { opacity: 1, filter: 'blur(0px)', duration: 0.6, ease: 'sine.inOut' }, 0.5)
    .to(state, { f: 8 * FPS, duration: 8, ease: 'none', onUpdate: () => {
        const f = Math.round(state.f); drawGrain(f);
        const r = rng(f * 7 + 3); gsap.set('#content', { x: (r() - .5) * 3, y: (r() - .5) * 3 });
      } }, 0);
  window.__timelines = window.__timelines || {};
  window.__timelines.retro = tl;
</script>
```

The grain and weave are derived from the timeline's own progress (`state.f`), so seeking to any frame always reproduces the same result.

### 10.3 Claude Motion (prompt brief)

```
Style: Retro Analog Film, sub-mode FILM (Super 8). 16:9, 30 s, warm nostalgic brand story.
Grade: lifted blacks (#1A1612), cream text #F3E9D7, desaturate ~20%, warm split-tone, vignette 35%.
Texture on every frame: animated grain ~9% overlay, gate weave ±1.5px, brightness flicker ±3%, occasional dust.
Type: DM Serif Display for titles, fade + de-blur in over 0.5 s, long holds. Captions in IBM Plex Mono.
Motion: slow linear push-ins on photos (scale 1.00→1.06 over 5 s). No springs, no bounces.
Transitions: light-leak flashes (orange→red, ~1 s) and burn-outs between scenes.
Content: <photos / lines of copy in order>.
```

## 11. Do / Don't

**Do**
- Keep texture subtle enough that body text stays crisp. Use grain ≤ 12% and blur ≤ 0.5 px.
- Animate the grain every frame. Static grain looks like a dirty screen.
- Commit to one era (film *or* VHS). Mixing them reads as confused.

**Don't**
- Use pure white `#FFFFFF` or pure black `#000000` in the Film mode.
- Glitch constantly. Artifacts are seasoning.
- Use modern UI elements (rounded cards, glass) in this style.
- Use `Math.random()` or wall-clock time, because the render becomes non-deterministic.

## 12. QA checklist

- [ ] Grain changes every frame and is identical across two renders
- [ ] Titles meet a 4.5:1 contrast ratio against the background after the grade
- [ ] There are no more than 1 glitch or leak event per 5 s
- [ ] The palette contains no pure white or black (Film mode)
