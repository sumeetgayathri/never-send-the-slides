# Quiet broadcast: a build specification

A restrained overlay style for a film that is mostly one person talking to camera. Runs 4 to 8 minutes; tuned for 5 to 6.

**Status:** original to this skill, not adapted from one reference film. Its principles come from broadcast and interview practice: graphics sit in negative space, stay short, and never cover the face. The timings are starting points to tune at the look check.

**Brand is kept out.** This spec sets layout, timing and motion only. Palette, fonts, logo files and type minimums come from `references/brand-kit.md`. Where this spec and the brand disagree, the brand wins.

## 1. The one idea

**The speaker is the show. Graphics are footnotes that earn their place.**

Every overlay does one job: name something, prove something, or mark where we are. If the speaker's words already carry the point, nothing appears. A viewer should finish the film remembering the person and the argument, not the graphics.

## 2. Speaker states

| State | Use | Share of runtime |
|---|---|---|
| **Full screen, clean** | Stories, opinions, emotional beats, direct asks | About 40% |
| **Full screen with overlay** | The working state: a graphic in negative space | About 45% |
| **Punch-in** (a 105 to 115% scale-up on the same footage) | Emphasis and pacing; replaces a jump cut | About 10%, as 8 to 14 moves |
| **Circle, bottom right** | Only when a graphic needs the whole frame (a big chart, a diagram, a demo) | 5% at most; 2 to 4 times in the film |

- Open and close on the speaker, full screen, clean. Frame 0 is the speaker already talking.
- The circle follows `references/talking-head.md` for size, framing and the expand and shrink move (expo in-out, about 0.9 s).
- Never put a graphic and a punch-in on the same beat. One thing moves at a time.

## 3. Structure and pace for 5 to 6 minutes

| Part | What happens | Length |
|---|---|---|
| **Cold open** | The speaker states the hook. One lower third names them at about 2 s. No title card | 10 to 20 s |
| **Chapter 1 to 3 or 4** | Each chapter opens with a small chapter marker, then runs 60 to 90 s | 4 to 5 min |
| **Turn** | The speaker's key claim, full screen and clean. One short caption line allowed | 15 to 30 s |
| **Close** | The ask or takeaway, full screen. A quiet end card with name and logo | 15 to 25 s |

**Graphic budget:** one overlay event every 12 to 20 s, so about 18 to 28 in 5.5 minutes. Gaps of 20 s or more with nothing on screen are fine when the speaker is strong. The punch-ins and the speaker's own movement keep the frame alive.

## 4. Layout and frame

- **Safe margins:** 6% in from each edge (title safe). Graphics never touch the margin line.
- **Negative space first.** Before any overlay is placed, pull stills and mark where the speaker's head, shoulders and hands sit. Overlays go in the empty side. If the speaker is centred, use the lower third band or a narrow side rail.
- **Never cover the face or neck.** A callout may overlap the shoulder or a blurred background, never the head.
- **Three zones:**
  - *Lower band:* name, topic, source tags. Height about 12% of the frame.
  - *Side rail:* keyword callouts and stats, in the half of the frame the speaker is not in. Up to 28% of the frame width.
  - *Full frame:* only in the circle state.
- **Keep captions out of the lower band's way.** If captions run, they sit at the bottom edge. Lower thirds sit above them.
- **A soft scrim helps legibility.** A gentle gradient under type, never a boxed panel, unless the brand calls for one.

## 5. Graphic kit

| Element | What it is | On screen |
|---|---|---|
| **Name lower third** | Name and role, two lines at most, a thin rule | 4 s, once or twice in the film |
| **Chapter marker** | A small number and title in the lower band or top left | 3 s at each chapter start |
| **Keyword callout** | One to four words from the speaker's sentence, set large, in the side rail | Lands on the spoken word; holds 1.5 s minimum |
| **Stat hit** | A single number with a one-line label. The number rolls, then the label appears | 3 to 4 s |
| **Source tag** | A small line naming where a claim comes from, bottom left | Holds with the claim, at least 2.5 s |
| **List build** | Items appear one at a time, as each is spoken. Never all at once | Each item holds until the next lands |
| **Quote card** | A short quote in the side rail or, in the circle state, full frame | 4 to 6 s |
| **Line diagram** | A thin-line diagram that draws on beside the speaker. Three to five elements at most | 5 to 10 s |
| **Chart** | One chart, one highlight, built in steps. Circle state only if it needs the full frame | 6 to 12 s |
| **End card** | Name, one line, logo | 4 to 6 s |

