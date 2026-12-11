# Motion Graphics Style Specs: Top Styles of 2026

A library of 22 implementation-ready style specs for generating motion graphics with **Remotion**, **HyperFrames**, or **Claude Motion**. Each spec is written so an LLM can read it and produce on-style output without guessing. Every spec includes a screen grab, real-world example links, design tokens as JSON, exact timing and easing values, rules, and working code in each target framework.

## How to use this library (for LLMs and humans)

1. **Pick a style** from the selection matrix below, based on the content, audience, and energy you need.
2. **Load two files into context:** this README (for the shared conventions) and the chosen style spec.
3. **Copy the tokens block** from the spec into your code as a `theme` constant, and swap colors and fonts for the brand if needed. Keep the timing and easing values unless there is a reason to change them.
4. **Follow the spec's beat sheet or build order**, then use the matching implementation section (Remotion, HyperFrames, or Claude Motion).
5. **Run the QA checklist** at the end of the spec before delivering.

Mixing styles: combine at most two. Use one as the *primary* style, which sets the palette, type, and transitions. Borrow only individual moves from the *secondary* style. Good pairs are listed in the matrix.

## The 22 styles

The **Explainer** column marks the styles built for high-end, slick explainers (★). Hand-Drawn, Risograph and Pixel Art (◐) also work for explainers, but with a casual, crafted feel rather than a slick one. Each spec's front matter carries the same tag as `explainer: true | casual | false`.

| # | Style | File | Explainer | Energy | Best for | Pairs well with |
|---|---|---|---|---|---|---|
| 1 | Kinetic Typography | [01-kinetic-typography.md](01-kinetic-typography.md) |  | High | Muted social ads, announcements, quotes | 7, 5 |
| 2 | Retro Analog Film (VHS / Super 8) | [02-retro-analog-film.md](02-retro-analog-film.md) |  | Medium | Brand stories, music, lifestyle, nostalgia | 3, 10 |
| 3 | Paper Cutout & Mixed-Media Collage | [03-paper-cutout-collage.md](03-paper-cutout-collage.md) |  | Medium-high | Playful explainers, culture, nonprofit | 4, 2 |
| 4 | Hand-Drawn Scribble & Doodle Overlay | [04-hand-drawn-scribble.md](04-hand-drawn-scribble.md) | ◐ | Medium | Explainers, education, annotating footage | 8, 3, 9 |
| 5 | Bento & Modular Editorial Grid | [05-bento-editorial-grid.md](05-bento-editorial-grid.md) | ★ | Medium | Feature roundups, recaps, "N things" content | 8, 9, 1 |
| 6 | Liquid Glass & Light Dispersion | [06-liquid-glass.md](06-liquid-glass.md) | ★ | Low-medium | Premium tech, app promos, calm idents | 9, 10 |
| 7 | Neo-Brutalist & Grunge Street | [07-neo-brutalist-grunge.md](07-neo-brutalist-grunge.md) |  | Very high | Fashion drops, music, gaming, Gen-Z social | 1, 3 |
| 8 | Animated Data Storytelling | [08-data-storytelling.md](08-data-storytelling.md) | ★ | Low-medium | Reports, results, research, investor updates | 5, 4 |
| 9 | Product UI Showcase | [09-product-ui-showcase.md](09-product-ui-showcase.md) | ★ | Medium | SaaS launches, feature demos, changelogs | 6, 5 |
| 10 | Cinematic Gradient Glow | [10-cinematic-gradient-glow.md](10-cinematic-gradient-glow.md) |  | Low → peak | Title sequences, keynote openers, trailers | 6, 2 |
| 11 | Isometric 3D Explainer | [11-isometric-3d-explainer.md](11-isometric-3d-explainer.md) | ★ | Medium | How-it-works videos, systems and data flows, SaaS/fintech/infra | 9, 8 |
| 12 | Flat Vector Depth Explainer | [12-flat-vector-depth-explainer.md](12-flat-vector-depth-explainer.md) | ★ | Medium | Concept and science explainers, brand overview films, education | 4, 11 |
| 13 | Realtime 3D Cinematic (three.js) | [13-realtime-3d-cinematic.md](13-realtime-3d-cinematic.md) |  | Medium | Brand films, launch heroes, gallery idents | 10, 9 |
| 14 | Particle & Generative Systems | [14-particle-generative.md](14-particle-generative.md) |  | Medium-high | Openers, AI/data brands, logo reveals | 10, 17 |
| 15 | Code & Terminal Motion | [15-code-terminal.md](15-code-terminal.md) | ★ | Medium | Dev tools, API launches, technical tutorials | 9, 5 |
| 16 | Math & Diagram Explainer | [16-math-diagram-explainer.md](16-math-diagram-explainer.md) | ★ | Low-medium | Math, science and algorithm explainers, education | 8, 4 |
| 17 | Audio-Reactive & Beat-Synced | [17-audio-reactive.md](17-audio-reactive.md) |  | High | Music releases, podcasts, live visuals | 14, 19 |
| 18 | Monochrome Shape-Morph UI | [18-monochrome-shape-morph-ui.md](18-monochrome-shape-morph-ui.md) |  | Medium | Design-system teasers, minimal product idents | 9, 6 |
| 19 | Op-Art & Hypnotic Geometry | [19-op-art-hypnotic-geometry.md](19-op-art-hypnotic-geometry.md) |  | Medium | Looping idents, music visuals, hold screens | 17, 7 |
| 20 | Animated Timeline | [20-animated-timeline.md](20-animated-timeline.md) | ★ | Medium | History explainers, company milestones, year-in-review | 8, 5 |
| 21 | Risograph Print | [21-risograph-print.md](21-risograph-print.md) | ◐ | Medium | Music, culture, editorial stories, indie brands | 3, 19 |
| 22 | 8-Bit Pixel Art | [22-8-bit-pixel-art.md](22-8-bit-pixel-art.md) | ◐ | Medium-high | Games, coding concepts, nostalgia, playful explainers | 15, 17 |

