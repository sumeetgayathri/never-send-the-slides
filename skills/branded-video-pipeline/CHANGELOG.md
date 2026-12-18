# Changelog

## 1.1.3
- `setup.sh --install` now accepts spaces as well as commas, so the `INSTALL.txt` example (`--install agents hyperframes`) installs both pieces. Before, it read only the first word and skipped the rest without a warning.
- Added a `LICENSE` file (MIT for code, CC BY 4.0 for the written material) and replaced the README's "add a licence" note with a pointer to it. The zip now carries the licence.
- `package.sh` now updates the version in the `INSTALL.txt` heading as well as the zip name, and its release note names the per-skill tag.

## 1.1.2
- `SKILL.md` and `open-guide.sh` list all four guide tabs and the ids that open them.

## 1.1.1
- Fixed the broken service logos on the "How Claude builds it" tab. They now live in `references/guide/services/`.

## 1.1.0
- **The guide matches asyncagile.org.** White page with Mist panels, charcoal bands, a crimson accent (#A73441) and amber as the second colour, Roboto Slab headlines, Work Sans body text, square corners, flat surfaces, crimson links and a hand-drawn wavy underline. The Async agile logo sits in the header. Build the neutral look instead with `--theme=neutral`.
- Plainer prose across the skill: active voice, fewer nominalisations and filler adverbs.

## 1.0.0
First release of the brand-neutral edition. It carries the full pipeline (intake, storyboard, look check, parallel build, one agent review, 4K delivery), the 50-style menu, the fix-routing rules, the services list and the guide, and takes its look from a brand kit that you fill in.
