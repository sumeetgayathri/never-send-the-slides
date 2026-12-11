# Claude demo (Anthropic product films): a build specification

## Sources and confidence

Built from five videos on the official Claude YouTube channel:

| Video | Published | Length | Register | What it shows |
|---|---|---|---|---|
| Introducing Claude Dashboards and Claude Motion (`youtube.com/watch?v=en0GuyhieQk`) | 8 Oct 2026 | 1:22 | Canvas launch | Player-card cold open, pastel title card, connector row, real app, 3D output, export burst |
| Build an App With Claude Design (`youtu.be/COJAZQM1aeQ`) | 2 Oct 2026 | 1:42 | Canvas launch | The whole edit staged as objects on a design canvas, cursor as editor, comment-bubble captions |
| How an Anthropic engineer uses Claude Docs (`youtube.com/watch?v=SkFmiMHDN38`) | 20 Oct 2026 | 1:23 | Canvas launch, stage variant | Flat blue stage, outlined doc card, lower third written as doc text, multiplayer cursors |
| Getting started with Claude Code Projects (`youtu.be/omihvjf0A2k`) | 9 Oct 2026 | 4:33 | Tutorial | Presenter, real app in a soft-shadowed window, giant hand cursor, node diagram, serif section titles |
| What's new in Claude: September recap (`youtu.be/ICGS7LlRfpI`) | 7 Oct 2026 | 2:37 | Talking head with card | One persistent ivory card beside the speaker, card-to-full-screen expansions, no cuts |

Each video was studied at 1080p: a frame every 2 s, scene-change detection, 10 fps strips of three to ten transitions each, and native-resolution detail frames. Colours were sampled from compressed frames and are approximate (±3 per channel). Timings are accurate to about ±0.05 s. Two transcripts failed to download (rate limit), so their audio notes come from level analysis, not words.

**Main finding:** the five films share one system: warm paper-white, ink and one terracotta accent; a serif for titles and a sans for everything else; flat objects; and continuous moves in place of cuts. They use it in three registers (section 2). Pick the register from the content; never mix more than two in one film.

## 1. The one idea

**The video is a document being edited.** Everything on screen behaves like an object in the product: clips have file-name labels and selection handles, captions are typed into comment bubbles, the title is a heading someone reformats, the closing line is typed, selected and retyped. A cursor is the editor. The product isn't just shown; the film is made *inside* it.

It feels calm, warm, crafted and a little dry-funny. Polish comes from restraint: flat fills, one accent, generous empty space, and motion that always has a cause (a cursor drags it, a click triggers it, a word in the voiceover cues it).

## 2. The three registers

| Register | Use it for | Frame | Pace | Sound |
|---|---|---|---|---|
| **A. Canvas launch** | A product or feature launch, 60 to 110 s | A flat canvas (off-white dot grid, or a flat sky-blue stage) holding outlined objects: player cards, doc cards, comment bubbles, toolbars, logo tiles. Real screen recordings come in by match-cut or scale-morph | A new framing every 2 to 4 s; almost no hard cuts (0 to 1 per film) | First-person VO from the person who built it, light plucky bed, soft UI ticks |
| **B. Talking head with card** | A recap, an update, an explainer to camera, 1 to 3 min | The speaker in the left 45% of a locked-off shot; one flat ivory card on the right that changes with each beat, and expands to full screen for big ideas | Something in the card changes every 1 to 3 s; zero cuts | Dry voice only, no music |
| **C. Tutorial** | A how-to or getting-started walkthrough, 3 to 6 min | Presenter medium shot alternating with the real app in a soft-shadowed window on warm gray, extreme push-ins, a giant hand cursor, simple node diagrams and serif section titles | About 6.5 s per shot, constant camera moves inside the UI | Dry voice only, no music |

**Beat sheet, register A (all three canvas films):**

