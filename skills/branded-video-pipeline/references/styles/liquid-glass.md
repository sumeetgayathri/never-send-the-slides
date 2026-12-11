# Liquid Glass (Apple): a build specification

Built from Apple's own launch material for Liquid Glass, the design language Apple introduced at WWDC on 9 June 2025:

- **"iOS 26: Introducing Liquid Glass"** (Apple, `youtube.com/watch?v=jGztGfRujSE`): 274 s, presenter-led (Alan Dye, VP Human Interface) with an uplifting electronic score. About 65 cuts: architecture b-roll, presenter, macro renders of the material, product UI on tilted devices, and physical glass prototypes in a studio.
- **"WWDC25: Say hello to Liquid Glass"** (Apple Developer, `youtube.com/watch?v=Skd4U-srK80`): 86 s, a designer to camera, intercut with the purest abstract shots of the material and real-world water and glass footage.
- **"WWDC25: Meet Liquid Glass"** (Apple Developer, `youtube.com/watch?v=IrGYUq1mklk`): the 20-minute design session. I used its transcript for the rules behind the look (lensing, highlights, adaptive shadows, variants, legibility). Section 3 quotes its terms.

I studied both films at 1080p and 30 fps: a frame every 1 s (intro film) and 0.5 s (short film), 6 fps strips of nine signature moves, scene-cut detection and full-resolution crops of the glass edge. Timings are accurate to about ±0.15 s; values like blur radii are estimates from compressed frames.

## 1. The one idea

**A control layer made of glass that bends light instead of blurring it.** Everything you can press floats above the content as a rounded, transparent, liquid form. You see it not because it's opaque but because of how it **lenses** what's behind it: the content warps and magnifies toward the edges, a thin bright rim catches the light, and a soft shadow grounds it. It doesn't fade in; it materializes as the bending grows. It doesn't slide; it flexes, merges and splits like a drop of liquid.

The films sell this two ways at once: close, slow macro shots of the material doing physical things (a drop pinching off, a lens passing over type, a highlight travelling round a rim), and **real-world analogues** cut against them (a water drop splashing, a glass sphere held to the light, water poured into a glass) so the viewer's instinct for real glass does the explaining.

Use it for product and platform reveals, design-system or UI-language launches, and premium, calm "this is how it feels" pieces. It needs content to bend: colourful imagery, gradients or UI behind the glass. On an empty background there is nothing to see.

## 2. Structure and pace

Both films follow the same arc. Timings are from the 274 s intro film.

