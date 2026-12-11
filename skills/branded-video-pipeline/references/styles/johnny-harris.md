# Johnny Harris visual style: a build specification

Built from frame studies of five recent videos (first 9 minutes of each, one frame every 6 seconds, plus 4 fps samples of motion and full-resolution detail frames), cross-checked against published breakdowns of his map workflow.

| Video | What it shows best |
|---|---|
| The Dark Truth of the Panama Canal | Field reporting, archival film, 3D cutaway diagrams |
| Gold Explained, Finally | Watercolor collage, 3D objects on cream, "ORIGINS" chapter card |
| Why This Island Could Trigger World War 3 | The modern flat-map system: chips, portrait badges, quote cards |
| How Switzerland Engineered the Perfect Country | Vintage-map collage, relief terrain, archival photos |
| Nukes are way scarier than you think | 3D VFX set pieces, chalkboard, cream diagram cards |

Colors were sampled from frames and are approximate. Motion notes come from frame sequences, so durations are estimates to within about a quarter of a second.

## 1. The one idea

**The map is the stage and the presenter is the guide.** Every abstract claim turns into a place, an object or a document you can point at. The film moves between three registers:

1. **On the ground.** Johnny on location: handheld, wide lens, often a selfie angle, looking off-camera as if he just noticed something. He also gets in the way of the action, for example in a life jacket on a pilot boat.
2. **At the desk.** A fixed home-studio shot: wall of school maps, a big mic in frame, monitors behind him. A chalkboard comes out when he does maths.
3. **Inside the evidence.** Full-frame graphics: maps, archival documents, headlines and diagrams. This is where most of the information lives.

The style is the cutting between these three, not any single treatment.

It transfers beyond geography if "the map" becomes whatever territory the story covers: an office map, an org chart drawn as a map, or a timeline drawn as terrain.

## 2. Pace and structure

Measured shot length over the first 9 minutes:

| Video | Average shot |
|---|---|
| Switzerland (travel-heavy) | 2.0 s |
| Gold, Panama | 2.7 to 2.8 s |
| Nukes (VFX set pieces) | 5.4 s |
| Taiwan (map-led) | 16.8 s |

- **Two speeds.** B-roll and archival montage cut every 1.5 to 3 s. Map sequences are long, continuous shots of 10 to 30 s, with the "camera" moving the whole time instead of cutting. Contrast between the two is the rhythm.
- **Montage bursts.** Inside a map sequence, a burst of 4 to 6 archival maps cuts at about 4 per second (each held roughly 0.25 s). Each one is aligned so the subject (Taiwan, Switzerland) sits in the same spot on screen. This is a match-cut montage, not a slideshow.
- **Cold open.** Starts on the ground with a question or a provocation, then a title card over drone footage ("THE PANAMA CANAL" in small spaced caps) inside the first 30 s.
- **Chapter cards.** One word, wide-tracked serif caps on a dark textured ground, letters resolving in one at a time ("ORIGINS").
- **Sponsor block** sits 3 to 5 minutes in, filmed on location, and cuts to clean screen recordings.

## 3. Map system (the signature)

### 3a. Modern flat map (the Taiwan look)

| Element | Spec |
|---|---|
| Base | Light gray paper, roughly `#C4C4C4` to `#D9D9D9`, with a fine halftone dot texture and thin dark coastline strokes. No terrain, no roads. Neighboring countries are just outlines |
| Territories | Flat fills with soft, feathered edges where control is contested (a blurred gradient between two sides, not a hard border). "Claimed but not controlled" is a paler wash of the same hue with a small leader-line label |
| Faction colors | Each side owns one hue for the whole film: oxblood for the communist side, about `#8B2232`, fading to dusty rose `#C1888A` for the PRC as a state; navy `#2E3D6C` with periwinkle `#BBBDC8` for the ROC; a saturated mid blue for NATO and US routes |
| Header chip | Top center, always on: a small dark rounded rectangle reading `1927-1949 • CHINESE CIVIL WAR` in white sans caps, with a small pink-red dot as the separator. It updates at every chapter and works as a running date-and-topic slug |
| Faction badges | An octagonal cutout portrait (leader photo with flag or propaganda art behind it) sitting on its territory, with a black caps label bar underneath (`TRUMAN`, `SOVIET UNION`). Badges scale up when that actor speaks or acts, and shrink when the story moves on |
| Small badges | Round flag or emblem badges (60 to 90 px) mark smaller actors such as the 7th Fleet or Taiwan |
| Lines | Thin solid blue for defense perimeters (the island chain). Elbowed connector lines join a badge to a place. Curved, tapered arcs for attacks or migrations, drawn on with a bright leading head |
| Quote card | Near-black navy `#101122` rounded panel beside the map with the primary-source quote in white sans. Key phrases are underlined in red `#963B43`, drawn on as the narrator reads them. A small serif attribution with the date sits below |
| Source line | Tiny gray citation text bottom-left on every evidence frame. It is part of the look: the film shows its work |
| Spotlight | A soft circular vignette dims everything except a region, to focus attention without cutting |

