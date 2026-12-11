# Dad of 3 Monkeys (ink-and-watercolour cartoon) style: a build specification

## Sources and confidence

Built from one video on the Binh Dad of 3 Monkeys YouTube channel:

| Video | Published | Length | What it shows |
|---|---|---|---|
| Claude + Javascript = AMAZING 2D Cartoon Videos At Scale - My Workflow | 12 Oct 2026 | 8:45 | A whole explainer drawn as a cartoon in code (Claude wrote it, HyperFrames rendered it), in what the narrator calls "ink and watercolor on old paper" |

I studied a frame every 5 s (contact sheets), full-resolution detail frames at eight moments, 12 fps sequences of the opening draw-on, the glossary corkboard build, the agenda path, the blade slash, a hard cut into a close-up and a stopwatch payoff, a 30 fps crop of a held prop to check the line boil, a per-frame scene-change score for the whole video, and a local Whisper transcript.

**Main finding:** the film is one continuous cartoon stage, not a sequence of scenes. A single sheet of aged paper holds a fixed cast (the narrator, his three kids, a laptop with a face) standing on one ground line, and every idea arrives as a hand-drawn prop on that stage: a framed picture, a corkboard, a staircase, a stopwatch. The camera reframes that one world instead of cutting to new ones. The scene-change score passes 0.3 only once in 8 minutes 45 seconds and 0.1 only 11 times; everything else is props drawing on, the cast reacting and the camera pushing in and pulling out. The look is thick wobbly brown ink, watercolour fills that bleed past the lines, diagonal hatching on the shadow side and a heavy sepia vignette.

The narrator says the voice, music and sound effects are AI-generated (ElevenLabs) and that the drawing was written as code by Claude and rendered in HyperFrames, which makes this a native fit for the pipeline. Colours were sampled from compressed 1080p frames through a warm grade and are approximate. Timings come from 12 fps sequences and are accurate to about ±0.08 s. Only one video was available, so treat recurring props as this film's choices rather than a channel-wide kit.

## 1. The one idea

**A storybook cast on one sheet of old paper, acting out the explanation.** The narrator is a character on stage, not a voice over pictures. He points, shrugs, climbs a staircase of levels and stands beside each idea as it appears. The kids react, the laptop pulls faces, and props are drawn, pinned, hung or dropped into the same room. The film feels hand-made and warm and a little imperfect on purpose ("The lines wobble. That's on purpose"), and it is honest about its own flaws: the hands are circles and the narrator says so.

The film moves between four framings of the one stage:

1. **Wide.** The whole sheet with its stitched border, the full cast on the ground line, one or two props on the wall. The home framing, about half the running time.
2. **Medium.** Pushed in on the narrator and one prop (the staircase, a framed picture, a notebook page). The border is out of frame.
3. **Close-up.** The narrator's head and shoulders, or the laptop's face, filling most of the frame for a confession, a punchline or a reaction.
4. **Insert.** A prop fills the frame and becomes the subject: a framed picture turns into a window on the myth scene, a corkboard of terms, a timeline of "the plan", the "honesty panel".

## 2. Pace and structure

| Measure | Value |
|---|---|
| Hard cuts | Very few. A scene-change score above 0.2 occurs 4 times in 8:45, above 0.1 11 times. Most framing changes are cuts between framings of the same stage, which score low because the paper and cast stay put |
| New element | A prop, label or state change arrives every 2 to 4 s, on the word that names it |
| Framing hold | 5 to 20 s per framing, kept alive by props arriving, faces changing and idle motion |
| Share of running time (approximate) | Wide 50%, medium 25%, insert 15%, close-up 10% |
| Speech | About 165 words a minute (1,429 words in 525 s), calm and plain, short sentences, one fact per line |
| Captions | Always on, phrase by phrase, at the foot of the frame |

**Beat sheet:**

