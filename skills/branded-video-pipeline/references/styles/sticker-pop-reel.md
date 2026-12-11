# Sticker-pop product reel: a build specification

Built from one 15-second launch reel for **mtioon** ("an MCP for Claude Code", tagline "Say it. Watch it move."), supplied by the user as `download (2).mp4`: 1920×1080, 60 fps, 15.1 s, with music and a 24-word voiceover. I studied a frame every 0.4 s, full-resolution detail frames, 20 to 30 fps samples of every move, a word-timed transcript and the cut points. Colours were sampled from compressed frames and are approximate; two of them (`#FF5A1F`, `#F5C518`) are printed on chips in the video itself. Timings are accurate to about a frame at the sample rate (±0.05 s at 20 fps).

Because it rests on a single reel, treat the specific numbers as a starting point and keep the principles.

## 1. The one idea

**The product's own ingredients become toys.** Every input the product uses (file names, a font name, hex colours, a logo, prompt text) is turned into a glossy, inflated sticker pill that pops, hops, stacks and flies. The viewer sees the product working as stickers moving into place, with almost no explanation. A cute mascot (a folder with eyes) and the eyes hidden in the type ("moove", the logo's "oo") give it a face.

It is a sizzle reel: fast, beat-driven, playful, about 15 s. Use it for launches, teasers and social cut-downs, not for anything that needs explaining.

## 2. Structure and pace

| Time | Beat | VO |
|---|---|---|
| 0.0 to 1.9 s | Mascot folder pops in; file and asset chips pop around it one by one | (music only) |
| 1.9 to 4.2 s | Push through the folder to the headline "Say it. / Watch it moove." with quoted-prompt chips around it and a prompt bar typing "make our launch video" | "Tell Claude what you want." |
| 4.2 to 5.4 s | White card slides up: "Your repo is the brief." Chips ride a tilted conveyor and hop into a stack | "It reads your whole repo," |
| 5.4 to 9.1 s | The real editor UI, explored with a moving camera; callout chips with leader lines label its features | "then builds the video live in the editor." |
| 9.1 to 10.4 s | Three big chips over the dimmed editor: "You talk." "Claude builds." "You tweak." | "Every frame stays yours." |
| 10.4 to 13.1 s | Four full-bleed colour cards, one per beat: "Your copy." "Your fonts." "Your colours." "Your assets." | (music) |
| 13.1 to 15.1 s | Logo end card with eyebrow, tagline and CTA pill | (music) |

- Hard cuts are rare (four in 15 s). Almost everything is a continuous move, a push or a reveal.
- The colour cards change on every beat, about 0.62 s apart, so the music runs at roughly 97 bpm.
- The VO is sparse: four short sentences in the first 11.5 s, then the music carries the end.

## 3. Look

### 3a. Background

- A soft, slowly drifting mesh gradient: peach (about `#F9DCCB`) top left, lilac (about `#E6DDF6`) bottom centre, pale periwinkle (about `#E3E8F7`) right. Very low contrast.
- A faint dot grid over it, barely visible.
- Feature scenes sit on a white card with a large radius (about 32 px) and a soft shadow, raised over the gradient.

### 3b. Sticker pills (the signature)

| Property | Spec |
|---|---|
| Shape | Fully rounded pill, height about 56 to 72 px for small chips and 110 to 130 px for hero chips |
| Fill | Saturated flat colour with a soft top highlight (a lighter band across the upper third) |
| Depth | A visible extruded edge underneath, 4 to 8 px of a darker shade of the fill, so each chip reads as a thick, inflated sticker |
| Shadow | Soft, slightly tinted with the chip colour, offset downward 10 to 16 px, blur 24 to 32 px |
| Text | White, heavy rounded sans, sentence case or code case (`README.md`, `app/globals.css`), with a small white icon on the left (file, Aa, quote marks, image, colour ring) |
| Quoted prompts | Prompt chips put the text in curly quotes: "make the hook more aggressive", "orange, please", "slam it in" |
| Rest pose | Rotated between -8° and 8°, never perfectly straight |
| Colours | Orange `#FF5A1F`, blue about `#3D7BF5`, purple about `#8E4BF0`, pink about `#E8409A`, yellow `#F5C518` (black text on yellow), green about `#3CCB6A`, black for the logo chip |

### 3c. Type

| Role | Spec |
|---|---|
| Headlines | A heavy grotesk (the reel names its font on a chip: Sunghyun Sans), black, very tight negative tracking (about -0.04em), sentence case with a full stop: "Say it." "Your repo is the brief." 120 to 200 px for hero lines, 72 px on cards |
| Subline | Same family, regular, dark gray, about 28 px |
| Colour-card headline | White (black on yellow), about 130 px, centred |
| Eyebrow | Wide-tracked small caps in gray: "AN MCP FOR CLAUDE CODE" |
| Logo | A custom rounded, ultra-heavy lowercase wordmark whose "oo" are eyes |

### 3d. Mascot and eyes motif

- An orange folder (the same `#FF5A1F`) with a white sheet inside and two large black-and-white cartoon eyes, with a small spinner and the filename it's "reading" underneath ("your-app / app/page.js"). The filename keeps changing.
- The eyes blink: they squash to slits for 2 to 3 frames, then open.
- The eyes reappear in the type: the "oo" of "moove" and of the logo are eyes, and they blink once at the end.

