# Jesús Ramirez (Photoshop Training Channel) style: a build specification

## Sources and confidence

Built from five Photoshop Training Channel videos:

| Video | Published | What it shows |
|---|---|---|
| Why Your AI Images Look Generic (And How Pros Fix It) | 15 Oct 2026 | The **mock-UI explainer mode** (sections 4 to 6). Studied in full |
| Remove ANYTHING from a Photo in Photoshop | recent | Channel core |
| The Unreal New Tech That Relights Photos in Photoshop | recent | Channel core, white annotation panel |
| Learn 90% of Photoshop's Blend If in Under 10 Minutes | older | Channel core, chapter cards, simple diagrams |
| The Vectorscope Trick for PERFECT Skin Tones | older | Channel core, split screen |

For the AI video I studied a frame every 3 s, full-resolution detail frames, 6 to 15 fps samples of every graphic build, 30 fps samples of two transitions, a transcript and a cut count. For the other four I studied the first 8 minutes at a frame every 4 to 8 s, plus detail frames and cut counts.

**Main finding:** the channel has a stable core (section 2) that appears in every video. The mock-UI explainer graphics appear only in the newest video, on an AI topic with no Photoshop screen to record. Treat the mock-UI mode as a newer addition he uses when the subject is conceptual, not as his default. The core style suits any software or process walkthrough; the mock-UI mode suits concept explainers about tools, forms and settings.

Colours were sampled from compressed frames and are approximate. Timings come from frame sequences and are accurate to about one frame at the sample rate (±0.07 s at 15 fps, ±0.03 s at 30 fps).

## 1. The one idea

**Show the exact control, then show what it does.** Every graphic exists to point at a real control or to explain one. The viewer should always know which button, slider or setting is being talked about and why. Polish comes from clarity and restraint, not from effects.

The film alternates three registers:

1. **Presenter at the desk.** Full-frame medium shot: boom mic, slatted dark wall with a cool blue LED strip, blue PTC pillow on the left, gold YouTube play button on the right. Direct to camera, warm and energetic.
2. **Screen recording.** The real app (Photoshop, Camera Raw, Firefly), full frame, with zooms and annotations. This is most of the running time in a normal video.
3. **Explainer graphics.** Short full-frame graphics that teach a concept before or between recordings: chapter cards and simple diagrams in the core style, or the dark mock-UI canvas in the newer mode.

## 2. Channel core (seen in all five videos)

### 2a. Pace and structure

| Video | Cuts in the sample | Average shot |
|---|---|---|
| Remove tool | 41 in 8 min | 11.7 s |
| Relight | 39 in 8 min | 12.3 s |
| Vectorscope | 17 in 5:24 | 19 s |
| AI images (mock UI) | 22 in 6:28 | 17 s |
| Blend If | 14 in 8 min | 34 s |

- Slow cutting by YouTube standards. The movement comes from zooms, the cursor and builds inside shots.
- **Cold open:** a few seconds of the result or the problem (often with a big arrow pointing at it), then the presenter with his name card within the first 10 s.
- **Rhythm per step:** presenter explains the step, the recording shows it, the presenter comes back to react or give the "why". Check-ins happen every 30 to 90 s.

### 2b. Name card

- A white rectangle with small rounded corners, dark navy bold caps ("JESÚS RAMIREZ"), with a light-blue handle line ("@JRfromPTC") below it. Sits lower centre, over the chest.
- **Entrance (measured at 15 fps):** the white bar rises from below the frame edge with heavy vertical motion blur and settles in about 0.25 s on a strong ease-out. The handle fades in about 0.5 s later.
- **Exit:** the whole frame dims through dark in about 0.2 s straight into the next shot. The card doesn't animate out on its own.

### 2c. Screen-recording kit

