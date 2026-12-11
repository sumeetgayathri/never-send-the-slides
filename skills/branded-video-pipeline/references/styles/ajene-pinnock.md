# Ajené Pinnock (creator deck with webcam card) style: a build specification

## Sources and confidence

Built from one video on Ajené Pinnock's YouTube channel, with a second glanced at only to separate channel habits from this video's choices:

| Video | Published | Length | How it was used |
|---|---|---|---|
| Unfortunately, Claude Changed Social Media Forever. (`youtu.be/KD71g4TK6Sg`) | 25 Oct 2026 | 20:07 | The spec. Studied in full |
| I Let Claude Edit My Entire Week's Content (Live & Full Setup) (`youtu.be/F_oC13Lx2Xk`) | 18 Oct 2026 | 27:35 | One frame every 30 s, for comparison only |

For the main video I studied a frame every 4 s (302 frames on contact sheets), full-resolution detail frames, a scene-cut pass, per-second classification of the three registers, and the auto-generated transcript. For the opening, six transitions, a stat-chip pop and the testimonial wall I sampled 12 fps and 30 fps sequences.

**Main finding:** the video is a dark slide deck with the presenter as a webcam card. When he talks to camera he is full frame, with short captions in the empty wall beside his head and small dark UI cards popping in around him. When he teaches, he shrinks in a third of a second into a portrait card on the right edge, and a rounded near-black slide panel on an orange-and-violet glow fills the frame. Slides hold still for 10 to 40 s at a time. The live demo puts the real app in the same panel, with the same card.

**Channel-wide versus this video:** the comparison video already uses the dark rounded panel on the orange glow, the right-edge webcam card and full-frame presenter returns, mostly around screen recordings. The designed slides (italic serif plus heavy sans, stat cards, numbered agenda), the kinetic captions with a big italic accent word, the full-bleed title card and the testimonial wall appear only in this video. Treat the panel-and-card frame as his habit and the slide and caption system as this video's.

**A note on provenance:** the creator says on camera that Claude edited the whole video, using HyperFrames for "the animations, the text, the graphics, the captions" and FFmpeg for the cuts. That explains the consistency and the simple, repeatable moves. It also means a few machine-edit artefacts are visible (section 11).

Colours were sampled from compressed 1080p frames and are approximate. Timings come from frame sequences and are accurate to about one frame at the sample rate (±0.08 s at 12 fps, ±0.03 s at 30 fps). Sizes are measured at 1920×1080 and are approximate to a few pixels.

## 1. The one idea

**A webinar you'd actually watch.** The presenter talks you through it like a friend, and when the numbers or steps matter he steps aside into a small card and lets a clean, dark slide carry them. Each slide makes one point in two lines: a soft italic serif lead-in, then a heavy sans line that lands the claim ("What Claude costs. / The whole stack."). One warm orange picks out the number that matters.

It feels calm, premium and late-night: near-black, warm light, editorial type. Polish comes from the type pairing and the consistent frame, not from motion. Compared with most creator explainers it moves very little, and that is the point: the slide is a reference you can screenshot ("You can screenshot this").

The video moves between four registers:

1. **Presenter full frame.** Waist-up medium shot at a desk with a boom mic, cool grey wall with posters, a warm practical lamp and an orange light spill on the right edge. Captions and small UI cards appear in the empty wall space beside his head.
2. **Slide panel with webcam card.** A rounded near-black 16:9 panel inset on an orange-and-violet glow, with the presenter in a portrait card overlapping its right edge.
3. **Screen recording in the panel.** The real app fills the same panel; the webcam card stays.
4. **Full-bleed graphic.** No panel, no card: a calendar insert, a black title card with a glowing horizon arc, and a wall of testimonial cards on the glow.

## 2. Pace and structure

| Measure | Value |
|---|---|
| Share of running time (approximate, from per-second classification) | Presenter full frame about 18%, slide panel about 31%, screen recording in panel about 45%, full-bleed graphics about 6% |
| Register switches | 24 in 20 min. Panel stretches run 5 s to 6.5 min; presenter returns run 4 to 46 s |
| Slide holds | One slide stays up 10 to 40 s (the agenda holds 36 s). About 11 designed slides in the first 9 minutes |
| Graphic beats over the presenter | A new caption or UI card every 3 to 6 s in the cold open, sparser later |
| Hard cuts (scene detection) | 17 at a 0.2 threshold, almost all of them register changes. Jump cuts inside the talking head keep the same framing and barely register, so the real cut count is higher |
| Framing | Two framings of the same locked-off camera, a wider medium and a tighter one at roughly 1.2 to 1.3×, swapped on jump cuts. No animated push-ins were seen |
| Speech | About 213 transcribed words a minute. Pauses are cut to about 0.1 to 0.2 s |

