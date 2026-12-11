# Google Workspace deliverables

The storyboard, the VO script and the review sheet go to Google Drive, so stakeholders can comment in tools they already use. Keep a local copy in the project too (`STORYBOARD.md`, `VO_SCRIPT.md`, `REVIEW_SHEET.csv`) because the build agents read the local file as their source of truth.

## How to create them

**Google Drive connector (preferred).** `create_file` converts uploaded content to native Google types:

| Deliverable | `title` | `contentMimeType` | Content | Becomes |
|---|---|---|---|---|
| Storyboard | `<Project>: Storyboard v1` | `text/html` | HTML (headings, a table per scene, optional frame thumbnails as base64 `<img>`) | Google Doc |
| VO script / cue sheet | `<Project>: VO script v1` | `text/html` | HTML | Google Doc |
| Review sheet | `<Project>: Review sheet` | `text/csv` | CSV | Google Sheet |

Upload with `textContent`. Create a project folder (`application/vnd.google-apps.folder`) and put all three in it, unless the user names a folder (`parentId`, find it with `search_files`); if they name one later, move the files there.

**Revisions.** Edit the files in place, so the links never change and Drive keeps the version history: the Google Docs connector's `update_doc` for the storyboard and VO script, and the Google Sheets connector's `update_values` for the review sheet. Read the `google-workspace` skill before the first edit; it has the position and range helpers. Say what changed in a line, and note it in the doc's revision line at the top ("v2, 5 Nov: scenes 3 and 7 rewritten"). Only if those connectors aren't attached, post a new file with a bumped version (`v2`), add `(superseded)` to the old one's title via `update_file`, and give the user the new link.

**No connector.** Try the `google-workspace` skill. If neither is available, write `.docx` (via `docx` skill) and `.xlsx` (via `xlsx` skill) locally, tell the user they weren't uploaded and why, and suggest connecting Google Drive.

Style all docs with your brand kit: its heading and body fonts, its text colour, the accent only as a small mark (a rule or label), sentence-case headings, and copy that follows `../brand/voice.md` if you have one.

## Storyboard doc

Top: project title, a revision line, one-paragraph thesis, the 3 to 5 supporting points, target length, aspect ratio, audience (internal or external), ambition, framework, chosen motion style, the voice (engine, voice and the sample's path; with VoiceStudio's default engine on an external film, its licence note), music decision, sound level, and whether the independent reviewer is on. Then the concept check (`../SKILL.md` section 3): the three-sentence retell, and how many scenes are pictures or pages, events or states.

Then one block per scene:

| Field | Content |
|---|---|
| Scene | Number and short name |
| Timing | Estimated in/out (`0:12–0:21`) |
| Visual concept | What the viewer sees and how it moves, specific enough to build from |
| Signature move | The scene's one ambitious, subject-grounded move (`../SKILL.md` section 7) |
| Speaker | With a talking head: full screen, circle, or off (`talking-head.md`) |
| On-screen text | Exact copy |
| Narration | Exact VO line |
| Audio notes | Music behavior, and the sound each beat gets (or "none" on purpose). With sound on, these become the sound kit's cues (`sound.md`) |
| Shot type | P (picture) or G (page), and E (event) or S (state), from the concept check |
| Approval | Blank, for the reviewer |

After the scenes, the **facts table**: one row per number, date, quote or factual claim on screen or in the words.

| Claim as it appears | Scene | Source and link | The source's exact wording | Date or period |
|---|---|---|---|---|

The reviewer checks the cut against it, and anything on screen that isn't in it is a defect.

End with an "Open questions" list. Approval gate: ask the user to comment in the doc or reply in chat; read comments back before revising.

## VO script / cue sheet doc

A performer-friendly version: one row per line with scene, timecode, the line (large, with pause marks `/` and emphasis in bold), and what's on screen at that moment. Add a short delivery note at the top (pace, tone, a reference). For a talking head, add framing notes: eyeline to lens, head and shoulders in frame with room around them, since the same footage is used full screen and cropped to the bottom-right circle.

## Review sheet (Google Sheet)

Created at the render gate, alongside the key stills and the Studio preview, one row per scene. Columns:

`Scene` · `Timecode in` · `Timecode out` · `On screen` · `VO line` · `Preview link` · `Reviewer` · `Change requested` · `Priority (must/nice)` · `Status (open/done/won't do)` · `Notes from build`

Fill the first six columns; leave the rest for reviewers. With sound on, put each scene's sound result in `Notes from build` (its effects, and any cue that missed), and the mix's loudness and the critique's verdict, if it ran, in a note above the table. Freeze the header row (`update_spreadsheet`; if that isn't available, say so, so the user can do it in one click). `Preview link`: the Studio/published preview URL with a timestamp if one exists, otherwise blank.

To apply feedback: re-read the sheet (`get_values`, or `read_file_content` on its ID), act on every `open` row, then write each row's `Status` and `Notes from build` back into the same sheet with `update_values`, and report what changed per row. Without the Sheets connector, post a new `Review sheet v2` with those columns filled in, rather than claiming you updated the original.
