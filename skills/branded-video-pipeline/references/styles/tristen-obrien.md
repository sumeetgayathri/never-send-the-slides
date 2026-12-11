# Tristen O'Brien (AI creator explainer) style: a build specification

## Sources and confidence

Built from four videos on Tristen O'Brien's YouTube channel:

| Video | Published | Length | What it shows |
|---|---|---|---|
| Claude Code Just Dropped MODS. (Master it in 10 Minutes). | 5 Oct 2026 | 10:00 | The full kit. Studied in most detail |
| 5 MORE Claude Code MODS You Need | 12 Oct 2026 | 9:02 | Agenda tiles, progress pills, toggle and model-picker mockups |
| Claude Motion WITHOUT a Team Plan. (Master it in 9 Minutes). | 18 Oct 2026 | 8:30 | Timeline line, plan checklists, prompt cards, comparison cards |
| Claude Opus 5.5 SECRET Design Tip. (Master in 10 Minutes). | 22 Oct 2026 | 10:48 | Diagonal-stripe panels, "this or this?" open, website mockups |

For each video I studied a frame every 5 s, full-resolution detail frames, a scene-cut count, and a transcript. For the opening and five transitions I also sampled 12 to 24 fps sequences.

**Main finding:** the four videos share one stable system. The presenter, a bright gradient panel and cream UI cards trade the frame between them. Hard cuts are rare, but the graphics change every few seconds. Nothing on screen stays still for long.

Colours were sampled from compressed 1080p frames and are approximate. Timings come from frame sequences and are accurate to about one frame at the sample rate (±0.08 s at 12 fps, ±0.04 s at 24 fps).

## 1. The one idea

**A friendly expert talking to you, with a designer drawing on the table beside him.** Every sentence gets a picture. Abstract ideas become toy-like UI objects (a calendar page, a toggle, a checklist, a deck of cards), and the real software appears only as proof. It feels upbeat, warm and slightly playful without being childish. Polish comes from consistent cards, colour and spring, not from effects.

The film moves between four registers:

1. **Presenter full frame.** Medium close-up, warm practical lighting, a purple-lit bookshelf behind. This register is rare, used for the hook, a reaction or a sign-off.
2. **Presenter split.** The presenter is cropped to the left 40% of the frame and a graphic panel fills the right 60%. This is the default register while he explains.
3. **Graphics only.** A full-frame gradient panel, often inside a framed inset with the presenter in a small corner card.
4. **Screen recording.** The real tool (a terminal, a web app), full frame or framed, with sticker labels and highlight boxes.

## 2. Pace and structure

| Measure | Value |
|---|---|
| Hard cuts (scene detection) | 17 to 21 per video, one every 25 to 35 s |
| New graphic beat | About every 4 to 6 s: a new card, panel colour, headline or sticker |
| Share of running time (10-min video, approximate) | Presenter full frame 10–15%, presenter split 25%, graphics only 35–40%, screen recording 25% |
| Speech | About 240 transcribed words a minute. Breaths and pauses are cut out, so the delivery has no dead air |

**Beat sheet (the same in all four videos):**

1. **Cold open, 0 to 15 s.** A claim or a choice in the first sentence ("Which would you rather have? A website that looks like this, or this?"). The presenter split opens straight away, with the headline building word by word in the panel.
2. **Agenda card, about 15 to 25 s.** "In this video" eyebrow, one huge number in the accent colour ("6 mods"), and a grid of coloured icon tiles dealt in one at a time, one per item.
3. **Refresher or definition.** An eyebrow chip ("Let's kick it off", "Before we start"), then one plain-English definition with a single toy object ("A MOD is a small add-on" next to a terminal window with a "MOD" tab plugged into its side).
4. **Numbered sections.** Each opens on an empty gradient panel. An eyebrow chip ("The first mod I built") flies in, then a big number tile ("MOD 01"). Then comes the demo: screen recording with stickers, alternating with presenter split for the "why".
5. **The problem / the catch.** A labelled card ("THE PROBLEM", "The catch.") that names the pain before the fix.
6. **Recap.** "Just remember" eyebrow and a one-sentence takeaway built word by word ("A mod is just a feature you describe.").
7. **Outro.** Presenter full frame with stacked cards on the left (a sign-off card, a sponsor card) and engagement chips ("Comment", "Like") popping on the right.