| Part | What happens | Length |
|---|---|---|
| Cold open | The product's own output or the presenter, already framed as a canvas object, with no logo | 2 to 4 s |
| Title as an object | The title card is edited on screen: a swatch click recolours it, a toolbar resizes the heading, a "Now in beta" pill sits in its corner | 3 to 5 s |
| Presenter intro | The presenter's clip on the canvas; their name and role typed into a comment or written as doc text, with a dry joke caption | 4 to 8 s |
| Demo, ×2 to 3 | Real app recordings joined to the canvas by match-cuts; @-mention prompts typed into comments; the result builds | 10 to 30 s each |
| Payoff | The output is shown big (full-bleed render, chart drawing on, prototype clicked through) | 5 to 10 s |
| Export or hand-off beat | The work collapses into a button or card; something bursts or ships | 3 to 5 s |
| Closing line | A short two-part line typed on a plain canvas, selected, restyled and completed, then dissolved word by word | 4 to 5 s |
| Logo | The mark grows from a dot at centre, the wordmark follows, held about 2.5 to 4 s, then black | 3 to 5 s |

**Beat sheet, register B:** cold open on the speaker (the camera digitally pushes in about 1.12× over 2 s and reframes them left as the first card arrives) → an agenda or "a busy month" card → one card per point, each landing on the key noun as it's said → full-screen inserts for the two to five biggest ideas (about 22% of runtime) → the opening card returns with ticks as the recap → a "tell us / leave a comment" card → the card shrinks away and the film ends on the speaker. No title card, no lower third, no logo, no end card.

## 3. Look

### 3a. Canvas

| Surface | Spec |
|---|---|
| Dot-grid canvas (A) | Flat warm off-white `#EFEFEC` to `#F4F4EC`; dots about 3 px, `#E1E1DE` to `#E8E9E4`, on a 48 px pitch at 1080p. No gradient, vignette or grain |
| Flat stage (A, Docs variant) | Flat, slightly desaturated sky blue `#6E9DC7` with a cream doc card `#FAF9F4` on it |
| Card and full-screen ivory (B) | `#FBF8F5` |
| App window backdrop (C) | Warm gray `#DCDCD0` with large, very faint, hand-drawn white contour lines (`#E2E2D7`); the window casts a big, soft, low-opacity shadow |
| End canvas | Ivory `#F4F4EC` to `#F5F3ED`, no grid |
| Dark punctuation (B) | Flat `#141414` for one beat (the models), never as a base |

### 3b. Type

