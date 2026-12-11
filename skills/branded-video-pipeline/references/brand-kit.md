# Your brand kit, applied to motion

The brand kit is the folder `../brand/` (or the folder the user names). It has the rules in words (`BRAND.md`), the numbers the checks read (`brand.json`), the logo files, optional photography and an optional voice guide. `../brand/BRAND.template.md` shows what a kit holds.

## Intake and the look check

1. At intake, look for a filled-in `brand/BRAND.md` and `brand/brand.json`. If the user names another folder or file, use that.
2. If there is only the template, ask for the kit before the look check. Offer to continue on the neutral defaults below for a draft, and say that a draft on defaults is not a branded film. Never invent a brand.
3. At the look check, read the kit once and copy its roles into `BUILD-KIT.md` (`build-kit.md`): the palette roles with hex values, the fonts, the logo files and limits, the margins, the banned pairs and the voice rules. Builders read `BUILD-KIT.md`, not the kit.

## Applying a style spec

A style spec gives timing, easing and moves. Take those. Never take its palette, fonts or logo: they come from the kit. Map each colour role in the spec (paper, ink, accent, secondary) to the kit's roles. Where a spec and the kit disagree, the kit wins.

## Neutral defaults (used only when the kit leaves something out)

- **Sizes at 1920 x 1080:** headlines 64 px or more, body and labels 36 px, captions 32 px. Scale in proportion for 9:16 and 1:1.
- **Margins:** 96 px on the sides, 80 px at the top and bottom.
- **Case:** sentence case for headlines, no full stop.
- **Contrast:** 4.5:1 for body text, 3:1 for text at 64 px and above. Fix a failing pair by changing colours, never by shrinking type.
- **One hero accent per scene.** Secondary and support colours never compete with it. Tints and shades are for illustration only, never for text or UI.
- **Fonts:** load them in the composition, and stop if one fails to load in a render. Code on screen uses a monospace face; every label around it stays in the brand fonts.

## Logo

- Choose the file for the background it sits on (`brand.json` `logo`). Never effect it, animate its parts, recolour it or echo its shape with a wipe or divider.
- It fades in and out as a whole. By default it appears on the end card only, unless the kit says more.
- Third-party logos name a product and never decorate. Use the files in `assets/icons/` (`tooling.md`, "Logos and icons for other products"), never a redrawn mark.

## Photos and people

Use only the kit's approved photography, or footage and images the user supplies. Say where each came from in the facts table. Never pass stock images off as the user's own people or product. Cut-outs, circles and rectangles are fine. Never alter a person's face.

## Checks

`taste-check.mjs` reads `brand/brand.json` for the margins, the minimum sizes and the banned colour pairs. If the kit says nothing, the neutral defaults above apply.

## Approval

For an external film, remind the user at delivery that whoever signs off the brand must see it first. Name the approver from the kit if it gives one.