1. **Draw-on cold open, 0 to 3 s.** An empty sheet of paper. The narrator draws himself on, line by line, on "Hi", then the fills wash in and he waves: "I'm Binh."
2. **Cast and confession, to about 40 s.** The kids slide in from the left holding hands, the laptop on its table from the right. A disarming line ("I can't write code") and an honest flaw ("Look at my hands. They're circles").
3. **Agenda, about 50 s.** A dotted path draws across the top of the frame, linking four small icons with handwritten labels ("made out of code", "three levels", "the cost", "where it goes wrong").
4. **Background and problem.** Insert framings of the old way (a painted picture where the lightning bolt "just hangs there"), a counter that rolls from 000 to 197, a red "CHEAP" stamp.
5. **Glossary.** A corkboard grows on the wall and three notes pin to it ("FRAME", "JAVASCRIPT", "RENDER"), each handwritten as it's named. The board then shrinks to the top-left corner and stays as a header while each term is explained with props (a film strip of frames, a recipe card fed into an oven labelled with the tool's name).
6. **The method as a staircase.** Three mustard blocks numbered 1, 2, 3 rise from the ground. The narrator climbs one step per level; each level gets a hanging picture or a page that shows what you get.
7. **Proof.** Inserts of the real result (a framed window on the cartoon myth scene), a stopwatch against "Claude's guess", a "$0" sign on a treasure chest.
8. **Where it breaks.** A wooden artist's mannequin for "stiff bodies", a notebook page titled "weak spots" with checkboxes, a throne the character can't sit in, a battery for the usage limit.
9. **How this film was made.** A four-step flow of cards (words, voice, seconds, drawing) linked by arrows.
10. **Honesty panel and outro.** A large board of three rows (months in, revenue, shipped) with blank value bars and "?" boxes, then the staircase again ("start at level two"), and the cast in a final wide: "Either way, you've seen the proof. Every wobble of it."

## 3. Layout and the stage

| Element | Spec (1920×1080) |
|---|---|
| Sheet border | In wide framings, a wobbly solid ink rectangle inset about 55 to 60 px from every edge, with a dashed "stitched" line about 15 px inside it. Out of frame in closer framings |
| Ground line | A wobbly ink line across the frame at about y 965 in wide, with small grass tufts every few hundred pixels. Below it a strip of darker paper with sparse diagonal hatching and short curved dash marks |
| Narrator | In wide, about 380 px tall, standing in the left third (x 200 to 450). His head is about 45% of his height |
| Kids | Lined up beside the narrator holding hands, in three heights (about 210, 180 and 150 px in wide), touching or slightly overlapping |
| Laptop | On a wooden table in the right fifth, screen about 280×220 px in wide |
| Wall props | Hung on the empty wall above the cast, in the upper two-thirds: framed pictures on a nail and string, a corkboard, notebook pages, an easel, signs on posts. One or two at a time, with lots of air |
| Persistent header | A prop that is being explained can shrink to the top-left corner (about 450×150 px at x 105, y 75) and stay there while its parts are covered |
| Agenda path | Across the top third, from the upper left down to the upper right, as a red-brown dotted line between small icons |
| Captions | Centred on the ground line, baseline about y 990 in wide, sitting over the ground strip |

## 4. Colour

| Role | Sampled colour |
|---|---|
| Paper, centre | Warm cream `#EAE1C4`, mottled with soft darker clouds around `#E1D4B3` |
| Paper, vignette | Darkens to `#C9B798` near the edges and to about `#A28B6C` in the corners. The vignette is heavy and always on |
| Ground strip | `#C6B28F` with ink hatching |
| Ink | Dark brown-black `#332112` for all outlines, faces and labels. Never pure black |
| Hatching | The same ink at about 35 to 50% opacity |
| Narrator | Skin `#E1C198`, shirt dusty blue `#95B1BB` (shadow side `#708289`), hair `#483628`, beard `#6D4E3A`, glasses lenses cream `#F6F1DB` |
| Kids | Sage green `#8FA48A`, mustard `#D2A748`, dusty pink `#B67A93`, each with a cream face mask |
| Laptop | Coral frame `#CA7F61`, cream screen `#E0DCC0`, blush cheeks `#D9A890` |
| Wood (tables, frames, posts) | `#A07E51` to `#7A5638` |
| Staircase blocks | Mustard `#D2A64F` with ink hatching |
| Emphasis ink | Rust red `#A65E43` to `#B0503A` for underlines, key handwritten words ("tiny Titans", "struck"), question marks, stamps |
| Skies inside framed pictures | Pale blue-grey `#C9D6D6`, mountains grey-green `#A9B6A0` |
| Warm flash and glow | A pale yellow-cream bloom, about `#FFF1B8`, for payoff flashes and glowing props |

