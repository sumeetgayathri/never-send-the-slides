# Design cards: the design decisions, made before a Sonnet builder starts

Sonnet builds well from decisions and less well from principles. So when scenes go to Sonnet builders (the builder model is Sonnet, or Sonnet with the showstopper on Opus), the session makes each scene's design decisions first and writes them down. The builder carries them out. Scenes built on Opus skip this: those builders design for themselves.

Write `DESIGN-CARDS.md` in the project root right after `BUILD-KIT.md` (`../SKILL.md` section 3b, step 7), because a card uses the kit's tokens, components and reference scenes. One card per scene that a Sonnet builder will build. The showstopper, if it goes to Opus, gets none. Keep each card under 15 lines.

## The card

```
### Scene <n>: <name>  (<start>-<end> s)
Anchor: <reference scene> from BUILD-KIT.md, section 5. Copy its grid, type scale and spacing. Change the content, not the structure.
Hero: the one thing the eye lands on first (<element>), at <size> in <token>. Nothing else is larger or brighter.
Layout (1920×1080, px from the frame's top left):
  <element>  x <a>-<b>, y <c>-<d>   <component or token>
  <element>  ...
  Left edge: x 96. Keep 96 px at the sides and 80 px at the top and bottom, in every state.
Signature move: <the move> from <start> to <end> s, landing on the word "<word>" at <t> s.
Order of arrival: <hero first, then supporting items, with the stagger>.
Leave out: <what the scene must not have: a second headline, a decorative shape, a caption, a logo>.
Empty on purpose: <the area that stays clear and why>.
```

## How to write one well

- **Pick the anchor by structure.** A scene with a headline and three items anchors to the reference scene with the same shape, not the same topic.
- **Give numbers, not adjectives.** "Hero at 104 px, x 96-1100, y 340-520" is a decision. "Big and bold" is not.
- **One hero per scene.** If two things compete, the card decides which loses.
- **Use the kit's components by name.** Name the registry block for any named effect (`hyperframes-registry`) so the builder doesn't invent one.
- **Say what is empty.** Builders fill space. A card that names the clear area protects it.
- **Spot-check against the bar** in `BUILD-KIT.md` section 6 and `layout-carp.md` before the build starts. A card that breaks the margins or pairs a bad colour passes the error on to the builder.

A builder that finds a card impossible (the content doesn't fit, a token is missing) says so in its report and builds the closest version. It never redesigns the scene. The session then fixes the card, not the scene.
