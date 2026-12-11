---
id: kinetic-typography
name: Kinetic Typography
aliases: [type-as-hero, motion type, lyric type, text-led motion]
energy: high
explainer: false
best_for: [social ads, announcements, quotes, product launches, sound-off vertical video, title cards]
aspect_ratios: [9:16, 1:1, 16:9]
typical_duration_s: [6, 15, 30]
fps: 30
frameworks: [remotion, hyperframes, claude-motion]
requires_shared_conventions: README.md#shared-conventions
---

# Kinetic Typography

![Kinetic Typography: still frame at 2.35 s](images/01-kinetic-typography.png)

*Screen grab: the frame at 2.35 s, rendered in headless Chrome from the HyperFrames example in this spec.*

**See it in the wild:**

- [Attio, “Introducing Ask Attio” (2026)](https://www.youtube.com/watch?v=HSVVMgExV9U): a 2026 product launch told almost entirely through kinetic type.

## 1. Summary

Type is the main visual and carries the whole message. Words scale, slide, mask, rotate, and swap in time with a beat, so the video still works with the sound off. A 2026 kinetic type piece uses huge, tightly set display type. It has one or two accent colors and hard, rhythmic cuts between phrases. Easing is snappy with a long soft settle. Imagery is minimal or absent.

## 2. When to use / avoid

| Use when | Avoid when |
|---|---|
| The message fits in 3–12 short phrases | The content is a dense explanation or has more than about 40 words on screen |
| You are making vertical social content that plays muted | Body copy must be read slowly (legal, instructions) |
| A voiceover or music track gives you a beat grid | The brand forbids all-caps or condensed faces |

## 3. Visual DNA

- **Scale:** Hero words fill 60–90% of frame width. Use at most 1–4 words on screen at once.
- **Density:** Show one idea per beat. Hold an empty frame for 2–4 frames between ideas so the cut lands harder.
- **Contrast:** Pure flat background, either near-black or one saturated brand color. No gradients behind the type.
- **Accent:** Color exactly one word per phrase, the emphasis word, in the accent color.
- **Texture:** None, or a very light 3–5% grain if the brand is warm.
- **Imagery:** Optional. Small icons or one product cutout can appear only as punctuation.

## 4. Design tokens

```json
{
  "color": {
    "bg": "#0B0B0F",
    "fg": "#F5F3EE",
    "accent": "#FF4D2E",
    "accentAlt": "#C6FF3D",
    "muted": "#6B6B78"
  },
  "type": {
    "display": "Inter Tight, 'Archivo', 'Anton', sans-serif",
    "displayWeight": 800,
    "secondary": "Inter, sans-serif",
    "secondaryWeight": 500,
    "letterSpacingDisplay": "-0.04em",
    "lineHeightDisplay": 0.88,
    "caseDisplay": "upper or sentence, never title case",
    "sizes_px_1080w": { "hero": 220, "large": 140, "medium": 84, "caption": 36 }
  },
  "timing_frames_30fps": {
    "wordIn": 8,
    "wordOut": 6,
    "holdPerWord": 10,
    "phraseGap": 3,
    "staggerPerChar": 1,
    "staggerPerWord": 3
  },
  "easing": {
    "in": "cubic-bezier(0.16, 1, 0.3, 1)",
    "out": "cubic-bezier(0.7, 0, 0.84, 0)",
    "snap": "cubic-bezier(0.85, 0, 0.15, 1)",
    "spring": { "damping": 14, "stiffness": 180, "mass": 0.6 }
  }
}
```

Swap colors for the brand palette, but keep one background color, one foreground color, and at most two accents.

## 5. Typography rules

1. Use one display family with a tight letter spacing of −2% to −5%. Condensed or grotesk faces work best, such as Inter Tight, Archivo (Black or Expanded), Anton, Bebas Neue, or Space Grotesk.
2. Set line height between 0.85 and 0.95 for stacked words. Never use the browser default.
3. Break lines by meaning, never by width. For example, write "SHIP / FASTER" and never "SHIP FAS / TER".
4. Put the emphasis word on its own line and either size it up by 1.3× or color it with the accent.
5. Use a secondary face only for small captions or labels, in 30–40% of the hero size.

## 6. Motion language

### Core moves (pick 3–4 per piece and repeat them)

| Move | Description | Duration (frames @30) | Easing |
|---|---|---|---|
| Mask rise | Word translates from `y: 110%` to `0` inside an `overflow:hidden` line box | 8–10 | `in` |
| Char cascade | Each character rises with a 1-frame stagger | 6 per char, 1 stagger | `in` |
| Scale punch | Word scales `1.35 → 1.0`, opacity `0 → 1` | 6–8 | spring (damping 14) |
| Slam cut | Word appears at full scale instantly, then the background color flips | 0 (hard cut) | none |
| Swap | Same position, word A slides up and out while word B slides up and in | 8 | `snap` |
| Stretch | `scaleX 1.6 → 1` with `scaleY 0.7 → 1` (squash and stretch) | 8 | spring |
| Track out | Letter spacing `0.4em → -0.04em` | 12–18 | `in` |
| Exit | `y: 0 → -110%` or opacity to 0 | 5–6 | `out` |

### Rhythm

- Lock every word entrance to a beat grid. At 120 BPM, one beat is 15 frames at 30 fps.
- Formula: `beatFrames = round(fps * 60 / BPM)`.
- Entrances land on beats, and exits start 6 frames before the next beat.
- Every 4th phrase, break the pattern with a full-screen color flip or a single giant word.

## 7. Transitions

- **Primary:** A hard cut, plus an instant background color swap (bg ↔ accent) on a downbeat.
- **Secondary:** A push, where the outgoing word slides up and the incoming word follows it with no gap.
- **Avoid:** Cross-dissolves, blurs, and 3D flips. They soften the rhythm.

## 8. Composition

- **9:16 (1080×1920):** Center the type block vertically, offset −5% from center. Keep a 120 px side safe margin. Keep the top 250 px and bottom 380 px clear of key words, because platform UI covers them.
- **16:9 (1920×1080):** Align the text left on a 12-column grid with a 160 px left margin. Center it only for single words.
- **1:1:** Center the text with a 100 px margin.
- Keep the text block's optical center on the vertical center line.

## 9. Beat sheet (15 s, 30 fps = 450 frames)

| Frames | Content |
|---|---|
| 0–45 | Hook word slams in at hero size ("STOP.") |
| 45–150 | 3 phrases, each with a mask rise and a swap |
| 150–165 | Full-screen accent flip with one word |
| 165–330 | 4 phrases, with the char cascade on the emphasis words |
| 330–390 | Key claim stacked on 3 lines, each line rising with a 3-frame stagger |
| 390–450 | Logo and CTA, which track out and hold for at least 45 frames |

## 10. Implementation

### 10.1 Remotion (TSX)

```tsx
import {AbsoluteFill, Sequence, useCurrentFrame, useVideoConfig, interpolate, spring, Easing} from 'remotion';
import {loadFont} from '@remotion/google-fonts/InterTight';

const {fontFamily} = loadFont();
const EASE_IN = Easing.bezier(0.16, 1, 0.3, 1);

const MaskRise: React.FC<{text: string; accent?: boolean; size?: number}> = ({text, accent, size = 220}) => {
  const frame = useCurrentFrame();
  const y = interpolate(frame, [0, 9], [110, 0], {easing: EASE_IN, extrapolateRight: 'clamp'});
  return (
    <div style={{overflow: 'hidden', lineHeight: 0.88}}>
      <div style={{
        transform: `translateY(${y}%)`,
        fontFamily, fontWeight: 800, fontSize: size, letterSpacing: '-0.04em',
        color: accent ? '#FF4D2E' : '#F5F3EE', textTransform: 'uppercase',
      }}>{text}</div>
    </div>
  );
};

const CharCascade: React.FC<{text: string}> = ({text}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return (
    <div style={{display: 'flex', overflow: 'hidden', fontFamily, fontWeight: 800, fontSize: 200, color: '#F5F3EE'}}>
      {text.split('').map((ch, i) => {
        const p = spring({frame: frame - i, fps, config: {damping: 14, stiffness: 180, mass: 0.6}});
        return <span key={i} style={{display: 'inline-block', transform: `translateY(${(1 - p) * 110}%)`}}>{ch === ' ' ? ' ' : ch}</span>;
      })}
    </div>
  );
};

export const KineticType: React.FC<{phrases: {text: string; accent?: boolean}[]; beat?: number}> = ({phrases, beat = 15}) => (
  <AbsoluteFill style={{backgroundColor: '#0B0B0F', justifyContent: 'center', alignItems: 'center'}}>
    {phrases.map((p, i) => (
      <Sequence key={i} from={i * beat * 2} durationInFrames={beat * 2} layout="none">
        <MaskRise text={p.text} accent={p.accent} />
      </Sequence>
    ))}
  </AbsoluteFill>
);
```

Notes:
- Drive all motion from `useCurrentFrame()`. Never use CSS transitions or keyframes.
- Use `Sequence` per phrase so each phrase's local frame starts at 0.
- For background flips, compute `bg = frame >= flipFrame ? accent : bg` with no interpolation.

### 10.2 HyperFrames (HTML + GSAP)

```html
<div id="stage" data-composition-id="kinetic" data-start="0" data-width="1080" data-height="1920"
     style="background:#0B0B0F;overflow:hidden;font-family:'Inter Tight',sans-serif">
  <div class="clip line" data-start="0" data-duration="1" data-track-index="1"><span class="w">STOP.</span></div>
  <div class="clip line" data-start="1" data-duration="1" data-track-index="1"><span class="w">SHIP</span></div>
  <div class="clip line" data-start="2" data-duration="1" data-track-index="1"><span class="w accent">FASTER</span></div>
</div>
<style>
  .line{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;overflow:hidden}
  .w{display:inline-block;font-weight:800;font-size:220px;letter-spacing:-0.04em;color:#F5F3EE;line-height:.88}
  .accent{color:#FF4D2E}
</style>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js"></script>
<script>
  const tl = gsap.timeline({ paused: true });
  document.querySelectorAll('.line').forEach((line) => {
    const t = parseFloat(line.dataset.start);
    tl.fromTo(line.querySelector('.w'), { yPercent: 110 }, { yPercent: 0, duration: 0.3, ease: 'expo.out' }, t)
      .to(line.querySelector('.w'), { yPercent: -110, duration: 0.2, ease: 'expo.in' }, t + 0.8);
  });
  window.__timelines = window.__timelines || {};
  window.__timelines.kinetic = tl;
</script>
```

GSAP ease equivalents: `in` → `expo.out` or `power4.out`, `out` → `expo.in`, `snap` → `expo.inOut`, spring → `back.out(1.6)` or `elastic.out(1, 0.6)` for the punch.

### 10.3 Claude Motion (prompt brief)

Claude Motion builds the animation as code from a plain-language brief. Paste a brief like this:

```
Style: Kinetic Typography (see spec). Audience: <who>. Plays on: <Instagram Reels, muted>. Length: 15 s, 9:16.
Background #0B0B0F, text #F5F3EE, one accent #FF4D2E used only on the emphasis word of each phrase.
Font: Inter Tight 800, uppercase, letter-spacing -0.04em, line-height 0.88. 1–4 words on screen at once.
Motion: mask-rise entrances (0.3 s, expo-out), swap transitions, one full-screen accent color flip at 5 s. Hard cuts only, no dissolves.
Beat: 120 BPM, entrances on the beat.
Phrases: 1) "STOP." 2) "SHIP" 3) "FASTER" ... End card: logo + CTA held 1.5 s.
```

## 11. Do / Don't

**Do**
- Repeat a small set of moves so the piece feels designed.
- Keep every word on screen for at least 10 frames, and 3+ word lines for at least 0.25 s per word.
- Use the hold. A 2–3 frame empty frame before the punchline lands it.

**Don't**
- Animate every letter of every word. Save the char cascade for emphasis.
- Use more than 2 typefaces or more than 2 accent colors.
- Rotate text by more than 8° except for a single deliberate moment.
- Put text in the platform UI danger zones on vertical video.

## 12. QA checklist

- [ ] Every phrase is readable when paused at its hold frame
- [ ] The accent color appears once per phrase, at most
- [ ] Entrances align to the beat grid within ±1 frame
- [ ] There is no motion blur or dissolve between phrases
- [ ] The final card holds for at least 1.5 s

## 13. Explainer variant

These notes come from the style prompts in a Motion Graphics prompt builder that the skill's author reviewed on 2026-10-29. They add explainer-specific direction on top of this spec. Where they differ from the tokens above, treat them as an alternative preset, not a replacement.

- **Alternative palette:** deep ink `#10131C`, off-white `#F5F2EB`, electric cobalt `#485FFF`, acid yellow `#E8F54D`, coral `#FF715B`, cool gray `#A7ADBE`. Pick a subset per scene.
- **Three type levels:** *hero* (enormous words that may crop at the frame edge), *explanatory* (short fragments and steps), *micro* (indexes, arrows, small metrics). One huge word plus a few precise labels beats a wall of equal-sized text. Edge cropping must never cut away information the lesson needs.
- **Transformations that teach:** swap one key term while the rest of the layout holds; split a phrase into parts and connect them; turn a headline into the title of a diagram; reorder stacked phrases to show different outcomes; move a word into a branch or result.
- **Typographic transitions:** a giant word slides past and carries the next composition behind it; a letter or punctuation mark becomes a mask; a sentence compresses into a rule that expands into the next diagram; a full-screen word splits into columns that reveal a comparison.
- **Layout variety:** giant centered headline with tiny details, asymmetric vertical stack, split-screen contrast, a dense type wall that resolves into one phrase, a big number with a clean explanation.
- **Not captions:** compose motion at the word, phrase and grid level. Word-by-word bouncing captions are not kinetic typography. Measure text and plan exact line breaks; never squash letters to fit a box.