- Everything is desaturated and warmed by the grade, so no colour is pure or bright. The palette reads as watercolour on aged paper.
- Fills are flat washes with soft, slightly mottled edges, not gradients.

## 5. Type

| Role | Spec |
|---|---|
| Caption | A heavy grotesk (Inter Bold or SF Pro Bold-like), about 50 px, dark warm brown-grey at about 85% opacity, sentence case, centred, one phrase of 3 to 8 words at a time |
| Handwritten label | A casual felt-tip print script (Patrick Hand or Gochi Hand are close free matches), lower case, ink or rust red, 28 to 48 px, placed beside or under the prop it names |
| Handwritten title | An all-caps marker hand (Permanent Marker-like but lighter), 48 to 90 px, ink, for board and note titles ("FRAME", "HOUSE RULE", "HONESTY PANEL"), with a rust-red underline |
| Numbers | Big counters and timers in a bold rounded sans or LCD-like digits inside a drawn box ("000", "197", "27:00", "30-45 MIN"); staircase numerals and figures handwritten |
| On-picture names | Small rust-red script in a corner of a framed picture to name a character ("Cronus, a Titan", "the Sky") |

## 6. The cast and prop kit

Everything is drawn as if with a brush pen on paper: a 5 to 7 px dark-brown outline with wobbly, slightly doubled strokes and rounded ends, a flat watercolour wash inside that bleeds 3 to 8 px past the outline on one side, and diagonal hatching (thin lines at about 45°, 10 to 14 px apart) on the shadow side of every object.

| Component | What it looks like |
|---|---|
| Narrator | A big circle head with round glasses, short hair with two curls on top, a beard; an egg-shaped body in a blue shirt; stick arms with circle hands; two short stub legs. Pupils move to look at props or the camera |
| Kids | Bean-shaped bodies with round monkey ears, a cream face mask, big round eyes, two antenna curls. Three sizes and colours, always together, often holding hands |
| Laptop with a face | Coral laptop on a wooden table. The screen is a face: two round eyes with pupils, blush cheeks and a line mouth that smiles, frowns or makes an "o". It stands for the AI and reacts to what's said |
| Mouths | A small set of swappable shapes: closed smile, open "o" (red inside), talking mouth, frown |
| Framed picture | A thick wooden frame hung on a nail by a string, holding a picture in the same ink-and-wash style. In inserts it becomes a window on another scene |
| Corkboard | A brown cork panel in a wooden frame with pinned paper notes, each with a coloured tape strip (blue, yellow, pink) and a red pin |
| Notebook page | Ruled paper with a red margin line and spiral rings, a handwritten title underlined in rust red, checkboxes |
| Staircase | Three mustard blocks of rising height, numbered by hand, hatched. The narrator stands on the current level |
| Sign | A rectangle of paper on a wooden post, or a hanging tag, with a handwritten word |
| Stopwatch, calendar, battery | Simple outlined objects with a drawn LCD box; the battery drains in segments |
| Film strip | A long row of tiny frames that multiplies to show a count |
| Flow cards | Square cards in a row joined by arrows, each with a red handwritten heading and an icon (text lines, a waveform, a timeline, a face) |
| Stamp | A round rust-red rubber stamp mark ("CHEAP") pressed onto a card |
| Panel board | A large paper sheet taped at the top, holding rows of icon, label, empty bar and dashed "?" box |
| Effects | Short ink spark lines around a prop that pings, a curved smear for a fast swing, small dots rising like steam or sparkles, a "?" floating over a head |