| Element | Spec |
|---|---|
| Punch-in zoom | Hard punch or a quick push into the active panel so UI text reads at 2 to 4 times its size. Zoomed shots often hold the panel huge with the image cropped beside it |
| Highlight box | A rounded rectangle outline in amber, about `#F5A623`, 3 to 4 px, drawn around the control being used (a toolbar, a dropdown, a slider). No fill. It appears with a fast fade |
| Arrow | A big flat yellow arrow, about `#F7C325`, with a thick shaft and a solid head, pointing at the detail in a cold open or a before-and-after |
| Keyboard overlay | A dark navy pill near the bottom centre showing both platforms: Windows logo, "Alt \| Option", Apple logo. Fades in on the keystroke and holds while the key is pressed |
| Tooltip label | A small dark rounded label with white text placed on a diagram point ("Skin", "Yellow") |
| Cursor | The real cursor at real speed. It is never replaced with a graphic |

### 2d. Explainer graphics in the core style

- **Chapter cards:** bold caps in a heavy sans, with the key word in amber `#F5B321` and the rest in white ("CURRENT LAYER SLIDERS DEMO"), with a soft outer glow. Centred on a dark rounded panel. They fade in and out over about 0.3 s.
- **Concept cards:** bold white caps title at the top ("RGB COLOR MODE") on the same dark dot-grid canvas the mock-UI mode uses (section 4a), then a simple diagram below: RGB overlapping circles, three channel bars labelled 0 and 255, or one huge number ("255") on white.
- **White annotation panel:** a real UI panel cut out and placed on pure white, with blue bold labels and gray one-line descriptions on the left ("Left/Right: Moves the light sideways") connected to the matching control by thin gray elbow leader lines with a dot at the end. Labels appear one at a time on the word.
- **Split screen:** the presenter cropped to the left half (or less), with the zoomed UI (a vectorscope, a panel) filling the right side. Used when he needs to talk through a detail live.

## 3. Motion language (core)

- **Directional push with motion blur.** The signature transition between registers. The incoming shot slides in from one edge and pushes the old one out, with heavy directional motion blur. Measured at 30 fps it takes 6 to 7 frames (0.2 to 0.23 s) to settle, on a strong ease-out with a tiny drift at the end. The direction varies: horizontal from presenter to recording, vertical for a URL card dropping in.
- **Hard cuts** everywhere else.
- **Fades** only for overlays: highlight boxes, keyboard pills, chapter cards and labels, 0.2 to 0.3 s.
- Nothing bounces or overshoots. There is no 3D and no camera shake.

## 4. Mock-UI explainer mode (newest video only)

### 4a. The idea and the canvas

Concepts are explained with mock interface cards that look like a calm, idealised version of the app being taught. The viewer learns the idea in the same visual language they'll meet in the real tool, and the real screen recording follows, so the mock-up works as a preview and the recording as proof.

| Element | Spec |
|---|---|
| Background | Near-black charcoal `#1D1D1D` with a regular dot grid: 1 to 2 px dots in `#4E4E4E` on about a 16 px pitch at 1080p. Flat, no gradient, no vignette, no grain |
| Cards | `#252525` fill, 12 to 16 px radius, no border, a very soft dark drop shadow, about 24 px padding |
| Input fields | A shade darker, about `#1A1A1A`, 8 px radius |
| Layout | Cards float freely with a lot of empty space. One centred heading sits above them when the beat needs a title |
| Presenter card | His footage cropped into a rounded rectangle (about 16 px radius) filling the right third with about a 28 px margin. The mock UI takes the left two thirds |

### 4b. Type

| Role | Spec |
|---|---|
| Section headings | Bold humanist sans (Source Sans 3 or Adobe Clean-like), white `#F1F1F1`, about 56 to 64 px, sentence case, centred at the top: "Two parts matter most", "Prompt formula", "Name it, and the model knows it", "Same prompt. Different models." |
| Subheading | A short gray line under the heading that arrives a beat later ("Ten controls. Use what the image needs.") |
| Card titles | Same family, semibold, 28 to 34 px, white |
| Labels and meta | Regular, 18 to 22 px, muted gray (about `#9A9A9A`) for field names and right-aligned meta ("Crop overlay", "To: your model") |
| Eyebrow | Wide-tracked small caps ("YOUR VOCABULARY", "EVERY MODEL IS TRAINED DIFFERENTLY") |
| Image tags | Dark pill with white bold caps on an image corner ("TAKE 04", "Gemini Flash") |