### Previews

Each spec opens with a screen grab, and all of them are in [`images/`](images/). Each grab is a single frame rendered in headless Chrome from that spec's own HyperFrames example, so it shows what the sample code produces as written. Swap in your real copy, photos, and UI to get the full look. Every spec also links to one or two real-world examples of the style under **See it in the wild**.

| | | | | |
|---|---|---|---|---|
| ![](images/01-kinetic-typography.png) 1 Kinetic Type | ![](images/02-retro-analog-film.png) 2 Retro Film | ![](images/03-paper-cutout-collage.png) 3 Collage | ![](images/04-hand-drawn-scribble.png) 4 Hand-Drawn | ![](images/05-bento-editorial-grid.png) 5 Bento |
| ![](images/06-liquid-glass.png) 6 Liquid Glass | ![](images/07-neo-brutalist-grunge.png) 7 Brutalist | ![](images/08-data-storytelling.png) 8 Data Story | ![](images/09-product-ui-showcase.png) 9 Product UI | ![](images/10-cinematic-gradient-glow.png) 10 Cinematic |
| ![](images/11-isometric-3d-explainer.png) 11 Isometric | ![](images/12-flat-vector-depth-explainer.png) 12 Flat Vector Depth | ![](images/13-realtime-3d-cinematic.png) 13 Realtime 3D | ![](images/14-particle-generative.png) 14 Particles | ![](images/15-code-terminal.png) 15 Code |
| ![](images/16-math-diagram-explainer.png) 16 Math Diagram | ![](images/17-audio-reactive.png) 17 Audio-Reactive | ![](images/18-monochrome-shape-morph-ui.png) 18 Shape-Morph | ![](images/19-op-art-hypnotic-geometry.png) 19 Op-Art | ![](images/20-animated-timeline.png) 20 Timeline |
| ![](images/21-risograph-print.png) 21 Risograph | ![](images/22-8-bit-pixel-art.png) 22 Pixel Art | | | |

### Quick chooser

