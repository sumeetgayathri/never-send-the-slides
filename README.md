# Never send the slides: AI skills for decks and videos

Two Claude Code skills that turn your script into slides and videos. You own the story. AI handles the visuals.

They support the article [Owning the story and outsourcing visuals to AI](https://martinfowler.com/articles/never-send-slides/owning-the-story.html) by Sumeet Gayathri Moghe. It is part of the series [Never Send The Slides](https://martinfowler.com/articles/never-send-slides/) on martinfowler.com.

## The idea

AI can't get into your head and work out what you want to say. If you ask it to build a deck from a messy document, you get wordy slides. If you ask it to make a video from a topic, you get plausible, polished slop.

So write the story first. Write it as a speech, as if you had no slides. A written speech is a tight brief. It tells the AI what to show, and when. It also tells you whether your idea holds up.

Then hand the script to a skill:

- A **script or subtitle file** becomes a minimalist deck, with builds timed to your words.
- A **voiceover or talking head** becomes an animated video, with motion timed to your voice.

Read the full argument in [docs/philosophy.md](docs/philosophy.md).

## The skills

| Skill | You give it | You get back |
|---|---|---|
| [`zen-deck`](skills/zen-deck/) | A talk script, transcript or SRT file, plus your style guide | A PowerPoint deck with Morph, or a Keynote deck with Magic Move. One idea per slide. Click builds timed to the words. Speaker notes that say what to say and when to click |
| [`branded-video-pipeline`](skills/branded-video-pipeline/) | A script or document, ideally with your own voiceover or talking head and a subtitle file, plus a brand kit | A 4K animated video built in [HyperFrames](https://hyperframes.heygen.com) (HTML and GSAP), with a storyboard, a review sheet and optional sound |

Both skills are brand-neutral. You supply the brand: colours, fonts, logo and voice rules. Neither skill ships anyone's real brand kit.

## Quick start

You need [Claude Code](https://claude.com/claude-code). Each skill lists more requirements in [docs/install.md](docs/install.md).

```bash
git clone https://github.com/sumeetgayathri/never-send-the-slides.git
cd never-send-the-slides
mkdir -p ~/.claude/skills
cp -R skills/zen-deck skills/branded-video-pipeline ~/.claude/skills/
bash ~/.claude/skills/branded-video-pipeline/setup.sh --check
```

Restart Claude Code, then try one of these prompts.

**A deck from your talk:**

> Here is the SRT for my five-minute talk, `~/talks/listening/talk.srt`. Use my brand guide, `~/brand/guidelines.pdf`. Make me a Presentation Zen deck that follows the talk, in PowerPoint.

**A video from your voice:**

> Here is my voiceover, `~/talks/listening/voice.m4a`, and its subtitles, `voice.srt`. Make an animated video in my brand.

Prefer a packaged download? Take the latest build from [`downloads/`](downloads/), see what changed in its [README](downloads/README.md), or browse older versions on [Releases](../../releases). You can also build the packages with `bash scripts/package-all.sh`.

## How the pieces fit

```
  your ideas
      │  capture, order, cut
      ▼
  narrative ──► speech (script)  ◄── you write this
                    │
        ┌───────────┴───────────┐
        ▼                       ▼
   subtitles (SRT)        voiceover or talking head
        │                       │ + subtitles
        ▼                       ▼
     zen-deck           branded-video-pipeline
        │                       │
        ▼                       ▼
  .pptx or .key deck        4K MP4 video
```

[docs/workflow.md](docs/workflow.md) walks through each step.

## What's in this repo

| Path | What it holds |
|---|---|
| `skills/zen-deck/` | The deck skill: workflow, deck library, Keynote scripts, neutral theme, worked example |
| `skills/branded-video-pipeline/` | The video skill: workflow, eight agents, style specs, brand-kit template, set-up script, user guide |
| `downloads/` | The latest installable package of each skill, with a list of what changed |
| `docs/` | The philosophy, the workflow, install help and a reference for both skills |
| `scripts/` | `validate.sh` checks the repo. `package-all.sh` builds the install packages |
| `RELEASING.md` | How to ship a new version |
| `CONTRIBUTING.md` | How to propose a change |
| `NOTICE.md` | Licences, credits and third-party marks |

## Documentation

- [Philosophy](docs/philosophy.md): why a script, not a prompt, drives the work
- [Workflow](docs/workflow.md): from idea to deck or video
- [Install and requirements](docs/install.md): what to install, and what it costs
- [Skills reference](docs/skills-reference.md): what each skill does, step by step
- [Releasing](RELEASING.md) and [contributing](CONTRIBUTING.md)

## Licence

The code, agents and `SKILL.md` files use the [MIT licence](LICENSE). The written guides, style specs and images use [CC BY 4.0](LICENSE-CC-BY-4.0.txt). [NOTICE.md](NOTICE.md) says which licence covers which files, and lists third-party credits and trademarks.

## Credits

The skills grow from the ideas in the [Never Send The Slides](https://martinfowler.com/articles/never-send-slides/) series, and from *Presentation Patterns* by Neal Ford, Matthew McCullough and Nathaniel Schutta. The deck style follows Garr Reynolds' Presentation Zen and Nancy Duarte's work. Gayathri Moghe and Anuroop Krishnan reviewed the article that introduced the skills.
