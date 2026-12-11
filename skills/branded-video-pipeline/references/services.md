# Services Claude can call

Generated from `services.json` by `build-style-gallery.py`. Edit the JSON, then run `python3 references/build-style-gallery.py`.

Claude calls these through the agents in `../agents/`, through MCP servers or through command lines. Each is optional unless the table says always. `tooling.md` says how to check for one and how to install it. Marks belong to their owners and name the product only.

## Build the film

| Service | Used | What it does |
|---|---|---|
| [HyperFrames](https://hyperframes.heygen.com) | Always | Builds every film: HTML and GSAP rendered to MP4, with a Studio preview, lint and a 4K render. |
| [GSAP](https://gsap.com) | Always | Drives every animation inside the compositions. |
| [ffmpeg](https://ffmpeg.org) | Always | Cuts, crops, mixes audio and shrinks the sheets Claude looks at. |
| [Remotion](https://www.remotion.dev) | Only if you ask | A second build framework. It needs a paid company licence, so Claude asks first. |

## Voice and words

| Service | Used | What it does |
|---|---|---|
| [VoiceStudio](https://github.com/debpalash/VoiceStudio) | First choice for a generated voice | Free local voiceover with voice design and cloning. Its default voice model is licensed for non-commercial use only. That is fine for an internal film. Check that the voice is cleared before the film goes outside your organisation. |
| [HeyGen](https://www.heygen.com) | Fallback | Voiceover when VoiceStudio isn't there. Also catalogue music, avatars and cutouts. |
| [Kokoro](https://github.com/hexgrad/kokoro) | Last fallback | Free text-to-speech when nothing else is available. |
| [Parakeet](https://huggingface.co/nvidia/parakeet-tdt-0.6b-v2) | With a voiceover or talking head | Times every word, so visuals land on the spoken word. Claude then snaps each time to the silences. |

## Sound

| Service | Used | What it does |
|---|---|---|
| [earshot](https://github.com/Leonxlnx/earshot) | When sound is on | Measures loudness, describes and ranks sounds, picks the score, places effects and reviews the mix. It runs on your Mac and nothing leaves it. |
| [Gemini](https://ai.google.dev) | Optional, with your consent | A second opinion on the mix. It uploads the audio to Google, so Claude only asks. |

## Look, footage and research

| Service | Used | What it does |
|---|---|---|
| [Higgsfield](https://higgsfield.ai) | If you ask, and you approve the credits | Generates image-to-video clips, such as animated characters or backgrounds. Claude quotes the credits first. |
| [Figma](https://www.figma.com) | Optional | Pulls brand assets and frames into scenes. |
| [Firecrawl](https://www.firecrawl.dev) | For research | Reads sources and grabs brand assets from websites. |
| [Playwright](https://playwright.dev) | Optional | Screenshots key frames in Studio and checks the layout by eye. |
| [Chrome DevTools](https://developer.chrome.com/docs/devtools) | Optional | Console errors, performance traces and CSS checks on heavy scenes. |
| [reanimate](https://github.com/NiazMorshed2007/reanimate) | When you bring a reference | Measures a reference video's motion in numbers and checks a scene against it. |
| [argo](https://github.com/shreyaskarnik/argo) | For a live web product | Records a real, running app as footage for product scenes. |
| [Simple Icons and SVG Logos](https://simpleicons.org) | When a scene names a tool | Logos and icons for other products. A mark names the product and never decorates. |

## Docs and delivery

| Service | Used | What it does |
|---|---|---|
| [Google Drive, Docs and Sheets](https://drive.google.com) | Optional | The storyboard and script arrive as Google Docs, and the review sheet as a Google Sheet. |