### 3b. Vintage map collage (the Switzerland and Formosa look)

- Real scanned period maps (yellowed paper, hand lettering, hatching), filling the frame with a heavy dark vignette and slight paper warp.
- New labels on top are **torn-paper strips**: a cream label with bold red condensed sans caps (`GERMANY`, `FRANCE`, `ITALY`), slightly rotated, like a sticker on the map.
- Borders are traced with a hand-drawn red line, `#C93A2C`, that draws on.
- Growth over time, such as a rail network, is a thick green line that grows across a pale relief map, with the year in a big serif numeral above it (`1864`, then `1876`).
- 3D relief terrain (Google Earth Studio style) for mountains, with a glowing red route drawn on the surface.

### 3c. Map camera

- **Continuous push-in.** The map scales about 2x over 4 to 6 s on a smooth ease-in-out toward the subject, while labels and badges counter-scale so they stay legible.
- **Globe to street.** A dark navy globe with teal landmasses spins and zooms to a region, then hands off to a satellite or relief view and finally to drone footage of the real place.
- **Map to footage.** A circular iris or lens mask opens on the map to reveal archival film inside it (black and white, with a dark soft edge). The map keeps living around it.

## 4. Evidence treatments

| Treatment | Spec |
|---|---|
| Archival film and photos | Sepia or black and white, rounded film-gate frame on black (4:3 inside 16:9), gate weave, dust and scratches. Old photos are often cut out and float on a map |
| Headline cards | A real article screenshot on light gray. The headline's key words stay sharp while the rest fades, or keywords are highlighted in a colour pulled from the outlet's logo |
| Documents | Shot as physical objects: a hand turning book pages, a finger tracing a line. They are rarely flat screenshots |
| Interviews | Lower third in very small white spaced caps (name, then title in smaller text), bottom-left. Video-call interviews are kept in their raw webcam frame and not dressed up |
| Subtitles | Yellow sans, centered low, for non-English speakers |

## 5. Illustration and diagram look

- **Cream paper cards.** Warm cream `#F2E6D6` with a heavy soft vignette to `#D4C7BA` at the corners and a very fine grid texture. Used for equations and simple diagrams (`E = MC²` in a red-brown italic serif with thin bracket leaders labelling energy, mass and speed of light).
- **Watercolor collage.** 19th-century illustrations and engravings cut out and layered as parallax planes (landscape, figures, animals), on the same cream ground with gold-leaf or ink-wash edges. Photographic cutouts such as a real hand holding a pouch get mixed in. Single objects sit in a thin hand-drawn circle with a tiny caps caption (`HAS REAL UTILITY`).
- **3D objects.** Photoreal objects (gold bars, satellites, warheads) on cream or black, slowly turning. They also get placed at absurd scale in real footage, like gold cubes on the National Mall, to make a quantity physical.
- **Atomic and scientific diagrams.** Glowing cyan rings and particles on black, in the same register as space and VFX scenes.

## 6. Type

| Role | Spec |
|---|---|
| Map labels, chips, badges | Geometric or humanist sans, bold caps with wide tracking (about 0.08em). Futura or Avenir-like. Small: 18 to 28 px at 1080p |
| Torn-paper labels | Condensed bold sans caps in red (Bebas Neue-like) |
| Years, chapter cards, equations | Classic book serif, regular weight, often italic for equations. Large years run 90 to 140 px |
| Quotes and attributions | Sans for the quote body, serif italic for the attribution |
| Titles | Small, spaced caps over footage. Never big shouty type |

