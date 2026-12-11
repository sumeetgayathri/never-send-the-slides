---
id: data-storytelling
name: Animated Data Storytelling
aliases: [motion infographics, animated charts, data viz motion, report-to-video, explainer charts]
energy: low-medium
explainer: true
best_for: [quarterly results, research findings, report summaries, investor updates, internal all-hands, news explainers]
aspect_ratios: [16:9, 1:1, 9:16]
typical_duration_s: [15, 45, 90]
fps: 30
frameworks: [remotion, hyperframes, claude-motion]
requires_shared_conventions: README.md#shared-conventions
---

# Animated Data Storytelling

![Animated Data Storytelling: still frame at 3.5 s](images/08-data-storytelling.png)

*Screen grab: the frame at 3.5 s, rendered in headless Chrome from the HyperFrames example in this spec.*

**See it in the wild:**

- [Hans Rosling, “200 Countries, 200 Years, 4 Minutes” (BBC, The Joy of Stats)](https://www.youtube.com/watch?v=jbkSRLYSojo): the benchmark for animated data storytelling, with one insight per beat and data built in narrative order.

## 1. Summary

This style turns numbers into a narrative. Charts build in the order a person would explain them. One insight is highlighted at a time, and everything else is de-emphasized. Annotations and big callout numbers carry the "so what". In 2026, text-to-motion tools such as Claude Motion and code-based renderers have made report-to-video the fastest-growing motion use case. The emphasis is on clarity and honesty with a premium finish, not decoration.

## 2. Core principle: one insight per beat

Every scene answers one question and states its takeaway in words, as a headline sentence and not a topic label. "Revenue grew 38%, driven by EMEA" is a takeaway. "Revenue by region" is only a label.

## 3. Visual DNA

- **Clean canvas:** Light (`#FAFAF7`) or dark (`#0E1116`) background with generous margins.
- **Muted base plus one highlight:** All data is gray or desaturated. Only the focus series or bar gets the accent color.
- **Minimal chart chrome:** No gridlines, or faint ones at 8% opacity. No borders. Label directly on the data instead of using legends.
- **Big number callouts:** A hero stat set at 160–240 px with a small label and a delta chip (▲ 38%).
- **Annotations:** Thin leader lines (1.5 px) and short notes placed beside data points.
- **Icons:** Simple line icons (2 px stroke) only when they add meaning.

## 4. Design tokens

```json
{
  "color": {
    "light": { "bg": "#FAFAF7", "fg": "#14161A", "muted": "#9AA0A6", "dataBase": "#D5D8DC", "grid": "rgba(20,22,26,0.08)" },
    "dark":  { "bg": "#0E1116", "fg": "#F1F3F5", "muted": "#7D8590", "dataBase": "#3A414B", "grid": "rgba(241,243,245,0.08)" },
    "accent": "#2F6BFF",
    "positive": "#12B76A",
    "negative": "#F04438",
    "categorical": ["#2F6BFF", "#F79009", "#12B76A", "#7A5AF8", "#EE46BC"]
  },
  "type": {
    "display": "'Inter', 'IBM Plex Sans', sans-serif",
    "numeric": "'Inter' with font-variant-numeric: tabular-nums",
    "sizes_px_1080h": { "heroStat": 200, "headline": 56, "axis": 22, "annotation": 26, "source": 18 }
  },
  "chart": {
    "barRadiusPx": 6,
    "barGapRatio": 0.3,
    "lineWidthPx": 4,
    "dotRadiusPx": 8,
    "marginPx": { "top": 180, "right": 120, "bottom": 120, "left": 140 }
  },
  "timing_frames_30fps": {
    "headlineIn": 15,
    "axisIn": 12,
    "barGrow": 24,
    "barStagger": 3,
    "lineDraw": 45,
    "countUp": 30,
    "highlightShift": 15,
    "annotationIn": 12,
    "readHold": 60
  },
  "easing": {
    "grow": "cubic-bezier(0.22, 1, 0.36, 1)",
    "line": "cubic-bezier(0.45, 0, 0.55, 1)",
    "emphasis": "cubic-bezier(0.65, 0, 0.35, 1)"
  }
}
```

## 5. Typography rules

1. Use one sans family. Numbers always use `tabular-nums` so count-ups don't jitter.
2. The headline sentence goes at the top-left, at 48–64 px, and is never more than 2 lines.
3. Axis labels go in the muted color at 20–24 px. Remove all labels that aren't needed.
4. Every data scene gets a source line at the bottom-left at 18 px (`Source: Q3 2026 internal report`).
5. Format numbers for humans: `$4.2M`, not `4,213,882`.

## 6. Motion language: the build order

Build each chart in this exact order:

1. **Headline** fades and rises in (15 f).
2. **Axes and baseline** draw in (12 f). The baseline extends from left to right.
3. **Data grows from the baseline.** Bars grow upward with a 3 f stagger in reading order. Lines draw on from left to right (45 f). Pies and donuts sweep clockwise from 12 o'clock.
4. **Count-ups** on the hero numbers run in sync with the data growth (30 f).
5. **Highlight shift:** Everything goes to `dataBase` gray except the focus element, which goes to the accent (15 f).
6. **Annotation:** The leader line draws, then the note fades in (12 f).
7. **Hold** for at least 2 s (60 f) so the viewer can read. Data scenes need more hold time than any other style.

Motion is calm and purposeful. No bounces, because overshoot misrepresents values. Never animate a value past its true number.

| Move | Duration (f) | Easing |
|---|---|---|
| Bar grow | 24 | grow |
| Bar stagger | 2–4 | — |
| Line draw | 40–60 | line |
| Count-up | 30 | grow |
| Highlight shift | 15 | emphasis |
| Morph chart type (bar → line) | 30 | emphasis |
| Read hold | ≥ 60 | — |

## 7. Transitions

- **Chart morph:** Bars collapse into points that become the next line chart, or a hero number shrinks into its bar. The data transitions, not the frame.
- **Zoom to detail:** The camera scales into one bar or region, which becomes the next scene's full chart.
- **Clean push:** The whole scene slides left (20 f, emphasis easing) and the next one follows.
- **Avoid:** Glitch effects, spins, and anything that distorts the data's proportions mid-hold.

## 8. Composition

- 16:9: the headline is top-left, the chart takes about 70% of the frame below, and an annotation or hero stat sits in the right third.
- 9:16: the headline is on top, the hero stat in the middle, and a simplified chart (max 5 bars) on the bottom.
- Show at most 7 bars or categories and 3 lines. Aggregate the rest into "Other".
- Bar charts always start at zero.

## 9. Implementation

### 9.1 Remotion (TSX)

```tsx
import {AbsoluteFill, useCurrentFrame, interpolate, Easing} from 'remotion';
import {evolvePath} from '@remotion/paths';

const GROW = Easing.bezier(0.22, 1, 0.36, 1);
const EMPH = Easing.bezier(0.65, 0, 0.35, 1);
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

type Datum = {label: string; value: number};

export const BarStory: React.FC<{data: Datum[]; focus: number; headline: string; source: string}> = ({data, focus, headline, source}) => {
  const frame = useCurrentFrame();
  const W = 1920, H = 1080, m = {t: 220, r: 120, b: 140, l: 140};
  const cw = W - m.l - m.r, ch = H - m.t - m.b;
  const max = Math.max(...data.map((d) => d.value));
  const bw = (cw / data.length) * 0.7;
  const head = interpolate(frame, [0, 15], [0, 1], {...clamp, easing: GROW});
  const base = interpolate(frame, [10, 22], [0, 1], {...clamp, easing: GROW});
  const hl = interpolate(frame, [70, 85], [0, 1], {...clamp, easing: EMPH});
  const ann = interpolate(frame, [88, 100], [0, 1], clamp);

  return (
    <AbsoluteFill style={{backgroundColor: '#FAFAF7', fontFamily: 'Inter', fontVariantNumeric: 'tabular-nums'}}>
      <div style={{position: 'absolute', left: m.l, top: 80, font: '600 56px Inter', color: '#14161A',
        opacity: head, transform: `translateY(${(1 - head) * 20}px)`}}>{headline}</div>
      <svg width={W} height={H} style={{position: 'absolute'}}>
        <line x1={m.l} x2={m.l + cw * base} y1={m.t + ch} y2={m.t + ch} stroke="#14161A" strokeWidth={2} />
        {data.map((d, i) => {
          const g = interpolate(frame, [20 + i * 3, 44 + i * 3], [0, 1], {...clamp, easing: GROW});
          const h = (d.value / max) * ch * g;
          const x = m.l + (cw / data.length) * i + (cw / data.length - bw) / 2;
          const isF = i === focus;
          const op = isF ? 1 : 1 - 0.4 * hl;
          return (
            <g key={d.label} opacity={op}>
              <rect x={x} y={m.t + ch - h} width={bw} height={h} rx={6} fill={isF ? `color-mix(in srgb, #2F6BFF ${hl * 100}%, #D5D8DC)` : '#D5D8DC'} />
              <text x={x + bw / 2} y={m.t + ch + 40} textAnchor="middle" fontSize={22} fill="#9AA0A6">{d.label}</text>
              <text x={x + bw / 2} y={m.t + ch - h - 16} textAnchor="middle" fontSize={26} fontWeight={600} fill="#14161A" opacity={g}>
                {Math.round(d.value * g)}
              </text>
            </g>
          );
        })}
      </svg>
      <div style={{position: 'absolute', right: m.r, top: 140, width: 600, textAlign: 'right', font: '500 28px Inter', color: '#2F6BFF', opacity: ann}}>
        EMEA drove 61% of the growth.
      </div>
      <div style={{position: 'absolute', left: m.l, bottom: 40, font: '400 18px Inter', color: '#9AA0A6'}}>{source}</div>
    </AbsoluteFill>
  );
};