| Part | What's on screen | Approx. time |
|---|---|---|
| **Overture** | Slow, low-angle b-roll of curved architectural glass and light (Apple Park's canopy, a skylight, a spiral stair). No UI yet | 0 to 12 s |
| **Why** | Presenter to camera in a bright studio, intercut with people using devices | 12 to 49 s |
| **The material, abstract** | Macro of a glass "wave" wallpaper; the lock-screen clock as thick glass numerals lensing the wallpaper; app-icon layers floating apart | 49 to 76 s |
| **The name** | On black: a light rim sweeps a curve, a glass slab slides, a droplet pinches off into a perfect circle, which grows into a lens passing over the words "Liquid Glass" on white; the words themselves are glass, with chromatic rainbow edges | 104 to 114 s |
| **Properties, one by one** | A glass slider thumb lensing its track, a toggle that swells into a lens as it flips, a tab bar where the selection blob slides between tabs | 114 to 120 s |
| **The material in the product** | UI on real devices, each shot demonstrating one behaviour: menus popping from their button, controls morphing, tab bars shrinking on scroll, Control Center, widgets, the Dock | 120 to 240 s |
| **The craft** | Hands placing physical glass and acrylic prototypes on a studio table ("hello" in glass script, glass toggles) | 240 to 256 s |
| **Sign-off** | Presenter's closing line, the device family, then the Apple logo rendered in clear glass on pale gray | 256 to 274 s |

- **Pace is slow and confident.** Abstract material shots hold 3 to 8 s; UI demos 2 to 5 s, each proving one behaviour. Nothing is rushed except the physical-glass cutaways.
- **A presenter carries the argument** in both films, so this style takes a voiceover naturally. The abstract shots are the VO's illustrations, not a separate track.
- **Cuts are clean straight cuts**, mostly. The transitions live *inside* the shots: things materialize, morph and merge rather than wipe.

## 3. Look

### 3a. The material: what makes it read as glass

These are the layers Apple describes in the design session, as they appear on screen.

| Layer | What it looks like | How strong |
|---|---|---|
| **Lensing** | Content behind the glass is magnified slightly and pulled outward toward the edges, so straight lines bend near the rim (a horizon line curves up inside a pill; a slider track narrows where the thumb sits on it). The centre is almost clear | Displacement grows from 0 at the centre to about 8 to 15% of the element's short side at the rim |
| **Frost** | A light blur of the content inside the glass, much less than the old iOS blurs. Edges of shapes stay recognisable | About 4 to 10 px at 1080p for small controls; more on large panels |
| **Rim highlight** | A thin, bright specular line along the edge, strongest on the side facing the light (usually top-left) and on the opposite bottom edge; it fades out between | 1 to 2 px line, white at 60 to 90% |
| **Inner glow** | A faint brightening just inside the rim, like light caught in the thickness of the glass | Subtle; reads mainly on dark backgrounds |
| **Chromatic edge** | On thick glass (the "Liquid Glass" title, the logo, a big lens) a thin rainbow fringe where light splits at the edge | Only on large or hero glass, never on small controls |
| **Adaptive shadow** | A soft, wide shadow below. Apple makes it darker over busy content (text) and lighter over plain, light backgrounds | Low opacity; widens as the element lifts |
| **Tint** | Glass picks up colour from the content behind it. When an element is tinted (the green toggle, a red primary button) the tint varies in brightness with what's behind it, like coloured glass, never a flat opaque fill | Tint only the one primary action in a shot |

**Thickness scales with size.** Small controls are thin and clear. When glass grows (a button opening into a menu), it behaves like thicker glass: deeper shadow, stronger lensing, softer frost.

**Two variants, never mixed.** *Regular* glass adapts and stays legible over anything. *Clear* glass is more transparent and needs a **dimming layer** under it (a soft dark gradient over the content) so the glyphs on top stay legible. Use Clear only over rich imagery with bold, bright glyphs on top.

### 3b. Shapes

- **Capsules and circles only**, with fully rounded ends. Toolbars are long pills; single buttons are circles; menus and panels are large rounded rectangles.
- **Concentric corners.** Every rounded shape nests inside the one around it with a matching curve (corner radius = outer radius − gap), down to the device's own rounded corners. Nothing has a corner that fights its container.
- **Floating, not docked.** Controls sit inset from the screen edge with clear space all round, in small groups (back / add / more), never full-width bars.

### 3c. Backgrounds and colour

| Context | Spec |
|---|---|
| Product shots | Pale neutral gray studio sweep (about `#EDEDEF` to `#F5F5F7`), devices tilted 20 to 60° in 3D, lit softly from above |
| Abstract material, light | Near-white with soft gray falloff, or a two-tone split (pale blue-gray above, dark charcoal below) so a horizon line runs through the glass |
| Abstract material, dark | Near-black navy (about `#0A0D14` to `#1A1F2B`) with a slow, moving light gradient; on black, the glass is nothing but rim highlights |
| Content behind the glass | Saturated, simple imagery that makes the lensing visible: a yellow flower against blue sky, orange poppies, gray sand dunes, a blue-teal glass wave |

- The interface itself is almost colourless. All colour comes from the content under the glass and from one tinted primary action at a time.
- Glyphs on glass are solid black or white (they flip with the background), heavy enough to read: SF Symbols at medium weight.

### 3d. Type

- Apple's system sans (SF Pro) throughout: medium-weight glyphs and labels on the glass, large semibold display type for the few titles.
- The only on-screen title in the intro film is the product name, rendered *as* glass. There are no captions or kinetic-type cards; the voiceover carries the words.

## 4. Motion language

Liquid Glass moves like a light gel: it responds instantly, flexes, overshoots a touch and settles. It never fades, never slides rigidly, and never bounces like rubber.

| Move | What happens | Duration |
|---|---|---|
| **Materialize** | The element appears by ramping its lensing and rim highlight from zero, not its opacity. First the content behind starts to bend in the element's shape, then the rim catches the light, then the shadow arrives. Dematerialize is the reverse | 0.5 to 0.7 s |
| **Droplet pinch** | A blob of glass stretches, necks in the middle and pinches off into a perfect sphere, which settles with a tiny wobble | about 1 s |
| **Merge and split (metaball)** | Two neighbouring controls ("filter" and "Select") flow together into one blob, which shrinks into a single "•••" button; tapped again, it swells and splits back into two. Midway, the edges fuse like two drops of water | 0.3 to 0.4 s each way |
| **Pop open** | A menu grows out of the button that was tapped, from that exact spot: the button's glass stretches into a larger, thicker panel and the items fade in inside it. Closing collapses it back into the button | 0.35 to 0.45 s |
| **Lift into lens** | When a control is touched, it swells and lifts into glass (a slider thumb, a toggle knob) so you can see the value magnified through it; on release it sinks back flat | 0.2 to 0.3 s |
| **Flex on press** | Under the finger the glass compresses slightly and glows from within, the glow spreading from the touch point across the element and onto nearby glass | 0.15 s in, 0.3 s out |
| **Selection slide** | A tab bar's selection is a glass blob that slides to the new tab, stretching in the direction of travel and recovering its shape on arrival | 0.3 to 0.4 s |
| **Shrink on scroll** | As content scrolls, the tab bar collapses into a compact pill (only the active tab and the mini-player) and grows back the moment scrolling reverses | 0.4 s |
| **Lens pass** | A glass lens slides across content (or type) and the content warps as it passes under, with the chromatic fringe at the edge | 1 to 2 s, slow and steady |
| **Travelling highlight** | On dark backgrounds, the light source moves and the specular highlight travels round the rim, defining the silhouette | 2 to 4 s per sweep |
| **Layer separation** | An app icon's glass layers lift apart in 3D, tilt, and fall back together into one icon | 2 to 3 s |
| **Camera** | Slow push-ins and gentle orbits on tilted devices and macro glass; occasional slow-motion on the physical cutaways | 3 to 8 s per move |

**House curve:** a spring with **light** overshoot for every glass shape change (response about 0.35 s, damping ratio about 0.8, which overshoots by a few percent and settles). In GSAP, `back.out(1.2)` for small changes or a `CustomEase` spring for larger ones; never `elastic`. Camera moves use long `sine.inOut`. Highlights and lensing strength ramp on `power2.inOut`.

## 5. Sound

- An uplifting, warm electronic score under a calm, unhurried voiceover. The music swells on the material reveals (the name sequence) and sits low under UI demos.
- No interface sound effects in the films. A soft "glass" tick on presses would suit the style if the piece has no VO, but keep it quiet.
- Presenter-led or a calm VO works best. Keep the VO about the product's behaviour, not about glass.

## 6. How to build it in HyperFrames

**Start from the registry.** The `hyperframes-registry` "Liquid Glass" set has working WebGPU glass:

| Block | Use it for |
|---|---|
| `vfx-liquid-glass` | The bare shell: start here for custom glass elements |
| `liquid-glass-widgets` | Frosted stat cards and pill chips over a shader background |
| `liquid-glass-notification` | Floating glass notification cards |
| `ios26-liquid-glass`, `macos-tahoe-liquid-glass` | Reference for how the shaders are wired only. They recreate Apple's iOS and macOS UI, so don't ship them in a finished film |

**Render setup (required).** These blocks need WebGPU plus html-in-canvas, which the default headless shell doesn't support. Before `npx hyperframes render` or `preview`, set `PRODUCER_HEADLESS_SHELL_PATH` to a Brave or Chrome Canary binary (the engine adds `--enable-unsafe-webgpu` itself). Teammates without that setup must use the fallback below. Details: `hyperframes-animation/adapters/typegpu.md`.

| Need | Approach |
|---|---|
| Glass shape | A rounded-rectangle SDF (`sdf_box` in the TypeGPU adapter) defines inside, rim and outside. Capsules are boxes whose corner radius is half the height |
| Lensing | In the fragment shader, offset the background sample along the SDF's gradient (pointing outward), scaled by a curve that is 0 in the centre and peaks just inside the rim. Expose the peak strength as a uniform so the timeline can animate it |
| Frost | The downsample pass from the adapter: sample a 1/6-resolution copy of the background for the interior; mix toward the sharp full-res sample near the rim |
| Rim highlight | Brighten a 1 to 2 px band at the SDF's zero crossing, weighted by `dot(normal, lightDir)` so it's strongest facing the light. Animate `lightDir` for the travelling highlight |
| Chromatic edge | Sample R, G and B with slightly different lensing offsets, only near the rim and only on hero glass |
| Materialize | Tween the lensing strength, rim intensity and shadow opacity from 0 to 1 in that order (staggered 0.1 s), not the element's opacity |
| Merge and split | Use a smooth-minimum of the two shapes' SDFs (`smin(d1, d2, k)`) and animate the shapes' positions together; the fused neck comes for free |
| Droplet pinch | Same `smin` trick with two circles pulling apart, then animate `k` down to 0 |
| Shadow | A blurred dark ellipse under the shape in the HTML layer, its opacity driven by the timeline (higher over text, lower over plain light areas) |
| Background content | Anything the shader can sample: a pre-rendered gradient, illustration or still. For video under the glass, extract frames to PNG first (the adapter's render caveat) |
| Determinism | Render only in response to `hf-seek`, read time from `e.detail.time`, seed any noise. No free-running `requestAnimationFrame` |

**Fallback without WebGPU (any browser, lower fidelity):** duplicate the background layer inside the glass shape's mask, and on that copy apply an SVG filter (`feDisplacementMap` driven by a radial-gradient displacement map for the lensing, plus `feGaussianBlur` for frost). Add the rim highlight as an inner `box-shadow` (`inset 1px 1px 0 rgb(255 255 255 / .8), inset -1px -1px 0 rgb(255 255 255 / .35)`) and the shadow as a normal `box-shadow`. Don't use plain `backdrop-filter: blur()` alone: that's the old frosted glass, not Liquid Glass. Snapshot the result and check that lines behind the edge actually bend.

**In Remotion:** a `@remotion/three` plane with a custom shader for the glass, or the SVG-filter fallback in plain DOM; `spring({damping: 18, stiffness: 180})` for shape changes and `interpolate` with `Easing.inOut(Easing.sin)` for camera moves.

## 7. What not to copy

This spec captures a material and motion grammar, not Apple's assets. Don't use the Apple logo, SF Pro, iOS, iPadOS or macOS screens (including the `ios26-liquid-glass` and `macos-tahoe-liquid-glass` blocks), Apple devices as recognisable hero objects, Apple Park footage, the "Liquid Glass" name in our copy, or their music. SF Symbols are fine for the glyphs on glass. For the real-world cutaways (water drops, glass, light through a prism), shoot or license generic footage or use abstract renders, and keep them to two or three, each under 5 s. Don't make anything that could be mistaken for an Apple film.
