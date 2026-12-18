// Worked example for zen-deck: "Ship smaller", a three-minute talk built from
// a plain script (references/example-talk.txt). It runs with any theme and
// shows every pattern in use: motif line, statement on the dark background,
// numbered sections that become badges, pills, toggles, a browser, a laptop
// scroll, a phone, tiles that become an orbit, bars, a dial, a process, a big
// number, a faded photo, click builds (stagger, `after` chains) and bookends.
// Placeholder images are generated, so it runs with no assets.
//
// Run from a deck folder prepared by setup.sh:
//   node <skill>/references/example-ship-smaller.js [theme.json] [out.pptx]
// With no theme it uses ./theme.json, ../theme.json or the skill's default.
const fs = require("fs");
const path = require("path");
const SKILL = path.join(__dirname, "..");
const zen = require(path.join(SKILL, "scripts/zen.js"));

const THEME = process.argv[2];
const OUT = process.argv[3] || "out/Ship-smaller.pptx";
const IMG = (f) => path.join(process.cwd(), "img", f);

const deck = zen.createDeck({
  title: "Ship smaller",
  author: "Your name",
  narration: path.join(__dirname, "example-talk.txt"),
  theme: THEME,
});
const { W, H, MARGIN, C, HF, BADGE_HEAD } = deck;
const { slide, text, head, statement, kicker, circle, pill, badge, logo, signal } = deck;

// Placeholder screenshots and a photo in the theme's colours. In a real deck
// these are the user's screenshots and a downloaded photo.
async function placeholders() {
  const sharp = require(require.resolve("sharp", { paths: [process.cwd()] }));
  fs.mkdirSync(IMG(""), { recursive: true });
  const blocks = (w, h, rows, title) =>
    `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><rect width="100%" height="100%" fill="#${C.bgAlt}"/>` +
    `<rect width="100%" height="${h * 0.08}" fill="#${C.dark}"/><text x="40" y="${h * 0.055}" font-size="${h * 0.03}" font-family="sans-serif" fill="#${C.onDark}">${title}</text>` +
    Array.from({ length: rows }, (_, i) => `<rect x="40" y="${h * 0.1 + i * ((h * 0.88) / rows)}" width="${w * (0.5 + 0.4 * ((i * 37) % 10) / 10)}" height="${(h * 0.88) / rows - 24}" rx="16" fill="#${C.accents[i % C.accents.length]}" opacity="0.85"/>`).join("") +
    "</svg>";
  const make = (f, svg) => (fs.existsSync(IMG(f)) ? null : sharp(Buffer.from(svg)).png().toFile(IMG(f)));
  await Promise.all([
    make("feed.png", blocks(1600, 4800, 18, "Signals this week")),
    make("feature.png", blocks(1600, 1000, 4, "New checkout")),
    make("phone.png", blocks(750, 1600, 6, "Feedback")),
  ]);
  if (!fs.existsSync(IMG("photo-fade.jpg"))) {
    const photo = `<svg xmlns="http://www.w3.org/2000/svg" width="2400" height="1350"><rect width="100%" height="100%" fill="#${C.accent2}"/>` +
      Array.from({ length: 9 }, (_, i) => `<circle cx="${1300 + (i % 3) * 380}" cy="${250 + Math.floor(i / 3) * 420}" r="${60 + i * 18}" fill="#${C.accents[i % C.accents.length]}" opacity="0.9"/>`).join("") + "</svg>";
    await sharp(Buffer.from(photo)).jpeg().toFile(IMG("photo.jpg"));
    await deck.fadePhoto(IMG("photo.jpg"), IMG("photo-fade.jpg"), { side: "left" });
  }
}