**Rules for every element:**
- One idea per element. Two lines at most, except lists.
- The text matches or tightens what the speaker says. It never adds a new claim.
- Every number, date or quote has a row in the facts table, and the source tag shows it where space allows.
- Respect the floors in the pipeline: each text holds at least 1.5 s, or 1 s plus 0.3 s per word, whichever is longer. A counter's label appears only after the counter stops.

## 6. Motion language

Calm and precise. Nothing bounces, spins or flies.

| Move | What happens | Duration |
|---|---|---|
| **Rule draw** | A thin line draws left to right, then the text fades up above it | 0.35 s, then 0.25 s |
| **Mask reveal** | Text rises out of a clip mask, word by word for callouts | 0.2 s per word |
| **Fade and drift** | Opacity 0 to 1 with a 12 px move in the direction of the reveal | 0.4 s |
| **Exit** | Quick fade, about half the entrance length. Exits are never slower than entrances | 0.2 s |
| **Number roll** | The digits count up to the value and settle; the label fades in after | 0.7 s |
| **Line draw-on** | Diagram strokes draw along their paths, in speaking order | 0.6 to 1.0 s per stroke |
| **Punch-in** | Scale on the footage with a slow ease, locked to a sentence boundary or breath | 0.5 s in, hold, 0.5 s out or hold to the cut |
| **Circle expand and shrink** | As in `talking-head.md` | 0.9 s |

- **Easing:** expo or cubic out for entrances, cubic in for exits. One easing family across the film.
- **Sync:** each overlay lands on the word that names it, within 100 ms. Retime to the word timings when they arrive.
- **No transitions between overlay states.** Hard cuts for the speaker. Crossfade only into the end card.

## 7. Colour and type (from the brand)

Take the roles, not the values:
- **One accent** for emphasis: the key word in a callout, the highlighted bar in a chart, the rule on a lower third.
- **Neutral for everything else.**
- **One typeface family, two weights.** A heavier weight for callouts and numbers, a lighter weight for labels and source tags.
- **Sentence case.** Oblique, logo and photo rules come from `brand-kit.md`.

## 8. Sound

- The speaker's audio is the master. Leveled and cleaned, with a gentle bed under it if music is chosen.
- If the score is on, keep it low and instrumental, with no melody competing with speech. It ducks under the voice by 12 to 18 dB.
- Sound effects are optional and minimal: a soft tick on a stat, a quiet tone on a chapter marker. Pick "no sound effects" if you want it plainer.

## 9. Building it in HyperFrames

- The footage is the base clip on its own track, untouched except for the punch-in scale.
- Every overlay is a small sub-composition with its own timeline. Reuse one component per element type: `LowerThird`, `ChapterMark`, `Callout`, `StatHit`, `SourceTag`, `ListBuild`, `LineDiagram`.
- Put all start times in one cue file keyed to the word timings, so a retime changes one file.
- Build the circle mask as one component with expand and shrink states.
- For finishing, use `/talking-head-recut` for graphics over the clip, and `/embedded-captions` for captions.

## 10. Do and don't

**Do**
- Leave the speaker alone for long stretches.
- Keep every overlay short, and match its timing to a spoken word.
- Check each overlay position against a still of that moment.
- Use the circle rarely so it stays meaningful.

**Don't**
- Don't add a graphic because a moment feels quiet.
- Don't cover the face, or run two overlays at once.
- Don't use stock b-roll, icons or emoji to decorate a sentence.
- Don't animate type with bounce, shake or glitch.
- Don't put a number on screen without a source.

## 11. QA checklist

- [ ] Frame 0 shows the speaker, already speaking.
- [ ] Speaker is full screen for at least 85% of the runtime.
- [ ] The circle appears 4 times or fewer, for 5% of runtime or less.
- [ ] No overlay covers the head or neck, checked on stills at each overlay's peak.
- [ ] Every overlay lands within 100 ms of its word.
- [ ] Every text meets the minimum hold and the brand's minimum type size.
- [ ] Every claim has a facts-table row, and stats show a source tag.
- [ ] Never more than one moving graphic at a time.
- [ ] The muted stranger test passes: the callouts and chapter markers alone tell the story's outline.

## 12. Overrides to record in `BUILD-KIT.md`

The pipeline's floors ask for something new every 2 to 4 s. In this style, the speaker's delivery and the punch-ins supply that movement, so overlays are sparse by design. Record this override so the builders and the reviewer don't add filler.