| Role | Spec |
|---|---|
| Titles and headings | A high-contrast transitional text serif (Anthropic's Tiempos / Copernicus family). Sentence case, slightly tight tracking (−1 to −2%), left-aligned inside cards. Card titles 5 to 8% of frame height |
| Mixed-weight title | Regular serif lead-in with the product name in bold, in one line: "Introducing **Claude Dashboards** and **Claude Motion**" |
| Closing line | The serif at about 7% of frame height, centred; the first half in italic, switching to roman when edited |
| UI, captions, comments, labels | A geometric-humanist sans (Styrene-like), regular, with medium or semibold for names |
| Card eyebrow (B) | A 10 px terracotta dot and a small sans heading in mid-gray (`#615E5B`, about 26 px): "• A busy month", "• Pro tip" |
| Object labels (A) | A small monospace above each clip or card, like a frame name in a design tool: "Hi-Nate.mov" (about 2.3% of frame height) |
| Data labels | Tiny wide-tracked caps over big serif values ("NAME" / "Nate") on stat cards |
| Never | All-caps titles, bold display sans, outlines on text, captions burned in |

### 3c. Colour

The base is nearly colourless: paper-white, ink `#141413` to `#151410`, warm grays. **One accent:** Claude terracotta `#CF6F57` to `#D97757` (the send button, the spark, the "working" dot, ticks, date circles, a hand-drawn underline squiggle, the Claude cursor's name tag). Everything else is functional:

| Hex | Role |
|---|---|
| `#E1C6D7`, `#BDD5C8`, `#CCCADA`, `#E7D1C6` | Pastel card fills: pink, sage, lavender, peach (register A title and stat cards) |
| `#CCE4F8` to `#A4C7E5` | Text selection |
| `#E1EBF9` / `#4F6891` | @-mention pill fill and text |
| `#FBF2D1`, `#FEEFD8` | Edit and name highlight bands |
| `#DEDCD0`, `#E7E5DA` | Placeholder text lines and image placeholders in mock UI |
| `#DEDCD6` | Hairline borders on inner cards |
| `#B0B0A8` | Diagram connector lines |
| `#A07050`, `#54B454`, `#8840A0`, `#544C90`, `#6E9DC7` | Multiplayer cursor tags (one per collaborator) |

### 3d. The object kit

**Illustrated UI (registers A and B).** Rebuilt, simplified UI drawn as flat objects:

- **Outlined objects (A):** flat fill, a 3 to 5 px near-black outline, no drop shadow. Corner radius about 0 to 4 px on doc cards and clips, 20 to 24 px on player cards and tiles, about 60 px on a phone mock.
- **Player card:** the clip in an outlined card with a separate pill control bar below (play, a segmented scrubber with a black knob, icons). The file name sits above in mono.
- **Selection handles:** small square handles, pale violet `#E6E1F9` with black strokes, at the corners of the selected object.
- **Floating toolbar:** a cream pill (`#FBF8F5`) with a black outline and about 12 px radius, holding fill, align, radius and comment icons; the hovered tool gets a pale violet pill.
- **Comment bubble:** a cream card with an outline, an avatar pin at its corner, a small gray "Comment" label, and a round terracotta send button; text types in with a caret.
- **The cursor:** oversized (about 90 px tall at 1080p), cream fill with a thick black outline and a slight hand-drawn wobble. Arrow, hand and grab variants. It does the work: drags a corner to resize a clip to full screen, clicks a swatch, drags a file in, pans the canvas.
- **Multiplayer cursors:** a coloured caret with a name tag per collaborator; the AI collaborator's tag is terracotta.
- **Ivory card (B):** solid `#FBF8F5`, 32 px radius, no border or shadow (it reads as printed onto the footage). Inner cards are white with a 1 px `#DEDCD6` border, 12 to 16 px radius and a whisper of shadow (`0 4px 20px rgba(0,0,0,.05)`). Pills are dark `#141414`, dimmed to gray when inactive. 64 px internal padding.
- **Mock product UI inside cards (B):** a chat input ("How can I help you today?", a + button, a terracotta send button), a task card that ticks through steps ("Searching the web ✓ / Reading your files ✓ / Writing the report"), model chips, gray placeholder lines for everything that isn't the point.

**Real screen recordings (registers A and C).** The real app, real content, real typing at 8 to 12 characters a second:

- **A:** full-bleed with no added device frame (macOS traffic lights may sit at the edge), hard-cut or eased between the full window and 2 to 3.5× punch-in crops on the exact field being typed.
- **C:** the whole window floating on the warm gray backdrop with a 16 to 20 px radius and a big soft shadow, or cropped 2 to 4× so the UI fills the frame. A giant macOS pointing hand (about 110 px) with a soft gray click halo, about 300 px, that fades. No added callout boxes or spotlights.
- **Popovers** keep the product's own soft shadow and hairline border.

**Diagrams (C).** Minimal node graphs on the off-white: a black pill for "You", a terracotta pill for the AI node, hairline gray Bézier connectors that draw from the node, a small dot travelling along each line (about 0.6 s), rows staggering in 0.1 s apart, light group panels fading in behind.

## 4. Motion language

Calm, crisp and caused. Strong ease-outs, soft landings, almost never a bounce (a slight overshoot is allowed only on small pops and the logo mark). Things move because a cursor, a click or a spoken word moved them.

| Move | What happens | Duration, easing |
|---|---|---|
| **Canvas scroll** (A) | The camera pans or drifts across the canvas to the next object; objects are already there | 0.4 to 0.6 s `power2.inOut`; slow drifts 1 to 3 s `sine.inOut` |
| **Whip** (A) | The card leaves frame down or left and the next arrives | 0.3 to 0.5 s `power3.in` out, `power3.out` in |
| **Drag-to-full-screen** (A) | The cursor drags a clip's corner handle; the clip scales from about 60% to full-bleed, and back the same way later | 0.5 s `power2.in` (it accelerates with the drag) |
| **Scale-morph** (A) | A full-bleed render shrinks into a player card; a card collapses into a button | 0.4 to 0.5 s `expo.inOut` |
| **Match-cut** (A) | An illustrated element is swapped on one frame for the identical element in the real recording, then the recording carries on | One frame |
| **Rewind gag** (A) | The player scrubs backwards through earlier shots with a ⏪ glyph | 1 to 2 s |
| **Split-reveal** (A) | A full card opens from a middle band, top and bottom moving apart, to reveal footage | 0.4 s `power3.inOut` |
| **Swatch recolour** (A) | A click on a toolbar swatch changes a card's fill instantly | One frame |
| **Pop-in** (A) | Menus, toolbars and comment cards scale up from about 0.5 | 0.2 to 0.4 s `power3.out`, at most `back.out(1.4)` |
| **Tile hop** (A) | The accent mark travels on a curved arc from tile to tile; each tile lifts about 20 px and flashes the accent for 0.1 s | 0.25 s stagger per tile |
| **Burst** (A) | Icons scatter radially from a button, then drift | 0.6 s `power3.out`, then a slow drift |
| **Card grow-in** (B) | The card starts as a small rounded square (about 220 px) near its top-left corner and grows right and down to full size | 0.45 s `expo.out` |
| **Card re-fit** (B) | The card never leaves between beats: old content fades out, the card eases to the new height (anchored at the bottom when a chat grows upward), new content staggers in | Fade 0.15 s; height 0.3 to 0.4 s `power3.inOut`; stagger 30 to 50 ms |
| **Card to full screen** (B) | The content fades, the empty card grows from its slot past the frame edges (corners still showing) and fills the screen; content fades in as it lands | 0.25 to 0.3 s `power3.out` |
| **Full screen to card** (B) | The whole panel, content included, scales down into the card slot, then re-lays out to card size | 0.4 s `power3.inOut` |
| **Card exit** (B) | The card and its content shrink about its centre to a small chip and fade | 0.4 s `power2.in` |
| **Push-in / pull-out** (A, C) | The virtual camera eases onto an input box or panel, then back out | 0.5 s `expo.out` (most of the change in the first three frames) |
| **Dissolve** (C) | Presenter to screen and back | 2 to 4 frames |
| **Word build** | Headings fade in word by word; a new title or line enters light gray and darkens to ink | 80 ms per word; gray to ink 0.3 s |
| **Typing** | Prompts and captions type with a blinking caret | 8 to 12 characters a second |
| **Streaming text** | An AI answer arrives as words fading gray to black; a "working" status line carries a light shimmer sweeping across dark-gray text | Words 40 to 60 ms apart; shimmer 1.2 s loop |
| **Chart draw** | Gridlines draw left to right in a stagger, the title fades in word by word, bars or areas grow | 0.8 to 1.2 s |
| **Emphasis** | A hand-drawn accent squiggle draws under one word; on a second beat the first word dims and a straight line runs under the next | 0.4 to 0.6 s per stroke |
| **Closing-line edit** | The first half types in italic; it is selected (blue highlight, bounding box with handles, a text toolbar), restyled upright, and the second half types | About 4 s in all |
| **Word dissolve** | Each word turns gray and disappears, left to right | About 0.1 s per word |
| **Logo** | The mark grows from a dot at centre with a slight rotation, slides left as the wordmark reveals | Mark 0.5 s; wordmark 0.2 to 0.4 s; hold 2.5 to 4 s |

## 5. Talking head (registers B and C)

- **B:** one locked-off camera, waist-up medium shot at desk height, eye line to the lens. The speaker sits in the left 45% (body centre at about x=600 of 1920), with about 13% headroom and the eyes just above the upper third. A broadcast mic on a boom arm, a laptop corner at bottom left, a light wood desk across the bottom 12%. A night office behind glass with soft bokeh. Very shallow depth of field, warm grade, medium contrast. The card occupies x=1104 to 1823 (720 px wide, 96 px right margin), usually centred at y=540, height 270 to 780 px per beat.
- **C:** a centred medium shot at a desk, wooden slat wall, plants and a practical lamp, shallow depth of field, warm tungsten grade. Serif section titles in white, about 56 to 60 px, set lower-left at x≈120 directly on the footage; a two-line lower third on first appearance (name in the serif about 64 px, role in the sans about 34 px).
- **A:** the presenter is never full frame by default. Their clip is an object on the canvas (40 to 60% of the frame) with a file-name label, and goes full-bleed only when the cursor drags it there. Selfie or webcam footage, natural slightly warm grade: authentic over polished. B-roll is handheld phone footage shown as small tilted clips.
- No burned-in captions in any register.

## 6. Sound

- **A:** first-person VO from the person who built it, conversational and dry-funny, with a light plucky or keys bed underneath and soft UI ticks on clicks, pops and drops.
- **B and C:** dry voice only. Pauses fall to about −65 dBFS: no music bed, no effects.
- Script lines cue picture puns: "I go get a coffee" becomes a coffee tool in the toolbar and a wobbling coffee clip.

## 7. Building it in HyperFrames

| Piece | How |
|---|---|
| Canvas | A full-frame div with the off-white fill and a `radial-gradient` dot pattern at 48 px; a camera group (`#cam`) holding every object, so canvas scrolls and push-ins are one transform |
| Outlined objects | Divs with `border: 4px solid ink`, flat fills, no `box-shadow`; a mono label div above each clip |
| Cursor | An inline SVG arrow, hand and grab with a cream fill and a thick ink stroke, slightly irregular path; a `cursor` helper that moves along eased paths and fires the click it causes on arrival |
| Selection and toolbar | Reusable components: four corner handles, a pill toolbar with icon slots and a hover pill, a comment bubble with a caret typer |
| Ivory card (B) | One persistent element whose `width`, `height` and `border-radius` tween between beats; content in absolutely positioned children that fade and stagger; `transform-origin` set per move (top-left for the grow-in, centre for the exit, the slot for full screen) |
| Footage | `<video>` clips nested in the camera group for register A, so the drag-to-full-screen is a scale of the object, not a cut |
| Real UI | Screen recordings as `<video>`, cropped with an outer `overflow:hidden` frame whose scale and offset make the push-ins |
| Typing and streaming | A deterministic character timer driven by the timeline (no `setInterval`); words as spans with a gray-to-ink colour tween |
| Shimmer | A `background-clip:text` linear gradient whose position is tweened on the timeline |
| Squiggle and diagrams | SVG paths drawn with `stroke-dashoffset`; dots travel with a motion-path tween |
| Eases | `power2.inOut` drifts, `power3.out` pops, `expo.out` grow-ins and push-ins, `power3.inOut` re-fits; `back.out(1.4)` only on small pops |

## 8. Checklist

- The film reads as one document being edited: every move has a visible cause.
- One accent colour, used for "the AI" and for action. Nothing else saturated outside data and mock content.
- Serif titles in sentence case; sans for everything else; mono only for object labels.
- Flat: outlines instead of shadows on illustrated objects; real UI keeps its own native shadows.
- Hard cuts are the exception (A: 0 to 1; B: none; C: dissolves of 2 to 4 frames).
- Register B: one card only, never two; it changes on the spoken noun; it never leaves until the end.
- Captions and names live in comments or doc text, never as conventional supers in register A.
- The closing line is typed, edited and dissolved; the logo comes last, alone, on plain ivory.