- **Making a high-end explainer?** Pick by subject. For a system or process (how payments, infra, or logistics work), use 11 (Isometric). For an abstract concept or science topic, use 12 (Flat Vector Depth). For numbers and results, use 8 (Data Storytelling). For how your software works, use 9 (Product UI). For several features or points, use 5 (Bento). For code, APIs or developer tools, use 15 (Code & Terminal). For math, science or algorithms, use 16 (Math & Diagram). For a history or "how we got here" story, use 20 (Timeline). For a calm premium tone, use 6 (Glass) as a secondary style.
- **Need to explain numbers?** Use 8 (Data Storytelling), optionally with doodle annotations from 4.
- **Launching software?** Use 9 (Product UI), with 6 (Glass) for the premium feel or 5 (Bento) for feature lists.
- **Muted vertical social ad?** Use 1 (Kinetic Type). For a younger or edgier audience, use 7 (Brutalist).
- **Want it to feel human-made, not AI-glossy?** Use 3 (Collage), 4 (Hand-drawn), 21 (Risograph), or 2 (Analog).
- **Games, code or a nostalgia hook?** Use 22 (Pixel Art).
- **A big moment, opener, or ident?** Use 10 (Cinematic Glow), 13 (Realtime 3D) for a premium cinematic feel, or 14 (Particles) for a logo that forms from noise.
- **Music, podcast or anything with a beat?** Use 17 (Audio-Reactive). For a hypnotic loop, use 19 (Op-Art).
- **Minimal, design-led brand?** Use 18 (Shape-Morph UI).

### Why these 22

The first 10 were picked from 2026 trend round-ups, which converge on a few themes. The first is a craft and "human-made" backlash against glossy AI output (hand-drawn, analog texture, torn paper, collage). The second is type-led and vertical-first social video. The third is modular editorial layouts and translucent glass forms. The last is the rise of AI and code-driven motion tools, which make data and product videos cheap to produce. Three trends from those lists aren't standalone styles here, because they are formats or systems that apply to every style: **vertical-first video**, **seamless short loops**, and **brand motion systems**. They are covered in the shared conventions below. **Hybrid 2D/3D** is mentioned as a technique inside styles 6, 9, and 10.

Styles 11 and 12 were added so the pack covers explainers properly. Of the first 10, only four (Bento, Liquid Glass, Data Storytelling, Product UI) are slick enough for high-end explainer work, and none of those covers *systems* or *abstract concepts*, which are the two most common explainer subjects. Isometric 3D and flat vector with depth are the long-running premium standards for exactly those subjects. That brings the pack to six slick explainer styles.

