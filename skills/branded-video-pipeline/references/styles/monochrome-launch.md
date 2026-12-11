# Monochrome launch film: a build specification

Adapted from take-one's style file `references/styles/monochrome-launch.md` (take-one by Tal Siach, MIT licence). take-one wrote it from **"Frontier Traders"** (September 2026, 30 s, 4K), a trading-platform launch film posted on X by Goatfish (`x.com/goatfishxyz`).

I haven't studied that film frame by frame, so the timings below are approximate. If you get the reference file, measure it with reanimate (`../tooling.md`) before relying on exact numbers.

## 1. The one idea

**Restraint that reads as expensive.** The film uses black and white only, and cuts between a black world of matter (liquid chrome, particles, dither) and a white world of proof (charts, live numbers, feature names). One single moment carries colour, and the restraint everywhere else is what makes it land.

The arc is entropy to order: scattered pieces consolidate into the product.

Use it for premium product and platform launches, data and fintech products, developer tools, and anything that should feel like "expensive Swiss editorial". Runs 30 to 60 s. Past about 90 s the inversion rhythm tires, so a longer film uses it for its opener and closer only.

## 2. Structure and pace

| Part | What happens | Length |
|---|---|---|
| **1. Tease in matter** | Chrome or particles on black, with the category line | 3 to 5 s |
| **2. The problem, by scatter** | Small tiles or dots disperse across a black grid ("your work gets scattered") | 3 to 5 s |
| **3. Invert** | Hard cut to white: the product name, huge | 2 to 3 s |
| **4. Proof beats** | In the white world: charts, live numbers and feature names, each 2 to 3 s. The scattered tiles consolidate into order | 10 to 25 s |
| **5. The prestige moment** | The one colour: a single card, one series or one object | 2 to 3 s |
| **6. Scale** | A globe of points or a dense dot field: who it's for and how many | 2 to 4 s |
| **7. Lockup** | The name and the logo, held | 3 to 4 s |

- **The inversion is the rhythm.** Hard cuts between full-black and full-white worlds, roughly alternating and on the beat. Black means atmosphere and matter; white means data and proof.
- **No camera moves are needed.** The inversions give the cutting energy.

## 3. Look

### 3a. Palette

- Pure `#000` and pure `#FFF` only. Secondary type in mid-grey (`#999`).
- **One colour, once:** in the reference, a fanned set of membership cards in which one is gold. Nothing else in the film has colour.

### 3b. Type

| Role | Spec |
|---|---|
| Statements | A big lowercase grotesque sans. Two-part lines split across the frame ("across … solana"), one part in full black or white, the other in grey |
| Secondary lines | Tiny mono captions |
| Placement | Always flat on the frame, never placed inside the 3D scene |

### 3c. Black world: matter

- Liquid-chrome curtains and ripples.
- A particle Earth of city lights.
- Halftone or dithered silhouettes (a figure emerging from a ripple dither).
- Dot-grid rain.
- Metallic 3D objects.

All monochrome and tactile.

### 3d. White world: proof

- Multi-series line charts as background texture, with one bold hero series.
- Dashed crosshair callouts on a live ticking number ($2,071.79 to $2,077.80).
- Dot-grid blocks and thin rules.

It reads like a quant terminal art-directed by a fashion magazine.

### 3e. Scatter to order

Small tiles with product glyphs scatter across a black grid, then consolidate into an ordered grid. Dash fields align into a grid the same way. The motion is the message.

## 4. Motion language

| Move | What happens | Duration |
|---|---|---|
| **Inversion cut** | Black world to white world, or back, on the beat | 1 frame |
| **Chrome flow** | A slow, continuous ripple or curtain of liquid chrome behind the type | for the length of the shot |
| **Scatter** | Tiles fly outward from an ordered grid to seeded positions, rotating slightly | 0.8 to 1.2 s |
| **Consolidate** | Tiles fly back into an ordered grid, row by row | 1.0 to 1.5 s, stagger 0.02 s |
| **Chart draw** | Background series draw on together, then the hero series draws on bold | 0.8 s, then 0.6 s |
| **Live tick** | A crosshair snaps to a point; its number ticks up in small steps | 1.5 to 2.5 s |
| **Split line** | The first half of the line cuts in, the second half follows in grey | 0.15 s apart |
| **Card fan** | Cards fan out in 3D tiers, and the one in colour lifts forward | 1.0 s |
| **Dither emerge** | A silhouette resolves out of a dither or ripple field | 1.0 to 1.5 s |

**House curve:** `power3.out` for entrances, `expo.inOut` for the consolidation and the card fan. No overshoot. Cuts land on the beat.

## 5. Sound

- A minimal, precise electronic track with a clear pulse. Inversions cut on the downbeat.
- Sparse sound effects: a soft click per tile landing in the consolidation, a low hit on the prestige moment.
- A voice is optional. If there is one, it's two or three short lines, and the type still carries the film when muted.

## 6. How to build it in HyperFrames

| Need | Approach |
|---|---|
| Inversions | One clip per world on one track, butted end to end. Background `#000` or `#FFF` per clip |
| Liquid chrome | `liquid-metal` or `chrome-orb` (registry; WebGPU shaders). Snapshot it before relying on it, because GPU blocks can render differently headless |
| Dither and halftone | `ordered-dither-pass` or `halftone-field` (registry) |
| Particle globe | `particle-image-reveal` (registry) on an equirectangular map, or Three.js points through the `hyperframes-animation` Three.js adapter |
| Scatter to order | Tiles placed on a grid in HTML; scatter positions from a seeded generator (never `Math.random`). `to()` the scatter positions, then back to the grid with `stagger: {each: 0.02, from: "start", grid: "auto"}` |
| Charts | `mk-line-graph` or `data-chart` (registry), restyled to black and white with one bold series |
| Live tick | `count-up` or `number-wheel` (registry) with small steps; the crosshair as dashed 1 px lines |
| Card fan | CSS 3D: `transformPerspective: 1400`, each card's `rotateY` and `z` tweened from a stack |
| Beat grid | `hyperframes beats` on the music, then place every inversion on a downbeat |

**In Remotion:** a `<Sequence>` per world for hard cuts, `interpolate` with `Easing.inOut(Easing.exp)` for the consolidation, and `@remotion/three` for the globe.

## 7. What not to copy

This spec captures a motion grammar, not the reference's assets or claims. Don't use its name, its brand, its rewards or trading claims, its membership-tier cards or its gold. Don't copy its ironic luxury stock inserts (car interiors, private jets, a Renaissance painting), or the "made in 20 minutes" framing. Don't make anything that could be mistaken for a crypto or trading promotion.
