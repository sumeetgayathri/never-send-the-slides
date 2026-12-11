---
id: code-terminal
name: Code & Terminal Motion
aliases: [animated code, code walkthrough, terminal demo, CLI launch video, diff animation, developer explainer]
energy: medium
explainer: true
best_for: [dev-tool launches, API/SDK explainers, changelogs, tutorials, CLI demos, "how it works under the hood"]
aspect_ratios: [16:9, 1:1, 9:16]
typical_duration_s: [10, 30, 60]
fps: 30
frameworks: [remotion, hyperframes, claude-motion]
requires_shared_conventions: README.md#shared-conventions
---

# Code & Terminal Motion

![Code & Terminal Motion: still frame at 8.6 s](images/15-code-terminal.png)

*Screen grab: the frame at 8.6 s, rendered in headless Chrome from the HyperFrames example in this spec.*

**See it in the wild:**

- [Remotion, Code Hike template](https://remotion.dev/templates/code-hike): the reference starter for animated code walkthroughs, with transitions between snippets and error annotations.
- [Prompt Motion, “Recursion explained in genres”](https://prompt-motion.com/emollick-8661a8): a fast, self-referential code explainer made from a prompt.

## 1. Summary

Code itself is the visual. Editor windows type out, scroll and highlight lines. Diffs slide in as green additions and red removals. Tokens morph between versions, and terminals run commands that print satisfying output. The camera zooms to the exact line that matters. Done well, it is the most credible way to explain a developer product, because it shows the real thing, crisp at any resolution, with no screen recording. It is a staple of 2026 dev-tool launches, and prompt-to-motion tools handle it very well because code is just text.

## 2. Visual DNA

- **Editor chrome:** A dark rounded window (radius 16–20 px) with traffic-light dots, a filename tab and a soft large shadow on a gradient or solid backdrop.
- **Syntax theme:** A modern dark theme (e.g. a GitHub-dark or Vercel-like palette) with a monospace font with ligatures, at 26–34 px at 1080p. That is much bigger than a real IDE, so it reads on a phone.
- **Focus:** Unfocused lines dim to 35% opacity, and the active line gets a subtle background highlight bar.
- **Diff colors:** Additions get a green background `rgba(46,160,67,.18)` and a `+` gutter. Removals get red `rgba(248,81,73,.18)`, a `−` gutter and an optional strikethrough before they collapse.
- **Terminal:** A black or near-black pane with a prompt symbol, a blinking block caret, a green checkmark and timing output (`✓ Deployed in 1.2s`).
- **Annotations:** Small pill callouts or arrows pointing at a token, in an accent color.

## 3. Design tokens

```json
{
  "color": {
    "backdrop": "linear-gradient(135deg, #0F1117 0%, #1A1F2E 100%)",
    "window": "#0D1117",
    "windowBorder": "rgba(255,255,255,0.08)",
    "chrome": "#161B22",
    "text": "#E6EDF3",
    "muted": "#7D8590",
    "keyword": "#FF7B72",
    "fn": "#D2A8FF",
    "string": "#A5D6FF",
    "number": "#79C0FF",
    "comment": "#8B949E",
    "type": "#FFA657",
    "addBg": "rgba(46,160,67,0.18)",
    "addFg": "#3FB950",
    "delBg": "rgba(248,81,73,0.18)",
    "delFg": "#F85149",
    "lineHighlight": "rgba(110,118,129,0.18)",
    "accent": "#2F81F7",
    "caret": "#E6EDF3"
  },
  "type": {
    "code": "'JetBrains Mono', 'Geist Mono', 'Fira Code', monospace",
    "ui": "'Inter', sans-serif",
    "codeSizePx_1080h": 30,
    "lineHeight": 1.6,
    "headlineSizePx": 64
  },
  "window": { "radiusPx": 18, "paddingPx": 40, "shadow": "0 40px 100px rgba(0,0,0,0.5)", "dots": ["#FF5F57", "#FEBC2E", "#28C840"] },
  "timing_frames_30fps": {
    "windowIn": 18,
    "typePerChar": 1,
    "typePerLinePause": 4,
    "lineFocus": 12,
    "diffLineIn": 10,
    "diffStagger": 3,
    "scroll": 20,
    "terminalOutputLine": 4,
    "caretBlink": 16,
    "hold": 60
  },
  "easing": {
    "ui": "cubic-bezier(0.16, 1, 0.3, 1)",
    "scroll": "cubic-bezier(0.65, 0, 0.35, 1)",
    "typing": "linear (stepped by character)"
  }
}
```

## 4. Typography rules

1. Code uses one monospace font with ligatures (JetBrains Mono, Geist Mono) at 26–34 px, with a line height of 1.5–1.7.
2. Show at most 12–14 lines in view and at most 60 characters per line. Reformat real code to fit, because nobody reads horizontal scroll.
3. The headline sits above or beside the editor in Inter 600 and states the benefit ("Deploy with one line").
4. Never shrink code to fit more in. Cut lines instead.

## 5. Motion language

- **Typing:** Reveal characters at 1 per frame (about 30 cps), pausing 3–5 frames at the end of each line. A block caret follows. For long code, type only the key lines and fade in the rest.
- **Focus:** Dim the other lines to 35% and slide a highlight bar to the active line over 12 frames.
- **Diff:** Removed lines tint red, then collapse (height → 0) over 10 frames. Added lines expand from height 0 with a green tint, staggered by 3 frames.
- **Token morph:** For refactors, keep identical tokens in place and slide changed tokens to their new positions (the "magic move" technique).
- **Scroll and zoom:** A camera zoom into a line (scale 1 → 1.4) or a smooth scroll, both with `scroll` easing.
- **Terminal:** The command types out, Enter, then output lines appear every 4 frames. A spinner (⠋⠙⠹⠸⠼⠴⠦⠧⠇⠏ at 2 frames each) resolves to ✓.

| Move | Duration (f @30) | Easing |
|---|---|---|
| Window in | 18 | ui (rise + fade) |
| Typing | 1 per char | stepped |
| Line focus | 12 | ui |
| Diff line add/remove | 10 | ui |
| Scroll / zoom | 18–24 | scroll |
| Terminal output line | 3–5 | instant |
| Hold on result | ≥ 45 | — |

## 6. Transitions

- **Window swap:** The editor slides left as a terminal slides in from the right, side by side.
- **Zoom-through:** Zoom into a function name, which becomes the next file's tab.
- **Code to UI:** The code shrinks into the corner while the resulting UI or output expands (pairs with Product UI, spec 09).

## 7. Composition

- 16:9: the editor sits left or center at 55–65% of the frame width, with the headline above it or the terminal or output on the right.
- 9:16: a full-width editor (cropped to the key 8 lines) with the headline on top and the terminal below.
- Keep the window shadow large and soft. The backdrop is a subtle gradient, never busy.

## 8. Implementation

### 8.1 Remotion (TSX)

Use a token list with colors (from a real highlighter such as Shiki at build time, or the simple tokenizer below), and reveal it by character count.

```tsx
import {AbsoluteFill, useCurrentFrame, interpolate, Easing} from 'remotion';

type Tok = {t: string; c: string};
const C = {kw: '#FF7B72', fn: '#D2A8FF', str: '#A5D6FF', num: '#79C0FF', txt: '#E6EDF3', com: '#8B949E'};

// Minimal JS/TS tokenizer: good enough for short marketing snippets
export const tokenize = (src: string): Tok[][] => src.split('\n').map((line) => {
  const re = /(\/\/.*$)|("[^"]*"|'[^']*'|`[^`]*`)|\b(const|let|await|async|return|import|from|export|function|new)\b|\b(\d+(?:\.\d+)?)\b|([A-Za-z_]\w*)(?=\()|(\s+|.)/g;
  const out: Tok[] = []; let m: RegExpExecArray | null;
  while ((m = re.exec(line))) {
    const c = m[1] ? C.com : m[2] ? C.str : m[3] ? C.kw : m[4] ? C.num : m[5] ? C.fn : C.txt;
    out.push({t: m[0], c});
  }
  return out;
});

export const TypedCode: React.FC<{code: string; start?: number; focusLine?: number; focusAt?: number}> =
  ({code, start = 15, focusLine = -1, focusAt = 9999}) => {
    const frame = useCurrentFrame();
    const lines = tokenize(code);
    let budget = Math.max(0, frame - start);            // characters revealed so far (1/frame)
    const focus = interpolate(frame, [focusAt, focusAt + 12], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.bezier(0.16, 1, 0.3, 1)});
    const win = interpolate(frame, [0, 18], [0, 1], {extrapolateRight: 'clamp', easing: Easing.bezier(0.16, 1, 0.3, 1)});
    let caretPlaced = false;
    return (
      <AbsoluteFill style={{background: 'linear-gradient(135deg, #0F1117 0%, #1A1F2E 100%)', justifyContent: 'center', alignItems: 'center'}}>
        <div style={{width: 1180, borderRadius: 18, background: '#0D1117', border: '1px solid rgba(255,255,255,0.08)',
          boxShadow: '0 40px 100px rgba(0,0,0,0.5)', opacity: win, transform: `translateY(${(1 - win) * 30}px)`, overflow: 'hidden'}}>
          <div style={{height: 52, background: '#161B22', display: 'flex', alignItems: 'center', gap: 10, paddingLeft: 20}}>
            {['#FF5F57', '#FEBC2E', '#28C840'].map((c) => <i key={c} style={{width: 13, height: 13, borderRadius: 7, background: c}} />)}
            <span style={{marginLeft: 16, font: '500 20px Inter', color: '#7D8590'}}>deploy.ts</span>
          </div>
          <pre style={{margin: 0, padding: 40, font: '400 30px/1.6 "JetBrains Mono", monospace'}}>
            {lines.map((toks, li) => {
              const lineLen = toks.reduce((s, k) => s + k.t.length, 0);
              const shown = Math.min(lineLen, budget); budget -= lineLen + 4;   // +4 = end-of-line pause
              const dim = focusLine >= 0 && li !== focusLine ? 1 - 0.65 * focus : 1;
              let left = shown;
              const showCaret = !caretPlaced && shown < lineLen;
              if (showCaret) caretPlaced = true;
              return (
                <div key={li} style={{opacity: dim, background: li === focusLine ? `rgba(110,118,129,${0.18 * focus})` : undefined, minHeight: '1.6em'}}>
                  {toks.map((k, ti) => {
                    const part = k.t.slice(0, Math.max(0, left)); left -= k.t.length;
                    return <span key={ti} style={{color: k.c}}>{part}</span>;
                  })}
                  {showCaret && <span style={{display: 'inline-block', width: '0.6em', height: '1.1em', verticalAlign: 'text-bottom', background: '#E6EDF3'}} />}
                </div>
              );
            })}
          </pre>
        </div>
      </AbsoluteFill>
    );
  };
