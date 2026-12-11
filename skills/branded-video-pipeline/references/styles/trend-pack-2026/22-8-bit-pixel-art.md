---
id: 8-bit-pixel-art
name: 8-Bit Pixel Art
aliases: [pixel art explainer, retro game style, chiptune visuals, 16-bit motion, sprite animation, low-res art]
energy: medium-high
explainer: casual
best_for: [games and game dev, coding concepts, nostalgia hooks, playful explainers, dev-community social posts, product teasers with a retro twist]
aspect_ratios: [16:9, 9:16, 1:1]
typical_duration_s: [10, 30, 60]
fps: 30
frameworks: [remotion, hyperframes, claude-motion]
requires_shared_conventions: README.md#shared-conventions
---

# 8-Bit Pixel Art

![8-Bit Pixel Art: still frame at 2.3 s](images/22-8-bit-pixel-art.png)

*Screen grab: the frame at 2.3 s, rendered in headless Chrome from the HyperFrames example in this spec.*

**See it in the wild:**

- [Kirokaze's animated pixel art (The Inspiration Grid)](https://theinspirationgrid.com/animated-pixel-art-creations-by-kirokaze): cinematic pixel scenes with parallax, weather and small looping sprites.

## 1. Summary

Intentional low-resolution illustration, drawn on a small internal canvas (e.g. 240×135) and scaled up by a whole number with nearest-neighbor sampling, so every art pixel becomes a crisp square block. It uses a limited palette, readable sprite silhouettes, stepped shading, parallax layers, bitmap type and HUD-style info panels. It is not a pixelation filter on vector art: every pixel is a design decision. Motion **timing** is smooth (camera, diagrams and transitions update every frame), while sprite **poses** may change at a lower, retro rate. It can explain any topic, not only games.

## 2. Visual DNA

- **Low-res master canvas:** A fixed art resolution that is an integer fraction of the output (240×135 → 1920×1080 at ×8; 135×240 for 9:16).
- **Limited palette:** 8–12 colors in tight tonal ramps. Dark navy and plum backgrounds organize bright accents.
- **Pixel clusters:** Shapes are built from coherent clusters with clean staircase diagonals, not noisy single pixels.
- **Stepped shading:** Highlights and shadows are 2–3 flat tone bands, sometimes with ordered (Bayer) dithering. There are no smooth gradients and no blur.
- **Layers:** Sky, far scenery, mid scenery and foreground move at different parallax speeds.
- **Sprites:** Small, characterful figures (8–24 px tall) with distinct silhouettes and key poses.
- **Bitmap type:** A pixel font aligned to the art grid, for headings, labels, counters and HUD panels.
- **Pixel particles:** Small square bursts and trails for impacts, pickups and state changes.

## 3. Design tokens

```json
{
  "palette": {
    "midnight": "#141528",
    "ink": "#282B4D",
    "plum": "#433762",
    "blue": "#4A86D4",
    "aqua": "#73D9C9",
    "mint": "#A7F4C2",
    "coral": "#F47E74",
    "orange": "#F5AE69",
    "gold": "#F8D46D",
    "cream": "#F2F0DA"
  },
  "grid": {
    "art_16x9": [240, 135],
    "art_9x16": [135, 240],
    "art_1x1": [180, 180],
    "scale_to_1080p": 8,
    "smoothing": false,
    "css": "image-rendering: pixelated"
  },
  "type": {
    "font": "bitmap 3×5 or 5×7 glyphs drawn on the art grid; fallback 'Press Start 2P' / 'Silkscreen' rendered at integer sizes only",
    "glyph_px": [3, 5],
    "tracking_px": 1,
    "min_cap_height_art_px": 5
  },
  "timing": {
    "spritePoseFps": 8,
    "cameraFps": "full output fps",
    "jumpS": 0.6,
    "burstS": 0.4,
    "chipCycleS": 1.2
  },
  "easing": {
    "camera": "cubic in-out, positions rounded to the art grid",
    "pop": "back-out on integer scale steps",
    "jump": "parabola y = 4h·p·(1−p)"
  }
}
```

## 4. Typography rules

1. **Draw text on the art grid** with a bitmap font (3×5 for labels, 5×7 for headings). Never scale anti-aliased system type up next to chunky art.
2. **Few, short words.** Pixel type is chunky. Use 1–3 words per label and short headlines.
3. **HUD panels** (a framed box with a 1 px border and a 1 px darker inner shadow) hold labels and counters. Treat them as editorial layout, not as a fake game UI when the topic isn't a game.
4. **Reveal type tile by tile or by mask**, aligned to whole art pixels.
5. If a line of fine text is unavoidable, render it as a deliberate higher-resolution overlay, and make sure it is drawn into the exported frame.

## 5. Motion language

| Behavior | How | Timing |
|---|---|---|
| Sprite poses | Choose a pose from time: `pose = floor(t * 8) % n` | 6–12 poses/s |
| Camera | Continuous position from eased time, rounded to whole art pixels | Full fps |
| Parallax | Far layer × 0.2, mid × 0.5, ground × 1.0 of camera speed | Full fps |
| Jump / impact | Anticipation (1–2 px squash), arc, landing squash, dust burst | 0.5–0.7 s |
| Pickup / state change | 6–12 pixel burst, plus a 1-frame palette flash or outline change | 0.3–0.5 s |
| HUD update | Counter ticks, active chip swaps color, small integer scale pop | 0.2 s |
| Palette cycling | Rotate colors along a path to show flow (energy, data) | Loop 0.5–1 s |

Rules:
- **Smooth timing, crisp pixels.** Animate positions continuously but draw at whole art pixels. Never interpolate colors or resample the art with blur.
- **Vary holds.** Anticipation, impact and rest don't all last the same number of frames.
- **Integer zoom only** (×1 → ×2 art scale), or cut to a prepared closer composition.
- **One focal action at a time.** Move the hero first, then the supporting HUD and labels.

## 6. Transitions

- **Block wipe:** The screen fills with art-grid blocks in a staggered pattern (diagonal or spiral), then clears to reveal the next scene.
- **Tile reshuffle:** Tiles of one structure slide into the layout of the next.
- **Pixel dissolve into rebuild:** An object breaks into color-grouped pixel clusters that fly and rebuild as the next object.
- **Scroll to next area:** The camera tracks sideways through a connected world to the next idea.
- **Avoid:** Screen-wide cross-dissolves, glitch filters and fake loading screens.

## 7. Composition

- Use layered depth: a quiet background, a detailed subject in the middle, and labels and HUD at the front.
- Keep the HUD in the corners and the action in the center two-thirds.
- Use a 4–5 scene structure for a short film, each scene with several beats in which a relationship visibly changes.
- Vary scenes between object-led, diagram-led and type-led.

## 8. Implementation

### 8.1 Remotion (TSX)

Draw the art into a low-res offscreen canvas, then draw that canvas onto the output canvas with smoothing disabled. Everything is computed from `frame`, so any frame can render alone.

```tsx
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {useLayoutEffect, useRef} from 'react';

const P = {midnight: '#141528', ink: '#282B4D', plum: '#433762', blue: '#4A86D4', aqua: '#73D9C9',
  mint: '#A7F4C2', coral: '#F47E74', orange: '#F5AE69', gold: '#F8D46D', cream: '#F2F0DA'};
const LW = 240, LH = 135;

// 8×10 hero, two walk poses. '.' = transparent
const HERO = [
  ['..cccc..', '.cccccc.', '.cmccmc.', '.cccccc.', '..oooo..', '.bbbbbb.', 'b.bbbb.b', '..bbbb..', '..b..b..', '.bb..bb.'],
  ['..cccc..', '.cccccc.', '.cmccmc.', '.cccccc.', '..oooo..', '.bbbbbb.', 'b.bbbb.b', '..bbbb..', '..b..b..', '..bb.bb.'],
];
const KEY: Record<string, string> = {c: P.cream, m: P.midnight, o: P.orange, b: P.coral};

const sprite = (g: CanvasRenderingContext2D, rows: string[], x: number, y: number) =>
  rows.forEach((row, j) => [...row].forEach((ch, i) => { if (ch !== '.') { g.fillStyle = KEY[ch]; g.fillRect(x + i, y + j, 1, 1); } }));

export const PixelScene: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const t = frame / fps;
    const lo = document.createElement('canvas'); lo.width = LW; lo.height = LH;
    const g = lo.getContext('2d')!;
    // Sky as stepped bands, no gradient
    [P.midnight, P.ink, P.plum].forEach((c, i) => { g.fillStyle = c; g.fillRect(0, i * 30, LW, i === 2 ? LH : 30); });
    // Parallax hills: far ×0.2, near ×0.5 of camera
    const cam = Math.round(t * 30);
    for (let x = 0; x < LW; x++) {
      const h1 = 18 + Math.round(8 * Math.sin((x + cam * 0.2) * 0.05)), h2 = 10 + Math.round(6 * Math.sin((x + cam * 0.5) * 0.09 + 1));
      g.fillStyle = P.ink; g.fillRect(x, 100 - h1, 1, h1);
      g.fillStyle = P.midnight; g.fillRect(x, 108 - h2, 1, h2);
    }
    // Ground tiles, scrolling at camera speed
    g.fillStyle = P.blue; g.fillRect(0, 108, LW, 27); g.fillStyle = P.mint; g.fillRect(0, 108, LW, 2);
    g.fillStyle = P.ink;
    for (let x = -(cam % 16); x < LW; x += 16) { g.fillRect(x, 116, 1, 8); g.fillRect(x + 8, 124, 1, 11); }
    // Hero: poses at 8/s, jump arc from continuous time
    const p = Math.min(1, Math.max(0, (t - 2) / 0.6)), hop = Math.round(4 * 22 * p * (1 - p));
    sprite(g, HERO[Math.floor(t * 8) % 2], 60, 98 - hop);
    // Upscale with nearest neighbour
    const out = ref.current!.getContext('2d')!;
    out.imageSmoothingEnabled = false;
    out.drawImage(lo, 0, 0, width, height);
  }, [frame, fps, width, height]);
  return (
    <AbsoluteFill style={{backgroundColor: P.midnight}}>
      <canvas ref={ref} width={width} height={height} style={{imageRendering: 'pixelated'}} />
    </AbsoluteFill>
  );
};
```

### 8.2 HyperFrames (HTML + GSAP)

The full example: a "game loop" explainer with a 3×5 bitmap font, a HUD panel whose INPUT → UPDATE → RENDER chips cycle, parallax hills, a hero that jumps for a coin, and a pixel burst.

```html
<div id="stage" data-composition-id="pixel" data-start="0" data-width="1920" data-height="1080">
  <canvas id="cv" class="clip" data-start="0" data-duration="6" data-track-index="0" width="1920" height="1080"></canvas>
</div>
<style>#stage{background:#141528}#cv{position:absolute;inset:0;image-rendering:pixelated}</style>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js"></script>
<script>
  const P = {midnight:'#141528', ink:'#282B4D', plum:'#433762', blue:'#4A86D4', aqua:'#73D9C9', mint:'#A7F4C2', coral:'#F47E74', orange:'#F5AE69', gold:'#F8D46D', cream:'#F2F0DA'};
  const LW = 240, LH = 135;
  const lo = document.createElement('canvas'); lo.width = LW; lo.height = LH;
  const g = lo.getContext('2d'), out = document.getElementById('cv').getContext('2d');
  const mulberry32 = (a) => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const rnd = mulberry32(3), STARS = Array.from({length: 40}, () => [Math.floor(rnd() * LW), Math.floor(rnd() * 55), rnd()]);

  // 3×5 bitmap font: each glyph is 5 rows of 3 bits
  const F = {A:'7,5,7,5,5',B:'6,5,6,5,6',C:'7,4,4,4,7',D:'6,5,5,5,6',E:'7,4,6,4,7',G:'7,4,5,5,7',I:'7,2,2,2,7',L:'4,4,4,4,7',M:'5,7,7,5,5',N:'6,5,5,5,5',O:'7,5,5,5,7',P:'7,5,7,4,4',R:'6,5,6,5,5',S:'7,4,7,1,7',T:'7,2,2,2,2',U:'5,5,5,5,7',
    '0':'7,5,5,5,7','1':'2,6,2,2,7','2':'7,1,7,4,7','3':'7,1,3,1,7','4':'5,5,7,1,1','5':'7,4,7,1,7','6':'7,4,7,5,7','7':'7,1,1,1,1','8':'7,5,7,5,7','9':'7,5,7,1,7','>':'4,2,1,2,4',' ':'0,0,0,0,0'};
  const text = (s, x, y, col, k = 1) => { g.fillStyle = col; [...s].forEach((ch, n) => (F[ch] || F[' ']).split(',').forEach((bits, r) => { for (let b = 0; b < 3; b++) if (bits >> (2 - b) & 1) g.fillRect(x + n * 4 * k + b * k, y + r * k, k, k); })); };
  const panel = (x, y, w, h) => { g.fillStyle = P.cream; g.fillRect(x - 1, y - 1, w + 2, h + 2); g.fillStyle = P.ink; g.fillRect(x, y, w, h); g.fillStyle = P.midnight; g.fillRect(x, y + h - 1, w, 1); };

  const HERO = [['..cccc..','.cccccc.','.cmccmc.','.cccccc.','..oooo..','.bbbbbb.','b.bbbb.b','..bbbb..','..b..b..','.bb..bb.'],
                ['..cccc..','.cccccc.','.cmccmc.','.cccccc.','..oooo..','.bbbbbb.','b.bbbb.b','..bbbb..','..b..b..','..bb.bb.'],
                ['b.cccc.b','.cccccc.','.cmccmc.','.cccccc.','..oooo..','.bbbbbb.','..bbbb..','..bbbb..','.b....b.','b......b']];
  const KEY = {c: P.cream, m: P.midnight, o: P.orange, b: P.coral};
  const sprite = (rows, x, y) => rows.forEach((row, j) => [...row].forEach((ch, i) => { if (ch !== '.') { g.fillStyle = KEY[ch]; g.fillRect(x + i, y + j, 1, 1); } }));
  const clamp01 = (x) => Math.min(1, Math.max(0, x));

  const draw = (t) => {
    const cam = Math.round(t * 24);
    [P.midnight, P.ink, P.plum].forEach((c, i) => { g.fillStyle = c; g.fillRect(0, i * 28, LW, i === 2 ? LH : 28); });
    STARS.forEach(([x, y, p]) => { g.fillStyle = (Math.floor(t * 4 + p * 8) % 6) ? P.cream : P.gold; g.fillRect((x - Math.round(cam * 0.1) + LW * 2) % LW, y, 1, 1); });
    for (let x = 0; x < LW; x++) {
      const h1 = 22 + Math.round(9 * Math.sin((x + cam * 0.2) * 0.045) + 4 * Math.sin((x + cam * 0.2) * 0.13));
      const h2 = 12 + Math.round(6 * Math.sin((x + cam * 0.5) * 0.08 + 1));
      g.fillStyle = P.ink; g.fillRect(x, 100 - h1, 1, h1);
      g.fillStyle = P.aqua; g.fillRect(x, 108 - h2, 1, 1);
      g.fillStyle = P.midnight; g.fillRect(x, 109 - h2, 1, h2 - 1);
    }
    g.fillStyle = P.blue; g.fillRect(0, 108, LW, 27); g.fillStyle = P.mint; g.fillRect(0, 108, LW, 2); g.fillStyle = P.aqua; g.fillRect(0, 110, LW, 1);
    g.fillStyle = P.ink; for (let x = -(cam % 16); x < LW; x += 16) { g.fillRect(x, 116, 8, 1); g.fillRect(x + 8, 124, 8, 1); g.fillRect(x, 116, 1, 8); g.fillRect(x + 8, 124, 1, 11); }

    // Hero and coin: jump between 1.8 and 2.4 s, pickup at 2.1 s
    const p = clamp01((t - 1.8) / 0.6), hop = Math.round(4 * 24 * p * (1 - p)), jumping = p > 0 && p < 1;
    const coinX = 150 - cam + 40, got = t >= 2.1;
    if (!got) { g.fillStyle = P.gold; const w = [4, 3, 1, 3][Math.floor(t * 8) % 4]; g.fillRect(coinX - w / 2 | 0, 76, w, 6); }
    sprite(HERO[jumping ? 2 : Math.floor(t * 8) % 2], 64, 98 - hop);
    if (got && t < 2.6) {                                          // pixel burst
      const b = (t - 2.1) / 0.5;
      for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2, r = Math.round(3 + b * 16); g.fillStyle = i % 2 ? P.gold : P.cream; g.fillRect(68 + Math.round(Math.cos(a) * r), 80 + Math.round(Math.sin(a) * r), 1, 1); }
      text('100', 64, Math.round(70 - b * 10), P.gold);
    }

    // HUD: title and the game-loop chips
    panel(8, 8, 128, 30);
    text('GAME LOOP', 13, 12, P.gold, 2);
    const active = Math.floor(t / 0.6) % 3;
    ['INPUT', 'UPDATE', 'RENDER'].forEach((s, i) => {
      const x = 12 + i * 41; g.fillStyle = i === active ? P.coral : P.plum; g.fillRect(x, 26, 36, 9);
      text(s, x + 2 + (i ? 0 : 4), 28, i === active ? P.midnight : P.cream);
      if (i < 2) text('>', x + 37, 28, P.aqua);
    });
    panel(170, 8, 62, 11);
    text('SCORE ' + String(got ? 100 : 0).padStart(4, '0'), 173, 11, P.cream);

    out.imageSmoothingEnabled = false;
    out.drawImage(lo, 0, 0, 1920, 1080);                              // ×8, nearest neighbour
  };

  const s = {t: 0};
  const tl = gsap.timeline({paused: true});
  tl.to(s, {t: 6, duration: 6, ease: 'none', onUpdate: () => draw(s.t)}, 0);
  window.__timelines = window.__timelines || {};
  window.__timelines.pixel = tl;
  draw(0);
</script>
```

### 8.3 Claude Motion (prompt brief)

```
Style: 8-Bit Pixel Art. 16:9, 30 s explainer on "<topic>" for <audience>, plays on YouTube and X.
Draw everything on a 240×135 internal canvas and upscale ×8 with nearest-neighbour (imageSmoothingEnabled=false). Palette only: #141528 #282B4D #433762 #4A86D4 #73D9C9 #A7F4C2 #F47E74 #F5AE69 #F8D46D #F2F0DA.
Stepped shading and ordered dither, no gradients, no blur. Parallax layers (far ×0.2, mid ×0.5, ground ×1). Original sprites with clear silhouettes and key poses at 8 poses/s; camera, diagrams and transitions move every frame but snap to whole art pixels.
Bitmap 3×5/5×7 font on the art grid; HUD panels for labels and counters. Pixel bursts for state changes, block-wipe and tile-reshuffle transitions.
4–5 connected scenes, 12–18 meaningful developments; show mechanisms changing, not static cards. Optional chiptune music and SFX via Web Audio.
```

## 9. Do / Don't

**Do**
- Draw on a low-res canvas and upscale by a whole number with smoothing off.
- Use a limited palette with tonal ramps.
- Keep pose timing and camera timing separate.
- Cache sprites and tiles, and seed any procedural detail.

**Don't**
- Pixelate vector art or photos with a filter.
- Use non-integer zooms, blurred scaling, bloom or gradients.
- Mix anti-aliased system fonts with pixel art.
- Re-roll random tiles or stars every frame.
- Default to fake game UI (lives, inventory) when the topic isn't a game.

## 10. QA checklist

- [ ] Every art pixel is an identical square block in the exported video (no blur, no uneven blocks)
- [ ] Only palette colors appear
- [ ] Sprites read clearly at phone size
- [ ] Text is on the grid and readable
- [ ] The same timestamp renders the same frame