// Line draw helper
export const DrawLine: React.FC<{d: string; start: number; dur?: number}> = ({d, start, dur = 45}) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [start, start + dur], [0, 1], {...clamp, easing: Easing.bezier(0.45, 0, 0.55, 1)});
  const {strokeDasharray, strokeDashoffset} = evolvePath(p, d);
  return <path d={d} fill="none" stroke="#2F6BFF" strokeWidth={4} strokeLinecap="round" strokeDasharray={strokeDasharray} strokeDashoffset={strokeDashoffset} />;
};
```

Pass the data as Remotion `defaultProps` or `inputProps` so the same composition can render any dataset. For scales and paths, `d3-scale` and `d3-shape` work well inside Remotion, since they are pure functions.

### 9.2 HyperFrames (HTML + GSAP)

```html
<div id="stage" data-composition-id="bars" data-start="0" data-width="1920" data-height="1080"
     data-composition-variables='{"values":[42,55,61,88,73],"labels":["NA","LATAM","APAC","EMEA","Other"],"focus":3}'>
  <h2 id="hl" class="clip" data-start="0" data-duration="8" data-track-index="0">Revenue grew 38%, driven by EMEA</h2>
  <svg id="chart" class="clip" data-start="0" data-duration="8" data-track-index="1" viewBox="0 0 1920 1080"></svg>
  <p id="note" class="clip" data-start="0" data-duration="8" data-track-index="2">EMEA drove 61% of the growth.</p>