Styles 13 to 20 were drawn from [Prompt Motion](https://prompt-motion.com/), a 2026 gallery of motion pieces made from prompts with Claude, Remotion and HyperFrames, including its [3D template](https://prompt-motion.com/templates/realtime). Its gallery is organised by content (Product UI, Charts, Diagrams, Particles, Code, Music, Shapes and so on). These eight are the looks there that are clearly distinct from styles 1 to 12. Three of them (Code & Terminal, Math & Diagram, Animated Timeline) are explainer styles, which takes the pack to nine slick explainer styles.

Styles 21 and 22 came from a Motion Graphics prompt builder (a Claude artifact) that the skill's author reviewed on 2026-10-29. It offers 8 explainer styles, each with a long, detailed prompt. Six of them overlap specs that already existed, so their extra explainer direction was added as a final section in specs 01, 03, 06, 11 (a dark line-art variant), 12 and 14. The two new looks, Risograph Print and 8-Bit Pixel Art, became specs 21 and 22.

Sources: [Videobolt: Top Motion Graphics Trends for 2026](https://blog.videobolt.net/post/top-motion-graphics-trends-2026), [Graphic Design Junction: Video and Motion Creative Trends 2026](https://graphicdesignjunction.com/2026/01/video-and-motion-creative-trends-2026/), [Tangence: Top Motion Graphic Trends in 2026](https://www.tangence.com/blog/?p=1093), [Elipse Studio: 3D animation & motion graphics 2026](https://elipsestudio.com/blogs/3d-animation-motion-graphics-2026/).

---

## Shared conventions

Every spec assumes these rules. They are not repeated in each file.

### Spec file anatomy

Every style file has the same sections, so an LLM can navigate any of them the same way:

1. YAML front matter (id, aliases, energy, best_for, aspect ratios, fps)
2. Summary
3. Visual DNA (the defining traits)
4. Design tokens (JSON: color, type, fx, timing, easing)
5. Typography rules
6. Motion language (moves table with durations and easings)
7. Transitions
8. Composition (per aspect ratio)
9. Implementation: Remotion TSX, HyperFrames HTML + GSAP, Claude Motion prompt brief
10. Do / Don't
11. QA checklist

### Units and time

- Timing tokens are named with their frame rate, for example `timing_frames_30fps`. To convert, use `seconds = frames / fps` and `frames = round(seconds * fps)`.
- Remotion works in **frames**, and GSAP (HyperFrames) works in **seconds**. Convert using the spec's fps.
- Sizes are in px for a canvas 1080 px wide (portrait) or 1080 px tall (landscape), as each token name says. Scale linearly for other resolutions, e.g. ×2 for 4K.

### Canvas presets

| Ratio | Size | Use |
|---|---|---|
| 16:9 | 1920×1080 | YouTube, presentations, web hero |
| 9:16 | 1080×1920 | Reels, TikTok, Shorts, Stories |
| 1:1 | 1080×1080 | Feed posts |
| 4:5 | 1080×1350 | Instagram and LinkedIn feed |
| 2.39:1 letterbox | 1920×1080 with 138 px bars | Cinematic |

**Vertical safe zone (9:16):** Keep key text out of the top 250 px and the bottom 380 px (platform UI), and keep a ≥ 80 px side margin.

### Easing translation table

| Token name | CSS cubic-bezier | Remotion | GSAP |
|---|---|---|---|
| expo-out ("in" entrances) | `0.16, 1, 0.3, 1` | `Easing.bezier(0.16,1,0.3,1)` | `expo.out` |
| quint-out | `0.22, 1, 0.36, 1` | `Easing.bezier(0.22,1,0.36,1)` | `power4.out` |
| expo-in (exits) | `0.7, 0, 0.84, 0` | `Easing.bezier(0.7,0,0.84,0)` | `expo.in` |
| in-out (layout, camera) | `0.65, 0, 0.35, 1` | `Easing.bezier(0.65,0,0.35,1)` | `power2.inOut` / `expo.inOut` |
| sine in-out (drift) | `0.45, 0, 0.55, 1` | `Easing.bezier(0.45,0,0.55,1)` | `sine.inOut` |
| back-out (pop) | `0.34, 1.56, 0.64, 1` | `Easing.bezier(0.34,1.56,0.64,1)` | `back.out(1.7)` |
| linear | `linear` | `Easing.linear` | `none` |
| spring `{damping, stiffness, mass}` | n/a | `spring({frame, fps, config})` | approximate: low damping → `elastic.out(1, 0.5)`, medium → `back.out(1.4)`, high/critical → `expo.out` |

### Remotion rules

- Drive **everything** from `useCurrentFrame()`. Use `interpolate()` (always pass `extrapolateLeft/Right: 'clamp'` unless you intend to extrapolate), `spring()`, and `Easing`.
- **Never** use CSS `transition`, CSS `@keyframes`, `setTimeout`, `requestAnimationFrame`, or `Date.now()`. They do not render deterministically.
- **Never** use `Math.random()`. Use `random('seed')` from `remotion` and `noise2D/3D` from `@remotion/noise`.
- Use `<Sequence from durationInFrames>` to time scenes. Child components see a local frame starting at 0.
- Use `@remotion/transitions` (`TransitionSeries`, `fade`, `slide`, `wipe`, with `linearTiming` or `springTiming`) for scene-to-scene transitions.
- Load fonts with `@remotion/google-fonts/<Family>` → `loadFont()`, and use `<Img>`, `<Video>`/`<OffthreadVideo>`, and `staticFile()` for assets, so rendering waits for them.
- Use `@remotion/paths` (`evolvePath`) for line draw-ons and `@remotion/shapes` for primitives.
- Expose content (text, data, colors) as composition props with a Zod schema, so one composition renders many variants.

Minimal composition registration:

```tsx
// src/Root.tsx
import {Composition} from 'remotion';
import {KineticType} from './KineticType';

export const RemotionRoot = () => (
  <Composition id="KineticType" component={KineticType} durationInFrames={450} fps={30} width={1080} height={1920}
    defaultProps={{phrases: [{text: 'STOP.'}, {text: 'SHIP'}, {text: 'FASTER', accent: true}], beat: 15}} />
);
// Render: npx remotion render KineticType out/kinetic.mp4
```

### HyperFrames rules

HyperFrames (by HeyGen) renders HTML, CSS, and seekable animations to video. It seeks each frame in headless Chrome and encodes with FFmpeg.

- The root element carries `data-composition-id`, `data-start="0"`, `data-width`, and `data-height`.
- Timed elements carry `class="clip"`, `data-start` (s), `data-duration` (s), and `data-track-index` (layer order). Audio and video can use `data-volume`.
- Build **one paused GSAP timeline** and register it: `window.__timelines = window.__timelines || {}; window.__timelines['<composition-id>'] = tl;`
- Animations must be **seekable**. The renderer jumps to arbitrary times, so:
  - Put all motion on the registered timeline. No free-running `gsap.to` outside it, no CSS `@keyframes` with wall-clock timing, no `setInterval`.
  - Derive per-frame procedural effects (grain, jitter) from the timeline time, as in the `onUpdate` pattern in spec 02, with a **seeded PRNG** (mulberry32 is included in spec 02).
  - Prefer finite `repeat` counts over `repeat: -1`.
- Parameterize content with `data-composition-variables='{"key": ...}'`, which can be overridden at render time.
- CLI: `npx hyperframes init my-video`, `npx hyperframes preview`, and `npx hyperframes render`. Output can be MP4, MOV, WebM, GIF, or a PNG sequence.
- The code samples load GSAP from `https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js`. Pin a version.

Check the attribute names against the current docs at [hyperframes.heygen.com](https://hyperframes.heygen.com/packages/core) and the [GitHub repo](https://github.com/heygen-com/hyperframes) before shipping, because the framework is new and still evolving.

### Claude Motion rules

Claude Motion (in Claude, launched October 2026 for Team and Enterprise plans) turns content into short animations by writing code, not by generating video. Start it with `/motion` or Output → Motion, attach source material (reports, spreadsheets, images), and refine in chat or in the built-in editor. Export as MP4 or share a link. Every spec ends with a **prompt brief**. Paste it, fill the `<placeholders>`, and attach the spec file itself for best results. Always state:

1. **Who will watch, where it plays, and roughly how long.** Anthropic recommends naming these three things.
2. The style name and the key tokens: palette hex codes, fonts, and the core moves with durations.
3. The scene list, in order, with the exact copy.
4. What *not* to do, from the spec's Don't list.

Because the output is code, follow-ups like "make scene 2 hold 1 s longer" or "change the accent to #00C2A8" change only that detail.

### Accessibility and safety (all styles)

- **Photosensitivity:** Never flash large areas more than 3 times per second, and avoid saturated red flashes.
- **Read time:** Hold any text for at least `max(1.5 s, words × 0.3 s)`.
- **Contrast:** Text needs 4.5:1 (body) or 3:1 (≥ 48 px display) against its background. Check moving backgrounds at several frames.
- **Captions:** Burn in captions for any voiceover when the piece is for social.
- **Motion intensity:** For UI loops on websites, also provide a reduced-motion still frame.

### Format notes (apply to any style)

- **Vertical-first:** Design 9:16 first for social, center the subject, frame closer, and shorten holds by about 20%.
- **Seamless loops:** Make the last frame equal the first. In Remotion, use `frame % loopLength` and make sure all periodic functions complete whole cycles. In GSAP, end every tween in its starting state.
- **Brand motion system:** When producing several pieces, freeze one style's tokens into a shared `theme.ts` or `theme.css` and reuse the same entrance, exit, and transition moves, so the pieces read as a family.

### Asset and determinism checklist

- [ ] Fonts are loaded before the first frame renders (Remotion `loadFont`; HyperFrames `@font-face` or Google Fonts link, plus `document.fonts.ready`)
- [ ] Images are local or `staticFile()`, with no hotlinked URLs that could change
- [ ] All randomness is seeded, and two renders produce identical frames
- [ ] Audio is trimmed and synced to the beat grid, if used
