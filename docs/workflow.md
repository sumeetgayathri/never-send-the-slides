# Workflow: from idea to deck or video

The skills cover the last two steps of a longer process. You do the first four steps yourself. That is the point.

```
1. Capture ideas  →  2. Order them  →  3. Cut to the story  →  4. Write the speech
                                                                      │
                                              ┌───────────────────────┤
                                              ▼                       ▼
                                   5a. Deck with zen-deck    5b. Video with branded-video-pipeline
```

For steps one to three, read [Nail your narrative](https://martinfowler.com/articles/never-send-slides/nail-your-narrative.html) in the same series.

## Step 1 to 3: nail the narrative

Capture every idea, unstructured. Put them in order. Then cut anything that doesn't serve the story. Don't open slideware yet.

You have finished when you can tell the story out loud, with no slides.

## Step 4: write the speech

Write what you would say. Use plain, spoken sentences.

- **Time it.** 1,500 words take about 10 minutes at a standard speaking rate. Budget double for the real talk.
- **Read it aloud.** Fix every sentence that trips your tongue.
- **Check the idea.** If the story doesn't work without slides, slides won't save it.

Save the speech as a text or Markdown file. Put one sentence or cue on each line.

## Step 5a: build a deck with `zen-deck`

**Inputs**

| Input | Notes |
|---|---|
| The narration | An `.srt` file with timings is best. A plain script works too |
| A style guide | A brand PDF or Markdown file, a website URL, a list of colours and fonts, an existing deck or template, or an installed brand skill. With none, the skill offers a neutral default |
| Your assets | Logos, headshots, screenshots, product images. The skill leaves placeholders for any you skip |
| Your audience | One line is enough |

**What happens**

1. Claude asks at most two questions: PowerPoint or Keynote, and which style guide.
2. It writes your style into a `theme.json` beside the deck, and tells you what it had to guess.
3. It finds the story: the thesis, the contrast between what is and what could be, the turn, the lines you would underline, and the ask.
4. It saves the slide list as `PLAN.md`. Ask to approve it first if you want a stop here.
5. It builds the deck with a script, `deck/deck.js`. It adds Morph (PowerPoint) or Magic Move (Keynote), click builds timed to your words, and speaker notes.
6. It renders the slides and checks them as your audience will see them.

**What you get**

- A `.pptx` or `.key` file you can improve by hand.
- Speaker notes that say what to say, when to click and how to deliver each slide.
- A `theme.json` and `deck/deck.js`. Edit the theme and re-run `node deck/deck.js` to restyle the whole deck in seconds.

Edits you make directly in PowerPoint or Keynote don't flow back into the script. Rebuilding a Keynote deck also re-applies its effects, which takes minutes and replaces hand edits.

## Step 5b: build a video with `branded-video-pipeline`

**Inputs, best first**

1. A voiceover recording or talking-head video, with a subtitle file. Your words set the clock.
2. A voiceover script, if you will record later. The skill builds to estimated timing, then retimes when your recording arrives.
3. A narrative, a document or notes.
4. A topic only. The skill researches and writes the script, and you steer at the storyboard. The article advises against this route for anything you care about.

Add your own diagrams and visual concepts if you have them. Fill in your brand kit in `brand/` first (see [install](install.md)).

**What happens**

1. **Read and find the big idea.** Claude reads all of your source and writes a one-paragraph thesis.
2. **Intake, two rounds.** It recommends one of 50 motion styles, with two alternatives. It asks about voiceover, score, audience and ambition, approvals, sound, reviewer and builder model.
3. **Storyboard.** It writes a storyboard and a voiceover script. They arrive as Google Docs when the Google Drive connector is attached. Without it, you get local `.docx` and `.xlsx` files.
4. **Look check.** It builds one or two scenes on your brand kit and shows you a contact sheet.
5. **Parallel build.** A team of agents builds the scenes. Each agent runs on the model and effort that suits its job.
6. **Review.** An independent reviewer scores the cut. Claude fixes the worst problems.
7. **Draft, then 4K.** You watch a draft. Claude renders at 4K only when you say so.

**What you get**

- A finished MP4.
- A storyboard, a script and a review sheet.
- A project folder you can edit by prompting specific scenes, or in the HyperFrames Studio.

## Which route should I take?

| You have | Use |
|---|---|
| A live talk and a deck to go with it | `zen-deck` |
| A talk you want to share as a video, and you can record your voice | Record the voiceover, then `branded-video-pipeline` |
| A talk you want to share as a video, and you are camera-shy | A plain voiceover with captions, then `branded-video-pipeline` |
| A deck and a video from one story | Write the speech once. Run `zen-deck` on the SRT, and the video skill on the recording |

## A worked example

The article builds both outputs from one script, about the perils of brainstorming:

- A deck with 66 slides and 155 builds and transitions, made with no visual references.
- A second deck of 61 slides and 107 builds, made after adding a pack of images.
- A video from the voiceover and subtitles, then a better one after adding shortlisted visuals and the brand.

Compare them in the [article](https://martinfowler.com/articles/never-send-slides/owning-the-story.html).