## 3. Layout and frame

| Element | Spec (1920×1080) |
|---|---|
| Presenter split | Presenter crop 0 to about 770 px wide, full height. Graphic panel from about 770 px to the right edge |
| Framed inset | A rounded panel (radius about 24 px) inset about 30 to 40 px from the frame edges, with an 8 to 10 px white rim and a soft drop shadow. Behind it, an outer backdrop gradient (blue top-left to teal bottom-right) |
| Presenter corner card | Rounded rectangle about 380×320 px (radius about 14 px), 3 to 4 px white border, soft shadow, at the bottom-left or bottom-right corner of the inset. It overlaps the inset's edge |
| Presenter-side card | A cream card pinned over the presenter's shoulder, top-left of his shot, overlapping into the panel. Used for quotes and asides ("You might be thinking…") |
| Safe margins | Headlines sit top-left of the panel about 60 px in. Cards cluster centre-right, leaving air. Nothing touches the inset rim |

## 4. Colour

| Role | Sampled colour |
|---|---|
| Outer backdrop | Blue `#2553AB` to teal `#388074` diagonal gradient |
| Panel: blue/periwinkle | `#5650D8` to `#5666F0`, with a lighter glow spot |
| Panel: orange-yellow | `#FDD87F` to `#FFA73A` |
| Panel: green | `#138960` to `#055646`, also a teal-green `#1B746B` |
| Panel: pink | `#C7416D` to `#E1668E` |
| Panel: navy | About `#1E2A5A`, for "the problem" beats |
| Panel: cream | `#FDF3E1` to `#F8E8CF`, for calm comparison beats |
| Cards | Warm cream `#F6F0E6`, never pure white |
| Ink | Warm near-black `#161410` |
| Accent word and big numbers | Saturated yellow-orange, about `#F5B32F`. On light panels the accent turns orange-red (about `#E8613C`) |
| Icon tile colours | Green `#1DA16A`, blue `#3069FD`, violet `#7B5CF5`, pink `#EE4F8B`, yellow `#F5B32F`, terracotta `#D9764F` |
| Screen-recording dark | Terminal background `#222834` |

- **Panels are soft gradients:** two close tones of one hue with a large blurred hot spot that drifts slowly. There is no grain, and the gradients don't band.
- **Diagonal-stripe texture** (the design-tip video only): faint 45° stripes in a slightly darker tone of the panel colour, about 60 px apart, drifting slowly.
- **The panel colour changes per beat.** It isn't coded to meaning. It rotates so that consecutive beats never share a colour.

## 5. Type

| Role | Spec |
|---|---|
| Headlines | Heavy grotesk at Black weight (an Inter Display Black or Satoshi Black look), tracking about -4%, line height about 0.95, sentence case. Two tones: most words white (or ink on light panels), and one accent word in the accent colour ("Build your own **mods.**", "It changes what you **SEE**") |
| Hero headline | 120 to 180 px for a one-line hit ("ANY TOOL.", "REFRESHER"), often all caps for a single word |
| Panel headline | 56 to 72 px, top-left of the panel |
| Eyebrow chip | Monospace all caps, wide tracking (about +12%), 20 to 26 px, white on a near-black pill (height about 44 px, full radius). Sometimes a ▶ or clock glyph leads ("▶ IN THIS VIDEO", "6 MINUTES LATER") |
| Card title | The same grotesk, bold, 28 to 40 px, ink on cream |
| Card meta | Monospace caps 14 to 16 px in the card's tile colour ("MOD 01", "YOUR PROMPT") |
| Sticker label | The same grotesk at Black weight, 40 to 56 px, ink on a cream sticker or white on a coloured sticker |
| Letter tiles | One letter per rounded square tile (about 90 px), white heavy caps, each tile a different icon colour |

## 6. Component kit

