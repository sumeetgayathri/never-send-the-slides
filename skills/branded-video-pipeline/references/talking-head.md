# Talking-head layout (the default; don't ask)

Applies whenever the user supplies a talking head. Use split screen or a rectangular picture-in-picture only if they ask.

- **Open and close full screen.** The first and last shots are the speaker, full frame.
- **In between, a circle at bottom right.** About 340 px in diameter at 1920×1080, 48 px in from the right and bottom edges, with a thin white ring, an accent-colour hairline and a soft shadow. The motion graphics take the rest of the frame and stay clear of the circle and its shadow. Captions sit to the left of it.
- **Frame head and shoulders inside the circle.** Centre the head horizontally, with the eyes slightly above the circle's centre. Scale so crown to chin is about 40% of the diameter, which leaves the shoulders visible across the lower part of the circle. Don't eyeball it: pull stills at a few points (`ffmpeg -ss <t> -i <file> -frames:v 1 still.png`), look at them, measure the head's centre and height, and set the crop from those numbers. If the speaker moves, keyframe the crop so the head stays centred. Check it in a snapshot.
- **Back to full screen for emphasis, when it helps.** A key claim, the emotional peak or a direct ask can go back to full screen. That's your call, so mark those moments in the storyboard (each scene's Speaker field). The circle mask expands to the frame edge (expo in-out, about 0.9 s) and shrinks back the same way. Keep it rare enough to stay emphatic.
- Finish the footage with `/talking-head-recut` (graphics over the untouched clip) or `/embedded-captions`.

The recording is the clock: `audio-and-voice.md` (path 1) says how to time the scenes to it.

**Right-third layout.** If the style is Employer-brand frame, its spec (`styles/eb-frame.md`) replaces this layout: the speaker holds a full-height panel in the right third, not a circle, and the motion graphics fill the left two thirds.
