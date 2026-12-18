# Branded video pipeline

A Claude Code skill that turns a script, a document or a talking-head recording into a finished animated video in **your** brand. You bring the words and a brand kit (palette, fonts, logo, voice). Claude plans the film with you, builds it in [HyperFrames](https://hyperframes.heygen.com) (HTML and GSAP, rendered to MP4) and hands back a 4K file.

New to it? Open `guide.html`. Its tabs walk through the process, the style gallery, the agents and services Claude uses, and how to keep the cost down.

## What it does

1. Reads your source and recommends one of 50 motion styles, with two alternatives.
2. Asks the rest of its questions in two rounds at the start: voiceover, score, audience and ambition, approvals, sound, reviewer and builder model.
3. Writes a storyboard and a voiceover script, then builds a look check of one or two scenes on **your brand kit**.
4. Builds the film with a team of agents, each on the model and effort that fits its job.
5. Reviews it once, shows you a draft and renders at 4K only when you say so.

## Make it yours: the brand kit

Open `brand/` and fill in `BRAND.template.md` and `brand.json`. Add your logo files. The pipeline builds every scene from that folder, and `references/taste-check.mjs` checks margins, type sizes and your banned colour pairs against it. `references/brand-kit.md` explains how the kit is applied. Without a kit, the pipeline uses neutral defaults and calls the result a draft.

## Install

See `INSTALL.txt`. In short: unzip into `~/.claude/skills/`, run `bash setup.sh --check`, install what you want, restart Claude Code, and ask for a video.

## What's inside

| Path | What it is |
|---|---|
| `SKILL.md` | The pipeline: intake, storyboard, look check, parallel build, review, delivery |
| `agents/` | Eight agents (scene builder, QA runner, reviewer, researcher, voiceover producer, music scout, sound designer, unattended creator) |
| `references/` | The rules each step reads: styles, intake, sound, fixes, tooling, services |
| `brand/` | Your brand kit (a template to fill in) |
| `guide.html` | The user guide and the style gallery |

## Services it can call

HyperFrames, GSAP, ffmpeg, VoiceStudio, HeyGen, Parakeet, earshot and more. Each is optional unless noted. `references/services.md` lists them with links, and says which cost money or upload data (Claude asks first).

## Licence

MIT for the code, agents and `SKILL.md`. CC BY 4.0 for the written guides, style specs and images. Read `LICENSE` in this folder, and `NOTICE.md` in the [repository](https://github.com/sumeetgayathri/never-send-the-slides) for the file-by-file list. Third-party tools it calls have their own licences, noted in `references/services.md`.
