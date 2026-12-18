---
name: zen-deck
description: Turn a talk script, transcript or SRT/subtitle file into a cinematic PowerPoint (Morph) or Apple Keynote (Magic Move) deck in the Garr Reynolds / Presentation Zen and Nancy Duarte style, styled with the user's own brand or style guide (a brand PDF, a website, a list of colours and fonts, an existing deck or template) or a tasteful neutral default. One idea per slide, big visuals, almost no text, Morph or Magic Move on every slide, speaker-controlled click builds timed to the words and speaker notes that tell the presenter what to say, when to click and how to deliver it. Use this whenever someone has a script, transcript, voiceover, talking-head SRT or speech and wants slides, a deck, a keynote-style presentation, a Keynote file, Magic Move, "a PowerPoint that follows my talk" or "slides for my talk in our brand", even if they don't say "Presentation Zen" or "Morph". Prefer it over bullet-point templates when the user wants visual, story-driven slides rather than a document deck.
---

# Presentation Zen decks from a script or SRT

You produce a `.pptx` (PowerPoint, Morph) or a `.key` (Keynote, Magic Move)
whose slides move in step with a speaker's words, in the user's brand. The
narration drives everything. Each beat of the script gets one clear visual
idea, Morph carries objects from slide to slide, and click builds let the
speaker reveal each point on the word that names it. The notes make the deck
deliverable by someone who has never seen it.

The style comes from Garr Reynolds and Nancy Duarte:
- **Signal over noise:** one idea per slide; cut every word the speaker says
  aloud anyway.
- **Picture superiority:** a diagram, photo or big number beats a sentence.
- **Empty space is design.**
- **Contrast "what is" with "what could be":** show the old way, then the new
  way.
- **Build to a call to action**, and bookend the end with the opening.

No bullet lists, no footers, no agenda slides, no logo on every slide.

The look comes from a **theme**: one small `theme.json` beside the deck that
holds the palette roles, fonts, logo, copy rules and minimum sizes. The deck
library reads it, so the same deck script works in any brand.

## Workflow

### 1. Gather inputs

You need:
- The narration: an `.srt` (timed), or a script as text or `.md` (one cue per
  line or sentence).
- A **style guide**, in any form: a brand guide PDF or markdown, a website
  URL, a list of colours and fonts, an existing deck or `.pptx`/`.potx`
  template, or an installed design-system or brand skill.
- Any assets the user has: logos, headshots, screenshots, product images.
- Who the audience is.

Ask at most two things, in one message, and only what the user hasn't
already said:
1. **PowerPoint (`.pptx`, Morph) or Keynote (`.key`, Magic Move)?** Offer
   Keynote only on macOS with Keynote installed
   (`[ -d /Applications/Keynote.app ]`); otherwise say PowerPoint is the only
   option and don't ask.
2. **Which style guide or brand should it follow?** If they have none, offer
   the neutral default (`themes/default.json`: warm paper, charcoal emphasis,
   Source Serif 4 and Inter).

Beyond that, don't interrogate the user. Infer the audience and purpose from
the script, state your assumptions, and go.

**Make the theme.** Read `references/theme.md`, then turn the style guide
into `theme.json` in the user's project (beside `PLAN.md`; the deck script
lives in `deck/` and points at `../theme.json`). Extract only what the guide
states; derive the rest with the rules in `theme.md`. Check it:
```bash
node ~/.claude/skills/zen-deck/scripts/zen.js theme path/to/theme.json   # palette roles, fonts, contrast
```
Tell the user in one or two lines which colours, fonts and logo you took and
anything you had to guess. If the guide is a named brand skill, read that
skill and extract from it the same way.

Read the narration as numbered cues to plan against:
```bash
node ~/.claude/skills/zen-deck/scripts/zen.js cues "path/to/talk.srt"
```

Match the script's spelling (British or US) on every slide, unless the
theme's copy rules say otherwise.

### 2. Find the story before designing slides

