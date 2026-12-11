---
id: cinematic-gradient-glow
name: Cinematic Gradient Glow (Aurora Titles & Light)
aliases: [aurora gradient, mesh gradient, cinematic title sequence, light rays, glow type, atmospheric opener]
energy: low (slow build to a peak)
explainer: false
best_for: [title sequences, event openers, keynote intros, brand idents, trailers, premium announcements]
aspect_ratios: [16:9, 2.39:1 letterbox, 9:16]
typical_duration_s: [6, 15, 30]
fps: 24
frameworks: [remotion, hyperframes, claude-motion]
requires_shared_conventions: README.md#shared-conventions
---

# Cinematic Gradient Glow

![Cinematic Gradient Glow (Aurora Titles & Light): still frame at 4 s](images/10-cinematic-gradient-glow.png)

*Screen grab: the frame at 4 s, rendered in headless Chrome from the HyperFrames example in this spec.*

**See it in the wild:**

- [Art of the Title, “Stranger Things” main title](https://www.artofthetitle.com/title/stranger-things): glowing letterforms drifting through darkness, with slow pacing and a long reveal.

## 1. Summary

This style is atmospheric and filmic. Deep dark backgrounds come alive with slowly shifting aurora or mesh gradients, volumetric light beams, and glowing type that resolves out of blur and darkness. It borrows from movie title sequences: slow pacing, long holds, letterboxing, light flares, and a dramatic build to a reveal. In 2026 it is the go-to for "this matters" moments such as keynote openers, idents, and trailers. It balances the faster, louder styles.

## 2. Visual DNA

- **Darkness first:** 70–90% of the frame is near-black. Light is precious and directed.
- **Aurora/mesh gradients:** 3–5 large blurred color fields (radius 600–1200 px, blur 120–200 px) drift and morph slowly.
- **Light:** Volumetric beams (rotated linear gradients with blur), anamorphic horizontal flares, and a soft bloom (glow) around bright type.
- **Type:** Wide-tracked, elegant titles (a thin sans or a refined serif) that glow slightly.
- **Grain:** Very fine 3–5% film grain to prevent banding in the gradients. This is required.
- **Letterbox:** Optional 2.39:1 black bars inside 16:9 for a cinematic feel.
- **Particles:** Optional sparse dust motes (20–60) floating slowly in the light.

## 3. Design tokens

```json
{
  "color": {
    "black": "#030307",
    "aurora": ["#3A1C71", "#7F5AF0", "#2CB1BC", "#FF8E53", "#D7263D"],
    "presets": {
      "nebula": ["#1B0B3B", "#5B2A86", "#9A4FF0", "#2EC4B6"],
      "ember":  ["#1A0505", "#7A1E0E", "#E2552A", "#FFC46B"],
      "glacier":["#020B16", "#0E3A5C", "#2F8FD8", "#BFE9FF"]
    },
    "title": "#F7F4EE",
    "glow": "rgba(255, 220, 180, 0.55)"
  },
  "type": {
    "display": "'Cormorant Garamond', 'Playfair Display', 'Instrument Serif', serif",
    "displayAlt": "'Inter', 'Manrope' weight 200-300, sans-serif",
    "titleWeight": 300,
    "letterSpacingTitle": "0.18em",
    "case": "uppercase for sans; sentence/title for serif",
    "sizes_px_1080h": { "title": 110, "subtitle": 30, "credit": 22 }
  },
  "fx": {
    "auroraBlurPx": 160,
    "bloomPx": [8, 24, 60],
    "grainOpacity": 0.04,
    "letterboxRatio": 2.39,
    "beamOpacity": 0.18,
    "flareWidthPct": 120
  },
  "timing_frames_24fps": {
    "fadeFromBlack": 36,
    "titleResolve": 48,
    "letterStagger": 2,
    "titleHold": 72,
    "auroraCycle": 480,
    "flareSweep": 30,
    "fadeToBlack": 24
  },
  "easing": {
    "resolve": "cubic-bezier(0.25, 0.1, 0.25, 1)",
    "slowInOut": "cubic-bezier(0.45, 0, 0.55, 1)",
    "expoOut": "cubic-bezier(0.16, 1, 0.3, 1)"
  }
}
```

## 4. Typography rules

1. Titles use either a refined high-contrast serif (Cormorant Garamond, Playfair Display) or an ultra-light wide-tracked sans (Inter 200, Manrope 200).
2. Sans titles have wide letter spacing (0.12–0.25em) and are uppercase. Serifs use normal tracking.
3. Title color is warm off-white `#F7F4EE`, with a layered glow: `text-shadow: 0 0 8px glow, 0 0 24px glow, 0 0 60px rgba(glow, .3)`.
4. Subtitles and credits are small (22–30 px) and wide-tracked, at 60% opacity.

## 5. Motion language

- **Fade from black:** Every piece opens from pure black. The aurora brightens over 1.5 s.
- **Title resolve:** Letters go from `blur(20px), opacity 0, letter-spacing +0.1em` to sharp, staggered 2 frames per letter from the center outward, over 2 s.
- **Tracking drift:** During the hold, letter spacing slowly increases (+0.02em over 3 s), so the title is never fully static.
- **Slow camera:** The whole scene scales from 1.0 to 1.05 over the full duration (linear).
- **Flare sweep:** As the title completes, an anamorphic horizontal flare (a thin, wide gradient line) sweeps across the frame in 1.25 s.
- **Aurora:** Color fields drift on sine paths with 15–25 s periods, with hue and opacity breathing ±10%.
- **Exit:** The title de-resolves into blur, or everything fades to black (1 s).

| Move | Duration | Easing |
|---|---|---|
| Fade from black | 1.5 s | slowInOut |
| Title resolve | 2 s (total, with stagger) | resolve |
| Title hold | 3 s+ | — |
| Flare sweep | 1.25 s | expoOut |
| Aurora cycle | 15–25 s | sine |
| Fade to black | 1 s | slowInOut |

## 6. Transitions

- **Fade through black** is the primary transition.
- **Light wipe:** A bright beam sweeps across and blows the frame out to warm white, then reveals the next scene.
- **Gradient morph:** The aurora palette shifts from one preset to another (e.g. nebula → ember) over 2–3 s while the title changes.
- **Avoid:** Hard cuts, bouncy springs, fast pans, and anything playful.

## 7. Composition

- Center the title, or place it on the lower third in letterbox mode.
- Keep the aurora's brightest area off-center (upper right or lower left), so the composition has tension and the title stays legible.
- Keep the title on the darkest part of the frame, or add a radial dark vignette behind it.
- In 9:16, stack the title vertically in the middle and let the aurora fill the top and bottom.

## 8. Implementation

### 8.1 Remotion (TSX)

```tsx
import {AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, Easing} from 'remotion';

const RESOLVE = Easing.bezier(0.25, 0.1, 0.25, 1);
const SLOW = Easing.bezier(0.45, 0, 0.55, 1);
const c = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

const Aurora: React.FC<{colors: string[]}> = ({colors}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  return (
    <AbsoluteFill style={{filter: 'blur(160px)', mixBlendMode: 'screen'}}>
      {colors.map((col, i) => {
        const x = 50 + 28 * Math.sin((t / (18 + i * 3)) * Math.PI * 2 + i * 1.3);
        const y = 45 + 22 * Math.cos((t / (21 + i * 2)) * Math.PI * 2 + i * 0.7);
        const s = 1 + 0.12 * Math.sin(t * 0.35 + i);
        return <div key={i} style={{position: 'absolute', left: `${x}%`, top: `${y}%`, width: 1000, height: 700,
          marginLeft: -500, marginTop: -350, borderRadius: '50%', background: col, opacity: 0.7, transform: `scale(${s})`}} />;
      })}
    </AbsoluteFill>
  );
};

const ResolveTitle: React.FC<{text: string; start: number}> = ({text, start}) => {
  const frame = useCurrentFrame();
  const chars = text.split('');
  const mid = (chars.length - 1) / 2;
  const drift = interpolate(frame, [start + 48, start + 120], [0, 0.02], c);
  return (
    <div style={{display: 'flex', font: '300 110px Inter', color: '#F7F4EE', letterSpacing: `${0.18 + drift}em`, textTransform: 'uppercase',
      textShadow: '0 0 8px rgba(255,220,180,.55), 0 0 24px rgba(255,220,180,.55), 0 0 60px rgba(255,220,180,.3)'}}>
      {chars.map((ch, i) => {
        const d = start + Math.abs(i - mid) * 2;
        const p = interpolate(frame, [d, d + 30], [0, 1], {...c, easing: RESOLVE});
        return <span key={i} style={{opacity: p, filter: `blur(${(1 - p) * 20}px)`, display: 'inline-block'}}>{ch === ' ' ? ' ' : ch}</span>;
      })}
    </div>
  );
};

const Flare: React.FC<{at: number}> = ({at}) => {
  const frame = useCurrentFrame();
  const x = interpolate(frame, [at, at + 30], [-60, 160], {...c, easing: Easing.bezier(0.16, 1, 0.3, 1)});
  const o = interpolate(frame, [at, at + 8, at + 30], [0, 1, 0], c);
  return <div style={{position: 'absolute', top: '50%', left: `${x - 60}%`, width: '120%', height: 3, marginTop: -1, opacity: o,
    background: 'linear-gradient(90deg, transparent, rgba(160,200,255,.9) 50%, transparent)', filter: 'blur(1px)',
    boxShadow: '0 0 30px 6px rgba(120,170,255,.35)'}} />;
};

export const CinematicOpener: React.FC = () => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const fadeIn = interpolate(frame, [0, 36], [0, 1], {...c, easing: SLOW});
  const fadeOut = interpolate(frame, [durationInFrames - 24, durationInFrames], [1, 0], {...c, easing: SLOW});
  const push = interpolate(frame, [0, durationInFrames], [1, 1.05]);
  return (
    <AbsoluteFill style={{backgroundColor: '#030307'}}>
      <AbsoluteFill style={{opacity: fadeIn * fadeOut, transform: `scale(${push})`}}>
        <Aurora colors={['#1B0B3B', '#5B2A86', '#9A4FF0', '#2EC4B6']} />
        <AbsoluteFill style={{background: 'radial-gradient(ellipse at center, rgba(3,3,7,.6) 0%, transparent 60%)'}} />
        <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
          <ResolveTitle text="The Next Horizon" start={30} />
        </AbsoluteFill>
        <Flare at={78} />
      </AbsoluteFill>
      {/* Letterbox 2.39:1 inside 1920x1080 → bars of 138 px */}
      <div style={{position: 'absolute', top: 0, left: 0, right: 0, height: 138, background: '#000'}} />
      <div style={{position: 'absolute', bottom: 0, left: 0, right: 0, height: 138, background: '#000'}} />
    </AbsoluteFill>
  );
};
```

Add a fine grain overlay (see `02-retro-analog-film.md` → `Grain`, at opacity 0.04) to prevent gradient banding in the encoded video. Render with a high CRF quality (`--crf 16`) for the same reason.

### 8.2 HyperFrames (HTML + GSAP)

```html
<div id="stage" data-composition-id="opener" data-start="0" data-width="1920" data-height="1080">
  <div id="scene" class="clip" data-start="0" data-duration="8" data-track-index="0">
    <div id="aurora"><i style="background:#1B0B3B"></i><i style="background:#5B2A86"></i><i style="background:#9A4FF0"></i><i style="background:#2EC4B6"></i></div>
    <h1 id="title">The Next Horizon</h1>
    <div id="flare"></div>
  </div>
  <div class="bar" style="top:0"></div><div class="bar" style="bottom:0"></div>
</div>
<style>
  #stage{background:#030307;overflow:hidden}
  #scene{position:absolute;inset:0;opacity:0}
  #aurora{position:absolute;inset:0;filter:blur(160px);mix-blend-mode:screen}
  #aurora i{position:absolute;width:1000px;height:700px;border-radius:50%;opacity:.7;left:calc(50% - 500px);top:calc(45% - 350px)}
  #title{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;margin:0;font:300 110px Inter,sans-serif;
    letter-spacing:.18em;text-transform:uppercase;color:#F7F4EE;text-shadow:0 0 8px rgba(255,220,180,.55),0 0 24px rgba(255,220,180,.55),0 0 60px rgba(255,220,180,.3)}
  #title span{display:inline-block}
  #flare{position:absolute;top:50%;left:-120%;width:120%;height:3px;background:linear-gradient(90deg,transparent,rgba(160,200,255,.9) 50%,transparent);box-shadow:0 0 30px 6px rgba(120,170,255,.35);opacity:0}
  .bar{position:absolute;left:0;right:0;height:138px;background:#000}
</style>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js"></script>
<script>
  const title = document.getElementById('title');
  title.innerHTML = [...title.textContent].map(ch => `<span>${ch === ' ' ? '&nbsp;' : ch}</span>`).join('');
  const spans = [...title.children], mid = (spans.length - 1) / 2;
  const tl = gsap.timeline({ paused: true });
  tl.to('#scene', { opacity: 1, duration: 1.5, ease: 'sine.inOut' }, 0)
    .fromTo('#scene', { scale: 1 }, { scale: 1.05, duration: 8, ease: 'none' }, 0);
  gsap.utils.toArray('#aurora i').forEach((b, i) => {
    tl.to(b, { x: 520 * Math.sin(i * 1.3 + 1), y: 230 * Math.cos(i * 0.7 + 1), scale: 1.12, duration: 8, ease: 'sine.inOut' }, 0);
  });
  spans.forEach((s, i) => {
    tl.fromTo(s, { opacity: 0, filter: 'blur(20px)' }, { opacity: 1, filter: 'blur(0px)', duration: 1.25, ease: 'power1.out' }, 1.25 + Math.abs(i - mid) * 0.083);
  });
  tl.to('#title', { letterSpacing: '0.20em', duration: 3, ease: 'none' }, 3.25)
    .to('#flare', { left: '100%', duration: 1.25, ease: 'expo.out' }, 3.25)
    .to('#flare', { keyframes: { opacity: [0, 1, 0] }, duration: 1.25 }, 3.25)
    .to('#scene', { opacity: 0, duration: 1, ease: 'sine.inOut' }, 7);
  window.__timelines = window.__timelines || {};
  window.__timelines.opener = tl;
</script>
```

### 8.3 Claude Motion (prompt brief)

```
Style: Cinematic Gradient Glow. 16:9 with 2.39:1 letterbox, 15 s keynote opener for <event>, plays on a large stage screen.
Open from pure black. Background: near-black #030307 with a slow aurora of 4 heavily blurred color fields (nebula preset: #1B0B3B, #5B2A86, #9A4FF0, #2EC4B6) drifting on 15–25 s cycles. Fine 4% grain.
Title "<TITLE>" in Inter 300 uppercase, letter-spacing 0.18em, warm white #F7F4EE with soft layered glow; letters resolve from blur(20px) center-outward over ~2 s, then tracking slowly widens.
When the title completes: one anamorphic blue-white flare sweeps horizontally. Whole scene slowly pushes in 5%.
Subtitle "<date · city>" 30 px, 60% opacity, appears 1 s after the title. End: fade to black over 1 s.
No hard cuts, no bounces.
```

## 9. Do / Don't

**Do**
- Let it breathe. The holds are long and the pacing is slow.
- Add grain to prevent banding, and export at high bitrate.
- Keep the title on a dark area and check its contrast against the brightest moment of the aurora.

**Don't**
- Use more than 5 aurora colors or fully saturated neon on large areas.
- Overdo the glow. Three shadow layers at most, or the type turns to mush.
- Use playful easing, overshoot, or quick cuts.
- Animate the aurora fast enough to be noticed as "moving". It should feel like it's breathing.

## 10. QA checklist

- [ ] The piece opens from and closes to black
- [ ] There is no visible gradient banding in the final encode
- [ ] The title stays legible at the brightest aurora moment
- [ ] The title holds sharp for at least 2 s
