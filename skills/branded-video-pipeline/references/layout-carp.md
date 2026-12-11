# Layout craft: CARP, contrast and breathing room

Read this at the look check and write the result into `BUILD-KIT.md` (its "bar" section). These are layout rules for every style. They sit apart from the brand guidelines in `brand-kit.md`, which stay as they are.

CARP: Contrast, Alignment, Repetition, Proximity.

## Proximity: things that belong together sit together
- A number and the words it counts are one unit. "3" and "iterations of the process" sit about 24 px apart, centred on each other. If the gap is wider than the gap to any other element, the viewer reads two things.
- A label sits closest to what it names. An arrow or bracket joins them. Never leave a label nearer a neighbour than its own subject.
- Group by space: items in a group are closer to each other than to anything outside it. Two images shaped by one cause share a bracket; a third has its own.

## Alignment: every element shares an edge or a centre with something else
- Pick one left edge per scene (the 96 px margin) and hang the headline, chips, cards and rows from it.
- When a layout changes (a re-layout, a shrink to a top row), the elements must land on a shared edge and a shared centre line. Check the last state of every move, not only the first.
- Pairs that sit side by side (a year and a pill, two cards) share a vertical centre or a baseline.

## Repetition: the same job looks the same
- Same-role elements repeat one size, radius, shadow and tilt range across the film. Value labels read "Be curious", "Be courageous", "Be an awesome partner" in the same face, and look the same wherever they appear.

## Contrast: choose combinations that read
- Text and its ground reach at least 4.5:1 (3:1 for 64 px and larger). `npx hyperframes check` tests this; fix warnings by changing the colour pair, never by shrinking the text.
- Check every text and fill pair in your brand kit's `bannedPairs` (`brand/brand.json`). A pair under 3:1 never carries text, an underline or a fill. Put a neutral text colour on the mid-tone ground and let the accent carry a shape beside it.
- A stamp or ink mark uses your darkest brand colour on white and on the light neutral. Never a pale tint on a mid-tone.

## Breathing room
- Keep a safe margin of at least 96 px from the left and right edge of the frame or panel, and at least 80 px from the top and bottom. Nothing sits closer, not even in its first or last state (a card waiting off to the side counts).
- Leave at least 30 px between neighbouring cards or chips. Crowded rows get fewer, larger items, not smaller type.
- Where animals or cut-outs point at something, the thing pointed at sits clear of the hand: below it, with a gap, never on top of it.