### 4c. Colour coding (the signature of this mode)

Every concept gets a coloured dot, and that colour follows it everywhere: the list, the chip, the diagram card and the highlighted words in the prompt text.

| Concept (example) | Dot colour |
|---|---|
| Subject, Mid-shot | Blue, about `#4A7CF0` |
| Action, Leading lines | Green, about `#3DBE7A` |
| Location, Rule of thirds | Coral red, about `#F0625E` |
| Lighting, Rembrandt | Amber, about `#F5C33B` |
| Color grade, Teal and orange | Teal, about `#2FB8C4` |
| Style | Violet, about `#C05CE0` |
| Composition | Lime, about `#9BC53D` |
| Camera | Gray |

- **Dots** are 8 to 10 px circles before each label.
- **Chips** use the colour as a dark tinted fill (about 20% opacity) with a 1.5 px border in the full colour and white text.
- **Text highlights:** the matching phrase in a paragraph of prompt text gets a tinted highlight in the same colour, so the viewer sees which words do which job.
- **Action colour:** one saturated blue, about `#3B63F0`, is reserved for things you press: the Generate button, active toggles, checked checkboxes and the selected-item outline. Orange outlines mark chosen images in a grid; a big translucent red X marks rejects.

### 4d. Component kit

| Component | What it looks like |
|---|---|
| Dropdown card | Label above, dark field with value and chevron ("Model / Gemini 3.1") |
| Prompt card | "Prompt" label, a text area, and a blue pill Generate button with a sparkle icon |
| Collapsible list | Chevron plus bold title ("Art direction") and rows of dark pills, each with a coloured dot |
| Structured form | Left column of labelled pills (Subject, Action, Location…), prompt text in the middle, and an iOS-style toggle on the right of each row |
| Reference card | Titled card ("Reference images (1/6)") holding a photo. A dashed curved connector links it to the matching token ("Image 1") in the prompt text, which gets a blue outline box |
| Explainer diagram cards | Small titled cards with a coloured dot and a gray subtitle: a rule-of-thirds crop overlay with corner brackets and a red dot on the power point; green dashed perspective lines converging on a figure; a top-down lighting diagram with a key light at 45° and the camera; a strip of shot-size pictograms (CU, MCU, MS, MLS, WS) with the active one outlined in blue; three colour wheels for shadows, midtones and highlights |
| Composition preview | A pictogram figure in a dark frame with lime dashed guides: an eye-level line, a "Space above head" bracket, a camera icon with an arrow for "Below eye level" |
| Image annotation | Coloured dashed arrows drawn onto a photo (leading lines in green), corner brackets framing the subject, a hollow teal ring marking a spot |
| Takes grid | A 3×3 grid of results tagged "TAKE 01" to "TAKE 09" |
| Comparison | A prompt card on the left, two results side by side with model-name tags, a small "Best for:" caption below |
| Named-term cards | Three tall cards, each with a category eyebrow ("Color", "Film stock", "Design movement"), a picture of the thing (a Pantone swatch with its code, a film-strip frame, an Art Deco sunburst) and a bold caption with the exact term |
| Flow pair | Two icon cards joined by a thin gray arrow ("AI model, the one you pick" → "Photographer, you're briefing"), icons on tinted squares |
| Checklist | "Creative brief" card with large checkboxes that tick blue in sequence, each with a coloured example chip underneath |

## 5. Mock-UI motion, beat by beat

Measured from 6 to 15 fps samples. All entrances are smooth ease-outs; nothing overshoots.

