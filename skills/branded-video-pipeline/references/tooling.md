# Tooling: what helps, and how to offer it

`services.md` lists every service the pipeline can call, with its link and when it is used. This file says how to check for one and how to install it.

At intake, check what's available and suggest, in one short list, anything missing that would improve this particular build. Offer, don't install without a yes: installing MCP servers changes the user's config.

`setup.sh` in the skill's folder installs the pieces marked with an id below (`bash setup.sh --check`, then `bash setup.sh --install <ids>`), and `../SKILL.md` ("Before the first video") offers them once to anyone who skipped it at install. Prefer it to running the commands by hand: it checks first and records what was offered.

## First run: offering the allied skills

`../SKILL.md` ("Before the first video") sends you here once, before the first intake.

1. Run `bash <this skill's folder>/setup.sh --check`. Each line gives a piece, its status (`ok`, `missing`, `partial`, or `stale` for agents older than this version), whether it's recommended, its size and time, and why it helps. The last line says whether the offer was made, and what failed or was blocked.
2. If it says `offered: never` and anything is missing, ask one multi-select question before intake: "The pipeline works best with these. Install any now?" Group the missing pieces into at most four options, each with its size, time and one-line reason from the check: the recommended set (agents, HyperFrames and earshot; mark it recommended), the research and QA servers (Firecrawl, Playwright, Chrome DevTools), the reference and product tools (reanimate, argo), and Montage. Don't offer Remotion; it's installed only when a build needs it (`../SKILL.md` section 2). Say in the question that the brand skills, the Google Drive connector and VoiceStudio can't be installed from here, and how to get them (the script's notes say).
3. If the offer was made but agents are `stale`, or the state lists failed or blocked pieces, say so in one line and offer to rerun just those. Don't ask the whole question again.
4. Run `bash <this skill's folder>/setup.sh --install <ids>` for what they pick. earshot takes 5 to 10 minutes, so run it in the background and carry on with intake. If it fails, say so and carry on with no sound effects. The script records the offer, so the question never repeats. After that, intake only mentions what a given build would use (`../SKILL.md` section 2).
5. Say in one line: "Restart Claude Code, or run `/reload-skills` and `/reload-plugins`, so the new skills, agents and MCP servers load."

Never install in an auto build. Note what's missing and use the fallbacks.

## The tools

