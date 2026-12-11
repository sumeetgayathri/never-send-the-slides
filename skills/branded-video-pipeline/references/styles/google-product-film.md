# Google product film: a build specification

Built from two Google product films:

- **"Ask Gemini in Google Chat"** (Google Workspace, 22 September 2026, `youtube.com/watch?v=WshA826u3gU`): 85 s, music only, **one hard cut in the whole film**.
- **"What's New in Search"** (Google, Google I/O 2026, 19 May 2026, `youtube.com/watch?v=p6EBMG8OEBI`): 97 s, music only (a cover of "Just Can't Get Enough"), about 10 hard cuts, most of them inside one 2.5 s photo montage.

I studied both at 720p and 30 fps: a frame every 0.5 s across the whole of each film, 10 fps strips of 15 signature moves, scene-cut detection and full-resolution detail frames. Colours were sampled from compressed frames and are approximate. Timings are accurate to about ±0.1 s.

The two films share one grammar. The Workspace film is the calm, continuous version; the Search film is the louder, more kinetic version. Section 4 marks which moves come from which, so a build can dial the energy up or down.

## 1. The one idea

**You ask, it acts, you see the result.** Every beat is the same loop: a short line of type states a benefit, a prompt is typed into a pill-shaped input, the send button is pressed, and the product's answer builds itself on a floating, softly glowing card. Repeat four to six times with different jobs, then pay off and sign off.

The whole thing reads as one continuous, weightless camera move across a bright, airy canvas. Nothing cuts if it can morph: the dot of an "i" becomes a chat bubble, a text caret becomes a glowing pill, a calendar card swings flat and lands in a calendar grid. There is no voiceover; the type is the script.

Use it for AI product and feature launches, internal tool announcements and "here's what our assistant can do" pieces, 45 to 100 s long. It is the right style when the product's interaction (a prompt and a response) *is* the story.

## 2. Structure and pace

Both films follow the same skeleton.

| Part | Workspace film | Search film | Length |
|---|---|---|---|
| **Hook:** one word or one caret on an empty canvas | "Hi" types on white; the i's dot drops and becomes a chat bubble that smiles | A black caret blinks on gray, pulses through the four brand colours, swells into a glowing pill and types "This is AI Search" | 3 to 6 s |
| **Promise line** | "I'm your partner in productivity, powered by Workspace Intelligence" | "Search reimagined" / "for the agentic era" | 3 to 5 s |
| **Loop, ×4 to 6:** benefit headline → typed prompt → send → result card | "Find anything…", "Catch up on everything", "Create whatever you need", "and stay connected" | "Search will visualize it", code it, track it ("Look out for it"), "& shop for you" | 8 to 15 s per loop |
| **Payoff** | Event card swings into a calendar; confetti ribbons burst | "You can search / understand / do anything" with a 2.5 s photo montage behind the type | 3 to 6 s |
| **Sign-off line** | "Now in [icon] Google Chat" → "Let's get to work!" | "all you have to do is / ask" | 4 to 6 s |
| **Logo** | (none; the sign-off line ends it) | The G alone, centred, held for about 17 s under the music's tail | 2 to 17 s |

- **Headline cards** stay on screen 2 to 3 s. They're sentence case, one short line, and they always end a demo and start the next.
- **Demo chunks** run 5 to 10 s: 2 to 4 s of typing, a press, 3 to 5 s of the result building.
- **Cuts are rare.** The Workspace film is a single continuous move after the first 2 s. The Search film cuts only to change world (light to dark, UI to photo) or inside the montage.
- **No voiceover.** Music carries the rhythm; on-screen type carries every word of the message.

## 3. Look

### 3a. Canvas

| Variant | Spec |
|---|---|
| Light (Workspace) | Near-white `#FEFEFE`, with two or three very large, very soft colour blobs drifting slowly at the corners: pale blue about `#E9F3FD`, pale green about `#EAF6EE`. Almost invisible; they keep the white from feeling flat |
| Neutral (Search) | Light gray about `#F1F1F1` to `#F3F3F3`, with huge soft white lozenge highlights tiled across it like a faint quilted vignette |
| Dark punctuation (Search only) | Pure black for one or two short scenes (a "dark mode" coding scene, the word "understand"). Used as a jolt, never as the base |