| Component | What it looks like |
|---|---|
| Icon tile card | A tall cream card with a coloured top half holding a white line icon, and a bottom half with a mono meta label ("MOD 02") and a bold title. It's dealt in a grid of 3×2 or a row of 5 |
| Number tile | A rounded yellow square with a mono label and a huge number ("MOD 01") |
| Big number | A huge numeral in the accent colour beside a small white word ("**6** mods") |
| Badge | A cream circle with a dashed inner ring and an icon inside, like a sticker seal ("Just dropped") |
| Checklist card | A dark rounded card with a mono eyebrow ("SIMPLE CHECKLIST") and rows that tick on in sequence ("Plan it", "Build it", "Check it", "Ship it") |
| Check / cross badges | Green tick or red cross circles that pop onto a card's top-right corner |
| Pill chips | Rounded pills in a tile colour with white mono caps ("SKILLS", "CONNECTORS"), or cream pills with bold ink |
| Toggle | An iOS-style toggle with a big label ("Auto Model ON") that slides on |
| Picker list | Stacked cream pills, each with a coloured dot (model names), with the chosen one outlined and ticked |
| Plan checklist | Stacked wide pills that flip to green with a tick one by one ("Open on every plan.") |
| Mock window | A dark terminal or browser window with traffic-light dots and simple bar placeholders, used as a toy, not a real screen. Often animated: bars fill, a mini game plays |
| Flow row | Two or three objects joined by a dashed line with a small labelled pill on the line ("listens for events") |
| Comparison | Two cream cards side by side with a "≠" or "=" coin between them, or "This" / "or this?" labels under two screenshots |
| Calendar page | A cream tear-off page with a coloured header ("OCTOBER") and a huge date numeral |
| Timeline | A thin cream line with mono month ticks and an accent marker that slides to the date |
| Progress pills | A row of small coloured squares filling in, with "3 of 5" in the accent colour |
| Thought bubble | Two or three small cream circles trailing from a quote card toward the presenter's head |
| Outro cards | A sign-off card ("See you in the next one", with the second line greyed) and a dark sponsor card, stacked top-left, plus "Comment" and "Like" chips at the right |

## 7. Screen-recording kit

| Element | Spec |
|---|---|
| Sticker label | A cream rounded label (radius about 10 px, soft shadow), rotated −3 to +3°, with Black-weight text summarising what the recording shows in 2 to 4 words ("The noise? Gone.", "Technical rows…", "…hidden by the mod"). Coloured variants are pink, green or yellow with white or ink text ("The prompt", "Clean View: ON", "Pick your team size") |
| Highlight box | A rounded rectangle outline (3 to 4 px) in pink, green or yellow around the active line or panel, with no fill. It matches the sticker's colour |
| Value chips | Big coloured chips floating over the UI that restate a value being changed ("Sonnet 5.5 | medium" becomes "Opus 5.5 | xhigh") |
| Mono callout | Mono caps on a dark bar ("NOW IT NEEDS TO THINK", "MODEL + EFFORT, RIGHT THERE") typed across the recording |
| Punch-in | The recording is shown framed with the presenter's corner card, or full frame with a push-in on the active region |
| Cursor | The real cursor at real speed |

## 8. Motion language

Every entrance is springy, with a small overshoot. Things arrive tilted and settle straight, as if dealt by hand.