## 7. Motion language

Gentle and storybook-like, with life in everything. Props draw themselves on or pop in with a soft overshoot. Characters never freeze; nothing moves fast except the rare action beat.

| Move | What happens | Duration |
|---|---|---|
| Character draw-on | The outline draws stroke by stroke (head circle, glasses, body, arms), then the colour washes in, then the hatching appears | Lines about 0.5 s; wash about 0.4 s; hatching about 0.2 s |
| Prop draw-on | A frame, board or page draws its outline, then its fill washes in | 0.3 to 0.5 s |
| Prop pop | A sign, icon or calendar scales from about 30% to 105% and settles at 100% | About 0.25 s in, 0.1 s settle |
| Grow from a point | A corkboard or panel starts as a small rectangle and stretches to full size | About 0.25 s, with a small overshoot |
| Pin and drop | A note drops onto the board with a small tilt, lands, and straightens | About 0.25 s |
| Handwriting | Labels and titles write on letter by letter, left to right, as if being written | About 0.07 to 0.1 s per letter |
| Dotted path | The dotted line draws on between icons; each icon pops as the line reaches it | About 0.4 s per segment |
| Counter roll | Digits count up in a drawn box ("000" to "197") | 1 to 2 s, ease-out |
| Cast entrance | Kids slide in from off-frame together, bobbing; the laptop and table slide in from the other side | About 0.6 s, ease-out |
| Gesture | The narrator raises an arm to point or wave, swings both arms out for "whole film", climbs a step with a small hop | 0.2 to 0.4 s per gesture |
| Talking | The narrator's mouth swaps between shapes while the voice speaks | About every 0.1 to 0.2 s |
| Idle | Every character breathes (about 1 to 2% vertical scale), blinks every few seconds, and moves its pupils to look at the new prop | Continuous |
| Reaction squash | The laptop or a kid squashes wide and short, then springs back, when surprised or pleased | About 0.25 s |
| Line boil | Outlines shift by 1 to 2 px from one drawing to the next, like hand-drawn animation re-traced | A new drawing every 2 to 3 frames at 30 fps |
| Camera reframe | Mostly a cut to a new framing of the same stage. Sometimes a slow pull out from a close-up to wide or medium | Cut 0 frames; pull 1.2 to 1.5 s, slow-in slow-out |
| Payoff flash | A soft warm bloom washes over the frame for a beat, then the subject glows with rising sparkle dots | Flash 2 to 3 frames up, about 0.2 s down; glow holds 1 to 2 s |
| Action beat | A blade swings through as a curved, filled smear shape with a warm flash, then the scene settles | About 0.3 s swing, 0.4 s settle |
| Shrink to header | A prop that is now context scales down and moves to the top-left corner | About 0.5 s, ease-in-out |

House easing: `back.out(1.6)` for pops and drops, `power2.out` for entrances and handwriting, `power2.inOut` for camera pulls and shrink-to-header, `none` for draw-ons. Line boil steps, it doesn't tween.

## 8. Sound

- The voice is calm and plain, a little slow, with short pauses between sentences. In this film it is synthetic, and the narrator discloses that on screen in the first minute.
- A soft music bed runs under the whole film: the audio level never drops below about -60 dB for 0.3 s or longer.
- Gentle sound effects sit on the actions: pops on props, a pen scratch on handwriting, a whoosh on the blade, a ding on the payoff flash.

## 9. How to build it in HyperFrames