### 3b. Type

| Role | Spec |
|---|---|
| Headline cards | A friendly geometric sans (Google Sans) at medium weight, near-black `#1F1F1F`, sentence case, usually one centred line at about 6 to 8% of frame height. Generous empty space around it; nothing else on screen |
| Keywords inside a line | The product's accent colour (Google blue about `#1A73E8`, or Chat green about `#1EA362`) on the word that matters: "**AI** Search", "**presentation**", "**spreadsheet**" |
| Kinetic type (Search only) | The same family pushed to bold or black, very large (30 to 40% of frame height), tilted, stretched in width, extruded in 3D, or with one letter replaced by an object |
| Prompt text | The UI's own body sans, regular, dark gray, at real UI size but scaled up by the camera so it reads |

### 3c. Product UI

- **The real product, simplified.** Real screens with the irrelevant content replaced by **skeleton bars**: rounded gray pills (about `#E3E7EC`) and gray circles where avatars would be. Only the thing being demonstrated is legible.
- **Floating cards.** Every UI surface sits on a white card with a large radius (about 24 px at 1080p), a very soft wide shadow and, often, a thin light border. Cards hang in space at a slight 3D tilt rather than filling the frame.
- **Shallow depth of field.** Whatever is behind or beside the hero card is blurred (4 to 10 px). Focus pulls between elements stand in for cuts.
- **The AI glow.** When the AI acts, the card's edge lights up with a soft, blurred multi-colour halo (blue → red → yellow → green), strongest on one side and fading round the corner, about 30 to 60 px of glow. It sweeps or breathes, then settles to a faint rim. It is the film's signature: it marks "the AI did this".
- **Loading shimmer.** While the answer "thinks", skeleton lines fill with a moving blue gradient shimmer, then resolve line by line into real text.
- **The prompt bar.** A long pill input: pale blue fill (about `#E8F0FE`) with a separate round "+" button on the left and a round send button on the right (Workspace), or white with the AI glow on its edge (Search).
- **The cursor.** An oversized pointer (hand or arrow, white with a heavy black outline), about 5 to 8% of frame height. It appears only to press something, then leaves.

### 3d. Colour

- The base is almost colourless: white or light gray, near-black type, gray skeletons.
- Colour arrives only as **meaning**: the accent on a keyword, the brand's four-colour cycle on the caret, the AI glow, the confetti, the logo.
- The four brand colours (blue, red, yellow, green) cycle in a fixed order whenever something "comes alive": the caret pulse, the letters of "ask", the confetti ribbons, the glow edge.

## 4. Motion language

Everything moves like Material motion: a quick start and a long, soft deceleration, almost never an overshoot. It feels expensive because nothing bounces and nothing stops dead. Blur is the main transition device: things blur in, blur out and pass through focus.

Moves marked **W** come from the Workspace film, **S** from the Search film.

