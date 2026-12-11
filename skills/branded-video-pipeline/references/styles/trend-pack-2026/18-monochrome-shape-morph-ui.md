---
id: monochrome-shape-morph-ui
name: Monochrome Shape-Morph UI
aliases: [morphing UI element, single-shape UI loop, component morph, monochrome UI motion, liquid component]
energy: medium
explainer: false
best_for: [design-system showcases, UI kit launches, brand idents for software, seamless social loops, portfolio pieces]
aspect_ratios: [1:1, 4:5, 16:9]
typical_duration_s: [8, 12, 16]
fps: 60
frameworks: [remotion, hyperframes, claude-motion]
requires_shared_conventions: README.md#shared-conventions
---

# Monochrome Shape-Morph UI

![Monochrome Shape-Morph UI: still frame at 2.4 s](images/18-monochrome-shape-morph-ui.png)

*Screen grab: the frame at 2.4 s, rendered in headless Chrome from the HyperFrames example in this spec.*

**See it in the wild:**

- [Prompt Motion, “Shape morphing through UI states”](https://prompt-motion.com/twoclipping-5cba86): one black shape morphing through UI components on warm gray, in Geist, with spring motion.

## 1. Summary

**One** black element on a warm light-gray canvas never leaves the screen. It continuously morphs from one UI component into the next: a pill button becomes a loader, then a toggle, a slider, a music player, tabs, a chart and a command palette, and finally loops back to the button. Width, height, corner radius and inner content all spring between states. A cursor clicks and drags to "cause" each change, and the beat of a track sets the rhythm. It is minimal, tactile and hypnotic, and one of the most-shared looks in prompt-to-motion galleries. It works because it shows craft through restraint.

## 2. Visual DNA

- **Two colors only:** An ink-black element (`#0A0A0A`) on warm gray (`#E9E7E3`), with white content inside the element. At most one accent color, used for a single detail.
- **One persistent shape:** The container is never replaced. It changes size, radius and position, and its children cross-fade inside it.
- **Superellipse corners:** Radii from 12 px (cards) to 999 px (pills and circles).
- **Spring physics:** Every bound change uses an underdamped spring with a small overshoot (3–6%), so it feels physical.
- **Geist typography:** A clean grotesk (Geist or Inter) at weights 500–600, small and precise.
- **Cursor:** A crisp arrow cursor that moves, presses (scale 0.9) and drags, so every morph looks caused by input.
- **Motion blur (optional):** A subtle blur from rendering sub-frames and blending them (4 subframes per frame).

## 3. Design tokens

```json
{
  "color": {
    "canvas": "#E9E7E3",
    "ink": "#0A0A0A",
    "onInk": "#FFFFFF",
    "onInkMuted": "rgba(255,255,255,0.55)",
    "track": "rgba(255,255,255,0.18)",
    "accent": "#FF4D00",
    "shadow": "0 30px 60px rgba(10,10,10,0.18)"
  },
  "type": {
    "ui": "'Geist', 'Inter', sans-serif",
    "weights": [500, 600],
    "sizes_px_1080": { "button": 34, "label": 26, "small": 20 }
  },
  "states": [
    { "name": "button",   "w": 360, "h": 104, "r": 52 },
    { "name": "loader",   "w": 104, "h": 104, "r": 52 },
    { "name": "toggle",   "w": 200, "h": 112, "r": 56 },
    { "name": "slider",   "w": 640, "h": 72,  "r": 36 },
    { "name": "player",   "w": 620, "h": 200, "r": 40 },
    { "name": "tabs",     "w": 600, "h": 96,  "r": 48 },
    { "name": "chart",    "w": 560, "h": 360, "r": 32 },
    { "name": "palette",  "w": 680, "h": 420, "r": 24 }
  ],
  "spring": { "stiffness": 220, "damping": 22, "mass": 1, "overshootPct": [3, 6] },
  "timing": {
    "bpm": 120,
    "beatsPerState": 2,
    "morph_s": 0.55,
    "contentFadeOut_s": 0.12,
    "contentFadeIn_s": 0.2,
    "contentInDelay_s": 0.18,
    "cursorTravel_s": 0.45
  },
  "easing": {
    "bounds": "spring (see above)",
    "content": "cubic-bezier(0.16, 1, 0.3, 1)",
    "cursor": "cubic-bezier(0.4, 0, 0.2, 1)"
  }
}
```

## 4. Typography rules

1. Use one family (Geist or Inter) at weights 500–600, in white on the black element.
2. Labels are short UI words (`Get started`, `Playing`, `Search…`), never sentences.
3. Content inside the element cross-fades. Text never stretches or squashes with the container.

## 5. Motion language

- **State cycle:** Each state lasts 2 beats (1 s at 120 BPM). The morph starts on the beat, and the content settles by about 0.4 s.
- **Bounds:** `width`, `height`, `border-radius` and position all spring together with the same spring config. The element should feel like one continuous material.
- **Content swap:** The old content fades out in 0.12 s while the shape starts morphing. The new content fades and rises in (y 8 → 0) after 0.18 s.
- **Interaction:** The cursor arrives 0.3 s before the beat, presses on the beat (scale 0.9 for 4 frames), and the morph begins. Sliders and toggles show the drag or flip *inside* the state before the next morph.
- **Micro-motion inside states:** The loader arc spins, the slider thumb drags, the chart bars spring up and the player's progress advances. Each state gets a moment of life.
- **Seamless loop:** The final state morphs back into the first. Frame N equals frame 0.

| Moment | Duration | Easing |
|---|---|---|
| Bounds morph | ~0.55 s | spring (k 220, c 22) |
| Content out | 0.12 s | ease-in |
| Content in | 0.2 s (after 0.18 s) | content |
| Cursor travel | 0.4–0.5 s | cursor |
| Press | 4 frames | linear |
| State duration | 2 beats | — |

## 6. Transitions

There are no scene transitions. **The morph is the transition.** For a longer piece, the element can briefly scale up to fill the frame (becoming the background) and invert the palette, then shrink back.

## 7. Composition

- Center the element on a square canvas (1080×1080, or 1440×1440 for crispness), with nothing else in frame except the cursor and a tiny wordmark in a corner.
- Large outer margins (≥ 20%), because the element's size changes a lot.
- A soft drop shadow under the element gives it a physical presence.

## 8. Implementation

### 8.1 Remotion (TSX)

Use one `spring()` per state change. Interpolate between the previous and next state's bounds with the spring's progress, so the overshoot comes for free.

```tsx
import {AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate, Easing} from 'remotion';

type S = {name: string; w: number; h: number; r: number};
const STATES: S[] = [
  {name: 'button', w: 360, h: 104, r: 52}, {name: 'loader', w: 104, h: 104, r: 52},
  {name: 'toggle', w: 200, h: 112, r: 56}, {name: 'slider', w: 640, h: 72, r: 36},
  {name: 'player', w: 620, h: 200, r: 40}, {name: 'chart', w: 560, h: 360, r: 32},
];
const CONTENT = Easing.bezier(0.16, 1, 0.3, 1);

const Content: React.FC<{name: string; local: number; fps: number}> = ({name, local, fps}) => {
  const t = local / fps;
  if (name === 'button') return <span style={{font: '600 34px Geist', color: '#fff'}}>Get started</span>;
  if (name === 'loader') return <div style={{width: 56, height: 56, borderRadius: 28, border: '6px solid rgba(255,255,255,0.18)', borderTopColor: '#fff', transform: `rotate(${t * 540}deg)`}} />;
  if (name === 'toggle') { const on = interpolate(t, [0.2, 0.45], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: CONTENT});
    return <div style={{width: 168, height: 80, position: 'relative'}}><div style={{position: 'absolute', top: 8, left: 8 + on * 80, width: 64, height: 64, borderRadius: 32, background: on > 0.5 ? '#FF4D00' : '#fff'}} /></div>; }
  if (name === 'slider') { const v = interpolate(t, [0.15, 0.8], [0.15, 0.72], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: CONTENT});
    return <div style={{width: 560, height: 8, borderRadius: 4, background: 'rgba(255,255,255,0.18)', position: 'relative'}}>
      <div style={{width: `${v * 100}%`, height: '100%', borderRadius: 4, background: '#fff'}} />
      <div style={{position: 'absolute', left: `calc(${v * 100}% - 18px)`, top: -14, width: 36, height: 36, borderRadius: 18, background: '#fff'}} /></div>; }
  if (name === 'player') return <div style={{display: 'flex', gap: 28, alignItems: 'center', color: '#fff', font: '500 26px Geist'}}>
      <div style={{width: 120, height: 120, borderRadius: 20, background: '#2A2A2A'}} /><div><div style={{font: '600 30px Geist'}}>Afterglow</div>
      <div style={{color: 'rgba(255,255,255,0.55)'}}>Nova Arc · {Math.floor(t * 10) % 60}s</div></div></div>;
  return <div style={{display: 'flex', gap: 22, alignItems: 'flex-end', height: 240}}>
    {[0.4, 0.7, 0.55, 0.9, 0.65, 0.8].map((h, i) => <div key={i} style={{width: 46, borderRadius: 10, background: '#fff',
      height: 240 * h * interpolate(t, [0.1 + i * 0.04, 0.5 + i * 0.04], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: CONTENT})}} />)}</div>;
};

export const ShapeMorph: React.FC<{bpm?: number}> = ({bpm = 120}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const per = Math.round((fps * 60 / bpm) * 2);                    // 2 beats per state
  const idx = Math.floor(frame / per) % STATES.length;
  const prev = STATES[(idx - 1 + STATES.length) % STATES.length], cur = STATES[idx];
  const local = frame % per;
  const p = spring({frame: local, fps, config: {stiffness: 220, damping: 22, mass: 1}});
  const lerp = (a: number, b: number) => a + (b - a) * p;
  const fadeIn = interpolate(local, [0.18 * fps, 0.38 * fps], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: CONTENT});
  return (
    <AbsoluteFill style={{backgroundColor: '#E9E7E3', justifyContent: 'center', alignItems: 'center'}}>
      <div style={{width: lerp(prev.w, cur.w), height: lerp(prev.h, cur.h), borderRadius: lerp(prev.r, cur.r), background: '#0A0A0A',
        boxShadow: '0 30px 60px rgba(10,10,10,0.18)', display: 'flex', justifyContent: 'center', alignItems: 'center', overflow: 'hidden'}}>
        <div style={{opacity: fadeIn, transform: `translateY(${(1 - fadeIn) * 8}px)`}}><Content name={cur.name} local={local} fps={fps} /></div>
      </div>
    </AbsoluteFill>
  );
};
```

### 8.2 HyperFrames (HTML + GSAP)

```html
<div id="stage" data-composition-id="morph" data-start="0" data-width="1080" data-height="1080">
  <div id="el" class="clip" data-start="0" data-duration="8" data-track-index="0">
    <div class="c" data-s="0"><span class="lbl">Get started</span></div>
    <div class="c" data-s="1"><div class="spin"></div></div>
    <div class="c" data-s="2"><div class="tg"><i></i></div></div>
    <div class="c" data-s="3"><div class="sl"><b></b><i></i></div></div>
    <div class="c" data-s="4"><div class="pl"><div class="art"></div><div><div class="t1">Afterglow</div><div class="t2">Nova Arc</div></div></div></div>
    <div class="c" data-s="5"><div class="ch"><i style="--h:.4"></i><i style="--h:.7"></i><i style="--h:.55"></i><i style="--h:.9"></i><i style="--h:.65"></i><i style="--h:.8"></i></div></div>
  </div>
  <svg id="cur" class="clip" data-start="0" data-duration="8" data-track-index="1" width="24" height="24" viewBox="0 0 24 24"><path d="M3 2l7 19 2.5-7.5L20 11z" fill="#0A0A0A" stroke="#fff" stroke-width="1.4" stroke-linejoin="round"/></svg>
  <div id="mark" class="clip" data-start="0" data-duration="8" data-track-index="2">morph/ui</div>
</div>
<style>
  #stage{background:#E9E7E3;overflow:hidden;font-family:Geist,Inter,sans-serif}
  #el{position:absolute;left:50%;top:50%;width:360px;height:104px;border-radius:52px;background:#0A0A0A;transform:translate(-50%,-50%);box-shadow:0 30px 60px rgba(10,10,10,.18);overflow:hidden}
  .c{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;opacity:0}
  .lbl{font:600 34px Geist,Inter,sans-serif;color:#fff}
  .spin{width:56px;height:56px;border-radius:50%;border:6px solid rgba(255,255,255,.18);border-top-color:#fff}
  .tg{width:168px;height:80px;position:relative}.tg i{position:absolute;top:8px;left:8px;width:64px;height:64px;border-radius:32px;background:#fff}
  .sl{width:560px;height:8px;border-radius:4px;background:rgba(255,255,255,.18);position:relative}
  .sl b{position:absolute;left:0;top:0;height:100%;width:15%;border-radius:4px;background:#fff}
  .sl i{position:absolute;left:calc(15% - 18px);top:-14px;width:36px;height:36px;border-radius:18px;background:#fff}
  .pl{display:flex;gap:28px;align-items:center;color:#fff}.art{width:120px;height:120px;border-radius:20px;background:#2A2A2A}
  .t1{font:600 30px Geist,Inter}.t2{font:500 26px Geist,Inter;color:rgba(255,255,255,.55)}
  .ch{display:flex;gap:22px;align-items:flex-end;height:240px}.ch i{width:46px;border-radius:10px;background:#fff;height:calc(240px * var(--h));transform-origin:bottom}
  #cur{position:absolute;left:0;top:0;transform-origin:0 0}
  #mark{position:absolute;right:48px;bottom:40px;font:500 20px Geist,Inter;color:rgba(10,10,10,.45)}
</style>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js"></script>
<script>
  const S = [{w:360,h:104,r:52},{w:104,h:104,r:52},{w:200,h:112,r:56},{w:640,h:72,r:36},{w:620,h:200,r:40},{w:560,h:360,r:32}];
  const PER = 1.0;                                  // 2 beats at 120 BPM
  const c = gsap.utils.toArray('.c');
  // Spring-like ease with ~5% overshoot (seekable, unlike physics state)
  const springEase = 'back.out(1.15)';
  const tl = gsap.timeline({paused: true});
  gsap.set('#cur', {x: 760, y: 700, scale: 1.6});
  tl.to(c[0], {opacity: 1, duration: 0.2}, 0);
  S.forEach((s, i) => {
    if (i === 0) return;
    const t = 0.6 + (i - 1) * PER;
    tl.to('#cur', {x: 540 + S[i - 1].w / 2 - 40, y: 560, duration: 0.4, ease: 'power2.inOut'}, t - 0.45)
      .to('#cur', {scale: 1.44, duration: 0.067, yoyo: true, repeat: 1}, t - 0.05)
      .to(c[i - 1], {opacity: 0, duration: 0.12, ease: 'power1.in'}, t)
      .to('#el', {width: s.w, height: s.h, borderRadius: s.r, duration: 0.55, ease: springEase}, t)
      .fromTo(c[i], {opacity: 0, y: 8}, {opacity: 1, y: 0, duration: 0.2, ease: 'expo.out'}, t + 0.18);
  });
  // Micro-motion inside states
  tl.to('.spin', {rotation: 540, duration: 1, ease: 'none'}, 0.6)
    .to('.tg i', {left: 88, backgroundColor: '#FF4D00', duration: 0.25, ease: 'expo.out'}, 1.6 + 0.3)
    .to('.sl b', {width: '72%', duration: 0.65, ease: 'expo.out'}, 2.6 + 0.2)
    .to('.sl i', {left: 'calc(72% - 18px)', duration: 0.65, ease: 'expo.out'}, 2.6 + 0.2)
    .from('.ch i', {scaleY: 0, duration: 0.4, ease: 'back.out(1.4)', stagger: 0.04}, 4.6 + 0.15)
    // Loop back to the first state
    .to(c[5], {opacity: 0, duration: 0.12}, 6.6)
    .to('#el', {width: S[0].w, height: S[0].h, borderRadius: S[0].r, duration: 0.55, ease: springEase}, 6.6)
    .to(c[0], {opacity: 1, duration: 0.2}, 6.78);
  window.__timelines = window.__timelines || {};
  window.__timelines.morph = tl;
</script>
```

For true motion blur, render 4 sub-frames per output frame (seek t, t+¼, t+½, t+¾ of a frame) and average them with ffmpeg's `tmix` filter.

### 8.3 Claude Motion (prompt brief)

```
Style: Monochrome Shape-Morph UI. 1:1 (1440×1440), 12 s seamless loop, showcases <design system / product>, plays on X and Dribbble.
Canvas warm gray #E9E7E3. ONE black (#0A0A0A) element with soft shadow that never leaves: it morphs through button "Get started" → loader → toggle → slider → music player → tabs → bar chart → command palette → back to the button.
Width/height/radius spring together (slight 3–6% overshoot); old content fades out in 0.12 s, new content fades/rises in after 0.18 s. Each state lasts 2 beats at 120 BPM and gets a micro-motion (spinner turns, toggle flips orange #FF4D00 once, slider drags, bars spring up).
A crisp cursor causes each change: arrives just before the beat, presses on it. Geist 500/600 white type. Last frame equals first frame.
```

## 9. Do / Don't

**Do**
- Keep a single persistent container. The illusion depends on it.
- Use one spring config for all bound changes, so the material feels consistent.
- Give every state a tiny interaction or micro-motion before moving on.

**Don't**
- Add a second color beyond one tiny accent.
- Let text scale with the container. Cross-fade it instead.
- Cut between states or show two elements at once.
- Break the loop. The last frame must match the first.

## 10. QA checklist

- [ ] The container is never hidden or replaced across the full loop
- [ ] Frame 0 and the last frame are identical
- [ ] Every morph starts on a beat
- [ ] Content never overflows the container mid-morph (use `overflow: hidden`)
