# Notice

This repo mixes code, instructions, written guides and images. Two licences cover them. A few files carry other marks or terms.

Copyright (c) 2026 Sumeet Gayathri Moghe.

## Which licence covers which file

| Licence | Covers | Full text |
|---|---|---|
| **MIT** | Scripts and code: `*.sh`, `*.js`, `*.mjs`, `*.py`, `package.sh`, `setup.sh`, `taste-check.mjs`, `zen.js`. Config and data: `*.json`. The agent definitions in `agents/`. Every `SKILL.md` | [LICENSE](LICENSE) |
| **CC BY 4.0** | Written guides and style specs: every other `*.md` file in this repo, `guide.html` and its template, `INSTALL.txt`. Images: the 22 sample stills in `references/styles/trend-pack-2026/images/` | [LICENSE-CC-BY-4.0.txt](LICENSE-CC-BY-4.0.txt) |

To credit CC BY material, name Sumeet Gayathri Moghe, link to this repo, and say if you changed it.

## Marks and files not covered by either licence

| What | Where | Terms |
|---|---|---|
| **Async agile logo** | `skills/branded-video-pipeline/references/guide/async-agile-logo.png` | A trademark of its owner. It appears in the generated guide only. The licences above don't grant the right to use it. Remove it, or swap in your own logo, in any copy of the guide that you publish as your own |
| **Service logos** | `skills/branded-video-pipeline/references/guide/services/*.svg` | Marks of Figma, Firecrawl, Google, NVIDIA, Playwright, GreenSock, FFmpeg and others. They come from [Simple Icons](https://simpleicons.org), whose data is public domain (CC0). The marks themselves belong to their owners. The guide uses them only to name a product |
| **Product and creator names** | Style specs in `references/styles/` | Used to name a visual style. See below |

## Style specs describe a grammar, not assets

Many style specs name a creator, a studio or a product, such as Johnny Harris, Vox or Apple's Liquid Glass. Each spec describes a visual and motion grammar that anyone can learn from. It doesn't include that person's or company's footage, graphics, title treatments, fonts, music or logos. The specs say so, and you must follow them:

- Don't reuse a creator's footage, graphics or music.
- Don't use a creator's name or likeness to sell anything.
- Don't use a company's logos, screens or devices in a way that suggests it endorses your work.

Each spec lists its sources and how much confidence they give. The "See it in the wild" links in the trend pack point to third-party work that stays the property of its owners.

## Where the images came from

The 22 stills in `references/styles/trend-pack-2026/images/` are single frames rendered in headless Chrome from each spec's own HyperFrames sample code. They show what the sample code produces. They don't copy third-party footage.

## Third-party tools

The skills call other tools and services, such as HyperFrames, GSAP, ffmpeg, Remotion, VoiceStudio, HeyGen, Kokoro, Parakeet, earshot, Gemini, Higgsfield, Figma, Firecrawl, Playwright and Google Workspace. This repo doesn't include them. Each has its own licence and terms. [`services.md`](skills/branded-video-pipeline/references/services.md) lists them with links, and says which cost money or upload data. Two matter most:

- **Remotion** needs a paid company licence for some uses.
- **VoiceStudio's** default voice model is licensed for non-commercial use only.

`zen-deck` installs npm packages (pptxgenjs, sharp, jszip and react-icons) into each deck folder at run time. They stay under their own licences.

## Credits

- **Sumeet Gayathri Moghe** wrote the skills and the article behind them: [Owning the story and outsourcing visuals to AI](https://martinfowler.com/articles/never-send-slides/owning-the-story.html), part of the [Never Send The Slides](https://martinfowler.com/articles/never-send-slides/) series on martinfowler.com. The article thanks Gayathri Moghe and Anuroop Krishnan for review, and says Claude helped package the skills.
- Neal Ford, Matthew McCullough and Nathaniel Schutta wrote *Presentation Patterns*, which describes the Fourthought pattern the article builds on.
- Garr Reynolds (Presentation Zen) and Nancy Duarte shaped the deck style.
- [HyperFrames](https://hyperframes.heygen.com) and [Remotion](https://www.remotion.dev) provide the video frameworks.
- [Simple Icons](https://simpleicons.org) provides the service logos.

This is a personal project. It isn't an official product of any employer or publisher, and no one endorses it.