| Move | What happens | Duration |
|---|---|---|
| **Blur-in word reveal** (W, S) | Each word fades in from about 12 px of blur, rising slightly, in the accent colour, then darkens to near-black once the next word lands. The camera starts very close (about 2 to 2.5×) on the first words and **tracks right along the line as it writes**, then pulls back to show the settled line at normal size | 0.4 to 0.5 s per word, 0.08 to 0.12 s stagger; pull-back 0.8 s |
| **Blur-out exit** (W, S) | The headline loses opacity and gains blur together while the next element is already arriving | 0.4 s, overlapping the next entrance by 0.2 to 0.3 s |
| **Card tilt-in** (W, S) | A UI card rises from below the frame tilted back in 3D (rotateX about 30 to 40°), compressed in perspective, and swings flat as it settles. Content builds on it as it lands | 0.8 to 1.0 s |
| **Card tilt-away** (W, S) | The card swings back, recedes and blurs as the next headline sharpens in its place | 0.6 s |
| **Typing with camera follow** (W, S) | Text types at about 15 to 20 characters a second. The camera is zoomed in on the prompt bar and pans with the caret, so the typing always sits near frame centre, then zooms out when the prompt is complete | to the length of the prompt |
| **Keyword swap** (W) | The key noun is typed, deleted and retyped in the accent colour: "spreadsheet" → "document" → "presentation", then the sentence continues | about 0.6 s per swap |
| **Press** (W, S) | The pointer arrives, the send button squashes to about 92%, deepens in colour and glows, then springs back as the pointer leaves | 0.25 s press, 0.3 s release |
| **Streaming answer** (W, S) | The response card's text resolves line by line from the shimmer, top to bottom, with each line fading in from a slight blur | 0.15 to 0.25 s per line |
| **Glow sweep** (W, S) | The AI glow travels round the card edge, peaks, and settles to a faint rim | 0.8 to 1.2 s |
| **Match-morph** (W, S) | One object becomes the next: the i's dot drops and inflates into a chat bubble whose dot becomes an eye, then a smile (W); a caret swells into a glowing yellow pill (S); a send-arrow button scales up to fill the frame (S); a chat card flattens into a perspective plane and drops into a calendar grid (W) | 0.6 to 1.0 s |
| **Floating icon field** (W) | App icons on soft white circles drift in from heavy blur at different depths and sizes, like bokeh coming into focus | 1.0 to 1.5 s |
| **3D card fan** (W) | A stack of result cards fans out in 3D, flips, and resolves into the finished document | 1.0 to 1.5 s |
| **Caret colour pulse** (S) | The caret blinks, then flashes through blue, red, yellow and green with a growing glow, swelling into a rounded pill before shrinking back into a caret that types the first line | about 0.3 s per colour, 2 to 3 s total |
| **Kinetic slam** (S) | A huge word enters tilted 15 to 25°, oversized and motion-blurred, and snaps straight; the next word arrives at a different angle | 0.3 to 0.4 s per word |
| **Word extrude** (S) | "Visualize it": a UI slider is dragged and the word extrudes into chunky 3D letters that twist as the handle moves, then a UI card swings in over it | 2 s |
| **Letter becomes object** (S) | "Look": the O becomes a lens ring that focuses; "for you": the letters of "you" fall and stack vertically into a shopping-cart icon | 0.5 to 1 s |
| **Width stretch** (S) | Letters of "search" grow wider one by one until the word runs off frame; "understand" arrives on black with each letter at a different width and colour, then settles to even type | 0.5 to 1 s |
| **Photo flash under type** (S) | "do anything" holds still in white while full-bleed lifestyle photos cut behind it every 3 to 7 frames (0.1 to 0.25 s), about 12 photos in 2.5 s | 2.5 s |
| **Price/number roll** (S) | A price strikes through and the new figure rolls in digit by digit | 0.5 s |
| **Confetti ribbons** (W) | Curling paper ribbons and flecks in the four brand colours burst outward from the result card and fall | 1.5 s |
| **Logo resolve** (S) | The last word ("ask") types, its letters cycle through the brand colours, and it resolves into the logo mark, which holds | 1 s, then hold |

**House curve:** Material's emphasized curve, `cubic-bezier(0.2, 0, 0, 1)`, for almost everything; emphasized-decelerate `cubic-bezier(0.05, 0.7, 0.1, 1)` for entrances and emphasized-accelerate `cubic-bezier(0.3, 0, 0.8, 0.15)` for exits. In GSAP, register them with `CustomEase` (`expo.out` is a close stand-in). Springs only on presses. No `back` or `elastic` eases anywhere else.

## 5. Sound

- Both films are **music only**, with no voiceover. The Workspace film uses a light, bright electronic bed; the Search film uses an upbeat, recognisable pop cover whose lyric loosely matches the message ("I just can't get enough").
- Headline cards and presses land on the beat. The photo montage cuts on sixteenth notes.
- If the pipeline needs a voice, keep it sparse: one short sentence per headline card, never narrating the UI. Captions are unnecessary because the type already carries the script.