| Move | What happens | Duration |
|---|---|---|
| Card entrance | Fade from 0 with a rise of a few pixels and a scale from about 97% | 0.3 s |
| Stagger | Items in a set (chips, list rows, satellite cards) enter one at a time in reading order, each on the word that names it. With no matching word, about 0.3 s apart | 0.3 s each |
| Pending items | Rows not yet discussed sit at about 30% opacity. Each brightens to full when named, and the active row gets a blue-tinted fill and outline | 0.2 s |
| Heading first, then content | On a new canvas the heading fades in alone and holds for 1 to 2 s on an otherwise empty grid before the first card arrives | 0.3 s fade |
| Typing | Prompt text types in word by word at roughly speaking pace, about 5 words a second | to the VO |
| Layout morph | Elements move to a new arrangement instead of cutting. Ten formula chips in two rows fly diagonally into a single vertical list while a "Prompt" card fades up around them. Each chip starts a frame or two after the previous one, so mid-move they form a staircase | 0.6 to 0.8 s |
| Hub and spoke | A hero image recentres and shrinks to about 60% while the list beside it fades out. Satellite diagram cards then appear around it one by one | 0.6 s shrink, then 0.3 s per card |
| Draw-ons | Grid lines inside a rule-of-thirds card, leading lines on the photo and the arrow in the flow pair draw on from start to end | 0.3 to 0.4 s |
| State changes | Toggles slide, checkboxes fill blue with a tick, swatches load (a gray placeholder that fills with the colour) | 0.15 to 0.25 s |
| Loading state | A new result first appears as an empty tile labelled "Generating" with a thin blue progress bar that fills over about 1.5 s, then the image fades into the tile and its "TAKE" tag appears | about 2 s in total |
| Generation reveal | A hero AI image reveals top to bottom; the leading edge is a soft blurred, noisy band, as if the model is rendering it | about 1 s |
| Reset | All toggles flip off together in one frame, then the whole card slides out to the lower left with motion blur | 0.5 s |
| Presenter card in | His full-frame shot reframes into the right-third card while the left panel fades in | 0.3 s |
| Spotlight | Over a real screen recording, the UI dims to about 30% while floating chips appear on top, and the matching prompt words underneath get coloured highlights | 0.3 s dim |

## 6. Sound

- Light, upbeat corporate background music, low under the voice.
- Soft UI sounds on clicks, toggles and reveals. A whoosh on the motion-blur pushes. Nothing heavy.

## 7. How to build it in HyperFrames

| Need | Approach |
|---|---|
| Dot grid | A CSS `radial-gradient` background with `background-size: 16px 16px` on the charcoal base |
| Cards and components | Plain HTML and CSS: flexbox cards, real `<div>` toggles and checkboxes, inline SVG icons |
| Entrances and stagger | One GSAP timeline per scene, each entrance at `W("word")` for the word that names it, `power3.out`, 0.3 s, `y: 8`, `scale: 0.97` |
| Pending items | Set rows to `opacity: 0.3` at the start; tween to 1 when named |
| Layout morph | GSAP Flip: record the chips' positions, move them into the list container, then `Flip.from` with `stagger: 0.04` and `expo.inOut` |
| Text highlights | Wrap each phrase in a span with a coloured background and animate `background-size` from 0% to 100% |
| Generation reveal | `clip-path: inset()` driven top to bottom, plus a blurred band with an SVG noise filter that moves with the edge |
| Loading tile | A div with a progress bar scaled with `scaleX` from 0 to 1, then the image fades in |
| Motion-blur push | Tween `x` or `y` from 100% to 0 over 0.22 s on `expo.out`, with a CSS `filter: blur()` on that axis that fades from about 24 px to 0 as it lands. A directional blur needs an SVG `feGaussianBlur` with `stdDeviation="24 0"` (horizontal) or `"0 24"` (vertical), animated with the move |
| Name card | The same push, vertical, on a white bar; the handle line fades in 0.5 s later |
| Highlight box | An absolutely positioned rounded `div` with an amber border, faded in |
| Dashed connectors and diagram lines | SVG paths with `stroke-dasharray`, drawn on with `stroke-dashoffset` |
| Presenter card | The talking-head `<video>` inside a rounded `overflow: hidden` container on the right third |

## 8. What not to copy

This spec captures a visual grammar, not his assets. Don't reuse his footage, graphics, name card, set or music, and don't use his name, likeness or the PTC brand to sell anything. Mock-UI cards of real products (Firefly, Gemini) should stay generic, without logos, unless the piece is about that product.
