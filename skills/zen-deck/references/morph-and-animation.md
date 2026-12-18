# Morph and animation patterns

How to make PowerPoint carry the story cinematically while the speaker stays in
control of the pace. Read this while planning the slide list, before writing
the deck script.

## Contents
1. How Morph pairs objects
2. Morph patterns that work
3. Choosing click builds and effects
4. Speaker notes that let someone deliver it cold
5. Gotchas found the hard way

## 1. How Morph pairs objects

`zen.js` puts a Morph transition on every slide. PowerPoint pairs objects on
consecutive slides by name. A name that starts with `!!` forces the pairing,
even between different shape types or different text. Paired objects animate
position, size, rotation, colour, transparency, crop and geometry. Unpaired
objects fade out (old slide) or fade in (new slide).

So continuity is a naming decision. Give a persistent object the same `!!name`
on every slide where it appears, and give one-off objects plain names. Every
slide already has a `!!bg` rectangle, so a background colour change (`C.bg`
to the theme's dark background, `C.dark`, for an emphasis slide) morphs
smoothly.

Two objects with the same `!!name` on one slide confuse the pairing, and the
build warns about it.

## 2. Morph patterns that work

Pick one or two motifs that come from the subject and keep them alive across
the talk. Morph rewards a few persistent objects far more than many decorated
slides.

- **Motif line** (`deck.signal`): one line reshapes to match the argument, e.g.
  spikes (annual survey) to dashed average (the trend you miss) to steady
  pulse (continuous listening) to J-curve (worse before better). Every kind
  uses the same point count, so Morph reshapes cleanly. Pass a function
  `u => v` for a custom curve.
- **Hero to badge**: a big labelled circle introduces a concept (`!!ask`), then
  shrinks into the top-left badge (`deck.badge`) on the detail slides, so the
  audience always knows which part of the story they are in. Swap emphasis
  between two concepts by growing one and shrinking the other to a faint
  corner circle (transparency 65).
- **Numbered sections**: show 1, 2, 3 circles on a "what changes" slide, then
  each becomes the badge for its section (`!!n1`, `!!n2`, `!!n3`).
- **Tiles to chips to orbit** (`deck.tile`, layout `tile` or `chip`): the same
  names in different layouts, so a row of tiles slides into a column of chips,
  then into a ring around a hub (often the hub is the earlier hero circle).
- **Scrolling screenshot** (`deck.laptop`, `deck.phone`): two consecutive
  slides with different `scrollY`, and Morph animates the crop so the page
  scrolls. Tell the speaker to advance mid-sentence.
- **Switches and bars**: `toggle` with `on` flipped between slides slides
  the knob; `bars` with new values grows or shrinks the bars in place. Both
  read instantly as before and after.
- **Custom paths**: `path` resamples any polyline to a fixed point count, so a
  long branch can morph into short daily branches, or a route into a loop.
- **Diagram state change**: the same dial, chart or grid on consecutive slides
  with one thing changed (a segment popped, a colour shifted, a marker
  added). Morph turns slide changes into "the diagram moving".
- **Headline cross-morph**: headlines share `!!head`, so they glide and
  cross-fade instead of popping. Emphasis lines share `!!statement`.
- **Bookends**: the closing slide reuses the cover's objects (`!!title`,
  `!!signal`, `!!logo`) so the end visibly answers the opening.

## 3. Choosing click builds and effects

Slides advance the big ideas; click builds advance the small ones. Use a build
when the speaker lists things quickly, reveals a punchline or a number, or
walks through steps. One click per spoken item, triggered on the word that
names it. Builds hand the speaker control of when knowledge arrives, so the
audience never reads ahead.

Effects (`fx`), and when each earns its place:

| fx | Use for |
|---|---|
| `fade` | the default; anything that should simply arrive |
| `rise` | text lines, cards, list items (a small float up feels like "next point") |
| `zoom` | icons, circles, badges, big numbers (lands with weight) |
| `wipe-left/right/up/down` | arrows, lines, bars, timelines (reads as being drawn) |
| `appear` | when it must land exactly on a word, with no easing |
| `pulse` | emphasis on something already visible ("this one") |
| `out` | clear something away before the next idea |

Combining items inside one click:
- Items start together with the click. `delay` (ms) offsets them from the
  click, so `delay: column * 40` sweeps a grid left to right in about a second.
- `after: true` waits until everything before it has finished, so one click
  can play a tiny sequence: arrow wipes in, then the next step zooms, then its
  label rises.
- Keep a click's whole sequence under about 1.5 s. Longer and the speaker
  waits on the slide.
- A single click can reveal hundreds of shapes (a 400-square grid works),
  but individually staggered items get slow to author and to play past about
  60. Group them, or reveal the field with one effect.
- Never give an entrance build to a `!!` object that is Morph-paired with the
  previous slide. The entrance hides the object until the click, so it pops
  instead of morphing. Give the revealed copy a plain name, or let Morph alone
  bring it in.

Restraint matters more than variety. Use one effect family per slide type,
and repeat the same effect for parallel items.

## 4. Speaker notes that let someone deliver it cold

Every slide's notes are generated in this order:

- `WHY THIS SLIDE`: the one idea, so the speaker can ad-lib if they lose the
  words. Set `why` on every key slide.
- `SAY`: the exact lines, with timecodes when the input is an SRT. Comes from
  `from`/`to`, or set `say` explicitly.
- `CLICKS (n)`: each click, the words that trigger it, and what appears. Write
  `on` as the quoted trigger phrase and `what` as a few words.
- `ADVANCE`: the reminder that the next click changes slide.
- `DELIVERY`: concrete coaching, not platitudes. For example: where to pause
  and for how long, which word to stress, when to look up, when to slow down,
  what to point at, and when to advance mid-sentence (scrolls, reveals).

Good delivery notes come from the script's own rhythm. Mark the thesis line
for a slow delivery and a pause. Mark lists for one click per item. Mark asks
for lower pace and eye contact. Mark numbers for a beat of silence after them.

## 5. Gotchas found the hard way

- **Text inside shapes** must use `addText(..., { shape })`. Text passed to
  `addShape` is silently dropped. The `circle`, `pill` and `badge` helpers
  handle this.
- **Fonts**: PowerPoint on macOS cannot reliably use variable fonts, so text
  falls back to Calibri without warning. `setup.sh` checks the theme's fonts
  and, with `--install-fonts`, installs static instances. `qa.sh` prints the
  fonts PowerPoint actually used, so check that the theme's faces are there
  and Calibri isn't. If the deck goes to people without the fonts, tell the
  user to turn on PowerPoint → Preferences → Save → Embed fonts.
- **Fonts differ in width**: a wide slab or display face fits far fewer
  characters than Calibri. Headlines beside a badge fit roughly 45 to 55
  characters at 36pt, depending on the font. Shorten the copy rather than
  shrinking below the theme's minimum headline size.
- **Click builds survive PowerPoint**: an AppleScript count of
  `main sequence` returns 0 even when they work. Verify with the
  `qa.sh --movie` export instead.
- **The PDF export shows every build at its end state.** Overlaps you see
  there may only be momentary, but stacked final states must still look right.
- **Photos under text**: pre-fade one side with `deck.fadePhoto(...)`, toward
  `C.bg` (the default) for dark text or toward the dark background
  (`{ color: "#" + C.dark }`) for light text. Then keep text on the faded side,
  and give that slide the same `bg` so text colours pick correctly.
- **The logo** goes only where the theme allows it (`logo.on`); `logo()`
  enforces that and swaps in the dark-background variant when the theme has
  one.