**Beat sheet:**

1. **Cold open, 0:00 to 0:43 (presenter full frame, densest graphics).** The first line is the hook ("I have not touched an editing timeline…") with a kinetic caption and a mock editing timeline rising under it, which greys out with "Last opened 3 weeks ago". Then a product icon tile pops at the right, phone-shaped profile cards slide in either side of his head, a full-frame calendar insert swaps orange "editing" blocks for green "post" blocks with a "20 hours" chip, and a black title card builds "someone that used to be a / full-time video **editor.**" over a glowing horizon arc with four app icons.
2. **Agenda slide, 0:43 to 1:19.** He shrinks into the webcam card; the panel shows an "In this video" chip, "*What you'll get* / **from this video.**", four numbered cards in a 2×2 grid and a footer line ("Set it up once. *Every edit gets better.*").
3. **Aside, 1:19 to 1:30.** Back to full frame for a personal aside, with a caption and a macOS-style notification toast at the top right.
4. **Numbered sections.** Each slide carries an eyebrow chip naming the section ("1 The real cost", then "The full setup" and "Teach it your style"). The argument runs as a chain of slides, each one claim: cost per short, cost per YouTube video, the whole stack, side by side, the time saved, how it works, what to download, the style file. He drops back to full frame for asides, each with one floating stat card ("$50 per short-form video", "16 videos" thumbnail grid, a plan-usage meter).
5. **The pitch, 7:47 to 9:30.** A templates grid slide, a full-bleed testimonial wall, the presenter with template phone cards floating around his head, and a "New · Coming soon" slide.
6. **Live demo, 9:39 to 19:05.** Screen recordings in the panel with the webcam card, the dead time cut out ("that took about 30 minutes"), and a few full-frame presenter returns to react.
7. **Outro, 19:05 to 20:07.** Presenter full frame: an "upload a *batch* of videos" caption with a "7 videos · in parallel" card whose bars fill, a caption card ("The point is to *set it* and do something else"), and a "Description" card listing the two links. No end card; he signs off to camera.

## 3. Layout and frame

| Element | Spec (1920×1080) |
|---|---|
| Slide panel | A rounded rectangle about 1677×944 (16:9) at x 16, y 68, so the left margin is about 16 px and the right about 227 px. Radius about 20 px, a 1 px hairline a little lighter than the fill, no visible shadow |
| Webcam card | A portrait (9:16) rounded card about 260×460 at x≈1647, centred vertically (y≈309 to 770), overlapping the panel's right edge by about 46 px and 14 px from the frame edge. Radius about 16 px, no border, a faint shadow. The face sits in its upper half |
| Backdrop | Full frame behind the panel: near-black at the top and left, a broad orange glow rising from the bottom right, a violet band along the bottom edge |
| Slide content | Centred. Eyebrow chip at about y 160, two-line headline at about y 225 to 380, cards in the middle band (y 500 to 800), a single footer line at about y 945. Cards run edge to edge inside a 100 px inner margin |
| Captions over the presenter | In the empty wall to the left or right of his head, in the upper half (left block at about x 50 to 480, y 300 to 470; right block at about x 1440 to 1720). Never over the face, never at the bottom |
| UI cards over the presenter | Top-left, top-right or right-of-head, inside the same empty wall zones. Phone-shaped cards sit beside the head at shoulder height |
| Full-bleed title card | Black, text centred in the upper half, a wide horizon arc whose crown sits at about y 800 and runs off both sides |

## 4. Colour

| Role | Sampled colour (approximate) |
|---|---|
| Backdrop, top and left | `#020200` to `#100C02` |
| Backdrop glow, upper centre | About `#372201` |
| Backdrop glow, bottom right | `#8D4709` to `#8F4708` |
| Backdrop band, bottom edge | Violet `#21122F`, wine `#3F1425` |
| Slide panel fill | Warm near-black, darkest at centre `#0A0603`, slightly warmer at top and bottom `#130E08` to `#191208` |
| Card fill | Neutral `#121212` to `#1A1A1A`, 1 px hairline about 8 to 12% white |
| Headline and title ink | Warm off-white `#F3F2EE` to `#F5F2EB` |
| Secondary text | Warm grey `#959491`; footer lead-in `#9E978D` |
| Accent | Burnt orange `#D06A20` to `#D97727`: numbered circles, the key number, the italic accent word |
| Chip | Fill `#191718`, hairline about 15% white, text off-white |
| Title card | Black `#050505`; horizon arc rim `#BD7B3E` to `#CB894B` fading to a dim amber `#6F3F17` inside |
| Testimonial wall | Black corners; glow from wine `#5B1C22` through red-orange `#A5290E` to amber `#9A3912`, violet `#231430` at the bottom |
| Testimonial highlight | Marker yellow `#FED701` behind black text, on dark cards about `#2A2A2A` |
| Presenter shot | Cool neutral grey wall about `#848282`, warm orange spill `#93523B` on the right edge, warm skin, slightly lifted blacks |

