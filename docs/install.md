# Install and requirements

Both skills install into your Claude Code skills folder, `~/.claude/skills/`. Restart Claude Code after you install, or run `/reload-skills` and `/reload-plugins`.

The skills were built and tested on macOS. Keynote output works only on macOS. Other parts may run on Linux, but nobody has tested them.

## Option A: clone the repo

```bash
git clone https://github.com/sumeetgayathri/never-send-the-slides.git
cd never-send-the-slides
mkdir -p ~/.claude/skills
cp -R skills/zen-deck skills/branded-video-pipeline ~/.claude/skills/
```

To follow updates, link the folders instead of copying them:

```bash
ln -s "$PWD/skills/zen-deck" ~/.claude/skills/zen-deck
ln -s "$PWD/skills/branded-video-pipeline" ~/.claude/skills/branded-video-pipeline
```

Then run `git pull` to update.

## Option B: download a package

Take the latest build from [`downloads/`](../downloads/README.md). It has fixed file names, so `unzip branded-video-pipeline.zip` works. For an older version, open [Releases](https://github.com/sumeetgayathri/never-send-the-slides/releases) and download:

- `branded-video-pipeline-v<version>.zip`
- `zen-deck.skill` (a zip file with a different extension)

```bash
unzip branded-video-pipeline-v1.1.3.zip -d ~/.claude/skills/
unzip zen-deck.skill -d ~/.claude/skills/
```

You should end up with `~/.claude/skills/zen-deck/SKILL.md` and `~/.claude/skills/branded-video-pipeline/SKILL.md`.

## zen-deck requirements

| Need | Why |
|---|---|
| Node.js 18 or newer | The skill installs its npm packages (pptxgenjs, sharp, jszip, react-icons) into each deck folder |
| Python 3 with fontTools (`pip3 install fonttools`) | PowerPoint on macOS can't reliably use variable fonts. The skill checks your brand fonts and, with your permission, installs static versions. Free families come from Google Fonts. Without them, text falls back to Calibri |
| Microsoft PowerPoint | Best preview and checks for `.pptx` decks. LibreOffice works as an approximate fallback |
| `poppler` (`pdftoppm`) and `ffmpeg` | Render slides for the checks. `brew install poppler ffmpeg` |
| For Keynote: macOS, Keynote and Accessibility permission | The skill applies native build effects by scripting Keynote's interface. Grant the permission to the app that runs Claude Code, under System Settings, Privacy & Security, Accessibility. Don't use Keynote while it runs |

## branded-video-pipeline requirements

| Need | Why |
|---|---|
| Node.js 22 or newer | HyperFrames needs it |
| `ffmpeg` | Encodes and checks the video |
| Python 3 | Runs the helper scripts |

Then check what is installed, and what would help:

```bash
bash ~/.claude/skills/branded-video-pipeline/setup.sh --check
```

Install the pieces you want. For example:

```bash
bash ~/.claude/skills/branded-video-pipeline/setup.sh --install agents,hyperframes
```

| Piece | Size and time | What it gives you |
|---|---|---|
| `agents` | A few KB | The eight helper agents, so each job runs on a suitable model |
| `hyperframes` | About 20 MB | The default build framework, with captions and talking-head tools |
| `earshot` | About 2.5 GB | Lets Claude measure the sound it can't hear, and adds sound effects |
| `montage` | Under 1 MB | Cuts long edits of existing footage |
| `reanimate` | About 250 MB | Checks a scene against a reference video's motion |
| `argo` | About 30 MB | Records a running web app as footage |
| `playwright` | About 150 MB | Screenshots and timeline scrubbing in Studio |
| `devtools` | Small | Console errors and performance traces |
| `firecrawl` | Small | Research for a named topic |

The script writes `~/.claude/branded-video-pipeline-setup.json` so the skill knows it has made the offer. Remotion installs only when you name it, because it needs a paid company licence.

### Fill in your brand kit

Open `~/.claude/skills/branded-video-pipeline/brand/` and complete `BRAND.template.md` and `brand.json`. Add your logo files to `brand/logo/`. Better still, copy the folder into your project and keep the kit there. Keep your own brand files out of any public copy of your work.

Without a kit, the skill uses neutral defaults and calls the result a draft.

### Open the guide

```bash
open ~/.claude/skills/branded-video-pipeline/guide.html
```

Its tabs walk through the process, the style gallery, the agents and services Claude uses, and how to keep the cost down.

## Services, costs and data

Every service is optional unless the table in [`services.md`](../skills/branded-video-pipeline/references/services.md) says "Always". That file lists each service with a link, and says which ones cost money or upload data. Claude asks before it uses those.

Two to know about:

- **Remotion** needs a paid company licence for some uses. The skill builds in HyperFrames unless you ask for Remotion.
- **VoiceStudio's** default voice model is licensed for non-commercial use only. Check its licence before you voice an external film with it.

## Check it works

Start a new Claude Code session and ask:

> What skills do you have for making decks and videos?

You should see `zen-deck` and `branded-video-pipeline`. If you don't, check that `SKILL.md` sits directly inside each folder, then restart Claude Code.
