# Auto build: Claude decides, no approvals

Use it when the user picks it at intake (the approvals question in `intake.md`), or asks for it in their own words ("auto build", "just make it", "decide for me", "don't ask me anything"). Then skip the intake rounds and every approval, and build through to the rendered film.

**Stop and ask only** when there's no source yet, or the film would be over 15 minutes of animation (the length table in `intake.md`). Ask that one question, then continue.

**Decide with these defaults,** unless the request says otherwise:

| Choice | Auto default |
|---|---|
| Style | The chooser's top recommendation for this content |
| Framework | HyperFrames, never Remotion |
| Audience | Internal, unless the source or request says it's for clients, the public or an event. When unsure, treat it as external, which only adds checks |
| Ambition | Standard |
| Builder model | Sonnet, the default, with design cards. Opus, or Sonnet with the showstopper on Opus, only if the brief names it |
| Reviewer | On: nobody else sees the cut before it renders, so the independent reviewer is its one outside check |
| Voiceover | The user's VO or talking head if they supplied one. Otherwise generated, for a script or prose meant to be heard. None for a sting or title card. You pick and lock the voice (`audio-and-voice.md`) |
| Score | Yes, for anything narrated over about 10 s, with a mood brief you write from the content |
| Sound | Sound effects, checked, if earshot is installed; otherwise no sound effects. Never the listening review, real recorded sound or either extra |
| Length and aspect | The user's. Otherwise estimated from the script (about 150 words a minute), in 16:9 |
| Docs | Google Docs and the Sheet in a project folder in the user's Drive if the connector is attached, otherwise local files |
| Brand | The bundled files |
| Tools | Only what's already installed. Never install anything in an auto build; use the fallbacks |

**What still happens:**

- The storyboard and VO script are written and published as docs, so there's a record, but nothing waits for sign-off. The concept check still runs on the storyboard (`../SKILL.md` section 3).
- The look check runs as always (`../SKILL.md` section 3b), reviewed by you against the bar and the brand instead of the user. Fix it until it passes, then write `BUILD-KIT.md` (and `audio/cues.json` with sound on) and build.
- Checks, the review and fix passes run as usual (`../SKILL.md` section 5). Then render at 4K without waiting, and deliver (section 6) with the review sheet beside the finished film.
- Every decision gets one line with its reason, recorded in `PIPELINE-STATE.md`, under "Decisions made by Claude" at the top of the storyboard doc, and in the hand-back, so the user can change any of them.
- The rules don't relax. The brand, the no-invented-facts rule, the brand-approval reminder for an external film and the VoiceStudio licence note all hold. Nothing is shared outside the user's own Drive.
- A film of 10 to 15 minutes can still stop when a usage window runs out. It stops at a wave boundary, and the resume line in `long-films.md` continues it.

Changes after delivery go through the normal render gate, unless the user asks for another auto build.