## 6. How to build it in HyperFrames

| Need | Approach |
|---|---|
| One continuous camera | Lay the scenes out on one large `#world` canvas inside a `perspective: 1600px` stage, and move the camera by tweening `#world`'s `x`, `y` and `scale`. Where scenes must be separate sub-compositions, overlap them by 0.3 to 0.5 s so the outgoing blur-out and incoming tilt-in share frames. No hard cuts except world changes |
| Canvas blobs | Three large radial gradients with `filter: blur(80px)` at 10 to 15% opacity, drifted slowly by the timeline |
| Blur-in word reveal | Split the line into word spans; `from({opacity: 0, filter: "blur(12px)", y: 10, color: accent})` then `to({color: "#1F1F1F"})` on each, `stagger: 0.1`. Tween the line wrapper from `scale: 2.4` with `transformOrigin` at the first word, panning `x` with the last revealed word, then to `scale: 1` |
| Floating cards | `border-radius: 24px`, a two-layer shadow (`0 2px 6px rgb(0 0 0 / .06), 0 24px 60px rgb(0 0 0 / .08)`), and `transformPerspective: 1400` |
| Card tilt-in / tilt-away | `from({rotateX: 36, y: 140, opacity: 0, filter: "blur(6px)"})` with the emphasized-decelerate ease over 0.9 s; exit `to({rotateX: -18, y: -80, opacity: 0, filter: "blur(8px)"})` over 0.6 s |
| AI glow edge | A sibling element behind the card, slightly larger, filled with a `conic-gradient` of the four accent colours, `filter: blur(28px)`. Sweep it by tweening a registered `@property --angle` (or rotating an oversized gradient inside a mask), and tween its opacity 0 → 0.9 → 0.3 |
| Skeleton shimmer | Rounded gray bars whose `background-position` on a blue linear gradient is tweened by the timeline. Never a CSS `infinite` animation: it must be seek-safe |
| Typing and caret | A timeline-driven `textContent` slice per frame; the caret's blink is a stepped opacity tween on the timeline, never `setInterval` or CSS `animation` |
| Camera follow on typing | Each frame, set the camera's `x` from the caret's measured offset. Measure offsets once at build time so it stays deterministic |
| Press | Pointer slides in on the emphasized curve; button `scale: 0.92` and a darker fill for 0.25 s, then back with `back.out(2)`, the only overshoot in the film |
| Kinetic slam | `from({rotate: -20, scale: 1.6, x: -240, filter: "blur(10px)"})`, 0.35 s, `expo.out` |
| Width stretch | Per-letter spans with `scaleX` (and `font-variation-settings` for weight); set `transformOrigin: left` so the word grows to the right |
| Word extrude | Stack 12 to 20 offset copies of the word (or a layered `text-shadow`) darkening with depth, and drive per-letter `rotateY` and depth from the slider handle's `x`. For real 3D, the Three.js adapter in `hyperframes-animation` |
| Dot sphere and tunnel | Three.js points or a canvas dot grid. Search `hyperframes-registry` first |
| Photo flash under type | Each photo is a clip 3 to 7 frames long on a lower track; the type is one clip on a track above, with a soft `text-shadow` for legibility |
| Confetti ribbons | Search `hyperframes-registry` for a confetti block first; otherwise SVG paths with `stroke-dasharray` reveals and a gravity tween |
| Beat grid | `hyperframes beats` on the music, then place each headline card and press on a beat |

**In Remotion:** `interpolate` with `Easing.bezier(0.2, 0, 0, 1)` for the house curve, `spring({damping: 200})` (no overshoot) for settles, and a single `<AbsoluteFill>` camera wrapper whose transform is interpolated across the whole film.

## 7. What not to copy

This spec captures a motion grammar, not Google's assets. Don't use Google Sans, the Google or Gemini logos and icons, Google's four-colour blue/red/yellow/green as a set, Material icons as a stand-in for our product, the Gemini sparkle, the "Ask Google" wording, their music or their copy. Use a generic hand or arrow pointer, not a branded cursor. Don't make anything that could be mistaken for a Google product film.
