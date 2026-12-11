---
id: bento-editorial-grid
name: Bento & Modular Editorial Grid
aliases: [modular layout, bento box, editorial motion, framed sections, swiss grid motion]
energy: medium
explainer: true
best_for: [product feature roundups, keynote recaps, report summaries, portfolio reels, multi-point announcements]
aspect_ratios: [16:9, 1:1, 9:16, 4:5]
typical_duration_s: [10, 20, 40]
fps: 30
frameworks: [remotion, hyperframes, claude-motion]
requires_shared_conventions: README.md#shared-conventions
---

# Bento & Modular Editorial Grid

![Bento & Modular Editorial Grid: still frame at 2.5 s](images/05-bento-editorial-grid.png)

*Screen grab: the frame at 2.5 s, rendered in headless Chrome from the HyperFrames example in this spec.*

**See it in the wild:**

- [Jitter, “Bento Grid” template](https://jitter.video/template/bento-grid/): grid cells animating in one after another.

## 1. Summary

The frame is divided into a modular grid of rounded tiles (bento) or framed editorial panels. Each tile holds one idea, such as a stat, an image, a word, an icon, or a UI clip. Tiles enter in a choreographed sequence, rearrange, expand to full screen, and collapse back. The style borrows from magazine layouts and Apple-style feature grids. It organizes dense information calmly, which makes it a 2026 staple for "here are N things" content.

## 2. Visual DNA

- **Grid:** A strict underlying grid (4×3, 6×4, or a 12-column), with every tile snapped to it. Gutters are equal everywhere.
- **Tiles:** Rounded corners (24–40 px at 1080p) on bento, or square with 1–2 px rules on editorial panels.
- **Tile variety:** Mix sizes (1×1, 2×1, 2×2, 1×2) so it never looks like a spreadsheet.
- **Content per tile:** One thing only. A giant number with a label, an image, an icon with a word, or a looping micro-animation.
- **Color:** A neutral base (light or dark) with 1–2 tiles in a saturated brand color as anchors.
- **Motion inside tiles:** Each tile can have a subtle internal loop (counter, icon pulse, image Ken Burns) while the grid holds.

## 3. Design tokens

```json
{
  "color": {
    "light": { "bg": "#F2F1EE", "tile": "#FFFFFF", "tileAlt": "#E7E5E0", "fg": "#111111", "muted": "#6E6E73", "accent": "#3D5AFE", "accent2": "#FF6B35" },
    "dark":  { "bg": "#0A0A0B", "tile": "#1A1A1D", "tileAlt": "#232327", "fg": "#F5F5F7", "muted": "#8E8E93", "accent": "#7C9CFF", "accent2": "#FFB547" }
  },
  "grid": {
    "cols_16x9": 6, "rows_16x9": 4,
    "cols_9x16": 2, "rows_9x16": 5,
    "gutterPx": 20,
    "outerMarginPx": 64,
    "tileRadiusPx": 32,
    "editorialRulePx": 1.5
  },
  "type": {
    "display": "'Inter Display', 'Inter', 'Geist', sans-serif",
    "editorialSerif": "'Instrument Serif', 'Newsreader', serif",
    "mono": "'Geist Mono', 'JetBrains Mono', monospace",
    "sizes_px_1080h": { "stat": 160, "tileTitle": 44, "tileLabel": 24, "eyebrow": 18 },
    "letterSpacingStat": "-0.05em"
  },
  "timing_frames_30fps": {
    "tileIn": 14,
    "tileStagger": 3,
    "contentDelayAfterTile": 6,
    "expand": 20,
    "collapse": 16,
    "hold": 45
  },
  "easing": {
    "tile": "cubic-bezier(0.22, 1, 0.36, 1)",
    "layout": "cubic-bezier(0.65, 0, 0.35, 1)",
    "spring": { "damping": 20, "stiffness": 170, "mass": 1 }
  }
}
```

## 4. Typography rules

1. Use a neutral grotesk (Inter, Geist) for UI-like bento. Add a contrast serif (Instrument Serif, Newsreader) for editorial headlines, sometimes italic.
2. Use an eyebrow label (mono, 18–24 px, uppercase, +8% tracking) at the top-left of tiles.
3. Stats are huge and tightly tracked (−5%), with a label beneath in the muted color.
4. Align text to the tile's top-left with the same internal padding (32–40 px) everywhere.

## 5. Motion language

### Tile entrance (choose one per piece)
- **Rise and fade:** `y +40 → 0`, `opacity 0 → 1`, `scale 0.96 → 1`.
- **Clip reveal:** `clip-path: inset(100% 0 0 0 round 32px)` → `inset(0 0 0 0 round 32px)`.
- **Grow from a corner:** scale 0 → 1 with a transform-origin at the tile corner nearest the grid center.

### Stagger order
- Go diagonally from the top-left (`delay = (col + row) * stagger`) for calm pieces.
- Go from the center out (`delay = distanceFromCenter * stagger`) for energetic pieces.
- Tile content (text or number) enters 6 frames after its tile.

### Layout moves (the signature)
- **Expand:** One tile animates its bounds to full frame (FLIP-style). The other tiles fade to 0 and scale to 0.95.
- **Reflow:** Tiles swap positions or sizes to a new arrangement. All tiles move together with the same `layout` easing and duration.
- **Collapse:** The full-screen tile returns to its grid slot, and the others return.

| Move | Duration (f @30) | Easing |
|---|---|---|
| Tile in | 14 | tile |
| Stagger | 2–4 | — |
| Content in | 10 | tile |
| Number count-up | 20–30 | tile |
| Expand to full | 20 | layout |
| Reflow | 18–24 | layout |
| Hold | 45–75 | — |

## 6. Transitions

- **Grid-out, grid-in:** All tiles exit in reverse stagger (scale 0.96, opacity 0), then the next grid enters.
- **Expand-through:** A tile expands to full frame and *becomes* the next scene.
- **Slide grid:** The whole grid translates left by one frame width while the next grid slides in (a carousel).

## 7. Composition

- Use an outer margin of 64 px (16:9) or 48 px (9:16), with equal gutters.
- Put one "hero" tile, at 2×2 or larger, on every grid.
- Balance visual weight. Don't put both accent tiles in the same row.
- 9:16 uses a 2-column grid with stacked tall tiles, and the hero tile on top.
- Editorial variant: replace rounded tiles with hairline rules, folio numbers (`01 / 05`), and a serif headline that spans columns.

## 8. Implementation

### 8.1 Remotion (TSX)

```tsx
import {AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring, Easing} from 'remotion';

type Tile = {col: number; row: number; w: number; h: number; accent?: boolean; eyebrow?: string; stat?: string; label?: string};

const G = {cols: 6, rows: 4, gutter: 20, margin: 64, radius: 32};
const TILE = Easing.bezier(0.22, 1, 0.36, 1);
const LAYOUT = Easing.bezier(0.65, 0, 0.35, 1);

const rect = (t: Tile, W: number, H: number) => {
  const cw = (W - G.margin * 2 - G.gutter * (G.cols - 1)) / G.cols;
  const rh = (H - G.margin * 2 - G.gutter * (G.rows - 1)) / G.rows;
  return {x: G.margin + t.col * (cw + G.gutter), y: G.margin + t.row * (rh + G.gutter),
          w: t.w * cw + (t.w - 1) * G.gutter, h: t.h * rh + (t.h - 1) * G.gutter};
};

export const Bento: React.FC<{tiles: Tile[]; expandIndex?: number; expandAt?: number}> = ({tiles, expandIndex = -1, expandAt = 120}) => {
  const frame = useCurrentFrame();
  const {width: W, height: H} = useVideoConfig();
  const ex = interpolate(frame, [expandAt, expandAt + 20], [0, 1], {easing: LAYOUT, extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{backgroundColor: '#0A0A0B'}}>
      {tiles.map((t, i) => {
        const delay = (t.col + t.row) * 3;
        const p = interpolate(frame - delay, [0, 14], [0, 1], {easing: TILE, extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
        const c = interpolate(frame - delay - 6, [0, 10], [0, 1], {easing: TILE, extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
        const r = rect(t, W, H);
        const isEx = i === expandIndex;
        const x = isEx ? interpolate(ex, [0, 1], [r.x, 0]) : r.x;
        const y = isEx ? interpolate(ex, [0, 1], [r.y, 0]) : r.y;
        const w = isEx ? interpolate(ex, [0, 1], [r.w, W]) : r.w;
        const h = isEx ? interpolate(ex, [0, 1], [r.h, H]) : r.h;
        const others = expandIndex >= 0 && !isEx ? 1 - ex : 1;
        return (
          <div key={i} style={{
            position: 'absolute', left: x, top: y, width: w, height: h,
            borderRadius: isEx ? G.radius * (1 - ex) : G.radius,
            background: t.accent ? '#7C9CFF' : '#1A1A1D',
            opacity: p * others, transform: `translateY(${(1 - p) * 40}px) scale(${(0.96 + 0.04 * p) * (0.95 + 0.05 * others)})`,
            padding: 36, boxSizing: 'border-box', zIndex: isEx ? 10 : 1, overflow: 'hidden',
          }}>
            <div style={{opacity: c, transform: `translateY(${(1 - c) * 16}px)`}}>
              {t.eyebrow && <div style={{font: '500 18px "Geist Mono"', letterSpacing: '0.08em', textTransform: 'uppercase', color: '#8E8E93'}}>{t.eyebrow}</div>}
              {t.stat && <div style={{font: '700 160px Inter', letterSpacing: '-0.05em', color: '#F5F5F7', lineHeight: 1}}>{t.stat}</div>}
              {t.label && <div style={{font: '500 28px Inter', color: '#8E8E93'}}>{t.label}</div>}
            </div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
```

Count-up numbers: `Math.round(interpolate(frame, [d, d + 24], [0, target], {easing: TILE, extrapolateRight: 'clamp'}))`, formatted with `Intl.NumberFormat`.

### 8.2 HyperFrames (HTML + GSAP)

Use CSS Grid for the layout and GSAP for entrances. For expand-to-full, use GSAP's Flip plugin, or animate `left/top/width/height` on absolutely positioned tiles, which is simpler and deterministic.

```html
<div id="stage" data-composition-id="bento" data-start="0" data-width="1920" data-height="1080">
  <div id="grid" class="clip" data-start="0" data-duration="8" data-track-index="0">
    <div class="tile hero" style="grid-column:1/span 3;grid-row:1/span 2"><span class="eb">Users</span><b class="stat" data-to="12400">0</b></div>
    <div class="tile accent" style="grid-column:4/span 3;grid-row:1/span 1"><span class="eb">Uptime</span><b class="stat">99.99%</b></div>
    <div class="tile" style="grid-column:4/span 2;grid-row:2/span 2"><span class="eb">Regions</span><b class="stat">14</b></div>
    <div class="tile" style="grid-column:6/span 1;grid-row:2/span 2"></div>
    <div class="tile" style="grid-column:1/span 3;grid-row:3/span 2"><span class="eb">Latency</span><b class="stat">38ms</b></div>
  </div>
</div>
<style>
  #stage{background:#0A0A0B}
  #grid{position:absolute;inset:64px;display:grid;grid-template-columns:repeat(6,1fr);grid-template-rows:repeat(4,1fr);gap:20px}
  .tile{background:#1A1A1D;border-radius:32px;padding:36px;display:flex;flex-direction:column;justify-content:space-between;color:#F5F5F7}
  .accent{background:#7C9CFF;color:#0A0A0B}
  .eb{font:500 18px 'Geist Mono',monospace;letter-spacing:.08em;text-transform:uppercase;opacity:.7}
  .stat{font:700 140px Inter,sans-serif;letter-spacing:-.05em;line-height:1}
</style>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js"></script>
<script>
  const tl = gsap.timeline({ paused: true });
  const tiles = gsap.utils.toArray('.tile');
  tl.from(tiles, { y: 40, opacity: 0, scale: 0.96, duration: 0.47, ease: 'expo.out', stagger: 0.1 }, 0.2)
    .from(tiles.flatMap(t => [...t.children]), { y: 16, opacity: 0, duration: 0.33, ease: 'expo.out', stagger: 0.1 }, 0.4);
  document.querySelectorAll('[data-to]').forEach((el) => {
    const o = { v: 0 };
    tl.to(o, { v: +el.dataset.to, duration: 0.9, ease: 'expo.out', onUpdate: () => el.textContent = Math.round(o.v).toLocaleString('en-US') }, 0.5);
  });
  window.__timelines = window.__timelines || {};
  window.__timelines.bento = tl;
</script>
```

### 8.3 Claude Motion (prompt brief)

```
Style: Bento grid. 16:9, 20 s, dark theme (#0A0A0B bg, tiles #1A1A1D, one accent tile #7C9CFF).
6×4 grid, 64 px margin, 20 px gutters, 32 px tile radius. Mixed tile sizes, one 3×2 hero tile.
Each tile = one idea: eyebrow label (Geist Mono uppercase) + giant stat (Inter 700, −5% tracking) + muted label.
Motion: tiles rise+fade in diagonally (0.47 s expo-out, 0.1 s stagger), content 0.2 s after each tile, numbers count up.
At 8 s, the hero tile expands to full screen and becomes the next scene; at 14 s, it collapses back and the grid exits in reverse.
Data: <list of stats and labels>.
```

## 9. Do / Don't

**Do**
- Snap everything to the grid, with the same gutters and the same internal padding.
- Keep one idea per tile.
- Use a single shared easing and duration for all layout changes in a reflow.

**Don't**
- Make every tile the same size.
- Give tiles different corner radii (except a nested radius = outer − padding).
- Put long paragraphs in tiles.
- Animate tiles in random order. The stagger should follow a spatial rule.

## 10. QA checklist

- [ ] All tile edges align to the grid lines
- [ ] The stagger follows a clear spatial order
- [ ] Count-ups end exactly on the final value and hold
- [ ] Expand and collapse round-trip back to identical positions
