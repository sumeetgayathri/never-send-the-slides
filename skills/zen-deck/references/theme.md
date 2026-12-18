# Themes: turning a style guide into `theme.json`

A theme is one small JSON file saved in the user's project, beside `PLAN.md`.
`zen.js` reads it (`createDeck({ theme: "../theme.json" })`), `setup.sh`
checks its fonts, and `node zen.js theme theme.json` prints how the deck will
see it. Everything brand-specific lives here; deck scripts use only role
names (`C.accent1`, `C.dark`, `HF`), so a new theme restyles a deck without
touching it.

## Contents
1. Schema
2. Palette roles and how to fill them
3. Fonts and weights
4. Logo
5. Copy rules and sizes
6. Extracting a theme from a style guide (PDF, website, pptx or potx template, colour list, brand skill, existing deck)
7. Checking the theme

## 1. Schema

```json
{
  "name": "Acme",
  "source": "Acme brand guidelines v3 (PDF), pages 12-18",
  "colors": {
    "bg": "#F7F5F0",
    "bgAlt": "#FFFFFF",
    "dark": "#0E2A47",
    "text": "#111111",
    "ink": "#1E2A35",
    "muted": "#5C6873",
    "onDark": "#FFFFFF",
    "onDarkMuted": "#A8B8C8",
    "rule": "#D2CEC6",
    "track": "#E0DCD4",
    "card": "#ECE8E1",
    "surface": "#FFFFFF",
    "device": "#1E2A35",
    "accents": ["#E4572E", "#17BEBB", "#FFC914", "#76B041", "#6A4C93"]
  },
  "fonts": {
    "heading": { "family": "Playfair Display", "weight": 700 },
    "body": { "family": "Source Sans 3", "weights": [400, 600] }
  },
  "logo": { "path": "brand/logo.png", "darkPath": "brand/logo-white.png", "on": ["bg", "bgAlt"], "width": 2.2 },
  "copy": {
    "case": "sentence",
    "headlineFullStop": false,
    "bannedWords": ["synergy"],
    "bannedCharacters": ["—"],
    "notes": ["Write 'per cent', not '%'"]
  },
  "sizes": { "minText": 13, "minHeadline": 32, "margin": 0.8 }
}
```

Only `colors.bg`, `colors.dark`, `colors.text`, `colors.muted`, four or more
`colors.accents` and `fonts` really matter. Anything left out falls back to
the default theme (`themes/default.json`) or is derived (below). Colours take
`#RRGGBB`, `RRGGBB` or `#RGB`. Paths are relative to `theme.json`.

## 2. Palette roles and how to fill them

| Role | Used for | If the guide doesn't say |
|---|---|---|
| `bg` | default slide background | the guide's lightest neutral, or off-white; plain white is fine |
| `bgAlt` | second light background (photo slides, variety) | `#FFFFFF` |
| `dark` | emphasis slides (statements, turns) | the guide's darkest brand colour (navy, forest, charcoal); never pure black unless the brand is black |
| `text` | headlines and body on light backgrounds | the guide's text colour, else near-black |
| `ink` | labels inside pills, chips, cards | `text`, or a slightly softer dark |
| `muted` | subtitles, axis labels, captions | a mid grey with at least 4.5:1 contrast on `bg` |
| `onDark` | text on `dark` | white, or the guide's light neutral |
| `onDarkMuted` | secondary text on `dark` | derived: `onDark` mixed 30% toward `dark` |
| `rule` | arrows, axes, divider lines | derived: `bg` mixed 18% toward `text` |
| `track` | empty dial segments, toggle off state | derived: 12% |
| `card` | browser frame chrome | derived: 8% |
| `surface` | card and pill fill | `#FFFFFF` |
| `device` | laptop and phone bezels | `ink` |
| `shadow` | drop shadows | `dark` |
| `accents` | shapes, lines, highlights, big numbers: 4 to 6 colours | the guide's secondary or accent palette, most important first |

Rules of thumb:
- **Accents carry meaning.** Order them by prominence: `accent1` is the
  signature colour (big numbers, kickers, pills), `accent2` the motif line.
  Fewer than five accents cycle (`accent6` repeats `accent1`).
- **Accents are for shapes first.** Many brand accents (yellows, light
  greens) fail contrast as text on a light background. `zen.js theme` reports
  each accent's contrast on `bg`; use those under 3:1 only for shapes and fills.