| Need | Approach |
|---|---|
| Aged paper | A base of the cream, plus two or three large soft `radial-gradient` blobs in the darker tint for mottling, a tiled low-opacity noise texture, and a heavy vignette: `radial-gradient(ellipse at center, transparent 45%, rgba(110,80,45,.45) 100%)` on a top layer |
| One stage, one camera | Build the whole stage (paper, ground, cast, props) inside one 1920×1080 `#world` container. Each framing is a `scale` and `x`/`y` on `#world`: a cut is a `set` at the beat; a pull is a 1.2 to 1.5 s `power2.inOut` tween. Keep the paper and vignette outside `#world` so they never move |
| Ink outline | Inline SVG paths with a 5 to 7 px stroke in the ink colour, `stroke-linecap: round`, drawn slightly off-true (hand-placed control points, not perfect circles) |
| Line boil | An `feTurbulence` plus `feDisplacementMap` filter (scale 1.5 to 2.5) on the ink layer. Step the turbulence `seed` from the timeline every 2 to 3 frames (`seed = floor(t * 12) % 4` mapped to four fixed seeds), so renders stay deterministic |
| Watercolour wash | A second copy of each shape's path as the fill, offset 3 to 8 px and slightly larger than the outline, with a soft edge from a small `feGaussianBlur` and mottling from a low-frequency `feTurbulence` used as an alpha mask |
| Hatching | An SVG `pattern` of 45° lines at 10 to 14 px pitch in ink at 35 to 50% opacity, clipped to the shadow side of each shape (a clip path of the shape offset toward the light) |
| Draw-on | `stroke-dasharray` and `stroke-dashoffset` from path length to 0, `ease: "none"`, stroke by stroke in drawing order; then fade the wash from 0 to 1 over 0.4 s; then the hatching over 0.2 s |
| Handwriting | Split the label into letter spans and reveal them with a `stagger` of 0.07 to 0.1 s, or draw a single-line handwriting SVG with a dashoffset |
| Pop and drop | `from` `{scale: 0.3, opacity: 0}` with `back.out(1.6)`, 0.25 s; drops add `y: -40` and `rotation: -6` that settle to 0 |
| Faces | Each face is a group of eye, pupil and mouth layers. Swap mouth shapes with `set` calls on the timeline from the voiceover's word timings; tween pupil `x`/`y` to look at props; blink by setting the eye `scaleY` to 0.1 for 2 frames |
| Idle breathing | A `yoyo` tween of `scaleY` 1 to 1.015 with `transformOrigin: "bottom"`, 1.6 to 2.2 s per cycle, offset per character so they never breathe together |
| Reaction squash | `to` `{scaleX: 1.08, scaleY: 0.92}` 0.1 s, then back with `back.out(2)` 0.15 s, origin at the feet |
| Payoff flash | A full-frame warm-cream `div` with `mix-blend-mode: screen`, opacity 0 to 0.5 over 2 frames and back to 0 over 0.2 s. One flash per payoff, never repeated quickly |
| Counter | Tween a numeric proxy and write the rounded value into the box `onUpdate`, ease `power2.out` |
| Captions | Phrase chunks from the voiceover transcript, one `div` per chunk, `set` visible at the first word and hidden at the next chunk, centred on the ground line |

## 10. What not to copy

This spec captures a visual grammar, not his assets. Don't reuse his characters (the bearded narrator in glasses, the three monkey kids, the laptop with a face), his name, his channel's framing as a dad of three, his myth-film scenes, or his voice, music or sound. Design your own cast in this treatment. The laptop with a face is his own way of showing the AI; it isn't a product mark, but it is recognisably his, so draw a different stand-in.

## 11. Do and don't

**Do**
- Keep one stage and one cast for the whole film, and bring every idea onto that stage as a prop.
- Put the narrator in the scene as a character who points, climbs and reacts.
- Draw on or pop each prop on the word that names it, and write labels on as if by hand.
- Keep every character alive: breathing, blinking, looking at the new thing.
- Reuse one device (a staircase, a board, a path) for the agenda, the method and the recap.
- Let the drawing be imperfect: wobbly lines, washes that miss the outline, a gentle boil.

**Don't**
- Don't cut to a new world for each point. Reframe the same one.
- Don't use clean vector lines, gradients or pure black. The ink is brown and wobbly.
- Don't crowd the wall: one or two props at a time, with lots of air.
- Don't animate bodies with realistic joints. Cartoon proportions only: big head, simple body, circle hands.
- Don't flash often. The warm flash is for a payoff, a few times a film.