async function build() {
  await placeholders();
  let s;

  // 1. Cover: the motif line and the logo (only where the theme allows it)
  s = slide({ from: 0, to: 1, why: "Promise: faster comes from smaller", delivery: ["Let the title land for a beat before speaking"] });
  signal(s, "pulse", { x: 0, y: 4.55, w: W, h: 1.3 });
  text(s, "Ship smaller", { x: MARGIN, y: 1.35, w: 11.5, h: 1.3, fontFace: HF, bold: true, fontSize: 66, objectName: "!!title" });
  text(s, "What changed when we stopped planning big releases", { x: MARGIN, y: 2.75, w: 10, h: 0.6, fontSize: 24, color: C.muted, objectName: "!!sub" });
  logo(s, MARGIN, 6.55, 2.2);

  // 2-3. A route that gets longer: `path` resamples any polyline, so a short
  // route morphs into a long winding one
  const route = (pts) => pts.map(([x, y]) => ({ x, y }));
  s = slide({ from: 1, to: 2 });
  head(s, "Bigger plans", { x: MARGIN, y: 0.78, w: 11.7, h: 0.9 });
  deck.path(s, route([[0, 2], [3, 2]]), { x: MARGIN + 0.5, y: 2.2, w: 10.5, h: 4, name: "!!route", color: C.accent2 });
  circle(s, { x: MARGIN + 3.3, y: 4.0, d: 0.4, color: C.accent1, name: "!!release" });
  s = slide({ from: 2, to: 3, delivery: "Let the line finish winding before you speak" });
  head(s, "Bigger plans, later releases", { x: MARGIN, y: 0.78, w: 11.7, h: 0.9 });
  deck.path(s, route([[0, 2], [2, 0.4], [4, 3.6], [6, 0.8], [8, 3.2], [10.2, 2]]), { x: MARGIN + 0.5, y: 2.2, w: 10.5, h: 4, name: "!!route", color: C.accent2 });
  circle(s, { x: MARGIN + 10.5, y: 4.0, d: 0.4, color: C.accent1, name: "!!release" });

  // 4. Motif line becomes four spikes
  s = slide({ from: 3, to: 6 });
  signal(s, (u) => { let v = 0.02; for (const c of [0.1, 0.37, 0.63, 0.9]) v = Math.max(v, 1 - Math.abs(u - c) / 0.02); return v; }, { x: MARGIN, y: 2.4, w: W - 2 * MARGIN, h: 3.6, color: C.accent1, width: 4.5 });
  head(s, "Four loud moments a year. Then silence.", { x: MARGIN, y: 0.7, w: 11.7, h: 0.9 });
  ["Q1", "Q2", "Q3", "Q4"].forEach((q, i) => text(s, q, { x: MARGIN + (W - 2 * MARGIN) * [0.1, 0.37, 0.63, 0.9][i] - 0.5, y: 6.15, w: 1, h: 0.4, fontSize: 16, color: C.muted, align: "center", objectName: `!!q-${i}` }));

  // 5. Pills built on the words that name them
  s = slide({
    from: 6, to: 8, why: "Name the cost of the old way",
    builds: [
      { on: '"it was slow"', what: "first cost", items: [{ n: "tag-0", fx: "zoom" }] },
      { on: '"stressful"', what: "second cost", items: [{ n: "tag-1", fx: "zoom" }] },
    ],
    delivery: ['Say "safe" generously; the "but" is the turn'],
  });
  signal(s, "annual", { x: MARGIN, y: 2.4, w: W - 2 * MARGIN, h: 3.6, color: C.accent1, width: 4.5, transparency: 50 });
  head(s, "Safe, but…", { x: MARGIN, y: 0.7, w: 11.7, h: 0.9 });
  pill(s, "Slow", { x: 2.9, y: 3.6, w: 3.0, name: "tag-0" });
  pill(s, "Stressful", { x: 7.4, y: 3.6, w: 3.0, name: "tag-1" });

  // 6. Emphasis: the thesis on the theme's dark background
  s = slide({ from: 8, to: 10, bg: C.dark, why: "The thesis", delivery: ["Slow down", "Pause two seconds after \"big bets\""] });
  signal(s, "pulse", { x: 0, y: 5.3, w: W, h: 1.3, color: C.accent2 });
  statement(s, "Small batches beat big bets");

  // 7. Numbered sections; each becomes a badge
  s = slide({ from: 10, to: 11 });
  head(s, "Three changes", { x: MARGIN, y: 2.1, w: W - 2 * MARGIN, h: 1.2, fontSize: 60, align: "center" });
  [C.accent3, C.accent2, C.accent5].forEach((c, i) => circle(s, { x: 4.67 + i * 1.5, y: 4.0, d: 1.0, color: c, name: `!!n${i + 1}`, label: String(i + 1), labelSize: 32 }));

  // 8. Big number
  s = slide({ from: 11, to: 13, delivery: "A beat of silence after the number" });
  badge(s, "!!n1", "1", C.accent3);
  head(s, "Make every change small", BADGE_HEAD);
  deck.bigNumber(s, "200", "Lines in an average pull request, down from 900", { y: 1.9, color: C.accent3 });

  // 9-10. A toggle flips between slides; the browser shows the feature
  for (const on of [false, true]) {
    s = slide(on ? { from: 14, to: 15, delivery: "Advance on \"live in production\": the switch flips" } : { from: 13, to: 14 });
    badge(s, "!!n2", "2", C.accent2);
    head(s, "Ship behind flags", BADGE_HEAD);
    deck.toggle(s, { x: MARGIN, y: 3.2, w: 1.8, on, color: C.accent4, name: "!!flag", label: on ? "Switched on" : "Switched off", labelW: 3 });
    deck.browser(s, IMG("feature.png"), 1600, 1000, { x: 5.6, y: 2.0, w: 6.9 });
    if (!on) s.addShape("rect", { x: 5.6, y: 2.32, w: 6.9, h: 6.9 * (1000 / 1600), fill: { color: C.bgAlt, transparency: 15 }, line: { type: "none" }, objectName: "veil" });
  }

  // 11. Tiles, revealed with a stagger in one click
  const SOURCES = [
    { key: "tickets", label: "Support tickets", icon: "RiCustomerService2Line", color: C.accent1 },
    { key: "usage", label: "Usage data", icon: "RiBarChart2Line", color: C.accent2 },
    { key: "interviews", label: "Customer interviews", icon: "RiChat3Line", color: C.accent3 },
    { key: "retros", label: "Team retros", icon: "RiTeamLine", color: C.accent4 },
  ];
  s = slide({ from: 15, to: 17 });
  badge(s, "!!n3", "3", C.accent5);
  head(s, "Listen to real signals", BADGE_HEAD);
  for (const [i, src] of SOURCES.entries()) await deck.tile(s, src, { x: MARGIN + 0.25 + i * 3.0, y: 2.6, layout: "tile" });
  deck.builds(s, [{ on: '"Support tickets, usage data…"', what: "the four sources sweep in", items: SOURCES.flatMap((src, i) => deck.tileNames(src.key).map((n) => ({ n, fx: "rise", delay: i * 150 }))) }]);

  // 12-13. Laptop scroll: Morph animates the crop between two slides; the
  // phone arrives with an `after` chain
  s = slide({ say: ["Now they arrive every week,"], delivery: "Advance mid-sentence: the next slide scrolls the feed" });
  badge(s, "!!n3", "3", C.accent5);
  head(s, "Every week", { x: MARGIN, y: 2.6, w: 3.9, h: 1.2, fontSize: 44 });
  deck.laptop(s, IMG("feed.png"), 1600, 4800, { scrollY: 0 });
  s = slide({ say: ["on every screen we use."], builds: [{ on: '"on every screen"', items: [{ n: "!!phone", fx: "rise" }, { n: "!!phone-screen", fx: "rise" }, { n: "phone-cap", fx: "fade", after: true }] }] });
  badge(s, "!!n3", "3", C.accent5);
  head(s, "Every week", { x: MARGIN, y: 2.6, w: 3.9, h: 1.2, fontSize: 44 });
  deck.laptop(s, IMG("feed.png"), 1600, 4800, { scrollY: 9 });
  deck.phone(s, IMG("phone.png"), 750, 1600, { x: 10.3, y: 1.55, w: 2.2, h: 4.7 });
  text(s, "And on mobile", { x: 10.0, y: 6.4, w: 2.8, h: 0.4, fontSize: 16, bold: true, color: C.muted, align: "center", objectName: "phone-cap" });

  // 14. Tiles become chips in an orbit around a hub
  s = slide({ from: 18, to: 19 });
  circle(s, { x: W / 2 - 1.5, y: 2.5, d: 3.0, color: C.accent5, name: "!!hub", label: "One place", labelSize: 28 });
  for (const [i, src] of SOURCES.entries()) {
    const a = ((i / SOURCES.length) * 360 - 45) * (Math.PI / 180);
    await deck.tile(s, src, { x: W / 2 + 4.3 * Math.cos(a) - 1.375, y: 4.0 + 2.2 * Math.sin(a) - 0.4, layout: "chip" });
  }

  // 15-16. Bars morph between slides (same names, new values)
  const lead = (after) => [{ label: "Before", value: 40, display: "40 days", color: C.muted }, { label: "Now", value: after, display: `${after} days`, color: C.accent4 }];
  s = slide({ from: 19, to: 20 });
  head(s, "Lead time", { x: MARGIN, y: 0.78, w: 11.7, h: 0.9 });
  deck.bars(s, lead(40), { x: MARGIN, y: 2.6, w: W - 2 * MARGIN, max: 40, rowH: 1.0, gap: 0.6 });
  s = slide({ from: 20, to: 21, delivery: "Let the bar shrink, then say \"four\"" });
  head(s, "Lead time", { x: MARGIN, y: 0.78, w: 11.7, h: 0.9 });
  deck.bars(s, lead(4), { x: MARGIN, y: 2.6, w: W - 2 * MARGIN, max: 40, rowH: 1.0, gap: 0.6 });

  // 17. Process; each step builds on its word with an `after` chain
  s = slide({ from: 21, to: 23 });
  head(s, "How a change moves now", { x: MARGIN, y: 0.78, w: 11.7, h: 0.9 });
  const steps = await deck.flow(s, [
    { label: "Write", icon: "RiPencilLine" },
    { label: "Review", icon: "RiEyeLine" },
    { label: "Ship", icon: "RiRocketLine" },
    { label: "Measure", icon: "RiLineChartLine" },
  ]);
  deck.builds(s, ["review it", "ship it", "measure it"].map((w, i) => {
    const [circleN, icN, labelN, arrowN] = steps[i + 1];
    return { on: `"${w}"`, items: [{ n: arrowN, fx: "wipe-right" }, { n: circleN, fx: "zoom", after: true }, { n: icN, fx: "zoom" }, { n: labelN, fx: "rise" }] };
  }));

  // 18-19. Dial changes state: four months, then every month
  const DIAL = { cx: 3.9, cy: 4.05, r: 2.4 };
  s = slide({ from: 23, to: 24 });
  deck.dial(s, { ...DIAL, highlight: { 2: C.accent1, 5: C.accent1, 8: C.accent1, 11: C.accent1 } });
  head(s, "Four big moments", { x: 7.6, y: 2.8, w: 5.0, h: 2.0, fontSize: 44 });
  s = slide({ from: 24, to: 25 });
  deck.dial(s, { ...DIAL, highlight: Object.fromEntries(deck.MONTHS.map((_, i) => [i, C.accents[i % 4 === 3 ? 3 : 1]])) });
  head(s, "A steady pulse", { x: 7.6, y: 2.8, w: 5.0, h: 2.0, fontSize: 44 });

  // 20. J-curve on the dark background; the label builds on the turn
  s = slide({ from: 25, to: 27, bg: C.dark, builds: [{ on: '"But the curve turned"', items: [{ n: "turn-l", fx: "rise" }] }] });
  head(s, "Harder before easier", { x: MARGIN, y: 0.78, w: 11.7, h: 0.9 });
  signal(s, "jcurve", { x: MARGIN, y: 2.0, w: W - 2 * MARGIN, h: 4.0, color: C.accent1, width: 5 });
  text(s, "The curve turned", { x: 8.6, y: 1.75, w: 3.9, h: 0.4, fontSize: 18, bold: true, color: C.accent1, align: "right", objectName: "turn-l" });

  // 21. The ask over a faded photo
  s = slide({ from: 27, to: 29, why: "The ask", delivery: ["Drop the pace", "Eye contact on \"smaller\""] });
  deck.photo(s, IMG("photo-fade.jpg"), "photo-ask");
  kicker(s, "Try one thing this week", { y: 1.6 });
  statement(s, "Make your next change smaller", { y: 2.2, w: 6.4, fontSize: 54 });

  // 22. Bookend: the cover's objects return
  s = slide({ from: 29 });
  signal(s, "pulse", { x: 0, y: 4.55, w: W, h: 1.3 });
  text(s, "Thank you", { x: MARGIN, y: 1.35, w: 11.5, h: 1.3, fontFace: HF, bold: true, fontSize: 66, objectName: "!!title" });
  text(s, "Make your next change smaller", { x: MARGIN, y: 2.75, w: 10, h: 0.6, fontSize: 24, color: C.muted, objectName: "!!sub" });
  logo(s, MARGIN, 6.55, 2.2);

  await deck.write(OUT);
}

build().catch((e) => {
  console.error(e);
  process.exit(1);
});