</div>
<style>
  #stage{background:#FAFAF7;font-family:Inter,sans-serif;font-variant-numeric:tabular-nums}
  #hl{position:absolute;left:140px;top:60px;font-weight:600;font-size:56px;color:#14161A;margin:0}
  #chart{position:absolute;inset:0;width:100%;height:100%}
  #note{position:absolute;right:120px;top:140px;width:600px;text-align:right;margin:0;font-size:28px;font-weight:500;color:#2F6BFF}
</style>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js"></script>
<script>
  const vars = JSON.parse(document.getElementById('stage').dataset.compositionVariables);
  const svg = document.getElementById('chart'), NS = 'http://www.w3.org/2000/svg';
  const m = { t: 220, r: 120, b: 140, l: 140 }, cw = 1920 - m.l - m.r, ch = 1080 - m.t - m.b;
  const max = Math.max(...vars.values), slot = cw / vars.values.length, bw = slot * 0.7;
  const base = document.createElementNS(NS, 'line');
  Object.entries({ x1: m.l, x2: m.l + cw, y1: m.t + ch, y2: m.t + ch, stroke: '#14161A', 'stroke-width': 2 }).forEach(([k, v]) => base.setAttribute(k, v));
  svg.appendChild(base);
  const bars = vars.values.map((v, i) => {
    const r = document.createElementNS(NS, 'rect');
    const x = m.l + slot * i + (slot - bw) / 2, h = (v / max) * ch;
    Object.entries({ x, y: m.t + ch - h, width: bw, height: h, rx: 6, fill: '#D5D8DC' }).forEach(([k, val]) => r.setAttribute(k, val));
    svg.appendChild(r); return r;
  });
  const tl = gsap.timeline({ paused: true });
  tl.from('#hl', { y: 20, opacity: 0, duration: 0.5, ease: 'expo.out' }, 0)
    .from(base, { attr: { x2: m.l }, duration: 0.4, ease: 'expo.out' }, 0.33)
    .from(bars, { scaleY: 0, transformOrigin: '50% 100%', duration: 0.8, ease: 'expo.out', stagger: 0.1 }, 0.67)
    .to(bars.filter((_, i) => i !== vars.focus), { opacity: 0.6, duration: 0.5, ease: 'power2.inOut' }, 2.33)
    .to(bars[vars.focus], { fill: '#2F6BFF', duration: 0.5, ease: 'power2.inOut' }, 2.33)
    .from('#note', { opacity: 0, duration: 0.4 }, 2.93);
  window.__timelines = window.__timelines || {};
  window.__timelines.bars = tl;
