---
id: isometric-3d-explainer
name: Isometric 3D Explainer
aliases: [isometric motion, iso explainer, 2.5D systems explainer, isometric illustration animation]
energy: medium
explainer: true
best_for: [how-it-works videos, SaaS/fintech/infra explainers, system and data-flow diagrams, onboarding, process walkthroughs]
aspect_ratios: [16:9, 1:1, 9:16]
typical_duration_s: [30, 60, 90]
fps: 30
frameworks: [remotion, hyperframes, claude-motion]
requires_shared_conventions: README.md#shared-conventions
---

# Isometric 3D Explainer

![Isometric 3D Explainer: still frame at 2.95 s](images/11-isometric-3d-explainer.png)

*Screen grab: the frame at 2.95 s, rendered in headless Chrome from the HyperFrames example in this spec.*

**See it in the wild:**

- [Extrafazant, isometric motion on Dribbble](https://dribbble.com/Extrafazant): isometric animated scenes with routes and vehicles moving across an iso world.
- [Creative Bloq, “Isometric motion graphics video does all the talking”](https://creativebloq.com/animation/isometric-motion-graphics-video-does-all-talking-81412756): Kasra Design's isometric explainer for a sharing platform.

## 1. Summary

A clean, miniature world is drawn in isometric projection: blocks, platforms, devices, servers, and buildings on a shared ground plane at a fixed 30° angle. Objects rise out of the floor, data packets travel along paths between them, and the camera glides over the scene to follow the story. It is the go-to look for explaining *systems*, meaning anything with parts that connect, such as payments, infrastructure, logistics, or workflows. It looks premium and orderly, and because the geometry is flat-shaded it can be built in code without a 3D engine.

## 2. Visual DNA

- **Projection:** True isometric, with the x axis at +30°, the y axis at −30°, and z vertical. Every object uses the same projection, with no perspective.
- **Three-tone shading:** Every block has a top face (lightest), a left face (mid), and a right face (darkest), all from one base hue. The light comes from the top-left and never moves.
- **Ground plane:** A large soft-colored floor or floating platforms with rounded edges. An optional faint iso grid sits at 6–8% opacity.
- **Objects:** Simple, chunky, low-detail blocks (servers, phones, cards, buildings, coins) with rounded vertical edges where possible.
- **Connectors:** Paths on the ground plane, with dashed or solid lines along the iso axes, carrying small glowing "packets".
- **Labels:** Flat 2D labels or pills that face the camera, anchored to objects with a short leader line.
- **Palette:** Soft pastels or brand tints on a light background, or rich jewel tones on deep navy for dark mode.

## 3. Design tokens

```json
{
  "color": {
    "light": { "bg": "#EEF2F8", "floor": "#FFFFFF", "floorEdge": "#D9E0EC", "grid": "rgba(40,60,110,0.07)", "ink": "#1B2340", "muted": "#7A86A6" },
    "dark":  { "bg": "#0D1330", "floor": "#18204A", "floorEdge": "#0A0F26", "grid": "rgba(160,180,255,0.08)", "ink": "#EEF1FF", "muted": "#8C96C4" },
    "hues": {
      "blue":   { "top": "#8FB3FF", "left": "#5B86F0", "right": "#3E64C8" },
      "violet": { "top": "#C3A8FF", "left": "#9473F0", "right": "#6E50C8" },
      "teal":   { "top": "#8EE6D3", "left": "#45C3A8", "right": "#2C9A84" },
      "coral":  { "top": "#FFB4A1", "left": "#F27E63", "right": "#CC5A41" },
      "amber":  { "top": "#FFD98A", "left": "#F2B33D", "right": "#C98A1A" }
    },
    "packet": "#FFFFFF",
    "packetGlow": "rgba(120,170,255,0.8)",
    "shadow": "rgba(27,35,64,0.12)"
  },
  "iso": {
    "angleDeg": 30,
    "unitPx": 48,
    "cos30": 0.8660254,
    "sin30": 0.5,
    "edgeRadiusPx": 6
  },
  "type": {
    "display": "'Plus Jakarta Sans', 'Inter', sans-serif",
    "label": "'Inter', sans-serif",
    "sizes_px_1080h": { "headline": 64, "label": 24, "caption": 20 },
    "labelPill": { "bg": "#FFFFFF", "radiusPx": 999, "padding": "8px 16px", "shadow": "0 6px 18px rgba(27,35,64,0.12)" }
  },
  "timing_frames_30fps": {
    "objectRise": 18,
    "objectStagger": 4,
    "pathDraw": 24,
    "packetTravelPerUnit": 4,
    "labelPop": 10,
    "cameraMove": 45,
    "sceneHold": 75
  },
  "easing": {
    "rise": "cubic-bezier(0.34, 1.4, 0.64, 1)",
    "path": "cubic-bezier(0.65, 0, 0.35, 1)",
    "camera": "cubic-bezier(0.65, 0, 0.35, 1)",
    "packet": "linear",
    "spring": { "damping": 15, "stiffness": 170, "mass": 0.8 }
  }
}
```

## 4. Isometric math

Project world coordinates `(x, y, z)` in grid units to screen coordinates:

```
screenX = originX + (x - y) * unit * cos30
screenY = originY + (x + y) * unit * sin30 - z * unit
```

A box of size `(w, d, h)` at `(x, y, 0)` is three polygons:

- **Top:** the corners `(x,y,h) (x+w,y,h) (x+w,y+d,h) (x,y+d,h)`
- **Left (front-left):** `(x,y+d,0) (x+w,y+d,0) (x+w,y+d,h) (x,y+d,h)`
- **Right (front-right):** `(x+w,y,0) (x+w,y+d,0) (x+w,y+d,h) (x+w,y,h)`

**Draw order:** Sort objects by `x + y` ascending, so the back is drawn first. Within an object, draw the left and right faces, then the top.

## 5. Typography rules

1. Use a friendly geometric sans (Plus Jakarta Sans, Inter) at weight 600–700 for headlines.
2. Labels are flat 2D pills that face the camera. Never skew text onto iso faces, because it becomes hard to read.
3. Keep one headline per scene in the top-left, stated as what is happening ("Your payment is verified in 200 ms").
4. Keep labels to 1–3 words, connected to their object with a 1.5 px leader line.

## 6. Motion language

- **Rise:** Objects grow out of the floor (height `0 → h` with a slight overshoot spring) and land with a small shadow pulse. Stagger them by 4 frames, back to front.
- **Build-up:** Use the scene order floor, objects, paths, packets, labels. Never show all of it at once.
- **Path draw:** Connectors draw along the iso axes (dashoffset) over 24 frames with `path` easing.
- **Packets:** Small glowing cubes or dots travel along paths at a constant speed (linear) of 4 frames per grid unit. Loop them while the scene explains the flow.
- **Highlight:** The active object lifts by 0.3 units and its top face brightens. Other objects desaturate by 40%.
- **Camera:** Pan and zoom across a bigger world. Move the *world group*, not individual objects, with `camera` easing over 45 frames. Keep the iso angle fixed. Never rotate the camera.
- **Exit:** Objects sink back into the floor (reverse rise, 12 f, ease-in), or the camera moves on to the next area.

| Move | Duration (f @30) | Easing |
|---|---|---|
| Floor tile in | 15 | expo-out |
| Object rise | 18 | rise / spring |
| Rise stagger | 3–5 | — |
| Path draw | 20–30 | path |
| Packet travel | 4 per unit | linear |
| Label pop | 10 | back-out |
| Camera pan/zoom | 40–60 | camera |
| Scene hold | 60–90 | — |

## 7. Transitions

- **Camera glide:** The next scene lives elsewhere in the same iso world, so the camera pans there. This is the preferred transition, because it keeps the world continuous.
- **Sink and rise:** The current objects sink into the floor while the new ones rise, with the floor staying put.
- **Zoom into object:** The camera zooms into a device's screen, and the screen becomes the next scene (it pairs with Product UI, spec 09).

## 8. Composition

- Place the world's center slightly below and right of the frame center, leaving the top-left for the headline.
- Show 3–7 objects per scene. More makes the system unreadable.
- Lay paths along the iso axes only, never diagonally across screen space.
- Keep consistent unit sizes. A phone is 1×0.5×2 units and a server is 2×2×3. Agree on a scale and stick to it.
- 9:16: stack the world vertically (a flow from top to bottom of the screen = increasing `x + y`) and put the headline on top.

## 9. Implementation

### 9.1 Remotion (TSX)

```tsx
import {AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring, Easing} from 'remotion';

const U = 48, C = 0.8660254, S = 0.5;
type Hue = {top: string; left: string; right: string};
const HUES: Record<string, Hue> = {
  blue: {top: '#8FB3FF', left: '#5B86F0', right: '#3E64C8'},
  teal: {top: '#8EE6D3', left: '#45C3A8', right: '#2C9A84'},
  coral: {top: '#FFB4A1', left: '#F27E63', right: '#CC5A41'},
};
const iso = (x: number, y: number, z: number, ox: number, oy: number) => [ox + (x - y) * U * C, oy + (x + y) * U * S - z * U];
const pts = (p: number[][]) => p.map((q) => q.join(',')).join(' ');

export const IsoBox: React.FC<{x: number; y: number; w: number; d: number; h: number; hue: Hue; ox: number; oy: number}> =
  ({x, y, w, d, h, hue, ox, oy}) => {
    const P = (a: number, b: number, c: number) => iso(a, b, c, ox, oy);
    return (
      <g>
        <polygon points={pts([P(x, y + d, 0), P(x + w, y + d, 0), P(x + w, y + d, h), P(x, y + d, h)])} fill={hue.left} />
        <polygon points={pts([P(x + w, y, 0), P(x + w, y + d, 0), P(x + w, y + d, h), P(x + w, y, h)])} fill={hue.right} />
        <polygon points={pts([P(x, y, h), P(x + w, y, h), P(x + w, y + d, h), P(x, y + d, h)])} fill={hue.top} />
      </g>
    );
  };

type Obj = {x: number; y: number; w: number; d: number; h: number; hue: keyof typeof HUES; label?: string};

export const IsoScene: React.FC<{objects: Obj[]; path: [number, number][]}> = ({objects, path}) => {
  const frame = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();
  const ox = width * 0.52, oy = height * 0.3;
  const sorted = [...objects].sort((a, b) => a.x + a.y - (b.x + b.y));
  // Path along the floor (z = 0); draw it, then loop a packet along it
  const poly = path.map(([px, py]) => iso(px, py, 0, ox, oy));
  const len = path.slice(1).reduce((s, p, i) => s + Math.abs(p[0] - path[i][0]) + Math.abs(p[1] - path[i][1]), 0);
  const draw = interpolate(frame, [40, 64], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.bezier(0.65, 0, 0.35, 1)});
  const t = Math.max(0, frame - 66) % (len * 4) / (len * 4);
  let remain = t * len, pkt = path[0];
  for (let i = 1; i < path.length; i++) {
    const seg = Math.abs(path[i][0] - path[i - 1][0]) + Math.abs(path[i][1] - path[i - 1][1]);
    if (remain <= seg) { const k = remain / seg; pkt = [path[i - 1][0] + (path[i][0] - path[i - 1][0]) * k, path[i - 1][1] + (path[i][1] - path[i - 1][1]) * k]; break; }
    remain -= seg;
  }
  const [pxs, pys] = iso(pkt[0], pkt[1], 0.25, ox, oy);
  return (
    <AbsoluteFill style={{backgroundColor: '#EEF2F8'}}>
      <svg width={width} height={height}>
        <polyline points={pts(poly)} fill="none" stroke="#5B86F0" strokeWidth={4} strokeDasharray="10 10"
          pathLength={1} strokeDashoffset={0} style={{clipPath: `inset(0 ${(1 - draw) * 100}% 0 0)`}} />
        {sorted.map((o, i) => {
          const p = spring({frame: frame - i * 4, fps, config: {damping: 15, stiffness: 170, mass: 0.8}});
          return <IsoBox key={i} {...o} h={o.h * p} hue={HUES[o.hue]} ox={ox} oy={oy} />;
        })}
        {frame > 66 && <circle cx={pxs} cy={pys} r={9} fill="#fff" style={{filter: 'drop-shadow(0 0 8px rgba(120,170,255,.9))'}} />}
      </svg>
    </AbsoluteFill>
  );
};
```

For a pixel-exact path draw, compute the polyline length and use `evolvePath` from `@remotion/paths` (see spec 04) instead of the clip shortcut.

### 9.2 HyperFrames (HTML + GSAP)

```html
<div id="stage" data-composition-id="iso" data-start="0" data-width="1920" data-height="1080" style="background:#EEF2F8;overflow:hidden">
  <h2 id="hl" class="clip" data-start="0" data-duration="8" data-track-index="2">Your payment, verified in 200 ms</h2>
  <svg id="world" class="clip" data-start="0" data-duration="8" data-track-index="1" viewBox="0 0 1920 1080"></svg>
</div>
<style>
  #hl{position:absolute;left:120px;top:90px;margin:0;font:700 64px 'Plus Jakarta Sans',Inter,sans-serif;color:#1B2340;letter-spacing:-.02em}
  #world{position:absolute;inset:0;width:100%;height:100%}
  .pill{font:600 24px Inter,sans-serif;fill:#1B2340}
</style>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js"></script>
<script>
  const NS = 'http://www.w3.org/2000/svg', svg = document.getElementById('world');
  const U = 72, C = 0.8660254, S = 0.5, OX = 700, OY = 330;
  const iso = (x, y, z) => [OX + (x - y) * U * C, OY + (x + y) * U * S - z * U];
  const el = (tag, attrs, parent = svg) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); parent.appendChild(e); return e; };
  const HUE = { blue: ['#8FB3FF', '#5B86F0', '#3E64C8'], teal: ['#8EE6D3', '#45C3A8', '#2C9A84'], coral: ['#FFB4A1', '#F27E63', '#CC5A41'], violet: ['#C3A8FF', '#9473F0', '#6E50C8'] };
  const P = (a) => a.map(p => p.join(',')).join(' ');
  // Box: returns an object whose .h can be tweened; faces re-render on update
  const box = (x, y, w, d, H, hue, label) => {
    const g = el('g', {}), [top, left, right] = HUE[hue];
    const fl = el('polygon', { fill: left }, g), fr = el('polygon', { fill: right }, g), ft = el('polygon', { fill: top }, g);
    const o = { h: 0, render() {
      const h = this.h;
      fl.setAttribute('points', P([iso(x, y + d, 0), iso(x + w, y + d, 0), iso(x + w, y + d, h), iso(x, y + d, h)]));
      fr.setAttribute('points', P([iso(x + w, y, 0), iso(x + w, y + d, 0), iso(x + w, y + d, h), iso(x + w, y, h)]));
      ft.setAttribute('points', P([iso(x, y, h), iso(x + w, y, h), iso(x + w, y + d, h), iso(x, y + d, h)]));
    } };
    o.render(); o.H = H; o.label = label; o.anchor = iso(x + w / 2, y + d / 2, H); return o;
  };
  // Floor platform
  const floor = el('polygon', { points: P([iso(-1, -1, 0), iso(15, -1, 0), iso(15, 4, 0), iso(-1, 4, 0)]), fill: '#FFFFFF', stroke: '#D9E0EC', 'stroke-width': 2 });
  // Path (drawn before boxes so boxes sit on top)
  const route = [[1, 2], [13, 2]];
  const path = el('polyline', { points: P(route.map(([a, b]) => iso(a, b, 0))), fill: 'none', stroke: '#5B86F0', 'stroke-width': 4, 'stroke-linecap': 'round' });
  // Created in back-to-front order (ascending x + y), so the SVG paint order is correct
  const objs = [box(0, 1, 2, 2, 1.2, 'coral', 'Phone'), box(4, 1, 2, 2, 2.2, 'violet', 'Gateway'), box(8, 1, 2, 2, 1.6, 'teal', 'Fraud check'), box(12, 1, 2, 2, 3, 'blue', 'Bank')];
  const packet = el('circle', { r: 9, fill: '#fff', style: 'filter:drop-shadow(0 0 8px rgba(120,170,255,.9));opacity:0' });
  // Camera-facing label pills above each object
  const labels = objs.map(o => {
    const g = el('g', { opacity: 0 }), w = o.label.length * 13 + 36, x = o.anchor[0], y = o.anchor[1] - 64;
    el('rect', { x: x - w / 2, y: y - 22, width: w, height: 44, rx: 22, fill: '#FFFFFF', style: 'filter:drop-shadow(0 6px 18px rgba(27,35,64,.12))' }, g);
    el('line', { x1: x, y1: y + 22, x2: x, y2: o.anchor[1] - 6, stroke: '#7A86A6', 'stroke-width': 1.5 }, g);
    const t = el('text', { class: 'pill', 'text-anchor': 'middle', x, y: y + 8 }, g); t.textContent = o.label; return g;
  });

  const L = path.getTotalLength(); path.style.strokeDasharray = L; path.style.strokeDashoffset = L;
  const tl = gsap.timeline({ paused: true });
  tl.from(floor, { opacity: 0, duration: 0.5, ease: 'expo.out' }, 0)
    .from('#hl', { y: 20, opacity: 0, duration: 0.5, ease: 'expo.out' }, 0.1);
  objs.forEach((o, i) => tl.to(o, { h: o.H, duration: 0.6, ease: 'back.out(1.6)', onUpdate: () => o.render() }, 0.4 + i * 0.13));
  tl.to(path, { strokeDashoffset: 0, duration: 0.8, ease: 'power2.inOut' }, 1.3);
  labels.forEach((t, i) => tl.to(t, { opacity: 1, duration: 0.3 }, 1.5 + i * 0.1));
  // Packet: linear travel along the route, looping 3 times
  const pos = { s: 0 };
  tl.set(packet, { opacity: 1 }, 2.2)
    .to(pos, { s: 3, duration: 4.5, ease: 'none', onUpdate: () => {
      const p = path.getPointAtLength((pos.s % 1) * L); packet.setAttribute('cx', p.x); packet.setAttribute('cy', p.y);
    } }, 2.2);
  window.__timelines = window.__timelines || {};
  window.__timelines.iso = tl;
</script>
```

### 9.3 Claude Motion (prompt brief)

```
Style: Isometric 3D Explainer. 16:9, 60 s, explains <how X works> to <audience>, plays on <website / sales deck>.
Light theme: bg #EEF2F8, white floor platform with soft edge, true isometric (30°), flat 3-tone shading (top light, left mid, right dark) per object, light from top-left.
Objects: chunky simple blocks — <phone, gateway, fraud check, bank>. Paths along iso axes only, with glowing white packets travelling at constant speed.
Build order per scene: floor → objects rise from the floor (spring, slight overshoot, 4-frame stagger back-to-front) → paths draw → packets flow → camera-facing label pills.
Headline top-left in Plus Jakarta Sans 700, phrased as what's happening. Camera glides across one continuous iso world between scenes — never rotates.
Scenes: <1… 2… 3…>.
```

## 10. Do / Don't

**Do**
- Keep the projection and the light direction identical for every object.
- Reveal the system in the order the story explains it.
- Use packets to show flow. Motion along paths is what makes iso diagrams *explain*.

**Don't**
- Mix in perspective 3D or rotate the camera.
- Skew text onto iso faces.
- Show more than about 7 objects at once or route paths diagonally.
- Use gradients on faces. Flat tones keep it crisp, and a subtle top-face gradient is the maximum.

## 11. QA checklist

- [ ] Every object uses the same three-tone shading direction
- [ ] Draw order is correct, with no back object overlapping a front one
- [ ] Packets move at a constant speed, and loops are seamless
- [ ] Each scene has a headline that states what is happening

## 12. Line-art variant

These notes come from the style prompts in a Motion Graphics prompt builder that the skill's author reviewed on 2026-10-29. They add explainer-specific direction on top of this spec. Where they differ from the tokens above, treat them as an alternative preset, not a replacement.

- A second look for the same isometric system: **line drawings on a dark technical canvas** that trace themselves, then start working. It suits pipelines, logistics, architecture and anything with a physical flow.
- **Palette:** deep blue-black `#0C1726`, dark slate `#1A2A3A`, cool-gray lines `#A8B8C6`, pale ivory `#F6F5EF`, electric turquoise `#38D8D2`, warm orange `#FFAF65`, ultramarine `#648CFF`, mint `#A8F2D2`. Accents only on active paths and selected parts.
- **Line hierarchy:** strong silhouettes (2.5–3 px), medium structural edges (1.5 px), fine details (1 px), colored active signals, and faint construction guides that appear briefly during assembly and then fade.
- **Progressive drawing:** draw in construction order (axes or silhouette → structural edges → internal detail → connectors → accent highlights). Reveal each stroke by its own arc length (`strokeDashoffset` or `evolvePath`), so short and long lines draw at consistent speeds.
- **Occlusion:** no tangled see-through wireframes. Use hidden-line removal or subtle face fills. Show hidden parts only in a deliberate cutaway or X-ray moment.
- **Then it works:** after drawing, packets travel the paths, vehicles drive, trackers fill in and state indicators change color. Show the source, path, destination and consequence of every flow.
- **Transitions:** reuse geometry; a line extends into a network or a structural edge becomes a route. Use a Three.js orthographic camera when you need true isometric projection in 3D.