| Tool | Why it helps here | Check | Offer to install |
|---|---|---|---|
| This skill's agents (`agents`) | Scene builders, VO, music, sound effects, checks, research and the independent reviewer, each with its own model, effort and short brief (`../SKILL.md` section 4) | `bash setup.sh --check` says `agents ok` (`stale` means an older version is installed) | `bash setup.sh --install agents`. Without them the skill uses `general-purpose` agents with the same settings |
| HyperFrames skills (`hyperframes`) | The build framework (default), with `media-use`, captions and the talking-head tools | `hyperframes` in the skill list | `npx -y skills add heygen-com/hyperframes -g -a claude-code -y --skill '*'` |
| earshot (`earshot`) | Measures and describes sound, so the music, sound effects and mix are checked rather than guessed (`sound.md`). Installs the `earshot` and `real-sound` skills, the earshot runtime in `~/.earshot` and its MCP server. About 2.5 GB and 5 to 10 minutes; CPU only, nothing leaves the machine | `earshot` in the skill list, `~/.earshot/.venv/bin/earshot` exists and `mcp__earshot__*` tools present | `bash setup.sh --install earshot` |
| Gemini API key | Only for earshot's optional Gemini second opinion, which uploads the audio to Google (`sound.md`) | `GEMINI_API_KEY` is set | The user sets it in their own environment. Never write a key into a project file |
| Remotion skills (`remotion`) | Only when the user names Remotion or the project already has Remotion code. Remotion needs a paid company licence for a company above its free threshold, so confirm your team has one | `remotion-best-practices` in the skill list | `npx -y skills add remotion-dev/skills -g -a claude-code -y --skill '*'` |
| Montage (`montage`) | Long edits of existing footage (the length table in `intake.md`) | `montage` in the skill list | `npx -y skills add Robinnnnn/skills -g -a claude-code -y --skill montage` |
| reanimate (`reanimate`) | Measures a reference video's or site's motion (timing, easing, order) in numbers, and checks a built scene against it frame by frame. See "When to suggest which tool" | `reanimate` in the skill list and `bun` on the PATH | `bash setup.sh --install reanimate`: the skill, Bun (`npm i -g bun`) and its first-run Chromium and ffmpeg (about 250 MB) |
| argo (`argo`) | Records a real, running web app as footage for product scenes | `argo` on the PATH | `bash setup.sh --install argo`: the `argo-guide` plugin and the `@argo-video/cli` CLI. Recording only, so no voice engine is needed |
| Playwright MCP (`playwright`) | Screenshot key frames in Studio, scrub the timeline, check layout by eye | `mcp__playwright__*` tools present | `claude mcp add playwright --scope user -- npx @playwright/mcp@latest` |
| Chrome DevTools MCP (`devtools`) | Console errors, performance traces of heavy scenes, CSS inspection | `mcp__chrome-devtools__*` tools present | `claude mcp add chrome-devtools --scope user -- npx chrome-devtools-mcp@latest` |
| Firecrawl MCP (`firecrawl`) | Research a named concept, pull a source article cleanly, grab brand assets from a site | `mcp__firecrawl__*` tools present | `claude mcp add firecrawl --scope user -- npx -y firecrawl-mcp` (API key optional) |
| VoiceStudio | Free local voiceover with voice design and cloning (first choice for generated VO) | `python3 references/voicestudio-tts.py check` exits 0 | Apple Silicon Mac, Windows or Linux: `curl -fsSL https://voicestudio.sh/install \| sh` (or the DMG from github.com/debpalash/VoiceStudio/releases), then open the app once to finish setup (about 2.3 GB of model downloads). MCP is optional (the script doesn't need it): `claude mcp add --scope user --transport http voicestudio http://localhost:3900/mcp/ --header "X-OmniVoice-Client-Id: claude-code"` |
| HeyGen MCP / CLI | Voiceover TTS when VoiceStudio isn't available, BGM catalog, avatars | HeyGen tools authenticated, or `media-use resolve --doctor` | Authenticate the connector, or `heygen auth login --oauth` |
| Google Drive connector | Storyboard/VO Docs and the review Sheet | `mcp__claude_ai_Google_Drive__*` present | Connect in Claude settings → Connectors |
| Figma connector | Pull brand assets or frames into scenes | `/figma` skill + Figma tools | Connect in Claude settings → Connectors |

Rules:

- Only suggest what this build will actually use. A no-research, no-VO sting doesn't need Firecrawl, VoiceStudio or HeyGen. A silent film doesn't need earshot.
- One message, one list, with a one-line reason each. Then continue with what's available; never block the build waiting for an install.
- If the user agrees, run the install, then say: "Restart Claude Code, or run `/reload-skills` and `/reload-plugins`, so the new skills, agents and MCP servers load."

## When to suggest which tool

The skill suggests these when the build needs them, in the line that goes out with the intake questions (`../SKILL.md` section 2, "Say in one line") or at the step where they help. Each is optional, and the build never waits for one.

| Suggest | When | What it costs | Instead, without it |
|---|---|---|---|
| **reanimate** | The user brings a reference video or site and says "like this", "match this" or "make it move like that". A new style spec is being written from a reference. A spec adapted without measurement (the take-one specs) is used for a Showcase film and the reference file is available | A few minutes per capture and compare; Bun and about 250 MB once. No API costs | Read the reference from contact sheets by eye, as the existing specs were |
| **argo** | The film shows a web product that's live and reachable (production or staging), and its scenes demonstrate real flows the viewer will use | Real-time recording, about 150 MB of working files per demo, and a re-record whenever the app changes. Needs stable selectors | Rebuild the UI in HTML (the default): deterministic, idealised and fully art-directed, and it works before release |
| **Pinned logo and icon sets** | The storyboard names third-party tools, platforms or file types | A one-off fetch per mark, cached in the project | Type the product's name; never redraw its logo |

## Recording a real product with argo

Use it for product scenes only. The pipeline's VO, captions, brand frame and overlays stay in HyperFrames; argo only supplies the picture.

1. `npx argo init` in a `demo/` folder inside the project (not the composition root).
2. Write the demo script with `import { test } from '@argo-video/cli'`, never `@playwright/test`. Drive the real app with stable selectors and argo's seeded human cursor. Hold each step for its VO line's duration from the timing map, with `page.waitForTimeout(ms)`.
3. Leave `text` out of every scene in `*.scenes.json`, so the export is video only. Set the viewport to 1920×1080 with `deviceScaleFactor: 2` for a 4K-sharp capture.
4. `npx argo record <demo>`, then `npx argo export <demo>`. Copy the MP4 to `assets/footage/<scene>.mp4`.
5. In the scene, place it as a muted `<video>` clip, framed by the style's device or card, with the brand's overlays built in HTML above it.
6. Record a fresh take if the app changes. Never ship a capture that shows real customer data: use a demo account.

## Logos and icons for other products

Fetch marks from these pinned open sets into `assets/icons/`, and record the set, version and licence of each one:

| Set | URL pattern | Licence | For |
|---|---|---|---|
| Simple Icons 16.30.0 | `https://cdn.jsdelivr.net/npm/simple-icons@16.30.0/icons/<slug>.svg` | CC0 | One-colour brand marks |
| SVG Logos (gilbarbara), pinned commit | `https://cdn.jsdelivr.net/gh/gilbarbara/logos@d6960edc1b73/logos/<name>.svg` | CC0 | Full-colour brand logos |
| VS Code Icons 1.2.30 (Iconify JSON) | `https://cdn.jsdelivr.net/npm/@iconify-json/vscode-icons@1.2.30/icons.json` | MIT | File types |
| Lucide 1.2.100 (Iconify JSON) | `https://cdn.jsdelivr.net/npm/@iconify-json/lucide@1.2.100/icons.json` | ISC | Line UI icons |

The pins come from taste-skill's `scripts/icons.mjs`. Marks are trademarks: use them only to name or show that product, never as decoration, and never next to your own logo as if it were a partner lockup (`brand-kit.md`). Your own logo always comes from `../brand/logo/`.