- **A dark-first brand** (dark slides by default) works: set `bg` to the dark
  colour and `dark` to an even darker or a saturated colour, and set `text`
  and `muted` to light colours. Text helpers pick light or dark text from the
  slide's background automatically.
- Don't invent colours the guide doesn't sanction. If it lists only three
  brand colours, use tints or shades of them (say so in `source`) rather than
  unrelated hues.

## 3. Fonts and weights

```json
"fonts": {
  "heading": { "family": "Roboto Slab", "weight": 700 },
  "body": { "family": "Work Sans", "weights": [400, 600] }
}
```

- `heading.weight` is the one weight used for headlines, statements, big
  numbers and step labels. `body.weights` is `[regular, bold]`: the first for
  running text, the last for labels, pills and anything `bold: true`.
- PowerPoint picks a face by family name plus a bold flag, so only weights
  400 and 700 live inside the family. Any other weight is its own family named
  `"<Family> <WeightName>"`, for example 600 → `"Work Sans SemiBold"`, 800 →
  `"Montserrat ExtraBold"`. That is how static font files and `setup.sh`'s
  instances are named. If an installed font uses another name, map it:
  `"faces": { "600": "Acme Sans Semibold" }`.
- PowerPoint on macOS can't reliably use variable fonts, even at the default
  weight. `setup.sh` checks every face; `--install-fonts` cuts static
  instances from an installed variable font with fontTools and fetches the
  family from Google Fonts when it isn't installed. Brand fonts that aren't
  free must come from the user. Ask before installing anything.
- If the brand font isn't available at all, pick the closest free Google
  font (similar classification, x-height and width), note it in `source`, and
  tell the user.
- One family for both is fine: set the same `family` on both, with a heavier
  heading weight.
- Headline widths vary a lot between fonts. After switching fonts, check that
  headlines beside a badge still fit on one line at 36pt.

## 4. Logo

```json
"logo": { "path": "logo.png", "darkPath": "logo-white.png", "on": ["bg", "bgAlt"], "width": 2.2 }
```

- `path`: a PNG (transparent background) or JPEG. `logo(s)` reads its aspect
  ratio; set `ratio` (width / height) for other formats.
- `on`: the backgrounds the guide allows the logo on, as role names (`bg`,
  `bgAlt`, `dark`) or hex colours. On any other background `logo()` uses
  `darkPath` if the slide is dark, otherwise skips the logo with a warning.
- `darkPath`: the reversed (white or light) logo for dark backgrounds, if the
  guide provides one.
- `width`: default width in inches. Respect the guide's clear space: keep it
  at least the margin from the slide edges.
- `"logo": null` means no logo; `logo()` then does nothing.
- Use the logo on the cover and the closing slide only (the Presentation Zen
  rule), unless the guide demands more.

## 5. Copy rules and sizes

```json
"copy": { "case": "sentence", "headlineFullStop": false, "bannedWords": [], "bannedCharacters": ["—"], "notes": [] },
"sizes": { "minText": 13, "minHeadline": 32, "margin": 0.8 }
```

- `case`: `"sentence"` warns about Title Case headlines; `"title"` or
  `"any"` turns that check off.
- `headlineFullStop: false` warns about a full stop ending a one-sentence
  headline. Deliberate two-sentence statements ("Small. Then smaller.") pass.
- `bannedWords` and `bannedCharacters` are checked in every text on every
  slide (whole words, case-insensitive). Put the guide's banned words here,
  and characters such as em dashes or ampersands if it bans them.
- `notes`: anything else from the guide's voice rules that you must apply by
  hand when writing slide copy (spelling, numbers, product names). Read them
  before writing copy.
- `sizes`: minimum body text and headline sizes in points and the slide
  margin in inches. `deck.write()` warns below the minimums; deck scripts use
  `deck.MARGIN`.

## 6. Extracting a theme from a style guide

Always record where each value came from in `source`, and tell the user what
you guessed.

