# Grace Leung (sketchbook tool tutorial) style: a build specification

## Sources and confidence

Built from four videos on Grace Leung's YouTube channel (AI tool tutorials for marketers):

| Video | Published | Length | What it shows |
|---|---|---|---|
| Claude Code: Build Your First AI Agent in 20 Minutes (100% No Coding) | 30 Oct 2026 | 20:01 | The full current kit. Studied in most detail |
| ChatGPT Work: 10 AI Agents to Automate Your Work Right Now | 16 Oct 2026 | 23:30 | Same kit: agenda grid of numbered tiles, "01" section tiles, hand-drawn circle annotations |
| Master Claude Design in 17 Minutes for Marketing | 31 Jul 2026 | 16:42 | Earlier variant: serif headings on grained paper, numbered serif chips |
| Codex, Claude Code: Build Your AI Marketing System that Works on Any AI | 17 Jul 2026 | 16:53 | Earlier variant: serif headings, paper textures, app icons flanking the presenter |

For each video I studied a frame every 5 s (contact sheets), a scene-cut count and a local transcript (YouTube's auto-subs were rate-limited, so I transcribed with Whisper: the whole of the main video, the first 4 minutes of the others). For the main video I also studied full-resolution detail frames and 12 to 24 fps sequences of the opening, five register changes, a headline build, a card build, a label entrance and a screen-recording zoom.

**Main finding:** the channel has a stable core in all four videos: presenter to camera, long zoomed screen recordings with a rim-framed webcam card, magenta outline boxes and periwinkle serif labels, and explainer graphics drawn as outlined doodles on light paper, built piece by piece to the voice. In October the graphics moved to a hand-lettered marker font with a yellow highlighter swipe on the key words, a coloured staircase as the chapter device and a small pixel mascot. The July videos used a serif for headings and grained paper backgrounds instead. This spec describes the October system and notes the July variant where it differs.

Colours were sampled from compressed 1080p frames and are approximate. Timings come from frame sequences and are accurate to about one frame at the sample rate (±0.08 s at 12 fps, ±0.04 s at 24 fps). Register shares and type sizes are estimates from the frames.

## 1. The one idea

**A friendly teacher sketching the idea on a notepad, then showing you exactly where to click.** Every concept is drawn first as a simple doodle (a folder, a new teammate, a to-do list, a staircase of levels), and the real tool follows as proof. The graphics feel hand-made and calm: thick ink outlines, flat fills, a yellow highlighter on the word that matters, things drawing themselves on as she says them. The screen recordings feel guided: the UI is zoomed big, the active part is boxed in magenta and named with a short label.

The film moves between four registers:

1. **Presenter full frame.** Medium shot at a desk with a large studio mic, a warm lamp, a flower painting and a window behind. Two framings (wide and tighter), swapped on jump cuts. A white sans caption sums up the line at the bottom.
2. **Sketchbook graphic.** A full-frame light canvas (white with a dot grid, warm cream with a dot grid, or ivory with faint doodle marks) holding one headline and a few outlined objects. Sometimes the presenter sits in a large rounded card on the right.
3. **Screen recording.** The real app full frame, scaled up, with the webcam in a small rim-framed card at the lower right. This is most of the running time.
4. **Half-and-half split.** For phone demos and the cold open: a phone or social-post mock-up on a white left half, the presenter in the right half.

## 2. Pace and structure

| Measure | Value |
|---|---|
| Cuts (scene detection, threshold 0.3) | 79 to 119 per video, one every 10 to 15 s on average. The detector also counts graphic-to-graphic background changes, so true camera and register cuts are a little fewer |
| Graphic beats | Inside a graphic, a new element arrives every 1.5 to 3 s, on the word that names it. A graphic holds for 5 to 20 s |
| Screen-recording holds | Long: 20 s to more than 2 minutes, kept alive by zoom moves, boxes and labels rather than cuts |
| Share of running time (main video, approximate) | Screen recording 55%, sketchbook graphics 25%, presenter full frame 15%, half split 5% |
| Speech | About 200 words a minute over the whole main video (165 to 195 in the first 4 minutes of the others). Pauses are cut tight: the audio almost never drops below -40 dB for longer than 0.3 s |

**Beat sheet (the same shape in all four videos):**

1. **Cold open, 0 to about 15 s.** A contrarian or result-first line ("Most people think Claude Code is just for developers. It's not.", "Here's what nobody tells you about…"), over the half split with her own finished work scrolling on the left, or over presenter full frame.
2. **Promise, ending on "Let's go".** "So in this video I will show you…", with an agenda graphic: the presenter in a large card on the right, an "In this video" eyebrow, a headline with a highlighted phrase ("Build your own **AI agent**") and the roadmap object (a five-step staircase, or a grid of ten numbered icon tiles). The hook ends with "Let's go" at 17 to 46 s.
3. **The concept.** One definition, built as a diagram over 30 to 60 s: a mascot or icon in the middle, then parts joining it one by one on dotted connectors ("Every agent needs **five parts**": brain, context, job, rules, tools). Comparisons are two labelled columns ("Chatbot" / "Agent", "Prompt vs. Agent").
4. **Numbered sections.** Each opens on a chapter card (a coloured number tile, a small "Level" eyebrow, a title with a highlighted word, and the staircase with the current step filled in) or a "01" tile plus the section title. Then a short doodle for the why, then the screen recording for the how.
5. **Bonus or catch.** An outlined pill ("Bonus Tip") or a caption ("Bonus: make sure it runs on the cloud") for an extra step.
6. **Recap.** The roadmap object again, with every step filled in, while she lists the levels.
7. **Outro.** Presenter full frame with "Link In Description" and "Let Me Know In The Comments" caption pills, then screen captures of her course pages with the webcam card, and an end-screen pointer to the next video.

## 3. Layout and frame

| Element | Spec (1920×1080) |
|---|---|
| Sketchbook headline | Centred at the top, baseline about 100 to 130 px from the top edge. One line |
| Agenda layout | Headline block top-left at about x 110, y 45 to 280. Presenter card on the right: about 660×860 px at x 1187, y 108, radius about 40 px, soft shadow, no border |
| Chapter card | A number tile (about 160 px square) at the top-left, about 100 px in, with a small "Level" eyebrow and the title to its right. The staircase fills the lower right and runs off the right and bottom edges |
| Diagram space | Objects sit in the middle 70% of the frame with lots of air. Labels go under objects, never inside them |
| Webcam card (screen recordings) | About 335×410 px, bottom-right at about x 1535, y 628 (about 50 px from the right edge, 40 px from the bottom). Radius about 32 px, a 10 px warm blush rim, soft shadow. It moves up the right edge when the UI needs the corner |
| Screen scale | The app is shown at 1.3 to 2 times its native size, so UI text reads at 28 to 40 px. The canvas edge is never visible |
| Half split | Two 960 px halves: white left half with a phone or post mock-up, presenter in the right half |
| Presenter caption | Bottom area, centred or right-aligned, about 60 to 80 px above the bottom edge |

## 4. Colour

| Role | Sampled colour |
|---|---|
| Canvas: white | `#FFFFFF`, with a dot grid of about 4 px dots in `#DEDEDE` on a 37 px pitch |
| Canvas: warm cream | `#F6F0E4`, dots `#E3DED4` to `#E9E3D7`. Used for chapter cards and comparisons |
| Canvas: ivory | `#FEFEF6`, with faint scattered doodle outlines (stars, circles, triangles) in light grey. Used for concept diagrams |
| Ink | Near-black navy `#09101B` to `#141B26`, for headlines, outlines and labels |
| Secondary text | Slate grey `#5B6067` for eyebrows and sub-labels ("the AI model", "your brand") |
| Pending word | Mid grey `#70767B`: a word that hasn't been spoken yet, or a soft trailing word ("Every agent **needs**", "The workspace is just a **folder**") |
| Highlighter | Warm yellow `#FED045` behind the key words |
| Object fills (the staircase set) | Yellow `#FCD147`, orange `#E6752B`, green `#A4CE82`, sky blue `#7EB7F5`, periwinkle `#7A81FE` |
| Pending fills | Pale tints of the same set for steps not reached yet: `#DAEDFE`, `#E3E8FE` and similar, with dotted outlines |
| Folder | Orange tab `#E6742B`, peach body `#F2B38A` |
| Mascot | Coral `#E07757` with black eyes |
| Label chip | Periwinkle `#7A79F9` with white text |
| Screen box | Magenta `#D500F9`; its pointer triangle is a deeper violet, about `#A000F7` |
| Prompt highlight (in the UI) | Saturated yellow `#E9C600` behind typed prompt text |
| Webcam rim | Warm blush `#FCEFE7` |
| Dark stage | `#1A1E21` to `#252A2E`, only behind a carousel or slide preview inside the app |

- **Flat colour only.** No gradients, glows or grain on the October canvases. The July canvases add a fine paper grain, in light grey (about `#F4F4F4`) or warm peach (about `#FAE8E0`).
- **Colour is per object, not per meaning,** except the staircase: each level keeps its colour wherever it appears (the level tile, the bar, the recap).

## 5. Type

| Role | Spec |
|---|---|
| Sketchbook headline | A heavy marker-handwriting face with a slight slant and round terminals (Caveat Brush or Kalam Bold are close free matches), ink, sentence case, about 90 to 110 px. One to three words get the yellow highlighter |
| Eyebrow | The same face at about 44 px in slate grey, above the headline ("In this video", "Level") |
| Object label | The same face, 44 to 56 px, ink, under the object ("Brain", "Context", "new teammate") |
| Sub-label | The same face, about 40 px, slate grey, under the label ("the AI model", "your brand") |
| Number tile and staircase digits | A rounded bold sans, ink, 48 to 90 px |
| Label chip (screen recordings) | A bold high-contrast serif (Lora Bold or Merriweather Bold are close), white on periwinkle, 60 to 80 px, title case, with a white line icon after the text ("Local Mode" with a laptop, "Without Context Setup" with a document) |
| Presenter caption | A heavy grotesk with tight tracking (Inter Display Bold-like), white with a soft dark shadow, title case, about 60 to 70 px ("What Actually Makes An Agent An Agent?", "Content Creator Agent") |
| Caption pill | Small outlined white pill with a down arrow and the same handwriting face ("↓ Link In Description ↓") |
| July variant | Headings in a bookish serif (Lora-like), ink, sentence or title case, 80 to 100 px, no highlighter. Section cards are serif on a full periwinkle bar ("What is an AI Agent?") or on a green highlight ("Step Number 1"). Numbered chips are a small number box over a serif label, in red, green or periwinkle ("1 Brand Logo", "2 Brand Kit", "3 Marketing Asset") |

## 6. The doodle kit

Everything is drawn as if with a thick felt pen: a 5 to 6 px ink outline with slightly wobbly corners, a flat fill, and a hatched shadow (short diagonal ink strokes along the bottom and one side) instead of a soft shadow.

| Component | What it looks like |
|---|---|
| Icon tile | A rounded square (about 130 px, radius about 30 px) in a fill colour, thick ink outline, a white line icon with an ink outline inside, two short white "shine" strokes in opposite corners, a hard offset shadow |
| Crossed tile | An icon tile with a red hand-drawn X over it ("no coding", "no terminal") |
| Card | A white rounded rectangle with a thin (about 3 px) ink outline and a hatched shadow. Holds a list, a mock window or a set of slots |
| Mock window | A card with three small dots top-left and a title ("Claude", "Connectors"), holding chat bubbles, a search box or a grid of icon tiles |
| Slot set | Dashed-outline empty boxes that fill one by one ("Day 1 for the new teammate": a desk, the right files, then a tick) |
| To-do list | A card titled "My to-do list" with green ticked checkboxes; items get crossed out, and the title swaps to "All done" |
| Staircase | Five bars of rising height on an ink baseline, numbered 0 to 4, each with an icon and a label. Reached steps are full colour with an ink outline; steps ahead are pale with dotted outlines. The mascot stands on the current step |
| Number tile | A rounded square in the level's colour with a bold ink numeral and an ink outline ("0", "1", "2"; "01" to "10" in agenda grids) |
| Mascot | A small pixel-art creature that stands for "the agent". It blinks, changes expression, carries things, sits at a desk typing. See section 11 |
| Character | A plain person icon in an icon tile ("new teammate") |
| Dotted connector | A curving dotted line (about 4 px dots) from one object to another, ending at a label card |
| Plain arrow | A thin ink arrow between two objects ("Prompt → Agent") |
| Column split | A dashed vertical rule between two labelled columns ("Cloud Agents" / "Local Agents") |
| Hand-drawn circle | A loose blue or ink ellipse that overshoots its start, drawn around the thing being named |
| Props | Folder, laptop, cloud, books on a shelf, calendar days with clocks, a bar chart, a phone. All in the same outline-and-fill treatment |
| Pill tag | An outlined rounded pill with an icon and a label ("Content Creator", "Researcher"), or a filled orange tag ("Business OS") |
| Social post mock-up | An Instagram-style frame with her own carousel slide inside, for the cold open and results |

## 7. Screen-recording kit

| Element | Spec |
|---|---|
| Zoom | The recording is always scaled up. A move to a new region is a smooth push or pull with motion blur, about 0.6 to 0.7 s on a slow-in, slow-out curve. Between steps she also hard-cuts to a new framing |
| Magenta box | A rounded rectangle outline (4 to 6 px, radius about 12 px) in `#D500F9` around the active panel, menu item, prompt or file. No fill. It appears and disappears with a fast fade (about 2 frames) and can resize as the focus moves down a menu |
| Pointer | A solid violet triangle (about 40 px) pointing at the box from outside, or a small violet triangle under a toolbar button |
| Label chip | The periwinkle serif chip (section 5) near the box, naming what it is ("Website", "Local Mode", "Cloud") or the step's point ("Without Context Setup", "Update Your Agent") |
| Prompt highlight | The phrase that matters inside a long typed prompt gets a yellow fill, as if marked with a highlighter |
| Webcam card | Always on, bottom-right (section 3), cut from the same take as the voice |
| Mascot sprite | A tiny version of the mascot perched at the lower-left corner of the webcam card in the main video |
| Cursor | The real cursor at real speed. Selections and menus are real |
| Speed-ups | Waits (the agent thinking) are cut out or sped through; status text like "3m 7s · 7.6k tokens" is left visible as proof |

## 8. Motion language

Calm and quick. Things draw themselves on or fade up, close to the word that names them. Cuts between registers are hard. Nothing bounces hard, spins or flies across the frame.

| Move | What happens | Duration |
|---|---|---|
| Register change | Hard cut between presenter, graphic, recording and split. No pushes or wipes | 0 frames |
| Headline build | Each word fades in grey, then darkens to ink, one after another on the voice. The highlighter swipes in behind the key words left to right after they land | About 0.17 s per word; swipe 0.2 s |
| Object pop | An icon tile or mascot scales up from about 40% to full. No visible overshoot at 12 fps | About 0.15 s, ease-out |
| Draw-on | Card outlines, the staircase baseline and dotted connectors draw themselves on, start to end | Connector 0.25 s; baseline 0.15 s; card outline 0.3 to 0.5 s |
| Card contents | After the outline draws, the icon pops, then the label fades in grey and darkens, then small details (dots, chips) appear one at a time | About 0.1 s apart |
| Slide-in | A small card slides along a short diagonal to the object it belongs to (the "Your goal" card onto the mascot) | About 0.4 s, ease-out |
| Re-layout | When a new object joins, the existing group slides to make room (the teammate icon moves left as the card draws on its right) | About 0.4 s, ease-in-out |
| Staircase deal | Bars rise from the baseline one after another, left to right; reached steps then fill with colour as she names them | About 0.08 s apart |
| State change | A tick appears, a list item gets struck through, a title swaps ("My to-do list" becomes "All done"), a pale step fills with colour | 2 to 3 frames |
| Mascot life | The mascot blinks, swaps to a happy ^ ^ face, or types at a desk while a graphic holds | Continuous |
| Label chip in | Fades up with a 3 px drop and a scale from about 95% | About 0.2 s, ease-out |
| Label chip out | Fades out | About 0.15 s |
| Screen zoom | Push or pull to the next region with motion blur on the recording only (the chip and webcam card stay sharp) | 0.6 to 0.7 s, slow-in slow-out |
| Presenter caption | Appears with a fast fade at the start of the phrase and cuts away with the shot | About 0.1 s in |
| Carousel scroll (cold open) | Slides in the post mock-up swipe sideways, then the feed scrolls to the next post | About 0.17 s per swipe |

House easing: `power2.out` for pops, fades and slide-ins, `none` or `power1.inOut` for draw-ons, `power2.inOut` for re-layouts and screen zooms.

## 9. Sound

- The voice is close, warm and dry, recorded on a studio mic, with every breath and pause cut out.
- The audio floor stays above about -40 dB between phrases, which suggests a quiet bed under the voice. I didn't isolate it, so treat a soft music bed as likely, not confirmed.
- No sound effects were noticeable in the frames studied. If you add them, keep them to soft pen and pop sounds on draw-ons.

## 10. How to build it in HyperFrames

| Need | Approach |
|---|---|
| Dot-grid canvas | `background: radial-gradient(circle, #DEDEDE 2px, transparent 2.5px) 0 0 / 37px 37px, #FFFFFF` (swap the base and dot colours for cream) |
| Ivory doodle canvas | A tiled SVG of faint outlined stars, circles and triangles at low opacity over the ivory base |
| Handwritten headline | Split into word spans. For each word, `fromTo` `{opacity: 0, color: <pending grey>}` to `{opacity: 1}` at `W("word")`, then tween `color` to ink 0.15 s later |
| Highlighter | A span behind the key words with the yellow as a `linear-gradient` background; tween `background-size` from `0% 100%` to `100% 100%` over 0.2 s on `power2.out`. Give it a slight skew of the box, not of the text, and rounded ends |
| Doodle outline and hatched shadow | Inline SVG: a rounded `rect` or `path` with a 5 to 6 px ink stroke, and a second path of short diagonal strokes offset down-right for the shadow. A small `feTurbulence` plus `feDisplacementMap` (scale 1 to 2) gives the wobble; keep the seed fixed so renders are deterministic |
| Draw-on | `stroke-dasharray` and `stroke-dashoffset` from path length to 0, `ease: "none"`, 0.25 to 0.5 s |
| Dotted connector | An SVG path with `stroke-dasharray: 0 10` and round caps for dots; reveal with a mask path that draws on |
| Icon tile pop | `from` `{scale: 0.4, opacity: 0}`, 0.15 s, `power2.out`, at the word |
| Staircase | Flex row of bars with set heights; `from` `{scaleY: 0, transformOrigin: "bottom"}` with `stagger: 0.08`. Reached steps tween `background-color` from the pale tint to the full colour when named |
| Re-layout | GSAP Flip: record, add the new object, `Flip.from` 0.4 s `power2.inOut` |
| Mascot | A small grid of `div` pixels or an inline SVG; swap eye sprites for the blink and happy face on the timeline |
| Screen recording | The `<video>` in an `overflow: hidden` frame. Zoom by tweening `scale` and `x`/`y` of the video over 0.65 s `power2.inOut`, with a CSS `filter: blur()` that peaks at about 4 px mid-move and returns to 0 |
| Magenta box and pointer | Absolutely positioned rounded `div` with a magenta border, faded in over 2 frames; a CSS triangle for the pointer. Tween `width`, `height`, `x`, `y` to follow the focus |
| Label chip | A periwinkle `div` with serif text and an inline SVG icon; `from` `{opacity: 0, y: -3, scale: 0.95}`, 0.2 s `power2.out` |
| Webcam card | The talking-head `<video>` in a rounded container with a 10 px blush border and a soft `box-shadow`, bottom-right |
| Presenter caption | White heavy sans with `text-shadow: 0 2px 12px rgba(0,0,0,.45)`, faded in over 0.1 s at the phrase |
| Half split | Two 960 px columns: a mock-up on white on the left, the presenter `<video>` cropped to the right half |

## 11. What not to copy

This spec captures a visual grammar, not her assets. Don't reuse her footage, set, carousel designs, course pages, captions or music, and don't use her name or likeness to promote anything. The pixel creature in her October videos is the product's own mascot (the Claude Code crab) and belongs to its owner, as do the app icons and logos in her recordings (Claude, ChatGPT, Codex, Notion, GitHub). Use a mascot of your own, or none, and show a product's mark only when the piece is about that product.

## 12. Do and don't

**Do**
- Draw the idea before you show the tool: one doodle diagram, then the real screen.
- Build each graphic piece by piece on the words that name the pieces.
- Highlight one to three words per headline, and leave the rest in plain ink.
- Keep the screen recording big and guided: zoom in, box the active part, name it with a short label.
- Keep the webcam card on screen through recordings, so the presenter never disappears.
- Reuse one roadmap object (the staircase, a tile grid) for the agenda, every chapter card and the recap.

**Don't**
- Don't use pushes, wipes, whips or 3D moves between registers. Cut.
- Don't add gradients, glows, grain or soft drop shadows to the October canvases; the shadow is hatched ink.
- Don't fill a graphic: three to six objects with lots of air.
- Don't stack more than one magenta box and one label chip on a recording at a time.
- Don't animate with bounce or spring overshoot; it's quick and gentle, not springy.