- **One accent, used sparingly.** Orange marks the single number or word that matters on each slide (the "$50" among "$30 / $50 / $150", the "$600+", the "~$3", the "$2,000 saved"). A trailing "+" sits in grey after a white number ("$150**+**").
- **Category colours exist only in mock UI.** The editing-timeline mock uses blue, purple and green clips; the calendar insert uses orange and green blocks; the logos are the products' own. Nothing else is coloured.
- **No texture or grain.** The glow is a smooth gradient and does not move.

## 5. Type

| Role | Spec |
|---|---|
| Headline pair | Two lines, centred, tight leading (about 0.95). Line 1 a high-contrast display serif in italic ("*What you'll get*", "*The shortcut:*"), regular weight. Line 2 a heavy neo-grotesk at bold to extra-bold with tight tracking (about −3%), ending in a full stop ("**from this video.**"). Both about 90 to 100 px. The creator names Ivy Presto as his big caption face elsewhere in the video; the italic here matches that look, but this is not confirmed |
| Accent inside a headline | One word or number in the sans line turns orange ("**10 hours** back a week", "my **20** editing templates") |
| Footer line | A grey sans lead-in plus an orange italic serif payoff, about 32 px ("30 videos a month. *One every single day.*") |
| Eyebrow chip | Sentence case sans, medium, about 20 px, in a dark pill about 50 px tall with a hairline; a small number or glyph can lead ("1 The real cost") |
| Card title / subtitle | Sans bold about 32 px, off-white / sans regular about 22 px, warm grey |
| Big numbers | The heavy sans at 80 to 130 px, white or orange, with small grey labels above and below ("Per video", "$100 ÷ 34 videos a month") |
| Captions (presenter full frame) | The heavy sans, bold, white, 36 to 50 px, two or three short centred lines, with a soft dark shadow. The last or key word is set 2 to 2.5× larger in the orange italic serif ("I have not touched / an editing / *timeline*", "Claude would / deliver that in the / *same day.*") |
| Caption card | Sometimes a caption sits on a dark translucent rounded card (about 70% black) when the wall behind it is busy |
| Title card | Lead-in in the italic serif, white, about 64 px; then the heavy sans about 110 px with the last word orange ("full-time video **editor.**") |
| Mono | Only inside the style-file card (a cream document card with monospace lines) and in terminal-command pills on the download list |

## 6. Graphic kit

| Component | What it looks like |
|---|---|
| Slide panel | The rounded near-black 16:9 panel in section 3; every slide and every recording lives in it |
| Numbered card | A dark rounded card (radius about 20 px) with an orange circle (about 58 px) holding a dark numeral, a bold title and a grey subtitle. Dealt in a 2×2 grid |
| Stat card | A dark rounded card with a tiny grey label ("Cheap editor", "Premium editor"), one to three big numbers, and a hairline-separated row of monthly totals beneath. A wider hero card holds the single big number ("$150+", "~$3") |
| Comparison | Two stat cards side by side ("Human editor $2,100/month" vs "Claude ~$100/month") with an orange result line under both ("**$2,000** saved every month") |
| Stack table | A dark card listing tools in rows: name in bold (with a grey plan suffix), a grey description, a right-aligned price or "Free" |
| Flow diagram | Pill nodes left to right ("Raw footage" → an orange-outlined "The editor" tile with the product icon → a stacked list of steps with tool names right-aligned → "Finished video"), joined by thin grey lines |
| Download list | Eight rows, each with an orange dot number, a bold tool name, a grey purpose and a monospace command pill on the right |
| Style-file card | A cream document card (about `#F7F6F1`) with three grey window dots, a file name ("SKILL.md"), monospace bullet rules and one orange line at the bottom, beside four numbered step rows; the active step has an orange outline |
| Template grid | Two rows of small portrait thumbnails with captions, under a headline with an orange number |
| "Coming soon" pill | A small orange pill with white text above a headline ("New · Coming soon") |
| Testimonial wall | Full-bleed glow, a centred headline ("*What people* **are saying.**"), dark rounded message cards tilted ±2 to 3°, with key phrases on yellow marker highlights |
| Floating UI card (over presenter) | A dark translucent card (about 88% `#1F1F1F`, radius about 16 px, faint hairline) holding one thing: a stat ("$50 / per short-form video"), a plan-usage meter with an orange bar, a "7 videos · in parallel" progress list, a link list, a notification toast |
| Phone card | A portrait rounded card (about 9:16) showing a profile page or a short-form video, placed beside the head, sometimes slightly rotated |
| Thumbnail grid | A 4×4 grid of video thumbnails under a big sans count ("16 videos" becoming "~100 videos") |
| Tool chips | Small dark rounded tiles with a tool logo and a "?" beside them, closed by an orange "All free" pill |
| Editing-timeline mock | A dark NLE-style timeline (track labels, coloured clips, waveforms, a playhead and a timecode), used once as a prop |
| Calendar insert | A full-frame light calendar week view with coloured event blocks and a dark "20 hours" chip at the bottom right |
| Title card | Black, two-line type, four app icons in a row, the glowing horizon arc below |

