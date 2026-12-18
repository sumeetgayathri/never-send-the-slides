# Keynote decks (Magic Move)

The deck is authored with `zen.js` exactly as for PowerPoint. Keynote imports
the pptx, turns Morph into Magic Move and keeps every shape name. The scripts
in `scripts/keynote/` then write Keynote-worded presenter notes, swap chosen
builds for Keynote's richer effects and set word-matched Magic Moves.

## Contents
1. Prerequisites
2. Pipeline
3. Choosing Keynote effects
4. Magic Move matching
5. Gotchas

## 1. Prerequisites

- macOS with Keynote installed (`/Applications/Keynote.app`). Otherwise
  PowerPoint is the only option.
- **Accessibility permission** for the app that runs the commands (Terminal,
  iTerm, VS Code, the Claude app): System Settings > Privacy & Security >
  Accessibility. `gui.js` drives the Animate inspector through System Events
  and stops with a clear message if the permission is off. Screen Recording
  is not needed.
- The first AppleScript call may ask to let the terminal control Keynote and
  System Events. Allow both.
- Node and the deck folder from `setup.sh`, as for PowerPoint. Keynote renders
  variable fonts fine, but the theme's fonts must still be installed.

## 2. Pipeline

`K=~/.claude/skills/zen-deck/scripts/keynote`

1. **Author.** In `deck/deck.js`, pass `keynote: true` to `createDeck`. Add
   `kfx: "<Keynote effect>"` to any build item that deserves a Keynote effect,
   and `match: "By Word"` to a slide whose transition out should rearrange
   words. Everything else stays as in SKILL.md.
   ```js
   const deck = zen.createDeck({ title: "…", narration: "../talk.srt", theme: "../theme.json", keynote: true });
   let s = deck.slide({ from: 12, to: 19, builds: [
     { on: '"heretic"', what: "stamp drops", items: [{ n: "stamp", fx: "zoom", kfx: "Drop" }] },
     { on: '"the arc"', items: [{ n: "arc", fx: "wipe-right", kfx: "Line Draw" }] },
     { on: '"gone"', items: [{ n: "medal", fx: "out", kfx: "Dissolve" }] },  // exit -> Build Out
   ] });
   s = deck.slide({ from: 20, to: 24, match: "By Word" });   // Magic Move to the NEXT slide matches words
   ```
   `node deck.js` writes `out/Talk.pptx` and `out/Talk.keynote.json`, the
   sidecar. It holds the notes (worded for Magic Move, with the Keynote effect
   after each click), every `kfx` as `{ slide, click, name, effect, tab }`
   (`tab` is Build In, Build Out for `fx: "out"`, or Action for `pulse`), and
   the `match` list. `name*` items expand, so every matched shape gets the
   effect. PowerPoint ignores `kfx` and `match`; the pptx is byte-identical
   with or without them.
2. **QA the pptx first** with the normal `qa.sh` if PowerPoint is available.
   Layout problems are cheaper to fix before import.
3. **Import.**
   ```bash
   bash $K/import.sh out/Talk.pptx out/Talk.key        # optional 3rd arg: Magic Move seconds
   ```
   It opens a uniquely named copy of the pptx, saves it as `out/Talk.key`,
   sets Magic Move on every slide (duration from the sidecar's `morphMs`,
   default 1.1 s) and prints the document name (`Talk.key`). Re-running it
   closes and replaces only that same file.
4. **Notes.**
   ```bash
   osascript -l JavaScript $K/notes.js "Talk.key" out/Talk.keynote.json
   ```
   Keynote does import the pptx notes, but they say "Morph"; this replaces them.
5. **Effects and matches** (GUI scripting; hands off Keynote while it runs).
   ```bash
   osascript -l JavaScript $K/gui.js "Talk.key" apply out/Talk.keynote.json [from] [to]
   osascript -l JavaScript $K/gui.js "Talk.key" match out/Talk.keynote.json
   ```
   `apply` prints `ok`/`ERR` per build and a total. Re-run a slide range to
   retry failures. `gui.js "Talk.key" effects <slide> <name> [tab]` lists what
   Keynote offers for an object, and `probe` prints its current effect.
