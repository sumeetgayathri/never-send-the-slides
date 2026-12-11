---
id: audio-reactive
name: Audio-Reactive & Beat-Synced
aliases: [music visualizer, audiogram, beat sync, sound-reactive motion, spectrum animation, podcast audiogram]
energy: high
explainer: false
best_for: [music releases, podcast clips/audiograms, DJ and event promos, sonic logos, beat-cut social edits]
aspect_ratios: [1:1, 9:16, 16:9]
typical_duration_s: [10, 30, 60]
fps: 30 (60 for fast tracks)
frameworks: [remotion, hyperframes, claude-motion]
requires_shared_conventions: README.md#shared-conventions
---

# Audio-Reactive & Beat-Synced

![Audio-Reactive & Beat-Synced: still frame at 2.2 s](images/17-audio-reactive.png)

*Screen grab: the frame at 2.2 s, rendered in headless Chrome from the HyperFrames example in this spec.*

**See it in the wild:**

- [RedXPoison, 480,000-particle audio visualization (VICE Creators)](https://creators.vice.com/en_us/article/480000-particles-compose-this-undulating-audio-visualization): an audio-reactive piece that moves with Tipper's “The Re-Up”.
- [Interactive & Immersive HQ, “Audio-reactive visuals”](https://interactiveimmersive.io/blog/technology/audio-reactive-visuals-and-how-to-use-them/): a survey of music visualizers, concert visuals and LED walls.

## 1. Summary

Here the soundtrack *drives* the visuals. Bars, rings, blobs and type swell with amplitude, kick drums punch the scale, hi-hats flicker the particles, and scene cuts land exactly on downbeats. There are two layers. **Reactive** motion reads the audio's frequency bands every frame (bass, mids, highs). **Choreographed** motion locks bigger events to a beat grid derived from BPM. Done well, it makes viewers *feel* the edit. It covers music releases, podcast audiograms and any piece where sound is the hook.

## 2. Visual DNA

- **Central emitter:** A circle, logo or cover art at the center, ringed by radial spectrum bars, or a horizontal waveform or spectrum along the bottom (audiogram).
- **Bass = scale, highs = sparkle:** Low frequencies drive size, glow and camera shake. Mids drive color and rotation. Highs drive particle flicker and fine detail.
- **Dark stage:** A near-black background with neon or saturated gradients. Additive glow on peaks.
- **Smoothing:** Values are smoothed (attack fast, release slow), so motion looks musical, not jittery.
- **Beat accents:** On downbeats there is a 2-frame flash, a background color swap or a hard cut.
- **Cover art (optional):** Album art or a speaker photo in a rounded square or circle that pulses gently.

## 3. Design tokens

```json
{
  "color": {
    "bg": "#07070C",
    "bars": ["#00F0FF", "#7A5CFF", "#FF3DAA"],
    "core": "#FFFFFF",
    "glow": "rgba(122,92,255,0.55)",
    "flash": "#FFFFFF",
    "audiogram": { "bg": "#111216", "wave": "#F5F5F7", "accent": "#FFB800" }
  },
  "audio": {
    "numberOfSamples": 64,
    "bands": { "bass": [0, 4], "mids": [5, 20], "highs": [21, 63] },
    "attack": 0.6,
    "release": 0.12,
    "bpm": 124,
    "beatFrames_30fps": 14.5,
    "barBeats": 4
  },
  "mapping": {
    "bassToScale": [1.0, 1.18],
    "bassToGlowPx": [10, 60],
    "midsToHueShiftDeg": [0, 40],
    "highsToParticleAlpha": [0.1, 0.9],
    "shakePxMax": 6
  },
  "type": {
    "display": "'Archivo', 'Inter', sans-serif",
    "weight": 800,
    "sizes_px_1080h": { "title": 96, "artist": 40, "caption": 44 },
    "captionFont": "'Inter', sans-serif"
  },
  "timing": {
    "flashFrames": 2,
    "cutOnBeat": true,
    "titleInOnBeat": 1,
    "captionWordSync": "per word timestamps"
  },
  "easing": {
    "smoothing": "one-pole filter: v = v + (target - v) * (target > v ? attack : release)",
    "beatPunch": "expo-out decay over 6–8 frames"
  }
}
```

## 4. Typography rules

1. Track titles use a heavy grotesk (Archivo 800, all caps) with tight tracking. The artist name sits under it in the same family at weight 500.
2. Type reacts *gently*, with a scale of 1.0–1.04 on kicks. Readability first.
3. Audiogram captions are word-by-word, synced to speech timestamps, with the active word highlighted in the accent color.
4. Keep text out of the central emitter's area.

## 5. Motion language

- **Analysis:** Get amplitudes per frame (`visualizeAudio` in Remotion, or pre-analyzed JSON for HyperFrames). Split them into bass, mids and highs by averaging bins.
- **Smoothing:** Apply attack and release so peaks rise fast and fall slowly.
- **Beat grid:** `beat(f) = floor(f / beatFrames)`, with `phase = (f mod beatFrames) / beatFrames`. A kick punch is `1 + 0.12 · e^(−phase·6)`.
- **Choreography:** Cuts, title entrances and color swaps happen on downbeats (every 4 beats) or on drops. Never place them off-grid.
- **Reactive layer:** Radial bars (length = band value), core scale (bass), glow radius (bass), hue drift (mids) and particle twinkle (highs).
- **Camera:** A subtle shake on big bass hits (≤ 6 px, seeded) and a slow continuous rotation of the ring (one revolution per 8 bars).

| Element | Driver | Range |
|---|---|---|
| Core scale | bass (smoothed) | 1.00 → 1.18 |
| Ring bar length | per-bin amplitude | 10 → 220 px |
| Glow radius | bass | 10 → 60 px |
| Hue shift | mids | 0 → 40° |
| Particle alpha | highs | 0.1 → 0.9 |
| Flash | downbeat | 2 frames |
| Cut | every 4 or 8 beats | — |

## 6. Transitions

- **Cut on the downbeat** is primary.
- **Flash cut:** Flash white for 2 frames on the beat, then cut.
- **Drop zoom:** On the drop, punch the camera in 1.3× with expo-out and swap the palette.
- **Avoid:** Slow crossfades and any transition that ignores the beat.

## 7. Composition

- **Visualizer (1:1 or 9:16):** The emitter is centered with the ring around it. Title on top, artist below, with platform-safe margins.
- **Audiogram (9:16 or 1:1):** Speaker art or a photo in the upper half, the waveform across the middle, captions in the lower third.
- **16:9:** The emitter sits off-center on the left third, with the track info on the right.

## 8. Implementation

### 8.1 Remotion (TSX)

Remotion analyzes audio in the browser with `@remotion/media-utils`. `useAudioData()` loads the file, and `visualizeAudio()` returns amplitudes for the current frame.

```tsx
import {AbsoluteFill, Audio, staticFile, useCurrentFrame, useVideoConfig, random} from 'remotion';
import {useAudioData, visualizeAudio} from '@remotion/media-utils';

const avg = (a: number[], i0: number, i1: number) => a.slice(i0, i1 + 1).reduce((s, v) => s + v, 0) / (i1 - i0 + 1);

export const Visualizer: React.FC<{src?: string; bpm?: number; title: string; artist: string}> =
  ({src = 'track.mp3', bpm = 124, title, artist}) => {
    const frame = useCurrentFrame();
    const {fps, width, height} = useVideoConfig();
    const music = staticFile(src);
    const audioData = useAudioData(music);
    if (!audioData) return null;
    // Smooth by averaging the last 3 frames (stateless, so it stays seekable)
    const spec = [0, 1, 2].map((k) => visualizeAudio({fps, frame: Math.max(0, frame - k), audioData, numberOfSamples: 64}));
    const bins = spec[0].map((_, i) => (spec[0][i] * 0.6 + spec[1][i] * 0.25 + spec[2][i] * 0.15));
    const bass = Math.min(1, avg(bins, 0, 4) * 2.2), mids = avg(bins, 5, 20), highs = avg(bins, 21, 63);
    const beatF = (fps * 60) / bpm, phase = (frame % beatF) / beatF;
    const punch = 1 + 0.06 * Math.exp(-phase * 6);
    const downbeat = Math.floor(frame / beatF) % 4 === 0 && phase < 2 / beatF;
    const shake = bass > 0.8 ? (random(`sh${frame}`) - 0.5) * 6 : 0;
    const cx = width / 2, cy = height / 2, R = 230;
    return (
      <AbsoluteFill style={{backgroundColor: downbeat ? '#16131F' : '#07070C', transform: `translate(${shake}px, ${shake * 0.6}px)`}}>
        <Audio src={music} />
        <svg width={width} height={height} style={{filter: `hue-rotate(${mids * 40}deg)`}}>
          <defs>
            <linearGradient id="g" x1="0" x2="1"><stop offset="0" stopColor="#00F0FF" /><stop offset="0.5" stopColor="#7A5CFF" /><stop offset="1" stopColor="#FF3DAA" /></linearGradient>
          </defs>
          <g transform={`rotate(${(frame / (beatF * 32)) * 360} ${cx} ${cy})`}>
            {bins.map((v, i) => {
              const a = (i / bins.length) * Math.PI * 2, len = 10 + Math.min(1, v * 3) * 210;
              return <line key={i} x1={cx + Math.cos(a) * R} y1={cy + Math.sin(a) * R} x2={cx + Math.cos(a) * (R + len)} y2={cy + Math.sin(a) * (R + len)}
                stroke="url(#g)" strokeWidth={10} strokeLinecap="round" />;
            })}
          </g>
          <circle cx={cx} cy={cy} r={(R - 30) * (1 + bass * 0.18) * punch} fill="#FFFFFF"
            style={{filter: `drop-shadow(0 0 ${10 + bass * 50}px rgba(122,92,255,0.55))`}} />
        </svg>
        <div style={{position: 'absolute', top: 90, width: '100%', textAlign: 'center', font: '800 96px Archivo', color: '#fff', letterSpacing: '-0.02em', opacity: 0.6 + highs}}>{title}</div>
        <div style={{position: 'absolute', bottom: 110, width: '100%', textAlign: 'center', font: '500 40px Archivo', color: 'rgba(255,255,255,0.7)'}}>{artist}</div>
      </AbsoluteFill>
    );
  };
```

For long tracks, use `useWindowedAudioData()` (WAV only), so the whole file isn't loaded into memory.

### 8.2 HyperFrames (HTML + GSAP)

The renderer seeks frames out of order, so **pre-analyze** the audio once and embed per-frame band values as JSON. You can do this with an offline script (for example `ffmpeg` piped through an FFT, or a Web Audio `OfflineAudioContext` pass). The page reads `bands[frame]`, so every frame is deterministic. The sample below synthesizes the bands from a seeded beat pattern to keep it self-contained.

```html
<div id="stage" data-composition-id="viz" data-start="0" data-width="1080" data-height="1080">
  <audio class="clip" data-start="0" data-duration="8" data-track-index="3" src="track.mp3" data-volume="1"></audio>
  <canvas id="cv" class="clip" data-start="0" data-duration="8" data-track-index="0" width="1080" height="1080"></canvas>
  <div id="title" class="clip" data-start="0" data-duration="8" data-track-index="1">AFTERGLOW</div>
  <div id="artist" class="clip" data-start="0" data-duration="8" data-track-index="2">NOVA ARC</div>
</div>
<style>
  #stage{background:#07070C;overflow:hidden}
  #cv{position:absolute;inset:0;width:100%;height:100%}
  #title{position:absolute;top:70px;width:100%;text-align:center;font:800 96px Archivo,sans-serif;letter-spacing:-.02em;color:#fff}
  #artist{position:absolute;bottom:80px;width:100%;text-align:center;font:500 40px Archivo,sans-serif;letter-spacing:.2em;color:rgba(255,255,255,.7)}
</style>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js"></script>
<script>
  const FPS = 30, BPM = 124, BEAT = FPS * 60 / BPM, N = 64, W = 1080, H = 1080;
  // In production: const BANDS = await (await fetch('bands.json')).json();  // [frame][bin] in 0..1
  const hash = (a, b) => { const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); };
  const bandsAt = (f) => {
    const ph = (f % BEAT) / BEAT, kick = Math.exp(-ph * 7), hat = Math.exp(-((f + BEAT / 2) % BEAT) / BEAT * 12);
    return Array.from({length: N}, (_, i) => {
      const lowW = Math.exp(-i / 6), highW = i > 20 ? 1 : 0;
      return Math.min(1, lowW * (0.25 + 0.75 * kick) + (1 - lowW) * 0.25 * (0.5 + 0.5 * Math.sin(f * 0.21 + i * 0.7)) + highW * 0.35 * hat * hash(f, i));
    });
  };
  const cx = document.getElementById('cv').getContext('2d');
  const draw = (f) => {
    const now = bandsAt(f), p1 = bandsAt(Math.max(0, f - 1)), p2 = bandsAt(Math.max(0, f - 2));
    const b = now.map((v, i) => v * 0.6 + p1[i] * 0.25 + p2[i] * 0.15);
    const bass = b.slice(0, 5).reduce((s, v) => s + v, 0) / 5, highs = b.slice(21).reduce((s, v) => s + v, 0) / (N - 21);
    const ph = (f % BEAT) / BEAT, punch = 1 + 0.06 * Math.exp(-ph * 6);
    const down = Math.floor(f / BEAT) % 4 === 0 && ph < 2 / BEAT;
    cx.fillStyle = down ? '#16131F' : '#07070C'; cx.fillRect(0, 0, W, H);
    const R = 230, rot = (f / (BEAT * 32)) * Math.PI * 2;
    const grad = cx.createLinearGradient(0, 0, W, 0); grad.addColorStop(0, '#00F0FF'); grad.addColorStop(0.5, '#7A5CFF'); grad.addColorStop(1, '#FF3DAA');
    cx.save(); cx.translate(W / 2, H / 2); cx.lineCap = 'round'; cx.lineWidth = 10; cx.strokeStyle = grad;
    b.forEach((v, i) => {
      const a = rot + (i / N) * Math.PI * 2, len = 10 + v * 210;
      cx.beginPath(); cx.moveTo(Math.cos(a) * R, Math.sin(a) * R); cx.lineTo(Math.cos(a) * (R + len), Math.sin(a) * (R + len)); cx.stroke();
    });
    cx.shadowColor = 'rgba(122,92,255,.55)'; cx.shadowBlur = 10 + bass * 50; cx.fillStyle = '#fff';
    cx.beginPath(); cx.arc(0, 0, (R - 30) * (1 + bass * 0.18) * punch, 0, Math.PI * 2); cx.fill(); cx.restore();
    // Twinkle particles on highs
    for (let k = 0; k < 80; k++) { cx.fillStyle = `rgba(255,255,255,${0.1 + 0.8 * highs * hash(k, Math.floor(f / 2))})`; cx.fillRect(hash(k, 1) * W, hash(k, 2) * H, 2, 2); }
  };
  const clock = {f: 0};
  const tl = gsap.timeline({paused: true});
  tl.to(clock, {f: 8 * FPS, duration: 8, ease: 'none', onUpdate: () => draw(Math.round(clock.f))}, 0)
    .from('#title', {y: -20, opacity: 0, duration: 0.3, ease: 'expo.out'}, BEAT / FPS * 4)
    .from('#artist', {y: 20, opacity: 0, duration: 0.3, ease: 'expo.out'}, BEAT / FPS * 8);
  window.__timelines = window.__timelines || {};
  window.__timelines.viz = tl;
  draw(0);
</script>
```

### 8.3 Claude Motion (prompt brief)

```
Style: Audio-Reactive & Beat-Synced. 1:1, 30 s, release teaser for "<TRACK>" by <ARTIST>, plays on Instagram/TikTok.
Attach the audio file. Tempo: <BPM>. Drop at <mm:ss>.
Dark stage #07070C. Center: white core circle whose size follows the bass (1.0→1.18) with a violet glow; around it 64 radial bars (cyan→violet→pink gradient) whose lengths follow the spectrum, ring slowly rotating (1 turn per 8 bars). Highs make small particles twinkle.
Beat grid: title enters on bar 2, artist on bar 3, 2-frame background flash on every downbeat, camera punch-in 1.3× on the drop. Cuts only on downbeats.
Type: Archivo 800 caps title top, Archivo 500 wide-tracked artist bottom. Smooth all audio values (fast attack, slow release).
```

## 9. Do / Don't

**Do**
- Smooth the audio values. Raw FFT data looks jittery and cheap.
- Lock structural events (cuts, titles, palette swaps) to the beat grid.
- Map bass to big things and highs to small things.

**Don't**
- Make everything react to everything. Pick one driver per element.
- Flash full-screen more than 3 times per second (photosensitivity).
- Rely on live audio analysis in renderers that seek out of order. Pre-analyze instead.
- Let reactive motion make text unreadable.

## 10. QA checklist

- [ ] Kicks visibly drive the core scale, in sync within 1 frame
- [ ] All cuts and title entrances land on beat-grid frames
- [ ] There are no more than 3 flashes per second
- [ ] Rendering the same frame twice gives identical output