```

For token morphs between two versions of a file, use Remotion's **Code Hike template** (`npx create-video@latest --code-hike`), which animates changes between snippets.

### 8.2 HyperFrames (HTML + GSAP)

```html
<div id="stage" data-composition-id="code" data-start="0" data-width="1920" data-height="1080">
  <h2 id="hl" class="clip" data-start="0" data-duration="10" data-track-index="2">Deploy with one line.</h2>
  <div id="editor" class="clip" data-start="0" data-duration="10" data-track-index="0">
    <div class="bar"><i style="background:#FF5F57"></i><i style="background:#FEBC2E"></i><i style="background:#28C840"></i><span>deploy.ts</span></div>
    <pre id="code"></pre>
  </div>
  <div id="term" class="clip" data-start="0" data-duration="10" data-track-index="1"><pre id="tout"></pre></div>
</div>
<style>
  #stage{background:linear-gradient(135deg,#0F1117 0%,#1A1F2E 100%);overflow:hidden}
  #hl{position:absolute;left:120px;top:90px;margin:0;font:600 64px Inter,sans-serif;letter-spacing:-.03em;color:#E6EDF3}
  #editor{position:absolute;left:120px;top:230px;width:1000px;border-radius:18px;background:#0D1117;border:1px solid rgba(255,255,255,.08);box-shadow:0 40px 100px rgba(0,0,0,.5);overflow:hidden}
  .bar{height:52px;background:#161B22;display:flex;align-items:center;gap:10px;padding-left:20px}
  .bar i{width:13px;height:13px;border-radius:7px}.bar span{margin-left:16px;font:500 20px Inter;color:#7D8590}
  #code{margin:0;padding:36px 40px;font:400 30px/1.6 'JetBrains Mono',monospace;color:#E6EDF3;min-height:400px}
  #code .ln{display:block;border-radius:6px;transition:none}
  #term{position:absolute;left:1180px;top:430px;width:620px;border-radius:18px;background:#000;border:1px solid rgba(255,255,255,.08);box-shadow:0 40px 100px rgba(0,0,0,.5)}
  #tout{margin:0;padding:28px 32px;font:400 24px/1.6 'JetBrains Mono',monospace;color:#E6EDF3;min-height:260px}
  .k{color:#FF7B72}.f{color:#D2A8FF}.s{color:#A5D6FF}.n{color:#79C0FF}.c{color:#8B949E}.ok{color:#3FB950}.mut{color:#7D8590}
  .caret{display:inline-block;width:.6em;height:1.1em;vertical-align:text-bottom;background:#E6EDF3}
</style>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js"></script>
<script>
  // Lines as [class, text] segments
  const CODE = [
    [['k','import'],['',' { deploy } '],['k','from'],['s'," 'shipit'"]],
    [],
    [['k','const'],['',' app = '],['k','await'],['f',' deploy'],['','({']],
    [['','  region: '],['s',"'eu-west'"],['',',']],
    [['','  replicas: '],['n','3'],['',',']],
    [['','});']],
    [['c','// → live at https://app.shipit.dev']],
  ];
  const TERM = [['mut','$ '],['','npx shipit deploy']];
  const OUT = [['ok','✓ Built in 0.8s'], ['ok','✓ Uploaded 42 files'], ['ok','✓ Live in 3 regions'], ['mut','  https://app.shipit.dev']];
  const esc = (s) => s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
  const lens = CODE.map(l => l.reduce((a, [, t]) => a + t.length, 0));
  const renderCode = (n, focus) => {
    let left = n, caret = false;
    document.getElementById('code').innerHTML = CODE.map((l, i) => {
      const shown = Math.max(0, Math.min(lens[i], left)); left -= lens[i] + 4;
      let rem = shown, html = '';
      for (const [cls, t] of l) { const p = t.slice(0, Math.max(0, rem)); rem -= t.length; if (p) html += `<span class="${cls}">${esc(p)}</span>`; }
      if (!caret && shown < lens[i] && n > 0) { html += '<span class="caret"></span>'; caret = true; }
      const dim = focus > 0 && i !== 2 ? 1 - 0.65 * focus : 1;
      const bg = i === 2 ? `background:rgba(110,118,129,${0.18 * focus})` : '';
      return `<span class="ln" style="opacity:${dim};${bg}">${html || '&nbsp;'}</span>`;
    }).join('');
  };
  const renderTerm = (n, outN) => {
    const cmd = TERM.map(([c, t]) => t).join(''), shown = cmd.slice(0, n);
    let html = `<span class="mut">${esc(shown.slice(0, 2))}</span>${esc(shown.slice(2))}`;
    if (n < cmd.length || outN === 0) html += '<span class="caret"></span>';
    html += '\n' + OUT.slice(0, outN).map(([c, t]) => `<span class="${c}">${esc(t)}</span>`).join('\n');
    document.getElementById('tout').innerHTML = html;
  };
  const st = {chars: 0, focus: 0, tchars: 0, out: 0};
  const draw = () => { renderCode(Math.floor(st.chars), st.focus); renderTerm(Math.floor(st.tchars), Math.floor(st.out)); };
  const total = lens.reduce((a, b) => a + b + 4, 0);
  const tl = gsap.timeline({paused: true, onUpdate: draw});
  tl.from('#editor', {y: 30, opacity: 0, duration: 0.6, ease: 'expo.out'}, 0)
    .from('#hl', {y: 20, opacity: 0, duration: 0.5, ease: 'expo.out'}, 0.1)
    .to(st, {chars: total, duration: total / 30, ease: 'none'}, 0.5)
    .to(st, {focus: 1, duration: 0.4, ease: 'expo.out'}, 0.5 + total / 30 + 0.2)
    .from('#term', {x: 40, opacity: 0, duration: 0.5, ease: 'expo.out'}, 0.5 + total / 30)
    .to(st, {tchars: 19, duration: 19 / 30, ease: 'none'}, 0.9 + total / 30)
    .to(st, {out: OUT.length, duration: OUT.length * 0.13, ease: 'none'}, 1.7 + total / 30);
  window.__timelines = window.__timelines || {};
  window.__timelines.code = tl;
  draw();
</script>
```

### 8.3 Claude Motion (prompt brief)

```
Style: Code & Terminal Motion. 16:9, 20 s, launch of <SDK/CLI>, for developers on X and the docs homepage.
Dark editor window (#0D1117, radius 18, traffic-light dots, tab "deploy.ts") on a #0F1117→#1A1F2E gradient; GitHub-dark syntax colors; JetBrains Mono 30 px, line-height 1.6, max 12 lines.
Beat 1: headline "Deploy with one line." (Inter 600). Beat 2: code types at ~30 chars/s with a block caret, pausing at line ends. Beat 3: other lines dim, the key line gets a highlight bar. Beat 4: terminal slides in on the right, runs `npx shipit deploy`, prints ✓ lines one by one. Beat 5: hold 2 s on result.
Use this exact code: <paste snippet, ≤ 12 lines, ≤ 60 chars wide>.
```

## 9. Do / Don't

**Do**
- Use real, runnable code that a developer would trust.
- Keep the code big and short, and cut it rather than shrink it.
- Show the *result*, such as terminal output, a UI or a metric, after the code.

**Don't**
- Use fake gibberish code or lorem-style identifiers.
- Type out 40 lines character by character. Type the key line and reveal the rest.
- Use light-on-light or low-contrast syntax themes.
- Scroll horizontally.

## 10. QA checklist

- [ ] The code is syntactically valid and matches the product's real API
- [ ] Every line in view is readable on a phone (≥ 26 px at 1080p)
- [ ] The caret sits only on the line currently being typed
- [ ] Terminal output finishes and holds for at least 1.5 s