## 7. Screen recordings

| Element | Spec |
|---|---|
| Framing | The real app window scaled to fit the slide panel, window chrome included. The webcam card stays on its right edge |
| Zoom | None. The recording is shown whole, so small UI text is not readable at phone size |
| Annotation | None: no highlight boxes, arrows or labels. The voice does the pointing |
| Cursor | The real cursor at real speed |
| Playback inside the demo | When he reviews his edited reel, the reel plays in the app's own player inside the panel, with its own sound |
| Time cuts | Waiting is cut out and explained in voice ("that took about 30 minutes") |
| Presenter returns | Short full-frame returns for a reaction, then back into the panel |

## 8. Motion language

Calm and quick. Moves are short ease-outs with no bounce or overshoot. Most of the time nothing moves except the presenter: held slides are completely still, and there is no ambient drift.

| Move | What happens | Duration, easing |
|---|---|---|
| **Shrink to card** | Captions clear first (2 to 3 frames). Then the full-frame presenter scales down toward the right edge, rounding its corners as it goes, and lands as the webcam card. The finished slide is already behind it | About 0.33 s (10 frames at 30 fps), strong ease-out: about half the size change in the first 3 frames |
| **Grow to full** | The webcam card scales back up to full frame from its slot | About 0.25 to 0.33 s, ease-out |
| **Hard cut back** | Some returns to the presenter are a plain one-frame cut instead of the grow | One frame |
| **Slide change** | The panel's content disappears, the empty panel shows for a beat, then the next slide appears complete. The webcam card and backdrop don't change | Blank for 3 to 8 frames (0.1 to 0.25 s); content appears in one frame |
| **Slide builds** | None. Every slide arrives complete and holds | — |
| **Caption word build** | Each word fades from about 30% to full opacity with a 2 to 3 px rise, on the spoken word | About 0.13 s per word, ease-out |
| **Caption accent word** | The big orange italic word fades in last with a soft blur, slightly slower | About 0.17 s |
| **Caption exit** | The whole block blurs and fades out together, usually on a jump cut | About 0.13 s |
| **UI card in** | A floating card fades in from blur and opacity 0 with a small rise (about 12 to 20 px) | About 0.2 s (6 frames at 30 fps), ease-out |
| **UI card out** | Blur-fade, often with the caption on the same cut | About 0.13 s |
| **Mock state change** | A held mock changes state in place: the timeline greys out under a "Last opened 3 weeks ago" label; the thumbnail count steps from "16 videos" to "~100 videos" | About 0.2 s crossfade |
| **Phone cards** | Slide in from the nearest frame edge with a short fade, one per spoken item, a second or so apart | About 0.3 s |
| **Full-frame insert in / out** | The calendar crossfades over the presenter and back | About 0.25 s |
| **Title card in** | The presenter dims to black while the horizon arc rises from below; the serif lead-in builds word by word, then the sans line fades in grey to white | Dim and arc about 0.33 s; words about 0.15 s apart; sans line about 0.2 s |
| **Testimonial wall** | A crossfade from the slide to the full-bleed glow; the headline is already set; cards slide in one at a time about 1 s apart, then the row is replaced by new cards over about 30 s (seen at 3 fps and 4 s samples, so approximate) | Crossfade about 0.3 s; each card about 0.3 to 0.5 s |
| **Progress fill** | Rows in a progress card fill left to right, staggered | About 2 to 3 s overall |
| **Jump cuts** | Pauses and retakes cut out; framing swaps between the wide and tight framings at some cuts | One frame |

House easing (inferred from the curves): `expo.out` for the shrink and grow, `power2.out` for card and word fades, plain crossfades for inserts. No `back` or elastic eases anywhere.