| Move | What happens | Duration |
|---|---|---|
| Push transition | The incoming panel slides in horizontally and pushes the old shot out. A thin (about 12 px) bright orange bar rides the leading edge. Some pushes use a slanted edge of about 15° | 0.2 to 0.3 s (5 to 7 frames at 24 fps), strong ease-out |
| Panel colour change | The gradient behind the content switches colour on a beat while foreground text and cards hold in place | 2 to 3 frames, a fast cross-dissolve |
| Word-by-word headline | Each word blurs in (blur about 12 px to 0, opacity 0 to 1, a few px rise) on the spoken word. The accent word lands last | About 0.17 s per word |
| Eyebrow chip in | The chip flies in from the upper left, rotated about −10° and motion-blurred, then settles level | About 0.3 s, overshoot |
| Card deal | Cards rise from below the frame, tilted about 8 to 12°, straightening as they land in place. Sets arrive one per spoken item, or about 0.15 s apart | 0.3 to 0.4 s each |
| Card exit | A rejected card drops out of the bottom, tilting, while the rest re-centre | 0.3 s |
| Re-layout | When an item is removed or added, the remaining cards slide to their new positions together while the headline swaps by a blur crossfade ("Where it works" becomes "Use it inside Claude Code") | 0.4 s |
| Letter tiles | Tiles pop in one after another with random tilts of ±8° and a bouncy overshoot, then sit slightly uneven. A big "?" pops last | About 0.08 s apart, 0.25 s each |
| Badge pop | A badge, tick or cross scales from a dot to full with a strong overshoot (back.out) | 0.15 to 0.25 s |
| Sticker in / out | A sticker pops in with a small scale overshoot and its tilt. It leaves with a quick blur fade | In 0.2 s, out 0.15 s |
| Ambient life | Held graphics keep moving: the panel's glow spot drifts, stripes drift, mock windows play (bars fill, a mini game runs, progress bars load). Nothing is fully static for more than about 2 s | Continuous |
| Toggle / tick | Toggles slide on, checklist rows tick in sequence on the word | 0.15 to 0.2 s |

House easing: `back.out(1.6)` for pops and deals, `expo.out` for pushes and chip fly-ins, `power2.inOut` for re-layouts, `sine.inOut` for ambient drift.

## 9. Sound

- The voice runs dry and close, with pauses cut out.
- A continuous low bed sits under the voice (the audio never drops below -50 dB for long).
- Pops, ticks and pushes would suit soft UI sounds and a short whoosh. They were not measured, so keep them subtle.

## 10. How to build it in HyperFrames

| Need | Approach |
|---|---|
| Gradient panel | A `div` with two stacked backgrounds: a `linear-gradient` between the panel's two tones, and a large blurred `radial-gradient` glow spot whose position is tweened slowly with `sine.inOut` |
| Panel colour change | Two panel layers; crossfade the top one's opacity over 2 to 3 frames on the beat |
| Diagonal stripes | `repeating-linear-gradient(45deg, …)` at low contrast, with `background-position` tweened for drift |
| Framed inset | A rounded container with `border: 10px solid #fff`, `border-radius: 24px` and a soft `box-shadow`, over the outer backdrop gradient |
| Presenter split and corner card | The talking-head `<video>` inside an `overflow: hidden` container: left 40% for the split, or a bordered rounded rectangle in a corner for the corner card |
| Push transition | Tween the incoming layer's `x` from 100% to 0 over 0.22 s on `expo.out` while the outgoing layer moves to −30%. Add a 12 px coloured bar on its leading edge |
| Word-by-word headline | Split the headline into word spans; for each, `fromTo` `{opacity:0, filter:'blur(12px)', y:8}` to clear at `W("word")`, 0.17 s, `power3.out` |
| Card deal | `from` `{y: 600, rotation: gsap.utils.random(-12, 12), opacity: 0}` with `back.out(1.4)`, 0.35 s, each at the word that names it |
| Letter tiles | One `div` per letter; `from` `{scale: 0, rotation: random(-20, 20)}` to a final small random tilt, `back.out(2)`, staggered 0.08 s. Seed the randomness so renders are deterministic |
| Stickers and badges | Absolutely positioned elements; pop with `scale` from 0.6 and `back.out(1.8)`, exit with `filter: blur(8px)` and opacity |
| Re-layout | GSAP Flip: record positions, change the layout, then `Flip.from` with `power2.inOut`, 0.4 s |
| Mock windows | Plain HTML and CSS with inline SVG icons; loops (progress bars, mini game) driven by the same seek-safe timeline |
| Eyebrow chip | A pill with monospace caps; `from` `{x: -300, y: -80, rotation: -10, filter: 'blur(6px)'}` with `expo.out`, 0.3 s |

## 11. What not to copy

This spec captures a visual grammar, not his assets. Don't reuse his footage, set, graphics, icons, sponsor cards or music, and don't use his name or likeness to promote anything. Product marks that appear in his videos (the Claude asterisk, Opus labels, Mobbin, sponsor logos) belong to their owners. Show a product's mark only when the piece is about that product.
