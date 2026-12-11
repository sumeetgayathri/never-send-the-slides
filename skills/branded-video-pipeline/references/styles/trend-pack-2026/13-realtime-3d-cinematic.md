---
id: realtime-3d-cinematic
name: Realtime 3D Cinematic (three.js)
aliases: [webgl film, three.js motion, code-built 3D, cinematic product 3D, realtime render]
energy: medium
explainer: false
best_for: [brand films, product reveals, launch openers, gallery/showreel pieces, abstract hero loops]
aspect_ratios: [16:9, 1:1, 9:16]
typical_duration_s: [10, 18, 30]
fps: 30 (60 for previews)
frameworks: [remotion, hyperframes, claude-motion]
requires_shared_conventions: README.md#shared-conventions
---

# Realtime 3D Cinematic (three.js)

![Realtime 3D Cinematic (three.js): still frame at 3.2 s](images/13-realtime-3d-cinematic.png)

*Screen grab: the frame at 3.2 s, rendered in headless Chrome from the HyperFrames example in this spec.*

**See it in the wild:**

- [Prompt Motion, “The 3D template”](https://prompt-motion.com/templates/realtime): a three.js gallery piece with a film camera, key/fill/rim lighting and corridors of video cards. This spec is distilled from it.

## 1. Summary

These are real 3D scenes built entirely in code with three.js and shot like a film. The camera behaves like a physical rig: one named move per shot (dolly, crane, orbit, push-in, rack focus), eased in and out. Lighting is photographic, with key, fill and rim lights, soft shadows, an environment map and filmic tone mapping. Materials are physically based. Objects react with springs and simple physics rather than linear tweens. The result looks like a high-end CG spot, yet it is a single HTML file that can be edited by prompt. This style is one of the most-shared looks in the 2026 prompt-to-motion galleries.

## 2. Visual DNA

- **Photographic light:** Use a key light (warm, top-left), a fill (cool, low intensity), a rim from behind, a PMREM environment from `RoomEnvironment`, ACES Filmic tone mapping, and soft shadows. Never use default lighting.
- **PBR materials:** `MeshPhysicalMaterial` with *varied* roughness (0.15–0.8), a little clearcoat on hero objects, and no pure-white or pure-black albedo.
- **Restrained palette:** Mostly neutral (off-white, warm gray, graphite) with **one** saturated accent light or material.
- **Atmosphere:** Light exponential fog for depth, and depth of field only on shots that need a rack focus.
- **Modeled in code:** Rounded boxes, extrusions, instanced grids and lathe shapes. Textures are limited to things like posters or screens.
- **Film camera:** A 35–50 mm equivalent field of view (fov 28–40°), never orbit controls, and never passing through geometry.

## 3. Design tokens

```json
{
  "color": {
    "bg": "#F3F1ED",
    "fog": "#F3F1ED",
    "surface": "#ECE9E4",
    "graphite": "#2A2A2E",
    "card": "#FAFAF8",
    "accent": "#FF5A1F",
    "keyLight": "#FFF4E6",
    "fillLight": "#DDE6FF"
  },
  "render": {
    "toneMapping": "ACESFilmic",
    "exposure": 1.0,
    "shadowMap": "PCFSoft",
    "pixelRatio": 1,
    "antialias": true,
    "fogDensity": 0.035
  },
  "camera": {
    "fovDeg": 32,
    "near": 0.1,
    "far": 100,
    "moves": ["dolly", "crane", "orbit", "push-in", "rack-focus"],
    "oneMovePerShot": true
  },
  "lights": {
    "key": { "intensity": 2.2, "position": [-4, 6, 5], "castShadow": true },
    "fill": { "intensity": 0.5, "position": [5, 2, 3] },
    "rim": { "intensity": 1.4, "position": [0, 4, -6] },
    "envIntensity": 0.6
  },
  "material": { "roughnessRange": [0.15, 0.8], "metalness": 0.0, "clearcoat": 0.3 },
  "type": {
    "display": "'Geist', 'Inter', sans-serif",
    "weight": 600,
    "sizes_px_1080h": { "title": 88, "label": 28 }
  },
  "timing_s": { "shot": 3, "cameraMove": 2.6, "settle": 0.4, "accentWave": 1.6 },
  "easing": {
    "camera": "power2.inOut (cubic-bezier(0.45, 0, 0.55, 1))",
    "objects": "spring { stiffness 120, damping 14 }",
    "never": "linear on camera or objects"
  }
}
```

## 4. Typography rules

1. Keep type off the 3D scene where possible, as a clean 2D overlay in Geist or Inter (weight 600) in a corner or the lower third.
2. If type lives in 3D, extrude it (`TextGeometry`, depth 0.1–0.2) and light it like any other object. Never use floating billboard labels.
3. One title per shot at most.

## 5. Motion language

### The shot list pattern (6 × ~3 s for an 18 s piece)

1. **Macro:** an extreme close-up on a detail, then a rack focus to the subject.
2. **Dolly back:** reveal the hero object or arrangement.
3. **Crane up:** rise over the scene to show its scale or layout.
4. **Interaction:** one object swings or lifts toward the camera, driven by a spring.
5. **Signature:** the pull-back that resolves the scene into a logo or wordmark.
6. **Settle:** hold on the end frame and wordmark for at least 1 s.

### Rules

- **One camera move per shot.** Ease every move in and out (`power2.inOut`). Use a hard cut or a continuous move between shots, never a crossfade.
- **Springs for objects.** Use `x(t) = target + (x0 − target)·e^(−ζωt)·cos(ωd·t)`, evaluated from time so it can be seeked.
- **Accent light waves.** A band of accent emissive light travels across instanced objects (phase = distance − speed·t).
- **Physics-lite:** Objects can sway, settle and stagger, but they never spin forever as "the idea".

| Move | Duration | Easing |
|---|---|---|
| Dolly / crane / push-in | 2.4–3 s | power2.inOut |
| Rack focus | 0.8–1.2 s | sine.inOut |
| Object swing / lift | 0.8–1.2 s | spring (ζ ≈ 0.5) |
| Accent wave | 1.2–2 s per pass | linear phase |
| End settle | ≥ 1 s | — |

## 6. Transitions

- **Continuous camera:** the next shot starts where the last one ended. This is preferred.
- **Match cut:** cut on a similar shape or position (card edge → screen edge).
- **Light blowout:** the accent light floods the frame, then the scene cuts.
- **Avoid:** 2D wipes, dissolves, and orbit spins.

## 7. Composition

- Frame the subject on thirds, with a low horizon for heroic shots and a high crane for maps or layouts.
- Leave negative space where the 2D title overlay will sit.
- Use foreground elements (out-of-focus cards and edges) for depth on macro shots.
- 9:16: use vertical crane moves and taller arrangements, and keep the subject in the center third.

## 8. Implementation

### 8.1 Remotion (TSX)

Use `@remotion/three` (`ThreeCanvas`), which wraps React Three Fiber. Drive everything from `useCurrentFrame()`. **Don't use R3F's `useFrame`**, because Remotion sets `frameloop` to `'never'` while rendering.

```tsx
import {ThreeCanvas} from '@remotion/three';
import {useCurrentFrame, useVideoConfig, interpolate, Easing} from 'remotion';
import {useMemo} from 'react';
import * as THREE from 'three';

const INOUT = Easing.bezier(0.45, 0, 0.55, 1);
const c = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

// Damped spring evaluated from time (seekable)
const springAt = (t: number, from: number, to: number, w = 9, z = 0.5) => {
  if (t <= 0) return from;
  const wd = w * Math.sqrt(1 - z * z);
  return to + (from - to) * Math.exp(-z * w * t) * Math.cos(wd * t);
};

const CardWall: React.FC<{t: number}> = ({t}) => {
  const cols = 14, rows = 5;
  const cards = useMemo(() => Array.from({length: cols * rows}, (_, i) => {
    const col = i % cols, row = Math.floor(i / cols);
    const a = (col - (cols - 1) / 2) * 0.16;           // curve the wall
    return {x: Math.sin(a) * 9, z: -Math.cos(a) * 9 + 9, y: row * 0.95 + 0.55, ry: -a, d: Math.abs(col - cols / 2)};
  }), []);
  return (
    <group>
      {cards.map((k, i) => {
        const wave = Math.max(0, 1 - Math.abs(k.d - (((t * 5) % 12) - 2)) / 1.5);   // accent band travelling outward, repeating
        return (
          <mesh key={i} position={[k.x, k.y, k.z]} rotation={[0, k.ry, 0]} castShadow receiveShadow>
            <boxGeometry args={[1.2, 0.8, 0.04]} />
            <meshPhysicalMaterial color={new THREE.Color('#FAFAF8').lerp(new THREE.Color('#FF5A1F'), wave * 0.85)}
              roughness={0.35} clearcoat={0.3} emissive={new THREE.Color('#FF5A1F')} emissiveIntensity={wave * 0.8} />
          </mesh>
        );
      })}
    </group>
  );
};

export const Realtime3D: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();
  const t = frame / fps;
  // Shot: dolly back + slight crane, one move, eased
  const p = interpolate(t, [0, 2.8], [0, 1], {...c, easing: INOUT});
  const camZ = interpolate(p, [0, 1], [3.2, 12]);
  const camY = interpolate(p, [0, 1], [1.6, 3.2]);
  const lift = springAt(t - 2.2, 0, 0.6);              // hero card lifts toward camera
  return (
    <ThreeCanvas width={width} height={height} shadows
      gl={{antialias: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1}}
      camera={{fov: 32, position: [0, camY, camZ], near: 0.1, far: 100}}
      onCreated={({camera}) => camera.lookAt(0, 2, 0)}>
      <color attach="background" args={['#F3F1ED']} />
      <fog attach="fog" args={['#F3F1ED', 8, 30]} />
      <hemisphereLight args={['#DDE6FF', '#ECE9E4', 0.5]} />
      <directionalLight position={[-4, 6, 5]} intensity={2.2} color="#FFF4E6" castShadow />
      <directionalLight position={[0, 4, -6]} intensity={1.4} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[80, 80]} />
        <meshPhysicalMaterial color="#ECE9E4" roughness={0.8} />
      </mesh>
      <CardWall t={t} />
      <mesh position={[0, 1.4, 4 + lift]} castShadow>
        <boxGeometry args={[1.6, 1.0, 0.05]} />
        <meshPhysicalMaterial color="#2A2A2E" roughness={0.2} clearcoat={0.6} />
      </mesh>
    </ThreeCanvas>
  );
};
```

Camera position comes from props, which re-render each frame. To aim the camera every frame, add a small component that calls `useThree().camera.lookAt(...)` inside a `useLayoutEffect` keyed on `frame`.

### 8.2 HyperFrames (HTML + GSAP + three.js)

Load three.js as an ES module through an import map. GSAP drives one proxy object (`shot`), and every render reads from it, so seeking any time reproduces the exact frame.

```html
<div id="stage" data-composition-id="realtime" data-start="0" data-width="1920" data-height="1080">
  <canvas id="gl" class="clip" data-start="0" data-duration="8" data-track-index="0" width="1920" height="1080"></canvas>
  <div id="title" class="clip" data-start="0" data-duration="8" data-track-index="1">Every frame, computed.</div>
</div>
<style>
  #stage{background:#F3F1ED;overflow:hidden}
  #gl{position:absolute;inset:0;width:100%;height:100%}
  #title{position:absolute;left:96px;bottom:84px;font:600 64px Geist,Inter,sans-serif;letter-spacing:-.03em;color:#2A2A2E}
</style>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js"></script>
<script type="importmap">
  {"imports":{"three":"https://cdn.jsdelivr.net/npm/three@0.169.0/build/three.module.js",
              "three/addons/":"https://cdn.jsdelivr.net/npm/three@0.169.0/examples/jsm/"}}
</script>
<script type="module">
  import * as THREE from 'three';
  import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';

  const canvas = document.getElementById('gl');
  const renderer = new THREE.WebGLRenderer({canvas, antialias: true, preserveDrawingBuffer: true});
  renderer.setPixelRatio(1); renderer.setSize(1920, 1080, false);
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#F3F1ED'); scene.fog = new THREE.Fog('#F3F1ED', 10, 32);
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture; scene.environmentIntensity = 0.6;

  const key = new THREE.DirectionalLight('#FFF4E6', 2.2); key.position.set(-4, 6, 5); key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048); Object.assign(key.shadow.camera, {left: -12, right: 12, top: 12, bottom: -12}); key.shadow.radius = 4;
  const rim = new THREE.DirectionalLight('#FFFFFF', 1.4); rim.position.set(0, 4, -6);
  scene.add(key, rim, new THREE.HemisphereLight('#DDE6FF', '#ECE9E4', 0.5));

  const floor = new THREE.Mesh(new THREE.PlaneGeometry(80, 80), new THREE.MeshPhysicalMaterial({color: '#ECE9E4', roughness: 0.8}));
  floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);

  // Curved wall of cards (instanced), with a per-card material so the accent wave can light each one
  const cols = 14, rows = 5, cards = [];
  const geo = new THREE.BoxGeometry(1.2, 0.8, 0.04);
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const a = (c - (cols - 1) / 2) * 0.16;
    const m = new THREE.Mesh(geo, new THREE.MeshPhysicalMaterial({color: '#FAFAF8', roughness: 0.35 + 0.1 * ((c + r) % 3), clearcoat: 0.3, emissive: '#FF5A1F', emissiveIntensity: 0}));
    m.position.set(Math.sin(a) * 9, r * 0.95 + 0.55, -Math.cos(a) * 9 + 9); m.rotation.y = -a;
    m.castShadow = m.receiveShadow = true; m.userData.d = Math.abs(c - (cols - 1) / 2);
    scene.add(m); cards.push(m);
  }
  const hero = new THREE.Mesh(new THREE.BoxGeometry(1.6, 1.0, 0.05), new THREE.MeshPhysicalMaterial({color: '#2A2A2E', roughness: 0.2, clearcoat: 0.6}));
  hero.position.set(0, 1.4, 4); hero.castShadow = true; scene.add(hero);

  const WHITE = new THREE.Color('#FAFAF8'), ACCENT = new THREE.Color('#FF5A1F');
  const camera = new THREE.PerspectiveCamera(32, 1920 / 1080, 0.1, 100);
  const springAt = (t, from, to, w = 9, z = 0.5) => t <= 0 ? from : to + (from - to) * Math.exp(-z * w * t) * Math.cos(w * Math.sqrt(1 - z * z) * t);

  // One proxy drives everything; render() is a pure function of it
  const shot = {p: 0, t: 0};
  const render = () => {
    camera.position.set(0, 1.6 + 1.6 * shot.p, 3.2 + 8.8 * shot.p); camera.lookAt(0, 2, 0);
    cards.forEach((m) => {
      const w = Math.max(0, 1 - Math.abs(m.userData.d - (((shot.t * 5) % 12) - 2)) / 1.5);
      m.material.color.copy(WHITE).lerp(ACCENT, w * 0.85); m.material.emissiveIntensity = w * 0.8;
    });
    hero.position.z = 4 + springAt(shot.t - 2.2, 0, 0.6);
    renderer.render(scene, camera);
  };
  const tl = gsap.timeline({paused: true, onUpdate: render});
  tl.to(shot, {p: 1, duration: 2.8, ease: 'power2.inOut'}, 0)
    .to(shot, {t: 8, duration: 8, ease: 'none'}, 0)
    .from('#title', {y: 24, opacity: 0, duration: 0.6, ease: 'expo.out'}, 3);
  window.__timelines = window.__timelines || {};
  window.__timelines.realtime = tl;
  render();
</script>
```

Pin exact versions in the import map, and keep `preserveDrawingBuffer: true` so frame capture always reads the finished frame.

### 8.3 Claude Motion (prompt brief)

```
Style: Realtime 3D Cinematic. 16:9, 18 s, brand film for <product>, plays on <launch page>.
Build the scene in code (three.js-style): soft daylight studio, off-white #F3F1ED with light fog, PBR materials with varied roughness, ACES tone mapping, key/fill/rim lights + soft shadows. One accent: orange #FF5A1F light or material.
Shots (~3 s each, ONE camera move per shot, eased in/out): 1) macro + rack focus on a card edge, 2) dolly back to a curved wall of cards, 3) crane up to reveal corridors, 4) a hero card swings toward camera on a spring, 5) pull back until the arrangement forms the wordmark "<BRAND>", 6) settle and hold 1 s.
Objects react with springs, never linear tweens. No floating labels, no glow on everything, no endlessly spinning hero object.
2D title overlay in Geist 600, lower-left.
```

## 9. Do / Don't

**Do**
- Treat the camera like real equipment, with one deliberate move per shot.
- Light it like a photographer: key, fill, rim, environment and tone mapping.
- Vary roughness, so surfaces read as real materials.

**Don't**
- Use default `MeshStandardMaterial` gray with default lights.
- Use orbit controls, auto-rotate, or a lone spinning object as the concept.
- Put glow and bloom on everything. Use one accent.
- Use `Math.random()` or a render loop driven by wall-clock time (`requestAnimationFrame` deltas).

## 10. QA checklist

- [ ] Every shot has exactly one named camera move with eased start and end
- [ ] Two renders of the same frame are pixel-identical (all randomness seeded)
- [ ] Shadows and tone mapping are on, and nothing clips to pure white
- [ ] The final wordmark or end frame holds for at least 1 s
