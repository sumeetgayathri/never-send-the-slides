---
id: liquid-glass
name: Liquid Glass & Light Dispersion
aliases: [glassmorphism 2.0, frosted glass, translucent shapes, dispersion, refraction, prismatic]
energy: low-medium
explainer: true
best_for: [tech/product launches, app promos, premium brand idents, OS-style UI showcases, calm explainers]
aspect_ratios: [16:9, 9:16, 1:1]
typical_duration_s: [8, 15, 30]
fps: 60 (or 30)
frameworks: [remotion, hyperframes, claude-motion]
requires_shared_conventions: README.md#shared-conventions
---

# Liquid Glass & Light Dispersion

![Liquid Glass & Light Dispersion: still frame at 2 s](images/06-liquid-glass.png)

*Screen grab: the frame at 2 s, rendered in headless Chrome from the HyperFrames example in this spec.*

**See it in the wild:**

- [Apple Newsroom, “Apple introduces a delightful and elegant new software design”](https://www.apple.com/au/newsroom/2025/06/apple-introduces-a-delightful-and-elegant-new-software-design/): the Liquid Glass launch, with motion clips of the translucent, refractive UI.

## 1. Summary

Translucent, frosted, refractive shapes float over soft, colorful backgrounds. Light catches their edges as specular highlights, and colors disperse into subtle rainbow fringes. Motion is slow, fluid, and buoyant, like objects floating in viscous liquid. Since the "liquid glass" UI language went mainstream, this has become the default premium-tech look. Transparency and blur organize the space into layers, so it reads as depth without going full 3D.

## 2. Visual DNA

- **Glass panels:** Background blur (`backdrop-filter: blur(24–40px) saturate(160%)`), a translucent fill (`rgba(255,255,255,0.08–0.18)`), a 1 px inner border highlight, and a soft outer shadow.
- **Specular edge:** A bright gradient stroke on the top-left edge that fades by the bottom-right, plus an inner glow.
- **Dispersion:** Chromatic fringes (red/cyan offsets of 1–3 px) on glass edges or text behind the glass.
- **Background:** Slowly moving blurred color blobs (a mesh gradient) give the glass something to refract.
- **Shapes:** Pill-shaped panels, circles, and superellipse rounded rectangles (radius ≥ 28 px). No sharp corners.
- **Depth:** 2–4 layers that move at different parallax speeds.

## 3. Design tokens

```json
{
  "color": {
    "bgDeep": "#05060A",
    "blobs": ["#5B5BFF", "#00D4FF", "#FF5CA8", "#FFB86B"],
    "glassFill": "rgba(255,255,255,0.10)",
    "glassFillLight": "rgba(255,255,255,0.55)",
    "glassBorder": "rgba(255,255,255,0.35)",
    "specular": "rgba(255,255,255,0.9)",
    "fg": "#FFFFFF",
    "fgMuted": "rgba(255,255,255,0.65)"
  },
  "glass": {
    "blurPx": 32,
    "saturate": 1.6,
    "radiusPx": 36,
    "borderPx": 1,
    "shadow": "0 20px 60px rgba(0,0,0,0.35)",
    "innerHighlight": "inset 0 1px 0 rgba(255,255,255,0.45), inset 0 -1px 0 rgba(255,255,255,0.08)",
    "dispersionPx": 2
  },
  "type": {
    "display": "'SF Pro Display', 'Inter Display', 'Inter', sans-serif",
    "weightDisplay": 600,
    "letterSpacingDisplay": "-0.03em",
    "sizes_px_1080h": { "hero": 120, "title": 64, "body": 30, "label": 22 }
  },
  "timing_frames_60fps": {
    "panelIn": 36,
    "stagger": 6,
    "morph": 48,
    "blobCycle": 600,
    "hold": 90
  },
  "easing": {
    "fluid": "cubic-bezier(0.32, 0.72, 0, 1)",
    "inOut": "cubic-bezier(0.65, 0, 0.35, 1)",
    "spring": { "damping": 26, "stiffness": 120, "mass": 1.1 }
  }
}
```

## 4. Typography rules

1. Use a clean, slightly rounded grotesk (SF Pro-style, Inter Display) in weights 500–700.
2. Text on glass is white (dark mode) or `#111` (light mode), always on a panel and never floating directly over busy blobs.
3. Optionally give hero text the glass treatment too: a transparent fill with the background showing through a blur, or a gradient fill with a light dispersion fringe (`text-shadow: -1px 0 rgba(255,0,80,.5), 1px 0 rgba(0,220,255,.5)`).
4. Keep text short. Glass is about atmosphere.

## 5. Motion language

- **Buoyant entrance:** Panels rise 60 px, scale 0.92 → 1, and go from opacity 0 and blur 0 to their full backdrop blur. Use a heavily damped spring (`damping 26, stiffness 120`), with no visible overshoot.
- **Float:** Idle panels drift ±6 px on y with a 4–6 s sine period, and each panel has a different phase.
- **Morph:** Panels change shape (pill ↔ card ↔ circle) by animating width, height, and border-radius together, the way a liquid blob reforms. Use 0.8 s with `fluid` easing.
- **Light sweep:** A specular highlight (a linear gradient band at 20% opacity, rotated 20°) sweeps across the glass once on entrance, over 0.8–1.2 s.
- **Background:** Blobs move on slow Lissajous paths (10–20 s cycles), so the color constantly shifts under the glass.
- **Parallax:** Foreground panels move 1.0×, mid 0.6×, background 0.25×.

| Move | Duration | Easing |
|---|---|---|
| Panel in | 0.6 s | spring (critically damped) |
| Stagger | 0.1 s | — |
| Morph | 0.8 s | fluid |
| Light sweep | 1.0 s | inOut |
| Float cycle | 4–6 s | sine |
| Blob cycle | 10–20 s | linear on a sine path |

## 6. Transitions

- **Glass lens wipe:** A large circular glass lens slides across, and the scene behind it changes as it passes.
- **Panel merge:** All panels flow together into one, which expands to full frame and dissolves into the next background.
- **Blur through:** The whole frame's blur ramps 0 → 40 px and back while the content swaps at the peak, over 0.5 s.
- **Avoid:** Hard cuts on calm pieces, glitches, and stepped motion.

## 7. Composition

- Dark mode is the default. Light mode uses a pale blob background (`#EEF0F6`) and glass at `rgba(255,255,255,0.55)`.
- Use 1–3 glass panels per scene, with plenty of breathing room (≥ 10% margins).
- Panels can overlap, but the top panel must stay clearly readable.
- Centered or golden-ratio placements suit this style. It favors symmetry and calm.

## 8. Implementation

### 8.1 Remotion (TSX)

Remotion renders in headless Chrome, so `backdrop-filter` works. Render with `--gl=angle` or `--gl=swangle` if blur performance is slow.

```tsx
import {AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate, Easing} from 'remotion';

const Blobs: React.FC = () => {
  const frame = useCurrentFrame();
  const colors = ['#5B5BFF', '#00D4FF', '#FF5CA8', '#FFB86B'];
  return (
    <AbsoluteFill style={{backgroundColor: '#05060A', filter: 'blur(80px)'}}>
      {colors.map((c, i) => {
        const t = frame / 60;
        const x = 50 + 30 * Math.sin(t * 0.3 + i * 1.7);
        const y = 50 + 25 * Math.cos(t * 0.23 + i * 2.3);
        return <div key={c} style={{position: 'absolute', left: `${x}%`, top: `${y}%`, width: 700, height: 700,
          marginLeft: -350, marginTop: -350, borderRadius: '50%', background: c, opacity: 0.75}} />;
      })}
    </AbsoluteFill>
  );
};

export const GlassPanel: React.FC<{delay: number; children: React.ReactNode; w: number; h: number; phase?: number}> =
  ({delay, children, w, h, phase = 0}) => {
    const frame = useCurrentFrame();
    const {fps} = useVideoConfig();
    const p = spring({frame: frame - delay, fps, config: {damping: 26, stiffness: 120, mass: 1.1}});
    const float = Math.sin((frame / fps) * (Math.PI * 2 / 5) + phase) * 6;
    const sweep = interpolate(frame - delay, [10, 70], [-120, 220], {easing: Easing.bezier(0.65, 0, 0.35, 1), extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
    return (
      <div style={{
        width: w, height: h, borderRadius: 36, position: 'relative', overflow: 'hidden',
        background: 'rgba(255,255,255,0.10)',
        backdropFilter: `blur(${32 * p}px) saturate(1.6)`,
        border: '1px solid rgba(255,255,255,0.35)',
        boxShadow: '0 20px 60px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.45)',
        opacity: p, transform: `translateY(${(1 - p) * 60 + float}px) scale(${0.92 + 0.08 * p})`,
        color: '#fff', padding: 48, boxSizing: 'border-box',
      }}>
        <div style={{position: 'absolute', inset: 0, pointerEvents: 'none',
          background: `linear-gradient(110deg, transparent ${sweep - 20}%, rgba(255,255,255,0.22) ${sweep}%, transparent ${sweep + 20}%)`}} />
        {children}
      </div>
    );
  };

export const GlassScene: React.FC = () => (
  <AbsoluteFill>
    <Blobs />
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
      <GlassPanel delay={10} w={900} h={420}>
        <div style={{font: '600 96px Inter', letterSpacing: '-0.03em'}}>Clarity, in motion.</div>
        <div style={{font: '400 30px Inter', color: 'rgba(255,255,255,0.65)', marginTop: 16}}>Meet the new dashboard.</div>
      </GlassPanel>
    </AbsoluteFill>
  </AbsoluteFill>
);
```

### 8.2 HyperFrames (HTML + GSAP)

```html
<div id="stage" data-composition-id="glass" data-start="0" data-width="1920" data-height="1080">
  <div id="bg" class="clip" data-start="0" data-duration="10" data-track-index="0">
    <i class="blob" style="background:#5B5BFF;left:100px;top:-150px"></i><i class="blob" style="background:#00D4FF;left:1150px;top:-100px"></i>
    <i class="blob" style="background:#FF5CA8;left:1100px;top:500px"></i><i class="blob" style="background:#FFB86B;left:150px;top:550px"></i>
  </div>
  <div id="panel" class="clip glass" data-start="0.3" data-duration="9.7" data-track-index="1">
    <h1>Clarity, in motion.</h1><p>Meet the new dashboard.</p><div class="sheen"></div>
  </div>
</div>
<style>
  #stage{background:#05060A;overflow:hidden}
  #bg{position:absolute;inset:0;filter:blur(80px)}
  .blob{position:absolute;width:700px;height:700px;border-radius:50%;opacity:.75}
  .glass{position:absolute;left:510px;top:330px;width:900px;height:420px;border-radius:36px;padding:48px;box-sizing:border-box;overflow:hidden;
    background:rgba(255,255,255,.10);backdrop-filter:blur(32px) saturate(1.6);border:1px solid rgba(255,255,255,.35);
    box-shadow:0 20px 60px rgba(0,0,0,.35),inset 0 1px 0 rgba(255,255,255,.45);color:#fff;font-family:Inter,sans-serif}
  .glass h1{font-weight:600;font-size:96px;letter-spacing:-.03em;margin:0}
  .glass p{font-size:30px;color:rgba(255,255,255,.65)}
  .sheen{position:absolute;inset:0;background:linear-gradient(110deg,transparent 40%,rgba(255,255,255,.22) 50%,transparent 60%);transform:translateX(-100%)}
</style>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js"></script>
<script>
  const tl = gsap.timeline({ paused: true });
  gsap.utils.toArray('.blob').forEach((b, i) => {
    tl.to(b, { x: 260 * Math.sin(i * 1.7 + 1), y: 160 * Math.cos(i * 2.3 + 1), duration: 10, ease: 'sine.inOut' }, 0);
  });
  tl.from('#panel', { y: 60, scale: 0.92, opacity: 0, duration: 0.6, ease: 'expo.out' }, 0.3)
    .to('.sheen', { xPercent: 200, duration: 1.0, ease: 'power2.inOut' }, 0.5)
    .to('#panel', { y: -6, duration: 2.5, ease: 'sine.inOut', yoyo: true, repeat: 3 }, 1.0);
  window.__timelines = window.__timelines || {};
  window.__timelines.glass = tl;
</script>
```

### 8.3 Claude Motion (prompt brief)

```
Style: Liquid Glass. 16:9, 15 s, premium product reveal. Dark mode.
Background: near-black #05060A with 4 heavily blurred color blobs (#5B5BFF, #00D4FF, #FF5CA8, #FFB86B) drifting slowly.
Foreground: 1–3 frosted glass panels (white 10% fill, 32 px backdrop blur, 1 px white 35% border, 36 px radius, soft shadow, inner top highlight).
Motion: panels float up into place with a heavily damped spring (no bounce), a light sheen sweeps across each once, idle panels bob ±6 px on a 5 s cycle. Panels morph shape fluidly between scenes.
Type: Inter Display 600, −3% tracking, white; secondary text 65% white.
Transitions: blur-through and glass-lens wipe. No hard cuts or glitches.
Content: <scenes>.
```

## 9. Do / Don't

**Do**
- Always put something colorful and moving behind the glass. Glass over a flat background looks like gray boxes.
- Keep springs critically damped. Buoyant, not bouncy.
- Check text contrast on the glass. Raise the fill opacity if needed.

**Don't**
- Stack more than 3 glass layers. Blur on blur gets muddy and slow to render.
- Use pure neon gradients on the text itself together with dispersion and glow. Pick one effect.
- Use sharp corners or hard drop shadows.
- Move the background blobs fast. They should be barely perceptible.

## 10. QA checklist

- [ ] Text on glass meets a 4.5:1 contrast ratio in every frame (blobs move, so check several frames)
- [ ] Springs show no overshoot over 2%
- [ ] The background visibly shifts over the piece but never distracts
- [ ] Render time is acceptable (backdrop blur is costly, so cache static layers)

## 11. Explainer variant: real refraction

These notes come from the style prompts in a Motion Graphics prompt builder that the skill's author reviewed on 2026-10-29. They add explainer-specific direction on top of this spec. Where they differ from the tokens above, treat them as an alternative preset, not a replacement.

- **The core rule:** the glass must visibly *bend* what is behind it. `backdrop-filter: blur()`, opacity and highlights alone are not this style. Content behind a lens should magnify, compress or displace as the lens moves.
- **Pipeline:** render the background and information into an offscreen texture → build a shape mask per lens → derive a normal field from the shape or bevel (an SDF works well) → resample the backdrop with displaced UVs → add a narrow Fresnel edge highlight, slight tint and a small chromatic offset at the edges → composite sharp foreground text on top.
- **Dark product palette:** midnight graphite `#0A1120`, deep blue `#15243C`, porcelain `#F2F7FF`, electric blue `#599CFF`, aqua `#65D9D3`, lavender `#B8ABFF`, peach highlight `#FFC7AB`.
- **Backdrops need detail.** Fine grids, lines, UI and data paths give the refraction something to bend. Keep them related to the explanation.
- **Fluid forms:** two lenses approach, touch, merge and settle as one shape (metaball-style blending); a lens stretches into a ribbon; a large lens splits into connected smaller ones. Never swap shapes at a time threshold.
- **Keep information sharp:** essential type, labels and logos sit above the glass or under a lens only when they stay readable. One powerful lens interacting with meaningful graphics beats many small glass cards.
- **Rendering cost:** this is the heaviest style. Use screen-space refraction for flat lenses and save Three.js transmission materials for true 3D glass objects.
