# BUILD-KIT.md: the brief every scene builder reads

The look check (`../SKILL.md` section 3b) writes `BUILD-KIT.md` in the project root once the look is approved. Each `bvp-scene-builder` reads it instead of the style menu, the full style spec, the brand files and whole framework skills. Keep it short: aim for 300 lines or fewer (about 6k tokens). Anything a builder needs goes in it, so that no builder has to go looking.

Write it from what the look check proved, not from the spec in general. Copy only what applies to this film.

## Sections, in this order

1. **The film in three lines.** Title, the big idea, runtime, aspect ratio, framework, style name.
2. **Look rules.** The style's motion grammar for this film: pace, how scenes change (cut, push, morph), easing curves, timings for the house moves, texture and finish. Take it from the spec, as proved by the approved scenes. Where the spec rules something out (for example "hard cuts only" or "near-static"), say so here: it overrides the generic bar.
3. **Brand rules that bite in this style.** The style's notes in `motion-styles.md` and your brand kit, resolved into exact tokens: the palette roles (which colour does what), fonts and weights with sizes, the hero accent and where it's allowed, and the logo file and end card. Add the cross-cutting rules (logo outside every effect, photo shapes) only as they apply here.
4. **The kit.** Every shared component, token file and motion helper, with its path, what it does and how to call it (one line each, with a minimal example for anything non-obvious). Builders use these instead of writing their own.
5. **Reference scenes.** The approved look-check scenes, with their paths and a line on what each one shows, and the structure each suits (for example "headline plus three items", "full-screen UI with one callout"). They are the standard to match, and `DESIGN-CARDS.md` anchors every Sonnet scene to one of them.
6. **The bar, for this style.** Include the layout rules from `layout-carp.md` (proximity, alignment, repetition, contrast, margins). Five to eight checks a scene must pass, phrased for this style (for example "every hero beat has three layers moving at different rates" in a layered style, or "one moving element at a time" in a calm one). Then the floors from `../SKILL.md` section 7 in this film's numbers: frame 0, something new every 2 to 4 s, how long each text holds, the brand type minimums, and labels after counters. Note any floor the style's spec overrides, and why. Say that builders run `node <skill>/references/taste-check.mjs <project> --scene <id>` on their scenes and clear its findings, or mark a deliberate break with `data-taste-ignore`.
7. **Timing source.** Where the word timings, the scene-to-timecode map and, with sound on, `audio/cues.json` live, or that timings are estimates to be retimed in coalesce. Builders land beats on these times and don't move a cue without saying so in their report.
8. **File rules.** Each builder writes only its own scene files; the kit, root composition and shared assets are read-only to builders.
9. **Known traps.** Anything the look check had to fix (a font that failed to load, a filter that broke determinism, a layout that collided with captions), so no builder repeats it.