Write down:
- The thesis in one sentence.
- The "what is / what could be" contrast.
- The turn (the moment the talk pivots).
- The emphasis lines: the sentences the speaker would underline.
- The ask at the end.

Emphasis lines get full-bleed statement slides, either on the theme's dark
background (`bg: C.dark`) or on a photo. Everything else hangs off these.

### 3. Plan the slide list (save it as `PLAN.md` beside the deck)

One row per slide:

| # | Starts at cue | Idea (one line) | Visual | Persistent `!!` objects | Click builds: trigger words → effect | Delivery note |

Guidance:
- **Pace with the voice:**
  - A recorded or timed talk usually needs a new slide every 5 to 10 seconds
    of speech. A five-minute talk is about 35 to 45 slides.
  - A live talk can sit longer per slide, but still give each new idea a new
    slide.
  - Don't change slides mid-sentence unless it's a deliberate reveal.
- **Choose one or two motifs from the subject** that Morph can keep alive, for
  example a signal line, a hero circle that becomes a section badge, numbered
  section circles, tiles that become chips and then an orbit, or a dial or
  chart that changes state. Read `references/morph-and-animation.md` now; it
  lists the patterns, the effect menu and when each effect fits.
- **Use builds where the speaker lists or reveals.** Put one click on each
  item, triggered on the word that names it. Slides carry the big ideas;
  builds carry the small ones.
- **Draw diagrams when they clarify:** timelines, before/after, cycles,
  processes, big numbers with a scale, dot grids for "some to all".
- **Use the user's real assets wherever the script names a thing** (product
  logos, people's faces, real screenshots in laptop or phone frames).
- **Use photos only for metaphor moments:** a loudspeaker for "one loud
  survey", scaffolding for "years to build". Avoid generic stock people.
  - To find one, run WebSearch restricted to `unsplash.com`.
  - Take the photo ID from the URL, then download it with
    `curl -s -A "Mozilla/5.0" -o /dev/null -w "%{redirect_url}" "https://unsplash.com/photos/<id>/download?force=true"`.
  - Fetch that redirect URL with `?w=2400&q=85&fm=jpg`.
  - Look at every photo before using it, and pre-fade the side where the text
    goes (`deck.fadePhoto`).
