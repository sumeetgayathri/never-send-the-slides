# Philosophy: own the story, outsource the visuals

These skills follow one belief: **AI does its best visual work after you have nailed your narrative.** This page sums up the argument from [Owning the story and outsourcing visuals to AI](https://martinfowler.com/articles/never-send-slides/owning-the-story.html). Read the article for the full version, the worked examples and the author's reasoning.

## 1. Own the narrative

Nailing the narrative is the hardest part of presentation design. Once you have it, you can tell your story without slides. Slides then become a complementary visual channel, tied tightly to your speech.

The article leans on the Fourthought pattern from *Presentation Patterns*. It has four stages:

1. Capture unstructured ideas.
2. Organise the ideas in a sequence.
3. Drop the non-essential ideas, so the story stays sharp.
4. Turn the outline into a deck, last of all.

AI can't do stages one to three for you. It can't get into your head and find what you want to say.

## 2. Write your speech

Once you feel good about the narrative, write it down as a speech. Write what you would say if you had no slides. A written speech gives you three things:

- **A timing.** At a standard speaking rate, 1,500 words take about 10 minutes. Allow for Murphy's law, and budget 20.
- **A coherence test.** If your idea makes sense without slides, strong visuals will lift it.
- **A tight specification.** AI designs against your words, not against its guesses.

## 3. The script scopes the deliverable

Give AI a speech and it produces a very different deck from "build me a deck from this document". The article's examples show the effect: minimalist slides, many builds and transitions, and placeholders where you can drop in your own images. Add your media assets and your style guide, and you exert more creative control still.

The [`zen-deck`](../skills/zen-deck/) skill packages this approach.

## 4. A voiceover is the spine of an AI video

A script constrains AI slides. A voiceover or a piece to camera, with its subtitle file, constrains AI motion graphics in the same way. The words set the clock. The motion follows.

Your own diagrams and visual concepts push the result further. AI animates your ideas. It does not invent them.

The [`branded-video-pipeline`](../skills/branded-video-pipeline/) skill packages this approach. It builds in [HyperFrames](https://hyperframes.heygen.com) by default, and in [Remotion](https://www.remotion.dev) only when you ask. Both turn web technology into video, so you keep full control of colours, shapes and illustrations.

## 5. Why not one-shot it?

The skills can do more than you may want them to. In theory, you could give them a rough document, let them write the narrative and script, and walk away. The article advises against it.

- **Slides.** If you don't care enough about a topic to nail the narrative, someone else should present it. An unconstrained prompt gives wordy slides. Your audience reads ahead and steals your narrative before you speak.
- **Videos.** AI tends to write plausible text with little meaning. Without creative control of the narrative, you get good-looking slop.
- **Synthetic people.** AI avatars, AI footage and synthetic voiceovers often sound inauthentic. If you care about the topic, lend it your voice or your face. Your human imperfection beats the uncanny perfection of an AI voice. If you feel camera-shy, use a simple voiceover. Closed captions help a global audience follow your accent.

The article closes on the point of the whole series: AI-generated slides and videos are most useful to skilful presenters. Own the narrative and let it drive the AI.

## How the skills put this into practice

| Principle | What the skills do |
|---|---|
| Your words come first | `branded-video-pipeline` ranks sources. Your voiceover script comes first, then your narrative, then a document, then a bare topic. It builds to your exact words and doesn't rewrite them |
| Narrative before design | `zen-deck` writes down the thesis, the "what is" and "what could be" contrast, the turn, the emphasis lines and the ask before it plans a single slide |
| Minimal slides | `zen-deck` allows one idea per slide, with no bullet lists, footers, agenda slides or logos on every slide |
| Words set the timing | `zen-deck` times click builds to the words of the talk. `branded-video-pipeline` times scenes and key visual beats to word timestamps from your recording |
| Your recording is the clock | When you supply a voiceover or talking head, the video skill never lays a generated voice over it |
| Constraints beat guesses | Both skills take a style guide or brand kit and check the output against it |
| Human review stays in the loop | `zen-deck` saves its slide plan as `PLAN.md`, and stops for your approval when you ask. `branded-video-pipeline` publishes a storyboard and voiceover script for approval, and renders at 4K only when you say so |

## Where the skills offer more than the article advises

The video skill can also write a storyboard and a voiceover script from a topic, and it can generate an AI voice with VoiceStudio, HeyGen or Kokoro. It offers these for cases where authenticity isn't a concern. It says so when you bring only a topic, and it never blocks you. The default advice stays the same: bring your own script, and bring your own voice.