## 9. Sound

- Dry, close voice with breaths and pauses cut. Between phrases the level falls to about −60 dBFS, so no continuous music bed was detected under the talking head or the slides.
- When his edited reel plays inside the demo, its own soundtrack plays.
- Sound effects on pops and transitions were not measured. If used, keep them soft.

## 10. How to build it in HyperFrames

| Need | Approach |
|---|---|
| Backdrop | A full-frame `div` with stacked `radial-gradient`s: a large orange ellipse anchored bottom right, a faint amber spot at upper centre, a violet ellipse along the bottom, over near-black. Static |
| Slide panel | An absolutely positioned `div` at `left:16px; top:68px; width:1677px; height:944px; border-radius:20px; border:1px solid rgba(255,255,255,.08)` with a subtle vertical gradient fill. Each slide is a child group whose `opacity` is set to 1 on its beat |
| Slide change | Set the outgoing slide group to `opacity:0`, hold the empty panel for 0.1 to 0.25 s, set the incoming group to 1. Hard sets, no tweens |
| Webcam card | One talking-head `<video>` inside a wrapper with `overflow:hidden`. Full frame: the wrapper is 1920×1080 at radius 0. Card: tween the wrapper to `x:1647, y:309, width:260, height:460, borderRadius:16` over 0.33 s with `expo.out`; the inner video uses `object-fit:cover` with `object-position` set so the face stays in the upper half. Reverse the tween to grow back |
| Captions | Word spans timed from the transcript; each `fromTo({opacity:.3, y:3}, {opacity:1, y:0})` over 0.13 s at the word's start. The accent word in its own span at 2 to 2.5× size in the italic serif with `filter: blur(6px)` to 0. Exit: tween the whole block to `opacity:0, filter:'blur(8px)'` over 0.13 s |
| Caption placement | Per scene, choose the left or right wall zone from a still of the footage (`ffmpeg -ss <t> -i <file> -frames:v 1`); never over the face |
| Floating UI cards | Absolutely positioned cards; `from({opacity:0, y:16, filter:'blur(8px)'})` over 0.2 s `power2.out`; exit with blur-fade 0.13 s |
| Headline pair | Two block lines: an italic serif span and a heavy sans span with `letter-spacing:-0.03em; line-height:.95`; the accent word is a `span` in the accent colour |
| Stat, table, list and diagram cards | Plain HTML and CSS: dark cards with a 1 px hairline, CSS grid for the 2×2 and comparison layouts, `font-variant-numeric: tabular-nums` for prices |
| Title card | A black layer over the footage tweened to opacity 1 over 0.33 s; the arc is an SVG ellipse stroke with a blurred copy behind it for the glow, tweened up from `y:+120`; words staggered 0.15 s |
| Testimonial wall | Cards as absolutely positioned `div`s with seeded ±3° rotations, sliding in with `x` from off-frame, 1 s apart; the row's `x` tweened slowly to bring new cards in |
| Progress and meters | `scaleX` tweens on bar fills with `transform-origin:left`, staggered |
| Screen recordings | `<video>` inside the slide panel with `object-fit:contain`; no zoom layer needed for fidelity (add one only if legibility matters) |
| Determinism | Drive every word, card and slide from the transcript timestamps on one paused timeline; no timers or random values without a seed |

## 11. Do and don't

**Do:**
- Keep one frame for everything taught: the same panel, the same card, the same position, all video long.
- Write each slide as a two-line claim, italic lead-in then a heavy, full-stopped payoff, with one orange word or number.
- Let slides sit still while the voice talks through them. Change the slide when the point changes, not to keep the eye busy.
- Shrink the presenter into the card on the cut to a slide, and bring him back full frame for asides, reactions and the sign-off.
- Put captions and UI cards in the empty wall beside the head, short and on the spoken word, with the key word big and italic.
- Leave captions off full-frame graphics and slides (the creator asks for exactly this in the demo).

**Don't:**
- Don't add builds, springs or ambient drift to the slides; it stops being this style.
- Don't annotate or zoom the recordings if you want fidelity to the source, but know that the source's recordings are not readable on a phone. That is a weakness, not a feature.
- Don't copy the machine-edit artefacts: a mouse pointer left visible in the panel's lower-right corner on some slides, and a one-second flash of the desktop during the demo.
- Don't reuse his footage, set, testimonials, templates, thumbnails, sponsor or sales pitch, and don't use his name or likeness to promote anything. Product marks and app icons that appear (the Claude mark, editing-app icons, Instagram and YouTube pages) belong to their owners; show a product's mark only when the piece is about that product.
