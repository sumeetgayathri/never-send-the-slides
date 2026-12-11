---
id: product-ui-showcase
name: Product UI Showcase (Spring-Physics SaaS Motion)
aliases: [app promo, SaaS launch video, UI walkthrough, screen motion, feature demo, device mockup motion]
energy: medium
explainer: true
best_for: [product launches, feature announcements, changelog videos, app store previews, landing-page hero loops]
aspect_ratios: [16:9, 1:1, 9:16, 4:5]
typical_duration_s: [10, 30, 60]
fps: 60 (or 30)
frameworks: [remotion, hyperframes, claude-motion]
requires_shared_conventions: README.md#shared-conventions
---

# Product UI Showcase

![Product UI Showcase (Spring-Physics SaaS Motion): still frame at 1.6 s](images/09-product-ui-showcase.png)

*Screen grab: the frame at 1.6 s, rendered in headless Chrome from the HyperFrames example in this spec. The app UI is a skeleton placeholder for your real product UI.*

**See it in the wild:**

- [Todoist, “What is Todoist?”](https://www.youtube.com/watch?v=fI-iTYAwL6c): a product UI explainer: floating interface, focused zooms, UI reacting to interactions.
- [Remotion Showcase](https://remotion.dev/showcase): launch and product videos built with Remotion, as reference for code-built UI motion.

## 1. Summary

The product interface is the hero. A rebuilt or screenshotted UI floats in a stylized 3D-tilted space. A virtual camera zooms into the feature being shown, while a fake cursor clicks, types, and drags, and UI elements react with spring physics. Supporting headline type explains each feature in a few words. This is the dominant style for 2026 tech launches, and it is especially well suited to code-based tools because the UI can be *rebuilt as real components* instead of screen recordings. The result is crisp at any resolution and easy to edit.

## 2. Visual DNA

- **UI as layers:** The interface is decomposed into cards, sidebar, modal, and buttons that can move independently. Do not use a flat screenshot.
- **Camera:** A virtual camera pans and zooms (1× → 1.8–2.5×) onto the active area, with a subtle 3D tilt (`rotateX 8–20°, rotateY −10–10°`, perspective 2000 px).
- **Cursor:** A large, clean cursor (1.5–2× normal size) with eased paths, a click ripple, and a press-scale (0.9).
- **Depth:** Soft large shadows under floating panels, and a background gradient or subtle grid.
- **Focus:** The non-active UI dims to 40–60% or blurs (4–8 px) when the camera focuses on a feature.
- **Headlines:** 2–6 word benefit statements beside or above the UI.

## 3. Design tokens

```json
{
  "color": {
    "bg": "#0B0D12",
    "bgGradient": "radial-gradient(1200px 800px at 70% 20%, #1D2440 0%, #0B0D12 60%)",
    "surface": "#FFFFFF",
    "surfaceDark": "#151821",
    "fg": "#F5F7FA",
    "muted": "#8A93A6",
    "brand": "#6E56CF",
    "brand2": "#22C3A6",
    "cursor": "#FFFFFF",
    "focusDim": "rgba(11,13,18,0.55)"
  },
  "type": {
    "display": "'Geist', 'Inter Display', 'Inter', sans-serif",
    "ui": "'Inter', system-ui, sans-serif",
    "displayWeight": 600,
    "letterSpacingDisplay": "-0.035em",
    "sizes_px_1080h": { "headline": 84, "sub": 32, "uiBase": 16 }
  },
  "camera": {
    "perspectivePx": 2000,
    "tiltX": 14,
    "tiltY": -8,
    "zoomRange": [1, 2.4],
    "shadow": "0 40px 120px rgba(0,0,0,0.45)"
  },
  "timing_frames_60fps": {
    "uiIn": 48,
    "cameraMove": 60,
    "cursorMove": 40,
    "clickPress": 6,
    "clickRelease": 10,
    "rippleExpand": 24,
    "typingPerChar": 3,
    "featureHold": 120,
    "headlineIn": 30
  },
  "easing": {
    "camera": "cubic-bezier(0.65, 0, 0.35, 1)",
    "cursor": "cubic-bezier(0.4, 0, 0.2, 1)",
    "ui": "cubic-bezier(0.16, 1, 0.3, 1)",
    "spring": { "damping": 18, "stiffness": 200, "mass": 0.8 },
    "springSoft": { "damping": 24, "stiffness": 140, "mass": 1 }
  }
}
```

## 4. Typography rules

1. Headlines use a modern geometric or grotesk display face (Geist, Inter Display) at weight 600 with tight tracking.
2. The UI text inside mockups should match the real product. If you rebuild it, use the product's actual UI font.
3. Headline copy states the benefit ("Find anything in 2 seconds"), not the feature name ("Search 2.0").
4. Place the headline where the camera isn't. When the UI zooms right, the headline sits left.

## 5. Motion language

### The feature beat (repeat for each feature)
1. **Establish:** The full UI is visible and tilted, and the headline enters (30 f).
2. **Focus:** The camera flattens its tilt and zooms into the feature region. Other UI dims (60 f, `camera` easing).
3. **Interact:** The cursor moves to the target (40 f, `cursor` easing, along a slight arc). It presses (scale 0.9, 6 f), releases with a ripple (24 f), and the UI responds with a spring (a modal opens, a toggle flips, a list reorders).
4. **Payoff:** The result state holds (120 f), possibly with a small highlight glow.
5. **Release:** The camera pulls back or moves on to the next feature.

### Rules
- Cursor paths curve. Interpolate x linearly and y with an added `sin(π·t)·arcHeight`, or use a quadratic bezier.
- UI responses use springs (`spring` config). Modals scale 0.96 → 1 with a fade, and lists reflow with a stagger of 2 f.
- Typing: reveal 1 character every 2–4 frames with a blinking caret (30 f on/off).
- Never move the camera and the cursor at the same time. The camera first, then the cursor.

| Move | Duration (f @60) | Easing |
|---|---|---|
| UI enter (rise + untilt) | 48 | ui |
| Camera zoom / pan | 50–70 | camera |
| Cursor travel | 30–45 | cursor |
| Press / release | 6 / 10 | linear / spring |
| Click ripple | 24 | ui |
| Modal open | ~30 | spring |
| Typing | 3/char | linear (stepped) |
| Feature hold | 90–150 | — |

## 6. Transitions

- **Camera fly-through:** The camera continues moving across a large "canvas" of UI screens laid out side by side.
- **Zoom-through:** Zoom into a UI element (a card) until it fills the frame and becomes the next scene's background.
- **Device swap:** The UI slides from a laptop frame into a phone frame (morph container size and radius).
- **Avoid:** Glitch effects and heavy textures. They compete with the UI's crispness.

## 7. Composition

- In the establishing shot, the UI covers 60–75% of the frame width, offset to one side, with the headline in the remaining space.
- In zoomed shots, the active element sits near the center with the cursor visible.
- 9:16: put the UI in a phone frame or crop it to a single panel, with the headline above.
- Use a background gradient or a faint grid (`rgba(255,255,255,0.04)` lines every 48 px) so the floating UI has depth.

## 8. Implementation

### 8.1 Remotion (TSX)

```tsx
import {AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring, Easing} from 'remotion';

const CAM = Easing.bezier(0.65, 0, 0.35, 1);
const CUR = Easing.bezier(0.4, 0, 0.2, 1);
const c = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

// Keyframed camera: an array of {f, zoom, x, y, tiltX, tiltY}
type Cam = {f: number; zoom: number; x: number; y: number; tiltX: number; tiltY: number};
const camAt = (frame: number, keys: Cam[]) => {
  const k = (prop: keyof Cam) => interpolate(frame, keys.map((q) => q.f), keys.map((q) => q[prop] as number), {...c, easing: CAM});
  return {zoom: k('zoom'), x: k('x'), y: k('y'), tiltX: k('tiltX'), tiltY: k('tiltY')};
};

const Cursor: React.FC<{from: [number, number]; to: [number, number]; start: number; clickAt: number}> = ({from, to, start, clickAt}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = interpolate(frame, [start, start + 40], [0, 1], {...c, easing: CUR});
  const x = from[0] + (to[0] - from[0]) * t;
  const y = from[1] + (to[1] - from[1]) * t - Math.sin(Math.PI * t) * 60;
  const press = frame >= clickAt && frame < clickAt + 6 ? 0.9 : 1;
  const ripple = spring({frame: frame - clickAt, fps, config: {damping: 30, stiffness: 120}});
  return (
    <>
      {frame >= clickAt && (
        <div style={{position: 'absolute', left: x - 30, top: y - 30, width: 60, height: 60, borderRadius: '50%',
          border: '3px solid #6E56CF', transform: `scale(${0.4 + ripple * 1.2})`, opacity: 1 - ripple}} />
      )}
      <svg style={{position: 'absolute', left: x, top: y, transform: `scale(${press * 1.8})`, transformOrigin: '0 0'}} width="24" height="24" viewBox="0 0 24 24">
        <path d="M3 2l7 19 2.5-7.5L20 11z" fill="#fff" stroke="#000" strokeWidth={1.2} strokeLinejoin="round" />
      </svg>
    </>
  );
};

export const ProductShot: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const cam = camAt(frame, [
    {f: 0, zoom: 0.9, x: 0, y: 40, tiltX: 18, tiltY: -10},
    {f: 60, zoom: 1, x: 0, y: 0, tiltX: 14, tiltY: -8},
    {f: 120, zoom: 1, x: 0, y: 0, tiltX: 14, tiltY: -8},
    {f: 180, zoom: 2.2, x: -380, y: -160, tiltX: 0, tiltY: 0},
  ]);
  const modal = spring({frame: frame - 262, fps, config: {damping: 18, stiffness: 200, mass: 0.8}});
  const dim = interpolate(frame, [120, 180], [0, 0.55], c);
  return (
    <AbsoluteFill style={{background: 'radial-gradient(1200px 800px at 70% 20%, #1D2440 0%, #0B0D12 60%)', perspective: 2000}}>
      <AbsoluteFill style={{
        transform: `translate(${cam.x}px, ${cam.y}px) scale(${cam.zoom}) rotateX(${cam.tiltX}deg) rotateY(${cam.tiltY}deg)`,
        transformStyle: 'preserve-3d', justifyContent: 'center', alignItems: 'center',
      }}>
        <div style={{width: 1280, height: 800, borderRadius: 20, background: '#151821', boxShadow: '0 40px 120px rgba(0,0,0,0.45)', position: 'relative', overflow: 'hidden'}}>
          {/* Rebuild the product UI here as components: sidebar, header, cards... */}
          <div style={{position: 'absolute', inset: 0, background: `rgba(11,13,18,${dim})`}} />
          <div style={{position: 'absolute', left: 420, top: 220, width: 440, height: 300, borderRadius: 16, background: '#fff',
            opacity: modal, transform: `scale(${0.96 + 0.04 * modal})`}} />
        </div>
      </AbsoluteFill>
      <Cursor from={[1500, 900]} to={[1010, 470]} start={200} clickAt={250} />
    </AbsoluteFill>
  );
};
```

Tips:
- Rebuild the UI as React components with real fonts. Avoid screenshots if possible, because they blur when zoomed. If you must use screenshots, export them at 3× resolution.
- Put the cursor *outside* the camera transform and compute its screen position, so it stays the same size when the camera zooms.

### 8.2 HyperFrames (HTML + GSAP)

```html
<div id="stage" data-composition-id="product" data-start="0" data-width="1920" data-height="1080">
  <div id="world" class="clip" data-start="0" data-duration="8" data-track-index="0">
    <div id="app">
      <!-- Rebuild the real product UI here; this skeleton stands in for it -->
      <aside id="side"><b></b><i></i><i></i><i class="on"></i><i></i></aside>
      <div id="search">Search everything…</div>
      <div class="card" style="left:260px"></div><div class="card" style="left:580px"></div><div class="card" style="left:900px"></div>
      <div id="dim"></div><div id="modal"><b>Results</b><i></i><i></i><i></i></div>
    </div>
  </div>
  <h2 id="headline" class="clip" data-start="0.3" data-duration="3" data-track-index="1">Find anything in 2 seconds</h2>
  <svg id="cursor" class="clip" data-start="0" data-duration="8" data-track-index="2" width="24" height="24" viewBox="0 0 24 24">
    <path d="M3 2l7 19 2.5-7.5L20 11z" fill="#fff" stroke="#000" stroke-width="1.2"/></svg>
</div>
<style>
  #stage{background:radial-gradient(1200px 800px at 70% 20%,#1D2440 0%,#0B0D12 60%);perspective:2000px;overflow:hidden}
  #world{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;transform-style:preserve-3d}
  #app{position:relative;width:1280px;height:800px;border-radius:20px;background:#151821;box-shadow:0 40px 120px rgba(0,0,0,.45);overflow:hidden}
  #dim{position:absolute;inset:0;background:#0B0D12;opacity:0}
  #side{position:absolute;left:0;top:0;bottom:0;width:220px;background:#10131A;padding:28px 20px;box-sizing:border-box;display:flex;flex-direction:column;gap:14px}
  #side b{width:36px;height:36px;border-radius:10px;background:#6E56CF;margin-bottom:18px}
  #side i{height:14px;border-radius:7px;background:#232836}
  #side i.on{background:#6E56CF;opacity:.6}
  #search{position:absolute;left:260px;top:32px;width:600px;height:48px;border-radius:12px;background:#1D2230;color:#8A93A6;font:400 18px Inter,sans-serif;line-height:48px;padding-left:20px;box-sizing:border-box}
  .card{position:absolute;top:120px;width:300px;height:220px;border-radius:16px;background:#1D2230}
  #modal{position:absolute;left:420px;top:220px;width:440px;height:300px;border-radius:16px;background:#fff;opacity:0;padding:28px;box-sizing:border-box;display:flex;flex-direction:column;gap:14px}
  #modal b{font:600 22px Inter,sans-serif;color:#151821}
  #modal i{height:40px;border-radius:10px;background:#EEF0F5}
  #headline{position:absolute;left:120px;top:40px;font:600 84px Geist,Inter,sans-serif;letter-spacing:-.035em;color:#F5F7FA;margin:0}
  #cursor{position:absolute;left:0;top:0;transform-origin:0 0}
</style>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js"></script>
<script>
  const tl = gsap.timeline({ paused: true });
  gsap.set('#world', { rotationX: 18, rotationY: -10, scale: 0.9, y: 120 });
  gsap.set('#cursor', { x: 1500, y: 900, scale: 1.8 });
  tl.to('#world', { rotationX: 14, rotationY: -8, scale: 1, y: 80, duration: 1, ease: 'power4.out' }, 0)
    .from('#headline', { y: 24, opacity: 0, duration: 0.5, ease: 'expo.out' }, 0.3)
    .to('#headline', { opacity: 0, duration: 0.3 }, 2.8)
    .to('#world', { rotationX: 0, rotationY: 0, scale: 2.2, x: -380, y: -160, duration: 1, ease: 'power2.inOut' }, 2)
    .to('#dim', { opacity: 0.55, duration: 1 }, 2)
    .to('#cursor', { x: 1010, duration: 0.67, ease: 'power2.inOut' }, 3.33)
    .to('#cursor', { keyframes: { y: [900, 560, 470], easeEach: 'sine.inOut' }, duration: 0.67 }, 3.33)
    .to('#cursor', { scale: 1.62, duration: 0.1, yoyo: true, repeat: 1 }, 4.17)
    .fromTo('#modal', { opacity: 0, scale: 0.96 }, { opacity: 1, scale: 1, duration: 0.5, ease: 'back.out(1.4)' }, 4.37);
  window.__timelines = window.__timelines || {};
  window.__timelines.product = tl;
</script>
```

### 8.3 Claude Motion (prompt brief)

```
Style: Product UI Showcase. 16:9, 30 s launch video for <product>, plays on <landing page + X>.
Attach: product screenshots (3× res) or describe the UI to rebuild.
Dark stage: radial gradient #1D2440 → #0B0D12. UI floats tilted (rotateX 14°, rotateY −8°, perspective 2000 px) with big soft shadow.
For each of 3 features: headline (Geist 600, −3.5% tracking, benefit phrasing) → camera flattens and zooms ~2.2× into the feature, rest of UI dims 55% → large white cursor travels on a slight arc, clicks (press 0.9 + violet ripple) → UI responds with a spring (modal/toggle/list) → hold 2 s.
Camera and cursor never move simultaneously. Transitions: camera fly-through across a canvas of screens.
End: logo + CTA "Try it free" centered, hold 2 s.
```

## 9. Do / Don't

**Do**
- Show one feature at a time, and only the steps that matter (3–4 interactions max per feature).
- Keep the cursor's motion purposeful. Move, pause for 4–6 frames, then click.
- Use real product copy and data in the UI. Lorem ipsum kills credibility.

**Don't**
- Use blurry screenshots or zoom past their native resolution.
- Spin or flip the UI in 3D more than 20°.
- Move the camera, the cursor, and the UI all at the same moment.
- Use bouncy springs on large surfaces. Save overshoot for small elements like toggles and badges.

## 10. QA checklist

- [ ] UI text is crisp at maximum zoom
- [ ] The cursor never overlaps the headline
- [ ] Each feature beat has an establish, focus, interact, payoff, and release step
- [ ] Camera moves complete before the cursor starts moving