### 3e. Colour cards

- A full-bleed colour (orange, purple, blue, yellow, in that order) with a dense pattern of the product's chip labels repeated in rows, rotated about -12°, in a lighter tint of the card colour, scrolling slowly sideways.
- One centred headline in heavy white type.

### 3f. Real product UI

- The product's real editor shown as a clean, light screenshot on a white card, not redrawn.
- Callout chips (green "Scrub to any frame", red "Every layer is a clip", yellow "Cut on the beat", purple "Any font, self-hosted", blue "Every value, a slider") connect to the matching control with a thin dark leader line ending in a dot.

## 4. Motion language

Everything is springy: fast in, a small overshoot, a quick settle. Nothing is linear and nothing drifts lazily except the background and the conveyor.

| Move | What happens | Duration |
|---|---|---|
| Chip pop | Scale from 0 to about 110% and back to 100%, rotating from 0 to its rest angle, with a brief blur on the way in | 0.15 to 0.25 s, about 0.12 s between chips |
| Hero chip slam | Enters at about 130% scale, out of focus and semi-transparent, and snaps down to 100% sharp | 0.15 s |
| Headline slam | "Say it." appears huge (about 2.5×), blurred and gray, then shrinks fast to its size and sharpens to black | 0.15 to 0.2 s |
| Word-by-word reveal | Each following word fades and rises in from a blur, in gray, then darkens to black once it lands | about 0.2 s per word, on the VO |
| Eyes in "moove" | The "oo" pop in as eyes after the rest of the word, then look around | 0.2 s |
| Mascot entrance | The folder scales up from about 30% with an overshoot | 0.3 s |
| Blink | Eyes squash vertically to a slit and back | 2 to 3 frames each way |
| Typing | The prompt bar fades in with a placeholder, then text types at about 12 characters a second; the send button turns blue when done | to the VO |
| Push through | The camera scales into the mascot or headline while it blurs and fades, handing over to the next scene | 0.3 s |
| Card slide-up | A white card slides up from the bottom edge and settles with a slight overshoot | 0.35 s |
| Conveyor | Chips ride a tilted, perspective sheet with a fine grid, moving diagonally at a constant speed. Chips hop off one at a time in an arc and land in a stack with a squash | hop 0.3 s |
| Camera on UI | Pans and zooms across the screenshot to each feature as it's named, then whips on with motion blur | 0.4 to 0.6 s per move |
| Callout scatter | Callout chips fly out together with heavy motion blur as the camera moves on, and the next set pops in | 0.2 s |
| Circle wipe | A solid circle of the next colour grows from the centre of the frame until it covers it | 0.15 to 0.2 s, on the beat |
| Logo slam | The wordmark enters huge and blurred and snaps down; the eyebrow and tagline fade in under it; the CTA pill pops in with a slight tilt | 0.2 s, then 0.3 s each |

**House curve:** a spring with light overshoot (in GSAP, `back.out(1.6)` for pops, `expo.out` for slams and slides).

## 5. Sound

- Upbeat, bouncy electronic music at about 97 bpm. Colour cards and hard cuts land on the beat.
- A short, friendly AI voiceover: four sentences, finished well before the end.
- Pop and click sound effects on every chip and a whoosh on every push and wipe. The pops are part of the charm; without them the motion feels weightless.

## 6. How to build it in HyperFrames

| Need | Approach |
|---|---|
| Mesh gradient | Three or four large blurred radial gradients on a pale base, positions drifted slowly by the timeline |
| Sticker pill | A `div` with `border-radius: 999px`, a linear-gradient fill for the top highlight, a `box-shadow` stack for the extruded edge (`0 6px 0 <darker>`) plus the soft coloured drop shadow, and a resting `rotate()` |
| Pops and slams | GSAP `from({scale: 0, rotate: 0, filter: "blur(6px)"})` with `back.out(1.6)`; slams from `scale: 2.5, opacity: 0.4, filter: "blur(12px)"` with `expo.out` |
| Stagger | `stagger: 0.12` for chip clusters, or place each chip at `W("word")` |
| Mascot | Inline SVG folder with two eye groups; blink by tweening the eye `scaleY` to 0.1 and back |
| Eyes in type | Replace the "oo" glyphs with inline SVG eyes sized to the cap height |
| Conveyor | A rotated plane with `transform: perspective(1200px) rotateX(55deg) rotateZ(-25deg)`, chips inside it translated along the sheet by the timeline; hop-offs use a `motionPath` arc |
| Typing | Reveal characters with a timeline-driven `textContent` slice, never `setInterval` |
| Circle wipe | `clip-path: circle(0% at 50% 50%)` to `circle(75% ...)` on the incoming card |
| Pattern on colour cards | One rotated `div` filled with repeated label rows at low contrast, translated slowly in `x` |
| Camera on the UI | Scale and translate a wrapper around the screenshot with `expo.inOut`, and add a short directional blur on whip moves |
| Beat grid | Measure the track's beats first (`hyperframes beats`) and place cuts, wipes and colour cards on them |

The `motion-reel` skill is built for beat-synced launch reels like this one and may be a better route than the full pipeline for a 15-second piece.

## 7. What not to copy

This spec captures a visual grammar, not the reel's assets. Don't reuse its logo, chips, music or copy, and don't imitate the mtioon brand. The mascot (the folder with eyes) can be reused.
