# Contributing

Thanks for helping. These skills work best when they stay small, plain and faithful to one idea: **the user owns the story, and AI handles the visuals.** Read [docs/philosophy.md](docs/philosophy.md) before you propose a big change.

## Good first contributions

- Fix a bug in a script (`setup.sh`, `zen.js`, `taste-check.mjs` and others).
- Correct a stale fact, such as a service that has moved or a price that has changed.
- Add a motion style spec to `skills/branded-video-pipeline/references/styles/`.
- Add a theme example or a worked deck to `skills/zen-deck/`.
- Improve a doc where it confused you.

For anything bigger, open an issue first. Describe the problem you want to fix, not only the change you have in mind.

## Rules that every change must follow

1. **Stay brand-neutral.** Never commit a real company's brand kit, logo, font files or private style guide. Use the neutral placeholders in `brand/`. The repo's own docs may name the article's author and the Async agile guide logo. Nothing else brand-specific belongs here.
2. **Keep the user in charge of the story.** Don't add a default that writes the narrative for the user without saying so. Don't add a default that puts a synthetic voice or face over a recording the user supplied.
3. **Keep secrets and personal data out.** No API keys, tokens, email addresses, local paths or client names. Run `bash scripts/validate.sh` to catch the common cases.
4. **Respect third-party marks and licences.** Logos name a product and never decorate. Style specs describe a visual grammar, not someone's assets. Don't copy footage, graphics, music or titles. [NOTICE.md](NOTICE.md) explains the rules.
5. **Keep `SKILL.md` descriptions at 1,024 characters or fewer.** The packaging scripts enforce this limit. The `name` field must match the folder name.
6. **Edit sources, not generated files.** `guide.html`, `services.md` and `style-index.md` come from other files. Edit the source, run `python3 skills/branded-video-pipeline/references/build-style-gallery.py`, and commit both.

## Writing style

The docs and skill text follow one voice:

- Plain English. Short sentences. Aim for a Flesch reading ease score of 65 or higher.
- Active voice. Say who does what.
- Avoid nominalisations. Write "decide", not "make a decision".
- No corporate filler, and no hedging.
- British spelling, to match the article.
- Lead with the claim.

## Check your work

```bash
bash scripts/validate.sh
```

It checks frontmatter, versions, changelogs, script syntax, JSON, private strings and generated files. CI runs the same script on every push and pull request.

## Pull requests

- Keep each pull request to one change.
- Say what the change does for the user.
- If you change a skill's behaviour, bump its version and add a changelog entry. See [RELEASING.md](RELEASING.md).
- Mention what you tested, and on which system.

## Licence of your contribution

By contributing, you agree that your changes use the licence of the files they touch: MIT for code, agents and `SKILL.md`, and CC BY 4.0 for written guides, style specs and images. See [NOTICE.md](NOTICE.md).