</script>
```

The `data-composition-variables` values can be overridden at render time, so one template can render many datasets.

### 9.3 Claude Motion (prompt brief)

Claude Motion accepts attached source material (a report, spreadsheet, or images). Attach the data and write:

```
Style: Animated Data Storytelling. 16:9, 45 s, for <audience, e.g. the board>, plays <in a meeting room / LinkedIn>.
Light theme #FAFAF7, all data gray #D5D8DC, one accent #2F6BFF for the focus element only. Inter, tabular numbers.
Scenes (one insight each, headline written as a full takeaway sentence):
 1) Hero stat: "$4.2M ARR, up 38%" with count-up and a ▲ delta chip.
 2) Bar chart by region (attached sheet, tab "Regions"), focus = EMEA, annotation "EMEA drove 61% of growth".
 3) Line chart of monthly retention, draw-on left→right, annotate the inflection in June.
Build order per chart: headline → baseline → data grows (no bounce) → highlight focus → annotation → hold ≥2 s.
Source line bottom-left on every data scene. Transitions: chart morphs or clean push.
```

## 10. Do / Don't

**Do**
- Write headlines as takeaways.
- Start bars at zero and keep the proportions truthful in every frame.
- Hold each insight long enough to read (about 1 s per 3 words, plus 1 s for the chart).

**Don't**
- Use spring overshoot on data values.
- Use 3D charts, perspective tilts, or exploding pies.
- Show more than one highlight color per scene.
- Use legends when direct labels fit.

## 11. QA checklist

- [ ] Final rendered values exactly match the source data
- [ ] Count-ups land on the true number with the correct formatting
- [ ] Every data scene has a source line
- [ ] There is no overshoot in any data animation
- [ ] Each scene has exactly one highlighted element