6. **QA in Keynote.**
   ```bash
   bash $K/qa.sh "Talk.key" qa-key --movie
   ```
   Exports slide images, 2×2 contact sheets (`qa-key/sheet-N.jpg`) and, with
   `--movie`, `qa-key/deck.m4v`, which plays every build and Magic Move.
   Watch the movie for the word-matched transitions and the swapped effects.
7. **Deliver** `out/Talk.key`. Rebuilding means re-running steps 1 and 3–6;
   edits made by hand in Keynote are lost on rebuild.

## 3. Choosing Keynote effects

Keynote offers different effects per object type: Line Draw only for lines
and paths, Keyboard and Blast only for text-capable shapes. Run `effects` when
unsure. The names must match the menu exactly.

| Effect | Fits | Tab |
|---|---|---|
| Fade and Move | default for text lines, tiles, captions | Build In |
| Pop | icons, badges, pills, small markers | Build In |
| Drop | stamps, verdicts, vote dots: something landing with weight | Build In |
| Line Draw | arcs, arrows, strike-throughs, links, underlines (anything drawn with `signal`/`path` or a line) | Build In |
| Keyboard | a key word typed letter by letter (Keynote's Typewriter) | Build In |
| Scale, Move In, Wipe, Iris | quiet alternatives to Pop and Fade and Move | Build In |
| Dissolve, Blur | quiet exits: decluttering, ideas fading away | Build Out |
| Sparkle, Shimmer | one celebratory word | Build In |
| Anvil | one word slammed down | Build In |
| Blast, Crumble, Vanish | one dramatic destruction | Build Out |

Restraint:
- Leave most builds on the imported effect (fade, zoom, wipe become Keynote
  equivalents). Use `kfx` where an effect adds meaning: drawing a line that
  means "connection" or "crossed out", a stamp that means "verdict".
- Keep one effect per job across the deck (all stamps Drop, all strikes Line
  Draw), so the audience learns the grammar.
- Bold effects (Sparkle, Anvil, Blast, Confetti, Flame, Fireworks) at most
  three times in a talk, on the emotional peaks.
- Match the PowerPoint `fx` to the intent too (`wipe-right` for a Line Draw,
  `out` for any Build Out), so the pptx still reads well.

## 4. Magic Move matching

- Magic Move pairs objects on consecutive slides by name, like Morph. zen.js
  `!!names` survive import, so the patterns in `morph-and-animation.md` carry
  over unchanged.
- The default match is by object. Text is moved as a block.
- **Match: By Word** moves identical words from one text box to the next, so
  "Many hands make light work" can rearrange into "Many hands make you work
  light". **By Character** does the same per letter (anagrams, a word
  morphing into another). Both need the two text objects to pair (same
  `!!name`, e.g. two `statement`s) and similar font and size.
- The setting belongs to the slide the transition leaves, so put `match` on
  the first slide of the pair.
- Use it once or twice per talk; a word rearrangement is a punchline.

## 5. Gotchas

- **No Typewriter** in recent Keynote (14.x): use Keyboard.
- **Only `gui.js` needs Accessibility.** `import.sh`, `notes.js` and `qa.sh`
  work without it; without it `import.sh` can't see Keynote's windows, so it
  treats the document appearing as the end of the import.
- **The pptx import occasionally fails** with an import-failure
  alert. `import.sh` dismisses it and retries up to three times; if all fail,
  quit Keynote (after the user has saved their own documents) and retry.
- **The navigator can open collapsed** after import. `gui.js` opens View >
  Navigator and the Object List itself.
- **Never touch other open Keynote documents.** Every script addresses the
  document by name, `import.sh` imports under a unique temporary name and
  refuses to overwrite a different open document with the same name, and
  `gui.js` raises the target window and checks it is frontmost before each
  build. Close only the documents you created.
- **Slide size is 960×540 pt** after import (16:9, same as the 13.333 × 7.5 in
  canvas). Don't change it in Keynote or positions shift.
- **Hands off while GUI scripting runs.** Clicking in Keynote, switching
  windows or opening a dialog makes builds fail or land on the wrong object.
  Tell the user before starting.
- **It takes a while:** about 5 seconds per build, so about 12 minutes for
  about 130 builds. Apply in slide ranges (`apply … 1 40`, `41 80`) so a
  failure costs little.
- If AppleScript says Keynote is busy or a call times out, Keynote is usually
  showing a dialog. Ask the user to dismiss it rather than relaunching.
