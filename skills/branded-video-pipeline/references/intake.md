# Intake: the questions, their options and the defaults

Read this when intake starts (`../SKILL.md` section 2). It holds what each question offers and recommends, what to say in one line alongside them, and the defaults that aren't asked. Paths are relative to this `references/` folder.

## The questions

a. **Motion style**, unless the user named one. Use the chooser table at the top of `motion-styles.md` and `style-index.md` to recommend the best fit for this content, plus two alternatives. Each option's description gets a one-line reason tied to this content, its example video link and its likely cost tier. As round one goes out, open the gallery at the top recommendation (`bash open-guide.sh <style-id>`, from this folder; the id is the style's full menu name in lower case, with every run of other characters turned into one hyphen, as in `kurzgesagt-flat-vector-with-depth`), so the user sees the look while they answer, and say the gallery filters every style by use case and likely cost. Use one style per video unless mixing makes it clearly better (rule in `motion-styles.md`).

b. **Voiceover.** Generate an AI voiceover / I'll provide a voiceover or talking head (now or later) / no voiceover. What each answer triggers is in `audio-and-voice.md`. A supplied talking head uses `talking-head.md` without asking.

c. **Background score.** Recommend yes for anything narrated over about 10 s. The recommended option carries a mood brief you write from the content ("quiet, a little tense, resolves warm"); the user can type their own mood in Other.

d. **Audience and ambition,** one question with four ready-made pairs. Other covers the rest.
   - **Internal, Standard** (recommended for most): a wow built to the bar, at the efforts in `../SKILL.md` section 4.
   - **Internal, Lean:** a short-lived piece. Strong craft and one showstopper, at `../SKILL.md` section 4's lower Lean costs.
   - **External, Standard:** seen outside your organisation. Adds the brand-approval step and the licence checks below.
   - **External, Showcase:** a launch, a keynote or anything long-lived. Every scene pushed, the showstopper at xhigh.

   Say in the descriptions that ambition sets how hard each scene is pushed and roughly what the build costs, and that it never changes the brand or the approval gates. **The audience decides:**
   - **External:** the brand-approval reminder at hand-off; the VoiceStudio licence note in the storyboard's voice line and at hand-off; music licensed for external use, with any credit in the video description field; real recorded sound may use CC BY, credited the same way.
   - **Internal:** no music credit is written anywhere; real recorded sound uses only CC0 and no-attribution licences; a Gemini second opinion, if they ask for one, is offered only after saying the film is internal and the audio would be uploaded.

e. **Approvals,** one pick. Recommend the first for five or more scenes, a style new to this user or team, or a restyle; otherwise the second.
   - **Approve the plan and the look:** sign off the storyboard, then one or two finished sample scenes (the look check, `../SKILL.md` section 3b), then Claude builds the rest without stopping until the render gate.
   - **Approve the plan only:** sign off the storyboard. Claude checks the sample scenes itself, then builds through to the render gate. Less waiting, but if the look isn't what you wanted, you find out at the end.
   - **Just the final check:** no sign-offs. Claude checks its own sample scenes, builds and stops at the render gate.
   - **Auto build:** no stops at all. Claude decides everything, renders, and the user reviews the finished film (`auto-build.md`).

   Every option but the auto build stops at the render gate (`../SKILL.md` section 5).

f. **Sound,** named by what the film gets. Each option's description says what it adds and what it costs, from the table in `sound.md`, including the two caveats it lists. Skip the question for a film with no voiceover and no score.
   - **Sound effects, checked** (the default): effects from earshot's bank where the style uses them, music picked by listening, and every line, the bed and the mix measured.
   - **Plus a listening review** (recommended for Showcase): a draft render just for listening, mapped and scored each round.
   - **Real recorded sound:** licensed field recordings, designed and mastered by `real-sound`.
   - **No sound effects:** the music is mixed by the numbers and not measured.

   If earshot isn't installed, the descriptions say so and offer the install. With the listening review or real recorded sound, say in one line after round two that they can also ask for a Gemini second opinion or custom sounds (`sound.md`, "Two extras"). Don't ask about them.

g. **Independent reviewer.** Recommend yes for Standard and Showcase, and for any build with Sonnet builders, Lean included: the reviewer is Opus, so it is the one place Opus taste checks the whole cut. Recommend no for a Lean build on Opus. Yes: "A fresh agent that hasn't seen the plan reviews the cut from its frames, words and facts, scores it against the bar and sends back the worst problems. One Opus agent, one round. What its fixes can't close goes to you in the review sheet." No: "Claude checks its own work, at no extra cost, but the one checking is the one who built it." (`../SKILL.md` section 5)