Type is small and sparse. The picture carries the weight and text annotates it. There are almost no full-screen kinetic-type moments.

## 7. Colour and finish

- **Two worlds.** Cool gray maps for the modern political story; warm cream, sepia and old-map yellow for history and explanation. A film switches world when it switches era.
- **Accents.** One warm red (oxblood to vermilion) used for emphasis everywhere: underlines, borders, routes, the chip dot. Faction hues are the only other saturated colours on a map.
- **Footage grade.** Natural and slightly desaturated, with moody overcast skies and gentle teal shadows. Not punchy.
- **Texture everywhere.** Halftone dots on maps, paper grain and grid on cream cards, film grain and gate on archival. Heavy vignettes on vintage material, light ones on modern maps.

## 8. Motion language

- **Ease.** Smooth, unhurried ease-in-out on camera moves (sine or quad in-out, 3 to 6 s). Element entrances are quick ease-outs (0.3 to 0.5 s) that scale from about 90% with a fade; there is no bounce or elastic.
- **Always moving.** Every still image gets a slow push or drift. Nothing sits dead on screen.
- **Draw-ons.** Lines, borders, underlines and routes draw on, timed to the word that names them.
- **Transitions.** Hard cuts, match cuts on position, iris and lens masks, luma fades through texture, and whip-pan motion blur when Johnny swings the camera. Plain crossfades are rare.
- **Persistent anchors.** The header chip and the badges carry across many beats, so the viewer always knows where and when they are.

## 9. Sound (for completeness)

- Ambient, pulsing electronic or minimal piano score that swells under map sequences and drops out for emphasis.
- Heavy sound design on graphics: whooshes on camera moves, paper rustles on collage, thuds on badge entrances, film projector clatter under archival film.

## 10. How to build it in HyperFrames

| Need | Approach |
|---|---|
| Maps | Natural Earth GeoJSON projected with d3-geo to SVG paths, rendered seek-safe from the timeline. Feathered territory edges via an SVG `feGaussianBlur` on a fill mask |
| Halftone and paper | A static SVG pattern of dots over the gray base, plus a grain layer at about 6% opacity with multiply blend |
| Camera | Animate a wrapper's `scale` and `translate` with GSAP `sine.inOut`. Counter-scale labels by `1/scale` so text stays a fixed size |
| Header chip | One persistent element in the root composition whose text swaps on chapter cues |
| Badges | `clip-path: polygon()` octagon over a portrait plus a flag layer, and a caps label bar below |
| Routes and underlines | SVG paths with `stroke-dashoffset` draw-ons. A glowing head is a small blurred circle moved along the path with `getPointAtLength` |
| Iris reveal | `clip-path: circle()` animated on the footage layer, with a radial-gradient shadow ring |
| Match-cut map montage | 4 to 6 images pre-aligned on the subject, each held 6 frames at 24 fps |
| Vintage maps and archival | Public-domain sources only (David Rumsey Map Collection, Library of Congress, Wikimedia Commons) |

## 11. What not to copy

This spec captures a visual grammar, not his assets. Don't reuse his footage, his graphics, his title treatments or his music, and don't use his name or likeness to sell anything. Archival and map material must be public domain or licensed.

## Sources

- Frame studies of the five videos above, from the Johnny Harris YouTube channel.
- [How I got a gig making maps for Johnny Harris (PremiumBeat)](https://www.premiumbeat.com/blog/making-maps-for-johnny-harris/)
- [Create a Johnny Harris style animated map montage (aescripts)](https://aescripts.com/learn/post/create-a-johnny-harris-style-animated-map-montage)
- [Making maps for Johnny Harris: volcanoes (aescripts)](https://aescripts.com/learn/post/making-maps-for-johnny-harris---volcanoes)
- [Johnny Harris style newspaper animation (Indian Fun Media)](https://indianfunmedia.com/master-the-johnny-harris-style-newspaper-animation-in-after-effects/)
