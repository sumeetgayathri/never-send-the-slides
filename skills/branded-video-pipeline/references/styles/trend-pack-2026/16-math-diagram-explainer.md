---
id: math-diagram-explainer
name: Math & Diagram Explainer
aliases: [3Blue1Brown style, Manim style, mathematical animation, technical diagram explainer, concept visualization]
energy: low-medium
explainer: true
best_for: [math and science concepts, ML/AI explainers, algorithms, physics, finance formulas, technical education]
aspect_ratios: [16:9, 1:1, 9:16]
typical_duration_s: [30, 90, 300]
fps: 30 (60 for smooth curves)
frameworks: [remotion, hyperframes, claude-motion]
requires_shared_conventions: README.md#shared-conventions
---

# Math & Diagram Explainer

![Math & Diagram Explainer: still frame at 5 s](images/16-math-diagram-explainer.png)

*Screen grab: the frame at 5 s, rendered in headless Chrome from the HyperFrames example in this spec.*

**See it in the wild:**

- [Prompt Motion, “Mathematics motion showreel”](https://prompt-motion.com/math-files-39c9d0): a prompt-generated reel of animated charts and diagrams.
- [Manim Community](https://github.com/ManimCommunity/manim): the engine behind 3Blue1Brown, which set the visual language this style borrows.

## 1. Summary

Precise geometry on a dark canvas explains an idea step by step. Axes draw themselves, curves trace out, equations write on and morph term by term, and a glowing dot slides along a function while a tangent line follows it. The style was popularised by 3Blue1Brown and its open-source engine, Manim. Its power is **continuity**: nothing pops in from nowhere, and every new object is derived visibly from an old one. That makes it the most trusted look for explaining technical ideas, and it is pure code, so it suits prompt-driven tools well.

## 2. Visual DNA

- **Canvas:** A near-black warm-gray background (`#1C1C1C`) with no texture. Optional faint grid lines (8% opacity) in coordinate scenes.
- **Strokes:** Clean vector strokes at 3–4 px. Axes are light gray. Curves use saturated "chalk-on-slate" colors (blue, yellow, green, red, pink), each with a fixed meaning.
- **Color = meaning:** Each variable keeps its color everywhere, in the equation, on the graph and in labels. For example, *x* is always blue and *f(x)* is always yellow.
- **Math type:** Real typeset math (KaTeX or MathJax rendered to SVG, or LaTeX in Manim) in a serif math face. Labels sit next to the objects they name.
- **Highlights:** A soft rectangle or underline appears around the term being discussed, and the rest dims to 40%.
- **Fills:** Areas under curves use semi-transparent fills (20–35%) of the curve's color.

## 3. Design tokens

```json
{
  "color": {
    "bg": "#1C1C1C",
    "grid": "rgba(255,255,255,0.08)",
    "axis": "#BBBBBB",
    "text": "#ECECEC",
    "blue": "#58C4DD",
    "yellow": "#F7D96F",
    "green": "#83C167",
    "red": "#FC6255",
    "pink": "#D147BD",
    "teal": "#5CD0B3",
    "dim": 0.4
  },
  "stroke": { "axisPx": 2.5, "curvePx": 4, "tangentPx": 3, "dotRadiusPx": 9 },
  "type": {
    "math": "'STIX Two Text', 'Latin Modern Math', 'Cambria Math', serif (prefer KaTeX/MathJax SVG)",
    "label": "'STIX Two Text', serif, italic for variables",
    "ui": "'Inter', sans-serif (titles only)",
    "sizes_px_1080h": { "equation": 64, "label": 40, "title": 56, "tick": 24 }
  },
  "timing_s": {
    "create": 1.0,
    "write": 1.2,
    "transform": 1.0,
    "fadeIn": 0.5,
    "indicate": 0.6,
    "pauseBetweenSteps": 0.5,
    "hold": 1.5
  },
  "easing": {
    "smooth": "cubic-bezier(0.45, 0, 0.55, 1)  (Manim's 'smooth' ≈ sine/smoothstep in-out)",
    "rushInto": "cubic-bezier(0.55, 0, 1, 0.45)",
    "rushFrom": "cubic-bezier(0, 0.55, 0.45, 1)",
    "linear": "for values driven along a curve (ValueTracker)"
  }
}
```

## 4. Typography rules

1. Set equations as real math (KaTeX or MathJax), never as plain sans-serif text. Use italic serif variables and upright functions (sin, log).
2. Color each symbol to match its graph object.
3. Keep one equation on screen at a time, and transform it into the next one instead of replacing it.
4. Titles (rare) use Inter 500, small, in the top-left. The math is the hero.

## 5. Motion language (Manim vocabulary)

| Manim-style move | What it does | Duration | Easing |
|---|---|---|---|
| **Create** | Stroke draws on (dashoffset) | 1.0 s | smooth |
| **Write** | Equation glyphs draw on in order, left to right | 1.0–1.5 s | smooth |
| **FadeIn(shift)** | Fade plus 20 px drift | 0.5 s | smooth |
| **Transform** | Morph shape A into B, or equation terms to new positions | 1.0 s | smooth |
| **Indicate** | Scale 1.2× and flash yellow, then back | 0.6 s | there and back |
| **ValueTracker** | A dot slides along a curve, with dependent objects (tangent, labels) updating live | 2–4 s | smooth or linear |
| **ReplacementTransform** | Old equation morphs into new equation, matching terms | 1.0 s | smooth |

Rules:
- Show **one step at a time**, with a 0.3–0.6 s pause after each so the viewer can absorb it.
- **Derive, don't replace.** New objects grow out of existing ones (a copy of a term flies into a new equation, or a curve is reshaped).
- Camera moves are rare and slow: zoom into a region or pan along an axis, with `smooth` easing over 1.5–2 s.

## 6. Transitions

- **Transform-through:** The last object of a step becomes the first object of the next.
- **Fade out everything except the key result**, which then moves to the corner as a reference.
- **Camera zoom** into a detail of the graph.
- **Avoid:** Wipes, slides and flashy cuts.

## 7. Composition

- Put the coordinate plane on the left or center 60%, and the equation top-right or above the plane.
- Keep labels touching their objects (tick labels, the curve's name at its end).
- Use generous empty space. At most 3–4 colored objects on screen.
- 9:16: the equation on top, the graph below it, cropped tighter.

## 8. Implementation

### 8.1 Remotion (TSX)

Use SVG for everything: plot functions to path strings, `evolvePath` for **Create**, and computed points for the **ValueTracker** dot and tangent. Render equations with KaTeX to HTML or SVG (`katex.renderToString`) and reveal them with a clip.

```tsx
import {AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, Easing} from 'remotion';
import {evolvePath} from '@remotion/paths';

const SMOOTH = Easing.bezier(0.45, 0, 0.55, 1);
const c = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const W = 1920, H = 1080, O = {x: 380, y: 620}, U = 120;   // origin and pixels per unit
const toPx = (x: number, y: number) => [O.x + x * U, O.y - y * U] as const;
const plot = (f: (x: number) => number, x0: number, x1: number, n = 200) =>
  'M ' + Array.from({length: n + 1}, (_, i) => { const x = x0 + (x1 - x0) * (i / n); return toPx(x, f(x)).join(' '); }).join(' L ');

export const TangentScene: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const f = (x: number) => Math.sin(x) * 1.3 + 0.12 * x;
  const df = (x: number) => Math.cos(x) * 1.3 + 0.12;
  const axisP = interpolate(t, [0, 1], [0, 1], {...c, easing: SMOOTH});
  const curveP = interpolate(t, [1.1, 2.3], [0, 1], {...c, easing: SMOOTH});
  const xs = interpolate(t, [2.8, 6.8], [0.4, 8.6], {...c, easing: SMOOTH});   // ValueTracker
  const show = interpolate(t, [2.6, 3.0], [0, 1], c);
  const curve = plot(f, 0, 9.4);
  const {strokeDasharray, strokeDashoffset} = evolvePath(curveP, curve);
  const [px, py] = toPx(xs, f(xs));
  const m = df(xs), L = 1.4;
  const [ax, ay] = toPx(xs - L, f(xs) - m * L), [bx, by] = toPx(xs + L, f(xs) + m * L);
  return (
    <AbsoluteFill style={{backgroundColor: '#1C1C1C'}}>
      <svg width={W} height={H}>
        <line x1={O.x - 60} y1={O.y} x2={O.x - 60 + (1300 * axisP)} y2={O.y} stroke="#BBBBBB" strokeWidth={2.5} />
        <line x1={O.x} y1={O.y + 260} x2={O.x} y2={O.y + 260 - 600 * axisP} stroke="#BBBBBB" strokeWidth={2.5} />
        <path d={curve} fill="none" stroke="#F7D96F" strokeWidth={4} strokeDasharray={strokeDasharray} strokeDashoffset={strokeDashoffset} />
        <g opacity={show}>
          <line x1={ax} y1={ay} x2={bx} y2={by} stroke="#83C167" strokeWidth={3} />
          <circle cx={px} cy={py} r={9} fill="#58C4DD" />
          <text x={px + 18} y={py - 18} fill="#83C167" fontFamily="STIX Two Text" fontStyle="italic" fontSize={36}>
            slope = {m.toFixed(2)}
          </text>
        </g>
      </svg>
      <div style={{position: 'absolute', right: 160, top: 120, font: 'italic 64px "STIX Two Text"', color: '#ECECEC',
        clipPath: `inset(0 ${100 - interpolate(t, [0.4, 1.6], [0, 100], {...c, easing: SMOOTH})}% 0 0)`}}>
        <span style={{color: '#F7D96F'}}>f</span>(<span style={{color: '#58C4DD'}}>x</span>) = 1.3 sin <span style={{color: '#58C4DD'}}>x</span> + 0.12<span style={{color: '#58C4DD'}}>x</span>
      </div>
    </AbsoluteFill>
  );
};
```

For production-grade math, render LaTeX with KaTeX at build time into SVG paths. Then use `evolvePath` on each glyph path for a true **Write** effect.

### 8.2 HyperFrames (HTML + GSAP)

```html
<div id="stage" data-composition-id="math" data-start="0" data-width="1920" data-height="1080" style="background:#1C1C1C">
  <svg id="plane" class="clip" data-start="0" data-duration="8" data-track-index="0" viewBox="0 0 1920 1080">
    <g id="grid"></g>
    <line id="xa" x1="320" y1="620" x2="1700" y2="620" stroke="#BBBBBB" stroke-width="2.5"/>
    <line id="ya" x1="380" y1="880" x2="380" y2="250" stroke="#BBBBBB" stroke-width="2.5"/>
    <path id="area" fill="#F7D96F" fill-opacity="0.22"/>
    <path id="curve" fill="none" stroke="#F7D96F" stroke-width="4" stroke-linecap="round"/>
    <line id="tan" stroke="#83C167" stroke-width="3" stroke-linecap="round"/>
    <circle id="dot" r="9" fill="#58C4DD"/>
    <text id="slope" fill="#83C167" font-family="STIX Two Text" font-style="italic" font-size="36"></text>
  </svg>
  <div id="eq" class="clip" data-start="0" data-duration="8" data-track-index="1">
    <span class="y">f</span>(<span class="b">x</span>) = 1.3 sin <span class="b">x</span> + 0.12<span class="b">x</span>
  </div>
  <div id="eq2" class="clip" data-start="0" data-duration="8" data-track-index="2">
    <span class="g">f′</span>(<span class="b">x</span>) = 1.3 cos <span class="b">x</span> + 0.12
  </div>
</div>
<style>
  #plane{position:absolute;inset:0;width:100%;height:100%}
  #eq,#eq2{position:absolute;right:150px;font:italic 60px 'STIX Two Text',serif;color:#ECECEC}
  #eq{top:110px}#eq2{top:200px}
  .y{color:#F7D96F}.b{color:#58C4DD}.g{color:#83C167}
</style>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js"></script>
<script>
  const O = {x: 380, y: 620}, U = 120;
  const f = (x) => Math.sin(x) * 1.3 + 0.12 * x, df = (x) => Math.cos(x) * 1.3 + 0.12;
  const P = (x, y) => [O.x + x * U, O.y - y * U];
  const pts = Array.from({length: 241}, (_, i) => P(i / 240 * 10.5, f(i / 240 * 10.5)));
  const d = 'M ' + pts.map(p => p.join(' ')).join(' L ');
  const curve = document.getElementById('curve'); curve.setAttribute('d', d);
  // Faint grid
  const grid = document.getElementById('grid');
  for (let i = -2; i <= 11; i++) grid.insertAdjacentHTML('beforeend', `<line x1="${O.x + i * U}" y1="250" x2="${O.x + i * U}" y2="880" stroke="rgba(255,255,255,.08)"/>`);
  for (let j = -2; j <= 3; j++) grid.insertAdjacentHTML('beforeend', `<line x1="320" y1="${O.y - j * U}" x2="1700" y2="${O.y - j * U}" stroke="rgba(255,255,255,.08)"/>`);
  const L = curve.getTotalLength(); curve.style.strokeDasharray = L; curve.style.strokeDashoffset = L;

  const tracker = {x: 0.4, show: 0};
  const update = () => {
    const x = tracker.x, y = f(x), m = df(x), [px, py] = P(x, y), [ax, ay] = P(x - 1.4, y - m * 1.4), [bx, by] = P(x + 1.4, y + m * 1.4);
    const dot = document.getElementById('dot'), tan = document.getElementById('tan'), s = document.getElementById('slope');
    dot.setAttribute('cx', px); dot.setAttribute('cy', py);
    Object.entries({x1: ax, y1: ay, x2: bx, y2: by}).forEach(([k, v]) => tan.setAttribute(k, v));
    s.setAttribute('x', px + 20); s.setAttribute('y', py - 22); s.textContent = `slope = ${m.toFixed(2)}`;
    // Area under the curve from 0 to x
    const a = pts.filter(p => p[0] <= px);
    document.getElementById('area').setAttribute('d', a.length ? `M ${O.x} ${O.y} L ${a.map(p => p.join(' ')).join(' L ')} L ${px} ${O.y} Z` : '');
    [dot, tan, s].forEach(el => el.style.opacity = tracker.show);
    document.getElementById('area').style.opacity = tracker.show;
  };
  const tl = gsap.timeline({paused: true, onUpdate: update});
  tl.from(['#xa', '#ya'], {attr: {x2: (i) => i ? 380 : 320, y2: (i) => i ? 880 : 620}, duration: 1, ease: 'sine.inOut'}, 0)
    .from('#grid', {opacity: 0, duration: 0.8}, 0.3)
    .fromTo('#eq', {clipPath: 'inset(0 100% 0 0)'}, {clipPath: 'inset(0 0% 0 0)', duration: 1.2, ease: 'sine.inOut'}, 0.4)
    .to(curve, {strokeDashoffset: 0, duration: 1.2, ease: 'sine.inOut'}, 1.1)
    .to(tracker, {show: 1, duration: 0.4}, 2.5)
    .to(tracker, {x: 8.6, duration: 4, ease: 'sine.inOut'}, 2.8)
    .fromTo('#eq2', {opacity: 0, y: 20}, {opacity: 1, y: 0, duration: 0.5, ease: 'sine.inOut'}, 3.0);
  window.__timelines = window.__timelines || {};
  window.__timelines.math = tl;
  update();
</script>
```

### 8.3 Claude Motion (prompt brief)

```
Style: Math & Diagram Explainer (3Blue1Brown/Manim-like). 16:9, 60 s, explains <concept, e.g. what a derivative is> to <audience>.
Background #1C1C1C. Colors carry meaning and never change: x = blue #58C4DD, f(x) = yellow #F7D96F, slope = green #83C167, error = red #FC6255.
Real typeset math (serif italic variables), each symbol colored like its graph object.
Steps (one at a time, 0.5 s pause after each): axes draw on → equation writes on left-to-right → curve traces → a blue dot slides along the curve with a green tangent line and live "slope = …" label → shade area under the curve → transform f(x) into f′(x) term by term.
Easing: smooth in-out (~1 s per action). No wipes, no bouncy motion. Derive every new object from an existing one.
```

## 9. Do / Don't

**Do**
- Keep one consistent color per concept for the whole video.
- Animate *derivations*: terms move, objects grow out of other objects.
- Pause after each step. Understanding needs beats of stillness.

**Don't**
- Set math in a sans-serif UI font or as plain text like `x^2`.
- Show the full final equation at once.
- Use bouncy springs, glows or textures. Precision is the aesthetic.
- Put more than about 4 colored elements on screen.

## 10. QA checklist

- [ ] Every symbol's color matches its graph object
- [ ] The math is correct, so plotted values match the equation
- [ ] Each step has a visible pause before the next one
- [ ] No object appears without an origin (it is created, written or transformed)
