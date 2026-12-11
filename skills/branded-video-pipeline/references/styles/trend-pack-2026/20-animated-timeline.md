---
id: animated-timeline
name: Animated Timeline
aliases: [history explainer, milestone video, company story timeline, year-in-review, roadmap motion, chronology]
energy: medium
explainer: true
best_for: [history-of explainers, company milestones, year-in-review, product roadmaps, anniversary films, "how we got here" stories]
aspect_ratios: [16:9, 9:16, 1:1]
typical_duration_s: [20, 45, 90]
fps: 30
frameworks: [remotion, hyperframes, claude-motion]
requires_shared_conventions: README.md#shared-conventions
---

# Animated Timeline

![Animated Timeline: still frame at 4.9 s](images/20-animated-timeline.png)

*Screen grab: the frame at 4.9 s, rendered in headless Chrome from the HyperFrames example in this spec.*

**See it in the wild:**

- [Prompt Motion, “History of AI timeline”](https://prompt-motion.com/kloss-xyz-fe0c31): a key-moments history of AI, made from a one-line prompt.

## 1. Summary

The story moves through time on a single continuous track. A horizontal (or vertical) line draws forward, the camera glides along it, and a large year counter rolls to each new date. At each stop a milestone card pops up with a headline, a short line and an image or icon. Past milestones dim, and the current one is highlighted. It is the natural shape for "history of X", company stories and year-in-reviews. It feels premium when the camera motion is continuous and the typography is editorial.

## 2. Visual DNA

- **The track:** One long line (2–4 px) with tick marks for years and dots for milestones. It is drawn progressively as the story advances, and the past portion is solid while the future is dashed or dim.
- **Year counter:** A huge numeral (200–320 px) in tabular figures that rolls digit by digit (odometer) or counts up to each milestone year.
- **Milestone cards:** Clean cards (a white surface on a light background, or dark glass on a dark one) with a small category tag, a bold headline and an optional image. They are connected to their track dot by a short stem.
- **Editorial type:** A serif headline (Fraunces or Instrument Serif) paired with a grotesk for labels. Strong hierarchy.
- **Era color:** Optional subtle background tint shifts per era (e.g. 1950s sepia to 2020s blue) to mark the passing of time.
- **Focus:** The current milestone is at full opacity and scale 1. Past ones fade to 35% and scale 0.92.

## 3. Design tokens

```json
{
  "color": {
    "bg": "#F5F2EC",
    "ink": "#15171C",
    "muted": "#8A8F98",
    "track": "#15171C",
    "trackFuture": "rgba(21,23,28,0.2)",
    "dot": "#15171C",
    "accent": "#E8552D",
    "card": "#FFFFFF",
    "cardShadow": "0 20px 50px rgba(21,23,28,0.12)",
    "eras": ["#EFE6D6", "#ECEBE6", "#E7ECF2", "#E4EAF5"],
    "dark": { "bg": "#0E1014", "ink": "#F2F2F0", "card": "rgba(255,255,255,0.06)", "accent": "#FF7A45" }
  },
  "type": {
    "year": "'Fraunces', 'Instrument Serif', serif",
    "yearWeight": 600,
    "headline": "'Fraunces', serif",
    "label": "'Inter', sans-serif",
    "sizes_px_1080h": { "year": 240, "headline": 48, "body": 26, "tag": 18, "tick": 20 },
    "numeric": "font-variant-numeric: tabular-nums lining-nums"
  },
  "layout": { "trackY_16x9": 760, "pxPerYear": 120, "cardWidthPx": 460, "stemPx": 60 },
  "timing_s": {
    "travel": 1.2,
    "yearRoll": 0.9,
    "cardIn": 0.5,
    "cardStagger": 0.08,
    "hold": 2.2,
    "dimPast": 0.4
  },
  "easing": {
    "travel": "cubic-bezier(0.65, 0, 0.35, 1)",
    "card": "cubic-bezier(0.16, 1, 0.3, 1)",
    "roll": "cubic-bezier(0.22, 1, 0.36, 1)"
  }
}
```

## 4. Typography rules

1. The year is the anchor. Make it huge, in tabular lining figures, in the serif display face, top-left or behind the track.
2. Milestone headlines are 3–8 words in the serif. The body is one sentence at most, in Inter.
3. Category tags are small caps, wide tracked, in the accent color (`LAUNCH`, `RESEARCH`, `FUNDING`).
4. Ticks show years in small muted Inter. Label every year when it's sparse, and only decades when it's dense.

## 5. Motion language

The **milestone beat** repeats for each event:

1. **Travel (1.2 s):** The camera (the track group) translates so the next milestone sits at the focus point (about 40% from the left). The track draws forward to that point, and the year counter rolls to the new year.
2. **Arrive:** The milestone dot pops (scale 0 → 1.2 → 1) and the stem grows upward.
3. **Card (0.5 s):** The card rises 30 px and fades in. Its tag, headline and body stagger by 0.08 s.
4. **Hold (2–2.5 s):** The card stays while the camera keeps drifting very slowly (8 px/s), so nothing is dead still.
5. **Release:** The card dims and shrinks to its "past" state as the next travel begins.

Rules:
- **Continuous camera.** The track never cuts. Travel time is constant regardless of the year gap. Compress big gaps visually with a break mark (`//`) on the track.
- **Year roll:** Digits that change roll vertically (odometer style), and digits that stay the same hold still.
- **Era shifts:** Cross-fade the background tint over the travel when crossing an era boundary.

| Move | Duration | Easing |
|---|---|---|
| Camera travel | 1.0–1.4 s | travel (in-out) |
| Track draw | same as travel | travel |
| Year roll | 0.8–1.0 s | roll |
| Dot pop | 0.3 s | back-out |
| Card in | 0.5 s | card (expo-out) |
| Card stagger | 0.06–0.1 s | — |
| Hold | 2–2.5 s | slow drift |

## 6. Transitions

- **Travel along the track** is the transition between milestones.
- **Zoom-out finale:** At the end, the camera pulls back to show the whole timeline with all dots lit, then lands on a final statement ("And we're just getting started.").
- **Dive-in:** Zoom into a milestone card's image to start a detailed sub-story.

## 7. Composition

- 16:9: horizontal track at about 60% of the height, the year counter top-left, and cards above the track (alternating above and below if they are dense).
- 9:16: a vertical track on the left third, with the camera moving up and cards on the right. The year sits at the top.
- Keep the focus point fixed. The world moves, the focus doesn't.

## 8. Implementation

### 8.1 Remotion (TSX)

```tsx
import {AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, Easing} from 'remotion';

type M = {year: number; tag: string; title: string; body: string};
const TRAVEL = Easing.bezier(0.65, 0, 0.35, 1), CARD = Easing.bezier(0.16, 1, 0.3, 1);
const c = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const PX_PER_YEAR = 120, FOCUS_X = 1100, TRACK_Y = 760, BEAT = 3.6;   // seconds per milestone

export const Timeline: React.FC<{items: M[]}> = ({items}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const y0 = items[0].year;
  const i = Math.min(items.length - 1, Math.floor(t / BEAT));
  const local = t - i * BEAT;
  const prevYear = i === 0 ? y0 - 2 : items[i - 1].year;
  const k = interpolate(local, [0, 1.2], [0, 1], {...c, easing: TRAVEL});
  const yearFloat = prevYear + (items[i].year - prevYear) * k;
  const camX = FOCUS_X - (yearFloat - y0) * PX_PER_YEAR - t * 8;  // world offset + slow drift
  const year = Math.round(interpolate(local, [0, 0.9], [prevYear, items[i].year], {...c, easing: Easing.bezier(0.22, 1, 0.36, 1)}));
  const last = items[items.length - 1].year;
  return (
    <AbsoluteFill style={{backgroundColor: '#F5F2EC'}}>
      <div style={{position: 'absolute', left: 110, top: 30, font: '600 240px Fraunces', color: '#15171C', fontVariantNumeric: 'tabular-nums lining-nums', letterSpacing: '-0.03em'}}>{year}</div>
      <div style={{position: 'absolute', left: 0, top: 0, transform: `translateX(${camX}px)`}}>
        {/* track: past solid, future faint */}
        <div style={{position: 'absolute', left: -3000, top: TRACK_Y, width: (last - y0) * PX_PER_YEAR + 6000, height: 3, background: 'rgba(21,23,28,0.2)'}} />
        <div style={{position: 'absolute', left: -3000, top: TRACK_Y, width: (yearFloat - y0) * PX_PER_YEAR + 3000, height: 3, background: '#15171C'}} />
        {items.map((m, j) => {
          const x = (m.year - y0) * PX_PER_YEAR;
          const appear = j < i ? 1 : j === i ? interpolate(local, [1.1, 1.6], [0, 1], {...c, easing: CARD}) : 0;
          const past = j < i ? 1 : j === i ? 0 : 0;
          return (
            <div key={m.year} style={{position: 'absolute', left: x, top: TRACK_Y}}>
              <div style={{position: 'absolute', left: -9, top: -8, width: 18, height: 18, borderRadius: 9, background: j <= i ? '#E8552D' : '#15171C', transform: `scale(${j <= i ? 1 : 0.6})`}} />
              <div style={{position: 'absolute', left: 0, bottom: 10, width: 2, height: 60 * appear, background: '#15171C'}} />
              <div style={{position: 'absolute', left: -40, bottom: 80, width: 460, padding: 28, borderRadius: 16, background: '#fff',
                boxShadow: '0 20px 50px rgba(21,23,28,0.12)', opacity: appear * (past ? 0.35 : 1),
                transform: `translateY(${(1 - appear) * 30}px) scale(${past ? 0.92 : 1})`, transformOrigin: 'bottom left'}}>
                <div style={{font: '600 18px Inter', letterSpacing: '0.14em', color: '#E8552D'}}>{m.tag}</div>
                <div style={{font: '600 44px/1.1 Fraunces', color: '#15171C', marginTop: 8}}>{m.title}</div>
                <div style={{font: '400 24px/1.4 Inter', color: '#8A8F98', marginTop: 10}}>{m.body}</div>
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
```

### 8.2 HyperFrames (HTML + GSAP)

```html
<div id="stage" data-composition-id="timeline" data-start="0" data-width="1920" data-height="1080">
  <div id="year" class="clip" data-start="0" data-duration="12" data-track-index="2">1950</div>
  <div id="world" class="clip" data-start="0" data-duration="12" data-track-index="0">
    <div id="future"></div><div id="past"></div><div id="ticks"></div>
  </div>
</div>
<style>
  #stage{background:#F5F2EC;overflow:hidden;font-family:Inter,sans-serif}
  #year{position:absolute;left:110px;top:30px;font:600 240px Fraunces,serif;letter-spacing:-.03em;color:#15171C;font-variant-numeric:tabular-nums lining-nums}
  #world{position:absolute;left:0;top:0}
  #future,#past{position:absolute;left:-3000px;top:760px;height:3px}
  #future{background:rgba(21,23,28,.2);width:12000px}#past{background:#15171C;width:3000px}
  .tick{position:absolute;top:784px;font:500 20px Inter;color:#8A8F98;transform:translateX(-50%)}
  .ms{position:absolute;top:760px}
  .dot{position:absolute;left:-9px;top:-8px;width:18px;height:18px;border-radius:9px;background:#15171C;transform:scale(.6)}
  .stem{position:absolute;left:0;bottom:10px;width:2px;height:60px;background:#15171C;transform-origin:bottom;transform:scaleY(0)}
  .card{position:absolute;left:-40px;bottom:80px;width:460px;padding:28px;box-sizing:border-box;border-radius:16px;background:#fff;box-shadow:0 20px 50px rgba(21,23,28,.12);opacity:0;transform-origin:bottom left}
  .tag{font:600 18px Inter;letter-spacing:.14em;color:#E8552D}
  .ttl{font:600 44px/1.1 Fraunces,serif;color:#15171C;margin-top:8px}
  .bdy{font:400 24px/1.4 Inter;color:#8A8F98;margin-top:10px}
</style>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js"></script>
<script>
  const ITEMS = [
    {year: 1956, tag: 'ORIGIN', title: 'The Dartmouth workshop', body: '“Artificial intelligence” gets its name.'},
    {year: 1966, tag: 'MILESTONE', title: 'ELIZA talks back', body: 'The first chatbot fools its first users.'},
    {year: 1997, tag: 'MILESTONE', title: 'Deep Blue beats Kasparov', body: 'A machine wins at the highest level of chess.'},
    {year: 2017, tag: 'RESEARCH', title: 'Attention is all you need', body: 'The transformer architecture is published.'},
  ];
  const Y0 = 1950, PPY = 50, FOCUS = 1100, BEAT = 2.9;   // compressed scale for long spans
  const world = document.getElementById('world');
  for (let y = 1950; y <= 2030; y += 10) world.insertAdjacentHTML('beforeend', `<div class="tick" style="left:${(y - Y0) * PPY}px">${y}</div>`);
  ITEMS.forEach((m) => world.insertAdjacentHTML('beforeend',
    `<div class="ms" style="left:${(m.year - Y0) * PPY}px"><div class="dot"></div><div class="stem"></div>
     <div class="card"><div class="tag">${m.tag}</div><div class="ttl">${m.title}</div><div class="bdy">${m.body}</div></div></div>`));
  const ms = [...document.querySelectorAll('.ms')];
  const cam = {year: Y0}, yr = document.getElementById('year');
  const update = () => {
    gsap.set(world, {x: FOCUS - (cam.year - Y0) * PPY});
    gsap.set('#past', {width: 3000 + (cam.year - Y0) * PPY});
    yr.textContent = Math.round(cam.year);
  };
  const tl = gsap.timeline({paused: true, onUpdate: update});
  ITEMS.forEach((m, i) => {
    const t = i * BEAT, el = ms[i];
    tl.to(cam, {year: m.year, duration: 1.2, ease: 'power2.inOut'}, t)
      .to(el.querySelector('.dot'), {scale: 1, backgroundColor: '#E8552D', duration: 0.3, ease: 'back.out(2)'}, t + 1.1)
      .to(el.querySelector('.stem'), {scaleY: 1, duration: 0.25, ease: 'expo.out'}, t + 1.2)
      .fromTo(el.querySelector('.card'), {opacity: 0, y: 30}, {opacity: 1, y: 0, duration: 0.5, ease: 'expo.out'}, t + 1.3)
      .from(el.querySelectorAll('.tag,.ttl,.bdy'), {opacity: 0, y: 10, duration: 0.4, ease: 'expo.out', stagger: 0.08}, t + 1.35);
    if (i > 0) tl.to(ms[i - 1].querySelector('.card'), {opacity: 0.35, scale: 0.92, duration: 0.4, ease: 'power2.inOut'}, t);
  });
  window.__timelines = window.__timelines || {};
  window.__timelines.timeline = tl;
  update();
</script>
```

### 8.3 Claude Motion (prompt brief)

```
Style: Animated Timeline. 16:9, 45 s, "A short history of <topic>" for <audience>, plays on YouTube and LinkedIn.
Warm paper #F5F2EC, ink #15171C, accent #E8552D. One horizontal track at ~60% height: past solid, future faint; decade ticks in small Inter.
Huge rolling year counter top-left (Fraunces 600, tabular figures).
For each milestone: camera glides along the track (1.2 s, ease-in-out) as the year rolls → orange dot pops → stem grows → white card rises in with tag (small caps, accent), Fraunces headline, one-line Inter body (staggered 0.08 s) → hold 2.2 s with slow drift → card dims to 35% as the next travel starts.
Finale: zoom out to the whole timeline, all dots lit, final line "<closing statement>".
Milestones: <year — tag — headline — one sentence> × 6–10.
```

## 9. Do / Don't

**Do**
- Keep the camera continuous along one track.
- Make the year the hero. It orients the viewer instantly.
- Keep each milestone to one headline and one sentence.

**Don't**
- Cut between milestones or show all cards at once (except in the finale).
- Scale travel time to the year gap. Long gaps become boring. Keep travel constant.
- Use more than one accent color.
- Use proportional (non-tabular) figures for the year counter, because they jitter.

## 10. QA checklist

- [ ] Dates and facts are correct and sourced
- [ ] The year counter lands exactly on each milestone year
- [ ] Each card holds at least 2 s and is readable on a phone
- [ ] The track is solid behind the camera and faint ahead, with no gaps