- **Use the theme's accents with meaning:** one accent per concept, kept
  consistent across the deck (the theme's order is only a default).

If the user asked to approve a plan first, stop and show it. Otherwise keep
going and offer changes at the end.

### 4. Set up and build

```bash
bash ~/.claude/skills/zen-deck/scripts/setup.sh deck ../theme.json   # node deps + font check
```

`setup.sh` installs the npm packages into `deck/` and checks that every font
weight the theme uses is installed as a static face. PowerPoint on macOS
can't reliably use variable fonts: text set in one silently falls back to
Calibri. When a face is missing, ask the user before installing fonts, then
re-run with `--install-fonts`: it cuts static instances from an installed
variable font with fontTools, or fetches the family from Google Fonts first.
A font that isn't on Google Fonts must be installed by the user. Restart
PowerPoint (and Keynote) after installing fonts.

Write `deck/deck.js` using the library, run it from `deck/`, and output to
the user's project, for example `out/<Name>.pptx`. Start by reading
`references/example-ship-smaller.js`. It is a complete 22-slide deck built
from a short script (`references/example-talk.txt`) that runs with any
theme and shows every pattern in use; run it once in a new theme to see the
theme on every kind of slide.

```js
const path = require("path");
const zen = require(path.join(process.env.HOME, ".claude/skills/zen-deck/scripts/zen.js"));

(async () => {
const deck = zen.createDeck({ title: "…", author: "…", narration: "../talk.srt", theme: "../theme.json" });
const { W, H, MARGIN, C } = deck;          // palette roles and margin from the theme

let s = deck.slide({
  from: 19, to: 28,                         // seconds (SRT) or cue indices (script)
  why: "Acknowledge the old way before critiquing it",
  builds: [
    { on: '"cumbersome to administer"', what: "first critique", items: [{ n: "tag-0", fx: "zoom" }] },
    { on: '"too infrequent"', items: [{ n: "tag-1", fx: "zoom" }] },
  ],
  delivery: ['Say "useful" generously; the "but" is the turn'],
});
deck.signal(s, "annual", { x: MARGIN, y: 2.4, w: W - 2 * MARGIN, h: 3.6, color: C.accent1 });
deck.head(s, "Useful, but…", { x: MARGIN, y: 0.7, w: 11.5, h: 0.9 });
deck.pill(s, "Cumbersome to administer", { x: 2.75, y: 3.6, w: 3.2, name: "tag-0" });
deck.pill(s, "Too infrequent", { x: 7.35, y: 3.6, w: 3.2, name: "tag-1" });
await deck.write("../out/Talk.pptx");
})();
```

**Keynote:** author the same way, then read `references/keynote.md`. Pass
`keynote: true` to `createDeck`, add `kfx: "Drop"` (any Keynote build effect)
to build items that deserve a native effect, and `match: "By Word"` to a slide
whose Magic Move out should rearrange words. `deck.write()` then also writes
`out/<Name>.keynote.json`, which the Keynote scripts read. Decks without these
build exactly as before.

For a plain script, cues are sentences, numbered from 0. The `cues` command
prints the numbers. Use `say` only when a slide needs words that aren't in
the narration.

Build items can end in `*` to take a shape and all its parts. For example,
`"aim-0*"` covers `aim-0`, `aim-0-ic` and `aim-0-t`. Don't put an entrance
build on a `!!` object that is Morph-paired with the previous slide: it would
pop in instead of morphing. The build warns when this happens.

Library quick reference (`scripts/zen.js`; units are inches on a 13.333 × 7.5 canvas):

| Helper | What it gives you |
|---|---|
| `slide({ bg, from, to, say, builds, why, delivery, match })` | Slide with `!!bg`, Morph and structured notes. `bg` defaults to `C.bg`; `C.dark` for emphasis |
| `builds(s, groups)` / `addToBuild(s, i, ...items)` | Set builds after the shapes exist (for generated shapes) |
| `head`, `statement`, `kicker`, `text` | Headline in the heading font (`!!head`), emphasis line (`!!statement`), small accent line above a headline (`!!kicker`), any text |
| `circle({ label })`, `pill`, `card`, `badge(s, name, label, color)` | Shapes; text inside shapes handled correctly. `BADGE_HEAD` is the headline box beside a badge |
| `signal(s, kind, box)` | Motif line: `pulse`, `annual`, `average`, `jcurve`, `rise`, `fall`, `flat` or a function |
| `path(s, points, box)` | Any polyline (branches, routes, arrows) resampled so different paths morph into each other |
| `toggle({ on, label })`, `bars(rows, box)` | Switch whose knob slides between slides; bar chart whose bars grow or shrink between slides |
| `iconImage`, `iconCircle({ ic })` | Remix icons (`react-icons/ri` names such as `RiTeamLine`) |
| `tile(s, src, { layout: "tile" \| "chip" })`, `tileNames(key)` | Logo or icon sources that morph between layouts |
| `laptop`, `phone`, `browser` | Device frames; change `scrollY` across slides to scroll |
| `dial`, `flow`, `bigNumber` | Year dial, icon process with arrows (returns build groups), stat slide |
| `photo`, `deck.fadePhoto`, `logo` | Full-bleed photo, side fade toward `C.bg` (or pass `color`), the theme's logo |

The theme supplies everything brand-specific:
- **Palette roles** on `C`: `bg`, `bgAlt`, `dark` (emphasis background),
  `text`, `ink`, `muted`, `onDark`, `onDarkMuted`, `rule`, `track`, `card`,
  `surface`, `device`, and `accent1`…`accent6` (also `C.accents`). Write deck
  scripts with these roles, never raw hex, so a theme change restyles the
  deck.
- **Text on dark slides** switches to `onDark`/`onDarkMuted` automatically
  unless you pass a colour. Circle labels and icons pick white or dark for
  contrast with their fill.
- **Fonts:** pass `fontFace: HF` for the heading font (at the theme's heading
  weight) or nothing for the body font; `bold: true` on body text gives the
  theme's bold body weight. `deck.fonts` has the resolved faces for raw
  `s.addText` calls.
- **Logo:** `logo(s)` places it only on the backgrounds the theme allows,
  switches to the theme's dark-background variant when there is one, and
  otherwise skips it with a warning. Use it on the cover and the closing
  slide, not on every slide.
- **Copy rules and minimum sizes:** `deck.write()` warns about banned words
  and characters, Title Case or full stops on headlines when the theme
  forbids them, and text below the theme's minimum sizes. It never edits copy;
  fix the deck script.

Keep text at the theme's minimum size or larger (13pt by default), headlines
at its minimum headline size (32pt by default), and margins at `MARGIN`.

### 5. Check it like the audience will see it

**Keynote:** run the PowerPoint check below on the pptx if PowerPoint is
installed, then follow `references/keynote.md` steps 3–6. In short
(`K=~/.claude/skills/zen-deck/scripts/keynote`):
```bash
bash $K/import.sh out/Talk.pptx out/Talk.key                       # Magic Move on every slide
osascript -l JavaScript $K/notes.js "Talk.key" out/Talk.keynote.json
osascript -l JavaScript $K/gui.js "Talk.key" apply out/Talk.keynote.json   # kfx effects
osascript -l JavaScript $K/gui.js "Talk.key" match out/Talk.keynote.json   # By Word slides
bash $K/qa.sh "Talk.key" qa-key [--movie]
```
`gui.js` needs Accessibility permission and drives Keynote's interface: tell
the user to keep their hands off Keynote while it runs (about 5 seconds per
build). Never touch Keynote documents you didn't create. Review
`qa-key/sheet-N.jpg` with the checklist below, and watch the movie once.

**PowerPoint:**

```bash
bash ~/.claude/skills/zen-deck/scripts/qa.sh out/Talk.pptx qa [--movie]
```

`qa.sh` runs the pptx validator if it can find it, then renders through
Microsoft PowerPoint when available, so you see the real fonts. It writes 2×2
contact sheets (`qa/sheet-N.jpg`) and prints the fonts used. If the theme's
fonts are missing from that list (or Calibri appears), run `setup.sh` again
and restart PowerPoint.

Look at every sheet fresh and check for:
- text that overflows or wraps awkwardly (a lone word on its own line)
- overlaps
- labels colliding with lines
- headlines at different heights on similar slides
- low contrast (an accent used for small text; `zen.js theme` lists which
  accents are safe for text)
- empty-looking slides
- anything off-brand: the logo where the theme doesn't allow it, colours
  outside the palette, copy-rule warnings from the build.

Fix the deck script and re-run. Use `--movie` once to watch the Morphs and
builds play. Look in particular at:
- staggered sweeps
- chained `after` sequences
- crop scrolls

### 6. Deliver

Give the user:
- the path to the deck
- the slide count and total number of clicks
- the motifs you used
- the theme you used and anything in it you had to guess
- any copy you invented that they should check
- the font note: every machine that presents the deck needs the theme's
  fonts installed as static faces (from `setup.sh`), or embedded fonts
  (PowerPoint > Preferences > Save > Embed fonts), or text falls back to
  Calibri. Keynote renders variable fonts fine, but the fonts must still be
  installed.
- for Keynote: the `.key` path, how many builds got Keynote effects, and that
  rebuilding re-runs the import and effects, so hand edits in Keynote are lost.

Point out that `deck/deck.js` regenerates the deck in seconds (the Keynote
effects take minutes to re-apply), and that editing `theme.json` restyles it.

If PowerPoint stops responding to automation (errors -9074 or "User
canceled"), it is usually showing a dialog, such as file recovery or a
permission prompt. Ask the user to dismiss it, or to quit PowerPoint, and then
retry. Don't keep relaunching it. Edits made
directly in PowerPoint won't flow back into the script.