h. **Builder model,** one pick. It sets the model for the `bvp-scene-builder` agents.
   - **Sonnet** (the default, and the recommendation for Lean): faster and cheaper. Fine for a style that reuses the kit's components. The session writes a design card for each scene first (`design-cards.md`), so the builders carry out decisions rather than make them.
   - **Sonnet, showstopper on Opus** (recommended for Standard and Showcase): every scene on Sonnet except the showstopper, which gets its own Opus agent. One Opus agent buys the best taste where it counts most.
   - **Opus:** the safest and the most expensive. Recommended for a Medium, High or Highest cost style, or when several scenes need a mechanic the kit doesn't have. A past film built on Sonnet had to be rebuilt on Opus.

   Say that effort still follows the ambition and the scene, and that the choice changes only the builders: the reviewer stays on Opus. Skip the question in an auto build, which uses Sonnet.

i. **Length,** only when there's no script to estimate it from: 30 s, 60 to 90 s, 2 to 3 minutes, or a length typed in Other. Aspect ratio is 16:9 unless the user asks or the use needs it (a vertical social cut).

## Say in one line with the questions, when it applies, rather than asking
- **Known traps,** in round two's lead-in, as a free line and never a blocker: "Anything that has gone wrong in past films? Zones to keep clear, words that must be exact, things you always change." Put the answer into `BUILD-KIT.md` as checkable rules (`fixes.md` section 4).
- **Notes in one list.** Tell the user once: watch the draft end to end and send one list, marking each note as a tweak or a change of mind. Each extra round reopens scenes already built (`fixes.md` section 7).
- **Framework: HyperFrames,** never asked. HyperFrames (Apache-2.0, on GSAP's free licence) is HTML + GSAP, with a Studio preview, click-to-edit and Framey. Use Remotion only when the user names it or the project already has Remotion code, and then say that Remotion needs a paid company licence for a company above its free threshold, so the team should confirm it has one. Existing Remotion source can be ported instead, with `/remotion-to-hyperframes`.
- **The brand kit:** use the project's `brand/` folder if it has a filled-in kit. If it still holds only the template, ask for the kit (`brand-kit.md`) before the look check, and say that a neutral default will be used for a draft. An installed brand skill can stand in for the kit if the user names it.
- **Missing tools this build would use,** including this skill's agents (`tooling.md`). Check the source against "When to suggest which tool" there, and offer each in one line with its cost: reanimate when the user brought a reference video or site to match, argo when the film shows a live web product, and the pinned logo sets when the storyboard names other companies' tools. Never block on an install.

## Don't ask; use these defaults

- **Length sets the process.** Take the target length from the user, or estimate it from the script at about 150 words a minute:

  | Length | Process |
  |---|---|
  | Under 5 min | The build in `../SKILL.md` section 4, in one pass |
  | 5 to 15 min | Chapters and waves (`long-films.md`); from 10 minutes also one file per chapter and the usage note |
  | Over 15 min, animated | Don't build it as one film: say it's past what the pipeline is built for, and offer a series of shorter films, or 10 to 15 minutes of animation inside a longer edit |
  | Over 15 min, an edit of existing footage | Not a scene build. Hand off to `talking-head-recut`, `montage` or `embedded-captions`, and bring only the brand (`brand-kit.md`) and the talking-head layout |

- **Resolution: 4K.** Author at 1920×1080 (or the matching 1080 preset) so every size in the references holds. Render at 3840×2160 (2160×3840 for 9:16, 2160×2160 for 1:1): HyperFrames `npx hyperframes render --resolution 4k`, Remotion `--scale=2`. Feed footage and images in at 4K and use 1080p proxies only for preview. Re-encode a slow-seeking source to H.264 with a short GOP (`-g 24`). Drop to 1080p only if asked.
- **Docs:** a project folder in the user's Drive. If they name a folder, at any point, move the docs there.
- **Brand:** the bundled files.
- **Model and effort:** every agent's model and effort come from the tables in `../SKILL.md` section 4, with the builders' model set by question h. A skill can't set the main conversation's model past one turn, so the storyboard, the look check and the coalesce run on the session's own setting. When round one goes out, add one line recommending Sonnet at high effort for those steps (the user switches with `/model`) if the session is on another model or effort. Opus at xhigh or max buys little here and is paid on every turn of a long session. Pair Sonnet with Opus as the advisor (`/advisor`): the session consults it before it commits to a plan, before it calls a gate done and when it is stuck. Say it once, and never block on it.