**A brand guide PDF.** Read the colour and typography pages (the Read tool
with `pages`, or `pdftotext -layout guide.pdf -`). Look for HEX values first;
convert RGB (`rgb(14, 42, 71)` → `#0E2A47`) and, as a last resort, CMYK
(`R = 255 × (1 − C) × (1 − K)`, likewise G from M and B from Y; CMYK
conversions are approximate, so prefer any HEX or RGB the guide gives).
Typography pages name the families and weights. For the logo, ask the user
for a PNG; otherwise extract it with `pdfimages -png -f <page> -l <page>
guide.pdf logo` or render the page with `pdftoppm -png -r 300` and crop it
with sharp. Look at it before using it. Copy rules usually sit in a "voice"
or "writing" section.

**A website.** Fetch the home page and its stylesheets, then read the CSS:
```bash
curl -sL https://example.com -o site.html
grep -oE 'href="[^"]+\.css[^"]*"' site.html            # stylesheets to fetch
grep -ohE -- '--[a-z0-9-]*(color|colour|brand|primary|accent)[a-z0-9-]*:\s*#[0-9a-fA-F]{3,8}' site.html *.css | sort | uniq -c | sort -rn | head -30
grep -ohE '#[0-9a-fA-F]{6}\b' site.html *.css | tr a-f A-F | sort | uniq -c | sort -rn | head -20
grep -ohE 'font-family:[^;}]+' site.html *.css | sort | uniq -c | sort -rn | head
grep -oE 'fonts.googleapis.com/css2?\?family=[^"&]+' site.html
```
CSS custom properties (`--color-primary`, `--brand-…`) are the most reliable
source; frequency counts help rank the rest. Body text colour and background
come from the `body` rule. The logo is usually an SVG or PNG in the header:
download it, and convert an SVG to PNG with sharp at 4× size. A page fetch
tool (WebFetch, a scraper) works too; for a site that renders with
JavaScript, ask for a screenshot or a brand page instead.

**A pptx or potx template, or an existing deck.** The theme part has the
official palette and fonts:
```bash
mkdir t && unzip -q -o template.pptx -d t
python3 - t/ppt/theme/theme1.xml <<'PY'
import re, sys
x = open(sys.argv[1], encoding="utf8").read()
for k in ["dk1", "lt1", "dk2", "lt2", "accent1", "accent2", "accent3", "accent4", "accent5", "accent6"]:
    m = re.search(rf"<a:{k}>.*?(?:srgbClr val|lastClr)=\"([0-9A-Fa-f]{{6}})\"", x, re.S)
    print(k, m and m.group(1))
for k in ["majorFont", "minorFont"]:
    m = re.search(rf"<a:{k}>\s*<a:latin typeface=\"([^\"]+)\"", x)
    print(k, m and m.group(1))
PY
ls -S t/ppt/media | head          # logos and backgrounds used by the masters
```
Map `dk2` or the darkest accent to `dark`, `lt1`/`lt2` to `bg`/`bgAlt`,
`dk1` to `text`, `accent1..6` to `accents` (drop near-duplicates and
near-neutrals), `majorFont` to the heading and `minorFont` to the body. Find
the logo in `ppt/media` (it is referenced from `ppt/slideMasters` or
`ppt/slideLayouts`). Render a few slides of an existing deck with `qa.sh` to
see which colours it actually uses most.

**A list of colours and fonts.** Assign roles with the table in section 2:
the darkest saturated colour is `dark`, the lightest neutral is `bg`, the
rest are accents in the order given. Ask only if the list has no dark colour
suitable for emphasis slides.

**A named design-system or brand skill.** Read that skill's colour,
typography, logo and writing sections and extract them as for a PDF. Its
logo files are often bundled with it; reference them by absolute path, or
copy them beside `theme.json`.

**No style guide.** Offer `themes/default.json` (warm paper `bg`, charcoal
`dark`, five muted accents, Source Serif 4 headlines and Inter body). Copy it
beside the deck as `theme.json` so the user can edit it.

## 7. Checking the theme

```bash
node ~/.claude/skills/zen-deck/scripts/zen.js theme theme.json
python3 ~/.claude/skills/zen-deck/scripts/fonts.py theme.json
```

The first prints every palette role, the font faces PowerPoint will be asked
for, the logo rules and the contrast of each text pair. Fix anything under
4.5:1 for `text`/`muted` on `bg` and `onDark` on `dark`. The second reports
each font face as ok, variable-only or missing. Then build
`references/example-ship-smaller.js` once with the theme and look at the
contact sheets: it puts the theme on every kind of slide.
