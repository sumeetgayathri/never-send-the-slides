# zen-deck

A Claude Code skill that turns a talk script, transcript or SRT subtitle file
into a cinematic deck in the Presentation Zen style (Garr Reynolds, Nancy
Duarte): one idea per slide, big visuals, almost no text. It styles the deck
with **your** brand, from whatever style guide you have. It produces either:

- a **PowerPoint** deck (`.pptx`) with Morph on every slide, or
- an **Apple Keynote** deck (`.key`) with Magic Move on every slide and native
  Keynote builds such as Line Draw, Drop, Pop and Keyboard.

Click builds are timed to the words of the talk, and the speaker notes tell
the presenter what to say, when to click and how to deliver each slide.

## Install

Unzip the skill into your Claude Code skills folder:

```bash
mkdir -p ~/.claude/skills
unzip zen-deck.skill -d ~/.claude/skills/
```

You should end up with `~/.claude/skills/zen-deck/SKILL.md`. Start a new
Claude Code session and the skill is picked up automatically.

## Prerequisites

- **Node.js** 18 or newer. The skill installs its npm packages (pptxgenjs,
  sharp, jszip, react-icons) into each deck folder.
- **Python 3 with fontTools** (`pip3 install fonttools`). PowerPoint on macOS
  can't reliably use variable fonts, so the skill checks your brand fonts and,
  with your permission, installs static versions of them (fetching free
  families from Google Fonts). Without them, text falls back to Calibri.
- **Microsoft PowerPoint** for the best preview and checks of `.pptx` decks
  (LibreOffice works as an approximate fallback), plus `poppler` (pdftoppm)
  and `ffmpeg`, for example from Homebrew.
- **For Keynote decks:** macOS with Keynote installed, and Accessibility
  permission for the app running Claude Code (System Settings > Privacy &
  Security > Accessibility), because the native build effects are applied by
  scripting Keynote's interface. Don't use Keynote while that runs.

## Supplying a style guide

Give Claude your brand in any form:

- a brand guidelines PDF or markdown file
- your website's URL (it reads the CSS colours and fonts)
- a list of colours and fonts, such as "navy #0E2A47, coral #E4572E, teal
  #17BEBB, mustard #FFC914; headings in Playfair Display, body in Source Sans 3"
- an existing deck or a `.pptx`/`.potx` template to extract from
- an installed design-system or brand skill, by name
- your logo as a PNG (and a white version for dark slides, if you have one)

Claude turns it into a small `theme.json` beside your deck (palette roles,
heading and body fonts, logo and where it may appear, copy rules such as
sentence case or banned words, and minimum sizes) and tells you what it had
to guess. Edit `theme.json` and re-run the deck script to restyle the whole
deck. No style guide? Say so, and Claude offers a tasteful neutral default
(warm paper, charcoal emphasis slides, Source Serif 4 and Inter).

## Sample prompt

> Here's the SRT for my 5-minute talk, `~/talks/listening/talk.srt`. Use our
> brand guide, `~/brand/guidelines.pdf`, and the logo in `~/brand/logo.png`.
> Make me a Presentation Zen deck that follows the talk, in PowerPoint.

Claude will ask whether you want PowerPoint or Keynote (if you didn't say)
and which style guide to follow (if you didn't give one), then build the
theme, plan the slides in `PLAN.md`, build the deck with a script in
`deck/deck.js` and show you contact sheets of the result. Re-run
`node deck/deck.js` to regenerate the deck after changes.

## What's inside

- `SKILL.md`: the workflow Claude follows.
- `scripts/zen.js`: the deck library (theme loading, shapes, motifs, Morph,
  builds, notes). `scripts/setup.sh` prepares a deck folder and checks fonts
  (`scripts/fonts.py`); `scripts/qa.sh` renders and checks decks.
- `scripts/keynote/`: import into Keynote, notes, native effects and checks.
- `themes/default.json`: the neutral default theme.
- `references/`: the theme guide (schema and how to extract a theme from a
  PDF, website or template), animation patterns, the Keynote guide and a
  complete worked example deck that runs with any theme.

## Licence

MIT for the code and `SKILL.md`. CC BY 4.0 for the written guides. Read `LICENSE` in this folder, and `NOTICE.md` in the [repository](https://github.com/sumeetgayathri/never-send-the-slides) for details.
